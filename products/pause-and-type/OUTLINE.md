# Pause and Type
### Nine worked problems in the simply typed lambda calculus, each with four seconds to try it first
*A worked-problems video for the odd exercises (2.1–2.17) of Chapter 2, "Simply typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 66–68. There is no written solutions doc: the worked answers are in this outline. Every typed answer was run through a small Church-style λ→ type checker when the video was made (Appendix A.1).*

A rendered video (Remotion, 1920×1080) of 29 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 29 files `F01.mp3` … `F29.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video. The two toolkit slides (S0.2, S0.3) give every rule the problems need. No series line, no callbacks to other videos.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "Exercise 2.x", "Example 2.4.8", "Section 2.5" or "Lemma 2.10.5".
  - Problems are numbered **1–9** on screen (*Problem k of 9*). The *[Ex. 2.x]* tags in this outline are production notes only.
  - Lemmas are called by their names only (Thinning, Generation, Uniqueness of Types), never by number.
- **No people** beyond what the recorded voice already names, and it names none. Every picture is a term, a type, a derivation or a map-like diagram, never a figure.
- **Forward references are dropped** on screen. The old deck's grey caption "Thinning says that's fine" under P5 (a), which pointed ahead to problem 8, is now *unused declarations do no harm*. The voiceover is fixed; it makes no forward reference.
- **Notation exactly as fixed below** (§0 *Notation on screen*): `σ → τ` grouping to the right, `Γ ⊢ M : σ` with `⊢` (never `⊣`), `λx : σ. M`, `≡` for "is the same as", `⇒` (never ⟹) for logic, `Γ′ ⊆ Γ″` called a subcontext, never a subset.
- **The voiceover is fixed.** Same 29 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*pause (11.36 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "redex" (12.4 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Nine pause beats, one per problem** (S1.1, S2.1, S3.1, S4.1, S5.1, S6.1, S7.1, S8.1, S9.1), found by the `<gap 4>` in their recorded voiceover. Each question is read, then **4.0 s of real silence** with the amber countdown ring in the top-right corner, counting 4, 3, 2, 1 with a soft tick on each number and a small chime when it empties. **Nothing moves during a `<gap 4>` except the ring**, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a type forced from the inside out, a badge that would have to contain itself, a declaration moving into a λ, a goal type found by working back from it, a judgement surviving a bigger context. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (type badges, flags, the legend, the problem frame, the countdown ring) and four callbacks named as callbacks (S4-3 restacks S4-1's three sheets; S7-1 reuses S6-1's start pin; S7-2 shows S2-1's fork as a thumbnail; S10-1 retraces S0-1's route). The unknown badge's red snap belongs to recurring element 1 and appears in S1-2, S1-3 and S3-2.
  - The video's metaphors come from **maps and navigation**: towns and roads for types, a route traced back from a destination, a junction, a dead end and a detour, a map that unfolds, a gazetteer, a legend. No plugs and sockets (the old deck's "plug test" is gone; Appendix D), no stamps as a main idea, no conveyor, staircase, lidded boxes or claim tickets.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Verdicts are a small green ✓ or red ✗ beside a line; the green answer box is part of the frame, never a slide's main idea.
  - The five heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning, for a few seconds:
    - `flannel`: the flag format as a weave, poles as warp and derivation lines as weft; the cloth exists only where a declaration may be used (S0-3);
    - `halftone-linear-gradient`: certainty spreading outward from the innermost variable of S, a dot screen graded from `z` to `x` (S2-2);
    - `hue`: one derivation, recoloured: the stacked λ→ derivation hue-rotates into the logic reading's gold and back, every line and flag staying where it is (S4-3);
    - `levels`: the bigger context's extra declarations crushed into shadow, still there but out of the way, while the lines a rule looks up stay bright (S8-3);
    - `exposure`: the annotation `: ρ` washed out to white, leaving `λx. x` with many types (S9-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*): the map pictures, the points of `A` in S4-2, the chosen context of S4-3 (Appendix A.10).
- **Mono rules:** JetBrains Mono for terms and types; write 1/2, never ½; use ⇒, never ⟹; subscripts as `ρ₁`, `?₁`; primes as `Γ′`, `Γ″`, `σ′`.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:58 of recorded speech (718.2 s over 29 frames, 36 s of it the nine 4 s pauses), about **12:17** with ~0.65 s per scene for tails and gaps. 11 sections, 29 slides. |
| **Assumed audience** | Viewers who have just met simple types: arrow types, contexts, the three typing rules, derivations. The toolkit slides recap them but do not teach them from scratch. |
| **Thesis** | Nine problems, each in the same order: the question, four seconds to try it, the worked answer, and one line on why it works. Guessing types forces them from the innermost variable outward, and fails exactly when a type would have to contain itself (problems 1–3). One derivation can be read as maths, as logic and as a typed term (4). Checking a judgement follows the term's shape line by line (5). Finding a term works back from the goal's final atom to the declarations that produce it (6–7). And two facts about the system itself go by induction: Thinning, because the rules only look things up in the context (8), and Uniqueness of Types, because Church-style terms carry their types with them (9). |
| **One-line answer** | Read the question, try it for four seconds, then follow the types: they are forced from the inside out, found by working back from the goal, and fixed by the annotations. |

**The nine odd problems, by kind:**

| # | Source | Kind | Short title |
|---|---|---|---|
| 1 | Ex. 2.1 | Typing without annotations | Can these be typed? |
| 2 | Ex. 2.3 | Typing without annotations | Types for K and S |
| 3 | Ex. 2.5 | Adding annotations | Annotate it, or show you can't |
| 4 | Ex. 2.7 | One derivation, three readings | Composition, logic, and a typed term |
| 5 | Ex. 2.9 | Type checking | Check two judgements |
| 6 | Ex. 2.11 | Term finding, empty context | Build an inhabitant |
| 7 | Ex. 2.13 | Term finding, given context | Inhabit it with what you're given |
| 8 | Ex. 2.15 | Proof about the system | Thinning: two cases |
| 9 | Ex. 2.17 | Proof about the system | Uniqueness of Types |

The problems build: first guessing types (1–3), then the three readings of one derivation (4), then the three classic tasks (checking 5, finding 6–7), then two proofs by induction about the system itself (8–9).

**Terminology (all recapped in S0.2–S0.3; each said once, when it first appears):**
- **Simple type:** a type variable `α, β, γ, δ`, or an **arrow type** `σ → τ`. Arrows group to the **right**; application groups to the **left**.
- **Context** `Γ`: a list of declarations `x : σ`, each variable at most once. **Judgement** `Γ ⊢ M : σ`: in context Γ, M has type σ.
- **The rules** (var), (appl), (abst): spoken as "the variable rule", "the application rule", and "the lambda case" / "a lambda turns a declaration into an arrow".
- **Derivation**, written in **flag format**: each declaration is a flag, its pole marks where it may be used; the **shortened** flag format leaves out the (var) lines.
- **Legal (typable):** has a type in some context. **Inhabitant:** a term of a given type.
- **Natural deduction:** ⇒-elim (modus ponens) and ⇒-intro, in problem 4 only.
- **Induction on a derivation:** take the last rule used; assume the claim for its premisses, show it for its conclusion. **Induction hypothesis.** **Generation** (the generation lemma): the shape of a term tells you which rule gave it its type, and what the premisses were.
- **Thinning:** if `Γ′ ⊆ Γ″` and `Γ′ ⊢ M : σ`, then `Γ″ ⊢ M : σ`. **Uniqueness of Types:** if `Γ ⊢ M : σ` and `Γ ⊢ M : τ`, then `σ ≡ τ`.
- **Church-style** (types written in the term) versus **Curry-style** (no annotations; problems 1–2 are Curry-style).

### Notation on screen
- **Types:** `α, β, γ, δ` for type variables; `σ, τ, ρ` (and `ρ₁`, `ρ₂`, `σ′`, `τ′`) for arbitrary types. Arrows right-grouped and written without redundant brackets (`α → α → β`), except where the source writes them (Appendix A.5).
- **Terms:** application by juxtaposition, `xz(yz)`; abstraction `λx : σ. M`; several binders written out in full on screen (`λx : α. λy : β. x`), even when the question card abbreviates an unannotated term as `λxy. x`.
- **Judgements:** `Γ ⊢ M : σ`, with `⊢`. Membership `x : σ ∈ Γ`. Subcontext `Γ′ ⊆ Γ″` (same order). Type identity `≡`.
- **Flag derivations:** flags on the left with their poles; lines numbered (1), (2), …; the justification in small grey text on the right ("(appl) on b, e"), like the flag format's own right-hand column. Never more than ~6 lines of a derivation on screen at once; longer ones scroll up, the oldest line fading while its flags keep their poles.
- **Unknown types** (problems 1–3): grey badges `?₁`, `?₂`, ….
- **Logic** (problem 4 only): `A ⇒ B`, ⇒-elim, ⇒-intro. **Maths** (problem 4 only): `f : A → B`, `x ∈ A`, `f(x)`, `g ∘ f`.
- **Never more than ~4 lines of prose** besides a derivation. Lists build one item at a time.

### Visual language
- **Canvas:** near-black ground `#16181d`, panels `#20242c` / `#262b34`, hairlines `#343a46`, ink `#ebe7e0`, dim ink `#8b919c`. Flat pastel shapes, rounded cards. Terms and types in JetBrains Mono (ligatures off); prose in Figtree.
- **Colour code (kept from the deck):**
  - **Grey `#c9ced6`:** variables and the (var) rule; ordinary maths in problem 4.
  - **Amber `#ffbf5e`:** application and the (appl) rule. Amber is also the countdown ring.
  - **Blue `#6aa9ff`:** abstraction (the `λx : σ.` binder) and the (abst) rule.
  - **Lilac `#b39dff`:** types. Every type badge, every `: σ`.
  - **Slate `#9aa3b5`:** the context shelf `Γ`, and the question card.
  - **Gold `#e8c35a`:** logic (`⇒`, assumptions, natural deduction), in problem 4 only.
  - **Green `#5fd99a`:** the final answer box, legal terms, ✓.
  - **Red `#ff6b6b`:** a type that would have to contain itself, an untypable term, a dead end, ✗.
- **Map pictures** (towns, roads, pins, sheets) are drawn in the same flat style: atomic types are towns with the old shapes (`α` circle, `β` triangle, `γ` square, `δ` diamond), roads are lilac lines with an arrowhead. Each map picture carries a small *illustration* label.
- **Screen layout:** problem tag top-left (*Problem k of 9*); countdown ring top-right (pause beats only); legend bottom-right (work slides only); takeaway banner along the bottom, left of the legend.

### Recurring elements
1. **Type badges.** Every term can wear a lilac badge with its type. Atomic types have shapes (`α` circle, `β` triangle, `γ` square, `δ` diamond). An arrow badge `σ → τ` has its input half on the left. Application is shown plainly: the argument's badge lines up under the input half; if it matches, the input half is used up and the output half remains. **Unknown badges** (problems 1–3) are grey, marked `?₁`, `?₂`; each "must be" fact pins two badges with a small lilac clip. When a badge would have to contain itself, it snaps red: this is the picture for "the type would have to contain itself" (S1-2, S1-3, S3-2).
2. **Flags.** A declaration is a flag; its pole runs down beside every line that may use it, and ends where the declaration is discharged. Context declarations are slate flags; new ones are blue; logic assumptions (problem 4) are gold.
3. **The legend.** The toolkit of S0.2–S0.3, shrunk to a map legend in the bottom-right corner of every work slide: rows *types*, *judgement*, *(var)*, *(appl)*, *(abst)*, *flags*, *legal / inhabitant*, *induction*. When a step uses a row, that row glows in its colour for the length of the step.
4. **The problem frame.** The question card (slate) slides in under the problem tag; after the pause it shrinks to a strip along the top of the work slides. The final answer lands in a green box. The last work slide of each problem ends with a one-sentence takeaway banner along the bottom, appearing on the recorded "In plain words" (cue `t`), and staying to the end of the scene.
5. **The countdown ring.** Amber, top-right, on the nine pause beats only. It appears at the `pause` cue and counts 4, 3, 2, 1 exactly over the recorded gap (one tick per second, a chime as it empties). Everything else on screen is frozen during the gap. It also appears once at small size in S0-1 (a quick demo count, not a pause) and as the title card's logo in S10-1.

### Running examples
The video has no running example beyond its problems. Within problems: the flag example of S0.3 (`y : α → β`, `z : α`, `λz : α. yz : α → β`); K and S (problem 2, called back in S7.2, "the way S would use it"); the three readings of composition (problem 4).

### Pause beats and their worked answers (4 s countdown ring each; every typed answer type-checked, Appendix A.1)
1. **S1.1, Can these be typed?** Find types for x and y that make each term typable, or show none can: (a) `xxy` (b) `xyy` (c) `xyx` (d) `x(xy)` (e) `x(yx)`. *(a) `xxy` is `(xx)y`; `xx` needs `x : σ → τ` and `x : σ`: x's type would be its own input. **Not typable.** (b) `x : α → α → β`, `y : α`, `xyy : β`. (c) `xyx` is `(xy)x`: `x : σ`, `σ ≡ α → τ`, `τ ≡ σ → ρ`, so `σ ≡ α → σ → ρ`: σ would contain itself. **Not typable.** (d) `x : α → α`, `y : α`, `x(xy) : α`. (e) `x : α → β`, `y : (α → β) → α`, `x(yx) : β`. Two fail, for one reason: some variable's type would have to contain itself.)*
2. **S2.1, Types for K and S.** `K := λxy. x`, `S := λxyz. xz(yz)`. *(`K : α → β → α`, as `λx : α. λy : β. x`. `S : (α → β → γ) → (α → β) → α → γ`, with `x : α → β → γ`, `y : α → β`, `z : α`: `xz : β → γ`, `yz : β`, `xz(yz) : γ`, then three (abst).)*
3. **S3.1, Annotate it, or show you can't.** (a) `λxy. x(λz. y)y` (b) `λxy. x(λz. x)y`. *(a) `λx : (γ → β) → β → δ. λy : β. x(λz : γ. y)y`, of type `((γ → β) → β → δ) → β → δ`. (b) If `x : σ`, then `λz : γ. x : γ → σ` and x is applied to it, so `σ ≡ (γ → σ) → …`: σ would contain itself. **No annotation works.**)*
4. **S4.1, Composition, logic, and a typed term.** (a) Maths: if `f : A → B` and `g : B → C`, then `g ∘ f : A → C`, using function application and function abstraction. (b) Logic: derive `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))` with ⇒-elim and ⇒-intro. (c) λ→: show `λz : α. y(xz)` is legal, in flag format. (d) What do the three have in common? *(a) Let `x ∈ A` be arbitrary; `f(x) ∈ B`, `g(f(x)) ∈ C` (function application, twice); so `x ↦ g(f(x))`, which is `g ∘ f`, is in `A → C` (function abstraction). (b) Assume `A ⇒ B`, `B ⇒ C`, `A`; `B`, `C` by ⇒-elim; close `A`, then `B ⇒ C`, then `A ⇒ B` by ⇒-intro. (c) Context `x : α → β`, `y : β → γ` (a choice); flag `z : α`; `xz : β`, `y(xz) : γ`, `λz : α. y(xz) : α → γ`. (d) One derivation, read three ways: arbitrary element ↔ assumption ↔ flag; function application ↔ ⇒-elim ↔ (appl); function abstraction ↔ ⇒-intro ↔ (abst); f, g ↔ the outer assumptions ↔ the context; the logic version closes two more assumptions.)*
5. **S5.1, Check two judgements.** Context `x : δ → δ → α`, `y : γ → α`, `z : α → β`. (a) `⊢ λu : δ. λv : γ. z(yv) : δ → γ → β`. (b) `⊢ λu : δ. λv : γ. z(xuu) : δ → γ → β` (shortened flag format allowed). *(a) Flags `u : δ`, `v : γ`; `yv : α`; `z(yv) : β`; close v, then u: `δ → γ → β` ✓. (b) `xu : δ → α`; `xuu : α`; `z(xuu) : β`; close v, then u ✓.)*
6. **S6.1, Build an inhabitant.** In the empty context, find a term of (a) `(α → α → γ) → α → β → γ` and (b) `((α → γ) → α) → (α → γ) → β → γ`. *(a) `λx : α → α → γ. λy : α. λz : β. xyy`. (b) `λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)`.)*
7. **S7.1, Inhabit it with what you're given.** (a) `(α → β) → α → γ` with `x : α → β → γ`; (b) `α → (α → β) → γ` with `x : α → β → α → γ`; (c) `(α → γ) → (β → α) → γ` with `x : (β → γ) → γ`. *(a) `λy : α → β. λz : α. xz(yz)`. (b) `λy : α. λz : α → β. xy(zy)y`. (c) `λy : α → γ. λz : β → α. x(λu : β. y(zu))`.)*
8. **S8.1, Thinning: two cases.** Prove the (var) and (appl) cases of Thinning, by induction on the derivation of `Γ′ ⊢ M : σ` (the (abst) case is done). *((var): `x : σ ∈ Γ′ ⊆ Γ″`, so (var) gives `Γ″ ⊢ x : σ`; no premisses, no induction hypothesis needed. (appl): by the induction hypothesis, `Γ″ ⊢ M : σ → τ` and `Γ″ ⊢ N : σ`; (appl) gives `Γ″ ⊢ MN : τ`.)*
9. **S9.1, Uniqueness of Types.** If `Γ ⊢ M : σ` and `Γ ⊢ M : τ`, then `σ ≡ τ`; by induction on the shape of M, using Generation. *(Variable: `x : σ ∈ Γ` and `x : τ ∈ Γ`, and a context declares x once, so `σ ≡ τ`. Application `PQ`: `P : ρ₁ → σ` and `P : ρ₂ → τ`; by the induction hypothesis `ρ₁ → σ ≡ ρ₂ → τ`, so `σ ≡ τ`. Abstraction `λx : ρ. P`: `σ ≡ ρ → σ′`, `τ ≡ ρ → τ′`, with `Γ, x : ρ ⊢ P : σ′` and `Γ, x : ρ ⊢ P : τ′`; by the induction hypothesis in `Γ, x : ρ`, `σ′ ≡ τ′`; so `σ ≡ τ`. The hypothesis must hold for every context.)*

---

## S0. Intro (~1.2 min) *(the template and a recap; no exercise)*

**S0.1: How this works**
- The title, *Pause and Type*, then the four-step strip every problem follows: **Question → 4 s → Answer → In plain words**.
- Nine problems on the simply typed lambda calculus. Each question is read, then four seconds of quiet: the cue to pause the video and work it out.
- The countdown ring does one quick demonstration count (about 0.4 s per number), not the real 4 s.

*Voiceover (recorded, F01, 13.4 s; cues strip 3.84 · ring 8.64):*
> [warm] Nine problems on the simply typed lambda calculus. {strip} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {ring} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- **The device: the video's route, a dotted trail of nine waypoints that opens into a four-stop itinerary.** The title writes in at the top. On "problems" (0.5 s) a dotted trail draws across the lower half from left to right with `evolvePath`, and nine small numbered waypoints pop onto it, 1 to 9. Label: *illustration*.
- strip (3.84 s): the camera pushes in on waypoint 1, which opens into four stops along the trail. On "question" (5.8 s) stop 1, a slate card, *Question*; on "four" (6.9 s) stop 2, *4 s*, with a small ring; on "quiet" (7.7 s) the trail between stop 2 and stop 3 turns from dotted to a plain grey band: *silence*.
- ring (8.64 s): the small ring at stop 2 does its demo count, 4, 3, 2, 1, about 0.4 s per number, ending by "pause" (9.6 s); nothing else moves.
- On "through" (12.4 s) stops 3 and 4 light, *Answer* (green) and *In plain words* (a banner icon), and a small marker walks from stop 1 to stop 4 by "together" (12.6 s) and a little after.

**S0.2: The toolkit, part 1: types and the three rules**
- **Types:** type variables `α, β, γ, δ`, and arrows `σ → τ`. Arrows group to the **right**: `α → β → γ` is `α → (β → γ)`. Application groups to the **left**: `x y z` is `(x y) z`. So a function of type `α → β → γ` takes an `α`, then a `β`.
- **Judgements:** `Γ ⊢ M : σ`, "in context Γ, M has type σ". A context is a list of declarations `x : σ`, each variable at most once.
- **The three rules,** one per kind of term:
  ```
  (var)   Γ ⊢ x : σ                       if x : σ ∈ Γ
  (appl)  Γ ⊢ M : σ → τ    Γ ⊢ N : σ
          ─────────────────────────
                 Γ ⊢ M N : τ
  (abst)       Γ, x : σ ⊢ M : τ
          ─────────────────────────
          Γ ⊢ λx : σ. M : σ → τ
  ```

*Voiceover (recorded, F02, 28.1 s; cues r1 1.60 · r2 8.24 · r3 12.48 · r4 19.28 · r5 23.20):*
> Here's what we'll need. {r1} Types are letters and arrows. Arrows group to the right, while application groups to the left. {r2} A judgement says that, in a context, a term has a type. {r3} Then there are three rules, one for each kind of term. A variable takes its type from the context. {r4} An application needs the argument to fit the function's input. {r5} And a lambda takes a declaration out of the context, and turns it into an arrow.

*Animation, slide S0-2 · The toolkit, part 1: types and the three rules*
- The toolkit card builds row by row, styled as a **map legend** (recurring element 3), each row a symbol on the left and its reading on the right. r1 (1.6 s): on "arrows" (3.0 s) the row `α → β → γ` types in.
- **The device: brackets that slide in from opposite sides.** On "right" (5.1 s) a lilac bracket slides in from the right edge and closes round `(β → γ)`; on "left" (7.3 s) a grey bracket slides in from the left edge and closes round `(x y)` in `x y z`. The two brackets sit facing each other: types lean right, application leans left.
- r2 (8.24 s): `Γ ⊢ M : σ` types in; its three parts underline in turn, on "context" (9.8 s) `Γ` (slate), on "term" (10.7 s) `M`, on "type" (11.4 s) `σ` (lilac).
- r3 (12.48 s): on "three" (13.1 s) three empty rule rows, grey, amber and blue. On "variable" (16.5 s) the (var) row: a copy of the tag `x : σ` lifts off a small context shelf and lands beside `x` by "context" (18.2 s). r4 (19.28 s): the (appl) row; on "fit" (21.4 s) N's badge `σ` lines up under the input half of `σ → τ`, and on "input" (22.5 s) the input half is used up and `τ` remains.
- r5 (23.2 s): the (abst) row. On "declaration" (24.4 s) the tag `x : σ` slides out of the shelf, leaving a gap, and moves into the binder `λx : σ.`; on "arrow" (27.4 s) the badge `σ → τ` forms under the term.

**S0.3: The toolkit, part 2: writing it down**
- **Flag format:** each declaration is a flag, and its pole marks where it may be used. The **shortened** form leaves out the (var) lines. A three-line example:
  ```
  | y : α → β
  | | z : α
  | | (1)  yz : β                 (appl)
  | (2)  λz : α. yz : α → β       (abst)
  ```
- **Legal and inhabited:** a term is **legal** if it has a type in some context. A term of type σ is an **inhabitant** of σ.
- **Induction on a derivation:** to prove something about every derivable judgement, take the last rule used; assume it holds for that rule's premisses, and show it for the conclusion.

*Voiceover (recorded, F03, 30.7 s; cues flags 2.96 · legal 14.48 · ind 21.44):*
> Next, how to write it all down. {flags} Derivations go in flag format. Each assumption is a flag, and its pole shows where it may be used. In the shortened form, we leave out the lines that only look up a variable. {legal} A term with a type in some context is called legal, and a term of a type is an inhabitant of that type. {ind} And to prove something about every derivation, take the last rule used. Assume it's already true for that rule's premisses, and show it for the conclusion.

*Animation, slide S0-3 · The toolkit, part 2: writing it down*
- flags (2.96 s): on "flag" (6.6 s) the two flags drop in, `y : α → β` (slate) and `z : α` (blue); on "pole" (7.7 s) their poles grow down beside lines (1) and (2), the `z` pole stopping just above line (2).
- **`flannel`, the video's only one: the flag format as a weave.** On "where" (8.5 s) the poles become vertical threads (warp) and the derivation lines horizontal threads (weft); where they cross, a small patch of woven plaid appears (lilac and slate threads, masked to the crossings). The `y` pole crosses both lines, so both are woven; the `z` pole crosses only line (1), so line (2) is woven by one thread only and its `z` crossing stays bare: *z may not be used here*. On "used" (9.0 s) the cloth fades back to clean lines, off by about 10.0 s.
- On "shortened" (10.2 s) a ghosted line `z : α (var)` sits between the flags and line (1); by "variable" (13.4 s) it fades out and line (1) closes up the gap.
- legal (14.48 s): on "legal" (17.3 s) a green outline draws round `λz : α. yz` with the word *legal*; on "inhabitant" (19.6 s) the type `α → β` is drawn as a road from town `α` to town `β` (*illustration*), and a small house marker pins onto it: *inhabited by λz : α. yz*.
- ind (21.44 s): a two-premiss rule in miniature. On "last" (24.5 s) its bar lights; on "premisses" (28.2 s) a green ✓ appears above each premiss; on "conclusion" (29.8 s) the ✓ slides down through the bar onto the conclusion. Then the whole toolkit shrinks into the legend, bottom-right, where it stays for the work slides.

---

## S1. Can these be typed? (~1.4 min) *[Ex. 2.1]*

**S1.1: Q: can these be typed?** *(pause 1)*
- Card: five terms with no types written in: (a) `xxy` (b) `xyy` (c) `xyx` (d) `x(xy)` (e) `x(yx)`.
- *For each, find types for x and y that make it work, or show that none can.*
- 4 s countdown ring.

*Voiceover (recorded, F04, 17.1 s; cues pause 11.36; silent pause 13.09–17.08 s):*
> Problem one. Here are five little terms, with no types written in. For each one, find types for x and y that make it work, or show that none can. {pause} Pause the video and try it. `<gap 4>`

*Animation, slide S1-1 · Q: can these be typed?*
- The problem tag *Problem 1 of 9* sets in top-left; the slate question card slides up (recurring element 4).
- **The device: blank labels.** On "five" (1.9 s) the five terms set in a row, each on its own small card. On "no" (3.5 s) a dashed, empty lilac label outline appears under every `x` and every `y`, like the blank name boxes on an unlabelled map; on "written" (4.2 s) the outlines blink once, still empty.
- On "find" (6.4 s) a grey `?₁` settles into every x-outline and a `?₂` into every y-outline of the five cards (recurring element 1), the same two unknowns throughout each card.
- On "none" (10.2 s) under each card two small faint options appear, a lilac *types* and a red ✗ *none*, both unchosen.
- pause (11.36 s): the card settles; at 13.09 s the countdown ring appears top-right and counts 4, 3, 2, 1 over the 4.0 s gap. Nothing else moves.

**S1.2: W: (a), (b), (c)**
- (a) `xxy` is `(xx)y`, and `xx` already fails: x would need an arrow type `σ → τ` *and* to be that arrow's input, `σ`. No type is its own input. Red ✗: **not typable**.
- (b) `xyy` is `(xy)y`. Give `y : α`. `xy` needs `x : α → ?`, and applying that to y again needs `? ≡ α → β`. Green box: `x : α → α → β`, `y : α`, **`xyy : β`**.
- (c) `xyx` is `(xy)x`. If `x : σ`, then `xy` needs `σ ≡ α → τ`, and `(xy)x` needs `τ ≡ σ → ρ`. So `σ ≡ α → σ → ρ`: σ would contain itself, as its second input. Red ✗: **not typable**.

*Voiceover (recorded, F05, 36.3 s; cues a 8.48 · b 12.80 · c 23.96 · c2 28.28):*
> In a, x is applied to x itself. So x needs an arrow type, and it also has to be that arrow's input. {a} No type is its own input, so a has no type. {b} In b, x takes y, and the result takes y again. So x takes two alphas: it's alpha to alpha to beta, and the whole term is a beta. {c} In c, x takes y, and then the result takes x. {c2} So x's own type would have to appear inside itself, as its second input. That's impossible, so c has no type either.

*Animation, slide S1-2 · W: (a), (b), (c)*
- The question shrinks to the strip; the legend's *(appl)* row glows throughout. **The device: x's unknown badge viewed at rising zoom levels, like a map gaining detail as you zoom in.** On "applied" (1.6 s) in `xxy` the first x is outlined amber (the function) and the second grey (the argument).
- (a): on "arrow" (4.8 s) the camera zooms into x's badge `?₁` and it resolves into an arrow, `?₂ → ?₃`; on "input" (7.5 s) a lilac clip pins the input half to `?₁` itself, so the zoomed-in input shows a small copy of the whole badge. a (8.48 s): the zoom keeps going, and the copy holds a copy (two levels, labelled *and so on*); on "no" (11.5 s) the badge snaps red (recurring element 1) and (a) gets ✗ *not typable*.
- b (12.8 s): zoom resets. On "takes" (14.2 s) x's badge resolves at the first level into `α → ?₂` (y is an α); on "again" (16.6 s) zooming once more resolves `?₂` into `α → β`. On "alphas" (18.6 s) both α inputs light; on "beta" (22.9 s) the green answer box: `x : α → α → β`, `y : α`, `xyy : β`.
- c (23.96 s): on "result" (26.5 s) the badge resolves to `α → ?₃`, and `?₃` must take x. c2 (28.28 s): zooming into `?₃` finds `?₁ → ?₄`, and the clip pins `?₁` to the whole badge: the second input shows the badge itself. On "impossible" (33.3 s) it snaps red; on "either" (35.7 s) ✗ *not typable*.

**S1.3: W: (d), (e)**
- (d) `x(xy)`: `x : α → β`, `y : α`, so `xy : β`. The outer x takes `xy`, so its input must be `β`: `α ≡ β`. Green box: `x : α → α`, `y : α`, **`x(xy) : α`**.
- (e) `x(yx)`: `x : α → β`. y takes x, so `y : (α → β) → ?`, and its result goes into x, so `? ≡ α`. Green box: `x : α → β`, `y : (α → β) → α`, **`x(yx) : β`**.
- Tally: ✗ ✓ ✗ ✓ ✓. Three of the five can be typed.
- **Takeaway:** *The two that fail, fail for one reason: some variable's type would have to contain itself.*

*Voiceover (recorded, F06, 31.6 s; cues d 6.00 · e 12.64 · e2 17.36 · t 24.56):*
> In d, x is used twice: on y, and on x of y. {d} Both inputs must match its output, so x is alpha to alpha, and the term is an alpha. {e} In e, y takes x, and gives back something x can take. {e2} So y has type alpha-to-beta, to alpha, and the term is a beta. Three of the five can be typed. {t} In plain words: the two that fail, fail for one reason. Some variable's type would have to contain itself.

*Animation, slide S1-3 · W: (d), (e)*
- **The device: a loop road.** (d): on "twice" (2.1 s) two arcs leave x, one to `y`, one to `xy`. d (6.0 s): x's badge is drawn as a road from town `α` to town `β` (*illustration*); on "match" (7.0 s) the road's far end swings round and lands on its own start, `β` merging into `α`: a loop road from α back to α. On "alpha" (9.4 s) the badge reads `α → α`; on "alpha" (11.6 s) a marker for y drives the loop twice and stops at α: `x(xy) : α`, green box.
- e (12.64 s): on "takes" (14.1 s) y's badge reads `(α → β) → ?`; on "take" (16.7 s) its output `?` slides along to x's input `α` and is clipped to it. e2 (17.36 s): on "alpha-to-beta" (18.6 s) y's badge settles to `(α → β) → α`; on "beta" (21.6 s) the green box `x(yx) : β`.
- On "Three" (22.4 s) a tally of the five pops in left to right: ✗ ✓ ✗ ✓ ✓.
- t (24.56 s): the takeaway banner. On "two" (26.0 s) the two ✗ pulse together; on "contain" (30.6 s) each ✗ shows a thumbnail of its snapped badge from S1-2, side by side, the same picture (callback to recurring element 1's snap).

---

## S2. Types for K and S (~0.9 min) *[Ex. 2.3]*

**S2.1: Q: types for K and S** *(pause 2)*
- Card: `K := λxy. x` and `S := λxyz. xz(yz)`. *Find a type for each.*
- K keeps its first argument; S shares its third argument with the other two.
- 4 s countdown ring.

*Voiceover (recorded, F07, 17.1 s; cues pause 12.32; silent pause 13.09–17.08 s):*
> Problem two. Here are two famous terms: K, which keeps its first argument, and S, which shares its third argument with the other two. Find a type for each. {pause} Your turn. `<gap 4>`

*Animation, slide S2-1 · Q: types for K and S*
- *Problem 2 of 9*; the question card with K on the left, S on the right.
- **The device: arguments as markers arriving along roads.** On "keeps" (4.8 s) two markers, `x` and `y`, arrive at K's body along two short roads; on "first" (5.3 s) `x` is kept, lighting the body `x`, and `y` fades off the edge of the card.
- On "shares" (7.8 s) three markers `x`, `y`, `z` arrive at S; on "third" (8.2 s) the road of `z` forks in two; by "two" (9.5 s) one copy of `z` sits after `x` and the other after `y`: `xz(yz)`.
- On "Find" (10.4 s) an empty lilac badge outline appears under K and under S; on "each" (11.4 s) both blink.
- pause (12.32 s): settle; the ring counts over the gap from 13.09 s. Nothing else moves.

**S2.2: W: K, then S from the inside out**
- **K:** `x : α`, `y : β`, body `x : α`. Two (abst) steps. Green box: **`K : α → β → α`**, as `λx : α. λy : β. x`.
- **S:** give `z : α`. Then `yz` needs `y : α → β`, and `xz(yz)` needs `x : α → β → γ`. Shortened flag derivation:
  ```
  | x : α → β → γ
  | | y : α → β
  | | | z : α
  | | | (1) xz : β → γ              (appl)
  | | | (2) yz : β                  (appl)
  | | | (3) xz(yz) : γ              (appl on 1, 2)
  | | (4) λz : α. xz(yz) : α → γ    (abst)
  | (5) λy : α → β. λz : α. xz(yz) : (α → β) → α → γ           (abst)
  (6) λx : α → β → γ. λy : α → β. λz : α. xz(yz) : (α → β → γ) → (α → β) → α → γ   (abst)
  ```
- Green box: **`S : (α → β → γ) → (α → β) → α → γ`**.
- **Takeaway:** *Work outward from the innermost variable, and every other type is forced.*

*Voiceover (recorded, F08, 39.4 s; cues k 1.04 · s 9.12 · lines 22.32 · ans 31.60 · t 33.68):*
> Start with K. {k} K takes an alpha and a beta, and gives back the alpha. So K is alpha to beta to alpha. {s} For S, start with z, as an alpha. y takes z, so y is alpha to beta. And x takes z, and then y of z, so x is alpha to beta to gamma. {lines} Now the body checks: x z, then y z, then the whole application, which is a gamma. Close the three lambdas, one at a time. {ans} And that's the type of S. {t} In plain words: work outward from the innermost variable, and every other type is forced.

*Animation, slide S2-2 · W: K, then S from the inside out*
- k (1.04 s): K on the left. On "alpha" (2.3 s) the badge `: α` drops in after `λx`, on "beta" (3.1 s) `: β` after `λy`; on "back" (4.2 s) a thin arc runs from the body `x` back to the binder `λx : α`; on "alpha" (8.3 s) the type `α → β → α` lands under K in a green box.
- s (9.12 s): S on the right as three flags. On "z" (10.6 s) z's flag gets `α`; on "beta" (15.1 s) y's badge is forced, flashing lilac, `α → β`; on "gamma" (21.4 s) x's badge is forced, `α → β → γ`.
- lines (22.32 s): on "x" (24.0 s) line (1) `xz : β → γ`, on "y" (25.3 s) line (2) `yz : β`, on "gamma" (28.1 s) line (3) `xz(yz) : γ`; the legend's *(appl)* row glows. On "Close" (29.0 s) the z pole ends, then y's, then x's, one per beat from "one" (30.5 s), each adding an arrow on the left of the type; the legend's *(abst)* row glows. ans (31.6 s): on "S" (32.8 s) the green box `S : (α → β → γ) → (α → β) → α → γ`.
- **`halftone-linear-gradient`, the video's only one: certainty spreading outward.** t (33.68 s), with the banner: on "outward" (35.3 s) a lilac halftone dot screen lays over the S term, its gradient running from `z` (large, solid dots) to `x` (tiny dots); on "innermost" (36.1 s) the gradient's dense stop slides outward from `z` through `y` to `x`; on "forced" (38.6 s) all three binders are solid. The screen lifts at the end of the scene (about 4 s in all).

---

## S3. Annotate it, or show you can't (~0.8 min) *[Ex. 2.5]*

**S3.1: Q: annotate it, or show you can't** *(pause 3)*
- Card: (a) `λxy. x(λz. y)y` (b) `λxy. x(λz. x)y`. The one letter that differs (the body of the inner λ) is amber in both.
- *Add a type to every bound variable so the term has a type, or show that no choice works.*
- 4 s countdown ring.

*Voiceover (recorded, F09, 17.4 s; cues pause 12.72; silent pause 13.40–17.40 s):*
> Problem three. These two terms differ in just one letter. For each one, add a type to every bound variable so that the term has a type, or show that no choice works. {pause} Try it. `<gap 4>`

*Animation, slide S3-1 · Q: annotate it, or show you can't*
- *Problem 3 of 9*; the card.
- **The device: a tracing-paper overlay, like laying one edition of a map over another.** Term (a) sets first; on "differ" (2.6 s) term (b) slides on top of it on a translucent sheet. Every letter lines up and merges, except one: the body of the inner λ shows `y` and `x` doubled, amber. On "letter" (3.8 s) the sheets separate into two rows, the amber letter marked in each.
- On "bound" (7.1 s) a small empty lilac slot appears after each binder, `λx :`, `λy :`, `λz :`, in both rows.
- On "works" (11.8 s) beside each row two faint options, *annotation* and ✗.
- pause (12.72 s): settle; the ring counts over the gap from 13.40 s. Nothing else moves.

**S3.2: W: one letter makes the difference**
- (a) `y : β` and `z : γ`, so `λz : γ. y : γ → β`. x takes that, then y, so `x : (γ → β) → β → δ`. The body `x(λz : γ. y)y : δ`. Green box:
  - **`λx : (γ → β) → β → δ. λy : β. x(λz : γ. y)y`**
  - of type `((γ → β) → β → δ) → β → δ`
- (b) The inner lambda returns **x**. If `x : σ`, then `λz : γ. x : γ → σ`, and x is applied to it, so `σ ≡ (γ → σ) → …`. σ would contain itself. Red ✗: **no annotation works**.
- **Takeaway:** *Swapping one letter turns a legal term into one with no type at all.*

*Voiceover (recorded, F10, 32.4 s; cues x 8.40 · ans 11.92 · b 15.28 · snap 20.56 · t 26.88):*
> In a, the inner lambda just returns y. So if y is a beta, and z a gamma, it's a gamma-to-beta. {x} x takes that, and then y, and gives some delta. {ans} Write those types in, and that's a full annotation. {b} In b, the inner lambda returns x itself, and x is applied to it. {snap} So the type of x would have to contain the type of x. Just like in problem one, that's impossible. {t} In plain words: swapping one letter turns a legal term into one with no type at all.

*Animation, slide S3-2 · W: one letter makes the difference*
- **The device: types lettered onto the term like place names on a map**, each written stroke by stroke with `evolvePath`. On "beta" (4.8 s) `β` is lettered above `y`; on "gamma" (6.0 s) `γ` above `z`; on "gamma-to-beta" (7.0 s) a label `γ → β` curves along the inner λ.
- x (8.4 s): on "delta" (11.0 s) x's label `(γ → β) → β → δ` is lettered along x's binder, the longest label, and the legend's *(appl)* row glows. ans (11.92 s): the labels drop into the binder slots; on "annotation" (14.2 s) the green box with the annotated term and, under it, its type `((γ → β) → β → δ) → β → δ`.
- b (15.28 s): term (b) below. On "itself" (17.9 s) its amber `x` lights; on "applied" (19.4 s) the outer `x` lights amber too. snap (20.56 s): x's grey unknown badge tries to take its own label as input; on "contain" (22.4 s) the label it would need contains the label itself, `σ ≡ (γ → σ) → …`, and on "impossible" (25.8 s) the badge snaps red (callback to S1-2's snap). ✗ *no annotation works*.
- t (26.88 s): the banner. On "swapping" (28.1 s) the two terms sit one above the other, the amber letter flicking `y`, `x`, `y`; on "legal" (29.6 s) row (a) outlines green; on "type" (31.4 s) row (b) outlines red.

---

## S4. One derivation, three readings (~1.6 min) *[Ex. 2.7]*

**S4.1: Q: composition, logic, and a typed term** *(pause 4)*
- Card in three columns, the three readings:
  - (a) *Maths:* if `f : A → B` and `g : B → C`, then `g ∘ f : A → C`. Rules: *function application* (`f ∈ A → B` and `c ∈ A` give `f(c) ∈ B`) and *function abstraction* (if `f(x) ∈ B` for an arbitrary `x ∈ A`, then `f ∈ A → B`).
  - (b) *Logic:* derive `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))` with ⇒-elim and ⇒-intro.
  - (c) *λ→:* show `λz : α. y(xz)` is legal, in flag format.
  - (d) *What do the three have in common?*
- 4 s countdown ring.

*Voiceover (recorded, F11, 22.6 s; cues pause 17.84; silent pause 18.60–22.60 s):*
> Problem four comes in three versions. In maths: show that composing two functions gives a function. In logic: prove that implication chains. And in lambda arrow: find a context where this term has a type. Then say what the three have in common. {pause} Your turn. `<gap 4>`

*Animation, slide S4-1 · Q: composition, logic, and a typed term*
- *Problem 4 of 9*.
- **The device: one card fanning out into three map sheets of the same ground.** On "versions" (1.8 s) the question card fans into three sheets side by side: paper grey, gold, blue.
- On "maths" (3.2 s) the grey sheet fills with (a); on "logic" (7.5 s) the gold sheet with (b), the brackets kept as given; on "lambda" (11.1 s) the blue sheet with (c).
- On "common" (17.0 s) a dashed bracket spans the bottoms of all three sheets, labelled *(d) what do they share?*
- pause (17.84 s): settle; the ring counts over the gap from 18.60 s. Nothing else moves.

**S4.2: W: maths and logic**
- (a) Maths, line by line:
  ```
  let x ∈ A be arbitrary
  f(x) ∈ B                         (function application)
  g(f(x)) ∈ C                      (function application)
  so x ↦ g(f(x)), that is g ∘ f, is in A → C     (function abstraction)
  ```
- (b) Logic, in gold flags:
  ```
  | A ⇒ B
  | | B ⇒ C
  | | | A
  | | | B                                  (⇒-elim)
  | | | C                                  (⇒-elim)
  | | A ⇒ C                                (⇒-intro)
  | (B ⇒ C) ⇒ (A ⇒ C)                      (⇒-intro)
  (A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))            (⇒-intro)
  ```
- Two uses of modus ponens, then the three assumptions closed one at a time, from the inside out.

*Voiceover (recorded, F12, 26.3 s; cues m 1.60 · m2 7.84 · l 13.20 · l2 22.40):*
> Start with the maths. {m} Take any x in A. f sends it into B, and g sends that into C. {m2} Since x was arbitrary, g after f is a function from A to C. {l} In logic, assume A implies B, B implies C, and A. Two uses of modus ponens give B, and then C. {l2} Now close the three assumptions one at a time, from the inside out.

*Animation, slide S4-2 · W: maths and logic*
- **The device: a journey from region A through B to C, whose two legs merge into one direct route.** m (1.6 s): three regions on the grey sheet, `A`, `B`, `C` (*illustration*). On "x" (2.2 s) a point `x` appears in A; on "f" (3.8 s) it travels along an arc labelled `f` into B, `f(x)`; on "g" (5.5 s) along `g` into C, `g(f(x))`. The maths lines write in beside it, rule names grey on the right.
- m2 (7.84 s): on "arbitrary" (8.7 s) the single point becomes a scatter of points across all of A, which travel the same two legs together; on "after" (10.0 s) the two legs merge into one direct arc from A to C, labelled `g ∘ f`; on "function" (11.0 s) the last line, *function abstraction*, and a green box.
- l (13.2 s): the gold sheet. On "assume" (14.2 s) three gold flags drop in, `A ⇒ B`, `B ⇒ C`, `A`; on "modus" (19.1 s) the line `B` (⇒-elim), the legend's *(appl)* row glowing; on "C" (21.4 s) the line `C`.
- l2 (22.4 s): on "close" (22.6 s) the innermost pole, `A`, ends and `A ⇒ C` writes in; on "one" (24.0 s) the `B ⇒ C` pole ends; on "out" (25.8 s) the `A ⇒ B` pole ends and the whole statement sits in a green box. The legend's *(abst)* row glows for the three closings.

**S4.3: W: the typed term, and what the three share**
- (c) The term has free x and y, so the context must give them types; a choice: `x : α → β`, `y : β → γ` (*for example*).
  ```
  | x : α → β
  | y : β → γ
  | | z : α
  | | (1) xz : β                       (appl)
  | | (2) y(xz) : γ                    (appl on 1)
  | (3) λz : α. y(xz) : α → γ          (abst on 2)
  ```
- (d) Line up the three, and they are one derivation:

  | Maths | Logic | λ→ |
  |---|---|---|
  | arbitrary `x ∈ A` | assume `A` | flag `z : α` |
  | function application (twice) | ⇒-elim (twice) | (appl) (twice) |
  | function abstraction | ⇒-intro | (abst) |
  | `f`, `g` given | assumptions `A ⇒ B`, `B ⇒ C` | context `x`, `y` |

  The logic version closes two more assumptions: the ones the other two kept as given.
- **Takeaway:** *Composing functions, chaining implications, and typing `y(xz)` are one derivation, read three ways.*

*Voiceover (recorded, F13, 44.4 s; cues c 4.96 · d 16.00 · d2 29.92 · t 35.44):*
> In lambda arrow, x and y are free, so give them matching types. {c} Say x is alpha to beta, and y is beta to gamma. Under a flag for z, two applications give a gamma, and the lambda closes it into alpha to gamma. {d} Now line up the three. An arbitrary element, an assumption, and a flag are the same move. Applying a function, modus ponens, and the application rule are the same move. And so are the three ways of closing. {d2} The logic version just closes two more assumptions: the ones the other two kept as given. {t} In plain words: composing functions, chaining implications, and typing y of x z are one derivation, read three ways.

*Animation, slide S4-3 · W: the typed term, and what the three share*
- On "free" (2.4 s) the `x` and `y` in `λz : α. y(xz)` get dashed outlines, *free*; on "matching" (3.6 s) two empty badges appear for them, their facing ends joined by a lilac clip. c (4.96 s): on "beta" (6.4 s) x's flag `x : α → β`, on "gamma" (8.5 s) y's flag `y : β → γ`, the shared `β` lighting at the clip; *for example* beside them. On "flag" (9.7 s) the blue flag `z : α`; on "applications" (11.0 s) lines (1) and (2); on "closes" (13.5 s) line (3), the z pole ending.
- d (16.0 s): **callback to S4-1's sheets.** On "line" (16.4 s) the three sheets slide together and stack, one on another, row aligned with row: arbitrary element / assumption / flag on one row, and so on. On "arbitrary" (18.0 s) row 1 lights on all three at once.
- **`hue`, the video's only one: one derivation, recoloured.** On "same" (21.2 s) the stacked picture hue-rotates from λ→ blue round to logic gold and back over about 3.5 s, while every line, flag and pole stays exactly where it is: only the colour changes. On "Applying" (22.4 s) row 2 lights; on "closing" (29.0 s) row 3.
- d2 (29.92 s): the sheets fan apart again. On "two" (31.6 s) the gold sheet's two outer flags, `A ⇒ B` and `B ⇒ C`, close; on "given" (34.7 s) the grey sheet's `f`, `g` and the blue sheet's `x`, `y` sit on a small shelf labelled *kept as given*.
- t (35.44 s): the banner. On "derivation" (41.9 s) the three sheets tilt into one stack once more; on "ways" (43.7 s) they fan, three readings of one picture.

---

## S5. Check two judgements (~0.9 min) *[Ex. 2.9]*

**S5.1: Q: check two judgements** *(pause 5)*
- Card: one context, two judgements:
  - Context: `x : δ → δ → α`, `y : γ → α`, `z : α → β`
  - (a) `⊢ λu : δ. λv : γ. z(yv) : δ → γ → β`
  - (b) `⊢ λu : δ. λv : γ. z(xuu) : δ → γ → β` (shortened flag format allowed)
- *Give a derivation for each.*
- 4 s countdown ring.

*Voiceover (recorded, F14, 13.1 s; cues pause 8.40; silent pause 9.09–13.09 s):*
> Problem five. Here's a context with three variables, and two judgements to check. Give a derivation for each one. {pause} Try it. `<gap 4>`

*Animation, slide S5-1 · Q: check two judgements*
- *Problem 5 of 9*.
- On "context" (2.1 s) the slate context shelf slides in with its three tags; on "two" (4.2 s) the two judgements set in to its right.
- **The device: a blank navigator's log.** On "check" (5.1 s) under each judgement a log page unrolls downward: five ruled, empty lines, each with a number column on the left and an empty justification column on the right. On "derivation" (6.3 s) the first line of each page blinks, waiting.
- pause (8.4 s): settle; the ring counts over the gap from 9.09 s. Nothing else moves.

**S5.2: W: (a), line by line**
- The context gives three flags; raise two more, `u : δ` and `v : γ`:
  ```
  | a  x : δ → δ → α
  | b  y : γ → α
  | c  z : α → β
  | | d  u : δ
  | | | e  v : γ
  | | | (1) yv : α                                  (appl on b, e)
  | | | (2) z(yv) : β                               (appl on c, 1)
  | | (3) λv : γ. z(yv) : γ → β                     (abst on 2)
  | (4) λu : δ. λv : γ. z(yv) : δ → γ → β           (abst on 3)   ✓
  ```
- Shortened form: the (var) lines are left out (said once, in S0.3).
- u and x are never used, and that does no harm. *(Grey caption: unused declarations do no harm.)*

*Voiceover (recorded, F15, 19.1 s; cues uv 2.40 · app 6.24 · abs 11.52):*
> The context gives three flags. {uv} For a, raise two more, for u and v. {app} y takes v, and gives an alpha. Then z takes that, and gives a beta. {abs} Close v, then u, and the type is exactly the one claimed. u and x are never used, and that does no harm.

*Animation, slide S5-2 · W: (a), line by line*
- The log page of S5-1 is the derivation's page. On "three" (1.1 s) the three slate context flags raise, a, b, c. uv (2.4 s): on "u" (4.8 s) blue flag d `u : δ`, on "v" (5.4 s) flag e `v : γ`.
- app (6.24 s): on "takes" (6.6 s) v's `γ` lines up under y's input `γ` and is used up; on "alpha" (8.0 s) line (1) `yv : α` fills the first log line, *(appl on b, e)* in the right column. On "beta" (10.8 s) line (2) `z(yv) : β`.
- **The device: the type growing leftward, segment by segment, along the claimed type.** The claimed type `δ → γ → β` sits faint in the strip above as a three-segment route. abs (11.52 s): `β` is already there; on "v" (11.9 s) the v pole ends and a `γ →` segment grows on the left of the derived type and snaps onto the claimed route's `γ` segment; on "u" (12.8 s) the u pole ends and `δ →` snaps on. On "exactly" (14.1 s) the derived route covers the claimed one end to end and turns green ✓ by "claimed" (15.0 s).
- On "never" (16.9 s) flags d (`u`) and a (`x`) turn to dashed grey outlines, their poles still standing; the caption *unused declarations do no harm* by "harm" (18.6 s).

**S5.3: W: (b), line by line**
- Same five flags. Then:
  ```
  | | | (1) xu : δ → α                              (appl on a, d)
  | | | (2) xuu : α                                 (appl on 1, d)
  | | | (3) z(xuu) : β                              (appl on c, 2)
  | | (4) λv : γ. z(xuu) : γ → β                    (abst on 3)
  | (5) λu : δ. λv : γ. z(xuu) : δ → γ → β          (abst on 4)   ✓
  ```
- **Takeaway:** *Type checking is mechanical: each line follows from the shape of the term.*

*Voiceover (recorded, F16, 19.5 s; cues x 3.04 · z 8.72 · abs 10.88 · t 13.52):*
> For b, the same five flags. {x} x takes u twice: once to get a delta-to-alpha, then again to get an alpha. {z} z turns that into a beta. {abs} And the two lambdas close as before. {t} In plain words: type checking is mechanical. Each line follows from the shape of the term.

*Animation, slide S5-3 · W: (b), line by line*
- On "five" (1.5 s) the five flags stand up together.
- **The device: x's road used up one leg at a time.** x (3.04 s): x's badge `δ → δ → α` is drawn as a route of three legs, two `δ` legs then `α`. On "once" (4.8 s) u travels the first `δ` leg and it fades behind it: line (1) `xu : δ → α`. On "again" (7.1 s) u travels the second `δ` leg: line (2), and by "alpha" (7.8 s) only `α` is left, `xuu : α`.
- z (8.72 s): on "turns" (9.1 s) z's single leg `α → β` is used: line (3) `z(xuu) : β`. abs (10.88 s): on "close" (11.8 s) the v and u poles end, lines (4) and (5) write in, and ✓.
- t (13.52 s): the banner. On "mechanical" (15.7 s) the term `z(xuu)` draws as a small syntax tree beside the derivation; on "shape" (18.3 s) each derivation line slides across to sit beside its node, (3) at the root, (2) under it, (1) under that, and they fit node for node by "term" (18.9 s).

---

## S6. Build an inhabitant (~1.2 min) *[Ex. 2.11]*

**S6.1: Q: build an inhabitant** *(pause 6)*
- Card: in the empty context, find a term of each type:
  - (a) `(α → α → γ) → α → β → γ`
  - (b) `((α → γ) → α) → (α → γ) → β → γ`
- 4 s countdown ring.

*Voiceover (recorded, F17, 11.8 s; cues pause 7.04; silent pause 7.81–11.81 s):*
> Problem six. Find a term of each of these two types, with nothing in the context to start from. {pause} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: build an inhabitant*
- *Problem 6 of 9*. On "two" (3.4 s) the two types set in lilac, each with an empty term slot `? :` before it.
- **The device: a start pin with no roads out.** On "nothing" (4.6 s) the context shelf slides in empty, drawn as a blank sheet with a single start pin, *you start here*, and no roads leaving it (*illustration*). On "start" (5.8 s) a faint dashed circle pulses once round the pin: nothing to go on but the types themselves.
- pause (7.04 s): settle; the ring counts over the gap from 7.81 s. Nothing else moves.

**S6.2: W: (a), searching for γ**
- Each outer arrow of the goal becomes a flag: `x : α → α → γ`, `y : α`, `z : β`. What is left to make: `γ`.
- Only x ends in γ, and it needs two αs. y is an α: give it y, twice.
  ```
  | x : α → α → γ
  | | y : α
  | | | z : β
  | | | (1) xy : α → γ                (appl)
  | | | (2) xyy : γ                   (appl on 1)
  | | (3) λz : β. xyy : β → γ         (abst)
  | (4) λy : α. λz : β. xyy : α → β → γ          (abst)
  (5) λx : α → α → γ. λy : α. λz : β. xyy : (α → α → γ) → α → β → γ   (abst)
  ```
- Green box: **`λx : α → α → γ. λy : α. λz : β. xyy`**. z is never used, and that's fine.

*Voiceover (recorded, F18, 31.4 s; cues flags 1.76 · search 8.88 · lines 16.08 · close 20.88 · ans 25.92):*
> Start with a. {flags} Each arrow on the outside becomes a flag: x, y, and z. What's left to make is a gamma. {search} Only x can make a gamma, and it needs two alphas. y is an alpha, so give it y, twice. {lines} x y is alpha to gamma, and x y y is a gamma. {close} Close the flags for z and y. z is never used, and that's fine. {ans} So the answer is lambda x, lambda y, lambda z, x y y.

*Animation, slide S6-2 · W: (a), searching for γ*
- **The device: the goal type peeling.** flags (1.76 s): the goal `(α → α → γ) → α → β → γ` sits at the bottom. On "arrow" (2.1 s) its first outer arrow peels off the left like a strip of tape and drops upward into a flag; on "x" (4.8 s) the flag reads `x : α → α → γ`, on "y" (5.2 s) the next peel gives `y : α`, on "z" (5.8 s) `z : β`. On "gamma" (8.0 s) only `γ` is left, with an amber `?` pin: the destination.
- search (8.88 s): on "x" (9.4 s) among the three flags only x's type has `γ` at its end, and it lights amber; the others stay dim. On "two" (11.4 s) two empty α-shaped slots open after x; on "twice" (15.0 s) y flies into both.
- lines (16.08 s): on "gamma" (17.7 s) line (1) `xy : α → γ`; on "gamma" (20.0 s) line (2) `xyy : γ`, and the `?` pin turns green.
- close (20.88 s): on "z" (22.0 s) the z pole ends, then y's; on "never" (23.9 s) z's flag dims to a dashed outline.
- ans (25.92 s): on "answer" (26.2 s) the green box begins; on each "lambda" (27.0 s, 28.0 s, 29.0 s) one binder writes in, and on "x" (30.1 s) the body `xyy`.

**S6.3: W: (b), a chain of two**
- Flags `x : (α → γ) → α`, `y : α → γ`, `z : β`. Goal `γ`.
- Only y ends in γ: it needs an α. Only x ends in α: it needs an `α → γ`, and y is one.
  ```
  | | | (1) xy : α                     (appl)
  | | | (2) y(xy) : γ                  (appl on 1)
  ```
  then three (abst).
- Green box: **`λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)`**.
- **Takeaway:** *To make an atom, find what produces it, and work back to its inputs.*

*Voiceover (recorded, F19, 28.5 s; cues flags 1.44 · search 4.48 · lines 12.60 · close 17.04 · ans 18.32 · t 22.88):*
> Now b. {flags} Again three flags, and a gamma to make. {search} Only y gives a gamma, but it needs an alpha. Only x gives an alpha, and what x needs is exactly y. {lines} So x y is an alpha, and y of x y is the gamma. {close} Close the flags. {ans} The answer is y, applied to x of y, under three lambdas. {t} In plain words: to make an atom, find what produces it, and work back to its inputs.

*Animation, slide S6-3 · W: (b), a chain of two*
- flags (1.44 s): on "three" (1.9 s) the three flags drop in at once; on "gamma" (3.1 s) the destination pin `γ`.
- **The device: a route traced backwards from the destination, then driven forwards.** search (4.48 s): on "y" (4.9 s) a dashed line runs back from the `γ` pin along y's road to its start, a new pin `α`; on "alpha" (7.0 s) the `α` pin lights. On "x" (8.3 s) the dashed line runs back again, along x's road from `α` to its start, whose sign reads `α → γ`; on "exactly" (11.0 s) that start lands on the flag y itself and the dashed line closes on it: *y itself*.
- lines (12.6 s): now forwards. On "alpha" (13.9 s) a marker leaves y, drives x's road: line (1) `xy : α`; on "gamma" (16.2 s) it drives y's road into the destination: line (2) `y(xy) : γ`.
- close (17.04 s): the three poles end. ans (18.32 s): on "applied" (19.8 s) the green box `λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)`.
- t (22.88 s): the banner; on "back" (27.1 s) the dashed backward route redraws once from `γ` to y, in a single sweep.

---

## S7. Inhabit it with what you're given (~1.3 min) *[Ex. 2.13]*

**S7.1: Q: inhabit it with what you're given** *(pause 7)*
- Card: three types, each with a context to use:
  - (a) `(α → β) → α → γ` with `x : α → β → γ`
  - (b) `α → (α → β) → γ` with `x : α → β → α → γ`
  - (c) `(α → γ) → (β → α) → γ` with `x : (β → γ) → γ`
- 4 s countdown ring.

*Voiceover (recorded, F20, 11.7 s; cues pause 7.04; silent pause 7.71–11.70 s):*
> Problem seven. Now the context gives you an x to work with. Find a term of each type. {pause} Try it. `<gap 4>`

*Animation, slide S7-1 · Q: inhabit it with what you're given*
- *Problem 7 of 9*. Three rows, (a), (b), (c).
- **Callback to S6-1's start pin, now with a road.** On "gives" (2.6 s) each row gets its own small start pin, and from each pin one road draws out; on "x" (3.2 s) each road is labelled with its given x, `x : α → β → γ`, `x : α → β → α → γ`, `x : (β → γ) → γ`, in a slate tag.
- On "each" (5.8 s) the three goal types set in lilac at the right of their rows; on "type" (6.2 s) an empty term slot `? :` before each.
- pause (7.04 s): settle; the ring counts over the gap from 7.71 s. Nothing else moves.

**S7.2: W: (a) and (b)**
- (a) Flags `y : α → β`, `z : α`. Goal `γ`: only x makes it, from an α and a β. z is the α; `yz` is the β. Green box: **`λy : α → β. λz : α. xz(yz)`**. That's x used the way S would use it.
- (b) Flags `y : α`, `z : α → β`. Goal `γ`: x makes it from an α, a β and an α. Give it y, `zy`, y. Green box: **`λy : α. λz : α → β. xy(zy)y`**.

*Voiceover (recorded, F21, 28.6 s; cues a 1.68 · aa 11.92 · b 18.72 · bb 25.36):*
> Start with a. {a} The outer arrows give flags y and z. x makes the gamma from an alpha and a beta. z is the alpha, and y of z is the beta. {aa} So the answer is x z, applied to y z. That's x used the way S would use it. {b} In b, the flags are y and z again. x wants an alpha, a beta, and an alpha again. {bb} So give it y, then z of y, then y.

*Animation, slide S7-2 · W: (a) and (b)*
- **The device: x as a road junction, where its input roads merge into one road to γ** (*illustration*). a (1.68 s): on "flags" (3.1 s) flags `y : α → β` and `z : α` in the left column.
- On "alpha" (6.8 s) and "beta" (7.3 s) two roads, an `α` road and a `β` road, run into x's junction, with one road out to `γ`. On "z" (8.3 s) z drives the α road in; on "y" (9.9 s) a second z leaves through y's short road, coming out as a β, and drives the β road in. The γ road lights.
- aa (11.92 s): on "answer" (12.4 s) the green box `λy : α → β. λz : α. xz(yz)`. On "S" (17.0 s) a small thumbnail of S2-1's fork, `z` splitting to two places, sits beside it: the same pattern.
- b (18.72 s): right column, flags `y : α`, `z : α → β`. On "alpha" (22.8 s), "beta" (23.5 s), "alpha" (24.3 s) three roads run into x's junction in order. bb (25.36 s): on "y" (26.1 s) y drives the first, on "z" (26.9 s) `zy` drives the second, on "y" (28.2 s) y drives the third, and the green box `λy : α. λz : α → β. xy(zy)y` lands with it.

**S7.3: W: (c), build the function x needs**
- Flags `y : α → γ`, `z : β → α`. Goal `γ`: both x and y end in γ.
- Try y: it needs an α; only z makes an α, from a β, and there is no β. A dead end.
- Use x: it needs a `β → γ`, a function. Raise one more flag `u : β` inside: `zu : α`, `y(zu) : γ`, so `λu : β. y(zu) : β → γ`.
  ```
  | y : α → γ
  | | z : β → α
  | | | u : β
  | | | (1) zu : α                           (appl)
  | | | (2) y(zu) : γ                        (appl on 1)
  | | (3) λu : β. y(zu) : β → γ              (abst on 2)
  | | (4) x(λu : β. y(zu)) : γ               (appl on x, 3)
  then two (abst)
  ```
- Green box: **`λy : α → γ. λz : β → α. x(λu : β. y(zu))`**.
- **Takeaway:** *When the input you need is a function, build it with one more λ.*

*Voiceover (recorded, F22, 36.2 s; cues flags 1.36 · y 5.52 · x 13.44 · xl 25.20 · ans 28.24 · t 31.04):*
> Now c. {flags} Raise flags for y and z. The goal is a gamma. {y} y could make the gamma, but it needs an alpha. Only z makes an alpha, and z needs a beta, which we don't have. {x} So use x instead. x wants a function from beta to gamma, and we can build one: take a beta, u, turn it into an alpha with z, then into a gamma with y. {xl} Hand that function to x, and there's our gamma. {ans} Close the two flags, and that's the answer. {t} In plain words: when the input you need is a function, build it with one more lambda.

*Animation, slide S7-3 · W: (c), build the function x needs*
- flags (1.36 s): on "flags" (1.7 s) flags `y : α → γ` and `z : β → α`; on "gamma" (4.6 s) the destination pin `γ`.
- **The device: a dead end, then a detour built road by road** (*illustration*). y (5.52 s): on "y" (5.5 s) a route runs back from `γ` along y's road to `α`; on "alpha" (7.8 s) back along z's road to `β`; on "don't" (12.4 s) the `β` end has no road into it: a red barrier drops across it, and the whole route fades red ✗.
- x (13.44 s): on "instead" (14.3 s) a detour arrow swings from the barrier to x, whose road ends at `γ`; on "function" (16.1 s) x's input sign reads `β → γ`, a road that does not exist yet, drawn dashed. On "build" (18.4 s) the dashed road starts to be built: on "u" (20.2 s) a new blue flag `u : β` at its start; on "z" (22.3 s) the road is laid from `β` to `α` along z, line (1); on "y" (24.4 s) from `α` to `γ` along y, line (2). The dashed road is now solid: `λu : β. y(zu) : β → γ`.
- xl (25.2 s): on "Hand" (25.2 s) the finished road slides into x's input; on "gamma" (27.4 s) the destination pin turns green. ans (28.24 s): on "Close" (28.2 s) the y and z poles end; on "answer" (30.3 s) the green box `λy : α → γ. λz : β → α. x(λu : β. y(zu))`.
- t (31.04 s): the banner; on "lambda" (35.5 s) the `λu` in the answer box glows blue.

---

## S8. Thinning: two cases (~1.2 min) *[Ex. 2.15]*

**S8.1: Q: Thinning, two cases** *(pause 8)*
- Card: **Thinning.** *If `Γ′ ⊆ Γ″` and `Γ′ ⊢ M : σ`, then `Γ″ ⊢ M : σ`.* Plain reading: *adding declarations to a context never breaks a judgement.* (`Γ′ ⊆ Γ″`: every declaration in Γ′ is also in Γ″, in the same order; a subcontext.)
- *By induction on the derivation of `Γ′ ⊢ M : σ`. The (abst) case is done. Do the (var) and (appl) cases.*
- 4 s countdown ring.

*Voiceover (recorded, F23, 21.5 s; cues pause 16.80; silent pause 17.48–21.47 s):*
> Problem eight. Thinning says that if a term has a type in some context, it keeps that type in any bigger context. The proof goes by induction on the derivation, and the lambda case is done for you. Do the variable case, and the application case. {pause} Your turn. `<gap 4>`

*Animation, slide S8-1 · Q: Thinning, two cases*
- *Problem 8 of 9*. The statement sets in.
- On "keeps" (5.6 s) a short slate shelf `Γ′` with the judgement `M : σ` beside it; on "bigger" (7.0 s) the shelf extends to the right with two more tags, now `Γ″`, and `M : σ` stays where it was.
- **The device: three case cards dealt face-up, one turned over as done.** On "induction" (9.4 s) three cards deal out under the statement: grey *(var)*, amber *(appl)*, blue *(abst)*. On "done" (12.3 s) the (abst) card turns face-down with a small grey ✓, *done for you*. On "variable" (13.7 s) the (var) card gets an amber dashed outline, *to do*; on "application" (15.4 s) the (appl) card too.
- pause (16.8 s): settle; the ring counts over the gap from 17.48 s. Nothing else moves.

**S8.2: W: the (var) case**
- The last step was (var): `Γ′ ⊢ x : σ`, because `x : σ ∈ Γ′`.
- `Γ′ ⊆ Γ″`, so `x : σ ∈ Γ″` too. (var) again: `Γ″ ⊢ x : σ`. Green ✓.
- No premisses, so no induction hypothesis is needed.

*Voiceover (recorded, F24, 19.0 s; cues small 3.28 · big 7.20 · var 10.56):*
> Suppose the last step was the variable rule. {small} Then x, of type sigma, is in the small context. {big} Everything in the small context is in the big one too. {var} So the variable rule gives the same judgement in the big context. That rule has no premisses, so no induction hypothesis is needed.

*Animation, slide S8-2 · W: the (var) case*
- On "variable" (1.8 s) the (var) card from S8-1 turns up, large, on the left; the legend's *(var)* row glows.
- **The device: a folded map that unfolds** (*illustration*). small (3.28 s): the small context `Γ′` is a folded map sheet; on "sigma" (4.6 s) a pin `x : σ` sits on it; on "small" (5.8 s) the sheet's outline is labelled `Γ′`.
- big (7.2 s): on "Everything" (7.2 s) the sheet unfolds, panel by panel on CSS 3D hinges, into a larger map `Γ″`, new tags on the new panels; on "too" (9.8 s) the pin `x : σ` is still at the same place on the same panel.
- var (10.56 s): on "same" (12.2 s) the conclusion `Γ″ ⊢ x : σ` in a green box. On "premisses" (15.7 s) the space above the (var) card's bar is shown empty, dotted; on "needed" (18.3 s) the caption *no premisses, no induction hypothesis*.

**S8.3: W: the (appl) case**
- The last step was (appl): premisses `Γ′ ⊢ M : σ → τ` and `Γ′ ⊢ N : σ`, conclusion `Γ′ ⊢ MN : τ`.
- By the induction hypothesis, both premisses hold in Γ″: `Γ″ ⊢ M : σ → τ`, `Γ″ ⊢ N : σ`. (appl) there: `Γ″ ⊢ MN : τ`. Green ✓.
  ```
  Γ″ ⊢ M : σ → τ    Γ″ ⊢ N : σ
  ────────────────────────────── (appl)
          Γ″ ⊢ M N : τ
  ```
- The (abst) case extends both contexts by `x : ρ`. That is why the hypothesis has to hold for every bigger context.
- **Takeaway:** *The rules only look things up in the context, so extra declarations never get in the way.*

*Voiceover (recorded, F25, 28.8 s; cues ih 5.52 · appl 10.08 · abst 14.16 · t 21.92):*
> Now suppose the last step was the application rule. It had two premisses. {ih} By the induction hypothesis, both still hold in the big context. {appl} Apply the rule there, and you get the conclusion in the big context. {abst} The lambda case adds a declaration to both contexts. That's why the hypothesis has to hold for every bigger context. {t} In plain words: the rules only look things up in the context, so extra declarations never get in the way.

*Animation, slide S8-3 · W: the (appl) case*
- On "application" (2.0 s) the amber (appl) card turns up with its premisses `Γ′ ⊢ M : σ → τ`, `Γ′ ⊢ N : σ`; on "two" (4.0 s) the two premisses light.
- ih (5.52 s): on "hypothesis" (6.3 s) a green ✓ lands on each premiss and the legend's *induction* row glows; on "big" (8.7 s) each `Γ′` gains its second stroke and reads `Γ″`.
- appl (10.08 s): on "Apply" (10.1 s) the bar draws; on "conclusion" (12.0 s) `Γ″ ⊢ MN : τ` drops in, green box.
- abst (14.16 s): on "lambda" (14.3 s) a small blue (abst) card appears beside it, done; on "both" (16.3 s) the same tag `x : ρ` lands on the end of both shelves, `Γ′, x : ρ` and `Γ″, x : ρ`; on "every" (20.1 s) the caption *so the hypothesis must hold for every bigger context*.
- **`levels`, the video's only one: extra declarations out of the way.** t (21.92 s), with the banner: the `Γ″` shelf is shown full: the tags the premisses' derivations look up (all from `Γ′`), among several extra ones. On "look" (24.1 s) the input black point rises, and every tag the rules do not look up sinks into near-black, while the two looked-up tags and the derivation stay bright; on "extra" (26.4 s) the dark tags are still visibly there; on "way" (28.2 s) the levels ease back to normal by the end of the scene (about 4.5 s in all).

---

## S9. Uniqueness of Types (~1.4 min) *[Ex. 2.17]*

**S9.1: Q: Uniqueness of Types** *(pause 9)*
- Card: **Uniqueness of Types.** *If `Γ ⊢ M : σ` and `Γ ⊢ M : τ`, then `σ ≡ τ`.* Plain reading: *in a fixed context, a term has at most one type.*
- The tool to use, **Generation**:
  ```
  if Γ ⊢ x : σ,          then x : σ ∈ Γ
  if Γ ⊢ M N : τ,        then Γ ⊢ M : ρ → τ and Γ ⊢ N : ρ, for some ρ
  if Γ ⊢ λx : ρ. M : σ,  then σ ≡ ρ → τ, with Γ, x : ρ ⊢ M : τ, for some τ
  ```
- *Prove it by induction on the shape of M.* 4 s countdown ring.

*Voiceover (recorded, F26, 19.5 s; cues pause 14.88; silent pause 15.49–19.49 s):*
> Last one, problem nine. Prove that in a given context, a term can't have two different types. You can use the generation lemma: the shape of a term tells you which rule gave it its type, and what the premisses were. {pause} Try it. `<gap 4>`

*Animation, slide S9-1 · Q: Uniqueness of Types*
- *Problem 9 of 9*. On "two" (5.8 s) a term `M` with two lilac badges hanging off it, `σ` and `τ`; on "different" (5.9 s) a dashed `≡ ?` between them.
- **The device: term shapes as the symbols of a map legend.** On "generation" (8.1 s) the Generation box sets in; on "shape" (9.7 s) the three term shapes, `x`, `M N`, `λx : ρ. M`, appear on its left as three legend symbols, grey, amber, blue; on "rule" (11.4 s) each symbol draws a short line to its rule's name, (var), (appl), (abst): reading the symbol tells you what kind of place it is.
- On "premisses" (13.6 s) the right-hand side of each Generation line writes in.
- pause (14.88 s): settle; the ring counts over the gap from 15.49 s. Nothing else moves.

**S9.2: W: variables and applications**
- Go by the shape of M.
- **M is a variable x.** Generation: `x : σ ∈ Γ` and `x : τ ∈ Γ`. A context declares each variable only once, so the two are one declaration: `σ ≡ τ`. Green ✓.
- **M is an application PQ.** Generation, twice: `P : ρ₁ → σ` and `P : ρ₂ → τ`. The induction hypothesis on P gives `ρ₁ → σ ≡ ρ₂ → τ`. Equal arrows have equal outputs: `σ ≡ τ`. Green ✓.

*Voiceover (recorded, F27, 24.6 s; cues v 2.00 · v2 7.20 · a 12.20 · ih 16.88 · a2 20.64):*
> Go by the shape of M. {v} If M is a variable, generation says both types come from the context. {v2} But a context declares each variable only once, so they're the same type. {a} If M is an application, generation gives P two arrow types. {ih} By the induction hypothesis on P, they're the same arrow. {a2} So their outputs match, and those outputs are sigma and tau.

*Animation, slide S9-2 · W: variables and applications*
- On "shape" (0.6 s) the three legend symbols from S9-1 line up at the left; the grey `x` one lights.
- **The device: a gazetteer, the index of a map, with one entry per name.** v (2.0 s): on "variable" (2.9 s) the context `Γ` is drawn as a gazetteer page, names in alphabetical rows; on "context" (6.4 s) two look-ups leave `M`, one asking for `x : σ`, one for `x : τ`. v2 (7.2 s): on "once" (9.7 s) both arrive at the gazetteer's single entry for `x`, and their two labels slide into one; on "same" (11.0 s) `σ ≡ τ` ✓.
- a (12.2 s): the amber `M N` symbol lights; `M` is now `PQ`. On "arrow" (15.5 s) Generation hangs two arrow badges off `P`: `ρ₁ → σ` and `ρ₂ → τ`.
- ih (16.88 s): a green ✓ settles on `P` (the induction hypothesis) and the legend's *induction* row glows; on "same" (19.5 s) the two arrow badges slide together and become one. a2 (20.64 s): on "outputs" (21.1 s) their output halves light; on "sigma" (23.3 s) `σ` and on "tau" (24.1 s) `τ` meet: `σ ≡ τ` ✓.

**S9.3: W: abstractions**
- **M is `λx : ρ. P`.** Generation, twice: `σ ≡ ρ → σ′` with `Γ, x : ρ ⊢ P : σ′`, and `τ ≡ ρ → τ′` with `Γ, x : ρ ⊢ P : τ′`.
- The input type ρ is written in the term, so both types start with ρ. The induction hypothesis on P, in the context `Γ, x : ρ`, gives `σ′ ≡ τ′`. So:
  ```
  σ ≡ ρ → σ′ ≡ ρ → τ′ ≡ τ
  ```
  Green ✓. Caption: *the hypothesis is used in a bigger context, so it must hold for every context, not just Γ.*
- Contrast (one grey line): *without the annotations, `λx. x` has type `α → α`, `β → β`, ….*
- **Takeaway:** *Church-style terms carry their types with them, so the type is never in doubt.*

*Voiceover (recorded, F28, 39.0 s; cues g 3.52 · rho 10.00 · ih 15.88 · chain 24.16 · curry 27.52 · t 32.88):*
> Now the last case: M is a lambda. {g} Generation, used twice, gives two types for the body, both in the context extended with x. {rho} And the input type, rho, is written right there in the term, so both types start with rho. {ih} The induction hypothesis says the two body types agree. It's used in a bigger context, which is why it has to hold for every context. {chain} Same input, same output: the same type. {curry} Without the annotations, this would fail: the identity function would have many types. {t} In plain words: Church-style terms carry their types with them, so the type is never in doubt.

*Animation, slide S9-3 · W: abstractions*
- On "lambda" (2.5 s) the blue `λx : ρ. M` symbol lights and `M` is written `λx : ρ. P`. g (3.52 s): on "twice" (4.8 s) two Generation results set in side by side, `σ ≡ ρ → σ′` and `τ ≡ ρ → τ′`, each over its body judgement; on "extended" (8.4 s) both body judgements get the shelf tag `Γ, x : ρ`.
- rho (10.0 s): on "written" (12.1 s) the `ρ` inside the term `λx : ρ. P` lights; on "both" (13.8 s) two copies of it drop into the input halves of both arrow types.
- ih (15.88 s): on "agree" (18.6 s) `σ′ ≡ τ′`, with the induction ✓; on "every" (22.7 s) the caption *used in a bigger context, so it must hold for every context*. chain (24.16 s): on "Same" (24.2 s) the chain `σ ≡ ρ → σ′ ≡ ρ → τ′ ≡ τ` writes in, link by link; on "type" (26.6 s) green ✓.
- **`exposure`, the video's only one: the annotation washed out.** curry (27.52 s): a small copy, `λx : ρ. x`, in grey. On "annotations" (28.3 s) the exposure rises on it by several stops until the `: ρ` blows out to white and vanishes, leaving `λx. x`; the exposure comes back down within about 2 s. On "many" (31.6 s) badges fan out from the bare term, `α → α`, `β → β`, `γ → γ`, `…`.
- t (32.88 s): the banner; on "Church-style" (34.2 s) the annotated `λx : ρ. P` above gets a small lilac tag on its `ρ`, *carried with it*; on "doubt" (38.4 s) its single badge settles.

---

## S10. Outro (~0.2 min)

**S10.1: Nine answers**
- The nine green answer boxes: nine ticks.
- *If one tripped you up, go back to its four seconds and try again.*
- Title card: *Pause and Type*, with the countdown ring as its logo.

*Voiceover (recorded, F29, 9.1 s; cues back 1.68 · title 7.44):*
> That's all nine. {back} If one tripped you up, go back to its four seconds, and try it again before watching the answer. {title} Pause, and type.

*Animation, slide S10-1 · Nine answers*
- **Callback to S0-1's route.** The dotted trail and its nine waypoints return; on "nine" (0.7 s) each waypoint shows a tiny green answer box with ✓, all nine within half a second.
- back (1.68 s): on "back" (3.2 s) a marker walks back along the trail from waypoint 9 to waypoint 4 (any one; *for example*); on "four" (3.8 s) the waypoint's small ring lights amber, still.
- title (7.44 s): on "Pause" (7.4 s) the trail fades and the title card sets in, *Pause*, with the amber ring as its logo; on "type" (8.5 s) *and Type* completes the title. The card holds to the end of the scene.

---

## Appendix A: Facts and corrections

1. **Every typed answer type-checks.** A small Church-style λ→ checker (`scratchpad/ch2check.mjs`, at the time the video was made) checked the answers to P1 (b), (d), (e), P2 (K, S), P3 (a), P4 (c), P5 (a), (b), P6 (a), (b) and P7 (a), (b), (c), with the contexts shown. All 14 gave exactly the claimed type. Keep every formula exactly as in §0 *Pause beats*.
2. **The untypable cases are argued, not checked.** P1 (a), (c) and P3 (b) each come down to a type equal to a strictly larger type that contains it. On screen the argument stays "the type would have to contain itself".
3. **P1 is Curry-style.** The terms have no annotations, and the answer is any assignment that works. Show the most general one (fresh letters), not a special case.
4. **P4 (c) needs a context.** The term has free x and y. The context `x : α → β`, `y : β → γ` is a choice; any matching pair works. The voiceover says "give them matching types" and "Say x is …"; the screen labels the context *for example*.
5. **P4 (b)'s statement** is `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))`. On screen, keep the brackets as given, even though arrows group to the right.
6. **P5 (b)** may use the shortened flag form. P5 (a) is shown shortened too; the (var) lines' omission is said once, in S0.3.
7. **P8:** Thinning has `Γ′ ⊆ Γ″`, a subcontext (same order). Don't call it a subset.
8. **P9:** "induction on the construction of M". The abstraction case needs the hypothesis for the extended context, so the statement proved by induction is "for every Γ, σ, τ". Said in the caption of S9.3.
9. **Turnstile.** The extracted PDF text shows `⊣` where the printed page has `⊢`. Use `⊢` on screen.
10. **Illustrations.** Labelled on screen as *illustration* or *for example*: the route of S0-1 and S10-1, the road picture of S0-3 and S1-3, the regions and the scatter of points of S4-2, the start pins of S6-1 and S7-1, the roads, junctions, dead end and detour of S6-3, S7-2 and S7-3, the folded map of S8-2, the gazetteer of S9-2, the chosen context of S4-3, the waypoint chosen in S10-1. The types, terms and derivations on them are the problems' own.
11. **Recorded wording differs from the old outline's draft VO** in several places (F05 (a), F08, F13, F15, F21, F22, F24–F28). The recordings are what the slides follow; the content bullets above match them. In particular F21 says "That's x used the way S would use it" (the draft had "S applied to x, in disguise"): `λy. λz. xz(yz)` is `S x`, η-expanded, so the recorded line is right.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `narration/main/F*.txt` (`tools/tts.mjs` has no spoken-forms table; it only splices `<gap N>` and strips audio tags). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `α, β, γ, δ` | "alpha", "beta", "gamma", "delta" | throughout |
| `σ, τ, ρ` | "sigma", "tau", "rho" | F24, F27, F28 |
| `α → α → β` | "alpha to alpha to beta" | F05 |
| `γ → β`, `δ → α` | "gamma-to-beta", "delta-to-alpha" (hyphenated, as one unit) | F10, F16 |
| `(α → β) → α` | "alpha-to-beta, to alpha" (the comma marks the brackets) | F06 |
| `x(xy)`, `y(xz)`, `y(xy)` | "x of y", "y of x z", "y of x y" | F06, F13, F19 |
| `xz(yz)` | "x z, applied to y z" | F21 |
| `λx. λy. λz. xyy` | "lambda x, lambda y, lambda z, x y y" | F18 |
| λ→ | "lambda arrow" | F11, F13 |
| `g ∘ f` | "g after f" | F12 |
| `A ⇒ B`, ⇒-elim | "A implies B", "modus ponens" | F12 |
| (var), (appl), (abst) | "the variable rule", "the application rule", "the lambda case" | F24, F25, F23 |
| `Γ′`, `Γ″` | "the small context", "the big context" | F24, F25 |
| Generation | "the generation lemma", "generation" | F26, F27, F28 |
| Church-style | "Church-style" | F28 |
| premisses | "premisses" | F03, F25, F26 |
| the title | "Pause, and type." | F29 |

**Audio tags as recorded:** `[warm]` then a `[clear, steady voice]` reset in F01; no other tags. Pause cues: "Pause the video and try it." (F04), then "Your turn." and "Try it." alternating.

## Appendix C: Build plan

A Remotion project in `products/pause-and-type/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion` (`package.json`, Remotion config, `src/kit.tsx`, `chrome.tsx`, `fx.tsx`, `lib.tsx`, `Main.tsx`, `Root.tsx`, `timeline.mjs`, `tools/`), without its scenes. **Swap the palette** in `kit.tsx` for this video's: ground `#16181d`, panels `#20242c` / `#262b34`, hairline `#343a46`, ink `#ebe7e0`, dim `#8b919c`, grey `#c9ced6` (variables, (var), maths), amber `#ffbf5e` ((appl), the ring), blue `#6aa9ff` ((abst)), lilac `#b39dff` (types), slate `#9aa3b5` (context, question card), gold `#e8c35a` (logic), green `#5fd99a`, red `#ff6b6b`. Write a `motifs.tsx` for the recurring elements: type badges (atomic shapes, arrow badges, unknown `?ₙ` badges, the clip, the red snap), flags with poles, the legend (rows that glow), the problem frame (card → strip, green answer box, takeaway banner), and the countdown ring with tick and chime.
2. **Audio.** Copy `deck/audio/F01.mp3 … F29.mp3` unchanged into `video/public/audio/`. Reuse the deck's tick and chime from `deck/sfx/`.
3. **Timing.** Build `video/src/timing.json` from the 29 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F29`; scene length is the audio duration plus a 0.3 s tail, about 0.6 s from the end of one voice to the start of the next, no end holds. Each animation step is keyed by a cue name (`'pause'`, `'t'`, …) or by a recorded time key such as `'12.4s'`, which a helper resolves to the nearest word start in the scene's `words` (the quoted word in this outline is the check).
4. **Pauses.** Nine scenes have one 4.0 s gap: F04 at 13.09 s, F07 13.09, F09 13.40, F11 18.60, F14 9.09, F17 7.81, F20 7.71, F23 17.48, F26 15.49 (each `d` 3.997 s). The ring runs exactly over the gap; every other element in those scenes is frozen for its duration; the top-right corner holds only the ring.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `flannel` (S0-3), `halftone-linear-gradient` (S2-2), `hue` (S4-3), `levels` (S8-3), `exposure` (S9-3). **Parameters are unchecked.** A glance at the `.d.ts` files: `exposure` (`stops`, −5 to 5), `hue` (`degrees`), `levels` (`channel`, `blackPoint`, `whitePoint`, `gamma`, …), `flannel` (`amount`, `size`, `softness`, `baseColor`, `stripeColor`), `halftone-linear-gradient` (`firstStopDotSize`, `secondStopDotSize`, `firstStopPosition`, `secondStopPosition`, colour mode `solid` / `source`). `flannel` is a generated plaid: render it on its own layer, set its colours to lilac and slate, and mask it to the pole-by-line crossings. `hue` cannot colour the grey maths sheet; it rotates the λ→ blue to the logic gold (about −170°) and back. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted word; a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, top-right clear while the ring is up, no ½, no ⟹); then render to `out/pause-and-type.mp4` (1920×1080). Expected length about 12:17.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (storyboard, 2026-12-09).** All 29 scenes built in `video/src/scenes/s0.tsx … s10.tsx`; stills and review page in `storyboard/remotion/` (page runtime 12:33). Deviations from the plan above:
- **`flannel` (F03, 8.5–10 s):** the plaid is masked to the pole-by-line crossing patches, lilac `#b39dff` on slate `#5b6477`; the weft threads stop short of the derivation text so nothing is covered.
- **`halftone-linear-gradient` (F08, 35.3–39.3 s):** drawn as a dot screen (opacity 0.55) behind the term part of derivation line (6), with the dense stop sliding from `z` to `x`; dots are not masked to the glyphs. The `innermost` label points at the `z : α` flag.
- **`hue` (F13, from 21.2 s for 3.5 s):** the three readings are shown as abutting sheets forming one table; `hue` rotates the λ→ column towards gold (−171° at the peak) and back.
- **`levels` (F25, 24.1–28.7 s):** applied to the Γ″ shelf only (black point up to 0.5), so the extra declarations sink and `y : σ → τ`, `z : σ` stay bright on a separate layer.
- **`exposure` (F28, 28.3–30 s):** applied only to the ` : ρ` of `λx : ρ. x` (drawn on a faint blue tag so the wash-out shows), up to +5 stops before it fades and `λx. x` closes up.
- **Type size pass (coordinator review):** derivations and formulas raised to 28–30 px where there was room (F08, F12 logic at 26, F14, F15, F16, F18, F19, F21, F22, F26's Generation rows now two lines at 28, F10/F11/F13 text); derivation line numbers never below 22 px. F08 is relaid: K, its answer and S's answer in one row at the top, the S derivation full width beneath. F28's content moved down 40 px so the *carried with it* tag sits above `ρ`, clear of the `σ` chip.
- **Legend:** kept on every work scene as planned (its rows glow with the rule in use), except F08, where the full-width S derivation needs the space.
- **Simplified devices:** S3's tracing paper is an outlined overlay rather than a translucent sheet; F08 shows lines (4)–(6) of the S derivation, not line (6) alone; F18 omits line (5) in the progressive answer; F29's waypoint 4 lights with an amber ring round its marker, with the caption "its four seconds".

## Appendix D: Decisions

- **Title.** *Pause and Type*, as recorded ("Pause, and type.", F29).
- **The old outline's open decisions were settled by the recording:** nine problems (P4 not split), one 4 s pause per problem (after all parts are read), 4 s also for the two proofs, no written solutions doc.
- **Recorded lines that break a rule:** none found. The narration never says "the book", "chapter", "exercise", "section" or a lemma number; "the generation lemma" names a lemma by name only. Two lines point back inside the video ("Just like in problem one", F10; "the way S would use it", F21); both are kept and S7-2 shows the callback.
- **On screen versus the old reveal.js deck:**
  - **The plug test is gone.** The old Type Badges motif had sockets and plugs; plugs and sockets are another video's world in this series. Application is now shown as the argument's badge lining up under the input half, which is then used up (S0-2, S5-2), and as a road's legs driven one at a time (S5-3).
  - **The old Droste box** becomes the unknown badge seen at rising zoom levels (S1-2), with the red snap kept as a recurring element.
  - **The old goal-directed search panel** (shelf lighting, repeated in P6 and P7) is split into four different pictures: the goal peeling into flags (S6-2), a route traced backwards (S6-3), a road junction (S7-2), a dead end and a detour (S7-3).
  - **The old Rule Stamp** becomes case cards (S8-1, S8-2, S8-3), so no stamp is a main idea.
  - **The toolkit card** moved from the top-right corner to a legend in the bottom-right, so the top-right is free for the countdown ring and the work slides never crowd it.
  - **The old grey caption "Thinning says that's fine"** under P5 (a) pointed ahead to problem 8; it is now *unused declarations do no harm*, matching the recording.
  - **The three readings** are drawn as three sheets (S4-1), stacked and recoloured with `hue` (S4-3), rather than three columns with matching rows lighting.
- **Heavy-effect ledger.** This video's row (`exposure`, `flannel`, `halftoneLinearGradient`, `hue`, `levels`) is not yet in `REMOTION_GUIDE.md` §11; this brief allowed editing only this file. Add it when the guide is next updated.

## Appendix E: Coverage

| Frame | Slide | Old beat ids | Source |
|---|---|---|---|
| F01 | S0.1 | S0.1 | (template) |
| F02 | S0.2 | S0.2 | recap of Ch. 2 |
| F03 | S0.3 | S0.3 | recap of Ch. 2 |
| F04 | S1.1 | P1.Q | Ex. 2.1, pp. 66–68 |
| F05 | S1.2 | P1.W1 | Ex. 2.1 |
| F06 | S1.3 | P1.W2, P1.T | Ex. 2.1 |
| F07 | S2.1 | P2.Q | Ex. 2.3 |
| F08 | S2.2 | P2.W, P2.T | Ex. 2.3 |
| F09 | S3.1 | P3.Q | Ex. 2.5 |
| F10 | S3.2 | P3.W, P3.T | Ex. 2.5 |
| F11 | S4.1 | P4.Q | Ex. 2.7 |
| F12 | S4.2 | P4.W1 | Ex. 2.7 |
| F13 | S4.3 | P4.W2, P4.T | Ex. 2.7 |
| F14 | S5.1 | P5.Q | Ex. 2.9 |
| F15 | S5.2 | P5.W1 | Ex. 2.9 |
| F16 | S5.3 | P5.W2, P5.T | Ex. 2.9 |
| F17 | S6.1 | P6.Q | Ex. 2.11 |
| F18 | S6.2 | P6.W1 | Ex. 2.11 |
| F19 | S6.3 | P6.W2, P6.T | Ex. 2.11 |
| F20 | S7.1 | P7.Q | Ex. 2.13 |
| F21 | S7.2 | P7.W1 | Ex. 2.13 |
| F22 | S7.3 | P7.W2, P7.T | Ex. 2.13 |
| F23 | S8.1 | P8.Q | Ex. 2.15 |
| F24 | S8.2 | P8.W1 | Ex. 2.15 |
| F25 | S8.3 | P8.W2, P8.T | Ex. 2.15 |
| F26 | S9.1 | P9.Q | Ex. 2.17 |
| F27 | S9.2 | P9.W1 | Ex. 2.17 |
| F28 | S9.3 | P9.W2, P9.T | Ex. 2.17 |
| F29 | S10.1 | S10 | (outro) |

The exercises are on book pp. 66–68; the old outline did not split pages by exercise. The even exercises are not used.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (type badges with the unknown-badge snap, flags, the legend, the problem frame, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the video's route: a trail of nine waypoints opening into a four-stop itinerary | — |
| S0-2 | grouping brackets sliding in from opposite sides; a declaration walking from the shelf into the λ | — |
| S0-3 | the flag format as a weave, cloth only where a pole crosses a line; a house pinned on the inhabited type | `flannel` |
| S1-1 | blank map labels under every variable, filled with unknowns | — |
| S1-2 | x's unknown badge at rising zoom levels; self-similar when it must contain itself | — |
| S1-3 | a loop road `α → α` driven twice; the tally | — |
| S2-1 | arguments arriving as markers: K drops one, S's road forks | — |
| S2-2 | certainty spreading outward from the innermost variable as a dot-screen gradient | `halftone-linear-gradient` |
| S3-1 | a tracing-paper overlay: two editions differ in one letter | — |
| S3-2 | types lettered onto the term like place names | — |
| S4-1 | the card fanning into three map sheets of the same ground | — |
| S4-2 | a journey A → B → C whose two legs merge into one route `g ∘ f` | — |
| S4-3 | the three sheets stacked (callback S4-1), one picture recoloured | `hue` |
| S5-1 | a blank navigator's log unrolling under each judgement | — |
| S5-2 | the derived type growing leftward, snapping onto the claimed route | — |
| S5-3 | x's road used up one leg at a time; derivation lines fitting the term's tree | — |
| S6-1 | a start pin with no roads out | — |
| S6-2 | the goal type peeling into flags; the one flag ending in γ lights | — |
| S6-3 | a route traced backwards from the destination, then driven forwards | — |
| S7-1 | the start pin, now with one given road (callback S6-1) | — |
| S7-2 | x as a road junction, inputs merging into γ (thumbnail callback S2-1) | — |
| S7-3 | a dead end with a barrier, then a detour road built from β to γ | — |
| S8-1 | three case cards dealt, one turned over as done | — |
| S8-2 | a folded map unfolding, the pin staying put | — |
| S8-3 | extra declarations crushed into shadow, still there | `levels` |
| S9-1 | term shapes as legend symbols pointing to their rules | — |
| S9-2 | a gazetteer with one entry per name; two arrow badges merging | — |
| S9-3 | the annotation washed out to white; many types fanning out | `exposure` |
| S10-1 | the route of S0-1 retraced, nine ticks (callback S0-1) | — |
