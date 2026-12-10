# Only What Fits
### The simply typed lambda calculus: one arrow, three rules, and computations that always finish
*An explainer for Chapter 2, "Simply typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 33–68 (PDF pp. 62–97 of `material/nederpelt_geuvers__type_theory_and_formal_proof_an_introduction.pdf`; book page = PDF page − 29).*

A rendered video (Remotion, 1920×1080) of 42 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 42 files `F01.mp3` … `F42.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. Everything it needs is introduced on screen, including a ninety-second recap of the untyped calculus (S1). Nothing on screen says "as we saw" or names another video.
- **It never points at its source.** The screen and the voice never say "the book", "the chapter", "the authors", "the previous/next chapter", "Exercise 2.x" or "Figure 2.x". Section tags like *[§2.4, pp. 39–44]* are production notes only. Citations of *other* works the voice names (Church 1940, Tait 1967, Hindley, Pierce, …) are fine.
- **No people beyond what the recorded voice already names:** Church (and Church–Rosser), Curry, Bertrand Russell, Alonzo Church, Turing, Sanchis, Tait, Hindley, Milner, Pierce. Names the old outline put on screen but the voice never says (Plotkin, Schwichtenberg, Wand, Robinson, Gandy) are dropped from the screen (Appendix D). Anything drawn is an object, a token or a diagram, never a figure.
- **Forward references are dropped** on screen. The voice is fixed, so its two outward-looking lines stay as said (F20's "in richer systems", F29's "in richer type systems", F42's "That's where type theory goes next"); the screen shows no notation from richer systems and promises nothing (Appendix D).
- **Notation exactly as fixed below** (Notation on screen): `λx : σ. M`, `Γ ⊢ M : σ`, `→β`, `↠β`, `=β`, `≡`, the turnstile `⊢` (never `⊣`). Type variables are lilac italic and never confused with the `β` of `→β`.
- **The voiceover is fixed.** Same 42 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`badge (4.40 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "redex" (21.4 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after each clip, no end holds).
- **One pause-and-try beat** (S6.7, F26), with a short countdown ring of about 2.4 s. This video's recording has no `<gap 4>`: its pause is the recorded "[long pause] ..." (silence from about 6.4 s, the end of "try.", to `reveal` at 8.83 s). The ring runs only over that silence: it appears at ~6.4 s and is empty by `reveal` (8.83 s). While it runs, nothing else moves (Appendix D).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules, after *Sketches Are Cheap* and `REMOTION_GUIDE.md` §11:
  - Each animation shows the idea the narration is on at that moment: a badge clipping to a term, an argument seating in a socket, a declaration lifted off the shelf into a λ, a derivation growing, a type checked against a rule. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the type badge and its socket, the context shelf, the three cards and their rules, the Trouble Card, the countdown ring) and callbacks named as callbacks (the S0-1 crack in S2-4 and S9-2, the S1-1 diamond in S8-1 and S9-3, the S1-2 step counter in S9-2 and S10-2, the S3-2 patch panel in S10-3, the S0-2 gauge and label flip in S11-1).
  - Metaphors come from this video's world: **plugs, sockets and shipping crates** (adapters, patch cords, hot-swap bays, keyed connectors, a dock crane, crate labels, a cable reel, a container's data plate). Plain diagram motion (trees, terms rewriting, rules lighting) needs no world.
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11): no conveyor, no staircase, no lidded boxes (the crates here are open slatted crates, and the context shelf is an open rail of tags), no claim tickets, no *VERIFIED* stamp, no looping snake. Verdicts are a small ✓ or ✗ and a short caption, never a slide's main idea.
  - Restraint: one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lines`: ruled lines draw across the frame as the tree falls into a numbered list (S5-1);
    - `invert`: term finding drawn as the photographic negative of type checking, term and type trading places (S6-5);
    - `tint`: the same derivation washed gold, read as logic (S6-6);
    - `shadows-highlights`: the shadows lift off the context, and every dangling wire is seen to land on a declaration (S7-1);
    - `grayscale`: what β-reduction sees, the types drained out, while the paths still meet (S8-1);
    - `dot-grid`: the field of instances spreading out from one principal type (S10-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pull-backs). Effect parameters are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.14 lists these.
  - Mono rules: write fractions as `7/2`, never `½`; use `⇒` (never `⟹`). The top-right corner is kept clear while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:33 of recorded speech (1053.4 s over 42 frames), about **18:01** with ~0.65 s per scene for tails and gaps. 12 sections, 42 slides. |
| **Assumed audience** | Programmers who are comfortable with functions and have met type annotations in some language. No logic or formal-methods background, and no prior lambda calculus: S1 supplies it. |
| **Thesis** | The untyped lambda calculus lets a function swallow itself, lets computations run forever, and gives every function a fixed point. Attach a type to every variable and check one small rule per kind of term, and all three problems vanish: what remains always computes to an answer. The same rules turn out to be the rules of logical proof. The price is power: simple types cannot express most computable functions. |
| **One-line answer** | Types are built from type variables with one arrow, `σ → τ`. A judgement `Γ ⊢ M : σ` ("in context Γ, M has type σ") is derived by three rules: (var), (appl), (abst). Typed terms keep their type under β-reduction (**Subject Reduction**), and every reduction path ends (**Strong Normalisation**). |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover or on screen as captions):**
- **Simple type:** a type variable (`α`, `β`, `γ`, …) or an arrow type `σ → τ`. **T** is the set of all of them: `T = V | T → T`.
- **Statement** `M : σ`; **declaration** (a statement about a variable, `x : σ`); **context** Γ (a list of declarations with different variables); **judgement** `Γ ⊢ M : σ`.
- **Church-style (explicit)** typing writes the type at every binder: `λx : σ. M`. **Curry-style (implicit)** typing leaves the types out and works them out.
- **Typable / legal** term: one that has a type (in some context). **Inhabitant:** a term of a given type.
- **λ→:** "lambda arrow", the name of the system (on screen only; the voice says "simple types", "this system").
- **Premiss, conclusion:** the parts of a rule. (The voice says "premises"; the screen spells it *premisses*, as the source does.)
- **Flag notation:** each declaration written once as a flag whose pole runs beside the lines that may use it.
- **Well-typedness, type assignment, type checking, term finding:** the typing problems. **PAT:** propositions as types, proofs as terms.
- **Free Variables Lemma, Thinning, Condensing, Permutation, Generation Lemma, Subterm Lemma, Uniqueness of Types, Substitution Lemma, Subject Reduction, Church–Rosser, Strong Normalisation.**
- **Principal type:** the most general type, of which every other type of the term is an instance. **PCF:** a typed language with a fixed-point constant at every type. **Call-by-value / call-by-name.**

### Notation on screen
- **Standard notation, always with a plain-English caption the first time:** `λx : σ. M`, `Γ ⊢ M : σ`, `→β` (one step), `↠β` (any number of steps), `=β` (convertible), `≡` (syntactically the same), `FV(L)`, `dom(Γ)`, `M[x := N]`. The turnstile is `⊢`.
- **A clash of letters:** `α` and `β` are type variables *and* the names of renaming and computing. Said once (S2.1, F06) and kept visually distinct: type variables lilac and italic; the `β` in `→β` in its arrow-subscript form, never lilac.
- **Metavariables** `σ, τ, ρ` (types) and `M, N, L` (terms) are written as letters; in badges, `σ`, `τ`, `ρ` sit in a plain rounded plug. Only the atomic type variables get shapes (recurring element 1).
- **Arrows associate to the right, application to the left;** brackets are dropped where these conventions allow (S2.3).
- **Mono:** JetBrains Mono for terms and types. Fractions as `7/2` and `49/4`, never `½`; the logical arrow is `⇒`, never `⟹`. `x² + 1` keeps its superscript.
- **Never more than ~3 lines of formal definition on screen at once;** derivations show at most five lines; lists build one item at a time.

### Visual language
- **Canvas:** near-black ground `#16181d`, ink `#ebe7e0`, dim `#8b919c`, rule lines `#2c313b`, flat pastel shapes and rounded cards; Figtree for prose, JetBrains Mono for terms and types.
- **Colour code, fixed for the whole video (the deck's palette):**
  - **Paper white/grey** `#c9ced6`: ordinary maths (`x² + 1`, `3 + 5`, ℕ), **variables**, and the (var) rule.
  - **Blue** `#6aa9ff`: abstraction (the `λx : σ.` binder) and the (abst) rule.
  - **Amber** `#ffbf5e`: application, the (appl) rule, the redex underline, and the owed-match tag of S6-4.
  - **Lilac** `#b39dff`: **types**. Every type badge, every `: σ`, every arrow type.
  - **Slate** `#9aa3b5`: the **context** Γ, the shelf of declarations on the left of `⊢`.
  - **Gold** `#e8c35a`: logic (propositions, proofs, `⇒`) in S4-5, S6-6 and S6-7.
  - **Green** `#5fd99a`: legal, normal forms, the ✓.
  - **Red** `#ff6b6b`: a type mismatch, an untypable term, an infinite loop, the Trouble Card.
- **Binding wires:** each binder has its own pastel hue with thin arcs to its bound occurrences. Free variables dangle in grey, and in this video every dangling wire must land on a declaration on the shelf.
- **Motion rules:** one new idea per beat; terms and judgements morph in place, never cut; every rule is shown next to a worked instance.

### Recurring elements
1. **The type badge and its socket.** Every term can wear a small lilac badge with its type. An arrow badge `σ → τ` has a **socket** on its left edge shaped like `σ`; atomic type variables have shapes so a mismatch is visible at a glance: `α` circle, `β` triangle, `γ` square, `δ` diamond. Application is a **plug test**: the argument's badge slides into the socket; if it fits, it clicks and `τ` pops out; if not, it jams with a short red shake. The recorded voice leans on this ("N fits its input", "The plug won't fit", "an application must fit"). First as a domain socket in S1-3, as the adapter in S2-1, in full in S2-4.
2. **The context shelf.** A slate rail on the left of `⊢` holding declarations as tags (`y : α → β`). Free-variable wires run to their tags. (abst) takes a tag off the shelf and moves it into the λ, so the context shrinks. The voice says "off the shelf" (F15, F28). An open rail, never boxes. First in S3-3.
3. **The three cards and their rules.** Grey *variable* `x`, amber *application* `MN`, blue *abstraction* `λx. M`; in S4 each drops its rule card beneath it: (var), (appl), (abst). One rule per kind of term is the spine of the video. S1-1, S4-1, S4-2, S7-2, S7-4, S9-3, S11-1.
4. **The Trouble Card.** A red card at the top left listing the untyped calculus's three problems: *self-application*, *runs forever*, *a fixed point for everything*. Set up in S1-2; each line struck through by a theorem in S9-1, S9-2, S9-3; a smaller red tag, *too weak*, ties on in S10-1; shown small in S11-1.
5. **The countdown ring.** A ring in the top-right corner that empties over the recorded silence, about 2.4 s (6.4 s → 8.83 s), on the one pause beat only (S6-7). Nothing else is in the top-right corner while it is up.

### Running examples (all from the source unless marked; checked by hand)
- **Warm-up (intuition only):** `square` on ℕ takes 3 but not 7/2 ("three and a half"); `square` on ℚ takes both (`7/2` gives `49/4`).
- **The derivation hero:** `⊢ λy : α → β. λz : α. yz : (α → β) → α → β`, derived in the empty context.
  - Read logically, a proof of `(A ⇒ B) ⇒ A ⇒ B`.
  - Its broken twin `λy : α → β. λz : β. yz` jams at the plug: `z : β` doesn't fit socket `α`.
- **The checking example:** `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`.
  - Here `yx : β` and `λz : β. λu : γ. z : β → γ → β`.
  - It reduces to `λu : γ. yx`, which has the same type `γ → β`.
- **Curry-style example:** `(λzu. z)(yx)` with no annotations.
  - Constraints: `λzu. z : A → B`; `B ≡ C → D`; `z : A` and `z : D`, so `A ≡ D`; `y : E → F`, `x : E`; `yx : A` and `yx : F`, so `A ≡ F`.
  - Scheme: `x : E, y : E → A, z : A, u : C`; the whole term has type `C → A`.
  - Three instances:
    - `x : β, y : β → α, z : α, u : δ`, giving `δ → α`
    - `x : α → α, y : (α → α) → β, z : β, u : γ`, giving `γ → β`
    - `x : α, y : α → α → β, z : α → β, u : α → α`, giving `(α → α) → α → β`
- **Term finding:** `? : A → B → A` is solved by `λx : A. λy : B. x`. Read as a proof: "assume A, assume B, A still holds".
- **A familiar term, typed** (not in the source; checked): `v : α, z : α → β ⊢ (λx : α. (λy : α → β. yx)z)v : β`. Two redexes; the paths go through `(λy : α → β. yv)z` and `(λx : α. zx)v`, both `: β`, and both reach `zv : β`.
- **Untypable:** `xx` would need `σ → τ ≡ σ`; `Ω = (λx. xx)(λx. xx)` contains `xx`.
- **No fixed point:** any `F : σ → τ` with `σ ≢ τ`.
- **Church numerals:** `n = λf : α → α. λx : α. f(…(fx)…)` with n f's, all of type `(α → α) → α → α`.
- **PCF:** `Y_σ : (σ → σ) → σ` with `Y_σ f → f(Y_σ f)`.
- **Principal type:** `λx. x` gets `α → α`; `nat → nat`, `bool → bool`, `(β → γ) → β → γ` are instances (*for example*).

### Pause beat (~2.4 s countdown ring, over the recorded silence)
1. **S6.7, Pause and try** (F26). Find a term of type `(α → α → γ) → α → β → γ`, with nothing assumed. *(`λx : α → α → γ. λy : α. λz : β. xyy`. x needs two α's, so feed it y twice; z is never used. As logic: `(A ⇒ A ⇒ C) ⇒ A ⇒ B ⇒ C`: if two A's give you C, then from an A and a B you get C. Checked by hand: `y : α`, `xy : α → γ`, `xyy : γ`, and the three abstractions give the type.)*

---

## S0. Cold open (~0.8 min)

**S0.1: A function that won't take a type**
- `xx`: a function applied to itself. Try to give it a type.
- The first `x` is a function, so its badge reads `σ → τ`; the second `x` is its input, so its badge reads `σ`. It is the same `x`, so the two must be equal: `σ → τ ≡ σ`.
- That is a box that contains itself, forever. There is no such type.

*Voiceover (recorded, F01, 21.8 s; cues badge 4.40 · equal 12.52 · box 17.44 · crack 20.40):*
> [curious] Here's a function applied to itself. Try to give it a type. {badge} The first x is a function, from some sigma to some tau. The second x is its input, so it has type sigma. {equal} But it's the same x. So sigma-to-tau would have to equal sigma: {box} a box that contains itself, forever. {crack} There is no such type.

*Animation, slide S0-1 · A function that won't take a type*
- `xx` large in paper white, centred. On "Try" (2.8 s) an empty lilac badge outline hovers over it, looking for somewhere to clip.
- badge (4.40 s): on "first" (4.6 s) the badge clips to the first `x` and fills in, `σ → τ`, with a rounded socket on its left edge; on "second" (9.0 s) a second badge clips to the second `x`: `σ`.
- equal (12.52 s): on "same" (13.0 s) a grey bracket joins the two `x`'s from below, *the same x*; on "equal" (16.2 s) `σ → τ ≡ σ` types in under them.
- **The device: a crate that must contain itself.** box (17.44 s): on "box" (17.6 s) the `σ` badge opens into a slatted shipping crate stencilled `σ`; inside stands a crate stencilled `σ → τ`, whose `σ` end is again a crate. On "contains" (18.1 s) the camera pushes in through one crate, then the next, then the next, the same picture each time; on "forever" (19.4 s) it is still going, the bottom never reached.
- crack (20.40 s): the camera snaps back out; on "no" (20.8 s) the badge on `xx` splits along a red crack and falls away; on "type" (21.2 s) a small red caption, *no type*.

**S0.2: The promise**
- Some terms of the untyped calculus misbehave: one eats itself (`xx`), one never finishes (`Ω`), one gives every function a fixed point (`Y`).
- Give every variable a type and check three small rules, and all of them are filtered out. What gets through always computes to an answer.
- And every typed term turns out to be a proof: a type can be read as a theorem.

*Voiceover (recorded, F02, 24.9 s; cues sieve 9.68 · drop 15.20 · flip 18.32):*
> Here's the promise. Some terms misbehave: one eats itself, one never finishes, one gives every function a fixed point. {sieve} Give every variable a type, check three small rules, and all of them are filtered out. {drop} What gets through always computes to an answer. {flip} And, oddly, every typed term turns out to be a proof: a type can be read as a theorem.

*Animation, slide S0-2 · The promise*
- Open crates are set down on a dock, one per word: on "eats" (3.9 s) `xx`, red tag *eats itself*; on "never" (5.4 s) `Ω`, red tag *never finishes*; on "gives" (7.0 s) `Y`, red tag *a fixed point for everything*. Two plain crates beside them, `λx. x` and `λxy. x`, untagged.
- **The device: a loading gauge.** sieve (9.68 s): on "Give" (9.7 s) a lilac gauge frame lowers across the dock, its opening cut to the outline of a type badge; on "check" (11.6 s) its three crossbars light grey, amber and blue in turn, the last on "rules" (12.5 s).
- On "filtered" (14.2 s) the three red-tagged crates catch on the frame, tip and slide off the dock edge, gone by ~15 s.
- drop (15.20 s): on "through" (15.7 s) the two plain crates pass the gauge, each coming out with its binders annotated and a lilac badge clipped on: `λx : α. x : α → α` and `λx : A. λy : B. x : A → B → A`; on "answer" (17.4 s) a small green ✓ beside each.
- flip (18.32 s): the badge `A → B → A` lifts and enlarges; on "proof" (22.0 s) it turns over on a CSS 3D hinge, front *a type* in lilac, back *a theorem* in gold; on "theorem" (24.2 s) it settles gold side up.

---

## S1. The untyped calculus in ninety seconds (~1.0 min) *[recap, so the video stands alone; §2.1, pp. 33–34]*

**S1.1: Three ways to build, one way to compute**
- Three ways to build a term: a **variable** `x`, an **application** `MN`, an **abstraction** `λx. M`, "the function taking x to M".
- One rule to run it, **β-reduction**: `(λx. M)N →β M[x := N]`. Plug the input into every hole the variable left:
  ```
  (λx. x² + 1)(3)  →β  3² + 1  =  10
  ```
- Some terms can run in more than one order, but the paths meet again: an answer, if there is one, is unique (Church–Rosser).
  ```
  (λx. (λy. yx)z)v  →β  (λy. yv)z  →β  zv
  (λx. (λy. yx)z)v  →β  (λx. zx)v  →β  zv
  ```

*Voiceover (recorded, F03, 22.0 s; cues beta 9.44 · paths 14.76 · meet 17.28):*
> The lambda calculus has three ways to build a term: a variable, an application, and an abstraction, the function taking x to M. {beta} And one rule to run it: plug the input into every hole the variable left. {paths} Some terms can be run in more than one order, {meet} but the paths meet again: an answer, if there is one, is unique.

*Animation, slide S1-1 · Three ways to build, one way to compute*
- The three cards (recurring element 3) slide up from the bottom edge one at a time: grey *variable* `x` on "variable" (3.6 s), amber *application* `MN` on "application" (4.6 s), blue *abstraction* `λx. M` on "abstraction" (5.8 s). On "taking" (7.7 s) a thin blue wire runs from the binder `λx` to the `x` in `M`: *the function taking x to M*.
- **The device: the variable leaves a socket.** beta (9.44 s): `(λx. x² + 1)(3)` below the cards. On "plug" (11.2 s) the binder `λx.` lifts away and the `x` in the body empties into a small socket outline; on "input" (11.6 s) the `3` slides across, and on "hole" (12.8 s) it seats in the socket with a click: `3² + 1`; on "left" (13.7 s) it settles to `10`.
- paths (14.76 s): `(λx. (λy. yx)z)v` with its two redexes underlined amber. On "order" (16.6 s) it forks down two diagonals, `(λy. yv)z` on the left, `(λx. zx)v` on the right.
- meet (17.28 s): on "meet" (18.1 s) both diagonals close on one `zv` at the bottom: a diamond. On "unique" (21.3 s) the caption *outcomes, when they exist, are unique (Church–Rosser)*.

**S1.2: Too liberal**
- The language is tiny and can compute anything a computer can. But it is too liberal.
- Nothing stops `xx`. `Ω = (λx. xx)(λx. xx)` reduces to itself, forever. And every term L has a fixed point, an M with `LM =β M`, even when L is "add one".
- Three troubles, and one cure. They go on the **Trouble Card**.

*Voiceover (recorded, F04, 18.3 s; cues omega 8.56 · fix 11.20 · card 16.00):*
> This language is tiny, and it can compute anything a computer can. But it's too liberal. It lets a function eat itself. {omega} It lets calculations run forever. {fix} And it gives every function a fixed point, even "add one". {card} Three troubles, and one cure.

*Animation, slide S1-2 · Too liberal*
- The three cards shrink to the lower left. On "liberal" (5.5 s) an empty red card, the Trouble Card (recurring element 4), slides in at the top left.
- **The device: an extension lead plugged into itself.** On "eat" (7.4 s) `xx` is drawn as a short lead whose plug end curls round toward its own socket end; it seats on "itself" (7.6 s) with a small red spark, *self-application*.
- omega (8.56 s): `Ω = (λx. xx)(λx. xx)`. On "calculations" (9.1 s) one β-step runs, the argument copying into both holes, and the result is the same term; a step counter beside it starts on "forever" (10.2 s) and rolls 1, 2, 3, 4 … faster and faster, the term never changing.
- fix (11.20 s): `LM =β M`. On "every" (12.0 s) `L` cycles through a few terms; on "add" (14.6 s) it stops on *add one*, and an `M` with `LM =β M` still appears beside it, an amber `=β` between.
- card (16.00 s): on "Three" (16.0 s) the three pictures shrink to one-line items and fly onto the Trouble Card, *self-application*, *runs forever*, *a fixed point for everything*; on "cure" (17.6 s) an empty lilac badge outline appears beside the card.

**S1.3: A function has a domain**
- In mathematics a function comes with a domain: the things it is allowed to take.
- `square` on the natural numbers takes 3 and refuses 7/2 ("three and a half"). `square` on the rationals takes both. Same rule, different function.
- That is the missing ingredient. Let's add it.

*Voiceover (recorded, F05, 17.9 s; cues bounce 8.16 · rational 10.40 · missing 15.28):*
> In mathematics, a function comes with a domain: the things it's allowed to take. Square on the natural numbers takes three, {bounce} and refuses three and a half. {rational} Square on the rationals takes both. Same rule, different function. {missing} That's the missing ingredient. Let's add it.

*Animation, slide S1-3 · A function has a domain*
- **The device: a function with a socket for its domain** (the first appearance of recurring element 1's socket). A card `square`, rule `x ↦ x²`, with an input socket on its left edge, labelled *ℕ*. On "domain" (2.3 s) the socket glows; on "allowed" (4.2 s) the caption *domain: what it may take*.
- On "takes" (7.3 s) a plug `3` seats in the socket and `9` comes out on the right.
- bounce (8.16 s): on "refuses" (8.4 s) a plug `7/2`, its prongs a different shape, pushes at the ℕ socket and bounces back on a spring; caption *three and a half*.
- rational (10.40 s): a second card, `square` on *ℚ*, slides in below with a wider socket; on "both" (12.0 s) `3` gives `9` and `7/2` gives `49/4`. On "Same" (13.0 s) the two rules `x ↦ x²` light together; on "different" (14.0 s) the two sockets light in two different colours, *different function*.
- missing (15.28 s): on "ingredient" (16.1 s) the ℕ socket unscrews from its card and floats up, labelled *domain*; on "add" (17.4 s) it drifts to the top edge and waits.

---

## S2. Simple types (~1.8 min) *[§2.2, pp. 34–36]*

**S2.1: One arrow**
- Types start with type variables: `α`, `β`, `γ`, … Then exactly one way to build more: if σ and τ are types, so is `σ → τ`, the type of functions from one to the other. That's all: `T = V | T → T`.
- Examples: `γ`, `β → γ`, `(γ → α) → (α → (β → γ))`, nested as deep as you like.
- A warning: these `α` and `β` are types. They have nothing to do with renaming (`=α`) or β-reduction (`→β`).

*Voiceover (recorded, F06, 28.2 s; cues grammar 15.04 · examples 16.08 · aside 21.04):*
> Types start with type variables: alpha, beta, gamma, and so on. Then there's exactly one way to build more: if sigma and tau are types, so is sigma arrow tau, the type of functions from one to the other. {grammar} That's all. {examples} Gamma, beta to gamma, and so on, nested as deep as you like. {aside} One quick warning: these alphas and betas are types. They have nothing to do with renaming, or with beta-reduction.

*Animation, slide S2-1 · One arrow*
- On "alpha" (2.6 s), "beta" (3.0 s) and "gamma" (3.8 s) the letters drop in, lilac italic, each with its shape: `α` a circle, `β` a triangle, `γ` a square. A card: *a type variable is a type*.
- **The device: an arrow type is an adapter.** On "arrow" (11.4 s) two plugs, `σ` and `τ`, join into one adapter: a `σ`-shaped socket on its left face, a `τ`-shaped plug on its right, a lilac arrow along its body, `σ → τ`. On "functions" (13.0 s) the caption *takes a σ, gives a τ*. A second card: *if σ and τ are types, so is σ → τ*.
- grammar (15.04 s): the two cards slide together and press into one line, `T = V | T → T`.
- examples (16.08 s): on "Gamma" (16.1 s) a lone square `γ`; on "beta" (16.8 s) an adapter `β → γ`; on "nested" (18.8 s) adapters plug into adapters to build `(γ → α) → (α → (β → γ))`, the last one seating on "like" (19.8 s).
- aside (21.04 s): on "alphas" (22.7 s) every `α` and `β` on screen pulses, *types*; on "renaming" (26.1 s) a small grey `=α` appears and is struck through; on "beta-reduction" (27.4 s) a grey `→β` appears and is struck through: *not these*.

**S2.2: What types mean**
- Type variables stand for basic types, like `nat` for the natural numbers, or `list`.
- An arrow type is a type of functions: `nat → real` is every function from naturals to reals. An arrow type can take a function as its input: `(nat → int) → (int → nat)`.
- Sets and types are kept apart: ℕ, the set of natural numbers, belongs to mathematics; `nat` is how a program represents it.

*Voiceover (recorded, F07, 24.2 s; cues arrow 6.24 · sets 16.84):*
> Type variables stand for basic types, like nat for natural numbers, or list. {arrow} An arrow type is a type of functions: nat to real is every function from naturals to reals. And an arrow type can take a function as its input. {sets} One distinction to keep: the set of natural numbers belongs to mathematics; nat is how a program represents it.

*Animation, slide S2-2 · What types mean*
- **The device: stencils on blank crates.** Two blank crates, marked only `α` and `β`. On "nat" (3.1 s) a stencil plate presses onto the first and lifts away leaving `nat`; on "list" (5.2 s) the same onto the second: `list`. Caption *for example*.
- arrow (6.24 s): on "nat" (9.0 s) and "real" (9.5 s) an adapter `nat → real` forms; on "every" (10.3 s) a fan of small function cards spreads behind it (`x ↦ x/2`, `x ↦ x + 0.5`, `x ↦ 0`, …, *for example*): *all functions from naturals to reals*.
- On "function" (14.5 s) a second adapter, `(nat → int) → (int → nat)`, whose input socket is itself adapter-shaped; on "input" (15.4 s) a small `nat → int` adapter plugs into it.
- sets (16.84 s): the screen splits along a dashed line. On "set" (18.6 s), on the left in paper grey, `ℕ = {0, 1, 2, …}` as dots on a line that runs off the edge; on "mathematics" (21.1 s) the caption *mathematics*. On "nat" (22.2 s), on the right, a lilac crate `nat` holding a binary word, `101` *for example*; on "represents" (23.8 s) the caption *how a program represents it*. The dashed line stays between them.

**S2.3: The two bracket rules match**
- Arrows group to the right: `α₁ → α₂ → α₃` means `α₁ → (α₂ → α₃)`. Application groups to the left: `fxy` means `(fx)y`.
- They are made for each other. If `f : ρ → σ → τ`, `x : ρ`, `y : σ`, then `fx : σ → τ` and `fxy : τ`.
- Each argument peels off one arrow, so both conventions can drop their brackets.

*Voiceover (recorded, F08, 20.2 s; cues app 4.04 · fit 6.40 · peel 17.76):*
> Two conventions save brackets. Arrows group to the right, {app} and application groups to the left. {fit} They're made for each other. If f takes a rho, then a sigma, and gives a tau, then f x has type sigma to tau, and f x y has type tau. {peel} Each argument peels off one arrow.

*Animation, slide S2-3 · The two bracket rules match*
- `α₁ → α₂ → α₃`; on "right" (3.4 s) its hidden brackets fade in, hugging the right: `α₁ → (α₂ → α₃)`.
- app (4.04 s): `fxy`; on "left" (5.6 s) its brackets fade in, hugging the left: `(fx)y`.
- **The device: the two bracket shapes are the two halves of one connector.** fit (6.40 s): the bracket outlines lift off as solid shapes, one stepped to the right, one stepped to the left; on "made" (6.8 s) they slide toward each other, and on "other" (7.3 s) they interlock like a plug in its socket.
- On "f" (8.5 s) `f` with the badge `ρ → σ → τ` and two sockets on its left, ρ then σ. On "x" (12.8 s) `x : ρ` plugs into the first, and the badge becomes `σ → τ`; on "y" (15.8 s) `y : σ` plugs into the next, and the badge becomes `τ`.
- peel (17.76 s): on "peels" (18.6 s) the two used sockets, each with its arrow, peel away from the badge like strips of tape and curl off; on "arrow" (19.6 s) the caption *one argument, one arrow*.

**S2.4: Typing by common sense**
- `M : σ`, "M has type σ". Each variable gets exactly one type.
- **Application:** `MN` makes sense only if M is a function and N fits its input; then MN has the output type. If `M : σ → τ` and `N : σ`, then `MN : τ`.
- **Abstraction:** `λx. M` maps x's type to M's type: if `x : σ` and `M : τ`, then `λx. M : σ → τ`. The identity `λx. x : σ → σ`.
- `xx` would need `σ → τ ≡ σ`: no type at all. A term that has some type is **typable**.

*Voiceover (recorded, F09, 36.7 s; cues appl 7.44 · abst 17.76 · selfapp 26.96 · typable 33.60):*
> Write M colon sigma for "M has type sigma". Each variable gets exactly one type. {appl} Now, common sense. An application M N makes sense only if M is a function and N fits its input: then the result has the output type. {abst} An abstraction, lambda x M, maps x's type to M's type. The identity function, for instance, has type sigma to sigma. {selfapp} And x applied to itself? It would need sigma-to-tau to equal sigma. No type at all. {typable} A term that does have some type is called typable.

*Animation, slide S2-4 · Typing by common sense*
- `M : σ` types in; on "colon" (0.8 s) the colon becomes a clip and `σ` hangs from `M` as a lilac badge, *M has type σ*. On "Each" (4.4 s) `x`, `y`, `z` each take one badge; on "exactly" (5.5 s) the clips lock.
- appl (7.44 s), the plug test in full for the first time (recurring element 1): `M` with badge `σ → τ`, its socket on the left; `N` with badge `σ`. On "function" (12.7 s) M's socket glows; on "fits" (14.0 s) N's badge slides in and clicks; on "output" (16.5 s) `τ` pops out and clips to `MN`.
- **The device: abstraction fuses two badges.** abst (17.76 s): `λx. M`. On "x's" (20.8 s) x's badge `σ` lifts off; on "M's" (21.8 s) M's badge `τ` lifts off; the two slide together and fuse with an arrow between them, `σ → τ`, and clip to the λ. On "identity" (23.0 s) `λx. x`: the same fusion gives `σ → σ`, done by "sigma" (26.2 s).
- selfapp (26.96 s): on "itself" (28.2 s) `xx`; on "equal" (31.0 s) `σ → τ ≡ σ`; on "No" (32.2 s) the badge cracks red (a small callback to S0-1's crack).
- typable (33.60 s): on "typable" (35.9 s) `λx. x` gets a green caption, *typable: M : σ for some σ*.

---

## S3. Who writes the types? Church vs Curry (~1.1 min) *[§2.3, pp. 36–38]*

**S3.1: Who writes the types?**
- **Church-style (explicit):** every bound variable gets its type where it is introduced, `λx : σ. M`.
- **Curry-style (implicit):** no types are written at all; you work out whether some types would fit.

*Voiceover (recorded, F10, 12.6 s; cues curry 7.36):*
> Who writes the types down? In Church's style, every bound variable gets its type right where it's introduced. {curry} In Curry's style, you write no types at all, and work out whether some types would fit.

*Animation, slide S3-1 · Who writes the types?*
- A split screen: *Church-style (explicit)* on the left, *Curry-style (implicit)* on the right, the same `λx. M` in each half.
- **The device: a spray stencil versus a blank tag.** On "Church's" (2.2 s) a lilac stencil plate lowers onto the left binder; on "type" (5.0 s) it lifts, and `: σ` is painted in: `λx : σ. M`; on "introduced" (6.2 s) a thin wire from the binder to the `x` in `M`.
- curry (7.36 s): on "Curry's" (7.5 s) the right half lights; on "no" (9.0 s) a blank tag hangs from its binder, nothing painted on it.
- On "whether" (10.9 s) a `?` writes itself on the blank tag; on "fit" (12.0 s) it blinks once: *find some that fit*.

**S3.2: Curry-style: solving for types**
- Take `(λzu. z)(yx)`, with no types at all.
- It is an application, so the left part is a function, `λzu. z : A → B`. B must be a function type `C → D`, and z's type must match what it returns: `z : A` and `z : D`, so `A ≡ D`.
- Then y and x pick up constraints too, `y : E → F`, `x : E`, and `yx : A`, `yx : F`, so `A ≡ F`.
- What is left is a general scheme: `x : E, y : E → A, z : A, u : C`, and the term has type `C → A`. Fill it in however you like, and the term has a type: in fact, many.
  ```
  x : β,      y : β → α,          z : α,      u : δ        ⇒  δ → α
  x : α → α,  y : (α → α) → β,    z : β,      u : γ        ⇒  γ → β
  x : α,      y : α → α → β,      z : α → β,  u : α → α    ⇒  (α → α) → α → β
  ```

*Voiceover (recorded, F11, 27.7 s; cues left 4.20 · right 15.12 · scheme 20.40 · fill 22.64):*
> Curry style. Take this term, with no types at all. {left} It's an application, so the left part is a function, from some A to some B. B must itself be a function type, and z's type must match what it returns. {right} Then y and x pick up constraints too, and two of them force types to be equal. {scheme} What's left is a general scheme. {fill} Fill it in however you like, and the term has a type: in fact, many different ones.

*Animation, slide S3-2 · Curry-style: solving for types*
- `(λzu. z)(yx)`, every variable with a blank badge. Beside it, a patch panel: a row of empty lettered jacks.
- left (4.20 s): on "function" (6.6 s) the left part `λzu. z` gets the badge `A → B`, and jacks `A` and `B` light on the panel. On "B" (9.8 s) `B ≡ C → D`, jacks `C` and `D`. On "z's" (12.3 s) `z` gets `A` at its binder and `D` where it is returned.
- **The device: each equation is a patch cord.** On "match" (13.4 s) a lilac cord plugs jack `A` into jack `D`, and both jacks take one colour: `A ≡ D`.
- right (15.12 s): on "y" (15.4 s) `y : E → F`; on "x" (15.9 s) `x : E`; jacks `E` and `F`. On "equal" (19.6 s) a second cord, `A` to `F`: `A ≡ F`.
- scheme (20.40 s): on "scheme" (21.7 s) the patched jacks collapse to their survivors and the badges read the scheme, whole term `C → A`. fill (22.64 s): on "however" (23.1 s) the free letters `A`, `C`, `E` turn into dials; the three fillings click in one after another, the second on "many" (26.5 s), the third on "ones" (27.2 s).

**S3.3: Church-style: contexts and judgements**
- The same term with types written in: `(λz : β. λu : γ. z)(yx)`. The bound z and u carry their types at their λ's.
- The free x and y get theirs from a **context**, a list of declarations: `x : α → α, y : (α → α) → β`.
- Together, a **judgement**: `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`. Read: in this context, this term has this type.
- In mathematics and logic types are usually fixed in advance, so from here on the types are written down (Church-style).

*Voiceover (recorded, F12, 23.2 s; cues context 4.88 · judgement 10.72 · read 13.44):*
> Church style: the bound variables carry their types at their lambdas. {context} The free ones, x and y, get theirs from a context: a list of declarations. {judgement} Put it all together and you get a judgement: {read} in this context, this term has this type. In mathematics and logic, types are usually fixed in advance, so from here on we'll write them down.

*Animation, slide S3-3 · Church-style: contexts and judgements*
- The same term, now `(λz : β. λu : γ. z)(yx)`. On "carry" (2.5 s) the `β` and `γ` at the binders light lilac.
- context (4.88 s): on "free" (5.0 s) `x` and `y` light grey with dangling wires; on "context" (7.8 s) the context shelf (recurring element 2) slides in on the left with two tags, `x : α → α` and `y : (α → α) → β`, and on "declarations" (9.3 s) each wire lands on its tag.
- **The device: a three-field waybill.** judgement (10.72 s): on "together" (11.2 s) the shelf, the term and a lilac badge `γ → β` slide into one strip, `⊢` between shelf and term and `:` before the type, printed like a shipping label; on "judgement" (12.4 s) the label's border closes round all three.
- read (13.44 s): the three fields get captions, *in this context* on "context" (13.8 s), *this term* on "term" (15.0 s), *has this type* on "type" (15.9 s).
- On "advance" (20.1 s) a small tab on the label reads *Church-style from here on*; on "down" (22.6 s) the label settles as the header of everything that follows.

---

## S4. Three rules (~2.5 min) *[§2.4, pp. 39–44]*

**S4.1: The vocabulary**
- Terms now carry a type on every λ: pre-typed terms `ΛT = V | (ΛT ΛT) | (λV : T. ΛT)`.
- A **statement** says a term has a type (`yz : β`). A **declaration** is a statement about a variable (`z : α`). A **context** is a list of declarations, each about a different variable. A **judgement** puts a context in front of a statement.
- The context can even be empty: `⊢ M : σ`.

*Voiceover (recorded, F13, 21.5 s; cues statement 5.04 · declaration 7.76 · context 11.12 · judgement 15.92):*
> Some vocabulary. Terms now carry a type on every lambda. {statement} A statement says a term has a type. {declaration} A declaration is a statement about a variable. {context} A context is a list of declarations, each about a different variable. {judgement} And a judgement puts a context in front of a statement. The context can even be empty.

*Animation, slide S4-1 · The vocabulary*
- On "Terms" (1.8 s) the three cards return with a line under them, `ΛT = V | (ΛT ΛT) | (λV : T. ΛT)`; on "lambda" (4.0 s) the `: T` slot on the blue card glows lilac, the only change.
- **The device: a pull-back through four frames.** statement (5.04 s): close on `yz : β`, framed, *statement*.
- declaration (7.76 s): on "variable" (10.0 s) a smaller frame beside it, `z : α`, *declaration: a statement about a variable*.
- context (11.12 s): the camera pulls back; `z : α` joins `y : α → β` on the shelf, framed *context*; on "different" (14.5 s) the two variables `y` and `z` blink in turn, *each variable once*.
- judgement (15.92 s): the camera pulls back again; on "front" (18.0 s) `⊢` slides in between shelf and statement, outer frame *judgement*. On "empty" (20.8 s) the tags slide off, leaving an empty shelf before `⊢ M : σ`.

**S4.2: Three rules**
- A rule has premisses above a line and a conclusion below: if everything above holds, you may conclude what is below.
- **(var):** a variable has whatever type the context says. **(appl):** if M is a function from σ to τ and N has type σ, then MN has type τ. **(abst):** if M has type τ when x has type σ, then `λx : σ. M` is a function from σ to τ.
  ```
  (var)    Γ ⊢ x : σ                      if x : σ is in Γ

           Γ ⊢ M : σ → τ    Γ ⊢ N : σ
  (appl)   ─────────────────────────
                  Γ ⊢ MN : τ

             Γ, x : σ ⊢ M : τ
  (abst)   ─────────────────────────
           Γ ⊢ λx : σ. M : σ → τ
  ```
- Above the line x is free, so the context must say what it is; below, x is bound and the λ carries its type. One rule for each way of building a term.

*Voiceover (recorded, F14, 46.6 s; cues var 10.40 · appl 15.44 · abst 24.24 · one 44.16):*
> A rule has premises above a line and a conclusion below: if everything above holds, you may conclude what's below. There are three rules. {var} The variable rule: a variable has whatever type the context says. {appl} The application rule: if M is a function from sigma to tau, and N has type sigma, then M N has type tau. {abst} And the abstraction rule: if M has type tau when x has type sigma, then lambda x of type sigma, M, is a function from sigma to tau. Above the line, x is free, so the context must say what it is. Below, x is bound, and the lambda carries its type. {one} One rule for each way of building a term.

*Animation, slide S4-2 · Three rules*
- **The device: the rule's bar is a hatch.** A template, two empty slots above a bar and one below. On "premises" (0.9 s) the upper slots outline; on "conclusion" (2.6 s) the lower. On "everything" (4.6 s) the upper slots fill with grey placeholder cards, on "holds" (5.4 s) they turn green, and on "conclude" (6.5 s) the bar swings open like a hatch, a card drops through into the lower slot, and the hatch shuts.
- var (10.40 s): the three cards (recurring element 3) along the top; on "variable" (10.6 s) the grey card drops its rule card, (var), a hatch with nothing above it; on "context" (14.0 s) a tag `x : σ` on the shelf copies itself down into the conclusion.
- appl (15.44 s): on "application" (15.8 s) the amber card drops (appl). On "function" (18.0 s) the first premiss fills, `Γ ⊢ M : σ → τ`; on "N" (20.1 s) the second, `Γ ⊢ N : σ`; on "then" (21.8 s) the hatch opens and `Γ ⊢ MN : τ` drops through; on "tau" (23.3 s) the plug test flashes once in miniature.
- abst (24.24 s): on "abstraction" (24.7 s) the blue card drops (abst); its premiss `Γ, x : σ ⊢ M : τ` fills on "when" (27.8 s); the hatch opens on "then" (29.8 s); the conclusion `Γ ⊢ λx : σ. M : σ → τ` lands on "function" (32.8 s). On "free" (36.8 s) the `x` above glows grey with a wire to the shelf; on "bound" (41.4 s) the `x` below takes a blue wire to its `λx`; on "carries" (42.6 s) the `: σ` at the λ glows.
- one (44.16 s): on "each" (45.0 s) each card and its rule light together, grey, amber, blue; the caption *one rule for each way of building a term* by "building" (45.7 s).

**S4.3: (abst) moves a declaration**
- The abstraction rule in action. Above the line, z is free in `yz`, so the context has to say what it is: `y : α → β, z : α ⊢ yz : β`.
- Apply the rule, and the declaration moves off the shelf and into the λ: `y : α → β ⊢ λz : α. yz : α → β`.
- The context shrinks by one and the type grows an arrow. Free above the line; bound below.

*Voiceover (recorded, F15, 20.6 s; cues bar 8.64 · move 9.80 · caption 18.08):*
> Here's the abstraction rule in action. Above the line, z is free in y z, so the context has to say what it is. {bar} Apply the rule, {move} and the declaration moves: off the shelf, and into the lambda. The context shrinks by one, and the type grows an arrow. {caption} Free above the line; bound below.

*Animation, slide S4-3 · (abst) moves a declaration*
- The premiss: shelf `y : α → β, z : α`, then `⊢ yz : β`. On "z" (3.7 s) and "free" (4.3 s) the `z` in `yz` glows grey, a loose wire hanging from it; on "context" (6.5 s) the wire reaches the shelf tag `z : α`.
- bar (8.64 s): on "Apply" (8.6 s) the (abst) bar draws under the premiss.
- **The device: a dock crane.** move (9.80 s): a small crane hook lowers over the shelf; on "off" (11.6 s) it grips `z : α`; on "shelf" (11.9 s) it lifts it clear; on "lambda" (13.1 s) it sets the tag down in front of `yz` below the bar, where it becomes `λz : α.`, with a blue wire to `z`.
- On "shrinks" (14.9 s) the shelf below the bar closes up round its one tag, `y : α → β`; on "arrow" (17.2 s) the badge `β` slides right and `α →` slides in on its left: `α → β`.
- caption (18.08 s): *free above the line* on "Free" (18.1 s); *bound below* on "bound" (19.7 s), the two `z`'s linked by a dotted line through the bar.

**S4.4: The first derivation**
- Derive a type for `λy : α → β. λz : α. yz` in the empty context:
  ```
       y : α → β, z : α ⊢ y : α → β  (var)      y : α → β, z : α ⊢ z : α  (var)
       ─────────────────────────────────────────────────────────────── (appl)
                        y : α → β, z : α ⊢ yz : β
                        ────────────────────────── (abst)
                        y : α → β ⊢ λz : α. yz : α → β
                        ────────────────────────────── (abst)
                        ⊢ λy : α → β. λz : α. yz : (α → β) → α → β
  ```
- A term with a derivation like this is **legal**.
- Every rule can be read two ways: downward, from what you have to what follows; or upward, from what you want to what you need.

*Voiceover (recorded, F16, 34.3 s; cues i 1.76 · ii 5.00 · iii 6.48 · iv 11.04 · v 15.64 · legal 22.16 · read 25.84):*
> Let's derive a type. {i} Two variables, typed straight from the context: {ii} y, and z. {iii} The application rule joins them: y z has type beta. {iv} Then abstraction, twice: first z moves into its lambda, {v} then y. The context is empty, and the term has type alpha-to-beta, to alpha, to beta. {legal} A term with a derivation like this is called legal. {read} And every rule can be read two ways: downward, from what you have to what follows; or upward, from what you want to what you need.

*Animation, slide S4-4 · The first derivation*
- At the foot of an empty frame, a faint goal: `λy : α → β. λz : α. yz : ?`.
- i (1.76 s): leaf (i) grows, `y : α → β, z : α ⊢ y : α → β`, tagged *(var)*, its `y` lighting on "y" (5.0 s). ii (5.00 s): leaf (ii), `… ⊢ z : α`, *(var)*, on "z" (5.6 s).
- iii (6.48 s): on "joins" (7.6 s) a bar under both leaves; on "beta" (10.1 s) (iii) `… ⊢ yz : β`, *(appl)*. iv (11.04 s): (iv) `y : α → β ⊢ λz : α. yz : α → β`, *(abst)*; on "z" (13.8 s) the line's context loses its `z : α` tag. v (15.64 s): (v) `⊢ λy : α → β. λz : α. yz : (α → β) → α → β`; on "empty" (17.5 s) its context is bare; on "alpha-to-beta" (19.4 s) the type writes out piece by piece, the last arrow on "beta" (21.3 s).
- legal (22.16 s): on "legal" (24.8 s) a green tag, *legal*, ties onto the root.
- **The device: current through the tree.** read (25.84 s): on "downward" (28.5 s) green dashes run along every edge from the leaves to the root, *from what you have to what follows*; on "upward" (31.4 s) the current reverses and amber dashes run from the root up to the leaves, *from what you want to what you need*, the last leaf reached on "need" (33.7 s).

**S4.5: The Three Readings**
- The rules lined up against mathematics, logic and the type system:
  ```
             Maths                         Logic                         λ→
  use:       f ∈ A → B, c ∈ A  ⇒ f(c) ∈ B   A ⇒ B, A  ⇒  B  (modus ponens)  (appl)
  build:     f(x) ∈ B for any x ∈ A          assume A … derive B             (abst)
             ⇒  f ∈ A → B                    ⇒  A ⇒ B
  ```
- Applying a function, using an implication, and the application rule are the same move: from "A to B" and an A, get a B. Building a function, proving an implication by assuming A and deriving B, and the abstraction rule are the same move too.
- The assumption in logic is exactly the declaration in the context.

*Voiceover (recorded, F17, 25.8 s; cues logic 2.32 · lam 2.96 · rows 4.56 · flag 21.68):*
> Line the rules up against mathematics, {logic} logic, {lam} and our type system. {rows} Applying a function, using an implication, and the application rule are the same move: from "A to B" and an A, get a B. And building a function, proving an implication by assuming A and deriving B, and the abstraction rule are the same move too. {flag} The assumption in logic is exactly the declaration in the context.

*Animation, slide S4-5 · The Three Readings*
- Three columns slide in side by side: *Maths* (paper grey) on "mathematics" (1.4 s), *Logic* (gold) on logic (2.32 s), *λ→* (lilac) on lam (2.96 s). Each has a *use* cell above and a *build* cell below.
- **The device: busbars.** rows (4.56 s): a copper busbar runs behind the top row. On "Applying" (4.6 s), "using" (5.9 s) and "application" (7.5 s) each column's top cell connects to it in turn; on "same" (9.0 s) the bar is live and all three cells light at once; on "get" (12.5 s) a pulse runs along it, *from A to B, and an A: a B*.
- A second busbar behind the bottom row: its cells connect on "building" (13.8 s), "proving" (15.0 s) and "abstraction" (18.9 s); on "same" (20.2 s) it goes live.
- flag (21.68 s): on "assumption" (21.8 s) the logic column's *assume A* lifts out as a small flag; on "declaration" (23.9 s) the λ→ column's `x : σ` lifts out as a shelf tag; on "context" (24.9 s) the two slide together and lie exactly on top of each other.

---

## S5. Writing derivations down (~0.8 min) *[§2.5, pp. 44–46]*

**S5.1: Tree to list**
- A tree shows the structure, but it spreads out fast. So write the same derivation as a list: one judgement per line, with a note saying which rule made it and from which lines.
  ```
  (1)  y : α → β, z : α ⊢ y : α → β                      (var)
  (2)  y : α → β, z : α ⊢ z : α                          (var)
  (3)  y : α → β, z : α ⊢ yz : β                         (appl) on (1), (2)
  (4)  y : α → β ⊢ λz : α. yz : α → β                     (abst) on (3)
  (5)  ⊢ λy : α → β. λz : α. yz : (α → β) → α → β         (abst) on (4)
  ```
- The order is almost free: lines 1 and 2 can swap. The only rule is that a line comes after the lines it uses (a strict partial order).

*Voiceover (recorded, F18, 19.8 s; cues list 3.92 · swap 12.00 · order 16.04):*
> A tree shows the structure, but it spreads out fast. {list} So write the same derivation as a list: one judgement per line, with a note saying which rule made it, and from which lines. {swap} The order is almost free. Lines one and two can swap. {order} The only rule is that a line comes after the lines it uses.

*Animation, slide S5-1 · Tree to list*
- The S4-4 tree, small. On "spreads" (2.2 s) its branches stretch wider and wider, the leaves running off both edges by "fast" (2.9 s), *a larger derivation spreads wider*.
- **`lines`, the video's only one.** list (3.92 s): on "list" (5.8 s) evenly ruled lines draw across the frame like a page of a notebook, and the tree's five judgements fall from their nodes onto the ruled lines, one per line, numbered 1 to 5 by "line" (7.6 s).
- On "note" (8.6 s) margin notes fill in on the right, *(var)*, *(var)*, *(appl) on (1), (2)*, *(abst) on (3)*, *(abst) on (4)*; on "lines" (11.0 s) the ruling fades out, leaving the list. The effect is on screen for about 6 s.
- swap (12.00 s): on "swap" (15.1 s) lines 1 and 2 trade places and renumber; nothing else changes.
- order (16.04 s): on "after" (18.1 s) small arcs on the left edge run from each line to the lines that use it, all pointing down; on "uses" (19.1 s) the caption *each line after the lines it uses: a strict partial order*.

**S5.2: Flags**
- The same context repeats on the left of every line. **Flag notation** writes each declaration once, as a flag, and its pole runs down beside every line that may use it. When an abstraction discharges a declaration, its pole ends.
- The variable rule is trivial, so it can happen silently. Three lines remain:
  ```
  │ y : α → β
  │ │ z : α
  │ │   yz : β
  │   λz : α. yz : α → β
    λy : α → β. λz : α. yz : (α → β) → α → β
  ```
- From here on, flags: they read top to bottom, like a proof in a textbook.

*Voiceover (recorded, F19, 28.2 s; cues flags 5.36 · short 17.44 · caption 23.28):*
> Look at the left of every line: the same context, over and over. {flags} Flag notation writes each declaration once, as a flag, and its pole runs down beside every line that may use it. When an abstraction discharges a declaration, its pole ends. {short} And since the variable rule is trivial, we can let it happen silently. Three lines. {caption} From here on, flags: they read top to bottom, like a proof in a textbook.

*Animation, slide S5-2 · Flags*
- The five-line list, each line's context on its left. On "same" (2.4 s) the repeated contexts dim to grey; on "over" (3.7 s) and again on "over" (4.3 s) the copies blink in turn, top to bottom.
- **The device: the repeated contexts fold into flags.** flags (5.36 s): on "once" (7.7 s) the grey copies slide left and stack into one; on "flag" (8.6 s) the stack folds into two cloth flags, `y : α → β` and `z : α`, the second inside the first; on "pole" (9.8 s) each flag's pole runs down beside the lines it governs.
- On "discharges" (14.2 s) the line `λz : α. yz : α → β` lights blue; on "ends" (16.5 s) the `z` pole stops just above it with a small cap, and the `y` pole stops above the last line.
- short (17.44 s): on "silently" (20.6 s) the two (var) lines fade out; on "Three" (22.0 s) three lines remain and close up.
- caption (23.28 s): on "flags" (24.2 s) the caption *from here on, flags*; on "top" (25.7 s) a thin reading line runs down the three lines, reaching the bottom by "textbook" (27.4 s).

---

## S6. Three questions, and terms as proofs (~3.0 min) *[§2.6–2.9, pp. 46–53; pause beat from the exercises, pp. 66–68]*

**S6.1: Three questions**
- Every typing problem asks about one slot of `context ⊢ term : type`:
  1. **Well-typedness:** `? ⊢ M : ?`. Given a term, does it have a type at all? (With the context given, `Γ ⊢ M : ?`: **type assignment**.)
  2. **Type checking:** `Γ ⊢ M : σ`. Given a whole judgement, is it right?
  3. **Term finding:** `Γ ⊢ ? : σ`. Given a type, is there any term of it?
- In simple types all three can be settled by an algorithm. In richer systems the third often can't.

*Voiceover (recorded, F20, 20.9 s; cues check 6.72 · find 9.36 · decide 13.36):*
> Every typing problem asks about one of the slots. Given a term, does it have a type at all? {check} Given a whole judgement, is it right? {find} And given a type, is there any term of that type? {decide} In simple types, all three can be settled by an algorithm. In richer systems, that third question often can't.

*Animation, slide S6-1 · Three questions*
- **The device: a three-gang socket plate.** The template `context ⊢ term : type` as a wall plate with three sockets, each with a plug in it: slate *context*, white *term*, lilac *type*. On "slots" (2.5 s) the three sockets outline.
- On "term" (3.9 s) the context and type plugs pull out, leaving `?` in their sockets, `? ⊢ M : ?`, *well-typedness*; a small aside, *with Γ given: type assignment*.
- check (6.72 s): on "judgement" (7.4 s) all three plugs go back in; on "right" (8.5 s) a tester probe touches the plate, `Γ ⊢ M : σ`, *type checking*.
- find (9.36 s): on "type" (10.2 s) only the term plug pulls out, `Γ ⊢ ? : σ`, *term finding*.
- decide (13.36 s): on "algorithm" (16.4 s) a green ✓ by each socket, *decidable in λ→*; on "third" (19.0 s) a faint second plate behind, unlabelled but for *richer systems*, its third socket marked with an amber `?`, *often undecidable*.

**S6.2: Finding a type, goal by goal**
- The first question, done the way you'd actually do it: start from what you want, and work upward.
- The term `λy : α → β. λz : α. yz` is a λ, so only (abst) can produce it: raise a flag `y : α → β` and ask for the type of the body. Another λ, another flag, `z : α`.
- An application, so (appl) splits the goal in two, `y : ?₁` and `z : ?₂`. Both are variables, answered from the flags. Then the types flow back down, and we have a derivation.

*Voiceover (recorded, F21, 27.8 s; cues abst1 6.72 · abst2 14.08 · appl 16.40 · var 21.04 · down 24.40):*
> Now the first question, done the way you'd actually do it: start from what you want, and work upward. {abst1} The term is a lambda, so only the abstraction rule can produce it: raise a flag, and ask for the type of the body. {abst2} Another lambda, another flag. {appl} Now an application, so the application rule splits the goal in two. {var} Both are variables, answered straight from the flags. {down} Then the types flow back down, and we have a derivation.

*Animation, slide S6-2 · Finding a type, goal by goal*
- The goal at the foot of the frame, `λy : α → β. λz : α. yz : ?`, with no flags. On "upward" (5.8 s) a dotted line runs up from it, *work upward*.
- **The device: flags hoisted on halyards.** abst1 (6.72 s): on "lambda" (7.6 s) the outer λ lights blue; on "flag" (11.5 s) a flag `y : α → β` is hoisted up its pole on a halyard; on "body" (13.4 s) a new goal appears above, `λz : α. yz : ?`.
- abst2 (14.08 s): on "flag" (15.4 s) the second flag, `z : α`, is hoisted inside the first; the goal above it: `yz : ?`.
- appl (16.40 s): on "splits" (19.2 s) the goal splits into two above it, `y : ?₁` and `z : ?₂`. var (21.04 s): on "flags" (23.4 s) each `?` is answered from its flag, `α → β` and `α`.
- down (24.40 s): on "down" (25.7 s) the answers come down the poles line by line, each `?` turning lilac in turn, `β`, `α → β`, `(α → β) → α → β`; on "derivation" (26.8 s) the last lands, ✓.

**S6.3: The broken twin**
- Change one letter, so z has type β: `λy : α → β. λz : β. yz`.
- Run the same search. At the application, y wants an α, but z is a β. The plug won't fit. This term has no type.

*Voiceover (recorded, F22, 13.4 s; cues search 4.00 · jam 5.60 · verdict 11.68):*
> Change one letter, so z has type beta. {search} Run the same search. {jam} At the application, y wants an alpha, but z is a beta. The plug won't fit. {verdict} This term has no type.

*Animation, slide S6-3 · The broken twin*
- The goal from S6-2 at the foot. **The device: a split-flap letter.** On "letter" (0.8 s) the `α` in `λz : α` becomes a split-flap tile and starts to flip; on "beta" (3.0 s) it lands on `β`, its triangle shape with it.
- search (4.00 s): on "search" (4.6 s) the two flags hoist again at double speed, and the goal splits at the application.
- jam (5.60 s): on "wants" (7.2 s) y's badge `α → β` shows its circle socket; on "beta" (9.3 s) z's badge is a triangle; on "plug" (10.4 s) the triangle pushes into the circle socket and jams with a short red shake (the plug test's jam, recurring element 1).
- verdict (11.68 s): on "no" (12.6 s) the goals above the root go grey and the root's `?` turns red: *no type*.

**S6.4: Type checking**
- The second question: check a whole judgement, `x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β`.
- The term is an application, so split it in two and make a note: the types still have to match.
- The argument `yx` is typed straight from the context: `β`. The function takes a β and a γ and returns the β: `λz : β. λu : γ. z : β → γ → β`.
- So the input it wants is β, and the argument is a β. It fits; the judgement holds.

*Voiceover (recorded, F23, 25.8 s; cues split 3.52 · arg 10.40 · fun 15.36 · fit 19.28):*
> Second question: check a whole judgement. {split} The term is an application, so split it in two, and make a note: the types still have to match. {arg} The argument, y x, is typed straight from the context: beta. {fun} The function takes a beta and a gamma, and returns the beta. {fit} So the input it wants is beta, and the argument is a beta. It fits. The judgement holds.

*Animation, slide S6-4 · Type checking*
- The judgement at the foot, with flags `x : α → α` and `y : (α → α) → β` above it.
- split (3.52 s): on "split" (5.8 s) the term splits into two goals above it, *function* and *argument*. **The device: a tag for what is owed.** On "note" (7.4 s) an amber shipping tag is tied by a string between the two goals, printed `(?)`; on "match" (9.6 s) it swings once, *types must match*.
- arg (10.40 s): on "typed" (12.5 s) `yx` gets its badge from the flags; on "beta" (14.5 s) it reads `β`.
- fun (15.36 s): two small flags, `z : β` and `u : γ`, rise over the function goal on "beta" (16.5 s) and "gamma" (17.2 s); on "returns" (17.8 s) its badge builds, `β → γ → β`.
- fit (19.28 s): on "wants" (20.2 s) the function's `β` socket glows; on "argument" (21.7 s) the argument's `β` plug slides over; on "fits" (23.6 s) it seats; on "holds" (25.0 s) the string is cut, the amber tag falls away, and the root turns green, ✓.

**S6.5: Term finding**
- The third question: here's a type, `A → B → A`. Is there a term of it?
- It is an arrow type, so try (abst): assume `x : A`, and look for something of type `B → A`. Another arrow: assume `y : B`; now we need an A. But x is right there.
- Build back down: `λy : B. x`, then `λx : A. λy : B. x`.
- Checking starts from a term and works out types; finding starts from a type and works out terms.

*Voiceover (recorded, F24, 34.2 s; cues x 4.40 · y 12.88 · found 18.08 · build 20.00 · compare 27.92):*
> Third question: here's a type. Is there a term of it? {x} It's an arrow type, so try the abstraction rule: assume an x of type A, and look for something of type B to A. {y} Another arrow: assume a y of type B, and now we need an A. {found} But x is right there. {build} Then build back down: lambda y, x. Then lambda x, lambda y, x. {compare} Checking starts from a term and works out types; finding starts from a type and works out terms.

*Animation, slide S6-5 · Term finding*
- At the foot, `⊢ ? : A → B → A`. (Here `A` and `B` are type variables written as capitals, as the voice reads them.)
- x (4.40 s): on "arrow" (4.8 s) the first arrow lights; on "assume" (8.0 s) a flag `x : A` rises; on "B" (11.3 s) the goal above it reads `? : B → A`. y (12.88 s): on "assume" (14.4 s) a flag `y : B`; on "A" (17.2 s) the goal above reads `? : A`.
- found (18.08 s): on "x" (18.4 s) the `x` on its flag slides down into the `?`: `x : A`. build (20.00 s): on "lambda" (21.8 s) the next line fills, `λy : B. x : B → A`; on "lambda" (24.3 s) the root, `λx : A. λy : B. x : A → B → A`, complete by "x" (26.5 s).
- **`invert`, the video's only one: finding is checking's negative.** compare (27.92 s): on "Checking" (27.9 s) the S6-4 check shrinks to a panel on the left: term at the foot, arrows up to its pieces, lilac badges coming down. On "finding" (31.4 s) a copy of the panel slides right and inverts, every colour turning to its negative, while its two labels, *term* and *type*, trade places.
- On "terms" (33.9 s) the inversion eases off and the right panel settles in normal colours as the finding scheme: type at the foot, simpler types above, terms coming down. The invert is on screen for about 2.5 s.

**S6.6: Propositions as types**
- Read the derivation again, as logic: assume x is a proof of A; assume y is a proof of B; then x is still a proof of A. So `λy : B. x` turns any proof of B into a proof of A: it proves `B ⇒ A`. The whole term proves `A ⇒ B ⇒ A`.
- **Propositions are types, and proofs are terms** (PAT).
- The term is the proof: the whole derivation can be rebuilt from it. Find a term of a type, and you've proved a theorem.

*Voiceover (recorded, F25, 35.1 s; cues gold 2.64 · pat 23.52 · term 27.36 · slogan 32.08):*
> Now read that again, as logic. {gold} Assume x is a proof of A. Assume y is a proof of B. Then x is still a proof of A. So the function taking y to x turns any proof of B into a proof of A: it proves B implies A. And the whole term proves A implies B implies A. {pat} Propositions are types, and proofs are terms. {term} The term is the proof: the whole derivation can be rebuilt from it. {slogan} Find a term of a type, and you've proved a theorem.

*Animation, slide S6-6 · Propositions as types*
- The finished term-finding derivation from S6-5, flags and three lines.
- **`tint`, the video's only one: the same lines, read in gold.** On "logic" (1.6 s) a gold `tint` washes over the whole derivation, as if a gold gel had slid over the lamp; it holds through the two "Assume" lines and lifts by ~6.5 s, leaving only the gold captions behind.
- gold (2.64 s): gold captions write beside each line: on "Assume" (2.6 s) *(a) assume x proves A*; on "Assume" (5.2 s) *(b) assume y proves B*; on "still" (9.2 s) *(1) x still proves A*; on "turns" (13.1 s) *(2) λy : B. x turns proofs of B into proofs of A*, and on "implies" (17.7 s) its type gains a gold twin, `B ⇒ A`; on "whole" (19.4 s) *(3) λx : A. λy : B. x proves A ⇒ B ⇒ A*.
- pat (23.52 s): on "Propositions" (23.5 s) a gold label *proposition* clips under `A → B → A`; on "proofs" (25.5 s) a gold label *proof* clips under the term; caption *propositions as types, proofs as terms*.
- **The device: the derivation winds into the term like a tape measure.** term (27.36 s): on "proof" (28.4 s) the flags and lines wind back into the term at the foot, leaving the term alone; on "rebuilt" (30.7 s) they spool back out of it, line by line, exactly as before. slogan (32.08 s): on "theorem" (34.5 s) the caption *find a term of a type, and you've proved a theorem*.

**S6.7: Pause and try** *(pause beat)*
- Find a term of this type, with nothing assumed: `⊢ ? : (α → α → γ) → α → β → γ`. *[countdown ring, ~2.4 s, over the recorded silence]*
- Reveal: take x, y and z, and return x applied to y, twice: `λx : α → α → γ. λy : α. λz : β. xyy`. z is never used.
- As logic, `(A ⇒ A ⇒ C) ⇒ A ⇒ B ⇒ C`: if two A's give you C, then from an A and a B you get C.

*Voiceover (recorded, F26, 23.5 s; cues count 4.64 · reveal 8.83):*
> Your turn. Find a term of this type, with nothing assumed. {count} Pause the video, and try. [long pause] ... {reveal} Here's one: take x, y, and z, and return x applied to y, twice. Z is never used. And as logic: if two A's give you C, then from an A and a B, you get C.

*Animation, slide S6-7 · Pause and try*
- On "Find" (1.2 s) the type writes in large, `(α → α → γ) → α → β → γ`; on "nothing" (3.2 s) an empty shelf and `⊢ ?` slide in before it, *nothing assumed*.
- count (4.64 s): the type stays still while the narrator says "Pause the video, and try." At the end of "try" (6.0 s), about 6.4 s, the countdown ring (recurring element 5) appears in the top-right corner and empties over ~2.4 s, empty by reveal (8.83 s). Nothing else moves while it runs.
- reveal (8.83 s): on "take" (9.8 s) three flags rise in turn, `x : α → α → γ`, then `y : α` on "y" (10.7 s), then `z : β` on "z" (11.3 s).
- **The device: one plug, a double adapter.** On "return" (12.1 s) x's badge shows its two circle sockets, α and α; on "applied" (13.0 s) y's single plug goes into a small double adapter whose two plugs seat in both sockets on "twice" (14.3 s), and `γ` pops out: `xyy : γ`. On "never" (15.9 s) z's plug hangs loose from its flag, with no socket to go to.
- On "logic" (17.8 s) the full answer sits above, `λx : α → α → γ. λy : α. λz : β. xyy`, and the type turns gold beneath it, `(A ⇒ A ⇒ C) ⇒ A ⇒ B ⇒ C`; on "C" (23.0 s) the final gold `C` lights.

---

## S7. What λ→ guarantees about typing (~1.8 min) *[§2.10, pp. 53–59]*

**S7.1: Every free variable is declared**
- **Free Variables Lemma:** if `Γ ⊢ L : σ`, then `FV(L) ⊆ dom(Γ)`. In any derivable judgement, every free variable of the term is declared in the context.
- Every dangling wire lands somewhere: on a declared variable.
- Free variables get their types from the context, bound ones from their λ, so no variable's type is ever in doubt.

*Voiceover (recorded, F27, 20.0 s; cues wires 7.76 · dom 10.48 · doubt 12.48):*
> First guarantee: in any derivable judgement, every free variable of the term is declared in the context. {wires} Every dangling wire lands somewhere: {dom} on a declared variable. {doubt} Free variables get their types from the context, bound ones from their lambda, so no variable's type is ever in doubt.

*Animation, slide S7-1 · Every free variable is declared*
- The statement, *Free Variables Lemma: if Γ ⊢ L : σ, then FV(L) ⊆ dom(Γ)*. Under it, the S6-4 judgement, with the shelf on the left sunk in deep shadow; only the term is lit.
- On "free" (4.2 s) the free `x` and `y` in the term light grey, and wires run from them out to the left into the dark; on "declared" (5.8 s) the wires stop in shadow, their ends unseen.
- **`shadows-highlights`, the video's only one: nothing free is left in the dark.** wires (7.76 s): on "dangling" (8.1 s) the wires twitch; on "lands" (9.0 s) the shadows lift over about 1.5 s, and the shelf comes up out of the dark: each wire ends in a tag, `x : α → α`, `y : (α → α) → β`. The effect is off by ~11 s.
- dom (10.48 s): on "declared" (10.8 s) a bracket under the tags' variables, `dom(Γ) = {x, y}`.
- doubt (12.48 s): on "context" (14.4 s) the free `x` and `y` blink with their tags; on "lambda" (16.4 s) the bound `z` and `u` blink with their binders; on "doubt" (19.4 s) every variable in the term wears its badge.

**S7.2: Proof by structural induction**
- To prove something about every derivation: assume it holds for the premisses of the last rule, and show it for the conclusion. Three rules, three cases:
  ```
  (var)   x : σ is in Γ, so x ∈ dom(Γ)
  (appl)  FV(MN) = FV(M) ∪ FV(N), and both are in dom(Γ)
  (abst)  FV(λx : σ. M) = FV(M) \ {x}, and FV(M) ⊆ dom(Γ) ∪ {x}
  ```
- It looks like reasoning backwards, but the property just rides down the derivation, rule by rule.

*Voiceover (recorded, F28, 33.0 s; cues var 12.48 · appl 15.84 · abst 21.52 · baton 26.56):*
> How do you prove something about every derivation? By structural induction: assume it holds for the premises of the last rule, and show it holds for the conclusion. Three rules, three cases. {var} For a variable, it's in the context by definition. {appl} For an application, the free variables of M N are those of M and those of N. {abst} For an abstraction, the lambda removes exactly the variable it took off the shelf. {baton} It looks like reasoning backwards, but really the property just rides down the derivation, rule by rule.

*Animation, slide S7-2 · Proof by structural induction*
- **The device: relay lamps.** A generic rule, premisses above a bar and a conclusion below, each judgement with a small round lamp at its right. On "assume" (5.2 s) the premiss lamps light green; on "conclusion" (9.0 s) a relay under the bar clicks and the conclusion's lamp lights. Caption *the property: FV ⊆ dom(Γ)*.
- On "cases" (11.4 s) the rule splits into the three rule cards (recurring element 3), each with its lamps. var (12.48 s): on "variable" (12.7 s) the (var) lamp lights with no premiss to feed it; on "definition" (14.7 s) the shelf tag `x : σ` beside it, *x ∈ dom(Γ)*.
- appl (15.84 s): on "application" (16.4 s) two premiss lamps, *M* and *N*; on "those" (19.4 s) and "those" (20.4 s) their wires run together into one, `FV(MN) = FV(M) ∪ FV(N)`.
- abst (21.52 s): on "abstraction" (21.8 s) the premiss `Γ, x : σ ⊢ M : τ` and its lamp; on "removes" (23.3 s) x's wire is snipped, `FV(λx : σ. M) = FV(M) \ {x}`; on "shelf" (25.7 s) the `x : σ` tag lifts off the shelf, a quick nod to S4-3 rather than a replay.
- baton (26.56 s): the five-line tree of S4-4, lamps dark. On "backwards" (27.7 s) a faint arrow points up, *looks backwards*; on "rides" (30.1 s) the lamps light from the leaves down to the root, one rule at a time, the root's on "rule" (32.4 s).

**S7.3: Junk doesn't matter**
- Three facts that say one thing: junk in the context doesn't matter.
  - **Thinning:** add a declaration of a variable you never use: still derivable.
  - **Condensing:** remove one: still derivable.
  - **Permutation:** shuffle the order: still derivable.
- Contexts are still kept as ordered lists, because in richer type systems one declaration can depend on another.

*Voiceover (recorded, F29, 27.1 s; cues cond 10.56 · perm 13.20 · caption 15.92 · lists 20.16):*
> Three more facts, all saying the same thing: junk in the context doesn't matter. Add a declaration of a variable you never use: still derivable. {cond} Remove one: still derivable. {perm} Shuffle the order: still derivable. {caption} Add junk, remove junk, shuffle: nothing changes. {lists} We keep contexts as ordered lists anyway, because in richer type systems, one declaration can depend on another.

*Animation, slide S7-3 · Junk doesn't matter*
- `y : α → β, z : α ⊢ yz : β`, wires from `y` and `z` in the term to their tags on the shelf. **The device: the wires follow their tags.**
- On "Add" (6.1 s) a stray tag, `w : γ`, clips onto the shelf, no wire to it; on "derivable" (9.5 s) a small green ✓ by the judgement, *Thinning*.
- cond (10.56 s): on "Remove" (10.6 s) `w : γ` unclips and drops away; ✓ on "derivable" (12.1 s), *Condensing*.
- perm (13.20 s): on "Shuffle" (13.2 s) the two tags swap places, and the wires from `y` and `z` cross over to follow them, stretching but never letting go; ✓ on "derivable" (14.9 s), *Permutation*. caption (15.92 s): on "nothing" (18.7 s) the ✓ is still lit, never having flickered.
- lists (20.16 s): on "ordered" (21.4 s) the tags snap into numbered slots, 1 and 2; on "depend" (25.8 s) a faint pair of blank tags appears to the side with a hook from the second to the first: *in richer systems, a later declaration can mention an earlier one (illustration)*.

**S7.4: The shape picks the rule**
- There is exactly one rule for each shape of term. So any derivation can be read backwards: the shape of the term tells you which rule came last. That's the **Generation Lemma** (derivations are syntax-directed).
- Two consequences. **Subterm Lemma:** every piece of a legal term is legal on its own (`λu : γ. z` inside the S6-4 term; in fact `z : δ ⊢ λu : γ. z : γ → δ` for any δ).
- **Uniqueness of Types:** in a given context a term has at most one type, unlike Curry's style, where many types fit.

*Voiceover (recorded, F30, 25.0 s; cues gen 4.64 · sub 12.88 · uniq 17.76):*
> Look at the rules again: there's exactly one for each shape of term. {gen} So any derivation can be read backwards: the shape of the term tells you which rule came last. That's the Generation Lemma. {sub} Two consequences. Every piece of a legal term is legal on its own. {uniq} And in a given context, a term has at most one type, unlike in Curry's style, where many types fit.

*Animation, slide S7-4 · The shape picks the rule*
- The three cards over their rule cards (recurring element 3); on "each" (3.1 s) all three light.
- **The device: keyed connectors.** gen (4.64 s): each term shape becomes a connector with its own key, a variable a single pin, an application a two-pin plug, an abstraction a pin with a notch, and each rule card has the matching socket. On "backwards" (6.4 s) a judgement `Γ ⊢ MN : τ` drops in on its term's connector; on "shape" (7.5 s) it tries the (var) socket, which refuses it; on "rule" (9.3 s) it seats only in (appl); on "last" (9.9 s) its two premisses unfold above it. On "Lemma" (12.0 s) the caption *Generation Lemma: the shape picks the rule*.
- sub (12.88 s): the S6-4 term `(λz : β. λu : γ. z)(yx)`; on "piece" (14.8 s) the piece `λu : γ. z` lifts out, carrying its own small derivation; on "own" (17.0 s) it reads `z : δ ⊢ λu : γ. z : γ → δ`, *for any δ*; caption *Subterm Lemma*.
- uniq (17.76 s): on "one" (21.0 s) the whole term wears one badge, `γ → β`, *Uniqueness of Types*.
- On "Curry's" (22.6 s) the unannotated `(λzu. z)(yx)` from S3-2 appears beside it, and on "many" (23.8 s) three badges fan out from it: `δ → α`, `γ → β`, `(α → α) → α → β`.

---

## S8. Computing with types (~1.7 min) *[§2.11, pp. 59–63]*

**S8.1: β with types**
- Computing works exactly as before, `(λx : σ. M)N →β M[x := N]`: plug the argument into the holes, and drop the type annotation.
- A typed term that can run two ways, in the context `v : α, z : α → β`:
  ```
  (λx : α. (λy : α → β. yx)z)v  →β  (λy : α → β. yv)z  →β  zv
  (λx : α. (λy : α → β. yx)z)v  →β  (λx : α. zx)v      →β  zv
  ```
  Every term along both paths has the same type, `β`.
- Reduction never looks at types, so the paths still meet: Church–Rosser holds with types too.

*Voiceover (recorded, F31, 21.0 s; cues paths 6.32 · badges 9.36 · cr 14.72):*
> Computing works exactly as before: plug the argument into the holes, and drop the type annotation. {paths} Here's a typed term that can be run two ways. {badges} Watch the badges: every term along both paths has the same type, beta. {cr} And since reduction never looks at types, the paths still meet: Church-Rosser holds with types too.

*Animation, slide S8-1 · β with types*
- `(λx : σ. M)N →β M[x := N]`. On "plug" (2.6 s) `N` slides into the holes `x` left in `M`; on "drop" (4.5 s) the `: σ` annotation unclips from the binder and falls off the bottom of the frame.
- paths (6.32 s): the shelf with `v : α, z : α → β`; on "typed" (6.7 s) `(λx : α. (λy : α → β. yx)z)v`; on "ways" (8.5 s) the diamond of S1-1 draws again (a named callback), the left and right terms above, `zv` at the bottom.
- badges (9.36 s): on "every" (10.7 s) each of the four terms clips on a lilac badge, top to bottom, all reading `β` by "beta" (13.8 s).
- **`grayscale`, the video's only one: what reduction sees.** cr (14.72 s): on "never" (15.7 s) the whole scene drains to grey; the badges and annotations fade into the ink and can no longer be told from it.
- On "meet" (17.8 s) the two grey paths still meet at `zv`. On "types" (19.9 s) the colour returns and the badges are lilac again; the caption *Church–Rosser holds with types* by "too" (20.4 s). The grey lasts about 4 s.

**S8.2: Substitution keeps types**
- **Substitution Lemma:** if `Γ′, x : σ, Γ″ ⊢ M : τ` and `Γ′ ⊢ N : σ`, then `Γ′, Γ″ ⊢ M[x := N] : τ`.
- Substitute N for x, where N has the same type as x, and the result has the same type as before.
- To the type checker, an x of type σ and an N of type σ look exactly alike.

*Voiceover (recorded, F32, 17.9 s; cues copy 4.56 · result 8.88):*
> Here's why types survive: the Substitution Lemma. {copy} Substitute N for x, where N has the same type as x, {result} and the result has the same type as before. To the type checker, an x of type sigma and an N of type sigma look exactly alike.

*Animation, slide S8-2 · Substitution keeps types*
- On "Substitution" (2.4 s) the lemma writes in.
- **The device: hot-swapping a module.** copy (4.56 s): `M` is a board with badge `τ`, holding two `x` modules in σ-shaped bays. On "N" (5.4 s) `N : σ` appears, its edge σ-shaped; on "x" (6.1 s) both `x` modules slide out; on "same" (7.6 s) copies of `N` slide into both bays.
- result (8.88 s): on "result" (9.4 s) the board is `M[x := N]`, and its badge `τ` has not flickered; on "before" (11.1 s) a steady trace line under the badge shows it unbroken through the swap.
- On "checker" (12.6 s) `x : σ` and `N : σ` stand side by side as two modules; on "look" (16.6 s) their σ edges slide over each other, and on "alike" (17.4 s) the outlines coincide exactly.

**S8.3: Subject Reduction**
- **Subject Reduction:** if `Γ ⊢ L : ρ` and `L ↠β L′`, then `Γ ⊢ L′ : ρ`. Everything a term reduces to has the same type.
- Everyday twin: `3 + 5` is a number, and so is `8`. The checked term reduces in one step, `(λz : β. λu : γ. z)(yx) →β λu : γ. yx`, and its type stays `γ → β`.
- The key case is a single β-step:
  ```
  Γ ⊢ (λx : σ. M)N : ρ
  Generation (appl):   Γ ⊢ λx : σ. M : τ → ρ    and   Γ ⊢ N : τ
  Generation (abst):   Γ, x : σ ⊢ M : ρ′   with  τ → ρ ≡ σ → ρ′,  so τ ≡ σ and ρ′ ≡ ρ
  Substitution Lemma:  Γ ⊢ M[x := N] : ρ
  ```

*Voiceover (recorded, F33, 33.7 s; cues nat 8.16 · example 11.52 · key 16.80):*
> That gives the big one: Subject Reduction. If a term has a type, everything it reduces to has the same type. {nat} Three plus five is a number, and so is eight. {example} Our checked term reduces in one step, and its type stays gamma to beta. {key} The proof's key case is a single beta step. Generation splits the redex into a function and its argument, and opens up the lambda. The types are forced to match: the input has exactly the type the function expects. Then the Substitution Lemma finishes it.

*Animation, slide S8-3 · Subject Reduction*
- On "Reduction" (2.2 s) the statement writes in; on "same" (7.0 s) its two `ρ`'s light together.
- **The device: a crate repacked, its label untouched.** nat (8.16 s): an open crate labelled `nat` holds `3 + 5`; on "eight" (10.6 s) the contents are repacked into `8`, and the label never moves.
- example (11.52 s): on "step" (13.6 s) `(λz : β. λu : γ. z)(yx) →β λu : γ. yx`; on "stays" (15.0 s) the badge `γ → β` stays clipped through the step.
- key (16.80 s): the four lines build, one per beat. On "splits" (20.9 s) the Generation (appl) line; on "opens" (24.1 s) the Generation (abst) line; on "forced" (26.6 s) `τ ≡ σ` lights; on "expects" (30.4 s) N's badge `τ` seats in the `σ` socket of the λ.
- On "finishes" (32.9 s) the Substitution Lemma line, and ✓.

**S8.4: Every computation ends**
- **Strong Normalisation:** every legal term reaches a normal form, whatever order you compute in (every reduction path ends).
- Picture a gauge on the term that drops with every step and can never go below zero: it has to stop. (An intuition; proof not shown. A classic proof is Tait's, 1967.)
- Finite isn't the same as fast: nobody says how high the gauge starts.
- No language that can express every computable function can promise this: such a language has programs that never end.

*Voiceover (recorded, F34, 28.0 s; cues gauge 8.40 · fast 15.28 · prog 20.80):*
> And the other big one: Strong Normalisation. Every legal term reaches a normal form, whatever order you compute in. {gauge} Picture a gauge on the term that drops with every step and can never go below zero: it has to stop. {fast} Finite isn't the same as fast, though: nobody says how high the gauge starts. {prog} And no general-purpose programming language can promise this: any language powerful enough has programs that never end.

*Animation, slide S8-4 · Every computation ends*
- On "Normalisation" (2.0 s) the statement. On "whatever" (6.4 s) the two-way term from S8-1 sprouts both paths, and on "compute" (7.1 s) each ends in a green box, `zv`, *every path ends*.
- **The device: a battery meter, and a mains plug.** gauge (8.40 s): on "gauge" (8.9 s) a battery meter clips to the term, a few bars lit; on "drops" (10.2 s) each β-step takes a bar; on "zero" (12.7 s) the meter is empty, and on "stop" (14.2 s) the term sits in normal form. Caption *intuition only; proof not shown (Tait, 1967)*.
- fast (15.28 s): on "fast" (16.7 s) a second meter beside it is very tall; on "high" (18.9 s) the camera tilts up its column, which runs off the top of the frame: *finite, but how many steps?*
- prog (20.80 s): on "general-purpose" (21.2 s) the battery is swapped for a mains plug seated in a wall socket; on "never" (27.1 s) its meter reads `∞`, *a program that never ends, for example*.

---

## S9. The troubles, gone (~1.1 min) *[§2.12, pp. 63–64]*

**S9.1: No self-application**
- Suppose some term M could be applied to itself, `Γ ⊢ MM : τ`.
- Generation: the first M has a function type `σ → τ`, the second its input type `σ`. Uniqueness of Types: those are the same type, `σ → τ ≡ σ`. Impossible.
- No term can be applied to itself. The first line of the Trouble Card is struck.

*Voiceover (recorded, F35, 21.4 s; cues gen 6.64 · uniq 14.56 · imp 18.00 · strike 19.20):*
> Now the troubles, one at a time. Suppose some term M could be applied to itself. {gen} Generation says the first M has a function type, sigma to tau, and the second has its input type, sigma. {uniq} Uniqueness of types says those are the same type. {imp} Impossible. {strike} No term can be applied to itself.

*Animation, slide S9-1 · No self-application*
- On "troubles" (0.4 s) the Trouble Card (recurring element 4) returns at the top left with its three lines. On "itself" (5.4 s) `Γ ⊢ MM : τ` writes in, *suppose*.
- gen (6.64 s): on "first" (8.1 s) the first `M` takes the badge `σ → τ`; on "second" (11.7 s) the second takes `σ`.
- **The device: tracing paper.** uniq (14.56 s): on "says" (15.8 s) the two badges lift and become outlines on tracing paper; on "same" (16.8 s) one slides over the other to see whether they coincide: the `σ` outline covers only the front of `σ → τ`, and there is always more of the other left over.
- imp (18.00 s): on "Impossible" (18.0 s) the overlay goes red.
- strike (19.20 s): on "No" (19.2 s) the first line, *self-application*, is struck through.

**S9.2: Normal forms, guaranteed**
- The second trouble falls to Strong Normalisation: every typed computation ends.
- The term that looped forever can't even be written with types: it is built out of `xx`. Two down.

*Voiceover (recorded, F36, 14.4 s; cues omega 6.24 · strike 13.52):*
> The second trouble falls to Strong Normalisation: every typed computation ends. {omega} And the term that looped forever? It can't even be written with types. It's built out of x applied to itself. {strike} Two down.

*Animation, slide S9-2 · Normal forms, guaranteed*
- The Trouble Card, its first line struck. On "ends" (5.2 s) a short reduction chain beside it runs to a green normal form.
- omega (6.24 s): on "looped" (7.1 s) `Ω = (λx. xx)(λx. xx)` returns with the step counter of S1-2 beside it, frozen at its last number (a named callback).
- **The device: a label printer that feeds blank.** On "written" (9.2 s) a label printer moves to the binder `λx : ___` to print its type; on "types" (10.0 s) it feeds out a strip with nothing on it, which curls and drops.
- On "built" (10.8 s) the two `xx` inside Ω glow red; on "itself" (12.4 s) a small red crack, S0-1's, flickers over them (a named callback), *contains xx*.
- strike (13.52 s): on "Two" (13.5 s) the second line, *runs forever*, is struck through.

**S9.3: Not every function has a fixed point**
- Take any `F : σ → τ` with `σ ≢ τ`, and suppose `FM =β M`.
- Then `M : σ` and `FM : τ`. By Church–Rosser they reduce to a common term N. By Subject Reduction, `N : τ` and also `N : σ`. Contradiction (Uniqueness of Types).
- All three problems, gone. And everything good about the untyped calculus carries over.

*Voiceover (recorded, F37, 30.9 s; cues types 11.12 · cr 15.52 · sr 19.20 · contra 24.08 · gone 25.28):*
> The third: does every function have a fixed point? Take any function from sigma to tau, where sigma and tau differ, and suppose F of M equals M. {types} Then M has type sigma, and F of M has type tau. {cr} By Church-Rosser, they reduce to a common term, N. {sr} By Subject Reduction, N has type tau, and also type sigma. {contra} Contradiction. {gone} All three problems, gone. And everything good about the untyped calculus carries over.

*Animation, slide S9-3 · Not every function has a fixed point*
- On "function" (4.5 s) `F : σ → τ`; on "differ" (7.5 s) `σ ≢ τ`, σ and τ drawn as two plugs of different shapes. On "suppose" (8.5 s) `FM =β M`.
- types (11.12 s): on "sigma" (12.5 s) `M` wears `σ`; on "tau" (14.6 s) `FM` wears `τ`.
- cr (15.52 s): on "reduce" (16.8 s) arrows run down from `FM` and from `M`; on "N" (18.3 s) they meet at `N` (the lower half of S1-1's diamond, a named callback).
- **The device: badges slide down the arrows.** sr (19.20 s): on "N" (20.6 s) FM's `τ` badge slides down its arrow to `N`; on "sigma" (23.1 s) M's `σ` badge slides down the other and arrives at `N` too. contra (24.08 s): on "Contradiction" (24.1 s) the two badges, different shapes, butt against each other on N's one clip and spring apart, red.
- gone (25.28 s): on "three" (25.5 s) the third line, *a fixed point for everything*, is struck: all three struck. On "carries" (29.8 s) the three cards and the β-step of S1-1 slide in under the Trouble Card, each now wearing a lilac badge.

---

## S10. The price, and the wider world (~1.7 min) *[§2.13–2.14, pp. 64–66; Church numerals from the exercises, p. 66]*

**S10.1: Too weak**
- Numbers still work: apply f, n times. Church numerals `n = λf : α → α. λx : α. f(…(fx)…)` (n f's) all have the same type, `(α → α) → α → α`.
- You can add them and multiply them, and that's about it: only polynomial-like functions.
- Simple types fix everything, and in doing so they take away too much: this system can't express most computable functions. A new red tag, *too weak*.

*Voiceover (recorded, F38, 19.7 s; cues add 8.00 · card 11.92 · weak 13.76):*
> [wry] So what's the catch? [clear, steady voice] Numbers still work: apply f, n times, and every numeral has the same type. {add} You can add them, and multiply them. And that's about it. {card} Simple types fix everything, {weak} and in doing so they take away too much: this system can't express most computable functions.

*Animation, slide S10-1 · Too weak*
- **The device: daisy-chained adapters.** On "apply" (3.8 s) `f : α → α` is an adapter, circle socket and circle plug; on "times" (4.8 s) three of them chain plug to socket, `λf : α → α. λx : α. f(f(fx))`, *the numeral 3*.
- On "numeral" (6.0 s) the chains for 0, 1, 2 and 3 stand side by side; on "same" (7.0 s) all four take one badge, `(α → α) → α → α`.
- add (8.00 s): on "add" (8.4 s) a chain of 2 and a chain of 3 join end to end, 5; on "multiply" (9.2 s) a chain of 2 is laid down three times, 6. On "it" (11.1 s) a short list, *add ✓ multiply ✓*, and its next row stays empty: *only polynomial-like functions*.
- card (11.92 s): on "Simple" (11.9 s) the Trouble Card returns, all three lines struck.
- weak (13.76 s): on "much" (15.8 s) a small red tag ties on beneath it, *too weak*; on "computable" (18.3 s) it reads in full, *can't express most computable functions*.

**S10.2: Buying power back**
- The language **PCF** adds a fixed-point constant at every type, `Y_σ : (σ → σ) → σ`, which unfolds itself on demand: `Y_σ f → f(Y_σ f)`.
- It is Turing-complete again, and non-termination comes back with it. It is the classic model of functional programming,
- including the choice of evaluation order: **call by value** evaluates the argument first; **call by name** plugs it in unevaluated.
  ```
  (λx : nat. x + x)(2 + 3)    by value:  →  (λx : nat. x + x)5  →  5 + 5
                              by name:   →  (2 + 3) + (2 + 3)
  ```
  *(for example)*

*Voiceover (recorded, F39, 26.0 s; cues turing 8.80 · eval 16.72):*
> You can buy the power back. The language P C F adds a fixed-point constant at every type, which unfolds itself on demand. {turing} It's Turing-complete again, and, of course, non-termination comes back with it. It's the classic model of functional programming, {eval} including the choice of evaluation order: call by value, which evaluates the argument first, or call by name, which plugs it in unevaluated.

*Animation, slide S10-2 · Buying power back*
- On "P" (2.7 s) a card, *PCF*; on "constant" (4.7 s) `Y_σ : (σ → σ) → σ`, and on "every" (5.5 s) *for every type σ*.
- **The device: a cable reel.** On "unfolds" (6.7 s) `Y_σ f` is drawn as a reel, and one turn pays out as `f(Y_σ f)`; on "demand" (7.7 s) a tug pays out another, `f(f(Y_σ f))`.
- turing (8.80 s): on "Turing-complete" (9.1 s) the caption *Turing-complete again*; on "non-termination" (11.6 s) the reel spins free and cable piles up with no end, and the S1-2 step counter rolls again (a named callback). On "programming" (15.8 s) the caption *a classic model of functional programming*.
- eval (16.72 s): `(λx : nat. x + x)(2 + 3)`, *for example*. On "value" (19.7 s), call by value: the argument's crate is opened and computed first, `5`, and only then shipped in, `5 + 5`.
- On "name" (23.4 s), call by name: the crate is shipped still wrapped and plugged in as it is, on "unevaluated" (25.0 s): `(2 + 3) + (2 + 3)`.

**S10.3: Curry-style in your compiler**
- Curry's style lives on in compilers: programmers don't want to write types, so the compiler works them out.
- It finds the most general type, the **principal type** (`λx. x` gets `α → α`), and every other type the term could have is an instance of it.
- The algorithm solves equations between types, just as in S3-2 by hand, and was found independently by Hindley (1969), Curry (1969) and Milner (1978).

*Voiceover (recorded, F40, 22.9 s; cues inst 10.88 · algo 14.48):*
> Curry's style lives on in compilers. Programmers don't want to write types, so the compiler works them out. It finds the most general type, the principal type, {inst} and every other type the term could have is an instance of it. {algo} The algorithm solves equations between types, just as we did by hand, and it was found independently by Hindley, Curry, and Milner.

*Animation, slide S10-3 · Curry-style in your compiler*
- On "compilers" (1.6 s) `λx. x`, no types; on "compiler" (5.9 s) it passes into a plain box marked *compiler*, and on "out" (6.8 s) comes out as `λx : α. x`.
- On "general" (8.4 s) a lilac badge, `α → α`; on "principal" (9.6 s) the caption *principal type*.
- **`dot-grid`, the video's only one: every instance of one type.** inst (10.88 s): on "every" (11.1 s) a `dot-grid` spreads out across the background from the badge, rows of dots receding, each a type the term could have; on "instance" (13.1 s) three dots near the badge label themselves, `nat → nat`, `bool → bool`, `(β → γ) → β → γ` (*for example*), each with a thin line back to `α → α`, *substitute for α*. The grid fades by ~14.5 s.
- algo (14.48 s): on "equations" (15.7 s) the patch panel of S3-2 returns small with its two cords (a named callback); on "hand" (18.2 s) the caption *solving equations between types*.
- On "Hindley" (20.9 s), "Curry" (21.5 s) and "Milner" (22.2 s) three name tags in a row: *Hindley 1969*, *Curry 1969*, *Milner 1978*.

**S10.4: Where it came from**
- Bertrand Russell invented the first type theory (the *ramified theory of types*), early in the twentieth century, for the foundations of mathematics.
- In 1940 Alonzo Church simplified it and wrote it in λ-notation: the simply typed λ-calculus. Turing proved the first normalisation result (weak normalisation, 1940s); Sanchis and Tait proved strong normalisation (1967).
- The whole system fits on one card. To go further: Hindley (1997) for the logic side, Pierce (2002) for the programming side.

*Voiceover (recorded, F41, 31.4 s; cues card 23.76 · read 26.56):*
> A little history. Bertrand Russell invented the first type theory, early in the twentieth century, for the foundations of mathematics. In nineteen forty, Alonzo Church simplified it and wrote it in lambda notation: the simply typed lambda calculus. Turing proved the first normalisation result; Sanchis and Tait proved strong normalisation in the sixties. {card} The whole system fits on one card. {read} To go further, Hindley covers the logic side, and Pierce the programming side.

*Animation, slide S10-4 · Where it came from*
- A timeline draws left to right. On "Russell" (2.0 s) the first mark, *early 1900s: Russell, the ramified theory of types*; on "foundations" (6.3 s) *for the foundations of mathematics*.
- On "forty" (9.1 s) *1940: Church, the simply typed λ-calculus*; on "notation" (13.2 s) a small badge `σ → τ` sits on the mark.
- On "Turing" (16.8 s) *1940s: Turing, the first normalisation result*; on "Sanchis" (19.8 s) *1967: Sanchis; Tait: strong normalisation*.
- **The device: a riveted data plate.** card (23.76 s): on "card" (25.5 s) a metal plate, like the one riveted to a shipping container, slides over the timeline and its four rivets pop in: *Name: λ→ · Introduced: Church, 1940 · Ancestor: Russell's theory of types · Key facts: unique types; types kept by computation; every computation ends · Weakness: can't express most computable functions*.
- read (26.56 s): on "Hindley" (27.6 s) a tag hangs from the plate, *Hindley (1997): the logic side*; on "Pierce" (29.7 s) a second, *Pierce (2002): the programming side*.

---

## S11. Outro (~0.4 min)

**S11.1: One arrow, three rules**
- One arrow and three rules: a variable is what the context says, an application must fit, and an abstraction moves a declaration into the λ.
- Everything that passes computes to an answer, and every type that has a term is a theorem with a proof.
- To do real mathematics we need richer types, without letting the old troubles back in.

*Voiceover (recorded, F42, 25.6 s; cues rules 2.72 · beyond 17.60 · title 23.20):*
> One arrow, and three rules. {rules} A variable is what the context says, an application must fit, and an abstraction moves a declaration into the lambda. Everything that passes computes to an answer, and every type that has a term is a theorem with a proof. {beyond} To do real mathematics we need richer types, without letting the old troubles back in. {title} [warmly] That's where type theory goes next.

*Animation, slide S11-1 · One arrow, three rules*
- On "arrow" (0.3 s) one lilac adapter, `σ → τ`; on "rules" (1.7 s) the three cards with their rules (recurring element 3) line up beneath it.
- rules (2.72 s): on "context" (4.1 s) the (var) card copies a tag off the shelf; on "fit" (6.6 s) the (appl) card's plug test clicks; on "moves" (8.4 s) the (abst) card's tag moves into its λ.
- On "passes" (11.8 s) the loading gauge of S0-2 lowers once more (a named callback) and one badged crate passes through; on "theorem" (16.1 s) its label turns over to gold, *a theorem*, as in S0-2.
- beyond (17.60 s): on "richer" (19.6 s) a larger, empty socket outline fades in far behind everything, unlabelled; on "troubles" (21.6 s) the Trouble Card appears small, three lines struck, its *too weak* tag pulsing once.
- title (23.20 s): on "That's" (23.2 s) everything dims; on "theory" (24.2 s) the title card *Only What Fits*, and its subtitle *one arrow, three rules* on "next" (25.0 s). No series line.

---

## Appendix A: Facts and corrections

1. **Page numbers.** Chapter 2 is book pp. 33–68 (PDF pp. 62–97; book page = PDF − 29). Sections: §2.1 p. 33, §2.2 p. 34, §2.3 p. 36, §2.4 p. 39, §2.5 p. 44, §2.6 p. 46, §2.7 p. 47, §2.8 p. 50, §2.9 p. 51, §2.10 p. 53, §2.11 p. 59, §2.12 p. 63, §2.13 p. 64, §2.14 p. 65, exercises pp. 66–68. Never cited on screen.
2. **Typos in the source, not copied:**
   - The shortened flag derivation in §2.5 drops the final `z`, printing `λy : α → β. λz : α. y`. The correct term, on screen in S5-2, is `…λz : α. yz`.
   - The proof of the Free Variables Lemma writes `FV(MN) ∈ dom(Γ)`; it should be `⊆` (S7-2).
   - The text extraction shows the turnstile as `⊣`; it is `⊢`.
3. **The square-root aside in §2.1** (no square root on the integers, because "both i and −i could serve") is shaky and **not used**: S1-3 uses only `square` on ℕ vs ℚ.
4. **Three and a half.** The voice says "three and a half"; the screen writes `7/2` (and `49/4` for its square), never `½`, per the mono rule. `(7/2)² = 49/4` checked.
5. **Schwichtenberg's result** (not named on screen; the voice doesn't name him). The source says "generalised polynomials"; the literature usually says *extended polynomials* (polynomials plus a test for zero). The voice says "add and multiply, and that's about it"; the caption says *only polynomial-like functions* (S10-1). Confirm before naming the class exactly.
6. **Church numerals' type.** Say "can be encoded as terms of type `(α → α) → α → α`", not "are exactly the closed terms of that type": `λf : α → α. f` also has that type. The screen only shows that every numeral has this type (S10-1).
7. **Russell's date.** The source gives none. The voice says "early in the twentieth century"; the screen says *early 1900s* (the theory of types is in Russell 1908 and *Principia Mathematica*, 1910–13). No year on screen.
8. **Normalisation history.** The voice: "Turing proved the first normalisation result; Sanchis and Tait proved strong normalisation in the sixties." On screen: *1940s: Turing* (weak normalisation; written up later by Gandy, 1980, not named on screen) and *1967: Sanchis; Tait*.
9. **The Strong Normalisation "gauge".** The source describes a decreasing positive measure. That picture fits the standard weak-normalisation argument better than Tait's proof. The battery meter is an *intuition*, captioned *proof not shown* (S8-4).
10. **"No general-purpose programming language can promise this"** (F34, recorded). Strictly, total languages exist that guarantee termination; the accurate statement is that a language able to express every computable function has programs that never end. The screen caption says that (S8-4 content), and the recorded line is left as is (Appendix D). The old outline's Algol 60 note is not shown.
11. **Typing checks (all by hand):**
    - The derivation hero, its five lines and its flag form (S4-4, S5-1, S5-2).
    - The checking example: `yx : β`, `λz : β. λu : γ. z : β → γ → β`, the whole `γ → β`; its one-step reduct `λu : γ. yx : γ → β` (S6-4, S8-3).
    - The three Curry fillings (S3-2): substituting into the scheme `x : E, y : E → A, z : A, u : C ⊢ (λzu. z)(yx) : C → A` with (E, A, C) = (β, α, δ), (α → α, β, γ), (α, α → β, α → α).
    - The familiar term typed (S8-1, not in the source): `(λy : α → β. yv)z : β` and `(λx : α. zx)v : β` in context `v : α, z : α → β`; both reach `zv : β`.
    - The pause answer (S6-7): `λx : α → α → γ. λy : α. λz : β. xyy : (α → α → γ) → α → β → γ`.
    - The Subject Reduction key case (S8-3) follows the Generation Lemma for (appl) and (abst) and the Substitution Lemma as stated.
    - The principal-type instances (S10-3): `α := nat`, `α := bool`, `α := β → γ` in `α → α`; `(β → γ) → (β → γ)` is written `(β → γ) → β → γ` by right association.
    - The PCF evaluation example (S10-2, *for example*): `(λx : nat. x + x)(2 + 3)`, by value `5 + 5`, by name `(2 + 3) + (2 + 3)`.
12. **Material from the exercises** (the pause beat, the type of the numerals) gets **no source label** on screen. Other exercise answers checked when the deck was made are kept here for the record; they are not in the recorded voiceover and are not shown:
    - Which can be typed? `xyy` can (`x : β → β → γ`, `y : β`, giving `γ`); `x(xy)` can (`x : β → β`, `y : β`, giving `β`); `x(yx)` can (`x : ρ → τ`, `y : (ρ → τ) → ρ`, giving `τ`); `xxy` cannot (self-application); `xyx` cannot (x's type would contain itself).
    - `K = λx : α. λy : β. x : α → β → α`; `S : (α → β → γ) → (α → β) → α → γ`; Church numerals all `(α → α) → α → α`.
    - Composition three ways: maths `f : A → B`, `g : B → C` gives `g ∘ f : A → C`; logic `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))`; λ→ `x : α → β, y : β → γ ⊢ λz : α. y(xz) : α → γ`.
13. **Mono checks.** No `½` anywhere (`7/2`, `49/4`, `x/2`, `x + 0.5`); logic arrows are `⇒`; `x² + 1` keeps its superscript.
14. **Illustrations in the animations, not from the source.** Each is labelled on screen (*illustration*, *for example*) or is plainly a picture of a mechanism the voice describes:
    - the Droste crates (S0-1); the dock, the loading gauge and the flipping label (S0-2);
    - the socket left by the variable (S1-1); the self-plugged lead and the step counter (S1-2); the domain sockets (S1-3);
    - the adapters and the struck `=α`, `→β` (S2-1); the stencils, the fan of function cards (*for example*) and the binary word `101` (*for example*) (S2-2); the interlocking brackets and the peeled arrows (S2-3); the clip and the fused badges (S2-4);
    - the stencil and the blank tag (S3-1); the patch panel and dials (S3-2); the waybill (S3-3);
    - the pull-back frames (S4-1); the hatch (S4-2); the crane (S4-3); the current through the tree (S4-4); the busbars (S4-5);
    - the stretching tree and the ruled page (S5-1); the folding flags (S5-2);
    - the socket plate and the faint "richer systems" plate (S6-1); the halyards (S6-2); the split-flap tile (S6-3); the amber tag (S6-4); the inverted panel (S6-5); the gold gel and the tape-measure rewind (S6-6); the double adapter (S6-7);
    - the shadowed shelf (S7-1); the relay lamps (S7-2); the stray tag and the hooked pair, *illustration* (S7-3); the keyed connectors (S7-4);
    - the grey view (S8-1); the hot-swap bays (S8-2); the repacked crate (S8-3); the battery meter, *intuition only*, and the mains plug, *for example* (S8-4);
    - the tracing paper (S9-1); the label printer (S9-2); the sliding badges (S9-3);
    - the adapter chains (S10-1); the cable reel and the wrapped crate, *for example* (S10-2); the compiler box and the dot field, *for example* (S10-3); the data plate (S10-4);
    - the large empty socket (S11-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `narration/main/F*.txt` (`tools/tts.mjs` has no spoken-forms table: it sends the text as written, minus `{cue}` marks). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `σ`, `τ`, `ρ` | "sigma", "tau", "rho" | throughout |
| `α`, `β`, `γ` | "alpha", "beta", "gamma" | F06, F16, F22, F23 |
| `σ → τ` | "sigma arrow tau", "sigma to tau", "sigma-to-tau" | F06, F09, F14, F35 |
| `M : σ` | "M colon sigma", "M has type sigma" | F09 |
| `λx. M` | "lambda x M"; "the function taking x to M" | F09, F03 |
| `λx : σ. M` | "lambda x of type sigma, M" | F14 |
| `MN`, `yz`, `fxy`, `yx` | "M N", "y z", "f x y", "y x" | F09, F14, F16, F08, F23 |
| `xx` | "x applied to itself" | F09, F36 |
| `FM =β M` | "F of M equals M" | F37 |
| `(α → β) → α → β` | "alpha-to-beta, to alpha, to beta" | F16 |
| `B → A`, `A → B → A` (as logic) | "B implies A", "A implies B implies A" | F25 |
| `λy : B. x` | "lambda y, x"; "the function taking y to x" | F24, F25 |
| (var), (appl), (abst) | "the variable rule", "the application rule", "the abstraction rule" | F14 onward |
| premisses | "premises" | F14, F28 |
| `nat` | "nat" | F07 |
| PCF | "P C F" | F39 |
| Church–Rosser | "Church-Rosser" | F31, F37 |
| 1940 | "nineteen forty" | F41 |
| 7/2 | "three and a half" | F05 |
| call-by-value / call-by-name | "call by value", "call by name" | F39 |
| Normalisation | "Normalisation" (British spelling in the script) | F34, F36, F41 |
| Sanchis, Tait, Hindley, Milner, Pierce | as written | F40, F41 |

Audio tags as recorded: `[curious]` (F01), `[long pause]` (F26), `[wry]` then the reset `[clear, steady voice]` (F38), `[warmly]` (F42). No `[whispers]`.

## Appendix C: Build plan

A Remotion project in `products/only-what-fits/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion`: the kit and chrome (title, captions, countdown ring), `lib.tsx`, the tools (`stills`, `frame`, `meta`), the Remotion config and `package.json`. Swap the palette to this video's (Visual language: `#16181d` ground, `#ebe7e0` ink, `#c9ced6` paper, `#6aa9ff` blue, `#ffbf5e` amber, `#b39dff` lilac, `#9aa3b5` slate, `#e8c35a` gold, `#5fd99a` green, `#ff6b6b` red). Write a new `motifs.tsx` for the recurring elements: the type badge with shaped sockets and the plug test (click and jam), the context shelf with movable tags and binding wires, the three cards and rule cards, the Trouble Card with strike-through and tag, the flag block (flags, poles, caps), the derivation tree, and the term renderer that parses `λx : σ.` with the type in lilac.
2. **Audio.** Copy `deck/audio/F01.mp3 … F42.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 42 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues` and `words` (`{w, s}`); none of these files has `gaps`. **No TTS is run.** Scene ids are `F01 … F42`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'badge'`) or by a recorded time key (`'12.4s'`), the word and time written in this outline; a helper `at('word', 12.4)` that finds the nearest matching word in the scene's `words` keeps the scene code readable, with the outline's time as a check.
4. **The pause.** F26 has no `gaps` entry. The countdown ring runs only over the recorded silence: it starts at the end of "try." (~6.4 s; the word starts at 5.96 s) and is empty by `reveal` (8.83 s), about 2.4 s. Every element except the ring is frozen over that span. The kit's ring takes its duration as a parameter (not a fixed 4 s).
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `lines` (S5-1), `invert` (S6-5), `tint` (S6-6), `shadows-highlights` (S7-1), `grayscale` (S8-1), `dot-grid` (S10-3). **Parameters are unchecked.** Read each `.d.ts` before building. `lines` and `dot-grid` are generated patterns: they will probably replace their input rather than draw over it, so render each on its own layer under the content and fade it in and out. `invert` should apply to the right panel only (wrap just that panel). `tint` needs a gold close to `#e8c35a` and a strength animated 0 → ~0.6 → 0. `shadows-highlights` is animated from a deep-shadow setting to neutral over ~1.5 s; check that the term stays readable at the start. `grayscale` is animated 0 → 1 → 0 over the whole frame. Test each on a full-size still first.
6. **Stills, review, render.** Storyboard stills at every cue and quoted word, checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during the pause, the top-right corner clear while the ring is up, gold only for logic); then render to `out/only-what-fits.mp4` (1920×1080), with chapters and captions from the meta tool. Expected length about 18:01.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (Remotion storyboard, 42 scenes, 180 stills, 18:18):**
- **Ring.** F26 follows the measured gap in `timing.json` (6.17 s for 2.53 s), not the outline's ~6.4 s → 8.83 s. Nothing else moves over that span, and the area x>1560, y<330 is empty.
- **Heavy effects,** each gated so its effect list is empty outside its window:
  - `lines` (F18): a 3 px rule every 90 px, masked to a dark sheet that grows left to right; on screen from 5.8 s to about 11.4 s.
  - `invert` (F24): on a copy of the right "finding" panel only; it ramps up at 31.4 s and is off by 33.9 s.
  - `tint` (F25): gold `#e8c35a`, amount 0 → 0.6 → 0, from 1.6 s to about 6.5 s.
  - `shadows-highlights` (F27): shadows −1 → 0 over about 1.5 s from 9.0 s. The effect alone does not hide the slate tags, so a plain dark radial vignette over the shelf lifts with it.
  - `grayscale` (F31): over the whole frame, from 15.7 s to 19.9 s.
  - `dot-grid` (F40): a lilac radial field spreading from the badge, masked by `dotGrid({dotSize: 10, gridSize: 44})` at 0.7 opacity; off by about 14.5 s.
- **Deviations from the animation notes:**
  - F01's crate push is a looping Droste zoom.
  - F09 shows the self-application badge as a "?" badge that cracks.
  - F23 and F33: the plug seats beside the socket and the socket lights, rather than overlapping it, so the two badges' text never collides.
  - F28 uses an illustrative generic rule `Γ ⊢ M₁ : σ₁` / `Γ ⊢ M₂ : σ₂`.
  - F36: the S1-2 step counter is shown frozen at an arbitrary 61.
  - F37: the typed β-step carries a badge ρ.
  - F40: the patch panel comes in at 14.9 s instead of on "solves" (15.2 s), so the frame is never empty between beats.
  - F31: after the `: σ` annotation drops, its gap stays open in `(λx . M)N`.

## Appendix D: Decisions

- **Title.** *Only What Fits*, the old deck's title, kept: the voice says "an application must fit" and "Everything that passes".
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F42 (S11.1): "To do real mathematics we need richer types… That's where type theory goes next." A forward tease. On screen only a large, empty, unlabelled socket outline; no notation from richer systems (the old outline's `∀α. α → α` sketch is dropped) and no promise of another video.
  - F20 (S6.1) "In richer systems, that third question often can't" and F29 (S7.3) "in richer type systems, one declaration can depend on another." Statements about other systems rather than pointers to later material; on screen they get a faint unlabelled plate and a pair of blank hooked tags, both marked as illustrations, and no notation.
  - F34 (S8.4): "no general-purpose programming language can promise this" overstates slightly (Appendix A.10). The caption states it precisely.
  - F41 (S10.4): "To go further, Hindley covers the logic side, and Pierce the programming side." A reading pointer to other works, naming their authors; allowed by the old outline's rules (other works may be cited). Kept on screen as two small tags.
  - F26 (S6.7): the pause is about 2.4 s of recorded silence ("[long pause] ..."), not a 4 s `<gap 4>`. The ring is shortened to fit it (~6.4 s → 8.83 s), so it never runs while the narrator is speaking. A 4 s ring would need a longer silence than was recorded.
- **On screen versus the old reveal.js deck:**
  - Names the voice does not say are dropped from the screen: Plotkin (PCF), Schwichtenberg (the polynomial result), Wand and Robinson (inference as unification), Gandy (Turing's proof written up). The years that go with names the voice does say are kept.
  - The Algol 60 note (S8-4) is dropped; the caption states the general fact instead.
  - The old sieve becomes a loading gauge (S0-2, callback in S11-1); the old looping snake becomes a step counter (S1-2), to avoid an earlier video's device; the old baton becomes relay lamps (S7-2); the old ID card becomes a container data plate (S10-4); the old green "legal" and "decidable" stamps become a tag and small ✓ marks.
  - The type badge with sockets, the context shelf, the three cards and the Trouble Card are kept from the old deck as recurring elements.
  - The Trouble Card docks at the top left (the old deck had it top right), so the top-right corner is free for the countdown ring.
  - `3½` becomes `7/2` (mono rule).
- **Heavy-effect choices.** All six are on the ledger's lists as little used or unused: `lines` and `dot-grid` were unused; `grayscale`, `invert`, `tint` and `shadows-highlights` appear only in planned outlines. Each carries one meaning: ruled paper (`lines`), roles swapped (`invert`), reading as logic (`tint`), nothing left in the dark (`shadows-highlights`), what reduction sees (`grayscale`), the space of instances (`dot-grid`).
- **The S6-5 invert is on a copy of the panel, not the whole frame,** so the term-finding derivation above stays readable. Alternative: invert the whole frame for ~1 s on "finding".
- **A, B as type variables in S6-5 to S6-7.** The voice reads `A → B → A` with capitals; on screen they stay capitals and lilac (types), and turn gold only when read as propositions.

## Appendix E: Coverage

| Frame | Slide | Old outline beat | Book pages |
|---|---|---|---|
| F01 | S0.1 | S0.1 | (cold open; p. 33 motivation) |
| F02 | S0.2 | S0.2 | (cold open) |
| F03 | S1.1 | S1.1 | recap of untyped λ (p. 33) |
| F04 | S1.2 | S1.2 | recap; p. 33 |
| F05 | S1.3 | S1.3 | pp. 33–34 (§2.1) |
| F06 | S2.1 | S2.1 | p. 34 (§2.2) |
| F07 | S2.2 | S2.2 | pp. 34–35 |
| F08 | S2.3 | S2.3 | p. 35 |
| F09 | S2.4 | S2.4 | pp. 35–36 |
| F10 | S3.1 | S3.1 | p. 36 (§2.3) |
| F11 | S3.2 | S3.2 | pp. 37–38 |
| F12 | S3.3 | S3.3 | pp. 37–38 |
| F13 | S4.1 | S4.1 | pp. 39–40 (§2.4) |
| F14 | S4.2 | S4.2 | pp. 40–41 |
| F15 | S4.3 | S4.2 (abst) | p. 41 |
| F16 | S4.4 | S4.3 | pp. 41–42 |
| F17 | S4.5 | S4.4 | pp. 42–44 |
| F18 | S5.1 | S5.1 | pp. 44–45 (§2.5) |
| F19 | S5.2 | S5.2 | pp. 45–46 |
| F20 | S6.1 | S6.1 | pp. 46–47 (§2.6) |
| F21 | S6.2 | S6.2 | pp. 47–49 (§2.7) |
| F22 | S6.3 | S6.2 (failure) | pp. 49–50 |
| F23 | S6.4 | S6.3 | pp. 50–51 (§2.8) |
| F24 | S6.5 | S6.4 | pp. 51–52 (§2.9) |
| F25 | S6.6 | S6.5 | pp. 52–53 |
| F26 | S6.7 | S6.5 (pause) | exercises, pp. 66–68 |
| F27 | S7.1 | S7.1 | p. 54 (§2.10) |
| F28 | S7.2 | S7.1 (proof) | pp. 54–55 |
| F29 | S7.3 | S7.2 | pp. 56–57 |
| F30 | S7.4 | S7.3 | pp. 58–59 |
| F31 | S8.1 | S8.1 | pp. 59–61 (§2.11) |
| F32 | S8.2 | S8.2 | pp. 59–60 |
| F33 | S8.3 | S8.3 | pp. 61–62 |
| F34 | S8.4 | S8.4 | pp. 62–63 |
| F35 | S9.1 | S9.1 | p. 63 (§2.12) |
| F36 | S9.2 | S9.2 | p. 63 |
| F37 | S9.3 | S9.3 | pp. 63–64 |
| F38 | S10.1 | S10.1 | pp. 64–66 (§2.13–2.14; numerals from the exercises, p. 66) |
| F39 | S10.2 | S10.2 | pp. 65–66 |
| F40 | S10.3 | S10.3 | p. 65 |
| F41 | S10.4 | S10.4 | pp. 64–65 |
| F42 | S11.1 | S11 | — |

Not used, as in the old outline or newly dropped: the square-root aside (§2.1); the names Plotkin, Schwichtenberg, Wand, Robinson and Gandy on screen; the Algol 60 note; the exercise answers listed in Appendix A.12 other than the pause beat and the numerals' type; the compatibility cases of the Subject Reduction proof.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the type badge and its socket, the context shelf, the three cards and their rules, the Trouble Card, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a crate that must contain itself; the camera falls through crate after crate | — |
| S0-2 | a loading gauge on a dock that turns back the red-tagged crates; a label flips from type to theorem | — |
| S1-1 | the bound variable leaves a socket and the input seats in it; the Church–Rosser diamond | — |
| S1-2 | an extension lead plugged into itself; a step counter rolling on an unchanging Ω | — |
| S1-3 | a function card with a domain socket; 7/2 bouncing off ℕ's socket | — |
| S2-1 | an arrow type as an adapter; adapters nesting; `=α` and `→β` struck | — |
| S2-2 | stencils stamping basic types onto blank crates; a fan of functions; set and crate kept apart by a dashed line | — |
| S2-3 | the two bracket conventions interlocking like two halves of a connector; used arrows peeled off like tape | — |
| S2-4 | abstraction fusing two badges into one arrow badge (plug test in full) | — |
| S3-1 | a spray stencil versus a blank tag | — |
| S3-2 | a patch panel: each type equation a patch cord | — |
| S3-3 | the judgement assembled as a three-field waybill | — |
| S4-1 | a camera pull-back through four nested frames | — |
| S4-2 | each rule's bar as a hatch that opens when the premisses hold | — |
| S4-3 | a dock crane lifting a declaration off the shelf into the λ | — |
| S4-4 | current running through the tree's edges, down and then up | — |
| S4-5 | busbars across the three columns, each row going live at once | — |
| S5-1 | the tree falling onto ruled notebook lines; dependency arcs | `lines` |
| S5-2 | repeated contexts folding into cloth flags with capped poles | — |
| S6-1 | a three-gang socket plate with plugs pulled for each question | — |
| S6-2 | flags hoisted on halyards as goals rise; answers sent down the poles | — |
| S6-3 | a split-flap letter flipping α to β; the plug jams | — |
| S6-4 | an amber tag tied between two goals, cut when the match is shown | — |
| S6-5 | term finding as the photographic negative of type checking | `invert` |
| S6-6 | a gold gel over the derivation; the derivation winding into the term like a tape measure | `tint` |
| S6-7 | one plug into a double adapter; z's plug left hanging | — |
| S7-1 | shadows lifting off the context to show where every wire lands | `shadows-highlights` |
| S7-2 | relay lamps lighting down the derivation | — |
| S7-3 | wires following their tags while the shelf is changed | — |
| S7-4 | keyed connectors: a term's shape seats in one rule only | — |
| S8-1 | the scene drained to grey, the paths still meeting (diamond callback S1-1) | `grayscale` |
| S8-2 | hot-swapping a module into same-shaped bays | — |
| S8-3 | a crate repacked with its label untouched; the key case in four lines | — |
| S8-4 | a battery meter running down; a mains plug that never does | — |
| S9-1 | two badges on tracing paper that cannot coincide | — |
| S9-2 | a label printer feeding blank tape for Ω (counter and crack callbacks) | — |
| S9-3 | badges sliding down reduction arrows and colliding at N (diamond callback S1-1) | — |
| S10-1 | daisy-chained α → α adapters as numerals | — |
| S10-2 | a cable reel unwinding without end; a crate opened first or shipped wrapped (counter callback S1-2) | — |
| S10-3 | a dot field of instances around one principal type (patch-panel callback S3-2) | `dot-grid` |
| S10-4 | a container data plate riveted over a timeline | — |
| S11-1 | the three rules replayed; gauge and label-flip callbacks to S0-2; an empty larger socket | — |
