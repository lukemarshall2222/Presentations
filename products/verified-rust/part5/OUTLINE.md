# The Rust You Already Write
### Mutable borrows, traits, iterators and closures, each asked one question: what does its contract look like?
*An explainer for "Verifying everyday Rust" in the Verus guide, "Verus Tutorial and Reference" (verus-lang.github.io/verus/guide, printed 2026-12-05 as `material/Verus-Tutorial.pdf`), PDF pp. 198–243. The text was read from the guide's Markdown source at commit 6b7d896 with every example file inlined; the bundle for these pages is `products/verified-rust/source/sec5.md`. Every code sample and message on screen was checked with Verus 0.2026.12.05.6b7d896 and its bundled Z3 4.16.0 (76 small files with their outputs; Appendix A).*

A rendered video (Remotion, 1920×1080) reusing the recorded voiceover in `part5/deck/audio` (Clyde, `eleven_v4`, 33 frames, final). Only the pictures are new.
- **It is standalone.** It assumes no other video. That includes the older reveal.js deck built from the same narration, and the other videos on the same source. On screen, nothing says "Verified Rust", "video 5 of 9" or any series wording. It needs only everyday Rust: ownership, `&` and `&mut`, traits, iterators and closures. The one refresher slide (S1.1) restates the four Verus ideas the rest relies on, so nothing is assumed from elsewhere.
- **It never points at its source.** The screen and the voiceover never say "the guide", "the tutorial", "this chapter" or a page number. Page tags like *[pp. 202–206]* are production notes only (PDF pages).
- **No people.** No authors, contributors or project history, on screen or in the voice.
- **Forward references are dropped** on screen. The outro's last line before the end card names `unsafe`, raw pointers, shared memory and threads; the screen shows it as a plain statement, never as "next" or a promise (Appendix D).
- **Code is real.** Every snippet was run through Verus 0.2026.12.05.6b7d896, and every message on screen is the one that version prints, cut to its key lines with the cut shown as `…`. Two of the source's examples fail as printed and are shown fixed (Appendix A).
- **The voiceover is fixed.** Same 33 frames, same order, same text, same durations, same cue times as `part5/deck/audio/FNN.js`. Nothing is re-recorded. Every animation step below is timed by a cue (`{s2}`) or by a word the narrator says, quoted as it appears in the recording's word list with its start time, and fits inside its frame. Nothing moves during a `<gap 4>` except the countdown ring.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause beats** (S4.2, S6.3 and S10.1), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: where a final value lands, what a loop's wall lets through, what a generic caller can name, what a function value promises. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and one callback, named as such: the outro (S13-1) relights the cold open's envelope and wire, the loop wall's opening, the trait card and the filled blank card.
  - Nothing repeats the signature devices of earlier videos (the conveyor, glow on outliers, the staircase, lidded boxes, claim tickets, the plate dispenser, the *VERIFIED* stamp, rows of status chips, the odometer, the baton, frosted glass). The green tick and red cross stay as verdicts only; no slide's animation is "stamp red or green".
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The heavy effects, each imported from `@remotion/effects/<name>`, are used once each, for one meaning:
    - `flannel`: the comfort of ordinary Rust, pulled away when Verus refuses (S0-1);
    - `linear-gradient`: the span of one call, from entry to end (S2-2);
    - `corner-pin`: the caller's copy of the contract going onto the shelf (S3-2);
    - `region-blur`: what a generic function cannot see (S6-4);
    - `light-leak`: the prophetic `remaining()` sequence, light from the future (S9-2);
    - `white-balance`: a captured value frozen when the closure is made (S11-2);
    - `shrinkwrap`: a string literal sealed until revealed (S12-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). No other heavy effects.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.20 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:56 of recorded speech (1195.6 s over 33 frames), plus about 0.65 s between scenes: **about 20:17**. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, borrowing, `struct`/`enum`, traits, closures, iterators and `Vec`. Has written unit tests. Knows that Verus checks a function against a contract (`requires`, `ensures`), but needs nothing else; the refresher slide covers the rest. School logic (and, or, implies, for all) is enough mathematics. |
| **Thesis** | Every feature of everyday Rust gets the same question: what does its contract look like? A `&mut` parameter has two moments, the value going in (`old`) and the value at the end (`final`). A function that returns a mutable borrow can't know what the caller will write through it, so its contract states how the final values are connected; the final value is a sealed envelope, known to exist and opened only when the borrow is done. Loops forget where a borrow came from unless the invariant says so (`after_borrow`), and a borrow is done (resolved) when nothing can write through it again. Traits carry contracts that every impl keeps and may strengthen, never weaken; iterators are a trait whose contract the library already wrote; functions passed as values carry theirs as `call_requires` and `call_ensures`; closures write them inline. Underneath it all: a caller sees only the contract it can name. |
| **One-line answer** | Mutable borrows, traits, iterators and closures all verify the same way: say what the contract is, including where a value you can't see yet will end up, and a caller sees only the contract it can name. |

**Terminology (say each once, when it first appears; all are in the recorded voiceover):**
- **Ownership; shared reference** (`&T`); **mutable reference** (`&mut T`): any number of shared references, or exactly one mutable one.
- **`old(x)` / `final(x)`:** the value a `&mut` parameter has on entry / at the end.
- **Returned mutable borrow:** a function that hands back `&mut` into its argument. **Relation between final values:** its contract.
- **Borrow ends (expires):** after the last use of a borrow, the lender has its final value again.
- **`after_borrow(x)`:** the value `x` will have once its outstanding borrows end.
- **Resolved / `has_resolved(r)`:** at a point after which nothing will ever write through `r` again.
- **Cons list:** a list built of `Cons(head, Box<tail>)` nodes ending in `Nil`.
- **Trait contract:** a trait function's `requires`/`ensures`, kept by every impl. **Generic vs concrete:** calling through a type parameter vs a named type.
- **`View`:** a type's mathematical view, written `x@`. **Closed / open view:** the definition hidden from / visible to other modules.
- **`default_ensures`:** an extra promise that holds only when a trait's default body is used.
- **`remaining()`:** a custom iterator's prophetic sequence of everything it will still hand out. **`decrease`:** its termination measure. **`peek`:** a look ahead. **Type invariant:** a fact a struct's fields always satisfy. **Prophecy (`ProphecyGhost`):** a ghost value whose content is fixed by what the program will later do.
- **Function value:** a function passed as an argument (`Fn`, `FnMut`, `FnOnce`). **`call_requires(f, args)`:** `f` may be called on `args`. **`call_ensures(f, args, out)`:** `out` is a possible result. **1-tuple:** `(50,)`.
- **Closure; capture:** a closure using a variable from the function around it (by move, shared borrow or mutable borrow).
- **Opaque literal; `reveal_strlit`:** a string literal's contents are hidden from the solver until revealed.

### Notation on screen
- **Code is short and always the checked version.** At most about twelve lines at once, each line with its mode bar in the gutter. Spec equality is shown as `==` (the source sometimes writes `===`; both verify).
- **Messages are real** and cut to the error line, the caret line(s), any `failed …` / `at …` label and the results line, which Verus prints as `verification results:: N verified, M errors` (double colon, as printed). Borrow errors (`E0502`) and syntax-level errors have no results line.
- **Mono rules:** write 1/2, never ½; use ⇒ (not ⟹) for "becomes" in mono captions; Verus's own `==>` and `<==>` are shown as typed. Write `u64::MAX`, not a number.
- **Never more than ~4 lines of prose** beside a drawing. Captions are one line.

### Visual language
- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Code modes have colours, everywhere:** **exec** blue #6aa9ff, **spec** lilac #b39dff, **proof** and ghost teal #5ec4b6. Keywords (`requires`, `ensures`, `invariant`, `decreases`, `assert`, `forall`) are teal.
- **Verdicts:** verified green #5fd99a with a check; failed red #ff6b6b with a cross; unsettled amber #ffbf5e with a "?". They mark results; they are never a slide's main animation.
- **Gold #ffbf5e** marks what the narration is pointing at: a wire carrying a value, a trigger, the row under discussion.
- **Library and trusted things** (`vstd`, the library's iterator spec) are orange #e08a5b.
- **Terminals** are dark panels in JetBrains Mono; red text for errors, green for the results line when clean.
- **Memory pictures:** a tuple or `Vec` is a row of slots in blue; its view is a lilac shadow row under it; a reference is an arrow from a small label into a slot.

### Recurring elements
1. **The sealed envelope.** A lilac envelope with a wax seal stands for a value that exists but is not yet known: `final(ret)`, `final(x)`, `after_borrow(x)`, the tail of a list under construction, the length of an infinite iterator's `remaining()`. It opens (flap lifts, value slides out) only when the narration says the borrow is done or the reference is resolved. Wires between envelopes are gold.
2. **The contract card.** A function's contract as a card on its box: `requires` on top ("what callers promise"), `ensures` below ("what it promises back"). A caller sees the card, never the body.
3. **The mode gutter.** Every code panel marks each line's mode with a thin coloured bar: blue exec, lilac spec, teal proof.
4. **The loop wall.** A dashed teal wall around a loop body: only the `invariant` rows pass through it. Introduced in S1.1, then in S4.2–S4.3 and S10.4.
5. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only. Nothing else is drawn in the top-right corner while it is up.

### Running examples (all from the source)
- **`get_mut_fst` and its test** (S0, S3): hand out `&mut pair.0`, write 100 through it, prove `p == (100, 20)`.
- **`add_1`, `check_and_assert`, `decrease`** (S2): `old` and `final` on a parameter, in a body and across a loop.
- **`loop_test`, `has_resolved`, `build_zero_list`** (S4–S5): borrows in loops, resolution, a list built from the root down.
- **`Compressor`, `HalfCompressor`, `Doubler`** (S6): one trait contract, two impls (`Doubler` is the video's own failing impl), generic and concrete callers.
- **`Distance` and `P`; `Stack`** (S7): a trait that demands a proof; a closed view.
- **`Reducer`** (S8): `default_ensures`.
- **`VecIterator`, `IterCtr`** (S9): a finite and an infinite custom iterator.
- **`double`, `higher_order_fn`, `vec_map`, `add_k`** (S10–S11): function values and closures.
- **`"hello world"`** (S12): an opaque literal.

### Pause beats (4 s countdown ring each)
1. **S4.2, A loop that runs once.** `loop_test` borrows `a`, enters a loop that writes 30 through the borrow and returns `a`; the body runs exactly once. Without the loop it verifies. With the loop, does it? *(No: `postcondition not satisfied`, `at this exit` under `return a;`. A loop is checked on its own and knows only its invariant, which here says nothing about where `a_ref` came from. Adding `invariant after_borrow(a) == *final(a_ref)` fixes it.)*
2. **S6.3, Same assert, two callers.** `compress_generic<C: Compressor>` and `compress_concrete(c: &HalfCompressor, …)` both assert `r == x / 2`, and `HalfCompressor` is the only `Compressor` in the program. Which verify? *(Only the concrete one. The generic function is checked once for every type that could ever implement the trait, so it knows only `output <= input`: `assertion failed`, `3 verified, 1 errors`.)*
3. **S10.1, Pass a function.** `double` requires `0 <= x < 128`; `higher_order_fn(f: impl Fn(u8) -> u8)` calls `f(50)`; `test` passes `double`. Does it verify? *(No: `Call to non-static function fails to satisfy \`callee.requires(args)\`` under `f(50)`. `higher_order_fn` is checked for every function it could be handed; it must say `requires call_requires(f, (50,))`, and then `test` carries the obligation.)*

---

## S0. Cold open (~1.4 min) *[pp. 202–206, `get_mut_fst`]*

**S0.1: Obvious Rust**
- Plain Rust, inside `verus!`, with no contract: `get_mut_fst` takes `&mut (A, B)` and returns `&mut pair.0`; the test makes `p = (10, 20)`, takes `r = get_mut_fst(&mut p)`, writes `*r = 100`, and asserts `p == (100, 20)`. The borrow checker is happy, and any test would pass.
- Verus can't prove the assert: it checks a caller against the callee's contract, never its body, and there is none. Real result: `assertion failed` under `p == (100, 20)`, `verification results:: 2 verified, 1 errors`.
- The puzzle: when 100 is written, `get_mut_fst` has already returned. Name the unknown value `final(ret)` and draw it as a sealed envelope.

*Voiceover (recorded, F01, 41.8 s; cues s1 10.1 · s2 18.2 · s3 27.3):*
> Here's Rust you could write without thinking twice. get_mut_fst takes a mutable reference to a pair, and hands back a mutable reference to its first slot. {s1} The test writes a hundred through it, so the pair is now a hundred and twenty. The borrow checker is happy, and any test would pass. {s2} But Verus can't prove the assert. It checks a caller against the contract of the function it calls, never its body, and there's no contract. {s3} So what could the contract say? When the hundred is written, get_mut_fst has already returned. Call that unknown value the final value of ret, and draw it as a sealed envelope: it exists, but nobody can open it yet.

*Animation, slide S0-1 · Obvious Rust*
- **The comfort blanket.** The code card and the tuple sit on a warm red-and-cream flannel ground (`flannel`, the video's only one, low contrast so the code stays readable): everyday Rust, written "without thinking twice". On "hands" (6.9 s) the arrow `r` grows from the code into slot 0 of `p = (10, 20)`.
- On `{s1}` "hundred" (11.0 s) a gold 100 drops into slot 0 and knocks the 10 out; on "twenty" (13.8 s) the pair reads `(100, 20)`. On "happy" (15.6 s) a small grey tick appears beside the code: *borrow checker: ok*.
- On `{s2}` "But" (18.2 s) the flannel is pulled away downward like a blanket off a bed, its texture fading to zero by "assert" (19.7 s), leaving the bare dark ground. The red terminal types in under the code. On "contract" (22.3 s) an empty, dashed contract card outline appears over `get_mut_fst`; on "no" (25.9 s) it dims to nothing.
- On `{s3}` the question appears in gold: *What could its contract say?* On "returned" (32.6 s) the `get_mut_fst` box greys out (its call is over). On "final" (35.4 s) a lilac envelope appears on the arrow `r`, labelled `final(ret)`; on "sealed" (37.8 s) its wax seal presses shut. The flannel does not return.

**S0.2: Where the value ends up**
- The contract that works:
  ```rust
  fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)
      ensures
          *ret == old(pair).0,
          *final(pair) == (*final(ret), old(pair).1),
  {
      &mut pair.0
  }
  ```
- The first line is about the start. The second is the new idea: the pair's final value has the final value of `ret` in its first slot and the old second slot in its second. Neither value is known yet; the line only says how they are connected. That is enough: `verification results:: 3 verified, 0 errors`.
- The title, and the question the video asks of mutable references, traits, iterators and closures: what does its contract look like?

*Voiceover (recorded, F02, 40.2 s; cues s1 2.2 · s2 8.0 · s3 23.0 · s4 30.9):*
> Here's a contract that works. {s1} The first ensures line is easy: ret starts out pointing at the old first slot. {s2} The second line is the new idea. The pair's final value has, in its first slot, the final value of ret, and in its second slot, whatever was there going in. Neither value is known yet. The line only says how they're connected. {s3} And that's enough for Verus to prove the caller's assert. The function can't know the value, but it can promise where it ends up. {s4} This video takes the Rust you already write, mutable references, traits, iterators and closures, and asks of each: what does its contract look like?

*Animation, slide S0-2 · Where the value ends up*
- **Addressing the envelope.** The two `ensures` rows type in one at a time. On `{s1}` the first row lights, and on "old" (6.4 s) an arrow from `ret` lands in slot 0 of `old(pair) = (10, 20)`, showing 10.
- On `{s2}` a second tuple `final(pair)` fades in below with slot 0 empty and dashed. On "whatever" (16.9 s) the 20 is copied down from the old second slot into slot 1. On "connected" (22.0 s) the sealed envelope `final(ret)` gets an address label written on it in mono, `to: final(pair).0`, and a dotted delivery route draws from the envelope to the empty slot. The envelope stays sealed.
- On `{s3}` the green terminal line appears; on "ends" (29.6 s) the route turns solid gold: the function promised where the value ends up, without knowing it.
- On `{s4}` everything dims and the title sets in the centre: **The Rust You Already Write**. Four small tags appear under it, one per spoken word: "mutable" (33.6 s) *mutable references*, "traits" (34.8 s), "iterators" (35.2 s), "closures" (35.9 s). On "contract" (38.9 s) a blank contract card outline settles behind the title. No series line.

---

## S1. What to carry in (~0.6 min) *[refresher; no source pages]*

**S1.1: What to carry in**
- **Contracts:** `requires` is what callers must promise, `ensures` what the function promises back. Callers see this card, never the body (`add_1`'s card).
- **Three modes:** spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased.
- **Views:** specs talk about a mathematical view of the data, written with `@`. A `Vec`'s view is a sequence: `v@ : Seq<u64>`.
- **Loops are checked on their own:** inside a loop, Verus knows only what the invariant says.

*Voiceover (recorded, F03, 38.9 s; cues s1 2.2 · s2 13.0 · s3 25.2 · s4 32.9):*
> Four things to carry in. {s1} Contracts. requires is what callers must promise; ensures is what the function promises back. Callers see this card, never the body. {s2} Three modes. Spec code says what's true, proof code says why, and exec code does the work. Spec and proof are ghost: checked, then erased. {s3} Views. Specs talk about a mathematical view of the data, written with an at sign. A Vec's view is a sequence. {s4} And loops are checked on their own: inside a loop, Verus knows only what the invariant says.

*Animation, slide S1-1 · What to carry in*
- **Packing a carry-on.** An open travel case (*illustration*) sits at the bottom with four empty compartments. Each idea is shown large in the centre while it is described, then folds and drops into its compartment.
- On `{s1}` the contract card builds: the `requires` row on "requires" (3.4 s), the `ensures` row on "ensures" (6.2 s). On "never" (11.3 s) the function body behind the card goes dark. The card drops into compartment 1 on "Three" (13.0 s).
- On `{s2}` three mode pills, lilac *spec*, teal *proof*, blue *exec*, light as named ("Spec" 14.5 s, "proof" 16.6 s, "exec" 18.6 s). On "ghost" (22.1 s) the lilac and teal pills turn translucent; on "erased" (23.4 s) they fade out, leaving blue. Pills drop into compartment 2.
- On `{s3}` a blue `Vec` row `10 20 30` appears; on "at" (29.6 s) its lilac shadow row `v@ : Seq<u64>` slides out beneath it. Into compartment 3.
- On `{s4}` the loop wall rises around a box marked *loop body* (first appearance of the recurring wall). On "only" (37.2 s) a teal `invariant` pill passes through the wall while a grey arrow marked *anything else* stops at it with a cross. The case closes on "says" (38.6 s).

---

## S2. Borrows in contracts: old and final (~1.9 min) *[pp. 198–202, 214–215]*

**S2.1: Shared borrows are just values**
- The rule: at any moment, a value has any number of shared references or exactly one mutable one. That discipline makes borrows easy to verify.
- `x` and `y` are different variables, both 0, and `immut_ref_x`, `immut_ref_y` point to different places. Verus still proves `immut_ref_x == immut_ref_y`: to Verus a shared reference is the value it points to (`02_immut_ref.rs`: `2 verified, 0 errors`).
- Lifetimes are checked by Rust as usual and ignored by the proof.
- Inside one function, with no loop: `let a_ref = &mut a; *a_ref = 5; assert(a == 5);` verifies. Verus follows the borrow without help.

*Voiceover (recorded, F04, 41.0 s; cues s1 12.5 · s2 25.6 · s3 30.0):*
> First, the borrows themselves. At any moment, a value has any number of shared references, or exactly one mutable one, and that discipline makes borrows easy to verify. {s1} Here x and y are different variables, both zero, and the references point to different places. Verus still proves them equal. To Verus, a shared reference is simply the value it points to. {s2} Lifetimes are checked by Rust as usual, and the proof ignores them. {s3} A mutable reference inside one function is just as easy. Write five through a_ref, and a is five. With no loop in the way, Verus follows the borrow without help.

*Animation, slide S2-1 · Shared borrows are just values*
- **The arrow collapses into the value.** The rule sits as a one-line strip at the top: *any number of `&T`, or exactly one `&mut T`*. On "shared" (5.4 s) and "exactly" (7.0 s) the two halves of the strip light in turn.
- On `{s1}` two boxes, `x = 0` and `y = 0`, sit far apart; the arrows `immut_ref_x` and `immut_ref_y` draw to them on "point" (17.3 s). On "equal" (20.5 s) a tick lights on the assert.
- On "simply" (23.5 s) each arrow retracts into its label like a tape measure reeling in, and the labels become plain values: `immut_ref_x` reads *0*, `immut_ref_y` reads *0*. The addresses are gone: a shared reference is the value.
- On `{s2}` small lifetime tags `'a` hang on the two labels; on "ignores" (28.7 s) they slide off into a grey tray marked *checked by Rust*.
- On `{s3}` the `example_basic` card appears with `a = 0` and its `a_ref` arrow. On "five" (34.0 s) a 5 travels along the arrow into `a`; on "follows" (39.1 s) a teal trace runs along the same path once.

**S2.2: Two moments**
- `add_1` adds one to a `u8`:
  ```rust
  fn add_1(x: &mut u8)
      requires *x < 255
      ensures *final(x) == *old(x) + 1
  {
      *x += 1;
  }
  ```
- A mutable reference has two moments, and the contract names both: `*old(x)` going in, `*final(x)` at the end. The caller passes 41 and gets 42 (`let mut z: u8 = 41; add_1(&mut z); assert(z == 42);` verifies).
- Plain `*x` in `ensures` is refused:
  ```
  error: to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either `old` or `final`
   --> add_1.rs:6:14
    |
  6 |     ensures *x == *old(x) + 1
    |              ^
  ```
- In `requires` there is only one moment, the entry, so plain `*x` is fine.

*Voiceover (recorded, F05, 37.7 s; cues s1 6.1 · s2 19.9 · s3 23.4 · s4 32.2):*
> Now a mutable reference as a parameter. add_1 adds one to a u8. {s1} A mutable reference has two moments, and the contract names both. Old of x is the value going in; final of x is the value at the end. So: the final value is the old value plus one. {s2} The caller passes forty-one and gets forty-two. {s3} Write plain star x in the ensures clause, and Verus refuses. It would be ambiguous, so you must choose old or final. {s4} In requires there's only one moment, the entry, so plain star x is fine.

*Animation, slide S2-2 · Two moments*
- **The call as a span of time.** On `{s1}` a bar draws under the code from left to right, painted with `linear-gradient` (the video's only one) from gold at the left, *entry*, to lilac at the right, *end*, finishing on "moments" (7.7 s). It stands for the whole life of one call.
- On "Old" (10.6 s) a snapshot card `*old(x) = 41` pins to the gold end; on "final" (13.2 s) a sealed envelope `*final(x)` pins to the lilac end. On "plus" (18.8 s) a `+1` arc joins them.
- On `{s2}` the caller appears: 41 goes in at the left; on "forty-two" (22.1 s) the envelope opens to 42 and a tick lights on `assert(z == 42)`.
- On `{s3}` the `ensures` row is rewritten as plain `*x`. A small `*x` marker slides back and forth along the gradient bar, unable to settle; on "refuses" (27.0 s) it stops at the middle and the red terminal types in. On "choose" (30.0 s) two buttons, `old` and `final`, appear at the two ends.
- On `{s4}` the `requires` row glows teal; on "one" (33.7 s) the bar shrinks back to its gold left end only: in `requires`, there is one moment.

**S2.3: Inside the body**
- Inside the body, `*a` is the current value and `*old(a)` stays the entry value: in `check_and_assert`, `*a` goes 0, 1, 2 while `*old(a) == 0` throughout.
- Loops work the same way: `decrease` (`requires *old(b) == 10`, `ensures *final(b) == 0`) drains `*b` from 10 to 0 with `invariant *b == 10 - i`. The caller passes `d` at 10; when the call returns the borrow is over and `assert(d == 0)` verifies (`05_check_and_assert.rs`: `6 verified, 0 errors`).
- What you can't do is read `final(a)` mid-body: `assert(*final(a) == 2)` before the second write fails (`05b`: `assertion failed`). It is a promise about the end.

*Voiceover (recorded, F06, 36.6 s; cues s1 6.6 · s2 12.0 · s3 20.3 · s4 28.6):*
> Inside the body, star a is the current value, and old of a stays the entry value. {s1} a goes zero, one, two, and old of a is zero throughout. {s2} Loops work the same way. decrease drains b from ten to zero, with an invariant tying star b to the counter i. {s3} The caller passes d at ten. When the call returns, the borrow is over, the envelope opens, and d is zero. {s4} What you can't do is read final of a in the middle of the body. It's a promise about the end, and mid-body it's still sealed.

*Animation, slide S2-3 · Inside the body*
- **A flip counter beside a pinned photo.** Next to `check_and_assert`, `*a` is a split-flap counter and `*old(a)` is a small photograph of the entry value, *0*.
- On `{s1}` the counter flips on each spoken number: "zero" (7.3 s), "one" (8.1 s), "two" (8.6 s), each flip lining up with its `assert` row. On "throughout" (10.8 s) a pin pushes into the photo: still 0.
- On `{s2}` the `decrease` card replaces it, and the same counter now shows `*b = 10`. On "drains" (14.5 s) it flips down 10, 9, … 0 in quick steps, with `i` counting up beside it; on "invariant" (17.0 s) a teal bracket joins the two counters: `*b == 10 - i`.
- On `{s3}` the caller `d = 10` sits at the call; on "envelope" (25.7 s) the envelope `final(b)` beside the call opens, and on "zero" (27.5 s) `d` reads 0 with a tick.
- On `{s4}` a small card shows `assert(*final(a) == 2)` in the middle of a body. An envelope sits beside it; on "middle" (31.4 s) a hand cursor tries the flap and it does not lift; on "sealed" (35.9 s) a cross lights on the assert.

---

## S3. Returning a mutable borrow (~1.7 min) *[pp. 202–206]*

**S3.1: The wiring**
- `get_mut_fst` again, line by line. The first `ensures` line is about the start: `*ret == old(pair).0`, ten.
- The second is about the end: the pair's final first slot is plugged into `ret`'s final value, whatever that turns out to be. The second slot is unchanged, since nothing can reach it through `ret`.
- So the contract is a relation between final values. It holds when the function returns, even though neither value exists yet.

*Voiceover (recorded, F07, 33.6 s; cues s1 6.6 · s2 13.2 · s3 25.8):*
> Take get_mut_fst slowly, because it carries the one new idea about mutable borrows. {s1} The first ensures line is about the start: star ret is the old first slot, ten. {s2} The second is about the end. The pair's final first slot is plugged straight into ret's final value, whatever that turns out to be. The second slot is unchanged, since nothing can reach it through ret. {s3} So the contract is a relation between final values. It holds when the function returns, even though neither value exists yet.

*Animation, slide S3-1 · The wiring*
- **A patch bay.** `old(pair)` and `final(pair)` are drawn as two small panels of sockets, like an audio patch bay (*illustration*). On `{s1}` row 1 lights and a short lead from `*ret` plugs into `old(pair)`'s first socket, which shows 10 on "ten" (12.4 s).
- On `{s2}` row 2 lights. A long lilac cable runs from the envelope `final(ret)`; on "plugged" (17.2 s) its jack pushes into `final(pair)`'s first socket with a click-in motion. On "whatever" (19.8 s) the socket shows the envelope's face, still sealed.
- On "unchanged" (22.5 s) the second socket fills from `old(pair).1`. On "nothing" (23.8 s) a faint probe from `ret` tries to reach the second socket and stops at a plate over it.
- On `{s3}` "relation" (26.9 s) the whole cable glows gold end to end, and the second `ensures` line sits under it as a banner. On "neither" (32.0 s) both ends of the cable show "?" while the cable stays lit: the connection is known, the values are not.

**S3.2: The caller**
- The call hands back `r`, and the caller's copy of the contract reads `*final(p) == (*final(r), 20)`.
- `*r = 100`, and nothing writes through `r` again, so `r`'s final value is 100; it runs down the wire into `final(p)`, which reads `(100, 20)`. When the borrow ends, `p` takes its final value and the assert is proved.
- Delete the second `ensures` line (`01b`): the caller knows what `r` started as and nothing about `p`. Real result: `assertion failed` under `p == (100, 20)`, `2 verified, 1 errors`.

*Voiceover (recorded, F08, 35.3 s; cues s1 1.6 · s2 10.2 · s3 21.3 · s4 26.3):*
> Now the caller. {s1} The call hands back r, and the contract goes on the shelf: p's final value is r's final value, paired with twenty. {s2} Then star r becomes a hundred, and nothing writes through r again. So r's final value is a hundred: the envelope opens, and the hundred runs down the wire. {s3} When the borrow ends, p takes its final value, and the assert is proved. {s4} Delete the second ensures line, and the wire is cut. The caller knows what r started as, but nothing about p, and the assert fails.

*Animation, slide S3-2 · The caller*
- **The contract goes on the shelf.** A timeline runs across the middle with four ticks: *call*, `*r = 100`, *borrow ends*, `assert`. On `{s1}` the instantiated contract card `*final(p) == (*final(r), 20)` appears flat beside the call; on "shelf" (4.7 s) it tilts back and lands on a shelf drawn in perspective at the top right, its corners pinned to the shelf's plane with `corner-pin` (the video's only one, about 2 s). It stays there, readable, for the rest of the slide.
- On `{s2}` the cursor moves to `*r = 100`. On "again" (14.0 s) a cap snaps onto the tip of the `r` arrow: no more writes. On "opens" (18.2 s) the envelope `final(r)` opens to 100; on "runs" (19.6 s) a gold bead carries the 100 down the wire into `final(p)`, which reads `(100, 20)`.
- On `{s3}` a bracket over the timeline from *call* closes at *borrow ends* on "ends" (22.0 s); `p` takes the value `(100, 20)`, and on "proved" (25.4 s) a tick lights on the assert.
- On `{s4}` the second row on the shelved card is struck through on "Delete" (26.3 s). On "cut" (29.0 s) the wire parts in the middle and its two ends sag. On "fails" (34.5 s) the red terminal types in.

**S3.3: Same pattern, two more shapes**
- `pair_split` hands out one borrow per slot: `*final(pair) == (*final(fst), *final(snd))`. Write 10 and 20 through them, and the pair is `(10, 20)`.
- `vec_index_mut` borrows one element of a `Vec`: `final(vec)@ == old(vec)@.update(i as int, *final(element))`. After `*vec_index_mut(&mut v, 1) = 200;`, Verus knows `v.len() == 2`, `v[0] == 10` and `v[1] == 200` (`06_pair_split.rs`: `5 verified, 0 errors`; the source's empty `requires` line is dropped).
- Each contract says where the borrow's final value lands.

*Voiceover (recorded, F09, 34.7 s; cues s1 4.6 · s2 10.2 · s3 15.0 · s4 24.6):*
> Every function that hands out a mutable borrow says the same kind of thing. {s1} pair_split hands out one borrow per slot, and plugs both envelopes into the final pair. {s2} Write ten and twenty through them, and the pair is ten and twenty. {s3} vec_index_mut borrows one element of a Vec. The Vec's final view is the old view, with position i updated to the element's final value. {s4} Write two hundred at position one, and Verus knows the length is two, and the elements are ten and two hundred. Each contract says where the borrow's final value lands.

*Animation, slide S3-3 · Same pattern, two more shapes*
- **A splice.** On `{s1}` `pair_split`'s final pair appears with two empty slots; on "plugs" (7.4 s) two envelopes, `final(fst)` and `final(snd)`, slide into them side by side. On `{s2}` "ten" (10.7 s) and "twenty" (11.3 s) they open in turn.
- On `{s3}` the view `old(vec)@ = [10, 20]` is drawn as a short strip of film cells. On "Vec's" (18.6 s) the strip is duplicated below as `final(vec)@`. On "position" (21.2 s) cell 1 of the copy is cut out (two short cut marks) and lifts away; on "updated" (22.2 s) the envelope `*final(element)` is spliced into the gap, and the strip closes around it.
- On `{s4}` "hundred" (24.9 s) the spliced envelope opens to 200. On "length" (27.6 s) a bracket spans the strip, *2*; on "ten" (29.8 s) and "hundred" (30.5 s) ticks light on the three asserts in turn.
- On "lands" (34.5 s) the three envelopes of this slide pulse once together.

---

## S4. Borrowed data, loops, resolution (~2.3 min) *[pp. 206–211]*

**S4.1: Not even a ghost may look**
- While a mutable borrow is live, Rust won't let anyone else read the variable, and Verus extends that to proofs. Asserting `x == 0` while `x_ref` is in use is a borrow error from Rust's own checker, exactly:
  ```
  error[E0502]: cannot borrow `(Verus spec x)` as immutable because it is also borrowed as mutable
    --> borrowed_spec.rs:8:12
     |
   6 |     let x_ref = &mut x;
     |                 ------ mutable borrow occurs here
   7 |
   8 |     assert(x == 0);
     |            ^ immutable borrow occurs here
   9 |
  10 |     *x_ref = 20;
     |     ----------- mutable borrow later used here
  ```
- What you can write is `after_borrow(x)`: the value `x` will have once its borrows end. Before the write, `after_borrow(x) == 20` can't be proved; after it, it can (`07c`: `assertion failed` on the first only).
- At any point it can be wired to another envelope: `after_borrow(x) == *final(x_ref)` verifies.

*Voiceover (recorded, F10, 37.7 s; cues s1 7.8 · s2 16.6 · s3 25.7 · s4 30.6):*
> While a mutable borrow is live, Rust won't let anyone else read the variable, and Verus extends that to proofs. {s1} Assert that x is zero while x_ref is in use, and you get a borrow error from Rust's own checker. Not even a ghost may look. {s2} What you can write is after_borrow of x: the value x will have once its borrows end. Another sealed envelope. {s3} Before the write, you can't prove it's twenty. After the write, you can. {s4} And at any point you can wire it to another envelope: after_borrow of x equals the final value of x_ref.

*Animation, slide S4-1 · Not even a ghost may look*
- **Out for delivery.** `x` is a pigeonhole behind a post-office counter (*illustration*), holding its value. On "live" (1.4 s) the `x_ref` arrow reaches it, the value leaves along a dotted delivery round tagged `x_ref`, and a small card drops into the empty hole: *out for delivery*. On "proofs" (6.7 s) a small teal ghost (*illustration*: proof code) appears at the counter.
- On `{s1}` "Assert" (7.8 s) the ghost asks at the counter for `x`. On "error" (12.3 s) the E0502 terminal appears beside the code and its three labels line up with lines 6, 8 and 10 one after another. On "ghost" (15.1 s) the ghost is handed only the *out for delivery* card, and drifts away with it.
- On `{s2}` "after" (18.3 s) a lilac envelope is slotted into the pigeonhole behind the card, labelled `after_borrow(x)`, with the caption *the value once its borrows end* on "end" (22.5 s).
- On `{s3}` "Before" (25.7 s) a cross lights beside `after_borrow(x) == 20` above the write; on "After" (28.6 s) a tick lights beside the same line below it.
- On `{s4}` "wire" (31.9 s) a second envelope `final(x_ref)` appears near the arrow, and a gold wire draws between the two envelopes, finishing on "envelope" (32.9 s). On "ref" (37.0 s) the line `after_borrow(x) == *final(x_ref)` gets its tick.

**S4.2: Your turn: a loop that runs once**
- The function:
  ```rust
  fn loop_test() -> (r: u64)
      ensures r == 30,
  {
      let mut a = 0;
      let a_ref = &mut a;

      loop
          decreases 0nat
      {
          *a_ref = 30;
          return a;
      }
  }
  ```
- Beside it, the same three lines without the `loop` verify (`08c`). The body runs exactly once. With the loop, does it verify?
- Answer: no. `error: postcondition not satisfied`, `failed this postcondition` under `r == 30`, `at this exit` under `return a;`, `verification results:: 2 verified, 1 errors`.

*Voiceover (recorded, F11, 23.6 s; cues s1 10.9 · s2 18.8; gap 14.8–18.8 s):*
> Time to predict. This function borrows a, then enters a loop that writes thirty through the borrow and returns a. The body runs exactly once. {s1} Without the loop, it verifies. With the loop, does it? `<gap 4>` {s2} It doesn't. Postcondition not satisfied, at this exit.

*Animation, slide S4-2 · Your turn: a loop that runs once*
- **One lap.** On "loop" (4.6 s) a thin teal circular arrow starts around the loop body; it draws exactly once around, completing on "once" (9.9 s), and stops with a small *1* at its head.
- On `{s1}` the loop-free version slides in on the right; on "verifies" (12.1 s) it gets its tick. On "With" (13.3 s) the question appears in gold at the bottom centre: *With the loop, does it verify?*
- The pause (14.8–18.8 s): the countdown ring empties in the top-right corner. Nothing else moves, and nothing else is drawn in that corner.
- On `{s2}` "doesn't" (19.1 s) a cross lights beside `return a;`. On "Postcondition" (20.2 s) the red terminal types in; on "exit" (22.8 s) its `at this exit` label underlines `return a;` in the code.

**S4.3: Why: the wire stops at the wall**
- A loop is checked on its own and knows only its invariant. Outside, Verus knows `a_ref` came from `a`: whatever `a_ref` ends up holding, `a` ends up holding.
- That connection doesn't pass through the loop's wall. Inside, `a_ref` is just some mutable reference, and writing 30 through it says nothing about `a`.
- Restate it as an invariant: `invariant after_borrow(a) == *final(a_ref),`. Now it verifies (`08b`: `3 verified, 0 errors`). A loop forgets what you don't restate, even where a borrow came from.

*Voiceover (recorded, F12, 35.6 s; cues s1 12.0 · s2 21.6 · s3 28.1):*
> Why? A loop is checked on its own, and knows only its invariant. Outside, Verus knows a_ref came from a: whatever a_ref ends up holding, a ends up holding. {s1} But that connection doesn't pass through the loop's wall. Inside, a_ref is just some mutable reference, and writing thirty through it says nothing about a. {s2} So restate it as an invariant: after_borrow of a equals the final value of a_ref. {s3} Now the wire passes through, and it verifies. A loop forgets what you don't restate, even where a borrow came from.

*Animation, slide S4-3 · Why: the wire stops at the wall*
- **A cable gland through the wall.** On "own" (2.2 s) the loop wall rises around the body `*a_ref = 30; return a;`. On "Outside" (5.2 s) two envelopes, `after_borrow(a)` and `final(a_ref)`, sit outside the wall; on "whatever" (8.6 s) a gold wire joins them.
- On `{s1}` "pass" (13.3 s) the wire runs toward the wall and stops flat against it, its end fraying. On "some" (17.0 s) the label inside reads *`a_ref`: some `&mut`*; on "nothing" (20.1 s) `a` inside shows "?".
- On `{s2}` "restate" (21.8 s) the invariant row types into the loop header. On "after" (24.0 s) a round gland, a ringed hole, is cut into the wall at the height of that row.
- On `{s3}` "wire" (28.6 s) the wire threads through the gland into the body, and `a` inside fills with *30*; on "verifies" (30.2 s) the green results line appears. On "forgets" (31.8 s) the caption: *a loop forgets what you don't restate.*

**S4.4: When is a borrow done?**
- A mutable reference is resolved at a point after which nothing will ever write through it again. Verus finds those points by checking which writes are still reachable.
- With `*x_ref = 20` then `*x_ref = 30`: `has_resolved(x_ref)` fails before the first write and between the writes, and holds after the last (`09`: two `assertion failed`, after a `not all errors may have been reported` note).
- Once resolved, the current value is the final value: `has_resolved(r) ==> *r == *final(r)`. The chain behind `x == 30`: `after_borrow(x) == *final(x_ref)`, which is `*x_ref`, which is 30. Usually all this happens without you; for a pair or a `Vec`, `has_resolved` means every borrow inside is done.

*Voiceover (recorded, F13, 43.4 s; cues s1 11.4 · s2 17.5 · s3 20.1 · s4 26.7):*
> One more name. A mutable reference is resolved at a point after which nothing will ever write through it again. Verus finds those points by checking which writes are still reachable. {s1} Before the first write, has_resolved fails. Between the writes, it still fails. {s2} After the last write, it holds. {s3} And once a reference is resolved, its current value is its final value: the envelope opens. {s4} That's the chain behind x equals thirty: after_borrow of x is x_ref's final value, which is its current value, which is thirty. Usually this all happens without you. For a pair or a Vec, has_resolved means every borrow inside is done.

*Animation, slide S4-4 · When is a borrow done?*
- **A reachability flood.** The body of `main` is drawn as a path from left to right with two write marks, `*x_ref = 20` and `*x_ref = 30`, and an exit. On "reachable" (10.3 s) a pale teal flood spreads forward along the path from a cursor, the way the check looks for writes still ahead.
- On `{s1}` the cursor sits before the first write; the flood runs forward and reaches the `20` mark, which flashes; on "fails" (13.9 s) a cross under the cursor. On "Between" (15.0 s) the cursor moves between the writes; the flood reaches `30`; on "fails" (16.6 s) another cross.
- On `{s2}` the cursor moves past the last write; the flood runs to the exit and finds nothing. On "holds" (19.0 s) a tick.
- On `{s3}` the rule card `has_resolved(r) ==> *r == *final(r)` appears; on "opens" (25.6 s) the envelope `final(x_ref)` at the cursor opens to 30.
- On `{s4}` the chain builds as three links of a short chain, one per phrase: "after" (29.6 s), "current" (33.6 s), "thirty" (34.9 s); the last link closes on `x == 30`, ticked. On "pair" (38.8 s) the caption: *a pair or a `Vec` is resolved when every borrow inside is.*

---

## S5. A list from the root down (~1.3 min) *[pp. 211–213]*

**S5.1: The list grows downward**
- `build_zero_list(len)` builds a list of zeros from the root down. It keeps `cur`, a mutable reference, on the `Nil` at the tail; each lap writes `*cur = List::Cons(0, Box::new(List::Nil))` and then moves `cur` down to the new child (`cur = &mut *b`).
- At the start, all that is known about `list`'s final value is that it is whatever `cur` ends up as: one envelope.
- After one lap, `Cons(0, final(cur))`; after two, `Cons(0, Cons(0, final(cur)))`. Every lap sets one more node in stone; the tail is still an envelope.

*Voiceover (recorded, F14, 36.7 s; cues s1 16.3 · s2 23.4 · s3 29.3):*
> Things get interesting when a loop moves a borrow. build_zero_list builds a list of zeros from the root down. It keeps cur, a mutable reference, on the Nil at the tail. Each lap writes a node through cur, then moves cur down. {s1} At the start, all that's known about list's final value is that it's whatever cur ends up as: one envelope. {s2} After one lap, the first node is fixed: a cons of zero and cur's final value. {s3} After two laps, two nodes are fixed, and the tail is still an envelope. Every lap sets one more node in stone.

*Animation, slide S5-1 · The list grows downward*
- **Clay setting into stone.** Two rows: on top, the real memory; below, what is known about `list`'s final value. On "root" (6.6 s) the top row shows `list = Nil`; on "cur" (8.3 s) the arrow `cur` points at that `Nil`. On "writes" (12.9 s) and "moves" (14.9 s) the top row previews one lap: a node appears, `cur` steps down.
- On `{s1}` the bottom row shows a single envelope, `final(cur)`, on "envelope" (22.5 s).
- On `{s2}` "lap" (24.1 s) a node `Cons(0, ·)` forms in front of the envelope as soft, lilac-outlined wet clay; on "fixed" (25.5 s) it hardens: the outline thickens, the fill turns to a grey stone texture and a faint chisel line appears. The envelope stays at the tail.
- On `{s3}` "two" (29.7 s) the top row grows a second node; below, a second clay node forms and on "fixed" (31.2 s) hardens. On "stone" (36.0 s) both stone nodes catch a brief highlight; the envelope at the tail stays sealed.

**S5.2: The invariant, and the exit**
- The loop and its invariant:
  ```rust
  fn build_zero_list(len: u64) -> (list: List)
      ensures list == append_zeros(len as nat, List::Nil),
  {
      let mut list = List::Nil;
      let mut cur = &mut list;
      let mut i = 0;
      while i < len
          invariant
              0 <= i <= len,
              *cur == List::Nil,
              after_borrow(list) == append_zeros(i as nat, *final(cur)),
          decreases len - i
      { … }
      return list;
  }
  ```
  with `spec fn append_zeros(n: nat, list: List) -> List`, `n` zeros in front of `list` (`10b`: `4 verified, 0 errors`).
- Row three is the picture in code. At the exit `cur`'s borrow is done, its envelope opens, and row two says it holds `Nil`: exactly the postcondition.
- Drop row three, and the postcondition fails (`10c`); drop row two, and it fails too (`10d`): the envelope opens to something, but nothing says what. Both: `postcondition not satisfied` with `at this exit` under `return list;`.

*Voiceover (recorded, F15, 40.9 s; cues s1 7.3 · s2 15.1 · s3 24.0 · s4 27.0):*
> Here's the loop's invariant. Row one bounds i. Row two says cur points at a Nil. {s1} Row three is that picture, in code: list's final value is i zeros in front of cur's final value. {s2} At the exit, cur's borrow is done, so its envelope opens, and row two says it holds Nil. That's exactly the postcondition. {s3} Drop row three, and the postcondition fails. {s4} Drop row two, and it fails too: the envelope opens to something, but nothing says what. That's mutable borrows in a proof: describe the final value before you know it, and let it become concrete as the code runs.

*Animation, slide S5-2 · The invariant, and the exit*
- **Load-bearing beams.** The three invariant rows are drawn as three beams stacked under a plate that carries the postcondition. "Row one" (2.1 s) and "Row two" (4.2 s) light their beams in turn.
- On `{s1}` the third beam glows gold, and the bottom row of the previous slide's picture appears beside it, small (*callback*): `Cons(0, Cons(0, final(cur)))`. On "front" (13.0 s) the two zeros and the envelope line up with `append_zeros(i, *final(cur))`.
- On `{s2}` "envelope" (18.0 s) the envelope opens; on "Nil" (20.7 s) `Nil` slides out of it, held up by beam two. On "postcondition" (22.6 s) the plate locks level with a tick.
- On `{s3}` "Drop" (24.0 s) beam three slides out sideways; the plate tilts and drops, and on "fails" (26.1 s) a red `postcondition not satisfied` line appears. The beam slides back.
- On `{s4}` "Drop" (27.0 s) beam two slides out; on "fails" (28.4 s) the plate drops again. On "something" (30.6 s) the envelope opens to a "?". On "describe" (35.6 s) everything is restored and the caption sets: *describe the final value before you know it.*

---

## S6. Contracts on traits (~2.0 min) *[pp. 216–218]*

**S6.1: One card for every impl**
- A trait function's `requires` and `ensures` form a contract that every implementation must keep:
  ```rust
  trait Compressor {
      fn compress(&self, input: u64) -> (output: u64)
          ensures output <= input;
  }
  ```
- `HalfCompressor` halves. It inherits `output <= input` and adds its own `ensures output == input / 2`; Verus checks both.
- `Doubler` (the video's own example) returns `input * 2` for small inputs. It never mentions the trait's `ensures`, but is bound by it: `postcondition not satisfied`, `failed this postcondition` under the trait's `output <= input`, `at the end of the function body` under the impl's body, `1 verified, 1 errors`.

*Voiceover (recorded, F16, 33.0 s; cues s1 13.3 · s2 21.6):*
> Traits are where contracts pay off. A trait function's requires and ensures form a contract that every implementation must keep. Compressor promises the output is never bigger than the input. {s1} HalfCompressor halves. It inherits that promise and adds its own: exactly half. Verus checks both. {s2} Doubler doubles small inputs. It never mentions the trait's ensures clause, but it's bound by it anyway: postcondition not satisfied, pointing at the trait's own line.

*Animation, slide S6-1 · One card for every impl*
- **Pre-printed postcards.** The trait `Compressor` is a pad of pre-printed postcards (*illustration*): its single `ensures` row, `output <= input`, is printed across the top of every card in the pad. On "keep" (8.2 s) the pad fans briefly to show the line on every card.
- On `{s1}` "HalfCompressor" (13.3 s) a card is torn off the pad for `HalfCompressor`; the printed line is already on it, in grey type, *inherited*. On "own" (17.4 s) its own row `output == input / 2` is handwritten under it. On "both" (20.7 s) both rows get ticks.
- On `{s2}` "Doubler" (21.6 s) another card is torn off for `Doubler`, which writes only its body on it. On "mentions" (24.4 s) the camera eases onto the top of its card: the printed line is there anyway. On "bound" (27.4 s) the print darkens; on "postcondition" (29.0 s) it turns red with a cross.
- On "pointing" (31.1 s) a red arrow runs from the failing printed line back to the pad's master line, and the terminal's `failed this postcondition` label underlines it.

**S6.2: Add promises, never demands**
- Can an implementation add `requires input > 0`? No:
  ```
  error: trait method implementation cannot declare `requires` clauses; these can only be inherited from the trait declaration
    --> impl_requires.rs:12:5
     |
  12 |     fn compress(&self, input: u64) -> (output: u64)
     |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  ```
- Why: a generic caller, written against `Compressor`, holds only the trait's card. It may call `compress(0)`, and it has never heard of the impl's requirement.
- An implementation may promise more than the trait, never ask for more. The trait itself can have `requires`, which every implementation inherits: `Bounded::clamp` requires `lo <= hi`.

*Voiceover (recorded, F17, 33.1 s; cues s1 5.0 · s2 9.9 · s3 20.5 · s4 25.2):*
> Can an implementation add a requires clause, say input above zero? {s1} No. Verus says requires can only be inherited from the trait. {s2} Here's why. A generic caller, written against Compressor, holds only the trait's card. It may call compress with zero, and it has never heard of your requirement. {s3} So an implementation may promise more than the trait, but never ask for more. {s4} The trait itself can have a requires clause, which every implementation inherits, like clamp requiring lo to be at most hi.

*Animation, slide S6-2 · Add promises, never demands*
- **A hidden tripwire.** On "requires" (1.8 s) a red row `requires input > 0` writes into `HalfCompressor`'s card. On `{s1}` "No." (5.0 s) the row turns red; on "inherited" (8.2 s) the terminal types in below.
- On `{s2}` a generic caller box `C: Compressor` appears on the left, holding the trait card in its hand on "card" (15.1 s). Between the caller and the impl runs a pipe. On "zero" (17.2 s) a token *0* rolls down the pipe; halfway it passes a gate marked with the trait's card (open). Near the impl, the added requirement is a thin dashed red tripwire the caller cannot see; on "heard" (18.8 s) the token hits it and a cross lights.
- On `{s3}` a two-column ledger replaces the pipe: *impl may add `ensures`* with an up arrow, *impl may add `requires`* struck. On "never" (23.5 s) the gold line: *promise more, never ask for more.*
- On `{s4}` "requires" (26.6 s) a small `Bounded` trait card shows its own `requires lo <= hi`; on "clamp" (30.4 s) the row highlights, *inherited by every impl*.

**S6.3: Your turn: same assert, two callers**
- The two callers:
  ```rust
  fn compress_generic<C: Compressor>(c: &C, x: u64) {
      let r = c.compress(x);
      assert(r == x / 2);
  }

  fn compress_concrete(c: &HalfCompressor, x: u64) {
      let r = c.compress(x);
      assert(r == x / 2);
  }
  ```
- `HalfCompressor` is the only `Compressor` in the program. Which verify?
- Answer: only the concrete one. Through the generic parameter, `assertion failed` under `r == x / 2`; `verification results:: 3 verified, 1 errors`.

*Voiceover (recorded, F18, 24.2 s; cues s1 14.2 · s2 19.2; gap 15.2–19.2 s):*
> Your turn. Two callers assert the same thing: r is x over two. One is generic over any Compressor; one takes a HalfCompressor. And HalfCompressor is the only Compressor in the program. {s1} Which verify? `<gap 4>` {s2} Only the concrete one. Through the generic parameter, the assert fails.

*Animation, slide S6-3 · Your turn: same assert, two callers*
- **The program's roster.** Below the code, a small roster card titled *impls of Compressor in this program* has one filled line and two empty dashed ones. On "generic" (6.8 s) and "HalfCompressor" (9.6 s) the two callers highlight in turn. On "only" (12.2 s) the roster's single line, `HalfCompressor`, lights.
- On `{s1}` the question appears in gold at the bottom centre: *Same assert, two callers. Which verify?*
- The pause (15.2–19.2 s): only the countdown ring moves, top-right.
- On `{s2}` "concrete" (19.8 s) a tick lights beside `compress_concrete`'s assert. On "fails" (23.4 s) a cross lights beside `compress_generic`'s, with the results line under it.

**S6.4: Why: a caller sees what it can name**
- A generic function is checked once, for every type that could ever implement the trait, including ones not written yet. Inside `compress_generic`, all Verus knows is the trait's promise: `r <= x`. That the only caller passes a `HalfCompressor` doesn't help.
- `compress_concrete` names the type, so it gets that impl's contract, both rows.
- A rule worth keeping: a caller sees only the contract it can name.

*Voiceover (recorded, F19, 28.3 s; cues s1 0.9 · s2 18.8 · s3 24.0):*
> Why? {s1} A generic function is checked once, for every type that could ever implement the trait, including ones not written yet. So inside compress_generic, all Verus knows is the trait's promise: r is at most x. That the only caller passes a HalfCompressor doesn't help. {s2} compress_concrete names the type, so it gets that impl's contract, both rows. {s3} A rule worth keeping: a caller sees only the contract it can name.

*Animation, slide S6-4 · Why: a caller sees what it can name*
- **Blurring what can't be named.** On `{s1}` the left panel, *inside `compress_generic`*, shows a dashed box `C`. On "type" (3.7 s) silhouettes of possible types pass through it; on "written" (7.1 s) the last two are blank outlines marked "?".
- On "trait's" (11.8 s) only the trait row stays on `C`; on "most" (13.8 s) `r <= x` ticks and `r == x / 2` crosses.
- On "That" (15.0 s) the program's one caller, passing a `HalfCompressor`, sits at the edge of the panel; `region-blur` (the video's only one) blurs it out over about a second, and it stays blurred through "help" (17.8 s): from inside the generic function, it can't be seen. The blur lifts at `{s2}`.
- On `{s2}` the right panel, *inside `compress_concrete`*: a name tag `HalfCompressor` clips onto the box on "names" (19.8 s), and both rows appear on "both" (22.8 s), with `r == x / 2` ticked.
- On `{s3}` the gold line sets across both panels on "name" (28.0 s): *A caller sees only the contract it can name.*

---

## S7. Spec and proof in traits; View (~1.4 min) *[pp. 218–220]*

**S7.1: A trait that asks for a proof**
- A trait can declare spec and proof functions. `Distance` asks each implementation for a spec `dist` (what the distance is), an exec `distance` with `ensures d as nat == self.dist(other)`, and a proof `valid_distance_metric` that `dist` is a distance:
  ```rust
  proof fn valid_distance_metric()
      ensures
          forall |x: &Self, y| x.dist(y) == y.dist(x),
          forall |x: &Self, y| x.dist(y) == 0 <==> x == y,
          forall |x: &Self, y, z| x.dist(y) <= x.dist(z) + z.dist(y),
      ;
  ```
- For points on a line (`struct P { u: u64 }`), `dist` is `abs(self.u - other.u)` and the proof body is empty: the solver sees all three facts on its own (`12_distance.rs`: `4 verified, 0 errors`).
- Make `dist` lopsided, `(self.u - other.u) as nat`, zero whenever the first point is left of the second: the symmetry and zero rows fail (`12b`), behind a `not all errors may have been reported` note, so the triangle row is left unsettled.

*Voiceover (recorded, F20, 43.5 s; cues s1 7.6 · s2 23.0 · s3 31.2):*
> A trait can declare spec and proof functions too. Distance asks each implementation for three things. {s1} A spec function, dist, saying what the distance is. An exec function that computes it. And a proof that dist really is a distance: symmetric, zero exactly for equal values, and obeying the triangle inequality. {s2} For points on a line, dist is the gap between them, and the proof body is empty: the solver sees all three facts on its own. {s3} Make dist lopsided, zero whenever the first point is left of the second, and the symmetry and zero rows fail. A trait can demand a proof, and every implementation must supply one.

*Animation, slide S7-1 · A trait that asks for a proof*
- **A post-office distance chart.** On "three" (6.3 s) the trait appears as a form with three empty fields, each edged in its mode colour. On `{s1}` they fill as named: lilac `spec fn dist` on "dist" (9.0 s), blue `fn distance` on "exec" (11.7 s), teal `proof fn valid_distance_metric` on "proof" (14.2 s). Its three rows appear as small checkboxes on "symmetric" (17.0 s), "zero" (18.0 s) and "triangle" (21.0 s).
- On `{s2}` "line" (23.7 s) three post offices stand along one straight road at `u` = 2, 5 and 9 (*for example*). On "gap" (25.1 s) a distance chart, the kind pinned up at a post-office counter, fills cell by cell with the gaps between them: 0 down the diagonal, 3, 7, 4 off it. On "empty" (27.5 s) the proof field shows `{ }`; on "sees" (28.8 s) the chart's diagonal glows and its two halves are shown to mirror each other, and the three checkboxes tick.
- On `{s3}` "lopsided" (31.8 s) the `dist` field is rewritten in red. On "left" (34.8 s) every cell whose row office lies left of its column office drops to *0*, so one half of the chart goes blank while the other keeps its gaps. On "symmetry" (36.4 s) the mirror line breaks and that checkbox crosses; on "zero" (37.1 s) the zeros off the diagonal flash and that checkbox crosses; the triangle box turns amber "?".
- On "demand" (40.1 s) the form's proof field pulses once: the trait demands it.

**S7.2: View**
- The trait you'll meet most is `View`: a type's mathematical view, written `x@`. `Stack { data: Vec<u64> }` keeps a private `Vec`, and its view (`type V = Seq<u64>`) is closed: outside its module, nobody sees how it is defined.
- The contracts talk about the view: `push` ensures `final(self)@ == old(self)@.push(val)`; `is_empty` ensures `result <==> self@.len() == 0`. That is enough for a client to prove `s@ == seq![7u64, 9]` and `!s.is_empty()` without seeing inside (`13_view_stack.rs`: `5 verified, 0 errors`).
- Standard views: `Vec<T>` → `Seq<T>`, `HashMap<K, V>` → `Map<K, V>`, `HashSet<K>` → `Set<K>`. An `open spec fn view` lets callers see through.

*Voiceover (recorded, F21, 39.3 s; cues s1 15.7 · s2 22.6 · s3 29.5):*
> The trait you'll meet most is View: a type's mathematical view, written with an at sign. This Stack keeps a private Vec, and its view is a sequence. The view is closed: outside its module, nobody sees how it's defined. {s1} Instead, the contracts talk about the view. push appends to it; is_empty is true when it's empty. {s2} That's enough for a client to prove the view is seven, nine, and the stack isn't empty, without looking behind the glass. {s3} Standard types come with views: a Vec is a sequence, a HashMap a map, a HashSet a set. An open view lets callers see through.

*Animation, slide S7-2 · View*
- **Served through the counter hatch.** The `Stack` is the back room of a post-office counter (*illustration*): a padlocked `Vec` on the shelves on "private" (7.6 s), its lilac view row `s@ : Seq<u64>` on a ledger on "sequence" (9.4 s). On "closed" (11.3 s) the dark counter screen (plain opacity, not a blur) slides up between the back room and the public side, labelled *closed*; only a small service hatch at its foot stays open.
- On `{s1}` two printed request forms sit in a rack beside the hatch, `push` and `is_empty`, each form carrying its contract; "push" (18.6 s) and "empty" (21.8 s) light them in turn.
- On `{s2}` a client on the public side slides a `push 7` form, then a `push 9` form, through the hatch; a receipt comes back out reading `s@ == seq![7, 9]` on "nine" (25.5 s) with a tick, and a second receipt `!is_empty()` ticks on "empty" (26.8 s). On "glass" (28.5 s) the counter screen is still dark: the client has seen only forms and receipts.
- On `{s3}` a small table builds row by row on "Vec" (31.9 s), "hash" (33.4 s) and "hash" (35.0 s): `Vec<T>` → `Seq<T>`, `HashMap<K, V>` → `Map<K, V>`, `HashSet<K>` → `Set<K>`. On "open" (36.8 s) a second, smaller counter with a clear screen appears beside it, labelled *open*. Caption: *`DeepView` applies views to nested elements.*

---

## S8. default_ensures (~0.6 min) *[pp. 221–222]*

**S8.1: default_ensures**
- A trait function can have a default body, and the default may promise more than any override would:
  ```rust
  trait Reducer {
      fn halve(&self, input: u64) -> (output: u64)
          ensures output <= input,
          default_ensures output == input / 2,
      {
          input / 2
      }
  }
  ```
- `DefaultReducer` uses the default; `ThirdReducer` overrides it with `input / 3`.
- A generic caller gets only `r <= x`. A caller with a `DefaultReducer` also gets `r == x / 2`. A caller with a `ThirdReducer` gets its own `r == x / 3`, not half (`14`: `6 verified, 0 errors`; `14b`: the two marked asserts fail).

*Voiceover (recorded, F22, 38.5 s; cues s1 15.9 · s2 22.0 · s3 25.0 · s4 28.9):*
> A trait function can have a default body, and the default may promise more than any override would. That's what default_ensures is for. Everyone gets an output at most the input; the default body also promises exactly half. {s1} DefaultReducer uses the default; ThirdReducer overrides it, dividing by three. {s2} A generic caller gets only the trait's promise. {s3} A caller with a DefaultReducer also gets exactly half. {s4} A caller with a ThirdReducer gets its own promise, a third, but not half. The default can promise more, but only to callers who know they're getting it.

*Animation, slide S8-1 · default_ensures*
- **A rider stapled to the body.** The `Reducer` card shows the solid `ensures` row; on "body" (1.9 s) the default body appears as a block under it. On "default" (6.9 s) the `default_ensures` row appears as a dashed teal tag, and a staple fixes it to the body, not to the card.
- On "Everyone" (9.0 s) the solid row lights; on "half" (14.9 s) the tag lights.
- On `{s1}` "DefaultReducer" (15.9 s) the body, tag and all, slides into `DefaultReducer`'s box. On "overrides" (19.4 s) `ThirdReducer` gets its own body `input / 3`; the default body and its tag slide back out and stay with the trait.
- A three-column result table, `r <= x` · `r == x / 2` · `r == x / 3`, fills one row per cue: on `{s2}` the generic caller (only the first column); on `{s3}` `DefaultReducer`, whose row gains the tag's column as the tag glows; on `{s4}` `ThirdReducer` (first and third). On "it" (38.1 s) the tag pulses once beside `DefaultReducer` only.

---

## S9. Iterators you write yourself (~2.0 min) *[pp. 222–232]*

**S9.1: A trait whose contract is already written**
- A custom iterator takes four steps: the struct, the ordinary `next` method, a spec description (`IteratorSpecImpl`), and a constructor. `VecIterator` walks a `Vec` with two cursors `i` and `j`, kept in order by a type invariant `i <= j <= v.len()`.
- `next` is plain Rust with no `ensures`; its contract is already written in the library (`vstd`).
- Make `next` return the wrong element (`v[self.j - 1]`): the postcondition that fails isn't in your file:
  ```
  error: postcondition not satisfied
    --> vstd/std_specs/iter.rs:79:12
    …
     = note: failed this postcondition
    …
  54 |             return Some(&self.v[self.j - 1]);
     |             -------------------------------- at this exit

  verification results:: 23 verified, 1 errors
  ```
- Standard traits like `PartialEq` and `Ord` get specs the same way, for types that opt in.

*Voiceover (recorded, F23, 39.4 s; cues s1 18.3 · s2 25.9 · s3 33.5):*
> Iterators are a trait whose contract is already written. A custom iterator takes four steps: the struct, the ordinary next method, a spec description, and a constructor. This one walks a Vec with two cursors, i and j, kept in order by a type invariant. {s1} next is plain Rust, with no ensures clause. You don't write next's contract: the library already did. {s2} Make next return the wrong element, and the postcondition that fails isn't in your file. It's in the library's iterator spec. {s3} Standard traits like PartialEq and Ord get specs the same way, for types that opt in.

*Animation, slide S9-1 · A trait whose contract is already written*
- **The error lands in someone else's file.** Two file tabs sit side by side, wider than the screen: *your file* on the left (in view) and `vstd/std_specs/iter.rs` on the right (off screen, orange). On "four" (5.4 s) four step pills light as named: "struct" (6.7 s), "next" (8.2 s), "spec" (9.4 s), "constructor" (10.8 s).
- On "cursors" (13.8 s) the `Vec` row gets two cursors `i` and `j`; on "invariant" (17.0 s) a teal padlock engraved `i <= j <= v.len()` locks them.
- On `{s1}` `next` (eight lines, blue gutter) appears; on "ensures" (20.4 s) a dashed empty slot above it; on "library" (24.2 s) an orange label docks into the slot: *`next`'s contract: from `vstd`*.
- On `{s2}` "wrong" (27.0 s) the return line is rewritten in red. On "file" (30.2 s) a red pointer leaves the right edge of your file, and the camera pans right along it to the `vstd` tab, arriving on "library's" (31.4 s) at the `failed this postcondition` line. The pan returns on `{s3}`.
- On `{s3}` a grey strip: *`PartialEq`, `Ord`, `Iterator`: specs for types that opt in*; on "opt" (38.8 s) a small switch beside it flips on.

**S9.2: Describing it**
- The spec functions: `remaining()`, every item it will still hand out, here `self.v@[self.i..self.j]`; it is prophetic, known up front, like a final value. `decrease` is `Some(j - i)`, so a `for` loop knows it ends. `peek` looks ahead.
- The constructor tells clients what they start with:
  ```rust
  pub fn vec_iter<'a, T>(v: &'a Vec<T>) -> (iter: VecIterator<'a, T>)
      ensures
          IteratorSpec::remaining(&iter) == v@.as_ref(),
          IteratorSpec::remaining(&iter).unref() == iter.elts(),
          IteratorSpec::decrease(&iter) is Some,
  ```
- Drop the last row, and a `for` loop in another module fails before it starts: `invariant not satisfied before loop`, caret under `vec_iter(v)` (`16b`). Put it back, and `all_positive` over the custom iterator verifies (`16`: `9 verified, 0 errors`).

*Voiceover (recorded, F24, 39.0 s; cues s1 3.4 · s2 14.1 · s3 21.9 · s4 28.6 · s5 33.5):*
> Describing the iterator means a few spec functions. {s1} The key one is remaining: every item it will still hand out, here everything from i to j. It's prophetic, known up front, like a final value. {s2} decrease shrinks on each step, here j minus i, so a for loop knows it ends. peek looks ahead. {s3} The constructor tells clients what they start with: remaining is the whole Vec, and decrease is defined. {s4} Drop that last row, and a for loop in another module fails before it starts. {s5} Put it back, and a loop like all_positive, over this custom iterator, verifies.

*Animation, slide S9-2 · Describing it*
- **Light from the future.** On `{s1}` "remaining" (4.3 s) a lilac ribbon rises over the cells from `i` to `j`, finishing on "j" (9.4 s). On "prophetic" (10.5 s) a warm `light-leak` (the video's only one) washes in from the right edge, the side of the future, across the ribbon, and fades by "front" (11.8 s): the ribbon is known before any item is read. On "final" (12.7 s) a tiny sealed envelope icon blinks at the ribbon's end (*like a final value*).
- On `{s2}` "decrease" (14.1 s) a small countdown `j - i` appears and ticks down by one on "step" (15.6 s). On "peek" (20.3 s) a short gold arrow looks one cell ahead of `i`.
- On `{s3}` the constructor card types in; its rows light on "remaining" (25.0 s) and "decrease" (26.8 s).
- On `{s4}` "Drop" (28.6 s) the third row is struck. A `for` loop in a box marked *another module* sits behind a starting gate; on "fails" (31.8 s) the gate stays down, red, with the terminal line `invariant not satisfied before loop`.
- On `{s5}` "back" (33.9 s) the row returns, the gate lifts, and `all_positive` runs along the cells; on "verifies" (38.1 s) the green results line.

**S9.3: An iterator that never ends**
- `IterCtr` counts up and wraps from `u64::MAX` to 0. Its `remaining()` is finite, but nobody knows how long: that depends on when the program stops asking. So its length is a prophecy, a ghost value (`len: Tracked<ProphecyGhost<nat>>`).
- Each `next` swaps in a fresh prophecy one shorter than the old. `decrease` is `None`, so the client loop carries `#[verifier::exec_allows_no_decreases_clause]`, and still proves `assert(x == iter.index@ % (u64::MAX as int + 1))` (`15`: the full example file, `27 verified, 0 errors`).
- Whatever length you imagine, nothing the program does contradicts it. It also runs both ways, with `next_back` and `.rev()`.

*Voiceover (recorded, F25, 40.8 s; cues s1 7.9 · s2 20.0 · s3 33.2):*
> Iterators can also run forever. This counter counts up, and wraps from the largest u64 to zero. {s1} Its remaining sequence is finite, but nobody knows how long: that depends on when the program stops asking. So its length is a prophecy, a ghost value sealed in an envelope. {s2} Each next swaps in a fresh envelope, one shorter than the old. With no decreases measure, the loop is marked as allowed to run forever, and the client still proves each x is its index, wrapped around. {s3} Whatever length you imagine, nothing the program does contradicts it. And it works both ways, with next_back and rev.

*Animation, slide S9-3 · An iterator that never ends*
- **Guesses that are never contradicted.** On "counts" (3.4 s) a round dial with `0` and `u64::MAX` side by side at the top turns; on "wraps" (4.5 s) the needle passes from `MAX` to `0`.
- On `{s1}` "remaining" (8.2 s) a ribbon of cells `0 1 2 3 4 …` extends to the right; on "nobody" (10.3 s) its far end is left open. On "prophecy" (16.2 s) an envelope seals the far end, labelled `len: ProphecyGhost`.
- On `{s2}` "swaps" (20.7 s) the first cell is handed out and fades, the old envelope lifts away, and a fresh one drops into place; on "shorter" (22.8 s) the label *old len == new len + 1* appears between them. On "forever" (27.8 s) the attribute line types onto the client loop; on "around" (32.3 s) the client's assert ticks.
- On `{s3}` three dotted guesses of the ribbon's length (*for example*: 5, 1000, 10⁹) extend past the envelope one after another, starting on "imagine" (33.9 s); on "contradicts" (36.1 s) all three stay unbroken.
- On "both" (37.9 s) a second short ribbon runs leftward from the other end: *`next_back`, `.rev()`*.

---

## S10. Functions as values (~2.4 min) *[pp. 233–239]*

**S10.1: Your turn: pass a function**
- Rust passes functions as values, through `Fn`, `FnMut` and `FnOnce`:
  ```rust
  fn double(x: u8) -> (res: u8)
      requires 0 <= x < 128,
      ensures res == 2 * x,
  {
      2 * x
  }

  fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8) {
      f(50)
  }

  fn test() {
      higher_order_fn(double);
  }
  ```
- `double` accepts 50, and `test` passes `double`. Does this verify?
- Answer: no. `error: Call to non-static function fails to satisfy \`callee.requires(args)\``, caret under `f(50)`, `verification results:: 3 verified, 1 errors`.

*Voiceover (recorded, F26, 28.8 s; cues s1 17.4 · s2 22.6; gap 18.6–22.6 s):*
> One more to predict. Rust passes functions as values, through Fn, FnMut and FnOnce. double requires its input to be under a hundred and twenty-eight. higher_order_fn calls its argument with fifty, and test passes it double. {s1} Does this verify? `<gap 4>` {s2} No. The call f of fifty fails: callee dot requires of args.

*Animation, slide S10-1 · Your turn: pass a function*
- **A cartridge in a slot.** On "values" (3.4 s) `double` is drawn as a cartridge with its contract card printed on the label. `higher_order_fn` is a box with a cartridge slot marked `impl Fn(u8) -> u8`; on "F-N" (4.7 s), "F-N-mut" (5.5 s) and "F-N-once" (6.8 s) three slot shapes appear and the `Fn` one stays.
- On "hundred" (10.4 s) the label's `requires` row lights. On "fifty" (14.5 s) `f(50)` lights inside the box. On "double" (16.5 s) `test` pushes the cartridge into the slot.
- On `{s1}` the question appears in gold at the bottom centre: *`double` accepts 50, and `test` passes `double`. Does this verify?*
- The pause (18.6–22.6 s): only the countdown ring moves, top-right.
- On `{s2}` "No." (22.6 s) a cross beside `f(50)`; on "callee" (26.4 s) the red terminal types in, its caret under `f(50)`.

**S10.2: Why: a blank card**
- `higher_order_fn` is checked once, for every function it could be handed, and some don't accept 50. Inside it, `f`'s contract is a blank card.
- Two spec functions fill it in: `call_requires(f, args)` says `f` may be called with these arguments; `call_ensures(f, args, out)` says `out` is one `f` might return. Arguments always go in a tuple: `(50,)` is a one-element tuple.
- Require `call_requires(f, (50,))`: the call verifies, and the obligation moves to `test`, which can see `double`'s contract (`18b`: `4 verified, 0 errors`). Ask for 200 instead, and `test` fails at the call: `precondition not satisfied`, with `call_requires(f, (200,))` marked `failed precondition` (`18e`).

*Voiceover (recorded, F27, 40.2 s; cues s1 11.1 · s2 27.0 · s3 36.6):*
> Why? higher_order_fn is checked once, for every function it could be handed, and some don't accept fifty. Inside it, f's contract is a blank card. {s1} Two spec functions fill it in. call_requires says f may be called with these arguments. call_ensures says this output is one f might return. Arguments always go in a tuple: fifty-comma is a one-element tuple. {s2} So require call_requires of f with fifty. Now the call verifies, and the obligation moves to test, which can see double's contract. {s3} Ask for two hundred instead, and test fails at the call.

*Animation, slide S10-2 · Why: a blank card*
- **An obligation slip that changes hands.** On "handed" (4.7 s) a fan of cartridges (*for example*) passes the slot; on "accept" (6.2 s) some show a cross at 50. On "blank" (9.8 s) the cartridge in the slot loses its label: a blank card with "?".
- On `{s1}` two lines are ruled onto the card: `call_requires(f, args)` fills the top on "call" (13.3 s), `call_ensures(f, args, ret)` the bottom on "call" (17.1 s). On "tuple" (22.6 s) `50` gets brackets, `(50,)`, and on "comma" (24.7 s) the comma glows.
- On `{s2}` "require" (27.5 s) the `requires call_requires(f, (50,))` row writes onto `higher_order_fn`. A small paper slip, *show: `f` accepts 50*, appears at `f(50)`; on "verifies" (31.8 s) the call ticks. On "moves" (33.5 s) the slip floats out of the box to `test`'s call; on "double's" (35.2 s) `test` holds it against `double`'s label, which has `0 <= x < 128`, and it ticks.
- On `{s3}` "two" (37.1 s) the slip and the row change to 200; on "fails" (39.0 s) the slip turns red at `test`'s call, and the terminal shows `precondition not satisfied`.

**S10.3: What comes back**
- `call_ensures` tells you what comes back: `requires forall|x, y| call_ensures(f, x, y) ==> y % 2 == 0` lets `higher_order_fn` promise `ensures res % 2 == 0` (`18c`: verifies).
- The trap: `requires call_requires(f, (50,)), call_ensures(f, (50,), 100)` with `ensures res == 100` fails (`postcondition not satisfied`). It only says 100 is a possible answer; a function value might not be deterministic.
- Say instead `forall|ret| call_ensures(f, (50,), ret) ==> ret == 100`: whatever `f` returns on 50 is 100. That verifies (`18f`). Rule of thumb: state `call_requires` as it is; put `call_ensures` on the left of an implication.

*Voiceover (recorded, F28, 37.4 s; cues s1 3.3 · s2 10.6 · s3 24.7 · s4 31.0):*
> call_ensures tells you what comes back. {s1} Require that every possible output of f is even, and higher_order_fn can promise an even result. {s2} Now a trap. Require call_ensures of f, fifty and a hundred, and promise a hundred back: it fails. That only says a hundred is a possible answer. A function value might not be deterministic. {s3} Say instead: whatever f returns on fifty is a hundred. That verifies. {s4} Rule of thumb: state call_requires as it is, and put call_ensures on the left of an implication.

*Animation, slide S10-3 · What comes back*
- **Rays that converge.** From a point `f(50)` a fan of output rays opens (*illustration*). On `{s1}` "every" (4.1 s) each ray ends on an even number (*for example*: 0, 42, 100); on "even" (6.1 s) they all turn teal, and on "result" (9.6 s) `ensures res % 2 == 0` ticks.
- On `{s2}` "trap" (11.0 s) the left card writes in. On "hundred" (16.2 s) its `ensures res == 100` row lights; on "fails" (18.0 s) it crosses. On "possible" (20.5 s) only one ray of the fan lights, ending on 100; the other rays end on "?". On "deterministic" (23.2 s) the "?" ends drift to different values.
- On `{s3}` the right card writes in; on "whatever" (26.0 s) every ray bends and converges on 100; on "verifies" (29.3 s) the card ticks.
- On `{s4}` two gold chips: *`call_requires`: as it is* and *`call_ensures`: left of `==>`*. On "left" (36.2 s) `call_ensures` slides to the left of an `==>` arrow in the second chip.

**S10.4: vec_map**
- Map a function over a `Vec` (the checked version adds `decreases v.len() - j` and `#![auto]`, Appendix A):
  ```rust
  fn vec_map<T, U>(v: &Vec<T>, f: impl Fn(T) -> U) -> (result: Vec<U>) where T: Copy,
      requires
          forall|i| #![auto] 0 <= i < v.len() ==> call_requires(f, (v[i],)),
      ensures
          result.len() == v.len(),
          forall|i| 0 <= i < v.len() ==> call_ensures(f, (v[i],), #[trigger] result[i]),
  ```
- Its loop repeats in the invariant that `f` accepts every element, because a loop knows only its invariant.
- `vec_map(&v, double)` over `[0, 10, 20]`: `w[2] == 40` verifies (`19e`: `8 verified, 0 errors`). Make the last input 200, and the call fails: `precondition not satisfied`, the `forall … call_requires` marked `failed precondition` (`19c`). The function's contract travels into `vec_map` and comes back out in the result.

*Voiceover (recorded, F29, 34.8 s; cues s1 3.9 · s2 7.5 · s3 14.3 · s4 21.2 · s5 26.4):*
> Put it together, and you get map over a Vec. {s1} vec_map requires that f accepts every element. {s2} It ensures the result has the same length, and each element is a possible output of f on the matching input. {s3} Its loop repeats in the invariant that f accepts every element, because a loop knows only its invariant. {s4} Map double over zero, ten and twenty, and the last element is forty. {s5} Make the last input two hundred, and the call fails. The function's contract travels into vec_map, and comes back out in the result.

*Animation, slide S10-4 · vec_map*
- **A gate over every cell.** On "Vec" (2.6 s) the row `v = [0, 10, 20]` appears with a small closed gate above each cell. On `{s1}` "accepts" (5.7 s) the gates open one by one, left to right, each with a tick: `f` accepts each element.
- On `{s2}` "length" (9.4 s) a dashed `result` row of the same length appears under `v`; on "possible" (11.0 s) an arrow drops from each cell to the one below, and `result[i]` is gold.
- On `{s3}` the loop wall (recurring) rises around the loop; on "invariant" (15.4 s) the `call_requires` row passes through the wall, and a cursor `j` steps along the cells.
- On `{s4}` "zero" (22.3 s), "ten" (23.0 s) and "twenty" (23.6 s) each value falls through its gate into `result` as 0, 20, 40; on "forty" (25.4 s) `w[2] == 40` ticks.
- On `{s5}` "hundred" (27.6 s) the last cell becomes 200 and its gate stays shut, red; on "fails" (29.0 s) the terminal line. On "travels" (31.4 s) `f`'s card slides in through the gates and out through the arrows into `result`, once.

---

## S11. Closures (~1.0 min) *[pp. 240–241]*

**S11.1: A closure is a function with a contract**
- A closure takes `requires` and `ensures` inline:
  ```rust
  let double = |x: u8| -> (res: u8)
      requires 0 <= x < 128
      ensures res == 2 * x
  {
      2 * x
  };
  ```
  Handed to `vec_map`, everything verifies, just as with a named function (`w[2] == 40`).
- Leave out its `requires`, and the closure itself fails: `possible arithmetic underflow/overflow` under `2 * x` (`20`).
- Call it directly with 200, and the call fails: `Call to non-static function fails to satisfy \`callee.requires(args)\`` (`20d`). Inline or named, a function value comes with a card.

*Voiceover (recorded, F30, 26.6 s; cues s1 4.1 · s2 9.4 · s3 15.8):*
> Closures work the same way, with the contract written inline. {s1} Hand this one to vec_map, and everything verifies, just as with a named function. {s2} Leave out its requires clause, and the closure itself fails: two times x might overflow. {s3} Call it directly with two hundred, and the call fails, as for any function value. Inline or named, a function value comes with a card, and every call is checked against it.

*Animation, slide S11-1 · A closure is a function with a contract*
- **The inline closure unfolds into a box.** On "inline" (3.0 s) the closure's `requires`/`ensures` lines in the code glow teal; the closure lifts off the line and unfolds, like a folded paper opening, into a small function box with its own contract card.
- On `{s1}` "map" (5.3 s) the box slides into `vec_map`; on "verifies" (6.4 s) `w[2] == 40` ticks. On "named" (8.0 s) the outline of a named function box slides over it and matches its shape exactly.
- On `{s2}` "Leave" (9.4 s) the card's top half (the `requires`) peels off. On "overflow" (14.6 s) a bar for `2 * x` rises past a `255` line and the red message appears under `2 * x`.
- On `{s3}` "hundred" (17.1 s) a token 200 hits the card; on "fails" (18.3 s) it bounces, and the red terminal line types in. On "card" (23.8 s) the card settles back, whole.

**S11.2: Capture**
- `add_k`'s closure picks up `k` from the enclosing function, and its contract uses `k`:
  ```rust
  fn add_k(v: &Vec<u8>, k: u8) -> (w: Vec<u8>)
      requires forall|i: int| 0 <= i < v.len() ==> v[i] + k <= 255,
      ensures w.len() == v.len(), forall|i: int| #![auto] 0 <= i < v.len() ==> w[i] == v[i] + k,
  {
      vec_map(v, |x: u8| -> (y: u8)
          requires x + k <= 255
          ensures y == x + k
      { x + k })
  }
  ```
  A captured value is frozen when the closure is made, so the contract treats it as a constant. This verifies.
- Rust's closure traits differ in what they may capture: `FnOnce` may move, `FnMut` may borrow mutably, `Fn` borrows immutably. Verus handles moves and shared borrows.
- Not mutable ones: a closure that does `count = count + 1` is rejected with `error: Verus does not currently support closures capturing a mutable reference for variables of any mode`, caret under the assignment (`20b`).

*Voiceover (recorded, F31, 35.4 s; cues s1 8.5 · s2 16.4 · s3 30.2):*
> Closures can capture variables. add_k's closure picks up k from the enclosing function, and its contract uses k. {s1} A captured value is frozen when the closure is made, so the contract can treat it as a constant. This verifies. {s2} Rust's closure traits differ in what they may capture. FnOnce may move, FnMut may borrow mutably, and Fn borrows immutably. Verus handles moves and shared borrows. {s3} But not mutable ones: a closure that bumps a counter outside itself is rejected.

*Animation, slide S11-2 · Capture*
- **Frozen at capture.** On "picks" (3.8 s) a gold curve reaches from the closure out to the parameter `k`; on "uses" (7.2 s) rings mark the two `k`s in the closure's `requires` and `ensures`.
- On `{s1}` "frozen" (9.8 s) the closure's copy of `k` cools: `white-balance` (the video's only one) drops its colour temperature to a cold blue over about a second, a thin frost edge forms around it, and the effect eases out by "constant" (13.5 s), leaving `k` with a small *const* tag. On "verifies" (14.8 s) a tick.
- On `{s2}` a table builds a row per trait: "F-N-once" (19.9 s) *may move*, "F-N-mut" (21.9 s) *may borrow mutably*, "F-N" (24.6 s) *borrows immutably*. On "handles" (27.5 s) a column *in Verus* fills: moves and shared borrows ticked.
- On `{s3}` "not" (30.3 s) the mutable-borrow cell crosses. On "counter" (33.0 s) a tiny closure reaches outside to `count` and tries to bump it; on "rejected" (34.6 s) the red message types in under `count = count + 1`.

---

## S12. Strings (~0.4 min) *[pp. 242–243]*

**S12.1: Strings**
- A string's view is a sequence of chars (`x@ : Seq<char>`), but a literal is sealed by default: `assert(x@.len() == 11)` for `"hello world"` fails (`21b`: `assertion failed`).
- `reveal_strlit("hello world")` unseals it: the length is 11, and `x.get_char(0)` is `'h'` (`21`: `6 verified, 0 errors`).
- Two equal literals are equal without revealing either. Literals stay sealed until a proof needs what's inside.

*Voiceover (recorded, F32, 26.5 s; cues s1 7.6 · s2 11.5 · s3 15.8 · s4 19.0):*
> Last, strings. A string's view is a sequence of chars, but a literal is sealed by default. {s1} So Verus can't prove hello world has eleven characters. {s2} Reveal the literal, and it unseals: the length is eleven. {s3} And get_char of zero is h. {s4} But two equal literals are equal without opening either. Literals stay sealed until a proof needs what's inside.

*Animation, slide S12-1 · Strings*
- **Shrinkwrapped.** `"hello world"` sits as a packet with a lilac label `x@ : Seq<char>`. On "sealed" (6.1 s) a clear plastic wrap tightens over it with `shrinkwrap` (the video's only one), wrinkles and highlights forming over about 1.5 s.
- On `{s1}` "eleven" (9.9 s) a ruler is laid along the packet, but its readout shows "?"; on "characters" (10.6 s) a cross lights on the length assert.
- On `{s2}` "Reveal" (11.5 s) the reveal line types in; on "unseals" (13.0 s) the wrap loosens (the effect eases to zero) and falls away, and the packet opens into eleven character cells. On "eleven" (14.8 s) the ruler reads *11* and the assert ticks.
- On `{s3}` "h" (18.0 s) cell 0 lights gold, `get_char(0) == 'h'`, ticked.
- On `{s4}` "two" (19.2 s) two small sealed packets (drawn plainly, a tape strip across each, no effect) appear with `==` between them; on "either" (21.8 s) the `==` ticks while both stay sealed.

---

## S13. Outro (~0.8 min)

**S13.1: Recap**
- A mutable reference has two moments, `old` and `final`, and a function that hands out a borrow promises where its final value lands.
- Loops forget borrows too: `after_borrow` in an invariant carries the connection.
- Traits carry contracts: impls may promise more, never demand more, and generic callers see only the trait's. Functions as values carry contracts: `call_requires` for what `f` accepts, `call_ensures` for what comes back.
- Some Rust gets past the borrow checker only with `unsafe`: raw pointers, shared memory, threads; there the proof must track who owns what. A caller sees only the contract it can name. So name it.

*Voiceover (recorded, F33, 49.1 s; cues s1 4.1 · s2 13.2 · s3 18.8 · s4 26.9 · s5 35.2 · s6 45.0):*
> So, the Rust you already write, with contracts. {s1} A mutable reference has two moments, old and final, and a function that hands out a borrow promises where its final value lands. {s2} Loops forget borrows too: after_borrow in an invariant carries the connection. {s3} Traits carry contracts: impls may promise more, never demand more, and generic callers see only the trait's. {s4} Functions as values carry contracts: call_requires for what f accepts, call_ensures for what comes back. {s5} Some Rust gets past the borrow checker only with unsafe: raw pointers, shared memory, threads. There, the proof must track who owns what. {s6} A caller sees only the contract it can name. So name it.

*Animation, slide S13-1 · Recap*
- **Callbacks, relit one by one.** On the right, small and dim, four pictures from earlier sit in a column (*callbacks*): the envelope wired into `final(pair)` (S0.2), the loop wall with its gland (S4.3), the `Compressor` card (S6.1), the blank card with its two slots filled (S10.2). On the left, four recap lines build, each with its colour chip.
- On `{s1}` line 1 builds; on "lands" (12.0 s) the envelope picture relights and its route turns gold. On `{s2}` line 2; on "connection" (17.7 s) the wire threads through the gland. On `{s3}` line 3; on "trait's" (25.8 s) the card's row lights. On `{s4}` line 4; on "back" (34.2 s) both slots of the blank card light.
- On `{s5}` the four pictures dim. On "unsafe" (37.8 s) the word `unsafe` appears in orange below the recap, and "pointers" (39.2 s), "memory" (40.3 s) and "threads" (41.0 s) appear beside it as three plain words. On "owns" (43.8 s) a one-line caption: *there, the proof must track who owns what.* No "next", no promise.
- On `{s6}` everything clears to the end card: **The Rust You Already Write**, and under it, on "name" (47.3 s), *A caller sees only the contract it can name.* On "it" (48.7 s) the blank contract card from S0.2's title settles behind it, now filled.

---

## Appendix A: Facts and corrections

All checks: `/private/tmp/claude-502/s/940143441927/scratchpad/vg/check/part5/` (76 `.rs` files with their `.out`; `run.sh` runs them), Verus 0.2026.12.05.6b7d896. File names in the beats refer to these. The file names printed in `-->` lines on screen are shortened (for example `add_1.rs`); the line and column numbers are the real ones.

1. **Output conventions.** No `note: verifying root module`. The results line is printed `verification results:: N verified, M errors` (double colon) and is shown as printed; `error: aborting due to N previous error(s)` is cut. Borrow errors and syntax-level errors (`E0502`, the `old`/`final` error, the impl `requires` error, the `FnMut` capture error) have no results line.
2. **S0.1 with no contract** (`01c`): `assertion failed` under `p == (100, 20)`, `2 verified, 1 errors`. With the contract (`01`): `3 verified, 0 errors`.
3. **`===` vs `==`.** The source writes `p === (100, 20)` and uses `===` in `pair_split`'s test and `example_pattern`; `==` verifies as well (`01d`, `03`). The screen uses `==` throughout.
4. **Plain `*x` in `ensures`** (`04b`): the message offers `old` *or* `final`; the source's aside says "requires … writing `old(x)`", which is narrower. The screen shows the real message and cuts its `help:` URL line.
5. **`final` mid-body** (`05b`, the video's own check): `assert(*final(a) == 2)` before the last write fails with `assertion failed`.
6. **Without the second `ensures` line** (`01b`): `assertion failed` under `p == (100, 20)`, `2 verified, 1 errors`. `pair_split`'s empty `requires` line is accepted (`06b`) and dropped on screen.
7. **E0502** (`07`) is shown as printed, minus the source's `// ??? Will this pass?` comment and rustc's `For more information about this error, try \`rustc --explain E0502\`.` line. It has no results line.
8. **`after_borrow`** (`07b`, `07c`): only the first `after_borrow(x) == 20` (before the write) fails.
9. **Pause 1** (`08`, `08b`, `08c`): as in the pause-beat note above.
10. **`has_resolved`** (`09`): two `assertion failed` (before and between the writes), behind a `not all errors may have been reported` note; the third and `x == 30` pass; `0 verified, 1 errors`. Without the asserts (`09b`), `x == 30` verifies on its own: "usually this all happens without you".
11. **`build_zero_list`** (`10b`, `10c`, `10d`): both the `*cur == List::Nil` row and the `after_borrow` row are needed. The source's unannotated first version fails with `loop must have a \`decreases\` clause`; it is not shown. A caller proving `build_zero_list(2)`'s exact result needs `reveal_with_fuel(append_zeros, 3)` (`10e`); not mentioned.
12. **Traits** (`11`, `11b`, `11c`, `11d`, `11f`): `Doubler` is the video's own impl (returns `input * 2` for `input < 100`); its failure points at the trait's `output <= input`, `1 verified, 1 errors`. Pause 2 as above. `Bounded::clamp` / `Saturate` verify (`11`) and appear only as one caption.
13. **`Distance`** (`12`, `12b`): the empty proof body verifies, as the source says. The lopsided version reports the symmetry and zero rows behind a `not all errors may have been reported` note, so the triangle row is shown amber "?", not red or green.
14. **`View`** (`13`, `13b`, `13c`): a client in another module proves `s@ == seq![7u64, 9]` and `!s.is_empty()` with a closed `view`. The screen writes `seq![7, 9]` in the readout picture and `seq![7u64, 9]` in code.
15. **`default_ensures`** (`14`, `14b`, `14c`, `14d`): confirms the source; `default_ensures` without a default body is rejected (``error: `default_ensures` not allowed here``), not shown.
16. **Iterator (error in the source).** The printed `IteratorSpecImpl` calls `self.elts_remaining()` in `produces`, which isn't on the page: as printed (`15b`), `error[E0599]: no method named \`elts_remaining\` …`. The screen uses `Seq::new((self.j - self.i) as nat, |_i: int| true)` (`15c`: `24 verified, 0 errors`). The infinite iterator's constructor step shows no code in the source; `IterCtr::new()` comes from the full example file (`15`: `27 verified, 0 errors`).
17. **The library's postcondition** (`15d`): the `failed this postcondition` note points into `vstd/std_specs/iter.rs:91:14`, the `-->` line to `vstd/std_specs/iter.rs:79:12`. **Missing `decrease is Some`** (`16b`): `invariant not satisfied before loop` under `vec_iter(v)` and under `vec_iter(v).rev()`, `7 verified, 2 errors`; within the iterator's own module the row isn't needed (`15e`), which is why the voice says "in another module".
18. **Not reproduced, so not said:** the source's claim that without `peek_back` Verus won't know what a reversed iterator produces. With `DoubleEndedIteratorSpecImpl` removed (`16c`), the reversing client still verifies. The video only says the iterator runs both ways.
19. **Function values** (`18`–`18g`, `19`–`19e`, `20`–`20d`): pause 3 as above. `vec_map` as printed has no `decreases` on its `while` loop (`19`: `loop must have a \`decreases\` clause`); the screen version adds `decreases v.len() - j` and `#![auto]` on the two `call_requires` `forall`s (`19e`: clean, `8 verified, 0 errors`). On the `call_ensures` trap (`18f`, `18g`): a caller *can* establish `call_ensures(double, (50,), 100)`, because `double`'s `ensures` pins its result; the sure failure is on the callee's side, which is what the voice says. The `add_k` closure is the video's own example (`19e`). Closures: `20` overflow, `20c` an opaque closure, `20d` direct call with 200, `20b` the `FnMut` capture message, all as quoted in the beats. Strings: `21`, `21b`, `21c`/`21d` (both literals must be revealed to relate a slice), `21e` (`get_char(0)` without a reveal: `precondition not satisfied` pointing into `vstd/string.rs`), `21f` (`"hello"@ != "world"@` verifies without a reveal). The source's `String::from_str(("ABC"))` has a stray pair of parentheses; harmless, not shown.
20. **Illustrations, labelled on screen:** the flannel ground and the borrow-checker tick (S0-1); the address label and delivery route (S0-2); the travel case (S1-1); the lifetime tags and their tray (S2-1); the gradient bar's *entry*/*end* labels and the wandering `*x` marker (S2-2); the flip counter, the photo and the hand cursor (S2-3); the patch bay and the plate over slot 1 (S3-1); the shelf, the pen cap and the bead (S3-2); the film-strip splice (S3-3); the pigeonhole, the delivery round, the *out for delivery* card and the ghost (S4-1); the lap arrow (S4-2); the gland (S4-3); the flood and the chain links (S4-4); clay and stone (S5-1); the beams and the plate (S5-2); the pad of pre-printed postcards (S6-1); the pipe, the gate and the tripwire (S6-2); the roster (S6-3); the type silhouettes (S6-4); the form, the three post offices on a road and the distance chart (S7-1); the counter, its screen, hatch, forms and receipts (S7-2); the staple (S8-1); the file tabs and the opt-in switch (S9-1); the starting gate (S9-2); the dial and the length guesses (S9-3); the cartridge and slot (S10-1); the fan of functions and the slip (S10-2); the ray fan and its example values (S10-3); the gates over the cells (S10-4); the unfolding paper and the overflow bar (S11-1); the frost edge and the *const* tag (S11-2); the wrap, the ruler and the tape strips (S12-1).

## Appendix B: Pronunciation (as recorded)

The narration was recorded from `part5/narration/main/FNN.txt`, made from `frames.js` `vo` by `part5/tools/gen-narr.mjs` (`SPOKEN`). These are the spoken forms in the final audio; they are a record, not a to-do.

| Written | Spoken (recorded) |
|---|---|
| `get_mut_fst` | "get mut first" |
| `higher_order_fn` | "higher order F-N" |
| `add_1` | "add one" |
| `a_ref`, `*a`, `old(a)`, the variable `a` | "A ref", "star A", "old of A", "A" (capital, so it is not read as the article) |
| `Fn`, `FnMut`, `FnOnce` | "F-N", "F-N-mut", "F-N-once" |
| `HashMap`, `HashSet` | "hash map", "hash set" |
| `PartialEq` | "partial-E-Q" |
| `impl` | "imple" (in "that imple's contract", "imples may promise more") |
| `(50,)` | "fifty followed by a comma" |
| `u8`, `u64` | "u-eight", "u-sixty-four" |
| `==>` | "implies" (the narration says "an implication") |
| identifiers with underscores (`pair_split`, `vec_index_mut`, `after_borrow`, `has_resolved`, `call_requires`, `call_ensures`, `vec_map`, `all_positive`, `add_k`, `get_char`, `default_ensures`, `build_zero_list`, `compress_generic`, `next_back`) | underscores read as spaces: "pair split", "after borrow", "has resolved", "call requires", … |
| `HalfCompressor`, `DefaultReducer`, `ThirdReducer` | as one word each |
| `x@` | "written with an at sign" (never spelled) |
| `vstd`, `Seq`, `Z3`, `SMT` | in the kit's list ("V-S-T-D", "Seek", "Z-three", "S-M-T"); none is spoken in this video |

## Appendix C: Build plan (Remotion)

- **Project.** `products/verified-rust/part5/video/`, copied from `products/sketches-are-cheap/video/`: `src/kit.tsx`, `src/chrome.tsx`, `src/lib.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `index.ts`, and `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`. Not copied or not run: `tools/tts.mjs`, `tools/stt.mjs`, `tools/timing.mjs`, `src/script/`. A new `src/motifs.tsx` holds this video's recurring elements (envelope with open/seal states and gold wires, contract card, mode-gutter code panel, loop wall with optional gland, countdown ring) and the series palette.
- **Audio.** `public/audio/F01.mp3` … `F33.mp3`, copied unchanged from `part5/deck/audio/`.
- **Timing, instead of TTS.** A small script (`tools/import-timing.mjs`) reads each `part5/deck/audio/FNN.js` (`global.window = {}; require(…); window.NARR.FNN`) and writes `src/timing.json`: per scene `{ id: "FNN", duration, cues: {s1: …}, words: [{w, s, e}], gaps: [{at, d}] }`, plus a 0.65 s gap after each scene (about 0.35 s of the player's tail and a short advance, no end holds). Total ≈ 1217 s. Scene ids are `F01`…`F33`; a helper `at(word, n)` returns the start of the n-th occurrence of a word in a scene, so each step above is placed by the word or cue it names.
- **Scenes.** `src/scenes/` split by section (S0–S13), one component per frame, each step keyed to the times in this outline. Code panels are generated from the checked files, cut as shown in the beats.
- **Heavy effects.** `flannel` (S0-1), `linear-gradient` (S2-2), `corner-pin` (S3-2), `region-blur` (S6-4), `light-leak` (S9-2), `white-balance` (S11-2), `shrinkwrap` (S12-1), each from `@remotion/effects/<name>`, applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` to the region named, for the seconds named. **Their parameters are unchecked:** the `.d.ts` files list, for example, `flannel` (`amount`, `size`, `softness`, `baseColor`, `stripeColor`), `white-balance` (`temperature`, `tint`), `shrinkwrap` (`amount`, `displacement`, `wrinkleDensity`, …), `light-leak` (`seed`, `hueShift`, `progress`), `linear-gradient` (`start`, `end`, `startColor`, `endColor`); `corner-pin` and `region-blur` take UV coordinates. Try each on a full-size still before building around it; if one fails in our renderer, replace it with plain DOM motion for the same meaning and record it in Appendix D.
- **Order.** `timing.json` → scenes → stills (`tools/stills.mjs`: one still per cue and per quoted word step, plus each scene's end) → review against this outline (each step lands on its word, nothing moves in a gap, nothing in the top-right during a ring, no text at the edges) → full render → `tools/meta.mjs` (chapters from the section list, thumbnail) → viewer entry and `VIDEO_INDEX.md` row.

## Appendix D: Decisions

- **Standalone wording.** On screen: no "Verified Rust", no "video 5 of 9", no end-card series line (the old deck's F02 title band and F33 end card both had one). The recorded voiceover has no series or source wording.
- **Recorded lines worth noting (kept; the voiceover is fixed):**
  - F02 "This video takes the Rust you already write…" refers to this video itself; fine.
  - F03 "Four things to carry in" is a self-contained refresher, not a pointer to another video; fine.
  - F33 `{s5}` "Some Rust gets past the borrow checker only with unsafe: raw pointers, shared memory, threads. There, the proof must track who owns what." This was written as a tease for another video. It is a true statement and names no video, so it stays; on screen it is shown as a plain statement with no "next" or promise. If a stricter rule is wanted later, this is the only line to watch.
- **Changes on screen versus the old deck:**
  - Frosted glass (old F21) becomes a dark post-office counter screen, plain opacity, with a service hatch: frosted glass is another video's signature device. The voiceover's "behind the glass" still fits.
  - Changed for cross-video uniqueness (dedupe pass, 2026-12-09), with replacements drawn from the post office: S4-1 shutter → *out for delivery* pigeonhole; S6-1 carbon copy → pre-printed postcards; S7-1 tape measure → post-office distance chart; S7-2 machine behind smoked glass → counter screen with a service hatch (the screen is still glass, because the recorded voiceover says "behind the glass").
  - The odometer (old outline, F25) becomes a round dial: the odometer is another video's device.
  - The "stamp red or green" of the old deck stays only as a verdict mark; each slide's animation is the device named in Appendix F.
  - Old F22's tick/cross grid stays as a result table, but the slide's device is the stapled rider travelling with the default body.
  - F12's and F29's loop walls are the recurring element; F33 relights earlier pictures as named callbacks.
  - The two plain "sealed" packets at the end of S12-1 are drawn, not shrinkwrapped, so `shrinkwrap` is used once.
  - `DeepView` stays as a one-line caption (S7-2), as in the old deck, though the voice does not say it.
- **Title.** *The Rust You Already Write* (spoken in F02 and F33). Keep.
- **Effects at risk.** If `corner-pin` or `region-blur` misbehaves on HTML-in-canvas, use CSS 3D for the shelf and a plain CSS `filter: blur()` on the caller's panel instead, keeping the same moments.
- **Build deviations (Remotion storyboard, 2026-12-09).**
  - F01's test is shown under its real name, `get_mut_fst_test`, with the real line number (15) in its message.
  - Compiler messages are drawn with a scene-local `Msg` block (motifs.tsx), not the kit's error block, so that real line numbers show in the gutter.
  - The `corner-pin` window on F08 lasts about 2 s. After that, the shelf holds the same tilt with an equivalent CSS perspective. On F24, `light-leak` runs as a masked overlay above the content rather than as a filter on the content.
  - `add_k` (F31) splits its `ensures` onto separate lines so that it fits at 22 px. The tokens are unchanged.
  - F30: the closure card's `requires` half comes back on {s3}, together with the `requires` line in the code (file `20d`). On "card" (23.8 s), the card stops shaking from the 200 hit and settles.
  - F32 adds `literal_eq` as a small second code card on {s4}, with `21`'s results line (`6 verified, 0 errors`).

## Appendix E: Coverage

| Frame | Beat | Old outline (Part 5) | Source pages |
|---|---|---|---|
| F01 | S0.1 Obvious Rust | 5.1 | pp. 202–206 |
| F02 | S0.2 Where the value ends up | 5.1 | pp. 202–206 |
| F03 | S1.1 What to carry in | 5.2 | refresher, none |
| F04 | S2.1 Shared borrows are just values | 5.3 | pp. 198–202 |
| F05 | S2.2 Two moments | 5.3 | pp. 198–202 (function specifications), 214–215 |
| F06 | S2.3 Inside the body | 5.3 | pp. 214–215 |
| F07 | S3.1 The wiring | 5.4 | pp. 202–206 |
| F08 | S3.2 The caller | 5.4 | pp. 202–206 |
| F09 | S3.3 Same pattern, two more shapes | 5.4 | pp. 202–206 (more examples) |
| F10 | S4.1 Not even a ghost may look | 5.5 | pp. 206–211 (specs about borrowed data) |
| F11 | S4.2 Your turn: a loop that runs once (pause 1) | 5.5 | pp. 206–211 (working with loops) |
| F12 | S4.3 Why: the wire stops at the wall | 5.5 | pp. 206–211 (working with loops) |
| F13 | S4.4 When is a borrow done? | 5.5 | pp. 206–211 (`has_resolved`) |
| F14 | S5.1 The list grows downward | 5.6 | pp. 211–213 |
| F15 | S5.2 The invariant, and the exit | 5.6 | pp. 211–213 |
| F16 | S6.1 One card for every impl | 5.7 | pp. 216–218 |
| F17 | S6.2 Add promises, never demands | 5.7 | pp. 216–218 |
| F18 | S6.3 Your turn: same assert, two callers (pause 2) | 5.7 | pp. 216–218 (generic vs concrete) |
| F19 | S6.4 Why: a caller sees what it can name | 5.7 | pp. 216–218 |
| F20 | S7.1 A trait that asks for a proof | 5.8 | pp. 218–220 |
| F21 | S7.2 View | 5.8 | pp. 218–220 |
| F22 | S8.1 default_ensures | 5.9 | pp. 221–222 |
| F23 | S9.1 A trait whose contract is already written | 5.10 | pp. 222–232 (common `vstd` specs; steps 1–2) |
| F24 | S9.2 Describing it | 5.10 | pp. 222–232 (steps 3–4) |
| F25 | S9.3 An iterator that never ends | 5.10 | pp. 222–232 (infinite iterators, soundness, double-ended) |
| F26 | S10.1 Your turn: pass a function (pause 3) | 5.11 | pp. 233–239 |
| F27 | S10.2 Why: a blank card | 5.11 | pp. 233–239 |
| F28 | S10.3 What comes back | 5.11 | pp. 233–239 (an important note) |
| F29 | S10.4 vec_map | 5.11 | pp. 233–239 (`vec_map`) |
| F30 | S11.1 A closure is a function with a contract | 5.12 | pp. 240–241 |
| F31 | S11.2 Capture | 5.12 | pp. 240–241 (closure capturing) |
| F32 | S12.1 Strings | 5.13 | pp. 242–243 |
| F33 | S13.1 Recap | 5.14 | none |

Not covered (as in the old outline's cut list): `example_pattern`; `has_resolved` container axioms beyond one caption; `Bounded`/`Saturate` beyond one caption; `DeepView` beyond one caption; the `obeys_eq_spec`/`obeys_ord_spec` guards and external trait specifications; `produces`, `as_ref`/`unref`, `use_type_invariant`, `ExactSizeIterator`, the prophecy-swapping code in `next`, `Iter42_43`, `DoubleEndedIteratorSpecImpl`/`peek_back`; `FnOnce`/`FnMut` beyond the capture table; `str_view`, `substring_ascii` and the `vstd::string` API.

## Appendix F: Device ledger

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | comfort blanket of flannel pulled off when Verus refuses | `flannel` |
| S0-2 | addressing the sealed envelope with its destination slot | — |
| S1-1 | packing four ideas into a carry-on case | — |
| S2-1 | reference arrows reeling into their values | — |
| S2-2 | the call as a gradient time bar, entry to end | `linear-gradient` |
| S2-3 | split-flap counter beside a pinned photo | — |
| S3-1 | patch-bay cable plugged into the final slot | — |
| S3-2 | contract card pinned onto a shelf; bead down the wire; wire cut | `corner-pin` |
| S3-3 | film-strip splice of the envelope into the view | — |
| S4-1 | pigeonhole emptied *out for delivery*; the ghost handed only the card | — |
| S4-2 | a single drawn lap around the loop (pause) | — |
| S4-3 | cable gland cut through the loop wall | — |
| S4-4 | reachability flood along the path; chain links | — |
| S5-1 | clay nodes hardening into stone, one per lap | — |
| S5-2 | invariant rows as load-bearing beams under the postcondition | — |
| S6-1 | pad of pre-printed postcards: the trait row printed on every impl's card | — |
| S6-2 | token down a pipe hits a hidden tripwire | — |
| S6-3 | roster of impls with one name (pause) | — |
| S6-4 | blurring the caller the generic function can't name | `region-blur` |
| S7-1 | post-office distance chart that must mirror across its diagonal | — |
| S7-2 | post-office counter screen; requests and receipts only through the hatch | — |
| S8-1 | rider stapled to the default body, travelling with it | — |
| S9-1 | error pointer leaves your file; camera pans to the library's | — |
| S9-2 | light leaking in from the future over `remaining()`; starting gate | `light-leak` |
| S9-3 | modular dial; length guesses never contradicted | — |
| S10-1 | function as a cartridge pushed into a slot (pause) | — |
| S10-2 | obligation slip changing hands from callee to caller | — |
| S10-3 | fan of output rays converging on one value | — |
| S10-4 | a gate over every cell of the `Vec` | — |
| S11-1 | inline closure unfolding into a function box | — |
| S11-2 | captured value frozen at capture | `white-balance` |
| S12-1 | literal shrinkwrapped until revealed | `shrinkwrap` |
| S13-1 | callbacks relit beside the recap (named callback) | — |
