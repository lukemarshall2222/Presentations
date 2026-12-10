# Types From Types
### The system λω: type constructors, kinds, and a type system that checks its own types
*An explainer for Chapter 4, "Types dependent on types", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 85–101 (PDF pp. 114–130 of `material/nederpelt_geuvers__type_theory_and_formal_proof_an_introduction.pdf`; book page = PDF page − 29).*

A rendered video (Remotion, 1920×1080) of 35 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 35 files `F01.mp3` … `F35.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It makes no callbacks to other videos and names no series. Everything it needs is introduced on screen, including the short recap of simple types (S1), stated as plain facts.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 4.x" or "Figure 4.x". Section and page tags like *[§4.3, pp. 90–92]* are production notes only. Citations to *other* works (Girard 1972, Barendregt 1992, the Haskell 98 report) are fine.
- **No people beyond what the recorded voice already names.** The voice names one person, Jean-Yves Girard (S11-1), and the screen shows only that name. No authors, no faces; anything drawn is an object, a plant or a diagram, never a figure.
- **Forward references are dropped** on screen. The recorded last line, "That's where type theory goes next" (S12-1), stays as said; the screen promises nothing beyond one unopened seed (Appendix D).
- **Notation exactly as fixed below** (section 0): `λα : ∗. A`, `Γ ⊢ A : B`, `→β`, `↠β`, `=β`, kinds written with the same `→` as types, the turnstile `⊢` (never `⊣`). Mono rules: write 1/2, never ½; use ⇒ (never ⟹).
- **The voiceover is fixed.** Same 35 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`{swap}` (12.1 s)) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "redex" (12.4 s)*). Nothing is scheduled past a scene's recorded end, and nothing moves during a pause except the countdown ring.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Two pause-and-try beats** (S4-3 and S5-3), found by the `<gap 3>` in their recorded voiceover. These two were recorded with **3 s** of real silence, not 4 s, so the countdown ring here empties over 3 s, the length of the silence actually in the audio (Appendix C.4).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a binder punching holes for its variable, a type flowing into a constructor, a judgement climbing a floor, a rule's premiss arriving or missing. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and callbacks named as callbacks (S5-1 recalls S1-3's catalogue; S5-3 recalls S5-2's first seed; S6-2 recalls S5-3; S6-3 recalls S6-2's trees; S7-2 recalls S3-2's machine; S9-2 thaws S9-1's frost; S11-3 recalls S3-1's sprigs; S12-1 recalls S10-1's split cards).
  - Metaphors, where a slide uses one, come from **gardens and family trees**: a rubbing, plant labels, a planting plan's key, row markers, a seed catalogue, dibber holes, a cross, a seed packet, sprigs, pots, generations, a climbing vine, a register of descent, cuttings, a seed that needs bare soil, rain, dividing a clump, pedigree collapse, terraces, a walled garden, roots, frost, a two-sided tag, a marriage line, a graft, a specimen label, a seed. Plain diagram motion (terms morphing, rules lighting, trees growing) needs no metaphor.
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11): no conveyor, no staircase, no lidded boxes, no claim tickets, no *VERIFIED* stamp. Red and green verdicts are never the main idea of more than two slides (S5-3, S9-1).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `color-correction`: the lilac cast that makes a junk expression look like a type, corrected away (S5-1);
    - `rain-fall`: new assumptions falling on what is already derived, which stands through them (S6-1);
    - `curves`: a tone curve that crushes the routine lines of a derivation into the background and keeps the interesting ones (S8-2);
    - `snow-fall`: a type frozen in its written form, because no rule computes a type (S9-1);
    - `zigzag`: a constructor buckling when its type hopper is fed a term (S9-3);
    - `white-balance`: two types of one term under different casts, balanced until they show one type (S10-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.12 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:25 of recorded speech (1045.4 s over 35 frames), about **17:48** with ~0.65 s per scene for tails and gaps. 13 sections, 35 slides. |
| **Assumed audience** | Programmers who have used generic types such as `List<T>` or `Map<K, V>`. No logic or formal-methods background is assumed, and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | Types like `β → β`, `γ → γ` and `(γ → β) → (γ → β)` all have one shape. Capture the shape as a function on types, `λα : ∗. α → α`, and you have a **type constructor**: something that is not a type itself, but makes types when you feed it one, just as `List` makes `List nat`. Type constructors need types of their own, called **kinds** (`∗ → ∗`), and kinds need a type too, **□**. Once types can compute, no fixed list of types can be given up front, so the system has to *derive* that something is a type, using the same rules it uses for terms. Seven rules do it, most of them doing double duty on two levels. One of them, **conversion**, exists because a type that computes to `β → β` should count as `β → β`. |
| **One-line answer** | λω adds type-level abstraction and application (`λα : ∗. α → α`, `(λα : ∗. α → α) β →β β → β`), kinds `K = ∗ | K → K`, and the sort □ with `∗ : □`. Its rules are (sort), (var), (weak), (form), (appl), (abst) and (conv). The sort variable `s ∈ {∗, □}` lets one rule work on types and on kinds. Types are unique only up to β-conversion. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **∗ ("star"):** the type of all types. `α : ∗` reads "α is a type".
- **Type constructor:** an expression that takes types and returns a type, such as `λα : ∗. α → α` or `List`. A **proper constructor** is one that is not itself a type. Ordinary types count as constructors too, with nothing to construct.
- **Kind:** the type of a constructor. Kinds are `∗` and arrows between kinds: `∗ → ∗`, `∗ → ∗ → ∗`, `(∗ → ∗) → ∗`.
- **□ ("box"):** the type of all kinds. `∗ → ∗ : □` reads "star-to-star is a kind".
- **Sort:** `∗` or `□`. The letter `s` always stands for one of the two.
- **Levels (floors):** 1 terms, 2 constructors (types and proper constructors), 3 kinds, 4 □ alone.
- **Types depending on types:** a type built by abstracting over a type, the dependency this video adds.
- **λω:** "lambda omega", the name of the system. Combined with polymorphism it becomes **System Fω** ("F omega", Girard's name).
- **Weakening:** adding a declaration at the end of a context. **Thinning** (inserting one anywhere) is mentioned only in passing, and on screen only as a caption.
- **Shortened derivation:** a derivation that leaves out the routine checks that something is a well-formed type.
- **β-convertible (`=β`):** two expressions that compute to a common result. The voice says "beta-equal".
- **Subject Reduction, Type Reduction, Uniqueness of Types (up to conversion):** named as the voice names them (S9-4, S10-2).

### Notation on screen
- **Standard notation** (`λα : ∗. A`, `Γ ⊢ A : B`, `→β`, `↠β`, `=β`), always with a plain-English subtitle the first time. The turnstile is `⊢`. Kinds use the same `→` as types. One step of computing is `→β`; several are `↠β`.
- **Terms, types and kinds are set in JetBrains Mono,** prose in Figtree. Kinds group to the right: `∗ → ∗ → ∗` is `∗ → (∗ → ∗)`; the screen adds the brackets only where the voice is explaining the grouping (S3-1).
- **Derivation line numbers** (1)–(20) and puzzle labels (?1)–(?4) are plain labels on screen; they point at nothing outside the video.
- **Never more than ~3 lines of formal definition** on screen at once. Every rule is shown next to a worked instance.
- **Haskell** appears only in Haskell 98 notation: `[] :: * -> *`, `Maybe :: * -> *`, `Either :: * -> * -> *` (S11-2).
- **Mono rules:** 1/2, never ½; ⇒, never ⟹.

### Visual language
- **Canvas:** near-black ground (`#16181d`), flat pastel shapes, rounded cards, warm paper-white ink (`#ebe7e0`).
- **Colour code, fixed for the whole video** (the deck's own palette, `storyboard/draw.js`):
  - **Paper grey `#c9ced6`:** terms (level 1), ordinary maths, and the (var) rule
  - **Blue `#6aa9ff`:** the term-level λ binder `λx : A.` and the (abst) rule
  - **Amber `#ffbf5e`:** application, the (appl) rule, and the redex glow
  - **Lilac `#b39dff`:** **types and type constructors** (level 2): every type badge, every `: A`, every Type Machine
  - **Teal `#3fd1c0`:** **types depending on types**: the type-level binder `λα : ∗.`, a type flowing into a constructor, type-level β-reduction, and the (conv) card
  - **Rose `#ff86b4`:** **kinds and □** (levels 3 and 4), the sort `s` and the Sort Dial
  - **Slate `#9aa3b5`:** the context Γ, the shelf of declarations, flag poles
  - **Green `#5fd99a`:** derivable, ✓, properties that carry over
  - **Red `#ff6b6b`:** not derivable (yet), ill-formed, a missing premiss
  - **Gold `#e8c35a`:** only the polymorphism plot of the Dependency Grid (*terms on types*) and the `Π` it lends in S11-2
- **Garden drawings stay quiet:** soil is a dark warm grey (`#2a2723`), stems and strings are dim ink (`#8b919c`). They never take a colour from the code above; a plant that *is* a judgement wears the colour of what it says (a kind is rose, a type lilac).
- **Binding wires carry over:** each binder gets thin arcs to the variables it binds. A type-level `λα : ∗.` gets a teal wire into the type it builds.
- **Motion rules:** one new idea per beat; expressions morph in place, never cut; the ground stays calm, the camera moves only where a slide says so.

### Recurring elements
1. **The Dependency Grid, drawn as a bed plan of four plots.** Rows *terms* / *types*, columns *on terms* / *on types*. *Terms on terms* is planted from the start (blue), *types on types* sprouts in S0-2 (teal), *terms on types* (gold, polymorphism) carries the faint caption *a separate extension* until S11-1 plants it, and *types on terms* stays bare with a `?` until S12-1 presses one seed into it. Appears in S0-2, S1-3, S11-1, S11-2 and S12-1.
2. **The Type Machine.** A type constructor drawn as a lilac machine; the recorded voice calls it a machine and names its hopper. Its input hopper and output chute are labelled with kinds in rose: `∗ → ∗` has one `∗` hopper and a `∗` chute. Feeding it a type card is type-level β-reduction: the card drops in, teal wires carry it into every `α`, and a finished type rolls out. A machine whose hopper takes a *machine* (`(∗ → ∗) → ∗`) has a machine-shaped hopper. Fed the wrong thing (a machine where a type belongs, a term), its hopper glows red. First built in S0-1.
3. **The Level Tower.** Four floors: 1 terms, 2 types and constructors, 3 kinds, 4 □. A statement `A : B` is an arrow from A up one floor to B. First glimpsed in S0-2, built in S4-1, roofed in S4-2.
4. **The Sort Dial.** A small rose dial on a rule card that clicks between `∗` and `□`. With the dial on `∗` the rule works on floor 2 (types); on `□` on floor 3 (kinds). One card, two jobs. On (var), (weak), (form), (abst) and (conv).
5. **The countdown ring.** A ring in the top-right corner that empties over the **3 s** of recorded silence, on the two pause beats only (S4-3, S5-3). Nothing else is in the top-right corner while it is up, and nothing else moves.

Rule cards, the context shelf and flag notation are drawn the same way throughout, but they are notation, not animation devices.

### Running examples (from the chapter and its exercises; checked by hand when the deck was made)
- **The shape family:** `β → β`, `γ → γ`, `(γ → β) → (γ → β)` share the shape `♦ → ♦`.
- **The self-map constructor:** `λα : ∗. α → α : ∗ → ∗`.
  - `(λα : ∗. α → α) β →β β → β`
  - `(λα : ∗. α → α) γ →β γ → γ`
  - `(λα : ∗. α → α)(γ → β) →β (γ → β) → (γ → β)`
- **Two inputs:** `λα : ∗. λβ : ∗. α → β : ∗ → ∗ → ∗`; `(λα : ∗. λβ : ∗. α → β) nat bool ↠β nat → bool`.
- **A machine that takes a machine:** with `γ : ∗`, `λα : ∗ → ∗. α γ : (∗ → ∗) → ∗`. Feed it the identity on types, `λβ : ∗. β : ∗ → ∗`: `(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗`, which computes to `γ` (`↠β`, two steps).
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
- **The conversion example:** with `Γ ≡ β : ∗, x : (λα : ∗. α → α) β`, (var) gives `x : (λα : ∗. α → α) β`, but `x : β → β` needs (conv), with the second premiss `β → β : ∗`: (18) `x : (λα : ∗. α → α) β`, (19) `β → β : ∗`, (20) `x : β → β`.
- **Why (conv) checks its new type:** `β → γ =β (λα : ∗. β → γ) y` for any y. With `y : β`, a term, the right-hand side feeds a term to a machine that wants a type. It computes to a fine type but is not well-formed itself.
- **Conversion, backwards:** `α : ∗, x : α ⊢ λy : α. x : (λβ : ∗. β → β) α`. Derive `λy : α. x : α → α`, then (conv) to the unreduced form, with `(λβ : ∗. β → β) α : ∗` as the second premiss.
- **The roof:** no judgement `Γ ⊢ □ : N` is derivable, and neither is `Γ ⊢ M → □ : N`. (Check: no rule's conclusion has □ as its subject; (weak) and (conv) only pass a subject through; (form) would need `□ : s`.)
- **The uniqueness example:** `x` has both `(λα : ∗. α → α) β` and `β → β` as types. They are different, but `=β`.

### Pause beats (countdown ring over the recorded 3 s of silence)
1. **S4-3, What kind?** What is the kind (or sort) of each? *(`λα : ∗ → ∗. α` : `(∗ → ∗) → (∗ → ∗)`. `λα : ∗. λβ : ∗ → ∗. β(β α)` : `∗ → (∗ → ∗) → ∗`. `(∗ → ∗) → ∗` is a kind, so it lives on floor 3 and its type is `□`.)*
2. **S5-3, Why does (?3) fail?** In the context `α : ∗, β : ∗`, β is the last declaration, yet `α : ∗, β : ∗ ⊢ β : ∗` is not derivable with (sort) and (var) alone. Why? *(To declare `β : ∗` after `α : ∗`, (var) needs the premiss (?4) `α : ∗ ⊢ ∗ : □`; and (sort) only gives `∗ : □` in the empty context.)*

---

## S0. Cold open (~1.0 min) *[§4.1, p. 85]*

**S0.1: One shape, many types**
- Three type badges: `β → β`, `γ → γ`, `(γ → β) → (γ → β)`. Their halves match in pairs, and a template `♦ → ♦` lifts off them: something, arrow, the same something.
- The same idea as `List<T>`: `List nat` is a type, `List bool` is a type, but `List` on its own is not.
- The template becomes a Type Machine, `λα : ∗. α → α`. Feed it `β`, and `β → β` rolls out; feed it `γ`, and `γ → γ`. A function that takes a type and returns a type: a **type constructor**.

*Voiceover (recorded, F01, 32.1 s; cues template 2.96 · list 6.40 · machine 19.36 · more 24.88):*
> [curious] These three types have the same shape. {template} [clear, steady voice] Something, arrow, the same something. {list} If you've written generic code, you've met this idea. List of T is a type for every T, but List on its own isn't a type: nothing is just a List. Give it a type, and out comes one. {machine} So here's a machine for this shape. Feed it beta, and beta to beta rolls out. {more} Feed it gamma, and you get gamma to gamma. A function that takes a type and returns a type: a type constructor.

*Animation, slide S0-1 · One shape, many types*
- Three lilac badges slide in by "three" (0.40 s). On "same" (1.68 s) the left and right halves of each badge take matching tints.
- **The device: a rubbing.** {template} (2.96 s): a thin sheet of paper settles over the three badges, and graphite strokes rub across it. On "arrow," (3.84 s) the arrow shows through in all three places at once; on "something." (5.12 s) the right-hand halves come up matching the left. The sheet lifts away carrying only the shared shape, `♦ → ♦`.
- {list} (6.40 s): a small code card, `List<T>`. On "every" (11.60 s) `List nat` and `List bool` appear under it with lilac type badges; on "nothing" (15.20 s) a bare `List` greys out, *not a type*; on "Give" (16.92 s) `nat` drops into the `<T>` slot and the card lights.
- {machine} (19.36 s): the rubbing folds into the Type Machine (recurring element 2, its first appearance), printed `λα : ∗. α → α`, with a rose `∗` hopper and `∗` chute. On "beta," (21.92 s) a `β` card drops in; on "rolls" (23.84 s) `β → β` rolls out of the chute.
- {more} (24.88 s): on "gamma," (25.20 s) a `γ` card drops in, and `γ → γ` is out by "gamma." (27.04 s); `(γ → β) → (γ → β)` waits beside it as the third badge. On "constructor." (31.20 s) the caption *type constructor* sets under the machine.

**S0.2: Three questions**
- The Dependency Grid: ordinary functions are *terms depending on terms*; type constructors are *types depending on types*, diagonally across.
- Letting types compute raises three questions: if a machine makes types, what is its type? Once types can be built in endless ways, who checks that a type is well formed? When a type computes to another, is it the same type?
- The answer, in brief: a tower of levels, and seven rules.

*Voiceover (recorded, F02, 27.8 s; cues light 3.84 · questions 7.28 · answer 24.00):*
> Ordinary functions are terms that depend on terms. {light} Type constructors are types that depend on types. {questions} And letting types compute raises three questions. If a machine makes types, what is its type? Once types can be built in endless ways, who checks that a type is well formed? And when a type computes to another, is it the same type? {answer} Answering them takes a tower of levels, and seven rules.

*Animation, slide S0-2 · Three questions*
- The Dependency Grid (recurring element 1) as a bed plan of four plots: rows *terms* / *types*, columns *on terms* / *on types*. On "functions" (0.64 s) the top-left plot, *terms on terms*, fills with grown blue plants.
- {light} (3.84 s): on "depend" (5.76 s) the bottom-right plot, *types on types*, breaks soil in teal: the first shoots. The other two plots stay bare: top right with a faint *a separate extension*, bottom left with a faint `?`.
- **The device: questions staked as plant labels in the new plot.** {questions} (7.28 s): on "type?" (13.60 s) a label pushes into the teal plot, *What is a machine's type?*; on "checks" (17.52 s) a second, *Who checks a type is well formed?*; on "same" (22.64 s) a third, *Is a computed type the same type?* Each leans a little, as labels do.
- {answer} (24.00 s): on "tower" (25.20 s) a small four-floor tower silhouette rises behind the plan (recurring element 3, a glimpse); on "seven" (26.72 s) seven blank rule pills line up under it.

---

## S1. Simple types in ninety seconds (~1.5 min) *[recap; no pages of this chapter; needed because the video is standalone]*

**S1.1: Terms, types, judgements**
- Types are built from type variables with one arrow: `α`, `α → β`, `(α → β) → α`. `α → β` is the type of functions from α to β.
- Terms: variables, applications `M N`, and functions `λx : A. M`, where every binder carries the type of its input.
- A judgement `Γ ⊢ M : A`: *in context Γ, term M has type A*. The context lists the types of the free variables.

*Voiceover (recorded, F03, 25.5 s; cues terms 10.88 · judgement 17.52):*
> First, a quick recap of simple types. Types are built from type variables with one arrow: alpha to beta is the type of functions from alpha to beta. {terms} Terms are variables, applications, and functions, and every function says the type of its input. {judgement} A judgement says: in this context, this term has this type. The context lists the types of the free variables.

*Animation, slide S1-1 · Terms, types, judgements*
- On "Types" (3.20 s) `α`, `α → β`, `(α → β) → α` type in, lilac. On "functions" (8.56 s) a brace under `α → β`: *functions from α to β*.
- {terms} (10.88 s): three small cards, *variable* `x`, *application* `M N` (amber), *function* `λx : A. M` (blue binder). On "input." (16.48 s) the `: A` in the binder lights lilac.
- {judgement} (17.52 s): `Γ ⊢ M : A` assembles, with braces *context* on "context," (19.36 s), *term* on "term" (20.40 s) and *type* on "type." (21.36 s).
- **The device: a planting plan's key.** On "context" (22.40 s) an example, `x : α, y : α → β ⊢ y x : β` (*for example*), redraws as a planting plan: the term `y x` as two symbols on the plan, the context as the key in the plan's corner (slate). On "free" (24.32 s) each symbol is joined to its line in the key by a short leader: *x is an α, y is an α → β*.

**S1.2: Three rules, and flags**
- **(var)**: a variable has the type its declaration says.
- **(appl)**: a function from A to B, applied to an A, gives a B. The plug test.
- **(abst)**: if `M : B` assuming `x : A`, then `λx : A. M : A → B`; the assumption moves into the λ.
  ```
  (appl)   Γ ⊢ M : A → B    Γ ⊢ N : A        (abst)   Γ, x : A ⊢ M : B
           ─────────────────────────                 ──────────────────────
                  Γ ⊢ M N : B                         Γ ⊢ λx : A. M : A → B
  ```
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside every line that may use it.

*Voiceover (recorded, F04, 32.8 s; cues appl 6.56 · abst 12.72 · flags 25.12):*
> Three rules. The variable rule: a variable has the type its declaration says. {appl} The application rule: a function from A to B, applied to an A, gives a B. {abst} The abstraction rule: if M has type B assuming x has type A, then lambda x, M is a function from A to B, and the assumption moves into the lambda. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.

*Animation, slide S1-2 · Three rules, and flags*
- Rule cards pin up one by one in their colours. On "variable" (1.60 s) the grey (var) card with the instance `x : α ⊢ x : α`; on "declaration" (5.04 s) a hairline joins the declaration's `α` to the conclusion's.
- {appl} (6.56 s): the amber (appl) card. On "applied" (10.00 s) the argument's type `A` slides up against the `A →` of the function's type; on "gives" (11.36 s) the matched pair drops away, leaving `B`.
- {abst} (12.72 s): the blue (abst) card. On "moves" (22.96 s) the tag `x : A` lifts off the end of the premiss's context and travels down into the λ, becoming its binder `λx : A.`.
- **The device: garden row markers.** {flags} (25.12 s): a three-line flag derivation; each declaration is a stake pushed in at the head of a row. On "flag," (28.72 s) a small cloth flag ties onto the stake; on "pole" (29.76 s) a gardener's string pulls taut from the stake down the row; on "every" (31.20 s) each line the string runs beside gets a small dot: *may use this declaration*.

**S1.3: Computing, and a fixed set of types**
- β-reduction: feed a function an argument, and it flows into every x: `(λx : α. f x) y →β f y`.
- **Subject Reduction:** computing never changes a type. With `f : α → β, y : α`, both sides have type `β`.
- In simple types, the set of types is fixed in advance: any arrow expression is a type, no questions asked. The grid: only *terms depending on terms*. Remember that fixed set; it is about to stop being true.

*Voiceover (recorded, F05, 30.7 s; cues same 7.28 · fixed 13.44 · grid 23.52):*
> Computing is beta-reduction: feed a function an argument, and the argument flows into every x. {same} Subject Reduction says computing never changes a type: both sides here have type beta. {fixed} And one more thing, easy to miss. In simple types, the set of types is fixed in advance. Any arrow expression is a type, no questions asked. {grid} Here, terms depend only on terms. Remember that fixed set of types. It's about to stop being true.

*Animation, slide S1-3 · Computing, and a fixed set of types*
- `(λx : α. f x) y` with its blue binding wire from `λx` to the `x`. On "argument," (3.44 s) the `y` lifts; on "flows" (4.96 s) it travels along the wire into the `x`'s place and the line becomes `→β f y`.
- {same} (7.28 s): the context `f : α → β, y : α` on a slate strip. On "never" (9.20 s) lilac type badges appear under both sides; on "beta." (12.40 s) both read `β`, joined by a green link, *same type*.
- **The device: a seed catalogue.** {fixed} (13.44 s): on "fixed" (18.16 s) a catalogue page slides in, titled *types*, listing arrow expressions in lilac (`α`, `β`, `α → β`, `β → α`, `(α → β) → α`, …) as a closed list. On "Any" (19.76 s) a new arrow expression is written beside it and is found already in the list, ticked; on "questions" (22.04 s) the page's footer reads *no questions asked*.
- {grid} (23.52 s): the bed plan, small, bottom right; on "only" (24.80 s) only *terms on terms* is planted. On "Remember" (26.68 s) a garden twist-tie loops round the catalogue's corner, *remember this*; on "stop" (29.52 s) the page's corner lifts once in a draught.

---

## S2. Type constructors (~1.3 min) *[§4.1, pp. 85–87]*

**S2.1: A function that returns a type**
- Abstract the type `α → α` over `α`: `λα : ∗. α → α`. The binder is teal; it binds a type variable, and the body is a type.
- It is *not* a type: nothing has type `λα : ∗. α → α`. It is a machine that makes types.
- Feed it, and β-reduction works one level up:
  ```
  (λα : ∗. α → α) β       →β  β → β
  (λα : ∗. α → α) γ       →β  γ → γ
  (λα : ∗. α → α)(γ → β)  →β  (γ → β) → (γ → β)
  ```

*Voiceover (recorded, F06, 30.2 s; cues beta 12.80 · gamma 18.88 · arrow 21.76 · level 27.48):*
> Take the type alpha to alpha, and abstract over alpha. The result, lambda alpha, alpha to alpha, isn't a type: nothing has it as its type. It's a machine that makes types. {beta} Feed it beta and compute: beta flows into both alphas, and you get beta to beta. {gamma} Feed it gamma, and you get gamma to gamma. {arrow} Feed it a whole arrow type, gamma to beta, and you get that type, arrow itself. {level} It's ordinary beta-reduction, one level up.

*Animation, slide S2-1 · A function that returns a type*
- **The device: dibber holes.** `α → α`, lilac. On "abstract" (2.48 s) a teal `λα : ∗.` grows on its front, and both `α`s are lifted out of the line, leaving two round holes in it joined by the teal binding wire beneath. On "result," (4.16 s) braces: *takes a type α* / *returns α → α*.
- On "nothing" (8.48 s) a lilac badge slot beside it stays dashed and empty: *nothing has this type*. On "machine" (10.80 s) the Type Machine sets beside it, printed with the same constructor.
- {beta} (12.80 s): `(λα : ∗. α → α) β`. On "flows" (15.36 s) the `β` slides along the teal wire and drops into both holes, one into each; on "get" (17.20 s) the line reads `→β β → β`.
- {gamma} (18.88 s): the same, quicker, with `γ`, `γ → γ` by "gamma." (20.88 s). {arrow} (21.76 s): on "whole" (22.24 s) the two-part card `γ → β` drops in; each hole takes the whole card, wrapped in brackets, and `(γ → β) → (γ → β)` is complete on "arrow" (26.16 s).
- {level} (27.48 s): on "ordinary" (27.88 s) S1-3's term-level reduction appears small beneath, in blue; on "up." (29.84 s) a thin arrow lifts it to the teal one: *one level up*.

**S2.2: More inputs**
- `λα : ∗. λβ : ∗. α → β`: a machine with two hoppers. Feed it two types, get the function type between them.
- `(λα : ∗. λβ : ∗. α → β) nat bool ↠β nat → bool`.
- Two type parameters, like `Map<K, V>`, a map from keys to values.

*Voiceover (recorded, F07, 14.9 s; cues feed 7.84 · map 11.40):*
> Machines can take more than one type. This one takes two, alpha and beta, and builds the function type between them. {feed} Feed it nat and bool, and out comes nat to bool. {map} Two type parameters, like a map from keys to values.

*Animation, slide S2-2 · More inputs*
- A machine with two hoppers, printed `λα : ∗. λβ : ∗. α → β`. On "two," (3.20 s) the second hopper opens; on "alpha" (3.92 s) and "beta," (4.76 s) the two teal wires light in turn, each into its side of the arrow.
- **The device: a cross.** {feed} (7.84 s): on "nat" (8.24 s) and "bool," (8.80 s) two flowers labelled `nat` and `bool` (*illustration*) stand over the hoppers; pollen from the first dusts the second, and a seed pod forms in the chute. On "comes" (9.76 s) it splits open: `nat → bool`, the left half in the first parent's tint, the right in the second's. Under it, `(λα : ∗. λβ : ∗. α → β) nat bool ↠β nat → bool`.
- {map} (11.40 s): on "map" (13.20 s) the caption `Map<K, V>`, its `K` and `V` sliding onto the two hoppers.

**S2.3: What type does a machine have?**
- `α` is a type: `α : ∗`. And `α → α` is a type: `α → α : ∗`.
- So `λα : ∗. α → α` takes something of type ∗ and returns something of type ∗: `λα : ∗. α → α : ∗ → ∗`.
- Two inputs: `λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗)`.
- Star was the type of all types; now there are more of these super-types. `∗ → ∗` is the type of a machine that turns one type into another.

*Voiceover (recorded, F08, 32.2 s; cues so 9.04 · two 18.40 · super 22.48):*
> So what is the type of a machine? Alpha is a type: alpha has type star. And alpha to alpha is a type too. {so} So lambda alpha, alpha to alpha takes something of type star, and returns something of type star. Its type is star to star. {two} The two-input machine has type star, to star to star. {super} Star was the type of all types. Now we need more super-types like it. Star to star is the type of a machine that turns one type into another.

*Animation, slide S2-3 · What type does a machine have?*
- On "Alpha" (2.64 s) `α : ∗`, the `∗` in rose, *α is a type*; on "alpha" (6.40 s) `α → α : ∗` below it.
- **The device: a seed packet.** {so} (9.04 s): the machine's printing, `λα : ∗. α → α`, becomes the front of a seed packet, and the packet turns over. On "takes" (11.60 s) its *sow:* line fills with a rose `∗`; on "returns" (13.88 s) its *harvest:* line fills with `∗`. On "Its" (15.84 s) the two lines join into the packet's kind, `∗ → ∗`, and the judgement `λα : ∗. α → α : ∗ → ∗` sets below.
- {two} (18.40 s): a second packet for the two-input machine; on "machine" (19.04 s) *sow: ∗, then ∗* and *harvest: ∗*; by "star." (21.44 s) `λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗)`.
- {super} (22.48 s): on "all" (23.84 s) a large rose `∗`, *the type of all types*; on "super-types" (26.00 s) `∗ → ∗` sets beside it; on "turns" (30.24 s) a small empty machine with a `∗` hopper and a `∗` chute: *∗ → ∗: the type of a machine*.

---

## S3. Kinds (~1.5 min) *[§4.1, pp. 86–88; twice-on-types from the exercises, p. 101]*

**S3.1: Kinds**
- These super-types are called **kinds**: `K = ∗ | K → K`. A kind is star, or an arrow between kinds. Rose on screen.
- Kinds group to the right, like arrow types: `∗ → ∗ → ∗` means `∗ → (∗ → ∗)`.
- A gallery: `∗`, `∗ → ∗`, `∗ → ∗ → ∗`, `(∗ → ∗) → ∗`, `(∗ → ∗) → ∗ → ∗`, `∗ → (∗ → ∗) → ∗`. The last three are for machines that take machines.
- Kinds are the types of type constructors.

*Voiceover (recorded, F09, 27.8 s; cues right 7.04 · gallery 14.56 · types 25.20):*
> These super-types are called kinds. A kind is either star, or an arrow between kinds. {right} They group to the right, just like arrow types: star to star to star means star, to star to star. {gallery} Here are a few. Star. Star to star. Star to star to star. And kinds with a star to star on the left, for machines that take machines. {types} Kinds are the types of type constructors.

*Animation, slide S3-1 · Kinds*
- On "kinds." (1.76 s) the grammar `K = ∗ | K → K`, rose. **The device: kinds grown as sprigs.** Each kind is a sprig that grows by one rule: a bud either stops as `∗`, or forks into two kinds, one each side of an `→`. On "either" (3.68 s) one bud closes as `∗`; on "arrow" (5.20 s) another forks.
- {right} (7.04 s): `∗ → ∗ → ∗` grows as a sprig; on "means" (11.68 s) its shape shows: a `∗` leaf on the left, and the right branch forking again. On "star," (12.24 s) a bracket closes round that right branch: `∗ → (∗ → ∗)`.
- {gallery} (14.56 s): sprigs grow, one per word: on "Star." (15.92 s) a single bud, `∗`; on "Star" (16.96 s) one fork, `∗ → ∗`; on "Star" (18.32 s) a fork that forks on the right, `∗ → ∗ → ∗`. On "left," (22.40 s) three more sprigs, each with a branch that is itself a fork left of an arrow: `(∗ → ∗) → ∗`, `(∗ → ∗) → ∗ → ∗`, `∗ → (∗ → ∗) → ∗`. On "machines." (24.08 s) a tiny machine icon hangs on each of those forked branches: *takes a machine*.
- {types} (25.20 s): on "constructors." (26.80 s) the six sprigs stand in a row as a low hedge, captioned *kinds: the types of type constructors*.

**S3.2: Variables that are machines**
- If kinds are types of a sort, there can be variables of any kind: `α : ∗ → ∗`, an unknown machine.
- With `γ : ∗`: `α γ : ∗`. An unknown machine applied to a type gives a type.
- Abstract over the machine: `λα : ∗ → ∗. α γ : (∗ → ∗) → ∗`. Its hopper takes a machine.
- Feed it the identity on types, `λβ : ∗. β`: `(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗`, and it computes to `γ`.
- `λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)` passes a machine straight through. In Haskell, this is how code is written for any container: the container itself is the parameter.

*Voiceover (recorded, F10, 39.2 s; cues apply 9.76 · abstract 13.28 · feed 21.28 · through 26.88):*
> If kinds are types of a sort, there can be variables of any kind. Here, alpha has kind star to star: an unknown machine. {apply} Apply it to gamma, a type, and you get a type. {abstract} Now abstract over the machine itself. Its hopper takes a machine, and its kind is: star to star, to star. {feed} Feed it the simplest machine there is, the identity on types, and it computes to gamma. {through} And this one passes a machine straight through. In Haskell, this is how you write code that works for any container: lists, optional values, trees. The container itself is the parameter.

*Animation, slide S3-2 · Variables that are machines*
- The context shelf holds `γ : ∗`; on "alpha" (5.36 s) `α : ∗ → ∗` joins it. On "unknown" (8.16 s) a machine drawn in outline only, a `?` on its front.
- {apply} (9.76 s): on "gamma," (10.52 s) a `γ` card drops into the outlined machine; on "type." (12.32 s) a lilac card comes out, `α γ : ∗`: a type, still unknown which.
- {abstract} (13.28 s): `λα : ∗ → ∗. α γ`. On "hopper" (16.12 s) a machine whose hopper is itself machine-shaped; by "star." (20.16 s) its kind, `(∗ → ∗) → ∗`, types under it.
- {feed} (21.28 s): on "identity" (23.44 s) the card `λβ : ∗. β`, a machine that hands back what it is given, slots into the machine-shaped hopper; on "gamma." (25.92 s) `γ` rolls out, with `(λα : ∗ → ∗. α γ)(λβ : ∗. β) ↠β γ`, kind `∗`.
- **The device: pots.** {through} (26.88 s): `λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)`; on "passes" (27.60 s) a machine goes in and the same machine comes out. On "container:" (33.04 s) a planting plan with an empty pot-shaped slot, `f`. On "lists," (34.00 s), "optional" (34.84 s) and "trees." (36.00 s) three pots of different shapes (`List`, `Maybe`, `Tree`, *for example*) drop into the slot in turn, the plant inside unchanged. On "parameter." (38.32 s) the slot's label lights rose: `f : ∗ → ∗`.

**S3.3: Twice, on types**
- `T ≡ λα : ∗. λβ : ∗ → ∗. β(β α) : ∗ → (∗ → ∗) → ∗`. Take a type and a machine; run the machine twice.
- With `nat : ∗` and `List : ∗ → ∗` declared: `T nat List ↠β List (List nat)`, a list of lists of numbers.
- `T nat (λγ : ∗. γ) ↠β nat`: running the identity machine twice changes nothing.

*Voiceover (recorded, F11, 20.2 s; cues feed 9.60 · identity 14.00):*
> Here's a machine that takes a type and a machine, and runs the machine twice. Its kind is star, to star to star, to star. {feed} Feed it nat and List, and out comes a list of lists of numbers. {identity} Feed it the identity machine instead, and you get nat back: running it twice changes nothing.

*Animation, slide S3-3 · Twice, on types*
- `T ≡ λα : ∗. λβ : ∗ → ∗. β(β α)`, teal wires below. On "twice." (4.00 s) the two `β`s pulse in turn, inner then outer. On "kind" (5.28 s) `∗ → (∗ → ∗) → ∗` types under it.
- **The device: two generations.** {feed} (9.60 s): the shelf declares `nat : ∗` and `List : ∗ → ∗`. On "nat" (10.00 s) `nat` sits at the foot of a small family tree; on "List," (10.64 s) a first generation grows above it, `List nat`; on "lists" (12.40 s) a second, the grandchild, `List (List nat)`, with `T nat List ↠β List (List nat)` beside it.
- {identity} (14.00 s): on "identity" (14.48 s) `List` is swapped for `λγ : ∗. γ`, and the tree regrows: each generation the image of its parent, `nat`, `nat`, `nat`. On "back:" (17.28 s) the three slide together into one `nat`; on "nothing." (19.52 s) `T nat (λγ : ∗. γ) ↠β nat`, kind `∗`.

---

## S4. The tower (~1.5 min) *[§4.1, pp. 87–88; the roof and the kind quiz from the exercises, p. 101]*

**S4.1: A type for the kinds**
- What is the type of `∗ → ∗`? A new symbol: **□**, "box", the type of all kinds. `∗ : □`, `∗ → ∗ : □`, `(∗ → ∗) → ∗ : □`.
- `∗` and `□` are the two **sorts**. The letter s stands for either.
- Four levels: 1 terms; 2 types and type constructors; 3 kinds; 4 □ alone.
- A judgement climbs one floor per colon: `t : nat : ∗ : □` (floors 1 to 4); `List : ∗ → ∗ : □` (floors 2 to 4). Nothing has type `List`, only `List` of something: a proper constructor has no inhabitants.

*Voiceover (recorded, F12, 36.6 s; cues sorts 10.88 · tower 16.16 · chain 23.60 · none 32.88):*
> And what is the type of star to star? One more symbol: box, the type of all kinds. Star has type box, and so does every other kind. {sorts} Star and box are called the sorts, and the letter s will stand for either one. {tower} So now there are four levels: terms, then types and type constructors, then kinds, then box alone. {chain} A judgement climbs one floor per colon: a term, its type, star, box. A machine like List starts one floor up. {none} Nothing has type List. Only List of something.

*Animation, slide S4-1 · A type for the kinds*
- `∗ → ∗ : ?`. On "box," (4.16 s) a rose `□` fills the `?`, *box*; on "Star" (7.04 s) `∗ : □`; on "every" (9.44 s) `(∗ → ∗) → ∗ : □` and the other kinds take `: □` too.
- {sorts} (10.88 s): two rose pills, `∗` and `□`, *the sorts*; on "s" (13.84 s) a third pill, `s`, flips between them.
- {tower} (16.16 s): the Level Tower (recurring element 3) builds from the ground: on "terms," (18.00 s) floor 1; on "types" (19.04 s) floor 2, *types and type constructors*; on "kinds," (21.28 s) floor 3; on "box" (22.32 s) floor 4, *□ alone*.
- **The device: a climbing vine.** {chain} (23.60 s): a vine is planted on floor 1 (shelf: `t : nat`, *for example*). On "term," (26.56 s) its first leaf, `t`; on "type," (27.60 s) it climbs to floor 2 and leafs `nat`; on "star," (28.16 s) floor 3, `∗`; on "box." (29.12 s) floor 4, `□`. One leaf per colon. On "List" (30.64 s) a second vine starts in a window box on floor 2: `List`, then `∗ → ∗`, then `□`.
- {none} (32.88 s): on "Nothing" (32.88 s) the wall under the window box, floor 1, shows a dashed empty space, *no term has type List*; on "Only" (34.72 s) `List nat` leafs on floor 2 beside it, and a term leaf grows under that one on floor 1.

**S4.2: The roof**
- Is there something above □? No: no judgement gives □ a type, and so nothing like `M → □` is ever a kind either.
- Why: every rule concludes something about ∗, a variable, an arrow, an application or a λ, or passes along a subject it already had. None of them is □.
- Four floors, and a roof.

*Voiceover (recorded, F13, 25.5 s; cues why 9.92 · roof 23.52):*
> Is there a floor above box? No. No judgement ever gives box a type, and so nothing like M to box is ever a kind either. {why} The reason is short: every rule concludes something about star, a variable, an arrow, an application or a lambda, or passes along a subject it already had. None of them is box. {roof} Four floors, and a roof.

*Animation, slide S4-2 · The roof*
- The tower, small, left. On "above" (0.96 s) a dotted fifth floor is sketched over □; on "No." (2.40 s) it fades. On "gives" (4.40 s) `□ : ?`; on "M" (7.04 s) `M → □ : ?`. Both slots stay empty.
- **The device: a register of descent.** {why} (9.92 s): a register in two columns, *rule* and *what it concludes about*. Entries ink in as said: on "star," (13.60 s) `∗`; on "variable," (14.48 s) `x`; on "arrow," (15.44 s) `A → B`; on "application" (16.24 s) `M N`; on "lambda," (17.44 s) `λx : A. M`; on "passes" (18.48 s) a last entry, its subject copied down from its premiss. On "None" (21.28 s) a reading line runs down the second column looking for `□`, and finds none: □ stands at the head of the register with its own parent's line blank.
- {roof} (23.52 s): on "roof." (24.88 s) a roof line closes over floor 4.

**S4.3: Pause and try: what kind?** *(pause 1)*
- What is the kind (or sort) of each?
  ```
  λα : ∗ → ∗. α                     : ?
  λα : ∗. λβ : ∗ → ∗. β(β α)        : ?
  (∗ → ∗) → ∗                       : ?
  ```
  *[countdown ring, 3 s]*
- Reveal: `(∗ → ∗) → (∗ → ∗)`; `∗ → (∗ → ∗) → ∗`; and the third is a kind, on floor 3, so its type is `□`.

*Voiceover (recorded, F14, 29.4 s; cues pause 11.28 · first 16.33 · second 20.97 · third 25.53; 3 s of silence at the `<gap 3>`):*
> Your turn. What is the kind of each of these? The first passes a machine through. The second is the twice machine. And the third is itself a kind. {pause} Pause the video, and work them out. `<gap 3>` {first} The first: star to star, to star to star. {second} The second: star, to star to star, to star. {third} And the third is a kind, so its type is box.

*Animation, slide S4-3 · Pause and try: what kind?*
- Three cards, each with an expression and an empty rose answer slot: on "first" (3.72 s) `λα : ∗ → ∗. α`; on "second" (6.24 s) `λα : ∗. λβ : ∗ → ∗. β(β α)`; on "third" (8.96 s) `(∗ → ∗) → ∗`.
- {pause} (11.28 s): *What kind (or sort) is each?* After "out." (12.88 s) the countdown ring (recurring element 5) empties over the 3 s of silence, about 13.3–16.3 s; nothing else moves.
- **The device: each answer posted to its floor.** {first} (16.33 s): on "star" (17.61 s) the first slot fills, `(∗ → ∗) → (∗ → ∗)`; the card slides onto floor 2 of a small tower at the right, its answer onto floor 3 above it.
- {second} (20.97 s): on "star," (22.09 s) `∗ → (∗ → ∗) → ∗`; card to floor 2, answer to floor 3.
- {third} (25.53 s): on "kind," (26.93 s) the third card itself rises to floor 3; on "box." (28.81 s) its slot fills `□`, which takes floor 4.

---

## S5. No type without a derivation (~2.1 min) *[§4.2, pp. 88–90]*

**S5.1: The list of types is gone**
- In simple types, the types were a fixed set, handed in from outside. Now types are built by computing, and junk is easy to write: `(λα : ∗. α → α)(λβ : ∗. β)` feeds a machine into a hopper that wants a type. It looks like a type. It isn't.
- New principle: something is a type only if the rules derive `Γ ⊢ A : ∗`, and a kind only if they derive `Γ ⊢ K : □`. The system checks its own types, with the same kind of judgement it uses for terms.

*Voiceover (recorded, F15, 34.7 s; cues junk 5.28 · principle 16.80 · kinds 25.60):*
> In simple types, the types were a fixed set, handed in from outside. {junk} Now types are built by computing, and junk is easy to write. This expression feeds a machine into a hopper that wants a type. It looks like a type. It isn't. {principle} So from here on, nothing is a type just because it looks like one. Something is a type only if the rules derive that it has type star, {kinds} and a kind only if they derive that it has type box. The system checks its own types, with the same kind of judgement it uses for terms.

*Animation, slide S5-1 · The list of types is gone*
- S1-3's catalogue page returns (callback), *types*, with an arrow into it from off screen: on "outside." (4.00 s) the arrow is labelled *given*.
- {junk} (5.28 s): on "computing," (6.64 s) the page greys and crumbles away. On "expression" (10.44 s) `(λα : ∗. α → α)(λβ : ∗. β)`; on "hopper" (12.08 s) the Type Machine's `∗` hopper is fed the machine card `λβ : ∗. β` and glows red (recurring element 2).
- **`color-correction`, the video's only one.** On "looks" (14.24 s) the whole expression takes on a warm lilac cast, the colour every type has worn so far: it passes for a type. On "isn't." (15.76 s) a colour correction sweeps across it from left to right and lifts the cast (about 1.5 s): in true colour, the argument shows rose-labelled, kind `∗ → ∗`, where a lilac type should be, and the whole carries no type badge.
- {principle} (16.80 s): on "nothing" (18.00 s) a caption, *looks like a type ≠ is a type*. On "derive" (23.40 s) the template `Γ ⊢ A : ∗`, *A is a type*, with a green *derive it*.
- {kinds} (25.60 s): on "box." (28.56 s) `Γ ⊢ K : □`, *K is a kind*. On "judgement" (32.72 s) a term's judgement `Γ ⊢ M : A` slides in beside the two: one shape, three uses.

**S5.2: (sort) and the new (var)**
- **(sort)**: `∅ ⊢ ∗ : □`. The one axiom.
- **(var)**: from `Γ ⊢ A : s`, conclude `Γ, x : A ⊢ x : A`, if x is new. A declaration goes on the shelf only once its type has been shown to be a type (s ≡ ∗) or a kind (s ≡ □). x can be a term variable or a type variable.
  ```
  (sort)  ∅ ⊢ ∗ : □            (var)      Γ ⊢ A : s
                                       ─────────────────   if x ∉ Γ
                                       Γ, x : A ⊢ x : A
  ```
- Double duty, with the Sort Dial: on □, `∗ : □` admits `α : ∗`, and `∗ → ∗ : □` admits `β : ∗ → ∗`; on ∗, `α : ∗` admits `x : α`, and `α → β : ∗` admits `y : α → β`.

*Voiceover (recorded, F16, 39.0 s; cues var 8.56 · box 24.40 · star 34.00):*
> Two rules start everything. The sort rule is the one axiom: in the empty context, star has type box. {var} The new variable rule says: if A has type s, a sort, you may add x of type A to the context, and then x has type A. So a declaration only goes on the shelf once its type has been shown to be a type or a kind. {box} And it does double duty. With s as box, it declares type variables: alpha of type star, or beta of kind star to star. {star} With s as star, it declares term variables: x of type alpha.

*Animation, slide S5-2 · (sort) and the new (var)*
- On "axiom:" (3.76 s) the rose (sort) card. On "empty" (5.04 s) an empty bed, labelled `∅`; on "box." (7.44 s) the first seed sprouts in it, a rose plant `∗ : □`.
- **The device: taking a cutting.** {var} (8.56 s): the (var) card, with the Sort Dial (recurring element 4). On "add" (13.60 s) a cutting is taken from a rooted plant `A : s` and set at the end of the bed as `x : A`. On "shelf" (20.32 s) the context shelf shows the new tag with a small green tick; on "shown" (22.04 s) a tag with no plant to cut from is held off the shelf, dashed.
- {box} (24.40 s): on "double" (25.12 s) the dial turns to face us; on "box," (26.96 s) it clicks to `□`. On "alpha" (29.60 s) a cutting from `∗ : □` becomes `α : ∗`; on "beta" (31.52 s) a cutting from `∗ → ∗ : □` becomes `β : ∗ → ∗`.
- {star} (34.00 s): on "star," (34.72 s) the dial clicks to `∗`. On "x" (37.52 s) a cutting from `α : ∗` becomes `x : α`, and by "alpha." (38.32 s) the double-duty table beside the bed has filled column by column, its fourth column (`α → β : ∗` admits `y : α → β`) last.

**S5.3: A first derivation, and three that fail** *(pause 2)*
- A first derivation, as a tree and then as flags:
  ```
  (1)  ∅ ⊢ ∗ : □                 (sort)
  (2)  α : ∗ ⊢ α : ∗             (var), dial on □
  (3)  α : ∗, x : α ⊢ x : α      (var), dial on ∗
  ```
- The catch: (var) only ever derives the *last* declaration. These fail: (?1) `α : ∗, x : α ⊢ α : ∗`; (?2) `α : ∗, β : ∗ ⊢ α : ∗`; (?3) `α : ∗, β : ∗ ⊢ β : ∗`, even though β is the last declaration.
- Pause and try: why does (?3) fail? *[countdown ring, 3 s]* Reveal: to declare β, (var) needs (?4) `α : ∗ ⊢ ∗ : □`, and (sort) only gives `∗ : □` in the empty context.

*Voiceover (recorded, F17, 49.6 s; cues flags 11.36 · fail 14.00 · puzzle 34.56 · reveal 39.52; 3 s of silence at the `<gap 3>`):*
> Here's a first derivation. Star has type box, so we may declare alpha, a type. Alpha is a type, so we may declare x of type alpha. {flags} The same three lines, as flags. {fail} But this rule only ever derives the last declaration. In the context alpha, x, we can't even say that alpha is a type. Nor in the context alpha, beta. And here's a puzzle: in the context alpha, beta, beta is a type. Beta is the last declaration, and it still fails. {puzzle} Pause, and think about why. `<gap 3>` {reveal} To declare beta, the variable rule needs star to have type box, in the context alpha. And the sort rule only works in the empty context.

*Animation, slide S5-3 · A first derivation, and three that fail*
- A tree builds: on "Star" (2.16 s) (1) `∅ ⊢ ∗ : □`; on "declare" (4.72 s) (2) `α : ∗ ⊢ α : ∗`, a small dial on `□`; on "declare" (9.08 s) (3) `α : ∗, x : α ⊢ x : α`, dial on `∗`.
- {flags} (11.36 s): by "flags." (13.12 s) the same three lines stand as flags beside the tree.
- {fail} (14.00 s): on "last" (16.00 s) the (var) card's conclusion lights only its last declaration. On "can't" (20.00 s) (?1) slides in, red; on "Nor" (22.56 s) (?2); on "puzzle:" (25.72 s) (?3), and on "last" (31.44 s) its `β : ∗` is underlined, *the last declaration*.
- {puzzle} (34.56 s): *Why does (?3) fail?* After "why." (36.00 s) the countdown ring empties over the 3 s of silence, about 36.5–39.5 s; nothing else moves.
- **The device: a seed that needs bare soil.** {reveal} (39.52 s): on "needs" (42.00 s) an arrow from (?3) up to its missing premiss, (?4) `α : ∗ ⊢ ∗ : □`, drawn as an empty spot in a bed labelled `α : ∗`. On "sort" (46.40 s) S5-2's first seed (callback) hovers over that bed and will not drop: the bed is already planted. On "empty" (48.16 s) it settles back into its own bare bed, `∅`, the only place (sort) can sow.

---

## S6. Weakening (~1.3 min) *[§4.3, pp. 90–92]*

**S6.1: Weakening**
- **(weak)**: from `Γ ⊢ A : B` and `Γ ⊢ C : s`, conclude `Γ, x : C ⊢ A : B`, if x is new.
  ```
  (weak)   Γ ⊢ A : B     Γ ⊢ C : s
           ────────────────────────   if x ∉ Γ
              Γ, x : C ⊢ A : B
  ```
- What you know stays true when you assume more, as long as the new assumption makes sense.
- Adding at the end is enough: inserting a declaration anywhere else (*thinning*, caption only) follows from it.

*Voiceover (recorded, F18, 26.6 s; cues keep 16.00 · thin 21.76):*
> The fix is called weakening. If you've derived that A has type B in some context, and C is a well-formed type or kind there, then you may add x of type C to the end of the context, and A still has type B. {keep} What you know stays true when you assume more, as long as the new assumption makes sense. {thin} Adding at the end is enough: inserting a declaration anywhere else follows from it.

*Animation, slide S6-1 · Weakening*
- On "weakening." (1.36 s) the (weak) card, with its dial. On "derived" (2.88 s) a green plant `A : B` stands in a bed `Γ`; on "well-formed" (7.20 s) `C : s` beside it; on "add" (10.24 s) the tag `x : C` goes in at the end of the bed; on "still" (14.00 s) `A : B` stands unchanged.
- **`rain-fall`, the video's only one.** {keep} (16.00 s): on "assume" (18.00 s) rain begins over the bed, a few of its drops labelled as new declarations (`x : C`, `y : D`, *for example*). The plant `A : B` stands through it, unbent, for about 3 s. On "sense." (20.76 s) one drop labelled with a junk type, `z : (λα : ∗. α → α)(λβ : ∗. β)`, is caught on a fine mesh over the bed and doesn't fall in: *only well-formed assumptions*. The rain stops by about 21.5 s.
- {thin} (21.76 s): on "end" (22.24 s) the new tag sits at the end of the bed; on "anywhere" (24.80 s) a dashed copy of it slips into the middle, captioned *thinning: follows from weakening*.

**S6.2: The four puzzles, solved**
- Each red judgement turns green as its tree builds:
  - (?1): (weak) on (2) and (2). The same judgement used twice, once as what we know and once to check that α is well formed.
  - (?4): (weak) on (1) and (1): `α : ∗ ⊢ ∗ : □`. This is line (5).
  - (?2): (weak) on (2) and (?4).
  - (?3): (var) on (?4).
- Everything is derivable. But in full trees, line (1) gets written out seven times.

*Voiceover (recorded, F19, 36.6 s; cues p1 3.12 · p4 14.40 · p2 20.48 · p3 24.64 · seven 30.04):*
> Now the puzzles fall one by one. {p1} Alpha is a type in the context alpha, x: weaken line two by line two itself, used once as what we know, and once to check that alpha is well formed. {p4} Star has type box in the context alpha: weaken the sort axiom by itself. {p2} With that, alpha is a type in the context alpha, beta. {p3} And beta is a type there too: the variable rule finally has its premiss. {seven} Everything is derivable. But look at the trees: the very first line gets written out seven times.

*Animation, slide S6-2 · The four puzzles, solved*
- Four small panels in a 2×2, each with a red puzzle label, (?1), (?4), (?2), (?3), in the order they will fall; on "one." (2.24 s) all four stand red.
- **The device: dividing a clump.** {p1} (3.12 s): (?1) `α : ∗, x : α ⊢ α : ∗`. On "itself," (8.68 s) judgement (2) `α : ∗ ⊢ α : ∗` is drawn as a single clump, and a spade divides it in two; on "know," (10.80 s) one half goes to the left premiss, *what we know*; on "check" (12.00 s) the other to the right, *α is well formed*. (weak) closes the tree, and the label turns green.
- {p4} (14.40 s): (?4) `α : ∗ ⊢ ∗ : □`. On "sort" (18.40 s) the first plant, (1) `∗ : □`, is divided the same way, and by "itself." (19.36 s) it is set into the bed `α : ∗` (callback to S5-3: now it grows there), as line (5).
- {p2} (20.48 s): on "alpha," (23.20 s) (?2) closes, (weak) on (2) and (5). {p3} (24.64 s): on "premiss." (28.88 s) (?3) closes, (var) on (5).
- {seven} (30.04 s): on "trees:" (32.40 s) the four trees are drawn in full; on "seven" (35.52 s) every copy of line (1) in them glints in turn, and a small counter reaches *7*.

**S6.3: Trees vs flags**
- The same seven results as one flag derivation, lines (1)–(7).
- Line (1) appears once instead of seven times; line (2), written once, is used four times. Trees repeat themselves. Flags don't.

*Voiceover (recorded, F20, 17.6 s; cues count 7.68):*
> Here are the same results as one flag derivation. Each fact is written once, and later lines just point back at it. {count} The first line appears once instead of seven times, and line two, written once, is used four times. Trees repeat themselves. Flags don't.

*Animation, slide S6-3 · Trees vs flags*
- On "flag" (1.76 s) the seven results build as one flag derivation, lines (1)–(7), rule names right-aligned in their rule colours.
- **The device: pedigree collapse.** On "once," (4.40 s) S6-2's trees (callback) redraw as one family tree in which the same ancestor, line (1), appears seven times, each copy with its own box. On "point" (6.24 s) the seven copies slide together into one box, and every line that descended from them sends a thin slate line back to it.
- {count} (7.68 s): on "seven" (9.68 s) a tally, *(1): 7 in trees, 1 in flags*. On "four" (13.28 s) four back-lines run from later lines to (2): *(2): written once, used four times*.
- On "Trees" (14.64 s) the tree version fades to a ghost; on "Flags" (16.48 s) the flag version brightens.

---

## S7. Forming types, on two floors (~1.7 min) *[§4.4–4.5, pp. 93–95]*

**S7.1: (form)**
- **(form)**: from `Γ ⊢ A : s` and `Γ ⊢ B : s`, conclude `Γ ⊢ A → B : s`.
  ```
  (form)   Γ ⊢ A : s     Γ ⊢ B : s
           ────────────────────────
                Γ ⊢ A → B : s
  ```
- With s as ∗: (8) `α : ∗, β : ∗ ⊢ α → β : ∗`, from (6) and (7). An arrow type.
- With s as □: (9) `α : ∗ ⊢ ∗ → ∗ : □`, from (5) twice. An arrow kind.
- One rule for arrow types and arrow kinds. Same move, one floor apart.

*Voiceover (recorded, F21, 28.6 s; cues type 10.16 · kind 17.28):*
> Now that types must be derived, we need a rule to build them. The formation rule: if A and B both have sort s, so does A to B. {type} With s as star, it builds arrow types: alpha to beta is a type, from lines six and seven. {kind} With s as box, it builds arrow kinds: star to star is a kind. One rule, for arrow types and arrow kinds. Same move, one floor apart.

*Animation, slide S7-1 · (form)*
- On "formation" (4.24 s) the lilac (form) card, with its dial. On "so" (8.40 s) the two premisses' `s` slide down and merge into the conclusion's one `s`.
- **The device: one planting pattern on two terraces.** Two garden terraces, the lower marked *types*, the upper *kinds*. {type} (10.16 s): on "star," (10.96 s) the dial clicks to `∗`, and a planting pattern (two plants joined by an arrow-shaped trellis) is laid out on the lower terrace. On "alpha" (13.60 s) it reads (8) `α : ∗, β : ∗ ⊢ α → β : ∗`; on "six" (15.92 s) its two plants are labelled (6) and (7).
- {kind} (17.28 s): on "box," (18.00 s) the dial clicks to `□`, and the same pattern lifts whole onto the upper terrace; on "star" (20.64 s) it reads (9) `α : ∗ ⊢ ∗ → ∗ : □`, both plants (5).
- On "Same" (26.32 s) a bracket spans both terraces, *same move*; on "apart." (27.84 s) a small *one floor* mark between them.

**S7.2: (appl) and (abst), on two floors**
- **(appl)** as before: from `M : A → B` and `N : A`, conclude `M N : B`.
- **(abst)** gains a second premiss: the function type it hands out must itself be well formed.
  ```
  (abst)   Γ, x : A ⊢ M : B     Γ ⊢ A → B : s
           ───────────────────────────────────
                Γ ⊢ λx : A. M : A → B
  ```
- Both work on two floors: with s as ∗ they build ordinary functions on terms (of types like `(α → β) → γ`); with s as □ they build type constructors (of kinds like `(∗ → ∗) → ∗`), like the machine that takes a machine.
- Missing on purpose: in λω no term takes a type as input. Its functions on types live entirely on the type floor.

*Voiceover (recorded, F22, 33.6 s; cues abst 2.40 · floors 10.40 · missing 24.32):*
> Application stays as it was. {abst} Abstraction gains a second premiss: the function type it hands out, A to B, must itself be well formed. {floors} And both rules work on two floors. With s as star, they build ordinary functions on terms. With s as box, the same rules build type constructors, like the machine that takes a machine. {missing} One thing is missing on purpose. In this system, no term takes a type as input. Its functions on types live entirely on the type floor.

*Animation, slide S7-2 · (appl) and (abst), on two floors*
- On "Application" (0.00 s) the amber (appl) card as in S1-2; on "was." (1.44 s) a small *unchanged* tag.
- {abst} (2.40 s): the blue (abst) card. On "second" (3.68 s) a second premiss slot opens, `Γ ⊢ A → B : s`; on "hands" (6.00 s) a lilac line traces the conclusion's `A → B` back to it; on "formed." (9.36 s) the dial appears on the card.
- {floors} (10.40 s): two columns under two dials. On "star," (13.92 s) dial `∗`: a term of type `(α → β) → γ`. On "box," (18.24 s) dial `□`: a constructor of kind `(∗ → ∗) → ∗`; on "machine." (22.88 s) it is S3-2's machine with the machine-shaped hopper (callback), `λα : ∗ → ∗. α γ`.
- **The device: a walled garden with no gate.** {missing} (24.32 s): the term floor and the type floor redraw as two walled gardens, one above the other. On "no" (27.76 s) a term walks the wall looking for a way up to take a type, and the wall is gateless all round: *no term takes a type*. On "entirely" (32.00 s) the constructors gather inside the upper garden: *functions on types: the type floor only*.

**S7.3: Typing a type computation**
- Goal: in context `β : ∗`, what is `(λα : ∗. α → α) β`?
- The flag derivation (10)–(17):
  ```
  β : ∗
  (10) ∗ : □                        (weak)
  │ α : ∗
  │ (11) α : ∗                      (var)
  │ (12) α → α : ∗                  (form)
  │ (13) ∗ → ∗ : □                  (form)
  (14) λα : ∗. α → α : ∗ → ∗        (abst) on (12), (13)
  (15) β : ∗                        (var)
  (16) (λα : ∗. α → α) β : ∗        (appl) on (14), (15)
  (17) β → β : ∗                    (form) on (15), (15)
  ```
- Both sides of `(λα : ∗. α → α) β →β β → β` have kind ∗: Subject Reduction, one floor up.

*Voiceover (recorded, F23, 37.7 s; cues build 9.52 · feed 22.96 · other 28.40 · same 32.72):*
> Let's type a type computation. In the context beta, a type, what is lambda alpha, alpha to alpha, applied to beta? {build} First build the machine. Alpha to alpha is a type, by formation. Star to star is a kind, by formation on the box floor. So by abstraction, the machine has kind star to star. {feed} Beta is a type, so by application, the whole expression has kind star. {other} And beta to beta, what it computes to, is a type too. {same} Both sides of the reduction have the same kind: Subject Reduction, one floor up.

*Animation, slide S7-3 · Typing a type computation*
- On "computation." (1.04 s) the goal: in context `β : ∗`, `(λα : ∗. α → α) β`; on "beta?" (8.16 s) a rose `?` badge under it.
- {build} (9.52 s): the flag derivation builds on the left, each line lighting its rule pill; (10) and (11) are already in place, small. On "formation." (13.68 s) (12) `α → α : ∗`; on "kind," (16.00 s) (13) `∗ → ∗ : □`, a small dial on `□`; on "abstraction," (18.96 s) (14) `λα : ∗. α → α : ∗ → ∗`.
- {feed} (22.96 s): on "Beta" (22.96 s) (15) `β : ∗`; on "application," (25.20 s) (16) `(λα : ∗. α → α) β : ∗`, and the `?` badge becomes `∗`.
- {other} (28.40 s): on "computes" (30.40 s) the reduction `(λα : ∗. α → α) β →β β → β` on the right; on "too." (31.92 s) (17) `β → β : ∗`, its `∗` badge under the right-hand side.
- **The device: two kind tags that coincide.** {same} (32.72 s): on "same" (34.40 s) the two `∗` badges slide along the reduction arrow toward each other and lie exactly one on the other, a single tag; on "Subject" (35.76 s) it reads *Subject Reduction, one floor up*.

---

## S8. Shortened derivations (~0.9 min) *[§4.6, pp. 95–96]*

**S8.1: Most of it is bookkeeping**
- To establish (8), `α → β : ∗`, the full tree needs five other judgements: (1), (2), (5), (6), (7). All obvious.
- The routine steps are always the same: (sort), (var) and (weak); (form); and the second premiss of (abst). All they do is check that something is well formed.

*Voiceover (recorded, F24, 23.0 s; cues routine 11.04):*
> Derivations like these are mostly bookkeeping. Just to establish that alpha to beta is a type, the full tree needs five other judgements, and every one of them is obvious. {routine} The routine steps are always the same: the sort, variable and weakening rules, the formation rule, and the second premiss of abstraction. All they do is check that something is well formed.

*Animation, slide S8-1 · Most of it is bookkeeping*
- **The device: roots.** On "bookkeeping." (2.08 s) line (8), `α → β : ∗`, stands as a plant above a ground line. On "establish" (3.80 s) the full tree behind it grows downward as its root system; on "five" (7.52 s) five distinct roots are labelled (6), (7), (2), (5), (1), with (1) branching in several places; on "obvious." (10.00 s) every root takes the same pale tone, *obvious*.
- {routine} (11.04 s): chips name what kind of root each is: on "sort," (13.76 s) (sort); on "variable" (14.68 s) (var); on "weakening" (15.20 s) (weak); on "formation" (16.76 s) (form); on "second" (18.00 s) *(abst), second premiss*. On "formed." (22.24 s) a single label runs along the ground line: *below here: checks that something is well formed*.

**S8.2: Skip the obvious**
- The full derivation of (16) collapses to two flags and three lines: (12); (14), with (abst) cited on its first premiss only; (16).
- The trade-off: less precise, a real cost. But people make mistakes in long, boring stretches, and a computer can fill in every skipped step. Write the interesting steps, and let a machine check the rest.

*Voiceover (recorded, F25, 31.8 s; cues short 4.96 · computer 18.80):*
> So we skip them. Here's the full derivation of our type computation. {short} Shortened, it's two flags and three lines: alpha to alpha is a type, so the machine has kind star to star, so the application has kind star. Abstraction is cited with its first premiss only. {computer} It's less precise, and that's a real cost. But people make mistakes in long, boring stretches, and a computer can fill in every skipped step. Write the interesting steps, and let a machine check the rest.

*Animation, slide S8-2 · Skip the obvious*
- On "full" (2.28 s) the full derivation of (16), flags `β : ∗` and `α : ∗` and lines (10)–(16), in full colour.
- **`curves`, the video's only one.** {short} (4.96 s): on "Shortened," (4.96 s) a tone curve is applied over the derivation. The routine lines, (10), (11), (13) and (15), have been drawn in mid-tones; the curve pulls the mid-tones down into the ground so they sink out of sight (about 2.5 s), while the interesting lines keep full contrast. On "lines:" (7.20 s) what remains is two flags and three lines. On "alpha" (8.40 s) (12) brightens; on "machine" (10.64 s) (14); on "application" (13.48 s) (16). On "first" (17.12 s) (14)'s citation reads *(abst) on (12)*.
- {computer} (18.80 s): on "precise," (19.28 s) the curve eases a little and the sunk lines show as faint ghosts, *less precise*. On "mistakes" (22.56 s) a long hand-written stretch gets a small slip mark (*illustration*). On "fill" (26.24 s) a small box labelled *a computer* restores the ghost lines one by one. On "interesting" (28.80 s) the three kept lines glow briefly; on "check" (30.88 s) a ✓ beside the computer.

---

## S9. The conversion rule (~2.0 min) *[§4.7, pp. 97–98]*

**S9.1: The surprise**
- Context: `β : ∗, x : (λα : ∗. α → α) β`. By (var), `x : (λα : ∗. α → α) β`.
- That type computes to `β → β`. So surely `x : β → β`?
- Not derivable with these rules. No rule ever changes a type by computing it.

*Voiceover (recorded, F26, 29.5 s; cues computes 12.48 · fails 18.64):*
> [curious] Now, a surprise. [clear, steady voice] Declare beta, a type, and x of type lambda alpha, alpha to alpha, applied to beta. By the variable rule, x has that type. {computes} And that type computes to beta to beta. So surely, x has type beta to beta? {fails} It doesn't. Not with these rules. No rule ever changes a type by computing it. Everyone can see that the type computes to beta to beta. The rules can't.

*Animation, slide S9-1 · The surprise*
- On "Declare" (2.68 s) the shelf takes `β : ∗`, then on "x" (4.80 s) `x : (λα : ∗. α → α) β`. On "variable" (9.68 s) (var) gives `x : (λα : ∗. α → α) β`, green.
- {computes} (12.48 s): on "computes" (13.20 s) a teal `→β` arrow under its type, to `β → β`. On "surely," (15.52 s) the wanted judgement `x : β → β` types in below, outlined, waiting.
- **`snow-fall`, the video's only one.** {fails} (18.64 s): on "doesn't." (18.92 s) snow begins over the derived judgement, and its type, `(λα : ∗. α → α) β`, frosts over where it stands: held in the form it was written (about 4 s of snow). On "changes" (22.32 s) the teal arrow pulls at it and nothing moves; the wanted judgement turns red, *not derivable*. On "Everyone" (24.56 s) the snow thins out; the `→β β → β` beside it stays in plain sight. On "can't." (28.88 s) the frosted judgement is still as it was.

**S9.2: (conv)**
- **(conv)**: from `Γ ⊢ A : B` and `Γ ⊢ B′ : s`, conclude `Γ ⊢ A : B′`, if `B =β B′`.
  ```
  (conv)   Γ ⊢ A : B     Γ ⊢ B′ : s
           ─────────────────────────   if B =β B′
                  Γ ⊢ A : B′
  ```
- Instance: (18) `x : (λα : ∗. α → α) β` (var); (19) `β → β : ∗`; (20) `x : β → β` (conv).
- It works backwards too: from `λy : α. x : α → α`, conclude `λy : α. x : (λβ : ∗. β → β) α`, the unreduced form (context `α : ∗, x : α`).

*Voiceover (recorded, F27, 28.6 s; cues instance 13.68 · back 17.68):*
> So we add a rule: conversion. If A has type B, and B prime is a well-formed type or kind, and B and B prime are beta-equal, then A has type B prime. {instance} With it, x has type beta to beta, at last. {back} And it works in both directions. A function of type alpha to alpha also has type lambda beta, beta to beta, applied to alpha: the unreduced form.

*Animation, slide S9-2 · (conv)*
- On "conversion." (1.68 s) the teal (conv) card, with its dial. On "prime" (5.36 s) its second premiss lights; on "beta-equal," (10.00 s) its side condition, `B =β B′`.
- {instance} (13.68 s): (18) and (19) set over (20) `x : β → β`. On "last." (16.72 s) the frost of S9-1 (callback) melts off the judgement, and the red one turns green.
- **The device: a two-sided plant tag.** {back} (17.68 s): on "both" (18.48 s) a tag hangs by a string from `λy : α. x` (context `α : ∗, x : α`), its front reading `α → α`. On "also" (22.16 s) the tag turns over on its string (CSS 3D) to its back: `(λβ : ∗. β → β) α`. On "unreduced" (27.20 s) it hangs half-turned, both faces visible, `=β` between them.

**S9.3: Why check B′?**
- B is well formed already, and B′ equals it. Isn't that enough?
- No: `β → γ =β (λα : ∗. β → γ) y`, for any y, because α isn't used. Take `y : β`, a term: the machine wants a type and gets a term. Junk, yet it computes to a perfectly good type.
- So (conv) insists on its second premiss, `Γ ⊢ B′ : s`. Shortened derivations skip that check when B′ is obviously fine.

*Voiceover (recorded, F28, 33.3 s; cues junk 6.08 · check 25.36):*
> Why does conversion check that B prime is well formed? B already is, and they're equal. {junk} But equal up to computing isn't enough. Beta to gamma equals lambda alpha, beta to gamma, applied to anything at all, because alpha isn't used. Apply it to y, a term. The machine wants a type, and gets a term: junk. Yet it computes to a perfectly good type. {check} So conversion insists on its second premiss. In shortened derivations, we skip that check when B prime is obviously fine.

*Animation, slide S9-3 · Why check B′?*
- On "check" (1.12 s) the (conv) card's second premiss pulses; on "equal." (5.40 s) `B =β B′` beside it, *why check?*
- {junk} (6.08 s): on "Beta" (8.96 s) `β → γ =β (λα : ∗. β → γ) M`. On "anything" (13.36 s) `M` cycles through a few cards; on "used." (15.52 s) the teal wire from `λα` searches the body and finds no `α`: *α unused*.
- **`zigzag`, the video's only one.** On "Apply" (16.56 s) the shelf declares `y : β`, a term, and `M` becomes `y`. On "machine" (19.12 s) a Type Machine printed `λα : ∗. β → γ` takes the `y` card into its `∗` hopper; on "term:" (21.00 s) the machine and its expression buckle into a zigzag, the shape of a part that doesn't fit, for about 2 s; on "junk." (21.76 s) its hopper glows red.
- On "computes" (23.08 s) a teal `→β` arrow runs from the buckled expression to `β → γ`, flat and clean: *a perfectly good type*.
- {check} (25.36 s): on "insists" (26.16 s) the second premiss `Γ ⊢ B′ : s` lights, and the buckled expression can't pass it. On "skip" (30.16 s) a small shortened derivation shows the same check faded: *skipped when B′ is obviously fine*.

**S9.4: Three panels**
- **Subject Reduction** (a theorem): compute the subject, and the type stays.
- **Type Reduction** (a special case of (conv)): compute the type, and the subject keeps it. Not provable without a new rule.
- **Conversion** (the rule): swap a type for any well-formed type it is β-equal to.
  ```
  Subject Reduction   Γ ⊢ A : B,  A →β A′            ⇒  Γ ⊢ A′ : B
  Type Reduction      Γ ⊢ A : B,  B →β B′            ⇒  Γ ⊢ A : B′
  Conversion          Γ ⊢ A : B,  Γ ⊢ B′ : s,  B =β B′  ⇒  Γ ⊢ A : B′
  ```
- Computing the subject never needed a new rule. Computing the type did.

*Voiceover (recorded, F29, 29.6 s; cues typered 8.72 · conv 18.88 · summary 24.88):*
> Three ideas, side by side. Subject Reduction is a theorem: compute the subject, and the type stays. {typered} Type Reduction goes the other way: compute the type, and the subject keeps it. That one isn't provable without a new rule; it's a special case of conversion. {conv} And conversion itself lets you swap a type for any well-formed type it's beta-equal to. {summary} Computing the subject never needed a new rule. Computing the type did.

*Animation, slide S9-4 · Three panels*
- On "side." (1.84 s) three panel outlines side by side. On "theorem:" (4.88 s) panel 1 fills, *Subject Reduction, a theorem*; on "compute" (5.76 s) its subject reduces in place; on "stays." (7.44 s) the type under it has not moved.
- {typered} (8.72 s): panel 2, *Type Reduction*. On "compute" (10.88 s) its type reduces; on "keeps" (12.56 s) the subject holds still. On "provable" (14.56 s) the panel's border turns dashed, *needs a new rule*.
- **The device: one panel nesting inside another.** On "special" (17.12 s) panel 2 shrinks and slides into panel 3, where it sits as an inset.
- {conv} (18.88 s): panel 3, *Conversion, the rule*. On "swap" (20.80 s) its type swaps for a β-equal partner and back; on "well-formed" (22.00 s) its second premiss lights.
- {summary} (24.88 s): on "never" (26.16 s) panel 1 stands alone, needing nothing; on "did." (29.28 s) the (conv) card pins beside panel 3, its inset still inside.

---

## S10. What carries over (~0.9 min) *[§4.7–4.8, pp. 98–100]*

**S10.1: The Rule Wall, complete**
- Seven rules: (sort); (var) and (weak), which build contexts; (form), which builds types and kinds; (appl) and (abst); (conv).
- Five of them mention a sort s ((var), (weak), (form), (abst), (conv)), and so work on two floors at once. (appl) works on both floors without needing one.

*Voiceover (recorded, F30, 23.2 s; cues sorts 15.84):*
> Here is the whole system: seven rules. The sort axiom. The variable rule and weakening, which build contexts. Formation, which builds types and kinds. Application and abstraction. And conversion. {sorts} Five of them mention a sort, and so work on two floors at once. Application works on both floors without needing one.

*Animation, slide S10-1 · The Rule Wall, complete*
- On "seven" (2.08 s) seven empty card outlines on the wall. Cards pin up as named: on "sort" (3.76 s) (sort); on "variable" (5.28 s) (var); on "weakening," (6.48 s) (weak), and on "contexts." (7.68 s) a bracket joins those two, *build contexts*; on "Formation," (8.88 s) (form), *builds types and kinds*; on "Application" (12.08 s) (appl); on "abstraction." (13.04 s) (abst); on "conversion." (14.48 s) (conv).
- **The device: one card, two floors.** {sorts} (15.84 s): on "sort," (16.96 s) rose dials appear on the five cards whose premisses mention `s`. On "two" (18.48 s) a line divides the wall into two floors, *types (∗)* and *kinds (□)*, and each dial card unfolds like a hinged pair into two halves, one on each floor, its dial set to that floor.
- On "Application" (20.16 s) the (appl) card, with no dial, simply stretches to span both floors.

**S10.2: Unique, up to conversion**
- Most guarantees of simple types survive: Subject Reduction, Church–Rosser (results don't depend on the order of computing), and every computation ends. Caption: *proofs not shown (Barendregt, 1992)*.
- One changes: **Uniqueness of Types** becomes *unique up to conversion*. If `Γ ⊢ A : B₁` and `Γ ⊢ A : B₂`, then `B₁ =β B₂`.
- The example: x has type `(λα : ∗. α → α) β` and type `β → β`. One type, up to computing.

*Voiceover (recorded, F31, 30.5 s; cues unique 11.36 · example 19.84):*
> Most of the guarantees of simple types survive: computing preserves types, results don't depend on the order of computing, and every computation ends. {unique} One changes. A term no longer has exactly one type. Any two types of the same term are beta-equal. {example} Here, x has type lambda alpha, alpha to alpha, applied to beta, and also beta to beta. A term has one type, up to computing.

*Animation, slide S10-2 · Unique, up to conversion*
- A short list: on "preserves" (4.00 s) *Subject Reduction*; on "order" (6.88 s) *Church–Rosser*; on "ends." (9.92 s) *every computation ends*; each with a green tick. Caption: *proofs not shown (Barendregt, 1992)*.
- {unique} (11.36 s): on "changes." (11.76 s) a fourth row, *Uniqueness of Types*; on "exactly" (14.32 s) its tick turns amber, *up to conversion*; on "beta-equal." (18.48 s) `Γ ⊢ A : B₁`, `Γ ⊢ A : B₂` ⇒ `B₁ =β B₂`.
- **`white-balance`, the video's only one.** {example} (19.84 s): on "x" (20.64 s) the term `x` with two type badges, set side by side as two photographs of one subject. On "lambda" (21.44 s) the left photograph, `(λα : ∗. α → α) β`, under a warm cast; on "also" (25.28 s) the right, `β → β`, under a cool cast. They look like two things. On "one" (28.24 s) a white balance runs across both (about 2 s): the casts neutralize, the left badge's reduct `β → β` shows faintly through it, lined up with the right, and `=β` links them.
- On "computing." (29.60 s) the caption *one type, up to computing*.

---

## S11. The wider world (~1.2 min) *[§4.9–4.10, p. 100]*

**S11.1: System Fω**
- Girard, 1972: types depending on types, combined with polymorphism (terms that take types as inputs), give **System Fω**. The functions on numbers it can define are exactly those that higher-order arithmetic can prove total.
- On its own, λω is mostly a stepping stone. With polymorphism, three of the four cells of the grid light up.

*Voiceover (recorded, F32, 28.0 s; cues grid 19.68):*
> Types depending on types first appeared in Jean-Yves Girard's thesis in nineteen seventy-two, combined with polymorphism, where terms take types as inputs. He called the result System F omega. The functions on numbers it can define are exactly those that higher-order arithmetic can prove total. {grid} On its own, lambda omega is mostly a stepping stone. Put it together with polymorphism, and three of the four cells light up.

*Animation, slide S11-1 · System Fω*
- On "Girard's" (3.04 s) a card: *1972 · Jean-Yves Girard · System Fω*.
- **The device: a marriage line.** On "combined" (5.84 s) two names on a family-tree line, *types on types* (λω, teal) and *polymorphism* (terms on types, gold); on "inputs." (9.20 s) a marriage line joins them; on "omega." (12.32 s) their child below: *System Fω*.
- On "numbers" (14.24 s) a line under the child, *its functions on numbers: exactly those higher-order arithmetic proves total*, complete by "total." (18.76 s).
- {grid} (19.68 s): the bed plan. On "stepping" (22.24 s) the λω name settles as a flat stepping stone on the path toward the child; on "together" (23.92 s) the gold plot, *terms on types*, is planted, and on "light" (27.20 s) three plots stand planted. *Types on terms* stays bare, with its `?`.

**S11.2: In real languages**
- Haskell writes kinds as `*`: `[] :: * -> *` (the list constructor), `Maybe :: * -> *`, `Either :: * -> * -> *` (Haskell 98 notation).
- A length function needs both ideas: `length : Πα : ∗. List α → nat`, "for every type α, a list of α gives a number". The *for every* comes from polymorphism; the `List α` from type constructors.
- Some languages, like Haskell and Scala, let you take `List` itself as a parameter.

*Voiceover (recorded, F33, 29.8 s; cues length 12.08 · scala 24.48):*
> You can see kinds in real languages. Haskell writes the kind of the list constructor as star to star, and Either, which takes two types, as star to star to star. {length} A length function needs both ideas at once: for every type alpha, a list of alpha gives a number. The for every comes from polymorphism. The list of alpha comes from type constructors. {scala} And some languages, like Haskell and Scala, let you take List itself as a parameter.

*Animation, slide S11-2 · In real languages*
- On "Haskell" (2.72 s) a code card in Haskell 98 notation: on "list" (4.16 s) `[] :: * -> *`; on "Either," (7.44 s) `Either :: * -> * -> *`; `Maybe :: * -> *` sits small between them. A note: *`*` is Haskell's ∗*.
- **The device: a graft.** {length} (12.08 s): `length : Πα : ∗. List α → nat`, drawn as a stem with a graft union in it. On "every" (15.24 s) the upper part, `Πα : ∗.`, takes the gold of the polymorphism plot, *for every type α*; on "list" (16.64 s) the stock, `List α → nat`, shows its teal `List α`. On "polymorphism." (20.24 s) a label on the scion, *from polymorphism*; on "constructors." (23.36 s) one on the stock, *from type constructors*; the union is wrapped with a strip of grafting tape: one type, from two lines.
- {scala} (24.48 s): on "Haskell" (25.84 s) and "Scala," (26.40 s) two small tags; on "List" (27.84 s) the bare `List` drops into a parameter slot `f : ∗ → ∗` (*for example*).

**S11.3: Mini ID card**
- **Name:** λω, types that depend on types. **Extended to:** System Fω (Girard, 1972).
- **New:** type constructors, kinds, □. **Rules:** seven, most of them working on two floors.
- **Kept:** Subject Reduction, Church–Rosser, every computation ends; types unique up to conversion.

*Voiceover (recorded, F34, 16.2 s; no cues):*
> In short: lambda omega. Types that depend on types. New: type constructors, kinds, and box. Seven rules, most of them working on two floors. And it keeps the guarantees, with types unique up to conversion.

*Animation, slide S11-3 · Mini ID card*
- **The device: a specimen label.** A herbarium sheet with a pressed sprig of the kind `∗ → ∗` (S3-1's sprig, a callback) and, in its corner, a specimen label, rose header strip. Rows ink in as said: on "lambda" (1.04 s) *Name: λω*; on "Types" (2.56 s) *types that depend on types*; on "New:" (4.96 s) *type constructors · kinds · □*; on "Seven" (8.72 s) *Rules: seven, most on two floors*; on "keeps" (12.48 s) *Kept: Subject Reduction, Church–Rosser, every computation ends*; on "unique" (14.48 s) *types unique up to conversion*. The row *Extended to: System Fω (Girard, 1972)* is printed from the start.

---

## S12. Outro (~0.5 min) *[§4.9, p. 100]*

**S12.1: Types from types**
- The Level Tower, the seven rules, and the Dependency Grid.
- Recap: type constructors need kinds, and kinds need □; the system derives its own types, with rules that work on two floors at once; one rule makes a type equal to what it computes to.
- Terms on terms, terms on types, types on types. One combination is left: a type that depends on a term.
- Title card: *Types From Types*.

*Voiceover (recorded, F35, 33.0 s; cues recap 4.48 · last 21.68 · title 30.83):*
> Let types take types as inputs, and you get type constructors. {recap} They need kinds, and kinds need a box. Types are no longer handed in from outside: the system derives them, with rules that work on two floors at once. And because types can compute, one more rule says that a type and what it computes to are the same. {last} Terms on terms, terms on types, types on types. One combination is left: a type that depends on a term. {title} [warmly] That's where type theory goes next.

*Animation, slide S12-1 · Types from types*
- On "inputs," (1.60 s) the Type Machine, small, takes a type; on "constructors." (3.44 s) a type rolls out.
- {recap} (4.48 s): on "kinds," (4.96 s) the Level Tower, small, at the left, floors 1–3; on "box." (6.88 s) floor 4. On "derives" (11.20 s) the seven rule pills; on "two" (13.60 s) the five dial pills split across two floors, as in S10-1 (callback). On "same." (20.92 s) a `=β` pill glows on (conv).
- {last} (21.68 s): the bed plan. On "terms," (22.24 s) *terms on terms* brightens; on "types," (23.60 s) *terms on types*; on "types." (25.04 s) *types on types*.
- **The device: one seed.** On "left:" (27.28 s) a single seed is pressed into the bare plot, *types on terms*; on "term." (29.68 s) it glows faintly. It does not sprout.
- {title} (30.83 s): on "theory" (31.68 s) the title *Types From Types* and its subtitle, *type constructors, kinds, and a type system that checks its own types*, settle over the plan.

---

## Appendix A: Facts and corrections
1. **Page numbers.** Chapter 4 is book pp. 85–101 (PDF pp. 114–130; book page = PDF page − 29). Section heads: §4.1 p. 85, §4.2 p. 88, §4.3 p. 90, §4.4 p. 93, §4.5 p. 94, §4.6 p. 95, §4.7 p. 97, §4.8 p. 99, §4.9–4.10 p. 100, exercises p. 101. The section tags on S0–S12 are from these heads. None is cited on screen.
2. **Turnstile.** The text extraction shows the turnstile as `⊣`; it is `⊢`.
3. **Derivation numbers.** The source's line numbers (1)–(20) and puzzle labels (?1)–(?4) are used on screen as plain labels; they don't point at the source.
4. **"Every computation ends" and Church–Rosser for λω.** The source only says λω has "the majority of the nice properties" and states Uniqueness of Types up to Conversion. Strong normalisation and Church–Rosser are standard results for λω as a corner of the λ-cube (Barendregt, 1992, "Lambda calculi with types"). The caption cites that (S10-2); nothing on screen attributes them to the source.
5. **Girard's result** (S11-1): the functions on numbers definable in Fω are exactly those provably total in *higher-order* arithmetic. The voice says "higher-order arithmetic"; the screen says the same, never "second-order".
6. **Haskell kind syntax** (S11-2). The screen keeps to the Haskell 98 report's `* -> *` and makes no claim about what a particular GHC version prints (recent ones may print `Type -> Type`).
7. **"Some languages, like Haskell and Scala, let you take List itself as a parameter."** True; Java, C#, TypeScript and Go have no higher-kinded type parameters. Only Haskell and Scala are named on screen.
8. **List in λω.** `List` is not built into λω; it is assumed as a declaration `List : ∗ → ∗` in the context, as the source assumes `nat : ∗`. The shelf shows the declaration whenever `List` appears (S3-3, S4-1).
9. **The junk example** (S9-3) uses `y : β` as the misplaced argument; the source only says "M not of type ∗". The shelf on screen declares `y : β`.
10. **Proof assistants** (S8-2). The source says a computer program can fill in the omitted steps. The voice's "let a machine check the rest" is ours; the screen names no tool.
11. **Exercise-derived material** (Twice on types S3-3, the kind quiz S4-3, the roof S4-2, conversion backwards S9-2) gets **no source label** on screen. Every answer was checked by hand when the deck was made; see Running examples.
12. **Drawn but not in the source,** labelled on screen: the example judgement `x : α, y : α → β ⊢ y x : β` (S1-1, *for example*); the `nat` and `bool` flowers (S2-2, *illustration*); the pots `List`, `Maybe`, `Tree` (S3-2, *for example*; `Tree` is not a standard Haskell type); `t : nat` on the vine (S4-1, *for example*); the labelled raindrops (S6-1, *for example*); the slip mark (S8-2, *illustration*); the parameter slot `f : ∗ → ∗` (S11-2, *for example*). Garden pictures (rubbing, labels, catalogue, seeds, sprigs, vine, register, cuttings, clump, terraces, walls, roots, frost, tag, marriage line, graft, specimen label) carry no label: they are drawings of the notation, not claims.
13. **β-steps.** `(λα : ∗. λβ : ∗. α → β) nat bool` and `(λα : ∗ → ∗. α γ)(λβ : ∗. β)` each take two steps: the screen writes `↠β`, not `→β`.
14. **Polymorphism in S11-2.** λω itself has no Π (S7-2 says so). The `Πα : ∗.` in the `length` type is shown in the polymorphism plot's gold and labelled *from polymorphism*, so it isn't read as part of λω.
15. **Line (1) seven times** (S6-2, S6-3) and **line (2) used four times** (S6-3) are counted over the full trees and flag lines (1)–(7) as listed in Running examples; (2) is used by (3), twice by (4), and by (6).

## Appendix B: Pronunciation (as recorded)
A record of the spoken forms in `narration/main`; nothing here is to be re-recorded. `tools/tts.mjs` has no spoken-forms table: the narration text was written in its spoken form.

| On screen | Said |
|---|---|
| `λω` | "lambda omega" |
| `Fω` | "System F omega" |
| `∗` | "star" (`α : ∗`: "alpha has type star", "alpha is a type") |
| `□` | "box" |
| `∗ → ∗` | "star to star" |
| `∗ → (∗ → ∗)` | "star, to star to star" (the comma marks the grouping) |
| `(∗ → ∗) → (∗ → ∗)` | "star to star, to star to star" |
| `λα : ∗. α → α` | "lambda alpha, alpha to alpha" |
| `(λα : ∗. α → α) β` | "lambda alpha, alpha to alpha, applied to beta" |
| `=β` | "beta-equal" |
| `B′` | "B prime" |
| `List<T>` | "List of T" |
| `Map<K, V>` | "a map from keys to values" |
| (sort), (var), (weak), (form), (appl), (abst), (conv) | "the sort rule" / "the sort axiom", "the variable rule", "weakening", "the formation rule", "application", "abstraction", "conversion" |
| 1972 | "nineteen seventy-two" |
| Girard | "Jean-Yves Girard", as the model read it |
| Barendregt | not spoken (caption only) |

**Audio tags in the recording:** `[curious]` then `[clear, steady voice]` (F01, F26), `[warmly]` (F35). No `[whispers]`.

## Appendix C: Build plan
A Remotion project in `products/types-from-types/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/` (`kit.tsx`, `chrome.tsx`, `lib.tsx`, `fx.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `timeline.mjs`) and `tools/`. Leave out its scenes and its Verus-specific pieces (`verus.tsx`, `vthumb.tsx`). **Swap the palette** for this video's (section 0, *Visual language*: lilac types, teal type-level λ, rose kinds and □, slate context, and the quiet garden colours). Write a new `motifs.tsx` for the recurring elements: the Dependency Grid bed plan, the Type Machine (kind-labelled hopper and chute, machine-shaped hopper, red hopper), the Level Tower, the Sort Dial, and the countdown ring set to the gap length; plus notation components: rule cards with premisses and side conditions, the context shelf, flag blocks with numbered lines, small derivation trees, and `term()` with binding wires.
2. **Audio.** Copy `deck/audio/F01.mp3 … F35.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 35 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F35`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s from one voice's end to the next one's start (no end holds). Each animation step is keyed by a cue name or by a recorded time key such as `'12.4s'` for a quoted word; a helper `at('rolls')` that finds a word's start in the scene's `words` keeps the scene code readable, with the time in this outline as a check.
4. **Pauses.** The `FNN.js` files carry no `gaps` entry (this deck's `tts.mjs` stitched the silence into the MP3 without recording it). Add them to `timing.json` by hand: **F14** `gaps: [{at: 13.33, d: 3}]` (the 3 s before "The" at 16.33 s) and **F17** `gaps: [{at: 36.52, d: 3}]` (before "To" at 39.52 s). Check both against the waveform. The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its length.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `color-correction` (S5-1), `rain-fall` (S6-1), `curves` (S8-2), `snow-fall` (S9-1), `zigzag` (S9-3), `white-balance` (S10-2). **Parameters are unchecked;** read each `.d.ts` before building. `rain-fall` and `snow-fall` are probably generated overlays: render each on its own layer over the bed (S6-1) or the judgement (S9-1), and draw the mesh and the frost as plain SVG. `curves` (S8-2) must act on the mid-tones only: draw the routine lines in a mid-grey on purpose so the curve can crush them. `color-correction` and `white-balance` act on one expression or two badges, not the whole frame: wrap only those in the canvas. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, nothing top-right while the ring is up, labels on everything not in the source); then render to `out/types-from-types.mp4` (1920×1080), with chapters and captions from the kit's meta tool. Expected length about 17:48.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Storyboard build notes (Remotion stills, 2026-12-09).** Where the build differs from the plan above:
- **Heavy effects.** Each is used once, on its slide, inside a gated `Fx` whose effect list is empty outside its window.
  - `color-correction` (F15): a tint/temperature cast on the clipped right part of the junk expression during the sweep, 14.24 s to about 17.3 s. The `: ∗` badge and the rose underline carry the meaning in DOM.
  - `rain-fall` (F18): a generated overlay over the Γ bed, 18 s to 21.5 s. The labelled drops (with *for example*), the mesh, the junk drop and the thinning copy are plain DOM.
  - `curves` (F25): runs only for the ~2.5 s crush of the routine lines (drawn mid-grey on purpose), then hands off to plain DOM with the routine lines ghosted or restored.
  - `snow-fall` (F26): an overlay over the judgement, 18.92 s to 25.2 s. The frost is plain DOM.
  - `zigzag` (F28): a pattern generator, not a distortion. It is used as a masked pattern on the machine (maskToSourceAlpha) plus a small CSS skew jitter, 21 s to 23 s.
  - `white-balance` (F31): each photograph has its own canvas. The warm cast (left) and cool cast (right) are the effect itself, so it runs from the left photo's appearance (21.44 s) to the end of the 2 s sweep at "one" (about 30.2 s), roughly 9 s rather than "a few". A DOM light-bar shows the sweep crossing both.
- **Glyphs.** ∗ and □ are drawn from the prose font in fixed mono cells (the mono subsets lack them).
- **Labels and captions.** The F04 example flag derivation is labelled *for example*. Short explanatory captions were added on several slides (e.g. F10 *the same machine comes out*, F30 *five mention a sort s…*, F33 *one type, from two lines*, F32 *three of four cells planted*).
- **Counting.** F19 counts line (1) with glints over the (?1)–(?3) copies, plus a `(1) × n` counter.
- **F30.** The cards pin up 4 + 3 at mono 28 (larger and readable). On "two" the big cards give way to a two-floor wall of tiles: each tile shows the rule's name, its dial, and the premiss that mentions s with s set for that floor (□ above, ∗ below). Each dial tile's types-floor half hinges down below a dashed floor line, and (appl)'s tile stretches across both floors.
- **F31.** Uniqueness of Types keeps a ✓ that turns amber, rather than a new mark.
- **F32.** The stepping stone is a flat copy of the λω label, settling on a dotted path from *types on types* to the child.
- **F33.** The graft is drawn horizontally under the formula: the scion is under `Πα : ∗.` and the stock under `List α → nat`.
- **F34.** The pressed sprig is S3-1's `∗ → ∗` sprig, scaled up.
- **F35.** The Type Machine is labelled `List` (it takes `nat`, and `List nat` rolls out). The heading over the outro is *The whole picture*. On {title} the bed plan shrinks to the left (labels stay at 24 px or more, and the seed stays visible); the title and subtitle land in the clear space to its right, not over the grid.
- **F17.** The parts arrive in phases so each can be large. The derivation tree and flags are at mono 34 and fade out on "In the context" (17.6 s). The (var) card moves up to the top right (clear of the ring area). (?1)–(?3) are at mono 40, with "the last declaration" clear below (?3). On {reveal}, (?1) and (?2) dim and the puzzle caption fades, and the (?4) beds come in large along the bottom.

## Appendix D: Decisions
- **Title.** *Types From Types*, as recorded on the deck's title card and in F35's title cue. Unchanged.
- **The Type Machine stays,** although this video's metaphors come from gardens and family trees: the recorded voice says "machine" and "hopper" throughout (S0-1, S2-1, S3-2, S5-1, S9-3), so the picture has to match. Garden metaphors appear only where the voice leaves the picture free.
- **Pause length.** The two pause beats were recorded with `<gap 3>`, 3 s of silence (the old outline's plan for "~3 s"). The house style elsewhere is a 4 s ring; here the ring runs 3 s to match the audio. F14's line "Pause the video, and work them out" invites a longer pause by the viewer; left as recorded.
- **Recorded lines that lean outside the rules, left as recorded:**
  - F32 names a person, "Jean-Yves Girard's thesis". The screen shows the name and year as said, nothing more.
  - F35 ends "That's where type theory goes next", a mild forward pointer. The screen shows one unopened seed in the last plot and names no system or video.
  - F03 opens "First, a quick recap of simple types", which assumes some viewers have met them; it introduces everything it uses, so the video stays standalone.
- **Differences from the old deck's pictures:**
  - The old deck's Type Machine feeds, rule cards and flag blocks are kept; every slide's main device is new (Appendix F).
  - The voice for F17 says "three that fail"; the old outline's S5.3 had four. The screen shows (?1)–(?3) red, and (?4) only as the reveal's missing premiss.
  - F07 uses `nat` and `bool` (from the deck, not the old outline) and writes `↠β`.
  - S11-2 shows `Maybe :: * -> *` (in the deck) although the voice names only the list constructor and Either.
  - The ID card (S11-3) is drawn as a specimen label; its content is the deck's.
- **Source credit.** Nothing on screen, as before.
- **Length.** About 17:48. The voice is fixed, so there is nothing to cut.

## Appendix E: Coverage

| Frame | Slide | Old beat | Book pages |
|---|---|---|---|
| F01 | S0.1 | S0.1 | p. 85 |
| F02 | S0.2 | S0.2 | p. 85 |
| F03 | S1.1 | S1.1 | (recap) |
| F04 | S1.2 | S1.2 | (recap) |
| F05 | S1.3 | S1.3 | (recap) |
| F06 | S2.1 | S2.1 | pp. 85–86 |
| F07 | S2.2 | S2.2 | p. 86 |
| F08 | S2.3 | S2.3 | pp. 86–87 |
| F09 | S3.1 | S3.1 | p. 87 |
| F10 | S3.2 | S3.2 | pp. 87–88 |
| F11 | S3.3 | S3.3 | p. 101 (exercises) |
| F12 | S4.1 | S4.1 | pp. 87–88 |
| F13 | S4.2 | S4.2 | p. 101 (exercises) |
| F14 | S4.3 | S4.3 | p. 101 (exercises) |
| F15 | S5.1 | S5.1 | p. 88 |
| F16 | S5.2 | S5.2 | pp. 88–89 |
| F17 | S5.3 | S5.3 | pp. 89–90 |
| F18 | S6.1 | S6.1 | pp. 90–91 |
| F19 | S6.2 | S6.2 | pp. 91–92 |
| F20 | S6.3 | S6.3 | p. 92 |
| F21 | S7.1 | S7.1 | pp. 93–94 |
| F22 | S7.2 | S7.2 | p. 94 |
| F23 | S7.3 | S7.3 | pp. 94–95 |
| F24 | S8.1 | S8.1 | p. 95 |
| F25 | S8.2 | S8.2 | pp. 95–96 |
| F26 | S9.1 | S9.1 | p. 97 |
| F27 | S9.2 | S9.2 | pp. 97–98; p. 101 (exercises, backwards use) |
| F28 | S9.3 | S9.3 | p. 98 |
| F29 | S9.4 | S9.4 | p. 98 |
| F30 | S10.1 | S10.1 | pp. 98–99 |
| F31 | S10.2 | S10.2 | pp. 99–100 |
| F32 | S11.1 | S11.1 | p. 100 |
| F33 | S11.2 | S11.2 | p. 100 |
| F34 | S11.3 | S11.3 | (summary) |
| F35 | S12.1 | S12 | p. 100 |

Pages within a section are approximate (from the section heads and where the numbered lines (9), (13), (17), (20), Type Reduction, Uniqueness, Girard and Haskell fall).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (Dependency Grid, Type Machine, Level Tower, Sort Dial, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a rubbing over three types lifts their shared shape | — |
| S0-2 | three questions staked as plant labels in the newly sprouted plot | — |
| S1-1 | a planting plan's key: the context names each symbol in the term | — |
| S1-2 | row markers: a flag on a stake, its string down the rows that may use it | — |
| S1-3 | a closed seed catalogue of types, tied with a twist-tie | — |
| S2-1 | dibber holes where α was; the argument drops into every hole | — |
| S2-2 | a cross: two parent flowers, one hybrid type | — |
| S2-3 | a seed packet whose sow and harvest lines spell the kind | — |
| S3-1 | kinds grown as sprigs: a bud stops or forks; a hedge of six | — |
| S3-2 | pots: the container swaps, the plant stays | — |
| S3-3 | two generations: child and grandchild; identical generations collapse | — |
| S4-1 | a vine that climbs one floor per colon; a window box on floor 2 | — |
| S4-2 | a register of descent with no entry for □ | — |
| S4-3 | each answer posted one floor above its card | — |
| S5-1 | the lilac cast on a junk expression, corrected away | `color-correction` |
| S5-2 | cuttings: a declaration taken only from a rooted plant | — |
| S5-3 | a seed that needs bare soil and won't drop into a planted bed | — |
| S6-1 | rain of new assumptions; the derived plant stands; a mesh catches junk | `rain-fall` |
| S6-2 | dividing a clump into both premisses; transplanting (1) | — |
| S6-3 | pedigree collapse: seven copies of one ancestor merge | — |
| S7-1 | one planting pattern on two terraces | — |
| S7-2 | a walled garden with no gate from the term floor up | — |
| S7-3 | two kind tags sliding together until they coincide | — |
| S8-1 | roots under the soil: the routine checks below ground | — |
| S8-2 | a tone curve that sinks the routine lines; a computer restores them | `curves` |
| S9-1 | a type frosted in its written form; the →β arrow can't move it | `snow-fall` |
| S9-2 | a two-sided plant tag: reduced on the front, unreduced on the back | — |
| S9-3 | a constructor buckling on a term in its type hopper | `zigzag` |
| S9-4 | one panel nesting inside another (special case) | — |
| S10-1 | dial cards unfolding into two halves, one per floor | — |
| S10-2 | two photographs of one term's types, white-balanced to one | `white-balance` |
| S11-1 | a marriage line: λω and polymorphism, child Fω | — |
| S11-2 | a graft: Π scion on a `List α` stock | — |
| S11-3 | a herbarium specimen label | — |
| S12-1 | one seed pressed into the last bare plot | — |
