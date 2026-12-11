# The Ghost Heap *(working title)*
### Ghost code in Creusot: `ghost!` and `Ghost<T>`, the rules that keep ghost code erasable, ghost functions, ghost tokens, mathematical structures (`Seq`, `FMap`, `FSet`) as ghost data, and `Int` in ghost code

*An outline for a presentation of the "Ghost code" section of the Creusot User Guide and its two sub-pages, "Ghost structures" and "Int in ghost" (`guide/src/ghost.md`, `ghost/ghost-structures.md`, `ghost/int-in-ghost.md`, 725 words). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the pages, it draws on:*
- *the type, `creusot-std/src/ghost.rs` (`Ghost<T>`, its `Deref`, `new`, `conjure`, `into_inner`, `borrow`, `borrow_mut`);*
- *the macro, `creusot-std-proc/src/dummy.rs` (what `ghost!` becomes in a normal build);*
- *the checks, `creusot/src/validate/ghost.rs` and `purity.rs`;*
- *the ghost structures in `creusot-std/src/logic/seq/core.rs`, `logic/fmap.rs` and `logic/fset.rs`;*
- *a real token API, `creusot-std/src/cell/pcell.rs`;*
- *the tests `tests/should_succeed/ghost/` (`ghost_vec.rs`, `integers.rs`, `loop_in_ghost.rs`, `assert_in_ghost.rs`) and `tests/should_fail/ghost/` (`capture_non_copy_data.rs`, `non_ghost.rs`, `non_terminating.rs`, `create_in_program.rs`, `deref_in_program.rs`, `mutate_in_program.rs`, `control_flow.rs`), with their `.stderr`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "this page". It assumes a viewer who has written a contract and a loop invariant, and recaps snapshots and logic functions in one line each.
- **Reviewed, not run.** Code on screen is real: from the tests, `creusot-std`, or the pages where they agree with the code. Compiler errors are the recorded `.stderr`. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; `ghost!` "ghost block"; `Ghost<T>` "ghost of T"; `#[check(ghost)]` "check ghost"; `Seq` "seek"; `FMap` "F-map"; `FSet` "F-set"; `42int` "forty-two int"; `push_back` "push back". No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one or two slides, 13 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - frosted glass and frosted doors, used before for hidden bodies;
  - acetate overlays and tracing paper;
  - the amber drop (*Frozen for the Proof*), since snapshots are recapped in words only;
  - keys and key rings, for permissions.
- **Recurring element** (deliberate): **the upper floor.**
  - The program is drawn as a ground floor: its variables are boxes on the floor, and its code runs along a track.
  - Ghost values live on an upper floor, hidden in mist. From the ground floor they're only blurred shapes (`lensBlur`, 5-1), while ghost code climbs up and works there in plain view.
  - Ghost things are drawn in a pale two-tone (`duotone`, 2-1).
  - The floor appears in 1-2, and the outro returns to it.
- The countdown ring is used for the three pause beats, with the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the six-use group, avoiding the five the guide marks as overused and every effect of the six previous Creusot videos. None is shared with *True Between Calls*.
  - `duotone` (2-1): the ghost block's pale two-tone, code that's there but never runs;
  - `irisWipe` (4-1): deleting every ghost block, with the program unchanged;
  - `tear` (4-2): a real `Vec` torn away from the program;
  - `lensBlur` (5-1): the ghost heap seen from below;
  - `barrelDistortion` (7-1): a real vector bulging past its limit;
  - `linearProgressiveBlur` (9-1): integers that go on without end.
- Code invented for the video carries *for example*; test-suite and `creusot-std` code carries its file name in small type.

**Storyboard (2026-12-10).** The Remotion project is in `video/` (scaffolded from *Frozen for the Proof*). The storyboard is at `storyboard/index.html`.
- **Size:** 13 scenes (S0001–S0501) in 6 chapters (Cold open, Ghost blocks, The rules, Ghost<T> and tokens, Ghost data, Close), with 59 stills.
- **Runtime:** an estimated 5:58 for the storyboard, with narration of 5:41 at 14.3 characters a second. No audio yet.
- **Pauses:** the three pause beats (4-2, 5-1, 8-2) use `<gap 4>` with the countdown ring.
- **Narration:** written identifiers are spoken through `src/spoken.mjs` and restored for captions in `tools/meta.mjs`.
- **Deviations from the outline:**
  - `irisWipe` keeps what is outside its polygon. Each ghost line (4-1) is therefore eaten from the middle outward, not shrunk to a circle.
  - `duotone` (2-1) is applied to a copy of the panel clipped to the ghost block's lines 2–4, which rises slightly, rather than to the lines themselves. Its colours are slate on G.mid, so the block reads pale.
  - The 4-1 program (a running total, a ghost counter, a ghost note) is invented and carries *for example*.
  - In 6-1 the Perm card in the mist leans toward the writer when `set` is called. The "one writer" barrier is a red line between the borrow and set tags.
  - The 7-1 paradox panel is titled "if a Vec were allowed in ghost code".
  - The 8-1 `GhostVec` excerpt elides lines with "…".
  - The 9-1 Int number line shows ticks 0–120, blurring out past 70. The u32 wall is a separate line below it.
  - The 3-1 panel is titled "the add_one example" (it combines the test's function and its call).
  - The 5-1 `lensBlur` clears on the {up} cue, when ghost code climbs up and sees plainly.
  - In 8-2 the `Vec::push` chip starts in the mist and is bounced down out of it.
  - The outro title card appears over the mist floor as the floor fades.

**Video (2026-12-10).** `out/the-ghost-heap.mp4`, 5:28, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 4,400 characters, with no redos.
- **Speech-to-text check:** only spelling and word-form differences ("P cell", "pushback", "ghostcode").
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Ghost Code*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 13 slides, in 10 sections. |
| **Assumed audience** | A Rust programmer who has written contracts and loop invariants in Creusot. |
| **Thesis** | Some proofs need more than a frozen value: a value that changes, is owned, is passed to functions, and obeys the borrow checker. Ghost code is real Rust that Rust type-checks and borrow-checks, but that never runs. Its rules exist so it can be deleted without changing the program: it may not touch real data except to copy it, must call only ghost functions, and must terminate. Its natural data is mathematical: sequences, maps, sets and integers with no bound. |
| **One-line answer** | `ghost! { … }` = Rust the compiler checks and the program never runs; `Ghost<T>` = a value only ghost code can touch. |

**Pause beats (3):**
- §4: `ghost!(v)` with `v: Vec<i32>`. Accepted?
- §5: ordinary code writes `*g = 3` on a `Ghost<i32>`. Accepted?
- §8: in ghost code, can you `push` onto a `Vec`?

---

## Where the pages and the code differ

1. **No `_ghost` suffix.** The pages say the ghost functions on `Seq`, `FMap` and `FSet` "are almost all suffixed with `_ghost`", and use `s.push_ghost(0)` and `m.len_ghost()`. At this commit it is the other way round:
   - the ghost methods have plain names (`Seq::new`, `len`, `push_back`, `push_front`, `get`, `get_mut`, `pop_back`, `extend`, `clear`; `FMap::len`, `contains`, `get`);
   - the logic versions carry the suffix (`len_logic`).

   `push_ghost` and `len_ghost` don't exist. The video writes `s.push_back(0)` and `m.len()`.
2. **`Seq::new()` returns `Ghost<Seq<T>>`.** The pages write `let mut s: Seq<Int> = Seq::new();` inside a ghost block. The real test writes `let mut v = Seq::new();` outside the block, then uses `v` inside one (`ghost_vec.rs`).
3. **Loops in ghost code need a variant.** Both ghost-structure snippets use a bare `for` loop inside `ghost!`. The checker rejects that: "`ghost!` blocks must not contain loops without variants." (`non_terminating.stderr`). The real ghost loop carries `#[variant(i)]` and an invariant (`loop_in_ghost.rs`).
4. **"It has the same `View` as the underlying type."** There is no `View` impl for `Ghost`. `g@` works because `@` is a method call, and method calls dereference `Ghost` to `T`. In logic, `Ghost<T>` is represented as `T`.
5. **The access-token example is a sketch.** `Data::read` returns an undefined `T`. The video shows the real pattern, `PCell`:
   - `PCell::new(value) -> (PCell<T>, Ghost<Perm<PCell<T>>>)`;
   - `borrow(&self, perm: Ghost<&Perm<PCell<T>>>) -> &T`;
   - `set(&self, perm: Ghost<&mut Perm<PCell<T>>>, val: T)`.

**Additions from the code** (not on the pages):
- In a normal build, `ghost! { body }` becomes `if false { Ghost::new({ body }) } else { Ghost::conjure() }`. That is why ghost code "obeys the typing rules of Rust": rustc type-checks and borrow-checks the body, and it is never executed.
- `return`, `break` and `continue` can't leave a ghost block: "cannot use `return` in ghost code", "cannot `break` to an outer loop in ghost code".
- The real errors: "cannot move a non-ghost variable into a `ghost!` block"; "called non-ghost function `terminating` in ghost context"; "cannot create a ghost variable in program context"; "dereference of a ghost variable in program context".
- `assert!` works in ghost code (`ghost_vec.rs`).

---

## 1. Cold open: when a snapshot isn't enough *[Ghost code, opening]*

**From the source:** you may need code used only in proofs "that yet still obeys the typing rules of Rust". Snapshots "are not enough, since they don't have lifetimes or ownership".

**What the video says:**
- One-line recap: a snapshot freezes a value for the proof.
- "But some proofs need a value that *changes*: a counter, a log of what happened, a permission handed from one function to another. Those need ownership and borrowing, the parts of Rust a snapshot doesn't have."
- Title: *The Ghost Heap*, subtitle *Ghost code in Creusot*. Four stops: ghost blocks · the rules · `Ghost<T>` · ghost data.

*Animation, slide 1-1 · a value that has to move.*
- A small labelled counter, `log`, sits beside a function.
- Three calls happen in turn, and each adds a tick to the counter, then passes the counter on to the next function. The counter is *moved*: an arrow shows ownership going with it.
- A caption under it: *changes, is owned, is passed on: needs Rust's rules*.
- On "a snapshot doesn't have", a small frozen chip labelled `snapshot` appears beside the counter and greys out: it can't be passed on like this.

*Animation, slide 1-2 · title.*
- The ground floor of the program draws in as a long track, with an upper floor above it, half hidden in mist.
- The title sets on the upper floor. The four stops appear as four small signs along the track.

**Terms introduced:** ghost code.

---

## 2. A `ghost!` block *[`ghost!` blocks; first example]*

**From the source:** `ghost! { … }` may contain "any kind of Rust code". The first example is `let mut g = ghost!(50); ghost! { *g *= 2; }; proof_assert!(g@ == 100);`.

**From the code:** `dummy.rs`, the normal-build expansion: `if false { Ghost::new({ body }) } else { Ghost::conjure() }`.

**What the video says:**
- The page's example: a ghost value `50`, doubled inside a ghost block, and proved to be `100`.
- What makes it ghost:
  - in the compiled program, the block sits behind `if false`;
  - rustc still type-checks and borrow-checks it, so it's real Rust;
  - it never runs.
- `ghost!(…)` returns a `Ghost<T>`: the block's value is wrapped automatically.

*Animation, slide 2-1 · there, but behind `if false`.*
- The page's three-line example on the ground floor.
- On "what makes it ghost", the `ghost!` block's lines turn a pale two-tone (`duotone`), while the ordinary lines keep their syntax colours.
- The block lifts slightly off the track. Beneath it, in small type, the normal-build expansion writes in: `if false { Ghost::new({ … }) } else { Ghost::conjure() }`.
- Two badges: *type-checked ✓ borrow-checked ✓* and *never runs*.
- On "returns a `Ghost<T>`", the block's value floats up to the upper floor as a pale box labelled `g`.

**Terms introduced:** `ghost!`, `Ghost<T>` (one line, explained in §5).

---

## 3. Ghost functions *[the second example]*

**From the source:** `#[check(ghost)] #[requires(*g < i32::MAX)] #[ensures((^g)@ == (*g)@ + 1)] fn add_one(g: &mut i32) { *g += 1; }`, then `let mut g = ghost!(41); ghost! { add_one(&mut *g); }; proof_assert!(g@ == 42);`.

**From the code:**
- `non_ghost.stderr`: calling a `#[check(terminates)]` function that isn't `#[check(ghost)]` gives "called non-ghost function `terminating` in ghost context".
- `integers.rs`: a `#[check(ghost)]` function on `Int`s.

**What the video says:**
- A ghost block may call only functions marked `#[check(ghost)]`.
- `add_one` is ordinary code with a contract and the ghost marking: it can run in a real program *and* be called from ghost code.
- Even a function marked to terminate isn't enough on its own; the real error is on screen.

*Animation, slide 3-1 · the ghost function.*
- `add_one` on the ground floor, with a `#[check(ghost)]` tag.
- Ghost code on the upper floor calls it; the call drops down a dotted line, runs, and returns `42` to the pale `g`.
- A second function, marked only `#[check(terminates)]`, is called the same way. The dotted line stops halfway, and the real error appears: *called non-ghost function `terminating` in ghost context*. *(non_ghost.rs)*

**Terms introduced:** `#[check(ghost)]`.

---

## 4. The rules that keep it erasable *[the restrictions list]*

**From the source:** ghost code must terminate; may call only `#[check(ghost)]` functions; may read an outer variable only if it is a `Ghost<T>` or `Copy`; may write only to `Ghost<T>` or `Snapshot<T>` variables. These "exist to ensure that ghost code is **erasable**".

**From the code:**
- "`ghost!` blocks must not contain loops without variants." and mutual recursion is rejected (`non_terminating.stderr`);
- "cannot move a non-ghost variable into a `ghost!` block" (`capture_non_copy_data.rs`: `ghost!(v)` with `v: Vec<i32>`);
- "cannot write to a non-ghost variable in a `ghost!` block";
- "cannot use `return` in ghost code" and "cannot `break` to an outer loop in ghost code" (`control_flow.rs`).

**What the video says:**
- One principle: delete every ghost block, and the program must behave exactly the same. Each rule follows from it:
  - **must terminate:** a ghost loop that never ended would hang the proof's version of the program;
  - **read only copies:** taking a real `Vec` would move it away from the real program;
  - **write only ghost data:** writing a real variable would change what the program does;
  - **no `return` or `break` out:** jumping out would change the real control flow.
- **Pause beat 1:** "`ghost!(v)` with `v: Vec<i32>`. Accepted?"
  - *Answer:* no. A `Vec` isn't `Copy`, so this would move it into ghost code. The real error is on screen.

*Animation, slide 4-1 · delete them all.*
- A short program on the ground floor with three pale ghost blocks among its lines.
- On "delete every ghost block", each ghost block closes to nothing through a shrinking circle (`irisWipe`), one after another.
- The program's output panel beside it shows the same values before and after, ticked green: *same behaviour*.
- The four rules appear one per cue, each beside a small icon: a loop with a variant; a call with a ghost tag; a copy arrow; a pale box.

*Animation, slide 4-2 · pause: taking a `Vec`.*
- `ghost!(v)` with `v: Vec<i32>`. The countdown ring runs, and nothing moves.
- On the answer, the `Vec` on the ground floor is pulled toward the upper floor, and the ground-floor box tears in two (`tear`): the real program would lose it. The real error appears: *cannot move a non-ghost variable into a `ghost!` block*. *(capture_non_copy_data.rs)*

**Terms introduced:** erasable.

---

## 5. `Ghost<T>` *[`Ghost<T>`]*

**From the source:** "In Creusot, it acts like a `Box<T>`, while in normal running code, it is an empty type." It "may not be dereferenced nor created in non-ghost code."

**From the code:**
- `ghost.rs`: "Conceptually, a `Ghost<T>` is an object of type `T` that resides in a special 'ghost' heap. This heap is inaccessible from normal code."
- `Deref` panics with "Ghost values cannot be dereferenced in program context".
- Errors:
  - "cannot create a ghost variable in program context" (`Ghost::new(1)` in ordinary code);
  - "dereference of a ghost variable in program context" (`*g = 3`);
  - "trying to access the contents of a ghost variable in program context" (`g.into_inner()`).
- No `View` impl: `g@` works by dereferencing.

**What the video says:**
- A `Ghost<T>` holds a `T` in a second heap that only ghost code can reach. The real program sees a value of size zero.
- Ordinary code may hold one, pass it around and return it, but never look inside or make one.
- **Pause beat 2:** "Ordinary code writes `*g = 3` on a `Ghost<i32>`. Accepted?"
  - *Answer:* no: "dereference of a ghost variable in program context". Only a ghost block may write it.
- `g@` gives the value's view, as for any value behind a pointer.

*Animation, slide 5-1 · seen from below.*
- The camera sits on the ground floor looking up. The `Ghost<i32>` `g` is on the upper floor, but from here it's only a blurred shape in the mist (`lensBlur`).
- Ordinary code passes `g` to a function, which is allowed (an arrow passes the blurred shape along), and returns it.
- **Pause beat 2:** `*g = 3` written on the ground floor. The countdown ring runs, and nothing moves.
- On the answer, the line turns rose with the real error *dereference of a ghost variable in program context*. Two more appear beneath: *cannot create a ghost variable in program context*, and *trying to access the contents of a ghost variable in program context*. *(create_in_program.rs, deref_in_program.rs)*
- The camera rises to the upper floor, where `g` is sharp, and `g@` reads its value.

**Terms introduced:** ghost heap.

---

## 6. Ghost tokens *[the access-token example, made real]*

**From the source:** the sketch `Data::new() -> (Data, Ghost<Token>)`, `read(&self, token: &Ghost<Token>)`, `write(&self, t, token: &mut Ghost<Token>)`.

**From the code:** `pcell.rs`:
- `pub fn new(value: T) -> (Self, Ghost<Perm<PCell<T>>>)`;
- `pub unsafe fn borrow<'a>(&'a self, perm: Ghost<&'a Perm<PCell<T>>>) -> &'a T`, with `#[requires(self == perm.ward())]`;
- `pub unsafe fn set(&self, perm: Ghost<&mut Perm<PCell<T>>>, val: T)`.

**What the video says:**
- A ghost value can be a *permission*. Making a `PCell` also hands back a ghost `Perm`, and reading or writing the cell requires showing that `Perm`, shared to read and mutable to write.
- The borrow checker enforces the rest: one mutable `Perm` at a time means one writer at a time, with no run-time cost, because the token doesn't exist when the program runs.

*Animation, slide 6-1 · the permit.*
- `PCell::new(value)` on the ground floor returns two things: the cell (on the ground floor) and a pale `Perm` card (on the upper floor).
- To read, `borrow` reaches up and shows the `Perm` card face-up (shared). To write, `set` takes the card in hand (mutable).
- A second writer tries to take the card at the same time. The borrow checker's red line blocks it, with the caption *one mutable `Perm`, one writer*.
- Caption: *the card isn't there at run time*. *(pcell.rs)*

**Terms introduced:** permission token.

---

## 7. Why not `Vec` *[Ghost structures, first part]*

**From the source:**
- `Vec::push` is not `#[check(ghost)]`, because it allocates, and "memory … on the actual machine, is finite".
- A hypothetical `Vec` filled past `usize::MAX` in ghost code would give `v@.len() <= usize::MAX@` by definition and `> usize::MAX@` by counting: "uh-oh". "The capacity of a ghost vector should be infinite."

**From the code:** `Vec::push` is `#[check(terminates)]` with the comment "can OOM", and not `#[check(ghost)]`.

**What the video says:**
- A `Vec` can't hold more than a `usize` can count, because it lives in real memory. A ghost vector has no such limit, and mixing the two would let a proof count past a number it also knows is the maximum.
- So ghost code doesn't push onto a `Vec` at all (the call isn't allowed).

*Animation, slide 7-1 · the vector that can't grow forever.*
- A `Vec` drawn as a container in real memory, with a hard edge marked `usize::MAX`.
- Pushes fill it toward the edge. Past it, the container bulges outward (`barrelDistortion`), and two contradictory statements appear beside it, the page's `v@.len() <= usize::MAX@` and `> usize::MAX@`, both rose: *uh-oh*.
- Caption: *so `Vec::push` isn't a ghost function*.

**Terms introduced:** none.

---

## 8. Mathematical data, used as code *[Ghost structures, second part]*

**From the source:** ghost code uses `Seq`, `FMap` and `FSet`, the counterparts of `Vec`, `HashMap` and `HashSet`, with program functions added. Since `s` is already a `Seq`, no `@` is needed.

**From the code:**
- `ghost_vec.rs`:
  ```rust
  let mut v = Seq::new();
  ghost! {
      v.push_back(21);
      v.push_back(10);
      v.push_back(30);
      let len = v.len();
      proof_assert!(len == 3);
      …
  };
  ```
- `Seq::new() -> Ghost<Self>`.
- `push_back` has `#[ensures(^self == self.snoc(x))]`.
- No `_ghost` suffix anywhere.

**What the video says:**
- A ghost sequence is built and changed like a vector, with `push_back`, `get`, `pop_back`, but it's the mathematical sequence itself, with no size limit and no `@`.
- The names are plain. The page's `push_ghost` and `len_ghost` don't exist at this version; the ghost methods are `push_back` and `len`.
- **Pause beat 3:** "In ghost code, can you `push` onto a `Vec`?"
  - *Answer:* not at this version: `Vec::push` isn't a ghost function. Use a ghost `Seq` and `push_back`.

*Animation, slide 8-1 · a sequence that just grows.*
- The real `ghost_vec.rs` lines on the upper floor. A pale `Seq` grows one element per `push_back`: `21`, `10`, `30`.
- `v.len()` writes `3` beside it, with no `@`.
- The page's `push_ghost` and `len_ghost` appear struck through in rose, with `push_back` and `len` written beside them in green.

*Animation, slide 8-2 · pause.*
- "Can ghost code push onto a `Vec`?" The countdown ring runs, and nothing moves.
- On the answer, the `Vec::push` call bounces off the upper floor, and a ghost `Seq::push_back` takes its place.

**Terms introduced:** none new (`Seq`, `FMap`, `FSet` named).

---

## 9. Integers with no limit *[Int in ghost]*

**From the source:** the `int` suffix, `let x = 42int;`. Ghost containers return lengths as `Int`, and `Seq` is indexed by `Int`.

**From the code:**
- `integers.rs`: `let x = ghost!(1int); ghost! { let y = 2int; let z = *x + y; let w = z * 3int; proof_assert!(w == 9); };`.
- `loop_in_ghost.rs`: a ghost `while` loop with `#[variant(i)]` and `#[invariant(y@ + i@ == x@)]`.
- `ghost_vec.rs`: `v.get(1int)`.

**What the video says:**
- In ghost code you can use the mathematical `Int` directly, with the `int` suffix. It doesn't overflow, so the arithmetic is the arithmetic of the proof.
- Lengths and indices of ghost containers are `Int`s.
- A ghost loop is allowed, with a variant, because it must end. The real loop is on screen.

*Animation, slide 9-1 · integers without an end.*
- `let y = 2int;` and `z * 3int` from `integers.rs` on the upper floor.
- A number line runs out to the right. Its far end grows progressively out of focus (`linearProgressiveBlur`) and never reaches a stop, unlike a `u32`'s line, which ends at a hard wall drawn below it.
- The real ghost loop from `loop_in_ghost.rs` slides in, with its `#[variant(i)]` highlighted: *ghost loops must end*.

**Terms introduced:** the `int` suffix.

---

## 10. Outro *[recap]*

**What the video says:**
- Recap card:
  - **`ghost!`:** real Rust, checked by the compiler, never run;
  - **rules:** terminate, call only ghost functions, read only copies or ghost data, write only ghost data;
  - **`Ghost<T>`:** a value in the ghost heap, which ordinary code can pass but not open;
  - **ghost data:** `Seq`, `FMap`, `FSet`, `Int`.
- "Snapshots remember. Ghost code computes, with all of Rust's rules, and then it disappears."
- Title card.

*Animation, slide 10-1 · both floors.*
- The two floors return. The recap rows fill in down the side.
- On the closing line, the mist on the upper floor thickens and the floor fades out, leaving the ground floor's program exactly as it was.
- The title card fades in.

---

## Corrections and additions

1. There is no `_ghost` suffix: the ghost methods are `push_back`, `len` and so on, and the logic versions are `len_logic` and the like. `push_ghost` and `len_ghost` don't exist.
2. `Seq::new()` returns `Ghost<Seq<T>>`; the real test creates it outside the ghost block.
3. Ghost loops need `#[variant]`. The pages' bare `for` loops would be rejected.
4. There is no `View` for `Ghost`; `g@` works by dereferencing. In logic `Ghost<T>` is `T`.
5. The token example is made real with `PCell` and `Perm`.
6. *(Additions.)*
   - The normal-build expansion of `ghost!`.
   - The control-flow rules.
   - The real error texts.
   - `assert!` in ghost code.

## Open decisions

- **The title.** Alternatives: *Real Rust, Never Run*; *Erasable*.
- **The `usize::MAX` paradox (§7).** Whether to show the page's hypothetical code (which can't compile at this version), or only describe it.
- **`ghost_let!` (`ghost_let.rs`).** Whether to mention it.
- **§6.** It overlaps with the linked-list video's `Perm`s. Since each video stands alone, the plan is to keep it short.
