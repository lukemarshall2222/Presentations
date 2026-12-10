# Types From Terms
### The system λP: types that depend on values, and proofs that are programs
*An explainer for Chapter 5, "Types dependent on terms", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 103–122 (PDF pp. 132–151 of `material/nederpelt_geuvers__type_theory_and_formal_proof_an_introduction.pdf`).*

A rendered video (Remotion, 1920×1080) of 38 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 38 files `F01.mp3` … `F38.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It makes no callbacks to other videos and names no series. Everything it needs is introduced on screen, including the short recap of simple types and `∗` (S1) and of `□` (S3.3).
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 5.x" or "Figure 5.x". Section and page tags like *[§5.3, pp. 107–109]* are production notes only. Citations of *other* works (Howard 1968/1980, de Bruijn's Automath, Martin-Löf, Edinburgh LF) are fine, because the recorded voice makes them.
- **No people beyond the ones the recorded voice names** (Haskell Curry, Nicolaas de Bruijn, William Howard, Per Martin-Löf, all in S10.1). They appear as names in text only, no portraits. Nothing drawn is a figure: courtroom metaphors use objects (a docket, an exhibit tag, a rail, scales), never a judge or a witness.
- **Forward references are dropped** on screen. The recorded outro says "the extensions have to be combined" (F38); the screen shows only the two unlit cells of the grid, names no later video and asks no question (Appendix D).
- **Notation exactly as fixed below** (§0): `Πx : A. B`, `Γ ⊢ M : A`, `B[x := N]`, `→β`, `∗`, `□`, `⊢` (never `⊣`). Mono rules: write 1/2, never ½; use ⇒ (never ⟹), and "is coded as" in words rather than ⟺.
- **The voiceover is fixed.** Same 38 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`fit (5.72 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "redex" (12.4 s)*), and fits inside its frame's recorded duration. Nothing moves during a `<gap 3>` except the countdown ring.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no scene holds), except a ~1.5 s hold on the final title card.
- **Two pause-and-try beats** (S7.2 and S9.1), found by the `<gap 3>` in their recorded voiceover. Each has the countdown ring, which runs over the **3 s** of recorded silence (the deck was recorded with 3 s gaps, not the 4 s of later videos; Appendix D).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a number counting out a type's shape, a term rising into a type, a rule's parts lining up with an instance, a derivation growing and citing its sources, a proof object handed in as evidence. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the Dependency Grid, the coral wire, the Inhabitant Lamp, the Dictionary, the countdown ring) and callbacks named as callbacks (S5-1 and S5-4 call back S3-3's floors; S5-4 calls back S4-2's dial; S7-4 calls back S4-4's rail; S10-3 shows thumbnails of earlier slides; S11-1 calls back S7-5's empty rows).
  - Metaphors, where there are any, come from one world: **the courtroom and its evidence** (a ruling, an affidavit form, a record that admits nothing unchecked, the bar of the court, citations, a docket, exhibit tags and evidence bags, a sealed envelope, an interpreter's subtitles, a court transcript, a custody log, the scales). No plugs or sockets, no machines or clockwork, no maps, moulds, gardens, family trees or puzzle pieces, even where the recorded voice says "plug" or "machines".
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11): no conveyor, no staircase, no lidded boxes, no claim tickets, no *VERIFIED* stamp, no rows of status chips. Green ✓ / red ✗ is never a slide's main idea except the lamp's lit / dark (S6-2).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lens-blur`: a rack focus climbing the four floors, terms → types → kinds → □ (S3-3);
    - `blur`: the well-formedness lines of the derivation going out of reading, so the four lines that matter stay sharp (S5-4);
    - `iris-wipe`: light opening from the lamp over `P 3` when its proof is handed in: inhabited means true (S6-2);
    - `corner-pin`: the logic rule (∀-elim) laid in perspective exactly over (appl), part on part (S7-4);
    - `checkerboard`: every pair `x, y` of S × S as a board, the diagonal `u, u` left lit (S8-1);
    - `burlap`: three named threads woven into one name, *Curry–Howard–de Bruijn* (S10-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`/`@remotion/paths`, `interpolateColors`, one CSS 3D card turn, one long camera move). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.13 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:35.6 of recorded speech (1055.6 s over 38 frames), about **18:00** with ~0.65 s per scene for tails and gaps (plus a ~1.5 s hold on the final title). 12 sections, 38 slides. |
| **Assumed audience** | Programmers who have used generic types such as `List<T>`, and who remember a little school logic ("for all", "implies"). No formal-methods background and no prior lambda calculus: S1 supplies what is needed. |
| **Thesis** | Let a type take a *value* as input and you get families of types: `V n`, the vectors of length n; `P n`, the proposition "n is prime". A function can then return a type that depends on its argument: `zeros : Πn : nat. V n`, where `zeros 3 : V 3`. That is the Π-type, the arrow grown up. And once propositions are types, **a proof is a term, proving is programming, and checking a proof is type checking.** Implication is the function arrow, "for all" is Π, and the logic's rules for using and proving them are exactly the type system's (appl) and (abst). |
| **One-line answer** | λP adds types depending on terms (`λn : nat. V n : nat → ∗`) and dependent products `Πx : A. B` (`A → B` when x does not occur in B). Its rules are (sort), (var), (weak) and (conv) as before, plus (form), (appl) and (abst) rewritten for Π: (form)'s input type must be a type (`A : ∗`), and (appl) substitutes the argument into the result type, `M N : B[x := N]`. Under propositions-as-types, λP codes minimal predicate logic: `⇒` is `→`, `∀` is `Π`. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **∗ ("star"):** the type of all types. `nat : ∗` reads "nat is a type".
- **Family of types / indexed type:** one type for each value, such as `V 0, V 1, V 2, …`. Written as a function from values to types: `λn : nat. V n`.
- **Type depending on a term:** a type built by abstracting over a value, the dependency this video adds.
- **Kind:** the type of a family. `nat → ∗` is "a type for each number".
- **□ ("box"):** the type of all kinds. `∗ : □`, `nat → ∗ : □`.
- **Sort:** `∗` or `□`. The letter `s` always stands for one of the two.
- **Π-type / dependent product:** `Πn : nat. V n`, the type of functions whose output type depends on the input value. Read it "for every n in nat, V n".
- **Predicate:** a function from values to propositions, such as "is prime". This is the P in **λP** ("lambda P").
- **Propositions as types:** propositions are types, and proofs are terms.
- **Proof object:** a term that inhabits a proposition, and so proves it.
- **Inhabited:** a type is inhabited if some term has that type.
- **Minimal predicate logic:** logic with only "implies" (⇒) and "for all" (∀).
- **Natural deduction / ordinary logic:** the usual way of writing logical proofs, with rules for using (elimination) and proving (introduction) each connective.
- **Shortened derivation:** a derivation that leaves out the routine checks that something is a well-formed type.

### Notation on screen
- Standard notation, always with a plain-English subtitle the first time: `Πx : A. B`, `Γ ⊢ A : B`, `B[x := N]`, `→β`, `λx : A. M`. The turnstile is `⊢`.
- **Rules are fraction cards:** premisses above a line, conclusion below, the rule's name at the right. The seven rules of λP, exactly:
  ```
  (sort)  ∅ ⊢ ∗ : □
  (var)   Γ ⊢ A : s  /  Γ, x : A ⊢ x : A                          (x not in Γ)
  (weak)  Γ ⊢ A : B,  Γ ⊢ C : s  /  Γ, x : C ⊢ A : B               (x not in Γ)
  (form)  Γ ⊢ A : ∗,  Γ, x : A ⊢ B : s  /  Γ ⊢ Πx : A. B : s
  (appl)  Γ ⊢ M : Πx : A. B,  Γ ⊢ N : A  /  Γ ⊢ M N : B[x := N]
  (abst)  Γ, x : A ⊢ M : B,  Γ ⊢ Πx : A. B : s  /  Γ ⊢ λx : A. M : Πx : A. B
  (conv)  Γ ⊢ A : B,  Γ ⊢ B′ : s  /  Γ ⊢ A : B′                    (B =β B′)
  ```
- **Derivations in flag notation:** each declaration is a flag whose pole runs down beside the lines that may use it. Lines are numbered (1)–(18) and carry their rule and cited lines at the right, e.g. `(11) P x : ∗  (appl) on (10), (9)`.
- **Ordinary logic is parchment, set in the usual way:** `∀x∈S P(x)`, `A ⇒ B`, `Q(x, y)`, with natural-deduction rules named (∀-elim), (∀-intro), (⇒-elim), (⇒-intro).
- **Curried predicates:** `Q : S → S → ∗`; `Q a b` means `(Q a) b`. The theorem's premiss is always parenthesised: `(Πx : S. Πy : S. Q x y) → Πu : S. Q u u` (Appendix A.3).
- **Never more than ~3 lines of formal definition** on screen at once besides the derivation column; lists build one item at a time.

### Visual language
- **Canvas:** near-black ground (#16181d), flat pastel shapes, rounded cards; Figtree for words, JetBrains Mono for terms, types and kinds.
- **Colour code, fixed for the whole video** (the deck's palette, unchanged):
  - **Paper white/grey** (#ebe7e0, #c9ced6): terms (level 1), including numbers like `3`, and the (var) rule.
  - **Blue** (#6aa9ff): the term-level λ binder `λx : A.` and the (abst) rule.
  - **Amber** (#ffbf5e): application, the (appl) rule, and goals still owed (`?`).
  - **Lilac** (#b39dff): **types and propositions** (level 2): every type badge, every `: A`, every proposition card.
  - **Coral** (#ff8f70): **types depending on terms**: the `Π` binder, the wire from a term variable into the type that mentions it, a value flowing into a family, the substitution `B[x := N]`.
  - **Rose** (#ff86b4): kinds and □ (levels 3 and 4), and the Sort Dial `s`.
  - **Parchment** (#e6d3a3): ordinary logic, written the usual way (`∀x∈S`, `⇒`, natural-deduction rules).
  - **Slate** (#9aa3b5): the context Γ (an open ledge, "the shelf"), flag poles.
  - **Green** (#5fd99a): derivable, ✓, a lit lamp. **Red** (#ff6b6b): not derivable, ill-formed, no inhabitant.
- **Binding wires:** each λ binder gets thin arcs to the variables it binds, in its own hue. A `Π` or `λ` over a term variable that reaches *into a type* gets a **coral** wire, so the dependency is visible (recurring element 2).
- **Proofs are evidence.** A proof object, when it is drawn as a thing rather than as a term, is a small sealed evidence bag with a paper tag naming the proposition it proves. A proposition card has an exhibit slot under it.
- **The Sort Dial** is part of rule-card notation: a small rose dial wherever a rule has an `s`, reading `∗` or `□`.
- **Motion rules:** one new idea per beat; expressions morph in place, never cut; every rule is shown next to a worked instance; the ground stays calm and the camera moves only where a slide says so.

### Recurring elements
1. **The Dependency Grid.** A 2×2 grid: rows *terms* / *types* (what depends), columns *on terms* / *on types*. *Terms depending on terms* is lit (paper) from S0.2; *types depending on terms*, directly below, lights coral in S2.4. The two right-hand cells stay unlit and unlabelled until the outro, where they get faint captions (*polymorphism*, *type constructors*). It appears in S0-2, S1-3, S2-4 and S11-1.
2. **The coral wire.** The arc from a term variable's binder into the type that mentions it; a value travelling along it is substitution into a type. The voice names it ("The three flows along the wire", "The wire from x into P of x"). First drawn in S0-1; then S2-4, S3-2, S4-3, S5-2, S7-3, S8-3, S9-1.
3. **The Inhabitant Lamp.** A small lamp on a proposition card: lit green when a proof object is in its exhibit slot, dark with a red ✗ when no inhabitant can exist. The voice names it ("the lamp lights", "Some lamps light, some don't"). S0-1 (dark), S6-2, S6-3, S7-5, S10-3.
4. **The Dictionary.** Two columns, *logic* (parchment) and *λP* (lilac). Four rows in S6-1, the fifth in S6-3, all nine in S7-5 (with four empty rows for ¬ ∧ ∨ ∃), seen again in S11-1.
5. **The countdown ring.** A ring in the top-right corner that empties over the 3 s gap, on the two pause beats only. Nothing else is in the top-right corner while it is up.

### Running examples (from the chapter and its exercises; checked by hand when the deck was made)
- **Families of types** (the source treats `S n`, `V n`, `P n` informally; on screen, `S, V, P : nat → ∗` are declared on the shelf, and the numerals used are terms `0, 1, 2, … : nat`, also declared):
  - `S n` = the multiples of n, `{0, n, 2n, …}`. `λn : nat. S n : nat → ∗`. `0 ↦ {0}`, `1 ↦ nat` (all naturals), `2 ↦ {0, 2, 4, …}` (the evens). `(λn : nat. S n) 3 →β S 3`.
  - `V n` = the vectors (sequences) of n numbers. `λn : nat. V n : nat → ∗`. `V 0` holds only `⟨⟩`; `V 3` holds triples such as `⟨4, 1, 7⟩`.
  - `P n` = the proposition "n is prime". `λn : nat. P n : nat → ∗`. `3 ↦` "3 is prime" (true), `4 ↦` "4 is prime" (false). `(λn : nat. P n) 3 →β P 3`.
- **Π-types, the programming example** (not from the source; context `nat : ∗, V : nat → ∗, zeros : Πn : nat. V n`):
  - `zeros 3 : V 3`, `zeros 5 : V 5`, each by (appl) with `B[n := N]`.
  - `nat → V n` cannot say this: the `n` in the output would be unbound.
  - `λn : nat. zeros n : Πn : nat. V n` by (abst).
- **Π versus the arrow:** `A → B` is `Πx : A. B` when x does not occur in B.
  - `Πn : nat. nat` is `nat → nat`, and `Πn : nat. nat : ∗` (dial on ∗, a function type).
  - `nat → ∗` is `Πn : nat. ∗`, and `Πn : nat. ∗ : □` (dial on □, the kind of a family).
- **The name "product"** (Martin-Löf): if A had just two elements a₁ and a₂, `Πx : A. B` would be the pairs `B[x := a₁] × B[x := a₂]`, one output per input.
- **No machines on types:** `∗ → ∗` is not a kind in λP. (form) wants its input type to be a type (`A : ∗`), and `∗` is not a type: `∗ : ∗` is never derivable (Appendix A.6).
- **The first derivation (1)–(18)**, flags as indented blocks:
  ```
  (1)  ∗ : □                              (sort)
  | A : ∗
  | (2)  A : ∗                            (var) on (1)
  | (3)  ∗ : □                            (weak) on (1), (1)
  | | x : A
  | | (4)  ∗ : □                          (weak) on (3), (2)
  | (5)  A → ∗ : □                        (form) on (2), (4)
  | | P : A → ∗
  | | (6)  P : A → ∗                      (var) on (5)
  | | (7)  A : ∗                          (weak) on (2), (5)
  | | (8)  ∗ : □                          (weak) on (3), (5)
  | | | x : A
  | | | (9)  x : A                        (var) on (7)
  | | | (10) P : A → ∗                    (weak) on (6), (7)
  | | | (11) P x : ∗                      (appl) on (10), (9)
  | | (12) Πx : A. P x : ∗                (form) on (7), (11)
  | | | x : A
  | | | | y : P x
  | | | | (13) P x : ∗                    (weak) on (11), (11)
  | | | (14) P x → P x : ∗                (form) on (11), (13)
  | | (15) Πx : A. P x → P x : ∗          (form) on (7), (14)
  | | | x : A
  | | | | y : P x
  | | | | (16) y : P x                    (var) on (11)
  | | | (17) λy : P x. y : P x → P x      (abst) on (16), (14)
  | | (18) λx : A. λy : P x. y : Πx : A. P x → P x    (abst) on (17), (15)
  ```
  - (5) `A → ∗ : □` is a kind that depends on a term (unabbreviated, `Πx : A. ∗`): a type of values on the left, `∗` on the right, different floors on each side of the arrow.
  - (12) is a real dependent type: x occurs in the body.
  - **The Sort Dial on that derivation:** s ≡ □ in (2), (3) and (5)–(8); s ≡ ∗ in (4), (9), (10) and (12)–(18); (1) and (11) have no s.
  - **Shortened:** flags `A : ∗`, `P : A → ∗`, `x : A`; (11) `P x : ∗` (appl); flag `y : P x`; (16) (var); (17) (abst) on (16); (18) (abst) on (17). Four numbered lines in place of eighteen (plus the flags).
- **One judgement, three questions** (line 18, context `A : ∗, P : A → ∗`): is `λx : A. λy : P x. y` well typed? Does it have type `Πx : A. P x → P x`? Is there *any* term of that type?
- **Reading it as logic:** (12) if A is a set and P a predicate on it, `∀x∈A P(x)` is a proposition; (15) `∀x∈A (P(x) ⇒ P(x))` is a proposition; (18) `λx : A. λy : P x. y` proves it, a tautology. But `∀x∈A P(x)` itself has no inhabitant: it is not a tautology.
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
- **Chaining implications is composition** (exercise-derived; checked): `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))` is proved by `λf : A → B. λg : B → C. λa : A. g (f a)`.
- **The theorem** (§5.5): with S a set and Q a two-place predicate, `∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)`.
  - Natural deduction: (a) assume `∀x∈S ∀y∈S Q(x, y)`; (b) let `u ∈ S`; (1) `∀y∈S Q(u, y)` (∀-elim) on (a), (b); (2) `Q(u, u)` (∀-elim) on (1), (b); (3) `∀u∈S Q(u, u)` (∀-intro) on (2); (4) the implication, (⇒-intro) on (3).
  - Goal, in context `S : ∗, Q : S → S → ∗`: `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`.
  - Backwards: (abst) raises flag `z : Πx : S. Πy : S. Q x y`; (abst) raises flag `u : S`; goal `? : Q u u`.
  - Forwards: (1) `z u : Πy : S. Q u y` (appl) on z and u; (2) `z u u : Q u u` (appl) on (1) and u; (3) `λu : S. z u u : Πu : S. Q u u` (abst); (4) `λz : (Πx : S. Πy : S. Q x y). λu : S. z u u : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u` (abst).
  - Lines (1)–(4) match the natural-deduction lines one for one.

### Pause beats (3 s countdown ring each, over the recorded `<gap 3>`)
1. **S7.2, Modus ponens** (exercise-derived; checked). Prove `A ⇒ ((A ⇒ B) ⇒ B)`: find a term of type `A → (A → B) → B`. *(Answer: `λx : A. λf : A → B. f x`. Take a proof x of A and a function f from A to B; apply f to x. Using an implication is applying a function. Bonus: chaining implications is composition, `λf : A → B. λg : B → C. λa : A. g (f a)`, "g after f".)*
2. **S9.1, Your turn** (exercise-derived; checked). In context `S : ∗, P, Q : S → ∗`, prove `∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))`. Abstraction has raised the flags `f : Πx : S. P x → Q x`, `g : Πy : S. P y`, `z : S`; find a term of type `Q z`. *(Answer: `f z : P z → Q z` and `g z : P z`, so `f z (g z) : Q z`. The proof object: `λf : (Πx : S. P x → Q x). λg : (Πy : S. P y). λz : S. f z (g z)`.)*

---

## S0. Cold open (~0.8 min) *[pp. 103–104]*

**S0.1: A type with a number in it**
- `V 3`, the type of vectors of exactly three numbers. `⟨4, 1, 7⟩` fits; `⟨4, 1⟩` doesn't: wrong length, so wrong type. Change the 3 and you get a different type: a type that depends on a value.
- `P 3`: a type that *is* a statement, "3 is prime". A value of this type would be a proof.

*Voiceover (recorded, F01, 25.4 s; cues fit 5.72 · prop 17.04 · proof 22.24):*
> [curious] Here's a type with a number inside it: vectors of exactly three numbers. {fit} [clear, steady voice] Four, one, seven fits. Four, one doesn't: wrong length, so wrong type. Change the three, and you get a different type: a type that depends on a value. {prop} And here's a stranger one: a type that is a statement. Three is prime. {proof} What would a value of this type be? A proof.

*Animation, slide S0-1 · A type with a number in it*
- A lilac card `V 3`. **The device: a type whose shape is counted out by its number.** On "vectors" (2.80 s) three empty paper cells draw under the card; on "three" (4.16 s) the 3 and the row of cells pulse together.
- fit (5.72 s): the numbers of `⟨4, 1, 7⟩` drop into the cells one each, on "Four," (5.72 s), "one," (6.16 s) and "seven" (6.64 s); on "fits." (7.20 s) the three cells close into one green hairline. On "Four," (8.08 s) `⟨4, 1⟩` fills two cells and leaves the third gaping, its outline red and dashed; on "wrong" (9.52 s) the pair slides back out: *wrong length, wrong type*.
- On "Change" (11.92 s) the 3 retypes as 5 and the row of cells stretches to five; on "different" (13.52 s) `⟨4, 1, 7⟩` no longer fills it. On "depends" (15.12 s) a short coral wire draws from the 5 down into the row (the first coral wire, recurring element 2).
- prop (17.04 s): a second lilac card `P 3` slides in beside it, with the Inhabitant Lamp, dark (recurring element 3). On "statement." (19.44 s) its caption *a type that is a statement*; on "Three" (20.56 s) the line *3 is prime*.
- proof (22.24 s): an empty exhibit slot opens under `P 3`, marked `? : P 3` in amber. On "proof." (24.64 s) the word *a proof* writes into the slot; the lamp stays dark (it lights in S6-2).

**S0.2: The missing cell**
- Ordinary functions are terms that depend on terms. Let types depend on terms too, and two things happen.
- Types become families: one type for every value.
- Logic moves into the type system: a statement is a type, a proof is a program, and checking a proof is just type checking.

*Voiceover (recorded, F02, 20.9 s; cues cell 4.00 · fam 8.00 · logic 12.00 · check 18.24):*
> Ordinary functions are terms that depend on terms. {cell} Now let types depend on terms, and two things happen. {fam} Types become families: one type for every value. {logic} And logic moves into the type system. A statement is a type, a proof is a program, {check} and checking a proof is just type checking.

*Animation, slide S0-2 · The missing cell*
- The Dependency Grid (recurring element 1) draws: rows *terms*, *types*; columns *on terms*, *on types*. On "functions" (0.48 s) the top-left cell lights paper, with `λx : nat. f x` small inside (*for example*); on "depend" (2.24 s) a thin arrow runs from its column label into it.
- cell (4.00 s): the cell directly below gets a coral outline; on "types" (4.56 s) it fills coral, *types depending on terms*. The two right-hand cells stay dark and blank.
- fam (8.00 s): **the device: a cell that slices into a family.** On "families:" (8.88 s) the coral cell divides into thin vertical slices, labelled `V 0`, `V 1`, `V 2`, `V 3`; on "every" (10.72 s) more slices run on past the cell's right edge, fading.
- logic (12.00 s): on "logic" (12.24 s) the slices re-letter `P 0`, `P 1`, `P 2`, …; on "statement" (14.88 s) a caption under the grid, *a statement is a type*; on "proof" (16.64 s) a second, *a proof is a program*.
- check (18.24 s): on "checking" (18.40 s) a third caption, *checking a proof*; on "type" (19.84 s) it slides right onto *type checking* and the two phrases merge into one line: the same activity.

---

## S1. Simple types in ninety seconds (~1.3 min) *[recap; no source pages; needed because the video is standalone]*

**S1.1: Terms, types, judgements**
- Types are built from type names and variables with one arrow: `nat`, `α`, `α → β`.
- Terms: variables, applications `M N`, and functions `λx : A. M`, where every binder carries its type.
- A judgement `Γ ⊢ M : A`: *in context Γ, term M has type A*. The context is a shelf of declarations.
- One more symbol: `∗`, the type of all types. `nat : ∗` reads "nat is a type".

*Voiceover (recorded, F03, 26.4 s; cues terms 6.80 · judge 13.28 · star 18.00):*
> A quick recap of simple types. Types are built from type names and variables with one arrow. {terms} Terms are variables, applications, and functions, and every function says the type of its input. {judge} A judgement says: in this context, this term has this type. {star} And one more symbol: star, the type of all types. Nat has type star means: nat is a type.

*Animation, slide S1-1 · Terms, types, judgements*
- On "names" (4.00 s) `nat` writes in lilac; on "variables" (4.56 s) `α` and `β`; on "arrow." (5.84 s) an arrow draws between them, `α → β`.
- terms (6.80 s): on "variables," (7.52 s) `x` (paper); on "applications," (8.64 s) `M N` (amber); on "functions," (9.36 s) `λx : A. M` (blue binder). On "input." (12.24 s) the binder's `: A` lifts a little and turns lilac: every function says the type of its input.
- judge (13.28 s): **the device: a judgement read like a ruling.** `Γ ⊢ M : A` writes in the middle, and above it, small, *in the matter of Γ: M has type A* (*one way to read it*). On "context," (15.12 s) Γ slides left onto an open slate ledge, holding `x : nat` and `f : nat → nat` (*for example*); on "term" (16.16 s) M lights paper; on "type." (17.12 s) the badge `: A` lights lilac.
- star (18.00 s): on "star," (19.60 s) a rose `∗` drops in above the types; on "all" (21.28 s) thin lines rise to it from `nat` and `α → β`; on "Nat" (22.64 s) `nat : ∗` writes; on "type." (25.76 s) its subtitle, *nat is a type*.

**S1.2: Three rules, and flags**
- **(var)** a variable has the type its declaration says. **(appl)** if `M : A → B` and `N : A`, then `M N : B`. **(abst)** if `M : B` when `x : A`, then `λx : A. M : A → B`.
- Derivations are written in **flag notation**: each declaration is a flag whose pole runs down beside the lines that may use it.

*Voiceover (recorded, F04, 29.4 s; cues appl 6.88 · abst 12.24 · flags 21.52):*
> Three rules do the work. Variable: a variable has the type its declaration says. {appl} Application: a function from A to B, fed an A, gives a B. {abst} Abstraction: if M has type B, assuming x has type A, then the function lambda x, M has type A to B. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.

*Animation, slide S1-2 · Three rules, and flags*
- On "Variable:" (2.40 s) the (var) card: `Γ ⊢ x : A` when `x : A` is in Γ. On "declaration" (5.32 s) the shelf entry `x : nat` sends a copy of its type down into the conclusion `x : nat`.
- appl (6.88 s): the (appl) card. **The device: the input type cancels.** On "fed" (9.92 s) an instance, `f : nat → nat` and `3 : nat` (*for example*): the argument's `nat` slides under the arrow's `nat →`; on "gives" (10.88 s) the matched pair strikes out together, like a cancelled fraction, and `f 3 : nat` drops below the line.
- abst (12.24 s): the (abst) card. On "assuming" (15.36 s) `x : A` stands as a small flag over `M : B`; on "then" (17.36 s) the flag folds down and splits in two, `λx : A.` sliding in front of M and `A →` in front of B; on "lambda" (18.08 s) `λx : A. M : A → B` settles.
- flags (21.52 s): on "flags:" (22.88 s) a flag `x : nat` is drawn; on "pole" (26.32 s) its pole extends down beside three derivation lines; on "every" (27.68 s) each line in its reach takes a faint slate tick, and a fourth line below the pole's foot stays unticked.

**S1.3: Computing, and a fixed output type**
- β-reduction: `(λx : A. M) N →β M[x := N]`. The argument flows into every x along its wire.
- In simple types, a function's output type is fixed in advance: `nat → nat` returns a `nat`, whatever you feed it. Dependency Grid: only *terms depending on terms*.
- Hold on to "fixed": that's the part about to change.

*Voiceover (recorded, F05, 20.2 s; cues fixed 6.64 · grid 14.72):*
> Computing is beta-reduction: feed a function an argument, and it flows into every x. {fixed} And in simple types, a function's output type is fixed in advance. Nat to nat returns a nat, whatever you feed it. {grid} Hold on to that: the output type is fixed. That's the part we're about to change.

*Animation, slide S1-3 · Computing, and a fixed output type*
- `(λx : nat. f (f x)) 3`, with `f : nat → nat` on the shelf (*for example*). On "feed" (2.56 s) the 3 slides up beside the λ; on "flows" (4.56 s) the blue binding wires from `λx` to both x's light, and two copies of the 3 travel them; on "x." (5.76 s) the `λx` dissolves: `→β f (f 3)`.
- fixed (6.64 s): **the device: inputs cycle, the output never moves.** The type `nat → nat` as an input slot and an output slot. On "fixed" (9.60 s) the output `nat` settles into heavier weight; on "whatever" (13.20 s) `0`, `1`, `7`, `42` cycle quickly through the input slot (*for example*), and the output label holds perfectly still.
- grid (14.72 s): the Dependency Grid (recurring element 1), small, only its top-left cell lit. On "fixed." (17.28 s) the output label gets a coral dashed outline; on "change." (19.68 s) the grid's coral cell flickers once and goes dark again.

---

## S2. Families of types (~1.6 min) *[§5.1, pp. 103–105]*

**S2.1: A type for every number**
- `S n`, the multiples of n: `0` gives `{0}`; `1` gives `nat`; `2` gives the evens. One set, one type, for every number.
- As a function: `λn : nat. S n`. It takes a term and returns a type. Its type is `nat → ∗`: a number in, a type out.
- Also called a **family of types**, or an **indexed type**.

*Voiceover (recorded, F06, 26.6 s; cues zero 2.56 · fan 4.80 · type 12.32):*
> Take the multiples of a number n. {zero} Zero gives just zero. {fan} One gives every natural number. Two gives the evens. One set, one type, for every number. {type} As a function, that's lambda n, S of n: it takes a term and returns a type. Its type is nat to star: a number in, a type out. This is called a family of types, or an indexed type.

*Animation, slide S2-1 · A type for every number*
- **The device: a sieve on the number line.** A row of paper dots `0 … 20` with a slot *n = ?*; on "multiples" (0.40 s) the label *multiples of n*.
- zero (2.56 s): n = 0, only the dot 0 lights; on "zero." (3.84 s) a lilac card `S 0 = {0}` lifts off. fan (4.80 s): n = 1, every dot lights; on "every" (5.60 s) a card `S 1 = nat`. On "Two" (7.20 s) n = 2, every second dot; on "evens." (8.08 s) `S 2 = {0, 2, 4, …}`.
- On "One" (9.04 s) the three cards fan out over index marks 0, 1, 2 on a rail; on "every" (11.04 s) ghost cards `S 3`, `S 4`, … continue along it.
- type (12.32 s): `λn : nat. S n` writes at the rail's left end. On "takes" (16.04 s) a paper `n` goes in; on "returns" (16.96 s) a lilac card comes out; on "nat" (19.28 s) the type `nat → ∗` writes beneath, `∗` in rose. On "family" (23.76 s) the caption *a family of types*; on "indexed" (25.44 s) *an indexed type*, and the rail's marks become small subscripts on the cards.

**S2.2: Vectors**
- `λn : nat. V n : nat → ∗`, the vectors of length n: another family.
- `V 0` holds only the empty vector; `V 3` holds triples.
- With types like these, a function can promise to return exactly three things, or refuse an empty vector, before the program ever runs.

*Voiceover (recorded, F07, 22.0 s; cues members 8.24 · promise 13.28):*
> Programmers know this one. V of n is the type of vectors of length n: another family, nat to star. {members} V zero holds only the empty vector, V three holds triples. {promise} With types like these, a function can promise to return exactly three things, or refuse an empty vector, before the program ever runs.

*Animation, slide S2-2 · Vectors*
- `V : nat → ∗` goes onto the shelf; `λn : nat. V n : nat → ∗` writes, and on "family," (5.76 s) the caption *another family*.
- members (8.24 s): on "zero" (8.48 s) a card `V 0` holding exactly one thing, `⟨⟩`; on "three" (11.36 s) a card `V 3` that fills with triples, `⟨4, 1, 7⟩`, `⟨0, 0, 0⟩`, `⟨2, 9, 5⟩`, … (*for example*), stacking up.
- promise (13.28 s): **the device: a timeline where the check comes before the run.** A thin line with three marks, *write*, *type check*, *run*. On "promise" (15.44 s) a function's result type `V 3` (*for example*) appears at *type check*, with three slots; on "exactly" (16.36 s) the slots tick.
- On "refuse" (18.24 s) a call carrying `⟨⟩` reaches the *type check* mark and stops there, red; on "before" (20.00 s) the playhead halts short of *run*, which stays grey: *caught before the program runs*.

**S2.3: Statements about a number**
- `λn : nat. P n : nat → ∗`, where `P n` is "n is prime". Feed `3`: "3 is prime", true. Feed `4`: "4 is prime", false.
- A function from values to statements is what logic calls a **predicate**. That's the P in **λP**.

*Voiceover (recorded, F08, 23.2 s; cues three 9.28 · four 12.88 · pred 16.56):*
> Now let the family produce statements instead of sets. P of n is the statement: n is prime. Again nat to star. {three} Feed it three: three is prime, which is true. {four} Feed it four: four is prime, which is false. {pred} A function from values to statements is what logic calls a predicate. That's the P in lambda P.

*Animation, slide S2-3 · Statements about a number*
- **The device: a blank affidavit form.** On "statements" (1.36 s) the set cards of S2-1 slide away and a parchment-edged form slides in: *___ is prime*. On "statement:" (4.64 s) the blank gets a coral `n`, and the form is titled `P n`; on "nat" (7.84 s) `λn : nat. P n : nat → ∗` writes under it.
- three (9.28 s): a paper `3` drops into the blank; on "three" (10.64 s) the form reads *3 is prime*; on "true." (12.08 s) a small green tag *true* clips to its corner.
- four (12.88 s): a second form; on "four" (14.16 s) *4 is prime*; on "false." (15.60 s) a red tag *false*.
- pred (16.56 s): the blank form alone again; on "predicate." (20.00 s) its label, *predicate: a value in, a statement out*. On "P" (21.52 s) the name `λP` writes large, and its P takes on the form's outline.

**S2.4: Feeding computes**
- `(λn : nat. S n) 3 →β S 3`; `(λn : nat. P n) 3 →β P 3`, the statement that 3 is prime. Ordinary β-reduction, from a term into a type.
- The Dependency Grid: *types depending on terms* lights, in coral.

*Voiceover (recorded, F09, 21.4 s; cues p 9.36 · grid 16.88):*
> Feeding a family a value is ordinary beta-reduction. Lambda n, S of n, applied to three, computes to S of three. {p} Lambda n, P of n, applied to three, computes to P of three: the statement that three is prime. {grid} A term flows into a type. Types that depend on terms.

*Animation, slide S2-4 · Feeding computes*
- **The device: a term rising through the floor between terms and types.** A dashed line crosses the screen, *types* above, *terms* below; `(λn : nat. S n)` sits with its body `S n` above the line. On "applied" (6.00 s) a paper `3` slides in below the line; on "computes" (7.44 s) it rises through the dashed line along a coral wire (recurring element 2) into the n of `S n`; on "S" (8.08 s) the result `S 3` stands above the line, lilac, with `→β` beside it.
- p (9.36 s): `(λn : nat. P n) 3`, this time as a plain morph, no second rise: on "computes" (12.32 s) it becomes `P 3`; on "statement" (14.24 s) the caption *3 is prime*.
- grid (16.88 s): the Dependency Grid returns (recurring element 1). On "flows" (17.60 s) its coral cell fills; on "Types" (19.28 s) the label *types depending on terms* writes into it, and the slide's dashed floor line shrinks into the boundary between the grid's two rows.

---

## S3. Π: the output type depends on the input (~1.7 min) *[§5.2, pp. 105–107]*

**S3.1: An arrow can't say it**
- `zeros`, a function that returns n zeros: `zeros 3 : V 3`, `zeros 5 : V 5`. (Declared on the shelf; λP cannot define it: Appendix A.5.)
- Try to write its type as an arrow: `nat → V ?`. An arrow's output type is fixed, so it cannot mention the input.
- We need a type whose output depends on the value that goes in.

*Voiceover (recorded, F10, 24.3 s; cues arrow 11.72 · plug 20.80):*
> Here's a function a programmer might want: zeros, which returns n zeros. Zeros of three has type V three. Zeros of five has type V five. {arrow} Now write its type as an arrow: nat to V of... what? An arrow's output type is fixed. It can't mention the input. {plug} We need a type whose output depends on the value that goes in.

*Animation, slide S3-1 · An arrow can't say it*
- `zeros : …` sits on the shelf with its type still blank. On "zeros," (2.64 s) a paper function card `zeros`; on "Zeros" (5.84 s) `zeros 3` gives `⟨0, 0, 0⟩`, and on "V" (7.60 s) the badge `: V 3`; on "Zeros" (8.72 s) `zeros 5` gives `⟨0, 0, 0, 0, 0⟩`, on "V" (10.40 s) `: V 5`.
- arrow (11.72 s): on "arrow:" (12.96 s) `zeros : nat → V ▢`, the box an amber empty slot. **The device: candidate output types tried in the slot, each failing.** On "what?" (15.84 s) `V 3` slides in, and the line `zeros 5 : V 5` above turns red; it slides out. `V n` slides in: its n throws a coral wire back to look for a binder, finds none, and the wire hangs loose, red: *n is not bound here*.
- On "fixed." (18.08 s) the slot's outline hardens to a solid frame: an arrow's output type is fixed; on "mention" (19.28 s) the caption *it can't mention the input*.
- plug (20.80 s): on "depends" (22.40 s) the loose wire swings back and catches on a name written onto the input side, `n : nat`; on "value" (23.12 s) a small amber `?` hovers over the whole: *what type is this?* (answered in S3-2).

**S3.2: The Π-type**
- `zeros : Πn : nat. V n`. Read: "for every n in nat, a V n". The output type mentions the input.
- When it doesn't, Π is just the arrow: `Πn : nat. nat` is `nat → nat`. So `A → B` is shorthand for `Πx : A. B` when x is not in B: Π is the arrow, grown up.
- Also called a **dependent product**: if the input type had just two values, a Π-type would be a pair, one output for each.

*Voiceover (recorded, F11, 34.0 s; cues same 12.72 · short 18.88 · product 25.92):*
> [satisfied] The answer is the pi type. [clear, steady voice] Zeros has type: pi n in nat, V of n. Read it: for every n in nat, a V of n. The output type mentions the input. {same} And when it doesn't, pi is just the arrow: pi n in nat, nat is nat to nat. {short} So the ordinary arrow is the special case where the output doesn't look at the input. Pi is the arrow, grown up. {product} It's also called a dependent product: if the input type had just two values, a pi type would be a pair, one output for each.

*Animation, slide S3-2 · The Π-type*
- On "pi" (1.36 s) a large coral Π; on "Zeros" (2.72 s) `zeros : Πn : nat. V n` writes, its Π binder coral. On "for" (7.52 s) the subtitle *for every n in nat, a V n*; on "mentions" (11.44 s) the coral wire (recurring element 2) draws from the n after Π into the n of `V n`.
- same (12.72 s): `Πn : nat. nat`. On "doesn't," (13.12 s) a coral wire leaves the binder, sweeps over the body `nat` looking for an n, finds none and retracts. On "arrow:" (14.92 s) the unused `Πn :` and `.` fold away; on "nat" (17.68 s) it reads `nat → nat`.
- short (18.88 s): the card *`A → B` is short for `Πx : A. B` (x not in B)*. **The device: the arrow grows up.** On "grown" (25.04 s) the `→` glyph stretches upward: its shaft bends into the two legs of a Π and its head flattens into the bar, ending as a coral Π.
- product (25.92 s): on "product:" (27.68 s) the label *dependent product*. On "two" (29.84 s) an input type with two values, `a₁` and `a₂` (*for example*); on "pair," (32.12 s) two outputs, `B[x := a₁] × B[x := a₂]`; on "each." (33.52 s) a coral line runs from each input to its own output.

**S3.3: Kinds that depend on terms**
- `nat → ∗` is a Π-type too: `Πn : nat. ∗`. Its type is a new symbol, **□** ("box"), the type of all kinds: `∗ : □`, `nat → ∗ : □`.
- Four floors: 1 terms, 2 types, 3 kinds, 4 □. A vector on the ground floor, its type `V 3` one floor up; the family `V` on floor two, its kind `nat → ∗` on floor three.
- What λP leaves out: `∗ → ∗`. A Π's input must be a type of values, never `∗` itself. Families of types over values, yes; machines that turn types into types, no.

*Voiceover (recorded, F12, 45.3 s; cues tower 15.76 · not 30.80):*
> The type of a family, nat to star, is a pi type too: pi n in nat, star. And it has a type of its own: box, the type of all kinds. Star has type box, and so does nat to star. {tower} Picture four floors: terms, types, kinds, and box. A vector sits on the ground floor, its type V three one floor up. The family V lives on floor two, its kind on floor three. {not} One thing lambda P leaves out: star to star. A pi's input must be a type of values, never star itself. Families of types over values, yes. Machines that turn types into types, no.

*Animation, slide S3-3 · Kinds that depend on terms*
- On "pi" (3.16 s) `nat → ∗` unfolds into `Πn : nat. ∗`, the reverse of S3-2's fold. On "box," (9.04 s) a rose □ appears above it; on "Star" (11.68 s) `∗ : □`; on "nat" (14.16 s) `nat → ∗ : □`.
- tower (15.76 s): **`lens-blur`, the video's only one: a rack focus up four floors.** Four floors stand in perspective, receding from the viewer, 1 *terms* nearest and 4 □ farthest, all soft. On "terms," (17.72 s) floor 1 comes sharp; on "types," (18.48 s) the focus racks to floor 2, on "kinds," (19.00 s) to floor 3, on "box." (19.92 s) to floor 4. The blur eases off by ~21 s and all four floors are sharp.
- On "vector" (21.20 s) `⟨4, 1, 7⟩` stands on floor 1; on "type" (23.52 s) an up-arrow labelled `:` to `V 3` on floor 2. On "family" (26.00 s) `V` on floor 2; on "kind" (28.84 s) an arrow up to `nat → ∗` on floor 3, and from it a last arrow up to □ on floor 4.
- not (30.80 s): on "star" (33.12 s) `∗ → ∗` writes beside the tower. On "input" (35.52 s) it tries the input position of a Π, `Π_ : ∗. ∗`: the slot asks for a type on floor 2 (`A : ∗`), the `∗` stands on floor 3, and it drops out of the slot. On "yes." (41.36 s) `nat → ∗` gets a ✓; on "no." (44.72 s) `∗ → ∗` a red ✗.

---

## S4. The rules of λP (~2.1 min) *[§5.2, pp. 105–107]*

**S4.1: Four rules that don't change**
- The principle: in λP nothing is a type, or a kind, until the rules derive it. Every declaration is checked before it goes on the shelf.
- **(sort)** `∅ ⊢ ∗ : □`, the one axiom. **(var)** a declaration goes on the shelf once its type has been checked, whether that type is a type or a kind. **(weak)** add a declaration at the end, if its type is well formed. **(conv)** a type can be swapped for one it computes to, if the new one is well formed.

*Voiceover (recorded, F13, 32.4 s; cues sortvar 6.08 · weak 20.56 · conv 26.16):*
> In lambda P, nothing is a type, or a kind, until the rules derive it. {sortvar} Four rules carry over unchanged. Sort: the one axiom, star has type box. Variable: a declaration goes on the shelf once its type has been checked, whether that type is a type or a kind. {weak} Weakening: you can add a declaration at the end, as long as its type is well formed. {conv} And conversion: a type can be swapped for one it computes to, as long as the new one is well formed too.

*Animation, slide S4-1 · Four rules that don't change*
- **The device: a record that admits nothing unchecked.** The slate shelf, empty, and beside it a waiting declaration `V : nat → ∗`. On "nothing" (1.36 s) a thin slate barrier rises at the shelf's edge; on "derive" (4.68 s) a short derivation of `nat → ∗ : □` writes under the waiting declaration, the barrier drops, and `V : nat → ∗` slides onto the shelf, taking an entry number like a line in a court record.
- sortvar (6.08 s): on "unchanged." (7.52 s) four grey rule cards hang in a row; on "Sort:" (8.96 s) (sort) turns face up, and on "star" (11.28 s) reads `∅ ⊢ ∗ : □`. On "Variable:" (13.76 s) (var); on "checked," (17.36 s) its premiss `Γ ⊢ A : s` lights, its Sort Dial on ∗; on "kind." (19.84 s) the dial clicks to □.
- weak (20.56 s): (weak). On "end," (23.36 s) a new entry slides onto the right-hand end of the shelf; on "well" (24.80 s) the premiss `Γ ⊢ C : s` lights.
- conv (26.16 s): (conv). On "swapped" (28.32 s) the type `(λn : nat. V n) 3` slides out of a judgement and `V 3` slides in (*for example*), `=β` between them; on "well" (31.36 s) the premiss `Γ ⊢ B′ : s` lights.

**S4.2: (form), rewritten for Π**
- **(form)**: from `Γ ⊢ A : ∗` and `Γ, x : A ⊢ B : s`, conclude `Γ ⊢ Πx : A. B : s`.
- Change one: the second premiss gets `x : A` on its shelf, because B may mention x. Change two: the first premiss is pinned at `∗`: the input is always a value.
- The dial works on the second premiss only. On ∗: `Πn : nat. nat : ∗`, a function type. On □: `Πn : nat. ∗ : □`, the kind of a family.

*Voiceover (recorded, F14, 38.2 s; cues shelf 15.04 · pinned 20.72 · dial 25.60):*
> Three rules change, and each change says the same thing. Formation builds a pi type: if A is a type, and B is well formed assuming x of type A, then pi x in A, B is well formed. {shelf} Notice the second premiss: x goes on the shelf, because B may mention x. {pinned} And the first is pinned at star: the input is always a value. {dial} The dial works on the second premiss only. On star, it builds function types like pi n in nat, nat. On box, it builds the kinds of families, like pi n in nat, star.

*Animation, slide S4-2 · (form), rewritten for Π*
- On "Formation" (4.24 s) the (form) card, with a coral Π badge; on "if" (6.84 s) premiss 1, `Γ ⊢ A : ∗`; on "and" (8.16 s) premiss 2, `Γ, x : A ⊢ B : s`; on "then" (11.60 s) the line and `Γ ⊢ Πx : A. B : s`.
- shelf (15.04 s): on "second" (15.60 s) premiss 2 lifts forward; on "shelf," (17.84 s) its context opens as a small ledge and `x : A` slides onto it; on "mention" (19.36 s) a coral wire runs from that x into the B.
- pinned (20.72 s): on "pinned" (21.60 s) a rose seal closes over premiss 1's `∗`, and its own little dial greys out; on "value." (24.56 s) the caption *x is always a value*.
- dial (25.60 s): **the device: one dial driving two places.** The Sort Dial sits on premiss 2, with a fine rose thread to the conclusion's s. On "star," (28.72 s) it clicks to ∗ and both s positions read ∗; the instance `Πn : nat. nat : ∗` writes, *a function type*. On "box," (33.44 s) it clicks to □: `Πn : nat. ∗ : □`, *the kind of a family*.

**S4.3: (appl): the argument goes into the type**
- **(appl)**: from `Γ ⊢ M : Πx : A. B` and `Γ ⊢ N : A`, conclude `Γ ⊢ M N : B[x := N]`. The argument goes into the output type.
- Instance: `zeros : Πn : nat. V n` and `3 : nat`, so `zeros 3 : V 3`. The 3 flows along the wire into the type.

*Voiceover (recorded, F15, 22.8 s; cues inst 15.72 · flow 18.20):*
> Application changes too. If M has type pi x in A, B, and N has type A, then M applied to N has type B, with N in place of x. The argument goes into the output type. {inst} So zeros, applied to three, {flow} has type V three. The three flows along the wire, into the type.

*Animation, slide S4-3 · (appl): the argument goes into the type*
- On "If" (2.16 s) premiss 1, `Γ ⊢ M : Πx : A. B`; on "and" (6.00 s) premiss 2, `Γ ⊢ N : A`; on "then" (8.00 s) the conclusion `Γ ⊢ M N : B[x := N]`; on "place" (11.72 s) `[x := N]` turns coral.
- inst (15.72 s): **the device: a colour key matching the rule to its instance.** The instance writes under the card: `zeros : Πn : nat. V n`, `3 : nat`. On "zeros," (16.08 s) M and `zeros` take the same underline colour, then x and n, A and nat, B and `V n`; on "three," (17.44 s) N and 3. A small key at the side lists the five pairs.
- flow (18.20 s): on "V" (18.88 s) the instance's conclusion writes `zeros 3 : V ▢`; on "flows" (20.56 s) the 3 travels the coral wire (recurring element 2) into the box; on "type." (22.24 s) it reads `V 3`.

**S4.4: (abst), and the Rule Wall**
- **(abst)**: from `Γ, x : A ⊢ M : B` and `Γ ⊢ Πx : A. B : s`, conclude `Γ ⊢ λx : A. M : Πx : A. B`, provided that Π-type is well formed.
- Instance: `λn : nat. zeros n : Πn : nat. V n`.
- The whole system: seven rules, and only three of them changed, each with a coral Π badge. All three changes say the same thing: the output may depend on the input.

*Voiceover (recorded, F16, 30.3 s; cues inst 13.60 · wall 20.64):*
> And abstraction now hands out pi types: if M has type B assuming x of type A, then lambda x, M has type pi x in A, B, provided that pi type is well formed. {inst} For example, lambda n, zeros of n, has type pi n in nat, V of n. {wall} That's the whole system: seven rules, and only three of them changed. All three changes say the same thing: the output may depend on the input.

*Animation, slide S4-4 · (abst), and the Rule Wall*
- On "if" (3.04 s) premiss 1, `Γ, x : A ⊢ M : B`; on "then" (6.80 s) the conclusion `Γ ⊢ λx : A. M : Πx : A. B` writes, but behind a low railing with a gate. **The device: the bar of the court.** On "provided" (11.28 s) premiss 2, `Γ ⊢ Πx : A. B : s`, appears beside the gate; on "well" (12.48 s) it lights, and the gate swings open: the conclusion is admitted.
- inst (13.60 s): on "lambda" (14.64 s) `λn : nat. zeros n`; on "pi" (17.52 s) its type `Πn : nat. V n`, with the coral wire from n into `V n`.
- wall (20.64 s): the Rule Wall: seven cards in two rows, four grey ((sort), (var), (weak), (conv)) and three with coral Π badges ((form), (appl), (abst)). On "seven" (22.16 s) a count *7*; on "three" (23.52 s) the three badges brighten.
- On "output" (27.76 s) in each of the three badged cards, the place where output meets input glows coral at once (`Πx : A. B`, `B[x := N]`, `Πx : A. B`); on "input." (29.60 s) the glow settles.

---

## S5. A first derivation (~2.2 min) *[§5.3, pp. 107–109]*

**S5.1: A predicate's kind**
- Lines (1)–(5) under the flags `A : ∗` and `x : A`, ending in (5) `A → ∗ : □` by (form).
- The new thing: a type of values on the left of the arrow and `∗` on the right. Different floors on each side: the kind of a predicate on A.
  ```
  (1)  ∗ : □                (sort)
  | A : ∗
  | (2)  A : ∗              (var) on (1)
  | (3)  ∗ : □              (weak) on (1), (1)
  | | x : A
  | | (4)  ∗ : □            (weak) on (3), (2)
  | (5)  A → ∗ : □          (form) on (2), (4)
  ```

*Voiceover (recorded, F17, 34.1 s; cues x 15.44 · form 20.64 · floors 26.24):*
> Let's derive something from scratch. Star has type box: the sort rule. Let A be a type: a flag. Under it, A is a type, by the variable rule, and star still has type box, by weakening. {x} Raise a flag, x of type A, and star has type box there too. {form} Close it, and formation gives line five: A to star has type box. {floors} A type of values on the left, star on the right: different floors on each side of the arrow. That's the kind of a predicate on A.

*Animation, slide S5-1 · A predicate's kind*
- **The device: every line cites its sources.** Each line carries its rule and line numbers at the right, like a legal citation, and as it writes, a thin hairline arcs back to each line it cites. On "sort" (4.48 s) `(1) ∗ : □ (sort)`. On "flag." (7.52 s) the flag `A : ∗` rises and its pole draws down; on "variable" (10.80 s) `(2) A : ∗ (var) on (1)`, its arc back to (1); on "weakening." (14.40 s) `(3) ∗ : □ (weak) on (1), (1)`, a double arc.
- x (15.44 s): on "x" (16.56 s) an inner flag `x : A`; on "there" (19.52 s) `(4) ∗ : □ (weak) on (3), (2)`.
- form (20.64 s): on "Close" (20.64 s) the inner pole stops short (the flag is lowered); on "five:" (22.88 s) `(5) A → ∗ : □ (form) on (2), (4)`, arcs to (2) and (4).
- floors (26.24 s): callback to S3-3's floors, as a small side elevation of four levels. On "left," (27.44 s) the `A` of line (5) lifts onto floor 2; on "right:" (28.80 s) the `∗` onto floor 3; on "arrow." (31.20 s) the arrow spans the step between them. On "predicate" (32.80 s) the caption *the kind of a predicate on A*.

**S5.2: A predicate, and a dependent type**
- Flag `P : A → ∗`: "let P be a predicate on A". (6) by (var); (7), (8) carry `A : ∗` and `∗ : □` along by (weak).
- Flag `x : A`; (9), (10); then (11) `P x : ∗`: P applied to x is a type, a statement about x.
- (12) `Πx : A. P x : ∗` by (form): x really occurs in the body. A real dependent type.

*Voiceover (recorded, F18, 26.7 s; cues x 8.88 · px 11.44 · pi 15.52):*
> Now let P be a predicate on A: another flag. Variable gives P, and weakening carries A and star along. {x} Raise x of type A again. {px} P applied to x is a type: a statement about x. {pi} Close the flag, and formation gives line twelve: pi x in A, P of x, is a type. This time x really occurs in the body. A real dependent type.

*Animation, slide S5-2 · A predicate, and a dependent type*
- Lines (1)–(5) scroll up, compact. On "predicate" (1.20 s) a flag `P : A → ∗` rises, captioned *let P be a predicate on A*; on "Variable" (4.24 s) `(6) P : A → ∗ (var) on (5)`.
- **The device: lines carried along.** On "carries" (6.56 s) faint copies of lines (2) and (3) peel off the lines above and drop down under the new flag; on "along." (7.92 s) they land as `(7) A : ∗` and `(8) ∗ : □`, each taking its new number and the tag *(weak)*.
- x (8.88 s): on "again." (10.64 s) the flag `x : A`; lines `(9) x : A` and `(10) P : A → ∗` write in, dim (the voice skips them).
- px (11.44 s): `(11) P x : ∗ (appl) on (10), (9)`; on "statement" (13.84 s) the caption *a statement about x*.
- pi (15.52 s): on "Close" (15.52 s) the x flag lowers; on "twelve:" (17.92 s) `(12) Πx : A. P x : ∗ (form) on (7), (11)`; on "occurs" (23.80 s) the coral wire (recurring element 2) draws from Π's x into the x of `P x`; on "real" (25.28 s) the caption *a real dependent type*.

**S5.3: An inhabitant**
- First the type: under flags `x : A`, `y : P x`, (13) `P x : ∗`, (14) `P x → P x : ∗`; close x, and (15) `Πx : A. P x → P x : ∗`.
- Then the term: raise x and y again; (16) `y : P x`; abstract over y, (17) `λy : P x. y : P x → P x`; then over x, (18) `λx : A. λy : P x. y : Πx : A. P x → P x`.

*Voiceover (recorded, F19, 34.7 s; cues type 5.20 · term 18.00 · done 25.28):*
> Now we build a term. First the type: under flags x and y, {type} line thirteen, then fourteen: P of x to P of x is a type. Close x, and fifteen: pi x in A, P of x to P of x, is a type too. {term} Now the term: raise x and y again. y has type P of x. Abstract over y, {done} then over x. Line eighteen: lambda x, lambda y, y, has type pi x in A, P of x to P of x.

*Animation, slide S5-3 · An inhabitant*
- Two columns under the flags `A : ∗` and `P : A → ∗`: *the type* on the left, *the term* on the right. On "flags" (3.60 s) flags `x : A` and `y : P x` rise over the left column.
- type (5.20 s): on "thirteen," (5.52 s) `(13) P x : ∗`; on "fourteen:" (6.72 s) `(14) P x → P x : ∗`; on "Close" (10.64 s) the x flag lowers; on "fifteen:" (12.00 s) `(15) Πx : A. P x → P x : ∗`.
- term (18.00 s): on "raise" (19.52 s) the flags rise again over the right column; on "y" (21.60 s) `(16) y : P x`, a small paper core.
- **The device: shells.** On "Abstract" (24.08 s) a blue shell `λy : P x.` closes round the core: `(17) λy : P x. y : P x → P x`. done (25.28 s): a second shell, `λx : A.`, closes round that; on "eighteen:" (27.20 s) `(18) λx : A. λy : P x. y`. On "pi" (31.68 s) line (15)'s type slides across from the left column and docks as (18)'s type, `: Πx : A. P x → P x`.

**S5.4: Two floors, and the short version**
- Each rule's dial: □ in the lines about kinds ((2), (3), (5)–(8)), ∗ in the rest ((4), (9), (10), (12)–(18)). One set of rules, two floors.
- Most lines only check that something is well formed. Skip them, and eighteen numbered lines shrink to four: (11), (16), (17), (18), under the same flags. A computer can fill the rest back in.

*Voiceover (recorded, F20, 20.6 s; cues star 5.60 · short 10.08):*
> Look at which floor each rule worked on. Box, in the lines about kinds. {star} Star, in the rest. One set of rules, two floors. {short} And most of those lines only check that something is well formed. Skip them, and the derivation shrinks from eighteen numbered lines to four. A computer can fill the rest back in.

*Animation, slide S5-4 · Two floors, and the short version*
- All eighteen lines in one compact column, each with a tiny Sort Dial where its rule has an s (callback to S4-2's dial). On "Box," (2.96 s) the □ lines, (2), (3), (5)–(8), slide right into an upper lane; on "Star," (5.60 s) the ∗ lines, (4), (9), (10), (12)–(18), slide left into a lower lane; (1) and (11), which have no dial, stay in the middle. On "two" (8.88 s) the lanes are labelled *□: about kinds* and *∗: the rest* (callback to S3-3's floors).
- short (10.08 s): **`blur`, the video's only one.** The lines close up again. On "well" (12.56 s) every line that only checks well-formedness blurs out of reading over ~1.5 s; only (11), (16), (17), (18) and the flags stay sharp. On "Skip" (13.76 s) the blurred lines fold away, the four close ranks under their flags, and the blur is off.
- On "eighteen" (16.12 s) a count `18`; on "four." (17.68 s) it rolls down to `4`.
- On "computer" (18.80 s) the folded lines come back beside the four as faint dashed outlines, and on "fill" (19.36 s) they fill in one by one: *filled in automatically*.

**S5.5: One judgement, three questions**
- Line (18) answers three questions at once: Is this term well typed? Does it have this type? Is there *any* term of this type at all?
- Hold on to the last one: it is about to become "is this statement true?"

*Voiceover (recorded, F21, 16.6 s; cues q 3.52 · last 10.80):*
> Line eighteen answers three questions at once. {q} Is this term well typed? Does it have this type? And: is there any term of this type at all? {last} Hold on to that last one. It's about to turn into a different question: [curious] is this statement true?

*Animation, slide S5-5 · One judgement, three questions*
- Line (18) in full, large. **The device: three counts on one docket.** Below it, a docket card with three numbered lines and one verdict line; on "three" (1.52 s) the three count lines draw, empty.
- q (3.52 s): on "Is" (3.52 s) count 1, *well typed?*, with a hairline to the term; on "Does" (5.60 s) count 2, *this type?*, to the colon; on "any" (8.48 s) count 3, *any term of this type?*, to the type, and the term blanks to an amber `?`. On "all?" (9.84 s) a single stroke of the verdict line answers all three: ✓ ✓ ✓.
- last (10.80 s): on "last" (11.52 s) count 3 lifts out of the docket; on "different" (13.60 s) its words dissolve, and on "statement" (15.36 s) they re-letter as *is this statement true?*

---

## S6. Propositions as types (~1.1 min) *[§5.4 I–III, pp. 109–111]*

**S6.1: Sets and propositions are both types**
- A set is coded as a type, its elements as terms: `nat : ∗`, `3 : nat`.
- A proposition is a type too: `A : ∗`. Its terms are its **proofs**: `p : A` means "p proves A". Such a p is a **proof object**.
- The Dictionary starts: four rows.

*Voiceover (recorded, F22, 25.4 s; cues prop 9.48 · dict 20.40):*
> [clear, steady voice] Here's the big idea. A set is coded as a type, and its elements as terms: nat is a type, and three has type nat. {prop} And a proposition is a type too. Its terms are its proofs. p has type A means: p proves A. Such a p is called a proof object. {dict} Start a dictionary: sets and propositions on one side, types on the other.

*Animation, slide S6-1 · Sets and propositions are both types*
- On "set" (2.00 s) a lilac card `nat : ∗` with dots inside; on "elements" (4.16 s) the dots become terms `0`, `1`, `2`, `3`; on "three" (7.76 s) `3 : nat`.
- prop (9.48 s): on "proposition" (9.76 s) a second lilac card, `A : ∗`, the same shape as the first; on "proofs." (12.88 s) its inside holds sealed evidence bags instead of dots.
- **The device: the exhibit tag.** On "p" (14.00 s) one bag slides out with a paper tag `p`, and the judgement `p : A` writes; on "proves" (16.32 s) the tag reads *exhibit p: proves A*; on "proof" (19.12 s) the caption *proof object*.
- dict (20.40 s): the Dictionary opens (recurring element 4), *logic* in parchment, *λP* in lilac. On "sets" (21.84 s) rows *S is a set* / `S : ∗` and *a ∈ S* / `a : S`; on "propositions" (22.40 s) *A is a proposition* / `A : ∗` and *p proves A* / `p : A`; on "types" (24.28 s) the λP column settles.

**S6.2: Inhabited means true**
- Truth becomes a question about types. "3 is prime": there is a term of this type, a proof, so the lamp lights. "4 is prime": no term of this type can exist; the lamp stays dark.
- *A proposition is true when it is inhabited, and false when it is not.* If there's a term, the statement is true, and the term is its proof (Appendix A.7 on "true").

*Voiceover (recorded, F23, 23.7 s; cues three 2.88 · four 8.56 · rule 14.40):*
> Truth becomes a question about types. {three} Three is prime: there's a term of this type, a proof, so the lamp lights. {four} Four is prime: no term of this type can exist. The lamp stays dark. {rule} A proposition is true when it is inhabited, and false when it is not. If there's a term, the statement is true, and the term is its proof.

*Animation, slide S6-2 · Inhabited means true*
- Two lilac cards, `P 3` and `P 4`, both greyed, each with the Inhabitant Lamp (recurring element 3), dark, and an empty exhibit slot.
- three (2.88 s): on "term" (4.88 s) an evidence bag tagged *proof* slides into `P 3`'s slot. On "lights." (7.52 s) the lamp lights green, and **`iris-wipe`, the video's only one**, opens from the lamp: a circle of light widens over the `P 3` card and turns it from grey to full colour (~1.5 s).
- four (8.56 s): on "no" (10.00 s) `P 4`'s slot stays empty while a faint sweep passes over it; on "dark." (13.12 s) the lamp stays dark, a red ✗ appears, and the card stays grey.
- rule (14.40 s): on "inhabited," (16.40 s) the caption under `P 3`, *true: inhabited*; on "false" (17.76 s) under `P 4`, *false: no inhabitant*. On "proof." (23.36 s) the bag in `P 3`'s slot is labelled *its proof*.

**S6.3: Predicates**
- A predicate on a set S: `P : S → ∗`. For each `a : S`, `P a : ∗` is a statement, and it holds for a exactly when it is inhabited.
- The Dictionary gains its fifth row.

*Voiceover (recorded, F24, 16.2 s; cues each 4.08 · row 14.24):*
> A predicate on a set S has type S to star. {each} For each a in S, P of a is a statement, and it holds for a exactly when that statement is inhabited. Some lamps light, some don't. {row} That's the fifth row of the dictionary.

*Animation, slide S6-3 · Predicates*
- On "predicate" (0.16 s) `P : S → ∗`; on "set" (1.00 s) S as six elements in a row, `a₁ … a₆` (*for example*).
- each (4.08 s): **the device: a string of lamps over a set.** On "each" (4.36 s) a lamp hangs over each element on one cord, each labelled with its statement, `P a₁ … P a₆`. On "inhabited." (10.56 s) evidence bags drop to some of them (a₂, a₃, a₅; *for example*); on "light," (12.40 s) those lamps light; on "don't." (13.36 s) the others stay dark, and the lit stretch of cord outlines the part of S where P holds.
- row (14.24 s): on "fifth" (14.68 s) the Dictionary's fifth row writes in: *P is a predicate on S* / `P : S → ∗`.

---

## S7. Implication and for-all (~2.7 min) *[§5.4 IV–V and Remark 5.4.3, pp. 111–115; S7.2 exercise-derived]*

**S7.1: Implication is the arrow**
- A chain, one line at a time: `A ⇒ B` is true; if A is true, B is true; if A is inhabited, B is inhabited; there is a function turning proofs of A into proofs of B; `A → B` is inhabited.
- So implication is the function arrow. A proof of an implication is a function that turns proofs into proofs.

*Voiceover (recorded, F25, 25.7 s; cues if 4.80 · fn 11.60 · arrow 18.64):*
> What about implies? A implies B is true. {if} That means: if A is true, B is true. If A is inhabited, B is inhabited. {fn} So there is a function turning proofs of A into proofs of B. So A to B is inhabited. {arrow} Implication is the function arrow. A proof of an implication is a function that turns proofs into proofs.

*Animation, slide S7-1 · Implication is the arrow*
- **The device: an amended record.** Each parchment line is a copy of the one above with one phrase struck and amended, the change marked in the margin. On "implies" (2.56 s) line 1, `A ⇒ B is true`.
- if (4.80 s): on "if" (5.68 s) line 2, *if A is true, B is true*; on "inhabited," (9.04 s) line 3: both *true*'s are struck through and *inhabited* is written above each.
- fn (11.60 s): on "function" (12.16 s) line 4, *a function from proofs of A to proofs of B*; on "turning" (12.64 s) a small evidence bag tagged A enters a function box and a bag tagged B leaves it. On "inhabited." (17.36 s) line 5, `A → B is inhabited`, in lilac.
- arrow (18.64 s): lines 2–4 fold away; lines 1 and 5 slide together, *is coded as* between them; on "arrow." (20.32 s) the ⇒ morphs into the →. On "turns" (23.60 s) the function box takes one more bag in and lets one out: *a proof of an implication is a function on proofs*.

**S7.2: Pause and try: modus ponens** *(pause 1)*
- Prove `A ⇒ ((A ⇒ B) ⇒ B)`: find a term of type `A → (A → B) → B`. *[countdown ring, 3 s]*
- Reveal: take a proof x of A and a function f from A to B, and apply f to x: `λx : A. λf : A → B. f x`. Using an implication is just applying a function.
- Bonus: chaining implications is function composition, `λf : A → B. λg : B → C. λa : A. g (f a)`: g after f.

*Voiceover (recorded, F26, 30.3 s; cues pause 10.72 · reveal 14.55 · bonus 25.03; gap 3.0 s at ~11.5 s):*
> Try one. A implies that, if A implies B, then B. Find a term of type A to, A to B, to B. {pause} Pause here. `<gap 3>` {reveal} Take a proof x of A, and a function f from A to B. Apply f to x. Using an implication is just applying a function. {bonus} And chaining implications? That's function composition: g after f.

*Animation, slide S7-2 · Pause and try: modus ponens*
- On "implies" (1.76 s) the statement writes in parchment, `A ⇒ ((A ⇒ B) ⇒ B)`; on "Find" (6.08 s) the goal below it, amber, `? : A → (A → B) → B`.
- pause (10.72 s): **the device: the answer in a sealed envelope.** A sealed evidence envelope marked *answer* lies under the goal. On "here." (11.04 s) the countdown ring (recurring element 5) appears top-right and empties over the 3 s of silence; nothing else moves.
- reveal (14.55 s): on "Take" (14.55 s) the seal breaks and the term slides out piece by piece: on "proof" (15.07 s) `λx : A.`, on "function" (16.87 s) `λf : A → B.`, on "Apply" (19.67 s) `f x`. On "x." (20.71 s) the types line up under it, `f : A → B`, `x : A`, so `f x : B`, and the goal's `?` fills. On "Using" (21.59 s) the caption *using an implication = applying a function*.
- bonus (25.03 s): on "chaining" (25.39 s) a small chain `A → B → C`; on "composition:" (27.75 s) the term `λf : A → B. λg : B → C. λa : A. g (f a)`; on "g" (28.87 s) an arc from A straight to C, and on "after" (29.35 s) its label, *g after f*.

**S7.3: "For all" is Π**
- `∀x∈S P(x)` is true: for each x, `P x` is inhabited. So there's a function sending each x to a proof of `P x`, and that function's type is `Πx : S. P x`.
- "For all" is Π. The wire from x into `P x` is the "for each x".

*Voiceover (recorded, F27, 24.7 s; cues fn 9.44 · pi 19.04):*
> For all works the same way. For all x in S, P of x, is true. So for each x, P of x is inhabited. {fn} So there's a function sending each x to a proof of P of x. And that function's type is a pi type: pi x in S, P of x. {pi} For all is pi. The wire from x into P of x is the for each x.

*Animation, slide S7-3 · "For all" is Π*
- On "For" (2.24 s) `∀x∈S P(x)` in parchment; on "true." (4.88 s) *is true*.
- **The device: a roll call down a docket.** On "each" (6.48 s) a docket lists S's elements, `x₁`, `x₂`, `x₃`, … (*for example*), and a highlight bar steps down it, calling each one; on "inhabited." (8.24 s) as each is called, an evidence bag tagged `P xᵢ` appears beside it.
- fn (9.44 s): on "function" (9.92 s) a bracket closes round the whole docket: one function. On "sending" (10.48 s) arrows draw from each name to its bag; on "pi" (16.60 s) the bracket takes its type, `Πx : S. P x`.
- pi (19.04 s): `∀x∈S P(x)` and `Πx : S. P x` side by side, *is coded as* between them. On "wire" (21.04 s) the coral wire (recurring element 2) draws from the Π's x into the x of `P x`; on "each" (23.76 s) the wire is captioned *for each x*.

**S7.4: The rules come for free**
- (∀-elim): if P holds for every x in S, and N is in S, then P holds for N. Beside it, (appl): the ∀ is the Π, and `P(N)` is `B[x := N]`.
- (∀-intro): if P holds for an arbitrary x, it holds for all. That's (abst), with the flag `x : A`.
- The type side adds two things, contexts and proof objects; (abst) adds one check logic takes for granted (its second premiss). The rules for ⇒ are the arrow cases of the same two rules: logic's rules were already there.

*Voiceover (recorded, F28, 44.4 s; cues match 11.44 · intro 19.36 · extra 28.00 · arrow 36.32):*
> Logic has rules for using and proving for all. Using it: if P holds for every x in S, and N is in S, then P holds for N. {match} Put application beside it: the for all is the pi, and P of N is B, with N in place of x. {intro} Proving it: if P holds for an arbitrary x, it holds for all. That's abstraction, with the flag x of type A. {extra} The type side adds two things: contexts, and proof objects. And abstraction adds one check that logic takes for granted. {arrow} The rules for implies are the arrow cases of the same two. Logic's rules weren't added to the type system. They were already there.

*Animation, slide S7-4 · The rules come for free*
- On "Using" (4.08 s) the parchment card (∀-elim) builds: `∀x∈S P(x)` on "every" (6.24 s), `N ∈ S` on "N" (8.00 s), the line and `P(N)` on "holds" (9.92 s).
- match (11.44 s): on "application" (11.68 s) the lilac (appl) card to its right. **`corner-pin`, the video's only one.** On "beside" (12.40 s) the parchment card lifts and is pinned in perspective onto the (appl) card's frame, its four corners drawn to the other card's four corners, so it lies over it like tracing paper. On "pi," (14.48 s) `∀x∈S` sits exactly over `Πx : A`; on "B," (16.48 s) `P(N)` sits over `B[x := N]`. On "place" (17.84 s) it lifts back to the left, leaving thin joining lines between the matched parts.
- intro (19.36 s): (∀-intro) in parchment on the left, *let x ∈ S … P(x)* over `∀x∈S P(x)`; on "abstraction," (24.52 s) (abst) on the right, and plain joining lines draw (no warp this time). On "flag" (25.76 s) *let x ∈ S* joins the flag `x : A` (A playing the part of S).
- extra (28.00 s): the parts with no partner glow on their own side. On "contexts," (30.60 s) the Γ's on the λP cards; on "proof" (31.28 s) the proof objects M, N, `λx : A. M`; on "check" (34.08 s) (abst)'s second premiss, with a small rail in front of it (callback to S4-4's bar).
- arrow (36.32 s): on "implies" (37.04 s) (⇒-elim) and (⇒-intro) slide in under their ∀ cards, each joined to the same λP card, *arrow case*. On "already" (43.56 s) the parchment cards fade into their λP partners.

**S7.5: Line (18), read again**
- (12): `∀x∈A P(x)` is a proposition. (15): `∀x∈A (P(x) ⇒ P(x))` is a proposition. (18): `λx : A. λy : P x. y` proves it. A tautology.
- `∀x∈A P(x)` on its own has no inhabitant: it isn't a tautology.
- The whole Dictionary. What's missing: no ¬, ∧, ∨, ∃; just implies and for all. That's **minimal predicate logic**.

*Voiceover (recorded, F29, 37.2 s; cues proof 13.60 · dark 19.60 · dict 25.76):*
> Now read our derivation again. Line twelve says: for all x in A, P of x, is a proposition. Line fifteen: for all x, P of x implies P of x, is a proposition. {proof} And line eighteen proves it, with lambda x, lambda y, y. A tautology. {dark} But for all x, P of x, on its own, has no inhabitant: it isn't a tautology. {dict} Here's the whole dictionary. Notice what's missing: no not, no and, no or, no exists. Just implies and for all. That's minimal predicate logic.

*Animation, slide S7-5 · Line (18), read again*
- **The device: an interpreter's subtitles.** Each λP line gets a parchment subtitle that types out under it. On "twelve" (2.48 s) `(12) Πx : A. P x : ∗`; on "for" (3.68 s) its subtitle, *∀x∈A P(x) is a proposition*. On "fifteen:" (7.84 s) `(15) Πx : A. P x → P x : ∗`; on "for" (8.96 s) *∀x∈A (P(x) ⇒ P(x)) is a proposition*.
- proof (13.60 s): on "eighteen" (14.08 s) `(18) λx : A. λy : P x. y : Πx : A. P x → P x`; on "proves" (14.64 s) a lamp (recurring element 3) on (15)'s proposition lights; on "tautology." (18.44 s) its subtitle gains *: a tautology*.
- dark (19.60 s): on "own," (22.00 s) a card `Πx : A. P x` with a lamp; on "no" (22.72 s) its exhibit slot stays empty; on "isn't" (24.08 s) its lamp stays dark with a red ✗, subtitle *not a tautology*.
- dict (25.76 s): on "dictionary." (26.40 s) the Dictionary (recurring element 4) slides in with its four new rows: *A ⇒ B* / `A → B`; *∀x∈S P(x)* / `Πx : S. P x`; *(⇒-elim), (∀-elim)* / (appl); *(⇒-intro), (∀-intro)* / (abst). On "missing:" (28.12 s) four more rows open at the bottom; on "not," (29.12 s), "and," (30.08 s), "or," (31.04 s) and "exists." (31.92 s) `¬`, `∧`, `∨`, `∃` appear in the logic column, each with an empty λP cell. On "minimal" (35.60 s) the caption *minimal predicate logic: ⇒ and ∀ only*.

---

## S8. Proving a theorem, backwards (~1.9 min) *[§5.5, pp. 115–118]*

**S8.1: The theorem**
- Let S be a set and Q a relation on it. If Q holds for every pair x, y, then it holds for every pair u, u: `∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)`.
- In ordinary logic: (a) assume `∀x∈S ∀y∈S Q(x, y)`; (b) let `u ∈ S`; (1) `∀y∈S Q(u, y)` (∀-elim) on (a), (b); (2) `Q(u, u)` (∀-elim) on (1), (b); (3) `∀u∈S Q(u, u)` (∀-intro) on (2), since u was arbitrary; (4) the implication, (⇒-intro) on (3).

*Voiceover (recorded, F30, 29.3 s; cues assume 12.00 · steps 18.32):*
> Now a real theorem. Let S be a set, and Q a relation on it. If Q holds for every pair x, y, then it holds for every pair u, u. {assume} In ordinary logic: assume Q holds for all pairs. Let u be in S. {steps} Then Q holds for u and every y. So Q of u, u. That was for arbitrary u, so for all u. And that proves the implication.

*Animation, slide S8-1 · The theorem*
- On "theorem." (0.96 s) the statement starts in parchment and builds on "set," (3.12 s) and "relation" (4.56 s): `∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)`.
- **`checkerboard`, the video's only one: every pair.** On "every" (7.20 s) a board of S × S grows beside the statement, rows x and columns y (six each, *for example*), every square filled in the board's two tones; on "u," (10.64 s) every square dims except the diagonal, where x and y are the same u. The board goes flat by ~12 s.
- assume (12.00 s): **the court transcript.** The natural-deduction proof types out as a numbered transcript in parchment mono, its labels in the margin. On "assume" (13.68 s) `(a) assume ∀x∈S ∀y∈S Q(x, y)`; on "Let" (16.32 s) `(b) let u ∈ S`, a bracket opening beside it.
- steps (18.32 s): on "Then" (18.32 s) `(1) ∀y∈S Q(u, y)  (∀-elim) on (a), (b)`; on "So" (21.44 s) `(2) Q(u, u)  (∀-elim) on (1), (b)`; on "arbitrary" (24.48 s) the (b) bracket closes and `(3) ∀u∈S Q(u, u)  (∀-intro) on (2)`; on "proves" (27.84 s) the (a) bracket closes and `(4) … ⇒ ∀u∈S Q(u, u)  (⇒-intro) on (3)`.

**S8.2: Coding it**
- A two-place predicate, curried: instead of `Q(a, b)`, feed Q an a, then a b: `Q a b`. So `Q : S → S → ∗`.
- The theorem becomes a type, in context `S : ∗, Q : S → S → ∗`: `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`. The job: find a term of that type.

*Voiceover (recorded, F31, 23.8 s; cues type 9.84 · goal 13.28):*
> To code it, Q needs two arguments. Curry it: instead of Q of the pair a, b, feed Q an a, then a b. {type} So Q has type S to S to star. {goal} And the theorem becomes a type: pi x, pi y, Q x y, to pi u, Q u u. Our job: find a term of that type.

*Animation, slide S8-2 · Coding it*
- **The device: a pair unzipped.** On "two" (1.68 s) `Q(a, b)` in parchment, the pair `(a, b)` one token. On "Curry" (3.12 s) the token shivers; on "pair" (5.36 s) its parentheses and comma open like a zip, and a and b separate into a queue. On "feed" (6.80 s) a goes into Q first, `Q a`, with a faint type `: S → ∗`; on "b." (9.04 s) b follows: `Q a b : ∗`.
- type (9.84 s): on "S" (11.28 s) `Q : S → S → ∗` writes, its first S lit with a's colour and its second with b's; on "star." (12.32 s) the `∗`.
- goal (13.28 s): the statement from S8-1 morphs token by token into λP: on "pi" (15.40 s) `∀x∈S` becomes `Πx : S.`; on "pi" (16.16 s) `∀y∈S` becomes `Πy : S.`; on "Q" (17.04 s) `Q(x, y)` becomes `Q x y`; on "to" (18.28 s) `⇒` becomes `→`, and parentheses close round the premiss; on "pi" (18.56 s) `∀u∈S` becomes `Πu : S.`; on "Q" (19.52 s) `Q(u, u)` becomes `Q u u`.
- On "find" (22.12 s) an amber `?` writes in front: `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`, with `S : ∗, Q : S → S → ∗` on the shelf above.

**S8.3: Work from the goal**
- It's an arrow, so (abst): assume `z : Πx : S. Πy : S. Q x y`, a proof of the left side. New goal: `? : Πu : S. Q u u`.
- It's a Π, so (abst) again: assume `u : S`. New goal: `? : Q u u`.
- Now forwards: `z u : Πy : S. Q u y` (u goes in for x), then `z u u : Q u u`. The goal is filled.

*Voiceover (recorded, F32, 31.1 s; cues z 2.08 · u 11.28 · fwd 18.64):*
> Work backwards from the goal. {z} It's an arrow, so use abstraction: assume z, a proof of the left side, and the new goal is pi u, Q u u. {u} That's a pi, so abstraction again: assume u in S. Now the goal is Q u u. {fwd} And now go forwards. z applied to u has type pi y, Q u y: u goes in for x. Apply it to u again: Q u u. [satisfied] The goal is filled.

*Animation, slide S8-3 · Work from the goal*
- The goal sits at the bottom of the screen, `? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u`, its `?` an amber box. **The device: hypotheses peel off the goal and rise into flags.** On "backwards" (0.40 s) a small arrow points up from the goal.
- z (2.08 s): on "arrow," (2.60 s) the goal's `→` lights. On "assume" (5.04 s) the left side, `Πx : S. Πy : S. Q x y`, peels off the goal, rises to the top and becomes a flag, `z : Πx : S. Πy : S. Q x y`, its pole running down to the goal; on "new" (7.92 s) the goal reads `? : Πu : S. Q u u` and the amber box shrinks.
- u (11.28 s): on "pi," (11.68 s) the goal's Π lights; on "assume" (14.16 s) `u : S` peels off and rises as a second flag under the first; on "goal" (16.40 s) the goal reads `? : Q u u`, its box smaller again.
- fwd (18.64 s): on "forwards." (19.44 s) the little arrow flips to point down. On "applied" (20.80 s) `z u : Πy : S. Q u y` writes under the flags, and on "goes" (24.88 s) u travels the coral wire (recurring element 2) into the place of x. On "Apply" (26.24 s) `z u u : Q u u`; on "filled." (30.32 s) `z u u` drops into the amber box, which closes round it and turns from amber to paper.

**S8.4: The proof object**
- The answer: `λz : (Πx : S. Πy : S. Q x y). λu : S. z u u`. This little term is the proof.
- It codes every step: from the term alone, the whole derivation can be rebuilt. Checking the proof means checking its type: a type checker checks your mathematics.
- One subtlety: the computed type might differ from the stated one only by computing. (conv) makes them count as the same.

*Voiceover (recorded, F33, 28.1 s; cues codes 7.36 · check 12.64 · conv 19.68):*
> [clear, steady voice] Here's the answer: lambda z, lambda u, z u u. This little term is the proof. {codes} It codes every step: from the term alone, you can rebuild the whole derivation. {check} And checking the proof means checking its type. Hand it to a type checker, and the type checker checks your mathematics. {conv} One subtlety: the type you compute might differ from the statement you wrote, only by computing. Conversion makes them count as the same.

*Animation, slide S8-4 · The proof object*
- On "answer:" (0.56 s) `λz : (Πx : S. Πy : S. Q x y). λu : S. z u u` writes, its type beneath; on "little" (5.60 s) it shrinks into a small tile labelled *the proof*.
- codes (7.36 s): **the device: the custody log.** On "every" (8.00 s) a paper log unrolls from the tile, one entry for each part of the term: `λz` (abst), `λu` (abst), `z u` (appl), `z u u` (appl). On "rebuild" (10.60 s) the entries stack back into the four-line derivation of S8-3; on "derivation." (11.44 s) the caption *every step is in the term*.
- check (12.64 s): on "Hand" (15.52 s) the tile slides into a slot labelled *type checker*; on "checks" (17.92 s) a type comes out the other side and lays itself over the theorem's type: they match, a small ✓ in the gutter.
- conv (19.68 s): a pair of scales. On "compute" (21.72 s) the computed type sits on one pan, `(λx : S. Q x x) u` (*for example*); on "statement" (23.04 s) the stated `Q u u` on the other; the pans hang uneven. On "computing." (24.96 s) the left pan's term β-reduces to `Q u u` and the pans level; on "Conversion" (26.08 s) the label *(conv)*.

---

## S9. Your turn (~0.7 min) *[exercise-derived, pp. 120–122; no source label on screen]*

**S9.1: Your turn** *(pause 2)*
- If P implies Q for every x, and P holds for every y, then Q holds for every z: `∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))`, in context `S : ∗, P, Q : S → ∗`.
- Abstraction has already raised the flags `f : Πx : S. P x → Q x`, `g : Πy : S. P y`, `z : S`. Find a term of type `Q z`. *[countdown ring, 3 s]*
- Reveal: `f z : P z → Q z` turns a proof of `P z` into a proof of `Q z`; `g z : P z`. Plug one into the other: `f z (g z) : Q z`. The proof object: `λf : (Πx : S. P x → Q x). λg : (Πy : S. P y). λz : S. f z (g z)`.

*Voiceover (recorded, F34, 39.6 s; cues pause 16.64 · fg 20.40 · done 29.44; gap 3.0 s at ~17.4 s):*
> Your turn. If P implies Q for every x, and P holds for every y, then Q holds for every z. Abstraction has already raised the flags: f, g, and z. Find a term of type Q z. {pause} Pause here. `<gap 3>` {fg} f applied to z turns a proof of P z into a proof of Q z. g applied to z is a proof of P z. {done} Plug one into the other: f z, g z. Each assumption is a function. You prove the statement by plugging them together until the types line up.

*Animation, slide S9-1 · Your turn*
- On "If" (1.20 s) the statement starts in parchment and builds on "implies" (1.84 s), "holds" (4.72 s) and "then" (6.48 s): `∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))`. The context `S : ∗, P, Q : S → ∗` sits on the shelf.
- On "flags:" (10.88 s) three flags hang down from the upper left: on "f," (11.84 s) `f : Πx : S. P x → Q x`; on "g," (12.40 s) `g : Πy : S. P y`; on "z." (13.04 s) `z : S`. On "Find" (14.00 s) the goal at the bottom, amber: `? : Q z`.
- pause (16.64 s): on "here." (16.96 s) the countdown ring (recurring element 5) appears top-right and empties over the 3 s of silence; nothing else moves, and the flags keep clear of that corner.
- fg (20.40 s): on "f" (20.40 s) `f z : P z → Q z` writes, z travelling the coral wire into x; on "g" (26.00 s) `g z : P z`.
- done (29.44 s): **the device: types lined up on a ruler.** On "Plug" (29.44 s) `g z` slides under the input of `f z`; on "other:" (30.24 s) a thin vertical ruler snaps between the two `P z`'s, exactly aligned. On "f" (31.20 s) `f z (g z) : Q z` drops into the goal's amber box, which closes. On "function." (35.04 s) the proof object writes in full; on "line" (38.84 s) its sub-terms show their types in a column, each output sitting on the next input.

---

## S10. The wider world (~1.2 min) *[§5.7 and §5.6, pp. 118–120; S10.2 adds present-day tools]*

**S10.1: Where the idea came from**
- Haskell Curry: the first glimpses of dependent types. Nicolaas de Bruijn's **Automath**, from the late 1960s: the first system to formalise mathematics in type theory.
- William Howard wrote down propositions as types in 1968 (published 1980): hence **Curry–Howard**, or **Curry–Howard–de Bruijn**.
- Per Martin-Löf's type theory: dependent types with dependent pairs and inductive types. Edinburgh LF uses λP as a framework for defining logics.

*Voiceover (recorded, F35, 36.2 s; cues howard 13.60 · later 25.04):*
> These ideas have a history. Haskell Curry had the first glimpses of dependent types. Nicolaas de Bruijn's Automath, from the late nineteen sixties, was the first system to formalise mathematics in type theory. {howard} William Howard wrote down propositions as types in nineteen sixty-eight, though it was published only in nineteen eighty. That's why it's called Curry–Howard, or Curry–Howard–de Bruijn. {later} Per Martin-Löf built a type theory on lambda P, with dependent pairs and inductive types. And Edinburgh LF uses lambda P as a framework for defining logics.

*Animation, slide S10-1 · Where the idea came from*
- A horizontal timeline; names in text only, no portraits. On "Curry" (2.72 s) a thread enters from the left, labelled *Curry: first glimpses of dependent types*; on "Automath," (7.12 s) a second thread, *de Bruijn · Automath · from the late 1960s*; on "formalise" (10.88 s) its caption, *the first system to formalise mathematics in type theory*.
- howard (13.60 s): on "Howard" (14.00 s) a third thread, *Howard · propositions as types · 1968*; on "published" (18.56 s) a small note on it, *(published 1980)*.
- **`burlap`, the video's only one: three threads woven into one name.** On "That's" (20.72 s) the ground under the threads takes on a coarse woven texture; on "Curry–Howard," (21.76 s) the Curry and Howard threads twist into one band, and on "Curry–Howard–de" (23.28 s) de Bruijn's thread is woven in: the band reads *Curry–Howard–de Bruijn*. The texture fades out by ~25 s.
- later (25.04 s): on "Martin-Löf" (25.36 s) a branch, *Martin-Löf type theory (1980): + dependent pairs, + inductive types*; on "Edinburgh" (31.60 s) a branch, *Edinburgh LF (1987), later Twelf*; on "framework" (34.44 s) its caption, *λP as a framework for defining logics*.

**S10.2: In real tools**
- Today's proof assistants run on these ideas: Coq (now Rocq), Agda, Nuprl.
- Vectors that carry their length are everyday code in Agda (`Vec A n`) and Idris (`Vect n a`).
- In every one of them, a proof is a term, and checking it is type checking.

*Voiceover (recorded, F36, 17.5 s; cues vec 6.96 · idea 12.56):*
> Today's proof assistants run on these ideas: Coq, now called Rocq, Agda, and Nuprl. {vec} And vectors that carry their length are everyday code in languages like Agda and Idris. {idea} In every one of them, a proof is a term, and checking it is type checking.

*Animation, slide S10-2 · In real tools*
- Name cards in plain text, no logos. On "Coq," (3.12 s) a card *Coq*. **The device: a renamed card turns over.** On "Rocq," (4.24 s) it turns on a CSS 3D hinge to show *Rocq* on its back, *formerly Coq* small beneath. On "Agda," (5.04 s) *Agda*; on "Nuprl." (5.92 s) *Nuprl*.
- vec (6.96 s): on "length" (8.44 s) a tiny code line under *Agda*, `Vec A n`; on "Idris." (11.44 s) a new card *Idris*, with `Vect n a`.
- idea (12.56 s): on "every" (12.72 s) a line drops from each card to one shared line below; on "proof" (14.08 s) it reads *a proof is a term*; on "checking" (15.76 s) it adds *checking it is type checking*.

**S10.3: Mini ID card**
- **Name:** λP, types that depend on terms.
- **New:** families of types and Π-types. **Rules:** seven, three of them rewritten for Π.
- **Codes:** minimal predicate logic (⇒ as →, ∀ as Π). **Big idea:** propositions as types, proofs as terms.

*Voiceover (recorded, F37, 19.4 s; no cues):*
> In short: lambda P. Types that depend on terms. New: families of types and pi types. Seven rules, three of them rewritten for pi. It codes minimal predicate logic. And the big idea: propositions as types, proofs as terms.

*Animation, slide S10-3 · Mini ID card*
- A rose-edged ID card. **The device: each field earns a thumbnail of the slide it came from.** On "lambda" (1.12 s) *Name: λP*; on "Types" (2.48 s) *types depending on terms*, with a thumbnail of the grid's coral cell (S2-4).
- On "families" (5.76 s) *New: families of types*, thumbnail of the sieve (S2-1); on "pi" (7.20 s) *and Π-types*, thumbnail of the grown-up arrow (S3-2).
- On "Seven" (8.56 s) *Rules: seven*; on "three" (9.80 s) *three rewritten for Π*, thumbnail of the Rule Wall (S4-4). On "minimal" (12.48 s) *Codes: minimal predicate logic (⇒ as →, ∀ as Π)*, thumbnail of the Dictionary (S7-5).
- On "propositions" (16.08 s) *Big idea: propositions as types*; on "proofs" (17.92 s) *proofs as terms*, thumbnail of the lit lamp (S6-2).

---

## S11. Outro (~0.5 min) *[§5.6, p. 118]*

**S11.1: Types from terms**
- Let types depend on terms, and you get families of types, and functions whose output type depends on their input. Read those types as statements, and their terms are proofs. Implies is the arrow, for all is Π, and the rules of logic are application and abstraction.
- But this logic has no ¬, ∧, ∨ or ∃. Getting them takes more: the extensions have to be combined.
- Final card: title and subtitle.

*Voiceover (recorded, F38, 27.5 s; cues recap 7.64 · missing 18.56 · title 25.40):*
> [warm] Let types depend on terms, and you get families of types, and functions whose output type depends on their input. {recap} [clear, steady voice] Read those types as statements, and their terms are proofs. Implies is the arrow, for all is pi, and the rules of logic are application and abstraction. {missing} But this logic has no not, no and, no or, no exists. To get them, we need more: {title} the extensions have to be combined.

*Animation, slide S11-1 · Types from terms*
- **The device: one long camera move across a single board**, about three screens wide, that holds the Dependency Grid, the Dictionary and the Rule Wall side by side; the camera travels it once, left to right. On "Let" (0.08 s) it opens on the grid (recurring element 1), coral cell lit; on "families" (2.64 s) a small fan, `V 0`, `V 1`, `V 2`, in that cell; on "output" (5.04 s) `Πn : nat. V n` with its coral wire.
- recap (7.64 s): the camera glides right to the Dictionary (recurring element 4). On "statements," (8.48 s) the row *A is a proposition* lights; on "proofs." (10.64 s) *p proves A*; on "arrow," (12.64 s) the ⇒ / → row; on "pi," (14.36 s) the ∀ / Π row. On "application" (16.64 s) the camera reaches the Rule Wall and (appl) glows; on "abstraction." (17.32 s) (abst).
- missing (18.56 s): the camera pulls back to show the whole board. On "not," (19.84 s), "and," (20.72 s), "or," (21.60 s) and "exists." (22.56 s) `¬`, `∧`, `∨`, `∃` appear one by one just outside the board's edge, with no place on it (callback to S7-5's empty rows).
- title (25.40 s): on "extensions" (25.84 s) the grid's two unlit cells glow faintly, captioned *polymorphism* and *type constructors*; on "combined." (26.96 s) a dashed outline runs round all four cells. In the tail and the ~1.5 s end hold, the title *Types From Terms* and its subtitle settle over the board.

---

## Appendix A: Facts and corrections that matter on screen

1. **Pages.** Chapter 5 is book pp. 103–122 (PDF pp. 132–151). §5.1 pp. 103–105, §5.2 pp. 105–107, §5.3 pp. 107–109, §5.4 pp. 109–115 (I Sets, II Propositions, III Predicates p. 110; IV Implication p. 111; V Universal quantification p. 112; Remark 5.4.3 p. 114), §5.5 pp. 115–118, §5.6 p. 118, §5.7 pp. 119–120, exercises pp. 120–122. Never cited on screen.
2. **The turnstile is `⊢`.** The text extraction shows `⊣`; never copy it. The derivation line labels (1)–(18) and (a), (b), (1)–(4) are used on screen as plain labels, since they do not point at the source.
3. **The theorem's type needs parentheses.** The source writes `Πx : S.Πy : S.Qxy → Πu : S.Quu`, meaning `(Πx : S. Πy : S. Q x y) → Πu : S. Q u u`. Without them the Π would scope over the arrow. Always parenthesise the premiss on screen (S8.2–S8.4).
4. **`S n`, `V n`, `P n` are informal in the source** (sets and propositions indexed by n). In λP they are declared on the shelf, `S, V, P : nat → ∗`, and so are the numerals used as terms (`0, 1, 2, … : nat`). Show the shelf whenever they are used in a judgement.
5. **`zeros`, `⟨4, 1, 7⟩` and the vector promise/refusal are ours**, not the source's. λP has no recursion, so `zeros` cannot be *defined* in λP; it is *declared* (`zeros : Πn : nat. V n` on the shelf). Never claim λP can define it.
6. **"∗ → ∗ is not a kind in λP."** Checked by hand: (form)'s first premiss would need `Γ ⊢ ∗ : ∗`, which no rule gives. The related exercise says "∗ is the only legal kind in λP", which conflicts with (5) `A → ∗ : □` unless "kind" means one built from ∗ alone. Don't quote it.
7. **"Inhabited means true."** The source's wording; strictly it is "provable" (in the empty context there is no proof of an arbitrary `A : ∗`). The screen says "true" with the caption *a proposition is true when it is inhabited*, matching the voice and the source; fine for this audience.
8. **Howard's paper:** written 1968, published 1980 (in the Curry Festschrift). Screen: *1968 (published 1980)*, as the voice says.
9. **Automath:** the source says it was developed "in the early 1970s" and that de Bruijn invented its interpretation "in the late 1960s". The voice says "from the late nineteen sixties"; de Bruijn's first Automath language dates from 1967–68 (AUT-68). Screen: *from the late 1960s*.
10. **Edinburgh LF:** Harper, Honsell & Plotkin, 1987 (LICS), journal version 1993; Twelf is its successor. The voice names none of its authors, so the screen shows only *Edinburgh LF (1987), later Twelf*. **Martin-Löf:** *1980* as in the old outline; the voice gives no year.
11. **Σ-types:** the source calls them "dependent products" by a slip. They are dependent *pairs*, which is what the voice says.
12. **Coq is now Rocq** (renamed the Rocq Prover in 2025); screen *Rocq, formerly Coq*. Confirm before rendering. **Vectors in real languages:** Agda's standard library has `Vec A n`; Idris has `Vect n a`. Only these two on screen.
13. **Drawn but not in the source, labelled on screen** (*for example* / *one way to read it*): `λx : nat. f x` in the grid (S0-2); the shelf entries `x : nat`, `f : nat → nat` and the ruling reading of `⊢` (S1-1); `f : nat → nat`, `3 : nat` (S1-2); `(λx : nat. f (f x)) 3` and the cycling inputs (S1-3); the triples in `V 3` and the result type `V 3` on the timeline (S2-2); `a₁`, `a₂` (S3-2); `(λn : nat. V n) 3` for (conv) (S4-1); `a₁ … a₆` and which lamps light (S6-3); `x₁, x₂, x₃` (S7-3); the six-by-six board (S8-1); `(λx : S. Q x x) u` on the scales (S8-4). The source's own examples (S n, V n, P n, the derivation, the theorem) need no label.
14. **Exercise-derived material** (modus ponens and composition in S7.2, the pause in S9.1, "no ∗ → ∗") gets **no source label** on screen. Every answer was checked by hand when the deck was made; they are reproduced exactly in §0.
15. **The Mirror's letters (S7-4).** The voice pairs logic's "let x be in S" with "the flag x of type A": the (abst) card uses its generic A while the logic card says S. The screen joins *let x ∈ S* to `x : A` and leaves the letters as they are (A plays the part of S); no caption claims they are the same letter.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `narration/main/F*.txt` (`tools/tts.mjs` has no spoken-forms table). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `λP` | "lambda P" | F08, F12, F13, F35, F37 |
| `Π`, Π-type | "pi", "pi type" | F11, F12, F14, F15, F16, F27, F37, F38 |
| `Πn : nat. V n` | "pi n in nat, V of n"; read "for every n in nat, a V of n" | F11, F16 |
| `Πx : A. B` | "pi x in A, B" | F14, F15, F16 |
| `∗` | "star" (`nat : ∗` = "nat has type star", "nat is a type") | F03, F06, F12, F13 |
| `□` | "box" | F12, F13, F17, F20 |
| `nat → ∗`, `A → ∗` | "nat to star", "A to star" | F06, F07, F12, F17 |
| `V n`, `V 3` | "V of n", "V three" / "V of three" | F07, F10, F12, F15 |
| `P n`, `P x`, `P a` | "P of n", "P of x", "P of a" | F08, F18, F19, F24, F27, F29 |
| `B[x := N]` | "B, with N in place of x" | F15, F28 |
| `λx : A. M` | "lambda x, M" | F04, F16 |
| `λx : A. λy : P x. y` | "lambda x, lambda y, y" | F19, F29 |
| `λz. λu. z u u` | "lambda z, lambda u, z u u" | F33 |
| `Q x y`, `Q u u`, `z u u` | "Q x y", "Q u u", "z u u" | F31, F32, F33 |
| `f z (g z)` | "f z, g z" | F34 |
| `⟨4, 1, 7⟩`, `⟨4, 1⟩` | "Four, one, seven", "Four, one" | F01 |
| `zeros 3` | "zeros of three" / "zeros, applied to three" | F10, F15 |
| `→β` | "beta-reduction", "computes to" | F05, F09 |
| `⇒` | "implies" | F25, F26, F28, F29, F38 |
| `∀x∈S P(x)` | "for all x in S, P of x" | F27, F29 |
| `A → (A → B) → B` | "A to, A to B, to B" | F26 |
| (sort), (var), (weak), (form), (appl), (abst), (conv) | "Sort", "Variable", "Weakening", "Formation", "Application", "Abstraction", "conversion" | F04, F13–F17 |
| premiss | "premiss" | F14 |
| 1968, 1980, the late 1960s | "nineteen sixty-eight", "nineteen eighty", "the late nineteen sixties" | F35 |
| de Bruijn, Martin-Löf, Curry–Howard | as written; the model's own reading | F35 |
| Automath, Edinburgh LF | as written | F35 |
| Coq, Rocq, Agda, Nuprl, Idris | as written | F36 |

**Audio tags used:** `[curious]` (F01, F21), `[clear, steady voice]` as the reset (F01, F11, F22, F33, F38), `[satisfied]` (F11, F32), `[warm]` (F38). No `[whispers]`.

## Appendix C: Build plan for Remotion

A Remotion project in `products/types-from-terms/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** Copy `products/verified-rust/kit/remotion` into `video/` (its `src/` kit, chrome, `lib.tsx`, `fx.tsx`, `timeline.mjs`, `tools/`, config and `package.json`), without its scenes or Verus-specific pieces (`verus.tsx`, `vthumb.tsx`). Swap its palette for this video's (§0 Visual language: lilac types, coral dependency, rose kinds, parchment logic, slate shelf, blue λ, amber application and goals). Write a `motifs.tsx` for this video's recurring elements and notation: the Dependency Grid, the coral wire (an arc with a travelling value), the Inhabitant Lamp with its exhibit slot and evidence bag, the Dictionary, the countdown ring (3 s), rule fraction cards with Sort Dials and coral Π badges, flag derivations (poles, numbered lines with citation arcs), the slate shelf, and the amber goal box.
2. **Audio.** Copy `deck/audio/F01.mp3 … F38.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 38 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `words` (`{w, s}`) and gaps. **No TTS is run.** The `.js` files carry no `gaps` entries for the two pauses, so add them by hand: F26, 3.0 s from ~11.5 s (the reveal piece starts at 14.55 s); F34, 3.0 s from ~17.4 s (the reveal starts at 20.40 s). Scene ids are `F01 … F38`; each scene is its audio duration plus a 0.3 s tail, about 0.6 s between one voice and the next, no holds except ~1.5 s on F38's title. Each animation step is keyed by a cue name (`fit`) or by a recorded time key like `'12.4s'`, resolved through a helper `at('word', 12.4)` that finds the word's start in that scene's `words` and checks it against the time written in this outline.
4. **Pauses.** In F26 and F34 the countdown ring runs exactly over the 3 s gap; every other element in those scenes is frozen for its duration, and nothing sits in the top-right corner.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `lens-blur` (S3-3), `blur` (S5-4), `iris-wipe` (S6-2), `corner-pin` (S7-4), `checkerboard` (S8-1), `burlap` (S10-1). **Parameters are unchecked.** A glance at the `.d.ts` files found `blur` (`radius`, `horizontal`, `vertical`), `lens-blur` (`radius`, `irisShape`, `irisRoundness`, `highlightGain`, `samples`, …), `iris-wipe` (`center`, `points`, `outerRadius`, `innerRadius`, `feather`, `rotation`), `corner-pin` (`topLeft`, `topRight`, `bottomRight`, `bottomLeft` as UV coordinates), `checkerboard` (`colors`, `cellSize`, …) and `burlap` (`amount`, `size`, `roughness`, `seed`, `color`). `lens-blur` looks uniform, so the rack focus needs one layer per floor, each with its own animated radius. `checkerboard` is a generated pattern: render it on its own layer, masked to the board's square, with the diagonal drawn as plain DOM over it. `burlap` should texture only the ground behind the threads. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and every quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, every *for example* label present, `⊢` never `⊣`, every Π premiss parenthesised); then render to `out/types-from-terms.mp4` (1920×1080), with chapters and captions. Expected length about 18:00.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (storyboard, 2026-12-09).** All 38 scenes built in `video/src/scenes/s0–s11.tsx`. Changes from the plan above:
- **Heavy effects.** All six worked as planned, each gated to its window: `lens-blur` as one layer per floor (F12), `blur` on the well-formedness lines (F20), `iris-wipe` on a grey veil over the lit `P 3` card, opening from the lamp (F23), `checkerboard` masked to the board's square from 7.20 s to 12 s, then the same two tones drawn as plain DOM, with the diagonal and the dimming as DOM on top (F30), and `burlap` on the ground behind the threads, 20.72–25 s (F35). `corner-pin` (F28): the parchment card flies across as a CSS move, the pin tilts it in perspective in flight and returns to flat as it lands on (appl), and dashed corner lines join the two cards during the flight.
- **Glyphs.** The mono font's fallback `∗` sat low and its `→`/`↠` were too wide, so `Tx` draws `∗` as a raised `*` and the arrows as a small inline SVG, all on a fixed 0.6 em cell. Subscripts are `x₁`, `x₂`, `x₃` (the fallback `ᵢ` is poor).
- **F05.** `f (f x)` has one bound x, so one wire, not "both x's".
- **F11.** The shorthand panel and the grown-up Π move up 130 px at *product* (25.92 s), so the dependent product fits above y 1010.
- **F13.** The shelf adds `nat : ∗` and `x : V 3` to show what the four unchanged rules are applied to, with the example judgement `nat : ∗ ⊢ nat → ∗ : □`.
- **F26/F34.** The answer pieces write beside the goal rather than into it. In F34 the goal box closes round `f z (g z)`. In F32 the coral wire runs from the argument u in `z u` to the u in `Q u y`, which is where x stood. Drawing it up to the x of the flag would cross the `u : S` flag.
- **F33.** The custody log's four entries (`λz`, `λu`, `z u`, `z u u`, each with its rule) reorder into derivation order and gain their types, rather than being replaced by a separate four-line derivation.
- **F37.** The thumbnails are small redrawn versions (mini grid, `V 0 V 1 V 2` / `Πn : nat. V n`, the Rule Wall, the Dictionary, the lit lamp), not frames of the earlier scenes. Text inside the scaled grid, Rule Wall and Dictionary thumbnails is below 24 px.
- **F38.** The pull-back to the whole board (18.56 s) is at 1/3 scale, so the board's own text is tiny there. ¬ ∧ ∨ ∃ appear large below the board. At *title* (25.40 s) the camera closes in again on the grid (scale 0.8), so that the captions *type constructors* and *polymorphism* and the dashed outline can be read. The Dictionary, the Rule Wall and the board edge fade, and the title settles below the grid from 26.96 s.

## Appendix D: Decisions

- **Title.** *Types From Terms*, the deck's title, kept (F38's frame title; the voice never says it as a title). The old outline's alternatives ("Proofs Are Programs", "Types That Depend", "For Every n") are not used.
- **Pause length.** The recorded pauses are `<gap 3>`, 3 s each (F26, F34), not the 4 s of later videos. The voice is fixed, so the countdown ring runs 3 s here.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F35 names four people (Haskell Curry, Nicolaas de Bruijn, William Howard, Per Martin-Löf). They are citations of other work, which the old rules allowed; on screen they are names in text only.
  - F35: "Per Martin-Löf built a type theory on lambda P" is looser than the source (Martin-Löf's theory has dependent types plus dependent pairs and inductive types; it is not literally built on λP). The screen says *Martin-Löf type theory: + dependent pairs, + inductive types* and does not repeat "on λP".
  - F38: "To get them, we need more: the extensions have to be combined." A pointer beyond this video, though it stays within what the source says. On screen: only the grid's two unlit cells with faint captions and a dashed outline; no later video is named and no question is asked.
  - F12: "Machines that turn types into types, no." and F34: "Plug one into the other … plugging them together." Metaphors from other videos' worlds (machines, plugs). On screen there is no machine and no plug: S3-3 shows `∗ → ∗` dropping out of a Π's input slot, and S9-1 shows types aligned on a ruler.
  - F03: "A quick recap of simple types." Implies the viewer has met them; it is a recap given in full, with no reference to another video. Harmless.
  - F28: "That's abstraction, with the flag x of type A." pairs logic's S with the rule's A (Appendix A.15).
- **On screen versus the old reveal.js deck:**
  - **The Family Machine is gone** (its hopper and chute belong to another video's world, and the voice never names it). Families are shown as a sieve on the number line (S2-1), a slicing grid cell (S0-2) and a blank affidavit form (S2-3).
  - **The Dependent Plug is gone** (plugs and sockets are another video's world). S3-1 shows candidate output types failing in an arrow's slot; S3-2 shows the arrow growing into a Π.
  - **The Level Tower** is drawn once, in S3-3 (with `lens-blur`), and called back as small elevations in S5-1 and S5-4. **The Sort Dial** is rule-card notation, with its one moving moment in S4-2. **The Rule Wall** assembles once (S4-4). **The Mirror** is S7-4's corner-pin and joining lines.
  - **Proofs are drawn as evidence** (bags with tags, an exhibit slot under each proposition), so the courtroom world carries the propositions-as-types half of the video: the record that admits nothing unchecked (S4-1), the bar of the court (S4-4, called back in S7-4), citations (S5-1), the docket (S5-5, S7-3), the exhibit tag (S6-1), the sealed envelope (S7-2), the interpreter (S7-5), the court transcript (S8-1), the custody log and the scales (S8-4).
  - The old outline's "Dictionary rows flicker in red" in the outro moved to S7-5 as four empty rows; the outro shows the four symbols outside the board instead (named callback).
  - The countdown ring is 3 s (above), and the old deck's three-face countdown (3, 2, 1) becomes the single draining ring of the newer videos.
- **Still open, from the old outline:** the logic background (if the audience is weaker on logic, S7-4's corner-pin carries most of the weight of elimination vs. introduction; no extra time is available, since the voice is fixed); and source credit (default: no credit line at all).

## Appendix E: Coverage

| Frame | Slide | Old beat | Source pages |
|---|---|---|---|
| F01 | S0.1 | S0.1 | pp. 103–104 |
| F02 | S0.2 | S0.2 | p. 103 |
| F03 | S1.1 | S1.1 | (recap) |
| F04 | S1.2 | S1.2 | (recap) |
| F05 | S1.3 | S1.3 | (recap) |
| F06 | S2.1 | S2.1 | pp. 103–104 |
| F07 | S2.2 | S2.2 | p. 104 (vectors as an idea; `zeros`/promise ours) |
| F08 | S2.3 | S2.3 | pp. 104–105 |
| F09 | S2.4 | S2.4 | pp. 104–105 |
| F10 | S3.1 | S3.1 | pp. 105–106 (example ours) |
| F11 | S3.2 | S3.2 | pp. 106–107 |
| F12 | S3.3 | S3.3 | pp. 105–107 |
| F13 | S4.1 | S4.1 | pp. 105–106 |
| F14 | S4.2 | S4.2 | p. 106 |
| F15 | S4.3 | S4.3 (appl) | p. 106 |
| F16 | S4.4 | S4.3 (abst, Rule Wall) | pp. 106–107 |
| F17 | S5.1 | S5.1 | pp. 107–108 |
| F18 | S5.2 | S5.2 | p. 108 |
| F19 | S5.3 | S5.3 | p. 108 |
| F20 | S5.4 | S5.3 (dial, shortened) | pp. 108–109 |
| F21 | S5.5 | S5.4 | p. 109 |
| F22 | S6.1 | S6.1 | pp. 109–110 |
| F23 | S6.2 | S6.2 | p. 110 |
| F24 | S6.3 | S6.3 | p. 110 |
| F25 | S7.1 | S7.1 | p. 111 |
| F26 | S7.2 | S7.2 (pause 1) | exercise-derived, pp. 120–122 |
| F27 | S7.3 | S7.3 | pp. 112–113 |
| F28 | S7.4 | S7.4 | pp. 112–114 (Remark 5.4.3, p. 114) |
| F29 | S7.5 | S7.5 | pp. 114–115 |
| F30 | S8.1 | S8.1 | p. 115 |
| F31 | S8.2 | S8.2 | pp. 115–116 |
| F32 | S8.3 | S8.3 | pp. 116–117 |
| F33 | S8.4 | S8.4 | pp. 117–118 |
| F34 | S9.1 | S9.1 (pause 2) | exercise-derived, pp. 120–122 |
| F35 | S10.1 | S10.1 | pp. 119–120 |
| F36 | S10.2 | S10.2 | (not in the source; present-day tools) |
| F37 | S10.3 | S10.3 | p. 118 (§5.6) |
| F38 | S11.1 | S11 | p. 118 |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (Dependency Grid, coral wire, Inhabitant Lamp, Dictionary, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a type whose row of cells is counted out by its number; the number changes, the row stretches | — |
| S0-2 | the coral grid cell slicing into a family; two captions merging into one activity | — |
| S1-1 | a judgement read like a ruling, *in the matter of Γ* | — |
| S1-2 | the input type cancelling like a fraction; a flag folding into binder and arrow | — |
| S1-3 | inputs cycling through a slot while the output never moves | — |
| S2-1 | a sieve on the number line: multiples lighting, one set per n, fanned on a rail | — |
| S2-2 | a timeline where the type check stops a bad call before *run* | — |
| S2-3 | a blank affidavit form, *___ is prime*, filled with 3, then 4 | — |
| S2-4 | a term rising through the floor line between terms and types | — |
| S3-1 | candidate output types tried in an arrow's slot, each failing; a dangling wire | — |
| S3-2 | the → glyph growing up into a Π; one output per input as a product | — |
| S3-3 | a rack focus climbing four floors; `∗` dropping out of a Π's input | `lens-blur` |
| S4-1 | a record that admits nothing unchecked: a barrier at the shelf's edge | — |
| S4-2 | a rose seal on the pinned `∗`; one dial driving two s positions | — |
| S4-3 | a colour key matching each letter of the rule to its instance | — |
| S4-4 | the bar of the court: the conclusion admitted once the Π is well formed | — |
| S5-1 | each derivation line citing its sources with arcs, like legal citations | — |
| S5-2 | earlier lines peeling off and dropping down under a new flag (carried along) | — |
| S5-3 | shells: λ binders closing round a core term, the type column docking | — |
| S5-4 | lines sorting into □ and ∗ lanes; routine lines blurring out of reading | `blur` |
| S5-5 | three counts on one docket, one verdict; the last count re-lettered | — |
| S6-1 | the exhibit tag: a proof as a tagged evidence bag | — |
| S6-2 | light opening from the lamp over the inhabited proposition | `iris-wipe` |
| S6-3 | a string of lamps over a set, the lit stretch outlining where P holds | — |
| S7-1 | an amended record: each line a copy with one phrase struck and replaced | — |
| S7-2 | the answer in a sealed envelope, opened after the countdown | — |
| S7-3 | a roll call down a docket, each element answered with its proof | — |
| S7-4 | the logic rule pinned in perspective over (appl), part on part | `corner-pin` |
| S7-5 | an interpreter's subtitles under λP lines; four empty dictionary rows | — |
| S8-1 | S × S as a board, the diagonal left lit; the court transcript | `checkerboard` |
| S8-2 | a pair unzipped into two arguments; logic tokens morphing into λP tokens | — |
| S8-3 | hypotheses peeling off the goal and rising into flags; the goal box shrinking | — |
| S8-4 | the custody log unrolling from the proof; the scales levelling under (conv) | — |
| S9-1 | types lined up on a ruler, output over input | — |
| S10-1 | three named threads woven into one band | `burlap` |
| S10-2 | a renamed card turning over (Coq, now Rocq) | — |
| S10-3 | ID-card fields each earning a thumbnail of an earlier slide | — |
| S11-1 | one long camera move across a single board: grid, Dictionary, Rule Wall | — |
