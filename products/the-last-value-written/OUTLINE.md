# The Last Value Written *(working title)*
### How Creusot represents Rust types in logic: scalars, slices, shared references and boxes, structs and enums, and mutable borrows as prophecies

*An outline for a presentation of the "Representation of types" section of the Creusot User Guide, with its two sub-pages, "Most types" and "Mutable borrows" (`guide/src/representation_of_types*.md`, 744 words). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the pages, it draws on:*
- *the type translation, `translate_ty` and `classify_adt` in `creusot/src/backend/ty.rs`;*
- *the prelude, `prelude-generator/prelude.coma`, `slice.in.coma` and `int.in.coma`;*
- *borrow resolution: `creusot-std/src/resolve.rs`, `creusot/src/backend/resolve.rs` and the liveness analysis in `creusot/src/analysis/liveness_no_drop.rs`;*
- *final reborrows: `creusot/src/analysis/not_final_places.rs`, `inherit_id` in `creusot/src/backend/projections.rs`, and the borrow statement in `creusot/src/backend/program.rs`;*
- *the tests `tests/should_succeed/bug/final_borrows.rs`, `tests/should_fail/final_borrows.rs` and `tests/should_fail/bug/869.rs`, with the saved proofs in `tests/why3find.proofs/`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "the next page". It assumes a viewer who has written a first Creusot contract (`requires`, `ensures`, `@`, `cargo creusot`) and recaps that in one line.
- **Reviewed, not run.** Code on screen is real: from the pages, the prelude or the test suite. Where a test is the source, its saved proof in `why3find.proofs` is what says it passes. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; Why3 "why three"; Coma "coma"; `Seq` "seek"; `*x` "the current value of x"; `^x` "the final value of x"; `x@` "the view of x"; `&mut` "a mutable borrow".
- **Mono rules carry over:** ⇒ never ⟹; 1/2 never ½. In code, implication is `==>`, exactly as written.


**Animation (added 2026-12-10).** Each section is one to three slides, 25 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - the sealed envelope for a final value (Verified Rust 6 to 8);
  - the odometer for wrap-around;
  - Polaroids, the plinth and crates (Model-Checked Rust 8);
  - acetate sheets and stamp flips (Model-Checked Rust 7);
  - claim tickets and the staircase (*A Frame for Every Call*).
- **Recurring elements** (deliberate):
  - **the stand-in ledger.** A two-column chart, *Rust | in logic*, sits small at the right edge. It gains one row each time a type's stand-in is settled (§3 to §8) and becomes the outro's table.
  - **the face-down card.** A mutable borrow is drawn as its value (a plain tile) beside a face-down card, the final value, with a crescent pattern on its back. The card turns face-up when the borrow is resolved. It first appears in 7-2 and is used through §11.
  - **the fingerprint.** From §9 on, each borrow carries a small thumbprint, drawn with `rings` masked to an oval: its id.
  - the countdown ring for the three pause beats, and the role colours of the series: Rust code in the usual syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the least-used end of the ledger. None is shared with *Written, Never Run*.
  - `lightTrail` (1-1): the write travelling back to `a`;
  - `scale` (3-1): a bounded `u32` stretched into an unbounded `Int`;
  - `wave` (5-2): a `Cell`'s contents changing behind a shared reference;
  - `flannel` (6-2): hidden fields covered by cloth;
  - `starburst` (8-2): the moment a borrow is resolved;
  - `rings` (9-1): the fingerprint;
  - `xyTranslate` (10-1): the fingerprint passing to a final reborrow;
  - `lightLeak` (11-1): the future leaking through a comparison;
  - `skew` (11-1): the logic bent by a contradiction.
- Code invented for the video carries *for example*; test-suite code carries its file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `video/`, set up from Model-Checked Rust 8 with the Kani pieces removed.
- **Files:**
  - the narration is in `src/script.mjs`, one scene per slide (S0001–S0501);
  - the voice's forms are in `src/spoken.mjs`: Creusot "Creu-zoh", Why3, `Seq` "seek", the integer and float types;
  - `src/base.tsx` holds the code panel and helpers;
  - `src/motifs.tsx` holds the stand-in ledger, the face-down card, the fingerprint, the borrow pair and all the code on screen.
- **Storyboard:** `storyboard/index.html` has 25 scenes in six chapters (Cold open, Every type a stand-in, Shared, boxed and structs, Mutable borrows, Ids, Close) and 102 stills.
- **Runtime:** 10:45 estimated from the script, with no audio yet. That is shorter than the ≈ 14 min planned, because the narration came out at about 8,400 characters.

Where the storyboard differs from the animation text below:
- **1-1:** the release notes' `incr` precondition reads `x < 1000u32`. The card writes it on the value, `*x < 1000u32`, and labels the code *for example*. The trail behind the travelling `6` is subtle.
- **2-1:** the four blocks drop one at a time; `&mut T` stops on the line with a rose outline and the note *not so easily*.
- **3-1:** `x@ : the unbounded integer` is a label under the rail, not a ledger row. The ledger's first row is `u32 → same type, same range`. The rail is stretched with `scale`, horizontal only, about 3.4 times, and is cut at the ledger's edge.
- **3-2:** the ledger's first row widens to `bool, u32, char, f64`, rather than adding a second row, so the closing table has five rows.
- **4-1:** the clearance bar is drawn as an upright striped post.
- **5-2:** `wave` ripples the `Cell`'s number, which changes from `7` to a rose `8`.
- **6-2:** the struct is invented, `pub struct Store` with three private fields, and labelled *for example*. The cloth is a cover growing down over the fields, coloured by `flannel`.
- **8-2:** the `starburst` is masked to a soft circle behind the card. The cold-open payoff is a three-line card (`^x == *x + 1u32`, final = 6, `a == 6u32`) with a tick.
- **8-3:** the borrow's current value shows `5` until the answer.
- **From §9 on, the ledger is hidden:** it gains its `id` column in 9-1, then makes way for code.
- **Every fingerprint is drawn with `rings`,** as the recurring element, not only in 9-1. Prints differ by the whorl's centre and line width.
- **9-2:** the identity function is the test suite's `reborrow_id` (parameter `r`), and the narration says `r`.
- **10-1:** `xyTranslate` carries the print from `x`'s pair to `y`'s, and `x`'s pair fades. The field and index reborrows are smaller pairs whose prints carry `·0` and `·12`.
- **10-2:** the flashing lines are fixed red highlights.
- **11-1:**
  - the paradox code is the whole test without its comments;
  - `lightLeak` is masked to a soft glow behind `evil`'s face-down card, growing during step 2 and retracting as step 3's write lands;
  - `skew` tilts the whole frame, code included (x −9°, y 2.5°).
- **11-2:** the frame starts tilted and straightens on its first cue.
- **12-1:** the ledger grows from the right edge to the centre. The `&mut T` row shows a tile, a card and a print, and the card starts face-down and turns up. The title is set over the dimmed table.

**Video (2026-12-10).** `out/the-last-value-written.mp4`, 10:08, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4: about 8,000 characters, plus about 480 to redo S0405.
- **The S0405 fix:** the answer "No." came out as "Number" twice, so the line now reads "It isn't provable."
- **Speech-to-text check:** otherwise only spelling differences. Creusot is heard as "Crusoe", which was accepted for the earlier videos; numbers come out as digits.
- **Full-size frame check:** every cue and scene end at the voiced timing; two fixes before the final render: S0302's caption wrapping onto *the prophecy*, and S0405's test-file label sitting inside the code panel.
- **Player and viewer:** it plays from `deck/` (chapters, captions, thumbnail) and is in the viewer's Creusot category as *Representation of Types*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14 min, 25 slides, in 12 sections. |
| **Assumed audience** | A Rust programmer who has proved a first function with Creusot. |
| **Thesis** | A prover has no memory, no pointers and no machine integers. So every Rust type needs a stand-in in logic. Most stand-ins are simple: a `u32` is a bounded number, a slice is a sequence, and a shared reference or a `Box` is just the value it points at. A mutable borrow is the exception. Creusot models it as its current value plus a *prophecy*, the last value that will ever be written through it, plus an *id* that keeps that prophecy from being abused. |
| **One-line answer** | `&mut T` = (current, final, id): the final value is guessed when the borrow is made and pinned down when the borrow is last used. |

**Pause beats (3):**
- §5: which of `&u32`, `Box<u32>` and `&mut u32` reaches the logic as something other than a plain `u32`?
- §8: `let r = &mut a; *r = 7; *r = 9;` What is `^r`, and when does Creusot learn it?
- §10: reborrow `bor` as `b1`, then reborrow `bor` again. Is `b1 == bor` provable?

---

## Where the pages and the code differ

1. **The target language.** The overview says Creusot "translates Rust code to Why3". It emits Coma, Why3's intermediate language, which Why3 turns into proof goals. The video says "Coma, which Why3 reads".
2. **"A scalar type is itself."** A scalar's stand-in has the same name and range, but it isn't a mathematical number. `u32` becomes the prelude's `UInt32.t`, a range type `< range 0 4294967295 >`. `x@` turns it into an unbounded `Int`. `char` becomes its own type with `to_int` and `of_int`; `f32` and `f64` become IEEE float types.
3. **"`[T]` is `Seq<T>`."** In the prelude a slice is a record holding a `seq`, with the invariant that its length fits a `usize`, and arrays use the same type. Its view, `v@`, is the plain `Seq<T>`.
4. **Interior mutability.** The page says it "is handled by defining a special model for e.g. `Cell<T>`". In `creusot-std`, `std`'s `Cell` gets no specification. What exists is two wrappers:
   - `PredCell<T>`, whose contents are described by a predicate you choose;
   - `PCell<T>`, which is read and written through a ghost permission.
5. **When a borrow is resolved.** The page says the assumption `current == prophecy` is added "when dropping the borrow". The code inserts it once the borrow is no longer live: after its last use, found by a liveness analysis that ignores `drop`.
6. **The slice-index example is out of date.** The page marks `proof_assert!(borrow_0 == &mut borrow[0])` as unprovable, "an indirection based on a runtime value". The code does track reborrows through an index: it derives the id from the old id and the index value (`inherit_id(id, i)`). The test suite proves `#[ensures(result == &mut v[12])]` for a slice (`index_mut_slice`, saved proof). The video shows the test's version and doesn't use the page's example.
7. **Ids derived from fields and indices.** The page says a field reborrow's id is "deterministically derived from the old". The code derives it from the old id and the field number, or the index value.

**Additions from the code** (not on the pages):
- `NonZero<T>` and `Snapshot<T>` are represented as `T`; unit structs and `()` as unit; raw pointers as an opaque `ptr`.
- A struct whose fields are all private from where it's used becomes an opaque type there.
- Lending `&mut a` immediately gives `a` the borrow's final value.
- Comparing two borrows compares all three fields.

---

## 1. Cold open: where did the write go? *[context; example for the video]*

**From the source:** none.

**From the code:** `creusot-std`'s release notes (`CHANGELOG.md`) use the increment example: `#[requires(x < 1000u32)] #[ensures(^x == *x + 1u32)] fn incr(x: &mut u32) { *x += 1 }`.

**What the video says:**
- Show `incr` with its contract, then a caller, labelled *for example*: `let mut a = 5u32; incr(&mut a); proof_assert!(a == 6u32);`.
- "This proves. But the prover works in pure logic. There's no memory, no addresses, nothing you can point at. So how did a write through a pointer reach `a`?"
- "Answering that means deciding what every Rust type *is*, once it's in logic. Most answers are short. One of them is the reason this video exists."
- Title: *The Last Value Written*, subtitle *How Creusot sees your types*. Four stops: simple types · shared and boxed · structs and enums · mutable borrows.

*Animation, slide 1-1 · the write that travels.*
- `incr` and its contract type in on the left; the caller types in below.
- On "this proves", a green tick lands by `proof_assert!`.
- On "how did a write through a pointer reach `a`", the `6` lifts off `*x += 1` and travels back along the call to the `a` in the caller, leaving a `lightTrail` streak that fades.
- The streak is the question; nothing else moves.

*Animation, slide 1-2 · title.*
- The code dims to 20 %.
- The title sets in two lines; the four stops appear beneath as four small type badges: `u32`, `&T`, `struct`, `&mut T`.
- The last badge is slightly larger, and stays lit when the others dim.

**Terms introduced:** none yet.

---

## 2. Every type needs a stand-in *[overview page]*

**From the source:** "Creusot translates Rust code to Why3. But Rust types don't always exist in Why3, and would not have the same semantics: thus we need to map each Rust type to a Why3 type."

**From the code:** `translate_ty` (`backend/ty.rs`) is one `match` over Rust's type kinds, each arm naming a logical type.

**What the video says:**
- One-line recap: Creusot turns your function and its contract into Coma, which Why3 reads and turns into goals for automatic provers.
- Why3's logic has mathematical integers, booleans, sequences, records and sum types. It has no `u32` with a maximum, no references, and no heap.
- So each Rust type gets a stand-in. The rest of the video goes through them, simplest first.

*Animation, slide 2-1 · chalk outlines.*
- A horizontal line divides the frame: *Rust* above, *logic* below, the lower half a dark slate.
- Four solid type blocks sit above the line: `u32`, `[T]`, `&T`, `&mut T`.
- On "each type gets a stand-in", they drop through the line one at a time, and each lands below as a white chalk outline of its own shape, with its name chalked inside.
- The `&mut T` block stops on the line, half through, with no outline drawn yet.
- The stand-in ledger slides in at the right edge, empty.

**Terms introduced:** stand-in (the video's word for "Why3 type"); Coma, named once.

---

## 3. Numbers, booleans and characters *[Most types: scalars]*

**From the source:** "The interpretation for a scalar type (`i32`, `bool`, `f64`, ...) is itself."

**From the code:**
- `Bool ⇒ bool`.
- `Int`/`Uint ⇒` the prelude's `Int32.t`, `UInt32.t` and so on. `usize` is normalised to the target's width (`uty_to_prelude`).
- `Char ⇒ Char.t`, with `to_int` and `of_int`.
- `Float ⇒ Float32.t` / `Float64.t`.
- `int.in.coma`: `type t = < range 0 $max_unsigned_value$ >`, with `t'int` mapping a value to its mathematical integer.

**What the video says:**
- `bool` is a logical boolean.
- `u32` stays a `u32`: a number between 0 and 4,294,967,295, not an unbounded integer. Its view, `x@`, is the unbounded `Int`, which is why contracts so often write `@`.
- `char` is its own type with a code-point number; `f32` and `f64` are IEEE floats.
- "Itself", then, means: same name, same range, same behaviour.

*Animation, slide 3-1 · buffer stops.*
- A rail runs across the frame with railway buffer stops at both ends, labelled `0` and `4,294,967,295`: *`u32`*. A small marker rides on it.
- On "its view, `x@`, is the unbounded `Int`", the buffer stops unbolt and fall away, and the rail stretches past both screen edges (`scale`, horizontal only), relabelled `Int`.
- The ledger gains `u32 → u32 (same range)` and `x@ → Int`.

*Animation, slide 3-2 · the other scalars.*
- Three tags hang in a row:
  - `bool` → `true` / `false`;
  - `char` → `'A'` with its code point, `65`, beneath;
  - `f64` → a 64-cell bit strip in three colour bands (sign, exponent, fraction), labelled *IEEE*.
- Each tag swings in on its cue. The ledger gains `bool, char, f64 → same type`.

**Terms introduced:** `Int` (mathematical integer), view `@` (recap).

---

## 4. Slices, arrays and vectors *[Most types: `[T]`]*

**From the source:** "The interpretation of `[T]` is `Seq<T>`, the type of sequences."

**From the code:**
- `Slice(ty) ⇒ Slice.slice ty`, `Array(ty, _) ⇒ Slice.array ty` (the same type).
- `slice.in.coma`: `type slice 'a = { elts : seq 'a } invariant { UInt64.in_bounds (Seq.length elts) }`, `function view (s : slice 'a) : seq 'a = s.elts`.
- `Vec<T>`: `creusot-std`'s `impl View for Vec<T, A> { type ViewTy = Seq<T>; … }`.
- `str ⇒ string`.

**What the video says:**
- A slice is a sequence of its elements, plus one fact: its length fits in a `usize`. An array is the same thing.
- `v@` is the plain sequence, which is what contracts index: `v@[i]`, `v@.len()`.
- A `Vec` is a library struct, so it gets no special type, but its view is also a `Seq<T>`, which is why vector specs look like slice specs.

*Animation, slide 4-1 · the clearance bar.*
- Elements of a slice slide in as tiles, side by side: `3`, `1`, `4`, `1`, `5`.
- A clearance bar like a car-park height bar, turned on its side, stands at the far right, labelled *length fits a `usize`*. The row reaches toward it and stops well short.
- Curly braces close around the row with the field name `elts`: the record.
- On "`v@` is the plain sequence", the braces lift away and the tiles alone remain, labelled `Seq<T>`.
- The ledger gains `[T], [T; N] → sequence (fits a usize)`.

*Animation, slide 4-2 · the tin.*
- A `Vec` is drawn as a closed tin with a printed label.
- The tin never opens. On "its view is also a `Seq<T>`", the label peels forward and shows the same row of tiles.
- One caption: *specs see the label, not the tin*.

**Terms introduced:** `Seq` (sequence).

---

## 5. Shared references and boxes disappear *[Most types: `&T`, `Box<T>`]*

**From the source:**
- "The interpretation of `&T` is the interpretation of `T`." Creusot can treat `T` and `&T` the same because of Rust's "shared xor mutable" rule: the value can't change, "so we may as well be manipulating an exact copy of the value". Interior mutability "is handled by defining a special model for e.g. `Cell<T>`".
- "The interpretation of `Box<T>` is the interpretation of `T`", because "a `Box` uniquely own its content".

**From the code:**
- `Ref(_, ty, Not) ⇒ translate_ty(ty)`; `AdtKind::Box(ty) ⇒ translate_ty(ty)`.
- `NonZero<T>` and `#[builtin("identity")]` types ⇒ `T`; `Snapshot<T> ⇒ T`.
- `std`'s `Cell` has no specification in `creusot-std` (`std/cell.rs` specifies only `UnsafeCell::new` and `get`). `creusot-std/src/cell/` provides `PredCell` and `PCell`.

**What the video says:**
- `&u32` and `Box<u32>` both become plain `u32` in logic. The address is gone; only the value matters.
- Why that's safe: while a shared reference exists, nobody can change what it points at, so a copy behaves exactly like the original. A `Box` is the sole owner of its contents, so the contents are all there is.
- Interior mutability breaks the first argument. `std`'s `Cell` has no specification. `creusot-std` offers two cells that do, one described by a predicate and one used through a ghost permission. (Named, not explained.)
- **Pause beat 1:** "Which of these reaches the logic as something other than a plain `u32`: `&u32`, `Box<u32>`, `&mut u32`?"
  - *Answer:* only `&mut u32`. The other two disappear.
  - "A mutable borrow can't disappear, because someone else is waiting to see what you write."

*Animation, slide 5-1 · packaging comes off.*
- Two items:
  - `&u32`: a `7` inside a glass display case, with a small *look, don't touch* plate;
  - `Box<u32>`: a `7` inside a cardboard moving box.
- On "both become plain `u32`", the glass lifts straight up and away, the box flaps fall open and the box folds flat. Two bare `7` tiles remain, identical.
- The ledger gains `&T, Box<T> → T`.

*Animation, slide 5-2 · the exception.*
- A third display case, labelled `Cell<u32>`. Its glass stays on, but the number inside ripples (`wave`) and changes, `7` to `8`, while the shared reference is held.
- Two smaller cases appear beside it as the alternatives are named:
  - `PredCell`, with a rule card;
  - `PCell`, with a ghost-white key.
- They are not opened.

*Animation, slide 5-3 · pause.*
- Three tiles in a row: `&u32`, `Box<u32>`, `&mut u32`.
- The countdown ring runs, and nothing moves.
- On the answer, the first two flatten into plain `u32` tiles; `&mut u32` stays raised, with a rose outline.

**Terms introduced:** "shared xor mutable" (recap), interior mutability (named).

---

## 6. Structs and enums *[Most types: "products and sum types"]*

**From the source:** "Structures and enums are interpreted by products and sum types."

**From the code:**
- `classify_adt`: a struct becomes a record and an enum a sum type, translated field by field.
- An empty enum and a struct with no fields become unit.
- Unions are opaque.
- A struct whose fields are all private where it's used is `Opaque`; one with only some fields visible is `partially_opaque`.
- Tuples become tuple types, and a one-element tuple becomes its element.

**What the video says:**
- `struct Point { x: i32, y: i32 }` becomes a record with two `i32` fields; `Option<T>` becomes a sum type with `None` and `Some`. *(For example.)*
- Field types go through the same rules, so `struct S { r: &u32 }` is a record holding a `u32`.
- If you can't see a struct's fields from your code, neither can your proofs. It becomes an opaque type, and you reason about it through what its library exposes, usually a view. (This is why `Vec` works through `@`.)

*Animation, slide 6-1 · forms and dials.*
- `struct Point { x: i32, y: i32 }` becomes a printed form with two labelled boxes, `x` and `y`, which fill with `3` and `4`.
- `Option<T>` becomes a two-position dial, `None` / `Some`. The pointer clicks to `Some`, and a box for the `T` opens beside it.
- A third form, `struct S { r: &u32 }`, shows its `r` box holding a plain `u32`, with no arrow.
- The ledger gains `struct → record`, `enum → sum type`.

*Animation, slide 6-2 · covered fields.*
- A form whose fields are private from here: `flannel` drapes down over its boxes like a cloth.
- A single tag stays clipped outside the cloth: `@`.
- The ledger row gains *(opaque if its fields are hidden)*.

**Terms introduced:** record, sum type, opaque type.

---

## 7. A mutable borrow: current and final *[Mutable borrows, opening]*

**From the source:** a mutable borrow `&mut T` contains:
- "the current value (of type `T`) written in the borrow";
- "the *last* value written in the borrow, called the **prophecy**."

**From the code:**
- `Ref(_, ty, Mut) ⇒ MutBorrow.t ty`.
- `prelude.coma`: `type t 'a = { current : 'a; final : 'a; id : int }`.
- In Pearlite, `*x` is `current` and `^x` is `final`.

**What the video says:**
- A mutable borrow becomes a pair, for now: `*x`, what's in it at this moment, and `^x`, the last value that will ever be written through it. That second value is the *prophecy*.
- That's the trick: instead of tracking a pointer, the logic names the borrow's future value up front.
- The third field, the id, waits for §9.

*Animation, slide 7-1 · nowhere to point.*
- In the logic half of the frame, a pointer arrow leaves `r` and reaches for a memory cell that isn't there.
- The arrowhead breaks into chalk dust where it lands.
- Caption: *no addresses in logic*.

*Animation, slide 7-2 · a value and a face-down card.*
- The borrow appears as two pieces side by side:
  - a value tile, `*x = 5`;
  - a face-down card with a crescent pattern on its back, labelled `^x`.
- On "the last value that will ever be written through it", the card's label underlines.
- A third slot, empty and dashed, waits on the right, labelled *id (later)*.

**Terms introduced:** current value `*x`, final value `^x`, prophecy.

---

## 8. Guess now, settle later *[Mutable borrows: the two steps]*

**From the source:**
- "When the borrow is created, the prophecy is given a special `any` value. We don't know it yet, we will trust the logic solvers to find its actual value based on later operations."
- "When dropping the borrow, Creusot adds the assumption `current == prophecy`. We call that **resolving the prophecy**."

**From the code:**
- `MutBorrow.borrow_mut`: `any [ k (fin : 'a) (id: int) -> … { current = a; final = fin; id = id } ]`. Both `final` and `id` are unknown.
- The borrow statement (`backend/program.rs`) reassigns the lender to the new borrow's `final` straight away.
- `resolve.rs`: for `&mut T`, resolving means `^x == *x`. It is assumed once the value is no longer live (`liveness_no_drop.rs`: a liveness analysis that ignores `drop`).

**What the video says:**
- **Making the borrow:** `let r = &mut a;` gives `r` a current value (what `a` holds) and an unknown final value. And `a` itself is set to that unknown final value at once: whatever the borrow ends with is what `a` will hold.
- **Using it:** writes through `r` change its current value.
- **After its last use:** Creusot assumes current equals final. Now the unknown is pinned.
- Back to the cold open: `incr` promises `^x == *x + 1u32`, so the final value is 6, and `a` was already "whatever the final value is". So `a == 6`.
- **Pause beat 2:** "`let r = &mut a; *r = 7; *r = 9;` What is `^r`, and when does Creusot learn it?"
  - *Answer:* 9. It's an unknown from the moment `r` is made, and it is pinned to 9 just after `r`'s last use, here the second write.
- Wording point: "after its last use", not "when it's dropped".

*Animation, slide 8-1 · laid face-down.*
- Code on the left: `let r = &mut a;`. On that line, the value tile `5` and a face-down card are laid in front of `r`.
- A dotted line runs from `a`'s slot to the face-down card, labelled *`a` = whatever this turns out to be*.

*Animation, slide 8-2 · writes, then the turn.*
- `*r = 7;` and `*r = 9;` highlight in turn, and the value tile updates `5 → 7 → 9`.
- A thin marker settles under the last line that uses `r`, labelled *last use*.
- On "Creusot assumes current equals final", the card turns face-up and shows `9`, with a brief `starburst` behind it.
- The dotted line to `a` turns solid: `a = 9`.
- The cold open's `incr` returns in miniature: its card shows `6`, and `a == 6` gets its green tick.
- The ledger gains `&mut T → current, final, …`, with the third column still blank.

*Animation, slide 8-3 · pause.*
- `let r = &mut a; *r = 7; *r = 9;` with a fresh face-down card. The countdown ring runs, and nothing moves.
- On the answer, the card turns to `9`, and the *last use* marker appears under `*r = 9;`.

**Terms introduced:** resolving a borrow.

---

## 9. Every borrow gets an id *[Final reborrows: the problem]*

**From the source:**
- The model needs a third field, the *id*, "in order to preserve soundness". "Each new mutable borrow gets a unique id, including reborrows."
- But then "the identity function cannot have its obvious spec (`#[ensures(result == input)]`), because a reborrow happens right before returning."

**From the code:**
- `borrow_mut` takes a fresh, unknown `id`.
- `==` on two borrows is record equality, so it compares current, final *and* id.
- Test `reborrow_id`: `#[ensures(result == r)] pub fn reborrow_id<T>(r: &mut T) -> &mut T { r }`.

**What the video says:**
- Two borrows can hold the same current and final values and still be different borrows. So each borrow also carries an id, and comparing borrows compares ids too. Why that matters comes in §11.
- The catch: returning `x` from a function quietly reborrows it, which would mean a fresh id. Then `result == x` could never be proved, even for the identity function.

*Animation, slide 9-1 · fingerprints.*
- Two borrow pairs side by side, with identical value tiles (`3`) and identical face-up cards (`3`).
- On "each borrow also carries an id", a thumbprint presses onto each one (`rings`, masked to an oval). The two prints have different whorls.
- A `==` between them reads false, its rose bar pointing at the prints.
- The ledger's blank column fills: `id`.

*Animation, slide 9-2 · identity, first try.*
- `fn identity(x: &mut T) -> &mut T { x }`. Returning `x` lays down a new borrow pair for `result`, with a fresh print.
- `result == x` checks three things in turn: value ✓, final ✓, print ✗ (rose).

**Terms introduced:** borrow id, reborrow (`&mut *x`).

---

## 10. Final reborrows *[Final reborrows: the rule and the examples]*

**From the source:** "A reborrow is considered final if the prophecy of the original borrow depends only on the reborrow." Then the id is inherited:
- a reborrow of the same place (`&mut *x`) keeps the id;
- otherwise (`&mut x.field`) "the new id is deterministically derived from the old".

The page's examples:
- final: the identity function; `let reborrow = &mut *borrow;` with `borrow` unused afterwards; `&mut borrow.0`;
- not final: `*borrow = 1` after the reborrow, so `borrow == reborrow` is unprovable.

**From the code:**
- `not_final_places.rs` decides finality after each reborrow.
- `projections.rs` derives the id per projection: `Field(idx) ⇒ inherit_id(id, idx)`; `Index(i) ⇒ inherit_id(id, i)`, using the index's value.
- `MutBorrow.borrow_final` takes the given id.
- Passing tests (`should_succeed/bug/final_borrows.rs`, saved proofs): `reborrow_id`, `reborrow_field` (`#[ensures(result == &mut r.0)]`), `nested_fields`, `index_mut_slice` (`#[requires(v@.len() == 42)] #[ensures(result == &mut v[12])]`).
- Failing tests (`should_fail/final_borrows.rs`): `not_final_borrow` (reborrowed twice), `store_changes_prophecy` (written through the original afterwards).

**What the video says:**
- The rule: if, after the reborrow, the original borrow is never used again, everything it will ever end with comes from the reborrow. So the reborrow can take over the original's identity.
- A reborrow of the whole thing keeps the id. A reborrow of a field or an element gets an id computed from the original's id and which field or which index.
- In a contract, `result == &mut r.0` reads "result is the borrow of field 0 of `r`": same current, same final, and the derived id.
- **Final:** the identity function; a field (`reborrow_field`); an element at an index (`index_mut_slice`).
- **Not final:** writing through the original after reborrowing (`store_changes_prophecy`); reborrowing the original a second time.
- **Pause beat 3:** "`let b1 = &mut *bor; let _b2 = &mut *bor; proof_assert!(b1 == bor);` Provable?"
  - *Answer:* no. `bor` is reborrowed again after `b1`, so its final value depends on `_b2` as well, `b1` isn't final, and it gets its own id. (`should_fail/final_borrows.rs`.)

*Animation, slide 10-1 · handing over the print.*
- `let y = &mut *x;` with `x` never used again: `x`'s print lifts and slides across onto `y` (`xyTranslate`), and `x`'s pair fades.
- On "a field or an element", two more reborrows:
  - `&mut x.0`: the print arrives carrying a small `·0`;
  - `&mut v[12]`: it arrives carrying `·12`.
- On the identity function, `result == x` now ticks all three checks.

*Animation, slide 10-2 · final or not.*
- Two short code columns, as a ledger of examples:
  - **final** (green): identity; `reborrow_field`; `index_mut_slice`;
  - **not final** (rose): `store_changes_prophecy`, reborrowing twice.
- In each rose example, the line that uses the original again flashes once; the reborrow's print stays its own.

*Animation, slide 10-3 · pause.*
- `let b1 = &mut *bor; let _b2 = &mut *bor; proof_assert!(b1 == bor);` The countdown ring runs, and nothing moves.
- On the answer, `_b2`'s line flashes; `b1` keeps a fresh print, unlike `bor`'s, and the assertion turns rose. *(should_fail/final_borrows.rs)*

**Terms introduced:** final reborrow, inherited id.

---

## 11. Why the id is needed *[Final reborrows: "Why is this needed?"]*

**From the source:** the `unsound()` example, with `Snapshot<bool>`, a reborrow `b`, a snapshot `bg` of it, and a second reborrow `evil`. Without ids, "it proves `**evil == !**evil`, a false assertion".

**From the code:**
- `tests/should_fail/bug/869.rs` is the same function, with comments:
  - `b` is *not* final (id i2), because `xm` is reborrowed again;
  - `evil` *is* final (id i1, inherited from `xm`);
  - "Indeed `evil != *bg` (because the id do not match)", so the assertion `(evil == *bg) == (*^evil == true)` doesn't pass.
- It is a `should_fail` test: with ids, the false proof is rejected.

**What the video says:** the argument in four steps, with the code on screen in a shortened form.
1. Take a snapshot of an earlier borrow `b` whose final value is known to be `true`.
2. Make a new borrow `evil` of the same place. Without ids, `evil == b` is true exactly when `evil`'s *final* value is `true`, so the comparison reads the future.
3. Write the opposite of what that comparison says: if the future is `true`, write `false`, and otherwise write `true`.
4. When `evil` is resolved, its current value must equal its final value, and it can't. The logic now contains a contradiction, and from a contradiction anything follows.

- With ids, `evil` and `b` never compare equal, so the comparison can't see the future. The paradox is gone, and the test that tries it fails, as it should.
- No pause beat here: the reasoning is the content.

*Animation, slide 11-1 · reading the future.*
- The shortened `unsound()` code on the left. The four steps arrive as captions on the right, one per cue:
  1. `b`'s card is face-up, `true`, and pinned in place as `bg`.
  2. `evil` is laid face-down. On "the comparison reads the future", light seeps out from under `evil`'s face-down card (`lightLeak`) as `evil == b` is evaluated.
  3. A write tile flips to the opposite of what leaked.
  4. `evil`'s card turns up and disagrees with its value tile. The whole frame tilts (`skew`), the way the logic now bends.
- Caption: *a contradiction proves anything*.

*Animation, slide 11-2 · prints restore order.*
- The frame straightens. Fingerprints press onto `b` and `evil`, and the whorls differ.
- `evil == b` now reads false without touching the face-down card, and no light leaks.
- The test's name sits beneath in small type: *should_fail/bug/869.rs*.

**Terms introduced:** soundness (recap: never proving something false).

---

## 12. Outro *[recap]*

**What the video says:**
- Recap table:

  | Rust | in logic |
  |---|---|
  | `bool`, `u32`, `char`, `f64` | the same type, same range |
  | `[T]`, `[T; N]` | a sequence that fits a `usize` |
  | `&T`, `Box<T>` | `T` |
  | struct, enum | record, sum type (opaque if its fields are hidden) |
  | `&mut T` | current, final, id |

- "Everything flattens to a value except a mutable borrow. It carries a promise about the last value written, settled when it's last used, with an id so the promise can't be turned against itself."
- Title card.

*Animation, slide 12-1 · the ledger, full size.*
- The stand-in ledger slides from the edge to the centre and grows to full size: five rows.
- The `&mut T` row is drawn with the pair and its print: value tile, face-down card, thumbprint.
- On "settled when it's last used", the card turns face-up one last time.
- The title card fades in over it.

---

## Corrections and additions

1. Creusot emits Coma, which Why3 reads (the overview says "translates Rust code to Why3").
2. A scalar's stand-in is a bounded type of the same name; `@` gives the unbounded `Int`.
3. A slice is a sequence with a length that fits a `usize`; its view is `Seq<T>`. Arrays share the type.
4. `std`'s `Cell` has no specification; `creusot-std` provides `PredCell` and `PCell`.
5. A borrow is resolved after its last use (liveness), not when it is dropped.
6. The slice-index example is out of date: reborrows through an index are final, with an id derived from the index value (`index_mut_slice` proves `result == &mut v[12]`).
7. Field and index reborrows derive their id from the old id plus the field number or index.
8. *(Additions.)*
   - `NonZero<T>` and `Snapshot<T>` are represented as `T`.
   - Hidden fields make a struct opaque.
   - Lending `&mut a` sets `a` to the borrow's final value.
   - `==` on borrows compares all three fields.

## Open decisions

- **The title.** Alternatives: *Current and Final*; *Told in Advance*.
- **The cold open.** `incr` is the release notes' example. It needs the caller added, labelled *for example*.
- **How much of `unsound()` to show.** The plan is a shortened version, with the four steps as captions and the real test named.
- **Opaque structs (§6).** The point may be better saved for a video on views; it stays as one line here.
- **Coma.** Whether to show one line of real Coma for `MutBorrow.t`, or keep the prelude out of sight.
