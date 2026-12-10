# For Every Type
### The second-order typed lambda calculus: functions that take types as inputs
*An explainer for Chapter 3, "Second order typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 69–84 (PDF pp. 98–113 of `material/nederpelt_geuvers__type_theory_and_formal_proof_an_introduction.pdf`).*

A rendered video (Remotion, 1920×1080) of 35 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 35 files `F01.mp3` … `F35.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It makes no callbacks to other videos and names no series. Everything it needs is introduced on screen, including the short recap of simple types (S1), stated as plain facts.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 3.x" or "Figure 3.x". Section tags like *[§3.4]* in this outline are production notes only. Citations of *other* works are fine where the recorded voice makes them (Appendix D).
- **No people beyond what the recorded voice already names:** Girard (and Jean-Yves Girard), Reynolds (John Reynolds), Bertrand Russell, Lafont and Taylor, and Ackermann in "Ackermann's function". The old deck's other on-screen citations (Wells, Milner, Damas, Tait, Whitehead, Böhm & Berarducci) are dropped; the facts stay, unnamed (Appendix D). Anything drawn is an object, a card or a diagram, never a figure.
- **Forward references are dropped** on screen. The recorded outro ends on a tease ("What if types could depend on things too? That's where type theory goes next."); the voiceover is fixed, so it stays as said, and the screen names nothing and promises no sequel (Appendix D).
- **Notation exactly as fixed below** (*Notation on screen*): `λα : ∗. M`, `Πα : ∗. A`, `Γ ⊢ M : A`, `A[α := B]`, `→β`, `↠β`, the turnstile `⊢` (never `⊣`), and `λx : α` in Add (never the source's `λx : Nat`).
- **The voiceover is fixed.** Same 35 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`jam (12.80 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "stuck" (11.2 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds; only the final title card holds about 1.5 s).
- **One pause beat** (S8.2, F24). Its recording has no `<gap 4>`: the voice says "Pause the video, and count", then about 1.6 s of recorded silence before "Five". The countdown ring runs over that recorded silence, not over 4 s, and nothing else moves while it is up (Appendix D).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a type flowing into the holes of a term, a binder's reach, a flag folding into a type, a derivation growing. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below (the pour slot, the Dependency Grid, the context shelf, the rule wall) and the callbacks named as callbacks (S4-1 → S1-2, S6-2 → S3-2, S8-1 → S5-2, S12-1 → S0-1).
  - Metaphors, where a slide uses one, come from **moulds and casting**: castings ejected from one mould, constants melted out into cavities, a sprue tree that fills every cavity from one pour, sand knocked off a casting, the two halves of a flask, a pour diverted to one of two cavities, a cavity no casting can fill. Plain diagram motion (terms morphing, rules lighting, derivations growing) needs no metaphor.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11): no conveyor, no staircase, no lidded boxes, no claim tickets, no *VERIFIED* stamp. ✓ and ✗ are small marks, never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11 and *Sketches Are Cheap*: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Nothing moves during the pause beat's silence except the countdown ring.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linear-gradient-tint`: a binder's reach, teal where α is bound, shading to red where it has escaped (S3-1);
    - `pattern`: one tuple component repeated into an endless tuple, one entry per type (S3-3);
    - `lut`: substitution `A[α := B]` as one colour lookup that turns every α into nat at once (S4-2);
    - `noise`: junk declarations as casting sand, knocked off a judgement that stays clean (S6-3);
    - `linear-progressive-blur`: the functions λ2 can define running "far beyond" into the distance (S9-4);
    - `linear-gradient`: the spectrum from simple types (inference automatic) to full λ2 (undecidable), with real languages stopping just short (S10-4).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.12 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:50.6 of recorded speech (890.6 s over 35 frames), about **15:13** with ~0.65 s per scene for tails and gaps. 13 sections, 35 slides. |
| **Assumed audience** | Programmers who are comfortable with functions and have met generics or type parameters in some language. No logic or formal-methods background is assumed, and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | With simple types, every function is stuck at one type: there is an identity on numbers and another on booleans, but no single identity function. Let terms take *types* as inputs (`λα : ∗.`) and that one function exists. Its type needs a new binder, `Π`, "for every type α". Two new rules and a formation rule are enough, all the good properties of simple types survive, and the system becomes vastly more expressive: numbers, booleans and data structures can be built from types alone. The price is that types can no longer be inferred automatically. |
| **One-line answer** | λ2 adds second-order abstraction `λα : ∗. M` and application `M B` (B a type), with `(λα : ∗. M)B →β M[α := B]`. Such terms have Π-types: `λα : ∗. λx : α. x : Πα : ∗. α → α`. The rules are (var), (appl), (abst), plus **(form)**, **(appl2)** and **(abst2)**. Contexts declare type variables (`α : ∗`) before using them. Uniqueness of Types, Subject Reduction and Strong Normalisation all still hold. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover or on screen in the old deck):**
- **∗ ("star"):** the type of all types. `α : ∗` reads "α is a type".
- **First-order dependency:** a term depending on a term (`λx : σ. M` depends on `x`). **Second-order dependency:** a term depending on a type (`λα : ∗. M` depends on `α`).
- **Second-order abstraction / application:** `λα : ∗. M` and `M B`, where `B` is a type. Also called type-abstraction and type-application.
- **Polymorphic:** a function that works uniformly at every type, such as the **polymorphic identity** `λα : ∗. λx : α. x`.
- **Π-type:** `Πα : ∗. A`, "for every type α, an A". The type of a function from types to terms. Pronounced "pi". Also called a *product type*.
- **λ2:** "lambda two", the name of the system. Also known as **System F** (Girard's name).
- **λ2-context:** a context in which every variable, term or type, is declared before it is used.
- **Legal:** a term that has some type in some λ2-context.
- **Inhabitant:** a term of a given type. A closed inhabitant uses no free variables.
- **Parametric:** a polymorphic function that treats the type as a sealed box and cannot inspect it.
- **Impredicative:** a definition that talks about a collection that includes the thing being defined.

### Notation on screen
- **Standard notation:** `λα : ∗. M`, `Πα : ∗. A`, `Γ ⊢ M : A`, `A[α := B]`, `→β`, `↠β`, `=β`, always with a plain-English subtitle the first time. The turnstile is `⊢`. `Π` is subtitled "for every" the first few times.
- **Grammar:** `T = V | T → T` for simple types; `T2 = V | T2 → T2 | Πα : ∗. T2` for λ2.
- **Conventions:** application groups left, arrows group right, and runs of binders combine: `Πα, β : ∗. α → β → α` means `Πα : ∗. Πβ : ∗. α → β → α`; `λx, y : α.` means `λx : α. λy : α.`
- **Rules** are shown as cards, premisses over a line over the conclusion, each next to a worked instance. Derivations use **flag notation**: each declaration is a flag whose pole runs down beside the lines that may use it.
- **Terms are set in JetBrains Mono** (ligatures off). **Mono rules:** write 1/2, never ½; use ⇒ (never ⟹) for "becomes" in captions; `↦` only in "n ↦ n + 2".
- **Never more than ~3 lines of formal definition** on screen at once, and never more than ~4 lines of prose beside a term.

### Visual language
- **Canvas:** near-black ground (#16181d), ink #ebe7e0, flat pastel shapes, rounded cards. Figtree for words, JetBrains Mono for terms and types.
- **Colour code, fixed for the whole video** (the old deck's, unchanged):
  - **Paper grey #c9ced6:** ordinary maths, term variables, and the (var) rule.
  - **Blue #6aa9ff:** first-order abstraction (the `λx : σ.` binder) and the (abst) rule.
  - **Amber #ffbf5e:** application, the (appl) rule, the redex glow, and goals still owed (`?`).
  - **Lilac #b39dff:** **types**: every type badge, every `: σ`, every arrow type, every type card passed as an argument.
  - **Teal #3fd1c0:** **second order**: the `λα : ∗.` binder, the `Π` binder, `∗` itself, type arguments going in, the star-shaped pour slots, and the three new rules (form), (appl2), (abst2).
  - **Slate #9aa3b5:** the context Γ, its shelf and its flags.
  - **Gold #e8c35a:** logic readings (⊥, "every proposition is true").
  - **Green #5fd99a:** legal, ✓, and properties that carry over.
  - **Red #ff6b6b:** a type mismatch, an escaped variable, an illegal context, and the cost (undecidable inference).
- **Binding wires:** each term binder gets its own pastel hue (#ff9f6b, #ee8fd8, #c7e36a, #8fd0ff), with thin arcs *above* the text to its bound occurrences. Type binders (`λα : ∗.`, `Π`, `α : ∗` in a context) get teal wires (#3fd1c0, #8be6d8, #1fa898, #b7f0e6) drawn *below* the text, running into the type annotations. That is the visual point of λ2: wires from a type binder land inside the types.
- **Motion:** terms and judgements morph in place, never cut; one new idea per beat; every rule beside a worked instance.

### Recurring elements
1. **The pour slot.** A polymorphic term is a card with a teal star-shaped slot on its top edge, the gate of a mould. A lilac type card (`nat`, `bool`, `nat → bool`) drops in, the type flows down the teal wires into every `α`, and the slot closes: the term is now an ordinary simply typed one. A Π-typed badge carries the same slot: feeding the term a type feeds the badge too (`Πα : ∗. α → α` ⇒ `nat → nat`). The recorded voice names it once ("or it wouldn't fit the slot", F13). First appears in S0-1.
2. **The Dependency Grid.** A 2×2 grid: rows *terms* / *types*, columns *depending on terms* / *depending on types*. Simple types light *terms depending on terms* (blue, S0-2, S1-3); λ2 lights *terms depending on types* (teal, S0-2, S2-1). The other two cells stay faint with a `?` until the outro (S12-1), where they glow softly. No later video is named.
3. **The context shelf.** A slate shelf holding declarations as tags, with thin dependency threads from each type back to the `α : ∗` tags it mentions. A legal context has every thread pointing *up* the shelf; a tag shuffled above the type it uses makes its thread point down, snap and glow red. First appears in S1-1; threads from S5-2.
4. **The rule wall.** Rule cards pinned on a wall: (var) grey, (appl) amber, (abst) blue (S1-2), then the teal twins (abst2) (S4-1), (appl2) (S4-2), (form) (S5-3), each under its first-order twin; complete in S5-4 and again in S12-1.

The **countdown ring** (top right, emptying over the recorded silence) is used once, on the pause beat; nothing else is in the top-right corner while it is up.

### Running examples (from the chapter and its exercises; checked by hand when the video was made)
- **The cold-open family:** `λx : nat. x`, `λx : bool. x`, `λx : nat → bool. x`. Many identities, one per type, and no single one.
- **The polymorphic identity:** `I ≡ λα : ∗. λx : α. x : Πα : ∗. α → α`.
  - `I nat →β λx : nat. x`, of type `nat → nat`.
  - `I (nat → bool) →β λx : nat → bool. x`.
- **Twice:** `D ≡ λα : ∗. λf : α → α. λx : α. f(fx) : Πα : ∗. (α → α) → α → α`.
  - `D nat →β λf : nat → nat. λx : nat. f(fx)`.
  - With `suc : nat → nat`: `D nat suc ↠β λx : nat. suc(suc x)`, which maps n to n + 2.
  - Full chain: `D nat suc two →β (λf : nat → nat. λx : nat. f(fx)) suc two →β (λx : nat. suc(suc x)) two →β suc(suc two)`. All four terms have type `nat`.
- **Composition:** `∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx) : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ`. Argument order: f first, then g, and the result is g after f.
- **The wrong guess:** `λα : ∗. λx : α. x : ∗ → (α → α)` breaks under renaming: `λβ : ∗. λx : β. x` is the same term, but would get `∗ → (β → β)`.
- **A λ2-context:** `α : ∗, x : α → α, β : ∗, y : (α → α) → β`, with `dom = (α, x, β, y)`.
- **Data from types alone:**
  - `Nat ≡ Πα : ∗. (α → α) → α → α`; `Zero ≡ λα : ∗. λf : α → α. λx : α. x`; `One ≡ λα : ∗. λf : α → α. λx : α. fx`; `Two ≡ λα : ∗. λf : α → α. λx : α. f(fx)`.
  - `Two nat suc zero ↠β suc(suc zero)`.
  - `Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)`. Then `Suc Zero =β One` and `Suc One =β Two`.
  - `Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)`. (The source prints `λx : Nat`; it must be `λx : α`. Appendix A.2.) `Add One Two ↠β λα : ∗. λf : α → α. λx : α. f(f(fx))`.
  - `Bool ≡ Πα : ∗. α → α → α`; `True ≡ λα : ∗. λx, y : α. x`; `False ≡ λα : ∗. λx, y : α. y`.
  - `Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x` swaps the two choices.
  - `And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y`: if u is True the answer is v, otherwise False.
- **Falsity:** `⊥ ≡ Πα : ∗. α`. It has no closed inhabitant. But in context `β : ∗, x : ⊥`, the term `x β` has type `β`: from falsity, anything.
- **Self-application, typed:** in context `σ : ∗`, `λx : (Πα : ∗. α → α). x (σ → σ) (x σ) : (Πα : ∗. α → α) → σ → σ`. Erase the types and it is `λx. xx`. `(λx. xx)(λx. xx)` still cannot be typed.

### Pause beat (countdown ring over the recorded silence)
1. **S8.2, Context orders.** In how many orders can `α : ∗`, `β : ∗`, `f : α → β`, `x : α` form a valid λ2-context? *(**Five**: `α β f x`, `α β x f`, `α x β f`, `β α f x`, `β α x f`. α and β must both come before f, and α before x. With α first, the other three can go β f x, β x f or x β f; with β first, α must come next, then f x or x f.)*

---

## S0. Cold open (~0.9 min)

**S0.1: Which one is *the* identity?**
- A shelf of identity functions, each wearing its badge: `λx : nat. x : nat → nat`, `λx : bool. x : bool → bool`, `λx : nat → bool. x : (nat → bool) → nat → bool`, and a trail of dots. With simple types, every function is stuck at one type.
- A general one, `λx : α. x`, with α a fixed but unknown type, won't take a number: socket `α`, argument `nat`, a jam.
- Let the function take the type as an input: a teal `λα : ∗.` on the front, and the identity for each type comes out of one card.

*Voiceover (recorded, F01, 29.4 s; cues jam 12.80 · slot 16.96 · drop 24.20):*
> [curious] Here's the function that hands back whatever you give it. Or rather, here are several of them: one for numbers, one for booleans, one for functions. With simple types, every function is stuck at one type. {jam} A general version, with some fixed type alpha, won't take a number. {slot} [clear, steady voice] What we want is one identity, tuned to a type when you use it. So let the function take the type as an input. {drop} Hand it nat, or bool, or a function type, and out comes the identity for that type.

*Animation, slide S0-1 · Which one is the identity?*
- **The device: one mould replaces a shelf of castings.** On "several" (4.4 s) three grey cast tokens slide onto a shelf, each fused to its lilac badge; they light in turn on "numbers" (5.8 s), "booleans" (6.9 s) and "functions" (8.0 s), and a trail of dots runs off to the right. On "stuck" (11.2 s) a thin weld seam glints where each token meets its badge.
- jam (12.80 s): a card `λx : α. x` slides in with a lilac socket shaped `α`. On "number" (16.2 s) a plug `3 : nat` pushes in, jams, and the socket flashes red: `α ≠ nat`.
- slot (16.96 s): the plug falls away. On "identity" (18.2 s) the card brightens; on "take" (22.4 s) a teal `λα : ∗.` slides onto its front and a teal star-shaped slot opens on its top edge (recurring element 1, first appearance), with a teal wire below the text from `λα` to the `α`.
- drop (24.20 s): on "nat" (24.6 s) a lilac `nat` card drops into the slot, the colour runs down the wire into the `α`, and the card ejects a fresh casting `λx : nat. x` onto the shelf; the slot reopens. The same on "bool" (25.3 s) and "function" (26.0 s) for `bool` and `nat → bool`.
- On "identity" (28.1 s) the three old fused tokens slide off the end of the shelf; the three new castings and their one mould remain.

**S0.2: The promise**
- So far, terms depend only on other terms. Now terms can depend on types.
- That takes one new kind of type and three new rules, and it keeps every guarantee of simple types: unique types, types preserved by computing, computations that always end.
- And it builds numbers, booleans and data structures out of nothing but types.

*Voiceover (recorded, F02, 23.9 s; cues lights 3.84 · pills 10.28 · cards 18.84):*
> So far, terms depend only on other terms. {lights} Now terms can depend on types. That takes one new kind of type and three new rules, {pills} and it keeps every guarantee of simple types: unique types, types preserved by computing, and computations that always end. {cards} And it can build numbers, booleans and data structures out of nothing but types.

*Animation, slide S0-2 · The promise*
- The Dependency Grid (recurring element 2, first appearance) draws itself: rows *terms* / *types*, columns *depending on terms* / *depending on types*, all four cells faint with `?`. On "terms" (0.9 s) the *terms* row label brightens; on "other" (2.4 s) the cell *terms depending on terms* fills blue.
- lights (3.84 s): on "types" (5.4 s) the cell *terms depending on types* fills teal. On "one" (7.1 s) a single teal chip `Π` settles in the corner of that cell; on "three" (8.8 s) three small teal rule cards fan out beside it, unlabelled.
- pills (10.28 s): **the device: a green cord between the two cells.** On "every" (11.0 s) a green cord is drawn from the blue cell to the teal cell. Three green beads slide along it from blue to teal, one on each word: *unique types* on "unique" (13.4 s), *types preserved by computing* on "preserved" (14.7 s), *computations end* on "end" (18.0 s). Each bead's label stays beside the cord.
- cards (18.84 s): three cards rise out of the teal cell: *Nat* on "numbers" (19.6 s), *Bool* on "booleans" (20.4 s), *List* on "data" (21.3 s), each printed only with a tiny teal Π-type. On "nothing" (22.6 s) the cell beneath them is shown to hold only `Π`, `∗` and `→`: *nothing but types*. The two other cells stay faint.

---

## S1. Simple types in ninety seconds (~1.5 min) *[recap; needed because the video is standalone]*

**S1.1: Types and judgements**
- Types are built from type variables with a single arrow: `T = V | T → T`. `σ → τ` is the type of functions from σ to τ.
- A judgement `Γ ⊢ M : σ`: *in context Γ, term M has type σ*. The context lists the types of the free variables.
- Every binder carries the type of its variable: `λx : σ. M`.

*Voiceover (recorded, F03, 21.7 s; cues judge 10.40 · binder 18.64):*
> A quick recap of simple types. Types are built from type variables with a single arrow: sigma to tau is the type of functions from sigma to tau. {judge} A judgement says: in this context, this term has this type. The context lists the types of the free variables. {binder} And every lambda carries the type of its variable.

*Animation, slide S1-1 · Types and judgements*
- **The device: a type growing from its grammar.** The rule `T = V | T → T` sits at the top. On "variables" (3.9 s) three lilac leaves fall into place, `α`, `β`, `γ`; on "arrow" (5.3 s) an arrow node joins `α` and `β` into `α → β`; on "sigma" (8.9 s) a second arrow joins that to `γ`, `(α → β) → γ`, and a caption reads *σ → τ: functions from σ to τ*.
- judge (10.40 s): the tree shrinks to the corner; `Γ ⊢ M : σ` types in. Braces draw under it in turn: *context* on "context" (12.3 s), *term* on "term" (13.4 s), *type* on "type" (14.3 s).
- On "free" (17.2 s) `Γ` opens into the slate context shelf (recurring element 3, first appearance) holding `x : σ` and `y : τ`, with faint lines to the free `x` and `y` in M.
- binder (18.64 s): `λx : σ. M` writes below. On "lambda" (19.2 s) the blue λ lights and its `: σ` annotation clips on beside it; on "variable" (20.9 s) a blue binding wire arcs from `λx` to the `x` in M.

**S1.2: Three rules, and flags**
- **(var)** a variable has the type its declaration says.
- **(appl)** if `M : σ → τ` and `N : σ`, then `MN : τ`.
- **(abst)** if `M : τ` when `x : σ`, then `λx : σ. M : σ → τ`: the declaration moves off the context into the λ.
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside every line that may use it.
  ```
  (var)   Γ ⊢ x : σ            if x : σ ∈ Γ
  (appl)  Γ ⊢ M : σ → τ   Γ ⊢ N : σ   ⇒   Γ ⊢ MN : τ
  (abst)  Γ, x : σ ⊢ M : τ             ⇒   Γ ⊢ λx : σ. M : σ → τ
  ```

*Voiceover (recorded, F04, 33.9 s; cues appl 6.80 · abst 13.36 · flags 26.08):*
> Three rules. The variable rule: a variable has the type its declaration says. {appl} The application rule: a function from sigma to tau, applied to a sigma, gives a tau. {abst} The abstraction rule: if M has type tau, assuming x has type sigma, then lambda x, M is a function from sigma to tau, and the assumption moves into the lambda. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.

*Animation, slide S1-2 · Three rules, and flags*
- The rule wall (recurring element 4, first appearance): three cards pin up, one per rule. On "variable" (3.4 s) the grey (var) card; beside it the shelf holds `x : σ`, and on "says" (5.7 s) the `σ` copies down from the shelf onto a lone `x`.
- appl (6.80 s): the amber (appl) card. **The device: types cancelling.** `M : σ → τ` and `N : σ` sit side by side; on "applied" (10.6 s) they slide together and the two σ's meet and cancel in a small amber flash; on "gives" (12.0 s) only `τ` is left on the badge of `MN`.
- abst (13.36 s): the blue (abst) card. On "assuming" (17.0 s) `x : σ` sits on the shelf above `M : τ`; on "lambda" (19.3 s) a blue `λx` forms in front of M; on "moves" (24.1 s) the tag lifts off the shelf, flies into the λ as `λx : σ.`, and the badge becomes `σ → τ`.
- flags (26.08 s): the wall slides left. On "flag" (30.0 s) a slate flag `x : σ` rises on the right; on "pole" (30.8 s) its pole grows downward; on "every" (32.2 s) three lines beside the pole light one by one, and a fourth line, below the pole's foot, stays dim.

**S1.3: Safe, and rigid**
- Three guarantees: **Uniqueness of Types** (every term has at most one type), **Subject Reduction** (computing never changes a type), **Strong Normalisation** (every computation ends).
- Dependency Grid: simple types live in *terms depending on terms*. `λx : σ. M` abstracts a term variable; `MN` feeds in a term. This is *first order*.
- But rigid: each function is built for one type, and stays there. And weak: on numbers, add and multiply, and not much else.

*Voiceover (recorded, F05, 29.2 s; cues grid 10.00 · rigid 20.32 · weak 25.20):*
> What do simple types buy? Every term has at most one type. Computing never changes a type. And every computation ends. {grid} Here, terms depend only on terms: a lambda abstracts a term variable, and application feeds in a term. That's called first order. {rigid} But it's rigid: each function is built for one type, and stays there. {weak} And on numbers, you can add and multiply, and not much else.

*Animation, slide S1-3 · Safe, and rigid*
- A short reduction, `(λx : nat. x) three →β three`, with its lilac `nat` badge. On "one" (3.9 s) a second badge tries to clip on and slides off; on "never" (5.8 s) the badge rides along the `→β` arrow unchanged; on "ends" (9.0 s) the arrow stops at a small end bar. Three green labels collect below: *Uniqueness of Types*, *Subject Reduction*, *Strong Normalisation*.
- grid (10.00 s): the Dependency Grid returns small. On "lambda" (13.5 s) its blue cell lights with `λx : σ. M` inside; on "application" (16.3 s) an amber arrow from *term* to *term* in the cell; on "first" (19.0 s) the label *first order*.
- rigid (20.32 s): **the device: copies multiplying.** One identity token, `λx : nat. x`, sits alone. On "built" (22.5 s) it is shown fixed to its badge; on "one" (23.0 s) a copy splits off with a new badge, `bool`, then another, `nat → nat`, then more, each a separate token; on "stays" (24.0 s) the row runs off screen: *one copy per type*.
- weak (25.2 s): a strip of number functions, *for example*: on "add" (26.5 s) *addition* lights, on "multiply" (27.3 s) *multiplication*; on "else" (28.7 s) the rest of the strip, unlabelled, stays dark.

---

## S2. Terms that take types (~1.4 min) *[§3.1]*

**S2.1: The polymorphic identity**
- `λα : ∗. λx : α. x`. The first, teal binder abstracts over a **type**; the second takes a value of that type.
- `∗` is the type of all types, so `α : ∗` reads "α is a type". On its own it isn't an identity yet.
- Apply it to a type and compute:
  ```
  (λα : ∗. λx : α. x) nat          →β  λx : nat. x
  (λα : ∗. λx : α. x)(nat → bool)  →β  λx : nat → bool. x
  ```
- A term that depends on a type: **second order**. The grid's teal cell lights.

*Voiceover (recorded, F06, 33.1 s; cues star 7.76 · nat 17.44 · fun 25.36 · second 29.36):*
> Here it is: lambda alpha, lambda x of type alpha, x. The first lambda takes a type. {star} Its own type is star, the type of all types: alpha, star, just says alpha is a type. On its own, it isn't an identity yet. {nat} Hand it a type, say nat, and compute: the nat flows into every alpha, and out comes the identity on numbers. {fun} Hand it nat to bool, and you get the identity on functions. {second} A term that depends on a type: that's called second order.

*Animation, slide S2-1 · The polymorphic identity*
- The term writes itself: the teal `λα : ∗.` on "lambda" (1.1 s), the blue `λx : α.` on "lambda" (2.3 s), with a teal wire below the text from `λα` to the `α` in `: α` and a blue wire above from `λx` to the final `x`. On "first" (5.8 s) the teal binder brightens.
- star (7.76 s): **the device: ∗ as a container of types.** On "star" (9.0 s) the `∗` lifts out of the term and grows into a large teal star outline; on "all" (10.2 s) lilac type cards `nat`, `bool`, `nat → bool` and a few unlabelled ones slide inside it. On "says" (12.7 s) the star shrinks back into the term and the caption reads `α : ∗` *α is a type*. On "identity" (16.3 s) the term's card shows its empty pour slot (recurring element 1): no casting yet.
- nat (17.44 s): on "nat" (18.9 s) the `nat` card drops into the slot; on "flows" (21.1 s) the lilac runs down the teal wire into the `α`; on "numbers" (24.4 s) the line `(λα : ∗. λx : α. x) nat →β λx : nat. x` completes.
- fun (25.36 s): on "bool" (26.3 s) a `nat → bool` card drops in, and on "functions" (28.2 s) `λx : nat → bool. x` appears below.
- second (29.36 s): the grid slides in at the side; on "type" (30.7 s) its teal cell *terms depending on types* lights, and on "second" (32.2 s) the label *second order* appears.

**S2.2: Twice**
- Applying a function twice, in simple types: for `F : σ → σ`, `λx : σ. F(Fx)`. Fine, but only for one fixed σ and one fixed F.
- Abstract over both, the type first, then the function: `D ≡ λα : ∗. λf : α → α. λx : α. f(fx)`.
- `D nat →β λf : nat → nat. λx : nat. f(fx)`: "apply twice", for numbers. `D nat suc ↠β λx : nat. suc(suc x)`: the function n ↦ n + 2.
- One type argument, then two term arguments.

*Voiceover (recorded, F07, 26.7 s; cues def 9.60 · nat 15.28 · suc 19.20 · args 23.60):*
> A second example: applying a function twice. In simple types you can write it, but only for one fixed type and one fixed function. {def} Abstract over both: first the type, then the function. Call it D. {nat} Give it nat, and you get apply-twice, for numbers. {suc} Give it the successor function too, and you get the function that adds two. {args} One type argument, then two term arguments.

*Animation, slide S2-2 · Twice*
- `λx : σ. F(Fx)` on a grey card. On "twice" (2.7 s) a small arc hops from `x` to `Fx` to `F(Fx)`.
- **The device: abstraction as melting out the fixed parts into cavities.** On "fixed" (6.8 s) `σ` and both `F`s are shown as solid cast metal, darker and slightly raised.
- def (9.60 s): on "type" (11.8 s) the `σ` melts out, leaving teal cavities shaped `α`, and `λα : ∗.` forms at the front; on "function" (12.9 s) the two `F`s melt out into cavities shaped `f`, and `λf : α → α.` forms. The card now reads `D ≡ λα : ∗. λf : α → α. λx : α. f(fx)`.
- nat (15.28 s): on "nat" (15.7 s) lilac `nat` refills the α cavities: `D nat →β λf : nat → nat. λx : nat. f(fx)`; on "apply-twice" (16.9 s) the caption *apply twice, for numbers*.
- suc (19.20 s): on "successor" (19.8 s) `suc` refills the f cavities: `D nat suc ↠β λx : nat. suc(suc x)`; on "two" (22.8 s) the caption *n ↦ n + 2*. args (23.60 s): on "type" (23.8 s) one teal bracket spans the type argument, and on "term" (25.5 s) two blue brackets span the term arguments.

**S2.3: Composition**
- `∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx)`: three type arguments, then f, then g, and the result is g after f.
- Fed `A B C F G`, it computes to `λx : A. G(F x)`: from A to B, then B to C, one arrow straight across.
- This is what programmers call generics: write the code once, and pass in the types.

*Voiceover (recorded, F08, 24.0 s; cues feed 8.40 · pic 13.68 · gen 18.72):*
> And composition: three type arguments, then two functions, f and g, and the result is g after f. {feed} Feed it three types and two functions, and it computes to exactly the composite. {pic} From A to B, then from B to C: one arrow straight across. {gen} This is what programmers call generics: write the code once, and pass in the types.

*Animation, slide S2-3 · Composition*
- The term builds left to right: on "three" (1.5 s) the three teal binders `λα, β, γ : ∗.`; on "f" (4.3 s) `λf : α → β.`; on "g" (4.8 s) `λg : β → γ.`; on "after" (7.0 s) the body `g(fx)` glows, `f` inside, `g` outside.
- feed (8.40 s): five argument cards line up: `A`, `B`, `C` on "three" (8.8 s), `F`, `G` on "functions" (9.8 s). On "composite" (12.2 s) the term computes to `λx : A. G(F x)`.
- pic (13.68 s): **the device: the arrow triangle.** Three dots, A, B and C. On "A" (13.9 s) the arrow `F` draws from A to B; on "C" (15.8 s) `G` from B to C; on "arrow" (16.9 s) a third arrow draws straight from A to C, labelled `λx : A. G(F x)`.
- gen (18.72 s): on "generics" (20.2 s) the three teal binders slide out of the term and line up as a parameter list `⟨α, β, γ⟩`, captioned *what programmers call generics* (*illustration*). On "once" (22.0 s) the body is outlined once; on "types" (23.3 s) the parameter list slides back into the term's front.

---

## S3. What type does it have? (~1.3 min) *[§3.2]*

**S3.1: A tempting guess, and why it fails**
- We know `λx : α. x : α → α`, so guess `λα : ∗. λx : α. x : ∗ → (α → α)`: "takes a type, returns an α → α".
- Rename the bound α to β. The term is the same term (renaming a bound variable changes nothing), but the guessed type becomes `∗ → (β → β)`, a different type.
  ```
  λα : ∗. λx : α. x  :  ∗ → (α → α)
          ≡                  ≢
  λβ : ∗. λx : β. x  :  ∗ → (β → β)
  ```
- Diagnosis: on the left, α is **bound**; on the right, it has **escaped**. The binding wire from `λα` stops at the colon.

*Voiceover (recorded, F09, 26.0 s; cues guess 6.56 · rename 11.44 · escape 20.80):*
> What type should the polymorphic identity have? We know the inner part has type alpha to alpha. {guess} So here's a guess: it takes a type, and returns an alpha to alpha. {rename} But rename the bound alpha to beta. That's the same term, since renaming a bound variable changes nothing. Yet the guessed type changes. {escape} The problem: on the left, alpha is bound. On the right, it has escaped.

*Animation, slide S3-1 · A tempting guess*
- On "inner" (3.8 s) `λx : α. x : α → α` shows in a small card.
- guess (6.56 s): on "guess" (7.1 s) the full guess types in, `λα : ∗. λx : α. x : ∗ → (α → α)`, with an amber `?`; on "returns" (9.0 s) the `∗ →` and `(α → α)` light in turn.
- rename (11.44 s): on "rename" (11.6 s) a copy drops below and its α's roll over to β like counter wheels, in the term and in the type alike. On "same" (14.6 s) a green `≡` sits between the terms; on "changes" (19.7 s) a red `≢` between the types.
- escape (20.80 s): **`linear-gradient-tint`, the video's only one.** On "left" (22.1 s) the teal wire from `λα` draws below the term and stops dead at the colon. On "bound" (23.3 s) the tint rises over the judgement as a horizontal gradient, teal over the term, still neutral at the colon. On "escaped" (25.2 s) the gradient's far end turns red, so the α's in the type sit in red: past the binder's reach. The tint holds about 3 s and eases off by the end of the scene.

**S3.2: The Π binder**
- A new binder, for types: `Πα : ∗. α → α`, read "for every type α, a function from α to α".
- The α in the type is now bound too, so renaming works on both sides at once: `λβ : ∗. λx : β. x : Πβ : ∗. β → β` is the same judgement.
- The types of the other examples:
  ```
  D : Πα : ∗. (α → α) → α → α
  ∘ : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ
  ```

*Voiceover (recorded, F10, 27.4 s; cues rename 11.76 · more 17.28):*
> The fix is a new binder, for types: pi. Pi alpha, alpha to alpha, reads: for every type alpha, a function from alpha to alpha. {rename} Now the alpha in the type is bound too, so renaming works on both sides at once. {more} Twice gets the type: for every alpha, a function on alpha, to a function on alpha. And composition: for every alpha, beta and gamma.

*Animation, slide S3-2 · The Π binder*
- The guess's `∗ →` slides off the type. On "pi" (3.3 s) a teal `Πα : ∗.` drops onto the front of `α → α`, and a teal wire grows from the Π to both α's in the type. On "every" (7.6 s) the subtitle *for every type α, a function from α to α*.
- rename (11.76 s): **the device: one pour through a sprue tree.** On "bound" (13.4 s) the two teal wires, the term's and the type's, light together and join at a single gate above the judgement, like the sprue tree that feeds every cavity of a mould from one pour. On "renaming" (14.5 s) a `β` is poured into the gate and runs down every branch at once: every α, in the term and in the type, becomes β together. On "once" (16.5 s) a small green `≡` between the old and new judgements.
- more (17.28 s): on "Twice" (17.3 s) `D : Πα : ∗. (α → α) → α → α` slides in with its one teal wire; on "composition" (24.3 s) `∘ : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ`, and on "gamma" (27.1 s) its three teal wires finish drawing.

**S3.3: Why "Π"?**
- Picture a polymorphic function as an endless tuple, with one component for every type: the identity on numbers, the identity on booleans, and so on.
- In mathematics, Π is the product sign, as Σ is the sum sign. A Π-type is the product of all those types; Π-types are also called *product types*.

*Voiceover (recorded, F11, 21.0 s; cues tuple 2.08 · product 12.32):*
> Why the letter pi? {tuple} Picture a polymorphic function as an endless tuple, with one component for every type: the identity on numbers, the identity on booleans, and so on. {product} In mathematics, pi is the product sign, the way sigma is the sum sign. A pi-type is the product of all those types.

*Animation, slide S3-3 · Why "Π"?*
- `Πα : ∗. α → α`, large, centre.
- tuple (2.08 s): **`pattern`, the video's only one.** On "Picture" (2.1 s) the type slides up and an opening bracket `(` appears below it with one component tile, `λx : · . x ,`. On "endless" (4.2 s) that single tile is fed to `pattern` and repeats into a strip that runs off the right edge, scrolling slowly left (`offsetU`). Labels for the type in each tile are plain DOM over the strip, not tiled: `nat` on "numbers" (8.7 s), `bool` on "booleans" (10.2 s), `nat → bool` on "on" (11.5 s), and `…` for the rest. The strip freezes by 11.8 s (about 8 s of pattern).
- product (12.32 s): on "product" (14.2 s) a large `Π` appears beside a large `Σ`, captioned *product* and *sum*; on "sum" (16.5 s) the Σ dims and slides away. On "product" (19.3 s) the Π moves over the frozen strip, spanning all of it, and the caption reads *Π-types: product types*.

---

## S4. Two new rules (~0.9 min) *[§3.3]*

**S4.1: (abst2)**
- The second-order abstraction rule, twin of (abst):
  ```
  (abst2)   Γ, α : ∗ ⊢ M : A
            ─────────────────────────────
            Γ ⊢ λα : ∗. M : Πα : ∗. A
  ```
- Instance: `α : ∗ ⊢ λx : α. x : α → α`, so `⊢ λα : ∗. λx : α. x : Πα : ∗. α → α`. The declaration moves off the context into the λ, as before, but it is a *type* declaration, and the type gains a Π where (abst) would add an arrow.
- New: contexts can now hold type declarations, `α : ∗`.

*Voiceover (recorded, F12, 27.8 s; cues inst 14.24 · ctx 24.48):*
> Now the rules. The second-order abstraction rule is a twin of the ordinary one. If M has type A, assuming alpha is a type, then lambda alpha, M has type pi alpha, A. {inst} The declaration moves off the context and into the lambda, just as before. But this time it's a type declaration, and the type gains a pi instead of an arrow. {ctx} So contexts can now hold type declarations too.

*Animation, slide S4-1 · (abst2)*
- **The device: twin cards laid over each other.** The (abst) card (from the rule wall) and a new teal (abst2) card rise side by side; on "twin" (4.0 s) the teal one slides over the blue one, translucent, so their shapes line up: premiss over line over conclusion, and only the parts that differ glow.
- The teal card fills in: the premiss `Γ, α : ∗ ⊢ M : A` on "assuming" (7.8 s); the conclusion `Γ ⊢ λα : ∗. M` on "lambda" (10.0 s); its type `Πα : ∗. A` on "pi" (12.2 s). The two cards part, and (abst2) pins up under (abst) on the wall.
- inst (14.24 s): the instance. On "moves" (15.0 s) the `α : ∗` tag lifts off the shelf and lands as the `λα : ∗.` binder, the same move as S1-2's (callback). On "pi" (22.6 s) a teal `Π` grows at the front of the type `α → α`; at the same spot on the faint (abst) instance beside it, on "arrow" (23.5 s), an arrow `σ →` grows instead.
- ctx (24.48 s): on "type" (26.2 s) the shelf shows two kinds of tag side by side, `x : σ` (slate) and `α : ∗` (slate with a teal edge).

**S4.2: (appl2)**
- The second-order application rule:
  ```
  (appl2)   Γ ⊢ M : Πα : ∗. A     Γ ⊢ B : ∗
            ───────────────────────────────
            Γ ⊢ M B : A[α := B]
  ```
- `A[α := B]`: the type A, with B in place of α. Instance: `I : Πα : ∗. α → α` and `nat : ∗` give `I nat : nat → nat`.
- The side condition matters: B has to be a type, `B : ∗`, or it wouldn't fit the slot.

*Voiceover (recorded, F13, 23.1 s; cues inst 12.80 · side 18.00):*
> And the second-order application rule. If M has type pi alpha, A, and B is a type, then M applied to B has type A, with B in place of alpha. {inst} The polymorphic identity, applied to nat, has type nat to nat. {side} The side condition matters: B has to be a type, or it wouldn't fit the slot.

*Animation, slide S4-2 · (appl2)*
- The teal (appl2) card pins up under (appl). Its first premiss `Γ ⊢ M : Πα : ∗. A` writes on "pi" (4.0 s); the second, `Γ ⊢ B : ∗`, on "B" (6.1 s); the conclusion `Γ ⊢ M B : A[α := B]` on "applied" (8.2 s). On "place" (11.4 s) `A[α := B]` gets its subtitle *A, with B in place of α*.
- inst (12.80 s): the instance. `I : Πα : ∗. α → α`, its badge carrying a pour slot (recurring element 1). On "nat" (15.0 s) a lilac `nat` card drops into the badge's slot.
- **`lut`, the video's only one.** On "type" (15.9 s) a colour lookup table is applied to the badge: a small swatch beside it shows the one entry that changes, teal α ⇒ lilac nat, and every α in the badge turns to `nat` in the same frame, not one by one. On "nat" (16.4 s) the badge reads `nat → nat` and the `Πα : ∗.` prefix folds away. About 2 s of the effect: substitution as one remap of every α at once.
- side (18.00 s): **the side condition.** On "B" (20.1 s) a round grey term card, `three`, approaches the star-shaped slot; on "fit" (22.2 s) it meets the star's points, the slot's outline flashes red, and the card drops back: *B : ∗, a type*.

---

## S5. The system λ2 (~1.7 min) *[§3.4]*

**S5.1: Five ways to build**
- Types: `T2 = V | T2 → T2 | Πα : ∗. T2`. One new way to build a type.
- Terms come in five shapes: a variable; first-order application `MN` (amber) and second-order application `M B` (teal); first-order abstraction `λx : σ. M` (blue) and second-order abstraction `λα : ∗. M` (teal).
- Two kinds of variables: term variables (`x, y, …`) and type variables (`α, β, …`).
- Runs of binders combine: `Πα, β : ∗. α → β → α` means `Πα : ∗. Πβ : ∗. α → β → α`.

*Voiceover (recorded, F14, 30.2 s; cues terms 8.56 · vars 19.84 · runs 27.60):*
> Here's the whole system, called lambda two. Types: type variables, arrows, and now pi-types. {terms} Terms come in five shapes: a variable; two kinds of application, to a term or to a type; and two kinds of abstraction, over a term or over a type. {vars} So there are two kinds of variables: term variables like x and y, and type variables like alpha and beta. {runs} And runs of binders can be written together.

*Animation, slide S5-1 · Five ways to build*
- **The device: a set of moulds for types.** Three open moulds sit in a row, each with a cavity in the shape of one production: a single slot `V` on "variables" (4.9 s), a two-cavity mould joined by `→` on "arrows" (5.9 s), and, new and teal-rimmed, a mould with a `Πα : ∗.` gate and one cavity on "pi-types" (7.3 s). The grammar `T2 = V | T2 → T2 | Πα : ∗. T2` sits above them.
- terms (8.56 s): five term cards in three columns: a grey variable on "variable" (10.7 s); the amber `MN` on "application" (12.4 s) with the teal `M B` on "type" (14.5 s) stacked beneath it; the blue `λx : σ. M` on "abstraction" (16.2 s) with the teal `λα : ∗. M` on "type" (18.8 s) beneath it.
- vars (19.84 s): two trays under the cards. On "term" (22.2 s) `x` and `y` drop into a grey tray; on "type" (24.8 s) `α` and `β` drop into a teal one.
- runs (27.6 s): `Πα : ∗. Πβ : ∗. α → β → α` writes; on "binders" (28.2 s) its two Π's slide toward each other, and on "together" (29.4 s) they merge into one, `Πα, β : ∗. α → β → α`.

**S5.2: Declare before you use**
- Statements now come in two kinds: `M : σ` (a term has a type) and `σ : ∗` (σ is a type).
- Type variables are variables like any other, so they must be declared before anything uses them. **A λ2-context** is built one declaration at a time: the empty context; add `α : ∗` for a new type variable; add `x : ρ` for a new term variable once every type variable in ρ is declared.
- The running context: `α : ∗`, `x : α → α`, `β : ∗`, `y : (α → α) → β`; `dom = (α, x, β, y)`.
- Swap `x : α → α` above `α : ∗` and x uses a type that doesn't exist yet: not a λ2-context.

*Voiceover (recorded, F15, 31.1 s; cues rule 7.12 · build 13.92 · more 21.04 · swap 24.16):*
> Contexts change too. A statement can now say a term has a type, or that something is a type. {rule} And since type variables are now variables like any other, they have to be declared before anything uses them. {build} Start from the empty context. Declare alpha. Now x can have type alpha to alpha. {more} Declare beta, and y can use both. {swap} Swap x above alpha, and x would be using a type that doesn't exist yet. That's not a valid context.

*Animation, slide S5-2 · Declare before you use*
- Two statement forms side by side: `M : σ` on "term" (3.5 s), `σ : ∗` on "something" (5.4 s), the second with its teal `∗`.
- rule (7.12 s): on "declared" (11.4 s) an arrow points up the empty shelf, captioned *declare before you use*.
- build (13.92 s): the context shelf (recurring element 3) with its threads, first used here. On "empty" (14.6 s) the bare shelf; on "alpha" (16.6 s) the tag `α : ∗`; on "x" (18.2 s) `x : α → α` lands below it and a teal thread runs up from its α to the `α : ∗` tag.
- more (21.04 s): on "beta" (21.5 s) `β : ∗`; on "y" (22.4 s) `y : (α → α) → β`, with two threads, one up to α and one up to β. `dom = (α, x, β, y)` fades in beside.
- swap (24.16 s): **the device: a thread that snaps.** On "above" (25.0 s) the `x` tag slides above `α : ∗`; its thread now has to point down, and stretches taut. On "exist" (28.1 s) it snaps, the two ends curling back in red. On "valid" (29.8 s) a small red ✗ and *not a λ2-context*.

**S5.3: The missing rule**
- Lay the rules side by side: (var), (appl), (abst), (appl2), (abst2). There's a gap: (appl2) needs a premiss `B : ∗`, but no rule ever concludes anything of type `∗`. (appl2) could never fire.
- The fix: the formation rule **(form)**: `Γ ⊢ B : ∗` if Γ is a λ2-context and every free type variable in B is declared in Γ. Instance: `α : ∗ ⊢ α → α : ∗`.
- Like (var), it has no premisses, so it only appears at the leaves of a derivation.

*Voiceover (recorded, F16, 26.2 s; cues gap 3.44 · form 13.84 · leaves 21.36):*
> Put the rules side by side, and there's a gap. {gap} The second-order application rule needs to know that B is a type. But no rule ever concludes that something has type star, so that rule could never be used. {form} The fix is a formation rule: B is a type, as long as every type variable in it has been declared. {leaves} Like the variable rule, it has no premises, so it only appears at the leaves.

*Animation, slide S5-3 · The missing rule*
- On "side" (0.7 s) the five rule cards stand in a row; on "gap" (2.5 s) they spread, leaving an empty space at the left end.
- gap (3.44 s): **the device: a scan of every conclusion.** On "know" (5.7 s) (appl2)'s premiss `Γ ⊢ B : ∗` turns amber with a `?`. On "concludes" (8.7 s) a thin amber scan line passes along the bottom of the row, over each card's conclusion (`x : σ`, `MN : τ`, `λx : σ. M : σ → τ`, `M B : A[α := B]`, `λα : ∗. M : Πα : ∗. A`); each one dims as it fails to end in `: ∗`. On "never" (12.3 s) the (appl2) card greys out.
- form (13.84 s): on "formation" (14.8 s) a teal (form) card drops into the gap and (appl2) lights again. On "declared" (20.3 s) its side condition highlights, *every free type variable in B is declared in Γ*, with the instance `α : ∗ ⊢ α → α : ∗`.
- leaves (21.36 s): a small derivation tree grows beside the row, root at the bottom; on "leaves" (25.5 s) its leaves glow, and they are exactly the (var) and (form) lines.

**S5.4: Six rules**
- λ2 has six rules: the three of simple types, and three new ones, a twin for each: (form) beside (var), (appl2) beside (appl), (abst2) beside (abst).
- **Legal:** a term M is legal if there are a λ2-context Γ and a type ρ with `Γ ⊢ M : ρ`.

*Voiceover (recorded, F17, 11.8 s; cues twins 4.20 · legal 7.20):*
> So lambda two has six rules: the three of simple types, {twins} and three new ones, a twin for each. {legal} A term is legal if, in some valid context, it has some type.

*Animation, slide S5-4 · Six rules*
- The rule wall (recurring element 4) completes. On "six" (1.4 s) the wall appears with six pins; on "three" (2.9 s) the top row lights, (var), (appl), (abst).
- twins (4.20 s): on "new" (4.6 s) the three teal cards settle into the row beneath, each under its twin; on "twin" (5.7 s) a short teal stitch joins each pair: (form) to (var), (appl2) to (appl), (abst2) to (abst).
- legal (7.20 s): **the device: a term earning the word *legal*.** A bare term card `M` slides in front of the wall. On "legal" (7.8 s) an empty place for a context and an empty place for a type outline themselves around it; on "context" (9.7 s) a slate shelf `Γ` slides in under it; on "type" (11.1 s) a lilac badge `ρ` clips on, and the judgement reads `Γ ⊢ M : ρ`, *legal*.

---

## S6. A derivation in λ2 (~1.3 min) *[§3.5]*

**S6.1: Typing Twice, goal by goal**
- Goal: `λα : ∗. λf : α → α. λx : α. f(fx) : ?`, in the empty context (nothing assumed).
- The term's shape picks the rule, read upward: a second-order λ, so (abst2): flag `α : ∗`; then two ordinary λs, so (abst) twice: flags `f : α → α` and `x : α`.
- What remains is plain simple types: `fx : α` and `f(fx) : α`, by (appl).
  ```
  α : ∗
  │ f : α → α
  │ │ x : α
  │ │ │ (1) fx : α          (appl)
  │ │ │ (2) f(fx) : α       (appl)
  ```

*Voiceover (recorded, F18, 27.7 s; cues abst2 5.52 · abst 16.56 · appl 21.04):*
> Let's derive Twice's type. Start from what we want, with nothing assumed. {abst2} The term starts with a second-order lambda, so the second-order abstraction rule must come last: raise a flag, alpha is a type, and ask for the type of the body. {abst} Two ordinary lambdas: two more flags, f and x. {appl} What's left is plain simple types: f x has type alpha, and so does f of f x.

*Animation, slide S6-1 · Typing Twice, goal by goal*
- The goal sits at the bottom of an empty frame, with an amber `?` for its type; on "nothing" (4.0 s) a bare shelf above it, empty.
- abst2 (5.52 s): **the device: the term shedding its outer binder as a flag.** On "lambda" (7.3 s) the teal `λα : ∗.` lifts off the front of the term. On "flag" (12.0 s) it rises at the top left as the teal-edged flag `α : ∗`, its pole growing down. On "body" (15.5 s) the shorter goal `λf : α → α. λx : α. f(fx) : ?` appears inside the pole, with its own amber `?`.
- abst (16.56 s): the same twice, faster: on "flags" (18.8 s) `λf : α → α.` peels off and rises as the flag `f : α → α`, and on "x" (20.1 s) `λx : α.` rises as `x : α`, each pole nested inside the last. Only `f(fx)` is left.
- appl (21.04 s): on "f" (23.7 s) line (1) `fx : α` writes beside the innermost pole, with amber links up to the flags `f` and `x`; on "f" (26.3 s) line (2) `f(fx) : α`, linked to the flag `f` and to line (1).

**S6.2: Types flow down**
- Closing the `x` flag: `λx : α. f(fx) : α → α`.
- Closing the `f` flag: `λf : α → α. λx : α. f(fx) : (α → α) → α → α`.
- Closing the `α` flag turns it into a Π: `λα : ∗. λf : α → α. λx : α. f(fx) : Πα : ∗. (α → α) → α → α`. Exactly the type given in S3.2, now derived.

*Voiceover (recorded, F19, 18.8 s; cues x 2.32 · f 5.60 · pi 10.32 · done 15.36):*
> Now the types flow back down. {x} Closing the x flag gives alpha to alpha. {f} Closing the f flag gives a function on alpha, to a function on alpha. {pi} And closing the alpha flag turns it into a pi: for every type alpha. {done} [satisfied] That's exactly the type we guessed, now derived.

*Animation, slide S6-2 · Types flow down*
- **The device: flags folding into the type.** The flag stack from S6-1 stands with lines (1) and (2).
- x (2.32 s): on "Closing" (2.3 s) the `x` flag lowers, its pole retracting upward; the flag folds into a lilac `α →` that slides onto the front of the type, and on "alpha" (4.0 s) the line reads `λx : α. f(fx) : α → α`.
- f (5.60 s): on "Closing" (5.6 s) the `f` flag folds the same way, into `(α → α) →`; on "function" (7.3 s) the line reads `λf : α → α. λx : α. f(fx) : (α → α) → α → α`.
- pi (10.32 s): on "closing" (10.7 s) the teal `α : ∗` flag folds, but it lands as a teal `Πα : ∗.` instead of an arrow; on "pi" (12.8 s) the line reads `… : Πα : ∗. (α → α) → α → α`.
- done (15.36 s): S3-2's card for Twice, `D : Πα : ∗. (α → α) → α → α`, slides in above (callback). On "guessed" (17.0 s) a thin teal cursor runs along the two types, left to right, each matching symbol blinking once; on "derived" (18.0 s) a small green ✓.

**S6.3: Using it**
- With nothing assumed, `∅ ⊢ D : Πα : ∗. (α → α) → α → α`. By Thinning (junk in the context doesn't matter), it holds in any λ2-context Γ.
- In a Γ where `nat` is a type (`nat : ∗` by (form)), (appl2) gives `D nat : (nat → nat) → nat → nat`.
- With `suc : nat → nat`, (appl) gives `D nat suc : nat → nat`; with `two : nat`, `D nat suc two : nat`. Each argument peels one layer off the type.
  ```
  (5)  ∅ ⊢ D : Πα : ∗. (α → α) → α → α
  (6)  Γ ⊢ D : Πα : ∗. (α → α) → α → α          Thinning
  (7)  Γ ⊢ nat : ∗                               (form)
  (8)  Γ ⊢ D nat : (nat → nat) → nat → nat       (appl2)
  (9)  Γ ⊢ suc : nat → nat
  (10) Γ ⊢ D nat suc : nat → nat                 (appl)
  (11) Γ ⊢ D nat suc two : nat                   (appl)
  ```

*Voiceover (recorded, F20, 30.3 s; cues thin 4.96 · appl2 10.56 · suc 19.36 · two 24.16):*
> Now use it. With nothing assumed, D has this pi type. {thin} Because junk in the context doesn't matter, the judgement holds in any valid context. {appl2} In one where nat is a type, the second-order application rule gives D nat a type: a function on numbers, to a function on numbers. {suc} Add the successor function, and D nat suc maps numbers to numbers. {two} Add the number two, and the whole thing is a number. Each argument peels one layer off the type.

*Animation, slide S6-3 · Using it*
- On "nothing" (1.8 s) line (5), `∅ ⊢ D : Πα : ∗. (α → α) → α → α`, with an empty shelf.
- thin (4.96 s): **`noise`, the video's only one: junk as casting sand.** On "junk" (5.4 s) the shelf fills with grey declarations of no use here (*for example* `y : β → β`, `z : γ`, `δ : ∗`), drawn through `noise` so they read as a heap of sand packed round the judgement. On "matter" (6.9 s) the judgement is lifted clean out of the sand like a casting knocked out of its mould, sand falling away from it and none sticking. On "valid" (9.1 s) the grain fades; the shelf is now just `Γ`, and line (6) reads `Γ ⊢ D : …`. About 3.5 s of noise.
- appl2 (10.56 s): **the device: the type as nested rings, peeled one per argument.** The badge redraws as three nested rings: an outer teal `Πα : ∗.`, a middle `(α → α) →`, an inner `α → α`. On "nat" (11.2 s) line (7) `Γ ⊢ nat : ∗` (form); on "gives" (14.2 s) line (8): the teal ring comes off, and the rest reads `(nat → nat) → nat → nat`.
- suc (19.36 s): on "successor" (19.7 s) line (9) `Γ ⊢ suc : nat → nat`; on "maps" (22.2 s) line (10): the middle ring comes off, `nat → nat`.
- two (24.16 s): on "two" (24.9 s) line (11) `Γ ⊢ D nat suc two : nat`, the last ring off, a lone `nat`. On "peels" (28.2 s) the three removed rings fan out beside the derivation in order.

---

## S7. Computing in λ2 (~0.7 min) *[§3.6]*

**S7.1: Two kinds of β**
- First order, as before: `(λx : σ. M)N →β M[x := N]`. The term flows into the holes.
- **Second order:** `(λα : ∗. M)B →β M[α := B]`. The type flows into the holes, which now sit inside type annotations: `(λα : ∗. λx : α. x) nat →β λx : nat. x`.
- Renaming extends too: bound type variables can be renamed, under `λα : ∗.` and under `Π`, just like bound term variables.

*Voiceover (recorded, F21, 20.2 s; cues type 8.32 · ex 12.84 · rename 15.60):*
> Computing works the same way, at both levels. Apply a term-level lambda to a term, and the term flows into the holes. {type} Apply a type-level lambda to a type, and the type flows into the holes, {ex} which now sit inside type annotations. {rename} And bound type variables can be renamed, just like bound term variables.

*Animation, slide S7-1 · Two kinds of β*
- **The device: a two-part mould.** A casting flask in two halves, split by a horizontal line on "levels" (2.3 s): the upper half labelled *terms*, the lower half *types*.
- In the upper half, `(λx : σ. M)N →β M[x := N]`. On "term" (5.1 s) `N` waits at the gate; on "flows" (6.6 s) it runs into the `x` holes of M, which are cut in the upper half.
- type (8.32 s): in the lower half, `(λα : ∗. M)B →β M[α := B]`. On "type" (10.2 s) `B` waits at a teal gate; on "flows" (11.5 s) it runs into the `α` holes, cut in the lower half.
- ex (12.84 s): on "inside" (13.7 s) the example `(λα : ∗. λx : α. x) nat →β λx : nat. x` lies across both halves, and the one α hole is shown to sit in the annotation `: α`, on the line between the halves.
- rename (15.60 s): on "renamed" (17.4 s) `Πα : ∗. α → α ≡ Πβ : ∗. β → β` writes in the lower half; on "term" (19.0 s) `λx : σ. x ≡ λy : σ. y` in the upper half.

**S7.2: The chain**
- Twice, applied to nat, the successor, and two:
  ```
  D nat suc two
  →β (λf : nat → nat. λx : nat. f(fx)) suc two     a type goes in
  →β (λx : nat. suc(suc x)) two                    a function goes in
  →β suc(suc two)                                  a number goes in
  ```
- Every line has the same type, `nat`. Two ways to know: derive each one (the laborious way), or use **Subject Reduction** once: computing never changes a type.

*Voiceover (recorded, F22, 21.5 s; cues t 4.96 · f 6.64 · n 7.92 · sr 12.24):*
> Here's Twice, applied to nat, the successor, and two. {t} First the type goes in. {f} Then the function. {n} Then the number, leaving the successor of the successor of two. {sr} Every line has the same type, nat. You could derive each one. Or use Subject Reduction once: computing never changes a type.

*Animation, slide S7-2 · The chain*
- `D` on "Twice" (0.5 s), then three argument cards queue to its right: `nat` on "nat" (1.8 s), `suc` on "successor" (2.6 s), `two` on "two" (3.8 s).
- t (4.96 s), f (6.64 s), n (7.92 s): the chain writes downward. On "type" (5.4 s) the `nat` card enters the term and line 2 appears, *a type goes in*; on "function" (7.0 s) `suc` enters, line 3, *a function goes in*; on "number" (8.2 s) `two` enters, line 4 `suc(suc two)`, *a number goes in*.
- sr (12.24 s): **the device: four laborious derivations against one arrow.** On "same" (13.3 s) a lilac `nat` badge appears on each of the four lines. On "derive" (15.4 s) a small derivation tree starts growing beside each line, all four at once, slowly. On "Subject" (17.6 s) they stop and fold away, and one green arrow runs down the right side of the chain, labelled *Subject Reduction*, carrying the `nat` badge from line 1 to line 4; on "never" (20.1 s) a small ✓ at its foot.

---

## S8. What carries over (~0.7 min) *[§3.6]*

**S8.1: What carries over**
- The properties of simple types carry over to λ2 (proofs not shown): Free Variables (every free variable is declared), Thinning (junk in the context doesn't matter), Condensing, Generation (the shape of a term picks its rule), Subterm, Uniqueness of Types, Substitution, Church–Rosser, Subject Reduction, Strong Normalisation.
- One casualty: **Permutation**. A context may be reordered only if the result is still a λ2-context, because a declaration can now depend on an earlier one.

*Voiceover (recorded, F23, 24.8 s; cues more 11.96 · perm 18.48):*
> What about the guarantees of simple types? Almost all of them carry over: every free variable is declared, junk in the context doesn't matter, and the shape of a term picks its rule. {more} Types are unique, substitution and computing preserve types, and every computation ends. {perm} The one casualty is shuffling the context freely, because a declaration can now depend on an earlier one.

*Animation, slide S8-1 · What carries over*
- **The device: properties crossing a border.** Two columns divided by a vertical line, *simple types* on the left, *λ2* on the right; the left column lists the eleven properties. Each line slides across the border when it is named: *Free Variables* on "free" (5.3 s); *Thinning* (with *Condensing*) on "junk" (7.1 s); *Generation* (with *Subterm*) on "shape" (9.6 s). A caption: *proofs not shown*.
- more (11.96 s): *Uniqueness of Types* on "unique" (12.4 s); *Substitution* on "substitution" (13.3 s); *Subject Reduction* (with *Church–Rosser*) on "computing" (14.2 s); *Strong Normalisation* on "ends" (17.7 s). Each turns green as it lands.
- perm (18.48 s): on "shuffling" (19.7 s) *Permutation* starts across, stops at the border and turns amber: *only if the result is still a λ2-context*. On "earlier" (24.0 s) a miniature of S5-2's shelf appears under it and replays the snapped red thread (callback).

**S8.2: Pause and try** *(pause beat)*
- In how many orders can `α : ∗`, `β : ∗`, `f : α → β`, `x : α` make a valid λ2-context? *[countdown ring over the recorded silence]*
- **Five**: `α β f x`, `α β x f`, `α x β f`, `β α f x`, `β α x f`. α and β must both come before f, and α before x.

*Voiceover (recorded, F24, 14.8 s; cues count 6.00 · five 9.36 · why 10.20):*
> Your turn. In how many orders can these four declarations make a valid context? {count} Pause the video, and count. [long pause] ... {five} Five. {why} Alpha and beta must both come before f, and alpha before x.

*Animation, slide S8-2 · Pause and try*
- On "orders" (1.8 s) an empty four-place shelf; on "four" (2.9 s) the four tags drop in, scattered beside it: `α : ∗`, `β : ∗`, `f : α → β`, `x : α`.
- count (6.00 s): on "count" (7.3 s) the countdown ring appears in the top-right corner and empties over the recorded silence (about 1.6 s, until "Five" at 9.4 s). Nothing else moves; nothing else is in the top-right corner.
- five (9.36 s): the ring vanishes. On "Five" (9.4 s) five small shelves drop in a row, each one order: `α β f x`, `α β x f`, `α x β f`, `β α f x`, `β α x f`.
- why (10.20 s): **the device: the precedence graph.** Above the five shelves, the four tags reappear as nodes. On "Alpha" (10.2 s) node α brightens; on "before" (11.9 s) teal arrows draw from α and from β to f; on "x" (14.2 s) a third arrow from α to x. Each of the five shelves briefly shows its order as a path that never runs against an arrow.

---

## S9. Data out of nothing (~2.0 min) *[§3.8 and the closing material]*

**S9.1: Numbers as a type**
- `Nat ≡ Πα : ∗. (α → α) → α → α`: for any type α, given a step function and a starting point, produce an α.
- The numerals: `Zero ≡ λα : ∗. λf : α → α. λx : α. x` returns the start; `One ≡ λα : ∗. λf : α → α. λx : α. fx` applies the step once; `Two ≡ λα : ∗. λf : α → α. λx : α. f(fx)` twice.
- `Two nat suc zero ↠β suc(suc zero)`, which is two.
- No numbers were added to the language. The type is the data type; its values are terms.

*Voiceover (recorded, F25, 30.9 s; cues nums 9.68 · run 21.04 · none 26.72):*
> [curious] Now the surprise. Define a type called Nat: for any type alpha, given a step function and a starting point, produce an alpha. {nums} [clear, steady voice] Its values are the numerals. Zero takes a type, a step, and a start, and returns the start. One applies the step once. Two applies it twice. {run} Hand Two the type nat, the successor function, and zero, and it computes to two. {none} No numbers were added to the language. The type is the data type.

*Animation, slide S9-1 · Numbers as a type*
- On "Nat" (3.2 s) `Nat ≡ Πα : ∗. (α → α) → α → α` writes. Its parts get labels as they are said: `(α → α)` *step* on "step" (5.9 s), the next `α` *start* on "starting" (7.0 s), the last `α` *answer* on "produce" (8.2 s).
- nums (9.68 s): **the device: numerals as stacks of step blocks.** A grey base block marks the start. On "Zero" (11.9 s) `Zero` shows the base alone; on "One" (17.0 s) `One` shows one teal-edged `f` block stacked on the base; on "Two" (19.2 s) `Two` shows two. Each stack has its term beside it.
- run (21.04 s): `Two`'s three input places light (type, step, start). Concrete cards fill them: `nat` on "nat" (22.2 s), `suc` on "successor" (22.8 s), `zero` on "zero" (24.1 s); the base block is relabelled `zero` and both f blocks `suc`. On "two" (25.8 s) the stack reads top to bottom as `suc(suc zero)`, captioned `Two nat suc zero ↠β suc(suc zero)`.
- none (26.72 s): a small panel lists what the language has: variables, `λ`, `Π`, `∗`, application. On "numbers" (27.0 s) a dashed empty place appears for a number primitive; on "added" (27.5 s) it stays empty. On "data" (30.0 s) the `Nat` card brightens: *the type is the data type*.

**S9.2: Successor and addition**
- `Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)`: run n, then apply the step one more time. `Suc One ↠β λβ : ∗. λf : β → β. λx : β. f(fx)`, which is `Two`.
- `Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)`: run n from the start, then run m on top of the result.
- `Add One Two` gives three steps: `λα : ∗. λf : α → α. λx : α. f(f(fx))`.

*Voiceover (recorded, F26, 17.4 s; cues one 6.08 · add 9.52 · three 15.12):*
> Successor: take a numeral n, run it, then apply the step one more time. {one} The successor of One computes to Two. {add} Addition: run n from the start, then run m on top of the result. {three} One plus two gives three steps.

*Animation, slide S9-2 · Successor and addition*
- **The device: runs as boxes, one feeding the next.** `Suc` writes. On "run" (2.9 s) the inner `n β f x` is boxed, the box labelled *run n*; on "more" (5.0 s) one outer `f(…)` wraps the box.
- one (6.08 s): on "One" (7.0 s) `One` drops into the n box, which becomes a single f; on "Two" (8.2 s) the result `λβ : ∗. λf : β → β. λx : β. f(fx)` sits beside a `Two` card, with `=β` between.
- add (9.52 s): `Add` writes. On "start" (11.9 s) a box *run n* takes `x` as its start; on "top" (13.6 s) a second box *run m* takes the first box's output as its own start, drawn sitting on top of it.
- three (15.12 s): `One` and `Two` drop into the boxes; on "three" (16.5 s) they open to `f(f(fx))`: three f's in a row, counted 1, 2, 3.

**S9.3: Booleans as a type**
- `Bool ≡ Πα : ∗. α → α → α`: given two options of any type, pick one.
- `True ≡ λα : ∗. λx, y : α. x` picks the first; `False ≡ λα : ∗. λx, y : α. y` the second.
- `Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x` swaps the options. `And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y`: if u is true, the answer is v; otherwise false.
- Lists and trees can be built the same way.

*Voiceover (recorded, F27, 20.4 s; cues tf 6.88 · neg 10.08 · and 12.16 · lists 17.84):*
> Booleans work the same way. A Bool is anything that, given two options of any type, picks one. {tf} True picks the first, and False the second. {neg} Negation swaps the options. {and} And: if u is true, the answer is v; otherwise, false. {lists} Lists and trees can be built the same way.

*Animation, slide S9-3 · Booleans as a type*
- **The device: a pour diverted to one of two cavities.** `Bool ≡ Πα : ∗. α → α → α` above a gate with a swinging diverter and two cavities below it; on "two" (4.2 s) the cavities fill with option cards `x` and `y` (*for example*); on "picks" (5.7 s) the diverter flicks once.
- tf (6.88 s): on "True" (6.9 s) the diverter swings left and the pour runs to `x`; on "False" (8.6 s) it swings right, to `y`. Each with its term beside it.
- neg (10.08 s): on "swaps" (10.8 s) the two cavities trade places under the diverter: `Neg`'s `u α y x`.
- and (12.16 s): `And` writes; the left cavity now holds a second, smaller diverter `v`, the right cavity holds `y`. On "true" (13.9 s) the outer diverter `u` swings left; on "v" (15.1 s) the inner `v` decides; on "otherwise" (15.9 s) the outer swings right instead, to `y`: *false*.
- lists (17.84 s): two outline cards, *List* on "Lists" (17.8 s) and *Tree* on "trees" (18.6 s), each with *the same way* beneath.

**S9.4: More power, still safe**
- With simple types, on numbers, you can add and multiply, and little else.
- λ2 can define every function that **second-order arithmetic** can prove total: exponentiation, Ackermann's function, and far beyond.
- And every computation still ends: **Strong Normalisation** holds (Girard).

*Voiceover (recorded, F28, 19.7 s; cues l2 7.68 · sn 16.72):*
> So how strong is this? With simple types, on numbers, you could add and multiply, and little else. {l2} Lambda two can define every function that second-order arithmetic can prove total: exponentiation, Ackermann's function, and far beyond. {sn} And still, every computation ends.

*Animation, slide S9-4 · More power, still safe*
- A row of chips, *simple types*: on "add" (4.9 s) *addition*, on "multiply" (5.3 s) *multiplication*; on "else" (6.6 s) a short wall closes the row.
- l2 (7.68 s): the wall lifts and the row is relabelled *λ2*. On "every" (9.2 s) the caption *every function second-order arithmetic can prove total*. On "exponentiation" (12.9 s) a chip *exponentiation* lights past where the wall stood; on "Ackermann's" (14.2 s) *Ackermann's function* further on.
- **`linear-progressive-blur`, the video's only one.** On "beyond" (15.8 s) the row runs on into the distance in perspective, sharp at the left and progressively more blurred toward the vanishing point, more chips than can be read: *far beyond*. About 3 s; the blur eases as the next step lands.
- sn (16.72 s): on "every" (17.7 s) each readable chip gets a small end bar at its right edge, its computation finishing; on "ends" (18.9 s) the green label *Strong Normalisation*.

**S9.5: Falsity**
- `⊥ ≡ Πα : ∗. α`: for every type α, an α. A value of every type at once.
- Read as logic, it says every proposition is true: it is falsity.
- No closed term has this type: falsity has no proof, so the logic is consistent.
- But assume one, `x : ⊥`, and `x β : β` for any type β: from falsity, anything follows.

*Voiceover (recorded, F29, 26.1 s; cues logic 7.04 · none 12.40 · any 19.20):*
> One more type: for every type alpha, an alpha. A value of every type at once. {logic} Read as logic, it says every proposition is true: it's falsity. {none} No closed term has this type, which means falsity has no proof: the logic is consistent. {any} But assume you had one, and you could produce a value of any type you like. From falsity, anything follows.

*Animation, slide S9-5 · Falsity*
- **The device: a cavity no casting can fill.** On "every" (1.6 s) `⊥ ≡ Πα : ∗. α` writes, and beneath it a mould whose cavity must take the shape of every type. On "once" (6.0 s) the outlines of `nat`, `bool` and `nat → bool` overlay in the cavity, and their union is a jagged shape no single card matches.
- logic (7.04 s): on "logic" (7.4 s) the gold caption *as logic: every proposition is true*; on "falsity" (11.3 s) a gold `⊥` appears beside the name *falsity*.
- none (12.40 s): on "closed" (12.6 s) a few closed terms are offered to the cavity, *for example*, `λα : ∗. λx : α. x`, `Two`, each sliding off. On "no" (16.1 s) the cavity is empty; on "consistent" (17.9 s) the green caption *consistent*.
- any (19.20 s): on "assume" (19.5 s) `x : ⊥` lands on the shelf, filling the cavity by assumption. On "any" (22.2 s) the cavity casts in every direction: `x nat : nat`, `x bool : bool`, `x β : β`. On "anything" (24.8 s) the caption *from falsity, anything*.

---

## S10. The wider world (~1.8 min) *[§3.8]*

**S10.1: Parametricity**
- A function of type `Πα : ∗. α → α` works for every type, so it can't look inside the type it is given: it has to treat it as a sealed box (Reynolds, 1974).
- A function that adds one to numbers but empties lists has to inspect the type first. It is not parametric.
- Consequence: the only closed term of type `Πα : ∗. α → α` is, essentially, the identity. The type alone tells you what the function does.

*Voiceover (recorded, F30, 30.0 s; cues peek 12.32 · only 19.60):*
> Polymorphic functions have a striking property, called parametricity. A function that works for every type can't look inside the type it's given: it has to treat it as a sealed box. {peek} A function that adds one to numbers but empties lists isn't like that: it has to inspect the type first. {only} One consequence: the only closed term of type for every alpha, alpha to alpha, is the identity. The type alone tells you what the function does.

*Animation, slide S10-1 · Parametricity*
- **The device: the type argument arrives sealed.** A card `f : Πα : ∗. α → α`. On "inside" (7.8 s) a lilac type card enters its slot; on "sealed" (11.0 s) it closes into a plain grey sealed box with no label showing. A value goes in on one side and comes out the other, untouched.
- peek (12.32 s): a second card, `F` (*for example*, overloaded). On "adds" (13.1 s) a number goes in and comes out one more; on "empties" (14.6 s) a list goes in and comes out empty. On "inspect" (17.7 s) F lifts the lid of its type box to read the label inside; the lid edge glows red, *not parametric*.
- only (19.60 s): back to `f`. On "closed" (21.6 s) its insides go dark: nothing in there can act on a sealed box. On "identity" (25.8 s) `λα : ∗. λx : α. x` slides into place as the only term that fits; on "alone" (27.5 s) everything fades but the type `Πα : ∗. α → α`, captioned *the type alone tells you what it does*.

**S10.2: Self-application, tamed**
- Simple types forbid a function applied to itself: `λx. xx` has no type.
- In λ2 it can be typed. Let x be polymorphic, in context `σ : ∗`:
  ```
  λx : (Πα : ∗. α → α). x (σ → σ)(x σ)   :   (Πα : ∗. α → α) → σ → σ
  ```
  `x (σ → σ) : (σ → σ) → σ → σ` and `x σ : σ → σ`, exactly the input the first one wants.
- Erase the types and it is `λx. xx`. But `(λx. xx)(λx. xx)`, the term that loops forever, still has no type, and every computation still ends.

*Voiceover (recorded, F31, 30.5 s; cues typed 5.20 · uses 9.92 · erase 21.28):*
> Here's something simple types forbid: a function applied to itself. {typed} In lambda two, it can be typed. Let x be polymorphic. {uses} Feed it the type sigma to sigma, and it becomes a function on sigma to sigma. Feed it sigma, and it becomes something of type sigma to sigma: exactly the input the first one wants. {erase} Erase the types, and it's x applied to x. But the term that loops forever still has no type, and every computation still ends.

*Animation, slide S10-2 · Self-application, tamed*
- `λx. xx` in grey. On "function" (2.8 s) its two x's are marked *function* and *argument*; on "itself" (4.0 s) the argument's required size grows larger than the function that must take it, over and over (*illustration*), and stops with a red ✗.
- typed (5.20 s): on "polymorphic" (8.6 s) `x` gets the badge `Πα : ∗. α → α`, and `σ : ∗` sits on the shelf.
- uses (9.92 s): **the device: one mould cast at two sizes.** On "sigma" (10.8 s) the first `x` is fed `σ → σ` and casts large: `x (σ → σ) : (σ → σ) → σ → σ`, its input cavity shaped `σ → σ`. On "sigma" (15.2 s) the second `x` is fed `σ` and casts small: `x σ : σ → σ`. On "exactly" (18.6 s) the small casting seats in the large one's input cavity, and the full term `λx : (Πα : ∗. α → α). x (σ → σ)(x σ)` writes underneath.
- erase (21.28 s): on "Erase" (21.3 s) every type annotation fades out, leaving `λx. xx`. On "loops" (25.5 s) `(λx. xx)(λx. xx)` appears with a red loop arrow; on "type" (27.3 s) the red caption *no type*; on "ends" (29.8 s) the green label *every computation ends*.

**S10.3: A circle that holds**
- `Πα : ∗. α → α` is itself a type, of type `∗`, yet it talks about every type, itself included. Definitions like that are called **impredicative**.
- Bertrand Russell banned them from his theory of types, fearing contradictions.
- Girard showed that here the circle is harmless: λ2 is consistent.

*Voiceover (recorded, F32, 23.0 s; cues imp 9.84 · russell 13.04 · girard 17.60):*
> There's a circle hiding here. For every alpha, alpha to alpha is itself a type, yet it talks about every type, itself included. {imp} Definitions like that are called impredicative. {russell} Bertrand Russell banned them from his theory of types, fearing contradictions. {girard} Girard showed that here, the circle is harmless: lambda two is consistent.

*Animation, slide S10-3 · A circle that holds*
- **The device: a type inside the collection it ranges over.** On "circle" (0.5 s) the card `Πα : ∗. α → α` appears; on "itself" (4.7 s) a large teal `∗` region opens around a scatter of type cards, and the Π card drops in among them. On "every" (7.3 s) a teal arc from the card's `Πα` sweeps over every card in the region; on "itself" (8.2 s) the arc closes back onto the Π card itself: a loop.
- imp (9.84 s): on "impredicative" (11.5 s) the word appears under the loop.
- russell (13.04 s): on "banned" (13.9 s) a hatched bar drops across the loop, captioned *banned in Russell's theory of types*; on "contradictions" (16.2 s) the loop goes red and dashed.
- girard (17.60 s): on "harmless" (19.9 s) the bar lifts and the loop turns solid green; on "consistent" (22.4 s) the caption *λ2 is consistent* (Girard).

**S10.4: The cost: inference**
- With simple types, a compiler can work out the types for you.
- With full λ2 it can't: type inference is undecidable.
- So real languages stop just short: they use a weaker polymorphism that keeps inference automatic, the polymorphism in languages like ML and Haskell.

*Voiceover (recorded, F33, 20.9 s; cues full 5.68 · ml 10.80):*
> There is a price. With simple types, a compiler can work out the types for you. {full} With full lambda two, it can't: type inference is undecidable. {ml} So real languages stop just short. They use a weaker polymorphism that keeps inference automatic: the polymorphism in languages like ML and Haskell.

*Animation, slide S10-4 · The cost: inference*
- On "compiler" (3.1 s) `λx. x : ?` with an amber `?`, which fills itself in as `α → α`.
- full (5.68 s): an unannotated term, `λx. x x` (*for example*), with an amber `?`. On "can't" (7.4 s) the `?` stays, flickering between guesses; on "undecidable" (9.4 s) it turns red: *type inference is undecidable*.
- ml (10.80 s): **`linear-gradient`, the video's only one.** On "short" (12.7 s) a wide horizontal bar is generated with `linear-gradient`, green at the left end, *simple types: inference automatic*, through to red at the right end, *full λ2: undecidable* (*illustration*). On "weaker" (14.1 s) a marker slides from the left toward the red end and stops just short of it; on "Haskell" (20.1 s) the marker's label reads *ML, Haskell*. The bar holds about 8 s.

---

## S11. Where it came from (~0.7 min) *[§3.8]*

**S11.1: Where it came from**
- Discovered twice: **Girard, 1972**, *System F*, in his thesis, to capture the functions second-order arithmetic proves total; **Reynolds, 1974**, the *polymorphic lambda calculus*, independently, to capture what it means for a program to work uniformly at every type.
- **ID card:** *New:* terms that depend on types, and Π-types. *Kept:* every guarantee of simple types. *Cost:* types can't always be inferred.
- **Further reading:** Girard, Lafont & Taylor, *Proofs and Types* (1989).

*Voiceover (recorded, F34, 39.6 s; cues card 23.36 · read 34.80):*
> It was discovered twice. Jean-Yves Girard defined it in his thesis in nineteen seventy-two, calling it System F, to capture the functions that second-order arithmetic proves total. Two years later, John Reynolds found it independently, as the polymorphic lambda calculus, to capture what it means for a program to work uniformly at every type. {card} New: terms that depend on types, and pi-types. Kept: every guarantee of simple types. The cost: types can't always be inferred. {read} For more, there's Proofs and Types, by Girard, Lafont and Taylor.

*Animation, slide S11-1 · Where it came from*
- **The device: two castings from two moulds, weighed.** On "Girard" (2.6 s) a casting comes out of a left-hand mould, labelled *Girard, 1972*; on "System" (6.9 s) its tag reads *System F, for proof theory*. On "Reynolds" (13.9 s) a second casting comes out of a separate right-hand mould, *Reynolds, 1974*, tagged *polymorphic lambda calculus, for programming*.
- On "independently" (14.8 s) both castings are set on the two pans of a balance, which swings and settles level: the same system, found twice.
- card (23.36 s): the balance slides away and the ID card fills, row by row: *New: terms that depend on types; Π-types* on "New" (23.4 s); *Kept: every guarantee of simple types* on "Kept" (27.7 s); *Cost: types can't always be inferred* on "cost" (31.3 s).
- read (34.80 s): on "Proofs" (35.9 s) a line under the card, *Further reading: Proofs and Types*; the authors' names follow on "Taylor" (38.9 s).

---

## S12. Outro (~0.5 min)

**S12.1: For every type**
- Let terms take types as inputs, and one function serves every type. A new binder, Π, says "for every type". Two new rules use it, and one more says what counts as a type. Everything simple types promised still holds, and numbers and booleans fall out of the types themselves.
- The Dependency Grid with two cells lit; the two dark cells, *types depending on types* and *types depending on terms*, glow faintly.
- Final card: *For Every Type*.

*Voiceover (recorded, F35, 27.5 s; cues recap 5.00 · cells 19.00 · title 25.36):*
> [warmly] Let terms take types as inputs, and one function serves every type. {recap} A new binder, pi, says for every type. Two new rules use it, and one more says what counts as a type. Everything simple types promised still holds, and numbers and booleans fall out of the types themselves. {cells} Terms can depend on terms, and now on types. What if types could depend on things too? {title} That's where type theory goes next.

*Animation, slide S12-1 · For every type*
- On "one" (2.8 s) the polymorphic identity's card from S0-1 returns with its pour slot (callback); on "every" (3.9 s) castings for `nat`, `bool` and `nat → bool` fan out from it at once.
- recap (5.00 s): the rule wall (recurring element 4) slides in. On "pi" (6.2 s) a teal `Π` lights above it; on "Two" (8.5 s) (appl2) and (abst2) light; on "one" (10.2 s) (form). On "Everything" (12.7 s) three green guarantees line up under the wall; on "numbers" (15.5 s) small `Nat` and `Bool` cards join them.
- cells (19.00 s): the Dependency Grid (recurring element 2) comes forward. On "terms" (20.2 s) its blue and teal cells brighten; on "types" (23.2 s) the two dark cells glow faintly, labelled *types depending on types* and *types depending on terms*, with no names or promises.
- title (25.36 s): on "That's" (25.4 s) the grid dims and the title card fades up, *For Every Type*, with its subtitle; it holds about 1.5 s past the audio.

---

## Appendix A: Facts and corrections

1. **Page numbers.** Chapter 3 is book pp. 69–84 (PDF pp. 98–113 of the copy in `material/`). It is never cited on screen. Section tags (§3.1–§3.8) are the old outline's.
2. **Source slip, Add.** The source prints `λx : Nat` in its Add exercise; it must be `λx : α` (x is the start value, of the chosen type). On screen: `Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)`.
3. **Turnstile.** The text extraction shows the turnstile as `⊣`; it is `⊢` everywhere on screen.
4. **"The only closed term of type `Πα : ∗. α → α` is the identity"** (S10-1) is true up to βη-equality. The voice says it plainly; the screen caption says *essentially* and nothing more.
5. **Girard's power claim** (S9-4): λ2 defines exactly the numeric functions provably total in second-order arithmetic (on Church numerals). The voice says "every function that second-order arithmetic can prove total"; never say "every computable function". Exponentiation and Ackermann's function are both provably total there, so both chips are right.
6. **Simple types' weakness** (S1-3, S9-4): on Church numerals in simple types, the definable functions are the extended polynomials (addition, multiplication and a conditional). "Add and multiply, and little else" is fair; the dark chips in S1-3 are left unlabelled.
7. **Inference** (S10-4): type inference (typability) and type checking for Curry-style System F were proved undecidable in 1994. The voice only says "type inference is undecidable"; no name or year on screen (Appendix D).
8. **Russell and impredicativity** (S10-3): the vicious-circle principle is from Russell (1908) and the later *Principia Mathematica*. Say "Russell banned it"; don't date the ban on screen.
9. **Girard's consistency** (S9-5, S10-3): in this setting it means, under propositions-as-types, that some types (like ⊥) have no closed inhabitant. S9-5 shows exactly that and no more.
10. **"Generics"** (S2-3): Java/C# generics and Haskell type variables are close to, not identical to, λ2. The screen says *what programmers call generics* and claims no language *is* λ2. ML and Haskell appear only in S10-4, as using a weaker, inferable polymorphism.
11. **Exercise-derived material** (the context-order count, the numerals, Suc, Add, booleans, Neg, And, ⊥ and its use, typed self-application) gets **no source label** on screen. Checked by hand when the video was made, and rechecked for this outline:
    - five orders (α first: β f x, β x f, x β f; β first: α f x, α x f);
    - `Suc One ↠β λβ : ∗. λf : β → β. λx : β. f(fx)`; `Add One Two ↠β λα : ∗. λf : α → α. λx : α. f(f(fx))`; `Two nat suc zero ↠β suc(suc zero)`;
    - `Neg True ↠β False`; `And` gives v when u is True, and `y` (so False) when u is False. `And` is simplified from the source's `u β (v β x y)(v β y y)`; both compute logical "and";
    - `x (σ → σ) : (σ → σ) → σ → σ`, `x σ : σ → σ`, so the self-application has type `(Πα : ∗. α → α) → σ → σ`.
12. **Illustrations in the animations, not from the source.** Each is labelled on screen (*illustration* or *for example*):
    - the fused tokens, the weld seam and the plug `3 : nat` (S0-1); the green cord and its beads, the *List* card (S0-2);
    - the grammar tree's sample types (S1-1); the cancelling σ's and the flag's dim fourth line (S1-2); the reduction with `three`, the multiplying copies and the chip strip (S1-3);
    - the star container's unlabelled cards (S2-1); the cast-metal constants and their cavities, the number-line caption (S2-2); the arrow triangle and the `⟨α, β, γ⟩` parameter list (S2-3);
    - the counter wheels and the tint (S3-1); the sprue tree (S3-2); the tiled tuple strip (S3-3);
    - the twin overlay (S4-1); the LUT swatch and the round `three` card (S4-2);
    - the three type moulds and the trays (S5-1); the scan line (S5-3); the sample derivation tree (S5-3); the empty outlines round `M` (S5-4);
    - the shell lifting off the term (S6-1); the matching cursor (S6-2); the sand of junk declarations, *for example*, and the nested rings (S6-3);
    - the two-part flask (S7-1); the four small derivation trees (S7-2);
    - the border between columns (S8-1); the precedence graph (S8-2);
    - the step blocks and the language panel (S9-1); the run boxes (S9-2); the diverter and its cavities, the option cards `x`, `y`, the *List* and *Tree* outlines (S9-3); the receding row of chips (S9-4); the jagged cavity and the closed terms offered to it (S9-5);
    - the sealed box and the overloaded `F` (S10-1); the growing argument and the two-size castings (S10-2); the ∗ region, the loop and the hatched bar (S10-3); the gradient bar and its marker, the unannotated term (S10-4);
    - the two moulds and the balance (S11-1).
13. **Π as a product** (S3-3) is intuitive but informal; it is kept because the voice builds on it, and the screen keeps it to one picture and the caption *product types*.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used in `narration/main/F*.txt`. `tools/tts.mjs` has no spoken-forms table: every form was written out in the narration itself. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `λ2` | "lambda two" | F14, F17, F20, F28, F31, F32, F33 |
| `∗` | "star"; `α : ∗` "alpha, star", "alpha is a type" | F06, F16 |
| `Πα : ∗. A` | "pi alpha, A"; "for every type alpha" | F10, F12, F13, F19 |
| Π-type | "pi-type", "pi type" | F11, F14, F20, F34 |
| `λα : ∗. λx : α. x` | "lambda alpha, lambda x of type alpha, x" | F06 |
| `λα : ∗. M` | "lambda alpha, M" | F12 |
| `σ → τ` | "sigma to tau" | F03, F04 |
| `Πα : ∗. α → α` | "pi alpha, alpha to alpha"; "for every alpha, alpha to alpha" | F10, F30, F32 |
| `A[α := B]` | "A, with B in place of alpha" | F13 |
| `nat → bool` | "nat to bool" | F06 |
| `suc` | "the successor function", "suc" | F07, F20, F22, F25 |
| `D nat suc` | "D nat suc" | F20 |
| `fx`, `f(fx)` | "f x", "f of f x" | F18 |
| (var), (appl), (abst) | "the variable rule", "the application rule", "the abstraction rule" | F04 |
| (abst2), (appl2), (form) | "the second-order abstraction rule", "the second-order application rule", "a formation rule" | F12, F13, F16, F18 |
| `⊥` | "falsity" | F29 |
| 1972 | "nineteen seventy-two" | F34 |
| Girard | "Girard"; "Jean-Yves Girard" | F32, F34 |
| System F | "System F" | F34 |
| impredicative | "impredicative" | F32 |
| parametricity | "parametricity" | F30 |
| Ackermann's function | "Ackermann's function" | F28 |

Audio tags as recorded: `[curious]` (F01, F25), `[clear, steady voice]` (the reset after each, F01, F25), `[satisfied]` (F19), `[long pause]` (F24), `[warmly]` (F35). No `[whispers]`.

## Appendix C: Build plan

A Remotion project in `products/for-every-type/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/` chrome and kit (`Root.tsx`, `Main.tsx`, `chrome.tsx`, `kit.tsx`, `lib.tsx`, `fx.tsx`, `timeline.mjs`) and `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`. Do not copy its scenes or `verus.tsx`. **Swap the palette** in `kit.tsx` to this video's: ground #16181d, ink #ebe7e0, paper #c9ced6, blue #6aa9ff, amber #ffbf5e, lilac #b39dff, teal #3fd1c0 (not the kit's #5ec4b6), slate #9aa3b5, gold #e8c35a, green #5fd99a, red #ff6b6b, wire hues #ff9f6b #ee8fd8 #c7e36a #8fd0ff, type-wire teals #3fd1c0 #8be6d8 #1fa898 #b7f0e6.
2. **New motifs** (`src/motifs.tsx`): a `Term` component that lays out a λ2 term in mono with blue/term-hue wires above and teal type wires below (port of `storyboard/draw.js` `term()`), the pour slot and its Π badge, the Dependency Grid, the context shelf with threads (and the snap), the rule card and rule wall, flags with poles, the countdown ring.
3. **Audio.** Copy `deck/audio/F01.mp3 … F35.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 35 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues` and `words` (`{w, s}`); none has `gaps`. **No TTS is run.** Scene ids are `F01 … F35`; scene length is the audio duration plus a 0.3 s tail (F35: plus 1.5 s), about 0.6 s from one voice to the next, no end holds. Each animation step is keyed by a cue name or by a recorded time key like `'11.2s'`, looked up with a helper `at('stuck')` that finds the word's start in the scene's `words` (the time in this outline is the check).
5. **The pause beat.** F24 has no gap: the countdown ring runs from about 7.7 s to 9.4 s (end of "count." to "Five"), and every other element is frozen over that span.
6. **Heavy effects** (`@remotion/effects/<name>`, applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), one each: `linear-gradient-tint` (S3-1), `pattern` (S3-3), `lut` (S4-2), `noise` (S6-3), `linear-progressive-blur` (S9-4), `linear-gradient` (S10-4). **Parameters are unchecked.** A glance at the `.d.ts` files (in `tools/deck-export/node_modules/@remotion/effects/dist`): `linear-gradient` (`start`, `end`, `startColor`, `endColor`), `linear-gradient-tint` (the same plus `amount`), `linear-progressive-blur` (`start`, `end`, `startBlur`, `endBlur`), `lut` (`content`, a `.cube` file's text: write a small 3D LUT that maps teal #3fd1c0 to lilac #b39dff and leaves other colours alone, and apply it only to the badge layer), `noise` (`amount`, `seed`, `premultiply`: keep `seed` fixed so the sand does not flicker), `pattern` (`scale`, `gapX`, `gapY`, `offsetU`, `offsetV`, `rowOffset`, crops, `origin`, `wrap`: feed it the single tuple tile and draw the labels as plain DOM). `linear-gradient` is a generated pattern and will replace its input: render it on its own layer and mask it to the bar. Test each on a full-size still before building its scene.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; a review pass for the restraint rules (one moving idea, nothing moving in silence or during the pause, nothing top-right while the ring is up, colour code held); then render to `out/for-every-type.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:13.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *For Every Type*, the old deck's title, kept: the recorded outro ends on it ("A new binder, pi, says for every type").
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F35 (S12.1): "What if types could depend on things too? That's where type theory goes next." A tease beyond the video, naming no video. On screen only the two faint cells of the grid, with their plain labels; nothing is named or promised.
  - F24 (S8.2): "Pause the video, and count." The recording has no `<gap 4>`, only about 1.6 s of silence before "Five". The countdown ring runs over that silence; it cannot be stretched to 4 s without changing the audio. A viewer who wants longer pauses the video, as the voice asks.
  - F32 (S10.3): "Bertrand Russell banned them …" names a person; F34 (S11.1) names Jean-Yves Girard, John Reynolds, Lafont and Taylor; F28 (S9.4) says "Ackermann's function". These are the only people on screen, and only where the voice says them.
  - F34 (S11.1): "For more, there's Proofs and Types, by Girard, Lafont and Taylor." A citation of another work, which the standalone rule allows.
- **On screen versus the old reveal.js deck:**
  - Citations the voice never makes are dropped from the screen: Wells 1994 (S10-4), Milner 1978 and Damas & Milner 1982 (S10-4), Whitehead & Russell 1910 (S10-3, now *Russell's theory of types*), Girard 1971 and Tait's method (S9-4, now *(Girard)*), Böhm & Berarducci 1985 (S9-3, now *the same way*). Reynolds 1974 stays on S10-1 because the voice names Reynolds in S11.
  - The pause ring is shorter than the old outline's "3 s" plan: it matches the recording.
  - The old Carry-Over Ledger's ticks become lines crossing a border (S8-1), so ticks are never a slide's main idea.
  - The old plug-and-socket test is used once only (the jam in S0-1); (appl) in S1-2 is now the two σ's cancelling, and the side condition in S4-2 is a shape that won't fit the star.
  - The old Type Slot and Π Badge become one recurring element, the pour slot, to fit the moulds-and-casting world; the old shelf, grid and rule wall are kept as recurring elements.
  - The old "Mini ID card" is kept (S11-1), now after the balance.
  - New pictures: the castings and their one mould, the green cord, the grammar tree, cancelling types, multiplying copies, the star container, melted-out cavities, the arrow triangle, the escaped-variable tint, the sprue tree, the tiled tuple, the twin overlay, the LUT remap, the type moulds, the snapping thread, the conclusion scan, the empty outlines of *legal*, the shedding flags, folding flags, sand and nested rings, the two-part flask, the four derivations against one arrow, the border crossing, the precedence graph, the step blocks, the run boxes, the diverter, the receding row, the unfillable cavity, the sealed box, the two-size castings, the self-including loop, the gradient bar, the balance.
- **`lut` for substitution.** A LUT remaps colours, not glyphs: the α glyphs must also be swapped for `nat` in the DOM on the same frame; the LUT supplies the "all at once" colour change. If it reads as a mere colour change in stills, keep the swatch and make the glyph swap the main event.
- **`linear-gradient` as a spectrum** (S10-4) is an illustration: inferability is not a continuous scale. The bar is labelled *illustration*, and only its two ends and the marker carry words.

### Build deviations (Remotion storyboard, 2026-12-09)

- **Timing.** Scene tail is the kit's (lead 0.2 s, tail 0.45 s), and F35's end hold is the kit's 2.0 s, not 1.5 s. The F24 ring follows `timing.json`'s measured gap (7.64 s for 1.24 s), not the ~7.7 s → 9.4 s above; it sits at (1760, 160), and the *illustration* tag moves down to (1420, 300) while it runs.
- **Heavy effects, as built.** Each is gated: its effect list is empty outside its window.
  - `linear-gradient-tint` (F09, 23.3 s → ~26 s): it tints only non-transparent pixels, so it is applied to the term layer alone.
  - `pattern` (F11, 4.2 s → 11.8 s): one tuple tile, scrolled with `offsetU` inside a fixed, in-viewport layer, revealed by a CSS mask. After it freezes, plain DOM tiles take over with their labels. HtmlInCanvas refuses a layer that moves off-screen.
  - `lut` (F13, 15.9 s → 17.9 s): a 17³ `.cube` mapping teal to lilac, on the tail-only layer; the Π prefix fades in the DOM, and a swatch shows the remap.
  - `noise` (F20, 5.4 s → ~9.6 s): seed fixed at 7, on the junk sand.
  - `linear-progressive-blur` (F28, 15.8 s → 18.6 s, easing from 17.7 s): on an 1800 px band holding the far chips.
  - `linear-gradient` (F33, from 12.7 s to the end, ~8 s): it sits on its own bar-sized layer, so its replace behaviour is harmless. A CSS mask gives the left-to-right reveal. The bar's corners are square, because an `overflow: hidden` / `clip-path` wrapper makes HtmlInCanvas fail its viewport check.
- **Layout.**
  - F01: the three new castings land on a lower rail.
  - F02: the cord's bead labels sit inside the teal cell.
  - F16: the six rules form a two-row wall (var/appl/abst over form/appl2/abst2), and F35 reuses it.
  - F30: two function cards (f, then F) with a value lane and a type socket. F's caption is *overloaded*, and the identity term carries *essentially the only term that fits* (A.4).
  - F10: the sprue tree fades at "Twice" (17.3 s), and the ≡ sits between the α and β rows. D's wires dim when ∘ arrives, and ∘'s α, β and γ wires draw one group at a time, on "alpha", "beta" and "gamma", at increasing depths, each dimming the one before.
  - F31: the illustration is a function box beside a dashed "argument it needs" box that keeps outgrowing it. The large casting's cavity is labelled *its input*.
  - F31's erase: the annotations and brackets fade out of the full term, and the kept λ, x, ., x, x close up into `λx. xx` in place, where it grows. The grey `λx. xx` at the top leaves, and the loop and its captions sit above the result.
  - F34: a caption *the same system, found twice* appears on "calculus" (17.4 s) once the balance settles.
  - F35: the Grid's lit cells read *simple types* and *λ2*.
- **Stills** are taken only at cues and the scene end, so F31's castings and F34's balance show only in mid-cue frames (checked with `tools/frame.mjs`).

## Appendix E: Coverage

| Frame | Slide | Old outline beat | Source |
|---|---|---|---|
| F01 | S0.1 | S0.1 | (cold open; §3.1 motivation) |
| F02 | S0.2 | S0.2 | (cold open) |
| F03 | S1.1 | S1.1 | (recap of simple types) |
| F04 | S1.2 | S1.2 | (recap) |
| F05 | S1.3 | S1.3 | (recap) |
| F06 | S2.1 | S2.1 | §3.1 |
| F07 | S2.2 | S2.2 | §3.1 |
| F08 | S2.3 | S2.3 | §3.1 |
| F09 | S3.1 | S3.1 | §3.2 |
| F10 | S3.2 | S3.2 | §3.2 |
| F11 | S3.3 | S3.3 | §3.2 |
| F12 | S4.1 | S4.1 | §3.3 |
| F13 | S4.2 | S4.2 | §3.3 |
| F14 | S5.1 | S5.1 | §3.4 |
| F15 | S5.2 | S5.2 | §3.4 |
| F16 | S5.3 | S5.3 | §3.4 |
| F17 | S5.4 | S5.3 | §3.4 |
| F18 | S6.1 | S6.1 | §3.5 |
| F19 | S6.2 | S6.1 | §3.5 |
| F20 | S6.3 | S6.2 | §3.5 |
| F21 | S7.1 | S7.1 | §3.6 |
| F22 | S7.2 | S7.2 | §3.6 |
| F23 | S8.1 | S8.1 | §3.6 |
| F24 | S8.2 | S8.2 | exercise (context orders) |
| F25 | S9.1 | S9.1 | §3.8 and exercises (numerals) |
| F26 | S9.2 | S9.1 | exercises (Suc, Add) |
| F27 | S9.3 | S9.2 | exercises (Bool, Neg, And) |
| F28 | S9.4 | S9.3 | §3.8 |
| F29 | S9.5 | S9.4 | exercises (⊥) |
| F30 | S10.1 | S10.1 | §3.8 |
| F31 | S10.2 | S10.2 | exercises (typed self-application) |
| F32 | S10.3 | S10.3 | §3.8 |
| F33 | S10.4 | S10.4 | §3.8 |
| F34 | S11.1 | S11 | §3.8 |
| F35 | S12.1 | S12 | (outro) |

All within book pp. 69–84. Per-section page numbers were not re-read for this outline; the § tags are the old outline's. Not used, as in the old outline: the two versions of K (`Πα, β : ∗. α → β → α` and `Πα : ∗. α → (Πβ : ∗. β → α)`), Reynolds 1984 (no set-theoretic models), and the old deck's pause-and-try ideas for composition and K that were never recorded.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (pour slot, Dependency Grid, context shelf, rule wall) and the countdown ring are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a shelf of fused castings replaced by one mould with a pour slot; a plug jams | — |
| S0-2 | a green cord carrying three guarantee beads from the blue cell to the teal one; data cards rising | — |
| S1-1 | a type growing from its grammar; braces under a judgement | — |
| S1-2 | two σ's meeting and cancelling; a flag pole growing beside its lines | — |
| S1-3 | one identity splitting into copies, one per type; a dark strip of functions | — |
| S2-1 | ∗ opening as a star that holds all the types | — |
| S2-2 | fixed type and function melted out into cavities, then refilled | — |
| S2-3 | the arrow triangle A → B → C; binders lining up as a parameter list | — |
| S3-1 | a binder's reach as a colour field, teal to red where α escapes | `linear-gradient-tint` |
| S3-2 | a sprue tree pouring β into every α at once, term and type | — |
| S3-3 | one tuple component tiled into an endless tuple; Π beside Σ | `pattern` |
| S4-1 | twin rule cards laid over each other, differences glowing | — |
| S4-2 | substitution as one colour lookup; a round card that won't fit a star | `lut` |
| S5-1 | three moulds for types, the Π one new; binders merging | — |
| S5-2 | a dependency thread stretching and snapping when a tag is moved up | — |
| S5-3 | a scan along every rule's conclusion finding no `: ∗`; (form) dropping into the gap | — |
| S5-4 | empty outlines of a context and a type closing round a term: *legal* | — |
| S6-1 | the term shedding its binders one by one as rising flags | — |
| S6-2 | flags lowering and folding into the type, the last into a Π; a matching cursor | — |
| S6-3 | junk declarations as sand knocked off the judgement; the type as rings peeled per argument | `noise` |
| S7-1 | a two-part flask: terms flow into the upper half, types into the lower | — |
| S7-2 | four slow derivations replaced by one Subject Reduction arrow | — |
| S8-1 | properties sliding across a border; Permutation stopping at it | — |
| S8-2 | the precedence graph behind the five orders | — |
| S9-1 | numerals as stacks of step blocks; an empty place where numbers would be | — |
| S9-2 | runs as boxes, one box's output the next box's start | — |
| S9-3 | a pour diverted to one of two cavities; the cavities swapping; a diverter inside a cavity | — |
| S9-4 | a row of definable functions receding into the distance | `linear-progressive-blur` |
| S9-5 | a cavity shaped like every type at once, which no closed term fills | — |
| S10-1 | the type argument arriving as a sealed box; one function prying the lid | — |
| S10-2 | an argument outgrowing its function; one mould cast at two sizes, the small in the large | — |
| S10-3 | a type inside the collection it ranges over; the loop barred, then freed | — |
| S10-4 | a green-to-red spectrum, real languages stopping just short | `linear-gradient` |
| S11-1 | two castings from two moulds settling a balance level; the ID card | — |
| S12-1 | the S0-1 mould casting every type at once (callback); the grid's dark cells glowing | — |
