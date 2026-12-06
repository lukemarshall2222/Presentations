# Read, Spec, Step *(working title)*
### Reading Aeneas's Lean output and proving things about it: values for references, backward functions, Result, loops, `⦃ ⦄` specs and the `step` tactic

*An outline for a presentation of "Aeneas Overview for Proof Engineers" (`documentation/aeneas-overview.md`) from the Aeneas repository, commit 7d2dc39 (2026-12-04). The combined documentation is in `material/aeneas-documentation.md`, lines 223–686. Section numbers in brackets refer to that page. Generated code on screen is checked against the Aeneas test suite at the same commit (`tests/lean/NoNestedBorrows.lean`, `Loops.lean`, `LoopsRec.lean`), and library names against `backends/lean/Aeneas` (read, not run).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the documentation", "the guide", "the overview", "the README", "skill file", or any section name. It just explains how to read the code and how to prove things about it.
- **Reviewed, not run.** Nothing was built or executed. The corrections below come from cross-reading the material against itself and against the Aeneas source and test outputs at the same commit.
- **Picks up where *Rust In, Proof Out* stops, without needing it.** That video covered the pipeline, project setup and a first `add` spec. This one skips setup except for one line, and spends its time on reading the translation and on proofs with backward functions and loops. The one-minute pipeline recap is kept so the video stands alone.
- **Code on screen is the material's own or the test suite's,** cut to what the frame needs. Where the material's example is a sketch (`zero_loop`), the video uses the real generated code for the same loop (`clear` from the test suite), which has the same shape.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 19 min, ≈ 33 frames, in 10 sections. |
| **Assumed audience** | Someone who knows a little Lean (or another proof assistant) and a little Rust, and has seen that Aeneas turns Rust into Lean, but has never had to read the output or prove something about it. |
| **Thesis** | Aeneas's Lean looks alien at first, but it follows four rules. References become values. A returned mutable borrow becomes a value plus a function that puts the new value back. Anything that can go wrong at run time becomes `fail` in `Result`. Loops become their own functions. Once you can read those four shapes, proofs follow one pattern: state a `⦃ ⦄` spec, mark it `@[step]`, then unfold and `step` through the body, discharging bounds with `scalar_tac`. |
| **One-line answer** | Values, not references; a get and a put for every returned borrow; checked execution; one theorem per function, loops included. |

---

## 1. Cold open: code you didn't write *[§1]*

**What the source covers:** Aeneas translates Rust into pure functional programs, mainly in Lean (F\*, Coq and HOL4 backends exist but get less attention). The pipeline is Rust → Charon → LLBC → Aeneas → Lean. Rust's ownership means a mutable reference is unique, so references can become plain values: no heap model. The translation is modular (each function on its own) and sound (it models panics and overflow through `Result`).

**How it plays in the video:**
- **Hook:** a page of generated Lean scrolls past: `Result (T × (T → (T × T)))`, `index_mut_back`, `partial_fixpoint`, `ok (cont (v1, i2))`. "You didn't write this. You have to prove things about it."
- **Recap in one frame:** the conveyor, Rust → Charon → LLBC → Aeneas → Lean, with the three properties as tags: ownership-driven, modular, sound. Other backends appear as a dim line.
- **Title:** "Read, Spec, Step", subtitle "Reading Aeneas's Lean, and proving things about it". A road map of three stops: read (the four shapes) → spec (`⦃ ⦄` and `@[step]`) → step (the proof pattern, loops included).

---

## 2. Values, not references *[§2.1, §3.4, §6]*

**What the source covers:** a `&mut T` parameter becomes a plain `T` parameter. A shared borrow `&T` becomes a plain `T` (the value may be copied). `Box<T>` becomes `T`. Arithmetic is checked: overflow produces `fail`.

**Check:**
- **The `incr` example drops a result.** The material translates `fn incr(x: &mut i32) -> i32 { *x = *x + 1; *x }` to `def incr (x : I32) : Result I32`. A function that both returns a value and changes `*x` must also hand back the new `x`, because the translation returns the final value of every `&mut` argument. The test suite has the case that really is one value in and one value out: `fn incr(x: &mut u32) { *x += 1; }` becomes `def incr (x : U32) : Result U32 := do x + 1#u32`. The video uses that one, then shows that the returning version needs a pair.

**How it plays in the video:**
- `fn incr(x: &mut u32) { *x += 1; }` on the left and `def incr (x : U32) : Result U32 := do x + 1#u32` on the right. `&mut u32` (rust orange) maps to `U32` (teal). "The result *is* the new x."
- **Why it's allowed:** one owner, one arrow. Two `&mut` arrows to the same box get struck out, because Rust rejects them. So "the value behind the reference" and "the reference" can't drift apart.
- **The returning case:** if `incr` also returned `*x`, the Lean would return two things, the result and the new `x`. A dim line: "every `&mut` argument comes back out".
- A small table builds row by row: `&mut T` ⇒ `T`, `&T` ⇒ `T`, `Box<T>` ⇒ `T`.

---

## 3. Handing back a borrow *[§2.2, §4.5, §6]*

**What the source covers:** when a function returns a mutable borrow, the caller can write through it, and when the borrow ends the update has to reach the original owner. Aeneas returns the value and a *backward continuation*, a closure that puts the update back. `choose<'a, T>(b, x: &'a mut T, y: &'a mut T) -> &'a mut T` becomes a function returning `Result (T × (T → T × T))`. Read it as: it may fail; on success it gives the chosen value and a function from the final value to the updated `x` and `y`. This is like a lens: forward is "get", backward is "put". The caller calls `choose`, computes the new value, then calls `back` to get the updated pair.

**Check:**
- The real generated code (`tests/lean/NoNestedBorrows.lean`) names the closure: `then let back := fun x1 => (x1, y); ok (x, back)`. The material inlines it as `ok (x, fun z => (z, y))`. These are the same; the video shows the inlined form for space and says nothing about it.
- The caller is shown with the real translated test `choose_test` instead of a comment sketch: `let (z, choose_back) ← choose true 0#i32 0#i32`, `let z1 ← z + 1#i32`, `massert (z1 = 1#i32)`, `let (x, y) := choose_back z1`, `massert (x = 1#i32)`, `massert (y = 0#i32)`.

**How it plays in the video:**
- `choose` in Rust. Two `&mut` arrows (x, y) go into a bubble labelled `'a`, and one comes out.
- The Lean signature builds a piece at a time, each piece lit with its meaning: `Result` (may fail), `T ×` (the chosen value), `(T → T × T)` (the put-back function).
- The body: two branches. With `b = true`, `back` puts `z` in x's slot and keeps `y`.
- **Lens:** a magnifier over one of two slots. "get" reads it, "put" writes it back. Note: "a lens whose target is chosen at run time".
- **The caller:** `choose_test`, line by line. The `choose_back z1` line is lit where the borrow ends, and the final asserts tick.
- **Pause beat:** "`choose false 3 7` gives `(z, back)`. What are `z` and `back 10`?" Answer: `z = 7`; `back 10 = (3, 10)`. With `b = false` the borrow was `y`, so the new value goes to y's slot and `x` keeps 3.

---

## 4. Result: checked execution *[§2.3, §6]*

**What the source covers:** every translated function returns `Result T`. It has three outcomes: `ok v` (success), `fail e` (panic, overflow, out-of-bounds, division by zero …) and `div` (divergence). `do` notation sequences calls, and each `←` short-circuits on failure. `massert cond` fails when `cond` is false. Example: `sum_three a b c := do let ab ← a + b; ab + c`.

**Check:**
- **`ok`, `fail` and `div` are no longer constructors.** The material's table calls them constructors. At this commit `Result α` is defined as an interaction tree (`ITree RustEffect α`, `Aeneas/Std/Primitives.lean`), and `Result.ok`, `Result.fail` and `Result.div` are definitions on top of it. You still write and read `ok v`, `fail e` and `div` exactly as before, and the error kinds are unchanged (`assertionFailure`, `integerOverflow`, `divisionByZero`, `arrayOutOfBounds`, `maximumSizeExceeded`, `panic`, `undef`). The video says "three outcomes", never "three constructors", and gives the internal change no screen time.

**How it plays in the video:**
- The function box from before, now with three exits: `ok v` (gold), `fail e` (rose), `div` (grey, a loop arrow that never comes out). The `fail` exit fans out into its error kinds as small tags.
- `sum_three`, with `←` drawn as a gate. When the first addition overflows, the rest of the block dims: "short-circuit".
- `massert`: one line from `choose_test` again, now read as "fail with `assertionFailure` if this is false".
- Close: "a spec's job is to show that the `fail` and `div` exits are never taken, and to say what comes out of `ok`."

---

## 5. Reading the generated files *[§3.1–§3.4]*

**What the source covers:** Aeneas writes `Types.lean` (structs and enums as inductive types; imports `TypesExternal.lean`) and `Funs.lean` (function bodies; imports `Types.lean` and `FunsExternal.lean`). It also writes `TypesExternal_Template.lean` and `FunsExternal_Template.lean`, which are templates for hand-written models of opaque types and external functions such as standard-library calls. `TypesExternal.lean` and `FunsExternal.lean` are yours and are never overwritten. Scalars: `i8`…`i128` ⇒ `I8`…`I128`, `u8`…`u128` ⇒ `U8`…`U128`, `isize`/`usize` ⇒ `Isize`/`Usize`. Literals are written `1#i32` and `0#u64`. `.val` is the mathematical number. `[T; N]` ⇒ `Array T n`, `Vec<T>` ⇒ `Vec T`, `Box<T>` ⇒ `T`. Matches stay matches, recursive functions stay recursive, and traits become type classes.

**Check:**
- **`-split-files` splits by kind, not "one file per declaration group".** The material says so twice. Aeneas's own help text (`src/Main.ml`) says "Split the definitions between different files for types, functions, etc.", which is the table above.
- **`Vec` appears with its full path.** Generated code writes `alloc.vec.Vec U32` (both loop examples use it), not `Vec U32`. The video shows the full name, since that is what the viewer will see.
- The generated header `open Aeneas Aeneas.Std Result ControlFlow Error` is why bare `ok`, `fail`, `cont` and `done` appear in the code. That is worth one dim line.

**How it plays in the video:**
- **Six files as cards.** `Types` and `Funs` are stamped "generated, overwritten every run". The two templates are dashed outlines. The two External files carry a padlock labelled "yours, never overwritten". Import arrows connect the cards. One dim line: `-split-files` (this layout is what it gives you).
- **Scalars:** `u32` ⇒ `U32`, with `.val` drawn as opening the box to show a plain number. The literal `1#i32` is read as "one, as an i32". The bound `U32.max` = 4,294,967,295 is shown as a ruler.
- **Collections and conventions:** a compact two-column table that fills in: `[T; N]` ⇒ `Array T n`, `Vec<T>` ⇒ `alloc.vec.Vec T`, `Box<T>` ⇒ `T`, `match` ⇒ `match`, trait ⇒ type class, `panic!` ⇒ `fail`.

---

## 6. Loops become functions *[§2.4]*

**What the source covers:** Rust `loop`, `while` and `for` become auxiliary `_loop` functions. The parent calls the `_loop` function to enter the loop. Write a separate theorem for each `_loop` function; the parent's spec then uses it through `step`. There are two shapes. **Shape A:** the `_loop` function calls itself, defined with `partial_fixpoint`. **Shape B:** the `_loop` function uses the `loop` combinator, `loop (body : α → Result (ControlFlow α β)) (x : α) : Result β`, where the body returns `cont x'` to go round again or `done y` to stop.

**Check:**
- **Shape A's termination isn't checked by Lean when it is defined.** The material says the recursive `_loop` is defined "with Lean's termination checker verifying termination", but its own example ends in `partial_fixpoint`. That is how Lean accepts a definition *without* a termination proof (as a fixed point in `Result`, where non-termination would be `div`). Termination is proved later, inside the spec's proof, by `termination_by` and `decreasing_by`. The video says this.
- **Which shape you get.** The material doesn't say. In the Aeneas source, `-loops-to-rec` gives "Always extract loops to recursive functions" (shape A) and `-loops-no-rec` gives "Never attempt to extract loops to recursive functions" (shape B). Without either option, Aeneas decides loop by loop. The same Rust `clear` loop comes out as shape B in `tests/lean/Loops.lean` (default options) and as shape A in `tests/lean/LoopsRec.lean` (`-loops-to-rec`). The video shows both, and names the options in one line.
- **The example.** The material's `zero` / `zero_loop` elides the body (`let x1 := ... -- update element`). The video uses the generated code for `clear` from the test suite instead. It has the same loop and the same signature shape (`alloc.vec.Vec U32` and a `Usize` index), and it has a real body: `index_mut` returns the element and an `index_mut_back`, and `index_mut_back 0#u32` writes the zero back. So it is §3's backward function again.

**How it plays in the video:**
- `pub fn clear(v: &mut Vec<u32>) { let mut i = 0; while i < v.len() { v[i] = 0; i += 1; } }`. The `while` block lifts out into its own box labelled `clear_loop`, and `clear` becomes one line: `clear_loop v 0#usize`.
- **Shape A:** `clear_loop v i`. If `i < len`, it takes `(_, index_mut_back)`, does `i + 1`, sets `v1 := index_mut_back 0#u32`, then calls `clear_loop v1 i2`; otherwise `ok v`. The last line is `partial_fixpoint`, with a tag: "accepted without a termination proof".
- `index_mut_back 0#u32` gets a lens icon: "the same get/put as `choose`".
- **Shape B:** `clear_loop.body` returns `ok (cont (v1, i2))` or `ok (done v)`, and `clear_loop` is `loop (fun (v1, i1) => clear_loop.body v1 i1) (v, i)`. `cont` is drawn as an arrow back to the top and `done` as an exit.
- A small switch: `-loops-to-rec` ⇒ A, `-loops-no-rec` ⇒ B, neither ⇒ decided per loop.
- Rule card: "One theorem per `_loop` function."

---

## 7. Writing a spec *[§4.1, §4.2, §4.3]*

**What the source covers:** a spec is a theorem marked `@[step]`: `my_function args ⦃ result => postcondition ⦄`. `f ⦃ x => P x ⦄` means f succeeds with some `x` and `P x` holds. For a function that returns a backward continuation, both can be named: `f ⦃ x back => P x back ⦄`. `@[step]` registers the theorem so the `step` tactic applies it automatically in callers, which is what makes proofs compositional. Tactics: `unfold f`, `step` (apply the registered spec for the next monadic call), `step*` (repeat `step`), `scalar_tac` (bounds and overflow arithmetic), `simp` / `simp_all`, and `agrind` (arithmetic plus congruence closure).

**Check:**
- `step*`, `scalar_tac`, `scalar_decr_tac` and `agrind` all exist at this commit (`Aeneas/Tactic`). The older names `progress` and `progress*` are deprecated aliases. That gets one dim line, since older proofs use them.
- The library's own addition spec states its bound as `↑x + ↑y ≤ UScalar.max ty` (`Aeneas/Std/Scalar/Ops/Add.lean`). The material's `add_spec` uses `<`, which is stronger than needed. The video doesn't redo the `add` example, and wherever a bound appears it uses `≤`.

**How it plays in the video:**
- The notation as a sentence: `f args ⦃ x => P x ⦄` = "f succeeds, and its result x satisfies P". The `fail` and `div` exits from §4 are drawn crossed out behind it.
- The two-name form: `⦃ x back => … ⦄`, with `x` under the "get" icon and `back` under "put".
- `@[step]` as a card filed into a drawer labelled `step`. Then a caller's proof reaches into the drawer instead of re-proving. "Prove once, use everywhere."
- The tactic kit as six labelled tools, each with a one-line job.

---

## 8. Specs for backward functions *[§4.5, §4.6]*

**What the source covers:** the spec for `list_nth_mut1 l i` (mutable indexing into a custom list `CList T`), with precondition `i.val < l.toList.length`, is `⦃ x back => x = l.toList[i.val]! ∧ ∀ x', (back x').toList = l.toList.set i.val x' ⦄`. The first half says `x` is the i-th element (get). The second says `back x'` is the list with position i replaced (put). The workflow: unfold to expose the body; `step` at each `←`, which finds the callee's `@[step]` spec and adds facts about its result; discharge side conditions with `scalar_tac`, `agrind` or hypotheses; finish with `simp`, `simp_all` or a direct argument. Recursive functions use induction on the decreasing argument, with the same pattern in each case.

**Check:**
- The material's three-line proof (`unfold …; step*; simp_all`) is shorter than the worked proofs of the same theorem in Aeneas's tutorial solutions (`tests/lean/Tutorial/Solutions.lean`), which split on the list and recurse. Since nothing is run here, the video shows the *spec* exactly, and shows the proof only as the four-step workflow, not as a claimed three-liner.
- The tutorial's version writes `l.toList[i.val]` and the material writes `l.toList[i.val]!`. Both state the same thing under the precondition. The video uses the material's `!` form.

**How it plays in the video:**
- The spec builds clause by clause. The precondition is drawn as a ruler (i inside the list). The get clause lights one cell, and the put clause shows a copy of the list with that cell swapped.
- **Pause beat:** "`l` is `[a, b, c]`, `i` is 1. What is `back z`?" Answer: `[a, z, c]`. The put clause says position 1 is replaced and nothing else changes.
- **The four-step workflow** as a vertical strip: unfold ⇒ step at each `←` ⇒ side conditions (`scalar_tac`, `agrind`) ⇒ conclude (`simp_all`). Each step gets a small goal-state sketch: the `do` block shrinks a line at a time as `step` consumes it.

---

## 9. Proving a loop *[§2.4]*

**What the source covers:** the loop invariant is both the precondition and the postcondition of the `_loop` theorem. For shape A: unfold, `simp; split`, then `step` in the recursive branch (it applies the theorem being proved to the recursive call), `scalar_tac` in the base case, and finally `termination_by x.length - i.val` and `decreasing_by scalar_decr_tac`. For shape B: use `loop.spec_decr_nat` (a `Nat` measure, an invariant and a postcondition), or `loop.spec` for any well-founded measure.

**Check:**
- The spec is the material's `zero_loop_spec`, renamed to the `clear` example: precondition `i.val ≤ v.length`, postcondition `v'.length = v.length ∧ (∀ j, j < i.val → v'[j]! = v[j]!) ∧ (∀ j, i.val ≤ j → j < v.length → v'[j]! = 0#u32)`. The proof outline (`unfold`, `simp; split`, `step`, `scalar_tac`, `termination_by`, `decreasing_by scalar_decr_tac`) matches the pattern used in Aeneas's own hash-map proofs (`tests/lean/Hashmap/Properties.lean`, `termination_by slots.val.length - i.val`, `decreasing_by scalar_decr_tac`). The video shows the proof as a shape with the steps labelled, not as checked text.
- `loop.spec_decr_nat` at this commit (`Aeneas/Std/WP.lean`) takes `measure : α → Nat`, `inv : α → Prop`, `post : β → Prop`, the body, and a proof that each round either is `done y` with `post y`, or is `cont x'` with `inv x'` and `measure x' < measure x`. The video draws exactly those three ingredients and that one obligation.

**How it plays in the video:**
- **The invariant as a picture:** a row of cells with `i` as a cursor. Cells left of `i` are "as they were", cells from `i` on are zero *in the result*, and the length is unchanged. The cursor slides right, one cell per call.
- The spec text appears under the picture, with each conjunct lit to match its region.
- **Shape A proof** as a labelled strip: unfold → split → (recursive branch) `step` uses this same spec on `clear_loop v1 i2` → (base) `scalar_tac`. Then the termination footer: `termination_by v.length - i.val` with a shrinking bar, and `decreasing_by scalar_decr_tac`. "This is where termination is finally proved."
- **Shape B:** `loop.spec_decr_nat` as a form with three blanks: measure `v.length - i.val`, the invariant, the postcondition. Then the one obligation for the body: `done` ⇒ post; `cont` ⇒ invariant again and a smaller measure.
- The parent: `clear`'s spec is one `step`, using `clear_loop`'s theorem at `i = 0`.

---

## 10. Outro *[§6]*

- **The four rules,** each with its icon from earlier: values, not references; backward continuations are lenses (get and put); `Result` is checked execution, and preconditions rule out the bad exits; `@[step]` makes specs composable, so proofs go bottom-up.
- **Setup in one line,** dim, for completeness: `charon cargo --preset=aeneas`, then `aeneas -backend lean … crate.llbc`, then a Lake project that requires the Aeneas Lean library.
- **Last line:** "Read the shape, write the spec, step through it."

---

## Pause beats

| # | Section | Question | Answer |
|---|---|---|---|
| 1 | §3 | `choose false 3 7` gives `(z, back)`. What are `z` and `back 10`? | `z = 7`, `back 10 = (3, 10)`: the borrow was `y`, so the new value goes to y's slot |
| 2 | §8 | `l = [a, b, c]`, `i = 1`. What is `back z`? | `[a, z, c]`: position 1 replaced, nothing else changed |

## Corrections to the source (summary)

1. The `incr` example leaves the updated `x` out of its result. The video uses the one-value case from the test suite (`fn incr(x: &mut u32) { *x += 1; }`).
2. `-split-files` splits types, functions and templates into separate files; it doesn't make one file per declaration group.
3. A `partial_fixpoint` loop is accepted *without* Lean checking termination. Termination is proved in the spec, by `termination_by` / `decreasing_by`.
4. `ok`, `fail` and `div` are the three outcomes of `Result`, but they are no longer its constructors (`Result` is an interaction tree at this commit).
5. Generated code names the vector type `alloc.vec.Vec`, not `Vec`.
6. The no-overflow bound for addition is `≤ max`, as in the library's own spec; `<` is stronger than needed.
7. (Addition, not a fix.) Which loop shape you get depends on `-loops-to-rec` / `-loops-no-rec`.

## Open decisions

- The final title. Alternatives: *Get, Put, Step*; *Reading the Translation*.
- Whether to keep the one-frame pipeline recap, or rely on *Rust In, Proof Out*. It is kept for now, since the video must stand alone.
- Whether §9's shape B gets a full frame or shares one with shape A.
