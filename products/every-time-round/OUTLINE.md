# Every Time Round *(working title)*
### Proving a loop with Creusot: a contract for `sum_up_to`, four ways to handle overflow, loop invariants, reading the goals in the Why3 IDE, and the `for` loop with `produced`

*An outline for a presentation of the Creusot User Guide's Tutorial page (`material/Creusot-guide.pdf`, pages 13–21; source `guide/src/tutorial.md` at Creusot commit 4e12205). It is Part 1 of a three-part series on the tutorial: Part 2 covers Gnome sort and Part 3 the Linked list, each in its own video. Setup and installation are skipped. "My first contract" (`add_one`) is already covered in Plus One, Proved, so it gets a one-frame recap here.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never mentions a guide, documentation, a tutorial or section names. It just proves a loop.
- **Reviewed, not run.** Nothing was installed, built or proved. The terminal output and the IDE are drawn, and labelled as sketches where they show more than the source states.
- **Crate name on screen** is `my-sums`. It shows the rule that a dash in the crate name becomes an underscore in `verif/my_sums_rlib/…`. The source's own crate name contains the banned word "tutorial".
- **Mono rules carry over:** ⇒ for steps, never ⟹; 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14 min, 25 frames, 9 sections |
| **Assumed audience** | A Rust programmer who has seen one Creusot contract (`requires`, `ensures`, `@`) but has never proved a loop |
| **Thesis** | A loop is proved by an invariant: a fact true on entry and kept by every pass. It must be strong enough at the exit to give the postcondition, and say enough about every variable for the overflow checks. |
| **One-line answer** | Contract, decide about overflow, invariant (entry, each pass, exit), and `-i` to read what is stuck |

---

## 1. Cold open: a loop and a test
- `sum_up_to(n: u64) -> u64` with a `while` loop. The test `assert_eq!(sum_up_to(4), 10)` passes.
- A test checks one input; a contract says something about every `n`.
- The loop needs one more ingredient before a prover can check it.
- **Title:** "Every Time Round", subtitle "Proving a loop with Creusot". A road map of five stops: the contract → overflow → the invariant → reading the goals → a `for` loop.

## 2. Recap of contracts (one frame)
- `requires` is what the caller promises.
- `ensures` is what the function promises back, with `result` standing for the return value.
- `@` views a machine integer as an `Int`, which never overflows.
- A proof means the contract holds for every input the precondition allows.

## 3. The contract
- **Triangular numbers.** Rows of 1, 2, 3, 4 dots make a triangle of 10. Two triangles make a 4 × 5 rectangle, so the sum is n(n+1)/2, which is always whole.
- **The contract:** `#[ensures(result@ == n@ * (n@ + 1) / 2)]`.
  - `cargo creusot --only=coma` compiles, which checks that the contract is well-formed.
  - The full `cargo creusot` fails.
- **Pause 1:** why can't it be proved? **Answer:** overflow. For a large `n`, `sum += i` overflows a u64. The largest `n` whose sum fits is 6,074,000,999 (computed).

## 4. Four ways out
1. **Simple bound:** `requires(n@ < 1000)`. Safe, but it turns away nearly every input that would have worked.
2. **Exact bound:** `requires(n@ * (n@ + 1) / 2 <= u64::MAX@)`. It allows exactly the inputs whose answer fits. The check is written with views, so it cannot overflow itself. This is the version the video keeps.
3. **Wrap:** `ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))`.
4. **Widen:** `-> u128`.
- **Pause 2:** with the body exactly as written, which of the four can be proved? **Answer:** only the two preconditions.
  - Wrapping needs `wrapping_add` in the body, because a plain `+=` is checked for overflow.
  - Widening does not even compile unless `sum` becomes a `u128` and each `i` is converted.

## 5. Loop invariants
- A prover can't run the loop for every `n`. An invariant is the summary it gets: true on entry, kept by every pass, and therefore true on exit.
- **First invariant:** `#[invariant(i@ <= n@)]`.
  - On entry, `i = 0`.
  - In the body, `i < n` ⇒ `i + 1 ≤ n`.
  - At the exit, `¬(i < n)` and `i ≤ n` ⇒ `i = n`.
  - `i <= n` without views works too: comparison needs no view; arithmetic is where it matters.

## 6. Reading the goals
- **Opening the IDE:** `cargo creusot -i verif/my_sums_rlib/my_sums/sum_up_to.coma`. The path is the crate name with `_rlib`, then the function's path.
- **Five goals**, in tree order: `[loop invariant]`, `[sum_up_to ensures]`, `[integer overflow]` twice, `[loop invariant]`.
  - Each maps to a program point: entry, `i += 1`, `sum += i`, end of the body, exit.
  - The tree order is arbitrary.
- **Highlights:** click a goal and open the `lib.rs` tab.
  - Yellow is what the goal must prove.
  - Green is what it may assume (`requires`, the invariant).
  - The two invariant goals differ by the highlighted `0` (from `i = 0`, the entry check) or `1` (from `i += 1`, the check after a pass).
- **What's stuck:**
  - The invariant goals and `i += 1` prove.
  - `sum += i` and the ensures don't, because the invariant says nothing about `sum`.

## 7. Completing the invariant
- **Pause 3:** what should the invariant say about `sum`? **Answer:** `#[invariant(sum@ == i@ * (i@ + 1) / 2)]`.
- **Why it's enough:**
  - On entry, 0 = 0.
  - Each pass adds the next row of the triangle.
  - At the exit, `i = n` gives the postcondition.
  - The overflow goal holds because the new sum is a triangle of size ≤ `n`, which fits by the precondition.
- The whole function now proves.

## 8. A `for` loop
- `for i in 1..=n { sum += i; }` is idiomatic but harder to verify. It is an iterator, and the invariant can't name `i`: before the first pass and after the last there is no current value.
- **`produced`** is the sequence of values handed out so far. It starts empty, and each pass appends one value. Its length is the number of passes.
  - The invariant becomes `sum@ == produced.len() * (produced.len() + 1) / 2`.
  - `i <= n` is no longer needed. The range's own specification supplies it, via the invariant every `for` loop gets automatically.
- **Wrinkle:** with the division the provers fail. `sum@ * 2 == produced.len() * (produced.len() + 1)` says the same thing without it, and proves. Rewriting a true fact is a normal part of working with automatic provers.
- The `for` version, proved.

## 9. Outro
- **The pattern:**
  1. Write the contract.
  2. Decide about the edges (overflow).
  3. Write an invariant: entry, each pass, strong enough at the exit.
  4. Read stuck goals with `-i`.
- **Close:** a test checks the inputs you try; an invariant holds every time round.

---

## Checks against the source (read, not run)

1. **The wrap option's modulus.** The source writes `% (u64::MAX + 1)`. In logic, `+` on a `u64` is the machine type's own addition: `AddLogic for u64` is a builtin `.add` in `creusot-std/src/std/num.rs`, so `u64::MAX + 1` would wrap. An `Int % u64` also doesn't typecheck. The video writes `u64::MAX@ + 1`, as `examples/bdd.rs` does.
2. **The wrap option needs a body change.** A plain `sum += i` is checked for overflow (`[integer overflow]`, `prelude-generator/int.in.coma`), so the wrapping postcondition can't be proved unless the body uses `wrapping_add`. The source lists it as if the body stays the same.
3. **The widen option doesn't compile as written.** With `-> u128` and `let mut sum = 0; … sum += i;` (where `i: u64`), Rust has no `u128 += u64`. `sum` has to be a `u128`, and each `i` converted.
4. **Goal order.** The source lists the goals as loop invariant, ensures, overflow, overflow, loop invariant, then says ensures "appears first". The video shows the listed order and says only that the order is arbitrary.
5. **`produced` checked in the source.** `creusot-std-proc/src/creusot/invariant.rs` starts it as `Seq::empty()` and appends each element, and every `for` loop gets an automatic `produces` invariant. That is why `i <= n` isn't needed. `examples/sum_first_n.rs` uses exactly the division-free invariant.
6. The largest `n` whose sum fits in a u64 is 6,074,000,999 (computed).

## Open decisions
- The title (alternatives: *Sum Up To, Proved*; *Each Pass Keeps It*).
- Whether to show options 3 and 4 at all, or name them in one line.
- Whether to keep the one-frame contract recap or rely on Plus One, Proved.
