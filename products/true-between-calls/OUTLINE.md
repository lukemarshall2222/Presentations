# True Between Calls *(working title)*
### Type invariants in Creusot: the `Invariant` trait, where invariants are assumed and where they must be proved, mutable borrows and field borrows, structural invariants, and why logic functions don't get them

*An outline for a presentation of the "Type Invariants" section of the Creusot User Guide (`guide/src/type_invariants.md`, 655 words, one page). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the page, it draws on:*
- *the trait and its documentation, `creusot-std/src/invariant.rs` (`Invariant`, `inv`, the `invariant_holds` and `not_provable` doc examples, and the impls for `&T` and `&mut T`);*
- *the container invariants, `creusot-std/src/std/vec.rs` and `std/boxed.rs`;*
- *the tests `tests/should_succeed/type_invariants/non_zero.rs` and `tests/should_fail/type_invariants/borrows.rs`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "this page", and doesn't mention the thesis the page links to (no people or publications on screen). It assumes a viewer who has written contracts in Creusot and has seen a mutable borrow's final value `^x`, which it recaps in one line.
- **Reviewed, not run.** Code on screen is real: the page's `SumTo10` (corrected where needed), `creusot-std`'s doc examples, or the tests. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; `inv(x)` "the invariant of x"; `^r` "the final value of r"; `*r` "the current value of r"; `SumTo10` "sum to ten"; `NonZeroU32` "non-zero u thirty-two". No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one or two slides, 11 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - doorways, turnstiles and customs desks, for checks at a boundary;
  - stamps;
  - the face-down card for a borrow's final value (*The Last Value Written*); here `^r` is a label only.
- **Recurring elements** (deliberate):
  - **the ten-bar.** A `SumTo10` is a bar exactly ten units long, split by a sliding divider into an `a` part and a `b` part. When `a + b` isn't ten, the bar falls short or runs past its end, and the gap or the overrun shows in rose. It appears in 1-1 and is used through §5.
  - **the airlocks.** A function is a room with an airlock at each end. Values come in through one airlock, where the invariant is *assumed*, and leave through the other, where it must be *proved*. Inside the room nothing is checked. Introduced in 3-1.
  - the countdown ring for the three pause beats, and the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the six-use group, avoiding the five the guide marks as overused and every effect of the six previous Creusot videos. None is shared with *The Ghost Heap*.
  - `exposure` (3-1): the outgoing airlock's check lighting up;
  - `roughenEdges` (4-1): the ten-bar ragged while the invariant is broken;
  - `radialWipe` (5-1): a borrow's lifetime sweeping round to its end;
  - `noise` (6-1): a handed-out field filling with anything at all;
  - `checkerboard` (7-1): what a raw pointer leads to, uncovered by the invariant;
  - `grayscale` (8-1): the logic world, where values carry no guarantee.
- Code invented for the video carries *for example*; the page's corrected swap carries *corrected*; test-suite and `creusot-std` code carry their file name in small type.

**Storyboard (2026-12-10).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 56 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 11, one per slide. Chapters: Cold open, Defining, In and out, Borrows, Structure, Logic, Close.
- **Runtime:** about 6:23, estimated from the script with no audio yet, including the three 4 s countdowns. That is well under the ≈ 10 min target: the narration is tight, and the final audio will set the true length.
- **Effects:** all six, once each, as listed above. Each was checked at full size.
- **Deviations from the animation text:**
  - **1-1:** the tiles stay as a row, and the three pairs are drawn as three stacked ten-bars under them: `3 | 7` valid, `4 | 9` overrunning, `-2 | 0` falling short. A left caption was added: *Rust's type allows every pair. The rule allows one line.*
  - **1-2:** the three stops are triangle markers under the title box, not on the bar.
  - **2-1:** the bar's label is the whole predicate, `self.a@ + self.b@ == 10`, not a lilac `10`. The `i32` case reads as two rows, `inv(s)` → the rule above and `inv(n)` → `true`, with *inv works on any type* in small type.
  - **3-2:** the answer is a column of facts beside the code (`self.0@ > 0` and `rhs.0@ > 0` assumed at the entry airlock, the no-overflow `requires`, then a green verdict). No labels slide onto `self.0` and `rhs.0`.
  - **4-1:** the caption reads *a promise about what leaves, not about everything in between*.
  - **5-1:** the gauge sits to the right of the code panel, not beside `r`. The `^r` label reads *assumed valid, from the start*. A small block under the code shows the two corrections, with the original lines struck through.
  - **6-1:** the hatch is a rose arrow from the code panel to a `NonZero` box whose field flickers under static. The test's comment is highlighted in the code panel instead of appearing beneath it. The caption reads *offer methods that keep the rule true, not the field itself*.
  - **7-1:** the `&mut` bars are labelled *current* and *final*, not *now* and *final*.
  - **8-1:** the grey is lifted when `#[requires(inv(x))]` is added, so the fixed logic panel shows only valid bars. The verdicts are *provable* and *not provable* under each panel.
  - **9-1:** the walking bar is small and has no tick labels. Inside the rooms it runs over in rose (`6 | 7`) instead of going ragged, because `roughenEdges` is used only in 4-1.

**Video (2026-12-10).** `out/true-between-calls.mp4`, 5:55, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4, about 4,700 characters, with no redos.
- **Speech-to-text check:** only spelling differences.
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing in the video. The `grayscale` logic panel looks garbled only in thumbnail sheets. One fix to the thumbnail: the ten-bar was moved off the title box's edge.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Type Invariants*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 11 slides, in 9 sections. |
| **Assumed audience** | A Rust programmer who has written contracts in Creusot. |
| **Thesis** | A type invariant is a fact about every value of a type that Creusot keeps true *between* calls. Every function may assume it of its inputs and must re-establish it for its outputs. Inside a function you may break it, as long as it's restored before anyone else can look. Mutable borrows are where it's subtle: Creusot checks the invariant when a borrow ends, and so may assume it of the borrow's final value. |
| **One-line answer** | An invariant is assumed on the way in, proved on the way out, and free to break in between. |

**Pause beats (3):**
- §3: `fn add(self, rhs: Self) -> Self` on a non-zero type, with no precondition about zero. Can it prove its result is non-zero?
- §6: `inner_mut(&mut self) -> &mut i32` hands out a borrow of the field. Can it be proved?
- §8: a `#[logic]` function with `#[ensures(x.a@ + x.b@ == 10)]` on a `SumTo10`. Provable?

---

## Where the page and the code differ

1. **The `swap` example doesn't compile.**
   - It misses a semicolon after `SumTo10 { a: 3, b: 7 }`.
   - It writes `*r.a = r.b;`, which dereferences an `i32`. The field is assigned as `r.a = r.b;`.
   - It ends with `proof_assert! { inv(v) }`, but there is no `v`: the value is `s`.

   The video shows the corrected version, labelled *corrected*.
2. **`#[logic]` versus `#[logic(open)]` on `invariant`.** The page writes `#[logic] fn invariant`, which keeps the invariant's meaning inside its module. `creusot-std`'s doc example writes `#[logic(open)]`, so that code elsewhere can use what the invariant says. The video uses `open` and explains the difference in one line.
3. **The thesis link** is not shown; videos don't name people or publications.

**Additions from the code** (not on the page):
- `Invariant::invariant` is declared `#[logic(prophetic)]`.
- `inv(x)` works on any type, even one without an `Invariant` impl.
- The doc example `invariant_holds` breaks and restores the invariant inside the function: `x.a = 5; x.b = 5;` and returns `x`.
- `non_zero.rs`: `add` and `sub` on `NonZeroU32` prove their results non-zero without saying so in their contracts.
- `borrows.rs` (should fail):
  - `inner_mut` returns `&mut self.0`, and its comment says "cannot prove (^self).inv() as *self = ^result which is unknown";
  - `tuple` zeroes a field, then "resolve[s] x and thus assert[s] x.inv() which is not provable".
- `Vec`'s invariant is `inv(self@)`: every element's invariant.

---

## 1. Cold open: a rule a type can't state *[Overview]*

**From the source:** a type invariant constrains "a data type's set of valid values with a logical predicate that all values must satisfy".

**What the video says:**
- `struct SumTo10 { a: i32, b: i32 }`. "Rust's type says two numbers. The type's *meaning* says they add up to ten, and nothing in Rust can say that."
- "Creusot can: you attach a rule to the type, and it holds for every value that crosses a function boundary."
- Title: *True Between Calls*, subtitle *Type invariants in Creusot*. Three stops: defining one · where it's checked · borrows.

*Animation, slide 1-1 · the ten-bar.*
- `struct SumTo10 { a: i32, b: i32 }` on a code panel.
- Beside it, two loose number tiles `a` and `b`, which Rust's type alone allows to be anything: `3, 7`, then `4, 9`, then `-2, 0`.
- On "the type's *meaning*", the tiles become the ten-bar: a bar exactly ten long, with the divider at `3 | 7`. The other pairs are tried, and each overruns or falls short in rose.

*Animation, slide 1-2 · title.*
- The title sets above the ten-bar.
- The three stops appear as three small markers on the bar.

**Terms introduced:** type invariant.

---

## 2. Defining an invariant *[Defining Type Invariants]*

**From the source:** `impl Invariant for SumTo10 { #[logic] fn invariant(self) -> bool { pearlite! { self.a@ + self.b@ == 10 } } }`.

**From the code:**
- `pub trait Invariant { #[logic(prophetic)] fn invariant(self) -> bool; }`.
- The doc example uses `#[logic(open)]`.
- `inv<T: ?Sized>(_: T) -> bool` works on any type.

**What the video says:**
- Implement one trait with one logic function, which returns what must always hold.
- Mark it `open` if code outside the module should know what the invariant says. Without it, they know there is one but not what it is.
- `inv(x)` is how specs refer to it, for any type.

*Animation, slide 2-1 · writing the rule.*
- `impl Invariant for SumTo10 { #[logic(open)] fn invariant(self) -> bool { … } }` types in.
- The predicate `self.a@ + self.b@ == 10` lights, and the ten-bar's length label reads `10` in lilac.
- On "mark it `open`", a module outline appears around the impl. With `open`, the predicate's text is copied to the outside of the outline; without it, only a closed tag reading `inv(x)` shows outside.
- `inv(x)` appears beside an `i32` as well, reading `true`: *works on any type*.

**Terms introduced:** `Invariant`, `inv`.

---

## 3. Assumed in, proved out *[Enforcement of Type Invariants]*

**From the source:** Creusot adds `#[requires(inv(x))]` for every argument and `#[ensures(inv(result))]` for the result. The example is `fn foo(x: SumTo10) -> SumTo10 { x }`.

**From the code:** `non_zero.rs`:
```rust
pub struct NonZeroU32(pub u32);
impl Invariant for NonZeroU32 { #[logic(open)] fn invariant(self) -> bool { pearlite! { self.0@ > 0 } } }
#[requires(n@ > 0)] pub fn new(n: u32) -> Self { Self(n) }
#[requires(self.0@ + rhs.0@ <= u32::MAX@)] pub fn add(self, rhs: Self) -> Self { Self(self.0 + rhs.0) }
```

**What the video says:**
- Every function gets two invisible clauses: the invariant of each argument is assumed, and the invariant of the result must be proved.
- `new` needs `n@ > 0` to build a valid value, the one place the invariant has to be earned from nothing.
- **Pause beat 1:** "`add` says nothing about zero in its contract. Can it prove its result is non-zero?"
  - *Answer:* it can. Both arguments' invariants are assumed, so both are above zero, and their sum (which can't overflow, by the precondition) is above zero too.

*Animation, slide 3-1 · in through one airlock, out through the other.*
- `add` drawn as a room with two airlocks. Two `NonZeroU32` values enter through the left airlock, and a green *assumed* label lights over it.
- Inside the room, `self.0 + rhs.0` is computed, with no checking.
- The result leaves through the right airlock, which lights up as its check runs (`exposure`), and turns green: *proved*.
- `new` appears below as a room with only an exit airlock. Its `requires(n@ > 0)` is what lets the exit check pass.

*Animation, slide 3-2 · pause.*
- The real `add` from `non_zero.rs`, with no mention of zero in its contract. The countdown ring runs, and nothing moves.
- On the answer, two small `> 0` labels slide from the entry airlock onto `self.0` and `rhs.0`, and the exit check turns green.

**Terms introduced:** none new.

---

## 4. Break it, then fix it *[Overview: "may temporarily break their invariants"]*

**From the source:** "values subject to type invariants may temporarily break their invariants as long as each value's invariant is restored before the value can be observed by another function."

**From the code:** the `invariant_holds` doc example:
```rust
fn invariant_holds(mut x: SumTo10) -> SumTo10 {
    assert!(x.a + x.b == 10); // We are given the invariant when entering the function
    x.a = 5; // we can break it locally!
    x.b = 5; // but it must be restored eventually
    x
}
```

**What the video says:**
- Inside a function, the invariant is a promise about what leaves, not what's in between.
- After `x.a = 5` the sum may not be ten. After `x.b = 5` it is again, just in time to return.
- "Observed by another function" is the line: an argument passed to a call, or the returned value.

*Animation, slide 4-1 · rough inside the room.*
- `invariant_holds` from `creusot-std`'s docs, inside a room with airlocks.
- The ten-bar enters valid, `3 | 7`. On `x.a = 5`, it reads `5 | 7`, running two past its end, and its outline goes ragged (`roughenEdges`) while it's invalid.
- On `x.b = 5`, it snaps to `5 | 5`, the edges turn clean again, and it leaves through the exit airlock, green.
- Caption: *a promise about what leaves, not what's in between*.

**Terms introduced:** none new.

---

## 5. Mutable borrows *[the swap example, corrected]*

**From the source:** when a mutable reference `r` is created, Creusot requires the invariant of its current value at the end of `r`'s lifetime, "since `r` might have been used to break the invariant". In exchange, it "can assume the invariant of the final value `^r` holds".

**From the code:** the corrected example (*corrected*):
```rust
let mut s = SumTo10 { a: 3, b: 7 };
let r = &mut s;
proof_assert! { inv(^r) };   // assumed
let tmp = r.a;
r.a = r.b;
r.b = tmp;
// r's lifetime ends: inv(*r) must be proved
proof_assert! { inv(s) };
```

**What the video says:**
- One-line recap: a mutable borrow has a current value `*r` and a final value `^r`, the one it ends with.
- Creusot checks the invariant once, when the borrow ends, so it may assume from the start that the final value will be valid.
- The swap breaks nothing (7 + 3 is still 10), so the check passes and `s` is valid afterwards.
- The page's version is shown corrected: `r.a = r.b`, not `*r.a`, and `inv(s)`, not `inv(v)`.

*Animation, slide 5-1 · the borrow's lifetime.*
- The corrected swap (labelled *corrected*). A circular gauge beside `r` shows the borrow's lifetime, sweeping round as the code runs (`radialWipe`).
- At the start, `^r` is labelled *assumed valid*.
- Inside the sweep, the bar's divider moves `3 | 7 → 7 | 7 → 7 | 3`; the middle state runs four over, in rose.
- When the sweep closes, the borrow ends, the check runs, and `7 | 3` is ten. Green.
- The page's original `*r.a = r.b;` and `inv(v)` appear struck through in rose, with `r.a = r.b;` and `inv(s)` written in.

**Terms introduced:** none new.

---

## 6. Handing out a field *[filled in from `borrows.rs`]*

**From the code:** `tests/should_fail/type_invariants/borrows.rs`:
```rust
#[ensures((*self).0@ == (*result)@)]
#[ensures((^self).0@ == (^result)@)]
pub fn inner_mut(&mut self) -> &mut i32 {
    &mut self.0
    // cannot prove (^self).inv() as *self = ^result which is unknown
}
```

**What the video says:**
- **Pause beat 2:** "`inner_mut` hands out a mutable borrow of a `NonZero`'s field. Can it be proved?"
  - *Answer:* it can't. Whoever holds the returned `&mut i32` can write 0, so the `NonZero`'s final value might not be valid.
- The lesson: a type with an invariant shouldn't give out raw mutable access to the fields its invariant constrains. Offer methods that keep it true instead.

*Animation, slide 6-1 · handing out the field.*
- **Pause beat 2:** `inner_mut` from `borrows.rs` (a failing test). The countdown ring runs, and nothing moves.
- On the answer, the returned `&mut i32` is drawn as an open hatch into the `NonZero`'s field. Whatever comes through it fills the field with static (`noise`), and a `0` flickers among the possible values, in rose.
- The test's own comment appears beneath: *cannot prove (^self).inv() as \*self = ^result which is unknown*.
- Caption: *offer methods that keep it true, not the field itself*.

**Terms introduced:** none new.

---

## 7. Invariants you get for free *[Structural Invariants]*

**From the source:** user definitions, plus *structural* invariants derived from the type's shape; otherwise the invariant is trivial. The table:
- scalars: `true`;
- `&mut Foo`: `inv(*x) && inv(^x)`;
- `&Foo`: `inv(*x)`;
- `Box<Foo>`: `inv(*x)`;
- raw pointers: `true`;
- tuples: each component;
- structs: each field;
- enums: the active variant's fields;
- `Vec<Foo>`: every element.

**From the code:**
- `invariant.rs`: `impl Invariant for &T { inv(*self) }` and `impl Invariant for &mut T { inv(*self) && inv(^self) }`.
- `vec.rs`: `inv(self@)`.
- `invariant.rs` docs: "A type automatically inherits the invariants of its fields."

**What the video says:**
- A type inherits its parts' invariants.
  - A pair of `SumTo10`s is valid if both are.
  - A `Vec<SumTo10>` is valid if every element is.
  - A mutable borrow is valid if both its current and final values are.
- Raw pointers carry nothing: the invariant doesn't follow a raw pointer.
- With neither a definition nor parts that have one, the invariant is just `true`.

*Animation, slide 7-1 · inherited.*
- A tuple of two ten-bars, then a `Vec` of three ten-bars, each checked one by one with small ticks: *valid if every part is*.
- A `&mut SumTo10` shows two ten-bars, *now* and *final*, both checked.
- A raw pointer `*const SumTo10` points off to a region filled with a transparency grid (`checkerboard`), the usual sign for "nothing here": *the invariant doesn't follow a raw pointer*.
- A plain `i32` shows `true`.

**Terms introduced:** structural invariant.

---

## 8. Not in logic *[Logical functions]*

**From the source:** Creusot does **not** add invariants to logic functions. `#[logic] #[ensures(x.a@ + x.b@ == 10)] fn no_inv_in_logic(x: SumTo10) {}` is not provable, while the same as a program function is.

**From the code:** the same example appears in `creusot-std`'s docs as `not_provable`.

**What the video says:**
- **Pause beat 3:** "A logic function on a `SumTo10` promises `a + b == 10`. Provable?"
  - *Answer:* it isn't. Logic functions can be applied to any value of the type, valid or not, so they get no invariant for free. The same function as program code is provable, because program code only ever sees valid values.
- If a logic function needs the invariant, it says so: `#[requires(inv(x))]`.

*Animation, slide 8-1 · no guarantee in logic.*
- Two panels side by side:
  - **program:** the `inv_in_program` function, in full colour. Only valid ten-bars ever enter it.
  - **logic:** the `no_inv_in_logic` function. Its panel turns grey (`grayscale`), and bars of every length, valid and invalid, can enter.
- **Pause beat 3:** the question appears. The countdown ring runs, and nothing moves.
- On the answer, the logic panel's `ensures` turns rose and the program panel's turns green.
- `#[requires(inv(x))]` slides onto the logic function, and it turns green too.

**Terms introduced:** none new.

---

## 9. Outro *[recap]*

**What the video says:**
- Recap card:
  - **define:** `impl Invariant`, a logic predicate, `open` to share it;
  - **every call:** assumed for arguments, proved for results;
  - **inside:** free to break, restored before anyone looks;
  - **borrows:** checked when the borrow ends, assumed of `^r`; don't hand out fields;
  - **structure:** inherited from fields and elements;
  - **logic functions:** none.
- "A type invariant is a promise kept at every door: you can rearrange the room, but you have to tidy it before anyone walks in."
- Title card.

*Animation, slide 9-1 · every door.*
- The recap rows fill in beside a corridor of rooms with airlocks. A single ten-bar travels through them, valid at every airlock and ragged only inside the rooms.
- The title card fades in.

---

## Corrections and additions

1. The `swap` example is corrected:
   - the missing `;` is added;
   - `*r.a = r.b` becomes `r.a = r.b`;
   - `inv(v)` becomes `inv(s)`.
2. `invariant` should usually be `#[logic(open)]`, as in `creusot-std`'s own example, so that other modules can use it.
3. *(Additions.)*
   - `Invariant::invariant` is prophetic.
   - `inv` works on any type.
   - The break-and-restore doc example.
   - `NonZeroU32`'s contracts rely on assumed invariants.
   - Handing out `&mut` to a constrained field can't be proved.
   - `Vec`'s invariant is `inv(self@)`.

## Open decisions

- **The title.** Alternatives: *Assumed In, Proved Out*; *Always Ten*.
- **§6.** Whether to also show `tuple` (zeroing a field, then the resolve failing), or keep to `inner_mut`.
- **Resource invariants.** `creusot-std`'s docs link from type invariants to resource invariants in the ghost module. Not mentioned.
- **Order of §5 and §6.** Whether the corrected swap should come after `inner_mut`, so that the problem comes before the solution.
