# Borrow, Don't Take
### References in Rust: using a value without owning it, read-only by default, `&mut`, one writer or many readers, why that rules out data races, a borrow that lasts until its last use, and why a reference can never dangle
*An explainer for "References and Borrowing" in* The Rust Programming Language, *3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 77–82). Code, compiler messages and outputs are the old deck's, from rustc/cargo 1.98.1 (edition 2024) runs, with the measured run-time facts of the old outline (Appendix A).*

A rendered video (Remotion, 1920×1080) of 17 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 17 files `F01.mp3` … `F17.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 2", no "last time". The one fact it needs from before, that passing a `String` moves it, is stated in S0.1 as the reason for the tuple. The screen never says "the book", "chapter", "appendix", "listing", "figure" or a section name; page tags like *[pp. 79–80]* are production notes only. Two recorded lines point beyond the video (F15, F17); they stay as recorded and are not illustrated (Appendix D).
- **No people.** The recorded voice names none; "a person" you borrow from (F04), "a user" (F17) and "the people reading" (F11) are roles. Anything drawn is a dock, a bike, a key fob, a clip, a ring, a plate or a diagram, never a figure.
- **Forward references are dropped** on screen. F17's tease of a reference to part of a value is not drawn, and F15's aside that lifetimes are "a topic of their own" gets no picture.
- **Code is exact.** Every Rust snippet, terminal line and compiler message on screen is the one the old deck showed, from the real rustc/cargo 1.98.1 runs. No output is invented. Anything drawn that is not real output is labelled: the docking station, bikes, key fobs, terms-of-hire plate and log strip (*illustration*), the data-race circles (*illustration*), the scope rings and the read clips (*illustration*), and the reader's window in S3-7 (*illustration*: what `r1` would see).
- **The voiceover is fixed.** Same 17 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (25.60 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "ampersand" (18.04 s)*). Nothing is scheduled past a scene's recorded end.
- **Two pause beats** (S3.3, F09, and S3.7, F13), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a hand-back keyed out of a return trip, an address followed hop by hop, a drop that finds nothing to drop, a borrowed value that won't take new bytes, a second unlock refused, the race living only where three conditions overlap, an inner scope closing before the next borrow, read clips holding a write clip open, a scope bar cut back to the last use, a value burnt away from under its reference. None is decoration.
  - No device is used twice, in this video or in its two companions (*One Owner at a Time*, *A Window, Not a Copy*). The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-2 recalls S1-1's diagram; S4-2 recalls S4-1's code; S5-2 recalls S1-1's heap row).
  - The metaphor world of this video is **a bicycle-share scheme**: a value is a bike in its dock, the owner is the dock it belongs to, a reference is a ride (the bike out and back to the same dock, never owned), a mutable reference is the one key fob that unlocks it, the rules of references are the terms of hire on the station's post, and the borrow checker's refusals are lines in the station's log. Plain code motion (a token marked, a label set under a caret, a scope bar retracting) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a piano tuner's workshop, a classroom, canal locks, moving house, a film editor's cutting room, a drawing office, a driving school) or of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp or rows of status chips; no reference arrow reeling or retracting into its value; no stamp of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `colorKey` (S0-1): the `String`'s blue keyed out of the return trip, leaving only the length coming back: nothing handed back;
    - `lut` (S2-1): the borrowed value graded through a cold, read-only look while the voice says references are immutable by default;
    - `radialProgressivePixelate` (S3-2): the data race at the centre of the three conditions breaking up from its middle outward: races vanish when you look for them;
    - `rings` (S3-3): the two nested scopes drawn as rings round the code, the inner one closing at its brace before the second `&mut` is made;
    - `uvTranslate` (S3-5): the bytes of a growing `String` sliding to a new place inside the heap strip, out from under the readers;
    - `filmBurn` (S4-1): the dropped `String` burnt away from under the reference that was returned to it, the video's one "fault" beat.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Inside Rust code, symbols stay exactly as rustc prints them.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 8:26.1 of recorded speech (506.1 s over 17 frames, including the two 4 s pauses), about **8:37** with ~0.65 s per scene for tails and gaps. 6 sections, 17 slides. |
| **Assumed audience** | Has written code in another language and has seen `let`, `fn` and `println!`. Knows, or accepts from S0.1, that passing a `String` to a function moves it. |
| **Thesis** | You can use a value without owning it: a reference is an address you follow, and making one is borrowing. References are read-only unless they are `&mut`; at any time there is one `&mut` or any number of `&`, never both, which rules out data races; a reference lasts until its last use; and a reference can never outlive what it points at. The compiler checks all of it before the program runs. |
| **One-line answer** | Borrow, don't take: many readers or one writer, never longer than the owner lives, checked when compiling. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Reference** (`&`, an address you follow to data some other variable owns) and **borrowing** (creating one).
- **Mutable reference** (`&mut`), **immutable** (read-only) by default.
- **Data race**, **undefined behaviour**.
- A reference's **scope**: from where it is made to its last use.
- **Dangling** pointer or reference; **lifetime** (named only, in the E0106 message); **owned value**.
- **Borrow checker**; error codes **E0596**, **E0499**, **E0502**, **E0106**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `&`, `&mut`, `->` and `{r1}` look as typed. At most 9 lines in a code card (S1.1, S2.2, S3.6).
- **Compiler messages in rustc's own layout**: the `error[E…]` header, the line-number gutter, the source lines, the `--`/`^^` underlines and their labels, `= help:` and `help:` lines; trimmed of trailing `For more information…` lines, as the old deck did.
- **Memory diagrams** as in the series: a reference is a violet stack entry with one row, `ptr •`; the `String` a gold entry `ptr • · len 5 · capacity 5`; its bytes blue cells with their indices.
- **Captions are plain English,** at most ~3 lines beside a card.
- **Spoken forms:** ampersand (`&`), ampersand mut (`&mut`), ampersand String (`&String`), s-one (`s1`), r-one, r-two, r-three (`r1`, `r2`, `r3`), E zero four nine nine (E0499), calculate length, some string. The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit (`kit.tsx` `C`): near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust-book videos,** with the kit's hex values:
  - **keywords** violet #b39dff (`let`, `mut`, `fn`, and `&`);
  - **types** teal #5ec4b6 (`String`, `usize`);
  - **values and literals** gold #ffbf5e: numbers, and strings and chars too, as the old deck drew them (its one literal colour, `--a`);
  - **functions and macros** blue #6aa9ff (`println!`, `String::from`, `calculate_length`);
  - **comments** dim #a3a9b6;
  - **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e; **success** green #5fd99a;
  - **code card** panel #1f232b with a Rust-orange edge #e08a5b; **terminal panels** a darker ground #111318 with slate #9aa3b5 chrome and title;
  - **memory**: the stack gold #ffbf5e, the heap and pointers blue #6aa9ff, `&` references violet #b39dff, `&mut` references gold #ffbf5e with a violet `&`.
  - The countdown ring is amber, the kit's #ffbf5e, and appears only in S3.3 and S3.7.
- **The bike-share pictures are drawn flat,** in thin outlines of the same palette: a docking station as a low rail with numbered docks and a lamp each, bikes as two circles and a frame, key fobs as small rounded tabs. No people, no scheme names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all Rust: a dark panel with an orange edge, highlighted token by token (roles above); lines can be lit with a soft bar and a token can take a coloured mark.
2. **The terminal card.** A darker panel with three slate dots and a title (*output*), printing real output line by line.
3. **The compiler message card.** rustc's message laid out as rustc prints it: a red `error[E…]` header, a slate gutter, the source lines, red underlines with their labels, and `help:` lines (gold for `= help:`, green for a suggested fix). In S2.1, S3.1, S3.4, S3.7 and S4.2.
4. **The memory diagram.** A violet reference entry, the gold `String` entry and its blue heap bytes, joined by arrows. First drawn in S1.1; appears in S1.2, S2.1, S2.2, S3.5 and S4.1.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S3.3 and S3.7. Nothing else is in the top-right while it is up.

### Running examples (all as the old deck showed them)
- **`calculate_length(&s1)`** with `s: &String` (S0, S1).
- **`change(&s)` / `change(&mut s)`** and `push_str(", world")` (S2).
- **`let mut s = String::from("hello");`** with `r1`, `r2`, `r3` borrowing it in turn (S3).
- **`dangle()`** and **`no_dangle()`** (S4).

### Pause beats (4 s countdown ring)
1. **S3.3, does this compile?** `r1` is a mutable reference to `s`, made inside its own pair of curly brackets; after them, `r2` is another mutable reference to `s`. *Does this compile?* *(Yes. `r1` goes out of scope at its closing bracket, so by the time `r2` is made there's only ever one mutable reference at a time. Curly brackets are one way to make a new scope, and so to allow several mutable references, just not simultaneous ones.)*
2. **S3.7, one line moved.** `r1` reads `s`; then `r3`, a mutable reference, pushes `'!'` onto it; then `r1` is printed. *Does this compile?* *(No. `r1` is used in the last line, so its borrow lasts until then, and that overlaps `r3`. Error E0502 again: cannot borrow `s` as mutable because it is also borrowed as immutable. If it were allowed, `r1` would be reading a `String` that changed under it.)*

---

## S0. Cold open (~0.9 min) *[p. 77]*

**S0.1: Must you hand it back?**
- A function that only wants a `String`'s length. Passing the `String` moves it, so the function must hand it back with its answer, in a tuple:
  ```rust
  fn calculate_length(s: String) -> (String, usize) {
      let length = s.len();
      (s, length)
  }
  ```
- A better way: an `&` in front of the type, and in front of the argument at the call; the function looks at the `String` without taking it:
  ```rust
  fn calculate_length(s: &String) -> usize {
      s.len()
  }
  ```
  `let len = calculate_length(&s1);`
- `main` keeps its `String`, and the function returns just the length.

*Voiceover (recorded, F01, 29.44 s; cues s1 16.16 · s2 25.60):*
> Here's a function that only wants to know how long a String is. Under Rust's ownership rules, passing the String in moves it, so the function has to hand it back along with its answer, in a tuple. Every function that looks at a value would need the same ceremony. {s1} There's a better way. Put an ampersand in front of the type, and in front of the argument when you call it, and the function can look at the String without taking it. {s2} main keeps its String, and the function returns just the length.

*Animation, slide S0-1 · Must you hand it back?*
- On "function" (0.64 s) the code card with the tuple version. On "passing" (5.96 s) a violet arrow runs from a small `main` stub at the left into the function, carrying a blue chip `String`; on "back" (9.52 s) a return arrow runs back out carrying two chips, blue `String` and gold `usize`; on "tuple." (11.48 s) `(String, usize)` and `(s, length)` take red marks. On "Every" (12.32 s) a dim header sets above: *must you hand it back every time?*
- s1 (16.16 s): on "better" (16.48 s) a second card sets below, the borrowed version; on "type," (19.28 s) its `&` lights violet; on "argument" (20.96 s) `let len = calculate_length(&s1);` sets under it, its `&` violet too; on "without" (24.00 s) the tuple card dims to a third.
- **The device: the hand-back keyed out of the return trip.** s2 (25.60 s): on "keeps" (26.08 s) `colorKey` keys the blue out of the return arrow's layer, 26.08–27.60 s, so the `String` chip melts out of it and only the gold `usize` rides back; on "String," (26.76 s) the `String` chip shows where it always was, beside the `main` stub, captioned *main keeps its String*.
- On "length." (28.88 s) a caption under the return arrow, *just the length: nothing handed back*.

**S0.2: Title and road map**
- That `&` makes a reference. The title, *Borrow, Don't Take*.
- Five stops: what a reference is, and borrowing; read-only by default; mutable references; many readers, or one writer; why a reference can never point at memory that's gone.

*Voiceover (recorded, F02, 26.88 s; cues s1 5.04):*
> That ampersand makes a reference, and this is all about references. {s1} First, what a reference is, and why using one is called borrowing. Then the fact that references are read-only by default. Then mutable references, which can change what they point to. Then the rule that limits them: many readers, or one writer. And last, why a reference in Rust can never point at memory that's already gone.

*Animation, slide S0-2 · Title and road map*
- On "ampersand" (0.32 s) a single violet `&` sets large, centre; on "reference," (1.44 s) it slides up to the upper third, and on "references." (3.76 s) the title *Borrow, Don't Take* sets beside it.
- **The device: a docking station with five docks, each lit as its stop is named** (*illustration*). s1 (5.04 s): the station slides in under the title, five empty docks with dark lamps; on "reference" (6.00 s) dock 1 lights violet, *1 · references and borrowing*; on "read-only" (11.44 s) dock 2, *2 · read-only by default*.
- On "mutable" (13.84 s) dock 3 lights gold, *3 · `&mut`*; on "many" (19.28 s) dock 4, *4 · many readers, or one writer*.
- On "never" (24.48 s) dock 5 lights red, *5 · never dangling*. Nothing moves after "gone." (26.40 s).

---

## S1. References (~1.1 min) *[pp. 77–78]*

**S1.1: A reference**
- The full version:
  ```rust
  fn main() {
      let s1 = String::from("hello");
      let len = calculate_length(&s1);
      println!("The length of '{s1}' is {len}.");
  }

  fn calculate_length(s: &String) -> usize {
      s.len()
  }
  ```
- A reference is like a pointer: an address you follow to data another variable owns. `s` points at `s1`, and `s1` points at the heap.
- On a 64-bit machine a `&String` is 8 bytes, one address (measured). Unlike a raw pointer, it always points at a valid value for as long as it lives. Output: `The length of 'hello' is 5.`

*Voiceover (recorded, F03, 39.36 s; cues s1 12.32 · s2 23.36):*
> Here's the full version. main makes s-one, and passes ampersand s-one to calculate length, whose parameter has the type ampersand String: a reference to a String. {s1} A reference is like a pointer: an address you can follow to reach data that some other variable owns. Here, s points at s-one, and s-one points at the heap. {s2} On a sixty-four bit machine, a reference to a String is just eight bytes, a single address. Unlike a raw pointer, though, a reference is guaranteed to point at a valid value for as long as it lives. The program prints: the length of hello is five.

*Animation, slide S1-1 · A reference*
- On "version." (0.72 s) the code card; on "s-one," (2.64 s) line 2 lights; on "ampersand" (4.24 s) `&s1` takes a violet mark; on "ampersand" (8.64 s) `&String` in the signature does too; on "reference" (10.56 s) a violet caption beside it, *a reference to a `String`*.
- **The device: the address followed hop by hop.** s1 (12.32 s): the memory diagram (recurring 4) builds under the card: a violet stack entry `s` with one row, `ptr •`, then `s1`, `ptr • · len 5 · capacity 5`, then the heap row `h e l l o`. On "follow" (15.20 s) a small violet dot leaves `s`'s `ptr`; on "s-one," (20.16 s) it lands on `s1`'s entry, drawing the first arrow behind it; on "heap." (22.48 s) it runs along `s1`'s arrow to the first heap cell.
- s2 (23.36 s): on "eight" (26.88 s) `s`'s single row is bracketed *8 bytes: one address* (measured), beside `s1`'s three rows; on "guaranteed" (31.92 s) a green line under the violet arrow, *always points at a valid value*.
- On "prints:" (36.60 s) a terminal card (recurring 2), *output*, prints `The length of 'hello' is 5.`, complete by "five." (38.64 s).

**S1.2: Borrowing**
- At the end of `calculate_length`, `s` goes out of scope, but it doesn't own the `String`, so nothing is dropped:
  ```rust
  fn calculate_length(s: &String) -> usize { // s: a reference to a String
      s.len()
  } // s goes out of scope, but owns nothing: nothing is dropped
  ```
- The `String` still belongs to `s1`, and `main` keeps using it; nothing has to be handed back.
- Creating a reference is called borrowing: you use it, you give it back, you never owned it.

*Voiceover (recorded, F04, 27.84 s; cues s1 4.56 · s2 17.76):*
> What happens when s goes out of scope at the end of calculate length? {s1} Nothing. s doesn't own the String, so there's nothing to drop. The String still belongs to s-one, and main can keep using it. And because the function never took ownership, it doesn't have to give anything back. {s2} Creating a reference is called borrowing. It's like borrowing something from a person: you can use it, and when you're done, you give it back. You never owned it.

*Animation, slide S1-2 · Borrowing*
- On "happens" (0.29 s) the code card, with S1-1's memory diagram below it (callback); on "scope" (1.84 s) the closing brace lights gold.
- s1 (4.56 s): on "Nothing." (4.56 s) a slate band passes from the brace over `s`'s entry, which fades, and stops at the edge of `s1`'s entry without touching it; on "drop." (8.00 s) the brace turns green. On "belongs" (9.68 s) `s1` and the heap row stay bright, labelled *still s1's: not freed*; on "back." (16.72 s) a dim note, *nothing to hand back*.
- **The device: a bike out of its dock and back to the same dock** (*illustration*). s2 (17.76 s): on "borrowing." (19.68 s) a violet card, *creating a reference = borrowing*, and beside it a docking station with one bike in a dock named `s1`. On "use" (23.52 s) the bike rolls out of the dock on a short loop; on "give" (25.36 s) it rolls back into the same dock and the lamp turns green.
- On "never" (26.72 s) the dock's nameplate, `s1`, pulses once: *you never owned it*.

---

## S2. Mutable references (~1.0 min) *[pp. 78–79]*

**S2.1: Try to change a borrowed value**
- `change` takes a reference to a `String` and tries to push more text onto it:
  ```rust
  fn main() {
      let s = String::from("hello");
      change(&s);
  }

  fn change(some_string: &String) {
      some_string.push_str(", world");
  }
  ```
- It doesn't compile:
  ```text
  error[E0596]: cannot borrow `*some_string` as mutable, as it is behind a `&` reference
  7 |     some_string.push_str(", world");
    |     ^^^^^^^^^^^ `some_string` is a `&` reference, so it cannot be borrowed as mutable
  ```
- Just as variables are immutable by default, so are references. The compiler's fix: `help: consider changing this to be a mutable reference`, `fn change(some_string: &mut String)`.

*Voiceover (recorded, F05, 30.48 s; cues s1 9.12 · s2 26.04):*
> So what if a function tries to change something it borrowed? Here, change takes a reference to a String, and tries to push more text onto it. {s1} It doesn't compile. Error E0596: cannot borrow some string as mutable, because it's behind an ampersand reference. Just as variables are immutable by default, so are references. You can't change something you've only borrowed to look at. {s2} The compiler also says how to fix it: make it a mutable reference.

*Animation, slide S2-1 · Try to change a borrowed value*
- On "function" (0.88 s) the code card; on "change" (4.40 s) `change(&s);` lights. On "push" (7.24 s) `push_str` takes a red mark, and beside the card the memory diagram shows the heap row `h e l l o` with a violet arrow into it from `some_string`; on "text" (7.76 s) the characters of `, world` gather at the row's end, waiting.
- s1 (9.12 s): on "compile." (9.60 s) the compiler message card (recurring 3) under the code; on "E0596:" (11.20 s) its header; on "behind" (16.04 s) the `^^^^^^^^^^^` under `some_string` and its label.
- **The device: the borrowed value graded read-only.** On "immutable" (19.60 s) the waiting characters press against the end of the heap row and bounce back; on "references." (21.60 s) `lut` grades the heap row and its violet arrow through a cold, read-only look (Appendix C), 21.60–25.40 s: everything reached through a `&` looks frozen. On "look" (25.12 s) the waiting characters fade.
- s2 (26.04 s): on "fix" (27.80 s) the green help line sets at the top right, `help: consider changing this to be a mutable reference`; on "mutable" (29.20 s) `fn change(some_string: &mut String)` sets under it, with `+++` in green under `mut`.

**S2.2: A mutable reference**
- Three things change: `s` is declared `let mut`; the call passes `&mut s`; the parameter's type is `&mut String`.
  ```rust
  fn main() {
      let mut s = String::from("hello");
      change(&mut s);
      println!("{s}");
  }

  fn change(some_string: &mut String) {
      some_string.push_str(", world");
  }
  ```
- It is clear at the call and in the signature that the function will change what it borrows. It compiles and prints `hello, world`.

*Voiceover (recorded, F06, 26.88 s; cues s1 2.88 · s2 7.68 · s3 22.56):*
> To allow it, three things change. {s1} s itself has to be mutable, so it's declared with let mut. {s2} The call passes ampersand mut s, a mutable reference, and the parameter's type is ampersand mut String. That makes it clear, at the call and in the signature, that this function will change the value it borrows. {s3} Now it compiles, and printing s afterwards gives hello, world.

*Animation, slide S2-2 · A mutable reference*
- On "three" (1.04 s) the code card with the fixed program, and a small tally beside it, *changes: 0 / 3*.
- **The device: three `mut`s lit as one matched set.** s1 (2.88 s): on "let" (6.40 s) the `mut` of `let mut s` lights gold, *1 / 3*. s2 (7.68 s): on "ampersand" (8.80 s) `&mut s` in the call lights, *2 / 3*; on "ampersand" (13.68 s) `&mut String` in the signature lights, *3 / 3*.
- On "clear," (16.48 s) a gold bracket joins the call's `&mut s` to the signature's `&mut String`; its two ends pulse in turn on "call" (17.44 s) and "signature," (18.40 s). On "borrows." (21.44 s) at the right, a gold reference entry `some_string` with an arrow to `s` (recurring 4), captioned *may change it*.
- s3 (22.56 s): on "compiles," (22.88 s) a green ✓; on "printing" (23.92 s) a terminal card, *output*, prints `hello, world` on "hello," (25.76 s).

---

## S3. Readers and writers (~3.7 min) *[pp. 79–80]*

**S3.1: One writer at a time**
- A mutable reference to a value allows no other reference to it at the same time:
  ```rust
  let mut s = String::from("hello");

  let r1 = &mut s;
  let r2 = &mut s;

  println!("{r1}, {r2}");
  ```
  ```text
  error[E0499]: cannot borrow `s` as mutable more than once at a time
  4 |     let r1 = &mut s;
    |              ------ first mutable borrow occurs here
  5 |     let r2 = &mut s;
    |              ^^^^^^ second mutable borrow occurs here
  7 |     println!("{r1}, {r2}");
    |                -- first borrow later used here
  ```
- The first borrow's later use is what makes the two overlap.

*Voiceover (recorded, F07, 32.24 s; cues s1 16.56):*
> Mutable references come with one big restriction. If you have a mutable reference to a value, you can't have any other reference to it at the same time. Here, r-one and r-two are both mutable references to s, and both are used. {s1} Error E zero four nine nine: cannot borrow s as mutable more than once at a time. The compiler shows where the first mutable borrow happens, where the second one happens, and where the first is used afterwards, which is what makes the two overlap.

*Animation, slide S3-1 · One writer at a time*
- **The device: one bike, one unlock** (*illustration*). On "restriction." (2.32 s) a docking station with one bike in a dock named `s`. On "mutable" (4.16 s) a gold key fob `&mut` touches the dock, the bike unlocks and the lamp turns green; on "other" (7.20 s) a second fob touches the same dock and the lamp turns red; on "time." (8.72 s) the caption *one writer at a time*.
- On "Here," (9.76 s) the code card; on "r-one" (10.48 s) `&mut s` in line 3 and on "r-two" (11.36 s) in line 4 take violet marks; on "used." (15.20 s) `println!("{r1}, {r2}");` lights.
- s1 (16.56 s): the compiler message card; on "E" (17.04 s) its header. Its labels set as named: on "first" (24.48 s) `------ first mutable borrow occurs here`, on "second" (26.72 s) `^^^^^^ second mutable borrow occurs here`, on "afterwards," (29.28 s) `-- first borrow later used here`.
- On "overlap." (31.44 s) a red bracket in the card's gutter joins the first label to the last: the stretch where both are live.

**S3.2: Why: data races**
- A data race needs three things at once: two or more pointers reach the same data at the same time; at least one of them writes; nothing keeps the accesses in order.
- The result is undefined behaviour, and races are hard to track down: they depend on timing and often vanish when you look for them.
- Rust won't compile code that could have one.

*Voiceover (recorded, F08, 30.88 s; cues s1 9.60 · s2 13.36 · s3 15.68 · s4 18.56):*
> Why so strict? Because it rules out a whole class of bugs called data races. A data race happens when three things are true at once. {s1} Two or more pointers reach the same data at the same time. {s2} At least one of them is writing to it. {s3} And nothing keeps those accesses in order. {s4} The result is undefined behaviour, and races are notoriously hard to track down, because they depend on timing and often vanish when you look for them. Rust won't compile code that could have one.

*Animation, slide S3-2 · Why: data races*
- On "races." (4.84 s) the heading *a data race needs all three*. **The device: three conditions as three circles; the race lives only where all three overlap** (*illustration*). On "three" (7.44 s) three empty circle outlines set, apart from each other.
- s1 (9.60 s): on "pointers" (10.16 s) the violet circle fills, *two or more pointers reach the same data at the same time*, and slides toward the centre. s2 (13.36 s): on "writing" (14.56 s) the gold circle, *at least one of them writes*, slides in to overlap it. s3 (15.68 s): on "nothing" (16.00 s) the red circle, *nothing keeps the accesses in order*, slides in; on "order." (17.68 s) the three-way overlap lights red: *a data race*.
- s4 (18.56 s): on "undefined" (19.52 s) the red centre reads *undefined behaviour*; on "timing" (25.28 s) it flickers once; on "vanish" (26.24 s) `radialProgressivePixelate` breaks the centre into coarser blocks from its middle outward until it is gone, 26.24–27.80 s.
- On "Rust" (28.16 s) a green bar slides across the overlap; on "compile" (29.04 s) the caption *Rust refuses to compile code that could race*.

**S3.3: Your turn: does this compile?** *(pause beat)*
- ```rust
  let mut s = String::from("hello");

  {
      let r1 = &mut s;
  }

  let r2 = &mut s;
  ```
  Question: does this compile?
- Answer: yes. `r1` goes out of scope at its closing bracket, so when `r2` is made there is only ever one mutable reference at a time. Curly brackets make a new scope, allowing several mutable references, just not simultaneous ones.

*Voiceover (recorded, F09, 35.96 s; cues s1 17.40; pause 13.40–17.40):*
> Your turn. Here, r-one is a mutable reference to s, made inside its own pair of curly brackets. After them, r-two is another mutable reference to s. Does this compile? `<gap 4>` {s1} Yes, it does. r-one goes out of scope at its closing bracket, so by the time r-two is made, there's only ever one mutable reference at a time. Curly brackets are one way to make a new scope, and so to allow several mutable references, just not simultaneous ones.

*Animation, slide S3-3 · Your turn: does this compile?*
- On "turn." (0.24 s) the code card with line 1; on "r-one" (2.00 s) lines 3–5 set, `{` / `    let r1 = &mut s;` / `}`; on "brackets." (6.96 s) those two braces take a violet tint; on "r-two" (9.04 s) line 7 sets. On "Does" (12.24 s) a gold question card at the right: *Does this compile?*
- Pause, 13.40–17.40 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: the scopes as rings, the inner one closing before the next borrow.** s1 (17.40 s): on "Yes," (17.40 s) a green ✓ *yes* replaces the question. On "r-one" (19.24 s) `rings` draws two concentric rings round the code, the inner one round `r1`'s braces and the outer round the whole block, 19.24–22.40 s; on "bracket," (21.56 s) the inner ring contracts to nothing at its closing brace, taking `r1`'s mark with it.
- On "r-two" (23.40 s) `&mut s` in line 7 takes a gold mark, alone inside the outer ring; on "time." (27.32 s) the caption *only ever one at a time*.
- On "Curly" (27.98 s) the inner braces glow; on "several" (31.80 s) a dim caption, *a new scope: several `&mut`, one after another*; on "simultaneous" (34.44 s) it adds *, just not at once*.

**S3.4: Readers and a writer**
- Ordinary references are fine, any number at once; but a mutable one made while they are still in use is refused:
  ```rust
  let mut s = String::from("hello");

  let r1 = &s; // no problem
  let r2 = &s; // no problem
  let r3 = &mut s; // BIG PROBLEM

  println!("{r1}, {r2}, and {r3}");
  ```
  ```text
  error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable
  4 |     let r1 = &s; // no problem
    |              -- immutable borrow occurs here
  5 |     let r2 = &s; // no problem
  6 |     let r3 = &mut s; // BIG PROBLEM
    |              ^^^^^^ mutable borrow occurs here
  8 |     println!("{r1}, {r2}, and {r3}");
    |                -- immutable borrow later used here
  ```
- The compiler points at the later use of `r1` that makes the borrows overlap.

*Voiceover (recorded, F10, 28.48 s; cues s1 16.08):*
> A similar rule covers mixing the two kinds. Here, r-one and r-two are ordinary references, and that's fine: any number of them can exist at once. But r-three is a mutable reference, made while the other two are still in use. {s1} Error E0502: cannot borrow s as mutable, because it is also borrowed as immutable. And again the compiler points at the later use of r-one that makes the borrows overlap.

*Animation, slide S3-4 · Readers and a writer*
- On "mixing" (1.36 s) the code card; on "r-one" (3.76 s) and "r-two" (4.56 s) the `&s` in lines 3 and 4 take green marks.
- **The device: read clips on the value, holding a write clip open.** Beside the card, a gold value block `"hello"`, named `s` (*illustration*). On "ordinary" (5.52 s) two violet clips `&` snap onto its top edge, one for `r1`, one for `r2`; on "number" (8.16 s) a third, ghostly clip snaps on and off: any number fit.
- On "r-three" (10.56 s) `&mut s` in line 5 takes a red mark; on "mutable" (11.68 s) a gold clip `&mut` swings toward the block; on "still" (14.28 s) it stops short, its jaw held open by the two violet clips still on.
- s1 (16.08 s): the compiler message card; on "E0502:" (16.32 s) its header; its labels set by "immutable." (22.32 s). On "later" (25.28 s) `-- immutable borrow later used here` lights under `{r1}`; on "r-one" (26.00 s) a violet thread runs from it up to `r1`'s clip, which pulses on "overlap." (28.24 s).

**S3.5: Many readers, or one writer**
- The rule: many readers, or one writer. Readers can't affect each other's reading; one mutable reference alone is fine too.
- Both at once is not allowed: the readers don't expect the value to change, and a writer could change it, or even make it move to a new place on the heap, as a growing `String` sometimes does.

*Voiceover (recorded, F11, 27.84 s; cues s1 14.72):*
> So the rule is: many readers, or one writer. Any number of ordinary references is fine, because nobody who is only reading can affect anyone else's reading. One mutable reference on its own is fine too. {s1} What isn't allowed is both at once. The people reading don't expect the value to change under them, and a writer could change it, or even make it move to a new place on the heap, as a growing String sometimes does.

*Animation, slide S3-5 · Many readers, or one writer*
- On "many" (1.20 s) the left panel: a gold value block `"hello"` with three violet `&` arrows into it, captioned *many readers*; on "one" (2.88 s) the middle panel: the same block with one gold `&mut` arrow, *one writer*.
- On "fine," (6.48 s) a green ✓ under the left panel; on "affect" (9.20 s) its three arrows glow one after another, none changing the others; on "fine" (13.52 s) a green ✓ under the middle panel.
- s1 (14.72 s): on "both" (16.16 s) the right panel: two `&` arrows and one `&mut` into one block, a red ✗, *both: refused*. On "change" (20.20 s) the block opens to show its heap row `h e l l o`, with dashed sight lines from the two readers resting on it.
- **The device: the bytes sliding out from under the readers.** On "move" (23.76 s) `uvTranslate` slides the heap row's bytes sideways inside the block's heap strip, 23.76–25.70 s, to a new place, while the readers' sight lines stay on the old spot, now empty; on "growing" (25.92 s) the moved row gains a cell at its end, *a growing `String` can move*; on "does." (27.36 s) the two stranded sight lines turn red.

**S3.6: A reference lasts until its last use**
- This compiles, with both kinds of reference:
  ```rust
  let mut s = String::from("hello");

  let r1 = &s;
  let r2 = &s;
  println!("{r1} and {r2}");
  // r1 and r2 are not used after this

  let r3 = &mut s;
  println!("{r3}");
  ```
  ```console
  hello and hello
  hello
  ```
- A reference's scope runs from where it is made to its last use, not to the closing bracket. `r1` and `r2` are finished before `r3` is made, so the borrows never overlap, and the compiler can see it.

*Voiceover (recorded, F12, 32.96 s; cues s1 12.00 · s2 24.80):*
> Now here's code that does compile, even though it has both kinds of reference. r-one and r-two are made and printed, and then r-three, a mutable reference, is made and printed. {s1} The key is that a reference's scope doesn't run to the closing bracket. It starts where the reference is made and lasts until the last time it's used. r-one and r-two are last used in the first print. {s2} So by the time r-three is made, they're finished, and the borrows never overlap. The compiler can see this, even before the end of the scope.

*Animation, slide S3-6 · A reference lasts until its last use*
- On "compile," (1.72 s) the code card; its lines light as named: on "r-one" (4.96 s) and "r-two" (5.76 s) lines 3–4, on "printed," (7.24 s) line 5, on "r-three," (8.24 s) line 8, on "printed." (11.08 s) line 9.
- **The device: a scope bar cut back to the last use.** s1 (12.00 s): on "scope" (13.84 s) a faint violet bar runs in the gutter beside `r1` and `r2` from line 3 all the way down to the card's last line, as far as a closing bracket would reach; on "bracket." (15.44 s) a dashed tick at its foot, *not here*. On "starts" (16.68 s) the bar's top end pins to line 3; on "last" (19.48 s) its lower end retracts up the gutter and stops at line 5; on "print." (24.08 s) it snaps solid there, *until their last use*.
- s2 (24.80 s): on "r-three" (25.52 s) a gold bar starts at line 8, below the end of the violet one, with a clear gap between them; on "overlap." (28.64 s) the gap is bracketed green, *no overlap: compiles*.
- On "compiler" (29.92 s) a terminal card, *output*, prints `hello and hello` and `hello`; on "end" (31.92 s) the card's foot glows faintly where the scope ends, with nothing left to end there.

**S3.7: Your turn: one line moved** *(pause beat)*
- ```rust
  let mut s = String::from("hello");

  let r1 = &s;
  let r3 = &mut s;
  r3.push('!');
  println!("{r1}");
  ```
  Question: does this compile?
- Answer: no. `r1` is used in the last line, so its borrow lasts until then and overlaps `r3`:
  ```text
  error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable
  6 |     println!("{r1}");
    |                -- immutable borrow later used here
  ```
- If it were allowed, `r1` would be reading a `String` that changed under it.

*Voiceover (recorded, F13, 35.80 s; cues s1 15.80; pause 11.81–15.80):*
> Your turn. r-one reads s. Then r-three, a mutable reference, pushes an exclamation mark onto it. Then r-one is printed. Does this compile? `<gap 4>` {s1} No. r-one is used in the last line, so its borrow lasts until then, and that overlaps r-three. Error E0502 again: cannot borrow s as mutable because it is also borrowed as immutable. If it were allowed, r-one would be reading a String that changed under it.

*Animation, slide S3-7 · Your turn: one line moved*
- On "turn." (0.32 s) the code card with line 1; the rest set as named: on "reads" (1.84 s) `let r1 = &s;`, on "r-three," (3.84 s) `let r3 = &mut s;`, on "exclamation" (6.72 s) `r3.push('!');`, on "printed." (9.76 s) `println!("{r1}");`. On "Does" (10.72 s) a gold question card at the right: *Does this compile?*
- Pause, 11.81–15.80 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- s1 (15.80 s): on "No." (15.80 s) a red ✗ *no* replaces the question. On "last" (17.96 s) `{r1}` in the last line takes a violet mark, and on "lasts" (19.80 s) a violet bar grows down the gutter from line 3 to it; on "overlaps" (21.72 s) the stretch where it passes `r3`'s two lines turns red.
- On "E0502" (24.20 s) the compiler message card sets under the code, header first; on "immutable." (30.72 s) its `-- immutable borrow later used here` label.
- **The device: the reader's view changing under it.** On "allowed," (31.88 s) a small window labelled `r1` (*illustration*: what `r1` would see) shows `hello`; on "changed" (34.84 s) the `!` from `r3.push('!')` drops into the shared value and the window jumps to `hello!`, edged red: *changed under the reader*.

---

## S4. Dangling references (~1.0 min) *[pp. 81–82]*

**S4.1: A dangling reference**
- In languages with pointers it is easy to make a dangling pointer: one that points at memory already freed or handed to someone else.
- An attempt in Rust: `dangle` makes a `String` and returns a reference to it:
  ```rust
  fn main() {
      let reference_to_nothing = dangle();
  }

  fn dangle() -> &String {
      let s = String::from("hello");
      &s
  }
  ```
- `s` is created inside `dangle`, so at its closing bracket `s` is dropped and its memory freed; the returned reference would point at nothing valid. In Rust that never gets past the compiler.

*Voiceover (recorded, F14, 29.84 s; cues s1 15.28 · s2 23.76):*
> In languages with pointers, it's easy to make a dangling pointer: one that points at memory that has already been freed, or handed to someone else. Here's an attempt in Rust. dangle makes a String, s, and returns a reference to it. {s1} But s is created inside dangle, so at dangle's closing bracket, s goes out of scope and is dropped, and its memory is freed. {s2} The reference we return would point at nothing valid. In Rust, that never gets past the compiler.

*Animation, slide S4-1 · A dangling reference*
- On "dangling" (2.84 s) a grey caption, *a dangling pointer: points at memory that is gone*. On "attempt" (9.44 s) the code card; on "dangle" (11.12 s) `dangle()` lights; on "String," (12.00 s) line 6 lights; on "returns" (13.68 s) `&s` takes a violet mark, and the memory diagram builds at the right: a violet entry `returned &` whose arrow points at `s` (`ptr • · len 5 · capacity 5`) and its heap row.
- s1 (15.28 s): on "inside" (16.56 s) a faint outline wraps `dangle`'s body, *s lives in here*; on "closing" (18.84 s) `dangle`'s closing brace takes a red mark, *s dropped here: memory freed*.
- **The device: the value burnt away from under its reference.** On "dropped," (21.44 s) `filmBurn` burns through `s`'s entry and its heap row, 21.44–23.40 s, leaving a dark hole; the violet arrow of the returned reference still ends in it.
- s2 (23.76 s): on "nothing" (25.68 s) the arrowhead flickers in the empty hole; on "valid." (26.08 s) a red ✗; on "never" (28.08 s) a green line, *Rust: never past the compiler*.

**S4.2: The compiler catches it**
- ```text
  error[E0106]: missing lifetime specifier
  5 | fn dangle() -> &String {
    |                ^ expected named lifetime parameter
    = help: this function's return type contains a borrowed value,
            but there is no value for it to be borrowed from
  ```
  The key line is the help: there is no value for it to be borrowed from.
- The fix it suggests, `help: instead, you are more likely to want to return an owned value`:
  ```rust
  fn no_dangle() -> String {
      let s = String::from("hello");
      s
  }
  ```
- Ownership moves out to the caller, so nothing is freed and nothing dangles.

*Voiceover (recorded, F15, 29.92 s; cues s1 18.32):*
> Here's what the compiler says. Error E0106: missing lifetime specifier. Lifetimes are a topic of their own, but the key line is the help underneath: this function's return type contains a borrowed value, but there is no value for it to be borrowed from. {s1} The compiler also suggests the fix: return an owned value instead. Return the String itself, and ownership moves out to the caller, so nothing is freed, and nothing dangles.

*Animation, slide S4-2 · The compiler catches it*
- On "says." (1.12 s) the compiler message card; on "E0106:" (2.72 s) its header; on "missing" (4.92 s) the `^` under the `&` of `-> &String`, with *expected named lifetime parameter*.
- On "help" (10.56 s) the two `= help:` lines set; on "function's" (12.32 s) they turn gold; on "no" (15.84 s) the words *there is no value for it to be borrowed from* underline, the underline finishing on "from." (17.44 s).
- s1 (18.32 s): on "suggests" (19.44 s) the green line `help: instead, you are more likely to want to return an owned value` sets under the card.
- **The device: the `&` lifted off, and the value handed out whole.** On "Return" (23.52 s) S4-1's `dangle` code sets below (callback); on "String" (24.00 s) the `&` of its return type lifts out and falls away, and the `&` before `s` follows; on "itself," (24.36 s) the name becomes `no_dangle`, leaving exactly `fn no_dangle() -> String { … s }` as shown above. On "moves" (25.84 s) the `String`'s gold entry and blue heap row slide out of the function's outline to a `main` stub at the left; on "dangles." (29.04 s) a green caption, *ownership moves out: nothing freed, nothing dangles*.

---

## S5. Outro (~0.7 min) *[p. 82]*

**S5.1: The rules of references**
- At any given time, either one mutable reference to a value or any number of immutable ones, but not both.
- References must always be valid: a reference can never outlive the value it points to.

*Voiceover (recorded, F16, 17.12 s; cues s1 2.64 · s2 11.28):*
> So here are the rules of references. {s1} At any given time, you can have either one mutable reference to a value, or any number of immutable ones, but not both. {s2} And references must always be valid: a reference can never outlive the value it points to.

*Animation, slide S5-1 · The rules of references*
- On "references." (1.28 s) an enamel plate on a docking station's post (*illustration*: the scheme's terms of hire), headed *the rules of references*, its two lines empty.
- **The device: the terms of hire, two rules with their pictograms.** s1 (2.64 s): on "time," (3.44 s) rule 1 sets, *At any time: one mutable reference, or any number of immutable ones.*; on "one" (5.04 s) its first pictogram, one gold `&mut` fob on a bike; on "number" (7.84 s) its second, three violet `&` tags round one bike; on "both." (10.24 s) a red bar between the two pictograms: never together.
- s2 (11.28 s): on "always" (12.52 s) rule 2 sets, *A reference must always be valid.*; on "outlive" (15.12 s) its pictogram, a violet `&` line that ends at the bike's dock and never runs past it.

**S5.2: Checked before it runs**
- Every one of these mistakes is found when the program is compiled, not when it runs in front of a user, by the part of the compiler called the borrow checker: E0596, E0499, E0502, E0106.
- So far every reference has pointed at a whole value. (The recorded tease beyond that is not shown; Appendix D.)
- *Borrow, Don't Take.*

*Voiceover (recorded, F17, 24.16 s; cues s1 10.40 · s2 22.36):*
> Every one of these mistakes is found when the program is compiled, not when it's running in front of a user. The part of the compiler that does it is called the borrow checker. {s1} So far, every reference has pointed at a whole value. But what if you only want part of one, like the first word of a sentence? That's a different kind of reference, with a story of its own. {s2} Borrow, don't take.

*Animation, slide S5-2 · Checked before it runs*
- **The device: the station's log of refused checkouts** (*illustration*: a strip of log paper). On "mistakes" (0.96 s) it unrolls with four lines typed in turn, each ending *refused* in red: `E0596` *change through `&`*, `E0499` *two `&mut` at once*, `E0502` *`&` and `&mut` together*, `E0106` *reference to a dropped value*. On "compiled," (3.12 s) a header sets above it, *all refused when compiling*; on "user." (5.36 s) a grey note, *not at run time*.
- On "borrow" (8.72 s) the header gains its last words, *by the borrow checker*.
- s1 (10.40 s): on "whole" (12.88 s) S1-1's heap row `h e l l o` (callback) sets below the log with a violet bracket under all five bytes: *every reference so far: a whole value*. Nothing else is drawn for the rest of s1.
- s2 (22.36 s): on "Borrow," (22.36 s) the title *Borrow, Don't Take* sets large in green; nothing moves after "take." (23.60 s).

---

## Appendix A: Facts and corrections

**Toolchain.** Every snippet on screen was compiled with rustc 1.98.1 (edition 2024) for the old deck, and every program that runs was run; compiler errors are the real ones, trimmed only of trailing `For more information…` lines (old outline, "Code checked"). Run-time facts were measured on a 64-bit Mac.

**Outputs and messages used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output or message |
|---|---|---|
| S1.1 | `calculate_length(&s1)` | `The length of 'hello' is 5.`; a `&String` is 8 bytes (measured) |
| S2.1 | `some_string.push_str(", world")` through `&String` | E0596, label `` `some_string` is a `&` reference, so it cannot be borrowed as mutable ``, with `help: consider changing this to be a mutable reference` |
| S2.2 | `change(&mut s)` then `println!("{s}")` | `hello, world` |
| S3.1 | two `&mut s` both used | E0499 with *first mutable borrow*, *second mutable borrow*, *first borrow later used here* |
| S3.4 | `&s`, `&s`, `&mut s`, all printed | E0502 with *immutable borrow occurs here*, *mutable borrow occurs here*, *immutable borrow later used here* |
| S3.6 | `r1`, `r2` printed before `r3` is made | compiles; `hello and hello` / `hello` |
| S3.7 | `r1` used after `r3.push('!')` | E0502, *immutable borrow later used here* at `println!("{r1}")` (checked) |
| S4.2 | `fn dangle() -> &String` | E0106 *missing lifetime specifier*, `= help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from`, and `help: instead, you are more likely to want to return an owned value` |

The S3.3 pause program compiles (checked by the old outline: `r1` ends at its closing brace).

**Corrections from the old outline that bear on this video's screen:**
1. **E0596's label has changed.** The source has "so the data it refers to cannot be borrowed as mutable"; rustc 1.98.1 says "so it cannot be borrowed as mutable". S2.1 shows today's.
2. **Text extraction nests functions inside `main`** in the `calculate_length` and `change` listings; the rendered page shows them after `main`, and so does the screen (S1.1, S2.1, S2.2).
3. **The figures are missing in the PDF** (broken images, alt text only). The reference diagram (S1.1) is redrawn from the alt text and the prose.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the return-trip chips (S0-1); the docking station, docks, bikes and key fobs (S0-2, S1-2, S3-1, S5-1); the travelling dot (S1-1); the tally (S2-2); the three circles (S3-2); the scope rings (S3-3); the value block and its clips (S3-4); the three panels and sight lines (S3-5); the gutter bars (S3-6, S3-7); the reader's window showing `hello!` (S3-7, what `r1` would see, not program output); the burnt hole (S4-1); the terms-of-hire plate (S5-1); the log strip (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) turned the code forms into words before recording; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `&` | "ampersand" | F01–F03, F05 |
| `&mut` | "ampersand mut" | F06 |
| `&String` | "ampersand String" | F03 |
| `s1` | "s-one" | F03, F04 |
| `r1`, `r2`, `r3` | "r-one", "r-two", "r-three" | F07, F09, F10, F12, F13 |
| E0499 | "E zero four nine nine" | F07 |
| E0596, E0502, E0106 | read as written | F05, F10, F13, F15 |
| `calculate_length` | "calculate length" | F03, F04 |
| `some_string` | "some string" | F05 |
| `dangle` | "dangle" | F14 |
| 64-bit, 8 bytes | "sixty-four bit", "eight bytes" | F03 |

## Appendix C: Build plan

A Remotion project in `products/who-owns-this/part2/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Use the palette above unchanged: it is the kit's `C`.
2. **Add the shared Rust kit, `src/rust.tsx`,** the same file in all ten Rust-book videos: a Rust tokeniser (keywords and `&` violet, types teal, literals gold, macros and functions blue, comments dim, lifetimes orange), `RustCard` (recurring 1), `TermCard` (recurring 2) and `RustcMessage` (recurring 3: header, gutter, source lines, underlines with labels, `= help:` and `help:` lines, and a gutter bracket). Write `motifs.tsx` for this video: `MemDiagram` (recurring 4: reference entry, `String` entry, heap row, arrows), the bike-share props (docking station with lamps, bike, key fob, terms plate, log strip), the clips and the gutter span bars, and the countdown ring (the kit's `Ring`, recurring 5).
3. **Audio.** Copy `deck/audio/F01.mp3 … F17.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 17 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F17`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'26.08s'`, the word's start as written in this outline); a helper `at('keeps', 26.08)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F09 has one 4.0 s gap, 13.401–17.398 s; F13 has one, 11.807–15.804 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `colorKey` (S0-1, F01): on the return arrow's layer only, keyed to blue #6aa9ff, 26.08–27.60 s; the code cards keep their blue, so render the arrow and its chips on their own layer;
   - `lut` (S2-1, F05): on the heap row and its violet arrow only, 21.60–25.40 s, easing in and out over ~0.3 s. **It needs a `.cube` file at build time:** `video/public/lut/read-only.cube`, a 33-point 3D LUT (`LUT_3D_SIZE 33`, domain 0–1) for a cold, read-only grade that keeps the palette readable: saturation scaled to about 35%; hues pulled toward slate blue (about 220°, the kit's slate #9aa3b5); shadows lifted slightly toward the panel #1f232b; highlights cooled toward #dfe6f2; midtone contrast lowered a little; pure black and the ground #16181d left unchanged, so the frame's ground does not shift. Generate it with a short script that applies those steps to each lattice point (no hand-written table), and check it on a full-size still of F05 at 23.0 s: the gold `h e l l o` should read as pale slate, still legible;
   - `radialProgressivePixelate` (S3-2, F08): on the three-circle diagram only, centred on the three-way overlap, the pixelation growing from the centre outward, 26.24–27.80 s;
   - `rings` (S3-3, F09): on the code card's layer, two concentric rings centred on `r1`'s braces and on the whole block, 19.24–22.40 s, after the pause (never inside it); the inner ring's contraction at 21.56 s is drawn as plain SVG over it if the effect cannot animate its radius;
   - `uvTranslate` (S3-5, F11): on the right panel's heap strip only, a horizontal offset of about four cells, 23.76–25.70 s; the readers' sight lines are drawn above that layer, so they stay put;
   - `filmBurn` (S4-1, F14): on `s`'s entry and its heap row only, 21.44–23.40 s, then a plain dark hole holds; the returned reference's arrow is drawn above the burnt layer.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and output exactly as in Appendix A); then render to `out/borrow-dont-take.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 8:37.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-11).** The kit's `rustkit.tsx` stayed unchanged; `video/src/motifs.tsx` adds `Msg` (rustc's message through rustkit's `paintRustc`, each line on its own cue, the `= help:` lines re-colourable gold, for S2-1, S3-1, S3-4, S3-7, S4-2) and `LineHl` (a line highlight that can go out again). Terminal cards have no command line, titled *output*. Scenes S1-1 … S4-2 carry the slide title as a headline. How each heavy effect was built:
- `colorKey` (F01): the return arrow is drawn outside the keyed layer, so only the chips sit on it; the `String` chip is drawn in blues only (fill and text a gradient from the key colour #6aa9ff to pale blue #c4ddff), and similarity ramps 0 → 0.3 (smoothness 0.04, no spill suppression) over 26.08–27.2 s, so the chip melts from its left edge to its right. `String` rides just above the line and `usize` just below, so `usize` rides on alone without crossing it.
- `lut` (F05): `video/public/lut/read-only.cube` (33-point) was generated by a short script applying the steps above (saturation ×0.35, 80% pull to slate's hue at equal luminance, midtone contrast −, shadows toward #1f232b, highlights toward #dfe6f2, identity for luminance < 0.13 so the ground and black stay put); gold #ffbf5e → #c0c5d0, blue #6aa9ff → #949fb2, violet → #9fa5b9. It is fetched at render time; the ease in and out is a crossfade between the plain and graded copies. A slate caption, *reached through &: read-only*, sits under the graded row while the grade is on.
- `radialProgressivePixelate` (F08): on the red three-way centre only (its own layer; the circles stay crisp), ellipse growing from 0.05 to 0.6 of the layer, block size at the centre 1 → 48 and 1 at the rim; the layer fades over the last 40% of the window.
- `rings` (F09): the source is two elliptical bands (16 px), masked to source alpha, striped violet/#6e5bb8 (thickness 5, gap 0) with a moving offset; the inner band shrinks into the closing brace on "bracket," and `r1`'s `&mut` mark (added on "r-one", 19.24 s) goes with it. After 22.40 s the outer ring stays as a plain SVG line.
- `uvTranslate` (F11): u from 0 to 4 cells / strip width; after the window the row is plain DOM at its new place and gains its sixth cell.
- `filmBurn` (F14): progress 0 → 1, centre (0.3, 0.45), seed 7, on `s`'s entry, its heap row and their arrow; a plain dark hole fades in over the last 1.3 s and holds.
Other small changes: F02's docks 2 and 4 light blue and green (the outline gives only 1, 3 and 5); F06's bracket has no label; F13's window is joined by a dashed line to a gold value block `"hello"` (named `s`) that the `!` drops into; F14's ✗ has no words.

## Appendix D: Decisions

- **Title.** *Borrow, Don't Take*, the old deck's title, kept: the recorded voice ends on "Borrow, don't take" (F17). The old outline's alternative (*Lend It, Don't Give It*) is not used.
- **Recorded lines that break a rule, left as recorded:**
  - F17, "But what if you only want part of one, like the first word of a sentence? That's a different kind of reference, with a story of its own." This is a forward reference beyond the video. The screen does not illustrate it: the old deck's "hello world" bytes with a bracket under `hello` and *just this part?* are dropped, and during those seconds the screen holds S1-1's whole-value bracket, drawn on "whole" (12.88 s).
  - F15, "Lifetimes are a topic of their own." An aside that points beyond the video; nothing is drawn for it, and the word *lifetime* appears on screen only inside the real E0106 message.
  - F04's "a person" you borrow from, F11's "the people reading" and F17's "a user" are roles, not named people.
- **The data-race frame** (old outline's open decision: a diagram, or only the three-condition card): a diagram, the three conditions as overlapping circles, each carrying the old card's words (S3-2).
- **The reader's window in S3-7** shows `hello!`, what `r1` would see if the program were allowed. It is not program output (the program does not compile) and is labelled *illustration*.
- **The morph in S4-2** passes through intermediate states between `fn dangle() -> &String { … &s }` and `fn no_dangle() -> String { … s }`; only those two end states are shown as code, both real (the first compiled to E0106, the second the compiler's own suggestion, from the source).
- **On screen versus the old reveal.js deck:**
  - The old dimmed tuple panel (F01) gains the return trip whose `String` is keyed out; the old five numbered stops (F02) become five docks.
  - The old three-box reference picture (F03) gains the dot that follows it hop by hop; the old borrowing card (F04) gains a bike out and back to its dock.
  - The old E0596 terminal (F05) gains the bytes that bounce off and the read-only grade; the old three gold `mut` marks (F06) become a matched set with a tally and a bracket.
  - The old E0499 slide (F07) gains a dock that refuses a second fob; the old three cards (F08) become three overlapping circles.
  - The old span bars of F09 become scope rings; those of F12 become one bar cut back to the last use; those of F13 stay as a bar, with the reader's window added.
  - The old E0502 slide (F10) gains the read clips; the old three panels (F11) keep their layout and gain the bytes sliding away.
  - The old dimmed, crossed-out `String` (F14) is burnt away; the old fixed-function card (F15) is reached by lifting the `&` off.
  - The old two green rule cards (F16) become a terms-of-hire plate; the old error-code card (F17) becomes a log strip, and its forward tease is dropped.
- **Colours.** The old deck drew types in #5fd3e0 and its ink as #ebe7e0; the Remotion kit's teal #5ec4b6 and text #f3efe6 are used instead, so every Rust-book video built on the kit matches.
- **Heavy effects.** All six were allotted to this video and each sits where its meaning is the slide's idea; none is shared with *One Owner at a Time* or *A Window, Not a Copy*. `filmBurn` is used once, for the video's one fault beat (memory freed under a live reference), as `REMOTION_GUIDE.md` §11 allows.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 | 77 |
| F02 | S0.2 | 2 | — |
| F03 | S1.1 | 3 | 77–78 |
| F04 | S1.2 | 4 | 78 |
| F05 | S2.1 | 5 | 78 |
| F06 | S2.2 | 6 | 78–79 |
| F07 | S3.1 | 7 | 79 |
| F08 | S3.2 | 8 | 79 |
| F09 | S3.3 | 9 (pause) | 79–80 |
| F10 | S3.4 | 10 | 80 |
| F11 | S3.5 | 11 | 80 |
| F12 | S3.6 | 12 | 80 |
| F13 | S3.7 | 13 (pause) | 80 (extended) |
| F14 | S4.1 | 14 | 81 |
| F15 | S4.2 | 15 | 81–82 |
| F16 | S5.1 | 16 | 82 |
| F17 | S5.2 | 17 | 82 |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the memory diagram, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the hand-back keyed out of the return trip, only the length riding back | `colorKey` |
| S0-2 | a docking station with five docks, each lit as its stop is named | — |
| S1-1 | the address followed hop by hop: `s` → `s1` → heap | — |
| S1-2 | a drop that finds nothing to drop; a bike out and back to its own dock (callback S1-1) | — |
| S2-1 | new bytes bouncing off a borrowed value graded read-only | `lut` |
| S2-2 | three `mut`s lit as a matched set, call and signature bracketed | — |
| S3-1 | one bike, one unlock: a second key fob refused | — |
| S3-2 | three conditions as circles; the race in their overlap, breaking up | `radialProgressivePixelate` |
| S3-3 | scopes as rings, the inner one closing before the next borrow (pause ring) | `rings` |
| S3-4 | read clips on the value holding a write clip open | — |
| S3-5 | the bytes sliding out from under the readers | `uvTranslate` |
| S3-6 | a scope bar cut back from the closing bracket to the last use | — |
| S3-7 | the reader's view changing under it (pause ring) | — |
| S4-1 | the value burnt away from under the reference returned to it | `filmBurn` |
| S4-2 | the `&` lifted off the return type, the value handed out whole (callback S4-1) | — |
| S5-1 | the terms of hire on the station's post, two rules with pictograms | — |
| S5-2 | the station's log of four refused checkouts (callback S1-1) | — |
