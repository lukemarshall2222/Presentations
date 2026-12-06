# Forward and Back *(working title)*
### How Aeneas turns safe Rust into pure functions: a semantics with no memory, region abstractions, and backward functions

*An outline for a presentation of Son Ho and Jonathan Protzenko, "Aeneas: Rust Verification by Functional Translation", Proc. ACM Program. Lang. 6, ICFP, Article 116 (August 2022), 31 pages (`material/aeneus-paper.pdf`). Section numbers in brackets are the paper's. Where the video says what Aeneas does today rather than in 2022, it takes that from the current Aeneas material in `material/aeneas-documentation.md` (Overview §1, §2, §6; Proof Strategies §2.4) and says "since then" on screen.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video may say "a 2022 paper" and name its authors, since that's what it explains. It never says "the documentation", "the guide", "the overview", "the README", or names any section or figure number.
- **Reviewed, not run.** Nothing was built or executed. The worked answers (pause beats) were checked by hand against the paper's own definitions.
- **Code on screen is the paper's own,** cut to what the frame needs, with the slips listed under "Corrections" fixed. The paper writes its translations in F\* syntax. The video keeps that for the 2022 results, labelled "F\*, as in 2022", and shows the modern Lean shape only in §9.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½. The semantics' symbols (ℓ, σ, ρ, ⊥, ↦) appear in sans text, not mono, unless the font check passes.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 18 min, ≈ 32 frames, in 11 sections. |
| **Assumed audience** | A Rust programmer who knows `&`, `&mut` and the borrow checker, and has heard of formal verification, but has not read about Aeneas. No semantics background: every rule is shown as a picture of an environment changing, never as an inference rule. |
| **Thesis** | In safe Rust, references don't mean anything. They make code faster and memory smaller, but because a mutable borrow is unique, a program that uses them is a pure program in disguise. Aeneas makes that precise: a semantics of Rust that tracks ownership with values and loans instead of addresses, and a symbolic version of it that treats every function call as a bag of borrows. Calling a function is a *forward* function, and ending its borrows is a *backward* function. The result is a pure, executable program that a proof assistant can reason about with no memory model at all. |
| **One-line answer** | Track who owns what, not where it lives; then a call is a forward function and the end of a borrow is a backward function. |

---

## 1. Cold open: memory safety isn't the goal *[§1]*

**What the source covers:**
- In 2006 Graydon Hoare, after a crash in his building's lift firmware and a walk up 21 flights of stairs, started designing Rust. Its two goals were systems programming with manual memory, and safety enforced by the compiler.
- Memory safety is too weak for many systems, which need deep correctness proofs.
- Verification tools for C, or for custom languages like Dafny, bury the engineer in memory obligations: separation logic, modifies clauses. These are "mundane memory-related proof obligations".
- Rust's ownership discipline already enforces strong invariants, so it is a natural target. But verifying Rust is still hard. Its rules are subtle (reborrows, two-phase borrows, returned borrows). Ending a borrow is non-local, because knowledge has to flow backwards to the lender. Other tools handle that with prophecy variables (RustHorn, Creusot) or after-clauses (Verus).

**How it plays in the video:**
- **Hook:** a lift's floor indicator stuck, and a staircase counting to 21 → "Rust, 2006". Then a split. On the left, "safe: no use-after-free" with a green check. On the right, "correct?" with a grey question mark.
- **The burden:** a short C-like function, where one line of logic grows a stack of grey memory obligations ("x and y don't overlap", "the frame is unchanged", …). The logic is gold; the obligations are grey. "Most of the proof is about memory."
- **The bet:** the same function in Rust. The obligations fade out: "Rust's borrow checker already proved those."
- **Title:** "Forward and Back", subtitle "Aeneas: Rust verification by functional translation · Son Ho and Jonathan Protzenko, 2022". A road map of four stops: the idea (by example) → a semantics with no memory → calls as bags of borrows → results.

---

## 2. The idea, on the smallest example *[§2, "Mutable borrows, functionally"]*

**What the source covers:** `ref_incr(x: &mut i32) { *x = *x + 1; }` and `test_incr`, which borrows `y`, calls `ref_incr`, and asserts `y == 1`. Because `x` and `y` are uniquely owned, "to understand what happens to `y`, it suffices to track what happens to `&mut y`, and therefore to `x`." Aeneas outputs `ref_incr_fwd (x : i32) : result i32`, which is a checked addition `i32_add x 1`, and `test_incr`, which binds `y` to the result and fails if `y ≠ 1`. The translation is executable: F\* checks the test `test_incr = Return ()` by normalisation, without an SMT solver. "Aeneas produces an executable translation, not a logical encoding." The addition can overflow, which is a second property to prove.

**Check:**
- **Slip in the paper:** the prose calls it "the incr function", but the code names it `ref_incr`. The video says `ref_incr`.

**How it plays in the video:**
- Rust on the left, the F\* translation on the right. `&mut i32` (rust orange) goes to `i32` (teal). `*x = *x + 1` goes to `i32_add x 1` with its two exits: `Return` (gold) and `Fail` (rose, "overflow").
- `test_incr`: `&mut y` flows into the call, and the result flows back out as the new `y`. "The reference was an implementation detail."
- One line: the translation runs. The test is checked by evaluating it, which gives `Return ()`.

---

## 3. Returning a borrow: forward and backward *[§2, "Returning a mutable borrow"]*

**What the source covers:** `choose<'a, T>(b, x: &'a mut T, y: &'a mut T) -> &'a mut T` returns `x` or `y`. `test_choose` borrows `x` and `y` and calls `choose(true, …)` to get `z`. It runs `*z = *z + 1`, then asserts `*z == 1`, `x == 1` and `y == 0`.
- The caller sees only `choose`'s *type*. Ownership of `x` and `y` goes into region `'a` in exchange for `z`. When `'a` ends, `z` goes back and `x` and `y` come back. "The former operation flows forward; the latter flows backward."
- Aeneas emits `choose_fwd`, which is `if b then Return x else Return y`, and `choose_back b x y ret`, which is `if b then Return (ret, y) else Return (x, ret)`.
- In the translated test, `choose_back` is called where `'a` ends, and it rebinds `x0` and `y0`.
- This is like lenses (get/put), except that the output propagates back to *several* inputs.
- `choose_back` is derived from the signature and the body only, so the translation is modular, with no inlining and no whole-program analysis. "To synthesize `choose_back`, it suffices to invert the direction of assignments."

**How it plays in the video:**
- `choose` and `test_choose` in Rust. Two arrows, from `&mut x` and `&mut y`, go into a bubble labelled `'a`, and `z` comes out.
- The naive translation, `if b then x else y`, with the question "and after `*z += 1`, what are x and y?". The caller can't see the body, only the type.
- **Forward and back:** two arrows on a timeline. The call is the forward arrow (blue): ownership goes in and `z` comes out. The end of `'a` is the backward arrow (lilac): `z` goes in, and `x` and `y` come out.
- `choose_fwd` and `choose_back` side by side. Then the translated test, with the `choose_back` line lit where `'a` ends.
- **Pause beat:** "What is `choose_back true 0 0 1`?" Answer: `(1, 0)`. With `b = true`, `ret` goes back to `x` and `y` keeps its 0, which is exactly the asserts `x == 1` and `y == 0`.
- **Lens:** a magnifier labelled "get = forward" over one of two slots, and "put = backward" writing back. Note: "a lens with two possible targets".

---

## 4. Recursion and data structures *[§2, "Recursion and data structures"]*

**What the source covers:** `enum List<T> { Cons(T, Box<List<T>>), Nil }`. `list_nth_mut(l, i) -> &mut T` returns a mutable reference to the i-th element, or panics. `test_nth` builds [1, 2, 3], adds 1 to element 2, and asserts `sum(&l) == 7`. `Box` is a uniquely owned heap pointer, and shared borrows `&` may be duplicated. Aeneas generates `list_nth_mut_back l i ret`. It follows the same control flow as the forward function. At `i = 0` it returns `ListCons ret tl`; otherwise it calls itself on `tl` with `i − 1` and rebuilds `ListCons x l0`. The caller calls `fwd` (get), adds 1, then calls `back` (put).

**Check:**
- **Slip in the paper:** `test_nth_fwd` builds the list as `ListCons (1, ListCons (2, ListConst (3, ListNil)))`. That's a typo (`ListConst`), and it is tuple syntax for constructors declared curried (`ListCons : t -> list_t t -> list_t t`). The video writes `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`.

**How it plays in the video:**
- The list as three linked cells. `list_nth_mut(&mut l, 2)` lights cell 3, and the reference `x` hangs off it.
- `list_nth_mut_back` in F\*, beside a picture of the rebuild: each level of the recursion puts its own `Cons` cell back on the way out.
- **Pause beat:** "What is `list_nth_mut_back [1; 2; 3] 2 4`?" Answer: `[1; 2; 4]`, and then `sum` = 7, which is the Rust assert.
- One line: `Box` disappears in the translation, just like `&mut`.

---

## 5. A semantics with no memory: LLBC *[§3, §3.1, §3.2]*

**What the source covers:**
- **LLBC**, the Low-Level Borrow Calculus, is close to MIR (Rust's internal representation after desugaring). Every use of a variable is a `move`, a `copy` or a borrow of a *place* (a variable plus a path of fields and derefs). Locals are declared up front, and a return writes to a special return variable.
- Unlike MIR, LLBC keeps structured control flow, and `match` on enum constructors instead of an integer switch.
- The semantics is **value-based**: environments map variables to values, with no addresses and no pointer arithmetic.
- The values include `borrow_m ℓ v` (a mutable borrow that *owns* `v`), `loan_m ℓ` (the lender's side), `borrow_s ℓ`, `loan_s {ℓ…} v` (shared: the value stays with the owner), and `⊥` (moved out or unusable).
- **Mutable borrows:** after `let px = &mut x`, the environment is `x ↦ loan_m ℓ` and `px ↦ borrow_m ℓ 0`. The value moves *with* the borrow, which is a "focused view" that is unlike Stacked Borrows, where the value stays with `x`. Borrowing again (`ppx = &mut px`) nests it: `ppx ↦ borrow_m ℓ′ (borrow_m ℓ 0)`.
- **Shared borrows:** `x ↦ loan_s {ℓ, ℓ′} (0, 1)`. To read through `px1 ↦ borrow_s ℓ`, look up who holds loan ℓ.
- The aliasing graph is always a tree, because Rust bans cycles. That's also why `unsafe` is out of scope: unrestricted aliasing could make cycles, which this representation can't express. RustBelt is the complement for those parts.

**How it plays in the video:**
- **LLBC in one frame:** a line of Rust and its LLBC form, with `move`, `copy` and `&mut` made explicit and a place `(*px).f` labelled "base variable + path". A note says "structured `if` and `match`, like Rust; explicit moves, like MIR".
- **The environment as a board:** a column of variable boxes, with each value drawn inside its box and no addresses anywhere. Step by step:
  1. `let mut x = 0` gives `x ↦ 0`.
  2. `let px = &mut x`: the 0 *slides* from `x` into `px`, `x` shows a lilac "loan ℓ" tag, and `px` shows "borrow ℓ".
  3. `let ppx = &mut px`: it slides again.
- **Shared:** `x` keeps `(0, 1)`, a tag shows "loans {ℓ, ℓ′}", and `px1` and `px2` point back to it with dashed arrows ("look up who holds ℓ"). Note: "the aliasing graph is a tree".
- One dim line: no `unsafe`, so no cycles. RustBelt covers that ground.

---

## 6. The rules are a borrow checker *[§3.3, §3.4]*

**What the source covers:**
- The evaluation rules state what is forbidden. You can't mutably borrow something already loaned, or `⊥`, or reached through a shared borrow. You can't move a loaned value, or move out from behind a reference. Copies of a shared borrow automatically make a new shared loan.
- Assignment can't overwrite a value that has outer loans, and the old value is kept as a *ghost value* (`x_old`), so ownership information isn't lost.
- **Ending borrows** is environment reorganisation, done *lazily* ("we don't terminate a borrow until we need to get the borrowed value back"). End-Mut gives the value back to the lender and leaves `⊥` in the borrow. End-Shared removes one loan id, and frees the value when the set empties. Drop nodes are ignored.
- **Two-phase borrows** are modelled as *reserved* borrows. They can't be read or written, and become a mutable borrow once other borrows have ended.
- The rules are declarative. The tool performs reorganisations syntax-directed by the rules' premises, for example ending loans it meets when a premise says "no loan in v".
- Because the semantics is about ownership rather than Rust's lifetime algorithm, it also accepts programs that only Polonius (the borrow checker's ongoing rewrite) accepts (§6).

**How it plays in the video:**
- **What's forbidden:** three red crosses on the board:
  1. `&mut x` while `x` is loaned.
  2. `move x` while `x` is loaned.
  3. Overwriting a value that is still loaned out.
  
  Caption: "the semantics refuses what the borrow checker refuses".
- **Ending a borrow, lazily:** the twisted example is shortened to its point. `x ↦ loan ℓ` and `px ↦ borrow ℓ 0`. `assert!(x == 0)` needs `x`, so the board reorganises: the 0 slides back into `x` and `px` becomes `⊥`. Caption: "end a borrow only when someone needs the value back".
- One line each for two extras: a ghost value keeps the old borrow when you reassign `px` (dim), and two-phase borrows are "reserved" borrows (dim).

---

## 7. Calls without looking inside: region abstractions *[§4, §4.1, §4.2]*

**What the source covers:**
- To translate function by function, treat each call as opaque. Use only the callee's type.
- **Symbolic values** `σ` stand for unknown values such as parameters. A `match` refines `σ` per branch: in the `Some` branch, σ becomes `Some σ′`.
- **Region abstraction** `A(ρ)`: at a call, a fresh abstraction for each region in the callee's type takes ownership of the arguments' borrows in that region, and holds a loan for the part of the return value in that region. "A region abstraction is a bag containing borrows (what has been consumed) and loans (what has been produced)."
- **The `test_choose` walkthrough from the caller's side:**
  - After the call, `x ↦ loan ℓx` and `y ↦ loan ℓy`, and `pz ↦ borrow ℓr σ`.
  - `A(ρ) = { borrow ℓx 0, borrow ℓy 0, loan ℓr }`.
  - `*pz += 1` turns σ into σ′.
  - To read `x`: end `pz`, so σ′ returns into `A`. Then end `A` itself, which returns the borrows of `x` and `y` with *fresh* values σx and σy, because the caller can't know which one changed. Then end ℓx, and `x ↦ σx`.
- **Several regions** (`swap` with `'α` and `'β`): projectors split each argument and the return value by region. There is one bag per region.
- **Magic wand:** the abstraction is a magic wand. Giving up the result gets you back what you lent.
- Restrictions on the symbolic semantics in 2022: no loops (recursion is fine), no nested borrows in signatures, no borrows inside type definitions, and no instantiating a generic with a borrow type.

**Check:**
- **Slip in the paper:** the walkthrough types `x`, `y` and `pz` as `uint32`, but `test_choose` declares them `i32`. The video keeps `i32`.
- **Slip in the paper:** in the `Option` example, the comments call the new borrow `o_ref`, but the code names it `r`. The video uses `r`. (The example is used only as a one-line aside, if at all.)

**How it plays in the video:**
- **σ:** a parameter box with "σ : Option i32" and a match splitting it into two boards, one with `None` and one with `Some σ′`. Caption: "unknown, but its shape gets refined".
- **The bag:** the `test_choose` board.
  1. The call: borrows ℓx and ℓy drop into a bag labelled `A(ρ)`, and `pz` comes out with a fresh σ, tied to a loan in the bag.
  2. `*pz += 1` turns σ into σ′.
  3. `pz` goes back into the bag.
  4. The bag opens: x and y get **fresh** σx and σy, in grey: "we don't know which one changed".
  
  The last step is the heart of modularity.
- **One bag per region:** `swap` with two bags α and β, each holding only its part. Shown once, dimly.
- **Magic wand:** one sentence on screen.

---

## 8. From bags to code *[§4.3]*

**What the source covers:**
- The translation walks the program forward, running the symbolic semantics and emitting a λ-term as it goes.
- **Introducing** an abstraction (a call) emits a monadic bind of the *forward* function. **Ending** an abstraction emits a call to the *backward* function for that region, which takes the original arguments plus the values given back. Ending is lazy, and can happen at any time.
- Types translate almost unchanged: `Box τ`, `&mut τ` and `&τ` all become `τ`.
- A `match` on a known constructor emits no match. On a symbolic value, it emits a real `match` with fresh variables.
- The callee's backward function is produced by running its body with the abstraction on the other side. For `choose_back`, the `ret` value is put where `x`'s borrow was, `y` stays unchanged, and the bag closes holding `(ret, y)`.
- 2022 restriction: every branch must be in tail position, so the code after a branch is duplicated into it. The authors call this the "merge problem" and expect to solve it.

**How it plays in the video:**
- A two-track picture: the symbolic board on top, and the code being written underneath, line by line. A call drops a bag, and `i <-- choose_fwd …` appears. Ending the bag opens it, and `(x0, y0) <-- choose_back … z` appears.
- A small table: `&mut T` → `T`, `&T` → `T`, `Box<T>` → `T`.
- A dim line: in 2022, code after an `if` was copied into both branches.

---

## 9. Building it, and since then *[§5; current Aeneas: Overview §1, §2, §6, Proof Strategies §2.4]*

**What the source covers (2022):**
- **Charon** is a Rust compiler plugin that turns MIR into LLBC and writes it to a file. It computes the dependency graph, groups mutually recursive definitions, and so on. It has 9.5 thousand lines of Rust, and is meant for reuse by other tools.
- **Aeneas** is written in OCaml, in 13.5 thousand lines. It has one interpreter with two modes: *concrete* (run a closed program) and *symbolic* (produce the translation). The symbolic interpreter "acts as a borrow checker".
- The implementation is trusted, but it checks strong invariants after every rule: well-typed, borrows consistent, and so on.
- It uses no annotations in the Rust code:
  - **Termination:** recursive functions get a `decreases` clause, whose lemma the user writes in a separate file.
  - **Opaque modules and external dependencies:** these become interfaces of assumed functions.
  - **I/O:** an optional state-and-error monad.
- In 2022 the only backend was F\*. Coq was in the works, and HOL4 and Lean were planned.

**Since then (current Aeneas material):**
- Lean is the main backend. F\*, Coq and HOL4 also exist.
- Loops are supported. Each becomes an auxiliary `_loop` function.
- Traits become Lean type classes.
- The forward and backward functions come out as *one* function that returns the value together with a backward closure. Its type has the shape `Result (T × (T → …))`, which is the lens again: get and set.

**Check:**
- **Line counts disagree within the paper:** the introduction says 10,000 lines of Rust and 14,000 of OCaml, while §5 gives 9.5 kLoC for Charon and 13.5 kLoC for Aeneas. The intro rounds up. The video uses §5's figures.
- Keep the "since then" items to what the current material says. Don't claim things it doesn't, such as a soundness proof.

**How it plays in the video:**
- The pipeline: Rust → Charon (a Rust compiler plugin) → an `.llbc` file → Aeneas (OCaml), which splits into two lanes: *concrete* (runs programs) and *symbolic* (writes the translation, and checks borrows along the way).
- Three no-annotation devices as small cards: termination, opaque, I/O.
- **2022 → today:** a two-column card ("2022" | "today"):
  - F\* | Lean.
  - no loops | loops become `_loop` functions.
  - no traits | type classes.
  - `_fwd` + `_back` | one function returning a value and a backward closure.

---

## 10. What it bought them *[§6, §7]*

**What the source covers:**
- **Hash table case study:** a resizing hash table with `insert`, `get`, `get_mut` and `remove`. Buckets are linked lists, keys are `usize`, and values are generic. It is 201 lines of code, without blanks and comments.
- They prove it behaves like a map. The `insert` lemma says it fails only if the key is new *and* the size is already `usize_max`. On success, the invariant holds, the key maps to the value, other keys are unchanged, and the size grows by one exactly when the key was new.
- The proof took **4 person-days**, and is to the authors' knowledge the first verified hash table in Rust.
- Comparisons:
  - VST's (non-resizing) hash table exercise takes students about 3 days.
  - A CFML hash table, in OCaml, took about a week.
  - A Low\* associative-list map took several weeks.
- **Extrinsic proofs:** lemmas about existing functions, rather than assertions threaded through the code. The proof can split cases that the code doesn't (insert with the key present or absent).
- F\*'s SMT-only style made interactive, extrinsic proofs harder, which motivates a Coq backend.
- **Polonius:** `get_suffix_at_x` returns `ls` itself in one branch after borrowing into it. Today's borrow checker rejects it; Polonius and Aeneas accept it.
- **I/O:** an opaque module for `serialize` and `deserialize`, with a `state` type and hand-written lemmas (serialisation inverts parsing).
- **Related work** (Table 1):
  - Electrolysis is closest: it translates Rust to Lean with lenses, but only returns borrows to the first argument, and has no formal model.
  - Creusot and Prusti use annotations and are intrinsic, with loops and traits; they are not executable translations.
  - RustHorn uses prophecy variables to get a logical, not executable, encoding.
  - RustBelt proves unsafe code: it is the complement.
  - Aeneas's stance: safe Rust, extrinsic proofs, an executable translation.
- **Future work in 2022:** loops and branch merging, traits, a Coq backend, a soundness proof of the semantics and translation, and a stronger Charon.

**How it plays in the video:**
- The hash table: an array of buckets, each a short linked list. The `insert` lemma is shown as four plain-English clauses that tick in, with the fail case rose.
- **Effort bars:** Aeneas, Rust resizing table: 4 days. VST, non-resizing: about 3 days (students). CFML, OCaml: about a week. Low\*, association list: several weeks. Note: "estimates, not a controlled study".
- **Extrinsic vs intrinsic:** code on the left with no annotations, and lemmas on the right that point at it.
- **The Polonius aside:** `get_suffix_at_x` with a rose ✗ for "today's borrow checker" and a green ✓ for "Polonius · Aeneas".
- **The landscape:** a compact version of Table 1, with Aeneas, Electrolysis, Creusot and Prusti against five columns (return borrows, loops, traits, extrinsic, executable). Aeneas's dashes for loops and traits are marked "2022".

---

## 11. Outro

- **Recap:** four cards:
  1. references in safe Rust carry no meaning;
  2. track ownership with loans, not addresses;
  3. a call is a bag of borrows;
  4. forward when you call, backward when the borrow ends.
- **The payoff:** a pure, executable program, about which proofs are about behaviour, not memory.
- **Last line:** "Forward when you borrow, back when you're done."

---

## Pause beats

| # | Section | Question | Answer |
|---|---|---|---|
| 1 | §3 | What is `choose_back true 0 0 1`? | `(1, 0)`: with `b = true`, `ret` goes back to `x`, and `y` keeps 0 |
| 2 | §4 | What is `list_nth_mut_back [1; 2; 3] 2 4`? | `[1; 2; 4]`, so `sum` is 7: the Rust test's assert |

## Corrections to the source (summary)

1. §2 prose says "the incr function" for the function the code names `ref_incr`.
2. §2 `test_nth_fwd`: `ListConst` is a typo for `ListCons`, and the constructors are declared curried, so the list is `ListCons 1 (ListCons 2 (ListCons 3 ListNil))`, not tuple syntax.
3. §4.1 `test_choose` walkthrough: the values are typed `uint32`, but the Rust declares `i32`.
4. §4.1 `Option` example: the comments call the new borrow `o_ref`, but the code names it `r`.
5. Line counts: the introduction's 10k Rust / 14k OCaml are §5's 9.5k / 13.5k, rounded up.

## Dated in 2022 (shown as "since then", from current Aeneas material)

- Backend: F\* then. Lean now, which is also the most mature.
- Loops: unsupported in the symbolic semantics then. Now they become `_loop` functions.
- Traits: not yet supported then. Now they become type classes.
- Separate `_fwd` and `_back` functions then. Now there is one function returning a value plus a backward closure.

## Open decisions

- Final title. Alternatives: *Borrowed and Given Back*, *Values, Not Memory*.
- Whether to keep §6 (the rules as a borrow checker) as its own section, or fold its two frames into §5 for a shorter video.
- Show the 2022 code in F\* (as now) or rewrite every example in today's Lean shape.
