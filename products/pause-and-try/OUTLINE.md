# Pause and Try
### Ten worked problems in the untyped lambda calculus
*A worked-problems video for the odd exercises (1.1–1.19) of Chapter 1, "Untyped lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 29–31. The written solutions are in the doc "Chapter 1 Problem Set: Odd Exercises, Worked" (https://claude.ai/artifact/VwoxTnKTztR4QMnQx7awqQ).*

An animated reveal.js video with ElevenLabs voiceover, in the same Polylog style as the explainers but simpler: one frame template, repeated for every problem.
- **It is standalone.** No callbacks to other videos. The toolkit frame (S0.2) gives every rule the problems need.
- **It does not point at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Exercise 1.x", "Notation 1.3.10" or "Corollary 1.9.9". Problems are numbered **1–10** on screen. The *[Ex. 1.x]* tags in this outline are production notes only.
- **The 4-second pause.** Every problem is read out, then **4 s of real silence** with a countdown ring, so the viewer can pause the video and work on it. The answer starts only after the ring runs out.
- **Short pauses between frames**, as in the last decks: about 0.6 s of air after each frame's narration.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~14 min (an intro, 10 problems at ~1–2 min each, and an outro; ~27 frames) |
| **Assumed audience** | Viewers who have just met the untyped lambda calculus (terms, α, substitution, β, normal forms) and want practice. The toolkit frame recaps the rules but does not teach them from scratch. |
| **Promise** | Ten problems, each in the same order: the question, four seconds for you to try, the worked answer, and one line on why it works. |

**Terminology (all recapped in S0.2):** redex, β-step (`→β`), reduces to (`↠β`), β-equal (`=β`), α-equivalent (`=α`), substitution (`M[x := N]`), free and bound, β-normal form, strongly normalising, fixed point.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms are set in JetBrains Mono.
- **Colour code (a subset of the explainer's):**
  - 🟦 **Blue:** the `λx.` binder
  - 🟧 **Amber:** the **redex glow** (a call ready to run), and the countdown ring
  - 🎨 **Binding wires:** each binder has its own pastel hue, joined by thin arcs to the variables it binds; free variables have dangling grey wires
  - 🟩 **Green:** the final answer box, normal forms, ✓
  - 🟥 **Red:** capture, a forbidden step, a loop that never ends, ✗
  - ⬜ **Slate panel:** the question card
- **Motion rules:**
  - One step of working per beat. Each line of a derivation appears only when the VO reaches it.
  - In a β-step, the argument flies into each hole the bound variable leaves, as in the explainer.
  - A step's justification ("by renaming", "K throws away its second argument") sits in small grey text to the right of its line.
  - Never more than ~5 lines of working on screen at once. Longer derivations scroll up: the oldest line fades.

### The frame template (every problem uses it)
Each problem takes 2–3 frames.

1. **Question frame (Q).**
   - The top-left tag reads *Problem k of 10*. The question card slides in with the term(s) to work on.
   - The VO reads the question in plain words.
   - Then the VO says a short cue to pause: "Pause the video and try it." for the first problem, and "Your turn." or "Try it." after that.
   - A `<gap 4>` follows: the **amber countdown ring** in the corner counts **4, 3, 2, 1**, with a soft *tick* on each number. The question card stays still, and only the ring moves.
   - When the ring empties it closes with a small *chime*, and the frame ends.
2. **Work frame(s) (W).**
   - The question card shrinks to a strip along the top, so the question is still visible.
   - The working builds line by line below it.
   - The final answer lands in a **green box**.
3. **Takeaway beat (T).**
   - This closes the last work frame: one sentence in a banner along the bottom, read by the VO ("In plain words: …").
   - The banner stays while the frame ends.

### Recurring motifs (carried over from the explainer, simplified)
1. **The Toolkit card.** A single card listing the rules (S0.2). A small copy sits in the top-right corner of every work frame. The rule being used glows briefly when a step uses it.
2. **Binding wires.** These appear only where they matter: renaming (P2) and capture (P3).
3. **The Diamond.** Paths that split and meet again (P4, P5d).
4. **The Loopers.** Ω as a snake eating its tail, and ΔΔ as a balloon that inflates on each step (P8).

---

## S0. Intro (~1 min)

**S0.1: How this works**
- The title card *Pause and Try* fades in, then the four-step strip: **Question → 4 s → Answer → In plain words**. The ring demonstrates one quick 4-3-2-1 count.
  - VO: "Ten problems on the untyped lambda calculus. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

**S0.2: The toolkit**
- The Toolkit card builds row by row, each row with a one-line example:
  1. **Writing terms:** application groups to the left (`xyz` is `(xy)z`); a λ reaches as far right as it can; `λxy. M` is short for `λx. λy. M`.
  2. **Renaming (α):** `λx. M =α λy. M` with `x` renamed to `y`, if `y` is not free in M and `y` is not used as a binder inside M. Renaming may also happen inside any subterm.
  3. **Substitution:** `M[x := N]` replaces only the *free* x's. Before going under a λ that would capture a free variable of N, rename that λ.
  4. **β:** a redex `(λx. M)N` steps to `M[x := N]`. `↠β` means zero or more steps; `=β` means joined by steps in either direction.
  5. **Outcomes:** a **β-normal form** has no redex left. **Church–Rosser:** if two terms are β-equal, they reduce to a common term.
  - VO: "Here's everything we'll need: how terms are written, how to rename a variable, how to substitute without capturing anything, the beta rule, and what counts as an answer."

---

## P1. Dropping parentheses (~1 min) *[Ex. 1.1]*

**P1.Q**
- Card: two fully parenthesised terms.
  - (a) `(λx. (((xz)y)(xx)))`
  - (b) `((λx. (λy. (λz. (z((xy)z)))))(λu. u))`
  - VO: "Problem one. Here are two terms with every parenthesis written in. Remove as many as the conventions allow, and merge the lambdas. Pause the video and try it." `<gap 4>`

**P1.W**
- (a) The outer pair fades. `(xz)y` loses its parentheses and becomes `xzy` (the left-grouping row of the toolkit glows). `(xx)` keeps its own: it is an argument. Green box: `λx. xzy(xx)`.
  - VO: "Outer parentheses go. x z, then y, groups to the left on its own, so those go too. But x x is an argument, so it keeps its brackets."
- (b) `(xy)z` becomes `xyz`; `z(xyz)` keeps its pair. The three λs slide together into `λxyz.`. The pair around the λ-term stays, or the λ would swallow `(λu. u)`. Green box: `(λxyz. z(xyz))(λu. u)`.
  - VO: "Inside, x y z needs no brackets, but z applied to it does. The three lambdas merge into one. And the brackets around the whole function stay, or its body would swallow the argument."
- **T:** *A parenthesis can go only if the conventions would put it back.*

---

## P2. A renaming that needs a detour (~1.25 min) *[Ex. 1.3]*

**P2.Q**
- Card: `λx. x(λz. y)  =α  λz. z(λz. y)`. A small note: *z is already used as a binder inside.*
  - VO: "Problem two. Using the renaming rule, show these two terms are alpha-equivalent, even though z is already used as a binder inside the first one. Your turn." `<gap 4>`

**P2.W**
- The direct rename x → z is tried: it gets a red ✗ on the second condition (z is a binder inside).
  - VO: "Renaming x to z directly is not allowed. The new name can't already be a binder inside."
- The detour, one line per beat, with binding wires recoloured as each name changes:
  1. `λz. y =α λu. y` (rename the inner binder; it binds nothing)
  2. `λx. x(λz. y) =α λx. x(λu. y)` (renaming inside a subterm)
  3. `λx. x(λu. y) =α λz. z(λu. y)` (now x → z is allowed)
  4. `λz. z(λu. y) =α λz. z(λz. y)` (rename u back to z, inside)
  5. Chain 2, 3, 4 together. Green box: `λx. x(λz. y) =α λz. z(λz. y)`.
  - VO: "So go around. First rename the inner z to a fresh u. Now nothing is in the way, so rename x to z. Then rename u back to z. Chain the three steps together, and you're done."
- **T:** *When a name is in the way, move it, do the rename, and move it back.*

---

## P3. Four substitutions (~1.75 min) *[Ex. 1.5]*

**P3.Q**
- Card: four substitutions.
  - (a) `(λx. y(λy. xy))[y := λz. zx]`
  - (b) `((xyz)[x := y])[y := z]`
  - (c) `((λx. xyz)[x := y])[y := z]`
  - (d) `(λy. yyx)[x := yz]`
  - VO: "Problem three. Work out these four substitutions. Watch for variables that could get captured. Try it." `<gap 4>`

**P3.W1: (a) and (b)**
- (a) The free `x` in `λz. zx` would be caught by the outer `λx`: a red spark. Rename the binder to `v` first, then substitute only the free `y`. The bound `y` in `λy. vy` stays untouched. Green box: `λv. (λz. zx)(λy. vy)`.
  - VO: "In a, the term going in has a free x, and the outer lambda x would capture it. So rename that binder to v first. Then only the first y is free, so only it gets replaced."
- (b) `xyz` → `yyz` → `zzz`. Green box: `zzz`.
  - VO: "In b, the x becomes y, then every y becomes z."

**P3.W2: (c) and (d)**
- (c) The first substitution does nothing (there is no free x): `λx. xyz`. The second gives `λx. xzz`. Green box: `λx. xzz`.
  - VO: "In c, the x is bound, so the first substitution changes nothing. The second replaces the free y."
- (d) `yz` has a free `y`, and the binder is `y`: a red spark. Rename it to `u` first. Green box: `λu. uu(yz)`.
  - VO: "In d, the y in y z would be captured, so rename the binder to u, then substitute."
- **T:** *Substitute only free variables, and rename any λ that would capture one.*

---

## P4. Every path from U (~1.5 min) *[Ex. 1.7]*

**P4.Q**
- Card: `U := (λz. zxz)((λy. xy)x)`.
  - VO: "Problem four. Find every redex in U. Then find all the ways to reduce it, and its normal form. Try it." `<gap 4>`

**P4.W**
- (a) Two amber glows: the whole term (**R1**) and the argument `(λy. xy)x` (**R2**). `zxz` and `xy` don't glow, since they apply variables, not λs.
  - VO: "There are two redexes: the whole term, and the argument inside it."
- (b) A small branching diagram grows from U:
  - The R1 branch: `(λy. xy)x x ((λy. xy)x)`. It has two copies of R2, so it splits again: path 1 contracts the left copy first, path 2 the right.
  - The R2 branch: `(λz. zxz)(xx)`, then `xxx(xx)` (path 3).
  - All three paths meet at one green node: `xxx(xx)`.
  - VO: "Contract the outside first, and the argument is copied twice, so there are two orders to finish in. Contract the inside first, and it's done in two steps. Three paths, one answer: x x x, applied to x x."
- **T:** *The order changes the amount of work, not the answer.*

---

## P5. S and K (~2.25 min) *[Ex. 1.9]*

**P5.Q**
- Card: `K := λxy. x`, `S := λxyz. xz(yz)`, `I := λx. x`, `B := S(KS)K`.
  - (a) `K P Q ↠β P` and `S P Q R ↠β P R (Q R)`
  - (b) `S K K ↠β I`
  - (c) `B U V W ↠β U(VW)`
  - (d) `S S S K K =β S K K K`
  - VO: "Problem five. Here are two famous combinators, K and S. Check what each one does with its arguments, then use that to prove the other three facts. Try it." `<gap 4>`

**P5.W1: (a) and (b)**
- (a) `K P Q → (λy. P)Q → P`, and `S P Q R → … → P R (Q R)`, one argument flying in per step. Both results become shortcut chips, **K P Q ↠ P** and **S P Q R ↠ P R (Q R)**, which dock on the Toolkit card.
  - VO: "K takes two arguments and keeps the first. S takes three, and hands the third one to both of the others."
- (b) `S K K → λz. K z (K z) ↠ λz. z ≡ I`. Green box.
  - VO: "S K K only has two arguments, so S fires partway, and the K chip finishes the inside. What's left is the identity."

**P5.W2: (c) and (d)**
- (c) Four lines, each using a chip, with the chip glowing:
  - `S(KS)K U V W ↠ KS U (KU) V W ↠ S(KU) V W ↠ KU W (VW) ↠ U(VW)`. Green box.
  - VO: "For B, fire S, then K, then S, then K. B is composition: apply V, then U."
- (d) Two columns that meet at a diamond:
  - left: `S S S K K ↠ S K (SK) K ↠ K K (SKK) ↠ K`
  - right: `S K K K ↠ K K (KK) ↠ K`
  - Both arrive at a green `K`.
  - VO: "For d, reduce both sides. Both end at K, so they're beta-equal."
- **T:** *Once you know what S and K do, everything else is bookkeeping.*

---

## P6. The successor (~1 min) *[Ex. 1.11]*

**P6.Q**
- Card: `suc := λmfx. f(mfx)`, `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`. Show that `suc zero =β one` and `suc one =β two`.
  - VO: "Problem six. Numbers can be written as functions: n means apply f to x, n times. Show that successor of zero is one, and successor of one is two. Try it." `<gap 4>`

**P6.W**
- Two short columns, three steps each:
  - `suc zero → λfx. f(zero f x) → λfx. f((λx. x)x) → λfx. fx`. Green: **one**.
  - `suc one → λfx. f(one f x) → λfx. f((λx. fx)x) → λfx. f(fx)`. Green: **two**.
  - VO: "Successor lets m do its applications on the inside, then adds one more f on the outside. Zero's inside collapses to x, leaving f of x. One's collapses to f of x, leaving f of f of x."
- **T:** *suc runs the number, then adds one more f.*

---

## P7. Testing for zero (~1.25 min) *[Ex. 1.13]*

**P7.Q**
- Card: `true := λxy. x`, `false := λxy. y`, `iszero := λz. z(λx. false) true`.
  - (a) `iszero zero` reduces to `true`.
  - (b) `iszero n` reduces to `false` for every numeral n > 0 (n copies of f).
  - VO: "Problem seven. Show that is-zero of zero gives true, and is-zero of any bigger number gives false. Try it." `<gap 4>`

**P7.W**
- A label pins `F := λx. false` (ignores its input).
- (a) `iszero zero → zero F true → (λx. x) true → true`. Green box.
  - VO: "Zero applies F no times, so the starting value, true, comes straight back."
- (b) `iszero n → n F true → F(F(…(F true)…))`. The outermost F glows amber, and the whole inside folds away: `→ false`. Green box.
  - VO: "Any bigger number applies F at least once. And the outermost F throws away whatever it's given, and returns false."
- **T:** *One F is enough to turn anything into false.*

---

## P8. Loops with no answer (~1.5 min) *[Ex. 1.15]*

**P8.Q**
- Card: `Ω := (λx. xx)(λx. xx)` and `ΔΔ`, with `Δ := λx. xxx`. Two lines below:
  - *does not reduce to a normal form* (✓ given)
  - *does not even have one*: **prove this**
  - VO: "Problem eight. Omega and delta-delta never reduce to a normal form. Prove something stronger: neither one is even beta-equal to a normal form. Try it." `<gap 4>`

**P8.W1: the bridge**
- Three lines:
  - `M =β N` (a zig-zag of steps)
  - by Church–Rosser, `M ↠ L` and `N ↠ L`
  - if N is a normal form, then `L ≡ N`, so `M ↠ N`
  - The zig-zag straightens into one forward arrow.
  - VO: "Being beta-equal allows steps backwards. But Church–Rosser gives a common reduct, and a normal form can only reduce to itself. So if a term is beta-equal to a normal form, it reduces to it."

**P8.W2: the loopers**
- Ω (the snake) has exactly one redex, which steps back to Ω. Its list of reducts reads *{ Ω }*, with a red ✗: no normal form.
  - VO: "So we only have to check what each term reduces to. Omega has one redex, and it gives back omega. Nothing else."
- ΔΔ (the balloon): one redex at a time, the leftmost ΔΔ. It steps `ΔΔ → ΔΔΔ → ΔΔΔΔ → …`, and each term still glows. Red ✗.
  - VO: "Delta-delta only ever grows by one more delta, and every one of those still has a redex."
- **T:** *If it's equal to an answer, it reduces to that answer, and these two never do.*

---

## P9. Strong normalisation splits (~1 min) *[Ex. 1.17]*

**P9.Q**
- Card: *If `MN` is strongly normalising, then `M` and `N` are too.* A subtitle explains the term: *strongly normalising means no reduction goes on forever.*
  - VO: "Problem nine. Prove that if M applied to N can't reduce forever, then neither M nor N can on its own. Try it." `<gap 4>`

**P9.W**
- Flip it round: suppose M has an infinite path `M₀ → M₁ → M₂ → …`. Copy the path with N carried along on the right: `M₀N → M₁N → M₂N → …`. It never ends: red. The same works with N on the right side (`MN₀ → MN₁ → …`).
  - VO: "Turn it around. If M could reduce forever, then M applied to N could too: just keep working on the M part. The same goes for N. So if M N can't run forever, neither can its parts."
- A small aside: `λx. xx` and `λx. xx` are each fine on their own, but together they make Ω. Caption: *the converse fails*.
  - VO: "The reverse isn't true: two harmless halves can make omega."
- **T:** *A term that can't run forever can't contain a part that can.*

---

## P10. Turing's fixed point (~1.25 min) *[Ex. 1.19]*

**P10.Q**
- Card: `U := λzx. x(zzx)`, `Z := UU`. Show that `ZM ↠β M(ZM)` for every M.
  - VO: "Last one, problem ten. Show that Z of M reduces to M applied to Z of M, for any term M. That makes Z M a fixed point of M. Try it." `<gap 4>`

**P10.W**
- Three lines, with the argument flying in each time:
  - `ZM ≡ UUM → (λx. x(UUx))M` (z := U)
  - `→ M(UUM)` (x := M)
  - `≡ M(ZM)`. Green box.
  - VO: "U gets a copy of itself as z, and rebuilds U U inside. Two steps later, Z M has become M applied to a fresh copy of Z M."
- A one-line caption: *Curry's Y only meets M(YM) at a common reduct; Turing's Z reduces straight to it.*
  - VO: "This is Turing's fixed-point combinator. Unlike Curry's, it reduces directly to the unfolded form."
- **T:** *Self-application lets a term make a copy of itself.*

---

## S11. Outro (~20 s)
- The ten green answer boxes shrink into a grid, ten ticks.
  - VO: "That's all ten. If one tripped you up, go back to its four seconds and try it again before watching the answer."
- Final card: the title, with the countdown ring as its logo.

---

## Appendix A: Facts to confirm before building
- [ ] **Every reduction has been checked by hand,** in the written solutions doc. Re-check each on-screen line against it while building.
- [ ] **P2's detour.** A direct rename of x to z is blocked by the binder condition, so the three-step route is required. Don't show the one-step rename as allowed.
- [ ] **P3(a).** The answer is `λv. (λz. zx)(λy. vy)`. Any fresh name for v is fine. The inner `λy. vy` is unchanged.
- [ ] **P4: three paths, not two.** The R1 branch splits again, because R2 is duplicated.
- [ ] **P8 wording.** The source exercise says "Ω and Δ", but Δ itself (`λx. xxx`) is already a normal form. The term meant is ΔΔ. On screen, only ΔΔ is used, and the mismatch is not mentioned.
- [ ] **P10's Curry comparison.** `YM` and `M(YM)` have a common reduct, but `YM` does not reduce to `M(YM)`. Keep the caption exactly that strong.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| λ, `λx. M` | "lambda", "lambda x, M" |
| α, β, `→β`, `↠β`, `=β`, `=α` | "alpha", "beta", "steps to", "reduces to", "is beta-equal to", "is alpha-equivalent to" |
| `M[x := N]` | "M with N substituted for x" |
| Ω, ΔΔ | "omega", "delta-delta" |
| S, K, I, B, U, Z | the letter names: "S", "K", … |
| suc, iszero | "successor", "is-zero" |
| redex | "REE-dex" |
| Church–Rosser | "church ROSS-er" |

**Narration rules:**
- Never read notation symbol by symbol; describe it.
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.
- The pause cue varies: "Pause the video and try it." the first time, then "Your turn." or "Try it."

## Appendix C: Build plan
```
pause-and-try/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit)
  narration/main/        # one FNN.txt per frame, {cue} markers, <gap 4> after each question
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs (with <gap N> silence splicing), sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse:** the draw kit from the untyped-λ explainer (`term()` with binding wires, the redex glow, the fly-into-holes β animation, the Diamond, the snake and balloon loopers), and `ring` (the countdown ring) and `<gap N>` splicing from the λP deck.
- **New:** only the frame template (the question card, the shrink-to-strip transition, the green answer box, the takeaway banner) and the Toolkit card with its shortcut chips.
- **The pause:** each Q frame's narration ends with `<gap 4>`. tts.mjs splices exactly 4.0 s of silence there. The scene runs the ring 4 → 1 through it, starting at the gap's first second, with a *tick* on each number and a *chime* when it empties. The ~0.6 s frame gap comes on top of this.
- **Voice:** Clyde on `eleven_v4` for the final render. Use `eleven_v3` for test narration. Reuse the existing SFX set.
- **Pacing:** keep the short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).

## Appendix D: Open decisions
- **Title.** "Pause and Try" is the working title. Alternatives: "Your Turn: Lambda Calculus", "Ten Problems, Worked".
- **One pause per problem, or per part?** P3 and P5 have four parts each. Right now there is one 4 s pause after all the parts are read. The alternative is a pause before each part, which means more pauses but each problem is easier to hold in your head.
- **Takeaway banners.** One sentence per problem now. They could be dropped if the video feels slow.
