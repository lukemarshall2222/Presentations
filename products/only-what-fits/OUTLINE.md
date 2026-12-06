# Only What Fits
### The simply typed lambda calculus: one arrow, three rules, and computations that always finish
*An explainer for Chapter 2, "Simply typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 33–68*

An animated reveal.js explainer with ElevenLabs voiceover, in a simplified Polylog style.
- **It is standalone.** It makes no callbacks to other videos, and everything it needs is introduced on screen, including a short recap of the untyped calculus (S1).
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 2.x" or "Figure 2.x". Section tags like *[§2.4]* in this outline are production notes only. Citations to *other* works (Church 1940, Tait 1967, …) are fine.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min by section estimates (12 sections, ~40 storyboard frames); narration usually comes in shorter |
| **Assumed audience** | Programmers who are comfortable with functions and have met type annotations in some language. No logic or formal-methods background is assumed, and no prior lambda calculus: S1 supplies it. |
| **Thesis** | The untyped lambda calculus lets a function swallow itself, lets computations run forever, and gives every function a fixed point. Attach a type to every variable and check one small rule per kind of term, and all three problems vanish: what remains always computes to an answer. The same three rules turn out to be the rules of logical proof. The price is power: simple types cannot express most computable functions. |
| **One-line answer** | Types are built from type variables with one arrow, `σ → τ`. A judgement `Γ ⊢ M : σ` ("in context Γ, M has type σ") is derived by three rules: (var), (appl), (abst). Typed terms keep their type under β-reduction (**Subject Reduction**), and every reduction path ends (**Strong Normalisation**). |

**Terminology (say each once, when it first appears):**
- **Simple type:** a type variable (`α`, `β`, `γ`, …) or an arrow type `σ → τ`. **T** is the set of all of them.
- **Statement** `M : σ`; **declaration** (a statement about a variable, `x : σ`); **context** Γ (a list of declarations with different variables); **judgement** `Γ ⊢ M : σ`.
- **Church-style (explicit)** typing writes the type at every binder: `λx : σ. M`. **Curry-style (implicit)** typing leaves the types out and works them out.
- **Legal** (or *typable*) term: one that has a type in some context.
- **Inhabitant:** a term of a given type. A type "houses" its terms.
- **λ→:** "lambda arrow", the name of the system.
- **Notation:** use the standard notation on screen (`λx : σ. M`, `Γ ⊢ M : σ`, `→β`, `↠β`, `=β`), always with a plain-English subtitle the first time. The turnstile is `⊢`.
- **A clash of letters:** `α` and `β` are now type variables *and* the names of renaming and computing. Say so once (S2.1) and keep them visually distinct: type variables are lilac and italic; the `β` in `→β` stays in its usual arrow-subscript form.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms and types are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** ordinary maths (`x² + 1`, `3 + 5`, ℕ), and **variables** and the (var) rule
  - 🟦 **Blue:** abstraction (the `λx : σ.` binder) and the (abst) rule
  - 🟧 **Amber:** application, the (appl) rule, and the **redex glow**
  - 🟪 **Lilac:** **types**. Every type badge, every `: σ` and every arrow type.
  - 🩶 **Slate panel:** the **context** Γ, a shelf of declarations on the left of `⊢`
  - 🟨 **Gold:** logic (propositions, proofs, `⇒`) in the Three Readings (S4.4, S6.5)
  - 🟩 **Green:** legal and normal forms, and the ✓ on a solved problem
  - 🟥 **Red:** a type mismatch, an untypable term, an infinite loop, and the three problems on the Trouble Card
- **Binding wires carry over:** each binder still gets its own pastel hue, with thin arcs to its bound occurrences. Free variables dangle in grey, and in this video every dangling wire must land on a declaration in the context shelf.
- **Motion rules:**
  - One new idea per beat.
  - Terms and judgements morph in place; never cut.
  - Every rule is shown next to a worked instance.
  - Never more than ~3 lines of formal definition on screen at once.

### Recurring motifs
1. **The Three Pieces and the Three Rules.**
   - The term-building cards (grey *variable*, amber *application*, blue *abstraction*) sit on top.
   - Each card drops a matching **rule card** underneath it: (var), (appl), (abst).
   - One rule per kind of term is the visual spine of the video. It returns in S7.3 (the Generation Lemma: the term's shape picks the rule).
2. **Type Badges and Plugs.**
   - Every term wears a small lilac badge with its type.
   - An arrow-typed badge `σ → τ` has a **socket** on its left edge shaped like `σ`.
   - Application is a plug test: the argument's badge slides into the socket. If it fits, `τ` pops out. If it doesn't, it jams with a red shake.
   - Atomic type variables get a shape as well as a letter, so mismatches are visible at a glance: `α` circle, `β` triangle, `γ` square, `δ` diamond.
3. **The Context Shelf.**
   - A slate panel on the left of `⊢` holding declarations as little tags (`y : α → β`).
   - (abst) visibly **takes a tag off the shelf and moves it into the λ** as its annotation, so the context shrinks.
   - Free-variable wires in the term run to their tags on the shelf.
4. **The Derivation, three ways.** The same five-line derivation of `λy : α → β. λz : α. yz` is drawn:
   - as a **tree** (premisses above a bar, conclusion below),
   - then as a **numbered list**,
   - then in **flag notation**: each declaration is a flag, and its pole runs down beside every line that may use it.
5. **The Three Questions.** A judgement template `context ⊢ term : type` with three slots.
   - Each typing problem lights a different slot as `?`:
     - well-typedness `? ⊢ M : ?`
     - type checking `Γ ⊢ M : σ` (is it right?)
     - term finding `Γ ⊢ ? : σ`
   - Goal-directed search fills `?`s from the bottom up: a new `?` appears on each line opened above.
6. **The Three Readings.** Three columns, each with an elimination rule above and an introduction rule below:
   - *Maths*: function sets, `f ∈ A → B`
   - *Logic*: natural deduction, `A ⇒ B`
   - *λ→*: the (appl) and (abst) rules
   - Matching rows light together, which makes propositions-as-types visible.
7. **The Trouble Card.** A red card listing the untyped calculus's three problems:
   - self-application is allowed
   - computations can run forever
   - every term has a fixed point
   - It is set up in S1, and each item is struck through in S9 as a theorem dissolves it. A new, smaller red tag (*too weak*) appears in S10.

### Running examples (all from the chapter; checked by hand)
- **Warm-up (intuition only):** `square` on ℕ accepts 3 but not 3½.
- **The derivation hero:** `λy : α → β. λz : α. yz : (α → β) → α → β`, derived in the empty context.
  - Read logically, it is a proof of `(A ⇒ B) ⇒ A ⇒ B`.
  - Its broken twin `λy : α → β. λz : β. yz` jams at the plug: `z : β` doesn't fit socket `α`.
- **The checking example:** `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`.
  - Here `yx : β` and `λz : β. λu : γ. z : β → γ → β`.
  - It reduces to `λu : γ. yx`, which has the same type `γ → β`.
- **Curry-style example:** `(λzu. z)(yx)` with no annotations.
  - Solving the constraints gives the scheme `x : E, y : E → A, z : A, u : C`, and the whole term has type `C → A`.
  - Three instances:
    - `x : β, y : β → α, z : α, u : δ`, giving `δ → α`
    - `x : α → α, y : (α → α) → β, z : β, u : γ`, giving `γ → β`
    - `x : α, y : α → α → β, z : α → β, u : α → α`, giving `(α → α) → α → β`
- **Term finding:** `? : A → B → A` is solved by `λx : A. λy : B. x`. Read as a proof: "assume A, assume B, A still holds".
- **A familiar term, typed:** `v : α, z : α → β ⊢ (λx : α. (λy : α → β. yx)z)v : β`.
  - It has two redexes, and both paths reach `zv : β`.
  - So the type survives along either path.
- **Untypable:**
  - `xx` would need `σ → τ ≡ σ`.
  - `Ω = (λx. xx)(λx. xx)` contains `xx`, so it cannot be typed.
- **No fixed point:** any `F : σ → τ` with `σ ≢ τ`.
- **Worked examples and pause beats** (originally exercises; no source label on screen):
  - Which can be typed?
    - `xyy` can: `x : β → β → γ`, `y : β`, giving `γ`.
    - `x(xy)` can: `x : β → β`, `y : β`, giving `β`.
    - `x(yx)` can: `x : ρ → τ`, `y : (ρ → τ) → ρ`, giving `τ`.
    - `xxy` cannot (self-application).
    - `xyx` cannot (x's type would contain itself).
  - Types for familiar terms:
    - `K = λx : α. λy : β. x : α → β → α`
    - `S : (α → β → γ) → (α → β) → α → γ`
    - Church numerals all get `(α → α) → α → α`
  - Composition three ways:
    - Maths: `f : A → B`, `g : B → C` gives `g ∘ f : A → C`.
    - Logic: `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))`.
    - λ→: `x : α → β, y : β → γ ⊢ λz : α. y(xz) : α → γ`.
  - Term finding: `(α → α → γ) → α → β → γ` is inhabited by `λx : α → α → γ. λy : α. λz : β. xyy`.

---

## S0. Cold open (~50 s)

**S0.1: A function that won't take a type**
- `xx` types itself, and a lilac badge tries to attach.
  - The first `x` must be a function, so its badge reads `σ → τ`.
  - The second `x` is its input, so its badge reads `σ`.
  - It is the same variable, so the two badges must be equal: `σ → τ ≡ σ`.
- The `σ` on the right expands into `σ → τ`, whose `σ` expands again, like a box inside a box inside a box. It never closes, and the badge cracks red.
  - VO: "Here's a function applied to itself. Try to say what type it has, and you get an equation with no solution."

**S0.2: The promise**
- A row of three terms from untyped lambda calculus slides past, each with a red tag: `xx` (*eats itself*), `Ω` (*never finishes*), `Y` (*a fixed point for everything*).
- A lilac layer slides under them like a sieve. The tags fall away and only well-behaved terms pass through, each wearing a badge.
  - VO: "Give every variable a type, check three small rules, and all of this goes away. Every computation finishes. And, oddly, every typed term turns out to be a proof."
- The formula `A → B → A` flips between "a type" and "a theorem".

---

## S1. The untyped calculus in ninety seconds (~1.5 min) *[recap; needed because the video is standalone]*

**S1.1: Three ways to build, one way to compute**
- Three cards:
  - a **variable** `x`
  - an **application** `MN`
  - an **abstraction** `λx. M`, "the function taking x to M"
- One gear, **β-reduction:** `(λx. M)N →β M[x := N]`. Demo: `(λx. x² + 1)(3)` becomes `3² + 1`, then `10`.
  - VO: "Three ways to build a term, and one rule to run it: plug the input into every hole the variable left."
- A second demo on a term with two redexes: `(λx. (λy. yx)z)v` takes two paths and both reach `zv`.
  - Caption: *outcomes, when they exist, are unique (Church–Rosser)*.

**S1.2: Too liberal**
- Nothing stops `xx`. Then `Ω = (λx. xx)(λx. xx)` reduces to itself, forever (a looping snake).
- And for *every* term L there is an M with `LM =β M`, even when L is "add one".
- These three land on the **Trouble Card**, which docks at the top right.
  - VO: "This language is tiny and can compute anything a computer can. But it lets a function eat itself, lets calculations run forever, and gives every function a fixed point."

**S1.3: What real functions have: a domain**
- `square` on ℕ: 3 goes in, 9 comes out. 3½ bounces off the input slot.
- A second `square` on ℚ accepts 3½. Same rule, different domain: a different function.
  - VO: "In mathematics a function comes with a domain: the things it's allowed to take. That's the missing ingredient. Let's add it."

---

## S2. Simple types (~2 min) *[§2.2]*

**S2.1: One arrow**
- The definition as two cards:
  - *a type variable is a type*
  - *if σ and τ are types, so is σ → τ*
- They collapse into one line: `T = V | T → T`.
- Examples pop in: `γ`, `β → γ`, `(γ → α) → (α → (β → γ))`.
- A small aside: these `α` and `β` are type variables, not the names of renaming and reduction (lilac italic vs the arrow subscript).

**S2.2: What types mean**
- Type variables stand for basic types such as `nat` and `list`. An arrow type is a set of functions: `nat → real`, or `(nat → int) → (int → nat)`, a function that takes a function.
- **Sets vs types:** ℕ (a mathematical set, in paper grey) beside `nat` (a coding of it in a computer, in lilac).
  - VO: "ℕ lives in the world of mathematics; nat is how a program represents it. We'll keep them apart."

**S2.3: The two parenthesis rules match**
- Arrows associate to the **right**: `α₁ → α₂ → α₃` means `α₁ → (α₂ → α₃)`.
- Application associates to the **left**: `fxy` means `(fx)y`.
- Why they fit:
  - Let `f : ρ → σ → τ`, `x : ρ`, `y : σ`.
  - Peel one arrow per argument: `fx : σ → τ`, then `fxy : τ`.
  - Animate the badge losing its leftmost arrow each time an argument plugs in.
  - VO: "One convention is the mirror image of the other, so both can drop their brackets."

**S2.4: Typing by common sense**
- **Statements:** `M : σ`, "M has type σ". Each variable has exactly one type.
- **Application:** if `M : σ → τ` and `N : σ`, then `MN : τ`. This is the first **plug** animation. There are two side conditions: M must be a function, and N must fit its input.
- **Abstraction:** if `x : σ` and `M : τ`, then `λx. M : σ → τ`.
- Examples:
  - The identity: `λx. x : σ → σ`.
  - `yx` types only if y's input matches x.
  - `xx` cannot be typed. Replay the S0 badge crack, now with the reason spelled out.
- **Typable:** M is typable if some σ has `M : σ`.

---

## S3. Who writes the types? Church vs Curry (~1.75 min) *[§2.3]*

**S3.1: Two styles**
- Split screen:
  - **Church (explicit):** every binder carries its type, `λx : σ. M`, so the types of larger terms follow by calculation.
  - **Curry (implicit):** the term has no types, and you search for some that work.

**S3.2: Curry-style, worked**
- `(λzu. z)(yx)` with every variable's badge blank.
- Constraints appear one at a time as lilac sticky notes:
  - the whole term is an application, so `λzu. z : A → B`
  - `B` must be a function type `C → D`
  - `z : A` and `z : D`, so `A ≡ D`
  - `y : E → F` and `x : E`
  - `yx : A` and `yx : F`, so `A ≡ F`
- The notes merge into the scheme `x : E, y : E → A, z : A, u : C`, so the term has type `C → A`.
- Three different fillings flash by, each typing the same term. The point: many types fit.

**S3.3: Church-style, and judgements**
- The same term with types written in: `(λz : β. λu : γ. z)(yx)`.
- The free variables x and y get their types from a **context** (the Context Shelf slides in):
  - `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`
  - Read: *in this context, this term has this type*.
- From here on, the video uses Church-style.
  - VO: "In mathematics and logic, types are usually fixed in advance, so we'll write them down."

---

## S4. Three rules (~2.5 min) *[§2.4]*

**S4.1: The vocabulary**
- Pre-typed terms: `ΛT = V | (ΛT ΛT) | (λV : T. ΛT)`. This is the three-card grammar with a type slot on λ.
- Four nested labels zoom in on one judgement:
  - a **statement** `M : σ`
  - a **declaration** `x : σ`
  - a **context** (a list of declarations, each with a different variable)
  - a **judgement** `Γ ⊢ M : σ`
- The empty context is allowed.

**S4.2: The rules**
- How to read a rule: premisses above a bar, the conclusion below. "If everything above holds, you may conclude what's below." Zero premisses means a starting point.
- The three term cards each drop their rule card:
  - **(var)** `Γ ⊢ x : σ` if `x : σ` is in Γ. It copies a type off the shelf, and it is the only rule that starts from nothing.
  - **(appl)** from `Γ ⊢ M : σ → τ` and `Γ ⊢ N : σ`, conclude `Γ ⊢ MN : τ`. This is the plug test, made formal.
  - **(abst)** from `Γ, x : σ ⊢ M : τ`, conclude `Γ ⊢ λx : σ. M : σ → τ`.
    - Animate the `x : σ` tag leaving the shelf and becoming the λ's annotation.
    - VO: "Above the line, x is free, so the context must say what it is. Below the line, x is bound, and the lambda itself carries its type."

**S4.3: The first derivation**
- Build the derivation hero bottom-up as a tree, one rule per beat:
  - (i) `y : α → β, z : α ⊢ y : α → β` by (var)
  - (ii) `… ⊢ z : α` by (var)
  - (iii) `… ⊢ yz : β` by (appl) on (i), (ii)
  - (iv) `y : α → β ⊢ λz : α. yz : α → β` by (abst)
  - (v) `⊢ λy : α → β. λz : α. yz : (α → β) → α → β` by (abst)
- At each (abst), the shelf loses one tag. At (v) the shelf is empty.
- **Legal:** a term is legal if some context and type make a derivable judgement. This one is legal.
- **Two ways to read a rule:** top-down ("I have these, so I get that") and bottom-up ("to get that, find these"). Two arrows sweep the tree in each direction.

**S4.4: The Three Readings**
- Three columns:
  - **Maths:** if `f ∈ A → B` and `c ∈ A`, then `f(c) ∈ B`; and if `f(x) ∈ B` for arbitrary `x ∈ A`, then `f ∈ A → B`.
  - **Logic (natural deduction):** ⇒-elimination (*modus ponens*), and ⇒-introduction (assume A in a flag, derive B, conclude A ⇒ B).
  - **λ→:** (appl) and (abst).
- Matching rows light up together. The flag over "assume A" lines up exactly with the `x : σ` that (abst) adds to the context.
  - VO: "Applying a function, using an implication, and using a typed term are the same move. Building a function, proving an implication, and abstracting are the same move too."

---

## S5. Writing derivations down (~1.25 min) *[§2.5]*

**S5.1: Tree to list**
- The S4.3 tree straightens into five numbered lines, each with a margin note: *(var)*, *(appl) on (i) and (ii)*, *(abst) on (iii)*, and so on.
- (i) and (ii) swap places without harm. A small dependency graph shows the constraint (each line comes after the lines it uses), labelled *a strict partial order*.

**S5.2: Flags**
- The repeated contexts on the left of every line are greyed out as clutter. They lift off and become two **flags**, `y : α → β` and `z : α`, whose poles run down beside the lines they govern.
- The flag version has five lines and no repetition.
- **Shortened flags:** the (var) lines vanish (they happen silently), leaving three lines:
  - `yz : β`
  - `λz : α. yz : α → β`
  - `λy : α → β. λz : α. yz : (α → β) → α → β`
  - VO: "From here on, flags. They read top to bottom, like a proof in a maths textbook."

---

## S6. Three questions, and terms as proofs (~3 min) *[§2.6–2.9]*

**S6.1: The three questions**
- The judgement template `context ⊢ term : type`, with its slots lighting as `?`:
  1. **Well-typedness:** `? ⊢ term : ?`. Is this term legal at all? (A variant, **type assignment**, is given the context: `Γ ⊢ term : ?`.)
  2. **Type checking:** `Γ ⊢ term : type`. Is this judgement right?
  3. **Term finding:** `Γ ⊢ ? : type`. Does anything live in this type?
- A green stamp: *all three are decidable in λ→*. A faint caption: *in richer type systems, term finding often isn't*.

**S6.2: Well-typedness, by goal-directed search**
- Start from the bottom line: `λy : α → β. λz : α. yz : ?`, with an empty context (there are no free variables).
- The term's outer shape picks the rule:
  - It is a λ, so only (abst) can conclude it. A flag `y : α → β` goes up, and a new goal `λz : α. yz : ?` appears above.
  - It is a λ again, so a flag `z : α` and a new goal `yz : ?`.
  - It is an application, so (appl) splits into two goals, `y : ?₁` and `z : ?₂`.
  - Both are variables, so (var) answers from the flags.
- Types then flow back down, line by line, each `?` turning lilac.
- **The broken twin:** replay with `λz : β`. At the (appl) line the plug jams: socket `α`, argument `β`. A red ✗, and the verdict *no type*.

**S6.3: Type checking**
- Goal: `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`.
- (appl) splits it into two goals, and a small amber `(?)` marks the match check that is still owed.
  - `yx : β` comes from the flags in one step.
  - `λz : β. λu : γ. z : β → γ → β` comes from two (abst) steps.
- Finally the `(?)` is discharged: `β` fits the socket `β`, giving a green ✓.

**S6.4: Term finding**
- Goal: `? : A → B → A`, in the empty context.
  - It is an arrow type, so try (abst): raise a flag `x : A`, and the new goal is `? : B → A`.
  - It is an arrow again: a flag `y : B`, and the new goal is `? : A`.
  - `x` is sitting right there in a flag, so the answer is `x`.
- Terms then build downward: `λy : B. x`, then `λx : A. λy : B. x`.
- **Two construction schemes**, side by side:
  - Checking goes from the term up to its pieces, then types flow down.
  - Finding goes from the type up to simpler types, then terms flow down.

**S6.5: Propositions as types**
- The S6.4 flags are re-captioned in gold:
  - (a) *assume x proves A*
  - (b) *assume y proves B*
  - (1) *x still proves A*
  - (2) *so λy : B. x turns any proof of B into a proof of A: it proves B → A*
  - (3) *so λx : A. λy : B. x proves A → B → A*
- The name: **PAT**, *propositions as types* and *proofs as terms*.
- The term alone is the whole proof: the derivation can be rebuilt from it, and its type *is* the proposition it proves.
  - VO: "Find a term of a type and you've proved a theorem. The term is the proof."
- **Pause and try:** find a term of type `(α → α → γ) → α → β → γ`. Pause for 3 s, then reveal `λx : α → α → γ. λy : α. λz : β. xyy`.

---

## S7. What λ→ guarantees about typing (~2 min) *[§2.10]*

**S7.1: Every free variable is declared**
- **Free Variables Lemma:** if `Γ ⊢ L : σ`, then `FV(L) ⊆ dom(Γ)`. Every dangling wire in L lands on a tag on the shelf.
- **How to prove things about derivations: structural induction.**
  - Assume the property for the premisses, then show it for the conclusion.
  - The property is passed down the tree like a baton, one rule at a time, one case per rule:
    - (var): x is on the shelf by definition.
    - (appl): the free variables of MN are those of M together with those of N.
    - (abst): the premiss's free variables sit in `Γ` plus x, and λ removes x.
  - VO: "It looks like reasoning backwards, but really the property just rides down the derivation, rule by rule."

**S7.2: Junk in the context doesn't matter**
- **Thinning:** adding declarations of unused variables keeps the judgement derivable.
- **Condensing:** removing declarations of variables that aren't free in M also keeps it derivable.
- **Permutation:** reordering the context makes no difference either.
- Animate it: junk tags drop onto the shelf, get swept off, and get shuffled, while the judgement stays green throughout.
- Caption: *contexts are kept as ordered lists, because in richer systems one declaration can depend on another*.

**S7.3: The term's shape picks the rule**
- **Generation Lemma:** a judgement about a variable must come from (var), one about an application from (appl), and one about an abstraction from (abst). Derivations are *syntax-directed*.
  - The three term cards point down to their rule cards: the Three Pieces motif, closed.
- **Subterm Lemma:** every subterm of a legal term is legal.
  - Example: `λu : γ. z` inside the S6.3 term; in fact `z : δ ⊢ λu : γ. z : γ → δ` works for any δ.
- **Uniqueness of Types:** in a given context, a term has at most one type.
  - Contrast with the Curry example from S3.2, where many types fit.

---

## S8. Computing with types (~2.25 min) *[§2.11]*

**S8.1: β for typed terms**
- `(λx : σ. M)N →β M[x := N]`. The redex glows amber and the argument flies into the holes as usual, while the type annotation is simply dropped.
- Substitution is unchanged except that a renamed binder keeps its type.
- **Church–Rosser still holds**, because β never looks at types. The two-path diamond replays with badges on:
  - `(λx : α. (λy : α → β. yx)z)v` with `v : α, z : α → β`
  - Both paths reach `zv`, and every term on both paths wears the badge `β`.

**S8.2: Substitution keeps types**
- **Substitution Lemma:** if `Γ′, x : σ, Γ″ ⊢ M : τ` and `Γ′ ⊢ N : σ`, then `Γ′, Γ″ ⊢ M[x := N] : τ`.
- The picture: an N whose badge matches x's badge fills every x-hole, and M's badge doesn't flicker.

**S8.3: Subject Reduction**
- **If `Γ ⊢ L : ρ` and `L ↠β L′`, then `Γ ⊢ L′ : ρ`.** Computing never changes the type.
- Everyday twin: `3 + 5 : nat` becomes `8 : nat`.
- Replay S6.3: `(λz : β. λu : γ. z)(yx) →β λu : γ. yx`, which still has type `γ → β`, no new derivation needed.
- **Proof of the key case**, in three beats:
  - Generation splits the redex's judgement into the function's judgement and the argument's.
  - Generation again opens up the λ.
  - The types are forced to match, and the Substitution Lemma finishes it.
  - VO: "The type of the input is exactly what the function expects, so the substitution is safe."

**S8.4: Strong Normalisation**
- **Every legal term is strongly normalising:** every reduction path ends.
- The picture: a gauge on the term, a positive measure that drops with every β step, so it can't fall forever.
  - Caption: *proof not shown; a classic is Tait (1967)*.
- **Not the same as fast:** the gauge falls, but nobody says how far it starts, so "finite" can still mean an enormous wait.
- **Programming note:** non-terminating programs are unavoidable in any sufficiently powerful language. Algol 60 is an early example of a well-structured high-level language with no termination guarantee.

---

## S9. The troubles, gone (~1.5 min) *[§2.12]*

The Trouble Card from S1 returns, and each line is struck through by a theorem.

**S9.1: No self-application**
- Suppose `Γ ⊢ MM : τ`. Generation gives `M : σ → τ` (the function) and `M : σ` (the argument). Uniqueness of Types forces `σ → τ ≡ σ`, which is impossible. The first line is struck.

**S9.2: Every computation ends**
- Strong Normalisation, directly: normal forms always exist. Ω can't even be written down with types. The second line is struck.

**S9.3: Not every function has a fixed point**
- Take `F : σ → τ` with `σ ≢ τ`, and suppose `FM =β M`.
  - M must have type σ, so FM has type τ.
  - Church–Rosser gives a common reduct N of FM and M.
  - Subject Reduction, used twice, gives `N : τ` and `N : σ`.
  - Uniqueness of Types makes that a contradiction.
- The fixed-point construction from S1 fails anyway: it is built from `xx`. The third line is struck.
  - VO: "All three problems, gone. And everything good about the untyped calculus (unique outcomes, clean substitution) carries over."

---

## S10. The price, and the wider world (~1.75 min) *[§2.13–2.14]*

**S10.1: Too weak**
- Numbers in λ→: **Church numerals**, `n = λf : α → α. λx : α. f(…(fx)…)` with n f's, all of type `(α → α) → α → α`.
- Addition ✓ and multiplication ✓, then the list stops: the functions you can define this way are only polynomial-like (Schwichtenberg, 1976).
- A small red tag, *too weak to express all computable functions*, takes the empty slot on the Trouble Card.
  - VO: "Simple types fix everything, and in doing so they take away too much. You can add and multiply, and that's about it."

**S10.2: Buying power back**
- **PCF** (Plotkin, 1977) adds a fixed-point constant `Y_σ : (σ → σ) → σ` for every type, with `Y_σ f → f(Y_σ f)`.
  - It is Turing-complete again, and non-termination returns with it.
  - It is a classic model of functional programming, and of evaluation strategies: *call-by-value* (reduce the argument first) vs *call-by-name* (contract the redex first).

**S10.3: Curry-style in your compiler**
- Programmers don't want to write types, so compilers infer them.
  - **Principal types:** the most general type, of which every other is an instance. Recall the S3.2 scheme.
  - The algorithm was found independently by Hindley (1969), Curry (1969) and Milner (1978).
  - Wand (1987) recasts it as solving equations between types, using Robinson's unification (1965).
- A one-line demo: `λx. x` gets `α → α`. Every other type it can have is a substitution instance.

**S10.4: Where it came from**
- A short timeline:
  - Russell's *ramified theory of types* (early 1900s), the first type theory, for the foundations of mathematics.
  - Church's simply typed λ-calculus (1940), Russell's idea simplified and written in λ-notation. It defines the language of higher-order logic.
  - Normalisation proofs: Turing (weak, 1940s, written up by Gandy in 1980), Sanchis (strong, 1967), Tait (1967).
- **Mini ID card** (~15 s):
  - **Name:** simply typed λ-calculus, λ→
  - **Introduced:** Alonzo Church, 1940
  - **Ancestor:** Russell's theory of types
  - **Key facts:** unique types, types preserved by computation, every computation ends
  - **Weakness:** can't express most computable functions
- **Further reading:** Hindley (1997) for logic, Pierce (2002) for programming.

---

## S11. Outro (~40 s)
- The Three Pieces and Three Rules sit together under the lilac sieve. The Trouble Card shows three lines struck and one small *too weak* tag.
  - VO: "One arrow and three rules: a variable is what the context says, an application must fit, and an abstraction moves a declaration into the lambda. Everything that passes computes to an answer, and every type that has a term is a theorem that has a proof."
- The *too weak* tag pulses. Faint, richer types sketch in behind the sieve: types with parameters (`∀α. α → α`), and types that mention terms.
  - VO: "To do real mathematics we need richer types, without letting the old troubles back in. That's where type theory goes next."
- Final card: title and subtitle.

---

## Appendix A: Facts to confirm before building
- [ ] **Page numbers.** Chapter 2 is book pp. 33–68 (PDF pp. 62–97 of the copy in this repo). It is never cited on screen.
- [ ] **Typos in the source, not to copy:**
  - The shortened flag derivation in §2.5 drops the final `z`, printing `λy : α → β. λz : α. y`. The correct term is `…λz : α. yz`.
  - The proof of the Free Variables Lemma writes `FV(MN) ∈ dom(Γ)`; it should be `⊆`.
  - The text extraction shows the turnstile as `⊣`; it is `⊢`.
- [ ] **The square-root aside in §2.1** (no square root on the integers, because "both i and −i could serve") is shaky. It is **not used**: S1.3 uses only `square` on ℕ vs ℚ.
- [ ] **Schwichtenberg's result.** The source says "generalised polynomials"; the literature usually says *extended polynomials* (polynomials plus a test for zero). The VO says "add and multiply, and that's about it" and the caption says "polynomial-like". Confirm before naming the class exactly.
- [ ] **Church numerals' type.** Say "can be encoded as terms of type `(α → α) → α → α`", not "are exactly the closed terms of that type": `λf : α → α. f` also has that type.
- [ ] **Russell's date.** The source gives none. Use "early 1900s" (the theory of types is in Russell 1908 and *Principia Mathematica*, 1910–13). Check before putting a year on screen.
- [ ] **The Strong Normalisation "gauge".** The source describes a decreasing positive measure. That picture fits the standard weak-normalisation argument better than Tait's proof. Keep the visual as an *intuition* and caption it *proof not shown*.
- [ ] **Exercise-derived material** (which terms can be typed, the types of K, S and the numerals, composition three ways, the term-finding pause) gets **no source label** on screen. Every answer has been checked by hand; see Running examples.
- [ ] **The "familiar term, typed" example** (S8.1) is not in the chapter: it types the two-redex term from S1.1. Its typing has been checked: `v : α, z : α → β ⊢ (λx : α. (λy : α → β. yx)z)v : β`.
- [ ] **Algol 60** is named only as an early high-level language without guaranteed termination. Keep it to that.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| `λ→` | "lambda arrow" |
| `σ → τ` | "sigma to tau" |
| `M : σ` | "M has type sigma" (or "M of type sigma") |
| `Γ ⊢ M : σ` | "in context gamma, M has type sigma" |
| `λx : σ. M` | "lambda x of type sigma, M" |
| Γ, σ, τ, ρ | "gamma", "sigma", "tau", "rho" |
| premiss | "PREM-iss" |
| (var), (appl), (abst) | "the variable rule", "the application rule", "the abstraction rule" |
| modus ponens | "MOH-dus POH-nenz" |
| Church–Rosser | "church ROSS-er" |
| Schwichtenberg | "SHVIKH-ten-berg" |
| Sanchis | "SAN-chis" *(confirm)* |
| Tait, Gandy, Plotkin, Milner | as written |
| PCF | "P C F" |
| ramified | "RAM-if-ide" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next/previous chapter", "exercise" or "figure".
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
only-what-fits/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse from the existing draw kit:** `term()` with binding wires (extended to parse `λx : σ.` annotations, with the type set in lilac), `tree()`, the redex glow, the diamond, the snake.
- **New draw-kit pieces:**
  - type badge, with a socket for arrow types and shape glyphs for α β γ δ
  - context shelf with movable tags
  - rule card (premisses / bar / conclusion)
  - derivation tree layout
  - flag-notation block (flags, poles, numbered lines, margin notes)
  - judgement template with `?` slots
  - Three Readings columns
  - Trouble Card with strike-through
  - Droste "box in a box" for `σ → τ ≡ σ`
  - gauge for Strong Normalisation
- Voice: Clyde on `eleven_v4` for the final render. Reuse the existing SFX set; a "click/fit" for a successful plug and a "jam" for a mismatch may be worth generating.

## Appendix D: Open decisions
- **Title.** "Only What Fits" is the working title. Alternatives: "One Arrow, Three Rules", "Types That Always Finish", "Every Term in Its Place".
- **Length of the recap (S1).** At 1.5 min it makes the video standalone. If this will always be watched after an untyped-λ video, it could shrink to ~30 s. The rule against callbacks still holds either way.
- **Depth of S7.** Thinning/Condensing/Permutation and the Subterm Lemma are the least visual beats (~1 min). They could compress to one card, "junk doesn't matter; subterms of legal terms are legal", bringing the video to ~19 min.
- **Proof beats.** There are three short proofs (Free Variables by induction, Subject Reduction's key case, and no fixed points). Keep all three, or keep only the fixed-point one, which pays off the Trouble Card?
- **Pause-and-try beats.** There is one now (term finding, S6.5). Possible additions: "which of `xyy`, `xyx`, `x(yx)` can be typed?" in S2.4, or "type `S`" in S6.
- **Source credit.** The rule is not to mention the source on screen. Is a single end-credit line naming the source text wanted, or nothing at all? The default is nothing.
