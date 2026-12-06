# For Every Type
### The second-order typed lambda calculus: functions that take types as inputs
*An explainer for Chapter 3, "Second order typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 69–84*

An animated reveal.js explainer with ElevenLabs voiceover, in a simplified Polylog style.
- **It is standalone.** It makes no callbacks to other videos. Everything it needs is introduced on screen, including a short recap of simple types (S1).
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 3.x" or "Figure 3.x". Section tags like *[§3.4]* in this outline are production notes only. Citations to *other* works (Girard 1972, Reynolds 1974, …) are fine.
- **Shorter pauses between frames than the last decks** (see Appendix C, *Pacing*): about 0.6 s of air after each frame's narration, not ~2.7 s.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~18 min by section estimates (13 sections, ~34 storyboard frames); narration usually comes in shorter, ~15 min |
| **Assumed audience** | Programmers who are comfortable with functions and have met generics or type parameters in some language. No logic or formal-methods background is assumed, and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | With simple types, every function is stuck at one type: there is an identity on numbers and another on booleans, but no single identity function. Let terms take *types* as inputs (`λα : ∗.`) and that one function exists. Its type needs a new binder, `Π`, "for every type α". Two new rules and a formation rule are enough, all the good properties of simple types survive, and the system becomes vastly more expressive: numbers, booleans and data structures can be built from types alone. The price is that types can no longer be inferred automatically. |
| **One-line answer** | λ2 adds second-order abstraction `λα : ∗. M` and application `M B` (B a type), with `(λα : ∗. M)B →β M[α := B]`. Such terms have Π-types: `λα : ∗. λx : α. x : Πα : ∗. α → α`. The rules are (var), (appl), (abst), plus **(form)**, **(appl2)** and **(abst2)**. Contexts declare type variables (`α : ∗`) before using them. Uniqueness of Types, Subject Reduction and Strong Normalisation all still hold. |

**Terminology (say each once, when it first appears):**
- **∗ ("star"):** the type of all types. `α : ∗` reads "α is a type".
- **First-order dependency:** a term depending on a term (`λx : σ. M` depends on `x`). **Second-order dependency:** a term depending on a type (`λα : ∗. M` depends on `α`).
- **Second-order abstraction / application:** `λα : ∗. M` and `M B`, where `B` is a type. Also called type-abstraction and type-application.
- **Polymorphic:** a function that works uniformly at every type, such as the **polymorphic identity** `λα : ∗. λx : α. x`.
- **Π-type:** `Πα : ∗. A`, "for every type α, an A". The type of a function from types to terms. Pronounced "pi".
- **λ2:** "lambda two", the name of the system. Also known as **System F** (Girard's name).
- **λ2-context:** a context in which every variable, term or type, is declared before it is used.
- **Inhabitant:** a term of a given type. A closed inhabitant uses no free variables.
- **Parametric:** a polymorphic function that treats the type as a black box and cannot inspect it.
- **Notation:** use the standard notation on screen (`λα : ∗. M`, `Πα : ∗. A`, `Γ ⊢ M : A`, `A[α := B]`, `→β`, `↠β`), always with a plain-English subtitle the first time. The turnstile is `⊢`. On screen, `Π` is always subtitled "for every" the first few times.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms and types are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** ordinary maths, term variables, and the (var) rule
  - 🟦 **Blue:** first-order abstraction (the `λx : σ.` binder) and the (abst) rule
  - 🟧 **Amber:** application, the (appl) rule, and the redex glow
  - 🟪 **Lilac:** **types**: every type badge, every `: σ`, every arrow type
  - 🩵 **Teal (new):** **second order**: the `λα : ∗.` binder, the `Π` binder, `∗` itself, type arguments being passed in, and the three new rules (form), (appl2), (abst2)
  - 🩶 **Slate panel:** the context Γ, a shelf of declarations
  - 🟨 **Gold:** logic readings (⊥, "for every proposition")
  - 🟩 **Green:** legal, ✓, and properties that carry over
  - 🟥 **Red:** a type mismatch, an illegal context, and the cost (undecidable inference)
- **Binding wires carry over:** each binder gets its own pastel hue, with thin arcs to its bound occurrences. Type variables bound by `λα : ∗.` or `Π` get wires too, running into the *types* of the term. That is the visual point of λ2: wires from a type binder land inside type annotations.
- **Motion rules:**
  - One new idea per beat.
  - Terms and judgements morph in place; never cut.
  - Every rule is shown next to a worked instance.
  - Never more than ~3 lines of formal definition on screen at once.

### Recurring motifs
1. **The Dependency Grid.** A 2×2 grid: rows *terms* / *types*, columns *depending on terms* / *depending on types*.
   - S1 lights one cell: **terms depending on terms** (λ→).
   - S2 lights a second: **terms depending on types** (λ2).
   - The other two cells (*types depending on types*, *types depending on terms*) stay faint with a `?` until the outro, where they glow softly as what lies beyond. Name no later video.
2. **The Type Slot.** A polymorphic term is drawn as a card with a teal star-shaped **type slot** on its top edge.
   - Second-order application drops a lilac type card (`nat`, `bool`, `nat → bool`) into the slot.
   - The card's type flows down the binding wires into every `α` in the term, and the slot closes: the term becomes an ordinary simply typed one.
   - First-order application keeps the plug-and-socket test (a term's badge seats into a function's socket; mismatches jam red).
3. **The Π Badge.** The type badge of a polymorphic term has a teal `Π` prefix with its own slot. Feeding the term a type also feeds the badge: `Πα : ∗. α → α` turns into `nat → nat` as the `nat` card drops in. This makes (appl2)'s `A[α := B]` visible.
4. **The Context Shelf, now ordered.** The slate shelf holds declarations as tags, with thin **dependency threads** from each type back to the `α : ∗` tags it mentions.
   - A legal context has every thread pointing *up* the shelf (to an earlier tag).
   - Shuffling a tag above the type it mentions makes its thread point down, snap and glow red: an illegal context.
5. **The Rule Wall.** Rule cards on a wall: the three λ→ rules in grey/amber/blue, then three new teal cards (form), (appl2), (abst2). Each new rule pins up beside its first-order twin.
6. **The Carry-Over Ledger.** A checklist of λ→'s properties (Free Variables, Thinning, Condensing, Generation, Subterm, Uniqueness of Types, Substitution, Church–Rosser, Subject Reduction, Strong Normalisation, Permutation). Each line gets a green ✓ as it is carried over; Permutation gets an amber *only if the result is still a λ2-context*.

### Running examples (from the chapter and its exercises; checked by hand)
- **The cold-open family:** `λx : nat. x`, `λx : bool. x`, `λx : nat → bool. x`. Many identities, one per type, and no single one.
- **The polymorphic identity:** `I ≡ λα : ∗. λx : α. x : Πα : ∗. α → α`.
  - `I nat →β λx : nat. x`, of type `nat → nat`.
  - `I (nat → bool) →β λx : nat → bool. x`.
- **Twice (the derivation hero):** `D ≡ λα : ∗. λf : α → α. λx : α. f(fx) : Πα : ∗. (α → α) → α → α`.
  - `D nat →β λf : nat → nat. λx : nat. f(fx)`.
  - With `suc : nat → nat`: `D nat suc ↠β λx : nat. suc(suc x)`, which maps n to n + 2.
  - Full chain: `D nat suc two →β (λf : nat → nat. λx : nat. f(fx)) suc two →β (λx : nat. suc(suc x)) two →β suc(suc two)`. All four terms have type `nat`.
- **Composition:** `∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx) : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ`.
  - Note the argument order: f first, then g, and the result is g after f.
- **The wrong guess:** `λα : ∗. λx : α. x : ∗ → (α → α)` breaks under renaming: `λβ : ∗. λx : β. x` is the same term, but would get `∗ → (β → β)`.
- **A λ2-context:** `α : ∗, x : α → α, β : ∗, y : (α → α) → β`, with `dom = (α, x, β, y)`.
- **Pause and try (context orders):** in how many orders can `α : ∗`, `β : ∗`, `f : α → β`, `x : α` form a legal context? **Five**: `α β f x`, `α β x f`, `α x β f`, `β α f x`, `β α x f`.
- **Data from types alone:**
  - `Nat ≡ Πα : ∗. (α → α) → α → α`; `Zero ≡ λα : ∗. λf : α → α. λx : α. x`; `One ≡ λα : ∗. λf : α → α. λx : α. fx`; `Two ≡ λα : ∗. λf : α → α. λx : α. f(fx)`.
  - `Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)`. Then `Suc Zero =β One` and `Suc One =β Two`.
  - `Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)`. (The source prints `λx : Nat`; it must be `λx : α`. See Appendix A.)
  - `Bool ≡ Πα : ∗. α → α → α`; `True ≡ λα : ∗. λx, y : α. x`; `False ≡ λα : ∗. λx, y : α. y`.
  - `Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x` swaps the two choices.
  - `And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y`: if u is True the answer is v, otherwise False.
- **Falsity:** `⊥ ≡ Πα : ∗. α`. It has no closed inhabitant. But in context `β : ∗, x : ⊥`, the term `x β` has type `β`: from falsity, anything.
- **Self-application, typed:** in context `σ : ∗`, `λx : (Πα : ∗. α → α). x (σ → σ) (x σ) : (Πα : ∗. α → α) → σ → σ`. Erase the types and it is `λx. xx`. `(λx. xx)(λx. xx)` still cannot be typed.
- **Two versions of K:** `λα, β : ∗. λx : α. λy : β. x : Πα, β : ∗. α → β → α`, and `λα : ∗. λx : α. λβ : ∗. λy : β. x : Πα : ∗. α → (Πβ : ∗. β → α)`. Type arguments can sit anywhere, not just at the front.

---

## S0. Cold open (~45 s)

**S0.1: Which one is *the* identity?**
- A shelf of identity functions slides in, each wearing its badge: `λx : nat. x : nat → nat`, `λx : bool. x : bool → bool`, `λx : nat → bool. x : …`, and a trail of dots.
  - VO: "Here's the function that hands back whatever you give it. Or rather, here are several of them: one for numbers, one for booleans, one for functions. With simple types, every function is stuck at one type."
- Try a general one: `λx : α. x`, with α a fixed but unknown type. Feed it a number: the plug jams (socket `α`, argument `nat`).
- A teal `λα : ∗.` slides onto the front, and a type slot opens on the card. A `nat` card drops in, wires carry it into the `α`s, and out comes `λx : nat. x`. Then `bool`, then `nat → bool`, from the same card.
  - VO: "What we want is one identity, which you tune to a type when you use it. So let the function take the type as an input."

**S0.2: The promise**
- The Dependency Grid appears, with one cell lit (*terms depending on terms*) and a second lighting (*terms depending on types*).
  - VO: "Terms that take types as inputs. They need one new kind of type, three new rules, and they keep every guarantee of simple types: unique types, types preserved by computing, and computations that always end. And they can build numbers, booleans and data structures out of nothing but types."

---

## S1. Simple types in ninety seconds (~1.5 min) *[recap; needed because the video is standalone]*

**S1.1: Types and judgements**
- Types are built from type variables with one arrow: `T = V | T → T`.
- A judgement `Γ ⊢ M : σ`: *in context Γ, term M has type σ*. The context is a shelf of declarations `x : σ`.
- Every binder carries its type: `λx : σ. M`.

**S1.2: Three rules**
- The Rule Wall's first three cards, each with a one-line instance:
  - **(var)** a variable has the type its declaration says.
  - **(appl)** if `M : σ → τ` and `N : σ`, then `MN : τ`. The plug test.
  - **(abst)** if `M : τ` when `x : σ`, then `λx : σ. M : σ → τ`. The declaration moves off the shelf into the λ.
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside the lines that may use it.

**S1.3: What simple types guarantee, and what they can't do**
- Three green ticks: **Uniqueness of Types**, **Subject Reduction** (computing never changes a type), **Strong Normalisation** (every computation ends).
- Dependency Grid: λ→ lights *terms depending on terms*. `λx : σ. M` depends on the term `x`; `MN` applies a term to a term. This is called *first order*.
- The stuck identities from S0 return: every type has its own copy of every function.
- And they are weak: on numbers encoded as functions, you can add and multiply, and little else.
  - VO: "Simple types are safe, and rigid. A function is built for one type, and stays there. And they can't compute much."

---

## S2. Terms that take types (~1.75 min) *[§3.1]*

**S2.1: The polymorphic identity**
- `λα : ∗. λx : α. x`. The teal binder abstracts over a **type**.
  - `∗` is the type of all types, so `α : ∗` reads "α is a type".
  - The term depends on a type: **second-order** dependency. The grid's second cell lights.
- On its own it isn't an identity function yet; it is an identity-to-be. Apply it to a type and β-reduce:
  - `(λα : ∗. λx : α. x) nat →β λx : nat. x`
  - `(λα : ∗. λx : α. x)(nat → bool) →β λx : nat → bool. x`
  - The Type Slot animation: the type card drops in, flows down the wires, and the slot closes.

**S2.2: Twice**
- Doubling a function: for `F : σ → σ`, the function x ↦ F(F(x)) is `λx : σ. F(Fx)`. Fine in simple types, but stuck at one σ and one F.
- Abstract over both: `D ≡ λα : ∗. λf : α → α. λx : α. f(fx)`.
  - `D nat →β λf : nat → nat. λx : nat. f(fx)`: "apply twice", for numbers.
  - `D nat suc ↠β λx : nat. suc(suc x)`: the function n ↦ n + 2.
- Callout: *one type argument, then two term arguments*.

**S2.3: Composition**
- `∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx)`. Three type arguments, then f, then g.
- Feed it `A B C F G` and it is, up to computation, `λx : A. G(F x)`: G after F.
  - VO: "This is what programmers call generics: write the code once, and pass in the types."

---

## S3. What type does it have? (~1.75 min) *[§3.2]*

**S3.1: A tempting guess, and why it fails**
- We know `λx : α. x : α → α`, so guess `λα : ∗. λx : α. x : ∗ → (α → α)`: "takes a type, returns an α → α".
- Rename the bound α to β. The term is the same term (renaming a bound variable changes nothing), but the guessed type becomes `∗ → (β → β)`, a different type.
  - Show the two judgements stacked, with `≡` between the terms and `≢` (red) between the types.
- Diagnosis: on the left, α is **bound**; on the right, it has become **free**. The binding wire from `λα` stops at the colon.

**S3.2: The Π binder**
- A new binder for types: `Πα : ∗. α → α`, read "for every type α, a function from α to α".
  - The wire from `Π` binds the α's in the type, just as the `λα` wire binds the α's in the term.
- Renaming now works on both sides: `Πα : ∗. α → α ≡ Πβ : ∗. β → β`. Problem solved.
- The types of the other examples:
  - `D : Πα : ∗. (α → α) → α → α`
  - `∘ : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ`

**S3.3: Why "Π"?**
- In mathematics, Π is the product sign, as Σ is the sum sign.
- The picture: a polymorphic function is like an infinitely long tuple with one component per type: the identity on nat, the identity on bool, the identity on nat → bool, and so on. A Π-type is the product of all those types. Π-types are also called *product types*.

---

## S4. Two new rules (~1.25 min) *[§3.3]*

**S4.1: (abst2)**
- From `Γ, α : ∗ ⊢ M : A`, conclude `Γ ⊢ λα : ∗. M : Πα : ∗. A`.
- The twin of (abst): a declaration moves off the shelf, this time a *type* declaration `α : ∗`, and becomes the λ's binder. The type gains a `Π` where (abst) would add an arrow.
- New: contexts can now hold type declarations `α : ∗`.

**S4.2: (appl2)**
- From `Γ ⊢ M : Πα : ∗. A` and `Γ ⊢ B : ∗`, conclude `Γ ⊢ M B : A[α := B]`.
- Instance: `I : Πα : ∗. α → α` and `nat : ∗` give `I nat : nat → nat`.
- The Π Badge animation: the `nat` card drops into the badge's slot, and `α → α` becomes `nat → nat`.
- The side condition matters: B has to be a type, `B : ∗`, or it wouldn't fit the slot.

---

## S5. The system λ2 (~2.25 min) *[§3.4]*

**S5.1: Types and terms**
- Types: `T2 = V | T2 → T2 | Πα : ∗. T2`. One new way to build a type.
- Terms: five ways to build, as cards:
  - a variable
  - first-order application `MN` (amber) and **second-order application** `M B` (teal)
  - first-order abstraction `λx : σ. M` (blue) and **second-order abstraction** `λα : ∗. M` (teal)
- Two kinds of variables: term variables (`x, y, …`) and type variables (`α, β, …`).
- Notation: application still groups left, arrows still group right, and runs of binders combine: `Πα, β : ∗. α → β → α` means `Πα : ∗. Πβ : ∗. α → β → α`.

**S5.2: Declare before you use**
- Statements now come in two kinds: `M : σ` (a term has a type) and `σ : ∗` (σ is a type). Declarations can be about either kind of variable.
- **A λ2-context** is built one declaration at a time:
  - the empty context is one;
  - add `α : ∗` for a new type variable;
  - add `x : ρ` for a new term variable, provided every type variable in ρ is already declared.
- Build the running context on the shelf: `α : ∗`, then `x : α → α`, then `β : ∗`, then `y : (α → α) → β`. Dependency threads run up to the `α : ∗` and `β : ∗` tags. `dom = (α, x, β, y)`.
- Shuffle `x : α → α` above `α : ∗`: its thread points down, snaps, and glows red. Not a λ2-context.
  - VO: "In simple types, type variables were just there. Now a type variable is a variable like any other, so it has to be declared before anything uses it."

**S5.3: The missing rule**
- Lay out the rules so far: (var) (now requiring a λ2-context), (appl), (abst), (appl2), (abst2).
- Spot the gap: (appl2) needs a premiss `B : ∗`, but no rule ever concludes anything of type `∗`. (appl2) could never fire.
- The fix: **(form)**. `Γ ⊢ B : ∗` if Γ is a λ2-context and every free type variable in B is declared in Γ. Like (var), it has no premisses, so it appears only at the leaves.
- The Rule Wall complete: six cards, three old and three teal. **Legal** still means: derivable in some λ2-context, with some type.

---

## S6. A derivation in λ2 (~1.75 min) *[§3.5]*

**S6.1: Typing Twice, goal by goal**
- Goal: `λα : ∗. λf : α → α. λx : α. f(fx) : ?`, in the empty context (no free variables).
- The term's shape picks the rule, read upward:
  - a second-order λ, so (abst2): flag `α : ∗`
  - a λ, so (abst): flag `f : α → α`
  - a λ, so (abst): flag `x : α`
- What remains is a simple-types problem, done in the shortened flag style:
  - (1) `fx : α` by (appl)
  - (2) `f(fx) : α` by (appl)
- Types flow back down, filling three blanks in turn:
  - `λx : α. f(fx) : α → α`
  - `λf : α → α. λx : α. f(fx) : (α → α) → α → α`
  - `λα : ∗. … : Πα : ∗. (α → α) → α → α`
  - The guess from S3 is now derived.

**S6.2: Using it**
- By Thinning, the judgement holds in any λ2-context Γ.
- In a Γ where `nat` is a type (`nat : ∗` by (form)), (appl2) gives `D nat : (nat → nat) → nat → nat`.
- With `suc : nat → nat`, (appl) gives `D nat suc : nat → nat`. With `two : nat`, `D nat suc two : nat`.
- A short stack of judgements, each adding one argument, the Π Badge peeling one layer per step.

---

## S7. Computing in λ2 (~1.25 min) *[§3.6]*

**S7.1: Two kinds of β**
- First order, as before: `(λx : σ. M)N →β M[x := N]`.
- **Second order:** `(λα : ∗. M)B →β M[α := B]`. The type argument flows into every α, in the term's annotations.
- Renaming extends too: bound type variables can be renamed, under `λα : ∗.` and under `Π`.

**S7.2: The chain**
- `D nat suc two`
  - `→β (λf : nat → nat. λx : nat. f(fx)) suc two` (a type goes in)
  - `→β (λx : nat. suc(suc x)) two` (a function goes in)
  - `→β suc(suc two)` (a number goes in)
- Every line wears the same `nat` badge. Two ways to know: derive each one (the laborious way), or use **Subject Reduction** once (the easy way).

---

## S8. What carries over (~1 min) *[§3.6]*

**S8.1: The Carry-Over Ledger**
- The λ→ properties tick green one by one: Free Variables, Thinning, Condensing, Generation, Subterm, Uniqueness of Types, Substitution, Church–Rosser, Subject Reduction, Strong Normalisation.
  - Caption: *proofs not shown*.
- One line turns amber: **Permutation**. You may reorder a context only if the result is still a λ2-context (replay the S5.2 snap).
  - VO: "Almost everything simple types promised, λ2 keeps. The one casualty is shuffling the context freely, because a declaration can now depend on an earlier one."

**S8.2: Pause and try**
- How many orders of `α : ∗`, `β : ∗`, `f : α → β`, `x : α` make a legal context? Pause for 3 s.
- Reveal: **five**. The threads show why: α and β must both come before f, and α before x.

---

## S9. Data out of nothing (~2 min) *[§3.8 and the closing material]*

**S9.1: Numbers as a type**
- `Nat ≡ Πα : ∗. (α → α) → α → α`: "for any type, given a step function and a start, produce an answer".
- The numerals: `Zero`, `One`, `Two`. Each takes a type, a step f and a start x, and applies f n times.
- `Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)`: run n, then one more f.
  - Show `Suc One ↠β Two` as a short reduction.
- `Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)`: run n, then run m on top.
- No numbers were added to the language. The data type *is* a type, and its values are terms.

**S9.2: Booleans as a type**
- `Bool ≡ Πα : ∗. α → α → α`: "given two options of any type, pick one".
- `True` picks the first, `False` the second.
- `Neg` swaps the options; `And u v` picks v if u is true, and False otherwise.
- Caption: *lists and trees work the same way (Böhm & Berarducci, 1985)*.

**S9.3: More power, still safe**
- Simple types could only add and multiply on numerals. λ2 can define every function that **second-order arithmetic** can prove total, far beyond addition and multiplication. That is why Girard introduced it.
- And Strong Normalisation still holds: every one of those computations ends (Girard, 1971, extending Tait's method).
  - VO: "More power, and still no infinite loops."

**S9.4: Falsity**
- `⊥ ≡ Πα : ∗. α`: "a value of every type at once". Gold caption: *as logic, "every proposition is true"*.
- No closed term has this type: falsity has no proof, so the logic is consistent.
- But assume one, `x : ⊥`, and `x β : β` for any β: from falsity, anything.

---

## S10. The wider world (~2 min) *[§3.8]*

**S10.1: Parametricity**
- A polymorphic function must treat its type argument as a black box (Reynolds, 1974).
- Contrast: an "overloaded" F that adds 1 to a number, takes the absolute value of a real and empties a list has to inspect the type. It is not parametric.
- Consequence: the only closed term of type `Πα : ∗. α → α` is the identity. The type alone tells you what the function does.

**S10.2: Self-application, tamed**
- In λ2, `λx. xx` can be typed: `λx : (Πα : ∗. α → α). x (σ → σ)(x σ)`. Feed x a type first, and the first x becomes a function on σ → σ while the second becomes its input, of type σ → σ.
- `(λx. xx)(λx. xx)` still cannot be typed, and every computation still ends.

**S10.3: A circle that holds**
- `Πα : ∗. α → α` is itself a type, yet it talks about *every* type, including itself. Definitions like that are called **impredicative**.
- Russell banned impredicativity from his theory of types, fearing contradictions (Whitehead & Russell, 1910).
- Girard showed the circle is harmless: λ2 is consistent.

**S10.4: The cost: inference**
- For simple types, a compiler can find the types for you. For full λ2 it cannot: type inference is undecidable (Wells, 1994).
- Programming languages use a weaker polymorphism that keeps inference decidable (Milner, 1978; Damas & Milner, 1982). That is the polymorphism in ML and Haskell.
  - VO: "Full generality costs automatic type inference. Real languages stop just short, and keep it."

---

## S11. Where it came from (~45 s) *[§3.8]*
- Two discoveries, independent:
  - **Girard, 1972:** *System F*, in his PhD thesis, for proof theory: to capture the functions second-order arithmetic proves total.
  - **Reynolds, 1974:** the *polymorphic lambda calculus*, for programming: to capture parametricity.
- **Mini ID card** (~15 s):
  - **Name:** second-order typed λ-calculus, λ2 (System F)
  - **Introduced:** Girard 1972; Reynolds 1974, independently
  - **New:** terms that depend on types; Π-types
  - **Key facts:** unique types, types preserved by computation, every computation ends
  - **Cost:** type inference is undecidable
- **Further reading:** Girard, Lafont & Taylor, *Proofs and Types* (1989).

---

## S12. Outro (~40 s)
- The Rule Wall with its six cards, and the Dependency Grid with two cells lit.
  - VO: "Let terms take types as inputs, and one function serves every type. A new binder, Π, says 'for every type'. Two new rules use it, and one more says what counts as a type. Everything simple types promised still holds, and numbers and booleans fall out of the types themselves."
- The grid's two dark cells glow faintly: *types depending on types*, *types depending on terms*.
  - VO: "Terms can depend on terms, and now on types. What if types could depend on things too? That's where type theory goes next."
- Final card: title and subtitle.

---

## Appendix A: Facts to confirm before building
- [ ] **Page numbers.** Chapter 3 is book pp. 69–84 (PDF pp. 98–113 of the copy in this repo). It is never cited on screen.
- [ ] **Typos and slips in the source, not to copy:**
  - The Add exercise prints `λx : Nat`; it must be `λx : α` (x is the start value, of the chosen type).
  - The text extraction shows the turnstile as `⊣`; it is `⊢`.
- [ ] **"The only closed inhabitant of `Πα : ∗. α → α` is the identity."** True up to βη-equality. Say "the only closed term of that type, essentially, is the identity" or keep the caption short.
- [ ] **Girard's power claim** (λ2 defines exactly the functions provably total in second-order arithmetic). This is the standard statement for numeric functions on Church numerals. The VO says "every function second-order arithmetic can prove total"; avoid saying "every computable function", which would be false.
- [ ] **Wells 1994** proved type inference (typability) and type checking for Curry-style System F undecidable. The VO only says "type inference is undecidable".
- [ ] **Russell and impredicativity.** The vicious-circle principle is from Russell 1908 and *Principia Mathematica* (1910). Say "Russell banned it"; don't date the ban more precisely.
- [ ] **Girard's consistency.** In the source this means: under propositions-as-types, some types (like ⊥) have no closed inhabitant. S9.4 shows exactly that and no more.
- [ ] **"Generics" (S2.3).** Java/C# generics and Haskell type variables are close to, not identical to, λ2. Say "what programmers call generics" without claiming any language *is* λ2. S10.4 is where ML and Haskell are named, as using a weaker, inferable polymorphism.
- [ ] **Exercise-derived material** (the context-order count, numerals, Suc, Add, booleans, Neg, And, ⊥ and its use, typed self-application, the two Ks) gets **no source label** on screen. Every answer has been checked by hand; see Running examples. `And` is simplified from the source's version (`u β (v β x y) y` instead of `u β (v β x y)(v β y y)`); both compute logical "and".
- [ ] **Reynolds 1984** (no set-theoretic models) is not used. It is too abstract for one beat.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| `λ2` | "lambda two" |
| `∗` | "star" (`α : ∗` = "alpha is a type") |
| `Πα : ∗. A` | "for every type alpha, A" (or "pi alpha, A") |
| `λα : ∗. M` | "lambda alpha, M" ("a function of a type") |
| `M B` (B a type) | "M applied to the type B" |
| `A[α := B]` | "A, with B for alpha" |
| `σ → τ` | "sigma to tau" |
| `Γ ⊢ M : A` | "in context gamma, M has type A" |
| (form), (appl2), (abst2) | "the formation rule", "the second-order application rule", "the second-order abstraction rule" |
| impredicative | "im-PRED-ic-uh-tiv" |
| parametricity | "pa-ra-meh-TRISS-ity" |
| Girard | "zhee-RAR" |
| Reynolds, Milner, Wells, Tait | as written |
| Damas | "DAH-mas" |
| Böhm, Berarducci | "BURM", "beh-rar-DOO-chee" |
| System F | "system eff" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next/previous chapter", "exercise" or "figure".
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
for-every-type/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse from the existing draw kit:** `term()` with binding wires, type badges and plugs, the context shelf, rule cards, derivation trees, flag blocks, the judgement template, the ID card. The deck-side `frag()` step groups and `A.steps()` carry over.
- **Kit changes and new pieces:**
  - `term()` learns `λα : ∗.` and `Π`: teal binders whose wires land inside type annotations
  - the Type Slot (a teal star socket on a term card, with a type card dropping in and flowing down the wires)
  - the Π Badge (a badge with a Π prefix that instantiates when fed a type)
  - shelf dependency threads, with an illegal-order snap
  - the Dependency Grid
  - the Carry-Over Ledger
  - the infinite-tuple picture for "why Π"
- **Voice:** Clyde on `eleven_v4` for the final render. Reuse the existing SFX set.
- **Pacing: shorter pauses between frames.** The last decks left ~2.7 s of air after each frame's narration: the scene's hold (narration + 1.2 s), the player's tail (+0.8 s) and the auto-advance delay (0.7 s). Target ~0.6 s:
  - player tail: `+0.8` → `+0.3` s
  - auto-advance delay: `700` → `200` ms
  - scene holds: none by default. The last beat should land before the narration ends; a frame that closes on a reveal holds ≤ 0.5 s past the audio. Only the final frame keeps a ~1.5 s hold on the title card.
  - Write this into the builder brief (deck/BUILDING.md) so every scene follows it.

## Appendix D: Open decisions
- **Title.** "For Every Type" is the working title. Alternatives: "Types as Inputs", "One Function, Every Type", "Hand It a Type".
- **Length of the recap (S1).** At 1.5 min it makes the video standalone. It could shrink to ~45 s if the audience is known to have seen simple types.
- **Depth of S9–S10.** Data types and the wider world (~4 min) come mostly from the closing material and exercises. They carry the payoff (power without loops, falsity, parametricity), but S9.2 (booleans) or S10.3 (impredicativity) could be cut to bring the video to ~16 min.
- **Pause-and-try beats.** There is one now (context orders, S8.2). Possible additions: "what is the type of composition?" in S3.2, or "find a closed term of `Πα, β : ∗. α → β → α`" (a version of K) in S6.
- **The Π-as-product picture (S3.3).** It is intuitive but informal. Keep it, or drop it to one caption.
- **Source credit.** The rule is not to mention the source on screen. Is a single end-credit line naming the source text wanted, or nothing at all? The default is nothing.
