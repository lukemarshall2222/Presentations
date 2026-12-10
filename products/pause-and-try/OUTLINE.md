# Pause and Try
### Ten worked problems in the untyped lambda calculus
*A worked-problems video for the odd exercises (1.1–1.19) of Chapter 1, "Untyped lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 29–31. The written solutions are in the doc "Chapter 1 Problem Set: Odd Exercises, Worked" (https://claude.ai/artifact/VwoxTnKTztR4QMnQx7awqQ).*

A rendered video (Remotion, 1920×1080) of 26 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound. One frame template repeats for every problem: the question, four seconds to try, the worked answer, and one line in plain words.
- **It is standalone.** It assumes no other video and no series. No callbacks to the explainer on the same chapter. The toolkit slide (S0.2) gives every rule the problems need, stated as plain facts.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "Exercise 1.x", "Notation 1.3.10" or "Corollary 1.9.9". Problems are numbered **1–10** on screen (*Problem k of 10*). The *[Ex. 1.x]* tags in this outline are production notes only.
- **No people** beyond what the recorded voice already names: the voice says "Church–Rosser" (S0.2, S8.2), "Turing's fixed-point combinator" and "Curry's" (S10.2). The screen uses those names only on those slides, as names of results, and draws no figures.
- **Forward references are dropped.** There are none in the recorded voiceover; on screen nothing promises another video.
- **Notation exactly as fixed below** (§0, *Notation on screen*): `λx. M` with a space after the dot, `→β`, `↠β`, `=β`, `=α`, `M[x := N]`, `≡`. Every reduction on screen is the one checked when the video was made (Appendix A).
- **The voiceover is fixed.** Same 26 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s1 (8.32 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "capture" (5.52 s)*). Nothing is scheduled past a scene's recorded end, and nothing moves during a `<gap 4>` except the countdown ring.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Ten pause beats,** one per problem (S1.1, S2.1, S3.1, S4.1, S5.1, S6.1, S7.1, S8.1, S9.1, S10.1), found by the `<gap 4>` that ends each question's recorded voiceover. Each has the 4-second countdown ring; the question card stays still and only the ring moves.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations, after *Sketches Are Cheap* and `REMOTION_GUIDE.md` §11:
  - Each animation shows the step the narration is on: a pair of brackets that can go, a binder catching a variable, an argument dropping into its holes, two reduction paths meeting, a term that never stops growing. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the puzzle card and its strip, the countdown ring, the rule card, binding wires, the answer tile and plain-words line) and callbacks named as callbacks (S4-2 fills S4-1's answer form; S6-2 matches S6-1's dominoes; S9-2 reuses S9-1's two pieces; S11-1 turns over S0-1's ten tiles).
  - The video's world for metaphors is **the puzzle table**: matchsticks, a sliding-tile tray, cipher keys, a grille, a maze, padlocks, a peg board, a crossword, dominoes, a marble run, interlocking pieces. Plain diagram motion (terms morphing, wires, arrows meeting) needs no world.
  - Restraint: at most one moving idea at a time, and it moves only while the narration is on it. Verdicts are a green answer tile or a small red ✗; they are never a slide's main idea except where the answer *is* a verdict (S8.3).
  - The five heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning, for a few seconds:
    - `brightness`: the lamp over the table dims for "four seconds of quiet", so only the ring stays lit (S0-1);
    - `color-key`: the parentheses that can go are tinted one key colour and keyed out of the term (S1-2);
    - `drop-shadow`: the outermost F lifts off the stack, and its shadow swallows everything it is given (S7-2);
    - `radial-progressive-blur`: Church–Rosser's common reduct held sharp while everything round it blurs, as both sides converge on it (S8-2);
    - `linear-progressive-pixelate`: a reduction path that runs forever, coarsening into blocks toward its never-reached end (S9-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D flips and hinges). Parameters of the heavy effects are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.10 lists these.
  - Mono rules: write 1/2, never ½; use ⇒ (not ⟹), and only in captions. Nothing is drawn in the top-right corner while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 8:51 of recorded speech (531.5 s over 26 frames, including the ten 4 s pauses), about **9:08** with ~0.65 s per scene for tails and gaps. 12 sections, 26 slides. |
| **Assumed audience** | Viewers who have just met the untyped lambda calculus (terms, α, substitution, β, normal forms) and want practice. The toolkit slide recaps the rules but does not teach them from scratch. |
| **Thesis** | Ten problems, each in the same order: the question, four seconds for you to try, the worked answer, and one line on why it works. Every answer comes from the same five rules: the writing conventions, renaming, capture-free substitution, the β-step, and what counts as an answer (a normal form, with Church–Rosser behind it). The order of steps changes the work, never the answer. |
| **One-line answer** | Try each one for four seconds, then check the working: five rules are enough for all ten. |

**Terminology (all recapped in S0.2, all already in the recorded voiceover):** redex, β-step (`→β`), reduces to (`↠β`), β-equal (`=β`), α-equivalent (`=α`), substitution (`M[x := N]`), free and bound, β-normal form, strongly normalising, fixed point.

### Notation on screen
- **Terms in JetBrains Mono,** one glyph per cell, `λx. M` with a space after the dot. Application is juxtaposition and groups to the left (`xyz` is `(xy)z`); merged binders are written `λxyz.`.
- **Arrows and equalities:** `→β` one β-step, `↠β` zero or more, `=β` β-equal, `=α` α-equivalent, `≡` the same term (or equal by definition). `:=` defines a name. `M[x := N]` is substitution.
- **Names:** `Ω`, `Δ`, `ΔΔ`; the combinators `K`, `S`, `I`, `B`, `U`, `Z`, `Y` in capitals; `suc`, `zero`, `one`, `two`, `true`, `false`, `iszero` in lower-case mono; `F := λx. false` in S7. Reduction paths use subscripts (`M₀ → M₁ → M₂ → …`).
- **One step of working per line,** each line appearing only when the voice reaches it; a step's justification ("rename first", "K drops its second argument") sits in small grey text to the right of its line. Never more than ~5 lines of working at once; longer derivations scroll up and the oldest line fades.
- **Mono rules:** 1/2, never ½; ⇒, never ⟹, and only in captions (never as a reduction arrow).

### Visual language
- **Canvas:** near-black ground (`#16181d`), warm ink (`#ebe7e0`), dim ink (`#8b919c`) for free variables and notes, hairlines (`#343a46`), flat pastel shapes, rounded cards (`#1b1f27`).
- **Colour code (the explainer's subset, kept from the deck):**
  - **Blue `#6aa9ff`:** the `λx.` binder.
  - **Amber `#ffbf5e`:** the **redex glow** (a call ready to run), and the countdown ring.
  - **Binding wires:** each binder has its own pastel hue, in order of appearance `#5fd3e0`, `#ee8fd8`, `#b39dff`, `#ff9f6b`, joined by thin arcs to the variables it binds; free variables have dangling grey stubs.
  - **Green `#5fd99a`:** the final answer tile, normal forms, ✓.
  - **Red `#ff6b6b`:** capture, a forbidden step, a reduction that never ends, ✗.
  - **Slate `#9aa3b5`:** the question card and its strip.
- **The puzzle table.** The ground reads as the top of a puzzle table only where a slide's prop needs it; props are flat, pale and labelled, and never crowd the terms.
- **Motion rules:** one step of working per beat; in a β-step the argument drops into each hole the bound variable leaves; the question card never moves during the ring.

### Recurring elements
1. **The puzzle card and its strip.** The slate question card, tagged *Problem k of 10* top-left. On each work slide it sits shrunk to a strip along the top, so the question stays visible. How each question card is *presented* is that Q slide's own device.
2. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1 and a small *chime* when it closes. It runs only through the ten `<gap 4>` pauses (and once, as a quick demo, in S0-1). Nothing else is in the top-right while it is up.
3. **The rule card.** The toolkit, printed inside the puzzle box's lid in S0-2. On work slides a small copy sits in the left margin, and the row a step uses glows briefly. The two shortcut chips (*K P Q ↠ P*, *S P Q R ↠ P R (Q R)*) dock on it in S5-2 and flash when they fire in S5-3.
4. **Binding wires.** Thin pastel arcs from a binder to its variables, grey stubs on free ones; shown only where they matter (S2, S3, S10-2).
5. **The answer tile and the plain-words line.** Each final answer lands in a green tile. On each `{t}` cue the *In plain words* line rises along the bottom and stays until the scene ends. The ten tiles come back in S11-1.

### Running examples
Each problem is its own example; the terms are the source's:
- **Writing terms:** `(λx. (((xz)y)(xx)))` and `((λx. (λy. (λz. (z((xy)z)))))(λu. u))` (S1).
- **A renaming with a clash:** `λx. x(λz. y) =α λz. z(λz. y)` (S2).
- **Four substitutions** (S3), **U** `:= (λz. zxz)((λy. xy)x)` and its three paths (S4).
- **K, S, I, B** (S5); **Church numerals** `zero`, `one`, `two` and `suc` (S6); **`true`, `false`, `iszero`** (S7).
- **The loopers** `Ω` and `ΔΔ` (S8); **strong normalisation** of `MN` (S9); **Turing's** `Z := UU` (S10).

### Pause beats (4 s countdown ring each), with the worked answers
The answers were checked when the video was made (in the written solutions doc); keep them exactly.
1. **S1.1, Dropping parentheses.** Remove as many parentheses as the conventions allow from (a) `(λx. (((xz)y)(xx)))` and (b) `((λx. (λy. (λz. (z((xy)z)))))(λu. u))`, and merge the λs. *(a) `λx. xzy(xx)`: the outer pairs go, `(xz)y` groups left on its own, `(xx)` is an argument and keeps its pair. (b) `(λxyz. z(xyz))(λu. u)`: `(xy)z` needs no pair, `z(xyz)` keeps its pair, the three λs merge, and the pair around the λ-term stays, or its body would swallow `(λu. u)`.)*
2. **S2.1, A renaming with a clash.** Show `λx. x(λz. y) =α λz. z(λz. y)`, though `z` is already a binder inside. *(A direct rename x → z is not allowed: the new name may not be a binder inside. Go around: (1) `λz. y =α λu. y` (it binds nothing); (2) `λx. x(λz. y) =α λx. x(λu. y)` (renaming inside a subterm); (3) `λx. x(λu. y) =α λz. z(λu. y)` (now allowed); (4) `λz. z(λu. y) =α λz. z(λz. y)`; chain (2)–(4).)*
3. **S3.1, Four substitutions.** (a) `(λx. y(λy. xy))[y := λz. zx]`, (b) `((xyz)[x := y])[y := z]`, (c) `((λx. xyz)[x := y])[y := z]`, (d) `(λy. yyx)[x := yz]`. *(a) `λv. (λz. zx)(λy. vy)`: rename the outer binder first, or it captures the free x; only the first y is free. (b) `xyz` → `yyz` → `zzz`. (c) `λx. xzz`: the first substitution changes nothing (no free x). (d) `λu. uu(yz)`: rename the binder, or it captures the y of `yz`.)*
4. **S4.1, Every path from U.** `U := (λz. zxz)((λy. xy)x)`: find every redex, all ways to reduce it, and its normal form. *(Two redexes: the whole term (R1) and `(λy. xy)x` (R2). R1 first gives `(λy. xy)x x ((λy. xy)x)`, which finishes in two orders (left copy first, or right copy first); R2 first gives `(λz. zxz)(xx)`, then `xxx(xx)`. Three paths, one normal form: `xxx(xx)`.)*
5. **S5.1, S and K.** `K := λxy. x`, `S := λxyz. xz(yz)`, `I := λx. x`, `B := S(KS)K`. (a) `K P Q ↠β P` and `S P Q R ↠β P R (Q R)`; (b) `S K K ↠β I`; (c) `B U V W ↠β U(VW)`; (d) `S S S K K =β S K K K`. *(a) `K P Q → (λy. P)Q → P`; S hands its third argument to both others. (b) `S K K ↠β λz. K z (K z) ↠β λz. z ≡ I`. (c) `S(KS)K U V W ↠ KS U (KU) V W ↠ S(KU) V W ↠ KU W (VW) ↠ U(VW)`. (d) `S S S K K ↠ S K (SK) K ↠ K K (SKK) ↠ K` and `S K K K ↠ K K (KK) ↠ K`: both reach K.)*
6. **S6.1, The successor.** `suc := λmfx. f(mfx)`, `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`; show `suc zero =β one` and `suc one =β two`. *(`suc zero → λfx. f(zero f x) → λfx. f((λx. x)x) → λfx. fx ≡ one`; `suc one → λfx. f(one f x) → λfx. f((λx. fx)x) → λfx. f(fx) ≡ two`.)*
7. **S7.1, Testing for zero.** `true := λxy. x`, `false := λxy. y`, `iszero := λz. z(λx. false) true`; (a) `iszero zero ↠β true`, (b) `iszero n ↠β false` for every numeral n > 0. *(With `F := λx. false`: (a) `iszero zero → zero F true → (λx. x) true → true`. (b) `iszero n → n F true → (λx. F(F(…(F x)…))) true → F(F(…(F true)…)) → false`: the outermost F throws its argument away.)*
8. **S8.1, Loops with no answer.** `Ω := (λx. xx)(λx. xx)` and `ΔΔ` with `Δ := λx. xxx` do not reduce to a normal form; prove neither is even β-equal to one. *(If `M =β N`, Church–Rosser gives L with `M ↠ L` and `N ↠ L`; if N is a normal form, `L ≡ N`, so `M ↠β N`. So check reducts: Ω's only reduct is Ω; ΔΔ only grows, `ΔΔ → ΔΔΔ → ΔΔΔΔ → …`, and every one still has a redex. Neither reaches a normal form.)*
9. **S9.1, Strong normalisation splits.** If `MN` is strongly normalising, so are `M` and `N`. *(Contrapositive: an infinite path `M₀ → M₁ → …` gives `M₀N → M₁N → …`, and likewise for N. The converse fails: `λx. xx` is a normal form, but `(λx. xx)(λx. xx)` is Ω.)*
10. **S10.1, Turing's fixed point.** `U := λzx. x(zzx)`, `Z := UU`; show `ZM ↠β M(ZM)` for every M. *(`ZM ≡ UUM → (λx. x(UUx))M → M(UUM) ≡ M(ZM)`. Unlike Curry's Y, whose `YM` and `M(YM)` only meet at a common reduct, Z reduces straight to the unfolded form.)*

---

## S0. Intro (~0.75 min)

**S0.1: How this works**
- The title, *Pause and Try*, and its subtitle, *Ten worked problems in the untyped lambda calculus*.
- The four-step strip: **Question → 4 s → Answer → In plain words**.
- The ring demonstrates one quick count, 4, 3, 2, 1: the cue to pause the video and work it out.

*Voiceover (recorded, F01, 12.9 s; cues strip 3.60 · ring 8.32):*
> [warm] Ten problems on the untyped lambda calculus. {strip} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {ring} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- The title sits on the dark table in a pool of lamplight. On "Ten" (0.26 s) ten face-down tiles slide in under it in a row, their backs numbered 1–10.
- strip (3.60 s): four cards lay down left to right, one per word: *Question* on "question," (5.28 s), *4 s* on "four" (6.48 s).
- **`brightness`, the video's only one.** On "quiet." (7.36 s) the lamp dims: the whole table drops to about 40 % brightness, and only the ring, on its own layer top-right, stays lit.
- ring (8.32 s): the ring (recurring element 2) runs one quick demo count, 4, 3, 2, 1, from "That's" (8.32 s) to "out." (10.64 s), labelled *demo*. On "Then" (11.44 s) the lamp comes back up (the effect is off by ~12 s) and the *Answer* card lights; on "together." (12.24 s) the *In plain words* card.

**S0.2: The toolkit**
- The rule card builds row by row, each row with a one-line example:
  1. **Writing terms:** application groups to the left (`xyz` is `(xy)z`); a λ reaches as far right as it can; `λxy. M` is short for `λx. λy. M`.
  2. **Renaming (α):** `λx. M =α λy. M` with `x` renamed to `y`, if `y` is not free in M and `y` is not used as a binder inside M. Renaming may also happen inside any subterm.
  3. **Substitution:** `M[x := N]` replaces only the *free* x's. Before going under a λ that would capture a free variable of N, rename that λ.
  4. **β:** a redex `(λx. M)N` steps to `M[x := N]`. `↠β` means zero or more steps; `=β` means joined by steps in either direction.
  5. **Outcomes:** a **β-normal form** has no redex left. **Church–Rosser:** if two terms are β-equal, they reduce to a common term.

*Voiceover (recorded, F02, 32.1 s; cues r1 2.00 · r2 8.64 · r3 12.64 · r4 15.84 · r5 22.00):*
> Here's everything we'll need. {r1} How terms are written: application groups to the left, and a lambda reaches as far right as it can. {r2} How to rename a variable, without clashing with another name. {r3} How to substitute, without capturing anything. {r4} The beta rule: a function applied to an argument steps to its body, with the argument put in. {r5} And what counts as an answer: a normal form, with no redex left. By Church–Rosser, beta-equal terms always reduce to a common term.

*Animation, slide S0-2 · The toolkit*
- A closed puzzle box (*illustration*) sits on the table. On "everything" (0.40 s) its lid swings open on a CSS 3D hinge; the inside of the lid is the empty rule card, *The toolkit* (recurring element 3).
- r1 (2.00 s): row 1 prints. On "left," (4.96 s) faint ghost brackets settle round `(xy)z` inside `xyz` and fade; on "far" (6.88 s) a thin underline runs from `λx.` rightwards to the end of `λx. M N` (*for example*).
- r2 (8.64 s): row 2, `λx. M =α λy. M`, the two x's retyping as y. On "clashing" (10.88 s) the side condition appears in grey: *y not free in M, not a binder inside M*. r3 (12.64 s): row 3, `M[x := N]`; on "capturing" (14.32 s) a tiny red spark over a λ, and the note *rename it first*.
- r4 (15.84 s): row 4, `(λx. M)N →β M[x := N]`; on "put" (20.96 s) the N drops into the x-slot of M.
- r5 (22.00 s): row 5; on "normal" (24.40 s) a green tag *no redex left*; on "Church–Rosser," (27.44 s) two short arrows from `M` and `N` lean together onto one dot. On "common" (31.04 s) the lid swings half-shut and the card shrinks to its small copy in the left margin, where it stays for the work slides.

---

## S1. Problem 1: Dropping parentheses (~0.8 min) *[Ex. 1.1]*

**S1.1: Q: drop the parentheses** *(pause 1)*
- The question card, *Problem 1 of 10*: two fully parenthesised terms.
  - (a) `(λx. (((xz)y)(xx)))`
  - (b) `((λx. (λy. (λz. (z((xy)z)))))(λu. u))`
- Remove as many parentheses as the conventions allow, and merge the lambdas. *[countdown ring, 4 s]*

*Voiceover (recorded, F03, 15.5 s; cues pause 9.68; gap 4.0 s at 11.47):*
> Problem one. Here are two terms with every parenthesis written in. Remove as many as the conventions allow, and merge the lambdas. {pause} Pause the video and try it. <gap 4>

*Animation, slide S1-1 · Q: drop the parentheses*
- The puzzle card (recurring element 1) slides onto the table. On "Here" (1.52 s) the two terms appear with every parenthesis drawn as a thin curved matchstick, pale wood with an amber head (*illustration*).
- On "every" (3.04 s) a quick count runs along each term, left to right, each pair warming as it is counted, and a tally settles beside it: *(a) 5 pairs*, *(b) 8 pairs*.
- On "Remove" (5.20 s) a caption in matchstick-puzzle style: *Take away as many as you can.* On "merge" (7.92 s) the three λs of (b) get a faint dotted underline.
- pause (9.68 s): the card settles. The countdown ring empties from 11.47 s to 15.46 s; nothing else moves.

**S1.2: W: drop the parentheses**
- (a) The outer pairs go. `(xz)y` loses its parentheses and becomes `xzy` (the left-grouping row of the rule card glows). `(xx)` keeps its own: it is an argument. Green tile: `λx. xzy(xx)`.
- (b) `(xy)z` becomes `xyz`; `z(xyz)` keeps its pair. The three λs slide together into `λxyz.`. The pair around the λ-term stays, or the λ would swallow `(λu. u)`. Green tile: `(λxyz. z(xyz))(λu. u)`.
- **In plain words:** *A parenthesis can go only if the conventions would put it back.*

*Voiceover (recorded, F04, 31.4 s; cues a 1.68 · b1 13.36 · b2 18.88 · t 26.40):*
> Start with a. {a} The outer parentheses go. x z, then y, groups to the left on its own, so those go too. But x x is an argument, so it keeps its brackets. {b1} In b, x y z needs no brackets, but z applied to it does. {b2} The three lambdas merge into one. And the brackets around the whole function stay, or its body would swallow the argument. {t} In plain words: a parenthesis can go only if the conventions would put it back.

*Animation, slide S1-2 · W: drop the parentheses*
- The card shrinks to its strip; term (a) large, its matchsticks now plain brackets. a (1.68 s): on "outer" (1.84 s) the outermost pair and the pair round the λ's body take one flat key tint (a pure magenta, captioned *can go*). **`color-key`, the video's only one:** on "go." (2.88 s) the key colour is keyed out, and the tinted brackets vanish in one stroke, leaving clean gaps that close up.
- On "z," (4.24 s) `(xz)` and on "y," (5.28 s) the pair round `(xz)y` take the tint; on "too." (8.56 s) they are keyed out and `xzy` closes up. On "argument," (10.72 s) the pair of `(xx)` gets a small grey tag *argument* and keeps its plain colour; the green tile `λx. xzy(xx)` lands.
- b1 (13.36 s): term (b). On "b," (13.60 s) its outermost pair is keyed out the same way; on "brackets," (15.84 s) the pair of `(xy)` is keyed out; on "does." (18.12 s) the pair round `xyz` gets the *argument* tag.
- b2 (18.88 s): on "merge" (19.84 s) the pairs opening `(λy.` and `(λz.`, and the pair round the λz body, are keyed out, and `λx. λy. λz.` slide together into `λxyz.`. On "stay," (23.12 s) the pair round the function holds; on "swallow" (24.80 s) a red ghost underline shows the λ's reach running on over `(λu. u)` if that pair were gone, then pulls back. Green tile `(λxyz. z(xyz))(λu. u)`; the effect is off.
- t (26.40 s): the plain-words line rises (recurring element 5).

---

## S2. Problem 2: A renaming that needs a detour (~0.8 min) *[Ex. 1.3]*

**S2.1: Q: a renaming with a clash** *(pause 2)*
- The question card, *Problem 2 of 10*: `λx. x(λz. y)  =α  λz. z(λz. y)`. A small note: *z is already used as a binder inside.*
- Using the renaming rule, show the two terms are α-equivalent. *[countdown ring, 4 s]*

*Voiceover (recorded, F05, 15.1 s; cues pause 10.32; gap 4.0 s at 11.08):*
> Problem two. Using the renaming rule, show these two terms are alpha-equivalent, even though z is already used as a binder inside the first one. {pause} Your turn. <gap 4>

*Animation, slide S2-1 · Q: a renaming with a clash*
- On "renaming" (2.00 s) both terms appear with their binding wires (recurring element 4): λx's hue arcs to its x, the inner λz binds nothing, and y has a grey stub.
- **The device: the same skeleton.** On "alpha-equivalent," (4.88 s) the left term's wires lift off as a wire-only outline and slide across onto the right term, where they fit exactly: *same shape, different names*. The outline fades back.
- On "already" (7.04 s) the inner `λz` of the left term gets an amber outline and the note appears: *z is already a binder inside*.
- pause (10.32 s): the countdown ring empties from 11.08 s to 15.07 s; nothing else moves.

**S2.2: W: go around the clash**
- The direct rename x → z is not allowed: the new name can't already be a binder inside. Red ✗.
- The detour, one line per beat, with binding wires recoloured as each name changes:
  ```
  1. λz. y         =α  λu. y           rename the inner binder; it binds nothing
  2. λx. x(λz. y)  =α  λx. x(λu. y)    renaming inside a subterm
  3. λx. x(λu. y)  =α  λz. z(λu. y)    now x → z is allowed
  4. λz. z(λu. y)  =α  λz. z(λz. y)    rename u back to z, inside
  ```
- Chain 2, 3, 4. Green tile: `λx. x(λz. y) =α λz. z(λz. y)`.
- **In plain words:** *When a name is in the way, move it, do the rename, and move it back.*

*Voiceover (recorded, F06, 32.5 s; cues s1 8.32 · s2 14.40 · s3 17.36 · s4 21.44 · s5 24.08 · t 26.80):*
> Renaming x to z directly is not allowed: the new name can't already be a binder inside. So go around. {s1} First, rename the inner z to a fresh u. It binds nothing, so that's safe. {s2} The rule lets us do that inside the bigger term. {s3} Now nothing is in the way, so rename x to z. {s4} Then rename u back to z. {s5} Chain the steps together, and you're done. {t} In plain words: when a name is in the way, move it, do the rename, and move it back.

*Animation, slide S2-2 · W: go around the clash*
- The strip at top. Below it, a small sliding-tile tray (*illustration*) with two slots, *outer binder* holding the tile `x` and *inner binder* holding `z`. On "directly" (1.76 s) the `x` tile slides towards the name `z` and, on "allowed:" (2.72 s), bumps against the `z` tile and stops: a red ✗, *z is a binder inside*.
- On "around." (7.36 s) a spare slot opens beside the tray holding a fresh tile `u`, the tray's one empty space. s1 (8.32 s): on "u." (11.20 s) the inner tiles swap, `z` out and `u` in, and line 1 writes itself; on "nothing," (12.48 s) the inner λu shows no wire.
- s2 (14.4 s): line 2; on "inside" (15.60 s) the inner part of the bigger term outlines, the change made in place.
- s3 (17.36 s): on "x" (20.16 s) the `x` tile now slides into the name `z`, and line 3 writes itself, the outer wire keeping its hue. s4 (21.44 s): on "back" (22.88 s) `u` slides back out and `z` back in: line 4.
- s5 (24.08 s): on "together," (24.76 s) lines 2–4 link with `=α` into the green tile. t (26.80 s): the plain-words line.

---

## S3. Problem 3: Four substitutions (~1.0 min) *[Ex. 1.5]*

**S3.1: Q: four substitutions** *(pause 3)*
- The question card, *Problem 3 of 10*:
  - (a) `(λx. y(λy. xy))[y := λz. zx]`
  - (b) `((xyz)[x := y])[y := z]`
  - (c) `((λx. xyz)[x := y])[y := z]`
  - (d) `(λy. yyx)[x := yz]`
- Work them out; watch for variables that could get captured. *[countdown ring, 4 s]*

*Voiceover (recorded, F07, 11.6 s; cues pause 6.96; gap 4.0 s at 7.63):*
> Problem three. Work out these four substitutions. Watch for variables that could get captured. {pause} Try it. <gap 4>

*Animation, slide S3-1 · Q: four substitutions*
- **The device: cipher keys.** On "four" (2.40 s) four small cards land in a 2×2, each a term with a cryptogram-style key strip under it: (a) `y ↦ λz. zx`; (b) and (c) two strips in order, `x ↦ y` then `y ↦ z`; (d) `x ↦ yz`.
- On "captured." (5.84 s) a short caption pins under the cards: *watch for capture*. Nothing is applied.
- pause (6.96 s): the countdown ring empties from 7.63 s to 11.62 s; nothing else moves.

**S3.2: W: substitutions (a) and (b)**
- (a) The free `x` in `λz. zx` would be caught by the outer `λx`. Rename that binder to `v` first, then substitute only the free `y`. The bound `y` in `λy. vy` stays untouched. Green tile: `λv. (λz. zx)(λy. vy)`.
- (b) `xyz` → `yyz` → `zzz`. Green tile: `zzz`.

*Voiceover (recorded, F08, 22.6 s; cues ren 6.48 · res 9.20 · b 16.72):*
> In a, the term going in has a free x, and the outer lambda x would capture it. {ren} So rename that binder to v first. {res} Then only the first y is free, so only it gets replaced. The y inside is bound, and stays put. {b} In b, the x becomes y, then every y becomes z: z z z.

*Animation, slide S3-2 · W: substitutions (a) and (b)*
- (a) with its wires. On "free" (2.67 s) the incoming `λz. zx` hovers over the first `y`, its `x` showing a grey free stub. **The device: a wire that snaps.** On "capture" (5.52 s) the outer λx's wire swings across and snaps onto that x, with a red spark: *captured*. The snap undoes itself.
- ren (6.48 s): on "v" (7.92 s) the binder and its bound x retype as `v`, the wire keeping its hue: `λv. y(λy. vy)`.
- res (9.20 s): on "first" (10.08 s) the first `y` is circled (grey stub: free); on "replaced." (12.56 s) `(λz. zx)` drops into its place; on "bound," (14.72 s) the inner `y` glints along its wire to `λy` and does not move. Green tile `λv. (λz. zx)(λy. vy)`.
- b (16.72 s): `xyz`; on "becomes" (18.08 s) the x retypes: `yyz`; on "every" (19.52 s) both y's retype together: `zzz`, green.

**S3.3: W: substitutions (c) and (d)**
- (c) The first substitution does nothing (there is no free x): `λx. xyz`. The second gives `λx. xzz`. Green tile: `λx. xzz`.
- (d) `yz` has a free `y`, and the binder is `y`. Rename it to `u` first. Green tile: `λu. uu(yz)`.
- **In plain words:** *Substitute only free variables, and rename any λ that would capture one.*

*Voiceover (recorded, F09, 23.4 s; cues c2 5.28 · d 8.72 · d2 13.52 · t 17.20):*
> In c, the x is bound, so the first substitution changes nothing. {c2} The second one replaces the free y with z. {d} In d, the y in y z would be captured by the lambda y. {d2} So rename the binder to u, then substitute. {t} In plain words: substitute only free variables, and rename any lambda that would capture one.

*Animation, slide S3-3 · W: substitutions (c) and (d)*
- **The device: a grille.** (c) `λx. xyz`. On "bound," (1.76 s) a card with holes cut only over the free variables (a Cardan grille, *illustration*) lays over the term: holes over `y` and `z`, solid card over both x's. On "first" (2.92 s) the key `x ↦ y` slides across the grille and finds no hole for x: *changes nothing*.
- c2 (5.28 s): the key `y ↦ z`; on "free" (6.72 s) it reaches the y through its hole and the y retypes as z: `λx. xzz`, green. The grille lifts away.
- d (8.72 s): (d) with its wires. On "captured" (11.64 s) the incoming `yz` slides into x's place and the λy's wire hue floods into its `y`, which turns that hue under a red outline: *captured*.
- d2 (13.52 s): the `yz` backs out. On "u," (15.04 s) the binder and its two bound y's retype as `u`, with a new hue; on "substitute." (15.92 s) `yz` drops in, keeping its grey stub: `λu. uu(yz)`, green.
- t (17.20 s): the plain-words line.

---

## S4. Problem 4: Every path from U (~0.8 min) *[Ex. 1.7]*

**S4.1: Q: every path from U** *(pause 4)*
- The question card, *Problem 4 of 10*: `U := (λz. zxz)((λy. xy)x)`.
- Find every redex in U, all the ways to reduce it, and its normal form. *[countdown ring, 4 s]*

*Voiceover (recorded, F10, 13.0 s; cues pause 8.40; gap 4.0 s at 8.99):*
> Problem four. Find every redex in U. Then find all the ways to reduce it, and its normal form. {pause} Try it. <gap 4>

*Animation, slide S4-1 · Q: every path from U*
- U on the card. **The device: a puzzle-magazine answer form.** Under it, three blank lines appear on their words: *redexes: ___* on "redex" (2.32 s), *ways to reduce: ___* on "ways" (5.28 s), *normal form: ___* on "normal" (7.04 s). Nothing is filled in.
- pause (8.40 s): the countdown ring empties from 8.99 s to 12.98 s; nothing else moves.

**S4.2: W: three paths, one answer**
- Two amber glows: the whole term (**R1**) and the argument `(λy. xy)x` (**R2**). `zxz` and `xy` don't glow: they apply variables, not λs.
- The reduction graph from U:
  ```
  U ──R1──▶ (λy. xy)x x ((λy. xy)x) ──left copy──▶  xx x ((λy. xy)x) ──▶ xxx(xx)
                                     └─right copy─▶ (λy. xy)x x (xx) ──▶ xxx(xx)
  U ──R2──▶ (λz. zxz)(xx) ──────────────────────────────────────────────▶ xxx(xx)
  ```
- All three paths meet at one green node: `xxx(xx)`, the β-normal form.
- **In plain words:** *The order changes the amount of work, not the answer.*

*Voiceover (recorded, F11, 33.0 s; cues glow 1.36 · first 6.24 · split 16.88 · meet 22.64 · t 28.08):*
> Here's U. {glow} There are two redexes: the whole term, and the argument inside it. {first} Contract the outside first, and the argument is copied twice. Contract the inside first, and you get lambda z, z x z, applied to x x. {split} The copied version can finish in two orders: left copy first, or right copy first. {meet} Three paths, one answer: x x x, applied to x x. {t} In plain words: the order changes the amount of work, not the answer.

*Animation, slide S4-2 · W: three paths, one answer*
- **The device: a maze.** On "Here's" (0.00 s) U stands at the entrance of a small hairline maze (*illustration*). glow (1.36 s): on "whole" (3.24 s) the whole term glows amber, R1; on "argument" (4.40 s) `(λy. xy)x` glows, R2; `zxz` and `xy` stay plain.
- first (6.24 s): R1's corridor opens; on "copied" (8.80 s) its first room holds `(λy. xy)x x ((λy. xy)x)`, both copies amber. On "inside" (10.80 s) R2's corridor opens; on "lambda" (12.64 s) its room holds `(λz. zxz)(xx)`.
- split (16.88 s): the copied room's corridor forks: on "left" (19.60 s) `xx x ((λy. xy)x)`, on "right" (21.04 s) `(λy. xy)x x (xx)`.
- meet (22.64 s): on "Three" (22.64 s) all three corridors light, and on "answer:" (23.92 s) they reach one green exit, `xxx(xx)`. Callback to S4-1: the answer form fills in, *2 · 3 · xxx(xx)*. t (28.08 s): the plain-words line.

---

## S5. Problem 5: S and K (~1.1 min) *[Ex. 1.9]*

**S5.1: Q: S and K** *(pause 5)*
- The question card, *Problem 5 of 10*: `K := λxy. x`, `S := λxyz. xz(yz)`, `I := λx. x`, `B := S(KS)K`.
  - (a) `K P Q ↠β P` and `S P Q R ↠β P R (Q R)`
  - (b) `S K K ↠β I`
  - (c) `B U V W ↠β U(VW)`
  - (d) `S S S K K =β S K K K`
- Check what K and S do with their arguments, then use that to prove the other three facts. *[countdown ring, 4 s]*

*Voiceover (recorded, F12, 16.2 s; cues pause 11.64; gap 4.0 s at 12.20):*
> Problem five. Here are two famous combinators, K and S. Check what each one does with its arguments, then use that to prove the other three facts. {pause} Try it. <gap 4>

*Animation, slide S5-1 · Q: S and K*
- On "K" (4.00 s) and "S." (4.80 s) the two definitions slide in as the card's headline; I and B sit smaller below them.
- **The device: padlocks.** On "Check" (5.84 s) fact (a) appears, open. On "use" (8.72 s) a small key is drawn out of (a); on "three" (10.32 s) facts (b), (c) and (d) appear, each with a small closed padlock (*illustration*), and the key hangs beside them. Nothing unlocks.
- pause (11.64 s): the countdown ring empties from 12.20 s to 16.20 s; nothing else moves.

**S5.2: W: what K and S do**
- (a) `K P Q → (λy. P)Q → P`, and `S P Q R → … → P R (Q R)`, one argument per step.
- The two results become shortcut chips, **K P Q ↠ P** and **S P Q R ↠ P R (Q R)**, which dock on the rule card.
- (b) `S K K →β (λyz. K z (y z)) K →β λz. K z (K z)`; the K chip finishes the inside: `↠β λz. z ≡ I`. Green tile.

*Voiceover (recorded, F13, 20.2 s; cues s 3.36 · chips 7.36 · b 10.64 · b2 15.44):*
> K takes two arguments, and keeps the first. {s} S takes three, and hands the third one to both of the others. {chips} Those two facts are our shortcuts from here on. {b} S K K only has two arguments, so S fires partway. {b2} Then the K shortcut finishes the inside. What's left is the identity.

*Animation, slide S5-2 · W: what K and S do*
- **The device: a peg board.** K is a small board with two peg holes (*illustration*), labelled `λxy.`. On "two" (0.64 s) pegs P and Q drop into its holes; on "keeps" (1.84 s) Q drops through the board and off the table, and P stays: `K P Q → (λy. P)Q → P`.
- s (3.36 s): S, a board with three holes; on "three," (3.92 s) pegs P, Q, R drop in; on "both" (5.84 s) the R peg splits into two, one copy beside P and one beside Q: `S P Q R ↠ P R (Q R)`.
- chips (7.36 s): on "shortcuts" (8.80 s) the two results shrink into chips and dock on the rule card (recurring element 3).
- b (10.64 s): S's board with K and K in two holes and the third empty; on "partway." (14.32 s) a `z` fills the empty hole as a binder: `λz. K z (K z)`. b2 (15.44 s): on "shortcut" (16.28 s) the K chip glows and both `K z (K z)` pegs collapse to `z`; on "identity." (19.28 s) the green tile `λz. z ≡ I`.

**S5.3: W: B composes; both sides meet at K**
- (c) Four steps, each using a chip:
  ```
  B U V W  ≡  S(KS)K U V W
           ↠  KS U (KU) V W
           ↠  S(KU) V W
           ↠  KU W (VW)
           ↠  U(VW)
  ```
  B is composition: apply V, then U. Green tile.
- (d) Both sides reduce to K:
  ```
  S S S K K  ↠  S K (SK) K  ↠  K K (SKK)  ↠  K
  S K K K    ↠  K K (KK)    ↠  K
  ```
  so `S S S K K =β S K K K`.
- **In plain words:** *Once you know what S and K do, everything else is bookkeeping.*

*Voiceover (recorded, F14, 27.3 s; cues c1 1.84 · c2 4.08 · dl 10.96 · dr 16.40 · meet 19.28 · t 22.24):*
> For B, write it out. {c1} Fire S, then K. {c2} Fire S again, then K. B is composition: apply V, then U. {dl} For d, reduce the left side: S, then S again, then K. {dr} The right side takes one S, then a K. {meet} Both end at K, so they're beta-equal. {t} In plain words: once you know what S and K do, everything else is bookkeeping.

*Animation, slide S5-3 · W: B composes; both sides meet at K*
- (c): on "write" (0.88 s) `B U V W ≡ S(KS)K U V W`. c1 (1.84 s): on "S," (2.64 s) the S chip on the rule card flashes and the line steps to `KS U (KU) V W`; on "K." (3.52 s) the K chip, `S(KU) V W`. c2 (4.08 s): on "S" (4.80 s) S again, `KU W (VW)`; on "K." (5.84 s) K, `U(VW)`, green.
- On "composition:" (7.44 s) W sits alone; on "V," (9.04 s) an arrow labelled V carries it one step right, on "U." (10.00 s) an arrow labelled U one more: *apply V, then U*.
- **The device: a crossword.** dl (10.96 s): a small grid (*illustration*); the left side, `S S S K K`, is written down a column, one step per cell: on "S," (13.60 s) `S K (SK) K`, on "S" (14.40 s) `K K (SKK)`, on "K." (15.44 s) the last cell, `K`.
- dr (16.40 s): the right side, `S K K K`, is written across a row: on "S," (17.68 s) `K K (KK)`, on "K." (18.40 s) its last cell, which is the very cell the column ended in.
- meet (19.28 s): on "Both" (19.28 s) the shared cell turns green; on "beta-equal." (20.88 s) `S S S K K =β S K K K` across the top of the grid. t (22.24 s): the plain-words line.

---

## S6. Problem 6: The successor (~0.7 min) *[Ex. 1.11]*

**S6.1: Q: the successor** *(pause 6)*
- The question card, *Problem 6 of 10*: `suc := λmfx. f(mfx)`, `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`.
- Numbers as functions: n means apply f to x, n times. Show that `suc zero =β one` and `suc one =β two`. *[countdown ring, 4 s]*

*Voiceover (recorded, F15, 18.4 s; cues pause 13.76; gap 4.0 s at 14.37):*
> Problem six. Numbers can be written as functions: n means, apply f to x, n times. Show that successor of zero is one, and successor of one is two. {pause} Try it. <gap 4>

*Animation, slide S6-1 · Q: the successor*
- **The device: dominoes.** On "functions:" (2.96 s) three domino tiles, *zero*, *one* and *two* (*illustration*): each tile's right half holds an `x`, its left half holds pips. On "f" (5.92 s) a pip is labelled `f`; on "times." (7.36 s) the pips fill, none, one, two, and each tile's term appears under it: `λfx. x`, `λfx. fx`, `λfx. f(fx)`.
- On "successor" (9.04 s) `suc := λmfx. f(mfx)` slides in above the tiles; on "one," (10.64 s) the goal `suc zero =β one ?`, on "two." (12.88 s) `suc one =β two ?`.
- pause (13.76 s): the countdown ring empties from 14.37 s to 18.36 s; nothing else moves.

**S6.2: W: one more f**
- Two short columns, three steps each:
  ```
  suc zero  →  λfx. f(zero f x)  →  λfx. f((λx. x)x)   →  λfx. fx       ≡ one
  suc one   →  λfx. f(one f x)   →  λfx. f((λx. fx)x)  →  λfx. f(fx)    ≡ two
  ```
- Successor lets m do its applications on the inside, then adds one more f on the outside.
- **In plain words:** *suc runs the number, then adds one more f.*

*Voiceover (recorded, F16, 22.1 s; cues a 6.56 · b 11.76 · t 17.36):*
> Successor lets m do its applications on the inside, then adds one more f on the outside. {a} Zero's inside collapses to x, leaving f of x. That's one. {b} One's inside collapses to f of x, leaving f of f of x. That's two. {t} In plain words: successor runs the number, then adds one more f.

*Animation, slide S6-2 · W: one more f*
- **The device: one more frame.** `suc := λmfx. f(mfx)`. On "inside," (2.56 s) its `mfx` lifts into an inner panel; on "outside." (5.36 s) a single frame labelled `f` fits round the panel: *one more f*.
- a (6.56 s): `suc zero →β λfx. f(zero f x)`, the panel holding `zero f x`. On "collapses" (7.68 s) the panel shrinks through `(λx. x)x` to `x`; on "one." (10.80 s) the framed `λfx. fx` lands green beside S6-1's *one* domino (callback), which matches it.
- b (11.76 s): `suc one →β λfx. f(one f x)`; on "collapses" (12.56 s) the panel shrinks through `(λx. fx)x` to `fx`; on "two." (16.40 s) `λfx. f(fx)`, two frames deep, green beside the *two* domino.
- t (17.36 s): the plain-words line.

---

## S7. Problem 7: Testing for zero (~0.6 min) *[Ex. 1.13]*

**S7.1: Q: testing for zero** *(pause 7)*
- The question card, *Problem 7 of 10*: `true := λxy. x`, `false := λxy. y`, `iszero := λz. z(λx. false) true`.
  - (a) `iszero zero` reduces to `true`.
  - (b) `iszero n` reduces to `false` for every numeral n > 0 (n copies of f).
- *[countdown ring, 4 s]*

*Voiceover (recorded, F17, 13.1 s; cues pause 8.40; gap 4.0 s at 9.09):*
> Problem seven. Show that is-zero of zero gives true, and is-zero of any bigger number gives false. {pause} Try it. <gap 4>

*Animation, slide S7-1 · Q: testing for zero*
- On "is-zero" (2.16 s) the definition of `iszero` and goals (a) and (b) appear on the card.
- **The device: marble-run tiles.** Beside it, `true` and `false` are two small marble-run switch tiles (*illustration*), each with two exits marked *1st* and *2nd*. On "true," (4.00 s) a marble rolls through `true := λxy. x` and leaves by the first exit; on "false." (7.36 s) another rolls through `false := λxy. y` and leaves by the second.
- pause (8.40 s): the countdown ring empties from 9.09 s to 13.09 s; nothing else moves.

**S7.2: W: one F is enough**
- A label pins `F := λx. false`: it ignores its input.
- (a) `iszero zero → zero F true → (λx. x) true → true`. Green tile.
- (b) `iszero n → n F true → (λx. F(F(…(F x)…))) true → F(F(…(F true)…)) → false`: the outermost F throws away what it is given. Green tile.
- **In plain words:** *One F is enough to turn anything into false.*

*Voiceover (recorded, F18, 25.6 s; cues a 4.64 · b 10.40 · outer 14.24 · false 16.80 · t 21.12):*
> Call the function that ignores its input and returns false, F. {a} Zero applies F no times, so the starting value, true, comes straight back. {b} Any bigger number applies F to true, at least once. {outer} So there's always an F on the outside. {false} And that F throws away whatever it's given, and returns false. {t} In plain words: one F is enough to turn anything into false.

*Animation, slide S7-2 · W: one F is enough*
- On "F." (3.60 s) a small pinned label: `F := λx. false`, *ignores its input*.
- a (4.64 s): `iszero zero → zero F true → (λx. x) true`; on "no" (5.92 s) an empty dashed outline where F's would stack; on "back." (9.44 s) `true`, green.
- b (10.40 s): `iszero n → n F true → F(F(…(F true)…))`, drawn as flat F tiles stacked on a `true` tile, *n ≥ 1*; on "once." (13.44 s) the stack shows at least one tile.
- **`drop-shadow`, the video's only one.** outer (14.24 s): on "outside." (15.76 s) the outermost F tile lifts off the stack, its shadow widening and softening as it rises. false (16.80 s): on "throws" (17.60 s) the shadow spreads over the whole inner stack, which darkens and fades away inside it; on "false." (20.16 s) the tile settles alone as `false`, green, and the shadow is gone.
- t (21.12 s): the plain-words line.

---

## S8. Problem 8: Loops with no answer (~0.9 min) *[Ex. 1.15]*

**S8.1: Q: loops with no answer** *(pause 8)*
- The question card, *Problem 8 of 10*: `Ω := (λx. xx)(λx. xx)` and `ΔΔ`, with `Δ := λx. xxx`. Two lines below:
  - *does not reduce to a normal form* (given)
  - *is not even β-equal to one*: **prove this**
- *[countdown ring, 4 s]*

*Voiceover (recorded, F19, 15.5 s; cues pause 10.88; gap 4.0 s at 11.55):*
> Problem eight. Omega and delta-delta never reduce to a normal form. Prove something stronger: neither one is even beta-equal to a normal form. {pause} Try it. <gap 4>

*Animation, slide S8-1 · Q: loops with no answer*
- On "Omega" (1.52 s) the two terms appear. On "never" (3.28 s) the first line: each term with `↠β` to a dashed box *normal form*, crossed through, tagged *given*.
- **The device: an arrow that learns to go backwards.** On "stronger:" (6.32 s) the second line slides in under the first; on "beta-equal" (8.64 s) its arrow bends into a zigzag of forward and backward steps, `=β`, and the line reads *not even β-equal to one: prove this*.
- pause (10.88 s): the countdown ring empties from 11.55 s to 15.54 s; nothing else moves.

**S8.2: W: the bridge**
- `M =β N` is a zig-zag of steps, forwards and backwards.
- By Church–Rosser, `M ↠ L` and `N ↠ L` for some L.
- If N is a normal form, it only reduces to itself, so `L ≡ N`, and `M ↠β N`.

*Voiceover (recorded, F20, 17.5 s; cues cr 4.64 · nf 7.32 · so 13.12):*
> Being beta-equal allows steps backwards, as well as forwards. {cr} But Church–Rosser gives a common reduct. {nf} And a normal form can only reduce to itself, so that reduct is the normal form. {so} So if a term is beta-equal to a normal form, it reduces to it.

*Animation, slide S8-2 · W: the bridge*
- M and N with a zigzag of steps between them. On "backwards," (2.24 s) the backward steps light; on "forwards." (3.52 s) the forward ones.
- **`radial-progressive-blur`, the video's only one.** cr (4.64 s): two reduction arrows run down from M and from N; on "common" (6.16 s) they meet at L, and the blur rises outward from L: the zigzag, M and N go soft by degrees while L stays sharp, the one point both sides reach.
- nf (7.32 s): N is tagged *normal form*, green, with no arrow leaving it. On "itself," (9.48 s) L slides up onto N and they merge: `L ≡ N`. The blur eases off by about 12 s.
- so (13.12 s): on "reduces" (16.40 s) the zigzag straightens into one forward arrow: `M ↠β N`.

**S8.3: W: what the loopers reduce to**
- Ω has exactly one redex, which steps back to Ω. Its list of reducts reads `{ Ω }`. Red ✗: no normal form.
- ΔΔ: one redex at a time, the leftmost ΔΔ. It steps `ΔΔ → ΔΔΔ → ΔΔΔΔ → …`, and every term still has a redex. Red ✗.
- **In plain words:** *If it's equal to an answer, it reduces to that answer, and these two never do.*

*Voiceover (recorded, F21, 22.4 s; cues om 5.44 · dd 8.56 · dd2 13.12 · t 15.84):*
> So we only have to check what each term reduces to. Omega has one redex, {om} and it gives back omega. Nothing else. {dd} Delta-delta only ever grows, by one more delta each step, {dd2} and every one of those still has a redex. {t} In plain words: if it's equal to an answer, it reduces to that answer, and these two never do.

*Animation, slide S8-3 · W: what the loopers reduce to*
- On "check" (1.20 s) two lists open, *reducts of Ω* and *reducts of ΔΔ*. On "redex," (4.72 s) Ω glows amber: the whole term is its only redex.
- **The device: a tile that turns over to the same face.** om (5.44 s): the Ω tile flips over on a CSS 3D hinge, and on "omega." (6.40 s) its back shows the same `(λx. xx)(λx. xx)`; the list reads `{ Ω }`; on "Nothing" (7.36 s) a red ✗, *no normal form*.
- dd (8.56 s): `ΔΔ`. On "grows," (10.16 s) a Δ tile slides in at the right, `ΔΔΔ`; on "step," (12.32 s) another, `ΔΔΔΔ`, and a "…".
- dd2 (13.12 s): on "still" (14.16 s) the leftmost `ΔΔ` of each line glows amber at once; red ✗. t (15.84 s): the plain-words line.

---

## S9. Problem 9: Strong normalisation splits (~0.6 min) *[Ex. 1.17]*

**S9.1: Q: strong normalisation splits** *(pause 9)*
- The question card, *Problem 9 of 10*: *If `MN` is strongly normalising, then `M` and `N` are too.* A subtitle explains the term: *strongly normalising means no reduction goes on forever.*
- *[countdown ring, 4 s]*

*Voiceover (recorded, F22, 13.3 s; cues pause 8.76; gap 4.0 s at 9.33):*
> Problem nine. Prove that if M applied to N can't reduce forever, then neither M nor N can on its own. {pause} Try it. <gap 4>

*Animation, slide S9-1 · Q: strong normalisation splits*
- **The device: two interlocking pieces.** On "M" (2.32 s) a puzzle piece `M` lies on the table; on "N" (3.20 s) a piece `N` locks into its right side: `MN` (*illustration*). The subtitle appears under them.
- On "forever," (4.40 s) a short path of steps runs out of `MN` and stops at a dot: *always ends*.
- On "neither" (5.56 s) the pieces part a little; a "?" rises over M on "M" (6.00 s) and over N on "N" (6.72 s).
- pause (8.76 s): the countdown ring empties from 9.33 s to 13.32 s; nothing else moves.

**S9.2: W: carry the other part along**
- Turn it around: suppose M has an infinite path `M₀ → M₁ → M₂ → …`. Carry N along on the right: `M₀N → M₁N → M₂N → …` never ends. The same works for N: `MN₀ → MN₁ → …`.
- So if MN can't run forever, neither can its parts.
- The converse fails: `λx. xx` is a normal form on its own, but `(λx. xx)(λx. xx)` is Ω.
- **In plain words:** *A term that can't run forever can't contain a part that can.*

*Voiceover (recorded, F23, 25.3 s; cues mn 4.24 · n 9.44 · so 11.12 · conv 15.60 · t 20.16):*
> Turn it around. Suppose M could reduce forever. {mn} Then M applied to N could too: just keep working on the M part. {n} The same goes for N. {so} So if M N can't run forever, neither can its parts. {conv} The reverse isn't true: two harmless halves can make omega. {t} In plain words: a term that can't run forever can't contain a part that can.

*Animation, slide S9-2 · W: carry the other part along*
- On "Suppose" (1.44 s) the piece M alone. **`linear-progressive-pixelate`, the video's only one.** On "forever." (3.20 s) a path `M₀ → M₁ → M₂ → …` runs out to the right and coarsens into larger and larger blocks towards the edge: it never resolves into an end.
- mn (4.24 s): on "N" (5.68 s) a copy of the N piece clicks onto every term of the path, `M₀N → M₁N → M₂N → …` (callback to S9-1's pieces), and the pixelated tail runs on; on "M" (8.32 s) the M half of each term glows: *work on the M part*. The effect is off by about 9 s.
- n (9.44 s): on "N." (10.24 s) the mirror row, `MN₀ → MN₁ → …`, drawn plain. so (11.12 s): on "parts." (14.72 s) the caption *MN can't run forever ⇒ neither can M or N*, green.
- conv (15.6 s): on "harmless" (17.60 s) two `λx. xx` pieces, each tagged *normal form*, green; on "omega." (19.04 s) they lock together into `(λx. xx)(λx. xx) = Ω`, red: *the converse fails*. t (20.16 s): the plain-words line.

---

## S10. Problem 10: Turing's fixed point (~0.7 min) *[Ex. 1.19]*

**S10.1: Q: Turing's fixed point** *(pause 10)*
- The question card, *Problem 10 of 10*: `U := λzx. x(zzx)`, `Z := UU`. Show that `ZM ↠β M(ZM)` for every M.
- That makes `ZM` a fixed point of M. *[countdown ring, 4 s]*

*Voiceover (recorded, F24, 16.0 s; cues pause 11.36; gap 4.0 s at 11.96):*
> Last one, problem ten. Show that Z M reduces to M, applied to Z M, for any term M. That makes Z M a fixed point of M. {pause} Try it. <gap 4>

*Animation, slide S10-1 · Q: Turing's fixed point*
- U and Z on the card. On "reduces" (3.84 s) the goal, `ZM ↠β M(ZM) ?`.
- **The device: a pin.** On "fixed" (9.84 s) a pushpin (*illustration*) goes through `ZM` on both sides of the goal, and the M on the right wraps round its pinned copy without moving it: *a fixed point of M*.
- pause (11.36 s): the countdown ring empties from 11.96 s to 15.96 s; nothing else moves.

**S10.2: W: Z makes a copy of itself**
- Three steps, with the argument dropping in each time:
  ```
  ZM  ≡  UUM  ≡  (λzx. x(zzx)) U M
      →β (λx. x(UUx)) M        z := U   (no renaming: U is closed)
      →β M(UUM)                x := M
      ≡  M(ZM)
  ```
  Green tile.
- A one-line caption: *Curry's Y only meets M(YM) at a common reduct; Turing's Z reduces straight to it.*
- **In plain words:** *Self-application lets a term make a copy of itself.*

*Voiceover (recorded, F25, 26.7 s; cues z 2.08 · x 7.20 · zm 9.44 · curry 15.60 · t 22.32):*
> Unfold the definitions. {z} U gets a copy of itself as z, and rebuilds U U inside. {x} Then M goes in for x. {zm} And U U is Z. So Z M has become M, applied to Z M. {curry} This is Turing's fixed-point combinator. Unlike Curry's, it reduces straight to the unfolded form. {t} In plain words: self-application lets a term make a copy of itself.

*Animation, slide S10-2 · W: Z makes a copy of itself*
- On "Unfold" (0.00 s) `ZM ≡ UUM ≡ (λzx. x(zzx)) U M`, with binding wires; the two z's of the body are empty dashed slots.
- **The device: a copy run off.** z (2.08 s): on "copy" (2.84 s) a light bar sweeps across the second U, as in a copier, and two copies lift off it; on "rebuilds" (4.72 s) they drop into the two z slots: `→β (λx. x(UUx)) M`, grey note *no renaming: U is closed*.
- x (7.20 s): on "x." (8.72 s) M drops into both x slots: `→β M(UUM)`.
- zm (9.44 s): on "Z." (10.56 s) the inner `UU` fuses into a single `Z`; on "M." (14.72 s) `≡ M(ZM)`, green.
- curry (15.6 s): on "Turing's" (16.00 s) a side panel: `ZM` with one straight arrow to `M(ZM)`; on "Curry's," (18.72 s) beside it, `YM` and `M(YM)` with two arrows down to a common reduct, captioned *Curry's Y only meets M(YM) at a common reduct*; on "straight" (20.20 s) Z's arrow brightens. t (22.32 s): the plain-words line.

---

## S11. Outro (~0.15 min)

**S11.1: Ten answers**
- The ten answers, all green: ten ticks.
- If one tripped you up, go back to its four seconds and try it again before watching the answer.
- Final card: the title, with the countdown ring as its logo.

*Voiceover (recorded, F26, 9.0 s; cues back 1.52 · title 7.28):*
> That's all ten. {back} If one tripped you up, go back to its four seconds, and try it again before watching the answer. {title} Pause, and try.

*Animation, slide S11-1 · Ten answers*
- Callback to S0-1: the ten face-down tiles return. On "all" (0.40 s) they turn over in a quick ripple, each showing its problem's green answer tile, and close up into one 5×2 tray.
- back (1.52 s): on "tripped" (1.92 s) one tile lifts a little out of the tray (*for example*, problem 4); on "four" (3.60 s) a small countdown ring appears on it; on "try" (4.72 s) it settles back.
- title (7.28 s): on "Pause," (7.28 s) the title *Pause and Try* comes up over the tray, the ring as its logo; on "try." (8.32 s) the ring closes.

---

## Appendix A: Facts and corrections

1. **Every reduction was checked by hand** in the written solutions doc when the video was made. Re-check each on-screen line against it, and against §0's pause-beat answers, while building.
2. **S2: the detour is required.** A direct rename of x to z is blocked by the binder condition (z is a binder inside), so the three-step route is the answer. Never show the one-step rename as allowed.
3. **S3(a).** The answer is `λv. (λz. zx)(λy. vy)`. Any fresh name for v is fine. The inner `λy. vy` is unchanged.
4. **S3(c) and (d).** (c) The first substitution changes nothing because the x is bound; the answer is `λx. xzz`. (d) The answer is `λu. uu(yz)`; any fresh name for u is fine.
5. **S4: three paths, not two.** The R1 branch splits again, because R2 is duplicated. The R2-first path takes two steps.
6. **S5(b).** `S K K →β (λyz. K z (y z)) K →β λz. K z (K z) ↠β λz. z`; S fires partway because it has only two of its three arguments.
7. **S8 wording (correction).** The source exercise says "Ω and Δ", but Δ itself (`λx. xxx`) is already a normal form. The term meant is ΔΔ. On screen only ΔΔ is used, and the mismatch is not mentioned. The recorded voice says "delta-delta" throughout.
8. **S9's converse.** `λx. xx` is a normal form (so strongly normalising), but `(λx. xx)(λx. xx)` is Ω. Shown as the counterexample, nothing stronger.
9. **S10's Curry comparison.** `YM` and `M(YM)` have a common reduct, but `YM` does not reduce to `M(YM)`. Keep the caption exactly that strong. The first step of `ZM` needs no renaming because U is closed.
10. **Labels for things not in the source:** the matchsticks (S1-1), the pair counts *(a) 5 pairs*, *(b) 8 pairs* (S1-1, counted from the terms as printed), the key tint (S1-2), the puzzle box (S0-2), the sliding-tile tray (S2-2), the cipher-key strips (S3-1), the grille (S3-3), the maze (S4-2), the padlocks (S5-1), the peg boards (S5-2), the crossword grid (S5-3), the dominoes (S6-1), the marble-run tiles (S7-1), the puzzle pieces (S9-1, S9-2), the pushpin (S10-1) and the example piece in S11-1 each carry *illustration* or *for example*.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `narration/main/F*.txt`. `tools/tts.mjs` has no spoken-forms table: the scripts were written in spoken form. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| λ, `λx. M` | "lambda", "lambda x" | throughout |
| α, β, `=α`, `=β` | "alpha-equivalent", "beta-equal", "the beta rule" | F02, F05, F14, F19, F20 |
| `↠β` | "reduces to" | F10, F20, F21, F24 |
| `xz`, `(xz)y`, `xyz`, `zzz` | "x z, then y", "x y z", "z z z" | F04, F08 |
| `(λz. zxz)(xx)`, `xxx(xx)` | "lambda z, z x z, applied to x x", "x x x, applied to x x" | F11 |
| `M[x := N]` | "substitute", "the x becomes y" | F02, F08, F09 |
| Ω, ΔΔ, Δ | "omega", "delta-delta", "delta" | F19, F21, F23 |
| S, K, I, B, U, Z, M, N | the letter names: "S K K", "U U", "Z M" | F12–F14, F22–F25 |
| `MN` | "M applied to N", "M N" | F22, F23 |
| `suc`, `iszero` | "successor", "is-zero" | F15–F17 |
| `f(fx)` | "f of f of x" | F16 |
| redex | "redex" (the old lexicon's "REE-dex") | F02, F10, F11, F21 |
| Church–Rosser | "Church–Rosser" ("church ROSS-er") | F02, F20 |
| Turing's, Curry's | "Turing's fixed-point combinator", "Curry's" | F25 |

**Narration rules as recorded:** notation is described, never read symbol by symbol; audio tags stay mild (`[warm]` once in F01, reset by `[clear, steady voice]`); no `[whispers]`; the pause cue is "Pause the video and try it." the first time, then "Your turn." (problem 2) or "Try it.".

## Appendix C: Build plan

A Remotion project in `products/pause-and-try/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: the kit and chrome (title, captions, countdown ring, `lib.tsx`), `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`, the Remotion config and `package.json`. Do not copy its scenes or its Verus components (`verus.tsx`). **Swap the palette** in `kit.tsx` to this video's (§0 *Visual language*: ground `#16181d`, ink `#ebe7e0`, dim `#8b919c`, binder blue `#6aa9ff`, amber `#ffbf5e`, green `#5fd99a`, red `#ff6b6b`, slate `#9aa3b5`, wire hues `#5fd3e0`, `#ee8fd8`, `#b39dff`, `#ff9f6b`). Write a new `motifs.tsx` for the recurring elements: the term renderer (one glyph per cell, binding wires and free stubs, the amber redex glow, the β drop-into-holes motion; port `term()` from `deck/lib/draw.js`), the puzzle card and its strip, the rule card with its glowing rows and chips, the answer tile and the plain-words line.
2. **Audio.** Copy `deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`. Copy `deck/sfx/tick.mp3` and `chime.mp3` for the ring.
3. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`. **No TTS is run.** Scene ids are `F01 … F26`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'strip'`) or a recorded time key (`'7.36s'`, the word's start as written in this outline); a helper `at('quiet.')` that finds a word's start in the scene's `words` keeps scene code readable, with this outline's time as a check.
4. **Pauses.** F03, F05, F07, F10, F12, F15, F17, F19, F22 and F24 each have one 4.0 s gap (at 11.47, 11.08, 7.63, 8.99, 12.20, 14.37, 9.09, 11.55, 9.33 and 11.96 s). The countdown ring runs exactly over the gap, ticking on each second and chiming as it closes; every other element in those scenes is frozen for its duration. The ring's quick demo in F01 is the only other time it appears.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `brightness` (S0-1), `color-key` (S1-2), `drop-shadow` (S7-2), `radial-progressive-blur` (S8-2), `linear-progressive-pixelate` (S9-2). **Parameters are unchecked:** read each `.d.ts` before building. Notes: `brightness` must leave the ring at full strength, so render the ring on its own layer above the effect; `color-key` needs a key colour used nowhere else in the frame (pure magenta) and should key a layer holding only the tinted brackets, so the term's letters are untouched; `drop-shadow` applies to the lifted F tile's layer only, its offset and blur animated as it rises; `radial-progressive-blur` is centred on L's position; `linear-progressive-pixelate` runs left to right across the path's layer only. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Storyboard stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, nothing top-right while the ring is up, every reduction exactly as in §0); then render to `out/pause-and-try.mp4` (1920×1080), with chapters (one per problem) and captions from `tools/meta.mjs`. Expected length about 9:08.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
8. **Build notes (Remotion storyboard, 2026-12-09).** All 26 scenes built in `video/src/scenes/s0–s11.tsx` with `video/src/motifs.tsx`; stills in `storyboard/remotion/`. Heavy-effect parameters as checked and used, and the deviations from the slide notes above:
   - `brightness` (S0-1): an additive offset, `amount` −0.45 at full dim (not a multiply to 40 %); the table is its own opaque layer, the demo ring sits above it; off by ~12.1 s.
   - `color-key` (S1-2): the tinted brackets live on a separate layer coloured pure magenta `#ff00ff` (`similarity` 0.42, `smoothness` 0.08, no spill suppression); the effect is on only for the ~0.5 s after each "go"/"too"/"b,"/"brackets,"/"merge" keying, then the gaps close in plain DOM.
   - `drop-shadow` (S7-2): on the lifted F tile's layer only; `offsetY` 10→150(+60), `radius` 8→34(+46), opacity up to 0.95; the inner stack's darkening is a DOM overlay inside the shadow, then the stack fades; off as the tile lands as `false`.
   - `radial-progressive-blur` (S8-2): centre tracks L (so it follows L onto N), `start` 0.12, `endBlur` up to 22 px; the labels (*normal form*, *L ≡ N*, the Church–Rosser note) sit outside the blurred layer so they stay sharp; off by ~11.9 s.
   - `linear-progressive-pixelate` (S9-2): `start` [0.3, 0.5] → `end` [1, 0.5], block size 1 → 36; off by ~9.1 s, after which the path stops at `M₄N → …` so nothing runs off the frame.
   - S0-2: at "common" the lid swings half-shut and fades while the small rule card springs in at the left margin (no literal shrink-and-move). Row 5's example arrows are labelled under the row's *for example* tag.
   - S2-2: the outer tile's label retypes x → z on "x" rather than sliding into a separate name slot.
   - S5-2: the two result lines fade toward the margin as the chips dock on the rule card. The S chip is set on two lines (`S P Q R ↠` / `P R (Q R)`) to fit the card.
   - S6-2: the inner panel and the *one more f* frame are drawn as nested outlines (teal inner, orange f-frame) on each line of working; the panel "shrinking" is the next line's smaller inner outline.
   - S9-2: the converse is written `(λx. xx)(λx. xx) ≡ Ω` (≡, per the notation section).
   - S10-2: the inner `UU` "fusing into Z" is a glow on `UU` with the label `UU ≡ Z`, then `≡ M(ZM)`.
   - S11-1: tiles 8 and 9 read *no normal form* and *no part runs forever*.

## Appendix D: Decisions

- **Title.** *Pause and Try*, the deck's title, kept: the recorded voiceover ends "Pause, and try."
- **Recorded lines that break a rule:** none break the standalone rules. The voice names three results after people ("Church–Rosser" in F02 and F20; "Turing's fixed-point combinator" and "Curry's" in F25); they are the results' standard names and stay as recorded, and the screen uses them only on those slides. "Pause the video" (F01, F03) refers to this video itself, which is the format's point.
- **On screen versus the old reveal.js deck:**
  - The small toolkit copy moves from the top-right corner to the left margin, so the top-right stays clear for the ring.
  - The old Diamond motif (P4, P5d) is replaced by a maze (S4-2) and a crossword whose column and row share a cell (S5-3); the old Loopers (Ω as a snake, ΔΔ as a balloon) by a tile that turns over to the same face and a row that gains a Δ each step (S8-3).
  - The old deck's question card simply slid in on every Q frame; here each question has its own presentation (matchsticks, a wire skeleton, cipher keys, an answer form, padlocks, dominoes, marble-run tiles, a zigzag arrow, two pieces, a pin), while the card and the ring stay the same.
  - S1-1's pair counts (*5 pairs*, *8 pairs*) are new. They say how many there are, not which go; drop them if they read as a hint.
  - S5-3's V-then-U arrows are new: a picture of "apply V, then U", which the voice says.
- **The old outline's open questions**, settled by the recording: one pause per problem (not per part); the takeaway lines are kept (every work frame ends with one, except S3.2, S5.2 and S8.2, which are mid-problem).
- **The ring demo in S0-1** runs in about 2.3 s while the voice talks; it is labelled *demo* so it is not mistaken for a real 4-second pause.
- **Key colour.** S1-2's magenta appears only for the moment before it is keyed out; if it jars, a pale tint of the slate is the alternative, as long as nothing else on screen uses it.

## Appendix E: Coverage

| Frame | Slide | Old beat ids | Source |
|---|---|---|---|
| F01 | S0.1 | S0.1 | (format) |
| F02 | S0.2 | S0.2 | Ch. 1 rules (recap) |
| F03 | S1.1 | P1.Q | Ex. 1.1, pp. 29–31 |
| F04 | S1.2 | P1.W, P1.T | Ex. 1.1, pp. 29–31 |
| F05 | S2.1 | P2.Q | Ex. 1.3, pp. 29–31 |
| F06 | S2.2 | P2.W, P2.T | Ex. 1.3, pp. 29–31 |
| F07 | S3.1 | P3.Q | Ex. 1.5, pp. 29–31 |
| F08 | S3.2 | P3.W1 | Ex. 1.5, pp. 29–31 |
| F09 | S3.3 | P3.W2, P3.T | Ex. 1.5, pp. 29–31 |
| F10 | S4.1 | P4.Q | Ex. 1.7, pp. 29–31 |
| F11 | S4.2 | P4.W, P4.T | Ex. 1.7, pp. 29–31 |
| F12 | S5.1 | P5.Q | Ex. 1.9, pp. 29–31 |
| F13 | S5.2 | P5.W1 | Ex. 1.9, pp. 29–31 |
| F14 | S5.3 | P5.W2, P5.T | Ex. 1.9, pp. 29–31 |
| F15 | S6.1 | P6.Q | Ex. 1.11, pp. 29–31 |
| F16 | S6.2 | P6.W, P6.T | Ex. 1.11, pp. 29–31 |
| F17 | S7.1 | P7.Q | Ex. 1.13, pp. 29–31 |
| F18 | S7.2 | P7.W, P7.T | Ex. 1.13, pp. 29–31 |
| F19 | S8.1 | P8.Q | Ex. 1.15, pp. 29–31 |
| F20 | S8.2 | P8.W1 | Ex. 1.15, pp. 29–31 |
| F21 | S8.3 | P8.W2, P8.T | Ex. 1.15, pp. 29–31 |
| F22 | S9.1 | P9.Q | Ex. 1.17, pp. 29–31 |
| F23 | S9.2 | P9.W, P9.T | Ex. 1.17, pp. 29–31 |
| F24 | S10.1 | P10.Q | Ex. 1.19, pp. 29–31 |
| F25 | S10.2 | P10.W, P10.T | Ex. 1.19, pp. 29–31 |
| F26 | S11.1 | S11 | (format) |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the puzzle card and strip, the countdown ring, the rule card, binding wires, the answer tile and plain-words line) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | ten face-down tiles; the lamp dims for the four seconds of quiet | `brightness` |
| S0-2 | a puzzle box's lid opening on the rule card, rows printing with live mini-examples | — |
| S1-1 | parentheses as matchsticks, counted pair by pair | — |
| S1-2 | brackets that can go tinted one colour and keyed out | `color-key` |
| S2-1 | one term's wire skeleton laid over the other: same shape, different names | — |
| S2-2 | binder names as tiles in a sliding-tile tray with one spare slot | — |
| S3-1 | cryptogram key strips under four cards | — |
| S3-2 | a binder's wire swinging across and snapping onto a free x | — |
| S3-3 | a grille with holes only over free variables; a wire hue flooding into a captured y | — |
| S4-1 | a puzzle-magazine answer form with three blanks | — |
| S4-2 | a maze whose three corridors reach one exit | — |
| S5-1 | three facts under padlocks, a key drawn from the first | — |
| S5-2 | peg boards: K drops its second peg, S splits its third | — |
| S5-3 | a crossword whose column and row end in the same cell | — |
| S6-1 | numerals as dominoes, one pip per f | — |
| S6-2 | one more frame fitted round the inner panel | — |
| S7-1 | true and false as marble-run switch tiles | — |
| S7-2 | the outermost F lifts, and its shadow swallows the stack | `drop-shadow` |
| S8-1 | an arrow that bends into a zigzag: reduces to, then β-equal | — |
| S8-2 | two arrows converging on L, held sharp while everything blurs outward | `radial-progressive-blur` |
| S8-3 | a tile that turns over to the same face; a row gaining a Δ per step | — |
| S9-1 | two interlocking pieces, M and N, parting with a "?" each | — |
| S9-2 | an endless path coarsening into blocks; N clicked onto every step (callback S9-1) | `linear-progressive-pixelate` |
| S10-1 | a pushpin through ZM on both sides of the goal | — |
| S10-2 | a copier's light bar running off copies of U into the z slots | — |
| S11-1 | S0-1's ten tiles turned over into one tray (callback) | — |
