# Types From Terms
### The system λP: types that depend on values, and proofs that are programs
*An explainer for Chapter 5, "Types dependent on terms", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 103–122*

An animated reveal.js explainer with ElevenLabs voiceover, in a simplified Polylog style.
- **It is standalone.** It makes no callbacks to other videos. Everything it needs is introduced on screen, including a short recap of simple types, ∗ and □ (S1, S4).
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 5.x" or "Figure 5.x". Section tags like *[§5.3]* in this outline are production notes only. Citations to *other* works (Howard 1980, de Bruijn's Automath, Martin-Löf 1980, Harper et al. 1987, …) are fine.
- **Short pauses between frames**, as in the last deck: about 0.6 s of air after each frame's narration (see Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~18 min by section estimates (12 sections, ~36 storyboard frames); narration usually comes in a little shorter |
| **Assumed audience** | Programmers who have used generic types such as `List<T>`, and who remember a little school logic ("for all", "implies"). No formal-methods background is assumed, and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | Let a type take a *value* as input and you get families of types: `V n`, the vectors of length n; `P n`, the proposition "n is prime". A function can then return a type that depends on its argument: `zeros : Πn : nat. V n`, where `zeros 3 : V 3`. That is the Π-type, the arrow grown up. And once propositions are types, something remarkable happens: **a proof is a term, proving is programming, and checking a proof is type checking.** Implication is the function arrow, "for all" is Π, and the logic's rules for using and proving them are exactly the type system's (appl) and (abst). |
| **One-line answer** | λP adds types depending on terms (`λn : nat. V n : nat → ∗`) and dependent products `Πx : A. B` (`A → B` when x does not occur in B). Its rules are (sort), (var), (weak) and (conv) as before, plus (form), (appl) and (abst) rewritten for Π: (form)'s input type must be a type (`A : ∗`), and (appl) substitutes the argument into the result type, `MN : B[x := N]`. Under propositions-as-types, λP codes minimal predicate logic: `⇒` is `→`, `∀` is `Π`. |

**Terminology (say each once, when it first appears):**
- **∗ ("star"):** the type of all types. `nat : ∗` reads "nat is a type".
- **Family of types / indexed type:** one type for each value, such as `V 0, V 1, V 2, …`. Written as a function from values to types: `λn : nat. V n`.
- **Type depending on a term:** a type built by abstracting over a value, the dependency this video adds.
- **Kind:** the type of a family. `nat → ∗` is "a type for each number".
- **□ ("box"):** the type of all kinds. `∗ : □`, `nat → ∗ : □`.
- **Sort:** `∗` or `□`. The letter `s` always stands for one of the two.
- **Π-type / dependent product:** `Πn : nat. V n`, the type of functions whose output type depends on the input value. Read it "for every n in nat, V n".
- **Predicate:** a function from values to propositions, such as "is prime". This is the P in **λP** ("lambda P").
- **PAT:** propositions as types, and proofs as terms.
- **Proof object:** a term that inhabits a proposition, and so proves it.
- **Inhabited:** a type is inhabited if some term has that type.
- **Minimal predicate logic:** logic with only "implies" (⇒) and "for all" (∀).
- **Natural deduction:** the usual way of writing logical proofs, with rules for using (elimination) and proving (introduction) each connective.
- **Shortened derivation:** a derivation that leaves out the routine checks that something is a well-formed type.
- **Notation:** use the standard notation on screen (`Πx : A. B`, `Γ ⊢ A : B`, `B[x := N]`, `→β`), always with a plain-English subtitle the first time. The turnstile is `⊢`.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms, types and kinds are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** terms (level 1), including numbers like `3`, and the (var) rule
  - 🟦 **Blue:** the term-level λ binder `λx : A.` and the (abst) rule
  - 🟧 **Amber:** application, the (appl) rule, and goals still owed (`?`)
  - 🟪 **Lilac:** **types and propositions** (level 2): every type badge, every `: A`, every proposition card
  - 🪸 **Coral (new):** **types depending on terms**: the `Π` binder, the wire from a term variable into the type that mentions it, a value flowing into a family, and the substitution `B[x := N]`
  - 🌸 **Rose:** kinds and □ (levels 3 and 4), and the Sort Dial `s`
  - 🟨 **Parchment (new):** traditional logic, written the usual way (`∀x∈S`, `⇒`, natural-deduction rules), on the left side of the Mirror and the Dictionary
  - 🩶 **Slate panel:** the context Γ, a shelf of declarations, flag poles
  - 🟩 **Green:** derivable, ✓, a lit Inhabitant Lamp (proved)
  - 🟥 **Red:** not derivable, ill-formed, no inhabitant
- **Binding wires carry over:** each binder gets its own pastel hue, with thin arcs to the variables it binds. A `Π` or `λ` over a term variable that reaches *into a type* gets a coral wire, so the dependency is visible.
- **Motion rules:**
  - One new idea per beat.
  - Expressions morph in place; never cut.
  - Every rule is shown next to a worked instance.
  - Never more than ~3 lines of formal definition on screen at once.

### Recurring motifs
1. **The Dependency Grid.** A 2×2 grid: rows *terms* / *types*, columns *depending on terms* / *depending on types*.
   - S1 lights **terms depending on terms** (simple types).
   - S2 lights **types depending on terms** (λP), the cell directly below, in coral.
   - The two other cells, *terms depending on types* and *types depending on types*, get faint captions ("polymorphism", "type constructors": separate extensions) and stay unlit. They return only in the outro. Name no other video.
2. **The Family Machine.** A machine whose hopper takes a *value*. The hopper is labelled with a type in lilac (`nat`), the chute with `∗` in rose.
   - Feeding it a grey number card is β-reduction from a term into a type. The card drops in, coral wires carry it into every `n`, and a type card rolls out: `3` in, `V 3` out.
   - Fed `0, 1, 2` in a row, its outputs fan out side by side: the family.
3. **The Dependent Plug.** A function drawn as a plug with an input socket and an output socket.
   - An arrow type `A → B` has a fixed output socket.
   - A Π-type `Πn : nat. V n` has an output socket whose label is wired (coral) to the input: plug in `3` and the output relabels to `V 3`; plug in `5` and it reads `V 5`.
4. **The Level Tower.** Four floors: 1 terms (and proofs), 2 types (and propositions), 3 kinds, 4 □. `A : B` is an arrow up one floor.
5. **The Sort Dial.** A small rose dial on a rule card that clicks between `∗` and `□`. On (form) the dial sits on the *second* premiss only; the first premiss is pinned at `∗`.
6. **The Rule Wall.** Seven rule cards: (sort), (var), (weak), (conv) carried over unchanged; (form), (appl), (abst) rewritten for Π, each with a coral Π badge.
7. **The Inhabitant Lamp.** A proposition card with a small lamp. Plug a proof object into it and the lamp lights green: proved. When no inhabitant exists, the lamp stays dark and the card carries a red ✗.
8. **The Mirror.** A natural-deduction rule (parchment) on the left, the λP rule on the right, with thin lines joining matching parts: `∀` ↔ `Π`, `P(N)` ↔ `B[x := N]`, the flag ↔ the context. Parts with no partner (the proof objects, the second premiss of (abst)) glow on their own side.
9. **The Dictionary.** Two columns, *logic* (parchment) and *λP* (lilac), filling in row by row through S6–S7. At the end it holds nine rows (see Running examples).
10. **Flags, forwards and backwards.** The slate shelf and flag notation from the last decks. In S8 a derivation is built *backwards*: an amber `?` goal at the bottom, flags raised by (abst) above it, until the `?` is filled in.

### Running examples (from the chapter and its exercises; checked by hand)
- **Families of types** (the source treats `S n`, `V n`, `P n` informally; on screen, declare `S, V, P : nat → ∗` on the shelf):
  - `S n` = the multiples of n, `{0, n, 2n, …}`. `λn : nat. S n : nat → ∗`.
    - `0 ↦ {0}`, `1 ↦ nat` (all naturals), `2 ↦ {0, 2, 4, …}` (the evens).
    - `(λn : nat. S n) 3 →β S 3`.
  - `V n` = the vectors (sequences) of n numbers. `λn : nat. V n : nat → ∗`.
  - `P n` = the proposition "n is prime". `λn : nat. P n : nat → ∗`. `3 ↦` "3 is prime" (true), `4 ↦` "4 is prime" (false). `(λn : nat. P n) 3 →β P 3`.
- **Π-types, our programming examples** (not from the source; context `nat : ∗, V : nat → ∗, zeros : Πn : nat. V n`):
  - `zeros 3 : V 3`, `zeros 5 : V 5`, each by (appl) with `B[n := N]`.
  - `nat → V n` cannot say this: the `n` in the output would be unbound.
- **Π versus the arrow:** `A → B` is `Πx : A. B` when x does not occur in B.
  - `λn : nat. f (f n) : Πn : nat. nat` (= `nat → nat`), with `f : nat → nat`. Here s ≡ ∗: `Πn : nat. nat : ∗`.
  - `λn : nat. S n : Πn : nat. ∗` (= `nat → ∗`). Here s ≡ □: `Πn : nat. ∗ : □`.
- **The name "product"** (Martin-Löf): if A had just two elements a₁ and a₂, `Πx : A. B` would be the pairs `B[x := a₁] × B[x := a₂]`, one output per input.
- **No machines on types:** `∗ → ∗` is not a kind in λP. (form) wants its input type to be a type (`A : ∗`), and `∗` is not a type: `∗ : ∗` is never derivable. *(Checked by hand. Don't quote the related exercise, whose wording is ambiguous: see Appendix A.)*
- **The first derivation (1)–(18)**, flags as indented blocks:
  1. `∗ : □` (sort)
  - flag `A : ∗`
  2. `A : ∗` (var) on (1)
  3. `∗ : □` (weak) on (1) and (1)
  - flag `x : A`
  4. `∗ : □` (weak) on (3) and (2)
  5. `A → ∗ : □` (form) on (2) and (4). *A kind that depends on a term: unabbreviated, `Πx : A. ∗`. Different floors on each side of the arrow, which λω never allowed.*
  - flag `P : A → ∗`
  6. `P : A → ∗` (var) on (5)
  7. `A : ∗` (weak) on (2) and (5)
  8. `∗ : □` (weak) on (3) and (5)
  - flag `x : A`
  9. `x : A` (var) on (7)
  10. `P : A → ∗` (weak) on (6) and (7)
  11. `P x : ∗` (appl) on (10) and (9)
  12. `Πx : A. P x : ∗` (form) on (7) and (11). *A real dependent type: x occurs in the body.*
  - flags `x : A`, `y : P x`
  13. `P x : ∗` (weak) on (11) and (11)
  14. `P x → P x : ∗` (form) on (11) and (13)
  15. `Πx : A. P x → P x : ∗` (form) on (7) and (14)
  16. `y : P x` (var) on (11)
  17. `λy : P x. y : P x → P x` (abst) on (16) and (14)
  18. `λx : A. λy : P x. y : Πx : A. P x → P x` (abst) on (17) and (15)
- **The Sort Dial on that derivation:** s ≡ □ in (2), (3) and (5)–(8); s ≡ ∗ in (4), (9), (10) and (12)–(18).
- **Shortened:** flags `A : ∗`, `P : A → ∗`, `x : A`; (11) `P x : ∗` (appl); flag `y : P x`; (16) (var); (17) (abst) on (16); (18) (abst) on (17). Four numbered lines in place of eighteen (plus the flags).
- **One judgement, three questions** (line 18, context `A : ∗, P : A → ∗`): is `λx : A. λy : P x. y` well typed? Does it have type `Πx : A. P x → P x`? Is there *any* term of that type?
- **Reading it as logic:**
  - (12): if A is a set and P a predicate on it, `∀x∈A P(x)` is a proposition.
  - (15): `∀x∈A (P(x) ⇒ P(x))` is a proposition.
  - (18): and `λx : A. λy : P x. y` proves it. A tautology.
  - But `∀x∈A P(x)` itself has no inhabitant: it is not a tautology.
- **The Dictionary (nine rows):**

  | logic | λP |
  |---|---|
  | S is a set | `S : ∗` |
  | A is a proposition | `A : ∗` |
  | a ∈ S | `a : S` |
  | p proves A | `p : A` |
  | P is a predicate on S | `P : S → ∗` |
  | A ⇒ B | `A → B` (= `Πx : A. B`) |
  | ∀x∈S P(x) | `Πx : S. P x` |
  | (⇒-elim), (∀-elim) | (appl) |
  | (⇒-intro), (∀-intro) | (abst) |
- **Pause-and-try 1, modus ponens** (exercise-derived; checked): prove `A ⇒ ((A ⇒ B) ⇒ B)`. Answer: `λx : A. λf : A → B. f x : A → (A → B) → B`. Using an implication is applying a function.
- **Chaining implications is composition** (exercise-derived; checked): `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))` is proved by `λf : A → B. λg : B → C. λa : A. g (f a)`.
- **The theorem** (§5.5): with S a set and Q a two-place predicate, `∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)`.
  - Natural deduction: (a) assume `∀x∈S ∀y∈S Q(x, y)`; (b) let `u ∈ S`; (1) `∀y∈S Q(u, y)` (∀-elim) on (a), (b); (2) `Q(u, u)` (∀-elim) on (1), (b); (3) `∀u∈S Q(u, u)` (∀-intro) on (2); (4) the implication, (⇒-intro) on (3).
  - Curried: `Q : S → S → ∗`; `Q a b` means `(Q a) b`.
  - Goal, in context `S : ∗, Q : S → S → ∗`: `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`. *(Parenthesise the premiss on screen; see Appendix A.)*
  - Backwards: (abst) raises flag `z : Πx : S. Πy : S. Q x y`; (abst) raises flag `u : S`; goal `? : Q u u`.
  - Forwards: (1) `z u : Πy : S. Q u y` (appl) on z and u; (2) `z u u : Q u u` (appl) on (1) and u; (3) `λu : S. z u u : Πu : S. Q u u` (abst); (4) `λz : (Πx : S. Πy : S. Q x y). λu : S. z u u : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u` (abst).
  - Lines (1)–(4) match the natural-deduction lines one for one.
- **Pause-and-try 2** (exercise-derived; checked): in context `S : ∗, P, Q : S → ∗`, prove `∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))`. Answer: `λf : (Πx : S. P x → Q x). λg : (Πy : S. P y). λz : S. f z (g z)`. Check: `f z : P z → Q z`, `g z : P z`, so `f z (g z) : Q z`.

---

## S0. Cold open (~50 s)

**S0.1: A type that mentions a number**
- A card reads `V 3`, the type of vectors of exactly three numbers. `⟨4, 1, 7⟩` drops in and fits; `⟨4, 1⟩` bounces off red.
  - VO: "Here's a type with a number inside it: vectors of length three. Change the three, and you get a different type. A type that depends on a value."
- A second card: `P 3`, "3 is prime". A small lamp beside it.
  - VO: "And here's a stranger one. A type that *is* a statement: three is prime. What would a value of this type be? A proof."

**S0.2: The promise**
- The Dependency Grid: *terms depending on terms* lit, then *types depending on terms* lights directly below it, in coral.
  - VO: "Let types depend on terms, and two things happen. Types become families: one type for every value. And logic moves into the type system: a statement is a type, a proof is a program, and checking a proof is just type checking."

---

## S1. Simple types in ninety seconds (~1.5 min) *[recap; needed because the video is standalone]*

**S1.1: Terms, types, judgements**
- Types: `nat`, `α`, `α → β`. Terms: variables, applications `MN`, and functions `λx : A. M`, where every binder carries its type.
- A judgement `Γ ⊢ M : A`: *in context Γ, term M has type A*. The context is a shelf of declarations.
- And one more symbol: `∗`, the type of all types. `nat : ∗` reads "nat is a type".

**S1.2: Three rules, and flags**
- The Rule Wall's first three cards, each with a one-line instance:
  - **(var)** a variable has the type its declaration says.
  - **(appl)** if `M : A → B` and `N : A`, then `MN : B`. The plug test.
  - **(abst)** if `M : B` when `x : A`, then `λx : A. M : A → B`.
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside the lines that may use it.

**S1.3: Computing**
- β-reduction: `(λx : A. M) N →β M[x := N]`. The argument flows into every x along its wire.
- In simple types, a function's result type is fixed: `nat → nat` returns a `nat`, whatever you feed it. Dependency Grid: only *terms depending on terms*.
  - VO: "Hold on to that: the output type is fixed in advance. That's the part we're about to change."

---

## S2. Families of types (~1.5 min) *[§5.1]*

**S2.1: A type for every number**
- `S n`, the multiples of n. The Family Machine: feed `0`, get `{0}`; feed `1`, get `nat`; feed `2`, get the evens. The three outputs fan out.
- As a function: `λn : nat. S n`. It takes a term and returns a type. Its type is `nat → ∗`: a number in, a type out.
- Also called a **family of types**, or an **indexed type**.

**S2.2: Vectors**
- `λn : nat. V n : nat → ∗`, the vectors of length n.
  - VO: "Programmers know this one. A vector type that carries its length, so a function can promise to return exactly three things, or refuse an empty list before the program ever runs."

**S2.3: Statements about a number**
- `λn : nat. P n : nat → ∗`, where `P n` is "n is prime". Feed `3`: "3 is prime", true. Feed `4`: "4 is prime", false.
- A function from values to statements is what logic calls a **predicate**. That's the P in **λP**.

**S2.4: Feeding computes**
- `(λn : nat. S n) 3 →β S 3`; `(λn : nat. P n) 3 →β P 3`. β-reduction, from a term into a type: the coral wire carries the `3`.
- The Dependency Grid: *types depending on terms* lights, in coral.

---

## S3. Π: when the output type depends on the input (~1.75 min) *[§5.2]*

**S3.1: An arrow can't say it**
- `zeros`, a function that returns n zeros. `zeros 3 : V 3`, `zeros 5 : V 5`.
- Try to write its type as an arrow: `nat → V ?`. The `?` sits red: an arrow's output type is fixed, so it cannot mention the input.
- The Dependent Plug: plug in `3`, the output socket relabels `V 3`; plug in `5`, it relabels `V 5`.

**S3.2: The Π-type**
- `zeros : Πn : nat. V n`. Read: "for every n in nat, a V n". The coral wire runs from the `n` after Π into the `V n`.
- When the variable isn't used in the output, Π is just the arrow: `Πn : nat. nat` is `nat → nat`. So `A → B` from now on is shorthand for `Πx : A. B`.
  - VO: "Π is the arrow, grown up. The ordinary arrow is the special case where the output doesn't look at the input."
- Side note: the name **dependent product**. If the input type had just two values, a Π-type would be a pair: one output for each input (Martin-Löf).

**S3.3: Kinds that depend on terms**
- `nat → ∗` is really `Πn : nat. ∗`. Its type is a new symbol, **□** ("box"), the type of all kinds: `∗ : □`, `nat → ∗ : □`.
- The Level Tower, briefly: 1 terms, 2 types, 3 kinds, 4 □. A family `V : nat → ∗` sits on floor 2, its kind on floor 3.
- What λP does *not* have: `∗ → ∗`. A Π's input must be a type of values, never `∗` itself. Families take numbers, not types.
  - VO: "Families of types over values, yes. Machines that turn types into types, no. That's a different extension, and λP leaves it out."

---

## S4. The rules of λP (~1.75 min) *[§5.2]*

**S4.1: Four rules that don't change**
- The principle, in one line: nothing is a type (or a kind) until the rules derive it. Every declaration is checked before it goes on the shelf.
- **(sort)** `∅ ⊢ ∗ : □`. **(var)** from `Γ ⊢ A : s`, conclude `Γ, x : A ⊢ x : A`. **(weak)** add a declaration at the end, if its type is well formed. **(conv)** a type can be replaced by one it computes to (and back), if the new one is well formed.
- Each card gets a one-line instance; (var), (weak) and (conv) carry Sort Dials.

**S4.2: (form), rewritten for Π**
- **(form)**: from `Γ ⊢ A : ∗` and `Γ, x : A ⊢ B : s`, conclude `Γ ⊢ Πx : A. B : s`.
- Two changes, each highlighted:
  - The second premiss gets `x : A` on its shelf, because B may mention x.
  - The first premiss is pinned at `∗`: x is always a value. (Sort Dial on the second premiss only.)
- Dial on ∗: `Πn : nat. nat : ∗`, a function type. Dial on □: `Πn : nat. ∗ : □`, a kind of families.

**S4.3: (appl) and (abst)**
- **(appl)**: from `M : Πx : A. B` and `N : A`, conclude `MN : B[x := N]`. The output type gets the argument substituted in. Instance: `zeros 3 : V 3`, the coral wire carrying `3` into `V n`.
- **(abst)**: from `Γ, x : A ⊢ M : B` and `Γ ⊢ Πx : A. B : s`, conclude `Γ ⊢ λx : A. M : Πx : A. B`.
- The Rule Wall complete: seven cards, three with coral Π badges.
  - VO: "Seven rules, and only three of them changed. All three changes say the same thing: the output may depend on the input."

---

## S5. A first derivation (~1.75 min) *[§5.3]*

**S5.1: Building a predicate's kind**
- Flags `A : ∗`, then `x : A`. Lines (1)–(5), ending in (5) `A → ∗ : □`.
- The new thing: a term type on the left of the arrow and `∗` on the right. Different floors on each side, the kind of a predicate on A.

**S5.2: A predicate and a dependent type**
- Flag `P : A → ∗`: "let P be a predicate on A". Then flag `x : A`.
- (11) `P x : ∗`: P applied to x is a type, a statement about x.
- (12) `Πx : A. P x : ∗`, a real dependent type: x appears in the body.

**S5.3: An inhabitant**
- Flags `x : A`, `y : P x`. Lines (13)–(18), ending in (18) `λx : A. λy : P x. y : Πx : A. P x → P x`.
- The Sort Dial pulses on each line's rule: □ for the lines about kinds, ∗ for the rest.
- Shortened, eighteen numbered lines collapse to four: (11), (16), (17), (18), under the same flags.
  - VO: "Most of those lines only check that something is well formed. Skip them, and let a computer fill them back in."

**S5.4: One judgement, three questions**
- Line (18) answers three at once: Is this term well typed? Does it have this type? Is there *any* term of this type?
  - VO: "Hold on to that last question: is there a term of this type? It's about to turn into: is this statement true?"

---

## S6. Propositions as types (~1.5 min) *[§5.4 I–III]*

**S6.1: Sets and propositions are both types**
- A set is a type, its elements are terms: `nat : ∗`, `3 : nat`.
- A proposition is a type too: `A : ∗`. Its terms are its **proofs**: `p : A` means "p proves A". Such a p is a **proof object**.
- The Dictionary starts: four rows.

**S6.2: Inhabited means true**
- The Inhabitant Lamp: `P 3` with a proof plugged in, lit green. `P 4`, no term can exist, dark with a red ✗.
- Caption: *a proposition is true when it is inhabited, and false when it is not*.
  - VO: "Truth becomes a question about types. Is there a term of this type? If there is, the statement is true, and the term is its proof."

**S6.3: Predicates**
- `P : S → ∗`. For each `a : S`, `P a : ∗` is a proposition, and it holds for a exactly when it is inhabited.
- The Dictionary gains its fifth row.

---

## S7. Implication and "for all" (~2.25 min) *[§5.4 IV–V, Remark 5.4.3]*

**S7.1: Implication is the arrow**
- A chain of equivalences, one line at a time:
  - `A ⇒ B` is true
  - if A is true, B is true
  - if A is inhabited, B is inhabited
  - there is a function from proofs of A to proofs of B
  - `A → B` is inhabited
- So `A ⇒ B` is coded as `A → B`. A proof of an implication is a function that turns proofs into proofs.

**S7.2: Pause and try: modus ponens**
- Find a term of type `A → (A → B) → B`. Countdown ring, 3 s of silence.
- Reveal: `λx : A. λf : A → B. f x`. Using an implication is applying a function.
- Bonus line: chaining implications, `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))`, is proved by function composition: `λf. λg. λa. g (f a)`.

**S7.3: "For all" is Π**
- The same chain: `∀x∈S P(x)` is true ⟺ for each x, `P x` is inhabited ⟺ a function sending each x to a proof of `P x` ⟺ `Πx : S. P x` is inhabited.
- So `∀x∈S P(x)` is coded as `Πx : S. P x`. The coral wire is the "for each x".

**S7.4: The rules come for free**
- The Mirror, twice:
  - (∀-elim) "if P holds for all x in S, and N is in S, then P holds for N" ↔ (appl), with `P(N)` ↔ `B[x := N]`.
  - (∀-intro) "if P holds for an arbitrary x, it holds for all" ↔ (abst), with "let x ∈ S" ↔ the flag `x : A`.
- What only the type side has: explicit contexts and proof objects. What only (abst) has: the second premiss, the well-formedness check that logic takes for granted.
- (⇒-elim) and (⇒-intro) are the arrow special cases of the same two rules.
  - VO: "Logic's rules for using and proving 'implies' and 'for all' aren't added to the type system. They were already there: application, and abstraction."

**S7.5: Line (18), read again**
- (12) `∀x∈A P(x)` is a proposition. (15) `∀x∈A (P(x) ⇒ P(x))` is a proposition. (18) And `λx : A. λy : P x. y` proves it. Its lamp lights.
- `Πx : A. P x` alone stays dark: "P holds for everything" is not a tautology.
- The Dictionary completes its nine rows. Caption below it: *no "not", "and", "or" or "exists": just implication and for-all. This is minimal predicate logic.*

---

## S8. Proving a theorem, backwards (~2.25 min) *[§5.5]*

**S8.1: The theorem**
- "If Q holds for every pair, it holds for every pair of a thing with itself": `∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)`.
- Its natural-deduction proof, four lines in parchment, on the left half of the screen.

**S8.2: Coding it**
- A two-place predicate, curried: `Q : S → S → ∗`. `Q a b` means "feed Q an a, then a b".
- The goal, in context `S : ∗, Q : S → S → ∗`: `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`. The `?` in amber.

**S8.3: Work from the goal**
- It's an arrow, so (abst): raise flag `z : Πx : S. Πy : S. Q x y`. New goal: `? : Πu : S. Q u u`.
- It's a Π, so (abst) again: raise flag `u : S`. New goal: `? : Q u u`.
- Now forwards: `z u : Πy : S. Q u y` (the coral wire puts u in for x), then `z u u : Q u u`. The `?` fills in.
- Each λP line lights up next to its natural-deduction twin.

**S8.4: The proof object**
- The answer: `λz : (Πx : S. Πy : S. Q x y). λu : S. z u u`.
- It codes the whole proof: from the term alone the derivation can be rebuilt. And checking the proof means checking the type.
- One subtlety: computing a proof's type might give an expression that differs from the stated proposition. If the two are β-equal, (conv) makes it count.
  - VO: "This little term is the proof. Hand it to a type checker, and the type checker checks your mathematics."

---

## S9. Your turn (~1 min) *[exercise-derived; no source label]*

**S9.1: Pause and try**
- `∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))`. Its λP goal, with flags `f` and `g` and `z` already raised by (abst). Goal: `? : Q z`. Countdown ring, 3 s of silence.
- Reveal: `f z : P z → Q z`, `g z : P z`, so `f z (g z) : Q z`. The proof object: `λf. λg. λz. f z (g z)`.
  - VO: "Each assumption is a function. You prove the statement by plugging them together until the types line up."

---

## S10. The wider world (~1.25 min) *[§5.7]*

**S10.1: Where the idea came from**
- A short timeline:
  - Curry's "illative" logic: the first ideas of dependent types.
  - N.G. de Bruijn's **Automath** (from the late 1960s): the first system to use type theory to formalise mathematics.
  - W. Howard, 1968 (published 1980): propositions as types. Today: **Curry–Howard**, or **Curry–Howard–de Bruijn**.
  - Edinburgh LF (Harper, Honsell & Plotkin, 1987) and its successor Twelf: λP as a framework in which to define a logic.
  - P. Martin-Löf's intuitionistic type theory (1980): λP plus dependent pairs (Σ-types) and inductive types.

**S10.2: In real tools**
- Proof assistants built on these ideas: Coq (now Rocq), Agda, Nuprl.
- Vectors that carry their length are ordinary code in Agda and Idris.
  - VO: "Every one of them runs on the idea in this video. A proof is a term. Checking it is type checking."

**S10.3: Mini ID card** (~15 s)
- **Name:** λP, "types depending on terms"
- **New:** families of types, Π-types (the dependent product)
- **Rules:** seven; (form), (appl), (abst) rewritten for Π
- **Codes:** minimal predicate logic (⇒ as →, ∀ as Π)
- **Big idea:** propositions as types, proofs as terms

---

## S11. Outro (~40 s)
- The Dependency Grid, the Rule Wall, and the Dictionary.
  - VO: "Let types depend on terms, and you get families of types, and functions whose output type depends on their input. Read those types as statements, and their terms are proofs. 'Implies' is the arrow, 'for all' is Π, and the rules of logic are application and abstraction."
- The Dictionary's missing rows flicker in red: `¬`, `∧`, `∨`, `∃`. Then the grid: *terms on terms* and *types on terms* lit; the other two cells ("polymorphism", "type constructors") glow faintly, and a dashed outline goes round the whole grid.
  - VO: "But this logic has no 'not', no 'and', no 'or', no 'exists'. To get them, we need more: the extensions have to be combined."
  - The tease goes only as far as the material itself does (λP lacks ¬ ∧ ∨ ∃; combining systems supplies them). It names no later video and asks no question the material doesn't raise.
- Final card: title and subtitle.

---

## Appendix A: Facts to confirm before building
- [ ] **Page numbers.** Chapter 5 is book pp. 103–122 (PDF pp. 132–151 of the copy in this repo). It is never cited on screen.
- [ ] **Source quirks, not to copy:**
  - The text extraction shows the turnstile as `⊣`; it is `⊢`.
  - The source's derivation line numbers (1)–(18), (a)–(e) can be used on screen as plain labels, since they don't point at the source.
- [ ] **The theorem's type needs parentheses.** The source writes `Πx : S.Πy : S.Qxy → Πu : S.Quu`, meaning `(Πx : S. Πy : S. Q x y) → Πu : S. Q u u`. Without parentheses the Π would scope over the arrow. Always parenthesise the premiss on screen.
- [ ] **`S n`, `V n`, `P n` are informal in the source** (sets and propositions indexed by n). In λP they would be declared, e.g. `V : nat → ∗` on the shelf. Show the shelf whenever they are used in a judgement.
- [ ] **`zeros` and the vector `head` remark are ours**, not the source's. λP has no recursion, so `zeros` cannot be *defined* in λP; it is *declared* (`zeros : Πn : nat. V n` on the shelf). Don't claim λP can define it.
- [ ] **"∗ → ∗ is not a kind in λP."** Our claim, checked by hand: (form)'s first premiss needs `Γ ⊢ ∗ : ∗`, which no rule gives. The related exercise says "∗ is the only legal kind in λP", which conflicts with `A → ∗ : □` (5) unless "kind" means a kind built from ∗ alone. Don't quote it.
- [ ] **"Inhabited means true."** The source's wording. Strictly this is "provable": in the empty context there is no proof of an arbitrary `A : ∗`. The screen says "true" with the caption "a proposition is true when it is inhabited". That matches the source and is fine for the audience.
- [ ] **Howard's paper.** Written 1968, published 1980 (in the Curry Festschrift). Show "Howard, 1968 (published 1980)".
- [ ] **Automath dates.** The source says Automath was developed "in the early 1970s" and that de Bruijn invented its interpretation "in the late 1960s". Say "from the late 1960s"; de Bruijn's first Automath language dates from 1967–68 (AUT-68). Confirm before narrating a year.
- [ ] **Edinburgh LF**: Harper, Honsell & Plotkin, 1987 (LICS), journal version 1993. Twelf is its successor.
- [ ] **Σ-types**: the source calls them "dependent products" by a slip. They are dependent *pairs* (dependent sums). Say "dependent pairs".
- [ ] **Coq is now Rocq.** Coq was renamed the Rocq Prover in 2025. Show "Coq (now Rocq)". Confirm the rename before rendering.
- [ ] **Vectors in real languages.** Agda's standard library has `Vec A n`; Idris has `Vect n a`. Name only these two on screen.
- [ ] **Exercise-derived material** (modus ponens, composition, the pause-and-try in S9, "no ∗ → ∗") gets **no source label** on screen. Every answer has been checked by hand; see Running examples.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| `λP` | "lambda P" |
| `Π` | "pi" |
| `Πn : nat. V n` | "for every n in nat, V of n" |
| `∗` | "star" (`A : ∗` = "A is a type") |
| `□` | "box" |
| `nat → ∗` | "nat to star" |
| `B[x := N]` | "B, with N in place of x" |
| `P x` | "P of x" |
| `⇒` | "implies" |
| `∀x∈S` | "for all x in S" |
| `Γ ⊢ A : B` | "in context gamma, A has type B" |
| (sort), (var), (weak), (form), (appl), (abst), (conv) | "the sort rule", "the variable rule", "weakening", "the formation rule", "application", "abstraction", "conversion" |
| de Bruijn | "duh BROWN" |
| Martin-Löf | "MAR-tin LUHF" |
| Automath | "AW-toe-math" |
| Rocq | "rock" |
| Agda | "AHG-da" |
| Idris | "ID-ris" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next/previous chapter", "exercise" or "figure".
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
types-from-terms/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags, <gap 3> for pauses
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs (with <gap N> silence splicing), sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse from the last deck's kit:** `term()` with binding and type wires, type badges and plugs, the context shelf, rule cards with Sort Dials, derivation trees, flag blocks, the Dependency Grid, the Level Tower, the Type Machine (as the base of the Family Machine), the checklist, the ID card, the countdown ring.
- **Kit changes and new pieces:**
  - coral colour for types depending on terms, so `term()` can colour a Π binder and a term-to-type wire
  - parchment colour and a logic-text style for natural-deduction lines (`∀x∈S`, `⇒`)
  - the Family Machine (a hopper labelled with a type, grey value cards, a fan of outputs)
  - the Dependent Plug (an output socket whose label rewrites with the input)
  - the Inhabitant Lamp (lit / dark / ✗)
  - the Mirror (two rules side by side, with joining lines)
  - the Dictionary (a two-column table that fills row by row)
  - backwards flag derivations: an amber `?` goal that flags stack above, then fills
  - flag derivations up to ~18 lines (S5): check they fit at the usual type size, or split them across S5.1–S5.3
- **Voice:** Clyde on `eleven_v4` for the final render. Use `eleven_v3` for test narration. Reuse the existing SFX set.
- **Pacing:** keep the short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).
- **Pause-and-try beats (S7.2, S9.1)** use the `<gap 3>` marker in the narration: tts.mjs splices 3 s of real silence into the MP3, and the scene runs a countdown ring through it.

## Appendix D: Decisions
Settled (2026-12-04):
- **The first derivation (S5): shown in full.** All 18 lines and 5 flags, across three frames (F17–F19), then the shortened version (F20).
- **Programming examples: kept.** `zeros` and length-indexed vectors stay. They're declared on the shelf, since λP can't define them.
- **The outro's tease: limited to what the material says.** λP has no ¬, ∧, ∨ or ∃, and getting them takes combining the extensions. No "all four at once?" question, and no named later video.

Still open:
- **Title.** "Types From Terms" is the working title, a pair with the last video's title. Alternatives: "Proofs Are Programs", "Types That Depend", "For Every n".
- **The logic background.** The outline assumes the audience half-remembers "for all" and "implies", and teaches natural deduction only as far as the Mirror needs. If the audience is weaker on logic, add ~30 s to S7.4 on what an elimination and an introduction rule are.
- **Source credit.** The rule is not to mention the source on screen. The default is no credit line at all.
