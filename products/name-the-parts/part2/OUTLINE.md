# Print It, Then Teach It
### Structs in Rust, from two loose numbers to a `Rectangle`: a tuple, then a struct borrowed by `&`; why `{}` and `{:?}` fail and `#[derive(Debug)]` fixes it; `dbg!`; methods in an `impl` block and their three receivers; automatic referencing; more parameters; associated functions; several `impl` blocks
*An explainer for the second half of "Using Structs to Structure Related Data" in* The Rust Programming Language, *3rd edition (`material/The-Rust-PL.pdf`, PDF pages 93–101; Rust 1.85, edition 2024). Every program, output and compiler message on screen is the old deck's, as rustc/cargo 1.98.1 printed them, including two places where today's compiler differs from the printed text (Appendix A).*

A rendered video (Remotion, 1920×1080) of 23 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 23 files `F01.mp3` … `F23.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 2 of 2", nothing that says "last time" or "as we saw". The ideas it leans on (a struct, a borrow with `&`, a move) are restated where they are used, as the recorded voice does. The screen never says "the book", "chapter", "appendix", "listing" or a section name; page tags like *[pp. 95–96]* are production notes only. Two recorded lines point outside the video and are left as recorded, with nothing on screen following them: "You've met these already" (F19) and "The pattern earns its keep later, once traits and generic types come into the picture" (F21) (Appendix D).
- **No people.** The recorded voice names none ("someone using the type" and "the caller" are roles). The driving school is drawn without anyone in it: a lesson card, a dual-control car's mirror and pedal, a licence, a gearbox, a parking bay, a road sign. Nothing drawn is a figure.
- **Forward references are dropped** on screen: traits and generic types (F21) are not shown or named; lifetimes do not arise.
- **Code, commands, output and compiler messages are exact.** Every Rust snippet, `cargo run` line, `dbg!` line and compiler message on screen is the one the old deck showed, checked with rustc/cargo 1.98.1 (edition 2024) in a scratch project; nothing is invented. Long messages are trimmed or wrapped only where the old deck did, and the card's title bar says so (*trimmed*, *long line wrapped*, *output (wrapped)*). Anything drawn that is not real code or output is labelled: the bars and rectangles drawn to scale (*illustration*), the format checklist, the drum, the dual-control pictures and the licence, the gearboxes, the parking bay, the road sign, and the stream lanes.
- **The voiceover is fixed.** Same 23 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (12.80 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "Which" (19.52 s)*). Nothing is scheduled past a scene's recorded end.
- **Three pause beats** (S2.5, S3.3, S3.8; F10, F13, F18), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: two numbers that could be one rectangle and aren't, a pair whose order nobody marked, a value read through a borrow without leaving `main`, an error page turned to the next error, a value handed back by `dbg!`, a moved value drained of colour, a function moving into its type's `impl` block, a rectangle that may or may not stretch, a car tried in a bay. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-2 reuses S0-1's bars; S2-2 carries S2-1's note; S2-3 places the line S2-2's help marked; S3-1 starts from S1-3's free function; S3-8 reuses S3-7's bay; S5-1 recalls S4-1's square).
  - The metaphor world of this video is **a driving school**: compiling is a test drive with an instructor's checklist; the three receivers are what a dual-control car lets the instructor do (look in the mirror, press the second brake, or take over the car); automatic referencing is an automatic gearbox; `can_hold` is a parking bay and strict `>` is the rule that touching the lines is a fault; the recap is a licence with four entries added. Plain code motion (a line highlighted, a value travelling, a message's parts setting in) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a piano tuner's workshop, a classroom, a canal, moving house, a bicycle-share scheme, a film cutting room, an architect's drawing office) or from earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, stack of frames, lidded boxes, claim tickets or *VERIFIED* stamp; no containers, placards, bead-strings, name tags, keys handed over, docks or bikes; no stamps of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `cylinder` (S1-2): the tuple `(30, 50)` printed round a turning drum, so neither end is marked as first and you have to remember which is the width;
    - `pageTurn` (S2-2): the error page turned over to a different error, the instructor's next note;
    - `thermalVision` (S2-4): looking inside a running program, the expression `dbg!` wraps showing hottest;
    - `grayscale` (S2-5): `rect1` drained of colour once `dbg!` has taken it, the name left with nothing behind it;
    - `shadowsHighlights` (S3-5): the field kept in shadow (private) while the getter method stands in the light (public);
    - `xyTranslate` (S3-7): `rect2` and `rect3` driven into `rect1`'s bay to see which fits.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Inside code, output and compiler messages every character stays as rustc and cargo printed it (`^^^`, `---`, `+`, `{:#?}`, `[src/main.rs:10:16]`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:22.9 of recorded speech (682.9 s over 23 frames, including three 4 s pauses), about **11:38** with ~0.65 s per scene for tails and gaps. 6 sections, 23 slides. |
| **Assumed audience** | Someone who has written a little Rust (variables, functions, `String`, references, a move) and has seen a struct defined, but has not printed one or written a method. |
| **Thesis** | Start with two loose numbers and end with a `Rectangle` that can print itself and answer questions about itself. Each step is the compiler, or the reader, asking for more meaning, and each answer is a small piece of syntax: a struct for the names, `#[derive(Debug)]` and `dbg!` to see it, an `impl` block of methods whose receiver says whether they read, change or consume, and associated functions called on the type with `::`. |
| **One-line answer** | Give the numbers a struct, derive `Debug` to print it, and put what it can do in an `impl` block: `&self` to read, `&mut self` to change, no `self` for functions of the type. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **tuple**, **struct**, **field**; **reference** and **borrow** (`&rect1`), **move**.
- **`Display`** (the format `{}` uses, for users) and **`Debug`** (the format `{:?}` uses, for developers); **trait** (named, not explained); **derive** (`#[derive(Debug)]`); pretty-print `{:#?}`.
- **`dbg!`**, **standard error** and **standard output**.
- **method**, **`impl` block**, **`self`**, **`Self`**; the receivers **`&self`**, **`&mut self`**, **`self`**.
- **automatic referencing and dereferencing**; **getter**; **private** and **public** (named only).
- **associated function**; **`::`**, the path separator; **`new`** (a convention, not a keyword).

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `::`, `->`, `&`, `>=` and `{:#?}` look as typed. At most 20 lines in a working code card (S1.3); the finished program (S5.1, 27 lines) is travelled by the camera rather than shrunk.
- **Names in code are the old deck's:** `width1`, `height1`, `rect1`, `rect2`, `rect3`, `dimensions`, `rectangle`, `Rectangle`, `area`, `can_hold`, `square`, `sq`, `scale`, `double_width`, `p1`, `p2`, `distance`.
- **Captions are plain English,** at most ~2 lines beside a card. Lists build one item at a time.
- **Spoken forms** (Appendix B): D-B-G (`dbg!`), u-thirty-two (`u32`), rect one (`rect1`), ampersand self (`&self`), ampersand mut self (`&mut self`), colon question mark (`:?`), colon hash question mark (`:#?`), hash derive Debug (`#[derive(Debug)]`), Rectangle colon colon square (`Rectangle::square`), standard colon colon f-m-t (`std::fmt`). The screen always writes the code form.

### Visual language
- **Ground and type,** from the Remotion kit (`products/verified-rust/kit/remotion/src/kit.tsx`, `C`): ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust videos,** with the kit's hex values:
  - **Rust keywords** violet #b39dff (`fn`, `let`, `struct`, `impl`, `self`, `mut`);
  - **types** teal #5ec4b6 (`Rectangle`, `Self`, `u32`, `bool`);
  - **values and literals** gold #ffbf5e (numbers, and strings as the old deck drew them: `"rect1 is {rect1}"`);
  - **functions and macros** blue #6aa9ff (`area`, `can_hold`, `square`, `println!`, `dbg!`);
  - **attributes** dim violet (`#[derive(Debug)]`, drawn at 70% of the keyword colour);
  - **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e (none in this video); **help, suggestions and success** green #5fd99a; **notes and gutters** dim #a3a9b6;
  - **comments** dim #a3a9b6; other languages (C, C++) slate #9aa3b5;
  - **terminal panels** a darker ground, #111318, with a 26 px title bar; the Rust code card's border is the kit's orange #e08a5b, faint.
  - The countdown ring is amber, the kit's #ffbf5e, on a #3a3f4a track; it appears only in S2.5, S3.3 and S3.8.
- **The driving school is drawn flat, in slate #9aa3b5 linework:** a lesson card and a licence as rounded cards with ruled rows; a car seen from above as a rounded rectangle with four wheel marks; a parking bay as white ruled lines on the ground colour; gear gates and a road sign as simple plates. No people, no school names, no real number plates.
- **Rectangles are drawn to scale,** 1 unit = 6 px (30 × 50 → 180 × 300 px), always from one top-left corner unless a slide says otherwise.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all code: a #1f232b panel with a faint orange border, Rust coloured token by token as above, highlighted spans as soft boxes in their role's colour, optional dim line numbers in the gutter (S2.4). Every slide that shows Rust uses it.
2. **The terminal card.** A #111318 panel with a title bar naming the command or the stream (`$ cargo run`, `stderr`, `with {rect1:#?}`) and three dim dots; lines in mono, a leading `$ ` dimmed. Program output in warm white, `dbg!` lines as printed.
3. **The compiler message card.** The terminal card holding a rustc message exactly as printed: the `error[E….]` header in red, `-->` and `|` gutters and `= note:` lines dim, carets `^` red and dashes `-` dim with their labels, `help:` lines and suggestion markers (`+`) green, the suggested code coloured as code. Used in S2.1 and S2.2 (E0277), S2.5 (E0382) and S3.3 (E0594).
4. **The rectangle.** `rect1` drawn to scale, 30 wide and 50 high, a teal outline with its two dimensions labelled `width: 30` and `height: 50` on its edges (*illustration*). First drawn in S1.3; it appears in S2.5, S3.3, S3.5, S3.7, S3.8 and S5.1.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S2.5, S3.3 and S3.8. Nothing else is in the top-right while it is up.

### Running examples (all as the old deck showed them)
- **The area program,** three times: two variables (S0.1, S1.1), a tuple (S1.2), a struct (S1.3).
- **`Rectangle`:**
  ```rust
  struct Rectangle {
      width: u32,
      height: u32,
  }
  ```
  with **`rect1`** `Rectangle { width: 30, height: 50 }` throughout; **`rect2`** 10 × 40 and **`rect3`** 60 × 45 (S3.7).
- **`area(&self)`, `can_hold(&self, other: &Rectangle)`, `width(&self)`, `square(size: u32)`** (S3–S5).

### Pause beats (4 s countdown ring)
1. **S2.5, `dbg!` without the `&`.** `let rect1 = Rectangle { width: 30, height: 50 };` then `dbg!(rect1);` then `println!("{}", rect1.width);`. Does it compile? *(No. `dbg!` took ownership of `rect1`, so it was moved, and reading its width afterwards is a borrow of a moved value. The compiler's help is the fix from before: pass a reference instead.)*
2. **S3.3, which receiver?** `fn double_width(???) { self.width *= 2; }`: `&self`, `&mut self` or `self`? *(`&mut self`: it changes a field, so it needs a mutable borrow. With `&self` the compiler refuses: `self` is a shared reference, so it can't be written to. Plain `self` would compile, but it would take the rectangle away from the caller just to change one number. And the caller's variable has to be mutable too, or the compiler says it cannot borrow `rect1` as mutable.)*
3. **S3.8, can a rectangle hold itself?** `rect1.can_hold(&rect1)`: true or false? *(False. The comparisons are strictly greater than, so a rectangle never holds one of the same size, itself included. If touching the edges should count, use greater than or equal instead.)*

---

## S0. Cold open (~0.6 min) *[p. 93]*

**S0.1: Two numbers that belong together**
- A small program works out the area of a rectangle 30 pixels wide and 50 high:
  ```rust
  fn main() {
      let width1 = 30;
      let height1 = 50;

      println!(
          "The area of the rectangle is {} square pixels.",
          area(width1, height1)
      );
  }

  fn area(width: u32, height: u32) -> u32 {
      width * height
  }
  ```
  ```console
  $ cargo run
  The area of the rectangle is 1500 square pixels.
  ```
- Correct; but it is made of two separate numbers. They describe one rectangle, and nothing in the code says so.

*Voiceover (recorded, F01, 20.00 s; cues s1 6.72 · s2 11.12):*
> Here's a small program that works out the area of a rectangle, thirty pixels wide and fifty high. {s1} Run it, and it prints fifteen hundred square pixels. Correct. {s2} But look at what it's made of: two separate numbers. They belong together, they describe one rectangle, and nothing in the code says so.

*Animation, slide S0-1 · Two numbers that belong together*
- On "program" (0.80 s) the code card sets on the left. On "thirty" (3.92 s) `let width1 = 30;` lights gold and a gold bar 30 units long (*illustration*, to scale) drops onto the floor of the frame below the card; on "fifty" (5.36 s) `let height1 = 50;` lights and a second bar, 50 long, drops a little apart from it, at an angle.
- s1 (6.72 s): on "Run" (6.72 s) a terminal card (recurring 2) opens with `$ cargo run`; on "fifteen" (7.92 s) `The area of the rectangle is 1500 square pixels.` types out; on "Correct." (10.16 s) a green ✓ sets beside it.
- **The device: two loose bars that could be a rectangle's corner, and aren't.** s2 (11.12 s): on "two" (13.12 s) both bars pulse and `width: u32` and `height: u32` light gold in the signature. On "together," (15.52 s) the bars swing up and meet at a right angle, a dashed 30 × 50 outline ghosting between them; on "nothing" (18.40 s) the ghost fades and the bars slide apart again. Captions: gold *two numbers that belong together*, dim *and nothing in the code says so*.

**S0.2: Title: Print It, Then Teach It**
- The title, *Print It, Then Teach It*, with the subtitle *Structs in Rust: from two loose numbers to a rectangle with methods*.
- Four stops: a struct · printing it · methods · associated functions.

*Voiceover (recorded, F02, 13.84 s; cues s1 2.24):*
> Print It, Then Teach It. {s1} We'll gather the two numbers into a struct, get that struct to print itself, teach it to answer questions with methods, and finish with functions that belong to the type rather than to any one value.

*Animation, slide S0-2 · Title: Print It, Then Teach It*
- On "Print" (0.00 s) a learner's lesson card (*illustration*) sets centred, its heading lettered *Print It, Then Teach It*, the subtitle under it, and four empty booking rows below.
- **The device: four lessons booked on the card, one per stop.** s1 (2.24 s): each row fills as it is named, a lesson number in its colour, then the topic: on "struct," (3.84 s) *1 · a struct*; on "print" (5.80 s) *2 · printing it*; on "methods," (8.40 s) *3 · methods*; on "type" (11.28 s) *4 · associated functions*.
- On "value." (13.12 s) the first row's box fills solid; nothing else moves.

---

## S1. From loose numbers to a struct (~1.5 min) *[pp. 93–94]*

**S1.1: Loose variables**
- The signature: `area` takes a width and a height, two separate parameters.
  ```rust
  fn area(width: u32, height: u32) -> u32 {
      width * height
  }
  ```
- That they are two sides of one rectangle can only be guessed from their names, and nothing enforces it:
  ```rust
  area(width1, height1)   // one rectangle
  area(width1, height2)   // a side from each of two: still compiles
  ```

*Voiceover (recorded, F03, 19.92 s; cues s1 5.84 · s2 13.04):*
> Start with the signature. The function is called area, and it takes a width and a height. {s1} Two separate parameters. That they're the two sides of the same rectangle is something you can only guess from their names. {s2} And nothing enforces it. Pass the width of one rectangle and the height of another, and it compiles just the same.

*Animation, slide S1-1 · Loose variables*
- On "signature." (0.64 s) the code card sets with the three lines of `area`; on "area," (2.96 s) `area` lights blue; on "width" (4.32 s) and "height." (5.04 s) the two parameters light in turn.
- s1 (5.84 s): on "separate" (6.24 s) `width: u32` and `height: u32` box gold and draw a hair apart; on "names." (12.16 s) the caption *two parameters, related only by their names*.
- **The device: a rectangle assembled from the sides of two others.** s2 (13.04 s): on "Pass" (14.88 s) two different rectangles, *1* and *2*, are drawn side by side (*illustration*), and `area(width1, height1)   // one rectangle` sets under the card. On "width" (15.36 s) rectangle 1's top edge lifts off, gold; on "height" (16.88 s) rectangle 2's side edge lifts off; on "another," (17.40 s) `area(width1, height2)   // a side from each of two: still compiles` sets. On "compiles" (18.24 s) the two edges join into a third rectangle that matches neither, and a red ✗ sets beside the line: accepted, and wrong.

**S1.2: A tuple**
- One fix is a tuple: both numbers in one value, `rect1`, `(30, 50)`.
  ```rust
  fn main() {
      let rect1 = (30, 50);

      println!(
          "The area of the rectangle is {} square pixels.",
          area(rect1)
      );
  }

  fn area(dimensions: (u32, u32)) -> u32 {
      dimensions.0 * dimensions.1
  }
  ```
- Now `area` takes a single argument and the numbers travel together; but inside, the parts have lost their names: `dimensions.0 * dimensions.1`. Which one is the width?
- For the area it makes no difference; to draw the rectangle on screen, mixing them up would matter.

*Voiceover (recorded, F04, 30.56 s; cues s1 7.12 · s2 12.80 · s3 24.04):*
> One fix is a tuple: put both numbers in one value, rect one, thirty and fifty. {s1} Now area takes a single argument, and the two numbers travel together. That's better. {s2} But inside, the parts have lost their names. Dimensions dot zero times dimensions dot one. Which one is the width? You have to remember that the width comes first. {s3} For the area it makes no difference. But if this code drew the rectangle on screen, mixing them up would matter.

*Animation, slide S1-2 · A tuple*
- On "tuple:" (1.04 s) the code card sets; on "value," (3.44 s) `let rect1 = (30, 50);` lights. On "thirty" (5.32 s) and "fifty." (6.04 s) S0-1's two bars (callback) slide together under the card into one pair of brackets, `( 30 , 50 )`.
- s1 (7.12 s): on "single" (8.40 s) `area(rect1)` and `dimensions: (u32, u32)` box green; on "travel" (10.40 s) the bracketed pair moves as one from `main` down to `area`'s parameter. Caption *one argument now*.
- **The device: a pair printed round a turning drum.** s2 (12.80 s): on "names." (14.88 s) the pair's brackets curve into a drum; on "Dimensions" (15.84 s) `dimensions.0 * dimensions.1` boxes gold. On "Which" (19.52 s) the drum turns under `cylinder` (about 2 s), `30` and `50` coming round to the front in turn, with no mark on either end to say which comes first; on "remember" (21.52 s) it stops, and a dim label sets beside it: `.0 : the width?` / `.1 : the height?`.
- s3 (24.04 s): on "drew" (27.08 s) the rectangle draws 30 wide and 50 high (teal), and on "mixing" (29.08 s) a second one beside it, 50 wide and 30 high, in red: same area, different picture. Caption *for the area it doesn't matter; to draw the rectangle, it would*.

**S1.3: A struct**
- Better still, a struct: `Rectangle`, with two fields, `width` and `height`, both `u32`. Now the whole has a name, and so does each side.
  ```rust
  struct Rectangle {
      width: u32,
      height: u32,
  }

  fn main() {
      let rect1 = Rectangle {
          width: 30,
          height: 50,
      };

      println!(
          "The area of the rectangle is {} square pixels.",
          area(&rect1)
      );
  }

  fn area(rectangle: &Rectangle) -> u32 {
      rectangle.width * rectangle.height
  }
  ```
- `area` takes a reference to a `Rectangle` and `main` passes `&rect1`: a borrow, not a move, so `main` still owns `rect1` afterwards. Reading fields through a borrow doesn't move them.
- It prints the same `1500`, and the code says what it means.

*Voiceover (recorded, F05, 37.76 s; cues s1 8.24 · s2 11.68 · s3 24.16):*
> Better still: a struct. Call it Rectangle, with two fields, width and height, both u-thirty-two. {s1} Now the whole has a name, and so does each side. {s2} The area function takes a reference to a Rectangle, and main passes ampersand rect one. That's a borrow, not a move, so main still owns rect one afterwards and can keep using it. {s3} Inside, the body reads rectangle dot width times rectangle dot height. Reading fields through a borrow doesn't move them. The program prints the same fifteen hundred, and now the code says what it means.

*Animation, slide S1-3 · A struct*
- On "struct." (1.36 s) `struct Rectangle {` sets in the code card; on "width" (4.96 s) and "height," (5.60 s) the two fields; on "u-thirty-two." (6.64 s) both `u32` light teal.
- s1 (8.24 s): on "whole" (8.64 s) the rectangle (recurring 4) draws beside the card, titled `Rectangle`; on "side." (10.64 s) its edges take their labels `width: 30` and `height: 50`. Caption *one name for the whole, one for each side*.
- **The device: `area` reads `main`'s rectangle through a window; the rectangle never leaves.** s2 (11.68 s): two plain panels sit on the right, `main` holding the rectangle and `area` empty. On "reference" (13.04 s) `&Rectangle` boxes blue; on "ampersand" (15.84 s) `&rect1` boxes blue, and a blue window opens in `area`'s panel, looking across onto the rectangle in `main`. On "borrow," (18.32 s) a ghost of the rectangle starts towards `area` and snaps back: nothing moves; on "owns" (20.80 s) `main`'s panel outlines once. Caption *borrowed: main keeps rect1*.
- s3 (24.16 s): on "width" (27.04 s) and "height." (28.88 s) the numbers `30` and `50` copy through the window into `area`, the rectangle's own labels staying lit; on "fifteen" (34.32 s) a terminal card (*output (wrapped)*) prints `$ cargo run` / `The area of the rectangle is` / `1500 square pixels.`; on "means." (37.04 s) the green caption *the code says what it means*.

---

## S2. Printing it (~2.5 min) *[pp. 95–97]*

**S2.1: Printing with {} fails**
- While debugging it would help to print a rectangle and see its fields. The usual curly brackets:
  ```rust
  let rect1 = Rectangle { width: 30, height: 50 };
  println!("rect1 is {rect1}");
  ```
- It doesn't compile: `Rectangle` doesn't implement `Display`, the trait `{}` uses. The compiler points at the struct, and its note suggests `{:?}`:
  ```text
  error[E0277]: `Rectangle` doesn't implement `std::fmt::Display`
    --> src/main.rs:12:24
     |
  12 |     println!("rect1 is {rect1}");
     |                        ^^^^^^^ `Rectangle` cannot be formatted with the default formatter
     |
  help: the trait `std::fmt::Display` is not implemented for `Rectangle`
    --> src/main.rs:1:1
     |
   1 | struct Rectangle {
     | ^^^^^^^^^^^^^^^^
     = note: in format strings you may be able to use `{:?}` (or {:#?} for pretty-print) instead
  ```
- Numbers have one obvious way to be shown to a person; a struct doesn't. Rust won't guess, so a struct gets no `Display` unless you write one.

*Voiceover (recorded, F06, 33.60 s; cues s1 7.60 · s2 20.24):*
> While debugging, it would help to print a rectangle and see its fields. Try the usual curly brackets in println. {s1} It doesn't compile. Rectangle doesn't implement Display, the trait that the empty curly brackets use. The compiler points at the struct, and its note suggests another format: colon question mark. {s2} Numbers have one obvious way to be shown to a person. A struct doesn't. Commas or not? Curly brackets? All the fields? Rust won't guess, so a struct gets no Display unless you write one.

*Animation, slide S2-1 · Printing with {} fails*
- On "print" (1.92 s) the code card sets with the two lines; on "brackets" (5.68 s) `{rect1}` boxes gold.
- s1 (7.60 s): on "compile." (8.36 s) the compiler message card (*cargo build*) opens; on "Display," (10.64 s) its header and the source line with `^^^^^^^` set. On "points" (14.92 s) the `help:` block sets, its `^^^^^^^^^^^^^^^^` under `struct Rectangle {`; on "note" (16.40 s) the `= note:` line; on "colon" (18.60 s) `` `{:?}` `` in it boxes gold.
- **The device: an instructor's checklist of format questions, left blank.** s2 (20.24 s): on "Numbers" (20.24 s) a lone gold `30` sits on the right, with nothing to decide about it. On "Commas" (25.20 s), "Curly" (26.56 s) and "All" (27.68 s) a short checklist (*illustration*) sets under it, one line at a time: *commas?*, *curly brackets?*, *all the fields?*, each with an empty tick box. On "guess," (29.80 s) the three boxes stay empty and dim. On "write" (32.88 s) the green caption *Display is for people, and Rust won't guess what a rectangle should look like*.

**S2.2: Printing with {:?} fails too**
- Follow the note: `:?` inside the curly brackets asks for the `Debug` format, meant for developers rather than users.
  ```rust
  let rect1 = Rectangle { width: 30, height: 50 };
  println!("rect1 is {rect1:?}");
  ```
- Still an error, a different one; this time the help is a concrete fix, and shows where the line goes:
  ```text
  error[E0277]: `Rectangle` doesn't implement `Debug`
    --> src/main.rs:12:24
     |
  12 |     println!("rect1 is {rect1:?}");
     |                        ^^^^^^^^^ `Rectangle` cannot be formatted using `{:?}` because
     |                                  it doesn't implement `Debug`
     |
     = help: the trait `Debug` is not implemented for `Rectangle`
  help: consider annotating `Rectangle` with `#[derive(Debug)]`
     |
   1 + #[derive(Debug)]
   2 | struct Rectangle {
  ```
- Rust can print debugging information, but a struct has to opt in.

*Voiceover (recorded, F07, 26.88 s; cues s1 9.84 · s2 22.88):*
> So follow the note. Put colon question mark inside the curly brackets. That asks for the Debug format, meant for developers rather than users. {s1} Still an error, but a different one. Rectangle doesn't implement Debug either. This time the help is a concrete fix: annotate the struct with hash derive Debug, and it shows you exactly where the line goes. {s2} Rust can print debugging information, but a struct has to opt in.

*Animation, slide S2-2 · Printing with {:?} fails too*
- On "note." (0.96 s) S2-1's message card sits faint below the code (callback), its `` `{:?}` `` still boxed; on "colon" (2.00 s) the `:?` lifts out of the note and slides up into the format string, `{rect1}` becoming `{rect1:?}`, the `:?` boxed gold. On "developers" (7.92 s) a dim caption *Debug: a format for developers*.
- **The device: the error page turned over to the next error.** s1 (9.84 s): on "different" (11.04 s) the message card's page turns over under `pageTurn` (about 1 s), from S2-1's `Display` error to a fresh page; on "Debug" (13.44 s) the new header `` error[E0277]: `Rectangle` doesn't implement `Debug` `` sets with its source line and `^^^^^^^^^`. On "help" (15.64 s) the two `help` lines set; on "where" (21.52 s) `1 + #[derive(Debug)]` draws in green, its `+` first.
- s2 (22.88 s): on "opt" (26.20 s) the caption completes: *Debug: a format for developers, and a struct opts in*.

**S2.3: #[derive(Debug)]**
- Add the one line `#[derive(Debug)]` above the struct: the compiler writes the `Debug` code.
  ```rust
  #[derive(Debug)]
  struct Rectangle {
      width: u32,
      height: u32,
  }

  fn main() {
      let rect1 = Rectangle {
          width: 30,
          height: 50,
      };

      println!("rect1 is {rect1:?}");
  }
  ```
- Now it runs:
  ```console
  $ cargo run
  rect1 is Rectangle { width: 30, height: 50 }
  ```
- For bigger structs, `{:#?}` puts each field on its own line:
  ```console
  $ cargo run
  rect1 is Rectangle {
      width: 30,
      height: 50,
  }
  ```

*Voiceover (recorded, F08, 23.20 s; cues s1 8.64 · s2 16.16):*
> Add that one line, hash derive Debug, above the struct. Deriving means the compiler writes the Debug code for you. {s1} Now it runs, and prints rect one is Rectangle, then each field with its value, inside curly brackets. {s2} For bigger structs there's a roomier version: colon hash question mark. It puts each field on its own line.

*Animation, slide S2-3 · #[derive(Debug)]*
- On "line," (0.80 s) `#[derive(Debug)]` drops into the code card at the very spot S2-2's `1 +` marked (callback), above `struct Rectangle {`, boxed green; on "above" (3.44 s) the box settles. On "writes" (6.40 s) a dim caption *the compiler writes the Debug code for you*.
- s1 (8.64 s): on "runs," (8.96 s) a terminal card titled *with {rect1:?}* opens with `$ cargo run`; on "prints" (9.76 s) `rect1 is Rectangle { width: 30, height: 50 }` types out. On "field" (13.04 s) `width: 30` and `height: 50` in it light gold in turn; on "curly" (14.72 s) its `{ }` light.
- **The device: the one-line output unfolding into rows.** s2 (16.16 s): on "roomier" (17.52 s) a gold `#` drops into the format string, `{rect1:?}` becoming `{rect1:#?}`. On "puts" (21.20 s) the one output line folds open at each comma like a folded strip, into a second terminal card titled *with {rect1:#?}*: `rect1 is Rectangle {`, `    width: 30,`, `    height: 50,`, `}`; on "line." (22.64 s) the caption `:#?` *: one field per line*.

**S2.4: The dbg! macro**
- `dbg!` wraps any expression. When the program runs it prints the file, line and column, the expression's source, and its value, then hands the value back:
  ```rust
  #[derive(Debug)]
  struct Rectangle {
      width: u32,
      height: u32,
  }

  fn main() {
      let scale = 2;
      let rect1 = Rectangle {
          width: dbg!(30 * scale),
          height: 50,
      };

      dbg!(&rect1);
  }
  ```
  ```text
  [src/main.rs:10:16] 30 * scale = 60
  [src/main.rs:14:5] &rect1 = Rectangle {
      width: 60,
      height: 50,
  }
  ```
- `dbg!(&rect1)` gets a reference because `dbg!` takes ownership of whatever it is passed; it prints the whole struct, pretty-printed.
- `dbg!` writes to standard error, `println!` to standard output, so its messages stay out of the program's real output.

*Voiceover (recorded, F09, 40.08 s; cues s1 6.00 · s2 19.60 · s3 30.32):*
> Another way to look inside is the D-B-G macro. Wrap it around any expression. {s1} When the program runs, it prints the file, line and column, the expression's source, and its value: thirty times scale equals sixty. Then it hands that value back, so the width still gets sixty. {s2} Here it's given a reference to rect one, because D-B-G takes ownership of whatever you pass it, and you want to keep rect one. It prints the whole struct, pretty-printed. {s3} One more detail: D-B-G writes to standard error, while println writes to standard output, so its messages stay out of your program's real output.

*Animation, slide S2-4 · The dbg! macro*
- **The device: a thermal look inside the program.** On "look" (0.72 s) the code card (with dim line numbers 1–15) goes over to `thermalVision` (about 1.6 s): the program's lines show cool, and line 10's `30 * scale` burns hottest; on "macro." (2.80 s) it returns to normal colour with `dbg!` on line 10 lit blue. On "Wrap" (3.92 s) `dbg!(` and `)` close round `30 * scale`.
- s1 (6.00 s): on "runs," (6.80 s) a terminal card titled *stderr* opens; its line builds as each part is named: on "file," (8.00 s) `[src/main.rs`, on "line" (8.80 s) `:10`, on "column," (9.20 s) `:16]`, on "source," (10.64 s) `30 * scale`, on "value:" (11.68 s) `= 60`. On "hands" (15.92 s) a gold `60` travels from the `dbg!` back into `width:` on line 10; on "sixty." (18.64 s) it settles there.
- s2 (19.60 s): on "reference" (20.40 s) line 14, `dbg!(&rect1);`, lights blue with its `&` gold; on "ownership" (23.52 s) the `&` pulses once. On "prints" (27.68 s) the second block sets in the *stderr* card, `[src/main.rs:14:5] &rect1 = Rectangle {` … `}`, and on "pretty-printed." (29.08 s) its inner rows indent.
- s3 (30.32 s): on "error," (33.44 s) the *stderr* card drops into a lower lane labelled *standard error*; on "output," (36.00 s) an upper lane opens above it, *standard output*, empty; on "real" (39.16 s) the upper lane stays clean.

**S2.5: Your turn: dbg! without the &** *(pause beat)*
- Question: drop the `&`, then read `rect1.width`. Does it compile?
  ```rust
  let rect1 = Rectangle { width: 30, height: 50 };
  dbg!(rect1);
  println!("{}", rect1.width);
  ```
- Answer: no. `dbg!` took ownership of `rect1`, so it was moved, and reading its width afterwards is a borrow of a moved value; the help is the fix from before:
  ```text
  error[E0382]: borrow of moved value: `rect1`
  15 |     dbg!(rect1);
     |     ----------- value moved here
  16 |     println!("{}", rect1.width);
     |                    ^^^^^^^^^^^ value borrowed here after move
  help: consider borrowing instead of transferring ownership
  15 |     dbg!(&rect1);
     |          +
  ```

*Voiceover (recorded, F10, 28.76 s; cues s1 14.68; pause 10.68–14.68):*
> Your turn. Drop the ampersand: D-B-G of rect one, with no reference, and then read rect one dot width. Does it compile? `<gap 4>` {s1} No. D-B-G took ownership of rect one, so it was moved, and reading its width afterwards is a borrow of a moved value. The compiler's help is exactly the fix from before: pass a reference instead.

*Animation, slide S2-5 · Your turn: dbg! without the &*
- On "turn." (0.32 s) a gold question card sets with the three lines; on "ampersand:" (1.60 s) a ghost `&` lifts out of `dbg!(rect1);` and fades, showing what was dropped; on "width." (8.72 s) `rect1.width` lights; on "compile?" (10.16 s) *Does it compile?* sets, and the rectangle (recurring 4), labelled `rect1`, sits beside the card.
- Pause, 10.68–14.68 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: the moved value drained of colour.** s1 (14.68 s): on "No." (14.68 s) a red ✗ sets on the card. On "took" (16.36 s) the rectangle's teal fill is drawn into `dbg!(rect1)`, and on "moved," (18.96 s) the outline left under the name `rect1` drains under `grayscale` (about 1 s): the name is still there, with nothing behind it.
- On "borrow" (21.83 s) the compiler message card (*cargo build · trimmed*) opens with the E0382 header, `value moved here` under `dbg!(rect1);` and `value borrowed here after move` under `rect1.width`; on "help" (24.60 s) the help lines set, and on "reference" (27.77 s) the green `+` draws under the `&` of `dbg!(&rect1);`.

---

## S3. Methods (~4.4 min) *[pp. 97–100]*

**S3.1: A method**
- `area` only works on rectangles, so make that official: a method, inside an `impl` block (short for implementation). Everything in `impl Rectangle` belongs to the `Rectangle` type.
  ```rust
  impl Rectangle {
      fn area(&self) -> u32 {
          self.width * self.height
      }
  }

  fn main() {
      let rect1 = Rectangle { width: 30, height: 50 };
      println!(
          "The area of the rectangle is {} square pixels.",
          rect1.area()
      );
  }
  ```
- A method's first parameter is always `self`, the instance it's called on; `&self` borrows it.
- Called as value, dot, method name: `rect1.area()`, the same `1500`.

*Voiceover (recorded, F11, 32.96 s; cues s1 6.24 · s2 15.04 · s3 24.32):*
> The area function only works on rectangles, so make that official: turn it into a method. {s1} Methods live in an impl block, short for implementation. Everything inside impl Rectangle belongs to the Rectangle type. {s2} A method's first parameter is always self, the instance it's called on. Here it's ampersand self, so the method borrows the rectangle. {s3} To call it, write the value, a dot, and the method's name: rect one dot area. Same answer, fifteen hundred.

*Animation, slide S3-1 · A method*
- On "area" (0.24 s) S1-3's free function `fn area(rectangle: &Rectangle) -> u32 { rectangle.width * rectangle.height }` (callback) sits alone in the code card; on "rectangles," (1.92 s) its `&Rectangle` lights teal.
- **The device: the function moving into its type's `impl` block.** s1 (6.24 s): on "impl" (7.44 s) an empty `impl Rectangle {` … `}` opens above it, boxed violet; on "Everything" (10.72 s) the block's braces open wide; on "belongs" (12.88 s) the function slides up inside and indents. Caption *an impl block: everything in it belongs to Rectangle*.
- s2 (15.04 s): on "self," (17.28 s) the parameter `rectangle: &Rectangle` closes up in place into `&self`, and `rectangle.width * rectangle.height` into `self.width * self.height`; on "borrows" (22.72 s) `&self` boxes violet. Caption *first parameter: the instance it's called on*.
- s3 (24.32 s): `main` sets below the block; in `rect1.area()` each part lights as it is named: on "value," (25.68 s) `rect1`, on "dot," (26.56 s) the dot, on "name:" (28.00 s) `area()`. On "fifteen" (31.92 s) a terminal card (*output (wrapped)*) prints `$ cargo run` / `The area of the rectangle is` / `1500 square pixels.`.

**S3.2: What &self means**
- `&self` is shorthand for `self: &Self`; inside an `impl` block, `Self` means the type the block is for: here, `Rectangle`.
- Three common forms: `&self` borrows the instance to read it (most methods); `&mut self` borrows it mutably, to change it; plain `self` takes ownership, which is rare: for methods that turn the value into something else, so the caller can't use the original afterwards.

*Voiceover (recorded, F12, 36.00 s; cues s1 15.52):*
> Ampersand self is shorthand. In full, it's a parameter named self of type reference to Self, with a capital S. Inside an impl block, capital Self means the type the block is for: here, Rectangle. {s1} There are three common forms. Ampersand self borrows the instance to read it, which is what most methods need. Ampersand mut self borrows it mutably, to change it. And plain self takes ownership. That's rare: it's for methods that turn the value into something else, so the caller can't use the original afterwards.

*Animation, slide S3-2 · What &self means*
- On "Ampersand" (0.00 s) `&self` sets large, centred. On "full," (2.80 s) it unfolds in place: `self` slides left and `: &Self` writes in after it, giving `self: &Self`. On "capital" (7.72 s) the `S` of `Self` lights teal; on "impl" (9.60 s) a faint `impl Rectangle {` header sets above; on "Rectangle." (14.56 s) a teal thread runs from `Self` up to `Rectangle` in the header. Caption *Self: the type the impl block is for, here Rectangle*.
- **The device: what a dual-control car lets the instructor do.** s1 (15.52 s): on "three" (15.96 s) three cards set in a row (*illustration*). On "Ampersand" (17.68 s) the first, blue, `&self`, *reads*: the instructor's mirror, which sees the road without touching anything; on "read" (20.08 s) a sightline passes through it to the rectangle and back.
- On "Ampersand" (22.76 s) the second, gold, `&mut self`, *changes*: the dual-control brake on the instructor's side; on "change" (25.76 s) the pedal presses once.
- On "plain" (27.12 s) the third, red, `self`, *consumes*: the instructor takes over the car; on "turn" (31.44 s) the car drives off the card, and on "original" (34.88 s) only its dashed outline is left where it stood. Dim note: *rare*.

**S3.3: Your turn: which receiver?** *(pause beat)*
- Question: this method doubles the rectangle's width. Which receiver replaces `???`: `&self`, `&mut self` or `self`?
  ```rust
  impl Rectangle {
      fn double_width(???) {
          self.width *= 2;
      }
  }
  ```
- Answer: `&mut self`; it changes a field, so it needs a mutable borrow. With `&self` the compiler refuses:
  ```text
  error[E0594]: cannot assign to `self.width`, which is behind a `&` reference
    |         ^^^^^^^^^^^^^^^ `self` is a `&` reference, so it cannot be written to
  ```
  Plain `self` would compile, but would take the rectangle from the caller to change one number.
- The caller's variable must be mutable too: on a `rect1` declared without `mut`, the compiler says it cannot borrow `rect1` as mutable.

*Voiceover (recorded, F13, 43.81 s; cues s1 15.73 · s2 34.71; pause 11.73–15.73):*
> Your turn. This method doubles the rectangle's width. Which receiver should replace the question marks: ampersand self, ampersand mut self, or self? `<gap 4>` {s1} Ampersand mut self. It changes a field, so it needs a mutable borrow. With plain ampersand self the compiler refuses: self is a shared reference, so it can't be written to. Plain self would compile, but it would take the rectangle away from the caller just to change one number. {s2} And the caller's variable has to be mutable too. Call it on a rect one declared without mut, and the compiler says it cannot borrow rect one as mutable.

*Animation, slide S3-3 · Your turn: which receiver?*
- On "turn." (0.24 s) a gold question card sets with `double_width`; on "doubles" (2.08 s) `self.width *= 2;` lights; on "marks:" (6.24 s) `???` pulses once. The three options set as chips under the card as they are named: on "ampersand" (7.20 s) `&self`, on "ampersand" (8.72 s) `&mut self`, on "self?" (11.04 s) `self`. The rectangle (recurring 4) sits on the right.
- Pause, 11.73–15.73 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: the rectangle trying to double its width under each receiver.** s1 (15.73 s): on "Ampersand" (15.73 s) the `&mut self` chip drops into the `???` slot, boxed green; on "changes" (18.17 s) the rectangle stretches from 30 to 60 wide. On "With" (21.41 s) the `&self` chip is tried in the slot instead: the rectangle strains wider and springs back to 30; on "refuses:" (23.93 s) a compiler message card (*with &self · trimmed*) opens with the two E0594 lines, and on "written" (27.49 s) its label underlines. On "Plain" (28.74 s) the `self` chip: the rectangle stretches, then on "away" (31.65 s) slides out of the frame, a dashed outline left where the caller had it. The `&mut self` chip settles back in the slot.
- s2 (34.71 s): on "variable" (35.33 s) a dim line sets under the card, *and the caller needs* `let mut rect1`; on "mut," (39.93 s) `let mut rect1` boxes gold; on "borrow" (41.89 s) the line ends *, or: cannot borrow `rect1` as mutable*.

**S3.4: Why methods**
- Partly less typing: inside the `impl` block `self` already has a type, so `Rectangle` isn't repeated in every signature.
  ```rust
  fn area(rectangle: &Rectangle) -> u32
  fn can_hold(a: &Rectangle, b: &Rectangle)
      -> bool
  ```
  ```rust
  impl Rectangle {
      fn area(&self) -> u32
      fn can_hold(&self, other: &Rectangle)
          -> bool
  }
  ```
- Mostly organisation: everything a `Rectangle` can do sits in one `impl` block, so someone using the type knows where to look, instead of hunting through the code.

*Voiceover (recorded, F14, 24.48 s; cues s1 3.36 · s2 12.00):*
> Why bother with methods, when functions worked? {s1} Partly it's less typing: inside the impl block, self already has a type, so you don't repeat Rectangle in every signature. {s2} But mostly it's organisation. Everything a Rectangle can do sits in one impl block, so someone using the type knows where to look, instead of hunting through the code for functions that happen to take one.

*Animation, slide S3-4 · Why methods*
- On "functions" (1.84 s) the two free signatures set dim in a card on the left.
- s1 (3.36 s): on "typing:" (4.48 s) the three `&Rectangle`s box gold; on "impl" (6.08 s) the `impl Rectangle` card sets on the right, its header boxed violet. On "repeat" (9.44 s) the gold `Rectangle`s lift off the left card and fall away below the frame, while `&self` lights in each signature on the right. Caption *no type to repeat in every signature*.
- **The device: functions gathered out of a long file into one block.** s2 (12.00 s): on "organisation." (13.48 s) a long, faint file (*illustration*, its lines blurred) runs down the right edge, with the two functions buried at different depths in it. On "Everything" (14.56 s) both lift out of the file and slide into the `impl Rectangle` card; on "look," (20.32 s) the card's header lights. On "hunting" (21.39 s) a dim highlight bar runs down the long file and finds nothing left in it. Caption *one place to look for what a Rectangle can do*.

**S3.5: A method named like a field**
- A method can share a name with a field: here `width` is a method saying whether the width is greater than zero.
  ```rust
  impl Rectangle {
      fn width(&self) -> bool {
          self.width > 0
      }
  }

  fn main() {
      let rect1 = Rectangle { width: 30, height: 50 };
      if rect1.width() {
          println!("The rectangle has a nonzero width; it is {}", rect1.width);
      }
  }
  ```
  ```console
  $ cargo run
  The rectangle has a nonzero width; it is 30
  ```
- Parentheses call the method; without them it's the field. A method that just returns a field is a getter: the field can stay private while the method stays public, so other code can read the value but not change it.

*Voiceover (recorded, F15, 30.88 s; cues s1 7.76 · s2 17.68):*
> A method can even share a name with a field. Here, width is a method that says whether the width is greater than zero. {s1} Rust tells them apart by the parentheses. rect one dot width, with parentheses, calls the method. Without them, it's the field, thirty. {s2} Often a method with a field's name simply returns that field. That's called a getter, and it's useful because a field can be kept private while the method stays public, so other code can read the value but not change it.

*Animation, slide S3-5 · A method named like a field*
- On "field." (2.28 s) the code card sets; on "width" (3.68 s) `fn width(&self) -> bool {` lights; on "greater" (6.24 s) `self.width > 0` lights.
- s1 (7.76 s): on "parentheses." (9.44 s) the `()` of `rect1.width()` box violet; on "calls" (13.52 s) a violet line runs from `rect1.width()` up to `fn width`. On "field," (15.92 s) `rect1.width` in the `println!` boxes teal and a teal line runs to the rectangle's (recurring 4) `width: 30` edge; on "thirty." (16.64 s) a terminal card prints `$ cargo run` / `The rectangle has a nonzero width; it is 30`.
- **The device: the field in shadow, the method in the light.** s2 (17.68 s): on "getter," (22.40 s) the caption *getter*. On "private" (25.28 s) `shadowsHighlights` deepens the shadows over the rectangle's `width` field and its teal labels while lifting the `fn width` line into highlight (about 2 s), then holds. On "read" (28.80 s) a dim arrow from outside reaches `fn width` and comes back with `30`; on "change" (30.16 s) a second arrow stops short of the shadowed field. Caption *getters: a method that returns a field, so the field itself can stay private*.

**S3.6: No -> operator**
- In C and C++, calling a method needs two operators: a dot on a value, an arrow on a pointer (which dereferences it first):
  ```text
  obj.f()      // on a value
  ptr->f()     // through a pointer
  ```
- Rust has no arrow. `p1.distance(&p2);` is the same call as `(&p1).distance(&p2);`: Rust adds the `&`.
- Automatic referencing and dereferencing: because the receiver says whether a method reads, changes or takes the value, Rust adds `&`, `&mut` or `*` to make the call fit.

*Voiceover (recorded, F16, 34.56 s; cues s1 10.16 · s2 21.36):*
> In C and C plus plus, calling a method needs two different operators: a dot on a value, and an arrow on a pointer, which dereferences it first. {s1} Rust has no arrow. When you write p one dot distance, Rust adds the ampersand for you, so the call means the same as the version with ampersand p one in parentheses. {s2} It's called automatic referencing and dereferencing. Because a method's receiver says whether it reads, changes or takes the value, Rust can add ampersand, ampersand mut, or a dereference, to make the call fit.

*Animation, slide S3-6 · No -> operator*
- **The device: a manual gearbox, then an automatic.** On "C" (0.32 s) a dim *C and C++* heading and a manual gear gate (*illustration*) with two slots, `.` and `->`. On "dot" (5.12 s) `obj.f()      // on a value` sets in slate and the lever is pushed into `.`; on "arrow" (6.64 s) `ptr->f()     // through a pointer` sets and the lever is moved across into `->`.
- s1 (10.16 s): on "arrow." (11.28 s) the `->` slot closes over and the gate dims. On "distance," (13.44 s) `p1.distance(&p2);` sets in a code card; on "adds" (14.84 s) a gold `&` appears in front of `p1` and the second form `(&p1).distance(&p2);` sets beside it, joined by *is the same call as*, its added `&` boxed gold.
- s2 (21.36 s): on "automatic" (21.92 s) an automatic selector (*illustration*) replaces the gate, its three positions `&`, `&mut` and `*`. It shifts by itself as each is named: on "ampersand," (30.24 s) to `&`, on "mut," (31.52 s) to `&mut`, on "dereference," (32.40 s) to `*`. On "fit." (34.00 s) the green caption *Rust adds &, &mut or * to match the method's receiver*.

**S3.7: More parameters**
- Methods can take more parameters after `self`. `can_hold` asks whether another rectangle fits completely inside this one: narrower and shorter.
  ```rust
  impl Rectangle {
      fn can_hold(&self, other: &Rectangle) -> bool {
          self.width > other.width && self.height > other.height
      }
  }

  let rect1 = Rectangle { width: 30, height: 50 };
  let rect2 = Rectangle { width: 10, height: 40 };
  let rect3 = Rectangle { width: 60, height: 45 };
  println!("Can rect1 hold rect2? {}", rect1.can_hold(&rect2));
  println!("Can rect1 hold rect3? {}", rect1.can_hold(&rect3));
  ```
- The second parameter, `other: &Rectangle`, is a normal parameter; borrowing it means `main` keeps `rect2` and `rect3`.
  ```console
  $ cargo run
  Can rect1 hold rect2? true
  Can rect1 hold rect3? false
  ```

*Voiceover (recorded, F17, 33.04 s; cues s1 17.04 · s2 27.04):*
> Methods can take more parameters after self. can hold asks whether another rectangle fits completely inside this one: it must be narrower and shorter. Here are three. Rect two is small; rect three is wider than rect one. {s1} The second parameter is just a normal parameter, other, a reference to a Rectangle. Borrowing it means main keeps rect two and rect three. {s2} Rect one can hold rect two: true. It can't hold rect three: false.

*Animation, slide S3-7 · More parameters*
- On "hold" (3.60 s) `can_hold` lights blue in the code card. On "inside" (7.12 s) `rect1` (recurring 4) is drawn on the ground as a parking bay, its edges as white ruled lines (*illustration*); on "narrower" (8.92 s) `self.width > other.width` lights, and on "shorter." (9.84 s) `self.height > other.height`.
- On "three." (11.12 s) the three `let` lines set; on "Rect" (12.08 s) `rect2`, 10 × 40, is drawn as a gold car (seen from above) parked beside the bay; on "rect" (14.16 s) `rect3`, 60 × 45, as a red one.
- s1 (17.04 s): on "other," (20.00 s) `other: &Rectangle` boxes blue, caption *more parameters follow self*; on "keeps" (24.08 s) both cars stay where `main` parked them, outlined once.
- **The device: each car driven into the bay.** s2 (27.04 s): on "two:" (28.72 s) `xyTranslate` slides `rect2` into the bay's top-left corner (about 0.8 s), clear of every line; on "true." (29.60 s) a terminal card prints `$ cargo run` / `Can rect1 hold rect2? true`, ✓. On "three:" (31.68 s) `rect3` is slid in the same way and overhangs the bay's side line in red; on "false." (32.72 s) `Can rect1 hold rect3? false`, ✗.

**S3.8: Your turn: can a rectangle hold itself?** *(pause beat)*
- Question: `rect1.can_hold(&rect1)`. True or false?
- Answer: false.
  ```console
  $ cargo run
  Can rect1 hold rect1? false
  ```
  The comparisons are strictly greater than: `self.width > other.width && self.height > other.height`, so a rectangle never holds one of the same size, itself included.
- If touching the edges should count, use `>=` instead. The code makes that choice silently, so it's worth making on purpose.

*Voiceover (recorded, F18, 30.84 s; cues s1 9.40; pause 5.41–9.40):*
> One more. Ask rect one whether it can hold itself. True or false? `<gap 4>` {s1} False. The comparisons are strictly greater than, so a rectangle never holds one of the same size, itself included. Whether that's right depends on what can hold should mean. If touching the edges should count, use greater than or equal instead. The code makes that choice silently, so it's worth making on purpose.

*Animation, slide S3-8 · Your turn: can a rectangle hold itself?*
- On "Ask" (1.20 s) a gold question card sets with `rect1.can_hold(&rect1)`; on "True" (4.08 s) *true or false?* sets under it, and S3-7's empty bay (callback) sits on the right.
- Pause, 5.41–9.40 s: the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: touching the lines, a fault on the test.** s1 (9.40 s): on "False." (9.40 s) a terminal card prints `$ cargo run` / `Can rect1 hold rect1? false`, ✗. On "strictly" (11.40 s) the code line `self.width > other.width && self.height > other.height` sets with both `>` boxed gold. On "same" (15.40 s) a car exactly the bay's size slides in and lies on the lines all round; on "included." (17.32 s) the four edges where it touches flash red.
- On "touching" (22.00 s) the note `>` *strictly bigger · use* `>=` *if touching edges should count* sets, and the four edges turn from red to dim, a different rule; on "silently," (27.80 s) the two gold `>` pulse once in the code line, unchanged.

---

## S4. Associated functions (~1.4 min) *[pp. 100–101]*

**S4.1: Associated functions**
- Every function in an `impl` block is an associated function; it need not take `self`. Without `self` it's not a method: there's no instance to work on.
  ```rust
  impl Rectangle {
      fn square(size: u32) -> Self {
          Self {
              width: size,
              height: size,
          }
      }
  }

  let sq = Rectangle::square(3);
  println!("{sq:?}");
  ```
- `Self` here means `Rectangle`. Called on the type with two colons:
  ```console
  $ cargo run
  Rectangle { width: 3, height: 3 }
  ```
- `String::from("hello")` is one too. Functions that build a new value are often called `new`, but that's a convention; `new` isn't a keyword.

*Voiceover (recorded, F19, 40.72 s; cues s1 13.68 · s2 20.88 · s3 29.20):*
> Every function in an impl block is called an associated function, because it's associated with the type. And it doesn't have to take self at all. Without self, it's not a method: there's no instance to work on. {s1} square takes a size, and returns Self, which here means Rectangle, with both sides set to that size. {s2} You call it on the type, with two colons: Rectangle colon colon square of three gives a three by three rectangle. {s3} You've met these already: String colon colon from is one. Functions that build a new value are often called new, but that's only a convention. new isn't a keyword.

*Animation, slide S4-1 · Associated functions*
- On "associated" (2.48 s) the code card sets; on "self" (7.52 s) `(size: u32)` boxes gold, with an empty dashed slot in front of it where a `self` would go; on "instance" (11.68 s) the caption *no self: not a method*.
- s1 (13.68 s): on "size," (14.64 s) `size` lights in the signature; on "Self," (15.92 s) both `Self`s box teal; on "Rectangle," (17.44 s) a small teal tag `Rectangle` hangs under each. On "sides" (18.80 s) both `width: size` and `height: size` light gold.
- **The device: a rectangle built from a size alone, with no instance in sight.** s2 (20.88 s): on "type," (21.68 s) `Rectangle::square(3)` boxes green, the type name `Rectangle` lit teal; no rectangle is on screen. On "three" (26.08 s) a square draws from nothing, 3 × 3 at the video's scale, small and gold; on "rectangle." (27.76 s) a terminal card prints `$ cargo run` / `Rectangle { width: 3, height: 3 }`.
- s3 (29.20 s): on "String" (30.80 s) `String::from("hello")` sets with *an associated function too*. On "new," (36.64 s) the word `new` sets alone in mono; on "keyword." (39.92 s) it flushes keyword violet for an instant and falls back to plain white, an ordinary name. Caption *`new`: a common name, not a keyword*.

**S4.2: :: versus .**
- Two ways to call something in an `impl` block: a type, `::`, an associated function, `Rectangle::square(3)`; or a value, a dot, a method, `rect1.area()`.
- `::` isn't special to `impl` blocks: it is the path separator that reaches into modules, as in `std::fmt`.

*Voiceover (recorded, F20, 24.00 s; cues s1 14.88):*
> So there are two ways to call something in an impl block. A type, two colons, and an associated function: Rectangle colon colon square. Or a value, a dot, and a method: rect one dot area. {s1} The two colons aren't special to impl blocks, either. They're the same path separator that reaches into modules, like standard colon colon f-m-t.

*Animation, slide S4-2 · :: versus .*
- **The device: a road direction sign for each path.** On "type," (3.52 s) a gold card opens on the left with `Rectangle`; on "colons," (4.48 s) `::` sets after it, drawn as the arrow plate of a direction sign (*illustration*); on "function:" (6.24 s) `square(3)` sets where the arrow points. Caption *a type, then ::, then an associated function*.
- On "value," (10.24 s) a violet card opens on the right with `rect1`; on "dot," (11.12 s) the `.`, plain, no sign; on "method:" (11.92 s) `area()`. Caption *a value, then a dot, then a method*.
- s1 (14.88 s): on "path" (18.72 s) a second sign plate sets under the first, `std` with an arrow; on "modules," (20.52 s) it points into a module box; on "f-m-t." (23.04 s) `fmt` sets at the arrow's end, `std::fmt` complete. Dim caption *:: also reaches into modules, as in std::fmt*.

**S4.3: Several impl blocks**
- A type can have more than one `impl` block. Here `area` is in one and `can_hold` in another:
  ```rust
  impl Rectangle {
      fn area(&self) -> u32 {
          self.width * self.height
      }
  }

  impl Rectangle {
      fn can_hold(&self, other: &Rectangle) -> bool {
          self.width > other.width && self.height > other.height
      }
  }
  ```
- That's legal, and means exactly the same as both in a single block. There's no reason to split them here.

*Voiceover (recorded, F21, 20.64 s; cues s1 9.28 · s2 13.92):*
> One last detail. A type can have more than one impl block. Here area is in one, and can hold is in another. {s1} That's legal, and it means exactly the same as putting both in a single block. {s2} There's no reason to split them here. The pattern earns its keep later, once traits and generic types come into the picture.

*Animation, slide S4-3 · Several impl blocks*
- On "block." (3.76 s) the code card sets with both blocks, each `impl Rectangle` boxed violet; on "area" (5.36 s) the first block's outline lights, and on "can" (7.20 s) the second's.
- **The device: two block outlines fusing into one, then parting.** s1 (9.28 s): on "legal," (9.72 s) a green caption *legal*. On "same" (11.48 s) the two outlines slide together and fuse into one outline round both, the gap between them shading as if it weren't there; on "block." (13.12 s) the caption extends: *legal, and the same as one block*.
- s2 (13.92 s): on "split" (14.88 s) the outline parts again into two; on "here." (15.36 s) a dim caption *no reason to split here*. Nothing further is drawn.

---

## S5. Outro (~0.9 min)

**S5.1: The finished program**
- One struct that names the two numbers, one derive line so it prints while debugging, one `impl` block with two methods and an associated function, and a `main` that uses them:
  ```rust
  #[derive(Debug)]
  struct Rectangle {
      width: u32,
      height: u32,
  }

  impl Rectangle {
      fn area(&self) -> u32 {
          self.width * self.height
      }

      fn can_hold(&self, other: &Rectangle) -> bool {
          self.width > other.width && self.height > other.height
      }

      fn square(size: u32) -> Self {
          Self { width: size, height: size }
      }
  }

  fn main() {
      let rect1 = Rectangle { width: 30, height: 50 };
      let sq = Rectangle::square(3);
      println!("{}", rect1.area());
      println!("{}", rect1.can_hold(&sq));
      println!("{sq:?}");
  }
  ```
  ```console
  $ cargo run
  1500
  true
  Rectangle { width: 3, height: 3 }
  ```

*Voiceover (recorded, F22, 22.96 s; cues s1 15.04):*
> Here's where we ended up. One struct that gives the two numbers a name. One derive line, so it can be printed while debugging. One impl block, with two methods and an associated function. And a main that just uses them. {s1} It prints fifteen hundred, true, because the three by three square fits inside, and the square itself, in Debug format.

*Animation, slide S5-1 · The finished program*
- On "up." (1.08 s) the whole program sets in one tall code card, too tall to read at once, and the camera pushes in to its top.
- **The device: one slow camera run down the finished program, labelling each part as it passes.** On "struct" (2.08 s) it rests on `struct Rectangle`, labelled teal *data, with names*; on "derive" (5.20 s) it rises to `#[derive(Debug)]`, labelled green *printable*; on "impl" (8.88 s) it travels down through the `impl` block, labelled violet *what it can do*; on "main" (13.04 s) it reaches `main`, labelled gold *using it*.
- s1 (15.04 s): the camera pulls back to the whole card and a terminal card opens beside it with `$ cargo run`. On "fifteen" (15.60 s) `1500`; on "true," (16.72 s) `true`; on "square" (18.48 s) the rectangle (recurring 4) draws with S4-1's 3 × 3 square (callback) in its top-left corner, well inside; on "Debug" (21.76 s) `Rectangle { width: 3, height: 3 }`.

**S5.2: Recap**
- A struct turns loose values into one value with named parts.
- To print it while debugging, derive `Debug` and use `{:?}`, or `dbg!`, which hands the value back.
- Methods go in an `impl` block and take `self`: by reference to read, by mutable reference to change, by value to consume. Functions without `self` are associated functions, called on the type with `::`.
- Data with names, and the behaviour that goes with it, in one place.

*Voiceover (recorded, F23, 33.36 s; cues s1 29.12):*
> To recap. A struct turns loose values into one value with named parts. To print it while debugging, derive Debug, and use colon question mark, or the D-B-G macro, which hands the value back. Methods go in an impl block and take self: by reference to read, by mutable reference to change, or by value to consume. And functions without self are associated functions, called on the type with two colons. {s1} Data with names, and the behaviour that goes with it, all in one place.

*Animation, slide S5-2 · Recap*
- On "recap." (0.16 s) a driving licence card (*illustration*) sets centred, with four empty entry rows and no photograph.
- **The device: four entries added to the licence, one per skill.** Each row is written as it is said, a coloured word, then mono: on "struct" (1.36 s) *struct* `Rectangle { width, height }`; on "print" (6.08 s) *print* `#[derive(Debug)]  {:?}  {:#?}  dbg!`; on "Methods" (14.40 s) *methods* `impl  &self  &mut self  self`; on "associated" (25.32 s) *associated* `Rectangle::square(3)`.
- s1 (29.12 s): on "Data" (29.12 s) the green line *data with names, and the behaviour that goes with it* sets under the card; on "place." (32.64 s) the four rows light together once.

---

## Appendix A: Facts and corrections

**Toolchain.** Every program, output and message on screen was compiled and run with rustc/cargo 1.98.1 (edition 2024) in a scratch project, as recorded in the old outline's checks; nothing was run for this outline. Messages are trimmed only of the `Compiling …` line and dead-code warnings, and where the old deck cut or wrapped a message further, its card's title says so.

**Real output on screen (rustc/cargo 1.98.1):**

| Slide | Program | Output or message |
|---|---|---|
| S0.1, S1.3, S3.1 | the area program | `The area of the rectangle is 1500 square pixels.` (wrapped in S1.3 and S3.1) |
| S2.1 | `println!("rect1 is {rect1}")` | `` error[E0277]: `Rectangle` doesn't implement `std::fmt::Display` ``, `^^^^^^^ … cannot be formatted with the default formatter`, a `help:` pointing at `struct Rectangle {`, and the `= note:` suggesting `` `{:?}` `` (or `{:#?}`) |
| S2.2 | `println!("rect1 is {rect1:?}")` | `` error[E0277]: `Rectangle` doesn't implement `Debug` ``, `= help: the trait `` `Debug` `` is not implemented …`, ``help: consider annotating `Rectangle` with `#[derive(Debug)]` `` with `1 + #[derive(Debug)]` (long line wrapped) |
| S2.3 | `{rect1:?}`, `{rect1:#?}` | `rect1 is Rectangle { width: 30, height: 50 }`; and the four-line pretty form |
| S2.4 | `dbg!(30 * scale)`, `dbg!(&rect1)` | `[src/main.rs:10:16] 30 * scale = 60`; `[src/main.rs:14:5] &rect1 = Rectangle {` / `width: 60,` / `height: 50,` / `}` (to stderr) |
| S2.5 | `dbg!(rect1);` then `rect1.width` | `` error[E0382]: borrow of moved value: `rect1` ``, `value moved here`, `value borrowed here after move`, `help: consider borrowing instead of transferring ownership` with `dbg!(&rect1)` (trimmed) |
| S3.3 | `self.width *= 2` with `&self` | `` error[E0594]: cannot assign to `self.width`, which is behind a `&` reference `` and `` `self` is a `&` reference, so it cannot be written to `` (trimmed); and, for a non-`mut` caller, ``cannot borrow `rect1` as mutable`` (E0596, a fragment) |
| S3.5 | `rect1.width()` and `rect1.width` | `The rectangle has a nonzero width; it is 30` |
| S3.7, S3.8 | `can_hold` | `Can rect1 hold rect2? true`, `Can rect1 hold rect3? false`, `Can rect1 hold rect1? false` |
| S4.1 | `Rectangle::square(3)` | `Rectangle { width: 3, height: 3 }` |
| S5.1 | the finished program | `1500`, `true`, `Rectangle { width: 3, height: 3 }` |

**From the old outline's checks that bear on this video's screen:**
1. **Debug output spacing.** The printed text shows `Rectangle {width: 30, height: 50}`; the compiler prints `Rectangle { width: 30, height: 50 }`, with spaces inside the braces. The video shows the real output (S2.3).
2. **The missing-`Debug` help has changed.** The printed note "add `#[derive(Debug)]` to `Rectangle` or manually `impl Debug for Rectangle`" is now a suggestion, ``help: consider annotating `Rectangle` with `#[derive(Debug)]` ``, shown as a one-line diff; the missing-`Display` error now also has a help pointing at the struct definition. The video shows today's text (S2.1, S2.2).
3. **Confirmed unchanged:** E0594 (assigning through `&self`), E0596 (calling a `&mut self` method on a non-`mut` binding), the `dbg!` positions `10:16` and `14:5` (with the source's blank lines), `1500`, and `true` / `false`.
4. **An extraction artefact, not an error:** one listing in the PDF's text layer shows `height: 50` after the closing brace; the rendered page is fine, and so is the code on screen.
5. **`can_hold` uses strict `>`**, so a rectangle can't hold itself or one of the same size: a choice the code makes silently, which the third pause beat (S3.8) makes explicit.

**Arithmetic, not output.** S1.2's two drawings (30 × 50 and 50 × 30) and S5.1's square inside `rect1` are drawn from the numbers in the code; they are not program output.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the bars and rectangles drawn to scale (throughout); the lesson card (S0-2); the two rectangles and the mismatched third (S1-1); the drum (S1-2); the `main` and `area` panels and window (S1-3); the format checklist (S2-1); the stream lanes (S2-4); the dual-control pictures (S3-2); the long file (S3-4); the gear gate and automatic selector (S3-6); the parking bay and cars (S3-7, S3-8); the direction signs (S4-2); the block outlines (S4-3); the licence (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied D-B-G and u-thirty-two; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `dbg!` | "D-B-G" | F09, F10, F23 |
| `u32` | "u-thirty-two" | F05 |
| `rect1`, `rect2`, `rect3` | "rect one", "Rect two", "rect three" | F04, F05, F09–F11, F13, F15, F17, F18, F20 |
| `&rect1` | "ampersand rect one" | F05 |
| `dimensions.0 * dimensions.1` | "Dimensions dot zero times dimensions dot one" | F04 |
| `rectangle.width * rectangle.height` | "rectangle dot width times rectangle dot height" | F05 |
| `{}` | "the usual curly brackets", "the empty curly brackets" | F06 |
| `{:?}` | "colon question mark" | F06, F07, F23 |
| `{:#?}` | "colon hash question mark" | F08 |
| `#[derive(Debug)]` | "hash derive Debug" | F07, F08 |
| `println!` | "println" | F06, F09 |
| `impl` | "impl" (short for implementation) | F11 onward |
| `&self`, `&mut self` | "ampersand self", "ampersand mut self" | F11–F13, F16 |
| `Self` | "capital Self", "reference to Self, with a capital S" | F12 |
| `can_hold` | "can hold" | F17, F18, F21 |
| `p1.distance` | "p one dot distance" | F16 |
| `(&p1)` | "ampersand p one in parentheses" | F16 |
| C++ | "C plus plus" | F16 |
| `Rectangle::square(3)` | "Rectangle colon colon square of three" | F19, F20 |
| `String::from` | "String colon colon from" | F19 |
| `std::fmt` | "standard colon colon f-m-t" | F20 |
| `>`, `>=` | "strictly greater than", "greater than or equal" | F18 |

## Appendix C: Build plan

A Remotion project in `products/name-the-parts/part2/video/`, from the current Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (timing, `stills.mjs`, `frame.mjs`, `meta.mjs`). Keep the palette as in §0.
2. **The shared Rust kit, `rust.tsx`,** used by all ten Rust videos: a Rust highlighter (keywords violet, types teal, literals and strings gold, functions and macros blue, attributes dim violet, lifetimes orange, comments dim; ligatures off); `RustCard` (the code card, with highlighted spans, optional gutter line numbers, and in-place token rewrites for S3-1 and S3-2); `TermCard` (the terminal card, with a title bar); and `RustcMsg` (the compiler message card: header, `-->` and `|` gutters, carets and dashes with labels, `= note:` and `= help:`, `help:` with `+` suggestion lines, each part addressable so it can set on its own word). For this video, also `motifs.tsx`: `Rect` (a rectangle to scale, 6 px per unit, with edge labels, a car variant seen from above, and a bay variant in ruled lines) and the countdown ring (the kit's `Ring`).
3. **Audio.** Copy `deck/audio/F01.mp3 … F23.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 23 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F23`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'19.52s'`, the word's start as written in this outline); a helper `at('Which', 19.52)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F10 (10.684–14.681 s), F13 (11.729–15.726 s) and F18 (5.407–9.404 s) each have one 4.0 s gap. The countdown ring runs exactly over it; every other element in the scene is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `cylinder` (S1-2, F04): on the pair's drum only, 19.52–21.52 s, its rotation driven by the frame, then held;
   - `pageTurn` (S2-2, F07): on the message card only, 11.04–12.1 s, from the `Display` page to the `Debug` page;
   - `thermalVision` (S2-4, F09): on the code card only, 0.72–2.4 s, easing out by 2.80 s;
   - `grayscale` (S2-5, F10): on `rect1`'s outline and label only, 18.96–19.96 s, then held at full grey;
   - `shadowsHighlights` (S3-5, F15): whole frame, 25.28–27.3 s, then held;
   - `xyTranslate` (S3-7, F17): on the two car layers, 28.72–29.5 s for `rect2` and 31.68–32.5 s for `rect3`, offsets from the cars' parked positions to the bay's corner.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, code, output and messages exactly as in Appendix A); then render to `out/print-it-then-teach-it.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 11:38.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **As built (Remotion storyboard, 2026-12-11).** Built in `video/src/scenes/s0–s5.tsx` with the shared Rust kit (`rustkit.tsx`, unchanged) plus `video/src/motifs.tsx` (custom rows inside RustCard/TerminalCard for in-place rewrites, `Msg` = the compiler message card set in parts with rustkit's `paintRustc`, the rectangle/car/bay drawings). Deviations from the slides above:
   - **Colours:** the kit's role colours replace the outline's hexes (strings soft gold #e8d48a; `#[derive(Debug)]` coloured by the kit's highlighter, `derive` blue and `Debug` teal, not dim violet; terminal ground #101216).
   - **Type sizes:** where a card's lines are long or many, code is below 30 px: S1-3 whole program 26 px (20 lines; the struct is first shown alone at 40 px), S2-4 28 px, S3-5 28 px, S3-7 26 px; compiler messages 24–26 px. S5-1's pull-back shows the whole program at 0.64 scale.
   - **S0-1:** the bars lie on a floor to the right of the code card (the terminal takes the space below it); no headline (cold open).
   - **S1-2:** the pair travels down the right of the card, not under it; the drum is plain DOM when still, and `cylinder` (radius 120, `render: 'front'`, 1.5 turns) runs only 19.52–21.52 s, ending with `50` at the front.
   - **S1-3:** at s2 the large struct card gives way to the whole program; the `main`/`area` panels sit to its right.
   - **S2-1:** at s2 the code and message cards shrink to 0.68 to make room for the lone `30` and the checklist.
   - **S2-2:** while the `:?` flies up from the note, the message's other rows dim so it never crosses readable text. `pageTurn` worked as planned (fold moved corner to corner, 11.04–12.10 s), the fresh page drawn underneath.
   - **S2-4:** under `thermalVision` the other lines are darkened so `30 * scale` (drawn white and glowing) is the hottest; the handed-back `60` settles just outside the card beside line 10, with a leader, instead of on top of the code. Line numbers are drawn in a gutter by indenting the card's code four columns.
   - **S2-5:** `grayscale` as planned (18.96–19.96 s); afterwards the outline is held grey in plain colour.
   - **S3-3:** chips swap in the slot by cross-fading; only the first `&mut self` travels (round the card's right side and in from above, so it crosses no code). The rectangle sits lower right; the strained width shows red.
   - **S3-4:** the falling `Rectangle`s fade within one row; the two buried functions fly to the `impl` card's edge and its two signatures light, rather than landing on top of its text.
   - **S3-5:** `shadowsHighlights` is a whole-frame tone curve and cannot pick out regions, so it pulses over 25.28–27.30 s (shadows to −0.9, highlights to +0.7, and back) while plain overlays carry the lasting meaning: a shadow over the rectangle's field and its labels, a light on the `fn width` line. The "other code" box and its two arrows sit below the rectangle.
   - **S3-7:** the cars are parked below the bay (not beside it) so no car crosses another; `xyTranslate` drives `rect2` in (28.72–29.52 s), `rect2` drives back out in plain motion at 30.30 s, then `xyTranslate` drives `rect3` up and across (31.68–32.48 s), its overhang shown as the bay's side line in red.
   - **S4-1:** the dashed `self` slot opens inside the signature at 7.52 s and closes at s1; the `Rectangle` tags sit to the right of each `Self`, not under them.
   - **S5-1:** the camera run is a close-up inside a visible masked window (x 60–1860, y 128–1008, soft top and bottom edges), the card translated and scaled within it, labels to the card's right. At s1 the window cross-fades (about 0.5 s) to the whole card at 0.64 scale, fully in frame (y 140–998), instead of a continuous pull-back that would clip the card at the frame edge.

## Appendix D: Decisions

- **Title.** *Print It, Then Teach It*, the old deck's title, kept: the recorded voice opens F02 with it.
- **Recorded lines that break a rule:** none that must change. Two point outside the video and are left as recorded, with nothing on screen following them: F19 "You've met these already: String colon colon from is one" (assumes the viewer has used `String::from`; the screen shows the call with *an associated function too*, no "already") and F21 "The pattern earns its keep later, once traits and generic types come into the picture" (a forward reference; the screen stops at *no reason to split here*). F10's "the fix from before" points back within this video (S2.4). The voice names no person, no source, no section and no other video.
- **No new Rust.** Every snippet, output and message on screen is one the old deck showed. The in-place rewrite in S3-1 runs between two of the old deck's own snippets (the free `area` of S1-3 and the method of S3-1). The S3-8 note writes `>=` as the old deck did, in a note, not as code that was run. S4-3 fuses the two blocks' outlines rather than showing a merged block, since a one-block version with only `area` and `can_hold` was not in the old deck.
- **On screen versus the old reveal.js deck:**
  - The old gold marks and caption (F01) become two loose bars that meet and part; the old four numbered circles (F02) become a lesson card's four bookings.
  - The old two calls with a ✗ (F03) gain the mismatched third rectangle; the old gold marks on `.0` and `.1` (F04) become a drum under `cylinder`, and the two drawings (30 × 50, 50 × 30) carry the old caption about drawing.
  - The old boxed `&rect1` (F05) becomes a window from `area` onto `main`'s rectangle.
  - The old green caption under E0277 (F06) becomes a blank format checklist; the old second terminal (F07) becomes the same card's page turned (`pageTurn`); the old second terminal for `{:#?}` (F08) becomes the one-line output unfolding.
  - The old three dim notes for `dbg!` (F09) become the `thermalVision` look inside, the value handed back to line 10, and two stream lanes; the old ✗ and E0382 (F10) gain `rect1` drained to `grayscale`.
  - The old lilac marks (F11) become the function sliding into the block; the old three receiver cards (F12) become a dual-control car's mirror, second brake and take-over; the old green `&mut self` and E0594 (F13) gain the rectangle stretching, springing back or driving off.
  - The old two cards (F14) gain the long file the functions are gathered out of; the old teal and lilac marks (F15) gain `shadowsHighlights`.
  - The old dim C lines (F16) are kept, as the old outline's open choice settled, and get a manual gate and an automatic selector.
  - The old three rectangles drawn from one corner (F17) become a bay and two cars moved in with `xyTranslate`; the old ✗ and `>` note (F18) become a car on the lines.
  - The old notes for `square` (F19) gain the square drawn from nothing and `new` falling back to plain colour; the old two columns (F20) become direction signs; the old caption for two blocks (F21) becomes two outlines fusing.
  - The old labels beside the whole program (F22) become a camera run down it; the old recap list (F23) becomes a licence with four entries.
- **Colours.** One palette for all ten Rust videos, from the Remotion kit. Changes from the old deck: macros are blue with functions (the old deck drew `println!` and `dbg!` rose, which here is kept for errors only); `new` in S4-1 ends in plain white, not the old caption's violet, since the point is that it is not a keyword; the old deck's error rose, help blue and note dim become red, green and dim. Strings stay gold, as the old deck drew them.
- **Old outline's open choices that touch this video:** the title stays *Print It, Then Teach It*; the C and C++ comparison stays two dim lines (`obj.f()`, `ptr->f()`) before the Rust equivalence.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `cylinder` the order nobody marked, `pageTurn` one error giving way to the next, `thermalVision` looking inside, `grayscale` the moved value, `shadowsHighlights` private and public, `xyTranslate` the fit tested by moving one rectangle into another.
- **Device collisions avoided.** The first video of this pair (*Name the Parts*) draws from an architect's drawing office (plan sheets, rooms, title blocks, pins, tracing paper, a plan copier, demolition dashes, grid bubbles, site boundaries, a revision cloud, general notes); none appears here. Earlier videos used a stack of frames, keys handed over, a bicycle dock, a signpost where two routes meet, and stamps; S4-2's signs are direction signs for a path, not a meeting point, and nothing is stamped.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 0 (cold open: `area(width1, height1)` → 1500) | 93 |
| F02 | S0.2 | 0 (title, road map) | — |
| F03 | S1.1 | 1 (loose variables) | 93 |
| F04 | S1.2 | 1 (a tuple) | 93–94 |
| F05 | S1.3 | 1 (a struct, borrowed) | 94 |
| F06 | S2.1 | 2 (`{}` fails, E0277 Display) | 95 |
| F07 | S2.2 | 2 (`{:?}` fails, E0277 Debug) | 95 |
| F08 | S2.3 | 2 (`#[derive(Debug)]`, `{:#?}`) | 95–96 |
| F09 | S2.4 | 2 (`dbg!`) | 96–97 |
| F10 | S2.5 | 2 (pause 1, E0382) | 96–97 (extended) |
| F11 | S3.1 | 3 (a method) | 97 |
| F12 | S3.2 | 3 (`&self`, three receivers) | 97–98 |
| F13 | S3.3 | 3 (pause 2, E0594, E0596) | 98 (extended) |
| F14 | S3.4 | 3 (why methods) | 98 |
| F15 | S3.5 | 3 (a method named like a field, getters) | 98–99 |
| F16 | S3.6 | 3 (no `->` operator) | 99 |
| F17 | S3.7 | 3 (more parameters, `can_hold`) | 99–100 |
| F18 | S3.8 | 3 (pause 3) | 100 (extended) |
| F19 | S4.1 | 4 (associated functions) | 100–101 |
| F20 | S4.2 | 4 (`::` versus `.`) | 101 |
| F21 | S4.3 | 4 (several `impl` blocks) | 101 |
| F22 | S5.1 | 5 (the finished program) | — |
| F23 | S5.2 | 5 (recap) | — |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the rectangle, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | two loose bars swinging into a rectangle's corner and falling apart | — |
| S0-2 | a learner's lesson card with four lessons booked as named | — |
| S1-1 | a rectangle assembled from the sides of two others, accepted and wrong | — |
| S1-2 | the pair `(30, 50)` round a turning drum with no end marked first; two drawings, same area (callback S0-1) | `cylinder` |
| S1-3 | `area` reading `main`'s rectangle through a window; the numbers copied, the rectangle never leaving | — |
| S2-1 | an instructor's checklist of format questions, left unticked | — |
| S2-2 | the error page turned over to the next error; `:?` lifted from the note (callback S2-1) | `pageTurn` |
| S2-3 | `#[derive(Debug)]` dropped where the help marked (callback S2-2); one output line unfolding into rows | — |
| S2-4 | a thermal look inside; the `dbg!` line built part by part; the value handed back; two stream lanes | `thermalVision` |
| S2-5 | the moved value drained of colour, the name left behind (pause ring) | `grayscale` |
| S3-1 | the free function sliding into its type's `impl` block, its parameter closing up to `&self` (callback S1-3) | — |
| S3-2 | `&self` unfolding to `self: &Self`; a dual-control car's mirror, second brake and take-over | — |
| S3-3 | the rectangle stretching, springing back or driving off under each receiver (pause ring) | — |
| S3-4 | the repeated type falling away; functions gathered out of a long file into one block | — |
| S3-5 | the field in shadow, the method in the light | `shadowsHighlights` |
| S3-6 | a manual gear gate for `.` and `->`, replaced by an automatic selector for `&`, `&mut`, `*` | — |
| S3-7 | `rect1` as a parking bay; `rect2` and `rect3` driven in to test the fit | `xyTranslate` |
| S3-8 | a car exactly the bay's size on the lines: touching is a fault (pause ring; callback S3-7) | — |
| S4-1 | a square built from a size alone, no instance on screen; `new` falling back to plain colour | — |
| S4-2 | a road direction sign for each `::` path, `Rectangle` › `square` and `std` › `fmt` | — |
| S4-3 | two block outlines fusing into one and parting again | — |
| S5-1 | one camera run down the finished program, each part labelled; the square inside `rect1` (callback S4-1) | — |
| S5-2 | four entries added to a driving licence, one per skill | — |
