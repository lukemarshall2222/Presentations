# The Fine Print
### What a spec value means, where the brackets really are, everything a signature can promise, and two other ways to write verified Rust
*An explainer for the reference pages of the Verus guide, "Verus Tutorial and Reference" (verus-lang.github.io/verus/guide, printed 2026-12-05 as `material/Verus-Tutorial.pdf`), PDF pp. 369–561. The text was read from the per-part source bundle `products/verified-rust/source/sec9.md` (the guide's Markdown at commit 6b7d896, with every included example inlined). Every code sample and message on screen was checked with Verus 0.2026.12.05.6b7d896 (bundled Z3 4.16.0) and the `cargo-verus` binary from the same build; the checks are those recorded in the old Part 9 block of `products/verified-rust/OUTLINE.md` (lines 3908–4505).*

A rendered video (Remotion, 1920×1080) of the reference pages, reusing the recorded voiceover in `part9/deck/audio` (Clyde, `eleven_v4`, 35 scenes, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video. That includes *The Fine Print*, video 9 of the reveal.js *Verified Rust* series, whose voiceover this video reuses. On screen, the series line *Verified Rust · video 9 of 9* is dropped from the title card and the end card, and nothing refers to any other video or series. What the video leans on (contracts, the three modes, spec arithmetic, views) is restated in its own one-slide refresher (S1.1). The recorded voiceover has no non-standalone line (Appendix D).
- **It never points at its source.** The screen and the voiceover never say "the guide", "the reference", "this chapter", "the next section" or a page number. Page tags like *[pp. 466–472]* are production notes only (PDF page numbers).
- **No people.** No authors, contributors or project-history names on screen or in the voice. The voiceover names none.
- **Forward references are dropped.** The source's pointers to tutorial chapters ("see …", "as described in …") are not shown. The video never promises a sequel. Inside the video, the cold open's nine marked spots are answered later in the same video, which is not a forward reference to anything else.
- **Code is real.** Every line of code and every Verus or rustc message on screen is one that was run with Verus 0.2026.12.05.6b7d896, cut to its key lines: the error line, the caret line(s), any `failed …` / `help:` / `note:` label, and the results line (`N verified, M errors`). Crate prefixes such as `$~51e_no_unwind_when_bail::` are cut to the bare name. Where the source is wrong for this version, the screen follows the checked behaviour (Appendix A).
- **The voiceover is fixed.** The recorded audio is reused unchanged: same 35 scenes, same order, same text, same durations, same cue times. Every animation step below is tied to a cue (`{s2}`) or to a word the narrator actually says, with its time from the recording's word list, and fits inside that scene. Nothing moves during a `<gap 4>` except the countdown ring.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S3.4, S7.3 and S9.2), each with the 4-second countdown ring top-right; nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: what a value means, which operator grabs which operand first, where a `forall` stops, which way out of a function an `ensures` describes, what is erased when Cargo builds. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below, and callbacks named as callbacks (the precedence ladder in S3.3, the two-exit room in S7.3, the corner file growing in S13.2).
  - Nothing reuses the signature devices of earlier videos listed in `REMOTION_GUIDE.md` §11 (the conveyor, the staircase, the shelf of lidded boxes, the claim tickets, the *VERIFIED* stamp, rows of status chips). Where the old deck used a staircase (S6.1) or a shelf (S11.2), the slide gets a new device (Appendix D). Green and red verdicts stay as verdicts, never as a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The heavy effects, each used exactly once, for one meaning:
    - `linear-gradient-tint`: reading `<==` from the right (S3-2);
    - `waves`: the leading edge of a `forall`'s reach, rolling right until `&&&` stops it (S3-4);
    - `roughen-edges`: the half of the number line where a `when` function is undefined, fraying (S6-2);
    - `snow-fall`: "anything is true there", on a line nothing can reach (S7-3);
    - `burlap`: the sack a ghost value rides in across an exec signature, `Ghost<int>` (S8-2);
    - `pixel-dissolve`: the attributes and `proof!` block erased by a plain `cargo build` (S10-2);
    - `starburst`: a quantifier firing when one trigger group matches (S12-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pans). Each heavy effect is imported from `@remotion/effects/<name>`; its parameters are unchecked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.30 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 21:44 of recorded speech (35 scenes, 1,303.9 s), plus about 0.65 s per scene for gaps and lead-ins (≈ 23 s): **≈ 22:07**. 14 sections, 35 slides, 3 pause beats. |
| **Assumed audience** | A Rust programmer, comfortable with ownership, borrowing, `struct`/`enum`, traits, closures and `Vec`, who has written a little Verus or is about to: knows that a function can carry `requires` and `ensures` and that Verus checks them with an SMT solver, and now meets lines in real Verus code that they can't read exactly. School logic (and, or, implies, for all) is enough mathematics. |
| **Thesis** | Verus's fine print is where the meaning lives. In a spec, every type means a piece of mathematics, and equality on mutable references, raw pointers and strings is only what you can prove. Expressions group the way a precedence table says, and `forall` reaches right until a `&&&` stops it. Arithmetic widens to `int`; bits and truncating casts need the bit-vector solver. A signature can say more than `requires` and `ensures`: `returns`, `when` and `via`, `opens_invariants`, and whether and when a function may unwind, and an impl may promise more but never ask for more. Variables have modes, and ghost data crosses into running code wrapped. The same contracts can also be turned into running code (`exec_spec_verified!`) or written on plain Rust (`#[verus_spec]`). |
| **One-line answer** | Every line of a verified file means exactly one thing; learn the few rules that decide it, and you can read all of it. |

**Terminology (say each once, when it first appears; the recorded voiceover already does):**
- **Spec / proof / exec code:** what's true / why / what runs. **Ghost:** checked, then erased; spec and proof code are ghost.
- **Contract:** `requires` (what a caller must show) and `ensures` (what it may then assume).
- **Mathematical domain:** the set of values a type stands for in a spec. **Unicode scalar value:** what a `char` is; the **surrogates** are the block of numbers that are not chars.
- **Provenance:** the part of a pointer that says what memory it may touch.
- **Precedence / associativity:** which operator grabs its operands first / which way a chain of the same operator groups.
- **Chained comparison:** `a <= b < c`, meaning each neighbouring pair joined by and; integers and `char` only.
- **Widening:** spec `+`, `-`, `*` on fixed-width integers give `int`. **Truncation:** a cast to a fixed-width type keeps the low bits.
- **Bit-vector solver:** the specialist solver that knows bit operators and truncation; asked with `by (bit_vector)`.
- **Desugaring:** an operator that is really a method call (`@` → `view`, `[]` → `spec_index`, `has` → `spec_has`).
- **Decreases-to:** the relation a recursion measure must follow at every recursive call. **`when`:** the condition under which a spec function is defined. **`via`:** a proof function that shows the measure goes down.
- **Unwinding:** leaving a function by panicking. **`no_unwind when`:** if the condition holds, the call won't unwind.
- **Variable mode:** ghost, tracked or exec. **Tracked:** erased, but checked for ownership like a real value.
- **`exec_spec_verified!`:** turns spec functions into checked running code. **`#[verus_spec]`:** a contract written as an attribute on plain Rust.

### Notation on screen
- **Code is short and always read aloud in substance.** At most about eight lines at once on a slide, except the corner file (S0.1, S13.1) and the cheat sheet (S8.3), which are meant to be read or paused on.
- **Messages are cut** to the lines named above. Long messages lose their middle as "…".
- **Mono rules:** write 1/2, never ½; use ⇒ (not ⟹) for "becomes" or "means" in mono text. Verus's own `==>`, `<==` and `<==>` are shown as typed. JetBrains Mono with ligatures off, so `==>` and `<==` are three characters each.
- **Literals keep their suffixes** where Verus needs them (`8int`, `255u8`): unsuffixed literals in `decreases_to!` are type errors in this version (A.15).
- **Generated code** (from `exec_spec_verified!`) is shown *along these lines*, labelled so: it is a readable summary of what the macro generates, not its verbatim output.
- **Never more than ~4 lines of prose** on screen besides code. Lists build one item at a time.

### Visual language
The series' palette and motifs, kept:
- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Mode colours, everywhere:** **exec** blue #6aa9ff; **spec** lilac #b39dff; **proof** and ghost teal #5ec4b6. Keywords (`requires`, `ensures`, `decreases`, `proof`, `assert`, `forall`…) are teal.
- **Verdicts:** verified green #5fd99a with a check; failed red #ff6b6b with a cross; "unknown / unspecified" amber #ffbf5e with a "?". Verdicts are small marks beside a line plus the real results line in a terminal strip, never a big stamp.
- **Gold #ffbf5e** marks the fine print: the nine markers in the corner file, and what the solver sees.
- **Trusted, assumed or unverified** things (`external_body`, `exec_spec_unverified!`, unverified callers) are orange #e08a5b with a small padlock.
- **Ghost erasure:** when a slide shows compilation, the lilac and teal lines go and only the blue lines remain (shown in full once, with `pixel-dissolve`, S10-2).
- **The integer line** is the video's ground for values: a faint infinite lilac line for `int`, with bright segments for the bounded types (blue `u8`, `u32`, `u64`; lilac `char` with its hole). It appears in S1-1, S2-1, S4-1, S6-2 and S9-2, each time doing something different.

### Recurring elements
1. **The fine-print file.** `01_fine_print.rs`, about decimal digits (below), with nine numbered gold tabs on the lines the video explains and a small counter, *explained: 0 / 9*. It fills the screen in the cold open, then lives as a thumbnail in the bottom-left corner. Each time a section reaches one of its lines, that tab blinks and the line comes forward. In S13.1 the tabs become footnotes and the counter reaches 9 / 9; in S13.2 the file grows back to full size.
2. **The mode gutter.** Every code panel marks each line's mode with a thin coloured bar in its gutter (lilac, teal, blue).
3. **The contract card.** A card on a function, `requires` above and `ensures` below, like a label on a box (S1-1). It unfolds to every slot a signature can carry in S7-1, and appears on `get` (S7-2, S7-3) and on a trait and its impl (S7-4).
4. **The Z3 machine.** A slate-grey (#9aa3b5) machine labelled Z3; a question goes in, a verdict comes out, and its insides are never shown. It has a second slot labelled `bit_vector` that lights only when asked. It appears where the narration says which solver knows what: S4-1, S4-2, S4-3.
5. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only, with a tick on each second and a chime when it empties. Nothing else moves during it.

### Running examples
- **The fine-print file** (written for this video from features the source lists; `5 verified, 0 errors`):
  ```rust
  spec fn is_digit(c: char) -> bool {
      '0' <= c <= '9'
  }

  spec fn all_digits(s: Seq<char>) -> bool {
      &&& s.len() > 0
      &&& forall|i: int| 0 <= i < s.len()
              ==> is_digit(#[trigger] s[i])
  }

  spec fn bit_len(n: u64) -> nat
      decreases n
      via bit_len_ends
  {
      if n == 0 { 0 } else { 1 + bit_len(n >> 1) }
  }

  #[via_fn]
  proof fn bit_len_ends(n: u64) {
      assert(n != 0 ==> (n >> 1) < n)
          by (bit_vector);
  }

  fn digit_value(c: char) -> u32
      requires
          is_digit(c),
      returns
          (c as u32 - '0' as u32) as u32,
      no_unwind
  {
      c as u32 - '0' as u32
  }

  fn first_digit(v: &Vec<char>) -> (r: Option<u32>)
      ensures
          r matches Some(d) ==> d < 10,
          r is None <== v@.len() == 0,
  {
      if v.len() == 0 {
          return None;
      }
      let c = v[0];
      if '0' <= c && c <= '9' {
          Some(digit_value(c))
      } else {
          None
      }
  }
  ```
  Its nine marked spots: (1) `'0' <= c <= '9'`; (2) the two `&&&`; (3) `<==`; (4) `(c as u32 - '0' as u32) as u32`; (5) `matches` and `is`; (6) `via`; (7) `returns`; (8) `no_unwind`; (9) the parameter `n` of `bit_len_ends`, ghost without saying so.
- **`get` and `bail`:** a vector read that may unwind only through a trusted helper (S7.2, S7.3).
- **`avg`:** the average of two `u64`s, written as a spec and turned into code (S9.2, S9.3).
- Small single-purpose checks elsewhere: `steps` (S6.2), `floor_log2` (S6.3), `Scale` and `Twice` (S7.4), `Bag` and `Celsius` (S5.1), `withdraw` (S11.1), `Range` (S12.1).

### Pause beats (4 s countdown ring each)
1. **S3.4, Where does `forall` stop?** `p1` puts a `forall` and a length check in two `&&&` bullets; `p2` writes them on one line joined by `&&`. For the empty sequence, which of `p1(s)` and `p2(s)` is true? *(`p2(s)` is true and `p1(s)` is false. In `p2`, the `forall` reaches as far right as it can, so `s.len() > 2` sits inside it, behind the `==>`; no index of an empty sequence passes `0 <= i < 0`, so the `forall` holds. In `p1`, the second bullet stops the `forall`, and `s.len() > 2` stands alone: `0 > 2` is false.)*
2. **S7.3, After a call that can't return.** A caller with `requires v.len() == 3` calls `get(v, 5)` and then `assert(false)`. Does it verify? *(Yes, `3 verified, 0 errors`. `get`'s `ensures` describes only the normal exit: if it returned, `5 < 3`. So the line after the call is never reached normally, and anything is true there. A `no_unwind` caller would be rejected at the call instead.)*
3. **S9.2, Does the average overflow?** `spec fn avg(x: u64, y: u64) -> u64 { ((x + y) / 2) as u64 }` inside `exec_spec_verified!`, with no `recommends`. Does the generated `exec_avg` verify? *(No: `possible arithmetic underflow/overflow` under `x + y`. In the spec the sum is an `int` and can't overflow; the generated code adds two real `u64`s, which can.)*

---

## S0. Cold open (~1.1 min) *[the video's own file; p. 489, implication]*

**S0.1: Can you read every line?**
- A small Verus file about decimal digits, `01_fine_print.rs`, fills the screen in small type, in three modes. It verifies: `5 verified, 0 errors`. Every line is legal Verus.
- Nine spots are marked, one after another: a comparison with two `<=` in a row; three ampersands at the start of a line; an arrow pointing left; a cast around a subtraction of two casts; a `matches` and an `is`; a `via` under `decreases`; a `returns` clause; a `no_unwind`; and a parameter that is ghost without saying so.
- The question the video answers: how many of these could you explain, exactly?

*Voiceover (recorded, F01, 35.4 s; cues s1 3.3 · s2 9.8 · s3 19.0 · s4 26.4):*
> Here's a small Verus file about decimal digits. {s1} It verifies: five verified, no errors. Every line is legal Verus. {s2} But look closer. A comparison with two less-than signs in a row. Three ampersands at the start of a line. An arrow pointing left. {s3} A cast around a subtraction of two casts. A matches, and an is. A via, under decreases. {s4} A returns clause. A no_unwind. And a parameter that's ghost without saying so. How many of these could you explain, exactly?

*Animation, slide S0-1 · Can you read every line?*
- The file fills the frame at 14 px, its mode gutters lit (recurring element 2): it reads like the small print on a contract. On "It verifies" (3.4 s) a terminal strip under it types `5 verified, 0 errors`.
- From "But look closer" (9.8 s) a gold highlighter pen moves over the file and strokes each spot as the narrator names it, and a numbered gold tab clips onto the margin beside the stroke: "two less-than signs" (12.2 s) tab 1; "Three ampersands" (14.6 s) tab 2, two strokes, one per bullet; "arrow pointing left" (17.3 s) tab 3; "cast around a subtraction" (19.1 s) tab 4; "matches" (22.4 s) and "is" (23.5 s) tab 5; "via" (24.5 s) tab 6; "returns" (26.6 s) tab 7; "no unwind" (28.1 s) tab 8.
- On "a parameter that's ghost" (29.7–30.6 s) the pen hovers over `bit_len_ends(n: u64)`, finds no keyword to stroke, and strokes the bare `n`: tab 9.
- On "How many of these could you explain" (32.6 s) a small counter fades in under the tabs: *explained: 0 / 9* (recurring element 1).

**S0.2: One arrow, one character**
- The last line of `first_digit`'s contract. The arrow points left, so it reads from the right: if the vector is empty, the result is `None`.
  ```rust
  fn first_digit(v: &Vec<char>) -> (r: Option<u32>)
      ensures
          r matches Some(d) ==> d < 10,
          r is None <== v@.len() == 0,
  ```
- Turn that one arrow round (`r is None ==> v@.len() == 0`) and Verus refuses: `postcondition not satisfied` under that line, `at the end of the function body` under the final `if`; `4 verified, 1 errors`.
- Now it says a `None` result means the vector was empty, which is false: a vector holding `'x'` is not empty and still gives `None`. One character, a different promise.
- Title: **The Fine Print**.

*Voiceover (recorded, F02, 33.4 s; cues s1 10.2 · s2 16.0 · s3 31.7):*
> Zoom in on the last line of first_digit's contract. The arrow points left, so read it from the right: if the vector is empty, the result is None. {s1} Turn that one arrow round, and Verus refuses: postcondition not satisfied. {s2} Now it says the reverse: a None result means the vector was empty. That's false. Hand it a vector holding the letter x: not empty, and still None. One character, a different promise. Here, the fine print is the meaning. {s3} This is The Fine Print.

*Animation, slide S0-2 · One arrow, one character*
- The camera pushes in on `first_digit`'s signature and its two `ensures` lines. On "read it from the right" (5.4 s) a small gold caret walks the last line right to left, under `v@.len() == 0` and then `r is None`, while the plain reading writes itself beside it: *if v is empty, then r is None*.
- On "Turn that one arrow round" (10.2 s) the `<==` glyph alone makes a half-turn on its vertical axis (a CSS 3D flip of one character) and lands as `==>`; its bar turns red. On "refuses" (12.6 s) the cut message types into the terminal strip.
- On "Hand it a vector" (21.7 s) a drawn panel, labelled *for example*: a one-cell vector holding `'x'` drops into a `first_digit` box, and `None` drops out of the bottom. The flipped line's reading, *None ⇒ empty*, sits above it; on "not empty" (24.2 s) the word *empty* is struck through.
- On "This is The Fine Print" (31.7 s) the file folds in half twice, like a contract slipped into a pocket, and settles in the bottom-left corner with its nine tabs and counter; the title **The Fine Print** fades up in the centre. No series line.

---

## S1. What to carry in (~0.7 min) *[a refresher; no source pages]*

**S1.1: What to carry in**
- Contracts: `requires` says what a caller must show; `ensures` says what it may then assume. The caller never sees the body. Example: `double`, `requires x < 1000`, `ensures r == 2 * x`.
- Three modes: spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased.
- Arithmetic in a spec is mathematics: `a - b` with `a == 3`, `b == 5` on two `u64`s is `-2`, an `int`, off the end of the `u64` range.
- `v@` turns a `Vec` into its view, a `Seq`, and `forall|i: int| 0 <= i < s.len() ==> …` reads "for every index of `s`". (All from `00_refresher.rs`: `4 verified, 0 errors`.)

*Voiceover (recorded, F03, 43.7 s; cues s1 12.1 · s2 24.6 · s3 35.9):*
> Four things to carry in. First, contracts. requires says what a caller must show; ensures says what it may then assume. The caller never sees the body. {s1} Second, three modes. Spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased. {s2} Third, arithmetic in a spec is mathematics. Three minus five, on two u64s, is minus two: an int, off the end of the u64 range. {s3} And fourth, v at turns a Vec into its view, a Seq, and this forall reads: for every index of s.

*Animation, slide S1-1 · What to carry in*
- Four tiles fill a 2×2 grid, one per cue, each with its colour chip; each tile has one small motion of its own, and only the newest tile moves.
- Contract tile (from 0 s): drawn as a small theatre in cross-section, the contract card (recurring element 3) on `double` stands on the stage, the body works in the orchestra pit just below the stage lip, and a caller sits in the stalls. On "The caller" (9.5 s) a dashed sight line runs from the caller to the stage; on "never sees the body" (10.2 s) the pit's rail rises and the sight line passes over it: only the card is in view.
- Modes tile (12.1 s): three pills, lilac *spec*, teal *proof*, blue *exec*, each lighting as named (14.3, 16.4, 18.2 s). On "checked, then erased" (22.5–23.3 s) the lilac and teal pills get a tick and fade to outlines; the blue pill stays solid.
- Arithmetic tile (24.6 s): a short blue `u64` segment from 0 lies on a faint infinite lilac `int` line. On "Three minus five" (28.3 s) a gold dot at 3 takes five steps left, crosses 0 and lands at −2, off the segment's end, on "minus two" (31.4 s).
- View tile (35.9 s): a `Vec<u64>` card passes through an `@` and comes out as a `Seq<u64>` strip (on "its view", 38.6 s); on "for every index of s" (41.9 s) the index ticks 0, 1, 2 light along the strip in one sweep.

---

## S2. What a value is (~2.0 min) *[pp. 466–472, 485]*

**S2.1: Values as points**
- Every type means a piece of mathematics. A `u8` is the integers 0 to 255.
- A `char` is an integer too: a Unicode scalar value, in `[0, 0xD7FF] ∪ [0xE000, 0x10FFFF]`, with the surrogates `0xD800–0xDFFF` cut out. So comparisons on `char` chain: `'0' <= c <= '9'` (marker 1).
- Specs convert freely with `as`: `(65u16 as char) == 'A'` verifies. Running code is stricter: `x as char` with `x: u16` is rustc's `error[E0604]: only \`u8\` can be cast as \`char\`, not \`u16\``.
- `Box` and `&` aren't there in a spec: `*Box::new(x) == x`, `Box::new(x) == Box::new(x)`, and `x == y` with `x: &u64, y: u64` all verify (`3 verified, 0 errors`).

*Voiceover (recorded, F04, 43.3 s; cues s1 10.9 · s2 19.5 · s3 25.9 · s4 37.7):*
> Start with what a value is, inside a spec. Every type means a piece of mathematics. A u8 is the integers from zero to two hundred and fifty-five. {s1} A char is an integer too: a Unicode scalar value, from zero to just over a million, with one block cut out, the surrogates. {s2} That's why the first marked line works. A character is a number, so comparisons on it chain. {s3} Specs also convert freely with as: sixty-five as a u16, cast to char, is capital A. Running code is stricter: only a u8 becomes a char. {s4} And Box and shared references aren't there at all. A Box of x is just x.

*Animation, slide S2-1 · Values as points*
- A faint integer line. On "A u-eight" (6.6 s) a bright blue segment draws on from 0 to 255.
- On "A char is an integer too" (10.9 s) a lilac segment extends from 0 to 0x10FFFF (labelled *not to scale*). On "one block cut out" (17.0 s) a hole punch comes down over 0xD800–0xDFFF and lifts a slug out of the segment; the gap stays, labelled *surrogates: not chars*.
- On "the first marked line" (20.1 s) tab 1 blinks in the corner file. Two gold ticks drop onto the char segment at 48 (`'0'`) and 57 (`'9'`), and on "comparisons on it chain" (24.0 s) a bead `c` slides between them as `'0' <= c <= '9'` writes itself under the ticks.
- On "sixty-five" (28.8 s) a bead at 65 on a blue `u16` segment lifts and lands on the char segment as `'A'` (lilac card, green). On "Running code is stricter" (33.6 s) a blue card tries the same lift and the bead bounces back; rustc's E0604 types.
- On "Box and shared references" (37.8 s) `x` sits in a glass box and `y` in a thin `&` sleeve; on "aren't there at all" (39.4 s) both outlines fade to nothing, leaving the bare values on the line.

**S2.2: Two references to one thing**
- Borrow `a` twice mutably, and both references point at the same 0 (`12_mutref_eq.rs`). `a_ref1 == a_ref1` verifies; `a_ref1 == a_ref2` gives `assertion failed`.
- In a spec, a mutable reference also carries the value it will hold when the borrow ends (`*final(x)`), and which borrow it came from. Two borrows are two different things.
- Snapshots of one reference are equal until you write through it: `snapshot1 == snapshot2` verifies; after `*a_ref = 30`, `snapshot1 == snapshot3` gives `assertion failed`. `1 verified, 2 errors`.
- For `&mut`, spec equality means *the same borrow, unchanged*, never just *the same value*.

*Voiceover (recorded, F05, 39.2 s; cues s1 8.2 · s2 15.4 · s3 25.5 · s4 32.5):*
> Mutable references are where spec equality gets subtle. Borrow a twice, and both references point at the same zero. {s1} A reference equals itself. But a_ref1 equals a_ref2? Verus can't prove it. {s2} In a spec, a mutable reference also carries the value it will hold when the borrow ends, and which borrow it came from. Two borrows are two different things. {s3} Snapshots of one reference are equal until you write through it. Write thirty, and the next snapshot differs. {s4} So for mutable references, equal means the same borrow, unchanged. Never just the same value.

*Animation, slide S2-2 · Two references to one thing*
- A box `a: 0`. On "Borrow a twice" (3.9 s) two arrows, `a_ref1` and `a_ref2`, shoot into it, drawn identically.
- On "A reference equals itself" (8.2 s) a ghost copy of `a_ref1` slides onto `a_ref1` and coincides: green. On "A ref one equals A ref two?" (10.7 s) `a_ref2` slides onto `a_ref1` and also seems to coincide, yet on "can't prove it" (14.1 s) the verdict is red.
- On "carries the value it will hold" (17.7 s) each arrow grows a sealed envelope riding on its shaft, marked *final*, contents hidden. On "which borrow it came from" (21.0 s) a serial is engraved along each shaft, *borrow 1*, *borrow 2* (labelled *illustration*). Laid over each other now, the two arrows visibly differ.
- On "Snapshots" (25.5 s) a filmstrip runs along the bottom with frames `snapshot1`, `snapshot2`. On "Write thirty" (29.4 s) a pen writes 30 into the box between frames 2 and 3, and frame `snapshot3` shows the changed box; a green `==` bracket joins frames 1 and 2, a red one frames 1 and 3.
- On "the same borrow, unchanged" (35.0 s) the rule sets as a caption.

**S2.3: Equal when running, not when proving**
- Running code compares two raw pointers, `let b = x == y;` on two `*mut u8`, and finds them equal. Inside `if b`, `assert(x.addr() == y.addr())` verifies and `assert(x == y)` fails: `1 verified, 1 errors` (`13_ptr_eq.rs`).
- In a spec, a pointer has three parts: address, metadata, and provenance (what memory it may touch). Exec `==` compares only the first two.
- Strings: with `requires a@ == b@` on two `&str`, `assert(a == b)` fails and `assert(a@ =~= b@)` verifies. Compare the views.
- For pointers and strings, compare what you can see: the address, or the view.

*Voiceover (recorded, F06, 37.8 s; cues s1 7.7 · s2 24.9 · s3 32.8):*
> Raw pointers and strings have the opposite trap. Here, running code compares two pointers and finds them equal. {s1} Inside that if, Verus proves the addresses match, but not that the pointers are equal. In a spec, a pointer has three parts: address, metadata, and provenance, which says what memory it may touch. Running code compares only the first two. {s2} Strings are similar: two strs with equal views still can't be proved equal. Compare the views instead. {s3} For pointers and strings, compare what you can see: the address, or the view.

*Animation, slide S2-3 · Equal when running, not when proving*
- Two pointer cards, `x` and `y`, each with three fields: *addr*, *metadata*, and a coloured *provenance* stripe (teal for `x`, rose for `y`; labelled *illustration*). Each field carries a note on a short three-line staff beside its card, so each pointer reads as a three-note chord (labelled *illustration*). On "compares two pointers" (4.6 s) running code plays only the two lower notes of both chords together: they sound in unison, and a tuning needle between the cards settles at centre: *equal*.
- On "Verus proves the addresses match" (9.3 s) the addr fields light green. On "but not that the pointers are equal" (11.4 s) the top notes, the provenance stripes, join in: teal against rose, a clash drawn as beating lines between them, and the needle swings off centre, red.
- On "provenance, which says what memory it may touch" (18.6 s) each stripe throws a faint outline over a block of memory behind the cards; the two outlines cover different blocks.
- On "Strings" (24.9 s) two `&str` cards, opaque except for a small window labelled `@`, each showing `"hi"`. The tuning needle listens only through the windows: `a@ =~= b@` settles at centre, green; listening to the whole cards, `a == b` can't settle, red (on "can't be proved equal", 29.0 s).
- On "compare what you can see" (34.4 s) the addr fields and the two windows brighten; everything else dims.

---

## S3. How an expression parses (~2.8 min) *[pp. 473–477, 486–489]*

**S3.1: The ladder**
- The precedence ladder, tightest at the top: field access; `has` `is` `matches`; Rust's arithmetic; shifts; bit operators; comparisons (which need parentheses to mix); `&&` `||`; the arrows `==>` `<==` `<==>`; `forall` `exists` `choose`; and at the very bottom, `&&&` `|||`. Rust's own operators keep Rust's order.
- Trap 1: `returns 2 * x as u16` (with `x: u8`, return type `u16`). `as` binds tighter than `*`, as in Rust, so this is `2 * (x as u16)`, widened to `int`: `type of \`returns\` clause does not match function return type` … `the \`returns\` clause has type \`int\``.
- Trap 2: `requires s has x + 1`. `has` binds tighter than `+`, so this is `(s has x) + 1`: `error[E0599]: no method named \`spec_add\` found for type \`bool\``.
- When a spec says something odd, check where the brackets really are.

*Voiceover (recorded, F07, 48.0 s; cues s1 26.7 · s2 38.5 · s3 44.2):*
> Next, how an expression parses. Here's the precedence ladder, tightest at the top. Field access, then has, is and matches, then Rust's arithmetic, shifts, bit operators, comparisons, and and or. Below those, the arrows, then forall, exists and choose, and at the very bottom, the triple ampersand and triple bar. {s1} Trap one: two times x as u16. As binds tighter than times, as in Rust, so that's two times the cast, and that's an int. Wrong type. {s2} Trap two: s has x plus one. That's a boolean, plus one. {s3} When a spec says something odd, check where the brackets really are.

*Animation, slide S3-1 · The ladder*
- The ladder builds top down, one rung as each is named: "Field access" (6.5 s), "has" (8.1 s), "arithmetic" (11.4 s), "shifts" (12.5 s), "bit operators" (13.4 s), "comparisons" (14.5 s), "and and or" (15.5 s), "the arrows" (18.2 s), "forall" (19.4 s), "triple ampersand and triple bar" (23.8 s). Each rung's thickness is its binding strength: thick steel at the top, thin wire at the bottom. Verus-only rungs are lilac; the `&&&` rung is gold.
- On "Trap one" (26.7 s) the tokens `2 * x as u16` sit in a row under the ladder, each operator a small magnet whose size matches its rung. On "As binds tighter" (30.7 s) the `as` magnet pulls `x` and `u16` together with a snap; then `*` pulls `2` onto the pair. On "that's an int" (35.8 s) the result chip turns lilac `int` and is pushed at the `u16` return slot, which rejects it; the message types.
- On "Trap two" (38.5 s) `s has x + 1`: on "s has x" (39.8–40.4 s) the `has` magnet snaps `s` and `x` into a `bool` block; on "plus one" (43.0 s) the `+ 1` tries to attach and is pushed off, like poles; E0599 types.
- On "check where the brackets really are" (46.1 s) both expressions sprout their real parentheses in gold.

**S3.2: Arrows and chains**
- `==>` groups to the right: `a ==> b ==> c` is `a ==> (b ==> c)`, which is `a && b ==> c` (`21_implication.rs`, `3 verified, 0 errors`).
- Marker 3: `<==` is the same arrow, read from the right. `r is None <== v@.len() == 0` is `v@.len() == 0 ==> r is None`.
- `<==>` doesn't group at all: `a <==> b <==> c` gives `error: non-associative operator requires additional parentheses`, with the caret on the second `<==>`.
- Comparisons do chain: `a <= b < c == d` means `a <= b && b < c && c == d`, and directions may mix (`a < b > c`). Only on integers and `char`: `a == b == c` on three `bool`s gives three `the trait bound \`bool: vstd::prelude::Chainable\` is not satisfied` errors; write `(a == b) == c`.

*Voiceover (recorded, F08, 44.3 s; cues s1 1.7 · s2 13.4 · s3 20.9 · s4 27.0 · s5 38.0):*
> Now the arrows. {s1} Implies groups to the right: A implies B implies C means A implies that B implies C. Or: A and B together imply C. {s2} Marker three is the left arrow: the same arrow, read from the right. If the length is zero, r is None. {s3} If and only if doesn't group at all: chain two, and Verus asks for parentheses. {s4} Comparisons do chain. A at most B, less than C, equal to D, means each neighbouring pair, joined by and. Directions can even mix. {s5} But only on integers and chars. Chain three booleans, and Verus says bool isn't chainable.

*Animation, slide S3-2 · Arrows and chains*
- On "Implies groups to the right" (1.7 s): `a ==> b ==> c`. On "means A implies that B implies C" (6.3 s) a bracket swings shut around `b ==> c` from the right end, like a door hinged on the right. On "A and B together" (10.6 s) `a` slides across to sit beside `b`, joined by `&&`, and the line re-forms as `a && b ==> c`.
- On "Marker three" (13.4 s) tab 3 blinks and `r is None <== v@.len() == 0` comes forward. On "read from the right" (16.4 s) a gold `linear-gradient-tint`, the video's only one, sweeps across the line from right to left over about 2 s, lighting `v@.len() == 0` first and `r is None` after; on "If the length is zero" (17.7 s) the line beneath it writes `v@.len() == 0 ==> r is None`.
- On "doesn't group at all" (22.2 s): `a <==> b <==> c`. Both `<==>` reach for `b` and collide; a pair of grey parentheses hovers above, unplaced, while the error types (on "asks for parentheses", 25.3 s).
- On "Comparisons do chain" (27.0 s) `a <= b < c == d` is drawn as a curtain-call line: four performers, `a`, `b`, `c`, `d`, holding hands, each joined hand labelled with its operator. On "each neighbouring pair" (33.2 s) the line bows as three duos, `b` and `c` each stepping into two of them (a stand-in, labelled *the same value*, takes the second place), and on "joined by and" (34.6 s) the duos read `a <= b && b < c && c == d`, green. On "Directions can even mix" (36.2 s) `a < b > c` takes its bow the same way.
- On "Chain three booleans" (40.3 s) three `bool` performers try to line up for `a == b == c`; their hands don't link, and on "isn't chainable" (43.2 s) the Chainable error types; caption *chains are for integers (and char)*.

**S3.3: Bullets**
- Marker 2 is `&&&`. `all_digits` is written as two bullets, each starting with it:
  ```rust
  spec fn all_digits(s: Seq<char>) -> bool {
      &&& s.len() > 0
      &&& forall|i: int| 0 <= i < s.len()
              ==> is_digit(#[trigger] s[i])
  }
  ```
- `&&&` means *and*, written in front, and each bullet ends everything before it, because it is the loosest operator in the language, looser even than `forall`. So a `forall` can't swallow the next bullet.
- That makes long contracts safe to write as lists: add, remove or reorder a bullet without touching the others.
- `=~=` and `=~~=` mean exactly `==`; they only change what the solver tries.

*Voiceover (recorded, F09, 34.9 s; cues s1 7.4 · s2 12.4 · s3 20.2):*
> Marker two is the triple ampersand. all_digits is written as two bullets, each starting with it. {s1} It means and, written in front, and each bullet ends everything before it. {s2} That's because it's the loosest operator in the language, looser even than forall, so a forall can't swallow the next bullet. {s3} That makes long contracts safe to write as lists: add, remove or reorder a bullet without touching the others. And tilde-equals, in either form, means exactly double equals. It only changes what the solver tries.

*Animation, slide S3-3 · Bullets*
- On "Marker two" (0.0 s) tab 2 blinks and `all_digits` comes forward, each bullet on its own strip of paper starting with a gold `&&&`.
- On "each bullet ends everything before it" (9.9 s) the top edge of the second strip draws a hard line across the page under the first: everything above it is closed.
- On "looser even than forall" (15.5 s) the ladder from S3.1 slides in small at the side (a callback), and a gold `&&&` token drops past every rung, past `forall`, to the bottom.
- On "add, remove or reorder" (23.4–24.7 s) the strips move as named: a new strip `&&& s.len() < 100` (labelled *for example*) slides in at the bottom; the first strip lifts out; it goes back in below the `forall` strip. The other strips never change.
- On "tilde-equals" (28.0 s) `=~=` and `=~~=` slide down onto a `==` and line up with it exactly; on "only changes what the solver tries" (32.6 s) a grey caption sets under them.

**S3.4: Your turn: where does forall stop?** *(pause 1)*
- Two nearly identical spec functions, and the empty sequence (`20_prefix_forall.rs`):
  ```rust
  spec fn p1(s: Seq<int>) -> bool {
      &&& forall|i: int| 0 <= i < s.len() ==> s[i] > 0
      &&& s.len() > 2
  }

  spec fn p2(s: Seq<int>) -> bool {
      forall|i: int| 0 <= i < s.len() ==> s[i] > 0 && s.len() > 2
  }
  ```
  `let s = Seq::<int>::empty();` Which of `p1(s)` and `p2(s)` is true? *[countdown ring, 4 s]*
- Reveal: `p2(s)` is true and `p1(s)` is false (`assert(!p1(s))` and `assert(p2(s))` both verify: `2 verified, 0 errors`; asserting `p1(s)` gives `assertion failed`).
- In `p2`, the `forall` reaches as far right as it can, so `s.len() > 2` sits inside it, behind the `==>`. No index of an empty sequence passes the test, so the `forall` holds. In `p1`, the second bullet stops the `forall`, and `s.len() > 2` stands alone: `0 > 2` is false.

*Voiceover (recorded, F10, 43.2 s; cues s1 11.2 · s2 19.1 · gap 15.1–19.1):*
> Your turn. p1 puts a forall and a length check in two bullets. p2 writes them on one line, joined by and. Let s be the empty sequence. {s1} Which of p1 of s, and p2 of s, is true? <gap 4> {s2} p2 is true, and p1 is false. In p2, the forall reaches as far right as it can, so the length check sits inside it, behind the implies. On an empty sequence no index passes the test, so the forall holds. In p1, the second bullet stops the forall, and the length check stands alone: zero isn't more than two.

*Animation, slide S3-4 · Your turn: where does forall stop?*
- `p1` and `p2` stacked on the left, `let s = Seq::<int>::empty();` under them, and two blank verdict boxes, `p1(s)` and `p2(s)`, on the right at mid-height (clear of the top-right corner). On "the empty sequence" (9.7 s) a strip with no cells drops in beside `s`.
- On {s1} (11.2 s) the question sets in gold: *s is empty. Which of p1(s) and p2(s) is true?* The countdown ring (recurring element 5) runs top-right through the gap (15.1–19.1 s); nothing else moves.
- On "P-two is true" (19.1 s) the boxes fill: `p2(s)` green *true*; on "P-one is false" (20.7 s) `p1(s)` red *false*.
- On "the forall reaches as far right as it can" (24.0 s) the `forall`'s reach becomes a lilac tide rolling rightward along `p2`'s line from the word `forall`, its leading edge rippling with `waves`, the video's only one, for about 3 s. It washes over the gold `==>` and swallows `s.len() > 2`. On "no index passes the test" (31.9 s) the tide reaches the empty strip and finds nothing to wet: the `forall` holds.
- On "the second bullet stops the forall" (36.9 s) the same tide runs along `p1` and stops flat against the `&&&` at the head of bullet 2, as against a seawall. `s.len() > 2` stands dry with a red bar; on "zero isn't more than two" (41.1 s) `0 > 2` writes under it.

---

## S4. Arithmetic, bits and casts (~1.9 min) *[pp. 478–484]*

**S4.1: What type comes out**
- In a spec, `+`, `-` and `*` on fixed-width integers give `int`; on `nat` they stay `nat` (`nat + nat`, `nat * nat`). `/` keeps an unsigned type; `%` keeps its type (`30_result_types.rs`: `u8 + u8 → int`, `nat * nat → nat`, `u8 / u8 → u8`, `u8 % u8 → u8`; `2 verified, 0 errors`).
- Signed division gives `int`: `let d: i8 = x / y;` with `x, y: i8` is `error[E0308]: mismatched types … expected \`i8\`, found \`int\``.
- Marker 4: `(c as u32 - '0' as u32) as u32`. The inner subtraction is an `int`, which could be negative; the outer cast is how `digit_value` promises a `u32`.
- The named `add`, `sub` and `mul` stay in their type and wrap. The default solver knows them only when nothing wraps: `add(3u8, 4u8) == 7u8` verifies; `add(255u8, 1u8) == 0u8` fails with the default solver and verifies `by (bit_vector)` (`5 verified, 1 errors`).

*Voiceover (recorded, F11, 39.7 s; cues s1 11.8 · s2 19.7 · s3 31.5):*
> In a spec, plus, minus and times on fixed-width integers give an int; on nats they stay nat. Division keeps an unsigned type, and remainder keeps its type. {s1} But signed division gives an int, so storing x over y, two i8s, in an i8 is a type error. {s2} Marker four is this rule at work. Subtracting two u32s gives an int, which could be negative. To promise a u32, digit_value says so with the outer cast. {s3} For wrapping, use add, sub and mul. They stay in their type and wrap, but the default solver only knows them when nothing wraps.

*Animation, slide S4-1 · What type comes out*
- Rows build as named. On "plus, minus and times" (1.3 s) two blue `u8` chips enter a `+` and a lilac `int` chip comes out, its frame open at both ends: no bound. On "on nats" (5.5 s) `nat * nat` comes out still `nat`. On "Division keeps an unsigned type" (7.6 s) and "remainder" (10.1 s) the result chips keep their blue frames.
- On "signed division gives an int" (12.1 s) the `i8 / i8` row's result comes out open-ended. On "in an i-eight" (17.2 s) it is pushed at an `i8`-sized slot (`let d: i8 = x / y;`) and doesn't fit: E0308 types.
- On "Marker four" (19.7 s) tab 4 blinks and its line comes forward, the inner subtraction under a lilac bar, the outer `as u32` under a blue one. On "which could be negative" (25.4 s) a bead for the inner value drops onto the infinite `int` line, free to land left of 0. On "the outer cast" (30.2 s) the outer `as u32` lifts the bead onto the blue `u32` segment.
- On "For wrapping" (31.7 s) the `u8` values are drawn as one bar of music with 256 beats, counted 0 to 255, a bar line at its end and the next bar's downbeat beyond (labelled *illustration*). On "stay in their type" (34.8 s) a beat counter sits at 255; on "and wrap" (35.6–35.8 s) `add(255u8, 1u8)` counts one more beat, crosses the bar line, and the count restarts at 0 on the downbeat. On "the default solver only knows them when nothing wraps" (36.6 s) the Z3 machine (recurring element 4) beside the bar answers green for `add(3u8, 4u8)`, which stays inside the bar, and red for the count across the bar line; its `bit_vector` slot lights and turns that one green.

**S4.2: Bits**
- `assert(x & 0 == 0)` for `x: u8` fails with the default solver; `by (bit_vector)` proves it (`33_bits.rs`).
- Shifting left keeps the left operand's type and truncates: `(1u8 << 8u8) == 0u8` `by (bit_vector)`. No widening.
- In running code, the same shift (`x << 8u8` on a `u8`) is `error: possible bit shift underflow/overflow`.
- `&`, `|` and `^` are defined on the values, whatever the width, even for negatives: `(-1i8) & 5i8 == 5i8` `by (bit_vector)`. `5 verified, 2 errors` for the file. For bits, ask the bit-vector solver.

*Voiceover (recorded, F12, 33.3 s; cues s1 13.4 · s2 21.4 · s3 24.4):*
> Bit operators are where the default solver goes quiet. x and zero equals zero, for a u8: obvious, but the default solver can't prove it. Ask the bit-vector solver, and it's proved. {s1} Shifting left keeps the left operand's type: one, shifted left by eight in a u8, is zero. No widening. {s2} In running code, the same shift is an error. {s3} And, or and exclusive or are defined on the values, whatever the width, even for negatives. For bits, ask the bit-vector solver.

*Animation, slide S4-2 · Bits*
- `x & 0 == 0` is fed into the Z3 machine; on "goes quiet" (2.3 s) its light dims and stays dark; on "can't prove it" (9.0 s) a red cross. On "Ask the bit-vector solver" (10.2 s) the `bit_vector` slot lights, the same question goes in there, and on "proved" (12.5 s) it comes out green.
- On "Shifting left" (13.4 s) a stage with eight taped marks on its floor, one per bit; an actor stands on the rightmost mark, the 1 of `00000001`, the other marks empty (0). On "shifted left by eight" (16.9 s) the actor crosses one mark to the left per beat, eight beats, and on the eighth exits into the wings stage left; the stage stays exactly eight marks wide. On "No widening" (20.2 s) all eight marks are empty: `0`.
- On "In running code" (21.4 s) the same stage is lit blue for exec; as the actor starts to move, the stage manager's red hold light comes on at the wings and the move halts; the overflow error types.
- On "whatever the width" (28.2 s) `-1` and `5` appear as bit rows that run off to the left, `…1111 1111` and `…0000 0101`, with their `&` beneath; the stage's wings open from 8 marks to 16 and close again, and the result, `5`, doesn't change: *width-independent*.

**S4.3: Casts**
- `as` works between all the integer types, `int`, `nat` and `char`. To `int`: always exact.
- To `nat`: a negative number gives an unspecified `nat`: `((-1int) as nat) >= 0` verifies, `((-1int) as nat) == 0` fails. To `char` outside the valid range: unspecified too.
- To a fixed-width type: truncation, the low bits. `(300u16 as u8) == 44` fails with the default solver, `assertion failed` with `note: recommendation not met: value may be out of range of the target type (use \`#[verifier::truncate]\` on the cast to silence this warning)`. `by (bit_vector)` proves it; inside the range (`x < 256`), `(x as u8) == x` needs nothing special (`32b_cast_split.rs`).
- `#[verifier::truncate]` on the cast silences the note; the assertion still fails (`99_truncate.rs`).

*Voiceover (recorded, F13, 39.2 s; cues s1 8.1 · s2 15.2 · s3 19.4 · s4 29.7 · s5 34.8):*
> Casts with as work between all the integer types, int, nat and char. Casting to int is always exact. {s1} Casting a negative number to nat is unspecified: some nat, at least zero, but you can't prove which. {s2} Casting to char outside the valid range is unspecified too. {s3} Casting to a fixed-width type truncates: three hundred as a u8 is forty-four. That's defined, but the default solver doesn't know it, so this fails. {s4} The bit-vector solver proves it. And inside the range, a cast is exact. {s5} The verifier truncate attribute silences the note. It proves nothing.

*Animation, slide S4-3 · Casts*
- Four lanes run into an `as` gate: *to int*, *to nat*, *to char*, *to u8*. On "Casting to int is always exact" (5.3 s) `-3` goes down the first lane and comes out `-3`, unchanged.
- On "Casting a negative number to nat" (8.1 s) `-1` goes down the second lane and comes out as a face-down card marked *nat*. On "at least zero" (12.6 s) its back shows `≥ 0`; on "you can't prove which" (13.8 s) it stays face down, amber "?". On "Casting to char outside the valid range" (15.2 s) `0xD800` goes down the third lane and also comes out face down, *char ?*.
- On "truncates" (21.2 s) `300` enters the fourth lane and is written out in binary, `1 0010 1100`; a blade drops at the 8-bit line and the leading 1 falls away, leaving `0010 1100`, which reads `44` on "forty-four" (24.2 s). On "the default solver doesn't know it" (26.6 s) the Z3 machine reads the result and answers red, the note in grey beneath.
- On "The bit-vector solver proves it" (29.8 s) the machine's `bit_vector` slot lights and answers green. On "inside the range" (32.1 s) a value under 256 passes through the fourth lane with no blade at all.
- On "The verifier truncate attribute" (35.0 s) `#[verifier::truncate]` lands on the cast and a small mute switch beside the grey note flips: the note greys out. On "It proves nothing" (37.9 s) the red cross on the assertion is still lit.

---

## S5. Operators that are method calls (~1.2 min) *[pp. 497–501]*

**S5.1: Your type, the same operators**
- A `struct Bag { items: Vec<u64> }` with two spec methods: `spec fn spec_has(&self, x: u64) -> bool { self.items@.contains(x) }` and `spec fn spec_index(&self, i: int) -> u64 { self.items@[i] }`.
- For a bag of 7 and 9: `b has 9` is `b.spec_has(9)`, `b !has 8` is `!b.spec_has(8)`, `b[1] == 9` is `b.spec_index(1) == 9`. All verify, with no hints (`2 verified, 0 errors`).
- `t@` is `t.view()`: a `struct Celsius { tenths: i32 }` with a plain `spec fn view(&self) -> int { self.tenths / 10 }` (no `View` trait) gives `t@ == 21` for `tenths: 215`.
- They are found by ordinary method lookup: give your type the method, and it gets the operator. (In exec code, `[]` is still Rust's indexing.)

*Voiceover (recorded, F14, 34.5 s; cues s1 8.6 · s2 15.0 · s3 19.7 · s4 27.8):*
> Some spec operators are method calls in disguise. Here's a Bag with two spec methods: spec_has and spec_index. {s1} b has nine is just b dot spec_has of nine, and not-has is its negation. {s2} Square brackets call spec_index, so b of one is nine. {s3} And the at sign calls view: give Celsius a view method returning whole degrees, and t at is twenty-one. {s4} They look like syntax, but they're found by ordinary method lookup. Give your type the method, and it gets the operator.

*Animation, slide S5-1 · Your type, the same operators*
- The `Bag` struct and its two lilac methods sit on the left. On "b has nine" (8.6 s) the line `b has 9` appears with a small paper mask over the word `has`. On "is just" (9.9 s) the mask lifts off and the line beneath reads `b.spec_has(9)`; a thin thread pulls taut from the call to the `spec_has` definition. On "not-has" (12.8 s) `b !has 8` unmasks the same way to `!b.spec_has(8)`.
- On "Square brackets" (15.0 s) the brackets of `b[1]` unmask to `.spec_index(1)`, threaded to its method; on "is nine" (18.6 s) the bag's second item, 9, lights.
- On "the at sign" (19.9 s) a `Celsius` card appears and `t@` unmasks to `t.view()`. On "returning whole degrees" (23.5 s) `tenths: 215` drops through the view method and comes out `21` on "twenty-one" (26.5 s).
- On "ordinary method lookup" (30.0 s) the three threads glow together, each to its method.

**S5.2: Two ways to match**
- Marker 5: `r matches Some(d) ==> d < 10` and `r is None` in `first_digit`'s contract.
- `x matches Some(v) && v > 3`: on `None`, false. `x matches Some(v) ==> v > 3`: on `None`, true. On `Some(5)`, both are true (`23_matches.rs`, `3 verified, 0 errors`).
- `is` names the variant (`x is None`, `x !is Some`), and the thin arrow reads its field (`x->0 == 5` on `Some(5)`).
- The arrow form is why `first_digit`'s contract holds when it finds nothing: if the result is a `Some`, the digit is under ten; if not, there's nothing to check.

*Voiceover (recorded, F15, 37.5 s; cues s1 8.2 · s2 13.0 · s3 23.5 · s4 27.8):*
> Marker five uses matches and is. Matches has two forms, which disagree when the pattern doesn't match. {s1} Matches, then and: on None, it's false. {s2} Matches, then implies: if x is a Some, its value is over three. On None, that's true. On Some five, both forms are true. {s3} Is just names the variant, and the thin arrow reads its field. {s4} The arrow form is why first_digit's contract holds when it finds nothing: if the result is a Some, the digit is under ten. If not, there's nothing to check.

*Animation, slide S5-2 · Two ways to match*
- On "Marker five" (0.0 s) tab 5 blinks and `first_digit`'s `ensures` comes forward with `matches` and `is` lit gold. Below, a stencil: a `Some( )`-shaped hole with a slot for its value, and a connective under it, `&&`.
- On "on None" (10.2–11.0 s) a `None` token slides at the stencil, doesn't fit, and drops into a red tray marked *false*.
- On "Matches, then implies" (13.0 s) the connective under the stencil turns from `&&` to `==>`. On "On None, that's true" (18.5–19.7 s) the same `None` token doesn't fit, and this time drops into a green tray marked *true*: *no match ⇒ true*. On "On Some five" (20.6 s) a `Some(5)` token fits, its 5 seats in the slot and passes `> 3`: green under both connectives.
- On "the thin arrow reads its field" (25.6 s) a `->0` hook reaches into `Some(5)` and lifts out the 5.
- On "when it finds nothing" (30.8 s) `first_digit` returns a `None`, which drops through the `==>` form into the green tray: *nothing to check*.

---

## S6. Termination fine print (~1.9 min) *[pp. 502–504, 522–523, 535–538]*

**S6.1: What "smaller" means**
- `decreases_to!(a => b)` says what going down means for a recursion measure: at every recursive call, the caller's measure must decrease to the callee's (`40_decreases_to.rs`).
- An integer decreases to a smaller one that's still at least zero: `8int => 4int` verifies, `8int => -2int` fails. A datatype decreases to its fields (`Some(8int)` to `8int`), and a sequence to its elements (`s => s[2]`) and to strictly shorter subranges (`s => s[1..3]`).
- Not by length alone: `s.push(1) => s` fails.
- Lists compare in order: `decreases_to!(12int, 8int, 1int => 12int, 4int, 50000int)` verifies; the first pair that differs must go down. Bracket each side and it's one tuple: `(20int, 9int) => (11int, 15int)` fails, while the comma form `20int, 9int => 11int, 15int` verifies.

*Voiceover (recorded, F16, 40.5 s; cues s1 4.6 · s2 18.6 · s3 24.6 · s4 31.5):*
> Decreases-to says what going down means, for a recursion measure. {s1} An integer decreases to a smaller one that's still at least zero, so eight to minus two fails. A datatype decreases to its fields, and a sequence to its elements and to strictly shorter subranges. {s2} But not by length alone: s with one more element pushed doesn't decrease to s. {s3} Lists compare in order: the first pair that differs must go down, and after that, anything goes. {s4} But bracket each side, and it's a tuple, one value, not a list. Then twenty, nine no longer decreases to eleven, fifteen.

*Animation, slide S6-1 · What "smaller" means*
- On "An integer decreases" (4.6 s) a vertical gauge with a solid floor at 0: an 8 slides down to 4 and rests above the floor, green. On "eight to minus two fails" (9.4–10.9 s) the 8 slides down to the floor and the −2 mark sits below it, outside the gauge: red.
- On "A datatype decreases to its fields" (12.0 s) a `Some(8int)` box opens and its 8 lifts out. On "a sequence to its elements" (14.7 s) a strip `s` releases one cell, `s[2]`; on "strictly shorter subranges" (16.6 s) two cuts free the slice `s[1..3]`.
- On "not by length alone" (18.8 s) `s.push(1)` and `s` sit side by side, one cell apart in length; the longer one is opened like the boxes before, and `s` is not one of its parts: red.
- On "Lists compare in order" (24.6 s) two lists, `12, 8, 1` and `12, 4, 50000`. A scanner bar steps across both together: 12 and 12 grey out; on "the first pair that differs" (26.9 s) 8 and 4 are circled green and the scanner stops. On "anything goes" (30.4 s) the 1 and the 50000 flash once and are ignored.
- On "bracket each side" (31.7 s) round brackets close on `20, 9` and on `11, 15`, and each fuses into a single sealed tile; on "one value, not a list" (34.2–35.4 s) the scanner has nothing to step through: red. The unbracketed form beside it scans and stops at 20 > 11: green.

**S6.2: Defined only where it ends**
- A spec function that counts down to zero: `spec fn steps(n: int) -> int decreases n { if n == 0 { 0 } else { 1 + steps(n - 1) } }`. Verus can't prove it terminates (`error: could not prove termination` under `steps(n - 1)`), and it's right: from −1 it counts down forever.
- Add `when n >= 0`: termination may assume it, and `steps` is only defined there. Below zero it's some unknown function.
- `reveal_with_fuel(steps, 3); assert(steps(2) == 2);` verifies. `steps(-1) == 1 + steps(-2)` fails, with a `note: recommendation not met` pointing at `when n >= 0`, as if it were a `recommends` (`41b_when.rs`, `4 verified, 1 errors`).
- `when` buys termination by giving up the values outside it.

*Voiceover (recorded, F17, 36.0 s; cues s1 3.2 · s2 9.4 · s3 21.2 · s4 32.6):*
> Here's a spec function that counts down to zero. {s1} Verus can't prove it terminates, and it's right: from minus one, it counts down forever. {s2} Add a when clause, n at least zero, and termination may assume it. The price: steps is only defined there. Below zero, it's some unknown function. {s3} So steps of two is two. But steps of minus one, in terms of steps of minus two? Not provable, with a note pointing at when, as if it were a recommends. {s4} When buys termination by giving up the values outside it.

*Animation, slide S6-2 · Defined only where it ends*
- On "counts down to zero" (1.4 s) a bead hops 3, 2, 1, 0 along an integer line and stops at 0.
- On "from minus one" (6.5 s) a second bead starts at −1 and hops left, and the camera pans left with it, past −5, −20, −100, never finding an end; on "forever" (8.4 s) the camera gives up and snaps back. The termination error stands under `steps(n - 1)`.
- On "Add a when clause" (9.4 s) `when n >= 0` types in; on "termination may assume it" (12.7 s) the line from 0 rightward turns lilac, *defined*. On "Below zero, it's some unknown function" (18.2 s) the left half's edges fray and break up with `roughen-edges`, the video's only one, for about 3 s, then hold ragged and grey under an amber "?": *some unknown function*.
- On "steps of two is two" (21.4 s) a bead hops 2, 1, 0 on the lilac half: green. On "steps of minus one" (23.8 s) an arrow from −1 to −2 lands on the ragged half and finds nothing to hold: red. On "a note pointing at when" (29.1 s) a grey leader line runs from the note to `when n >= 0`.

**S6.3: A proof that the measure shrinks**
- `floor_log2` recurses on `n >> 1`, and the default solver doesn't know what a shift does: `could not prove termination` under `floor_log2(n >> 1)`.
- Fix 1: a proof block inside the body, `proof { assert(n > 1 ==> (n >> 1) < n) by (bit_vector); }`. Fix 2: the body stays clean, and `decreases` names a `via` function, a `#[via_fn]` proof function with the same parameters that does the same proof. Both verify (`5 verified, 0 errors` together).
- Marker 6 is the second form, in `bit_len`: `decreases n via bit_len_ends`. Leave the `via` function empty, and `could not prove termination` comes back (`42d_via_empty.rs`).

*Voiceover (recorded, F18, 35.8 s; cues s1 11.3 · s2 27.6 · s3 29.1):*
> Sometimes the measure does go down, but the solver can't see it. floor_log2 recurses on n shifted right by one, and the default solver doesn't know what a shift does. {s1} Two fixes. On the left, a proof block inside the body asks the bit-vector solver to show the shift is smaller. On the right, the body stays clean, and decreases names a via function: a proof function with the same parameters that does the same proof. {s2} Both verify. {s3} Marker six is that second form, in bit_len. Leave the via function empty, and the error comes back.

*Animation, slide S6-3 · A proof that the measure shrinks*
- `floor_log2(n)` stands on a ledge, `floor_log2(n >> 1)` on the next ledge down, with a gap between them labelled with the missing fact, `(n >> 1) < n`. On "doesn't know what a shift does" (9.2–10.5 s) the termination checker's dotted path runs to the edge and stops; the error stands under the call.
- On "On the left" (12.5 s) a plank is built in place: a teal `proof { … by (bit_vector) }` block appears inside the lilac body, and on "the shift is smaller" (17.2 s) it slots into the gap as a plank; the left path crosses.
- On "On the right" (18.7 s) a second copy keeps its body clean. On "names a via function" (21.8 s) a separate teal `#[via_fn]` card at the side makes the same plank and slides it along a line from `via` into the gap.
- On "Both verify" (27.6 s) both paths complete, green.
- On "Marker six" (29.1 s) tab 6 blinks and `decreases n via bit_len_ends` comes forward. On "Leave the via function empty" (32.6 s) the `#[via_fn]` card's body empties, the plank drops out of the gap, and on "comes back" (34.9 s) the error is back.

---

## S7. Everything a signature can say (~2.6 min) *[pp. 519–530]*

**S7.1: The full card**
- An exec function can have `requires`, `ensures`, `returns`, `opens_invariants` and an unwind clause. A proof function adds `decreases` and a choice of solver (`by (bit_vector | nonlinear_arith | integer_ring)`). A spec function takes `recommends`, `decreases … when … via`, `open` or `closed`, and can be `uninterp`.
- Marker 7: `returns e` is shorthand for `ensures result == e`.
- With `#[verifier::allow_in_spec]`, an exec function with `returns` can be called from a spec, standing for its value: `fn double(x: u8) -> u16 returns (2 * x) as u16 { 2 * (x as u16) }` and `spec fn quad(x: u8) -> int { 2 * double(x) }` give `quad(3) == 12` (`3 verified, 0 errors`).
- Without the attribute: `error: cannot call function \`double\` with mode exec`.

*Voiceover (recorded, F19, 37.8 s; cues s1 21.3 · s2 28.7 · s3 35.5):*
> A signature can say more than requires and ensures. An exec function can also have returns, opens_invariants, and an unwind clause. A proof function adds decreases, and a choice of solver. A spec function takes recommends, decreases with when and via, open or closed, and can be uninterp. {s1} Marker seven is returns. Returns e is shorthand for: ensures the result equals e. {s2} With allow_in_spec, an exec function with returns can even be called from a spec, standing for its value. {s3} Without the attribute: wrong mode.

*Animation, slide S7-1 · The full card*
- The contract card (recurring element 3) sits folded to two rows, `requires` and `ensures`. On "An exec function can also have" (3.8 s) it unfolds like an accordion, one panel per word, blue: `returns` (5.8 s), `opens_invariants` (6.6 s), unwind clause (8.3 s).
- On "A proof function" (9.8 s) a teal card beside it unfolds `decreases` (11.1 s) and `by (…)` (12.4 s). On "A spec function" (13.8 s) a lilac card unfolds `recommends` (15.0 s), `decreases … when … via` (16.0 s), `open / closed` (18.2 s) and `uninterp` (19.9 s).
- On "Marker seven" (21.3 s) tab 7 blinks and `returns (c as u32 - '0' as u32) as u32` comes forward. On "shorthand for" (24.9 s) the `returns` panel unfolds once more, and inside it is `ensures result == (c as u32 - '0' as u32) as u32`.
- On "With allow in spec" (28.7 s) a lilac `quad` and a blue `double` sit on either side of a thin mode boundary; `#[verifier::allow_in_spec]` above `double` opens a gap in it, and on "called from a spec" (32.5 s) the call passes through: `quad(3) == 12`, green.
- On "Without the attribute" (35.5 s) the attribute is struck out, the gap closes, and the call line stops short at the boundary; on "wrong mode" (36.9 s) the message types.

**S7.2: Two ways out of a function**
- Marker 8 is `no_unwind`. A Rust function can leave in two ways: it returns, or it panics and unwinds.
- In verified code a plain `panic!` fails: `precondition not satisfied`, `failed precondition` on `false` in `vstd`'s specification of the panic function. Every panic must be proved unreachable (`51d_panic.rs`).
- So a function that really may unwind goes through trusted code (`51e_no_unwind_when_bail.rs`):
  ```rust
  #[verifier::external_body]
  fn bail()
      ensures
          false,
  {
      panic!("index out of bounds");
  }

  fn get(v: &Vec<u64>, i: usize) -> (res: u64)
      ensures
          i < v.len() && res == v@[i as int],
      no_unwind when i < v.len()
  {
      if i < v.len() {
          v[i]
      } else {
          bail();
          0
      }
  }
  ```
- In a `no_unwind` caller with `v.len() == 3`, `get(v, 1)` verifies; `get(v, 5)` gives `cannot show this call will not unwind, in function marked \`no_unwind\``, labelled `call to get might unwind`, with `this condition needs to hold to show that the callee will not unwind` under `i < v.len()`. `4 verified, 1 errors`.

*Voiceover (recorded, F20, 43.0 s; cues s1 9.2 · s2 18.6 · s3 38.2):*
> Marker eight is no_unwind. A Rust function can leave in two ways: it returns, or it panics and unwinds. {s1} In verified code, a plain panic fails: Verus gives panic a precondition of false, so every panic must be proved unreachable. {s2} So a function that really may unwind goes through trusted code. get's ensures describes the normal exit. Out of range, it calls bail, a trusted function that ensures false, and unwinds. no_unwind when says: if the index is in range, the side door stays shut. {s3} So a no_unwind caller may call get of one, but not get of five.

*Animation, slide S7-2 · Two ways out of a function*
- On "Marker eight" (0.0 s) tab 8 blinks. `get` is drawn as a room in cross-section with two ways out: a door on the right wall, *returns*, and a trapdoor in the floor, *unwinds* (the side way out). On "it returns" (5.4 s) a token leaves by the door; on "panics and unwinds" (7.0 s) another drops through the trapdoor.
- On "a plain panic fails" (10.6 s) a plain `panic!` inside a second room heads for its trapdoor; on "a precondition of false" (14.0 s) the trapdoor is boarded over, plank by plank, while the `vstd` failure types.
- On "goes through trusted code" (20.8 s) `get`'s trapdoor is refitted in orange with a padlock, its only way down through `bail()` (`external_body`). On "describes the normal exit" (24.2 s) `get`'s `ensures` is painted over the right-hand door only.
- On "no unwind when says" (32.4 s) a latch on the trapdoor is labelled `i < v.len()`; on "stays shut" (37.0 s) the latch drops shut.
- On "get of one" (40.3 s) a `no_unwind` caller sends index 1: the latch holds, green. On "get of five" (41.8 s) index 5: the latch lifts, and the call goes red with the cut message, the condition highlighted under `i < v.len()`.

**S7.3: Your turn: after a call that can't return** *(pause 2)*
- `get`'s card above a caller (`51f_pause_get.rs`):
  ```rust
  fn caller(v: &Vec<u64>)
      requires
          v.len() == 3,
  {
      let y = get(v, 5);
      assert(false);
  }
  ```
  `v` has 3 elements. Does `assert(false)` verify? *[countdown ring, 4 s]*
- Reveal: it does, `3 verified, 0 errors`. `get`'s `ensures` only describes the normal exit. If `get` returned here, 5 would be less than 3. It isn't, so the next line never runs, and anything is true there.
- Mark the caller `no_unwind`, and Verus would reject the call instead.

*Voiceover (recorded, F21, 36.3 s; cues s1 12.1 · s2 17.9 · gap 13.9–17.9):*
> Your turn. get's ensures says the index is in range and the result is the element there. This caller has three elements, asks for element five, then asserts false. {s1} Does assert false verify? <gap 4> {s2} It does. get's ensures only describes the normal exit. If get returned here, five would be less than three. It isn't, so the next line never runs, and anything is true there. Mark the caller no_unwind, and Verus would reject the call instead.

*Animation, slide S7-3 · Your turn: after a call that can't return*
- `get`'s card at the top left, the caller under it, and the room from S7.2 on the right at mid-height (a callback; clear of the top-right corner). On "asks for element five" (8.7 s) the call `get(v, 5)` lights; on "then asserts false" (10.6 s) `assert(false)` lights under it.
- On {s1} (12.1 s) the question sets in gold: *v has 3 elements. Does assert(false) verify?* The countdown ring runs top-right through the gap (13.9–17.9 s); nothing else moves.
- On "It does" (17.9 s) a green tick and `3 verified, 0 errors` beside `assert(false)`. On "five would be less than three" (24.5–25.8 s) the `ensures` on the right-hand door fills in as `5 < 3` and is struck through in red: that door is sealed. Only the padlocked trapdoor is left.
- On "anything is true there" (29.6 s) the line after the call is shown on a path nothing reaches, and `snow-fall`, the video's only one, drifts down over it for about 3 s; among the flakes, three small statements, `false`, `1 == 2`, `v.len() == 7` (labelled *for example*), settle on the line and each takes a small green tick.
- On "Mark the caller no unwind" (31.5 s) a `no_unwind` badge pins onto the caller; on "reject the call" (34.8 s) the call line turns red.

**S7.4: Inherited, and generic**
- `trait Scale` promises: `requires x < 100`, `ensures r >= x`. `impl Scale for Twice` adds `ensures r == 2 * x`. A direct call on a `Twice` proves `r == 20`; through a generic `S: Scale`, only `r >= 10` (`53_inherit.rs`, `4 verified, 0 errors`).
- An impl can't ask for more: adding `requires x < 50` gives `trait method implementation cannot declare \`requires\` clauses; these can only be inherited from the trait declaration`. Nor can it change how it exits: adding `no_unwind` gives `… cannot declare an \`unwind\` specification; this can only be inherited from the trait declaration`.
- A function marked `opens_invariants none` can call another `none` function and a proof function, but not a plain exec function (which defaults to `any`) or a closure: `callee may open invariants that caller cannot`, with labels on the callee, the caller's `none` and the call site (`52_opens_invariants.rs`).
- For function values, `call_requires` and `call_ensures` carry the contract.

*Voiceover (recorded, F22, 37.2 s; cues s1 8.4 · s2 16.6 · s3 23.8 · s4 32.1):*
> Traits add one more rule. Scale promises: given x under a hundred, the result is at least x. {s1} An impl may promise more. A direct call on a Twice gets exactly twenty; through a generic, only at least ten. {s2} But an impl can't ask for more: requires can only be inherited. Nor can it change how it exits. {s3} opens_invariants is similar: a function marked none can't call a plain exec function, which defaults to any, or a closure. {s4} And for function values, call_requires and call_ensures carry the contract.

*Animation, slide S7-4 · Inherited, and generic*
- The `Scale` trait card. On "An imple may promise more" (8.4 s) the `Twice` impl card is laid over it as a sheet of tracing paper: the trait's lines show through, and the impl writes a new line under the `ensures` in its own ink, `r == 2 * x`.
- On "A direct call on a Twice" (10.5 s) a call reads through both layers: `r == 20`. On "through a generic" (13.8 s) a call reads only the bottom layer: `r >= 10`.
- On "can't ask for more" (17.3 s) the impl's pen tries to write `requires x < 50` in the `requires` area of the tracing paper; the ink beads up and won't take, and the message types. On "Nor can it change how it exits" (21.4 s) the same happens to `no_unwind`.
- On "opens invariants is similar" (23.8 s) a function card wears a small `none` badge; calls go out to `quiet()` and to a proof lemma, both green. On "a plain exec function, which defaults to any" (28.2–30.2 s) the call to `plain()` comes back wearing an `any` badge and is turned away; on "or a closure" (30.9 s) so is `f(1)`; the message types once.
- On "for function values" (32.2 s) a function value is drawn as a bare arrow; on "call requires and call ensures" (33.6–35.3 s) it picks up two small cards as it travels, one per word.

---

## S8. Variable modes (~1.6 min) *[pp. 388–393; the mode lines of the syntax example, pp. 373–387]*

**S8.1: Two kinds of ghost**
- Marker 9: in proof code, every variable is ghost unless you mark it `tracked`, so `n` in `proof fn bit_len_ends(n: u64)` is ghost.
- The modes, by the code a variable lives in: spec code, always ghost; proof code, ghost by default or `tracked`; exec code, exec by default, with `let ghost` and `let tracked` allowed. Only exec variables are compiled.
- Ghost and tracked are both erased. A ghost value is just a fact: copy it freely (`63c_ghost_copies.rs`, `4 verified, 0 errors`). A tracked value is checked for ownership like a real one: consuming it twice is rustc's `error[E0382]: use of moved value: \`t\``.
- A ghost can't pass itself off as tracked: `error: expression has mode spec, expected mode proof`. That's what lets a tracked value stand for a permission.

*Voiceover (recorded, F23, 31.2 s; cues s1 6.4 · s2 12.4 · s3 18.8 · s4 25.1):*
> Marker nine: in proof code, every variable is ghost unless you mark it tracked. {s1} Here are the modes, by the code a variable lives in. Only exec variables are compiled. {s2} Ghost and tracked are both erased. A ghost value is just a fact: copy it freely. {s3} A tracked value is checked for ownership like a real one. Consume it twice, and Rust stops you. {s4} And a ghost can't pass itself off as tracked. That's what lets a tracked value stand for a permission.

*Animation, slide S8-1 · Two kinds of ghost*
- On "Marker nine" (0.0 s) tab 9 blinks and `proof fn bit_len_ends(n: u64)` comes forward; on "ghost" (3.8 s) a faint teal ghost outline settles over the `n`.
- On "Here are the modes" (6.4 s) a 3×3 grid fills row by row: rows *spec code*, *proof code*, *exec code*; columns *ghost*, *tracked*, *exec* variables. On "Only exec variables are compiled" (9.8 s) the exec column stays solid while the other two fade to outlines.
- On "just a fact" (16.3 s) the ghost `Token` is written as a short melody on a staff; on "copy it freely" (17.4 s) it is sung as a round: a second voice takes it up, then four, each on its own staff, and the first voice's melody is still all there, green.
- On "A tracked value" (18.8 s) a teal coin, *owned like a real value*. On "Consume it twice" (22.2 s) a hand gives the coin to `consume` and is left empty; the second `consume` closes on nothing, and rustc's E0382 types.
- On "pass itself off as tracked" (26.2 s) a ghost holding a coin cut-out walks up to a `tracked` parameter's slot; the cut-out falls flat, and the mode error types.

**S8.2: Crossing into exec code**
- Exec functions are compiled, so their parameters must be real values. A ghost parameter on an exec function doesn't even parse: `fn takes(x: u32, ghost bound: int)` gives `error: expected \`:\``.
- Wrap it: `fn takes(x: u32, Ghost(bound): Ghost<int>) requires x < bound`. The pattern unwraps it, and the caller passes `takes(5, Ghost(10))`.
- Tracked values work the same way, even mutable references: `Tracked(g): Tracked<&mut int>` with `ensures *final(g) == *old(g) + 1`, and the caller then sees `g == 11` (`62_wrappers.rs`, `5 verified, 0 errors`).
- A `let ghost mut x` may be assigned only inside `proof { }`; outside, `error: cannot access spec-mode place in executable context`.

*Voiceover (recorded, F24, 31.9 s; cues s1 4.9 · s2 8.5 · s3 17.3 · s4 21.1):*
> Exec functions are compiled, so their parameters must be real values. {s1} A ghost parameter on an exec function doesn't even parse. {s2} Instead, wrap it: Ghost of bound, of type Ghost of int. The pattern unwraps it, and the caller passes Ghost of ten. {s3} Tracked values work the same way, even mutable references. {s4} And a let ghost variable can only be assigned inside a proof block. Running code only passes running values. Ghosts ride along in a box the compiler can erase.

*Animation, slide S8-2 · Crossing into exec code*
- A blue exec signature is drawn as a gate that passes only real values. On "A ghost parameter" (4.9 s) a bare teal ghost labelled `bound: int` walks up to the gate and is stopped; on "doesn't even parse" (7.1 s) the parse error types.
- On "wrap it" (9.4 s) the ghost is bundled into a sack, its cloth made with `burlap`, the video's only one (about 3 s): coarse woven fabric tied at the neck and stencilled `Ghost<int>`. The sack passes the gate. On "The pattern unwraps it" (13.5 s) it opens on the far side and `bound` steps out; on "passes Ghost of ten" (15.5 s) the caller's `Ghost(10)` arrives the same way, its sack already flat.
- On "Tracked values work the same way" (17.3 s) a teal coin crosses in the same kind of wrapper, now drawn plain and stencilled `Tracked<&mut int>`; on "mutable references" (19.6 s) the caller's value beyond the gate turns from 10 to 11.
- On "a let ghost variable" (21.4 s) `x = 7` inside a teal `proof { }` frame is green; on "only be assigned inside a proof block" (23.0–24.9 s) the same assignment outside the frame is red, with the message.

**S8.3: The cheat sheet**
- One card with four call patterns, each a signature and its call (checked together, `6 verified, 0 errors`):
  - `proof fn example(tracked x: X, y: Y)`, called as `proof { example(x, y); }` (`y` is ghost by default);
  - `proof fn make() -> (tracked ret: (Tracked<X>, Ghost<Y>))`, unwrapped in exec code as `let tracked (Tracked(x), Ghost(y)) = make();`;
  - `fn example_exec(Tracked(x): Tracked<X>, Ghost(y): Ghost<Y>)`, called as `example_exec(Tracked(x), Ghost(y))`;
  - `fn f(Tracked(x): Tracked<&mut X>)`, called as `f(Tracked(&mut x))`.
- Lower-case `tracked` and `ghost` declare a mode. Capitalised `Tracked` and `Ghost` wrap and unwrap. Meant to be paused on.

*Voiceover (recorded, F25, 33.0 s; cues s1 2.6 · s2 9.4 · s3 16.5 · s4 21.0):*
> Here's the whole pattern on one card. {s1} A proof function takes a tracked x, and a y that's ghost by default. Call it from a proof block. {s2} A proof function can return a tracked and a ghost value together, and exec code unwraps them with let tracked. {s3} An exec function takes them wrapped, and its caller wraps them the same way. {s4} And a tracked mutable reference is passed as Tracked of ampersand-mut x. Lower-case tracked and ghost declare a mode. Capitalised Tracked and Ghost wrap and unwrap.

*Animation, slide S8-3 · The cheat sheet*
- Four empty rows, each a two-line call and response in shape notes: every parameter is a note whose head has the shape of its mode (round for tracked, square for ghost, diamond for a wrapped value). On each cue the signature is written as the call on the upper line; on the call's first word the response, the call site, is written beneath it, note under note, and a bar line closes the row when every shape matches: s1 (2.6 s) row 1, closed on "Call it from a proof block" (7.6 s); s2 (9.4 s) row 2, where the response comes back out of `make()` into `let tracked` (on "unwraps them", 14.2 s); s3 (16.5 s) row 3, closed on "its caller wraps them" (18.8 s); s4 (21.0 s) row 4, closed on "passed as" (22.9 s).
- On "ghost by default" (6.1 s) the `y` note in row 1 is drawn with a square head, though nothing in the code says *ghost*.
- On "Lower-case" (26.4 s) every lower-case `tracked` and `ghost` on the card gets a small mode chip; on "Capitalised" (29.6 s) every `Tracked(…)` and `Ghost(…)` gets a thin box drawn round it. Then the card holds still, to be paused on.

---

## S9. Running a spec (~1.8 min) *[pp. 394–404, 462–464]*

**S9.1: A spec that runs**
- Specs never run, but a spec in a simple enough fragment can be turned into code: `is_digit` and `all_digits` inside `exec_spec_verified! { … }` (`73_exec_spec_is_digit.rs`).
- Inside this macro a chained comparison is a type error (`expected \`bool\`, found \`char\``), so write `'0' <= c && c <= '9'`.
- Out come exec versions, along these lines: `fn exec_is_digit(c: char) -> (res: bool)` and `fn exec_all_digits(s: &[char]) -> (res: bool)`, each with an `ensures` saying it equals the spec (`res == all_digits(s.deep_view())`). Verus proves it (`3 verified, 0 errors`), and running code can call them: `exec_all_digits(v.as_slice())` on `['4', '2']`.
- The fragment: fixed-width integers and `char` (not `int` or `nat`); bounded quantifiers; sequences, maps and sets (to `Vec`, `HashMap`, `HashSet`); your own structs and enums.

*Voiceover (recorded, F26, 37.0 s; cues s1 11.0 · s2 16.2 · s3 21.1 · s4 24.4):*
> Specs never run, but a spec in a simple enough fragment can be turned into code. Here are is_digit and all_digits, inside exec_spec_verified. {s1} In this macro, a chained comparison is a type error, so write it with and. {s2} Out come exec versions, each with an ensures saying it equals the spec. {s3} Verus proves it, and running code can call them. {s4} The fragment covers fixed-width integers and chars, but not int or nat; bounded quantifiers; sequences, maps and sets; and your own types. Write it once as mathematics, and Verus writes the code.

*Animation, slide S9-1 · A spec that runs*
- The two lilac spec functions sit on the left; the `exec_spec_verified! { … }` frame stands in the middle as a pair of rollers. On "turned into code" (4.0 s) the rollers turn once.
- On "In this macro" (11.0 s) the line `'0' <= c <= '9'` feeds into the rollers and jams, red, with the type error. On "write it with and" (15.0 s) it is rewritten `'0' <= c && c <= '9'` and feeds through.
- On "Out come exec versions" (16.2 s) the spec lines feed through one by one and emerge on the right as blue exec code, labelled *along these lines*; on "an ensures saying it equals the spec" (18.6 s) a teal `ensures res == …` card clips onto each.
- On "Verus proves it" (21.1 s) `3 verified, 0 errors`. On "running code can call them" (22.6 s) a `main` calls `exec_all_digits` on `['4', '2']` and gets `true`.
- On "The fragment covers" (24.6 s) chips set in a row as named: fixed-width integers and `char` (25.4 s); `int` and `nat`, greyed and barred (27.5 s); bounded quantifiers (29.1 s); `Seq` → `Vec`, `Map` → `HashMap`, `Set` → `HashSet` (30.4–31.7 s); your own types (32.5 s).

**S9.2: Your turn: does the average overflow?** *(pause 3)*
- An average of two `u64`s, written as a spec:
  ```rust
  exec_spec_verified! {

  spec fn avg(x: u64, y: u64) -> u64 {
      ((x + y) / 2) as u64
  }

  }
  ```
  In the spec, `x + y` is an `int`, so it can't overflow, and the cast brings the half back to a `u64`. Does the generated `exec_avg` verify? *[countdown ring, 4 s]*
- Reveal: it doesn't. `error: possible arithmetic underflow/overflow`, right under `x + y`; `1 verified, 1 errors` (`71b_exec_spec_avg.rs`).
- The generated code adds two real `u64`s, and their sum can run off the end. The spec can't overflow; the code it turns into can.

*Voiceover (recorded, F27, 35.5 s; cues s1 13.5 · s2 20.1 · gap 16.1–20.1):*
> Your turn. Here's an average of two u64s, written as a spec. In a spec, x plus y is an int, so it can't overflow, and the cast brings the half back to a u64. {s1} Does the generated exec_avg verify? <gap 4> {s2} It doesn't: possible arithmetic overflow, right under x plus y. The generated code adds two real u64s, and their sum can run off the end. The spec can't overflow. The code it turns into can.

*Animation, slide S9-2 · Your turn: does the average overflow?*
- `avg` inside the macro, `x + y` under a lilac bar. On "x plus y is an int" (6.5 s) the sum is drawn as a lilac bar laid on the open-ended `int` line; it can be as long as it likes. On "the cast brings the half back" (10.2 s) the bar halves and drops onto a blue `u64` segment.
- On {s1} (13.5 s) the question sets in gold: *Does the generated exec_avg verify?* The countdown ring runs top-right through the gap (16.1–20.1 s); nothing else moves.
- On "It doesn't" (20.1 s) red, and the error under `x + y` (on "right under x plus y", 23.3 s).
- On "adds two real u-sixty-fours" (26.5 s) the generated code's sum is drawn as a note climbing a staff, with the `u64` instrument's range bracketed in blue at its side; on "run off the end" (29.8 s) the note climbs past the top of the range and cracks, red.
- On "The spec can't overflow" (31.2 s) the spec's sum climbs the same staff in lilac, on ledger lines that keep appearing above it, with no top to its range; the closing line sets as a caption.

**S9.3: Recommends becomes requires**
- The fix is to say what the spec assumes: `recommends x + y <= u64::MAX`. A spec fn has no `requires`, so the generated function gets the `recommends` as its `requires`, and every caller must show it (`71c_exec_spec_avg.rs`, `2 verified, 0 errors`). Running it prints `exec_avg(3, 5) = 4`.
- `exec_spec_unverified!` makes the same function without the proof (trusted, `external_body`). It prints `exec_avg(3, 5) = 4`, then panics on `exec_avg(u64::MAX, 1)`: `attempt to add with overflow`, exit code 101.
- Unverified is for trying a spec on examples; verified is for code you'll ship.
- The other direction: `#[verus_verify(dual_spec)]` gives an exec function a spec twin.

*Voiceover (recorded, F28, 35.7 s; cues s1 3.0 · s2 16.5 · s3 30.8):*
> The fix is to say what the spec assumes. {s1} Give avg a recommends: x plus y fits in a u64. The generated function gets it as a requires, so every caller must show it. Now it verifies, and running it prints four. {s2} exec_spec_unverified makes the same function without the proof. It prints four, then panics on the largest u64 plus one. Unverified is for trying a spec on examples. Verified is for code you'll ship. {s3} And for the other direction, dual_spec gives an exec function a spec twin.

*Animation, slide S9-3 · Recommends becomes requires*
- On "Give average a recommends" (3.0 s) `recommends x + y <= u64::MAX` types into the lilac `avg`. On "gets it as a requires" (9.4–10.4 s) the clause lifts off, travels through the macro frame to the generated `exec_avg` (labelled *along these lines*), and its keyword re-letters from `recommends` to `requires` as its colour turns from lilac to teal.
- On "every caller must show it" (11.3 s) a caller's arrow into `exec_avg` picks up a small tag, *show x + y ≤ MAX*. On "prints four" (15.2 s) a terminal prints `exec_avg(3, 5) = 4`.
- On "exec spec unverified" (16.5 s) a second generated copy appears in orange with a padlock and no `requires`. On "It prints four" (20.8 s) its terminal prints the same line; on "then panics" (21.9 s) the next call, `exec_avg(u64::MAX, 1)`, runs and the terminal turns red: `attempt to add with overflow`, `exit 101`.
- On "the other direction" (31.2 s) the travel arrow through the macro frame reverses: a blue exec function sends a lilac spec twin back out, labelled `#[verus_verify(dual_spec)]`.

---

## S10. Verus without verus! (~1.1 min) *[pp. 405–461]*

**S10.1: The same function, two spellings**
- Everything so far lives inside the `verus!` macro. There's another spelling: plain Rust, with the contract moved into an attribute and the body unchanged (`84_verus_spec_digit.rs`, `2 verified, 0 errors`):
  - `#[verus_spec(requires is_digit(c), returns (c as u32 - '0' as u32) as u32)]` above `fn digit_value(c: char) -> u32`;
  - `#[verus_spec(r => ensures r matches Some(d) ==> d < 10)]` above `fn first_digit`, with `r =>` naming the result.
- Both verify, and the function is plain Rust again, readable by any Rust tool.
- Inside a body, `proof! { … }` marks a proof block, and a loop takes its invariant in an attribute on the `while` (`#[verus_spec(invariant v.len() == i, i <= n, decreases n - i)]`), which needs the nightly feature `#![feature(proc_macro_hygiene)]` (`80_verus_spec.rs`). It's a way to add verification to an existing project gradually.

*Voiceover (recorded, F29, 33.4 s; cues s1 5.1 · s2 16.6 · s3 22.1):*
> Everything so far lives inside the verus macro. There's another spelling. {s1} On the right, the same digit_value as plain Rust. The contract moves into a verus_spec attribute, and the body doesn't change. first_digit too, with r arrow naming the result. {s2} Both verify, and the function is plain Rust again, readable by any Rust tool. {s3} Inside a body, proof bang marks a proof block, and a loop takes its invariant in an attribute, which needs a nightly feature. It's a way to add verification to an existing project gradually.

*Animation, slide S10-1 · The same function, two spellings*
- On "inside the verus macro" (1.7–2.6 s) the `verus! { … }` braces around the left-hand code glow faintly, a fence round all of it.
- On "On the right" (5.1 s) a copy of `digit_value` slides to the right, outside any fence. On "The contract moves into" (8.6 s) its `requires` and `returns` lines lift out from under the signature, rise, and re-form as one `#[verus_spec(…)]` line above it. On "the body doesn't change" (11.4–12.2 s) a diff gutter runs down between the two bodies and marks nothing: identical.
- On "first digit too" (13.1 s) the same lift for `first_digit`; on "r arrow" (14.6 s) `r =>` slides in at the head of its attribute.
- On "Both verify" (16.6 s) green on both. On "readable by any Rust tool" (19.8 s) the right-hand side's mode gutter turns plain, as an ordinary Rust file.
- On "proof bang" (23.3 s) an insert, `proof! { assert(s < 200); }`; on "a loop takes its invariant" (25.4 s) the attribute lands on a `while`; on "a nightly feature" (28.3 s) the caption `#![feature(proc_macro_hygiene)]` sets beneath.

**S10.2: Two builds, one file**
- One file, `src/main.rs` of a small Cargo project: a `#[verus_spec]` `add_small` (`requires x < 100, y < 100`, `ensures sum < 200`), a `#[verus_spec]` `thirty()` with a `proof!` block, and a plain `main` that prints `thirty()`.
- `cargo verus verify`: `2 verified, 0 errors`. Plain `cargo build` compiles it with the ordinary toolchain, the attributes and the proof block erased, and `./target/debug/spec_attr` prints `thirty() = 30`. Printing stays in unverified code.
- Ghost arguments ride alongside, with a `with` clause (`with Tracked(y): Tracked<&mut int>, Ghost(w): Ghost<u32> -> z: Ghost<u32>`) and `proof_with!`, and callers that aren't verified see the original signature (`83_verus_spec_with.rs`).
- Verus checks it; Cargo just builds it. The usual mix: `#[verus_spec]` for exec code, `verus!` for spec and proof.

*Voiceover (recorded, F30, 35.3 s; cues s1 2.6 · s2 7.4 · s3 18.2):*
> So one file builds two ways. {s1} cargo verus verify checks it: two verified, no errors. {s2} Plain cargo build compiles it with the ordinary toolchain, with the attributes and the proof block erased, and it prints thirty. Printing itself stays in unverified code. {s3} Ghost arguments ride alongside, with a with clause and proof_with, and callers that aren't verified see the original signature. Verus checks it. Cargo just builds it. The usual mix: verus_spec for exec code, and the verus macro for spec and proof.

*Animation, slide S10-2 · Two builds, one file*
- The file on the left, two terminals stacked on the right. On "cargo verus verify" (2.6 s) the top terminal types the command, and on "two verified" (5.1 s) returns `2 verified, 0 errors`.
- On "Plain cargo build" (7.4 s) the lower terminal types `cargo build`. On "erased" (12.6 s) the attribute lines and the `proof!` line in the file break into scattered pixels and drop away with `pixel-dissolve`, the video's only one (about 2 s); the plain Rust lines close up. On "prints thirty" (13.6 s) the terminal runs `./target/debug/spec_attr`: `thirty() = 30`.
- On "Printing itself stays in unverified code" (15.0 s) `main`'s gutter shows no mode bar, labelled *unverified*.
- On "Ghost arguments ride alongside" (18.2 s) a small card with the `with` clause and `proof_with!`; on "the original signature" (24.7 s) an unverified caller's view of the same function shows only its plain Rust signature.
- On "The usual mix" (29.5 s) a two-column caption: *`#[verus_spec]`: exec code* · *`verus!`: spec and proof*.

---

## S11. Attributes, and what isn't supported (~1.1 min) *[pp. 369–372, 542–551, 555–559]*

**S11.1: Four attributes worth knowing**
- `#![verifier::custom_err("cannot withdraw more than the balance")]` on `requires amount <= balance`: the call `withdraw(10, 20)` gives `error: cannot withdraw more than the balance`; the usual text is gone (`90_custom_err.rs`).
- `#![verifier::proof_note("REQ-7: no overdrafts")]` keeps the message and adds a note: `precondition not satisfied` · `failed precondition` · `note: REQ-7: no overdrafts` (`90b_proof_note.rs`).
- `global layout usize is size == 4;` fixes a type's size. By default a `usize` may be 32 or 64 bits, so `assert(x <= 0xffffffff)` fails; with the layout line it verifies (`2 verified, 0 errors`). Verus also checks the claim against the machine: on this 64-bit build, rustc then reports `error[E0080]: evaluation panicked: does not have the expected size` (A.25).
- `#[verifier::truncate]` silences the out-of-range note, and proves nothing. The rest, by name: `prophetic` · `memoize` · `inline` · `rlimit(infinity)` · `all_triggers` · `allow_complex_invariants` · `assume_external_impl`.

*Voiceover (recorded, F31, 35.7 s; cues s1 3.0 · s2 8.6 · s3 13.7 · s4 28.7 · s5 33.5):*
> A few attributes are worth knowing by name. {s1} custom_err replaces the error message on a contract clause, in your users' words. {s2} proof_note keeps the message and adds a note, tying it to a requirement. {s3} global layout fixes a type's size. By default a usize might be thirty-two or sixty-four bits, so this assert fails; say four bytes, and it holds. Verus also checks the claim against the machine. {s4} verifier truncate silences the out-of-range note, and proves nothing. {s5} The rest you can look up when you need them.

*Animation, slide S11-1 · Four attributes worth knowing*
- On "custom error replaces the error message" (3.0–3.9 s) the usual `precondition not satisfied` line under `withdraw(10, 20)` is crossed out, and a typewriter retypes the line beneath in plain words: `cannot withdraw more than the balance`.
- On "proof note keeps the message" (8.6 s) the usual message stays; on "adds a note" (10.4 s) a paper tag on a string is tied to the `requires` clause, `REQ-7: no overdrafts`; on "tying it to a requirement" (11.7 s) the string draws taut.
- On "fixes a type's size" (14.7 s) `usize` is drawn as a ruler of bytes whose far end flickers between 4 and 8. On "this assert fails" (21.2–22.1 s) red. On "say four bytes" (23.0 s) the end locks at 4: green. On "against the machine" (27.0 s) a small box marked *this machine: 64-bit* (labelled *illustration*) holds up its own 8-byte ruler beside it, and a small red `E0080 … does not have the expected size` appears.
- On "verifier truncate silences" (28.7–30.0 s) a strip of tape is laid over the grey note; on "proves nothing" (32.2 s) the red cross on the assertion still shows beside the tape.
- On "The rest" (33.7 s) the remaining names slide in as one thin strip along the bottom.

**S11.2: Not yet**
- Most of the Rust you write is supported. Some only partly: `for` loops, iterators, trait objects (`dyn`), floats, raw pointers.
- Some isn't supported yet, each with a clear error: destructuring assignment (`(x, y) = (y, x);` gives `Verus does not currently support destructuring assignment`), function pointer types (`f: fn(u64) -> u64` gives `… function pointer types`), the standard `Mutex` (`std::sync::poison::mutex::Mutex` is not supported, with a `help:` suggesting an `external_type_specification`), and printing, which stays in trusted code.
- Unions are supported, and checked by variant: reading `u.y` when `u` was built as `x` gives `requirement not met: to access this field, the union must be in the correct variant` (`93_union.rs`).
- When Verus doesn't support something, it says so before it proves anything. (Async and `Drop` are not shown as unsupported: both verify in this version, A.26.)

*Voiceover (recorded, F32, 31.2 s; cues s1 5.5 · s2 12.1 · s3 23.8):*
> Finally, where Verus stops. Most of the Rust you write is supported. {s1} Some of it only partly: for loops, iterators, trait objects, floats, raw pointers. {s2} And some isn't supported yet: destructuring assignment, function pointer types, the standard Mutex, though Verus suggests how to specify it, and printing, which stays in trusted code. {s3} Unions are supported, and checked by variant. When Verus doesn't support something, it says so before it proves anything.

*Animation, slide S11-2 · Not yet*
- On "where Verus stops" (1.0–1.8 s) a map of Rust as a territory, its features as place names, with a border line drawn around Verus's part. On "Most of the Rust you write is supported" (3.0 s) the land inside the border fills green.
- On "only partly" (6.1 s) an amber marsh appears along the border, and its place names light as named: `for` loops (7.4 s), iterators (8.2 s), trait objects (9.1 s), floats (10.1 s), raw pointers (10.8 s).
- On "isn't supported yet" (12.6 s) signposts stand beyond the border, each carrying its real error as named: destructuring assignment (14.2 s), function pointer types (15.8 s), the standard `Mutex` (17.2 s), whose post grows the `help:` line on "suggests how to specify it" (19.1 s); on "printing" (21.0 s) a fourth post points into a small orange hut with a padlock, *trusted code*.
- On "Unions" (23.8 s) a union card with two compartments, `x` and `y`, and a flag on `x`. On "checked by variant" (25.4 s) a read of `u.y` reaches for the unflagged compartment and is refused, with the message.
- On "before it proves anything" (29.6 s) the border line brightens all the way round.

---

## S12. One precise rule each (~0.6 min) *[pp. 490–496, 505–518, 539–541]*

**S12.1: One precise rule each**
- `choose` is a function: the same `choose` always gives the same value, even when nothing satisfies it. Two copies of `choose|x: int| big(x)` (with `spec fn big(x: int) -> bool { x > 5 }`) are equal (`95_choose_det.rs`).
- Specialist solvers start blind: with `requires 0 <= x <= 10, 0 <= y <= 10` on the function, `assert(x * y <= 100) by (nonlinear_arith);` fails; with the bounds in the assert's own `requires`, it verifies (`97_nonlinear_requires.rs`).
- A type invariant is checked after every write to a field: for `struct Range { lo: u8, hi: u8 }` with invariant `self.lo <= self.hi`, incrementing `lo` gives `error: value may fail to meet its declared type invariant after assignment` (`98_type_inv.rs`).
- A quantifier fires when any one of its trigger groups matches: `forall|x: int| #![trigger f(x)] #![trigger g(x)] f(x) && g(x) ==> x > 0`. `f` of something is enough on its own, and so is `g` (`96b_trigger_groups_root.rs`).

*Voiceover (recorded, F33, 36.4 s; cues s1 5.3 · s2 12.2 · s3 22.0 · s4 28.3):*
> Last, four precise rules for features you'll use every day. {s1} choose is a function: the same choose always gives the same value, even when nothing satisfies it. {s2} Specialist solvers start blind: an assert by nonlinear arithmetic doesn't see the function's requires. Hand it the facts in its own requires. {s3} A type invariant is checked after every write to a field: bump lo, and it may pass hi. {s4} And a quantifier fires when any one of its trigger groups matches. Here, f of something is enough on its own, and so is g.

*Animation, slide S12-1 · One precise rule each*
- Four cards, one at a time. On "the same choose always gives the same value" (6.6–9.1 s) two identical `choose|x: int| big(x)` expressions each drop a pin onto a number line; both pins land on the same unnamed spot, marked `?`, and an `==` between them goes green. On "even when nothing satisfies it" (9.7 s) a second pair, for a condition nothing satisfies, lands together again.
- On "Specialist solvers start blind" (12.2 s) the house lights go down and the nonlinear solver stands alone in a spotlight on a stage; the function's `requires` sits in the dark stalls. On "doesn't see the function's requires" (16.9 s) the assert in the spotlight goes red. On "Hand it the facts" (19.3 s) a stagehand walks the bounds into the spotlight on a cue card: green.
- On "checked after every write to a field" (23.4–25.3 s) `Range` is drawn as two sliders, `lo` and `hi`, with a band between them for `lo <= hi`. On "bump low" (25.8 s) `lo` moves up one; on "it may pass high" (26.7 s) it goes past `hi` (labelled *for example*: `lo == hi` before the write) and the band snaps red, with the message.
- On "fires when any one of its trigger groups matches" (29.7 s) the quantifier is drawn as a firework with two fuses, `f(x)` and `g(x)`. On "f of something is enough" (33.2–34.2 s) a term `f(3)` (labelled *for example*) touches the `f` fuse alone and the firework bursts with `starburst`, the video's only one, for about 2 s. On "and so is g" (35.4 s) the `g` fuse alone lights a second, plain spark.

---

## S13. Outro (~1.2 min) *[the video's own file]*

**S13.1: The fine print, footnoted**
- Back to the file. Every marked line now has a footnote:
  1. a char is a number;
  2. `&&&` ends a `forall`;
  3. `<==` reads backwards;
  4. spec subtraction is `int`;
  5. no match ⇒ true;
  6. `via` proves it shrinks;
  7. `returns` is `ensures r ==`;
  8. never the trapdoor;
  9. proof variables are ghost.

*Voiceover (recorded, F34, 34.3 s; cues s1 4.4 · s2 14.1 · s3 24.1):*
> Back to the file. Every marked line now has a footnote. {s1} One: a char is a number. Two: the triple ampersand ends a forall. Three: the left arrow reads backwards. {s2} Four: subtraction in a spec gives an int. Five: no match means true. Six: via proves the measure shrinks. {s3} Seven: returns is ensures, result equals. Eight: never the trapdoor. And nine: proof variables are ghost.

*Animation, slide S13-1 · The fine print, footnoted*
- The corner file (recurring element 1) grows back to full screen with its nine tabs and its counter at *explained: 0 / 9*. On "Every marked line now has a footnote" (1.5–3.2 s) a short rule draws across the foot of the page, as above a contract's footnotes.
- From "One" (4.4 s) each tab, as its number is spoken, unclips from the margin and slides down to the foot of the page, trailing a hairline back to its line, and becomes a numbered footnote with its gloss in gold: One (4.4 s), Two (7.2 s), Three (11.0 s); Four (14.1 s), Five (17.7 s), Six (20.6 s); Seven (24.1 s), Eight (28.8 s), nine (31.4 s).
- The counter ticks up with each footnote and reaches *explained: 9 / 9* on "ghost" (33.5 s).

**S13.2: In short**
- **Values:** every type means a piece of mathematics, and references, pointers and strings are equal only in the ways you can prove.
- **Expressions:** the brackets are where precedence puts them, and `forall` reaches right until a `&&&` stops it.
- **Signatures:** an impl may promise more, but never ask for more. **Other spellings:** `exec_spec_verified!` turns specs into checked code, and `#[verus_spec]` keeps a function plain Rust.
- Closing line: *Say exactly what the code must do, and let the solver check it for every input.* No series end card.

*Voiceover (recorded, F35, 39.5 s; cues s1 2.2 · s2 11.4 · s3 19.4 · s4 24.5 · s5 32.9):*
> So, the fine print. {s1} Values: every type means a piece of mathematics, and references, pointers and strings are equal only in the ways you can prove. {s2} Expressions: the brackets are where precedence puts them, and forall reaches right until a triple ampersand stops it. {s3} Signatures: an impl may promise more, but never ask for more. {s4} Other spellings: exec_spec_verified turns specs into checked code, and verus_spec keeps a function plain Rust. {s5} Say exactly what the code must do, and let the solver check it for every input. Now you can read all of it.

*Animation, slide S13-2 · In short*
- Four rows build on their cues, each with its colour chip: *Values* (lilac, 2.2 s), *Expressions* (gold, 11.4 s), *Signatures* (blue, 19.4 s), *Other spellings* (green, 24.5 s). As each row lands, the titles of the sections it sums up drop into it from above, small and grey, and fold away under the row.
- On "Say exactly what the code must do" (32.9 s) the rows dim and the closing line sets in the centre.
- On "Now you can read all of it" (37.9 s) the fine-print file, footnotes in place, grows from its corner thumbnail to full readable size behind the closing line: a callback to S0.1's full-screen file. End.

---

## Appendix A: Facts and corrections

All checks: Verus 0.2026.12.05.6b7d896, Z3 4.16.0, `cargo-verus` from the same build, as recorded in the old Part 9 block of `products/verified-rust/OUTLINE.md`. The check files (108, each beside its `.out`) were in a scratch folder that may no longer exist; the message texts below are the ones recorded there.

1. **Message cutting.** Show only the error line, the caret line(s), any `failed …` / `help:` / `note:` label, and the results line. No `note: verifying root module`; `error: aborting due to N previous error(s)` is left off. Crate prefixes (`$~51e_no_unwind_when_bail::`) are cut to the bare name.
2. **The fine-print file** (S0.1, S13) is written for this video from features the source lists; it is not in the source. `5 verified, 0 errors` (with `#[trigger] s[i]` in `all_digits`, which silences a trigger note). The two long lines are wrapped on screen; re-checked wrapped. The flipped arrow (`r is None ==> v@.len() == 0`): `postcondition not satisfied` under that line, `at the end of the function body` under the final `if`; `4 verified, 1 errors`. `['x']` is non-empty and gives `None`.
3. **The refresher** (S1.1) is `00_refresher.rs`: `4 verified, 0 errors`.
4. **`char`:** `0 <= c as int <= 0x10FFFF`, `!(0xD800 <= c as int <= 0xDFFF)`, `'A' as u32 == 65`, `is_digit('7')`, `!is_digit('x')`, `(65u16 as char) == 'A'` all verify. The exec `x as char` with `x: u16` is from rustc: `error[E0604]: only \`u8\` can be cast as \`char\`, not \`u16\``, with `help: consider using \`char::from_u32\` instead` (help not shown). The char segment in S2-1 is not to scale and is labelled so.
5. **`Box` and `&`:** `==` works between `T` and `&T`, not between `Box<T>` and `&T` (`Box<u64> == &u64` is a type error, `SpecEq<&u64>` not implemented). The screen shows only the forms that verify.
6. **`&mut` equality** (S2.2): the source's two examples, as checked: `assertion failed` under `a_ref1 == a_ref2` and under `snapshot1 == snapshot3`; `a_ref1 == a_ref1` and `snapshot1 == snapshot2` verify; `1 verified, 2 errors`.
7. **Pointers and strings** (S2.3): exec equality tells the solver nothing about provenance. Strings: `14_str_eq.rs` and `15_string_view_eq.rs` combined on screen, re-checked: `1 verified, 1 errors`. String literals are opaque until `reveal_strlit`; not shown.
8. **Precedence traps** (S3.1): `50c_returns_prec.rs` gives `type of \`returns\` clause does not match function return type` with the label `the \`returns\` clause has type \`int\``. `24b_has_prec.rs` gives `error[E0599]: no method named \`spec_add\` found for type \`bool\``.
9. **Arrows and chains** (S3.2): `21_implication.rs` verifies all the identities shown, including `(a <==> b && c) == (a == (b && c))` and the source's `false <== false <== false`. `22b_iff_chain.rs`: `error: non-associative operator requires additional parentheses`, caret on the second `<==>`. `22c_eq_chain_bool.rs`: three `the trait bound \`bool: vstd::prelude::Chainable\` is not satisfied` errors.
10. **Pause 1** (S3.4): `20_prefix_forall.rs`: `assert(!p1(s))` and `assert(p2(s))` verify, `2 verified, 0 errors`; `20b_pause_question.rs`: `assertion failed` under `p1(s)` only.
11. **Result types** (S4.1): `30_result_types.rs` `2 verified, 0 errors`; `30b`: `error[E0308]: mismatched types … expected \`i8\`, found \`int\``. `31b_add_wrap_split.rs`: `5 verified, 1 errors`. Euclidean division, `pow`, `pow2` and `log` are not shown.
12. **Bits** (S4.2): `33_bits.rs`, `5 verified, 2 errors`; the exec shift error is `error: possible bit shift underflow/overflow`.
13. **Casts** (S4.3): the note text is `note: recommendation not met: value may be out of range of the target type (use \`#[verifier::truncate]\` on the cast to silence this warning)`. `((-1int) as nat) >= 0` verifies and `== 0` fails. The `char` lane is a rule only, with no code.
14. **Correction: compute can't do truncation in this version.** The source says truncation can be reasoned about with the compute solver as well as `bit_vector`. Here, `(300u16 as u8) == 44` `by (compute)` gives `warning: computation clipped an integer that was out of range` and `assertion failed … simplified to clip(u8, 300) == 44`; `by (compute_only)` gives `failed to simplify down to true; instead got: clip(u8, 300) == 44`; the same for `add(255u8, 1u8) == 0u8`. The screen offers only `bit_vector`.
15. **`#[verifier::truncate]`** (`99_truncate.rs`): `assertion failed` with no recommendation note. It only silences the note. (`by (bit_vector)` doesn't see a truncated local's definition either; production note.)
16. **Correction (minor): `decreases_to!` literals.** The source's commented-out failing examples use unsuffixed literals (`decreases_to!(8 => -2)`, `(20, 9) => (11, 15)`); uncommented, those are type errors here (`type annotations needed … hint_please_add_suffix_on_literal_like_100u32_or_100int_or_100nat`), not failed assertions. The screen uses `8int` and so on. `s.push(1) => s` and `s => s.update(0, 7)` both fail; `s => s[1..3]` and `s => s.drop_last()` verify.
17. **`when` acts as a `recommends`** (S6.2), which the source doesn't mention: `steps(-1) == 1 + steps(-2)` fails between two `note: recommendation not met` notes, each pointing at `when n >= 0` and at a call with a negative argument. `steps(-1) == steps(-1)` verifies (not shown).
18. **`floor_log2`** (S6.3): plain, `could not prove termination`; inline proof block, `4 verified, 0 errors` (with a `by (compute_only)` check of `floor_log2(8) == 3`, not shown); `via`, `3 verified, 0 errors`; empty `#[via_fn]`, `could not prove termination`. The two fixes side by side re-checked together: `5 verified, 0 errors`.
19. **`returns` and `allow_in_spec`** (S7.1): `50_returns.rs` `3 verified, 0 errors`; without the attribute, `error: cannot call function \`…double\` with mode exec` (shown as `double`).
20. **Panics and `get`** (S7.2): a plain `panic!` in verified code fails `precondition not satisfied` with `failed precondition` on `false` in `vstd`'s specification of `core::panicking::panic`. So the source's `get` can't simply `panic!` out of range, and `v[i]` alone fails its index precondition. The screen's `get` unwinds through a trusted `bail()` (`51e`), which is code written for this video around the source's signature. `vec![…]` inside a `no_unwind` function can't be shown not to unwind (allocation), so the screen's callers take `v` as a parameter.
21. **Pause 2** (S7.3): `51f_pause_get.rs`, `3 verified, 0 errors`.
22. **Inheritance and invariants** (S7.4): `53_inherit.rs` `4 verified, 0 errors`; `53b`, `53c` give the two messages quoted. `52_opens_invariants.rs` `4 verified, 2 errors`, labels `invariants opened by callee`, `invariants opened by caller`, `at this call-site`.
23. **Correction: `call_requires` / `call_ensures`.** The source says the generated axioms are only implications for every function. Here, for a named function or a closure, both directions hold (`call_ensures(inc, (5u8,), 6u8)` and `!call_requires(inc, (50u8,))` verify, `7 verified, 0 errors`); only through a trait method is it one-way. The screen says only that they carry the contract.
24. **Modes** (S8): `60_ghost_assign.rs`: `error: cannot access spec-mode place in executable context`. `63_tracked_move.rs`: `error[E0382]: use of moved value: \`t\``. `63b`: `error: expression has mode spec, expected mode proof`. `61`: `error: expected \`:\``. `62_wrappers.rs` `5 verified, 0 errors`. **Correction:** the cheat sheet's `proof fn example(tracked x: X, ghost y: Y)` doesn't parse (`error: expected \`:\`` at `y`); proof parameters are ghost by default, so the card writes `y: Y`. The four rows checked together: `6 verified, 0 errors`.
25. **`exec_spec_verified!`** (S9): `73_exec_spec_is_digit.rs` `3 verified, 0 errors`. Two limits the source doesn't list: a chained comparison inside the macro is a type error (`expected \`bool\`, found \`char\``); a manual `#[trigger]` inside it conflicts with the `#![auto]` the macro adds. `71a` (`(x + y) / 2` with no cast): `expected \`u64\`, found \`int\``. `71b`: `error: possible arithmetic underflow/overflow`, `1 verified, 1 errors`. `71c`: `2 verified, 0 errors`; `71d` prints `exec_avg(3, 5) = 4`. `72` (`exec_spec_unverified!`): `0 verified, 0 errors`, prints 4, then `attempt to add with overflow`, exit 101. `dual_spec` without `returns` doesn't tie the exec result to its twin (`postcondition not satisfied`); with `returns`, `3 verified, 0 errors`. Generated code is shown *along these lines*.
26. **`#[verus_spec]`** (S10): `84_verus_spec_digit.rs` `2 verified, 0 errors`; `80_verus_spec.rs` `4 verified, 0 errors`, and the loop attribute must sit on the `while`. Without `#![feature(proc_macro_hygiene)]`: `error[E0658]: macro attributes on expressions are unstable`; adding `#![feature(stmt_expr_attributes)]` too is an error (Verus enables it). The Cargo project: `cargo verus verify` `2 verified, 0 errors`; plain `cargo build` succeeds (with `vstd`'s own warnings) and prints `thirty() = 30`. `println!` inside a `#[verus_spec]` `main` fails under `cargo verus verify` (`std::io::_print` not supported), hence the plain `main`.
27. **Correction: `global layout`.** The source says the size check "only happens when codegen is run". In a plain verification run here (no `--compile`), with `size == 4` on this 64-bit machine, verification reports `2 verified, 0 errors` and then rustc reports `error[E0080]: evaluation panicked: does not have the expected size`, exit code 1. With `size == 8`, no error. The screen says "Verus also checks the claim against the machine".
28. **Correction: the supported-features table is out of date.** It says async functions and `await` are not supported, but here an `async fn` with an `ensures` is verified (`postcondition not satisfied` for a false one; `3 verified, 0 errors` for a true `await` chain). It says user-defined `Drop` is not supported, but a `Drop` with `opens_invariants none` and `no_unwind` verifies. The screen lists neither as unsupported. `#[derive(Debug)]` inside `verus!` verifies (the derived impl is ignored). The other messages shown: `Verus does not currently support destructuring assignment`; `Verus does not currently support function pointer types`; `` `std::sync::poison::mutex::Mutex` is not supported (note: you may be able to add a Verus specification to this type with the `external_type_specification` attribute) `` with a `help:` declaration.
29. **Correction: numbered trigger groups.** The source's `#[trigger(1)] f(x) && #[trigger(2)] g(x)` is rejected by this version's `verus!` macro: `error: invalid trigger attribute: to provide a trigger expression, use the \`#![trigger <expr>]\` attribute`. The screen writes separate groups as `#![trigger f(x)] #![trigger g(x)]` (`96b`, `3 verified, 0 errors`). Also: `choose|x: int| x > 5` alone is rejected (`could not automatically infer triggers`), hence the `big` helper. `95_choose_det.rs` `4 verified, 1 errors` (the failing one, `big(c)` with no witness, is not shown); `97` `4 verified, 1 errors`; `98` `2 verified, 1 errors`.
30. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the highlighter, the tabs and the *explained* counter (S0-1); the `['x']` panel (S0-2, *for example*);
    - the hole punch and the not-to-scale char segment (S2-1); the borrow serials and the filmstrip (S2-2); the provenance stripes, the chords, the tuning needle and the memory outlines (S2-3);
    - the magnets (S3-1); the curtain-call line and the hinged bracket (S3-2); the paper strips and the added bullet `s.len() < 100` (S3-3); the tide and the empty strip (S3-4);
    - the open-ended chips, the bead on the int line and the 256-beat bar (S4-1); the stage with eight marks, the actor and the hold light (S4-2); the lanes, the face-down cards, the blade and the mute switch (S4-3);
    - the masks and threads (S5-1); the stencil and the trays (S5-2);
    - the gauge, the opened boxes, the scanner and the sealed tiles (S6-1); the camera chase and the frayed half-line (S6-2); the ledges and the plank (S6-3);
    - the accordion card and the mode boundary (S7-1); the room, the door and the trapdoor, the boarding and the latch (S7-2); the snow and its three example statements (S7-3); the tracing paper, the beading ink, the badges and the travelling cards (S7-4);
    - the round, the coin and the cut-out (S8-1); the gate and the sack (S8-2); the shape-note call and response (S8-3);
    - the rollers (S9-1); the lilac bar and the climbing note (S9-2); the travelling clause and the caller's tag (S9-3);
    - the fence, the lift and the diff gutter (S10-1);
    - the typewriter, the tag, the byte ruler and *this machine* box, the tape (S11-1); the map, the marsh, the signposts and the hut (S11-2);
    - the pins, the spotlight and the stagehand, the sliders and the firework (S12-1);
    - the footnote rule and the sliding tabs (S13-1); the folding section titles (S13-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is recorded; this is a record of the spoken forms used (from `part9/tools/gen-narr.mjs` `SPOKEN` and `part9/narration/main/*.txt`), not a to-do. On screen, the written form is shown.

| Written | Spoken |
|---|---|
| `verus!` | "the verus macro" |
| `vstd` | "V-S-T-D" (not spoken in this video) |
| `==>` | "implies" |
| `&&&` | "triple ampersand" (as written in the vo; the kit's rule would say "and") |
| `u8`, `u16`, `u32`, `u64` | "u-eight", "u-sixteen", "u-thirty-two", "u-sixty-four" |
| `u32s`, `u64s`, `i8s` | "u-thirty-twos", "u-sixty-fours", "i-eights" |
| `i8` | "i-eight" |
| `usize` | "u-size" |
| `Seq` | "Seek" |
| `a_ref1`, `a_ref2` | "A ref one", "A ref two" |
| `a` (the variable, in "Borrow a twice") | "A" |
| `p1`, `p2` | "P-one", "P-two" |
| `floor_log2` | "floor log two" |
| `custom_err` | "custom error" |
| `lo`, `hi` (in "bump lo", "pass hi") | "low", "high" |
| `strs` | "string slices" |
| `uninterp` | "un-interp" |
| `impl` | "imple" |
| `avg` | "average" |
| identifiers with underscores (`digit_value`, `no_unwind`, `allow_in_spec`, `opens_invariants`, `call_requires`, `exec_spec_verified`, `proof_with`, `dual_spec`, `verus_spec`, `bit_len`, `first_digit`, `all_digits`, `is_digit`, `spec_has`, `spec_index`) | the words with spaces: "digit value", "no unwind", "allow in spec", … |
| `proof!` | "proof bang" |
| `=~=` | "tilde-equals" |
| `x->0` | "the thin arrow" |
| `&mut` (in `Tracked(&mut x)`) | "ampersand-mut" |

## Appendix C: Build plan

A Remotion project in `products/verified-rust/part9/video/`, copied from `products/sketches-are-cheap/video/`:
- **Kept as is:** `src/kit.tsx`, `src/chrome.tsx`, `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `src/timeline.mjs` (scene gap set to 0.6 s), `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, `package.json`.
- **Not used:** `tools/tts.mjs`, `tools/stt.mjs` and `tools/timing.mjs`. No TTS is run.
- **New `src/motifs.tsx`** for the five recurring elements: the fine-print file with tabs and counter (corner thumbnail, full-screen and footnote forms), the code panel with mode gutter and Rust highlighting (series colours), the contract card (folded and accordion forms), the Z3 machine with its `bit_vector` slot, and the countdown ring. Also the integer line (segments, beads, holes) shared by S1-1, S2-1, S4-1, S6-2 and S9-2.
- **Audio:** `public/audio/F01.mp3` … `F35.mp3` copied unchanged from `part9/deck/audio/`.
- **Timing:** `src/timing.json` built from `part9/deck/audio/FNN.js` by a small new script (`tools/narr-timing.mjs`): load each file with `global.window = {}; require('./FNN.js')`, and write `{ FNN: { real: true, model: 'eleven_v4', duration, cues, gaps, words } }`. The copied `timing.mjs` must not be used: it compares the script text with the audio's spoken text (which has "u-eight" for `u8` and so on), would call the audio stale, and fall back to estimates.
- **Script:** `src/script.mjs` with `SCENES` = 35 entries, `id` = `F01` … `F35`, `section` from frames.js `SECTIONS`, and `vo` copied verbatim from `part9/storyboard/frames.js` (for captions and chapter titles only; cue names `s1` … `s5` match the audio).
- **Scenes:** one component per scene in `src/scenes/` (grouped by section), each reading its cue and word times from `timing.json`; animation steps keyed to the word times quoted above (look up the word in `words`, not a hard-coded second, so a step stays on its word).
- **Heavy effects:** `@remotion/effects/burlap`, `/roughen-edges`, `/snow-fall`, `/waves`, `/linear-gradient-tint`, `/pixel-dissolve`, `/starburst` (all present in `products/sketches-are-cheap/video/node_modules`). Parameters are unchecked: read each `.d.ts` before building (for example `burlap`: `amount`, `size`, `roughness`, `seed`, `color`; `roughen-edges`: `amount`, `border`, `scale`, `seed`; `pixel-dissolve`: `progress`, `columns`, `rows`, `seed`, `feather`; `linear-gradient-tint`: `start`, `end`, `startColor`, `endColor`, `amount`; `snow-fall`: `flakes` and size, speed and wiggle variations; `waves` and `starburst`: options not yet read). Each runs for a few seconds only, inside a `<Sequence>`.
- **Then:** stills (one per cue plus each scene's end) → review against this outline → render to `out/the-fine-print.mp4` (1920×1080) → meta (chapters from the 14 sections, srt/vtt from the word times) → thumbnail. Then a viewer entry and a `VIDEO_INDEX.md` row, as for the other decks. No publishing.
- **Build deviations (storyboard build, 2026-12-09).**
  - *The fine-print file* is drawn at 22 px (the kit's minimum for code), in two columns (spec/proof left, exec right) on a 1640-wide page, not as 14 px text. The corner thumbnail sits bottom-left (x 26–190, y 878–1000) from F02's end on; content keeps clear of it. The *explained* counter stays at 0 until F34, as the outline has it.
  - *Heavy effects:* `linear-gradient-tint` uses a transparent start colour (the tint mixes by the colour's alpha); `waves` is a lilac tide masked to a dark fill (it needs `maskToSourceAlpha` and a dark source); `roughen-edges` hands over to a static ragged SVG edge after its few seconds; `snow-fall` is tuned for its small region (3000 flakes, size 6); `pixel-dissolve` runs on three separate blocks (the two attributes and the `proof!` line); `starburst` uses hex colours only (it ignores rgba alpha) inside a growing circular mask. All seven are gated to their window.
  - *S3-2 (F08)* swaps its panels on the cues rather than keeping them side by side. *S2-1 (F04)* shows '0'..'9' in a zoomed inset of the int line.
  - *S6-3 (F18):* the `via` function's name is not in the source, so it is shown as `…`. *S7-4 (F22):* the trait method is `scale`, from the old outline's check; the generic call is `s.scale(10)`.
  - *S7-2 (F20):* the panic message rows paraphrase "vstd's specification of panic" rather than printing the crate path.
  - *S8-3 (F25):* the shape-note legend sits in one line under the rows.
  - *S10-1 (F29):* the right-hand attributes are condensed to one or two lines each (the checked file spreads them over more); `first_digit`'s body is elided as `{ … }` on both sides. *S10-2 (F30):* the `with` card shows the clause, the signature and the caller's `proof_with!` line, with `…` for the rest of the attribute.
  - *S11-1 (F31)* shows the four attributes one at a time (a row of four chips marks which); the `truncate` example is `99_truncate.rs`'s `low_byte`, with the cast note text from `32b`. *S11-2 (F32):* the Mutex signpost shows the first sentence of its message and the `help:` line with the declaration's key attribute.
  - *S12-1 (F33):* the second pair of `choose` pins (nothing satisfies `never`) is drawn; the checked code shows one `choose|x: int| never(x)` with `d == d`. The solver in the spotlight is labelled Z3 with `by (nonlinear_arith)` under it.
  - *S13-2 (F35):* the file grows to full size behind the closing line, and the heading fades as it does.
  - *Shared-kit workarounds (in `src/motifs.tsx`):* the Z3 machine's `bit_vector` slot is a separate `BVSlot` (the kit's Z3 has none); `paintRust` drops a `#` whose attribute bracket closes on a later line, so `PL`/`PCard` draw that `#` by hand; `Lb` keeps spaces in mono text.

## Appendix D: Decisions

- **Standalone on screen.** The old deck's title card (*The Fine Print · Verified Rust · video 9 of 9*, F02) and end card (*Verified Rust · video 9 of 9*, F35) are dropped to the title alone and the closing line alone.
- **Recorded voiceover and the standalone rule.** No recorded line names another video, the series, the guide or a person. Lines checked and kept: "Four things to carry in" (F03) is the video's own refresher; "The rest you can look up when you need them" (F31) points at nothing in particular; "That's what lets a tracked value stand for a permission" (F23) names permissions without assuming they were taught. Nothing to record as non-standalone.
- **The staircase (old S6.1 / F16) is replaced** by a gauge with a floor, opened boxes, a scanner and sealed tiles: the staircase is a signature device of *A Frame for Every Call*.
- **The shelf of features (old S11.2 / F32) is replaced** by a map with a border: a shelf of labelled boxes is close to *A Frame for Every Call*'s shelf of lidded boxes.
- **Trigger groups as keys (old F33) are replaced** by a firework with two fuses, so `starburst` means "fires".
- **The unwinding exit is a trapdoor.** The old deck drew a side exit and called it a trapdoor in one place; the recorded voiceover says "the side door stays shut" (F20) and "never the trapdoor" (F34). The drawing makes the second way out a trapdoor in the floor, labelled *unwinds (the side way out)*, so both lines fit.
- **The *explained: n / 9* counter is new.** It gives the cold open's question a visible answer in S13.1. It can be dropped without touching the audio.
- **Truncation appears twice in the recorded voiceover** (F13 and F31). The two slides use different devices (a mute switch; tape over the note), with the same meaning.
- **Ghost erasure is shown in full once** (S10-2, `pixel-dissolve`). Elsewhere (S1-1, S8-1) it is the series' plain fade, in miniature.
- **The precedence ladder recurs once** (S3.3), as a named callback, not as a recurring element.
- **Changed for cross-video uniqueness** (2026-12-09): S1-1 (shutter → orchestra pit), S2-3 (caliper → chords and a tuning needle), S3-2 (zipper → curtain-call line), S4-1 (ring → 256-beat bar), S4-2 (register → eight stage marks), S8-1 (photocopier → a round), S8-3 (plugs and sockets → shape-note call and response), S9-2 (beaker → a note climbing past an instrument's range), S12-1 (glass booth → spotlight and stagehand). Kept because the voiceover or another part's ruling keeps them: the room with a door and a trapdoor (S7-2, named in the narration), the tracing paper (S7-4) and the stencil (S5-2).
- **Generated code** (S9) is shown *along these lines*, not as the macro's literal expansion.
- **Length.** The audio fixes the length at ≈ 22:07; nothing can be cut without re-recording, which this plan rules out. If a scene's animation can't land inside its scene, simplify the animation, not the audio.

## Appendix E: Coverage (scene → old outline → source pages)

| Scene | Slide | Old outline (Part 9) | Source pages |
|---|---|---|---|
| F01 | S0.1 Can you read every line? | 9.1 Cold open | (the video's own file) |
| F02 | S0.2 One arrow, one character | 9.1 Cold open | p. 489 |
| F03 | S1.1 What to carry in | 9.2 What to carry in | (refresher; none) |
| F04 | S2.1 Values as points | 9.3 What a value means in a spec | pp. 466–472, 485 |
| F05 | S2.2 Two references to one thing | 9.3 | pp. 466–472, 485 |
| F06 | S2.3 Equal when running, not when proving | 9.3 | pp. 466–472, 485 |
| F07 | S3.1 The ladder | 9.4 Reading a spec expression | pp. 473–477, 486–489 |
| F08 | S3.2 Arrows and chains | 9.4 | pp. 473–477, 486–489 |
| F09 | S3.3 Bullets | 9.4 | pp. 473–477, 486–489 |
| F10 | S3.4 Your turn: where does forall stop? | 9.4 (pause 1) | pp. 473–477, 486–489 |
| F11 | S4.1 What type comes out | 9.5 Arithmetic, bits and casts | pp. 478–484 |
| F12 | S4.2 Bits | 9.5 | pp. 478–484 |
| F13 | S4.3 Casts | 9.5 | pp. 478–484 |
| F14 | S5.1 Your type, the same operators | 9.6 Operators that are really method calls | pp. 497–501 |
| F15 | S5.2 Two ways to match | 9.6 | pp. 497–501 |
| F16 | S6.1 What "smaller" means | 9.7 Termination fine print | pp. 502–504, 522–523, 535–538 |
| F17 | S6.2 Defined only where it ends | 9.7 | pp. 502–504, 522–523, 535–538 |
| F18 | S6.3 A proof that the measure shrinks | 9.7 | pp. 502–504, 522–523, 535–538 |
| F19 | S7.1 The full card | 9.8 Everything a signature can say | pp. 519–530 |
| F20 | S7.2 Two ways out of a function | 9.8 | pp. 519–530 |
| F21 | S7.3 Your turn: after a call that can't return | 9.8 (pause 2) | pp. 519–530 |
| F22 | S7.4 Inherited, and generic | 9.8 | pp. 519–530 |
| F23 | S8.1 Two kinds of ghost | 9.9 Variable modes | pp. 388–393; mode lines of pp. 373–387 |
| F24 | S8.2 Crossing into exec code | 9.9 | pp. 388–393 |
| F25 | S8.3 The cheat sheet | 9.9 | pp. 388–393 |
| F26 | S9.1 A spec that runs | 9.10 Running a spec | pp. 394–404, 462–464 |
| F27 | S9.2 Your turn: does the average overflow? | 9.10 (pause 3) | pp. 394–404, 462–464 |
| F28 | S9.3 Recommends becomes requires | 9.10 | pp. 394–404, 462–464 |
| F29 | S10.1 The same function, two spellings | 9.11 Verus without `verus!` | pp. 405–461 |
| F30 | S10.2 Two builds, one file | 9.11 | pp. 405–461 |
| F31 | S11.1 Four attributes worth knowing | 9.12 Attributes and what isn't supported | pp. 369–372, 542–551, 555–559 |
| F32 | S11.2 Not yet | 9.12 | pp. 369–372, 542–551, 555–559 |
| F33 | S12.1 One precise rule each | 9.13 One precise rule each | pp. 490–496, 505–518, 539–541 |
| F34 | S13.1 The fine print, footnoted | 9.14 Outro | (the video's own file) |
| F35 | S13.2 In short | 9.14 Outro | — |

Not used (as in the old outline's cut list): the `#[verus_spec]` test-case pages and the grammar productions; pages that restate taught features (`assert`, `assume`, `reveal`, the prover pages, quantifier semantics) beyond the four rules of S12.1; the trust-boundary pages (`assume_specification`, external trait specifications); prophecy variables, `opens_invariants [names…]`, `tracked struct` beyond a name, openness variants, statics, raw-pointer cast rules, `--record`, `axiom_seq_len_decreases`, `allow_complex_invariants`; the Euclidean-division table and `pow`/`pow2`/`log`.

## Appendix F: Device ledger

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | highlighter pen and clip-on numbered tabs; *explained 0/9* counter | — |
| S0-2 | one glyph's CSS 3D half-turn (`<==` → `==>`); file folding into the corner | — |
| S1-1 | four refresher tiles: contract on stage with the body in the orchestra pit below the caller's sight line, pills fading to outlines, dot off the u64 segment, Vec → Seq strip | — |
| S2-1 | hole punch cutting the surrogates out of the char segment | — |
| S2-2 | sealed *final* envelopes and engraved borrow serials on two identical arrows; snapshot filmstrip | — |
| S2-3 | pointers as three-note chords: unison on two notes, a clash on the third, a tuning needle; `@` windows on opaque strings | — |
| S3-1 | operators as magnets sized by binding strength, snapping operands | — |
| S3-2 | right-hinged bracket; reading sweep right to left; a comparison chain as a curtain-call line bowing in duos | `linear-gradient-tint` |
| S3-3 | bullets as paper strips added, removed, reordered | — |
| S3-4 | `forall`'s reach as a tide stopped by a `&&&` seawall | `waves` |
| S4-1 | open-ended `int` chips; `u8` as a 256-beat bar, the count restarting after the bar line | — |
| S4-2 | eight stage marks, an actor crossing them and exiting into the wings; hold light for exec; wings opening 8 ↔ 16 | — |
| S4-3 | four cast lanes; face-down cards for unspecified; blade cutting the ninth bit (300 → 44); mute switch | — |
| S5-1 | operators unmasked to method calls, threaded to their definitions | — |
| S5-2 | a `Some`-shaped stencil; None dropping into false / true trays | — |
| S6-1 | gauge with a floor at 0; opened boxes and cut slices; first-difference scanner; sealed tuple tiles | — |
| S6-2 | camera chasing a countdown that never ends; the undefined half fraying | `roughen-edges` |
| S6-3 | missing plank across a termination gap, built inline or delivered by `via` | — |
| S7-1 | contract card unfolding like an accordion; mode boundary with an `allow_in_spec` gap | — |
| S7-2 | function as a room with a door and a trapdoor; trapdoor boarded for `panic!`, padlocked for `bail`, latched by `when` | — |
| S7-3 | arbitrary statements settling on an unreachable line | `snow-fall` |
| S7-4 | impl as tracing paper over the trait; ink beading in `requires`; `none` / `any` badges | — |
| S8-1 | ghost fact as a melody sung in a round vs a coin handed over once; ghost with a coin cut-out | — |
| S8-2 | ghost carried through an exec gate in a sack | `burlap` |
| S8-3 | call patterns as shape-note call and response, closed by a bar line | — |
| S9-1 | macro as rollers feeding spec lines through into exec code | — |
| S9-2 | spec sum on an open staff vs generated sum climbing past a `u64` instrument's range and cracking | — |
| S9-3 | `recommends` clause travelling across and re-lettering as `requires` | — |
| S10-1 | contract lines lifting into an attribute; empty diff gutter | — |
| S10-2 | attributes and `proof!` erased by `cargo build` | `pixel-dissolve` |
| S11-1 | typewriter retyping an error; requirement tag on a string; byte ruler for `usize`; tape over a note | — |
| S11-2 | map of Rust with Verus's border, marsh and signposts | — |
| S12-1 | coinciding `choose` pins; solver alone in a spotlight, facts walked in on a cue card; invariant sliders; firework with two fuses | `starburst` |
| S13-1 | tabs sliding down to become footnotes; counter to 9/9 | — |
| S13-2 | section titles folding into four recap rows; the file growing to full size (callback) | — |
