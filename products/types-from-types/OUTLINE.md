# Types From Types
### The system λω: type constructors, kinds, and a type system that checks its own types
*An explainer for Chapter 4, "Types dependent on types", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 85–101*

An animated reveal.js explainer with ElevenLabs voiceover, in a simplified Polylog style.
- **It is standalone.** It makes no callbacks to other videos. Everything it needs is introduced on screen, including a short recap of simple types (S1).
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 4.x" or "Figure 4.x". Section tags like *[§4.3]* in this outline are production notes only. Citations to *other* works (Girard 1972, Barendregt 1992, the Haskell report, …) are fine.
- **Short pauses between frames**, as in the last deck: about 0.6 s of air after each frame's narration (see Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~17.5 min by section estimates (13 sections, ~34 storyboard frames); narration usually comes in shorter, ~14–15 min |
| **Assumed audience** | Programmers who have used generic types such as `List<T>` or `Map<K, V>`. No logic or formal-methods background is assumed, and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | Types like `nat → nat`, `bool → bool` and `(γ → β) → (γ → β)` all have one shape. Capture the shape as a function on types, `λα : ∗. α → α`, and you have a **type constructor**: something that is not a type itself, but makes types when you feed it one, just as `List` makes `List nat`. Type constructors need types of their own, called **kinds** (`∗ → ∗`), and kinds need a type too, **□**. Once types can compute, no fixed list of types can be given up front, so the system has to *derive* that something is a type, using the same rules it uses for terms. Seven rules do it, most of them doing double duty on two levels. One of them, **conversion**, exists because a type that computes to `β → β` should count as `β → β`. |
| **One-line answer** | λω adds type-level abstraction and application (`λα : ∗. α → α`, `(λα : ∗. α → α) β →β β → β`), kinds `K = ∗ | K → K`, and the sort □ with `∗ : □`. Its rules are (sort), (var), (weak), (form), (appl), (abst) and (conv). The sort variable `s ∈ {∗, □}` lets one rule work on types and on kinds. Types are unique only up to β-conversion. |

**Terminology (say each once, when it first appears):**
- **∗ ("star"):** the type of all types. `α : ∗` reads "α is a type".
- **Type constructor:** an expression that takes types and returns a type, such as `λα : ∗. α → α` or `List`. A **proper constructor** is one that is not itself a type. Ordinary types count as constructors too, with nothing to construct.
- **Kind:** the type of a constructor. Kinds are `∗` and arrows between kinds: `∗ → ∗`, `∗ → ∗ → ∗`, `(∗ → ∗) → ∗`.
- **□ ("box"):** the type of all kinds. `∗ → ∗ : □` reads "star-to-star is a kind".
- **Sort:** `∗` or `□`. The letter `s` always stands for one of the two.
- **Levels:** 1 terms, 2 constructors (types and proper constructors), 3 kinds, 4 □ alone.
- **Types depending on types:** a type built by abstracting over a type, the dependency this video adds.
- **λω:** "lambda omega", the name of the system. Combined with polymorphism it becomes **System Fω** ("F omega", Girard's name).
- **Weakening:** adding a declaration at the end of a context. **Thinning** (inserting one anywhere) is mentioned only in passing.
- **Shortened derivation:** a derivation that leaves out the routine checks that something is a well-formed type.
- **β-convertible (`=β`):** two expressions that compute to a common result.
- **Notation:** use the standard notation on screen (`λα : ∗. A`, `Γ ⊢ A : B`, `→β`, `=β`), always with a plain-English subtitle the first time. The turnstile is `⊢`. The source writes kinds with the same `→` as types, and so does the video.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms, types and kinds are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** terms (level 1), ordinary maths, and the (var) rule
  - 🟦 **Blue:** the term-level λ binder `λx : A.` and the (abst) rule
  - 🟧 **Amber:** application, the (appl) rule, and the redex glow
  - 🟪 **Lilac:** **types and type constructors** (level 2): every type badge, every `: A`, every type machine
  - 🩵 **Teal:** **types depending on types**: the type-level binder `λα : ∗.` inside a constructor, a type flowing into a constructor, and type-level β-reduction
  - 🌸 **Rose (new):** **kinds and □** (levels 3 and 4), and the sort dial `s`
  - 🩶 **Slate panel:** the context Γ, a shelf of declarations, flag poles
  - 🟩 **Green:** derivable, ✓, and properties that carry over
  - 🟥 **Red:** not derivable (yet), ill-formed, a premiss that is missing
- **Binding wires carry over:** each binder gets its own pastel hue, with thin arcs to the variables it binds. A type-level `λα : ∗.` gets a teal wire into the type it builds.
- **Motion rules:**
  - One new idea per beat.
  - Expressions morph in place; never cut.
  - Every rule is shown next to a worked instance.
  - Never more than ~3 lines of formal definition on screen at once.

### Recurring motifs
1. **The Dependency Grid.** A 2×2 grid: rows *terms* / *types*, columns *depending on terms* / *depending on types*.
   - S1 lights **terms depending on terms** (simple types).
   - S2 lights **types depending on types** (λω), diagonally opposite.
   - *Terms depending on types* gets a faint caption "polymorphism: a separate extension" and returns in S11, where Fω lights it too. *Types depending on terms* stays dark with a `?` until the outro. Name no later video.
2. **The Type Machine.** A type constructor drawn as a lilac machine. Its input hopper and its output chute are labelled with kinds in rose: `∗ → ∗` has one `∗` hopper and a `∗` chute.
   - Feeding it a type card is type-level β-reduction. The card drops in, teal wires carry it into every `α`, and a finished type rolls out: `β` in, `β → β` out.
   - A machine whose hopper takes a *machine* (`(∗ → ∗) → ∗`) has a machine-shaped hopper.
   - Feeding it the wrong thing (a term, or a type where a machine belongs) jams the hopper red.
3. **The Level Tower.** Four floors: 1 terms, 2 types and constructors, 3 kinds, 4 □.
   - A statement `A : B` is drawn as an arrow from A up one floor to B. Chains stack: `t : σ : ∗ : □`.
   - The roof: nothing sits above □.
4. **The Sort Dial.** A small rose dial on a rule card that clicks between `∗` and `□`. With the dial on `∗` the rule works on floor 2 (types); on `□` it works on floor 3 (kinds). One card, two jobs.
5. **The Context Shelf and flags.** The slate shelf holds declarations. In λω a declaration only goes on the shelf after the rules have shown that its type is well-formed: a small green "checked" tick on each tag.
6. **The Rule Wall.** Rule cards pinned up one by one, ending with seven: (sort), (var), (weak), (form), (appl), (abst), (conv). New-style rules have a rose dial.
7. **Three Panels.** Subject Reduction, Type Reduction and Conversion side by side, each a judgement with a β-arrow under the subject or under the type.

### Running examples (from the chapter and its exercises; checked by hand)
- **The shape family:** `β → β`, `γ → γ`, `(γ → β) → (γ → β)` share the shape `♦ → ♦`.
- **The self-map constructor:** `λα : ∗. α → α : ∗ → ∗`.
  - `(λα : ∗. α → α) β →β β → β`
  - `(λα : ∗. α → α) γ →β γ → γ`
  - `(λα : ∗. α → α)(γ → β) →β (γ → β) → (γ → β)`
- **Two inputs:** `λα : ∗. λβ : ∗. α → β : ∗ → ∗ → ∗`.
- **A machine that takes a machine:** with `γ : ∗`, `λα : ∗ → ∗. α γ : (∗ → ∗) → ∗`. Feed it the identity on types, `λβ : ∗. β : ∗ → ∗`: `(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗`, which computes to `γ`.
- **Passing a machine through:** `λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)`.
- **Twice, on types:** `T ≡ λα : ∗. λβ : ∗ → ∗. β(β α) : ∗ → (∗ → ∗) → ∗`.
  - With `nat : ∗`: `T nat (λγ : ∗. γ) ↠β nat`, of kind `∗`.
  - With `List : ∗ → ∗` in the context: `T nat List ↠β List (List nat)`, a list of lists.
- **Kinds:** `∗`, `∗ → ∗`, `∗ → ∗ → ∗`, `(∗ → ∗) → ∗`, `(∗ → ∗) → ∗ → ∗`, `∗ → (∗ → ∗) → ∗`.
- **The (var) table** (the rule doing double duty):

  | | s ≡ □ | s ≡ □ | s ≡ ∗ | s ≡ ∗ |
  |---|---|---|---|---|
  | premiss `A : s` | `∗ : □` | `∗ → ∗ : □` | `α : ∗` | `α → β : ∗` |
  | new declaration `x : A` | `α : ∗` | `β : ∗ → ∗` | `x : α` | `y : α → β` |
- **The flag derivation (1)–(9):**
  1. `∗ : □` (sort)
  2. flag `α : ∗`; `α : ∗` (var) on (1)
  3. flag `x : α`; `x : α` (var) on (2)
  4. `α : ∗` (weak) on (2) and (2), inside the `x : α` flag
  5. `∗ : □` (weak) on (1) and (1), inside the `α : ∗` flag
  6. flag `β : ∗`; `α : ∗` (weak) on (2) and (5)
  7. `β : ∗` (var) on (5)
  8. `α → β : ∗` (form) on (6) and (7)
  9. `∗ → ∗ : □` (form) on (5) and (5)
- **The four puzzles**, none derivable with (sort) and (var) alone:
  - (?1) `α : ∗, x : α ⊢ α : ∗`
  - (?2) `α : ∗, β : ∗ ⊢ α : ∗`
  - (?3) `α : ∗, β : ∗ ⊢ β : ∗`, even though β is the last declaration
  - (?4) `α : ∗ ⊢ ∗ : □`, the missing premiss for (?3)
  - Solved by (4), (6), (7) and (5) above.
- **Typing a type computation (10)–(17)**, in context `β : ∗`:
  - (10) `∗ : □` (weak); flag `α : ∗`; (11) `α : ∗` (var); (12) `α → α : ∗` (form); (13) `∗ → ∗ : □` (form); (14) `λα : ∗. α → α : ∗ → ∗` (abst) on (12) and (13); (15) `β : ∗` (var); (16) `(λα : ∗. α → α) β : ∗` (appl) on (14) and (15); (17) `β → β : ∗` (form) on (15) and (15).
  - Shortened: flags `β : ∗`, `α : ∗`; (12); (14) (abst) on (12) only; (16) (appl) on (14) and the flag.
- **Five judgements just to say α → β is a type:** (8) rests on (1), (2), (5), (6), (7).
- **The conversion example:** with `Γ ≡ β : ∗, x : (λα : ∗. α → α) β`, (var) gives `x : (λα : ∗. α → α) β`, but `x : β → β` needs (conv), with the second premiss `β → β : ∗`.
- **Why (conv) checks its new type:** `β → γ =β (λα : ∗. β → γ) y` for any y. With `y : β`, a term, the right-hand side feeds a term to a machine that wants a type. It computes to a fine type but is not well-formed itself.
- **Conversion, backwards:** `α : ∗, x : α ⊢ λy : α. x : (λβ : ∗. β → β) α`. Derive `λy : α. x : α → α`, then (conv) to the unreduced form, with `(λβ : ∗. β → β) α : ∗` as the second premiss.
- **The roof:** no judgement `Γ ⊢ □ : N` is derivable, and neither is `Γ ⊢ M → □ : N`. (Check: no rule's conclusion has □ as its subject; (weak) and (conv) only pass a subject through; (form) would need `□ : s`.)
- **The uniqueness example:** `x` has both `(λα : ∗. α → α) β` and `β → β` as types. They are different, but `=β`.

---

## S0. Cold open (~50 s)

**S0.1: One shape, many types**
- Three type badges slide in: `β → β`, `γ → γ`, `(γ → β) → (γ → β)`. Their halves light up in matching pairs, and a ghost template `♦ → ♦` lifts off them.
  - VO: "These three types have the same shape: something, arrow, the same something. If you've written generic code, you've met this. `List<T>` is the same idea. `List` on its own isn't a type: nothing is just a List. Give it a type, and out comes one."
- The template becomes a Type Machine: `λα : ∗. α → α`. A `β` card drops in and `β → β` rolls out, then `γ → γ`, then `(γ → β) → (γ → β)`.
  - VO: "A function that takes a type and returns a type. A type constructor."

**S0.2: The promise**
- The Dependency Grid appears, with *terms depending on terms* lit, then *types depending on types* lighting diagonally across from it.
  - VO: "Letting types compute raises three questions. If a machine makes types, what is its type? Who checks that a type is well formed, once types can be built in endless ways? And when a type computes to another, are they the same type? Answering them takes one new tower of levels and seven rules."

---

## S1. Simple types in ninety seconds (~1.5 min) *[recap; needed because the video is standalone]*

**S1.1: Terms, types, judgements**
- Types are built from type variables with one arrow: `α`, `α → β`, `(α → β) → α`.
- Terms: variables, applications `MN`, and functions `λx : A. M`, where every binder carries its type.
- A judgement `Γ ⊢ M : A`: *in context Γ, term M has type A*. The context is a shelf of declarations `x : A`.

**S1.2: Three rules, and flags**
- The Rule Wall's first three cards, each with a one-line instance:
  - **(var)** a variable has the type its declaration says.
  - **(appl)** if `M : A → B` and `N : A`, then `MN : B`. The plug test.
  - **(abst)** if `M : B` when `x : A`, then `λx : A. M : A → B`.
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside the lines that may use it.

**S1.3: Computing**
- β-reduction: `(λx : A. M) N →β M[x := N]`. The argument flows into every x along the wire.
- **Subject Reduction:** computing never changes a term's type.
- In simple types, the set of types is fixed in advance: any arrow expression is a type, no questions asked. Dependency Grid: only *terms depending on terms*.
  - VO: "Remember that last point. It's about to stop being true."

---

## S2. Type constructors (~1.75 min) *[§4.1]*

**S2.1: A function that returns a type**
- Abstract the type `α → α` over `α`: `λα : ∗. α → α`. The binder is teal; it binds a type variable, and the body is a type.
- It is *not* a type: nothing has type `λα : ∗. α → α`. It is a machine that makes types.
- Feed it, and β-reduction works one level up:
  - `(λα : ∗. α → α) β →β β → β`
  - `(λα : ∗. α → α) γ →β γ → γ`
  - `(λα : ∗. α → α)(γ → β) →β (γ → β) → (γ → β)`
  - The Type Machine animation, three times.

**S2.2: More inputs**
- `λα : ∗. λβ : ∗. α → β`: a machine with two hoppers. Feed it two types, get the arrow type between them.
  - VO: "This is `Map<K, V>`, or the function type itself: a type built from two types."

**S2.3: What type does a machine have?**
- `α → α` is a type: `α → α : ∗`. And α is a type: `α : ∗`.
- So `λα : ∗. α → α` takes something of type ∗ and returns something of type ∗: `λα : ∗. α → α : ∗ → ∗`.
- Two inputs: `λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗)`.
  - VO: "Star was the type of all types. Now we need more of these super-types: star to star, the type of a machine that turns one type into another."

---

## S3. Kinds (~1.75 min) *[§4.1]*

**S3.1: The types of types**
- These super-types are called **kinds**: `K = ∗ | K → K`. Rose on screen.
- Kinds group to the right, like arrow types: `∗ → ∗ → ∗` means `∗ → (∗ → ∗)`.
- A gallery: `∗`, `∗ → ∗`, `∗ → ∗ → ∗`, `(∗ → ∗) → ∗`, `(∗ → ∗) → ∗ → ∗`, `∗ → (∗ → ∗) → ∗`.

**S3.2: Variables that are machines**
- If kinds are types of a sort, there can be variables of any kind: `α : ∗ → ∗`, an unknown machine.
- With `γ : ∗`: `α γ : ∗`. An unknown machine applied to a type gives a type.
- Abstract over the machine: `λα : ∗ → ∗. α γ : (∗ → ∗) → ∗`. Its hopper takes a machine.
- Feed it the simplest machine, the identity on types `λβ : ∗. β`:
  - `(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗`, and it computes to `γ`.
- Also: `λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)`. Passes a machine straight through.
  - VO: "A machine that takes a machine. In Haskell, this is how you write code that works for any container: lists, optional values, trees. The container itself is the parameter."

**S3.3: Twice, on types**
- `T ≡ λα : ∗. λβ : ∗ → ∗. β(β α) : ∗ → (∗ → ∗) → ∗`. Take a type and a machine; run the machine twice.
- `T nat List ↠β List (List nat)`: a list of lists of numbers.
- `T nat (λγ : ∗. γ) ↠β nat`: the identity machine twice changes nothing.

---

## S4. The tower (~1.5 min) *[§4.1]*

**S4.1: A type for the kinds**
- What is the type of `∗ → ∗`? A new symbol: **□**, "box", the type of all kinds. `∗ : □`, `∗ → ∗ : □`, `(∗ → ∗) → ∗ : □`.
- `∗` and `□` are the two **sorts**. The letter s stands for either.
- The Level Tower builds floor by floor:
  1. terms
  2. constructors: types and proper constructors
  3. kinds
  4. □ alone
- Judgement chains climb it: `t : σ : ∗ : □` (floors 1 to 4); `List : ∗ → ∗ : □` (floors 2 to 4).
- A proper constructor has no inhabitants, so its chain starts on floor 2: no term has type `List`, only `List nat`.

**S4.2: The roof**
- Is there something above □? No: no judgement ever gives □ a type, and so `M → □` is never a kind either.
- Why, in one line: every rule's conclusion has as its subject a variable, `∗`, an arrow, a λ, an application, or a subject passed through from a premiss. Never □.
  - VO: "Four floors, and a roof. The tower doesn't go on forever."

**S4.3: Pause and try**
- What kind (or sort) is each? Pause for 3 s.
  - `λα : ∗ → ∗. α` → `(∗ → ∗) → (∗ → ∗)`
  - `λα : ∗. λβ : ∗ → ∗. β(β α)` → `∗ → (∗ → ∗) → ∗`
  - `(∗ → ∗) → ∗` → `□` (it's a kind, so it lives on floor 3, and its type is □)
- Each answer slots into its floor of the tower.

---

## S5. No type without a derivation (~1.75 min) *[§4.2]*

**S5.1: The list of types is gone**
- In simple types, the types were a fixed set handed in from outside. Now types are built by computation, and junk is easy to write: `(λα : ∗. α → α)(λβ : ∗. β)` feeds a machine to a hopper that wants a type.
- New principle: something is a type (or a kind) only if the rules derive it. The system checks its own types, with the same kind of judgements it uses for terms.
  - VO: "From here on, nothing is a type just because it looks like one. You have to prove it."

**S5.2: (sort) and the new (var)**
- **(sort)**: `∅ ⊢ ∗ : □`. The one axiom: star is a kind-level thing.
- **(var)**: from `Γ ⊢ A : s`, conclude `Γ, x : A ⊢ x : A`, if x is new.
  - A declaration only goes on the shelf if its type has been shown to be a type (s ≡ ∗) or a kind (s ≡ □).
  - x can be a term variable or a type variable.
- The Sort Dial on the (var) card, with the double-duty table: dial on □: `∗ : □` admits `α : ∗`, `∗ → ∗ : □` admits `β : ∗ → ∗`. Dial on ∗: `α : ∗` admits `x : α`, `α → β : ∗` admits `y : α → β`.

**S5.3: A first derivation, and four that fail**
- Tree and flags, side by side:
  - (1) `∅ ⊢ ∗ : □` (sort)
  - (2) `α : ∗ ⊢ α : ∗` (var, dial on □)
  - (3) `α : ∗, x : α ⊢ x : α` (var, dial on ∗)
- The catch: this (var) only derives the *last* declaration. Four judgements that obviously should hold, red:
  - (?1) `α : ∗, x : α ⊢ α : ∗`
  - (?2) `α : ∗, β : ∗ ⊢ α : ∗`
  - (?3) `α : ∗, β : ∗ ⊢ β : ∗`, the last declaration, and still stuck
- Pause and try (3 s): why does (?3) fail? Reveal: (var) would need `α : ∗ ⊢ ∗ : □`, (?4), and (sort) only gives `∗ : □` in the empty context.

---

## S6. Weakening (~1.5 min) *[§4.3]*

**S6.1: The rule**
- **(weak)**: from `Γ ⊢ A : B` and `Γ ⊢ C : s`, conclude `Γ, x : C ⊢ A : B`, if x is new.
- Anything you know stays true when you add a declaration at the end, as long as the new declaration's type is well formed.
  - Caption: *adding at the end is "weakening"; inserting anywhere is "thinning", and it follows*.

**S6.2: The four puzzles, solved**
- Each red judgement turns green as its tree builds:
  - (?1): (weak) on (2) and (2). The same judgement used twice, once as "what we know" and once as "the new type is well formed".
  - (?4): (weak) on (1) and (1): `α : ∗ ⊢ ∗ : □`.
  - (?2): (weak) on (2) and (?4).
  - (?3): (var) on (?4).
- The trees grow: line (1) is written out seven times.

**S6.3: Trees vs flags**
- The same seven results as one flag derivation, lines (1)–(7). Line (2) is written once and used four times.
  - VO: "Trees repeat themselves. Flags let you write each fact once and point back at it."

---

## S7. Forming types, and the old rules on two floors (~1.75 min) *[§4.4–4.5]*

**S7.1: (form)**
- **(form)**: from `Γ ⊢ A : s` and `Γ ⊢ B : s`, conclude `Γ ⊢ A → B : s`.
- Dial on ∗: (8) `α : ∗, β : ∗ ⊢ α → β : ∗`, from (6) and (7). An arrow type.
- Dial on □: (9) `α : ∗ ⊢ ∗ → ∗ : □`, from (5) twice. An arrow kind.
  - VO: "One rule builds arrow types and arrow kinds. Same move, one floor apart."

**S7.2: (appl) and (abst)**
- **(appl)** as before: from `M : A → B` and `N : A`, conclude `MN : B`.
- **(abst)** gains a second premiss: from `Γ, x : A ⊢ M : B` and `Γ ⊢ A → B : s`, conclude `Γ ⊢ λx : A. M : A → B`. The type it hands out must be well formed.
- Both do double duty: with the dial on ∗ they build terms of types like `(α → β) → γ`; on □ they build constructors of kinds like `(∗ → ∗) → ∗`.
- Note on screen: λω has no Π and no term that takes a type. Its functions on types live entirely on floor 2.

**S7.3: Typing a type computation**
- Goal: in context `β : ∗`, what is `(λα : ∗. α → α) β`?
- The flag derivation (10)–(16), each line lighting its rule card:
  - (12) `α → α : ∗` (form)
  - (13) `∗ → ∗ : □` (form, dial on □)
  - (14) `λα : ∗. α → α : ∗ → ∗` (abst, dial on □)
  - (16) `(λα : ∗. α → α) β : ∗` (appl)
- The right-hand side: (17) `β → β : ∗` (form).
- Both sides of `(λα : ∗. α → α) β →β β → β` have kind ∗. Subject Reduction, one floor up.

---

## S8. Shortened derivations (~1 min) *[§4.6]*

**S8.1: Most of it is bookkeeping**
- To establish (8), `α → β : ∗`, takes five other judgements: (1), (2), (5), (6), (7). All obvious.
- The routine steps: (sort), (var) and (weak); (form); and the second premiss of (abst). They only check that something is well formed.

**S8.2: Skip the obvious**
- The full derivation of (16) collapses to five lines: two flags, (12), (14) on (12) alone, (16).
- The trade-off: less precise, but people make mistakes in long boring stretches, and a computer can fill in every skipped step.
  - VO: "Write the interesting steps. Let a machine check the rest. That division of labour is what proof assistants do today."

---

## S9. The conversion rule (~2 min) *[§4.7]*

**S9.1: The surprise**
- Context: `β : ∗, x : (λα : ∗. α → α) β`. By (var), `x : (λα : ∗. α → α) β`.
- That type computes to `β → β`. So surely `x : β → β`?
- Not derivable. No rule ever changes a type by computing it. The judgement sits red.
  - VO: "The type computes to beta-to-beta. Everyone can see it. The rules can't."

**S9.2: (conv)**
- **(conv)**: from `Γ ⊢ A : B` and `Γ ⊢ B′ : s`, conclude `Γ ⊢ A : B′`, if `B =β B′`.
- Instance: (18) `x : (λα : ∗. α → α) β` (var); (19) `β → β : ∗`; (20) `x : β → β` (conv). The judgement turns green.
- It works backwards too: from `λy : α. x : α → α`, conclude `λy : α. x : (λβ : ∗. β → β) α`.

**S9.3: Why check B′?**
- B is well formed already (it appears in a derivable judgement). Isn't B′, being equal to it?
- No: `β → γ =β (λα : ∗. β → γ) y` for any y at all. Take `y : β`, a term. The machine's hopper wants a type and gets a term: it jams red. The expression computes to a perfectly good type, but it is junk.
- So (conv) insists: `Γ ⊢ B′ : s`. In shortened derivations that check is skipped when B′ is obviously fine.

**S9.4: Three panels**
- **Subject Reduction** (a theorem): reduce the subject, keep the type.
- **Type Reduction** (a special case of (conv)): reduce the type, keep the subject.
- **Conversion** (the rule): replace the type by any well-formed convertible one.
  - VO: "Computing the subject never needed a new rule. Computing the type did."

---

## S10. What carries over (~1 min) *[§4.7–4.8]*

**S10.1: The Rule Wall, complete**
- Seven cards: (sort), (var), (weak), (form), (appl), (abst), (conv). Rose dials on the five whose premisses mention a sort s; (appl) also works on both floors without one.

**S10.2: The properties**
- Most of the guarantees of simple types still hold: Subject Reduction, Church–Rosser, and every computation ends. Caption: *proofs not shown (see Barendregt, 1992)*.
- One changes: **Uniqueness of Types** becomes *unique up to conversion*. If `A : B₁` and `A : B₂`, then `B₁ =β B₂`.
- The example: x has type `(λα : ∗. α → α) β` and type `β → β`. Two types, one up to computing.
  - VO: "A term no longer has exactly one type. It has one type, up to computing."

---

## S11. The wider world (~1.25 min) *[§4.10]*

**S11.1: Fω**
- Girard, 1972: types depending on types, added to polymorphism, give **System Fω**. Its functions on numbers are exactly those that higher-order arithmetic can prove total.
- λω on its own is rarely studied for its own sake; it is a stepping stone.
- The Dependency Grid: Fω lights *terms depending on types* as well. Three cells lit, one dark.

**S11.2: In real languages**
- Haskell (Haskell 98 report, Peyton Jones et al.): `List : ∗ → ∗`, written `[] :: * -> *`; `Maybe :: * -> *`; `Either :: * -> * -> *`.
- A length function needs both ideas: `length : Πα : ∗. List α → nat`. "For every type α, a list of α gives a number". The Π comes from polymorphism, the `List α` from λω.
- Many languages with generics can't take `List` itself as a parameter; Haskell and Scala can.

**S11.3: Mini ID card** (~15 s)
- **Name:** λω, "types depending on types"
- **Extended to:** System Fω (Girard, 1972)
- **New:** type constructors, kinds, □
- **Rules:** seven, most of them working on two floors
- **Kept:** Subject Reduction, every computation ends, types unique up to conversion

---

## S12. Outro (~40 s)
- The Level Tower, the Rule Wall with its seven cards, and the Dependency Grid.
  - VO: "Let types take types as inputs, and you get type constructors. They need kinds, and kinds need a box. Types are no longer handed in from outside: the system derives them, with rules that work on two floors at once. And because types can compute, one more rule says that a type and what it computes to are the same."
- The grid's last dark cell glows faintly: *types depending on terms*.
  - VO: "Terms on terms, terms on types, types on types. One combination is left: a type that depends on a term. That's where type theory goes next."
- Final card: title and subtitle.

---

## Appendix A: Facts to confirm before building
- [ ] **Page numbers.** Chapter 4 is book pp. 85–101 (PDF pp. 114–130 of the copy in this repo). It is never cited on screen.
- [ ] **Source quirks, not to copy:**
  - The text extraction shows the turnstile as `⊣`; it is `⊢`.
  - The source's derivation line numbers (1)–(20) and puzzle labels (?1)–(?4) can be used on screen as plain labels, since they don't point at the source.
- [ ] **"Every computation ends" and Church–Rosser for λω.** The source only says λω has "the majority of the nice properties" and states Uniqueness of Types up to Conversion. Strong normalisation and Church–Rosser are standard results for λω as a corner of the λ-cube (Barendregt, 1992, "Lambda calculi with types"). Cite that on screen; don't attribute it to the source.
- [ ] **Girard's result** (the source): the functions definable in Fω are exactly those provably total in higher-order arithmetic. Say "higher-order arithmetic", not "second-order".
- [ ] **Haskell kind syntax.** `:kind Maybe` in GHCi prints `Maybe :: * -> *` with the default `StarIsType`; recent GHC versions can also print `Type -> Type`. Keep the screen to the Haskell 98 report's `* -> *` and don't claim what a particular GHC version prints.
- [ ] **"Many languages with generics can't take List itself as a parameter."** True for Java, C#, TypeScript and Go (no higher-kinded type parameters); Haskell and Scala support them. Name only Haskell and Scala on screen.
- [ ] **List in λω.** `List` is not built into λω; it is assumed as a declaration `List : ∗ → ∗` in the context, the same way the source assumes `nat : ∗`. Show the declaration on the shelf whenever `List` appears.
- [ ] **The junk example in S9.3** uses `y : β` as the misplaced argument. The source only says "M not of type ∗". Check the context on screen declares `y : β`.
- [ ] **"Proof assistants" (S8.2).** The source says a computer program can fill in the omitted steps. The VO's link to proof assistants is ours. Keep it general and name none.
- [ ] **Exercise-derived material** (Twice on types, the kind quiz, conversion backwards, the roof) gets **no source label** on screen. Every answer has been checked by hand; see Running examples.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| `λω` | "lambda omega" |
| `Fω` | "F omega" ("system F omega") |
| `∗` | "star" (`α : ∗` = "alpha is a type") |
| `□` | "box" |
| `∗ → ∗` | "star to star" |
| `λα : ∗. α → α` | "the function taking a type alpha to alpha-to-alpha" |
| `A : B` | "A has type B" (one floor up) |
| `=β` | "beta-equal" or "the same, up to computing" |
| `Γ ⊢ A : B` | "in context gamma, A has type B" |
| (sort), (var), (weak), (form), (appl), (abst), (conv) | "the sort rule", "the variable rule", "weakening", "the formation rule", "application", "abstraction", "conversion" |
| Girard | "zhee-RAR" |
| Barendregt | "BAR-en-drekht" |
| Peyton Jones | as written |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "the next/previous chapter", "exercise" or "figure".
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
types-from-types/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse from the existing draw kit:** `term()` with binding and type wires, type badges and plugs, the context shelf, rule cards, derivation trees, flag blocks, the judgement template, the Dependency Grid, the checklist, the ID card. `tcard` (a lilac type card) becomes the card fed into Type Machines.
- **Kit changes and new pieces:**
  - rose colour for kinds and □, so `term()` can colour a kind
  - the Type Machine (hopper and chute labelled with kinds; machine-shaped hopper for higher kinds; red jam)
  - the Level Tower (four floors, `A : B` arrows, judgement chains)
  - the Sort Dial on rule cards
  - Three Panels (Subject Reduction / Type Reduction / Conversion)
  - flag derivations that are longer (up to ~10 lines); check they fit at the usual type size
- **Voice:** Clyde on `eleven_v4` for the final render, as in the last deck. Reuse the existing SFX set.
- **Pacing:** keep the short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).
- **Pause-and-try beats (S4.3, S5.3) need real silence.** Last time a `[long pause]` tag gave only ~1.5 s. Instead, split the narration at the pause and pad ~3 s of silence into the audio file (or give those two scenes an explicit hold), so the countdown matches an actual gap.

## Appendix D: Open decisions
- **Title.** "Types From Types" is the working title. Alternatives: "Machines That Make Types", "Kinds of Types", "Types That Compute".
- **Length of the recap (S1).** At 1.5 min it makes the video standalone. It could shrink to ~45 s if the audience is known to have seen simple types.
- **How much derivation to show (S5–S7).** The source walks through 20 numbered lines. The outline shows them all, but flags only (trees just for S5.3 and S6.2). Trimming S6.3 or S7.3 to shortened form would save ~45 s.
- **Polymorphism in S11.** λω itself has no polymorphism, but `length` needs it. The outline explains it in one line ("for every type α"). If that feels too quick, drop the `length` example and keep only Haskell's kinds.
- **Source credit.** The rule is not to mention the source on screen. Is a single end-credit line naming the source text wanted, or nothing at all? The default is nothing.
