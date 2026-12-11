# What Actually Runs *(working title)*
### The erasure check in Creusot: one attribute that ties the function you prove to the function you ship, what gets erased, A-normal form, how it fails, checks across crates, and ghost functions

*An outline for a presentation of the "Erasure check" section of the Creusot User Guide (`guide/src/erasure.md`, 967 words, one page). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the page, it draws on:*
- *the checker, `creusot/src/validate/erasure.rs` (its error messages and the `Perm` intrinsics);*
- *the attribute's documentation, `creusot-std/src/macros.rs` (`#[erasure]`, `#[erasure]` inside `extern_spec!`, and `erase!`);*
- *real uses in `creusot-std`: `std/ptr.rs` (`Perm::from_box`), `std/thread.rs`, `std/option.rs`, `ghost.rs` (`Ghost::borrow`, `borrow_mut`, `conjure`);*
- *the flag, `creusot-args/src/options.rs` (`--erasure-check`, `--erasure-check-dir`) and `cargo-creusot/src/main.rs` (the `_creusot_erasure` default);*
- *the tests `tests/should_succeed/specification/erasure.rs` and `tests/should_fail/bad_erasure.rs` with its recorded `bad_erasure.stderr`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "this page", and names no people or publications. It assumes a viewer who has written contracts in Creusot and has used `Ghost`, `ghost!` and `proof_assert!`, which it recaps in one line.
- **Reviewed, not run.** Code on screen is real: the page's `h`/`f`/`g` example (corrected), the tests and their recorded error output, or `creusot-std`. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Creusot is "Creu-zoh".
  - `#[erasure(f)]` is "erasure f", and `#[erasure(_)]` is "erasure underscore".
  - `f2` is "f two", `h2` is "h two", `Ghost<Int>` is "ghost int".
  - A-normal form is "A normal form".
  - THIR is never spoken; say "the compiler's typed syntax tree".
  - `-Zbuild-std` is "build std", and `_creusot_erasure` is "the Creu-zoh erasure folder".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one slide, except §8 (two), 12 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - acetate overlays and tracing paper, the obvious picture for "lay one over the other" (*Pointers With Permits*, *The Ghost Heap*);
  - keys and key-cutting (permissions in *The Ghost Heap*);
  - letterpress sorts and composing sticks (*Everything Evaluates*);
  - stamps, doorways and airlocks;
  - plus the recurring elements of the eight previous Creusot videos: the face-down card, the pearl strand, the lilac card, the shadow screen, the boomerang, the amber drop, the upper floor and the ten-bar. Ghost code keeps its series colour, teal, and nothing else from *The Ghost Heap*.
- **Recurring element** (deliberate): **the piano roll.**
  - What runs is drawn as a player-piano roll: a paper strip read left to right, one punched hole per call, in order. A small piano at the strip's end is what actually plays it.
  - The verified function's roll has the same holes, plus marks the piano can't read: contracts pencilled in lilac in the margin, and ghost code painted in teal between the holes.
  - The erasure check is a reading head that runs along two rolls at once and registers only the punched holes.
  - The rolls appear in 1-1. The outro feeds the finished roll into the piano.
- The countdown ring is used for the three pause beats, with the series' role colours: Rust in syntax colours, logic in lilac, ghost in teal, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the six-use group of the ledger, avoiding the five the guide marks as overused and every effect of the fourteen previous Creusot videos. None is shared with *Know the Edges*.
  - `noiseDisplacement` (1-1): annotations erased and trait resolution shifting, so the shipped roll wobbles;
  - `colorKey` (4-1): erasing, as keying out the ghost and contract colours;
  - `gridlines` (5-1): A-normal form, one call per row;
  - `invert` (6-1): the mismatched expression, flipped to negative;
  - `regionBlur` (8-1): a body in another crate, unreadable until it is saved;
  - `halftoneLinearGradient` (10-1): a ghost function's call dissolving to nothing.
- Code invented for the video carries *for example*; the corrected `g(f(x))` sentence carries *corrected*; test-suite and `creusot-std` code carry their file name in small type.


**Storyboard (2026-12-10).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 65 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 12, one per slide. Chapters: Cold open, Erasing, Matching, Across crates, Naming, Close.
- **Runtime:** about 8:46, estimated from the script with no audio yet, including the three 4 s countdowns. That is under the ≈ 10 min target; the final audio will set the true length.
- **Effects:** all six, once each, as listed above. Each was checked at full size (`video/tools/full.mjs` renders single full-size frames). `noiseDisplacement` runs as three overlapping centres, because its radius can't exceed the strip's height. `halftoneLinearGradient` uses source-colour dots on a transparent patch carrying only the hole.
- **The highlighter** is adapted for this video: `#[erasure]` attributes gold, contracts lilac, `#[trusted]` orange, other attributes slate, and `ghost!`/`snapshot!`/`proof_assert!` teal.
- **Deviations from the animation text:**
  - **1-1:** the title box takes the place of the two code panels, which fade out, rather than setting above the rolls. The `?` sits over a dashed rose line between the piano and the verified roll. The drifting hole is relabelled `g2 ?` in rose, and a caption, *what's left may not be what was checked*, sits under the right roll.
  - **2-1:** no connecting colour on the word `foo` alone. The attribute line and `foo`'s signature line light gold together. A teal `Ghost<Int>` label sits under the stripe, and both holes are labelled `x`.
  - **3-1:** the stations are three boxes on a rail. *normalize* reads *in a moment*, not *see below*. The pointer rules have a small note, *pointer-permission functions: fixed erasures*. The `#[trusted]` roll sits under an orange arc labelled *skips the check*.
  - **4-1:** `colorKey` keys teal, then lilac, over an underlay copy with those lines blank, so the keyed lines leave gaps. Once keying is done the panel compacts to `let (y, _) = f2(x);` / `g2(y, _)`, and on step 2 it reads `let y = f(x);` / `g(y)`. The side cards' attribute lines light gold. Two captions were added: *step 1 · …* and *step 2 · …*.
  - **5-1:** the nested boxes dim rather than unfolding; the two rows appear inside the gridlines panel, labelled *row 1* and *row 2*. The *corrected* label reads `CORRECTED · g(f(x))`. The verdict reads *identical*, and a caption, *nesting doesn't count; order does*, was added.
  - **6-1:** the bodies are single expressions, so the rolls' holes are the operands (`x`, `y` and `x`, `x`). The error card shows the real first line, with the two marked sides as labels beside the rolls. The answer shows the two bodies as numbered rows, with rose threads crossing between them, and the error card with `#[erasure] side (mismatched value)` below. The test's comment is highlighted gold in the `p2` panel instead of appearing separately.
  - **7-1:** the lines that differ are outlined (gold, then green), not highlighted. The answer is a three-line column under `test_foo`: what is erased and replaced, `p.0.quux()` as `<i32 as Quux>::quux(&p.0)`, and a verdict. At `{box}` the `quux2` card gives way to `Perm::from_box`, whose `Ghost<Perm<*const T>>` is underlined in teal, with a teal caption.
  - **8-1:** the code in both crates is invented (`dep::f`, labelled *for example*). The folders are drawn as folder icons, and the three commands sit in a terminal pane at bottom left.
  - **8-2:** a cue `{flag}` was added for "until you ask". The warning card turns into a rose error when the lever reaches `error`, and the switch's caption changes from *(default: warn)* to *(bare: error)*. A grey `dep` box sits beside `core` and `std`, and the `rustup component add rust-src` command appears in small type.
  - **9-1:** a two-row layout instead of a row of four, because the code is too wide for four across. The `private` chip sits under the `private` keyword. The `erase!` card is at the right, with a dashed arc to a `fn spec::Queue::<T>::new` chip at the lower left. The nested `f` and `g` sit at the bottom right.
  - **10-1:** the roll's holes are `a()`, `x.borrow()` and `b()` (*for example*). A caption was added: *#[erasure(_)]: the call is dropped*.
  - **11-1:** the piano sits on the left, under the recap, and the merged roll feeds leftward into it, so that `f` plays before `g`.


**Video (2026-12-10).** `out/what-actually-runs.mp4`, 8:06, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 6,600 characters, with no redos.
- **Speech-to-text check:** only spelling differences ("Crusoe" for Creusot, "f two" for `f2`).
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing in the video. The dense `test_foo` panels (7-1) read cleanly at full size.
- **Captions:** `tools/meta.mjs` reverses the spoken forms (`f two` → `f2`, `build std` → `-Zbuild-std`, `Creu-zoh` → `Creusot`).
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Erasure Check*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 12 slides, in 11 sections. |
| **Assumed audience** | A Rust programmer who has written contracts and ghost code in Creusot. |
| **Thesis** | Verifying a function changes its code: you add contracts, ghost arguments, ghost blocks and assertions. So the function you proved is not quite the function you run. `#[erasure(f)]` closes that gap. It checks, syntactically, that once everything logical is erased, the verified function is the original `f`, call for call and in the same order. |
| **One-line answer** | Strip the ghosts, swap each call for what it erases to, line both up in A-normal form: if they match, what you proved is what runs. |

**Pause beats (3):**
- §6: `p` builds `P { a: q(), b: q() }`, and `p2` builds `P { b: q(), a: q() }`, the same struct with the fields written in the other order. Does `#[erasure(p)]` on `p2` pass?
- §7: `test_foo2` replaces `p.0.quux()` with `quux2(&p.0, y)`, a plain call with a reference and an extra ghost argument. Does `#[erasure(test_foo)]` pass?
- §8: after a fresh clone, a cross-crate check reports "Missing body of #[erasure] target". Is the code wrong?

---

## Where the page and the code differ

1. **The worked example misquotes its own `h`.** `h` is defined as `g(f(x))`, but the text later says "The body `f(g(x))` of the function `h` gets rewritten". The A-normal form that follows (`let y = f(x); g(y)`) is of `g(f(x))`. The video says `g(f(x))` throughout, labelled *corrected* where the page's sentence would have appeared.
2. **`split` is shown as a free function.** The page (and the attribute's own doc example) writes `fn split<T, U>(g: Ghost<(T, U)>) -> …`. In `creusot-std`, the ghost functions are methods on `Ghost`: `pub fn borrow(&self) -> Ghost<&T>`, `borrow_mut`, `conjure`. The video shows the real `Ghost::borrow`, from `ghost.rs`.
3. **"`#[trusted]` functions skip the check."** This is true, and the test suite shows it: `#[trusted] #[erasure(foo)] pub fn foo3(x: i32) -> i32 { foo(x) }` is accepted, though its body calls `foo` instead of being `foo`'s body. The attribute still serves the functions that *call* `foo3`: they're compared as if they called `foo`.

**Additions from the code** (not on the page):
- **The real error messages**, from `erasure.rs` and `bad_erasure.stderr`:
  - "failed #[erasure] check for add2", with "erased expression" on the target side and "#[erasure] expression" on the other;
  - "#[erasure] target must have a body";
  - "#[erasure] side (mismatched value)";
  - for cross-crate checks, "Missing body of #[erasure] target" and "Some cross-crate `#[erasure]` checks were skipped."
- **`#[erasure]` with no argument** works inside `extern_spec!`, and checks that the spec's body matches the original function's. `creusot-std` uses it on `Option::is_some` and others in `std/option.rs`, and in `std/range.rs`.
- **`erase!`** says that `source` erases to `target` without putting the attribute next to `source`: `fn source => target`.
- **A real use:** `Perm::from_box(val: Box<T>) -> (*mut T, Ghost<Perm<*const T>>)` is `#[erasure(Box::<T>::into_raw)]`. It's the page's `f2` pattern, a real return value paired with a ghost one, in the standard library of a verifier.
- **`--erasure-check-dir`** moves the `_creusot_erasure` folder. By default it sits at the workspace root.
- **The flag's shape:** `--erasure-check` defaults to `warn`, and writing it bare means `error`.

---

## 1. Cold open: two functions *[intro]*

**From the source:** "Verifying functions with Creusot requires modifying their code… This creates a gap between the function that is verified and the function that is compiled and run." The gap is two-fold.
- The verified function is a different function from the original, and you may want to keep shipping the original, for instance to avoid depending on Creusot.
- Even if you compile the verified one, its annotations are erased first, and erasing them "may affect trait resolution", so what runs may not be what was verified.

**What the video says:**
- Two functions side by side:
  - the one you wrote, `fn h(x: A) { g(f(x)) }`;
  - the one you proved, `h2`, with `requires`, `ensures`, a ghost result and a `ghost!` block.
- "You proved the one on the right. You ship the one on the left. What connects them?"
- "Even if you shipped the right one, Rust strips the proof parts first, and what's left isn't guaranteed to be what was checked."
- Title: *What Actually Runs*, subtitle *The erasure check in Creusot*.

*Animation, slide 1-1 · two rolls.*
- Left: `fn h(x: A) { g(f(x)) }` on a code panel. Under it a short roll unspools to the right with two punched holes, labelled `f` then `g`, and ends at a small piano marked *runs*.
- Right: `h2` on a second panel, its `requires`/`ensures` lines in lilac and its `ghost!` line in teal. Its roll unspools under it: the same two holes, labelled `f2` and `g2`, with lilac pencil marks in the margin and a teal stripe between them. It ends at a check mark marked *proved*.
- On "What connects them?", a dashed rose gap opens between the two rolls.
- On "Rust strips the proof parts first", the right roll's marks fade, and the strip wobbles (`noiseDisplacement`). Its `g2` hole drifts a little off the line, with a small rose *?*: *what's left may not be what was checked*. The wobble settles and stops.
- The title and subtitle set above both rolls.

**Terms introduced:** verified function, original function, erasure.

---

## 2. One attribute *[Overview]*

**From the source:** `#[erasure(f)]` goes on a function definition. It asserts that the annotated function and the target `f` "have the same runtime behavior". It's "a syntactic check" that matches the two bodies "modulo small code transformations to ignore purely logical constructs".

**From the code:** `erasure.rs` (test):
```rust
fn foo(x: i32) -> i32 { x }

#[erasure(foo)]
fn foo2(x: i32, _: Ghost<Int>) -> i32 { x }
```

**What the video says:**
- "Put `erasure` on the verified function, naming the original."
- The smallest real case: `foo2` takes a ghost argument `foo` doesn't. Drop it, and the bodies are the same.
- "It's syntactic. Creu-zoh doesn't prove that the two compute the same thing. It checks that they're written the same way, once the proof parts are gone." This is what makes it cheap, and it's also why it's strict (§6).

*Animation, slide 2-1 · same holes.*
- `foo` and `foo2` on two code panels, one above the other. `#[erasure(foo)]` types onto `foo2`, and on "naming the original" the word `foo` in the attribute and the name `foo` in the panel above light in the same colour.
- Under each panel, its roll: both have one hole, `x`; `foo2`'s also has a teal stripe for the `Ghost<Int>` argument.
- On "syntactic", a reading head slides along both rolls together. It passes over the teal stripe without registering it, stops at the hole, and both rows tick green.
- Caption: *compared as written, not as computed*.

**Terms introduced:** `#[erasure(f)]`, target.

---

## 3. What gets erased *[Overview: the three operations]*

**From the source:** the check does three things.
1. It erases `Ghost` and `Snapshot` variables, `ghost!`, `snapshot!` and `proof_assert!` blocks, and the `#[ensures]`, `#[requires]` and `#[invariant]` attributes.
2. It replaces each called function with its own `#[erasure]` target.
3. It compares the bodies up to A-normal form.

It also gives four rules for pointers: `Perm::as_ref(ptr)` erases to `&*ptr`, `Perm::as_mut(ptr)` to `&mut *ptr`, `Perm::from_ref(r)` to `r as *const T`, and `Perm::from_mut(r)` to `r as *mut T`.

**From the code:** `erasure.rs` recognizes the four as intrinsics (`PermAsRef`, `PermAsMut`, `PermFromRef`, `PermFromMut`).

**What the video says:**
- The three steps as a short list: erase, replace, normalize.
- "Erase" covers everything that exists only for the proof: ghost values, snapshot values, their blocks, assertions, contracts.
- "Replace" is why the check composes. A verified function may call other verified functions, and each call is swapped for what *it* erases to.
- The pointer rules, in one line: "the permission-based pointer functions erase to the plain pointer operations they stand for: a dereference, or a cast."
- `#[trusted]` functions skip the check.

*Animation, slide 3-1 · three stations.*
- A reader drawn as three stations along a roll's path: **erase** · **replace** · **normalize**, each lit in turn as it's named.
- At **erase**, the chips it removes fan out above the station in teal and lilac: `Ghost`, `Snapshot`, `ghost!`, `snapshot!`, `proof_assert!`, `requires`, `ensures`, `invariant`.
- At **replace**, one hole labelled `f2` carries a small hanging tag, `→ f`.
- **normalize** stays dim with *see below*.
- On the pointer rules, a two-column table settles under the stations: `Perm::as_ref(ptr)` → `&*ptr`, `Perm::as_mut(ptr)` → `&mut *ptr`, `Perm::from_ref(r)` → `r as *const T`, `Perm::from_mut(r)` → `r as *mut T`.
- On "`trusted`", a roll marked `#[trusted]` goes round the reader on a bypass arc, unread.

**Terms introduced:** erase, replace, A-normal form (named here, explained in §5).

---

## 4. The example, step by step: erase and replace *[Example]*

**From the source:**
```rust
fn h(x: A) { g(f(x)) }
fn f(x: A) -> B { /* ... */ }
fn g(y: B) { /* ... */ }

#[erasure(h)] #[requires(...)] #[ensures(...)]
fn h2(x: A) {
    let (y, i) = f2(x);
    ghost!(...);
    g2(y, i)
}
#[erasure(f)] fn f2(x: A) -> (B, Ghost<I>) { /* ... */ }
#[erasure(g)] fn g2(y: B, i: Ghost<I>) { /* ... */ }
```
- After erasing, `h2` becomes `let (y, _) = f2(x); g2(y, _)`.
- After replacing, it becomes `let y = f(x); g(y)`. "The erasure of `f2` also replaces its result tuple with its only non-ghost component."

**What the video says:**
- The verified `h2` threads a ghost value `i` from `f2` to `g2`, and has a ghost block in between.
- Step 1: the contract lines, the ghost block and the ghost half of each value disappear.
- Step 2: `f2` becomes `f`, `g2` becomes `g`, and the pair `(y, i)` becomes just `y`, because the ghost half has gone.

*Animation, slide 4-1 · keyed out.*
- `h2` on a code panel, with its roll beneath and the cards `#[erasure(f)] fn f2` and `#[erasure(g)] fn g2` at the side.
- On "Step 1", teal is keyed out of the frame (`colorKey`), then lilac: the `ghost!` line, the contract lines, the teal stripe and the margin pencil vanish from panel and roll alike. What remains reads `let (y, _) = f2(x); g2(y, _)`.
- On "Step 2", the `f2` and `g2` labels on the roll's holes flip to `f` and `g`, each taken from its side card. The `(y, _)` pattern closes up to `y`.

**Terms introduced:** none new.

---

## 5. The example, step by step: A-normal form *[Example, corrected]*

**From the source:** "Before comparing `h2` and `h`, we put them both in A-normal form." `h` is rewritten as `let y = f(x); g(y)`. *(The page's sentence names the body as `f(g(x))`; it is `g(f(x))`. See "Where the page and the code differ", item 1.)*

**What the video says:**
- "A-normal form means every intermediate result gets a name, one call per line. `g(f(x))` becomes: let y be f of x, then g of y."
- So the nesting of calls doesn't matter, but their order does.
- "Now `h2` and `h` are identical, line for line. The check passes."

*Animation, slide 5-1 · one call per row.*
- `h`'s body `g(f(x))` drawn as nested boxes: `g` around `f` around `x`. A small *corrected* label sits beside it.
- On "every intermediate result gets a name", gridlines draw across the panel (`gridlines`). The nested boxes unfold onto two rows: `let y = f(x);`, then `g(y)`. `h`'s roll beside them now has one hole per row.
- On "identical", `h2`'s roll from 4-1 slides in beside `h`'s. The rows line up, and each ticks green.
- The gridlines fade.

**Terms introduced:** A-normal form.

---

## 6. When it fails *[filled in from `bad_erasure.rs`]*

**From the code:**
- `bad_erasure.rs`:
  ```rust
  pub fn add(x: usize, y: usize) -> usize { x + y }
  #[erasure(add)]
  pub fn add2(x: usize, y: usize) -> usize { x + x }
  ```
  The recorded error is "failed #[erasure] check for add2", with `y` marked "erased expression" and the second `x` marked "#[erasure] expression".
- `#[erasure(T::quux)] pub fn quux2<T: Quux>() {}`, where `quux` is a trait method with no body, gives "#[erasure] target must have a body".
- The pause beat's code:
  ```rust
  pub fn p() -> P { P { a: q(), b: q() } }
  // Wrong if `q` returns different values.
  #[erasure(p)]
  pub fn p2() -> P { P { b: q(), a: q() } }
  ```
  It gives "failed #[erasure] check for p2", with "target side" and "#[erasure] side (mismatched value)".

**What the video says:**
- `add2` is the obvious mismatch, and the error points at both sides: the `y` in the original and the `x` in the copy.
- A target must have a body to compare against. A trait method with no default body has none.
- **Pause beat 1:** "`p2` builds the same struct as `p`, with the fields written in the other order. Does the check pass?"
  - *Answer:* no. In A-normal form, `p` calls `q` for `a` first, and `p2` calls it for `b` first. If `q` returned different values on each call, the two structs would differ. The check compares evaluation order, not just the final shape. The test's own comment says it: "Wrong if `q` returns different values."

*Animation, slide 6-1 · out of order.*
- `add` and `add2` on two panels, each with its roll; the reading head runs along both. At the second operand it stops, and the two mismatched holes flip to negative (`invert`). Beside them, the real labels from the error: *erased expression* on `y`, *#[erasure] expression* on `x`, under the line `error: failed #[erasure] check for add2`.
- Below, small: `#[erasure(T::quux)] pub fn quux2<T: Quux>() {}`, with its target card empty and the line `#[erasure] target must have a body`.
- The pause beat: `p` and `p2` on two panels; the countdown ring runs, and nothing moves.
- On the answer, both bodies unfold onto rows as in 5-1, with no gridlines this time: `p` reads `q()` for `a`, then `q()` for `b`; `p2` reads `b` first. Two rose threads cross between the rows. The error line `#[erasure] side (mismatched value)` sets below, and the test's comment, *Wrong if `q` returns different values.*, appears in small type.

**Terms introduced:** none new.

---

## 7. A bigger match *[filled in from `erasure.rs` (test)]*

**From the code:** `tests/should_succeed/specification/erasure.rs`:
```rust
impl Quux for i32 { fn quux(&self) { let _ = foo(*self); } }

#[erasure(<i32 as Quux>::quux)]
fn quux2(x: &i32, y: Ghost<Int>) -> Ghost<Int> {
    let _ = foo2(*x, y);
    ghost! { 0int }
}
```
- `test_foo` calls `foo(a)` and `p.0.quux()`.
- `#[erasure(test_foo)] test_foo2` calls `foo2(a, y)` and `quux2(&p.0, y)` in their place, and is otherwise the same line for line.

**What the video says:**
- `quux2` is a free function standing in for a trait method. It takes a ghost argument and returns a ghost value. Its body calls `foo2`, which itself erases to `foo`.
- **Pause beat 2:** "`test_foo2` replaces the method call `p.0.quux()` with `quux2(&p.0, y)`. Does the check pass?"
  - *Answer:* yes. The ghost argument `y` is erased, and `quux2` is replaced by its target, `i32`'s `quux`. The method call `p.0.quux()` is itself a call to that same method with `&p.0`, because Rust inserts the reference automatically. The two lines match, and so does `foo2(a, y)` against `foo(a)`.
- `creusot-std` relies on this: `Perm::from_box`, which returns a raw pointer paired with a ghost permission, is `#[erasure(Box::<T>::into_raw)]`. That's `f2`'s shape, in real code.

*Animation, slide 7-1 · the hidden reference.*
- `test_foo` and `test_foo2` side by side, from `erasure.rs`. The lines that differ are highlighted: `foo(a)` against `foo2(a, y)`, and `p.0.quux()` against `quux2(&p.0, y)`. `quux2`'s definition is a small card above.
- The pause beat: the countdown ring runs, and nothing moves.
- On the answer: in `test_foo`, a small `&` slides in front of `p.0`, and the line rewrites itself to `<i32 as Quux>::quux(&p.0)`. In `test_foo2`, the `y` arguments fade out, and `quux2` and `foo2` flip to `<i32 as Quux>::quux` and `foo`. The two lines match, and both tick green.
- A small card slides up from the bottom: `Perm::from_box`'s signature with `#[erasure(Box::<T>::into_raw)]`, from `ptr.rs`. The `Ghost<Perm<…>>` half of its return type is teal.

**Terms introduced:** none new.

---

## 8. Across crates *[Usage: Cross-crate checks; Using `core` and `std`]*

**From the source:**
- Within a crate, the check "works simply as you would expect".
- When the target is in another crate, failures are warnings by default, "because they require some setup".
- The check compares the compiler's typed syntax trees (THIR), which exist only while the crate that defines them is being compiled. So the project is compiled twice: first to learn which definitions are needed, then so that dependencies export them.
- The exported definitions are stored in `_creusot_erasure`, so that they survive `rm -r target/creusot`.
- The commands:
  ```
  cargo creusot --only=coma
  rm -r target/creusot # Force rebuilding from scratch
  cargo creusot --erasure-check
  ```
- You must recompile twice whenever you add an `#[erasure]` or update a dependency.
- The errors therefore differ depending on whether you've rebuilt from scratch at least once: "missing bodies" or "the actual check failed".
- `--erasure-check=no|warn|error`; bare `--erasure-check` means `error`.
- For targets in `core` or `std`, use `-Zbuild-std`, with `rust-src` in the toolchain.

**From the code:**
- `options.rs`: `default_value_t = ErasureCheck::Warn, default_missing_value = "error"`, and `--erasure-check-dir`.
- `main.rs`: if the check isn't `no` and no directory is given, the directory is `<workspace root>/_creusot_erasure`.

**What the video says:**
- "Comparing bodies needs the bodies. Rust keeps a function's typed syntax tree only while it's compiling that function's crate, so a dependency has to be asked to save it."
- Hence two builds: the first finds out what's needed, and the second has the dependencies save it, in a folder that outlives a clean build.
- **Pause beat 3:** "Fresh clone, one build, and a cross-crate check reports 'Missing body of #[erasure] target'. Is your code wrong?"
  - *Answer:* not necessarily. The dependency hasn't been asked to save that body yet. Rebuild from scratch, and you'll see either a pass or the real mismatch. That ambiguity is why cross-crate failures are only warnings until you ask for `--erasure-check`.
- `core` and `std` are dependencies too, so they must be rebuilt from source with `-Zbuild-std`, and that needs the `rust-src` component.

*Animation, slide 8-1 · two builds.*
- Two crates side by side: *your crate*, with a function carrying `#[erasure(dep::f)]`, and *a dependency*, whose `f` body is blurred (`regionBlur`): from here, unreadable.
- On "the first", a scan bar passes over your crate and drops the name `dep::f` into a small list: *needed*.
- On "the second", the dependency rebuilds. The blur lifts from `f`'s body, and a copy of it drops into a folder below labelled `_creusot_erasure/`.
- On "outlives a clean build", a `target/creusot/` folder beside it empties; `_creusot_erasure/` stays full.
- The three real commands set as terminal lines at the bottom, one per beat.

*Animation, slide 8-2 · which error?*
- The pause beat: a terminal card reads `warning: Missing body of #[erasure] target`. The countdown ring runs, and nothing moves.
- On the answer, two rows appear beside it: *one build* → *missing body*, and *rebuilt from scratch* → *pass, or the real mismatch*.
- A three-position switch, `no · warn · error`, sits under them with its lever on `warn`. On "until you ask", the lever moves to `error`, and the terminal card's `warning` turns into a rose `error`.
- On "`core` and `std` are dependencies too", two more crate boxes, `core` and `std`, join the dependency, each with a small `-Zbuild-std` badge, and `rust-src` beneath.

**Terms introduced:** `--erasure-check`, `_creusot_erasure`, `-Zbuild-std`.

---

## 9. Naming the target *[Usage: Private functions; Nested functions; additions]*

**From the source:**
- A private function is named with `private` and its full path: `#[erasure(private crate_name::path::to::f)]`.
- Nested functions are matched automatically, by name:
  ```rust
  fn f() { fn inside_f() {} inside_f() }
  #[erasure(f)]
  fn g() { fn inside_f() {} inside_f() }
  ```
  The inner function needs no attribute, but it must have the same name.

**From the code:**
- `macros.rs`: inside `extern_spec!`, a bare `#[erasure]` checks that the spec's body matches the original. `std/option.rs` uses it on `is_some` and others.
- `erase! { fn source => target; }` declares the same relation as `#[erasure(target)]` on `source`, without having to sit next to `source`'s definition. `source` must be in the current crate, but `target` may come from another.

**What the video says:**
- Four ways to name what you erase to:
  - a path;
  - `private` and a full path, for a function you couldn't otherwise name;
  - nothing at all, inside `extern_spec!`, meaning "the function this spec is for";
  - `erase!`, to declare the pairing from a distance.
- Nested functions come along for free, matched by name.

*Animation, slide 9-1 · four ways to name.*
- Four short code cards in a row, each set as it's named:
  - `#[erasure(f)]`;
  - `#[erasure(private crate_name::path::to::f)]`, with the path's last segment marked *private*;
  - the real `extern_spec!` block from `option.rs`, with the bare `#[erasure]` above `is_some`, and the word *same function* under it;
  - `erase! { fn source => target; }`. Its card sits apart from the others, at the far right, and a dotted arc spans from it back to a `source` function at the far left: *declared from a distance*.
- On "nested functions", `f` and `g` with their inner `inside_f` appear small below. The two `inside_f` names light in the same colour: *matched by name*.

**Terms introduced:** `private` paths, `extern_spec!` (one line), `erase!`.

---

## 10. Ghost functions *[Usage: Ghost functions, corrected]*

**From the source:** some functions can appear outside ghost blocks but erase completely. Examples are `Ghost::split` and `Ghost::borrow`. They are marked `#[erasure(_)]`.

**From the code:** `ghost.rs`:
```rust
impl<T: ?Sized> Ghost<T> {
    #[trusted]
    #[erasure(_)]
    #[check(ghost)]
    #[ensures(**result == **self)]
    pub fn borrow(&self) -> Ghost<&T> { Ghost::conjure() }
}
```
`conjure`, which `#[requires(false)]`, is marked the same way.

**What the video says:**
- "Erasure underscore means: this call erases to nothing." A call to `Ghost::borrow` in verified code is simply dropped when the bodies are compared.
- They are `trusted`: their bodies only conjure a ghost value, so there's nothing to compare.
- *(Shown as a method, as in `creusot-std`, not as a free function.)*

*Animation, slide 10-1 · erases to nothing.*
- The real `Ghost::borrow` from `ghost.rs` on a code panel, its `#[erasure(_)]` line lit.
- Beside it, a short roll with three holes, the middle one labelled `x.borrow()` (*for example*). On "erases to nothing", that hole dissolves from one side to the other into finer and finer dots (`halftoneLinearGradient`), and the roll closes up to two holes.
- `conjure` appears under `borrow`, with its `#[requires(false)]` in lilac: *never callable in proved code*.
- A small note under the panel: *a method on `Ghost`*.

**Terms introduced:** `#[erasure(_)]`, ghost function.

---

## 11. Outro *[recap]*

**What the video says:**
- Recap card:
  - **attach:** `#[erasure(f)]` on the verified function;
  - **erase:** ghosts, snapshots, assertions, contracts;
  - **replace:** every call by its own erasure;
  - **compare:** in A-normal form, so order counts;
  - **across crates:** two builds, `_creusot_erasure`, `--erasure-check` to make it an error;
  - **naming:** `private`, bare inside `extern_spec!`, `erase!`, and `_` for ghost functions.
- "A proof is about the code it saw. The erasure check makes sure that code is the code you ship."
- Title card.

*Animation, slide 11-1 · it plays.*
- The recap rows fill in on the left, one per beat.
- On the right, the two rolls from 1-1, now with matching holes, slide together into one roll and feed into the piano. Its keys press down in time with the holes as they pass: `f`, then `g`.
- The title card fades in.

---

## Corrections and additions

1. The worked example's sentence says `f(g(x))`. The body is `g(f(x))`. The video uses the corrected form.
2. `Ghost::split` and `Ghost::borrow` are methods on `Ghost`, not free functions. The video shows the real `borrow`.
3. *(Additions.)*
   - The real error messages and their two marked sides.
   - Evaluation order is part of the comparison (`p` / `p2`).
   - A method call matches a plain call to the same method with a reference (`test_foo2`).
   - `Perm::from_box` erases to `Box::into_raw`.
   - A bare `#[erasure]` works in `extern_spec!`, and `erase!` exists.
   - `--erasure-check-dir`; bare `--erasure-check` means `error`.

## Open decisions

- **The title.** Alternatives: *Same Code, Minus the Ghosts*; *Proved Is Shipped*.
- **`bad_erasure.rs` also contains `bar2`.** It erases to `bar`, but calls `baz::<0>()` where `bar` calls `baz::<42>()`, and the recorded output shows no error for it. Whether that's a known gap or an unfinished test can't be settled without running it, so the video doesn't show it.
- **The trait-resolution half of the gap (§1).** The page gives no example of erasing annotations changing which impl is chosen. The video states it in one line, without an invented example.
- **The pointer rules (§3).** Kept to one spoken line. They could get their own slide if the viewer is expected to know `Perm` from pointer verification.
