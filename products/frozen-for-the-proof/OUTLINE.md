# Frozen for the Proof *(working title)*
### Snapshots in Creusot: `Snapshot<T>` and `snapshot!`, remembering an earlier value, what a snapshot can and can't do, snapshots of borrows, and calling lemmas inside one

*An outline for a presentation of the "Snapshots" section of the Creusot User Guide (`guide/src/snapshots.md`, 152 words, one page). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. The page is a four-item list and one example with elided invariants, so most of this video is filled in from the code:*
- *the type, `creusot-std/src/snapshot.rs` (`Snapshot<T>`, its `Deref`, `Clone`/`Copy`, `new`, `inner`, `Fin`);*
- *the macro, `creusot-std-proc/src/creusot/proof.rs` (`snapshot!` → `Snapshot::from_fn` with a spec closure);*
- *purity, `creusot/src/validate/purity.rs` (snapshot closures are non-prophetic logic);*
- *the representation, `classify_adt` in `creusot/src/backend/ty.rs` (`Snapshot<T>` is `T` in logic);*
- *the real example, `examples/insertion_sort.rs`, and the tests `tests/should_succeed/filter_positive.rs` and `bug/final_borrows.rs` (`write_inner_borrow`).*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation" or "this section". It assumes a viewer who has written a contract and a loop invariant, and recaps `@` and `^` in one line each.
- **Reviewed, not run.** Code on screen is real: `examples/insertion_sort.rs`, `creusot-std`, or the test suite. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; `snapshot!` "snapshot"; `Seq` "seek"; `x@` "the view of x"; `^x` "the final value of x"; `*s` "what s holds".
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`, exactly as written. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one or two slides, 11 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - Polaroids and photographs (Model-Checked Rust 8);
  - camera viewfinders (*Pure and Total*);
  - sealed envelopes;
  - bookmarks.
- **Recurring element** (deliberate): **the amber drop.**
  - A snapshot is drawn as a small drop of amber resin with the remembered value sealed inside, like something kept in amber.
  - The drop is glossy and rounded (`bevelAlpha`, introduced in 2-1). It weighs nothing and sits beside the code, never in the program's memory.
  - Reading a snapshot means holding the drop up to the light (`shine`, 4-1).
- The countdown ring is used for the three pause beats, with the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the six-use group, avoiding the five the guide marks as overused and every effect of the four previous Creusot videos. None is shared with *Every Call Comes Back*.
  - `halftone` (1-1): the starting value fading as the array changes;
  - `bevelAlpha` (2-1): the amber drop;
  - `shine` (4-1): reading the value by holding it to the light;
  - `chromaticAberration` (5-1): program code trying to read a snapshot, the video's fault beat;
  - `whiteNoise` (6-1): a future value that can't be captured.
- Code invented for the video carries *for example*; `examples/insertion_sort.rs`, `creusot-std` and test-suite code carry their file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `video/`, set up from *Seen From Outside* with that video's own pieces replaced.
- **Files:**
  - `src/script.mjs`: the narration, one scene per slide, 11 scenes, S0001–S0601;
  - `src/spoken.mjs`: the voice's forms (Creusot "Creu-zoh", Pearlite "Purl-ite", i32s);
  - `tools/meta.mjs`: maps those back to written forms for the captions;
  - `src/motifs.tsx`: the amber drop, value tiles, the insertion sort's five swaps, and every quoted line, taken verbatim from `examples/insertion_sort.rs`, `creusot-std/src/snapshot.rs`, `creusot-std/src/std/vec.rs`, `tests/should_succeed/filter_positive.rs` and `bug/final_borrows.rs`.
- **Storyboard:** the stills and narration are in `storyboard/index.html`, 52 stills, with seven chapters (Cold open, Making one, Remembering, Reading, What it can't do, Lemmas and small things, Close).
- **Runtime:** about 5:50 estimated from the script, with no audio yet. That is well under the outline's ≈ 9 min. The narration covers every beat, and a few places were filled out from the outline (the three invariants, the two halves of the contract, and what the borrow test proves) rather than padded.

Where the storyboard differs from the animation text above:
- **The amber drop:** `bevelAlpha` is used only in 2-1, where the drop seals. Every other drop is drawn with a CSS gloss in the same colours.
- **1-1:**
  - the starting array is drawn faintly above the live one and breaks up into dots (`halftone`, source colours) from the second swap on, fading as it goes;
  - the five swaps of `[5, 2, 4, 1]` are the real loop's; the element moving right arcs up and the one moving left dips down, so a swapped pair doesn't collide;
  - the code panel shows the real contract with the body elided (`…`), titled *excerpt*.
- **1-2:** the three stops are three small numbered drops labelled *make*, *read* and *can't*.
- **2-1:** the drop sits right of the code line, and the copy of the array arcs into it. The two `creusot-std` doc examples sit beside the *0 bytes* memory bar as two small drops, one holding `1`, the other a line for `|x| x + 1`.
- **3-1:**
  - the loop excerpt is the real outer loop, with the inner `while` loop elided (`…`);
  - the label *original* sits above the drop, and the threads leave from the drop's curved bottom edge, so they don't cross the label;
  - the contract's first line, highlighted, is a separate small panel, with an arrow to the drop.
- **3-2:** the remembered sequence is `[7, 3, 9]`, *for example*. Under the code, the real `Vec::push` contract from `creusot-std/src/std/vec.rs` lights.
- **4-1:** the drop lifts and tilts, and `shine` sweeps across it once. `original@` gets an arrow to a `Seq [5, 2, 4, 1]` chip, with the line *no view for the snapshot itself: @ is a method call, and looks through it like a reference*.
- **5-1:**
  - the dashed arrow runs from the `println!` line to the drop, and `chromaticAberration` then splits the drop's image (the tiles read doubled) and stays split;
  - the two panels are *normal build* and *under Creusot*, next to the real `Deref` impl from `snapshot.rs`, with `#[requires(false)]` highlighted.
- **6-1:**
  - the `^x` drop is a dashed amber outline clipped to an ellipse, with `whiteNoise` over a half-set drop inside; it never hardens;
  - the `^*s` chip is labelled *for example*;
  - the real `write_inner_borrow` test (`should_succeed/bug/final_borrows.rs`) sits underneath, with its `snapshot!` line highlighted.
- **7-1:** the drop holding `lemma(i@, t@)` sits beside the call line. The lemma's `ensures`, in green, slides out under it as a chip, the lemma's own `ensures` line lights in the definition above, and the `proof_assert!` line turns green with a tick.
- **8-1:** three columns:
  - `Clone`, with two identical drops;
  - `new`, with one drop;
  - reassigning (*for example*), where the old drop shrinks, blurs and fades as the new one forms.
- **9-1:** the recap rows each have a small drop icon. The title card fades in over the dimmed recap, with the drop and the sorted array behind it.

**Video (2026-12-10).** `out/frozen-for-the-proof.mp4`, 5:18, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4, about 4,300 characters, with no redos.
- **Speech-to-text check:** only spelling differences, such as Creusot heard as "Crusoe".
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Snapshots*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 9 min, 11 slides, in 9 sections. |
| **Assumed audience** | A Rust programmer who has written a contract and a loop invariant in Creusot. |
| **Thesis** | Proofs often need to talk about a value as it *was*: the array before sorting, the counter before the loop. A snapshot freezes a logical value at a point in the program, for the proof only. It costs nothing at run time, has no size, and can be read only by specifications. |
| **One-line answer** | `let s = snapshot!(x);` = "remember what `x` is now, for the proof"; read it back as `*s` in specs. |

**Pause beats (3):**
- §3: `let old = snapshot!(v@); v.push(1);`. Can `proof_assert!(v@.len() == old.len() + 1)` be proved?
- §5: can program code read `*s`?
- §6: can you write `snapshot!(^x)`?

---

## Where the page and the code differ

1. **The page's example doesn't match the real one.** `examples/insertion_sort.rs` is the source.
   - The page writes `snapshot!(*array)`; the real code snapshots the borrow itself, `snapshot!(array)`. Both work, through `Deref` (see 3).
   - The page elides two invariants per loop with `...`; the real loops carry three and five.
   - The page defines free functions `permutation_of(s1, s2)` and `is_sorted(s)`, but its code calls `array@.permutation_of(…)` as a method and `sorted(…)` and `sorted_range(…)` as functions. In the real file:
     - `permutation_of` is `Seq`'s own method;
     - `sorted` and `sorted_range` are `#[logic(open)]` functions defined there.
   - The video uses the real file.
2. **"Can be dereferenced in a logic context"**, precisely:
   - `*s` in a spec is the stored value.
   - In program code there is nothing to read. The `Deref` impl exists only when Creusot compiles; it has `#[requires(false)]`, and it panics with "Snapshot values cannot be dereferenced in program". A normal build has no `Deref` at all.
3. **"Whose model is the model of `T`."** There is no `View` impl for `Snapshot`. `s@` works because `@` is a method call, and method calls dereference `Snapshot` to `T` (its `Deref`/`DerefLogic`). In logic `Snapshot<T>` is represented as `T` itself.
4. **What goes inside `snapshot!`.** It is Pearlite, read but never run, and non-prophetic: it can't use `^`.

**Additions from the code** (not on the page):
- Snapshots are `Copy`, and creating one doesn't move ownership.
- `Snapshot::new(v)` and `.inner()` exist for logic code (`*s` is preferred).
- A snapshot of a mutable borrow keeps its current *and* final value (`^*s`, via `Fin`).
- `snapshot! { lemma(…) }` is how program code calls a lemma (`filter_positive.rs`).
- `snapshot!` can hold any Pearlite: `snapshot!(|x| x + 1)` is a `Snapshot<Mapping<Int, Int>>` (`creusot-std`'s own example).

---

## 1. Cold open: what did it start as? *[context]*

**From the source:** the insertion sort's contract: `#[ensures(array@.permutation_of((^array)@))] #[ensures(sorted((^array)@))]`.

**What the video says:**
- The sort's contract and its loop.
- "Inside the loop, the invariant has to say: *what's in the array now is a rearrangement of what was there at the start.* But by then the array has changed, and there's no variable holding the start."
- "Code would copy the array. A proof doesn't need a copy. It needs a name for a value."
- Title: *Frozen for the Proof*, subtitle *Snapshots in Creusot*. Three stops: making one · reading one · what it can't do.

*Animation, slide 1-1 · the start fades.*
- `insertion_sort`'s contract and loop on the left. On the right, the array `[5, 2, 4, 1]` as tiles.
- The swaps run, one per beat. With each swap, a ghost copy of the *starting* array, drawn faintly above, breaks up into coarse dots (`halftone`) and fades further, until after a few swaps it's gone.
- Caption on the empty space: *what did it start as?*

*Animation, slide 1-2 · title.*
- The title sets. A single amber drop forms beneath it, holding `[5, 2, 4, 1]`.
- The three stops appear as three small drops: *make · read · can't*.

**Terms introduced:** snapshot.

---

## 2. `Snapshot<T>` and `snapshot!` *[the page's list]*

**From the source:** `Snapshot<T>` is:
- "a zero-sized-type";
- "created with the `snapshot!` macro";
- "whose model is the model of `T`";
- "that can be dereferenced in a logic context".

**From the code:**
- `snapshot.rs`: "The `Snapshot` type contains the logical value of some data, in a purely immutable way. It is zero sized. Creating a snapshot does _not_ move the ownership of a value."
- Examples: `let x: Snapshot<Int> = snapshot!(1);` and `let m: Snapshot<Mapping<Int, Int>> = snapshot!(|x| x + 1);`.

**What the video says:**
- `let original = snapshot!(array);` stores no bytes. It's a label the provers attach to a value.
- Inside the brackets is Pearlite: a logical expression, never executed. So it can be an `Int`, a sequence, even a function.
- It doesn't move or borrow anything: the program keeps using `array` as before.

*Animation, slide 2-1 · sealing the drop.*
- `let original = snapshot!(array);` types in.
- On the line, the array's current value lifts off as a copy and is enclosed in a glossy drop of amber (`bevelAlpha`), which settles beside the code.
- A memory bar labelled *program memory* stays empty: *0 bytes*.
- `snapshot!(1)` and `snapshot!(|x| x + 1)` form two more small drops below, holding `1` and a tiny graph of `x + 1`. *(creusot-std's own examples)*
- The array itself stays where it is, still usable: *nothing moved*.

**Terms introduced:** zero-sized type (in words: "takes no memory").

---

## 3. Remembering the start *[the page's example, from `examples/insertion_sort.rs`]*

**From the code:**
```rust
let original = snapshot!(array); // remember the original value
let n = array.len();
#[invariant(sorted_range(array@, 0, produced.len() + 1))]
#[invariant(array@.len() == n@)]
#[invariant(original@.permutation_of(array@))]
for i in 1..n { … }
```
The inner `while` loop repeats `original@.permutation_of(array@)`.

**What the video says:**
- The snapshot is taken before any swap. Each invariant compares the array *now* with `original`, and each swap keeps it a permutation.
- At the end, `original`'s view is the array as it came in, which is what the contract's `array@` means. The contract's two halves meet the invariants.
- **Pause beat 1:** "`let old = snapshot!(v@); v.push(1);` (*for example*). Can `proof_assert!(v@.len() == old.len() + 1)` be proved?"
  - *Answer:* yes. `old` still holds the sequence from before the push, and `push`'s contract adds one element.

*Animation, slide 3-1 · now against then.*
- The real `examples/insertion_sort.rs` outer loop. The `original@.permutation_of(array@)` invariant highlights.
- Beside it, the amber drop holding `[5, 2, 4, 1]` and the live array.
- As swaps happen, thin threads connect each tile in the drop to the same value in the live array. The threads cross and rearrange, but every tile keeps exactly one thread: *a permutation*.
- At the end, the contract's `array@` lights and points at the drop: *the same value*.

*Animation, slide 3-2 · pause.*
- `let old = snapshot!(v@); v.push(1);` and `proof_assert!(v@.len() == old.len() + 1)` (*for example*). The countdown ring runs, and nothing moves.
- On the answer, a drop holding a three-element sequence sits beside a live vector that grows to four. The `proof_assert!` turns green, and `push`'s contract lights in small type.

**Terms introduced:** none new.

---

## 4. Reading a snapshot *[the page: "dereferenced in a logic context"]*

**From the code:**
- `DerefLogic`: `*s` is the stored value; `Snapshot::inner` is the same thing ("you should instead use the dereference operator").
- `s@` works by method-call dereferencing; there is no `View` for `Snapshot`.
- In logic, `Snapshot<T>` *is* `T`.

**What the video says:**
- In a spec, `*s` is the remembered value.
- `s@` gives that value's view directly, because `@` looks through the snapshot like a method call looks through a reference.
- Nothing is copied: to the provers, a snapshot is just its value with a name.

*Animation, slide 4-1 · holding it to the light.*
- In a spec, `*original` is written. The amber drop lifts and turns, and a sweep of light passes across it (`shine`), making the value inside readable.
- `original@` is written next. The same light passes through, and the sequence's view appears beside the drop: *`@` looks through the snapshot like a method call through a reference*.
- A small note: *to the provers, a snapshot is just its value*.

**Terms introduced:** none new.

---

## 5. Not for program code *[filled in from `snapshot.rs`]*

**From the code:**
- `impl Deref for Snapshot<T>` exists only under `cfg(creusot)`, with `#[requires(false)]` and the body `panic!("Snapshot values cannot be dereferenced in program")`.

**What the video says:**
- **Pause beat 2:** "Can ordinary code read `*s`, say to print it?"
  - *Answer:* it can't. In a normal build there is no value to read, so the program doesn't compile. Under Creusot the call has the precondition `false`, which no caller can meet.
- That's what makes snapshots free: nothing in the running program depends on them.

*Animation, slide 5-1 · code can't open it.*
- **Pause beat 2:** a line of program code, `println!("{:?}", *original);`, appears beside the drop. The countdown ring runs, and nothing moves.
- On the answer, the code reaches for the drop, and the image of the drop splits into colour fringes (`chromaticAberration`): there's nothing there to read.
- Two small panels:
  - *normal build:* no `Deref`, doesn't compile;
  - *under Creusot:* `#[requires(false)]`, with the real panic text `"Snapshot values cannot be dereferenced in program"` in small type. *(snapshot.rs)*

**Terms introduced:** none new.

---

## 6. No looking ahead *[filled in from `purity.rs`]*

**From the code:**
- `snapshot!`'s closure is a non-prophetic logic context (`LocalPurity::of_def_id`: `logic(!is_snapshot_closure)`), so `^` and prophetic functions can't be used inside it.
- But a snapshot *of* a borrow keeps the borrow's final value. `Fin for Snapshot` makes `^*s` usable in a prophetic context, and `should_succeed/bug/final_borrows.rs` (`write_inner_borrow`) takes `let snap = snapshot!(&mut **x);` and later proves `proof_assert!(r == *snap);`.

**What the video says:**
- **Pause beat 3:** "Can you write `snapshot!(^x)`?"
  - *Answer:* it isn't allowed. A snapshot captures what is known *now*, and `x`'s final value isn't known until the borrow ends.
- But you can snapshot the borrow itself, `snapshot!(x)`. Later, a contract or assertion can ask for that borrow's final value, `^*s`, once it's legitimate to talk about the future.

*Animation, slide 6-1 · the future won't set.*
- **Pause beat 3:** `snapshot!(^x)` with an empty drop forming around it. The countdown ring runs, and nothing moves.
- On the answer, the drop tries to set around `^x`, but the inside is only static (`whiteNoise`) and the drop never hardens. Rose caption: *not known yet*.
- Beside it, `snapshot!(x)`, the borrow itself, sets cleanly. A later contract line reads `^*s` from it, with the caption *asked later, when the future may be named*.

**Terms introduced:** none new (recap of the final value `^`).

---

## 7. Snapshots as a way to call lemmas *[filled in from the tests]*

**From the code:** `filter_positive.rs`: `snapshot! { lemma_num_of_pos_strictly_increasing(i@, t@) };` followed by `proof_assert!`.

**What the video says:**
- Program code can't call a logic function, but it can put one inside a snapshot. Calling a lemma there makes its contract available to the next proof step, at no run-time cost.
- The real two lines on screen.

*Animation, slide 7-1 · a lemma in amber.*
- The real two lines from `filter_positive.rs`: `snapshot! { lemma_num_of_pos_strictly_increasing(i@, t@) };` and the next `proof_assert!`.
- The lemma's call forms inside an amber drop beside the first line. Its `ensures` slides out of the drop to the `proof_assert!`, which turns green.
- Caption: *a lemma, called where code can't*.

**Terms introduced:** lemma (one line: "a logic function used for its contract").

---

## 8. Small conveniences *[filled in from `snapshot.rs`]*

**From the code:**
- `Clone`/`Copy`: `#[ensures(result == *self)]`.
- `Snapshot::new(value)` in logic code.
- A snapshot variable can be reassigned, `s = snapshot!(…)`, to remember a newer value.

**What the video says:**
- Snapshots copy freely, and a copy remembers the same value.
- Logic code builds one with `Snapshot::new`.
- Reassigning the variable moves the bookmark: the old value is simply forgotten.

*Animation, slide 8-1 · small conveniences.*
- **`Copy`:** a drop is copied, and both drops hold the same value, with `#[ensures(result == *self)]` in small type.
- **`Snapshot::new`:** a logic function makes a drop directly.
- **Reassigning:** `s = snapshot!(…)` replaces the drop on the shelf with a new one. The old drop dissolves, *forgotten*.

**Terms introduced:** none.

---

## 9. Outro *[recap]*

**What the video says:**
- Recap card:
  - **make:** `snapshot!(expr)`, Pearlite, no size, no move;
  - **read:** `*s` or `s@`, in specs only;
  - **can't:** read it in code, or use `^` inside it;
  - **also:** call lemmas.
- "A snapshot is a bookmark in the proof: it remembers a value so the invariants can talk about the past."
- Title card.

*Animation, slide 9-1 · the shelf.*
- The recap card fills in, four rows, each with a small drop icon.
- The drop from 1-2, still holding `[5, 2, 4, 1]`, sits beside the sorted `[1, 2, 4, 5]`.
- The title card fades in.

---

## Corrections and additions

1. The page's insertion sort doesn't match its real source:
   - it snapshots `*array`, where the source snapshots `array`;
   - it elides the invariants;
   - its free functions `permutation_of` and `is_sorted` don't match the calls in its code.

   The video uses `examples/insertion_sort.rs`.
2. Program code can't read a snapshot: a normal build has no `Deref`, and under Creusot it requires `false`.
3. There is no `View` for `Snapshot`; `s@` works by dereferencing. In logic `Snapshot<T>` is `T`.
4. `snapshot!` holds non-prophetic Pearlite: no `^` inside.
5. *(Additions.)*
   - Snapshots are `Copy` and don't move ownership.
   - `Snapshot::new` and `inner` exist.
   - A snapshot of a borrow keeps its final value.
   - Snapshots are how code calls lemmas.

## Open decisions

- **The title.** Alternatives: *A Bookmark in the Proof*; *As It Was*.
- **The full invariants (§3).** Whether to show all five of the inner loop's invariants, or only `original@.permutation_of(array@)` with the rest dimmed.
- **§8.** Whether to keep it, or fold its three facts into §2.
- **A pointer to ghost code (`Ghost<T>`).** The next section covers it. Since each video stands alone, the plan is to leave it out.
