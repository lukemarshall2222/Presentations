# Pause and Type
### Nine worked problems in the simply typed lambda calculus
*A worked-problems video for the odd exercises (2.1–2.17) of Chapter 2, "Simply typed lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 66–68. There is no written solutions doc yet: the worked answers are in this outline. Every typed term in it was run through a small λ→ type checker (Appendix A).*

An animated reveal.js video with ElevenLabs voiceover. It follows the same template as *Pause and Try* (the Ch. 1 problems), with the look of *Only What Fits*.
- **It is standalone.** No callbacks to other videos. The two toolkit frames (S0.2, S0.3) give every rule the problems need.
- **It does not point at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Exercise 2.x", "Example 2.4.8", "Section 2.5" or "Lemma 2.10.5".
  - Problems are numbered **1–9** on screen. The *[Ex. 2.x]* tags in this outline are production notes only.
  - Lemmas are called by their names only (Thinning, Generation, Uniqueness of Types), never by number.
- **The 4-second pause.** Every problem is read out, then **4 s of real silence** with a countdown ring, so the viewer can pause the video and work on it. The answer starts only after the ring runs out.
- **Short pauses between frames:** about 0.6 s of air after each frame's narration.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~15 min by estimate (an intro, 9 problems at ~1–2 min each, an outro; 29 frames). *Pause and Try* came in at about 9 min against a 14 min estimate, so expect ~10–11 min. |
| **Assumed audience** | Viewers who have just met simple types: arrow types, contexts, the three typing rules, derivations. The toolkit frames recap them but do not teach them from scratch. |
| **Promise** | Nine problems, each in the same order: the question, four seconds for you to try, the worked answer, and one line on why it works. |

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

**Terminology (all recapped in S0.2–S0.3):** simple type, arrow type (`σ → τ`, grouping to the right), context `Γ`, judgement `Γ ⊢ M : σ`, the rules (var), (appl), (abst), legal (typable), inhabitant, derivation (tree, flag format, shortened flag format), natural deduction (⇒-elim, ⇒-intro), induction on a derivation.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Terms and types are set in JetBrains Mono.
- **Colour code (the one from *Only What Fits*):**
  - ⬜ **Grey:** variables and the (var) rule
  - 🟧 **Amber:** application and the (appl) rule. Amber is also the countdown ring.
  - 🟦 **Blue:** abstraction (the `λx : σ.` binder) and the (abst) rule
  - 🟪 **Lilac:** types. Every type badge, every `: σ`.
  - 🩶 **Slate panel:** the context shelf `Γ`, and the question card
  - 🟨 **Gold:** logic (`⇒`, assumptions, natural deduction), in P4 only
  - 🟩 **Green:** the final answer box, legal terms, ✓
  - 🟥 **Red:** a type mismatch, an untypable term, ✗
- **Motion rules:**
  - One step of working per beat. Each derivation line appears only when the VO reaches it.
  - A step's justification ("(appl) on b and e") sits in small grey text to the right of its line, like the flag format's own right-hand column.
  - Never more than ~6 lines of a derivation on screen at once. Longer ones scroll up: the oldest line fades, and its flags keep their poles.

### The frame template (every problem uses it)
Each problem takes 2–3 frames.

1. **Question frame (Q).**
   - The top-left tag reads *Problem k of 9*. The question card slides in.
   - The VO reads the question in plain words, then a short cue: "Pause the video and try it." the first time, then "Your turn." or "Try it."
   - A `<gap 4>` follows: the **amber countdown ring** counts **4, 3, 2, 1**, with a soft *tick* on each number. Only the ring moves.
   - When the ring empties it closes with a small *chime*, and the frame ends.
2. **Work frame(s) (W).**
   - The question card shrinks to a strip along the top.
   - The working builds line by line below it. The final answer lands in a **green box**.
3. **Takeaway beat (T).** This closes the last work frame: one sentence in a banner along the bottom, read by the VO. The banner stays while the frame ends.

### Recurring motifs (carried over from *Only What Fits*, simplified)
1. **Type Badges and Plugs.**
   - Every term wears a lilac badge with its type.
   - An arrow badge `σ → τ` has a socket on its left shaped like `σ`. Application is a plug test: the argument's badge slides in. If it fits, `τ` pops out. If not, it jams with a red shake.
   - Atomic types have shapes: `α` circle, `β` triangle, `γ` square, `δ` diamond.
2. **The Unknown Badge.** For the Curry-style problems (P1–P3), unknown types are grey badges marked `?₁`, `?₂`, …. Each "must be" fact pins two badges together with a lilac clip. When a badge is forced to contain itself, it tries to stretch around itself and snaps: red. This is the visual for "the type would have to contain itself".
3. **The Context Shelf.** A slate panel left of `⊢` holding declarations as tags.
4. **Flags.** Each declaration is a flag, and its pole runs down beside every line that may use it. The shortened flag format leaves out the (var) lines, and a ghosted (var) line fades out to show the shortening.
5. **Goal-directed search** (P6, P7). The goal type sits at the bottom with a `?`. Each (abst) step raises a new flag and a smaller `?` above. When a `?` is an atom, the context shelf lights the declarations whose type *ends* in that atom: they are the only ways to make it.
6. **The Rule Stamp** (P8, P9). In the two proofs, the derivation's last step is shown as a rule card, (var), (appl) or (abst). The proof takes one card at a time: the premisses above, the conclusion below. The induction hypothesis is a green ✓ already sitting on the premisses.

---

## S0. Intro (~1.5 min)

**S0.1: How this works**
- The title card *Pause and Type* fades in, then the four-step strip: **Question → 4 s → Answer → In plain words**. The ring does one quick 4-3-2-1 count.
  - VO: "Nine problems on the simply typed lambda calculus. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together."

**S0.2: The toolkit, part 1: types and the three rules**
- The Toolkit card builds row by row, each row with a one-line example:
  1. **Types:** type variables `α, β, γ, δ`, and arrows `σ → τ`. Arrows group to the **right**: `α → β → γ` is `α → (β → γ)`. Application still groups to the **left**: `x y z` is `(x y) z`. So a function of type `α → β → γ` takes an `α`, then a `β`.
  2. **Judgements:** `Γ ⊢ M : σ`, "in context Γ, M has type σ". A context is a list of declarations `x : σ`, each variable at most once.
  3. **(var):** `Γ ⊢ x : σ` if `x : σ` is in `Γ`.
  4. **(appl):** from `M : σ → τ` and `N : σ`, get `M N : τ`. The plug test.
  5. **(abst):** from `Γ, x : σ ⊢ M : τ`, get `Γ ⊢ λx : σ. M : σ → τ`. The declaration leaves the shelf and moves into the λ.
  - VO: "Here's what we'll need. Types are letters and arrows, and arrows group to the right. A judgement says a term has a type in a context. And there are three rules, one for each kind of term: a variable takes its type from the context, an application needs the argument to fit the function's input, and a lambda turns an assumption into an arrow."

**S0.3: The toolkit, part 2: writing it down**
- Three short rows:
  1. **Flag format:** each declaration is a flag, and its pole marks where it may be used. The **shortened** form leaves out the (var) lines. A three-line example builds: flags `y : α → β`, `z : α`; then `yz : β` (appl), and `λz : α. yz : α → β` (abst).
  2. **Legal and inhabited:** a term is **legal** if it has a type in some context. A term of type σ is an **inhabitant** of σ.
  3. **Induction on a derivation:** to prove something about every derivable judgement, show it holds for the conclusion of each rule, assuming it holds for the rule's premisses.
  - VO: "Derivations are written in flag format: each assumption is a flag, and its pole shows where it may be used. A term with a type is called legal, and a term of a type is an inhabitant of it. And to prove something about every derivation, take the last rule used, and assume it's already true for that rule's premisses."
  - The Toolkit card shrinks to the top-right corner, where it stays for the rest of the video. When a step uses a row, that row glows.

---

## P1. Can these be typed? (~1.75 min) *[Ex. 2.1]*

**P1.Q**
- Card: five terms with no types written: (a) `xxy` (b) `xyy` (c) `xyx` (d) `x(xy)` (e) `x(yx)`. Below them: *Give a type to each, with types for x and y, or show why there is none.*
  - VO: "Problem one. Here are five little terms with no types written in. For each one, find types for x and y that make it work, or show that none can. Pause the video and try it." `<gap 4>`

**P1.W1: (a), (b), (c)**
- (a) `xxy` is `(xx)y`, and `xx` already fails: x would need type `σ → τ` *and* type `σ`. The badge tries to fit inside its own socket and snaps. Red ✗: **not typable**.
  - VO: "In a, x is applied to itself. Its type would have to be an arrow whose input is that same type. No type is its own input, so this has no type."
- (b) `xyy` is `(xy)y`. Give `y : α`. `x y` needs `x : α → ?`, and applying that to y again needs `? = α → β`. Green box: `x : α → α → β`, `y : α`, **`xyy : β`**.
  - VO: "In b, x takes y, and the result takes y again. So x takes two alphas: alpha to alpha to beta. The whole term is a beta."
- (c) `xyx` is `(xy)x`. If `x : σ`, then `x y` needs `σ = α → τ`, and `(xy) x` needs `τ = σ → ρ`. So `σ = α → σ → ρ`: σ must contain itself. The badge stretches and snaps. Red ✗: **not typable**.
  - VO: "In c, x's own type would have to appear inside itself, as its second input. That's impossible, so c has no type either."

**P1.W2: (d), (e)**
- (d) `x(xy)`: `x : α → β`, `y : α`, so `xy : β`. The outer x takes `xy`, so its input must be `β`: `α = β`. Green box: `x : α → α`, `y : α`, **`x(xy) : α`**.
  - VO: "In d, x is used twice: on y, and on x of y. Both inputs must be the same type as its output. So x is alpha to alpha, and the term is an alpha."
- (e) `x(yx)`: `x : α → β`. `y` takes x, so `y : (α → β) → ?`, and its result goes into x, so `? = α`. Green box: `x : α → β`, `y : (α → β) → α`, **`x(yx) : β`**.
  - VO: "In e, y takes x and gives something x can take. So y has type alpha-to-beta, to alpha, and the term is a beta."
- **T:** *Two of the five are untypable, and for the same reason: some variable's type would have to contain itself.*

---

## P2. Types for K and S (~1.25 min) *[Ex. 2.3]*

**P2.Q**
- Card: `K := λxy. x` and `S := λxyz. xz(yz)`. *Find a type for each.*
  - VO: "Problem two. Two famous terms: K, which keeps its first argument, and S, which shares its third argument with the other two. Find a type for each. Your turn." `<gap 4>`

**P2.W**
- **K:** `x : α`, `y : β`, body `x : α`. Two (abst) steps. Green box: **`K : α → β → α`**, as `λx : α. λy : β. x`.
  - VO: "K takes an alpha and a beta and gives back the alpha. So K is alpha to beta to alpha."
- **S:** Give `z : α`. Then `yz` needs `y : α → β`, and `xz(yz)` needs `x : α → β → γ`. A small flag derivation, shortened:
  - flags `x : α → β → γ`, `y : α → β`, `z : α`
  - `xz : β → γ` (appl), `yz : β` (appl), `xz(yz) : γ` (appl)
  - three (abst) steps
  - Green box: **`S : (α → β → γ) → (α → β) → α → γ`**
  - VO: "For S, start with z as an alpha. y takes z, so y is alpha to beta. x takes z and then y of z, so x is alpha to beta to gamma. Close the three lambdas, and that's S's type."
- **T:** *Work outward from the innermost variable, and every other type is forced.*

---

## P3. Annotate it, or show you can't (~1.25 min) *[Ex. 2.5]*

**P3.Q**
- Card: (a) `λxy. x(λz. y)y` (b) `λxy. x(λz. x)y`. *Write a type after each λ so the term is legal, or show it can't be done.*
  - VO: "Problem three. These two terms differ in one letter. For each one, add a type to every bound variable so the term has a type, or show that no choice works. Try it." `<gap 4>`

**P3.W**
- (a) `y : β` and `z : γ`, so `λz : γ. y : γ → β`. x takes that, then y, so `x : (γ → β) → β → δ`. The body `x(λz. y)y : δ`. Green box:
  - **`λx : (γ → β) → β → δ. λy : β. x(λz : γ. y)y`**
  - of type `((γ → β) → β → δ) → β → δ`
  - VO: "In a, the inner lambda just returns y, so if y is a beta it's a gamma-to-beta. x takes that, and then y, and gives some delta. That's a full annotation."
- (b) Now the inner lambda returns **x**. If `x : σ`, then `λz : γ. x : γ → σ`, and x takes it, so `σ = (γ → σ) → …`. σ must contain itself. The badge snaps. Red ✗: **no annotation works**.
  - VO: "In b, the inner lambda returns x itself, and x is applied to it. So x's type would have to contain x's type. Just like in problem one, that's impossible."
- **T:** *Swapping y for x changes a legal term into one with no type at all.*

---

## P4. Composition, logic, and a typed term (~2 min) *[Ex. 2.7]*

**P4.Q**
- Card, three columns (the Three Readings, built in miniature):
  - (a) *Maths:* if `f : A → B` and `g : B → C`, then `g ∘ f : A → C`. Rules: *function application* (`f ∈ A → B` and `c ∈ A` give `f(c) ∈ B`) and *function abstraction* (if `f(x) ∈ B` for an arbitrary `x ∈ A`, then `f ∈ A → B`).
  - (b) *Logic:* derive `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))` with ⇒-elim and ⇒-intro.
  - (c) *λ→:* show `λz : α. y(xz)` is legal, in flag format.
  - (d) *What do the three have in common?*
  - VO: "Problem four comes in three versions. In maths: show that composing two functions gives a function. In logic: prove that implication chains. And in lambda arrow: find a context where this term has a type. Then say what the three have in common. Your turn." `<gap 4>`

**P4.W1: (a) and (b)**
- (a) Maths column, line by line:
  - let `x ∈ A` be arbitrary
  - `f(x) ∈ B` (function application)
  - `g(f(x)) ∈ C` (function application)
  - so `x ↦ g(f(x))`, which is `g ∘ f`, is in `A → C` (function abstraction). Green box.
  - VO: "Take any x in A. f sends it into B, and g sends that into C. Since x was arbitrary, g after f is a function from A to C."
- (b) Logic column, in gold flags:
  - flags: assume `A ⇒ B`; assume `B ⇒ C`; assume `A`
  - `B` (⇒-elim), `C` (⇒-elim)
  - `A ⇒ C` (⇒-intro, the `A` flag closes); `(B ⇒ C) ⇒ (A ⇒ C)` (⇒-intro); the whole statement (⇒-intro). Green box.
  - VO: "In logic, assume A implies B, B implies C, and A. Two uses of modus ponens give B, then C. Then close the three assumptions one at a time, from the inside out."

**P4.W2: (c) and (d)**
- (c) λ→ column. The term has free x and y, so the context must give them types: `x : α → β`, `y : β → γ`. Flags:
  - (a) `x : α → β` (b) `y : β → γ` (c) `z : α`
  - (1) `xz : β` (appl on a, c) (2) `y(xz) : γ` (appl on b, 1)
  - (3) `λz : α. y(xz) : α → γ` (abst on 2). Green box.
  - VO: "In lambda arrow, x and y are free, so give them matching types: alpha to beta, and beta to gamma. Under a flag for z, two applications give a gamma, and the lambda closes it into alpha to gamma."
- (d) The three columns slide side by side, and matching rows light together:
  - *arbitrary x ∈ A* ↔ *assume A* ↔ *flag z : α*
  - *function application* ↔ *⇒-elim* ↔ *(appl)*, used twice in each
  - *function abstraction* ↔ *⇒-intro* ↔ *(abst)*
  - `f, g` ↔ the assumptions `A ⇒ B`, `B ⇒ C` ↔ the context `x, y`. The logic column closes two more flags: the λ→ term would get the same by abstracting over x and y too.
  - VO: "Line up the three, and they're the same derivation. An arbitrary element, an assumption, and a flag are the same move. Applying a function, modus ponens, and the application rule are the same move, and so are the three ways of closing. The logic version just closes two more assumptions: the ones the other two kept as given."
- **T:** *Composing functions, chaining implications and typing `y(xz)` are one derivation, read three ways.*

---

## P5. Check two judgements (~1.5 min) *[Ex. 2.9]*

**P5.Q**
- Card: one context, two judgements to check:
  - Context: `x : δ → δ → α`, `y : γ → α`, `z : α → β`
  - (a) `⊢ λu : δ. λv : γ. z(yv) : δ → γ → β`
  - (b) `⊢ λu : δ. λv : γ. z(xuu) : δ → γ → β` (shortened flag format allowed)
  - VO: "Problem five. Here's a context with three variables, and two judgements. Give a derivation for each, so it's checked. Try it." `<gap 4>`

**P5.W1: (a)**
- Flags `x`, `y`, `z` on the shelf, then flags `u : δ`, `v : γ`.
  - (1) `yv : α` (appl on y, v)
  - (2) `z(yv) : β` (appl on z, 1)
  - (3) `λv : γ. z(yv) : γ → β` (abst on 2)
  - (4) `λu : δ. λv : γ. z(yv) : δ → γ → β` (abst on 3). Green ✓.
  - VO: "For a, raise flags for u and v. y takes v and gives an alpha. z takes that and gives a beta. Close v, then u, and the type is exactly the one claimed."
- A small note: u and x are never used. Thinning says that's fine. *(Grey caption only.)*

**P5.W2: (b)**
- Same flags. (1) `xu : δ → α` (appl on x, u) (2) `xuu : α` (appl on 1, u) (3) `z(xuu) : β` (appl on z, 2) (4) and (5): two (abst). Green ✓.
  - VO: "For b, x takes u twice: once to get a delta-to-alpha, then again to get an alpha. z turns that into a beta, and the two lambdas close as before."
- **T:** *Type checking is mechanical: each line follows from the term's shape.*

---

## P6. Build an inhabitant (~1.5 min) *[Ex. 2.11]*

**P6.Q**
- Card: in the empty context, find a term of each type:
  - (a) `(α → α → γ) → α → β → γ`
  - (b) `((α → γ) → α) → (α → γ) → β → γ`
  - VO: "Problem six. Find a term of each of these two types, with nothing in the context to start from. Your turn." `<gap 4>`

**P6.W1: (a)**
- Goal-directed search, bottom-up:
  - Three (abst) steps raise flags `x : α → α → γ`, `y : α`, `z : β`. The goal shrinks to `? : γ`.
  - The shelf lights `x`, the only declaration whose type ends in γ. x needs two αs: `y` and `y`.
  - `xy : α → γ`, `xyy : γ`. Green box: **`λx : α → α → γ. λy : α. λz : β. xyy`**.
  - VO: "Each arrow on the outside becomes a flag. Then we need a gamma, and only x can make one. It needs two alphas, and y is an alpha, so give it y twice. z is never used, and that's fine."

**P6.W2: (b)**
- Flags `x : (α → γ) → α`, `y : α → γ`, `z : β`. Goal `? : γ`. Only `y` ends in γ: it needs an α. Only `x` ends in α: it needs an `α → γ`, and y is one.
  - `xy : α`, `y(xy) : γ`. Green box: **`λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)`**.
  - VO: "Again three flags, and a gamma to make. Only y gives a gamma, but it needs an alpha. Only x gives an alpha, and what x needs is exactly y. So the answer is y applied to x of y."
- **T:** *To make an atom, find what produces it, and work backwards to its inputs.*

---

## P7. Inhabit it with what you're given (~2 min) *[Ex. 2.13]*

**P7.Q**
- Card: three types, each with a context to use:
  - (a) `(α → β) → α → γ` with `x : α → β → γ`
  - (b) `α → (α → β) → γ` with `x : α → β → α → γ`
  - (c) `(α → γ) → (β → α) → γ` with `x : (β → γ) → γ`
  - VO: "Problem seven. Now the context gives you an x to work with. Find a term of each type. Try it." `<gap 4>`

**P7.W1: (a) and (b)**
- (a) Flags `y : α → β`, `z : α`. Goal `γ`: only x makes it, from an α and a β. `z` is the α; `yz` is the β. Green box: **`λy : α → β. λz : α. xz(yz)`**.
  - VO: "In a, x makes the gamma from an alpha and a beta. z is the alpha, and y of z is the beta. That's S applied to x, in disguise."
- (b) Flags `y : α`, `z : α → β`. Goal `γ`: x makes it from an α, a β and an α. Give it `y`, `zy`, `y`. Green box: **`λy : α. λz : α → β. xy(zy)y`**.
  - VO: "In b, x wants an alpha, a beta, and an alpha again. y twice, with z of y in the middle."

**P7.W2: (c)**
- Flags `y : α → γ`, `z : β → α`. Goal `γ`: both `x` and `y` end in γ.
  - Try `y`: it needs an α; `z` makes α from a β, and no β is around. A dead end, faded red.
  - Try `x`: it needs a `β → γ`, a function. Raise one more flag `u : β` inside: `zu : α`, `y(zu) : γ`, so `λu : β. y(zu) : β → γ`.
  - Green box: **`λy : α → γ. λz : β → α. x(λu : β. y(zu))`**.
  - VO: "In c, y could make the gamma, but it needs an alpha, and that needs a beta we don't have. So use x instead. x wants a function from beta to gamma, and we can build one: take a beta u, turn it into an alpha with z, then into a gamma with y."
- **T:** *When the input you need is a function, build it with one more λ.*

---

## P8. Thinning: two cases (~1.5 min) *[Ex. 2.15]*

**P8.Q**
- Card: **Thinning.** *If `Γ′ ⊆ Γ″` and `Γ′ ⊢ M : σ`, then `Γ″ ⊢ M : σ`.* Subtitle: *adding declarations to a context never breaks a judgement.* (`Γ′ ⊆ Γ″` means every declaration in Γ′ is also in Γ″, in the same order.)
  - Below: *By induction on the derivation of `Γ′ ⊢ M : σ`. The (abst) case is done. Do the (var) and (appl) cases.*
  - A small grey card shows the done (abst) case, collapsed.
  - VO: "Problem eight. Thinning says that if a term has a type in some context, it keeps that type in any bigger context. The proof goes by induction on the derivation, and the lambda case is done for you. Do the variable case and the application case. Your turn." `<gap 4>`

**P8.W1: the (var) case**
- The (var) Rule Stamp drops in: the last step was `Γ′ ⊢ x : σ`, because `x : σ ∈ Γ′`.
  - The tag `x : σ` sits on the Γ′ shelf. The Γ″ shelf slides in below, longer, with the same tag on it: `x : σ ∈ Γ″`.
  - (var) again: `Γ″ ⊢ x : σ`. Green ✓.
  - VO: "If the last step was the variable rule, then x of type sigma is in the small context. Everything in the small context is in the big one too. So the variable rule gives the same judgement in the big context."
- A grey note: *no premisses, so no induction hypothesis needed.*

**P8.W2: the (appl) case**
- The (appl) Rule Stamp: premisses `Γ′ ⊢ M : σ → τ` and `Γ′ ⊢ N : σ`, conclusion `Γ′ ⊢ MN : τ`.
  - Induction hypothesis: a green ✓ lands on each premiss, and Γ′ turns into Γ″ in both: `Γ″ ⊢ M : σ → τ`, `Γ″ ⊢ N : σ`.
  - (appl) on those two: `Γ″ ⊢ MN : τ`. Green ✓.
  - VO: "If the last step was the application rule, it had two premisses. By the induction hypothesis, both still hold in the big context. Apply the rule there, and you get the conclusion in the big context."
- A one-line caption: *the (abst) case is why the hypothesis must hold for every bigger context: it extends both contexts by `x : ρ`.*
- **T:** *Each rule only looks things up in the context, so extra declarations never get in the way.*

---

## P9. Uniqueness of Types (~1.75 min) *[Ex. 2.17]*

**P9.Q**
- Card: **Uniqueness of Types.** *If `Γ ⊢ M : σ` and `Γ ⊢ M : τ`, then `σ ≡ τ`.* Subtitle: *in a fixed context, a term has at most one type.*
  - Below, the tool to use: **Generation**, three lines:
    - if `Γ ⊢ x : σ`, then `x : σ ∈ Γ`
    - if `Γ ⊢ MN : τ`, then `Γ ⊢ M : ρ → τ` and `Γ ⊢ N : ρ` for some ρ
    - if `Γ ⊢ λx : ρ. M : σ`, then `σ ≡ ρ → τ` with `Γ, x : ρ ⊢ M : τ` for some τ
  - *Prove it by induction on the shape of M.*
  - VO: "Last one, problem nine. Prove that in a given context, a term can't have two different types. You can use the generation lemma: the shape of a term tells you which rule made its type, and what the premisses were. Try it." `<gap 4>`

**P9.W1: variables and applications**
- The term's shape picks the Rule Stamp (the Generation motif).
- **M is a variable x.** Generation: `x : σ ∈ Γ` and `x : τ ∈ Γ`. A context declares each variable once, so the two tags are one tag: `σ ≡ τ`. Green ✓.
  - VO: "If M is a variable, both types come from the context. But a context declares each variable only once, so they're the same type."
- **M is an application PQ.** Generation, twice: `P : ρ₁ → σ` and `P : ρ₂ → τ`. The induction hypothesis on P (a green ✓ on P) gives `ρ₁ → σ ≡ ρ₂ → τ`. Two equal arrows have equal right-hand sides: `σ ≡ τ`. Green ✓.
  - VO: "If M is an application, generation gives P two arrow types. By the induction hypothesis on P, they're the same arrow. So their outputs match, and those outputs are sigma and tau."

**P9.W2: abstractions**
- **M is λx : ρ. P.** Generation, twice: `σ ≡ ρ → σ′` with `Γ, x : ρ ⊢ P : σ′`, and `τ ≡ ρ → τ′` with `Γ, x : ρ ⊢ P : τ′`. The input ρ is the same in both: it's written in the term. The induction hypothesis on P, in context `Γ, x : ρ`, gives `σ′ ≡ τ′`. So `σ ≡ τ`. Green ✓.
  - VO: "If M is a lambda, its input type is written right there in the term, so both types start with rho. Generation gives two types for the body, in the context extended with x, and the induction hypothesis says those agree. Same input, same output: the same type."
- A one-line caption: *so the induction hypothesis must hold for every context, not just Γ.*
- **T:** *Church-style terms carry their types with them, so the type is never in doubt.* (Contrast, one grey line: *without the annotations, `λx. x` has type `α → α`, `β → β`, ….*)

---

## S10. Outro (~20 s)
- The nine green answer boxes shrink into a 3 × 3 grid, nine ticks.
  - VO: "That's all nine. If one tripped you up, go back to its four seconds and try it again before watching the answer."
- Final card: the title, with the countdown ring as its logo.

---

## Appendix A: Facts to confirm before building
- [x] **Every typed answer type-checks.** A small Church-style λ→ checker (`scratchpad/ch2check.mjs`) checked the answers to P1 (b), (d), (e), P2 (K, S), P3 (a), P4 (c), P5 (a), (b), P6 (a), (b) and P7 (a), (b), (c), with the contexts shown. All 14 gave exactly the claimed type.
- [ ] **The untypable cases are argued, not checked.** P1 (a), (c) and P3 (b) each come down to a type equal to a strictly larger type containing it. Keep the on-screen argument to "the type would have to contain itself".
- [ ] **P1 is Curry-style.** The terms have no annotations, and the answer is any assignment that works. Show the most general one (fresh letters), not a special case.
- [ ] **P4 (c) needs a context.** The source term has free x and y. The context `x : α → β, y : β → γ` is a choice; any matching pair works. Say "give them matching types", not "the context is".
- [ ] **P4 (b)'s statement** is `(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))`. On screen, keep the brackets as given, even though arrows group to the right.
- [ ] **P5 (b)** may use the shortened flag form. P5 (a) is shown in the shortened form too, for consistency; mention once that the (var) lines are left out.
- [ ] **P8:** the source's statement of Thinning has `Γ′ ⊆ Γ″`. It says "subcontext" (same order). Don't call it a subset.
- [ ] **P9:** the source says "induction on the construction of M". The abstraction case needs the hypothesis for the extended context, so the statement proved by induction is "for every Γ, σ, τ". Say this in the caption, as above.
- [ ] **Turnstile.** The extracted PDF text shows `⊣` where the printed page has `⊢`. Use `⊢` on screen.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| `α, β, γ, δ` (types) | "alpha", "beta", "gamma", "delta" |
| `σ, τ, ρ`, `Γ` | "sigma", "tau", "rho", "gamma" (context: "the context gamma", or just "the context") |
| `σ → τ` | "sigma to tau" |
| `α → α → β` | "alpha to alpha to beta" |
| `(α → β) → α` | "alpha-to-beta, to alpha" (a pause marks the brackets) |
| `Γ ⊢ M : σ` | "in context gamma, M has type sigma" |
| `λx : σ. M` | "lambda x of type sigma, M" |
| `g ∘ f` | "g after f" |
| `⇒`, ⇒-elim, ⇒-intro | "implies", "modus ponens" / "implication elimination", "implication introduction" |
| (var), (appl), (abst) | "the variable rule", "the application rule", "the abstraction rule" |
| K, S | the letter names |
| `≡` | "is the same as" |

**Narration rules:**
- Never read a type symbol by symbol when it's long; describe its shape ("x takes two alphas and gives a beta").
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.
- The pause cue varies: "Pause the video and try it." the first time, then "Your turn." or "Try it."

## Appendix C: Build plan
```
pause-and-type/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit)
  narration/main/        # one FNN.txt per frame, {cue} markers, <gap 4> after each question
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs (with <gap N> silence splicing), build-index.mjs, check-tags.mjs
```
- **Reuse:**
  - From *Only What Fits*: the type badges and plug test, the context shelf, flags, the Three Readings.
  - From *Pause and Try*: the frame template (question card, shrink to strip, green answer box, takeaway banner), the countdown ring, `<gap N>` splicing and the `A.countdown` verb.
- **New:** the Unknown Badge that snaps when it must contain itself (P1, P3), the goal-search lighting on the shelf (P6, P7), and the Rule Stamp with induction ✓s (P8, P9).
- **Frame count (29):** S0 (3) · P1 (3) · P2 (2) · P3 (2) · P4 (3) · P5 (3) · P6 (3) · P7 (3) · P8 (3) · P9 (3) · outro (1). Q frames are 1 each; W frames as listed.
- **Voice:** Clyde on `eleven_v4` for the final render, `eleven_v3` for test narration. Reuse the existing SFX set.
- **Pacing:** short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).

## Appendix D: Open decisions
- **Title.** "Pause and Type" is the working title, a pair with *Pause and Try*. Alternatives: "Your Turn: Simple Types", "Nine Problems, Typed".
- **A written solutions doc.** *Pause and Try* had one. This outline's worked answers could become "Chapter 2 Problem Set: Odd Exercises, Worked" before storyboarding.
- **One pause per problem, or per part?** P1, P4 and P7 have several parts. Right now there's one 4 s pause after all parts are read, as in *Pause and Try*.
- **P4 is the longest problem** (four parts, ~2 min). It could be split into two problems ("three readings" and "what they share"), making ten in all.
- **P8 and P9 are proofs**, not calculations, and harder to try in 4 s. Keep the 4 s for consistency, or allow 6 s for these two.
