# In Order, Nothing Lost *(working title)*
### Proving a sort with Creusot: a two-part contract, a loop invariant with a snapshot, and sorting any ordered type

*An outline for a presentation of the Creusot User Guide's tutorial page "Gnome sort" (`material/Creusot-guide.pdf`, pages 22–24; the source is `guide/src/tutorial/gnome_sort.md`). The PDF is the dev version of the guide, printed 2026-12-05. It is the second of three tutorial videos. The others cover `sum_up_to` (first) and the linked list (third), but this one stands alone: it re-introduces `requires`, `ensures`, `@` and loop invariants in a sentence each.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the guide", "the documentation", "the tutorial", "the solution", or names any section. It just explains how to prove a sort.
- **Reviewed, not run.** Nothing was installed, built or proved. Claims are checked against the Creusot source at commit 4e12205:
  - `examples/gnome_sort.rs`, a generic version whose saved proofs are in `tests/why3find.proofs/examples.gnome_sort.json`;
  - `tests/should_succeed/logic_alias/gnome_sort.rs`;
  - `creusot-std`: `slice::swap`, `Seq::exchange` and `permutation_of`, `DeepModel`, `OrdLogic`, `Snapshot`, and the `PartialOrd::le` spec.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½. In code, Pearlite's implication is `==>`, exactly as written.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12 min, ≈ 24 frames, in 7 sections. |
| **Assumed audience** | A Rust programmer who has seen one Creusot contract (`requires`, `ensures`, `@`) or is willing to take them in a sentence each. No logic background: every formula is read aloud as a sentence. |
| **Thesis** | A sort makes two promises: the output is in order, and nothing was lost or invented. Creusot can check both. The loop needs an invariant that mirrors them, and needs a snapshot to remember the input. Making it generic takes one idea: a logical model for `<=`. |
| **One-line answer** | `ensures` sorted and `permutation_of`, an `invariant` on the prefix plus a `snapshot!`, and `DeepModel` + `OrdLogic` for any ordered type. |

---

## 1. Cold open: what does "sorted correctly" mean?

**How it plays in the video:**
- `[3, 1, 2]` goes into a sort and comes out `[1, 2, 3]`, with a green tick.
- Then a second "sort" returns `[0, 0, 0]`. It is in order, but it is plainly wrong. It forgot the input.
- **The point:** a correct sort makes two promises, *in order* and *nothing lost*. Both have to be written down before they can be proved.
- **Title:** "In Order, Nothing Lost", subtitle "Proving a sort with Creusot". A road map of four stops: the algorithm → the promise → the loop → any ordered type.

## 2. Gnome sort *[page intro]*

**What the source covers:** gnome sort on `&mut [usize]`: a single `while` loop with index `n`. If `n == 0` or `v[n-1] <= v[n]`, step forward. Otherwise swap the two and step back.

**Check:** the code matches `examples/gnome_sort.rs` (which uses `i` and `Vec<T>`). The `n == 0 ||` short-circuit is what makes `v[n - 1]` and `n -= 1` safe. The bounds goals depend on it.

**How it plays in the video:**
- The code panel, then an animated run on `[3, 1, 2]` with a gnome marker at `n`. It steps forward over ordered pairs and swaps back when a pair is out of order, until `n` runs off the end.
- A dim caption: "one loop, one index".

## 3. The promise *[Step 1: Specification]*

**What the source covers:** two postconditions on the final slice `^v`: its elements are in increasing order, and it holds the same elements as the initial `v`. Sortedness is written as `forall<i,j> 0 <= i && i < j && j < v@.len() ==> (^v)@[i] <= (^v)@[j]`. The permutation is `(^v)@.permutation_of(v@)`. The page also says it compiles with `--only=coma`, but the proof fails until there's an invariant.

**Check:**
- In a contract, `v@` is the slice's contents when the function is called. `^v` is the final value, the one handed back when the borrow ends: Creusot models a `&mut` as a current value plus a "prophecy" of its last value.
- `permutation_of` (creusot-std `logic/seq/permutations.rs`) is defined as same length and the same count of every element.
- `forall` and `==>` are Pearlite's "for all" and "implies".

**How it plays in the video:**
- **Recap strip:** `requires` is what callers promise, `ensures` is what the function promises back, and `@` turns a slice into a mathematical sequence (`v@[i]` is element i).
- **Before and after:** `v` points at a slice. `v@` is the slice going in, `^v` is the slice coming out.
- **Sortedness, read aloud:** "for any two positions i before j, the element at i is at most the element at j".
- **Pause beat 1.**
- **Nothing lost:** `(^v)@.permutation_of(v@)` is shown as two bags of counts that match.
- **Proof fails:** it compiles, but the proof fails. "The provers know nothing about what a loop has done, beyond what you tell them."

## 4. The loop invariant *[Step 2: Loop invariant]*

**What the source covers:** two invariant clauses that mirror the postconditions: the first `n` elements are in order, and the current slice is a permutation of the old slice. A snapshot taken before the loop, `let old_v = snapshot!{ v };`, names the old slice. Snapshots exist only in specifications; at run time a snapshot behaves like `()`. `old_v: Snapshot<&mut [usize]>`, so the old contents are `(**old_v)@`. With the invariant, `cargo creusot` succeeds.

**Check:**
- `Snapshot<T>` is a zero-sized struct, and dereferencing it in program code is ruled out (`#[requires(false)]`).
- The tested example writes `old_v@`, because `@` looks through the references. Both forms work.
- `slice::swap` promises `(^self)@.exchange(self@, i@, j@)`, and `permutation_of` comes with the lemma that any exchange is a permutation. That is why clause 2 survives a swap.
- Clause 1 survives the forward step because `v[n-1] <= v[n]` joins the sorted prefix (transitivity is one of `OrdLogic`'s laws). It survives the backward step because the swap touches only positions `n-1` and `n`, and the new prefix stops before `n-1`.
- On exit `n >= len`, so clause 1 covers the whole slice.

**How it plays in the video:**
- **What an invariant is:** a ring diagram. It holds on entry, each pass keeps it, and after the loop you get it plus "the condition is false".
- **Clause 1:** the sorted prefix is a green band over the first `n` cells.
- **The snapshot:** `snapshot!` is a camera icon over the slice as it was. "Logic only: at run time it's nothing."
- **Clause 2**, with the swap spec's *exchange* turning into *permutation*.
- **Pause beat 2.**
- **Exit:** the band covers everything, then the ✓.

## 5. Any ordered type *[Step 3: Polymorphism]*

**What the source covers:** generalize to `T` with `where T: Ord + DeepModel, T::DeepModelTy: OrdLogic`. `OrdLogic` is the logical counterpart of `Ord`; it gives `<=` its meaning in Pearlite. The specs compare deep models: `v@[i].deep_model() <= v@[j].deep_model()`.

**Check:**
- creusot-std's spec for `PartialOrd::le` is `result == (self.deep_model() <= other.deep_model())`. This is the bridge between the `<=` the code runs and the `<=` the contract talks about.
- For machine integers the deep model is the integer value (`DeepModelTy = Int`).
- `OrdLogic` carries laws (transitivity, totality and others) that the provers use.
- A slice also has a deep model, the sequence of its elements' deep models. `examples/gnome_sort.rs` writes `sorted((^v).deep_model())` with a small `sorted` helper.
- For your own types, `#[derive(DeepModel)]` with `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]`.

**How it plays in the video:**
- The new signature, with `where` clauses lit one by one.
- **Two `<=`s:** the program's `<=`, which is arbitrary code in an `Ord` impl, and the logic's `<=`, a real total order. `deep_model` maps each value to a logical model, and creusot-std promises that the program's answer equals the comparison of the models.
- **The spec rewritten:** element comparisons become `.deep_model()` comparisons.
- A dim footnote on deriving it for your own structs.

## 6. What the tick means *[Conclusion]*

**What the source covers:** functional correctness is proved, then generalized. Bonus: prove termination (pointer to the termination page).

**Check:** by default Creusot proves *partial* correctness: **if** the function returns, the postcondition holds. `#[check(terminates)]` asks for termination too, which then needs a `#[variant]` on the loop: a quantity that strictly decreases. The page's "you have formally verified the functional correctness" is partial correctness.

**How it plays in the video:**
- "If it returns, the slice is sorted and nothing was lost." Then: "It doesn't yet say it returns."
- `#[check(terminates)]` and `#[variant(…)]` in a card.
- **Pause beat 3.** The variant itself is left as a challenge.

## 7. Outro

- **Recap:** three ingredients:
  - a two-part contract (`^v` sorted, `permutation_of`);
  - a loop invariant that mirrors it, with a `snapshot!`;
  - `DeepModel` + `OrdLogic` for any ordered type.
- **Last line:** "In order, and nothing lost."

---

## Pause beats

| # | Section | Question | Answer |
|---|---|---|---|
| 1 | §3 | Is "in order" enough as a contract? What wrong function passes it? | No. A function that writes zeros everywhere (or copies the first element everywhere) leaves the slice in order. The permutation clause rules it out. |
| 2 | §4 | After a swap and `n -= 1`, why is the first `n` still in order? | The new prefix stops before position `n-1`; the swap only touched `n-1` and `n`, so the prefix is exactly as it was, and it was sorted. |
| 3 | §6 | Why can't `n` itself be the variant? | `n` goes down on a swap and up on a step, so it doesn't strictly decrease (nor does `len - n`). A variant needs something that shrinks on every pass. |

## Corrections and additions to the source (summary)

1. *(Correction.)* "You have formally verified the functional correctness" is partial correctness. By default Creusot proves that **if** the function returns, the contract holds. Termination needs `#[check(terminates)]` and a `#[variant]`, which the page leaves as a bonus.
2. *(Addition.)* `old_v@` is accepted as shorthand for `(**old_v)@`; the tested example writes it that way.
3. *(Addition.)* The reason clause 2 survives a swap: `slice::swap` promises an *exchange*, and creusot-std proves that every exchange is a permutation.
4. *(Addition.)* The bridge for the generic version: creusot-std's spec says the program's `a <= b` returns `a.deep_model() <= b.deep_model()`. For integers the deep model is the integer itself.
5. *(Addition.)* Sortedness can also be written over the whole slice's deep model, `(^v).deep_model()`, as the tested example does.

## Open decisions

- The final title. Alternatives: *Sorted, Provably*; *Two Promises of a Sort*.
- Whether to show the `sorted` helper (a `#[logic]` function) or keep the inline `forall`.
- Whether the termination pause should hint at a variant (for example, counting out-of-order pairs) or leave it fully open.
