# Three Ways to Trust Code
### Model checkers (CBMC, Kani) · Deductive verifiers (Verus, Creusot) · Proof assistants (Lean)

An animated reveal.js explainer with ElevenLabs voiceover, in the style of a simplified Polylog video.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~28 min (10 sections, 43 storyboard frames; see `storyboard/index.html`) |
| **Assumed audience** | Programmers who know some Rust and C and have heard of SMT solvers, but have never used a verifier |
| **Thesis** | Each tool family has a different answer to one question: *where do the program and its properties meet, and what kind of object do they become?* |
| **One-line answers** | Model checkers: **code turns into constraints**, and the solver hunts for a bug. Deductive verifiers: **code turns into obligations**, and the solver discharges them. Proof assistants: **code is already math**, and the proof is a term that gets type-checked. |

**Terminology note (say it once, in S1):** People usually call Verus and Creusot *deductive* (or "auto-active") *verifiers*. They are built on *automated theorem provers* (SMT solvers such as Z3). The deck can use "theorem provers" as the friendly label for that column, but it should name the distinction once so expert viewers don't wince.

### Visual language ("Polylog-lite")
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, no gradients, rounded cards, monospace code (JetBrains Mono or similar).
- **Color code, fixed for the whole video:**
  - 🟦 **Blue:** program and executable code
  - 🟧 **Amber:** properties, meaning assertions, specs, theorem statements
  - 🟪 **Violet, translucent:** ghost and proof code (Verus proof blocks, lemmas, Lean tactics)
  - 🟩 **Green "machine":** an automated engine (SAT/SMT solver), drawn as a little box with a blinking eye
  - 🟥 **Red:** a counterexample or a failed goal
  - ⚪ **"You":** a simple cursor-hand or blob character that appears whenever a human has to act
- **Motion rules:**
  - One new idea per beat.
  - Prefer *morphing* to cutting: the same element changes form, using reveal.js Auto-Animate with `data-id`.
  - Transitions of 400–700 ms, ease-in-out.
  - Highlight, then dim: the old focus fades to 30% opacity.
  - Never more than ~8 lines of code on screen.
- **Recurring motifs:**
  1. **The Pipeline Rail:** a horizontal track at the top of each tool section. Each stage lights up as the program passes through it.
  2. **The Meeting Point:** every tool section ends on a freeze-frame of where blue and amber fuse. In S8 the four freeze-frames line up side by side.
  3. **The Trust Tower:** a stack of blocks showing what you have to trust, rebuilt for each tool.
  4. **The Verdict Stamp:** `VERIFIED (k ≤ 100)` · `COUNTEREXAMPLE` · `✓ all goals` · `Q.E.D.`
  5. **The Trap:** a small red bear trap hidden in the running example. Each section reports whether its tool sprang it.
  6. **The ID Card:** each tool section opens with a trading-card-style card that flips in. It shows the tool's logo-free name, its family badge, the language it checks, its origin, and one "famous for" line. The cards are kept and dealt onto the table again in S8.

### Running example (used by every tool)
```rust
fn sum_to(n: u32) -> u32 {
    let mut s = 0;
    let mut i = 0;
    while i < n { i += 1; s += i; }
    s
}
```
- **Property:** `2·s = n·(n+1)` (Gauss's formula, written without division).
- **The Trap:** `s` overflows `u32` once `n ≥ 92,682`. The largest safe `n` is 92,681.
  - 92,681 · 92,682 / 2 = 4,294,930,221 ≤ 2³²−1
  - 92,682 · 92,683 / 2 = 4,295,022,903 > 2³²−1
- **Why this example works:** it has a loop, which forces the key difference (unrolling vs. invariants vs. induction). It has arithmetic, which shows bits vs. integers vs. Nat. Its hidden bug is easy to state, so the bounded vs. unbounded contrast is easy to see.

---

## S0. Cold open (~45 s)

**S0.1: "Is this correct?"**
- a: `sum_to` types itself onto the screen.
  - VO: "Here's a tiny function. It adds up the numbers from one to n. Is it correct?"
- b: Test cases `n = 0…5` tick green one by one.
  - VO: "We could test it. Six tests, six passes."
- c: The camera pulls back to a number line of all 4.29 billion `u32` inputs. The tested points shrink to specks.
  - VO: "But there are four billion possible inputs, and we checked six."
- d: Three doors slide in, labeled *Search every case* / *Turn it into math* / *Write the proof yourself*.
  - VO: "Computer scientists have built three very different machines for closing that gap. Let's open each door and look at the gears."

---

## S1. The shared skeleton (~2 min)

**S1.1: Five stages every tool shares**
- The Pipeline Rail is built from empty boxes: **represent the program → represent the property → combine them into a question → hand the question to an engine → report**.
- VO: Every tool does these five things. What differs is what each box contains.

**S1.2: A tiny vocabulary**
- A Hoare triple `{P} C {Q}` assembles itself: amber `P`, blue `C`, amber `Q`.
  - VO: "If P holds before C runs, then Q holds after."
- Four amber tags fly onto the code:
  - *precondition* (on the left of the function)
  - *postcondition* (on the right)
  - *assertion* (on a line)
  - *loop invariant* (wrapping the loop)
- Two gray machines: **SAT** (true/false puzzles) and **SMT** (SAT plus integers, arrays and functions).
- The terminology note from S0 is spoken here.

**S1.3: The teaser grid**
- A 3-column grid whose cells are blurred: "Where does the property live?"
- One cell unblurs per column: *inside the code* / *at the function's edges* / *as a type*.
- VO: "Hold on to this question. Each tool will answer it differently."

---

## S2. The running example and the trap (~1 min)

**S2.1: Gauss**
- The numbers 1…10 pair up end to end (1+10, 2+9, …). The pairs collapse into the formula `n(n+1)/2`.
- This is a classic Polylog-style visual proof, and it takes about 15 s.

**S2.2: The spec**
- The amber property `2·s == n·(n+1)` docks under the function.
- VO: "This is the claim every tool will try to establish."

**S2.3: The trap**
- A tiny red trap is shown hiding inside `s += i`. It is not explained yet.
- VO: "There's also a trap hiding in this code. Let's see which tools spring it."

---

## S3. CBMC: bounded model checking (~4 min)

*Pipeline Rail:* `C source → goto-cc → GOTO program → unwind → symbolic execution (SSA) → bit-blast → SAT → trace`

**S3.0: Meet CBMC (ID card, ~25 s)**
- **Name:** the **C Bounded Model Checker**. Family badge: *Model checker*.
- **Checks:** C and C++ programs.
- **Origin:** academic research in the early 2000s (Kroening and Clarke). Part of the long-running CProver toolset.
- **What it does:** explores every path through a program up to a chosen loop bound. It reports assertion failures, memory errors (out-of-bounds access, null dereference) and undefined behavior, each with a step-by-step trace.
- **Famous for:** industrial use on low-level C, such as AWS's proofs for its C libraries and embedded code.
- VO gist: "CBMC is the veteran. You hand it C code and a bound, and it tries every path within that bound."

**S3.1: The input**
- C version plus a harness:
  ```c
  unsigned n = nondet_uint();
  __CPROVER_assume(n <= 100);
  unsigned s = sum_to(n);
  assert(2*s == n*(n+1));
  ```
- Beats:
  - `nondet_uint()` glows. VO: "This isn't one input. It stands for *every* input."
  - `assume` glows amber. VO: "Assumptions prune the input space."
  - `assert` glows amber. VO: "And this is the claim."
- **Key point:** the property is *just another statement in the program*.

**S3.2: C becomes a GOTO program**
- Each C line morphs into numbered GOTO instructions:
  ```
  ASSIGN s := 0
  IF !(i < n) GOTO 7
  ASSIGN i := i + 1
  ...
  ASSERT 2*s == n*(n+1)
  ```
  - `assume` becomes `ASSUME`.
  - The `for`/`while` structure flattens into guarded jumps.
- With `--unsigned-overflow-check`, extra amber `ASSERT !overflow(s + i)` lines appear on their own.
  - VO: "Even checks we never wrote are just more instructions."
- **Representation:** program = a control-flow graph of instructions. Annotations = `ASSERT`/`ASSUME` instructions *inside that same graph*.

**S3.3: Unwinding**
- The loop's back-edge arrow snaps. The body duplicates k times, stacked like cards.
- At the bottom sits a dashed amber **unwinding assertion** `assert(!(i < n))`.
  - VO: "Did we unroll far enough? If not, CBMC tells us."
- **Key point:** loops become straight-line code by *copying*. No human-written invariant is needed.

**S3.3b: Symbolic execution into SSA**
- Variables sprout subscripts: `s₀ = 0`, `i₁ = i₀ + 1`, `s₁ = s₀ + i₁`, …
- Branches become guards `g₁, g₂`. Merges become `s₃ = g₁ ? s₂ : s₁`.
- The program is now a *list of equations*. Time has been turned into names.

**S3.4: Posing the question**
- The equations gather into a block labeled **C** (blue). The assertion **P** (amber) sits beside it.
- P flips over and reveals **¬P** on its back, now red.
- The final formula assembles: `C ∧ ¬P`.
- VO: "CBMC never asks 'is this always true?' It asks the solver: *find me a way to make it false*."

**S3.5: Bit-blasting**
- Zoom into `s₁`. It splits into 32 tiny wires (bits).
- The `+` becomes a ripple-carry adder made of gates.
- The gates dissolve into a rain of CNF clauses `(x₁ ∨ ¬x₂ ∨ x₉)`. A counter ticks up to tens of thousands of clauses.
- **Representation:** program *and* property are now a single propositional formula, and the two can no longer be told apart.

**S3.6: The SAT solver**
- The green machine eats the clauses. The screen splits in two:
  - **SAT:** a satisfying assignment pops out, and the bits re-assemble into numbers. The values replay along the GOTO program as a **counterexample trace**.
  - **UNSAT:** a stamp reads `VERIFIED for n ≤ 100`.

**S3.7: The trap, revisited**
- The number line returns. A lit region covers 0…100, and the trap sits far away at 92,682 in the dark.
- VO: "Every input up to 100 was checked: not sampled, *exhaustively*. But the bug lives out past the horizon."
- Remove the `assume`. The unwinding counter spins toward 4 billion and the machine overheats.
- **Lesson:** a bounded proof is exhaustive *within its bound*, and that bound has to be chosen.

**S3.8: Meeting Point (freeze-frame #1)**
- Blue and amber melt into one gray formula, with a red ¬ on the property.
- Caption: *Code turns into constraints. The solver hunts for a bug.*

---

## S4. Kani: the same engine, behind a Rust front door (~2.5 min)

*Pipeline Rail:* `Rust → rustc → MIR → kani-compiler → GOTO → [CBMC fast-forward] → trace / playback test`

**S4.0: Meet Kani (ID card, ~20 s)**
- **Name:** **Kani**. Family badge: *Model checker*.
- **Checks:** Rust, including `unsafe` code.
- **Origin:** an open-source project started at AWS in the early 2020s. It is built on top of CBMC.
- **What it does:** lets you write proof harnesses that look like unit tests, except that the inputs are "any value". It checks them exhaustively within bounds.
- **Famous for:** verifying parts of the Rust standard library (a community verification effort) and AWS Rust components such as Firecracker.
- VO gist: "Kani is CBMC's younger sibling for Rust: it has the same engine, with a front door built for Rust."

**S4.1: The harness**
```rust
#[kani::proof]
#[kani::unwind(101)]
fn check_sum_to() {
    let n: u32 = kani::any();
    kani::assume(n <= 100);
    let s = sum_to(n);
    assert!(2 * s as u64 == n as u64 * (n as u64 + 1));
}
```
- `kani::any()` and `kani::assume` slide onto the screen *on top of* CBMC's `nondet` and `__CPROVER_assume`.
- VO: "If this looks familiar, it should."

**S4.2: The new front door**
- Rust code goes through rustc (type and borrow checking light up), then becomes **MIR**, Rust's simplified control-flow IR (basic blocks shown as boxes).
- kani-compiler translates the MIR into a GOTO program. The S3 pipeline then plays at 4× speed in a corner window.
- **Representation:** the same as CBMC from the GOTO program onward. The difference is the *source semantics* that went into it.

**S4.3: Properties you get for free**
- Amber assertions sprout on their own wherever Rust could panic or hit undefined behavior: arithmetic overflow, an index out of bounds, `unwrap()` on `None`, and pointer UB in `unsafe` code.
- VO: "In Rust, a panic *is* a property violation, so Kani checks for these automatically."

**S4.4: Springing the trap in a smaller world**
- The `u32` morphs into `u8`. The bound becomes `n ≤ 255` and the unwind bound becomes 256.
- The machine answers in a blink: **COUNTEREXAMPLE, n = 23**, `attempt to add with overflow`. The trap snaps shut.
  - 22·23/2 = 253 fits in a `u8`. 23·24/2 = 276 does not.
- VO: "Model checkers are brilliant at finding bugs in small worlds. Shrink the world, and the bug comes into view." (This is the small-scope hypothesis.)
- **Concrete playback:** the trace folds itself into a generated `#[test]` that you can run with `cargo test`.

**S4.5: A bridge to the next section**
- Two amber badges appear: `#[kani::requires]`/`#[kani::ensures]` (function contracts) and `#[kani::loop_invariant]` (loop contracts). Both are experimental flags.
- VO: "Kani is starting to borrow an idea from the next family: describing what a function does, instead of exploring everything it might do."

**S4.6: Meeting Point (freeze-frame #1, now with a Rust badge)**
- The CBMC freeze-frame again, with an added caption: *Rust's semantics supply properties for free.*

---

## S5. Verus: SMT-backed deductive verification (~4 min)

*Pipeline Rail:* `Rust + verus!{} → rustc (HIR, type and borrow check) → VIR → mode check / erasure → AIR → SMT-LIB → Z3`

**S5.0: Meet Verus (ID card, ~25 s)**
- **Name:** **Verus**. Family badge: *Deductive verifier*.
- **Checks:** Rust, written with specs and proofs inside a `verus!{}` block.
- **Origin:** academic and industry researchers (including CMU and Microsoft Research) from about 2022. It follows in the tradition of Dafny.
- **What it does:** you write what each function requires and guarantees, and Verus uses the Z3 SMT solver to prove the code meets it for *all* inputs. It is designed to verify fast, so you get feedback in seconds.
- **Famous for:** verified systems code, such as OS components, storage systems and distributed protocols.
- VO gist: "Verus asks you to state what your code should do, then proves it does, for every input, with no bounds."

**S5.1: The pivot**
- The number line returns, but instead of a searchlight, a single *symbol* `n` floats over the whole line.
- VO: "What if, instead of exploring executions, we *described* them, for every n at once?"

**S5.2: The code, in three colors**
```rust
verus! {
spec fn tri(n: nat) -> nat decreases n { if n == 0 { 0 } else { n + tri((n - 1) as nat) } }

fn sum_to(n: u32) -> (s: u32)
    requires n <= 92681
    ensures  s == tri(n as nat)
{
    let mut s: u32 = 0; let mut i: u32 = 0;
    while i < n
        invariant i <= n, n <= 92681, s == tri(i as nat)
        decreases n - i
    { i += 1; proof { lemma_tri_le(i as nat); } s += i; }
    s
}
}
```
- **Modes animation:** each line is tinted by its mode: `exec` 🟦, `spec` 🟧, `proof` 🟪.
- VO: "Verus code lives in three worlds: code that runs, math that describes it, and proof that connects the two."

**S5.3: Erasure**
- The screen forks:
  - **Compile path:** spec and proof code fade to nothing, and plain Rust goes to the normal compiler.
  - **Verify path:** everything stays.
- **Key point:** ghost code costs nothing at runtime.

**S5.4: Lowering**
- After rustc checks types and borrows, the code collapses into a **VIR** tree.
- The tree flattens into **AIR** statements (assume/assert, plus havoc).
- The AIR statements print out as SMT-LIB s-expressions `(assert (=> ...))`.
- **Representation:** program and specs now share one logical language. Integers are mathematical (`int`, `nat`), and `u32` arithmetic carries explicit range facts.

**S5.5: Cutting the loop open (the key animation)**
- The loop is *not* unrolled. Instead, it splits into three amber obligation cards:
  1. **Entry:** the invariant holds before the first iteration.
  2. **Preservation:** take an *arbitrary* state (variables "havoc'd", shown as dice). Assume the invariant and `i < n`, run the body once, and assert the invariant again.
  3. **Exit:** the invariant plus `!(i < n)` implies the postcondition.
- Smaller cards drop in after them: the **overflow check** for `s += i` and the **termination** check from `decreases`.
- VO: "One arbitrary iteration stands in for all four billion."

**S5.5b: Modularity**
- A call to another function collapses into its *contract badge*: `assert requires` going in, `assume ensures` coming out.
- VO: "Each function is checked alone, trusting only its neighbors' promises."

**S5.6: Z3**
- Each card goes into the green machine as `assumptions ∧ ¬goal`. This is the same negation trick as CBMC, and the earlier red-flip animation plays again.
- `unsat` means the card turns green: proven.
- The difference from CBMC: the formulas range over *integers and functions*, not bits, so there is no bound. Quantifiers come with "triggers" that guide how the solver instantiates them.

**S5.7: When it fails, a human joins the loop**
- One card stays red: `invariant not satisfied` (with nonlinear arithmetic, or proving `tri(i) = i(i+1)/2`).
- The "You" character appears and adds a violet `proof fn lemma` (induction written as a *recursive ghost function*) or an `assert(...) by (nonlinear_arith)` hint.
- The feedback loop animates: **edit → verify (seconds) → error at a line → edit**.
- VO: "The solver does the bookkeeping. You supply the insight."

**S5.8: The trap**
- Delete `requires n <= 92681`. The overflow card for `s += i` turns red **for every n**, with no bound needed.
- VO: "Verus doesn't find the bug at 92,682. It refuses to believe your code is safe until you *say* why it is."

**S5.9: Ownership is a gift (brief)**
- Because Rust forbids aliased mutation, safe code needs no heap-aliasing model.
- For low-level code, Verus uses `tracked` linear ghost permissions. A short visual: a permission token is handed off between functions.

**S5.10: Meeting Point (freeze-frame #2)**
- Blue code dissolves into amber obligation cards. The specs sit at the function's edges.
- Caption: *Code turns into obligations, and each function is checked alone.*

---

## S6. Creusot: the same family, a different route (~3.5 min)

*Pipeline Rail:* `Rust + attributes → rustc → MIR (after borrowck) → Creusot → Coma (Why3) → VC generation → goal splitting → Alt-Ergo / Z3 / CVC5 → proof session`

**S6.0: Meet Creusot (ID card, ~25 s)**
- **Name:** **Creusot**. Family badge: *Deductive verifier*.
- **Checks:** ordinary Rust, with specs written as attributes such as `#[requires]` and `#[ensures]`.
- **Origin:** academic research in France (Inria / Université Paris-Saclay) from about 2020. It is built on the Why3 verification platform. The name is reportedly a nod to Le Creusot, a French steel-forging town: where Rust gets forged *(confirm)*.
- **What it does:** like Verus, it proves contracts for all inputs. It is known for its elegant handling of mutable borrows and for using *several* solvers.
- **Famous for:** CreuSAT, a SAT solver written in Rust and verified with Creusot. This makes a nice callback to the SAT solvers inside CBMC.
- VO gist: "Creusot is in the same family as Verus, but it takes a different road to the solver."

**S6.1: The code**
```rust
#[requires(n@ <= 92681)]
#[ensures(2 * result@ == n@ * (n@ + 1))]
pub fn sum_to(n: u32) -> u32 {
    let mut s = 0u32; let mut i = 0u32;
    #[invariant(i@ <= n@)]
    #[invariant(2 * s@ == i@ * (i@ + 1))]
    while i < n { i += 1; s += i; }
    s
}
```
- Annotations are ordinary Rust attributes, written in **Pearlite**, Creusot's logic language.
- `@` is the "view" operator: it lifts a `u32` into an unbounded mathematical `Int`. Animate a `u32` box morphing into an `Int` box, with the 32-bit ceiling disappearing.

**S6.2: The route**
- The code leaves Rust *at MIR* rather than earlier, and is translated into **Coma**, an intermediate verification language of the Why3 platform.
- VO: "Verus built its own road to the solver. Creusot drives onto an existing highway called Why3."

**S6.3: The signature idea: prophecies**
- A side example:
  ```rust
  #[ensures(^s == *s + i)] fn add(s: &mut u32, i: u32)
  ```
- Animation: a mutable borrow becomes a pair. `*s` (the current value) is an open box. `^s` (the *final* value) is a sealed envelope.
- When the borrow ends, the envelope opens and the prophecy is resolved.
- VO: "Creusot handles `&mut` by *predicting the future*: the borrow carries the value it will have when it's given back. That turns mutating Rust code into a pure functional program, with no heap model needed."
- (Theory credit, one caption: RustHorn / RustHornBelt.)

**S6.4: The solver portfolio**
- Why3 generates the verification conditions, then *splits* them into many small goal cards.
- Three differently colored machines (Alt-Ergo, Z3, CVC5) each pick up goals. Any one succeeding turns a card green.
- Proof results are saved and replayed, shown as a small ledger icon.
- The nonlinear invariant card: one solver fails, another succeeds.
  - VO: "Sometimes a second opinion is all you need."

**S6.5: When every solver says "unknown"**
- A stuck goal. "You" can add a `#[logic]` lemma (a logic function whose `ensures` *is* the lemma and whose `#[variant]` gives the induction), or open the goal in the Why3 IDE to apply transformations, or fall back to Coq/Rocq.

**S6.6: Verus vs. Creusot contrast card**

| | Verus | Creusot |
|---|---|---|
| Leaves Rust at | HIR | MIR |
| Intermediate representation | VIR → AIR | Coma (Why3) |
| Solvers | Z3 | Why3 portfolio (Alt-Ergo, Z3, CVC5, …) |
| Handling `&mut` | ownership plus `tracked` ghost permissions | prophecies (`^x`) |
| Ghost code | modes (`spec`/`proof`/`exec`) | Pearlite logic functions and attributes |
| What they share | modular, unbounded, contracts plus invariants, a human supplies the insight | ← same |

**S6.7: Meeting Point (freeze-frame #2b)**
- As in S5, with the cards fanning out to several machines.
- Caption: *Code turns into a functional program, which turns into obligations.*

---

## S7. Lean: the proof assistant (~4.5 min)

*Pipeline Rail:* `Lean source → elaborator → Expr (core type theory) → [tactics build the proof term] → kernel type-check`

**S7.0: Meet Lean (ID card, ~25 s)**
- **Name:** **Lean** (Lean 4). Family badge: *Proof assistant*.
- **Checks:** anything you can state mathematically, including programs written *in Lean*. Lean is both a programming language and a theorem prover.
- **Origin:** created by Leonardo de Moura at Microsoft Research in 2013. It is now developed by the Lean FRO.
- **What it does:** you state theorems and build their proofs step by step with tactics. A small kernel checks every proof completely.
- **Famous for:** **Mathlib**, a huge community library of formalized mathematics, and major math formalization projects. It is also used increasingly for software, for example AWS's verified Cedar authorization language.
- VO gist: "Lean is where mathematicians and programmers meet. It is a language where proofs are programs."

**S7.1: The pivot**
- The green machine is switched off and set aside. "You" steps forward, and a tiny strict-looking *kernel* character appears with a magnifying glass.
- VO: "Here the roles flip. You write the proof. Lean only checks it, but it checks *every* step."

**S7.2: Curry–Howard in 40 seconds**
- A function type `A → B` morphs into the implication `A ⟹ B`.
- Three rows assemble:
  - `sumTo : Nat → Nat`: a program has a type.
  - `∀ n, 2 * sumTo n = n * (n+1) : Prop`: a statement is a type.
  - `sumTo_eq : ∀ n, …`: a *proof* is a program of that type.
- VO: "In Lean, there is no wall between code and claims. A theorem is a type, and a proof is a value of that type."

**S7.3: The code**
```lean
def sumTo : Nat → Nat
  | 0     => 0
  | n + 1 => sumTo n + (n + 1)

theorem sumTo_eq (n : Nat) : 2 * sumTo n = n * (n + 1) := by
  induction n with
  | zero => rfl
  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring   -- sketch, validate
```
- **The trap goes quiet:** `Nat` has no ceiling, so the trap visibly *vanishes*.
- VO: "In Lean you prove things about the model you wrote. Write it with `Nat`, and overflow simply doesn't exist."
- Bridge card: tools like **Aeneas** translate real Rust into Lean functions. Then `u32` addition returns `Result`, and overflow comes back as a proof obligation.

**S7.4: Elaboration**
- The surface syntax compiles into `Expr` trees: λ-nodes, ∀ (Π) nodes, applications, constants.
- The pattern-matching recursion of `sumTo` is translated into the recursor `Nat.rec`. Show the tree rewiring.
- The theorem statement is itself an `Expr` whose type is `Prop`.
- **Representation:** program, property and proof are *all the same kind of object*.

**S7.5: Proving interactively (the key animation)**
- A split screen: the tactic script on the left, the **goal panel** (infoview) on the right.
  - Start: `⊢ 2 * sumTo n = n * (n + 1)`
  - `induction n`: the goal card *splits in two*: `zero` and `succ k` (with the hypothesis `ih : 2 * sumTo k = k * (k + 1)` shown as a card above the line).
  - `rfl` on zero: the card dissolves with a ✓.
  - `simp only [sumTo, …, ih]`: the goal visibly rewrites, term by term, and `ih` slides into place.
  - `ring`: the remaining algebra collapses, with a ✓.
- VO: "Each tactic is a move in a game. Lean shows you the board, and you choose the move."

**S7.6: What tactics really do**
- Behind the goal panel, a **proof term** grows as a tree with each tactic: `Nat.rec (…) (fun k ih => …)`.
- Automation tactics (`simp`, `omega`, `grind`, `bv_decide`) appear as power tools. They are allowed to do a lot of search, but they must *output a term* (or a certificate) that the kernel can check.
- Callback: `bv_decide` bit-blasts to a **SAT solver**, as CBMC does, but the solver's UNSAT answer comes with a certificate that Lean re-checks. The CBMC bit-blast animation plays again with a checkmark on the output.

**S7.7: The kernel**
- The kernel character walks the finished term node by node with its magnifying glass and stamps **Q.E.D.**
- The Trust Tower is the shortest of the four: a small kernel, plus the faithfulness of *your model* (plus Aeneas, if you used it).
- VO: "You don't have to trust the tactics, the automation, or the solver. Only this small checker."

**S7.8: Where is the loop invariant?**
- A loop-shaped version: `go i s` is tail-recursive. The generalized lemma `go i s = s + (sum from i+1 to n)` appears *side by side* with the Verus `invariant` from S5.
- VO: "The loop invariant didn't disappear. It became a lemma, and the induction became a recursion."
- Optional aside: Lean's newer `Std.Do`/`mvcgen` brings Hoare-style verification-condition generation to monadic `do` programs. Both worlds are converging.

**S7.9: Meeting Point (freeze-frame #3)**
- Blue, amber and violet are all the same shape, nested: the program inside the theorem statement inside the proof term.
- Caption: *Code is already math. Proving is type-checking.*

---

## S8. Synthesis (~3 min)

**S8.1: The four freeze-frames line up**
- Slide all of them in side by side and walk through them left to right in one continuous camera move.

**S8.2: The representation table, built row by row**

| | CBMC / Kani | Verus / Creusot | Lean |
|---|---|---|---|
| **Program becomes** | GOTO CFG → SSA → bits | VIR/AIR or Coma → logical formulas over integers | Expr (a term in dependent type theory) |
| **Annotations become** | `ASSERT`/`ASSUME` instructions | contracts, invariants, and lemmas, turned into VCs | types (Props) |
| **How they meet** | one formula `C ∧ ¬P` | per-function verification conditions | term `:` type |
| **Loops** | unrolled k times | cut open with invariants | recursion plus induction |
| **Engine** | SAT solver | SMT solver(s) | you + tactics; the kernel checks |
| **Human's job** | write the harness, pick bounds | write specs, invariants, and hints | write the proof |
| **"Yes" means** | no bug up to the bound | holds for all inputs (modulo trusted solver and encoding) | holds; kernel-checked term |
| **"No" gives you** | a concrete trace | an unproved obligation at a line | an unsolved goal state |

**S8.3: The Trap scoreboard**
- **CBMC** (`n ≤ 100`): ✓, but the trap sat beyond the horizon.
- **Kani** (`u8`): found it at n = 23.
- **Verus / Creusot:** would not verify until you stated `n ≤ 92,681`.
- **Lean** (`Nat`): the trap doesn't exist in the model. Via Aeneas, it comes back as an obligation.
- VO: "Same bug, four different stories, and each one is a fact about what that tool represents."

**S8.4: The dial**
- A dial runs from **Automation** to **Expressiveness and guarantee strength**. Each tool's icon slides to its place.
- An "effort curve" overlays it: up-front effort rises from left to right, and so does the reach of the guarantee.

**S8.5: The lines are blurring**
- Arrows cross between the columns:
  - Kani gains contracts.
  - Verus and Creusot lemmas look like Lean proofs.
  - Lean gains `grind`, `bv_decide`, and `mvcgen`.
  - Aeneas carries Rust into Lean.

**S8.6: When to reach for which (a quick heuristic card)**
- **Find bugs fast in tricky, bounded code** (parsers, `unsafe` blocks, bit tricks): model checker.
- **Prove a Rust library correct for all inputs, while keeping it executable:** deductive verifier.
- **Deep mathematical properties, or reasoning about the semantics itself:** proof assistant.

---

## S9. Outro (~30 s)
- The three doors from S0 return, now open, and each one shows a miniature of its Meeting Point.
- VO closes on the thesis: "Search for a counterexample. Discharge obligations. Construct a proof. Three ways to trust code, and now you know what's behind each door."

---

## Appendix A: Code to validate before building
Every snippet above is a **sketch**. Each must be run through the real tool before it goes on a slide:
- [ ] CBMC: confirm the GOTO output (`cbmc --show-goto-functions`), the effect of `--unsigned-overflow-check`, and the unwinding-assertion message. Capture a real trace.
- [ ] Kani: confirm that the `u8` counterexample is n = 23. Capture the real `--concrete-playback` output.
- [ ] Verus: confirm the invariant syntax and the loop-isolation behavior (whether `n <= 92681` must be repeated in the invariant). Write the `lemma_tri_le` proof. Confirm where `nonlinear_arith` is needed.
- [ ] Creusot: confirm the current `@` view syntax and that `#[invariant]` goes on the `while`. Check which solver proves the nonlinear invariant. Capture the real `cargo creusot prove` output.
- [ ] Lean: confirm the exact proof for the current Lean/Mathlib version (`ring` needs Mathlib, and `grind` is a core alternative). Capture real infoview goal states for S7.5.
- [ ] ID-card facts: confirm the origins, dates and "famous for" examples for all five tools, and the origin of Creusot's name, before narrating them.
- [ ] Optional: dump real VIR/AIR (`--log-all` in Verus) and real Coma for authentic "under the hood" frames.

## Appendix B: Pronunciation lexicon (ElevenLabs)
Use an ElevenLabs pronunciation dictionary (alias rules) so these stay consistent across clips:

| Term | Say |
|---|---|
| CBMC | "C-B-M-C" |
| Kani | "KAH-nee" |
| Verus | "VEER-us" *(confirm)* |
| Creusot | "kruh-ZOH" |
| Lean | "leen" |
| Z3 | "zee three" |
| CVC5 | "C-V-C five" |
| Why3 | "why three" |
| Alt-Ergo | "alt AIR-go" |
| MIR / HIR | "meer" / "heer" |
| VIR / AIR | "V-I-R" / "air" |
| SSA, CNF, SAT, SMT | "S-S-A", "C-N-F", "sat", "S-M-T" |
| `^s` | "the final value of s" |
| `2·s = n(n+1)` | "two s equals n times n plus one" |

**Narration rules:** write numbers and symbols the way they should be spoken. Never let the voice read code literally; describe it instead.

## Appendix C: Build and sync plan
```
proving-programs/
  OUTLINE.md
  narration/          # one .txt per beat: S3.4c.txt
  audio/              # ElevenLabs output: S3.4c.mp3
  deck/index.html     # reveal.js
  deck/anim/          # GSAP timelines per slide, keyed by beat id
  tools/              # scripts: tts.py, durations.py, record.py
```
1. **Beat IDs are the contract.** Every fragment or animation step in the deck carries `data-beat="S3.4c"`, and there is a narration file with the same ID.
2. **Generate audio:** a script sends each `narration/*.txt` to the ElevenLabs API with the same voice, settings and pronunciation dictionary.
3. **Time it:** `ffprobe` measures each clip's duration and writes `beats.json`. At load time, the deck sets `data-autoslide` on each fragment to that duration plus a small pad.
4. **Animate:**
   - reveal.js **Auto-Animate** (`data-auto-animate` plus matching `data-id`) handles code-to-IR morphs.
   - **GSAP** timelines, triggered on `fragmentshown`, handle SVG choreography (bit-blasting, goal splitting, the kernel walk).
   - The **highlight** plugin steps through code lines (`data-line-numbers="1|3-4|6"`), and **KaTeX** renders formulas.
5. **Render the video:** Playwright opens the deck in autoplay mode and records the screen, then ffmpeg concatenates the audio and muxes it with the recording. Alternatively, play each beat's audio inside the deck and present it live.

## Appendix D: Open decisions
- Audience level: is the assumption above right, or is this for verification researchers or complete beginners?
- Runtime: is ~25 min acceptable, or should it be cut to ~12 min (drop S1.2, S5.9, S6.5, S7.8, and S8.5)?
- One running example (as here), or a second, heap/pointer-based example to show where these tools diverge more sharply? Aliasing is where Creusot's prophecies and Verus's permissions really earn their keep.
- Include Aeneas and `mvcgen`, or keep Lean "pure"?
- Voice: one narrator, or a two-voice "student and teacher" format (a common Polylog-style device)?
