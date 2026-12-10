# Written, Never Run *(working title)*
### Pearlite, Creusot's specification language: where it's used, the Rust it keeps, numbers and equality, implication, quantifiers, and the final and view operators

*An outline for a presentation of the "Pearlite" section of the Creusot User Guide (`guide/src/pearlite.md`, 200 words, one page with no sub-pages). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. The page is a list and two small examples, and it lists "labels" under a TODO, so most of this video is filled in from the code:*
- *the parser, `pearlite-syn/src/term.rs` (the term grammar and operator precedence);*
- *the encoding into Rust, `creusot-std-proc/src/creusot/pretyping.rs`, and the `snapshot!` and `proof_assert!` macros in `proof.rs`;*
- *the stubs, `creusot-std/src/stubs.rs` (`equal`, `forall`, `exists`, `implication`, `int_literal`);*
- *logic arithmetic on machine integers, `creusot-std/src/std/num.rs` and the prelude's `int.in.coma`;*
- *the purity check, `creusot/src/validate/purity.rs`;*
- *the tests `tests/should_succeed/forall_syntax.rs`, `tests/should_fail/impure_functions.rs` (with its `.stderr`) and `tests/should_succeed/logic_alias/orphan_alias_in_trait.rs`;*
- *the release notes' Pearlite introduction (`CHANGELOG.md`).*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation" or "this section". It assumes a viewer who has written a first Creusot contract (`requires`, `ensures`, `@`, `cargo creusot`) and recaps that in one line.
- **Reviewed, not run.** Code on screen is real: from the page, the tests, or `creusot-std`. Compiler errors are the test suite's recorded `.stderr`. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; Pearlite "purl-ite"; `Seq` "seek"; `==>` "implies"; `^x` "the final value of x"; `x@` "the view of x"; `forall<i: Int>` "for all integers i".
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`, exactly as written. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one to three slides, 20 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - the odometer for wrap-around (*Purpose-Built*, Verified Rust, *Ten Percent Right*);
  - plugs and sockets for type fit (*For Every Type*);
  - the sieve;
  - customs and turnstiles (Model-Checked Rust 8);
  - acetate overlays (Model-Checked Rust 7);
  - everything in *The Last Value Written*: the face-down card, fingerprints, the stand-in ledger and buffer stops.
- **Recurring elements** (deliberate):
  - **the pearl strand.** Each thing Pearlite adds to Rust is a pearl, threaded onto a strand along the bottom edge when it is introduced: `Int`, `==`, `==>`, `forall`, `exists`, `^`, `@`. In the outro the strand closes into a necklace.
  - the countdown ring for the three pause beats, and the series' role colours: Rust code in the usual syntax colours, Pearlite in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the least-used end of the ledger. None is shared with *The Last Value Written*.
  - `linearProgressivePixelate` (1-1): specs erased at compile time;
  - `vignette` (4-1): a call refused;
  - `uvTranslate` (5-1): the endless road of `Int`;
  - `tint` (7-1): `PartialEq` set aside;
  - `rainFall` (9-1): infinitely many integers;
  - `evolve` (10-2): a value turning into its mathematical view.
- Code invented for the video carries *for example*; test-suite code and errors carry their file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `written-never-run/video`, on the Model-Checked Rust 8 scaffold with the Kani pieces removed. The narration is in `src/script.mjs`, one scene per slide: 20 scenes, S0001–S0601. The voice's forms are in `src/spoken.mjs`: Creusot as "Creu-zoh", Pearlite as "Purl-ite", `Seq` as "seek", `==>` as "implies", `v@.len()` as "the length of v's view"; `tools/meta.mjs` maps them back for captions. This video's own pieces are in `src/pl.tsx`: Rust + Pearlite highlighting, the fixed-geometry code panel, and the pearl strand. The stills and narration are in `storyboard/index.html`.
- **Size:** 20 scenes in seven chapters (Cold open, Where it lives, The Rust it keeps, Numbers and equality, Implication and quantifiers, Final and view, Close), 84 stills.
- **Runtime:** 8:46 estimated from the script, with no audio yet. That is shorter than the ≈ 11 min planned: the narration covers every "What the video says" beat without padding.

Where the storyboard differs from the animation text below:
- **1-1:** the precondition, with `@` added to each element, is labelled *for example*.
  - The erasure is `linearProgressivePixelate`, its fine end following the `cargo build` bar, with a fading mask behind the bar.
  - A small *binary* box then shows only the body.
- **1-2:** the four stops are labelled rules, and the empty thread fades in along the bottom edge.
- **2-1:** the file is an invented `last_index` (labelled *for example*) with Pearlite in all five places.
  - Its loop invariant, variant, assertion and `ensures` were checked by reading.
  - The labels sit at the right of each pinned line.
- **2-2:** before the clamp, the bare `forall` in the logic body has a rose wavy underline and the caption *plain Rust can't parse forall*. The jaws are the literal `pearlite! {` and `}`.
- **3-1:** the tokens fall in a stagger after each cue, not one cue each.
- **4-1:** the rejected square token sits tilted on top of the slot, and the `vignette` is centred on the error card.
- **4-2:** the question is shown on the real test file, `impure_functions.rs`, with its line 6 and then its line 10 lit.
  - The fix is shown as `pearlite! { v@.len() }`.
  - The reverse jam uses a small *program* slot beside the second error.
- **5-1:** the narration names `Int` first, so the road arrives before the track.
  - The road is a flat strip under a CSS perspective tilt, scrolled with `uvTranslate`.
  - Because `uvTranslate` doesn't wrap, the strip moves by less than one dash period, and the far end is under the horizon haze.
- **5-2:** the ramp runs from a smaller track to a static road, so `uvTranslate` stays at one use.
- **6-1:** the callback shows two typed lines, `list@[i] == 0` (✗) and `list@[i]@ == 0` (✓).
- **7-1:** the type is an invented `Point` with an `impl PartialEq for Point` rulebook. The two identical values merge; no disagreeing example is shown (the outline's open decision).
- **7-2:** the ordered types get a small tick-mark scale. *Your type* gets the note `#[derive(PartialOrdLogic)]` or `impl PartialOrdLogic` instead; the derive is real in `creusot-std`.
- **8-3:** the integers walk to a gate labelled `0 <= i && i < 0` and bounce back, and the right side is greyed *never checked*.
- **9-1:** `rainFall` supplies the rain streaks, but it has no glyphs, so the falling integers are drawn by hand inside the same effect box.
  - On `exists`, one integer stops and glows, and the drops near it are hidden.
- **9-2:** the right panel shows `forall_syntax.rs`'s `basic`, then swaps to its `triggers` function on the trigger cue. The left bracket-form line is the same property rewritten, labelled *for example*.
- **10-1:** `incr` gets `#[requires(*x < 1000u32)]` so that its contract is provable without overflow, and is labelled *for example*.
- **10-2:** `evolve` reveals the mathematical tiles from the bottom up. The vector is shown as `vec![3, 1, 4]`.
- **11-1:** the necklace is an ellipse around the *added* column. The title card fades in over the dimmed recap at the end.

**Video (2026-12-10).** `out/written-never-run.mp4`, 8:21, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4: about 6,400 characters, plus about 560 to redo S0501.
- **The S0501 fix:** "a mutable borrow x" was heard as "immutable" twice, so the line now reads "When x is a borrow you can write through".
- **Speech-to-text check:** otherwise only spelling differences. Pearlite is heard as "perlite", Creusot as "Crusoe", and caret as "carrot".
- **Full-size frame check:** every cue and scene end at the voiced timing; two fixes, the green tick for `v@.len()` lingering beside the jammed `v.len()` in S0202 (moved under the slot and labelled), and S0304's `Point` cards wrapping their closing brace.
- **Player and viewer:** it plays from `deck/` (chapters, captions, thumbnail) and is in the viewer's Creusot category as *Pearlite*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 20 slides, in 11 sections. |
| **Assumed audience** | A Rust programmer who has proved a first function with Creusot. |
| **Thesis** | Every contract, invariant and `proof_assert!` is written in Pearlite. It looks like Rust and keeps Rust's pure expressions, but it is never run: it is read by the prover and erased from the program. That's why it can say things code can't, like "for every integer", "implies", or "the value this borrow will end with". The differences from Rust that catch people out are about numbers, equality and which functions you may call. |
| **One-line answer** | Pearlite = Rust without effects, plus `forall`, `exists`, `==>`, `^` and `@`. |

**Pause beats (3):**
- §4: a logic function writes `v.len()@`. Does it compile?
- §6: is `forall<x: u32> x + 1u32 > x` true in Pearlite?
- §8: with `v` empty, is `forall<i: Int> 0 <= i && i < v@.len() ==> v@[i]@ > 0` true?

---

## Where the page and the code differ

1. **Where Pearlite is used.** The page lists contracts (`ensures`, `requires`, `invariant`, `variant`), `proof_assert!` and `pearlite!`. Two more places:
   - the body of every `#[logic]` function, written as plain Rust or wrapped in `pearlite!`;
   - `snapshot!`, which runs its body through the same encoder (`pretyping::encode_block`).
2. **"Labels" don't exist.** The page lists "labels" among the logical expressions, with `<!-- TODO: explain labels -->`. Nothing in the grammar (`Term` in `pearlite-syn`) or the internal term language (`TermKind`) matches. The video leaves them out.
3. **The page's quantifier example compares an `i32` with an `Int`.**
   - Its `list@[i] == 0`, with `list: &[i32]`, compares an element of type `i32` with an unsuffixed literal, and in Pearlite every unsuffixed literal is an `Int` (`int_literal(…) -> Int`). `==` needs both sides to have the same type (`equal<T>(_: T, _: T)`).
   - Read but not compiled, this looks like a type error. The tests write `0i32` or take the view: `list@[i]@ == 0`. The video shows the second form.
4. **The closure form is more than "alternative syntax".** `forall(|i: Int| …)` is valid Rust, so a logic function can use it without `pearlite!`. Its argument types can be left out (`forall(|c| …)`), and it takes triggers: `#[trigger(…)]` on the closure (`forall_syntax.rs`).

**Additions from the code** (not on the page):
- Only logic functions can be called from Pearlite, and logic functions can't be called from ordinary code. Real errors: "called program function `std::vec::Vec::<T, A>::len` in logic context" and "called logic function `x` in program context".
- Arithmetic on a machine type stays in that type: `u32 + u32` is the prelude's `UInt32.add`, which wraps around at 2³². Mixing `u32` and `Int` is a type error.
- `==` and `!=` are logical equality and don't use `PartialEq`. `<` and `<=` go through `PartialOrdLogic`, the logical counterpart of `PartialOrd`.
- `==>` binds more loosely than `&&` and `||` and groups to the right.
- A binder's type can be omitted (`forall<i>`).
- There are no loops, assignments or mutation in the grammar. Matching an `Int` against a literal is rejected: "Pattern matching literals on Int are unsupported by Pearlite. Consider using if-then-else instead."

---

## 1. Cold open: Rust that can't run *[context; example for the video]*

**From the source:** the page's example, corrected: `#[requires(forall<i: Int> i >= 0 && i < list@.len() ==> list@[i]@ == 0)] fn requires_all_zeros(list: &[i32])`.

**What the video says:**
- The contract on screen. "This looks like Rust. It isn't quite."
- "`for all integers i`: there are infinitely many. No computer could run this line. It doesn't need to: it's never run. The prover reads it, and the compiler throws it away."
- Title: *Written, Never Run*, subtitle *Pearlite, the language of Creusot's specs*. Four stops: where it lives · the Rust it keeps · numbers and equality · the words Rust doesn't have.

*Animation, slide 1-1 · erased on the way out.*
- The corrected `requires_all_zeros` contract and its function sit in a code panel, the contract lines in lilac.
- On "there are infinitely many", `forall<i: Int>` gets a thin lilac underline running off the panel's right edge.
- On "the compiler throws it away", a `cargo build` bar passes left to right over the panel. Behind it, the lilac lines pixelate into coarse blocks and vanish (`linearProgressivePixelate`); the function body passes through untouched.
- A small *binary* box at the bottom receives only the body.

*Animation, slide 1-2 · title.*
- The title sets in two lines over the dimmed panel.
- The four stops appear beneath as four short labels. An empty thread is drawn along the bottom edge, ready for the pearls.

**Terms introduced:** Pearlite, specification.

---

## 2. Where Pearlite lives *[the page's opening list]*

**From the source:** "Pearlite is the language used in:
- contracts (`ensures`, `requires`, `invariant`, `variant`);
- `proof_assert!`;
- the `pearlite!` macro."

**From the code:**
- `requires`, `ensures`, `invariant`, `variant` and `proof_assert!` all parse Pearlite (`pearlite-syn`).
- `snapshot!` encodes its body the same way (`proof.rs`: `pretyping::encode_block`).
- A `#[logic]` function's body is read from Rust's typed tree as Pearlite (`translation/pearlite/from_thir.rs`).
- The release notes: Pearlite "can be written in two different ways, either as ordinary Rust, in which case you are restricted to the Rust syntax fragment of Pearlite, or using the `pearlite!{}` macro which provides our additional syntax". "Pearlite contract clauses are implicitly wrapped in a `pearlite!` invocation."

**What the video says:**
- Five places it appears: contracts, loop invariants and variants, `proof_assert!`, `snapshot!`, and the bodies of logic functions.
- In attributes and assertion macros you get the full syntax for free. In a logic function's body you're writing ordinary Rust, so the extra syntax needs `pearlite! { … }` around it.
- All of it is erased: none of it ends up in the compiled program.

*Animation, slide 2-1 · five pins.*
- A miniature Rust file fills the frame, with real line shapes in muted syntax colours.
- As each place is named, a pearl-headed pin pushes into it: `#[requires]` / `#[ensures]`, `#[invariant]` / `#[variant]`, `proof_assert!`, `snapshot!`, and a `#[logic]` function's body.
- Each pinned region lifts slightly in lilac; the rest of the file stays grey.

*Animation, slide 2-2 · the clamp.*
- Two short panels:
  - an attribute, `#[ensures(forall<i: Int> …)]`, with the caption *full syntax*;
  - a `#[logic]` body that holds plain Rust.
- On "needs `pearlite! { … }` around it", a pair of brace-shaped jaws closes around `forall<i: Int> …` in the logic body, like a clamp, and the line turns lilac.

**Terms introduced:** logic function (one line: "a function that exists only for proofs").

---

## 3. The Rust it keeps *[the page: "Base Rust expressions"]*

**From the source:** "a pure, immutable fragment of Rust": matching, function calls, `let` bindings, binary and unary operators, tuples, structs and enums, projections, primitive casts and dereferencing.

**From the code:**
- `Term` in `pearlite-syn` has arrays, binary and unary operators, blocks, calls, casts, fields, `if`, indexing, `let`, literals, `match`, method calls, paths, ranges, references, repeats, structs, tuples, type ascription and closures, plus `^`, `@`, `==>`, quantifiers, `pearlite!`, `proof_assert!`, `seq!` and `dead`.
- There are no loops, assignments, `return`, `break` or `?` in the grammar.
- Macros other than `pearlite!`, `proof_assert!` and `seq!` are rejected: "Unsupported expression: macros other than `pearlite!`, `proof_assert!` or `seq!` are unsupported in Pearlite code."

**What the video says:**
- You keep the parts of Rust that compute a value: `match`, `if`, `let`, calls, operators, field access, tuples and struct literals, `*` to look through a reference.
- You lose anything that changes something: no loops, no assignment, no `&mut` writes, no early `return`. A spec describes; it doesn't do.
- No `println!`, no `vec!`: the only macros are Pearlite's own.

*Animation, slide 3-1 · two jars.*
- Expression tokens fall from the top, one per cue, into two glass jars:
  - *computes a value*: `match`, `if`, `let`, `f(x)`, `a + b`, `p.x`, `(a, b)`, `*r`;
  - *does something*: `while`, `x = 1`, `return`, `?`, `println!`, `vec!`.
- When the second jar holds its last token, its lid screws shut with a rose *not in Pearlite* label.
- The first jar stays open.

**Terms introduced:** pure expression.

---

## 4. Only logic functions *[filled in from the code]*

**From the source:** "function calls" are allowed. The page doesn't say which.

**From the code:**
- `purity.rs`: a logic context may call only logic functions, and a program context may not call logic functions.
- `should_fail/impure_functions.rs`: `#[logic] fn x<T>(v: &Vec<T>) -> Int { pearlite! { v.len()@ } }` and `let _ = x(&Vec::<()>::new());`.
- Its `.stderr`:
  - "error: called program function `std::vec::Vec::<T, A>::len` in logic context";
  - "error: called logic function `x` in program context".

**What the video says:**
- From Pearlite you can call logic functions, and nothing else. `creusot-std` supplies many, and some ghost methods stand in for one: a sequence's `len` is declared `#[logic_alias(self.len_logic())]` (`logic/seq/core.rs`), so `v@.len()` works in a spec. Ordinary functions might loop, panic or write, so they're off limits, even ones that look harmless.
- **Pause beat 1:** "This logic function writes `v.len()@`, with `v` a `Vec`. Does it compile?"
  - *Answer:* no, with the error above. `Vec::len` is ordinary code. The logic way is `v@.len()`: take the view, a `Seq`, and ask for its length, which is already an `Int`.
- The reverse also holds: ordinary code can't call a logic function (the second error).

*Animation, slide 4-1 · the token slot.*
- A coin slot shaped like a lilac circle, labelled *logic only*.
- A round token `v@.len()` drops in cleanly.
- A square token `v.len()` jams at the slot. The real error card pops up beside it, *called program function `std::vec::Vec::<T, A>::len` in logic context*, and the frame darkens around it (`vignette`).
- The file name sits in small type: *should_fail/impure_functions.rs*.

*Animation, slide 4-2 · pause, then the other way.*
- `#[logic] fn x<T>(v: &Vec<T>) -> Int { pearlite! { v.len()@ } }`. The countdown ring runs, and nothing moves.
- On the answer, the error card reappears and the fix, `v@.len()`, writes itself beneath.
- Then the slot turns around: a round logic token pushed into a square *program* slot jams too, with the second error, *called logic function `x` in program context*.

**Terms introduced:** logic context, program context.

---

## 5. Numbers: `Int` and the machine types *[filled in from the code]*

**From the source:** none beyond "binary and unary operators" and "primitive casts".

**From the code:**
- `pretyping.rs`: an unsuffixed integer literal (or one suffixed `int`) becomes `int_literal("…")`, which returns `Int`. A suffixed literal like `5u32` stays a `u32`.
- `std/num.rs`: `impl AddLogic for u32 { type Output = Self; #[builtin("UInt32.add")] … }`, and the same for `sub` and `mul`.
- `int.in.coma`: `add` equals the mathematical sum when it is in bounds, and otherwise differs from it by a multiple of `two_power_size`.

**What the video says:**
- In Pearlite, `5` is an `Int`, a mathematical integer with no maximum. `5u32` is a `u32`.
- Arithmetic stays in its type. `x + 1u32` for `x: u32` is 32-bit addition, which wraps around. `x + 1` doesn't type-check at all: a `u32` plus an `Int`.
- The habit: lift to `Int` with the view first. `x@ + 1` is ordinary arithmetic with no overflow.

*Animation, slide 5-1 · track and road.*
- Left: `5u32`, a small runner on a circular running track with one start line, marked `0`, and a sign at the last stretch: `4,294,967,295`.
- Right: `5`, a car on a straight road to the horizon, labelled `Int`. On "no maximum", the road's dashed centre line streams toward the viewer (`uvTranslate`) and never ends.
- The first pearl, `Int`, threads onto the strand.

*Animation, slide 5-2 · the ramp.*
- `x + 1` appears with `u32` and `Int` type tags on its two sides; the tags are different shapes, and a rose ✗ marks the mismatch.
- On "lift to `Int` with the view first", a ramp rises from the track to the road, and the runner climbs it as `x@`. `x@ + 1` turns green.

**Terms introduced:** `Int` (recap), wrap-around.

---

## 6. One pause on numbers *[pause beat]*

**What the video says:**
- **Pause beat 2:** "Is `forall<x: u32> x + 1u32 > x` true in Pearlite?"
  - *Answer:* no. At `u32::MAX`, `x + 1u32` wraps to 0. The version that is true lifts first: `forall<x: u32> x@ + 1 > x@`.
- Back to the cold open: the corrected `list@[i]@ == 0` compares an `Int` with an `Int`. With `list@[i] == 0` it would be an `i32` against an `Int`. (Said once: "written that way, the two sides have different types".)

*Animation, slide 6-1 · pause, then one lap.*
- `forall<x: u32> x + 1u32 > x`. The countdown ring runs, and nothing moves.
- On the answer, the runner on the circular track stands at the last stretch, `4,294,967,295`, takes one step, and crosses the start line at `0`. The `>` turns rose.
- The fixed form, `forall<x: u32> x@ + 1 > x@`, appears beneath in green.
- A brief callback to the cold open: `list@[i] == 0` shows mismatched tags, `i32` and `Int`, which become matching `Int` tags in `list@[i]@ == 0`.

**Terms introduced:** none.

---

## 7. Equality and comparison *[the page: "logical equality `a == b`"]*

**From the source:** "*logical* equality `a == b`".

**From the code:**
- `pretyping.rs`: `==` becomes `__stubs::equal(a, b)` and `!=` becomes `__stubs::neq(a, b)`, both generic over any type, with no trait.
- `<`, `<=`, `>`, `>=` become `PartialOrdLogic::lt_log` and so on.

**What the video says:**
- In code, `==` calls `PartialEq::eq`, which a type can define however it likes. In Pearlite, `==` means "the same value", for any type, with or without `PartialEq`.
- Ordering is different: `<` needs the type to have a logical order (`PartialOrdLogic`), which numbers, `Int` and the standard types have.
- So `a == b` in a spec can be true when `a.eq(&b)` would say false, or the other way round, if a type's `PartialEq` is unusual. *(One line, no example.)*

*Animation, slide 7-1 · the rulebook set aside.*
- Two values, `a` and `b`, of a type with its own `impl PartialEq` rulebook between them.
- On "in Pearlite, `==` means the same value", the rulebook is pushed aside and washes grey (`tint`).
- The two values slide together; if they are identical, they merge into one.
- The `==` pearl threads onto the strand.

*Animation, slide 7-2 · who has an order.*
- A row of type tags: `u32`, `Int`, `Seq<T>`, `bool`, `(A, B)`, *your type*.
- On "needs the type to have a logical order", a small tick-mark scale appears under each type that has one; *your type* stays without one until it has `PartialOrdLogic`, written in small type beneath.

**Terms introduced:** logical equality.

---

## 8. Implication *[the page: "Logical implication"]*

**From the source:**
- "Since `=>` is already a used token in Rust, we use `==>` to mean implication."
- `true ==> true`, `false ==> true` and `false ==> false` hold; `true ==> false` is "incorrect".

**From the code:**
- `pearlite-syn` gives `==>` the lowest precedence of the binary operators, below `||` and `&&`, and makes it group to the right.
- `pretyping.rs` encodes it as `__stubs::implication(a, b)`.

**What the video says:**
- `a ==> b`: "if a, then b". It is false in one case only, `a` true and `b` false. The page's four lines as a truth table.
- It binds loosest, so `i >= 0 && i < n ==> P` reads as `(i >= 0 && i < n) ==> P`, which is what you want. And `a ==> b ==> c` is `a ==> (b ==> c)`.
- With a quantifier it reads "for every i that is in range, …". When nothing is in range, the statement is true, because the left side is never true.
- **Pause beat 3:** "With `v` empty, is `forall<i: Int> 0 <= i && i < v@.len() ==> v@[i]@ > 0` true?"
  - *Answer:* yes. No `i` satisfies the left side, so the implication holds for every `i`.

*Animation, slide 8-1 · four lamps.*
- The page's four lines become a truth table, with a lamp beside each row.
- The lamps light one per row as each is read: three green, and `true ==> false` rose.
- The `==>` pearl threads onto the strand.

*Animation, slide 8-2 · invisible brackets.*
- `i >= 0 && i < n ==> P` on one line. On "binds loosest", faint brackets fade in around `i >= 0 && i < n`.
- Then `a ==> b ==> c`: brackets fade in around `b ==> c`.
- The brackets stay faint: they are what the parser reads, not what you type.

*Animation, slide 8-3 · pause: nothing to check.*
- `forall<i: Int> 0 <= i && i < v@.len() ==> v@[i]@ > 0` with `v@` shown as an empty pair of brackets. The countdown ring runs, and nothing moves.
- On the answer, integers walk up to the guard `0 <= i && i < 0` one after another, and each is turned back before the right side. The whole line turns green.
- Caption: *true, because there's nothing to check*.

**Terms introduced:** implication, vacuous truth (named in words: "true because there's nothing to check").

---

## 9. Quantifiers *[the page: "Quantifiers"]*

**From the source:**
- "The logical quantifiers ∀ and ∃ are written `forall` and `exists` in Pearlite."
- The example `forall<i: Int> …`, and the "alternative syntax" `forall(|i: Int| …)`.

**From the code:**
- Binders: `forall<i: Int, j: Int> …`, and the type may be left out (`forall<i> …` in `orphan_alias_in_trait.rs`).
- `stubs.rs`: `forall` and `exists` are logic functions taking a closure. That is the closure form, valid Rust, usable in a logic function's body without `pearlite!` (`forall_syntax.rs`: `forall(|c| a + c - c == a)`, `forall(|c, d| …)`).
- Triggers: `#[trigger(a + c, a + d)] |c, d| …` in the closure form; `#[trigger(…)]` in the bracket form (`Trigger` in `pearlite-syn`).

**What the video says:**
- `forall<i: Int> P`: P holds for every integer. `exists<i: Int> P`: for at least one.
- Several variables in one binder; the type can be left out when it's clear.
- Two spellings: the bracket form, Pearlite's own, and the closure form, which is plain Rust, so it works in a logic function without the macro.
- These range over infinitely many values, which is the clearest reason Pearlite is never run.
- Triggers, named only: a hint telling the prover when to use a `forall`. "You'll rarely need one."

*Animation, slide 9-1 · it never stops raining.*
- `forall<i: Int> P(i)` sits centre-frame. On "every integer", integers fall like rain over the formula (`rainFall`), too many to count and never ending.
- On `exists`, the formula changes to `exists<i: Int> P(i)` and one drop catches the light and holds.
- The `forall` and `exists` pearls thread onto the strand.
- Caption: *no loop could run this*.

*Animation, slide 9-2 · two spellings.*
- Two panels side by side:
  - the bracket form, `forall<c: Int> a + c - c == a`;
  - the closure form, `forall(|c| a + c - c == a)`, with the caption *plain Rust: no macro needed*.
- A small flag, `#[trigger(a + c)]`, plants itself on the closure as triggers are named, with the caption *a hint for the prover*. *(should_succeed/forall_syntax.rs)*

**Terms introduced:** quantifier, `forall`, `exists`, trigger (named).

---

## 10. Final and view *[the page: "Rust specific logical expressions"]*

**From the source:**
- "access to the **final** value of a mutable reference `^`";
- "access to the view of an object `@`".

**From the code:**
- `^x` is `TermFinal`; spec closures are "prophetic" logic contexts, so they may use it (`purity.rs`, `LocalPurity::of_def_id`).
- `@` is `View::view`: an `Int` for a machine integer, a `Seq<T>` for a slice or `Vec`.
- The release notes' examples: `#[ensures(^x == *x + 1u32)] fn incr(x: &mut u32)`, and "logical reborrowing", `#[ensures(result == &mut x.0)]`.

**What the video says:**
- `*x` is a mutable borrow's value now; `^x` is the last value it will hold, the one handed back when the borrow ends. Only a spec can talk about the future, which is one more thing code can't do.
- `x@` is the view: the mathematical version of a value. A `u32`'s view is an `Int`, and a slice's or vector's view is a `Seq`.
- One line each, with the `incr` contract on screen.

*Animation, slide 10-1 · now and later.*
- `#[ensures(^x == *x + 1u32)] fn incr(x: &mut u32)`. A short timeline runs under it, with two ticks: *now* and *when the borrow ends*.
- `*x` drops onto *now*; on "the last value it will hold", `^x` slides along to the far tick.
- The `^` pearl threads onto the strand.

*Animation, slide 10-2 · the mathematical version.*
- A `u32` tile, `7u32`, and a `Vec` tile, `[3, 1, 4]`, each beside an `@`.
- On "the view", each grows into its view (`evolve`): `7`, labelled `Int`, and `Seq [3, 1, 4]`.
- The `@` pearl threads onto the strand, completing it.

**Terms introduced:** final value `^` (recap), view `@` (recap).

---

## 11. Outro *[recap]*

**What the video says:**
- Recap card, two columns:
  - **kept from Rust:** `match`, `if`, `let`, calls to logic functions, operators, fields, `*`;
  - **added:** `forall` / `exists`, `==>`, logical `==`, `Int`, `^`, `@`.
- Three habits: lift numbers with `@` before doing arithmetic; call `v@.len()`, not `v.len()`; guard every `forall` with an implication.
- "A spec is written in Rust's vocabulary, but it's never run, and that's exactly what lets it say more than code can."
- Title card.

*Animation, slide 11-1 · the necklace.*
- The recap card's two columns fill in, *kept from Rust* and *added*, the second listing the pearls' labels.
- The strand along the bottom lifts and closes into a necklace around the *added* column.
- The three habits appear one per cue as short lines beneath.
- The title card fades in.

---

## Corrections and additions

1. Pearlite is also the language of `#[logic]` function bodies and of `snapshot!`.
2. "Labels" (listed under a TODO) don't exist in the grammar; left out.
3. The page's `list@[i] == 0` compares an `i32` with an `Int` literal; the video writes `list@[i]@ == 0`.
4. The closure form of `forall`/`exists` is plain Rust, so it works without `pearlite!`; types may be omitted; triggers attach to it.
5. *(Additions.)*
   - Only logic functions are callable from Pearlite (real errors shown).
   - Unsuffixed literals are `Int`.
   - Machine-integer arithmetic in logic wraps.
   - `==` ignores `PartialEq`.
   - `==>` has the lowest precedence and groups to the right.
   - No loops or assignment.

## Open decisions

- **The title.** Alternatives: *Rust That Never Runs*; *For Every Integer*.
- **Whether §6 should merge into §5.** It is a pause beat with a short follow-up.
- **Logical equality and `PartialEq` (§7).** Whether to show a concrete type whose `PartialEq` disagrees with logical equality. Any such type would be invented.
- **`snapshot!`.** It is named in §2 but not explained, since snapshots need their own explanation.
