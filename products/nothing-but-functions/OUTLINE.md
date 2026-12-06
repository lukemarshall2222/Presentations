# Nothing But Functions
### The untyped lambda calculus: two ways to build, one way to compute, and the trouble that leads to types
*An explainer for Chapter 1, "Untyped lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 1–31*

An animated reveal.js explainer with ElevenLabs voiceover, in a simplified Polylog style. **It is standalone:** no callbacks to other videos, and everything it needs is introduced on screen.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~20 min (11 sections, ~38 storyboard frames) |
| **Assumed audience** | Programmers who are comfortable with functions, and maybe closures or lambdas in some language. No logic or formal-methods background is assumed. |
| **Thesis** | Strip "function" down to its bones and you get a tiny language: variables, two ways to build terms, and one rule for computing. It can express any computation. Its answers, when they exist, are unique. But it also lets a function swallow itself, lets computations run forever, and gives every function a fixed point. Those flaws are why type theory adds types. |
| **One-line answer** | A λ-term is a variable, an application `MN`, or an abstraction `λx. M`. Computing means **β-reduction**: `(λx. M)N` becomes `M` with `N` substituted for `x`. By **Church–Rosser**, every term has at most one outcome, but some terms have none. |

**Terminology (say each once, when it first appears):**
- **λ-term:** an expression of the calculus. **Λ** is the set of all of them.
- **Abstraction** builds a function (`λx. M`). **Application** builds a call (`MN`). The book stresses that application only *builds* the call; it does not run it. Running is β-reduction.
- **Redex:** a reducible spot of the form `(λx. M)N`. **Contractum:** what it becomes.
- **β-normal form:** a term with no redex left, which is the "outcome" of a computation.
- **α, β:** the book's names for renaming and for computing. Curry named β-reduction, and the book says the letter was chosen because α was already taken.
- **Notation:** use the book's notation on screen (`λx. M`, `M[x := N]`, `→β`, `↠β`, `=β`), always with a plain-English subtitle the first time.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** ordinary maths (`x² + 1`, `sin`, `3 + 5`), before it is stripped away
  - 🟦 **Blue:** abstraction, meaning the `λx.` binder and λ-nodes in trees
  - 🟧 **Amber:** application nodes, and the **redex glow** when a call is ready to run
  - 🎨 **Binding wires:** each binder gets its own pastel hue. Its bound occurrences carry the same hue and are joined to it by a thin arc.
  - ⚫ **Grey, dangling:** free variables, whose wires hang loose off the top of the term
  - 🟩 **Green:** β-normal forms (outcomes) and the "positive" column of the Ledger
  - 🟥 **Red:** variable capture, infinite reductions, and the "negative" column of the Ledger
- **Motion rules:**
  - One new idea per beat.
  - Terms morph in place, never cut: in a β step, the argument visibly flies into each hole the bound variable left behind.
  - Every formal definition is shown next to a worked example.
  - Never more than ~3 lines of formal definition on screen at once.

### Recurring motifs
1. **The Three Pieces.** A blue λ card, an amber "apply" card and a grey "variable" card, plus one gear labelled β. They are introduced in S1 and reassembled in S2 as the whole language. They return in the outro.
2. **The Tree.** Every term can flip into its syntax tree (the book's Fig. 1.1): a λx node, an `a` (application) node, and variable leaves. Subterms are subtrees. Free and bound are decided by walking up the root path. Substitution grafts a subtree, and β is tree surgery.
3. **Binding Wires.** Arcs from each bound occurrence up to its binder.
   - Renaming (α) relabels a whole wire at once.
   - **Capture** is a wire snapping onto the wrong binder, shown as a red spark.
   - Free variables are wires left dangling.
4. **The Hero Term.** `(λx. (λy. yx)z)v` (the book's Example 1.8.2). It is used in S2 (tree), S3 (free and bound), S6 (two redexes) and S7 (the confluence diamond). Its outcome is `zv`.
5. **The Loopers.** Two villains, each with a small looping animation:
   - **Ω** `= (λx. xx)(λx. xx)` is a snake eating its tail: it reduces to itself.
   - **ΔΔ** (with `Δ = λx. xxx`) is a balloon that inflates on every step.
6. **The Diamond.** The Church–Rosser picture: two paths split from M and meet again at a common reduct. It is drawn in S7 and reused in S8–S9.
7. **The Ledger.** A two-column card, *what we gained* (green) and *what went wrong* (red), filled in as the video goes. It ends with the book's §1.11 list, and the closing beat points at the red column.

### Running examples (all from the chapter; arithmetic verified)
- **Warm-up:**
  - `(λx. x² + 1)(3) →β 3² + 1`, which is 10.
  - Curried: `g = λx. (λy. x² + y)`, so `g(3)(5)` reduces to `3² + 5` (14), and `g(3)` alone reduces to `λy. 3² + y`.
- **Hero term:** `(λx. (λy. yx)z)v`.
  - Bound: x, y. Free: z, v.
  - Redex 1, the whole term, gives `(λy. yv)z`.
  - Redex 2, the inner part, gives `(λx. zx)v`.
  - Both reduce to `zv`, which is in normal form.
- **Capture:** `(λy. yx)[x := xy]`.
  - Done naively it gives `λy. y(xy)`, where the free y is captured. This is wrong.
  - Renaming first gives `λz. z(xy)`, which is right.
- **Renaming gone wrong:**
  - `λx. y` renamed to `λy. y` turns a constant function into the identity.
  - `λx. λy. x` renamed to `λy. λy. y` turns "return the first input" into "return the second".
- **Order of substitutions:** `x[x := y][y := x] ≡ x`, but `x[y := x][x := y] ≡ y`.
- **Loopers:**
  - `Ω →β Ω`.
  - `ΔΔ →β ΔΔΔ →β ΔΔΔΔ →β …`
  - `(λu. v)Ω`: contracting the outer redex gives `v` at once, but contracting Ω forever never finishes.
- **Fixed points:**
  - The proof term is `M := (λx. L(xx))(λx. L(xx))`, and `M →β LM`.
  - Curry's `Y ≡ λy. (λx. y(xx))(λx. y(xx))`.
- **From the chapter's exercises** (label them *"from the exercises"* on screen):
  - Church numerals: `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`.
  - Addition: `add := λmnfx. mf(nfx)`, with `add one one ↠β two`.
  - Booleans: `true := λxy. x`, `false := λxy. y`.
  - Conditional: `λx. xuv` acts as if-then-else.
  - Combinators: `K := λxy. x`, `S := λxyz. xz(yz)`, with `SKK ↠β λx. x`.

---

## S0. Cold open (~50 s)

**S0.1: Two tiny programs**
- a: A single line types itself: `(λx. x² + 1)(3)`. The `3` flies into the hole where `x` was, and the line becomes `3² + 1`, then `10`. A soft *ding*.
  - VO: "Here's a function being given an input. Swap the input in where the variable was, and you get an answer."
- b: A second line types itself, built from nothing but λs, letters and parentheses: `(λx. xx)(λx. xx)`. The same swap runs, and the line comes out *identical*. It swaps again, and again; a step counter spins.
  - VO: "Here's another, written in the same language. Do the same swap, and you get back exactly what you started with. Forever."

**S0.2: The promise**
- The Three Pieces drop in (λ, apply, variable) with the β gear turning between them.
  - VO: "This is the lambda calculus: one kind of thing, functions, built two ways and run by one rule. It's small enough to fit on a card, and powerful enough to compute anything a computer can."
- The Ledger appears with both columns empty, and a question mark in each.
  - VO: "Let's build it from scratch, see what it guarantees, and see what goes wrong, because what goes wrong is the reason types exist."

---

## S1. What a function is made of (~1.75 min) *[§1.1–1.2]*

**S1.1: From expression to function**
- `x² + 1` sits alone, with a dial on `x`. Turning the dial to 3 shows the output 10.
- A blue `λx.` slides in front of it: `λx. x² + 1`, read "the function mapping x to x² + 1".
- Side by side (the book's Remark 1.2.2): `x²` is *a number*, the square of some fixed but unknown x, while `λx. x²` is *a function*.
  - VO: "The lambda says: x isn't a particular value here, it's a placeholder for whatever comes in."

**S1.2: Two ways to build, one way to compute**
- Card 1, **Abstraction:** from a term M and a variable x, build `λx. M`.
- Card 2, **Application:** from terms M and N, build `MN`.
- The gear, **β-reduction:** `(λx. M)N` becomes `M[x := N]`, "M with N in place of x".
- Example strip, one at a time:
  - `(λy. 5)(3) → 5` (a constant function)
  - `(λx. x)(λy. y) → λy. y` (a function as an input)
  - `(λx. sin x − cos x)(3 + 5) → sin(3 + 5) − cos(3 + 5)`
- **The deceptive word:** "application" only *builds* the call `(λx. √x)(7)`. The answer `√7` appears only after the β gear turns.
  - VO: "Careful: 'applying' a function, here, just means writing it next to its argument. Nothing happens until we reduce."

**S1.3: One argument at a time (Currying)**
- `λ(x, y). x² + y` takes a pair. It morphs into `λx. (λy. x² + y)`: a function that returns a function.
- Feed it 3, then 5: it reduces twice, to `3² + 5`.
- Feed it only 3 and stop: `λy. 3² + y` is a perfectly good function on its own.
- Caption: *named after H. B. Curry; the idea is already in Schönfinkel (1924)*.
  - VO: "So functions of one argument are all we need."

**S1.4: A loose end**
- The building cards allow strange terms like `xx` (something applied to itself) and `y(λu. u)`. A red ? pins `xx` to the Ledger's red column, labelled "parked".
  - VO: "Nothing stops us writing x applied to itself. For now, we'll treat it like any other term. Remember it."

---

## S2. Stripping it down: λ-terms (~2 min) *[§1.3]*

**S2.1: Throw away the numbers**
- `x² + 1`, `sin`, `+`, `3` fade to grey and fall away. What remains: variables, abstraction, application, and β.
  - VO: "To study functions in their purest form, the lambda calculus throws away numbers, arithmetic, everything except functions themselves."

**S2.2: The grammar**
- The inductive definition (Definition 1.3.2) as three cards: *a variable is a term*, *if M and N are terms, (MN) is a term*, *if u is a variable and M a term, (λu. M) is a term*. Stamp: *and nothing else*.
- They collapse into one line of abstract syntax: `Λ = V | (ΛΛ) | (λV. Λ)`.
- Examples pop in, grouped by their last construction step: `x`, `(xz)`, `(λx. (xz))`, `((λx. x)(λx. x))`.
- **Mini ID card** (~15 s):
  - **Name:** the λ-calculus
  - **Inventor:** Alonzo Church, 1930s
  - **Aim:** a formal foundation for mathematics, and a precise account of which functions are *computable*
  - **Fun fact:** nobody is quite sure why Church picked λ

**S2.3: Terms are trees**
- `y(λx. (xz))` unfolds into its tree (the book's Fig. 1.1): an `a` root, a `y` leaf, a `λx` node, an `a` node, and leaves `x` and `z`.
- Each subtree lights up in turn: these are the **subterms**.
- The `x` written inside the λ node does *not* light up. It is a label on the node, not a subterm.
- The hero term `(λx. (λy. yx)z)v` builds its own tree beside it. It stays on screen through S3.

**S2.4: Fewer parentheses (and a trap)**
- Four conventions click in, each removing parentheses from a running example:
  1. Drop the outermost parentheses.
  2. Application associates to the left: `MNL` means `((MN)L)`.
  3. Application binds tighter than λ: `λx. MN` means `λx. (MN)`.
  4. Nested λs merge: `λxy. M` means `λx. (λy. M)`.
- **The trap:** `λy. y(xy)` shown with its correct tree, `λy. (y(xy))`, next to the tempting wrong reading `(λy. y)(xy)`, which gets a red ✗.
  - VO: "These shortcuts save ink, but they're treacherous. When in doubt, draw the tree."

---

## S3. Free and bound (~1.5 min) *[§1.4]*

**S3.1: Three kinds of occurrence**
- On `x(λx. xy)`, every variable occurrence gets a tag:
  - the first `x` is **free**
  - the `x` right after λ is **binding**
  - the `x` before `y` is **bound**
  - `y` is **free**
- Binding Wires draw on: the bound `x` arcs up to its binder; the free `x` and `y` dangle in grey.
  - VO: "Same letter, different jobs. Whether an x is free or bound depends on where it sits."

**S3.2: The root-path test**
- On the tree, each leaf walks up toward the root. If it passes a λ node with its own name, it is bound; if it reaches the root without one, it is free.
- Run this on the hero term: `x` and `y` are bound; `z` and `v` are free.

**S3.3: Computing FV**
- The three-line recursive definition (Definition 1.4.1):
  - `FV(x) = {x}`
  - `FV(MN) = FV(M) ∪ FV(N)`
  - `FV(λx. M) = FV(M) \ {x}`
- Animate it on `λx. xy`: `{x} ∪ {y}`, then minus `{x}`, leaving `{y}`.

**S3.4: Closed terms**
- No dangling wires means **closed**, also called a **combinator**. `λxyz. xxy` and `λxy. xxy` are closed (they glow); `λx. xxy` has a grey `y` wire hanging off it.

---

## S4. Renaming: α-conversion (~1.75 min) *[§1.5, §1.7]*

**S4.1: Names don't matter**
- `λx. x²` and `λu. u²` side by side. Their wires are identical; only the labels differ.
  - VO: "The name of an input is a temporary label. Change it everywhere at once and nothing changes."

**S4.2: The renaming rule, and its two conditions**
- `λx. M =α λy. M^{x→y}`, shown as relabelling one whole wire.
- **Condition 1:** y must not already be free in M.
  - Failure demo: `λx. y` renamed to `λy. y`. The dangling y wire snaps onto the new binder (red spark).
  - Behaviour strip: "every input gives y" becomes "every input gives itself". A constant function has turned into the identity.
- **Condition 2:** y must not be a binder inside M.
  - Failure demo: `λx. λy. x` renamed to `λy. λy. y`. The renamed wire is grabbed by the *inner* λy (red spark).
  - Behaviour strip: "return the first input" becomes "return the second".
  - VO: "Renaming must never change which binder a variable belongs to."

**S4.3: Pause and try** *(Exercise 1.2)*
- Which of these are α-equivalent to `λx. x(λx. x)`?
  - (a) `λy. y(λx. x)`
  - (b) `λy. y(λx. y)`
  - (c) `λy. y(λy. x)`
- 3-second pause, then reveal using the wires: only (a). In (b) the inner function returns the *outer* input. In (c) the final `x` is free.

**S4.4: Working modulo α**
- α-conversion becomes an equivalence relation (reflexive, symmetric, transitive) that also works inside subterms. A cloud of renamed variants collapses into one "abstract term".
- **The Barendregt convention:** give every binder a distinct name, different from every free variable. So write `(λxy. xz)(λuv. v)`, not `(λxy. xz)(λxz. z)`.
  - VO: "From here on, we pick names so that clashes simply can't happen."

---

## S5. Substitution, done properly (~2 min) *[§1.6]*

**S5.1: Four clauses**
- Each clause animates on a tree:
  - `x[x := N] ≡ N`: the leaf is replaced by N's whole subtree.
  - `y[x := N] ≡ y`: nothing happens.
  - `(PQ)[x := N]`: the substitution splits and goes down both branches.
  - `(λy. P)[x := N]`: the substitution enters the λ, but **first renames y to a fresh z if y is free in N**.
- A small note: `P[x := N]` is not itself a λ-term; it's an instruction you carry out until it disappears.

**S5.2: Capture**
- `(λy. yx)[x := xy]`.
  - The naive version: the N subtree `xy` grafts in, giving `λy. y(xy)`. N's free `y` wire snaps onto the λy above it (red spark, red ✗).
  - Replay: the binder first renames to `z` (the wire changes colour), then the graft lands safely, giving `λz. z(xy)` (green ✓).
  - VO: "A free y in what you substitute must stay free. If a binder would capture it, rename the binder first."

**S5.3: Order matters**
- `x[x := y][y := x]` gives `x`, but `x[y := x][x := y]` gives `y`. Two little conveyor belts, two different outputs.
- Lemma 1.6.5, the safe way to swap: `M[x := N][y := L] ≡ M[y := L][x := N[y := L]]`, *provided x ≠ y and x is not free in L*. Animate it with the book's Fig. 1.2–1.3 picture: two holes in M, and N carrying a y inside it.
- Caption: *the book leaves the proof out: "not hard, but rather boring"*.

---

## S6. β-reduction: computing (~2 min) *[§1.8]*

**S6.1: One step**
- `(λx. M)N →β M[x := N]`. The redex glows amber. The binder and the argument detach, and the argument flies into every hole the bound variable left. What's left is the **contractum**.
- First example: `(λx. x(xy))N →β N(Ny)`, where N is duplicated into both holes.
- **Compatibility:** the redex can sit anywhere inside a larger term. A magnifying glass finds it inside `λz. ((λx. x)(λy. y))`, which reduces to `λz. λy. y`.

**S6.2: Two redexes in the hero term**
- The hero term glows in *two* places:
  - Redex 1, the whole term: `(λx. (λy. yx)z)v →β (λy. yv)z`.
  - Redex 2, the inner part: it reduces to `(λx. zx)v`.
- The results differ (not even α-equivalent). One more step each, and both arrive at `zv`.
  - VO: "Different choices, different paths, but they meet again. Hold that thought."

**S6.3: The snake**
- `Ω := (λx. xx)(λx. xx)`. Its body `xx` is filled with two copies of the argument, and the term comes out identical. The snake-eating-its-tail loop plays.

**S6.4: Many steps, and both directions**
- `↠β`: a chain of zero or more `→β` steps (left to right only).
- `=β`: a zigzag chain whose arrows may point either way. The four terms of the hero example sit in one β-equality class.
- Everyday example of computing "backwards" (from §1.9): completing the square, `ax² + bx + c ← … ← a(x + b/2a)² − b²/4a + c`, read off for the extreme value.
  - VO: "Mathematicians calculate backwards all the time. Conversion just allows it."

---

## S7. Outcomes: normal forms and confluence (~2.75 min) *[§1.9]*

**S7.1: What counts as an answer**
- **β-normal form:** no redex left, so the term turns green.
  - `zv` is a normal form.
  - "M *has* a normal form" means M is β-equal to one.
- **The Loopers parade:**
  - Ω reduces only to itself, so it never finishes.
  - ΔΔ, with `Δ := λx. xxx`, inflates: `ΔΔ → ΔΔΔ → ΔΔΔΔ → …`

**S7.2: Choice matters**
- `(λu. v)Ω` has two redexes.
  - Path A, the outer redex: the argument is thrown away, giving `v` in one step (green).
  - Path B, the Ω redex: the counter spins forever (red).
- **Weakly normalising:** *some* path reaches a normal form. **Strongly normalising:** *every* path does.
  - The hero term is strongly normalising.
  - `(λu. v)Ω` is only weakly normalising.
  - Ω and ΔΔ are neither.

**S7.3: Church–Rosser**
- The Diamond draws itself: if M reduces to N₁ and to N₂, then there is an N₃ that both reduce to.
- Arithmetic twin (the book's Fig. 1.6): `(3 + 5)·(7 − 3)` splits into `8·(7 − 3)` and `(3 + 5)·4`, then rejoins at `8·4` and `32`.
- Caption: *the proof is much harder than it looks: "a little more than four pages" in Barendregt (1992); there is a short algebraic proof by Takahashi (1995)*.
  - VO: "The order in which you calculate shouldn't change the answer. In the lambda calculus, that's a theorem."

**S7.4: Why the outcome is unique**
- Corollary 1.9.9: any zigzag `M =β N` can be "zipped up" to a common reduct.
  - Animate the induction (the book's Figs 1.7–1.10): diamonds close the zigzag one segment at a time.
- Lemma 1.9.10, shown as two green cards:
  1. If a term has an outcome, you can reach it by computing forwards.
  2. A term has **at most one** normal form.
- Both cards go into the Ledger's green column.
  - VO: "So an answer, if there is one, is the answer. But notice that 'if'."

---

## S8. Every function has a fixed point (~2.75 min) *[§1.10, with exercises 1.9–1.14 and 1.19]*

**S8.1: Fixed points in ordinary maths**
- `f(n) = n²` on the naturals: a plot with 0 and 1 circled, because they map to themselves.
- `s(n) = n + 1`: no fixed point at all; the plot never touches the diagonal.

**S8.2: The theorem**
- **Theorem 1.10.1:** for every term L there is a term M with `LM =β M`.
- The proof is a single β step. Build `M := (λx. L(xx))(λx. L(xx))`. It is a redex: reduce it and out comes `L((λx. L(xx))(λx. L(xx)))`, which is `L` applied to `M`.
- The self-application `xx` parked in S1.4 lights up: *this* is the trick.
- Curry's **Y** turns this into a machine: `Y ≡ λy. (λx. y(xx))(λx. y(xx))`, and `L(YL) =β YL` for every L.
- Footnote (Remark 1.10.2): even the λ-version of the successor function gets a fixed point, but that fixed point is not a number.
  - VO: "Every function, even 'add one', has a fixed point. That's not how functions are supposed to behave."

**S8.3: Recursive equations come free**
- Any equation `M =β …M…` can be solved:
  - abstract the right-hand side into `L ≡ λz. …z…`
  - take `M := YL`
- Worked example (1.10.3): find M with `Mx =β xMx`. Use `L := λy. λx. xyx`, and `M := YL` works.

**S8.4: Computing without numbers** *(from the exercises)*
- Church numerals:
  - `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`: "apply f n times".
  - `add one one ↠β two`, animated step by step.
- Booleans:
  - `true := λxy. x` (pick the first), `false := λxy. y` (pick the second)
  - if-then-else is `λx. xuv`
  - `iszero := λz. z(λx. false)true`
- Factorial, written as an equation: `fac x =β if (iszero x) then 1 else mult x (fac (pred x))`. Y solves it.
  - `pred` is shown as a sealed box: *harder; see Hindley & Seldin (2008)*.
  - VO: "Numbers, true and false, if-then-else, recursion: all of it is just functions."
- One-line extra: Turing's own fixed-point combinator `Z := UU`, with `U := λzx. x(zzx)` (Exercise 1.19). There are infinitely many such combinators.

**S8.5: Into the Ledger**
- Green: *recursive equations can be solved*.
- Red: *every term has a fixed point*, and *self-application is allowed*.

---

## S9. The Ledger, and the wider world (~2 min) *[§1.11–1.12]*

**S9.1: The book's balance sheet (§1.11)**
- The Ledger fills completely:
  - **Gained (green):**
    - functions' input–output behaviour captured by abstraction, application and β
    - variable binding handled cleanly
    - substitution made rigorous
    - conversion as "equal by calculation"
    - normal forms as outcomes
    - confluence
    - unique outcomes
    - fixed points for recursion
    - Turing-completeness
  - **Went wrong (red):**
    - self-application (`xx`, `MM`) is allowed, though counter-intuitive
    - normal forms are not guaranteed, so infinite computations are possible
    - every term has a fixed point

**S9.2: As powerful as any computer**
- Church's *λ-definability* (1936) and Turing's machines (1936) turn out to compute exactly the same functions. So do Herbrand–Gödel computability and general recursive functions.
- Caption: *the Church–Turing thesis*.

**S9.3: Neighbours and descendants**
- **Combinatory logic** (Schönfinkel, 1924): just two terms, `K := λxy. x` and `S := λxyz. xz(yz)`, with no variables bound at all.
  - Pause and try: `SKK ↠β λx. x`.
- **de Bruijn indices:** variables replaced by numbers that count binders, so α-conversion disappears. The display `λx. λy. x ↦ λ λ 2` is labelled *illustrative notation*.
- **Lisp** (McCarthy, 1958): the first implementation as a programming language.
- **Evaluation strategies:** which redex to contract next. *Leftmost* always finds the normal form if one exists. Replay `(λu. v)Ω`: leftmost takes the outer redex and finishes.
- **Further reading:** Barendregt (1981), the standard reference; Hindley & Seldin (2008), a gentler introduction.

---

## S10. Outro (~40 s)
- The red column of the Ledger lifts off and hovers.
  - VO: "The untyped lambda calculus is beautiful and dangerously permissive. A function can eat itself, a calculation can run forever, and every function has a fixed point."
- A thin new layer, labelled *types*, slides under the Three Pieces like a filter. `xx` and Ω bounce off it, while the hero term passes through.
  - VO: "The fix is to add types: natural restrictions on which terms are allowed. Keep the good, rule out the bad."
- Final card: the three cards and the β gear, under the title. Sub-caption: *Next in the book: the simply typed lambda calculus.*

---

## Appendix A: Facts to confirm before building
- [ ] **Page numbers.** Chapter 1 is book pp. 1–31 (PDF pp. 30–61 of the copy in this repo). Cite sections (§1.x) on screen rather than pages.
- [ ] **The book's "2n" slip.** §1.10 says `g(n) = 2n` has no fixed point, but 0 is one (the book counts 0 in ℕ, since it gives 0 as a fixed point of n²). **Don't use 2n on screen**; S8.1 uses only n² and n + 1.
- [ ] **Church's dates.** The chapter says the 1930s (citing Church 1933 and 1936b), but the Preface says "in the 1940s" (citing Church 1940, which is simple type theory). Use "1930s".
- [ ] **Who named β, and why the letter λ.** The chapter attributes the name β-reduction to Curry. For both the β story and λ, it cites Cardone & Hindley (2009). Keep the "nobody's quite sure" framing; don't tell the typography legend as fact.
- [ ] **Lisp, 1958.** The book cites McCarthy et al. (1985) for Lisp but gives 1958 as the date. Fine as stated.
- [ ] **de Bruijn index convention.** The book gives no notation. Choose 1-based or 0-based, and label it *illustrative*.
- [ ] **Exercise-derived material** (numerals, booleans, iszero, if-then-else, S/K, Turing's Z) is not in the main text. Label it *from the exercises*. Every reduction shown on screen has been checked by hand:
  - `add one one ↠β two`
  - `SKK ↠β λx. x`
  - `iszero zero ↠β true`
  - `not true ↠β false`
- [ ] **"Computable" claim in S0.2.** The book says Turing-complete and links it to the Church–Turing thesis (§1.12). Keep the VO's "anything a computer can" tied to that thesis, and don't present it as a theorem.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| λ, `λx. M` | "lambda", "lambda x, M" (or "the function taking x to M") |
| α, β, `→β`, `↠β`, `=β` | "alpha", "beta", "reduces in one step to", "reduces to", "is beta-equal to" |
| `M[x := N]` | "M with N substituted for x" |
| Ω, Δ | "omega", "delta" |
| redex, contractum | "REE-dex", "con-TRACK-tum" |
| FV | "the free variables of" |
| Church–Rosser | "church ROSS-er" |
| Schönfinkel | "SHURN-fin-kel" |
| Barendregt | "BAR-en-drekht" |
| de Bruijn | "duh BROWN" |
| Nederpelt, Geuvers | "NAY-der-pelt", "KHUR-vers" *(confirm the Dutch G)* |
| Takahashi | "tah-kah-HAH-shee" |
| combinator | "COM-bin-ay-tor" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag, because v4 carries tags past their sentence.

## Appendix C: Build plan
```
nothing-but-functions/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (shared kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **New draw-kit pieces:**
  - syntax tree, with auto-layout and λ / `a` / leaf nodes
  - binding-wire arcs over a term, plus a capture spark
  - redex glow and a "fly into the holes" β animation
  - the Ledger card
  - the Diamond, and a zigzag that zips into it
  - looper loops (snake, balloon)
  - a function plot with the y = x diagonal
- Voice: Clyde on `eleven_v4` for the final render. Reuse the existing SFX set; a "zip" for S7.4 may be the only new effect.

## Appendix D: Open decisions
- **Title.** "Nothing But Functions" is the working title. Alternatives: "Two Ways to Build, One Way to Run" or "Three Rules and a Lambda".
- **Depth of S5.3 and S7.4.** The substitution-swap lemma and the zigzag-zipping proof are the most technical beats (~1 min together). Cutting both brings the video to ~19 min and loses little of the story.
- **How much of the exercises?** S8.4 (numerals, booleans, factorial) is not main-text material, but it answers the obvious "how do you compute with no numbers?". Recommendation: keep it, labelled.
- **Pause-and-try beats.** There are two now (S4.3 and S9.3), taken from the book's exercises. Add a third (Exercise 1.8: show `(λx. xx)y` and `(λxy. yx)xx` are not β-convertible), or drop them for pace?
- **The closing teaser.** The outro names simple types as the fix but doesn't show one. Keep it a teaser, or add a ~30 s beat showing `xx` failing to get a type (that is Chapter 2 material)?
