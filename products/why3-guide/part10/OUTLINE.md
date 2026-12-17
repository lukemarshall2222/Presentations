# Rewrite, Compute, Induct *(working title)*
### Steering a stuck proof by hand, part two: using an equation, opening a definition, letting Why3 calculate, proving by induction, clearing the clutter, and the conversions the provers' drivers run for you

*An outline for Part 10 of the Why3 guide series (`products/why3-guide/BRIEF.md`), from `material/Why3-docs.pdf`, the Why3 1.9.0 manual: the second half of the transformation catalogue (PDF pp. 156–174, read in full; p.159 also read as an image). The first half of the catalogue (splitting, intros and revert, apply, exists, left and right, assert, cut, pose, instantiate, case, destruct, hide) belongs to Part 9. Checks: `products/why3-guide/check/part10-*.py` (Appendix B).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.**
  - It never says "the manual", "the documentation", "the catalogue", "this chapter", a section, figure or page number, and it never refers to another video.
  - It names no people, publications or reports.
  - What it leans on is re-taught on the Toolkit card (S0-2): what a task is, what a transformation does, and how to apply one in the graphical tool or on the command line.
- **Review only.** Why3 is not installed and nothing here was run through it.
  - Every before/after on screen is copied exactly from the source and labelled *example from Why3's reference*.
  - Code written for the video is tagged *illustration*: the pause examples in S1-3 and S2-3, `sqr 3 = 9` in S3-2, the looping rule in S3-4, and the derivation picture in S4-7.
  - Every claim that can be computed is checked in `check/part10-*.py` (4 scripts, 20,561 checks, all passing).
- **Corrections and additions shown on screen** (Appendix C):
  - `unfold` is described as acting "in the given hypothesis", but its first example (and its default) is the goal; the video says *in the goal, or in a hypothesis with `in h`*.
  - The rule for `with` (it fills only the variables Why3 can't read off the goal, in the order they are quantified) is never stated. The video states it, marked as the pattern every example follows.
  - `compute`'s `branches` option is listed but never explained. The video shows the option and says only that it exists.
  - `induction_pr` and `inversion_pr` are names without descriptions. The video gives each a one-line meaning drawn from its name, marked as such.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S1-3, S2-3, S4-2), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device used twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures are tagged *illustration* the first time they appear.
- **Recurring elements** (named, so allowed to repeat):
  - **The task card**: hypotheses stacked above a thin rule, the goal below it, in JetBrains Mono on a slate card, labelled *task* the first time. Every before/after is two task cards side by side, *before* on the left, *after* on the right.
  - **The goal-status chip** (series-wide): green ✓ proved (#4fb37a), amber ? unknown (#e0a84a), red ✗ invalid, grey clock timeout.
  - **The family swatches**: six paint chips fanned in S0-2, one colour per family (equations copper, definitions teal, compute violet, induction gold, cleaning slate, drivers sand). Each section's task cards carry their family's swatch in the top-right corner. The fan is called back in S7-1.
  - **The Toolkit card** (S0-2).
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `magnify` | S1-1 | `rewrite` hunts for an instance: the lens finds `a y`, the spot where the equation's left side `a x` fits |
| `tint` | S1-6 | `subst`: every copy of `y + 1` that lands where `x` stood arrives tinted copper, so you can count them |
| `glow` | S3-3 | an axiom declared as a rewrite rule lights up and gains a one-way arrow |
| `scanlines` | S3-4 | `compute`'s step counter on a little monitor, running to its limit of 1000 |
| `checkerboard` | S4-6 | lexicographic induction over two lists, visited square by square, row before column |
| `burlap` | S5-2 | `remove_unused`: unused symbols bagged in sacking and carried off, an axiom tied to its symbol going in the same sack |

All six are this part's allotment in the series brief, and none is used twice here. `magnify` and `glow` are common in the ledger, but here each has a precise meaning: finding where a pattern matches, and marking a rule. Neither magnifies a number or highlights an outlier, the way earlier videos used them.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min: 8 sections, 29 beats, about 10,000 characters of narration at about 13.5 characters a second (≈ 12:20), plus three 4 s pauses and ≈ 0.6 s gaps (≈ 12:50 in all). Real eleven_v4 runs have come in 10–25 % under such estimates, so expect 10:30–12:30. |
| **Assumed audience** | A programmer who has used Why3 a little: written a WhyML goal or function, called a prover, and seen a goal stay amber. They know what a hypothesis and a goal are and that a transformation turns one task into others. No proof-assistant experience is assumed. |
| **Thesis** | When a prover stalls, it is often missing one step a person can see: an equation to use, a definition to open, a calculation to run, an induction to set up, or a context to clear. Why3's transformations make that step for it, and each one leaves behind only goals that, once proved, prove the original. A further family converts a task into what each prover understands, and the provers' drivers run those for you. |
| **One-line close** | "Change the goal's shape, never its truth: a transformation leaves only goals that, once proved, prove the original." |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **task** (hypotheses plus one goal), **transformation** (turns a task into zero or more tasks; prove them and the original is proved);
- **rewrite**, **instance** (the equation's left side with its variables filled in), **side goal** (a premise the step leaves to prove);
- **substitute**, **unfold** (replace a name by its definition), **inline**, **ground term** (a term with no variables);
- **compute**, **rewrite rule** (an equation used left to right), **meta** (a declaration that sets an option on a symbol or a fact);
- **induction**, **base case**, **step case**, **induction hypothesis**, **strong induction** (you may assume every smaller case, not just the one before), **lexicographic** (by the first, then the next);
- **inductive predicate** (a property defined by rules);
- **driver** (the file that says how to talk to one prover).

### Notation on screen
- WhyML exactly as in the source: `->`, `/\`, `\/`, `not`, `<>`, `forall x:int.`; in prose, ≤ ≥ ≠ and ⇒ (never ⟹).
- Transformation commands in amber mono, as typed: `rewrite eq with 0`.
- Example tasks from the source are labelled *example from Why3's reference*; ours are labelled *illustration*.
- Every raw text element carries `color: C.text`.

---

## S0. When the prover needs a hand (~1.3 min)

### S0-1 One step short *(≈ 35 s)*
> A prover can be one step away from a proof and never find it. A person often sees the step at once: use this equation here, open that definition, just calculate, or argue by induction. Why3 lets you take that step for the prover. You apply a transformation, and the task in front of you becomes one or more new tasks. Prove those, and the original is proved too.

*Animation, slide S0-1*
- **The device: a log split down the grain.** A task card (recurring, first appearance, labelled *task*) is drawn on the end of a short log standing on a chopping block. Two hypotheses sit above its rule and the goal below, with an amber ? chip beside the goal.
- On "take that step", a wedge taps in and the log splits along its grain into two halves, each carrying a narrower task card with an amber chip.
- On "Prove those", both chips turn green one after the other. The halves close back together along the split, and the original card's chip turns green last: *these proved ⇒ that proved*.

### S0-2 Toolkit and the six families *(≈ 45 s)*
> To apply one in the graphical tool, select a goal and pick it from the right-click menu, or type it in the command field, arguments and all. On the command line, `why3 prove -a` applies one before calling a prover, and `why3 show transformations` lists every one your installation has. This video covers six families: rewriting with equations, opening definitions, computing, induction, cleaning the context, and the conversions done for each prover.

*Animation, slide S0-2*
- **The device: a fan of six paint chips.** The Toolkit card (recurring) rises from the bottom edge with three rows, typing in on their words: *graphical tool: right-click, or type in the command field*; `why3 prove -a <name>`; `why3 show transformations`.
- On "six families", a fan of six paint chips swings open to the card's right, one chip per family, each printed with its name: *equations* (copper), *definitions* (teal), *compute* (violet), *induction* (gold), *cleaning* (slate), *drivers* (sand). The chips are the recurring family swatches; each later section's cards wear theirs in a corner.

---

## S1. Using an equation (~4.4 min)

### S1-1 rewrite *(≈ 40 s)*
> Here a hypothesis says: for every x other than zero, a of x equals b of x. The goal says a of y is true. Applying `rewrite eq` looks through the goal for an instance of the equation's left side. It finds a of y, with x standing for y, and replaces it with b of y. But the equation only holds when x isn't zero, so you also get a second goal: y is not zero. Like applying any hypothesis, rewriting leaves its premises to prove.

*Animation, slide S1-1*
- Task card on the left (*example from Why3's reference*): `function a int : bool`, `function b int : bool`, `constant y : int`, `axiom eq : forall x:int. not x = 0 -> a x = b x`; goal `G : a y = True`.
- **The device: a magnifying lens hunting for the pattern (`magnify`, its only use).** On "looks through the goal", a lens drifts along the goal line. On "a of y", it stops over `a y` and the text under the lens swells. A faint copy of the equation's left side, `a x`, slides up beside it, and the `x` drops onto the `y` with a small `x := y` tag.
- On "replaces it with b of y", the lens lifts and `a y` becomes `b y` in the after card on the right: goal `G : b y = True`.
- On "a second goal", a second after card slides out beneath it: goal `G : not y = 0`, with the premise `not x = 0` in the axiom highlighted copper, the same colour as the new goal.

### S1-2 rewrite with *(≈ 45 s)*
> Sometimes the goal doesn't decide every variable. Here the equation also needs z equal to zero, and nothing in a of y says what z should be. So you name it: `rewrite eq with 0`. The `with` list fills in, in the order they're quantified, only the variables Why3 can't read off the goal. Here x is read off as y, and z becomes zero. You get three goals: the rewritten one, zero equals zero, and y is not zero. To rewrite several hypotheses or goals at once, `rewrite_list` takes a list of targets.

*Animation, slide S1-2*
- The axiom on its own line (*example from Why3's reference*): `axiom eq : forall x:int, z:int. z = 0 -> not x = 0 -> a x = b x`.
- **The device: a two-socket plug strip.** Under the `forall`, a plug strip with two sockets appears, labelled `x` and `z`. On "can't read off", a grey plug marked `y` travels along a cord from the `y` in the goal and seats itself in the `x` socket. The `z` socket stays empty, its indicator dark.
- On "`rewrite eq with 0`", the command types out in amber, and an amber plug marked `0` seats in the `z` socket; its indicator lights.
- On "three goals", three small after cards deal out in a row: `b y = True`, `0 = 0`, `not y = 0`. The middle one gets a ✓ immediately; it is trivially true.
- On "`rewrite_list`", a footnote line types under the row: `rewrite_list`, *the same, in several hypotheses or goals at once*.

### S1-3 Pause: what must `with` supply? *(question + 4 s countdown, ≈ 20 s)*
> Your turn. The axiom e says: for all x, k and m, if k equals m, then f of x equals g of x. The goal is f of seven equals zero. To rewrite with e, which variables must the `with` list supply?

*Animation, slide S1-3*
- One task card, tagged *illustration*: `axiom e : forall x k m: int. k = m -> f x = g x` and goal `G : f 7 = 0`. Below it is the question: *`rewrite e with …`: which variables must you give?*
- Nothing moves. Only the question, the card and the countdown ring are on screen.

### S1-4 Answer: the ones the goal can't decide *(≈ 30 s)*
> x is decided by the goal: matching f of x against f of seven makes x seven. But k and m appear nowhere in f of x, so nothing decides them. You supply both, in order: `rewrite e with 0, 0`. Then the goal becomes g of seven equals zero, and the premise becomes zero equals zero.

*Animation, slide S1-4*
- **The device: three mailboxes with flags.** The `forall x k m` line from the question returns with a small mailbox above each variable, flags down.
- On "x is decided", a `7` envelope slides out of `f 7` into the `x` box and its flag rises green.
- On "k and m appear nowhere", a dashed outline runs round `f x` to show neither letter is inside it, and the `k` and `m` boxes stay empty, flags down, outlined amber.
- On "`rewrite e with 0, 0`", the command types in amber, and two `0` envelopes post into the amber boxes in order, k first; their flags rise.
- On "g of seven", two after cards drop into a tray: `g 7 = 0` and `0 = 0` (✓).

### S1-5 replace *(≈ 35 s)*
> `replace` swaps one term for another, in the goal or in a hypothesis, and leaves you a goal saying they're equal. Replacing y plus one by x plus two in h turns h into x at least x plus two. The second goal asks you to prove y plus one equals x plus two. It's an assert and a rewrite in one step. In this example the new h can never hold, so everything rests on that second goal.

*Animation, slide S1-5*
- Task card (*example from Why3's reference*): `constant x : int`, `constant y : int`, `axiom h : x >= (y + 1)`, goal `G : true`.
- **The device: a pawn ticket.** On "swaps one term for another", the term `(y + 1)` in `h` lifts out of the line, and `(x + 2)` slides into its place: `axiom h : x >= (x + 2)`.
- On "leaves you a goal saying they're equal", a pawn ticket tears off and pins itself to the card's edge, the term handed over in exchange for it: `goal G : (y + 1) = (x + 2)`.
- On "can never hold", a red hairline strikes through the new `h` with the margin note *x ≥ x + 2 is never true* (checked). The ticket brightens: the whole weight now rests on redeeming it.

### S1-6 subst *(≈ 40 s)*
> `subst x` removes a constant altogether. It finds a hypothesis that pins x down, here x equals y plus one. It writes y plus one wherever x was, then deletes that hypothesis and x itself. What's left says the same thing in fewer symbols. That's meant for you, the reader of a messy task: provers already substitute on their own, so `subst` shouldn't help them.

*Animation, slide S1-6*
- Task card (*example from Why3's reference*): `constant x, y, z : int` (three lines in the source), `axiom h : x = y + 1`, `axiom h1 : z = (x + y)`, goal `G : x = z`.
- **The device: tinted copies landing where x stood (`tint`, its only use).** On "finds a hypothesis", `h` gets a copper outline. On "writes y plus one wherever x was", copies of `y + 1` fly from `h` to each `x`, in `h1` and in the goal, and each lands tinted copper: `z = ((y + 1) + y)` and `(y + 1) = z`.
- On "deletes that hypothesis and x itself", `h` and `constant x` slide off the card's left edge.
- On "meant for you", a small reading-glasses icon settles over the after card, captioned *for readability; provers substitute on their own*.

### S1-7 subst_all *(≈ 35 s)*
> `subst_all` does this for every constant it can, in an order Why3 doesn't specify. Here x, x1 and z all go, leaving one goal about y alone: y plus one equals y plus one plus y. That only holds when y is zero. The original only held when y was zero too. Every rewrite here changes how a task looks, never whether it's true.

*Animation, slide S1-7*
- Before card (*example from Why3's reference*): `x`, `x1`, `y`, `z`; `h : x = (y + 1)`, `hx1 : x = x1`, `h1 : z = (x + y)`; goal `G : x = z`.
- **The device: sugar cubes dissolving.** On "for every constant it can", the constants `x`, `x1` and `z` are drawn as three small cubes. They dissolve one at a time, in a deliberately shuffled order with no numbering, into the goal, which reforms as `G : (y + 1) = ((y + 1) + y)`.
- On "only holds when y is zero", a small dial under the goal sweeps y from −3 to 3 and stops green only at 0 (checked).
- On "never whether it's true", the two cards' chips are both amber, side by side, as equals.

---

## S2. Opening definitions (~2.3 min)

### S2-1 unfold *(≈ 35 s)*
> When the step a prover needs is buried in a definition, `unfold` lays it out. Here p of x is defined as x at most twenty-two. `unfold p` replaces p of twenty-one in the goal by twenty-one at most twenty-two, which any prover can settle. Add `in h` to unfold inside a hypothesis instead. Here both uses of p in h become inequalities.

*Animation, slide S2-1*
- Task card (*example from Why3's reference*): `predicate p (x:int) = x <= 22`, `axiom h : forall x:int. p x -> p (x - 1)`, goal `G : p 21`.
- **The device: an ice-cube tray moulded from the definition.** The definition line sits at the top; below it, an ice-cube tray whose cell is shaped like the body `x <= 22`, with a hollow where `x` goes.
- On "replaces p of twenty-one", `21` pours into the hollow, the cube sets, pops out as `21 <= 22`, and drops into the goal where `p 21` was: `G : 21 <= 22`, with a green ✓ chip.
- On "`in h`", two more cubes pop out, filled with `x` and `x - 1`, and drop into `h`, giving `forall x:int. x <= 22 -> (x - 1) <= 22`.

### S2-2 Inlining, three widths *(≈ 40 s)*
> Three cousins expand definitions automatically. `inline_goal` expands the outermost symbols of the goal that have a definition that isn't recursive. `inline_all` expands every definition that isn't recursive, everywhere. `inline_trivial` expands only definitions that merely pass their arguments on to another function, and many drivers run it before the task reaches a prover. Tag a function with the inline-trivial attribute to force it to be expanded.

*Animation, slide S2-2*
- A task card with three defined symbols in the goal, one nested inside another (*illustration*), plus one recursive definition marked with a small loop icon.
- **The device: a trowel, then a tiller.** The card is drawn as a garden bed, each defined symbol a bulb in the soil. On "`inline_goal`", a trowel turns over only the top layer of the goal row: its outermost bulb opens into its definition; the inner one stays buried.
- On "`inline_all`", a rotary tiller runs the length of the bed and every bulb that isn't recursive opens. The one with the loop icon is a stone, and the tiller rides over it.
- On "`inline_trivial`", a narrow row is marked off with string, labelled *argument-passing only* (the exact rule is the next pause), and the attribute `[@inline:trivial]` types beside it with *force it*.

### S2-3 Pause: which ones are trivial? *(question + 4 s countdown, ≈ 25 s)*
> Here is the rule for `inline_trivial`: in the body, each argument passed on must be a constant term or one of the parameters, and no parameter may be used twice. Which of these four definitions qualify?

*Animation, slide S2-3*
- Four definition lines, tagged *illustration*:
  1. `function swap2 (x y: int) : int = g y x`
  2. `function twice (x: int) : int = g x x`
  3. `function next (x: int) : int = g (x + 1) 0`
  4. `function at3 (x: int) : int = g 3 x`

  Above them are the two rules as one-liners: *each argument: a ground term or a parameter*; *each parameter: at most once*.
- Nothing moves. Only the question, the lines, the rules and the countdown ring are on screen.

### S2-4 Answer: two pass, two don't *(≈ 30 s)*
> swap2 passes: it uses y and x once each. twice fails: it passes x twice. next fails: x plus one is neither a constant nor a bare parameter. at3 passes: three is a ground term, a term with no variables. So inline_trivial removes swap2 and at3, and leaves the other two for a prover to reason about.

*Animation, slide S2-4*
- **The device: a ticket punch.** The four lines become four tickets with two punch spots each, labelled *rule 1* and *rule 2*.
- On each name in turn, a punch comes down: swap2 gets two clean holes; twice gets a hole for rule 1 and a red notch for rule 2 under the second `x`; next gets a red notch for rule 1 under `(x + 1)`; at3 gets two clean holes.
- On "removes swap2 and at3", the two fully punched tickets slide through a slot on the right and vanish. The two notched tickets stay. (Checked: `part10-defs.py`.)

---

## S3. Letting Why3 calculate (~2.8 min)

### S3-1 compute *(≈ 40 s)*
> `compute` simplifies a goal hard. Built-in operations on explicit constants are evaluated: arithmetic, equality between numbers or between constructors, Boolean logic. It also simplifies `if` and `match`, extracts record fields, and applies functions to their arguments. At best the goal becomes simply true, and no subgoal is left. Six times seven equals forty-two disappears that way.

*Animation, slide S3-1*
- **The device: a hand-cranked desk calculator.** A one-line task card: goal `G : 6*7 = 42`. Beside it, a brass arithmometer with number wheels and a side crank (*illustration*).
- On "evaluated", `6` and `7` are set on the sliders, the crank turns, and the result wheels click round to `42`. The left side of the goal becomes `42`, then the whole goal becomes `true`.
- On "no subgoal is left", the card folds into a single green ✓ chip and nothing replaces it.
- On "`if` and `match`, extracts record fields, and applies functions", three tiny before→after chips type down the side in order: `if true then a else b` → `a`; `{x = 1; y = 2}.x` → `1`; `(fun v -> v + 1) 2` → `2 + 1` → `3` (*illustration*).

### S3-2 Which definitions it opens *(≈ 35 s)*
> By default `compute` also unfolds definitions, even recursive ones. Pass `nodef` and it unfolds none of them. Then you can let particular symbols back in: declare the meta `rewrite_def` on a function, like sqr here, and compute nodef will unfold that one alone.

*Animation, slide S3-2*
- **The device: a toll booth.** A toll booth labelled `compute`, with a queue of defined symbols as small cars: `sqr`, `f`, `g`, and a recursive `len` with a loop icon.
- On "unfolds definitions, even recursive ones", the barrier is up and all four drive through, each opening into its definition past the booth.
- On "Pass `nodef`", the barrier drops and stays down.
- On "declare the meta `rewrite_def`", the two source lines type in: `function sqr (x:int) : int = x * x` and `meta "rewrite_def" function sqr`. A pass sticker lands on `sqr`'s windscreen; the barrier lifts for it alone, so `sqr 3 = 9` becomes `3 * 3 = 9`, then `true` (*illustration*; checked).

### S3-3 Rewrite rules *(≈ 45 s)*
> You can also give `compute` equations to use. An axiom or lemma whose statement is an equality, or an if-and-only-if, under any number of for-alls, becomes a rewrite rule when you declare `meta "rewrite"` on it, or tag it with the rewrite attribute. Rules always rewrite left to right, and nothing checks that they stop or agree with each other. The attribute can also mark a premise, for local rewriting. A lemma like this one is proved by introduce_premises, then compute nodef.

*Animation, slide S3-3*
- **The device: an axiom that lights up and gains a one-way arrow (`glow`, its only use).** Three source lines type in: `axiom a: forall ... t1 = t2`, `meta "rewrite" prop a`, and the attribute form `axiom a [@rewrite]: forall ... t1 = t2`.
- On "becomes a rewrite rule", the axiom line glows violet, and its `=` grows a single arrowhead pointing right: `t1 → t2`.
- On "nothing checks", a small amber caution chip reads *no check that rules stop, or agree*.
- On "local rewriting", the source lemma types in: `lemma l: forall x y. ([@rewrite] x = y) -> f x = f y`. The inner `x = y` glows briefly on its own, and two command chips appear in order beneath it: `introduce_premises`, `compute nodef`.

### S3-4 A limit on effort *(≈ 40 s)*
> All this can run a long time, or forever. A rule saying x plus y equals y plus x would flip a sum back and forth without end. So `compute` stops after a thousand steps, warns you, and hands back the goal as far as it got. Raise the limit with the meta `compute_max_steps`. Add `in H` to compute inside a hypothesis instead of the goal. There's also a `branches` option, which we'll leave aside.

*Animation, slide S3-4*
- **The device: a small monitor counting steps (`scanlines`, its only use).** A little monitor sits beside a task card whose goal holds `a + b` (*illustration*: the rule `x + y = y + x`).
- On "flip a sum back and forth", the term on the screen alternates `a + b`, `b + a`, `a + b`, and the step counter in the corner runs up through 10, 100 and 999 under faint scanlines.
- On "stops after a thousand steps", the counter freezes at `1000`. An amber *warning: step limit* banner slides in, and the card is handed back unchanged (checked: no normal form).
- On "`compute_max_steps`", the meta types under the monitor: `meta "compute_max_steps" 1_000_000`. On "`in H`" and "`branches`", the full command signature types in: `compute [nodef] [branches] [in H]`.

---

## S4. Induction (~3.4 min)

### S4-1 induction on an integer *(≈ 55 s)*
> Some goals need induction. Here the goal is p of n, and a hypothesis h says p one of n. `induction n` makes two tasks. The base case adds: n is at most zero. That's every number from zero down, not just zero itself. The step case adds: n is positive, and Hrec. Hrec says that for every smaller n one, if p one holds of n one, so does p. That's strong induction: you may use any smaller case, not just the one before. And h came along as a condition. To start somewhere other than zero, use `induction n from` that number.

*Animation, slide S4-1*
- Before card (*example from Why3's reference*): `constant n : int`, `predicate p int`, `predicate p1 int`, `axiom h : p1 n`, goal `G : p n`.
- **The device: an escalator rising from a landing.** Below the card, an escalator climbs to the right from a long flat landing. The landing is labelled `n ≤ 0` and extends to the left edge of the frame; the steps are numbered 1, 2, 3 and so on.
- On "The base case", the landing fills gold across its whole length, not just at one point, with the caption *every n ≤ 0*. The base card shows `axiom Init : n <= 0`.
- On "The step case", the step card types `axiom Init : 0 < n` and `axiom Hrec : forall n1:int. n1 < n -> p1 n1 -> p n1`. The escalator carries a gold marker up to step `n`, and a fan of thin gold lines from every lower step and the landing to `n` shows *any smaller case*.
- On "h came along", the `p1 n1 ->` inside Hrec flashes in the same colour as `h`.
- On "`induction n from`", the landing's edge slides right to a chosen number.

### S4-2 Pause: why does p1 ride along? *(question + 4 s countdown, ≈ 20 s)*
> Your turn. Why does Hrec say "if p one of n one, then p of n one", and not simply "p of n one" for every smaller n one?

*Animation, slide S4-2*
- The step card from S4-1, with `p1 n1 ->` boxed and a ghost alternative beside it: `forall n1:int. n1 < n -> p n1`, with a question mark.
- Nothing moves. Only the question, the card and the countdown ring are on screen.

### S4-3 Answer: you only ever claimed the conditional *(≈ 40 s)*
> The task never said p of n outright. With h, it says: if p one holds of n, then p does. That conditional is all there is to carry down to smaller numbers. Assuming p of every smaller number would assume more than was ever claimed. With that version, a statement that's false can be proved.

*Animation, slide S4-3*
- **The device: a tow rope.** The claim is drawn as a small cart `p n` hitched by a rope marked `p1` to a post: it only moves where `p1` pulls it.
- On "carry down to smaller numbers", copies of the cart roll down to 3, 2 and 1, each still on its `p1` rope.
- On "assume more than was ever claimed", one copy's rope is cut and it rolls free, swelling oversized, with a red ✗ and the caption *assumes p everywhere below*.
- On "a statement that's false", a small counter-model panel types in (checked, `part10-induction.py`): *Without `p1` in Hrec there are p and p1 for which both cases check, yet p1 5 is true and p 5 is false.*

### S4-4 Induction over a structure *(≈ 35 s)*
> For lists, trees and other data types, `induction_ty_lex` inducts on a variable's structure. For length of l at least zero, it builds one case per constructor. For the empty list, prove it outright. For a cons cell, a then l one, you may assume the claim for the shorter list l one.

*Animation, slide S4-4*
- Goal (*example from Why3's reference*): `goal G: forall l: list 'a. length l >= 0`.
- **The device: a stack of pancakes on a plate.** A stack of four pancakes, `[a; b; c; d]` (*illustration*), sits under the goal.
- On "one case per constructor", the goal re-forms as the source's `match l with | Nil -> … | Cons a l1 -> length l1 >= 0 -> length l >= 0 end`.
- On "the empty list", the stack is just the bare plate, labelled `Nil`.
- On "a cons cell", the four pancakes are back, with the top one lifted on a spatula and labelled `a`. The three beneath, labelled `l1`, get a gold outline marked *assumed*.

### S4-5 Choosing what to induct on *(≈ 35 s)*
> When several variables could serve, Why3 picks one by a heuristic. To choose for it, tag a variable with the induction attribute, here l one in associativity of append. Tag several and the induction is lexicographic, left to right: first on one, then on the next. `induction_arg_ty_lex` does the same for a variable you name.

*Animation, slide S4-5*
- Goal (*example from Why3's reference*): `goal G: forall l1 [@induction] l2 l3: list 'a. l1 ++ (l2 ++ l3) = (l1 ++ l2) ++ l3`.
- **The device: a dowsing rod.** The three variables `l1 l2 l3` sit in a row. On "by a heuristic", a forked dowsing rod hovers over them, its tip twitching between one and another.
- On "tag a variable", the attribute `[@induction]` lights gold beside `l1`, and the rod dips hard and holds there.
- On "Tag several", `l2` lights too; small numbers *1* and *2* appear on the two tags, and the rod dips at `l1` first, then `l2`. The visual for the lexicographic order follows on the next slide.

### S4-6 What lexicographic means *(≈ 25 s)*
> Lexicographic means: a case is smaller if its first variable is smaller, or if the first is equal and the second is smaller. Like words in a dictionary.

*Animation, slide S4-6*
- **The device: a board visited row by row (`checkerboard`, its only use).** A 4 × 4 board, rows `l1` by length 0–3 and columns `l2` by length 0–3 (*illustration*).
- On "a case is smaller", squares light gold in order, row by row: the whole first row before any square of the second, and so on. A ghost arrow shows every square that comes before a chosen square: all earlier rows, plus the earlier squares in its own row.
- On "dictionary", two small words, `ab` and `b`, sit beside the board in dictionary order.

### S4-7 Inductive predicates *(≈ 25 s)*
> Some properties are defined by rules: an inductive predicate. For these, `induction_pr` does induction over how a fact was derived, and `inversion_pr` reasons back from a fact to the rules that could have made it. Each has an `arg` version for a hypothesis you name.

*Animation, slide S4-7*
- **The device: a derivation tree run forward, then back.** A small derivation tree (*illustration*: `even 4` from `even 2` from `even 0`, with rule names on each bar).
- On "how a fact was derived", gold flows up the tree from the leaves to the root.
- On "reasons back", the flow reverses from the root down to its last rule, which outlines itself: *which rule made this?*
- On "`arg` version", the two names type as chips: `induction_arg_pr`, `inversion_arg_pr`. A small margin note: *names from the reference; meanings as their names say*.

---

## S5. Cleaning the context (~1.6 min)

### S5-1 Keep only what matters *(≈ 30 s)*
> A large context can drown a prover. `clear_but` removes every hypothesis except the ones you name, like h twenty-three and h twenty-five. `remove` deletes the ones you name instead.

*Animation, slide S5-1*
- **The device: paperweights on a desk being swept.** A task card stretched tall, with thirty hypothesis lines (*illustration*), two of them labelled `h23` and `h25`.
- On "except the ones you name", two brass paperweights land on `h23` and `h25`. A sweeping arm passes left to right, and every other line slides off the desk edge.
- On "`remove`", the source's tiny example plays in a corner: `axiom h : true` / `goal G : true`, where `remove h` lifts out the one axiom.

### S5-2 Removing what's unused *(≈ 40 s)*
> `remove_unused` drops every logic symbol that neither the goal nor any hypothesis uses. If an axiom only exists to define a symbol, say so with the meta "remove_unused colon dependency". Then the axiom doesn't count as a use, and when nothing else needs the symbol, both go. An axiom stays as long as any symbol it defines is still needed. The variant that keeps constants always keeps them, unless you mark one with "remove_unused colon remove_constant".

*Animation, slide S5-2*
- **The device: burlap sacks for the unused (`burlap`, its only use).** A context of symbols and axioms is drawn as a table of labelled tags. On "neither the goal nor any hypothesis uses", unused tags are lifted into a burlap sack at the right, which ties itself shut.
- On "only exists to define a symbol", a twine loop ties `axiom a` to `function f`, and the meta types: `meta "remove_unused:dependency" axiom a, function f`. On "both go", the tied pair drops into a second sack together.
- On "stays as long as", a variant plays: the goal starts using `f`, and the pair is lifted back out of the sack.
- On "keeps constants", a constant tag `c` stays pinned to the table with a slate pin, and the second meta types under it: `meta "remove_unused:remove_constant" constant c`. The pin pops out.

### S5-3 Tidying formulas *(≈ 35 s)*
> The simplify family tidies formulas. `simplify_formula` turns t equals t into true and clears away the trues and falses left in the logic. Its task version also drops a goal that's become true. `simplify_trivial_quantification` turns "for all x, if x equals t then P of x" into P of t. `simplify_recursive_definition` splits apart definitions that aren't really mutually recursive. `simplify_array` rewrites array reads with a standard lemma about maps.

*Animation, slide S5-3*
- **The device: a sanding block on a rough formula.** A formula drawn as a rough plank (*illustration*): `(t = t) /\ (f /\ f) /\ (g \/ true)`, with each redundant part a raised knot.
- On "true", a sanding block passes over: `t = t` sands down to `true` and disappears from the conjunction, `g \/ true` sands to `true` and goes the same way, and `f /\ f` smooths into `f`.
- On "drops a goal that's become true", a pruned goal becomes a green ✓ chip and leaves.
- On "`simplify_trivial_quantification`", a second branch shows `forall x, x = t -> P x`, which the block sands down to `P t` (checked on small models: `part10-defs.py`).
- On "`simplify_recursive_definition`" and "`simplify_array`", the two names type in as chips with five-word glosses: *untangle false mutual recursion*; *array reads via a map lemma*.

---

## S6. What the drivers do for you (~1.0 min)

### S6-1 Conversions at the border *(≈ 55 s)*
> One last family you'll rarely type yourself. Each prover understands a narrower logic than WhyML, so a driver converts the task on the way. `eliminate_algebraic` turns data types into plain first-order definitions. `eliminate_definition` and `eliminate_recursion` turn definitions into axioms. `eliminate_if` and `eliminate_let` remove `if` and `let` from formulas and terms. `eliminate_inductive` turns inductive predicates into axioms. `eliminate_builtin` drops definitions of symbols the prover already knows. And `encoding_smt` and `encoding_tptp` translate types away, to one type per use or to none.

*Animation, slide S6-1*
- **The device: a bureau de change.** A task card walks up to an exchange counter labelled *driver*. The board behind it, headed with a prover's name, lists what that prover accepts: *first-order logic, no `if`, no `let`, no data types* (*illustration*).
- On each name in turn, the clerk exchanges one of the card's features for the prover's own, like notes changed into another currency (one exchange per phrase):
  - `type list` → *first-order definitions*;
  - `function f = …` → `axiom f_def`;
  - `if … then … else` and `let` vanish into plain connectives;
  - `inductive` → *axioms*;
  - a built-in `+` needs no exchange: its definition is simply dropped;
  - `'a` → `int`, `real` (SMT), then → *no types* (TPTP).
- The card exits the far side reshaped, with a sand swatch in its corner. A margin list gives the full set with one-line glosses: `eliminate_definition_func` / `_pred`, `eliminate_if_term` / `_fmla`, `eliminate_let_term` / `_fmla`, `eliminate_mutual_recursion`, and `eliminate_literal` (*literals of range and float types replaced by constants with axioms*).

---

## S7. Close (~0.4 min)

### S7-1 Change the shape, not the truth *(≈ 25 s)*
> Rewrite with an equation, open a definition, let Why3 calculate, set up an induction, clear the clutter, and let the drivers translate. Each step changes the goal's shape, never its truth: once you prove what it leaves behind, the original is proved.

*Animation, slide S7-1*
- **Callback: the fan of six paint chips from S0-2** (recurring). It swings open again, and each chip gets its one-line rule as the narration names it: *equations: rewrite, replace, subst*; *definitions: unfold, inline*; *compute: evaluate, rules, limit*; *induction: n, structures, predicates*; *cleaning: clear, remove, simplify*; *drivers: eliminate, encode*.
- On "the original is proved", the original task card from S0-1 sits behind the fan, and its chip turns green.

**Storyboard notes (2026-12-16)**

- **Files.** In `part10/video/src`:
  - `script.mjs` (TITLE *Rewrite, Compute, Induct*, SLUG `why3-guide-part10`, 8 chapters), with the narration in `script/p1.mjs` (chapters 0–2) and `script/p2.mjs` (chapters 3–7);
  - `model.ts`: the computed values on screen, asserted at load (the y dial, inline_trivial's two rules, 6*7, sqr 3, the 1000-step commuting rule, the counter-model at 5, the 9 squares before (2, 1), the simplify examples). All four `check/part10-*.py` scripts were re-run and pass;
  - `scenes/_shared.tsx` (task card, family swatches, fan), `a.tsx` (S0001–S0107), `b.tsx` (S0201–S0304), `c.tsx` (S0401–S0407), `d.tsx` (S0501–S0701), `index.ts` and `thumb.tsx` (the fan under the title).
  - `tools/meta.mjs` has the spoken-to-written caption forms (checked by printing them; `meta.mjs` itself was not run).
  - Storyboard page: `part10/storyboard/index.html`, with its stills in `part10/storyboard/stills/`.
- **Size.** 29 scenes, 161 stills (one per cue plus each scene's end). Narration is estimated at 13:17 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **13:48** (from the text at 13.5 characters a second, no audio).
- **Narration changes:**
  - S1-2 is reordered, so x is read off the goal before `rewrite eq with 0` is named, in the order the plugs seat.
  - S4-2's question is recast as one spoken sentence. The rest is the outline's text with cue marks and small joins.
  - Spoken forms such as "rewrite E Q", "no def", "H rec", "p one", "induction T Y lex" and "encoding S M T" are mapped back for captions.
- **Deviations from the animation blocks:**
  - S0-1: the task is drawn on the log's end grain, facing the viewer, and is a worked illustration (0 ≤ n < 10 gives 0 ≤ n * n < 100, split in two).
  - S1-1, S1-2: the after cards show *(the same four hypotheses)*, or the goal alone, instead of repeating every line.
  - S2-2: the illustration is `pos (dbl (sq a)) /\ len l >= 0`; a trowel opens `pos`, a tiller opens `dbl` and `sq`, and `len` is the stone.
  - S2-3: the question card glosses *ground term* as "no variables", because the term is only defined in S2-4.
  - S3-3: the if-and-only-if form and the attribute on the statement are shown too (both from the source), and each line arrives on its phrase instead of all at the start.
  - S3-4: the rule sits in the task card as `axiom c [@rewrite]`. After 1000 steps, an even number, the sum is back at `a + b`.
  - S4-1: the base and step cards leave out the three declarations, with a note saying so; the example for `from` is 3 (*illustration*).
  - S4-3: the counter-model is spelled out: p false everywhere, p1 true only at 5.
  - S4-7: the tree is drawn premise-first, so its gold flows from `even 0` at the top down to `even 4`, the root.
  - S5-1: the thirty hypotheses stand in three columns of ten.
  - S5-2: the unused constant `c` goes into the first sack, comes back out pinned under `remove_unused_keep_constant`, and leaves again on its meta.
  - S6-1: the conversions are rows through one counter. `'a` is shown as `list 'a` becoming `list_int · list_real`, then no types.
  - S7-1: the rules are listed beside the fan. The fan folds flat at the end to show the opening card behind it.
- **Effects** (each once, with the outline's meaning, no swaps): `magnify` S1-1, `tint` S1-6, `glow` S3-3, `scanlines` S3-4, `checkerboard` S4-6, `burlap` S5-2. The step-limit banner is drawn over the `scanlines` screen, because the lines ran through its text.
- **`series.tsx`:** one small bug worked around in S3-4. `Code` colours only the first digits of a number with underscores (`1_000_000`), so that line uses a part-local painter.

---

**Video (2026-12-17).** `out/why3-guide-part10.mp4`, 13:07, 1920×1080 at 30 fps, 8 chapters, 29 scenes. It was voiced by Clyde on eleven_v4 (about 9,996 characters). The storyboard was rebuilt at the voiced timing (164 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the final render: on S4-3 the counter-model is now explained step by step in the narration (it used to flash past in a second), and the closing items on S0-1, S4-1 and S4-6 arrive earlier. It plays from `deck/`.

## Appendix A: Coverage

Every point in this part's half of the transformation catalogue (PDF pp. 156–174), with where it is communicated. "Both" means spoken and on screen. Part 9's half is listed at the end, as *covered in another part*.

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | The set of transformations in an installation is listed by `why3 show transformations` | 156 | S0-2 | both |
| 2 | How to apply a transformation (IDE menu or command field; `why3 prove -a`) | (re-taught; taught in earlier parts) | S0-2 | both |
| 3 | A transformation's new goals, once proved, prove the original (soundness in practice) | (implicit throughout) | S0-1, S1-7, S7-1 | both |
| 4 | `rewrite`: rewrite using an equality hypothesis; finds an instance in the goal | 167–168 | S1-1 | both |
| 5 | `rewrite` also produces a goal for each premise of the equality, as `apply` would | 168 | S1-1 | both |
| 6 | `rewrite with`: supplies terms for variables that can't be inferred; three goals in the example | 168 | S1-2 | both |
| 7 | The rule that `with` fills only the variables that can't be inferred, in quantifier order (our statement; all the source's examples follow it) | 157, 168 | S1-2, S1-3, S1-4 | both |
| 8 | `rewrite_list`: simultaneous rewriting in a list of hypotheses or goals | 168 | S1-2 | both |
| 9 | `replace t1 t2 [in h]`: swaps a term and adds a goal for their equality | 166–167 | S1-5 | both |
| 10 | `replace` is assert plus rewrite combined | 167 | S1-5 | spoken |
| 11 | The source's replace example leaves h unsatisfiable (x ≥ x + 2); the equality goal carries the weight | (check) | S1-5 | both |
| 12 | `subst x`: finds an equation for x, substitutes, removes the hypothesis and x | 172–173 | S1-6 | both |
| 13 | `subst` is for human readability and should not help provers | 173 | S1-6 | both |
| 14 | `subst_all`: substitutes everything substitutable; the order is not specified | 173 | S1-7 | both |
| 15 | Rewriting preserves truth (the subst_all example's goal holds only at y = 0, before and after) | (check) | S1-7 | both |
| 16 | `unfold p`: replaces a symbol by its definition in the goal | 173 | S2-1 | both |
| 17 | `unfold p in h`: in a hypothesis | 173 | S2-1 | both |
| 18 | `inline_goal`: expands the goal's outermost symbols that have a non-recursive definition | 164 | S2-2 | both |
| 19 | `inline_all`: expands every non-recursive definition | 164 | S2-2 | both |
| 20 | `inline_trivial`: its two conditions (each argument is ground or a parameter; each parameter used at most once) | 164 | S2-2, S2-3, S2-4 | both |
| 21 | `[@inline:trivial]` forces expansion; inline_trivial is used in many drivers | 164 | S2-2 | both |
| 22 | `compute` evaluates built-ins on explicit constants: integers, equality on constants and constructors, Booleans | 158 | S3-1 | both |
| 23 | …and simplifies match and conditionals, extracts record fields, beta-reduces | 158 | S3-1 | both |
| 24 | At best the goal becomes true and no subgoal is produced; `6*7=42` | 158 | S3-1 | both |
| 25 | `compute` unfolds all definitions, including recursive ones, unless `nodef` | 158 | S3-2 | both |
| 26 | `meta "rewrite_def"` re-enables unfolding of one symbol under nodef (sqr example) | 158 | S3-2 | both |
| 27 | `meta "rewrite" prop a` turns an equality or iff axiom or lemma into a rewrite rule | 158–159 | S3-3 | both |
| 28 | Rewriting is always left to right; there is no check for termination or confluence | 159 | S3-3 | both |
| 29 | The `[@rewrite]` attribute on an axiom's name or on the axiom | 159 | S3-3 | both |
| 30 | Local rewriting with `[@rewrite]` on a premise; proved by introduce_premises then compute nodef | 159 | S3-3 | both |
| 31 | The step bound (default 1000), `meta "compute_max_steps"`, a warning, and the partly reduced goal returned | 159 | S3-4 | both |
| 32 | `compute … in H`: in a hypothesis | 158 | S3-4 | both |
| 33 | The `branches` option | 158–159 | S3-4 | on screen; named, not explained (its description is cut off in the source) |
| 34 | `induction n`: induction from 0; base case with `Init : n <= 0` | 162–163 | S4-1 | both |
| 35 | Step case: `Init : 0 < n` and the strong `Hrec` | 163 | S4-1 | both |
| 36 | Hypotheses about n (h) are carried into Hrec as conditions | 163 | S4-1, S4-2, S4-3 | both |
| 37 | Why that matters: without p1 the scheme is unsound | (check) | S4-3 | both |
| 38 | `induction from`: starts from a given integer | 163 | S4-1 | both |
| 39 | `induction_ty_lex`: structural, lexicographic induction on algebraic types (the length example) | 163 | S4-4 | both |
| 40 | When several variables could be used, one is picked heuristically | 163 | S4-5 | both |
| 41 | `[@induction]` forces the variable; several give lexicographic induction, left to right (append associativity example) | 163–164 | S4-5, S4-6 | both |
| 42 | `induction_arg_ty_lex`: on a given symbol | 163 | S4-5 | both |
| 43 | `induction_pr`, `induction_arg_pr` | 163 | S4-7 | both (meaning from the name, marked) |
| 44 | `inversion_pr`, `inversion_arg_pr` | 165 | S4-7 | both (meaning from the name, marked) |
| 45 | `clear_but`: keep only the named hypotheses; useful when a large context defeats a prover | 158 | S5-1 | both |
| 46 | `remove`: delete a hypothesis (the example) | 166 | S5-1 | both |
| 47 | `remove_unused`: drop logic symbols not used by the goal or the hypotheses | 166 | S5-2 | both |
| 48 | `meta "remove_unused:dependency"`, one per definitional axiom, and the rule of thumb | 166 | S5-2 | both |
| 49 | `remove_unused_keep_constant` and `meta "remove_unused:remove_constant"` | 166 | S5-2 | both |
| 50 | `simplify_formula`: t = t to true, propositional simplification | 169 | S5-3 | both |
| 51 | `simplify_formula_and_task`: also removes a goal equivalent to true | 169 | S5-3 | both |
| 52 | `simplify_trivial_quantification`: forall x, x = t -> P(x) to P(t) (also in negative positions) | 169 | S5-3 | both (the negative-position generalization on screen only) |
| 53 | `simplify_trivial_quantification_in_goal` | 169 | S5-3 | on screen (name chip beside its parent) |
| 54 | `simplify_recursive_definition`: untangles false mutual recursion | 169 | S5-3 | both |
| 55 | `simplify_array`: rewrites with map.Map's Select_eq | 169 | S5-3 | both (said as "a standard lemma about maps") |
| 56 | `eliminate_algebraic`: algebraic types to first-order definitions | 161 | S6-1 | both |
| 57 | `eliminate_builtin`: removes definitions of symbols built into the driver | 161 | S6-1 | both |
| 58 | `eliminate_definition_func` / `_pred` / `eliminate_definition`: definitions to axioms | 161 | S6-1 | both (variants on screen) |
| 59 | `eliminate_if` / `_fmla` / `_term` | 161 | S6-1 | both (variants on screen) |
| 60 | `eliminate_inductive`: inductive predicates to axioms (incomplete axiomatic definitions, construction and inversion axioms) | 161 | S6-1 | both ("axioms"; the three kinds on screen) |
| 61 | `eliminate_let` / `_fmla` / `_term`: by substitution | 161 | S6-1 | both (variants on screen) |
| 62 | `eliminate_literal` (no entry here; its effect is described with range and float types, p.85) | 161, 85 | S6-1 | on screen |
| 63 | `eliminate_recursion`, `eliminate_mutual_recursion`: recursive definitions to axioms | 161–162 | S6-1 | both (mutual on screen) |
| 64 | `encoding_smt`: polymorphic types to monomorphic | 162 | S6-1 | both |
| 65 | `encoding_tptp`: theories to unsorted logic | 162 | S6-1 | both |
| 66 | These encodings are applied by drivers; users rarely call them | 161–162 (and p.164 "used in many drivers") | S6-1 | both |
| 67 | The `eliminate_algebraic` and `encoding_smt` entries cite publications | 161–162 | — | *dropped*: no publications named |
| 68 | The user-theory driver example that ends on p.156 (my.conf, `--extra-config`) | 156 | — | *dropped*: belongs to drivers for user theories, outside this catalogue |

**Covered in another part (Part 9, the first half of the catalogue):** `apply`, `apply with` (the error message and the `with c,0` example are used here only as evidence for row 7), `assert`, `assert as`, `case`, `case as`, `cut`, `destruct`, `destruct_rec`, `destruct_term`, `destruct_term using`, `destruct_term_subst`, `exists`, `hide`, `hide_and_clear`, `instantiate`, `inst_rem`, `introduce_premises` (named here only as a step in S3-3), `intros`, `intros_n`, `left`, `right`, `pose`, `revert`, `split_all`, `split_all_full`, `split_goal` (by/so, `[@stop_split]`, `[@case_split]`), `split_goal_full`, `split_intro`, `split_premise`, `split_premise_full`, `use_th`, and the missing `split_vc` entry.

**Totals:** 68 rows, 66 communicated, 2 dropped (one names publications; one is outside the catalogue).

---

## Appendix B: Checks

Four scripts, run with `python3 -I`. 20,561 checks in all, every one passing. Why3 itself was not run.

| Script | Checks | What it shows |
|---|---|---|
| `check/part10-equations.py` | 1,740 | `rewrite`'s two goals together imply the original in every model over a small domain; the side goal `not y = 0` is necessary (y = 0 breaks it). The same for `rewrite eq with 0` (three goals). In `replace`, h and the rewritten h agree whenever the terms are equal; the rewritten h (`x >= x + 2`) is never true. `subst` and `subst_all` produce equivalent tasks; the subst_all goal holds only at y = 0. |
| `check/part10-with.py` | 4 | A first-order matcher reads variables off the goal; the rest, in quantifier order, are what `with` must supply: `z` (rewrite eq with 0), `y` (apply transitivity: the error names y), `y, k` (apply t with c,0), and `k, m` for the S1-3 pause, whose answer is `rewrite e with 0, 0`, giving `g 7 = 0` and `0 = 0`. |
| `check/part10-defs.py` | 908 | `unfold p` in the goal and in h keeps the meaning. inline_trivial's two conditions classify the S2-3 pause: swap2 ✓, twice ✗, next ✗, at3 ✓. `6*7 = 42`; `sqr 3 = 9`. A commuting rule never reaches a normal form and hits the 1000-step bound. `simplify_trivial_quantification` is an equivalence over all predicates on a 7-point domain; simplify_formula's identities hold. |
| `check/part10-induction.py` | 17,909 | `induction n`'s scheme is sound on the window −2..5 for every pair of predicates p, p1 (65,536 pairs). Hrec without `p1 n1 ->` is unsound (counter-model: both cases check, yet p1 5 is true and p 5 false). A base case of only n = 0 is unsound on the integers. The length and append-associativity examples, and their Cons steps, hold on 3,000 random lists. |

---

## Appendix C: Source notes and corrections

1. **`unfold`'s description** says it unfolds "in the given hypothesis", but its first example unfolds in the goal, and `in h` is the hypothesis form. The video says *in the goal, or in a hypothesis with `in h`*.
2. **The rule for `with` is never stated.** The `apply with` and `rewrite with` entries show it (y is named in the error; `with c,0` fills y then k; `with 0` fills z) but never say it. The video states it as the pattern the examples follow, and `part10-with.py` checks every example against it.
3. **`compute`'s `branches` is cut off.** The entry ends "Additionally, by passing the argument *branches*", with nothing after it (confirmed on the page image, p.159). The video names the option and doesn't explain it.
4. **`induction_pr`, `inversion_pr`, `induction_arg_pr` and `inversion_arg_pr` are headings with no description.** The video gives each a one-line meaning taken from its name (induction over an inductive predicate's derivations; inversion, from a fact back to its possible rules), with a margin note that these are meanings from the names. `eliminate_literal` also has an empty entry, but its effect is described with range and float types (p.85: casts like `(42:r)` become a constant plus an axiom), so the video glosses it from there.
5. **The `replace` example leaves an impossible hypothesis.** After `replace (y + 1) (x + 2) in h`, h reads `x >= (x + 2)`, which no x satisfies. The step is still sound: the goal `(y + 1) = (x + 2)` is the real obligation. The video says so instead of glossing over it.
6. **The `subst_all` example's goal is only true at y = 0**, before and after. The video uses this to show that substitution preserves truth, not to suggest the goal is provable.
7. **Base case `n <= 0`.** The source says "starting at 0", but its base case is every n ≤ 0, not n = 0. A base case of only 0 would be unsound on the integers (`part10-induction.py`). The video says *every number from zero down*.
8. **`eliminate_mutual_recursion`'s description** sits on the next page from its heading (pp. 161–162), so the two entries are easy to misread as one.
9. **Small typos, not shown:** "This is can be used" (split_goal), "to reduced the size" and "would the theory available" (use_th), "can also by called" (strategies), and the `remove_unused_keep_constant` sentence "when in that case f is also tried to be removed". Only the last is in this part's half.
10. **Dated or local names:** the source mentions `map.Map`'s `Select_eq`; the video says "a standard lemma about maps" and shows the name on screen.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped in `products/why3-guide/part1`–`part7` and `part11`, `proofs-that-last`, `peel-split-lift`, `step-until-stuck`, `verified-rust`, `proving-programs`, the Creusot outlines and `pause-and-build/part1`.

- **A name opening into its definition, layer after layer** (*Before You Unfold*): `unfold` here pours the argument into an ice-cube tray moulded from the body (S2-1).
- **A ladder of asserts, one rung per unfolding** (*Verified Rust*, fuel): `compute`'s effort is a step counter on a monitor (S3-4).
- **File strokes on a blank in a vice, one per tactic** (*Proving Programs*): no tool-on-workpiece device here.
- **Gold rain of lemma tags poured into a hook** (*Peel, Split, Lift*, `rainFall`): rewrite rules glow and gain one-way arrows (S3-3).
- **A column of steps collapsing as tactics fold together** (*Step Until Stuck*): not used.
- **Hops along a number line** (Part 4) and **stepping stones** (Part 3): induction uses an escalator rising from a landing (S4-1).
- **Scissors cutting a formula** (Part 4): simplification sands a formula smooth instead of cutting it (S5-3).
- **A wishbone split** (Part 1), **a 5 × 5 board of house pairs** (Part 2): the checkerboard here is an order of visiting (S4-6), not a table of pairs.
- **Drawers** (Parts 1 and 3), **a daybook and compared ledgers** (Part 1), **a carbon copy** (Part 5), **acetate overlays** (Part 5's rejections): not used. `replace` uses a pawn ticket, `subst` uses tinted copies.
- **Index tabs and a paper slip** (Part 4): the families are paint chips (S0-2).
- **Keys and keyholes, a telescope, a magnet, tracing paper, a comb, a signpost** (Part 3): not used.
- **Stamps** (*VERIFIED* and others): the bureau de change in S6-1 exchanges, it doesn't stamp.
- **Also searched across all 180 outlines and replaced because they were already used:** a prism (the opening split; now a log split down the grain), a fill-in form (now a plug strip), pegs (Part 2's pegboards; now mailbox flags), an IOU (used in this series' Part 6; now a pawn ticket), jigsaw pieces (now an ice-cube tray), a flashlight (now a trowel and a tiller), an abacus (now a hand-cranked desk calculator), a guest list (now a toll booth), a ratchet (now an escalator on a landing), a luggage tag (now a tow rope), a necklace (now a stack of pancakes), a pin flag (now a dowsing rod), pruning shears (now a sanding block), a customs counter (now a bureau de change), a crate (Part 1; now a table). Also rejected as candidates: a claw machine, a raffle drum and a phrasebook (all in this series' Part 6), a sprinkler (Part 11), nesting dolls (*Peel, Split, Lift*).
- **Springs, a type case, keycaps, hats, a lasso** (Part 5): not used.
