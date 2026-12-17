# Reshape the Task *(working title)*
### Steering a prover by hand: where transformations are applied, and the moves that split a goal, shift things between goal and context, reason backwards and forwards, split into cases, and hide a term

*An outline for Part 9 of the Why3 guide series, from `material/Why3-docs.pdf` (Why3 1.9.0). It covers the first half of the transformation catalogue, grouped by purpose (PDF pp. 156–174, §12.5), plus how a transformation is applied in the IDE: the context menu and Tools menu (pp. 45–46, §5.3.2–5.3.3), and the text command field (p. 48, §5.3.4, with the Return shortcut on p. 49). Two more sources are used: the Split VC strategy on p. 175 and `why3 prove -a` on p. 41. A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.*

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number. It names no person, publication or event, and never refers to another video. Anything leaned on from elsewhere is re-taught in one line: what a task and a goal are, what a prover answers, and what `&&`, `||`, `by` and `so` mean.
- **The promise.** The video opens on a goal a prover can't see how to prove, and one typed command splits it into two goals that are proved at once. By the end the viewer knows about thirty such moves and the five jobs they do.
- **The thesis.** A transformation never proves anything. It reshapes the task, and the task counts as proved once every task it produced is proved.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2-7, S4-3, S6-5), each with the 4-second countdown ring. During a countdown only the question shows and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented code is tagged *illustration*. Listings copied from the source are shown exactly, with WhyML operators kept as written (`->`, `/\`, `\/`, `<=`).
- **Recurring elements:**
  - **The task sheet**: Why3's printed task, set as a sheet of paper on the dark board. The declarations come first (`constant`, `predicate`, `axiom`, keyword-coloured), and the `goal` line is at the bottom with the series status chip at its right end. A small tab at the top carries the task's name. It has no rule and no dimmed half: every line is printed at the same weight.
  - **The branch**: a stem grows down from a task sheet's goal line to a knot, a small node labelled in mono with the transformation just applied. The new task sheets hang below the knot.
    - The branch is introduced in S0-2. When every child's chip turns green, **green sap** rises up the stem and the parent's chip turns green.
    - It returns as a callback in S6-6, where one child stays red and the sap stops at the knot, and in S8-1.
  - **The series status chip**: green ✓ proved, amber ? unknown, red ✗ invalid, grey clock timeout.
  - The countdown ring.
- **Heavy effects, each used once and for one meaning:**

  | Effect | Slide | Meaning |
  |---|---|---|
  | `shatter` | S2-2 | the `_full` variants break a disjunction into its conjunctive-normal-form clauses: one goal shatters into eight shards |
  | `wave` | S2-6 | `so`: a consequence travels from A on to B |
  | `fractalNoise` | S2-10 | the exponential blow-up that case splitting on every hypothesis would cause, which is why it is off by default |
  | `zoomBlur` | S4-1 | `apply` reasons backwards: the camera rushes from the goal back into the hypothesis whose conclusion it matches |
  | `speckle` | S5-4 | `instantiate`: a cloud of possible instances of a general hypothesis, from which one pair is picked |
  | `radialProgressivePixelate` | S7-2 | `hide_and_clear`: the equation that remembered the hidden term breaks up from its centre outward and is gone for good |

  All six are this series' allotment for Part 9: unused by Parts 1–5 and outside the other parts' allotments. Grepping all earlier outlines turned up `speckle` only as radar fields and noise textures, never for instances, and `wave` never for a logical consequence.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14.5 min. 9 sections, 38 beats, about 11,424 characters of narration at about 13.5 characters a second (≈ 14:06), plus three 4 s pauses and ≈ 0.6 s gaps, ≈ 14:41 in all. Real eleven_v4 runs have come in 10–25 % under such estimates, so expect 11–14 min. The pages hold about 30 transformations; every one is shown with its source example where there is one, so nothing had to be compressed to fit. |
| **Assumed audience** | Someone who has run Why3 on a WhyML file and seen goals go green or stay amber. They know roughly what a precondition, an invariant and a lemma are, and can read `forall`, `->`, `/\` and `\/`. They have never applied a transformation by hand. |
| **Thesis** | When a prover is stuck, you can reshape the task yourself. Split the goal, move things between goal and context, reason backwards from a hypothesis, add a fact going forwards, split into cases, or hide a term. Each move turns one task into new tasks, and proving all of them proves the original. |
| **One-line close** | "Each move reshapes the task, and once every new task is proved, so is the one you started with." |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Task** (a context of declarations and hypotheses, plus one goal), **context**, **hypothesis**, **goal**.
- **Transformation** (a move that turns one task into zero or more tasks), **subgoal**.
- **Side condition** (an extra goal that a hint creates), **conjunctive normal form** (an *and* of *or*s), **attribute**.
- **Witness**, **instance**, **constructor**, **theory**.
- **IDE** (Why3's graphical interface), **proof tree**, **text command field**, **strategy**.

### Notation on screen
- Task sheets and commands in JetBrains Mono, at most 12 lines at a time, on the series' dark board.
- Commands are shown exactly as typed in the text field, e.g. `apply transitivity with c`, `instantiate h 0, 1`, `hide t (1 + 1)`.
- Prose and labels use ≤, ≥, ≠ and ⇒ (the short arrow, never the long one), and halves as 1/2, never a fraction glyph.
- Transformation names are always shown in mono and spoken as written, with "underscore" left silent: split_goal is said "split goal", inst_rem "inst rem", use_th "use th". WhyML is spoken "Why M L". Why3 is always written Why3.
- Colours: green #4fb37a = proved; amber #e0a84a = unknown. Each of the five families of move has a quiet accent on its knot label: splitting teal, context moves blue, backward violet, forward orange, cases rose.

---

## 1. Opening (2 beats, ≈ 1:01)

### S0-1 A goal a prover can't see *(≈ 26 s)*
**VO:** "Here is a goal: a equals b. The context says a equals c, c equals b, and equality is transitive. Say a prover can't see the link. You can show it the way. Apply transitivity, with c in the middle. The one goal becomes two, a equals c and c equals b, and each is proved at once. That move is a transformation: a change you make to the task, by hand."

*Animation, slide S0-1.* A task sheet slides onto the board, copied from the source:
```
axiom ac: a = c
axiom cb: c = b
axiom transitivity : forall x y z:int. x = y -> y = z -> x = z
goal G1 : a = b
```
Its chip is amber ?, with a small tag *illustration: a prover that misses the link*.
- On "show it the way", the command `apply transitivity with c` types itself into a strip below the sheet.
- The device is **paper dolls**. The goal line `a = b` lifts off the sheet as a folded strip of paper. On "becomes two" it unfolds sideways into two paper dolls holding hands: the left doll is printed `a = c`, the right `c = b`, and their joined hands are marked `c`. The dolls drop into place as two small task sheets hanging under a knot labelled `apply transitivity with c`: the branch's first appearance.
- On "proved at once", both children's chips flip green, then the parent's.

### S0-2 Toolkit: tasks and moves *(≈ 34 s)*
**VO:** "A quick reminder of the pieces. A task is a context, the declarations and hypotheses, with one goal at the bottom. A transformation turns one task into any number of new tasks, even none. The original counts as proved once every new task is proved. Provers do the proving. Transformations only reshape what the provers are asked. Here are the moves for splitting, for shifting things between goal and context, for reasoning backwards and forwards, and for cases."

*Animation, slide S0-2.* The **Toolkit card**: a task sheet with a bracket on its upper lines labelled *context* and an arrow at its bottom line labelled *goal*.
- On "any number", a knot grows from the goal and three child sheets hang from it. A second sheet beside it grows a knot with no children, labelled *0 new tasks*, and its chip turns green at once.
- The device is **sap rising in the branch**. On "every new task is proved", the three children turn green one by one. After the third, a green fill rises up the stem like sap through the knot, and the parent's chip turns green.
- Replay in miniature: one child is set amber, and the sap stops at that child's stem. The parent stays amber.
- On the last sentence, five small knot labels line up under the card in their family colours: *split*, *goal ⇄ context*, *backwards*, *forwards*, *cases*.

---

## 2. Where you type them (3 beats, ≈ 1:24)

### S1-1 The right-click menu *(≈ 28 s)*
**VO:** "In the IDE, Why3's graphical interface, right-click a row of the proof tree. The menu lists the provers and the strategies, Edit to open the task in an editor, two kinds of replay for obsolete proofs, Clean and Remove for tidying the tree, and Interrupt to cancel whatever is running. The transformations themselves sit in the Tools menu, under Transformations: every one Why3 knows."

*Animation, slide S1-1.* A schematic proof tree, three rows (*illustration*). A cursor right-clicks the middle row.
- The device is **a radial menu**. Instead of a dropdown, the menu blooms around the cursor as a ring of petals, one per item, lighting as each is said: *Prover list*, *Strategy list*, *Edit*, *Replay valid obsolete proofs*, *Replay all obsolete proofs*, *Clean node*, *Remove node*, *Interrupt*.
- The *Prover list* petal shows a footnote: *hide provers in File ‣ Preferences*.
- On "Tools menu", the ring folds shut. A menu bar appears with *Tools ‣ Transformations* highlighted, and a long list of names in mono drops from it.

### S1-2 The text command field *(≈ 29 s)*
**VO:** "Most transformations need an argument: a hypothesis name, a term or a formula. For those there's a text field, between the task view and the messages. Press Return to jump to it. Type help for the list of commands. Anything in the menus can be typed there, and so can a transformation with its arguments. A prover's name followed by a time limit runs that prover for longer than usual."

*Animation, slide S1-2.* A schematic of the IDE's right side: the source/task pane on top, the messages pane below, and a one-line text field between them (*illustration*).
- On "Return", a small keycap `⏎` presses and a caret starts blinking in the field.
- `help` is typed, and a short list unrolls in the messages pane: *commands …* (no list is invented, just three faint placeholder lines).
- `apply transitivity with c` is typed. The words after the transformation's name are underlined: *arguments: only here*.
- The device is **an egg timer**. `<prover> <time limit>` is typed (placeholders, *illustration*). On "longer than usual", a kitchen egg timer beside the field twists from its default mark to a later one and ticks.

### S1-3 From a terminal, and the one with no entry *(≈ 26 s)*
**VO:** "From a terminal, why3 prove with dash a applies a transformation to the goals of a file, and why3 show transformations lists the ones your installation has. One name turns up everywhere: split_vc, behind the Split VC button. Oddly, the reference list of transformations has no entry for it. The button runs a one-line strategy: t, split_vc, exit."

*Animation, slide S1-3.* A terminal strip shows `why3 prove -a split_vc file.mlw` (*illustration*) and then `why3 show transformations`.
- The device is **a stamp album**. On "lists", the album opens to alphabetical pages with stamps in mono: *apply*, *assert*, *case* … *split_goal*, *split_intro*, *split_premise*, *split_premise_full*, *subst*.
- On "no entry", the page turns to the *split_* stamps. Between *split_premise_full* and *subst* is an empty pencilled outline marked `split_vc`, with no stamp in it.
- On "one-line strategy", a hinge note is fixed beside the empty slot: *Split VC button ⇒* `t split_vc exit`.

---

## 3. Splitting (10 beats, ≈ 4:15)

### S2-1 The split family *(≈ 26 s)*
**VO:** "Start with splitting. split_goal turns a goal that is a conjunction into one goal per part, and the number of goals grows only in step with the size of the goal. split_premise does the same to the hypotheses, replacing each conjunction with its parts. split_all does both. split_intro splits the goal and then moves its premises into the context."

*Animation, slide S2-1.* A task sheet (*illustration*) with `axiom h : p /\ q` and `goal G : r /\ (s -> t /\ u)`.
- The device is **a tangram**. Each formula is laid out as a tangram square, one piece per conjunct.
- On "split_goal", the goal's square slides apart. `r` goes to one new sheet, and `s -> t /\ u` splits into `s -> t` and `s -> u` on two more: three pieces, three sheets.
- On "split_premise", the axiom's square in the context comes apart into `h1 : p` and `h2 : q` in the same sheet.
- On "both", both squares come apart together.
- On "split_intro", the `s` piece slides up out of the goal into the context as a hypothesis, leaving `t` and `u` as goals.

### S2-2 The `_full` variants *(≈ 26 s)*
**VO:** "Each has a full version: split_goal_full, split_premise_full and split_all_full. These also convert to conjunctive normal form, an and of ors, so even a disjunction of conjunctions gets split. The price is size. Three such pairs give eight goals. Four give sixteen. The count can grow exponentially, which is why the plain versions leave disjunctions alone."

*Animation, slide S2-2.* `goal G : (A1 /\ B1) \/ (A2 /\ B2) \/ (A3 /\ B3)` (*illustration*).
- First `split_goal` is applied: the knot hangs one child, the same formula, with a tag *disjunction: left whole*.
- On "full version", `split_goal_full` is applied instead. The sheet **shatters**: it cracks along lines and breaks into eight shards. Each shard is a clause, from `A1 \/ A2 \/ A3` through `B1 \/ B2 \/ B3`, and each shard settles as a goal under the knot.
- A tally beside it counts *3 pairs → 8*, then a ghost of a fourth pair is added and the tally jumps to *4 pairs → 16* (both checked in `check/part9-split.py`). This is the only use of `shatter`.

### S2-3 Two connectives that change the split *(≈ 22 s)*
**VO:** "Two connectives change how splitting works. A double-ampersand B, as a goal, splits into A, and A implies B: the second goal gets the first as a hypothesis. A double-bar B, as a hypothesis, reads as A, or else not A and B. So a case analysis on it hands the second case the fact that A failed."

*Animation, slide S2-3.* The device is **a bento box**.
- `goal G : A && B` is a closed lunch box. Its lid lifts on "splits into" to show two compartments: the first holds `A`; the second holds `B` and, in a small side dish, a copy of `A` labelled *hypothesis*. The compartments become two task sheets: `A` and `A -> B`.
- Then a second box, `axiom h : A || B`. Its lid lifts to show two compartments: `A` in the first, and `B` with a side dish holding `not A` in the second, labelled *the second case knows A failed*. A small caption: `A \/ ((not A) /\ B)`.

### S2-4 `by`: a hint, and a side condition *(≈ 27 s)*
**VO:** "By is a proof hint. A by B, as a goal, means: prove B, then show that B gives A. Splitting replaces it with B, plus a side condition, B implies A. As a hypothesis, the hint is dropped and only A is kept. Splitting stops at disjunctions, but not for by: it's handled wherever it appears. A by B, and C, gives three goals: B, then A implies C, then B implies A."

*Animation, slide S2-4.* The device is **a zip line**. `A` is a far platform. `B` is a nearer, taller tower. On "prove B", a figure climbs the tower `B`, which becomes goal 1. On "B gives A", a zip line is strung from `B`'s top down to `A`, and the cable is labelled `B -> A` *(side condition)*. On "as a hypothesis", the tower and cable fade, and only platform `A` is left, standing in the context.
Then `goal G : (A by B) && C` appears, and three task sheets hang under the knot, copied from the source:
```
goal G1 : B
goal G2 : A -> C
goal G3 : B -> A   (* side-condition *)
```

### S2-5 Hints inside disjunctions and quantifiers *(≈ 27 s)*
**VO:** "Inside a disjunction, each hint stays with its own side. A by B, or C by D, gives B or D, then B implies A, and D implies C. With a double bar in the middle, the second side condition keeps its guard: B, or else D implies C. And exists x, P x, by x equals 42, gives two goals. Some x equals 42. And for every x equal to 42, P x. The side condition is closed with for all."

*Animation, slide S2-5.* The device is **window envelopes**. Each formula is an envelope; its window shows the main goal, and the letter inside unfolds into the side conditions. All listings are copied from the source.
- `(A by B) \/ (C by D)`: the window reads `B \/ D`. The letter slides out as two pages, `B -> A` and `D -> C`.
- `(A by B) || (C by D)`: the window reads `B || D`. The second page carries a header strip, `B ||`, printed above `(D -> C)`, labelled *the guard is kept*.
- `exists x. P x by x = 42`: the window reads `exists x. x = 42`. Its one page is headed with a band `forall x.` above `x = 42 -> P x`, labelled *context universally closed*.

### S2-6 `so`: a consequence *(≈ 25 s)*
**VO:** "So is the mirror image. A so B means A, with B following from it. As a goal, it's just A. As a hypothesis, splitting keeps both, A and B, and adds a side condition: A implies B. Here the so sits left of an implication, which makes it a hypothesis. The first goal gets A and B, the second only A, and the third checks that A gives B."

*Animation, slide S2-6.* The formula `A so B` sits on the board.
- On "following from it", a **`wave`** ripples out from `A` and passes through `B`, which brightens as the wave reaches it. The wave's path stays faintly drawn as `A -> B`.
- On "as a goal", `B` dims and only `A` stays lit. On "as a hypothesis", both stay lit, joined as `A /\ B`, and the faint path drops below as a separate goal `A -> B` *(side condition)*.
- Then the source's example appears, `goal G : (((A so B) \/ C) -> D) && E`, with three sheets beneath:
```
goal G1 : ((A /\ B) \/ C) -> D
goal G2 : (A \/ C -> D) -> E
goal G3 : A -> B               (* side-condition *)
```
In G1 the wave's two lit letters glow, in G2 only `A`, and G3 is the wave's path. This is the only use of `wave`.

### S2-7 Pause: a chain of hints *(question + 4 s countdown, ≈ 23 s)*
**VO:** "Your turn. A by, exists x, P x, so Q x, so R x, by T x. By and so group to the right, so it reads: A, by the existence of an x where P holds, so Q, so R, which holds by T. How many goals does split_goal make, and what are they? Pause the video and try it."

*Animation, slide S2-7.* The chain, copied from the source:
```
goal G : A by exists x. P x so Q x so R x by T x
(* reads: A by (exists x. P x so (Q x so (R x by T x))) *)
```
A blank goal counter `? goals` sits beside it. Countdown ring. Nothing moves.

### S2-8 Answer: five goals *(≈ 22 s)*
**VO:** "Five. First, there is an x with P x. Second, for any x with P x, Q x. Third, for any x with P x and Q x, T x. Fourth, with P, Q and T, R x. Fifth, if some x has P, Q and R, then A. Read as a proof: there's a witness, for it Q holds, and R holds because T does, and from those three, A follows."

*Animation, slide S2-8.* The counter fills in: **5**.
- The device is **a Jenga tower**. Five wooden blocks are stacked crosswise. As each goal is read, its block slides out sideways and shows its face, copied from the source:
```
goal G1 : exists x. P x
goal G2 : forall x. P x -> Q x               (* side-condition *)
goal G3 : forall x. P x -> Q x -> T x        (* side-condition *)
goal G4 : forall x. P x -> Q x -> T x -> R x (* side-condition *)
goal G5 : (exists x. P x /\ Q x /\ R x) -> A (* side-condition *)
```
- Each block, as it slides out, lights the blocks below it that it rests on, which are its hypotheses: G3 rests on P and Q, and G4 on P, Q and T.
- On "Read as a proof", a single line of plain English writes itself across the top of the empty frame, clause by clause.
- `check/part9-split.py` reproduces these five goals from the splitting rules, and checks that together they imply A in all 8,736 small models, and that none of the five can be dropped.

### S2-9 Stop split *(≈ 25 s)*
**VO:** "Two attributes control splitting. Stop split, on a formula, blocks the split once. The attribute is then removed, so applying the transformation again does split it: you can split in steps. On a hypothesis, stop split also erases any by or so hints inside, so the formula is used as it stands, with no side conditions, like a local lemma."

*Animation, slide S2-9.* `goal G : C /\ [@stop_split] (A /\ B)` (*illustration*).
- The device is **a safety pin**. The tag `[@stop_split]` is drawn as a safety pin through the bracketed `(A /\ B)`.
- On the first `split_goal`, `C` splits off as its own sheet, and the pinned part bounces back whole. The pin springs open and falls away, leaving `A /\ B` unpinned on its own sheet.
- On "again", a second `split_goal` splits it into `A` and `B`. The two-step result is checked in `check/part9-split.py`.
- On "on a hypothesis", a pinned hypothesis `[@stop_split] (A so B)` sits in a context, and its `so` hint is greyed out. No side-condition sheet appears.

### S2-10 Case split *(≈ 27 s)*
**VO:** "Case split does the opposite. On a disjunction in a hypothesis, it forces a case analysis: A or B, implies C, becomes A implies C, and B implies C. Without the attribute, split_goal leaves that goal alone, because splitting every hypothesis into cases can multiply the goals exponentially. How case split behaves is officially not yet settled, and may change."

*Animation, slide S2-10.* The source's example:
```
goal G : ([@case_split] A \/ B) -> C
```
- Two sheets hang under the knot: `A -> C` and `B -> C` (equivalence checked in `check/part9-split.py`). Then the same goal without the tag is split: the knot hangs one sheet, the formula unchanged.
- On "multiply", a **`fractalNoise`** field blooms behind the board, branching into ever smaller cells. It shows what splitting every disjunctive hypothesis would breed: each cell holds two, each of those two more. It recedes on "leave that goal alone".
- On "not yet settled", a small amber tag hangs on the attribute: *behaviour may change*. This is the only use of `fractalNoise`.

---

## 4. Goal and context (3 beats, ≈ 0:59)

### S3-1 intros and intros_n *(≈ 23 s)*
**VO:** "Now, moves between goal and context. intros, given names, turns the goal's leading for-alls into new constants. On for all x, y, z, p x y z, intros n, m gives constants n and m, and leaves for all z, p n m z. intros_n 2 does the same but stops after the second variable or premise, and keeps the names x and y."

*Animation, slide S3-1.* The source's sheet, `goal G : forall x:int, y:int, z:int. p x y z`.
- The device is **a gangplank**. The goal is drawn as a ship at the bottom, with the context as the quay above, joined by a gangplank.
- On "intros n, m", `x` and `y` walk up the gangplank. As they step onto the quay, their name boards flip to `n` and `m`, and they stand there as `constant n : int` and `constant m : int`. `z` stays on board, and the goal now reads `forall z:int. p n m z`.
- On "intros_n 2", the same two walk up but keep their boards `x` and `y`.

### S3-2 introduce_premises *(≈ 16 s)*
**VO:** "introduce_premises moves everything it can at once. The goal's universal quantifiers become constants, and the left side of each implication becomes a hypothesis. What's left in the goal is the bare conclusion."

*Animation, slide S3-2.* `goal G : forall x:int. 0 < x -> p x` (*illustration*; the source gives no example).
- The device is **fireflies**. The goal glows faintly. On "become constants", `x` lifts off as a small light and drifts up into the context, settling as `constant x : int`. On "becomes a hypothesis", `0 < x` drifts up after it and settles as a hypothesis (shown as `axiom H : 0 < x`, its name an illustration).
- The goal line dims to the bare `p x`.

### S3-3 revert *(≈ 18 s)*
**VO:** "revert is the opposite of intros. revert x takes the constant x out of the context, together with any hypothesis that mentions it, and quantifies them in the goal. With h saying x equals y, the goal true becomes: for all x, x equals y implies true."

*Animation, slide S3-3.* The source's sheet:
```
constant x : int
constant y : int
axiom h : x = y
goal G : true
```
- The device is **a cocoon**. On "takes the constant x out", silk threads run from the goal up to `constant x` and `axiom h`. The threads pull both down and wrap them around `true`.
- The cocoon hardens into the new goal, `goal G : forall x:int. x = y -> true`. Only `constant y : int` is left in the context.
- `check/part9-apply.py` checks that the two tasks are valid together or not at all, on every relation over a 3-value domain.

---

## 5. Backwards (6 beats, ≈ 2:14)

### S4-1 apply *(≈ 25 s)*
**VO:** "Reasoning backwards. apply h, with h saying f1 implies f2, turns a goal f2 into the goal f1. It matches the goal against the conclusion to choose the variables. With zero_is_even, saying is_zero x implies is_even x, the goal is_even 0 matches with x as 0, and becomes is_zero 0. It helps when a prover doesn't know which hypothesis to use."

*Animation, slide S4-1.* The rule, on screen:
`Γ, h : f1 → f2 ⊢ G : f2` ⇒ `Γ, h : f1 → f2 ⊢ G : f1`
Then the source's sheet, with `axiom zero_is_even: forall x: int. is_zero x -> is_even x` and `goal G: is_even 0`.
- On "matches", a **`zoomBlur`** rushes the camera from the goal line `is_even 0` straight back into the axiom's conclusion `is_even x`, with streaks of motion. The two lock together, and `x` takes the value `0`.
- The camera pulls back. The goal line now reads `goal G: is_zero 0`, carried back along the same streak lines from the premise `is_zero x`.
- This is the only use of `zoomBlur`.

### S4-2 apply … with *(≈ 25 s)*
**VO:** "Back to the opening goal. apply transitivity alone fails: unable to infer arguments, try using with, for y. Matching x equals z against a equals b fixes x as a and z as b, but y appears only in the premises, so nothing fixes it. apply transitivity with c supplies it, and the two premises become the two goals, a equals c and c equals b."

*Animation, slide S4-2.* The opening sheet returns. `apply transitivity` is typed, and the error appears in the messages pane, copied exactly from the source:
```
apply: Unable to infer arguments (try using "with") for: y
```
- The device is **a slide rule**. The hypothesis is on the sliding scale, `forall x y z. x = y -> y = z -> x = z`, and the goal `a = b` is on the fixed scale. The slide moves until the conclusion `x = z` lines up with `a = b`: hairlines join `x` to `a` and `z` to `b`.
- `y` sits on the slide with nothing opposite it, and pulses amber.
- `with c` is typed. A `c` mark is etched on the fixed scale opposite `y`, and the two premises are read off as the two child sheets: `a = c` and `c = b`, both green (checked in `check/part9-apply.py`).

### S4-3 Pause: two missing values *(question + 4 s countdown, ≈ 24 s)*
**VO:** "Now a hypothesis t with four variables: for all x, y, z and k, k equals k implies x equals y implies y equals z implies x equals z. The goal is still a equals b, and we type apply t with c, 0. Which variables get c and 0? And what goals are left? Pause the video and try it."

*Animation, slide S4-3.* Copied from the source:
```
axiom t : forall x y z k:int. k = k -> x = y -> y = z -> x = z
apply t with c,0
```
The goal `a = b` sits below. Countdown ring. Nothing moves.

### S4-4 Answer: in order *(≈ 22 s)*
**VO:** "Matching still fixes x and z, so two are left, y and k, in the order the hypothesis lists them. c goes to y, and 0 goes to k. That leaves three goals: 0 equals 0, a equals c, and c equals b, all easy. Order matters. The other way round would ask for a equals 0 and 0 equals b, which nothing proves."

*Animation, slide S4-4.* The device is **a muffin tin** with four cups, labelled in quantifier order `x y z k`.
- On "Matching still fixes", `a` drops into cup `x` and `b` into cup `z`.
- `c` and `0` are spooned in order into the first empty cup, then the next: `c` into `y`, `0` into `k`.
- Three child sheets hang below: `0 = 0`, `a = c`, `c = b`, all green.
- On "the other way round", a ghost tin fills `k` first with `c` and `y` with `0`. Its children read `c = c`, `a = 0`, `0 = b`, and the last two turn red ✗.
- All of it is checked in `check/part9-apply.py`: the matcher's leftover list, the three goals, and that `a = 0` fails in a model of `ac` and `cb`. The rule "in quantifier order" is deduced from this one example: see Appendix C.

### S4-5 exists *(≈ 11 s)*
**VO:** "For an existential goal, exists supplies the witness. exists 0, on the goal, exists x, x equals 0, puts 0 in place of x, and the goal becomes 0 equals 0."

*Animation, slide S4-5.* The source's goal `goal G : exists x:int. x = 0`.
- The device is **a magician's top hat**. The `exists x:int.` prefix turns into a top hat. On "supplies the witness", a hand reaches in and pulls out a card printed `0`.
- The card flies to every `x` in the body and covers it. The hat vanishes, and the goal reads `goal G : 0 = 0`.

### S4-6 left and right *(≈ 23 s)*
**VO:** "For a disjunction, left keeps the left side and drops the right, and right does the reverse. On x equals 0 or x equals 1, left leaves x equals 0, and right leaves x equals 1. Choose carefully. The side you keep has to be provable on its own, so dropping the other can turn a true goal into one that isn't."

*Animation, slide S4-6.* The source's goal `goal G : x = 0 \/ x = 1`.
- The device is **chopsticks**. The two disjuncts sit side by side like morsels on a plate. On "left", a pair of chopsticks lifts `x = 0`, and `x = 1` slides off the plate. For `right`, the mirror image follows.
- On "Choose carefully", a small dial for `x` set to `1` (*illustration*) shows the whole disjunction lit true, while the morsel `x = 0` alone goes dark.

---

## 6. Forwards (5 beats, ≈ 1:36)

### S5-1 assert *(≈ 23 s)*
**VO:** "Reasoning forwards adds facts. assert, with a formula such as n equals 0, makes two tasks: prove n equals 0, then prove the original goal with n equals 0 as a new hypothesis, h. It works like an assert written in the code: one key step of the argument, handed to the prover. assert, as x0, names the hypothesis."

*Animation, slide S5-1.* The rule, on screen:
`Γ ⊢ G` ⇒ `Γ ⊢ h : n = 0` and `Γ, h : n = 0 ⊢ G`
- The device is **a bridge built to a midstream pier**. The task is a river: the context on the near bank, the goal on the far bank, too wide for one span.
- On "prove n equals 0", a pier marked `n = 0` rises in midstream. The first child sheet is the load test: *does it stand?*
- On "as a new hypothesis", a span is laid from the pier to the far bank, and the second child sheet crosses on it with `h : n = 0` in its context.
- On "as x0", the pier's plaque is re-lettered `x0`, from the source's `assert (x = 0) as x0`.

### S5-2 cut *(≈ 9 s)*
**VO:** "cut does exactly the same, with the two tasks in the opposite order: first the goal using the new fact, then the fact itself."

*Animation, slide S5-2.* The two child sheets from S5-1 hang as the two cars of **a funicular**, one up and one down. On "opposite order", the cable runs, and the cars pass each other in the middle and swap places: the goal-with-fact car is now first.

### S5-3 pose *(≈ 10 s)*
**VO:** "pose gives a term a name. pose t, x plus 2, adds a new constant t, and a hypothesis that t equals x plus 2. There's nothing new to prove."

*Animation, slide S5-3.* The source's sheet: `constant x : int`, `goal G : true`.
- The device is **a sparkler**. A lit sparkler writes `t` in the air over the context, and the glowing trail hardens into `constant t : int`.
- Then it writes `= (x + 2)` after a `t`, and the line settles as the hypothesis `axiom H : t = (x + 2)`.
- No new child is hung: the goal stays as it was.

### S5-4 instantiate and inst_rem *(≈ 25 s)*
**VO:** "instantiate turns a general hypothesis into a particular one. h says: for all x and y, x at most y implies p x and p y. instantiate h 0, 1 adds Hinst: 0 at most 1 implies p 0 and p 1. Provers are usually better with instances. inst_rem does the same and then removes h, which shrinks the context but loses all h said about other values."

*Animation, slide S5-4.* The source's sheet, with `axiom h : forall x:int, y:int. x <= y -> p x /\ p y` and `goal G : p 0`.
- On "general hypothesis", a **`speckle`** of tiny points fills a square grid behind `h`. Each speck is one possible pair `(x, y)`.
- On "instantiate h 0, 1", the speck at `(0, 1)` flares and drifts down into the context as the new line, copied from the source: `axiom Hinst : 0 <= 1 -> p 0 /\ p 1`. The other specks stay.
- On "inst_rem", `h` and its whole speckled field fade out, and only `Hinst` remains.
- A footnote reads *h implies Hinst; Hinst gives p 0; Hinst alone does not give h* (checked in `check/part9-apply.py`). This is the only use of `speckle`.

### S5-5 use_th *(≈ 25 s)*
**VO:** "use_th imports a theory into this one task rather than the whole file, so the other goals' contexts stay small. After use_th int.Int, the goal p 5 can use integer addition, for instance to replace 5 with 2 plus 3, as well as the theory's lemmas. Its axioms come in too, and could make the context inconsistent. Prefer theories with no axioms."

*Animation, slide S5-5.* Three task sheets stand side by side as three glass cups of clear water. The middle one holds `predicate p int`, `goal G : p 5`.
- The device is **a tea bag**. A tea bag labelled `int.Int` is dipped into the middle cup only. The colour spreads through it, and new symbols surface in its context: `+`, `-`, `*`, and a few lemma names. The other two cups stay clear: *contexts stay small*.
- On "axioms", a darker thread from the bag curls through the cup, labelled *axioms come too*, and a small amber warning appears: *could make the context inconsistent*.

---

## 7. Cases (6 beats, ≈ 2:14)

### S6-1 case *(≈ 23 s)*
**VO:** "Case analysis. case, with a formula f, splits the task in two: one with f as a hypothesis, and one with not f. On the goal, if x equals 0 then y equals 2 else y equals 3, case x equals 0 gives one task where x is 0 and one where it isn't, handing the prover the key step. case, as x0, names the hypothesis."

*Animation, slide S6-1.* The rule, on screen:
`Γ ⊢ G` ⇒ `Γ, h : f ⊢ G` and `Γ, h : ¬f ⊢ G`
- The device is **a small planet with day and night**. The task is drawn as a planet. On "splits the task in two", a terminator line sweeps across it: the day side is labelled `h : x = 0` and the night side `h : not x = 0`.
- The two halves separate into two child sheets, copied from the source. Each keeps the goal `if x = 0 then y = 2 else y = 3`, and in each, the branch that can't apply dims.
- `check/part9-apply.py` checks that the two tasks together say exactly what the goal says.

### S6-2 destruct *(≈ 23 s)*
**VO:** "destruct takes a hypothesis apart at its top symbol. destruct h, on p1 equals True and, for all x, p2 x, removes the and, giving h1, p1 equals True, and h, for all x, p2 x. It works on true and false, and, or, implies, not, exists, if-then-else, match, and equalities between constructors of the same type."

*Animation, slide S6-2.* The source's sheet, with `axiom h : p1 = True /\ (forall x:int. p2 x)`.
- The device is **a piñata**. `h` hangs as a piñata shaped like `/\`. On "removes the and", it is struck and splits open, and two hypotheses fall into the context: `axiom h1 : p1 = True` and `axiom h : forall x:int. p2 x`.
- On "It works on", a row of small piñatas, one per symbol in the list, hangs along the top edge: `false`, `true`, `/\`, `\/`, `->`, `not`, `exists`, `if`, `match`, `C1 … = C2 …`.

### S6-3 destruct_rec *(≈ 23 s)*
**VO:** "destruct_rec keeps going on the parts it creates. H, a implies b, and, b and c, gives three hypotheses: a implies b, b, and c. The implication stays whole, because it sits inside a symbol already taken apart. That limit applies only to implication and match. Everything else is taken apart all the way down."

*Animation, slide S6-3.* The source's sheet, `axiom H : (a -> b) /\ (b /\ c)`, `goal G : false`.
- The device is **a fossil dig**. `H` is a slab of rock with its formula embedded. Brushes sweep the top `/\` away, and the slab parts in two. The right piece, `b /\ c`, is brushed again and parts into `b` and `c`.
- The left piece, `a -> b`, is brushed and the brush stops: it is a fossil, kept whole, with a tag *inside an already destructed symbol*.
- The pieces are labelled as in the source: `H2 : a -> b`, `H1 : b`, `H : c`.

### S6-4 destruct_term *(≈ 27 s)*
**VO:** "destruct_term works on a term rather than a hypothesis, giving one task for each constructor its type has. With type t, either A or B of an int, destruct_term a gives a task where a equals B x, for a new constant x, and a task where a equals A. destruct_term using lets you name those new constants. destruct_term_subst also replaces the term with each result."

*Animation, slide S6-4.* The source's sheet: `type t = A | B int`, `constant a : t`, `goal G : a = A`.
- The device is **a roulette wheel** with two sectors, `A` and `B _`. On "one task for each constructor", the ball is shown landing in each sector in turn, and each landing makes a child sheet:
  - landing on `B _` stamps a new `constant x : int` into the blank, giving `axiom h : a = B x`;
  - landing on `A` gives `axiom h : a = A`.
- On "using", the stamped `x` becomes an editable label.
- On "_subst", each child's `a` is swapped for its result, giving `B x = A` and `A = A` (*illustration*: the source gives no listing for it).

### S6-5 Pause: which one? *(question + 4 s countdown, ≈ 13 s)*
**VO:** "Look at those two tasks again. Both have the goal a equals A. Which of them can a prover prove? Pause the video and try it."

*Animation, slide S6-5.* The two child sheets from S6-4 sit side by side, with blank chips. Countdown ring. Nothing moves.

### S6-6 Answer: only one *(≈ 22 s)*
**VO:** "Only the second. In the first, a equals B x, and that is never A. That isn't the move's fault. The original goal was never provable either, since nothing said a was A. A transformation can't make a false goal true. If every new task were proved, the original would be too, so one of them has to fail."

*Animation, slide S6-6.* The branch, as a callback to S0-2:
- The second child's chip turns green ✓ and the first child's turns red ✗.
- Green sap starts up the second child's stem, reaches the knot, and stops there. The parent's chip stays unproved.
- On "never provable either", the parent sheet shows a tiny model under its goal: `a = B 0` makes `a = A` false.
- `check/part9-cases.py` checks the first task is false, the second valid, and that for all 64 possible goals about `a`, both tasks are valid exactly when the original is.

---

## 8. Hiding (2 beats, ≈ 0:36)

### S7-1 hide *(≈ 24 s)*
**VO:** "Last, hiding. hide t, 1 plus 1, creates a constant t, adds the hypothesis that t equals 1 plus 1, and replaces every occurrence of 1 plus 1 in the task with t. So the goal, y minus 1 plus 1 equals 1 plus 1 minus 1 plus 1, becomes y minus t equals t minus t. The task means the same, but its shape is much easier to see."

*Animation, slide S7-1.* The source's sheet:
```
constant y : int
axiom h : forall x:int. x = (1 + 1)
goal G : (y - (1 + 1)) = ((1 + 1) - (1 + 1))
```
- The device is **poker chips**. On "replaces every occurrence", a stack of chips printed `t` is dealt across the table. One chip lands on each of the four `(1 + 1)`s, in `h` and in `G`, and covers it.
- A new line slides in: `constant t : int`, then `axiom H : t = (1 + 1)`, shown as one chip turned over to show `(1 + 1)` on its back.
- The goal reads `goal G : (y - t) = (t - t)`. The source's axiom `h` is shown exactly as given. Appendix C notes that it is false and only there for its shape.

### S7-2 hide_and_clear *(≈ 11 s)*
**VO:** "hide_and_clear goes one step further. After hiding, it removes that equation, so the term disappears from the task completely and can't be recovered."

*Animation, slide S7-2.* The S7-1 sheet, after hiding. On "removes that equation", the line `axiom H : t = (1 + 1)` breaks up with **`radialProgressivePixelate`**: pixels coarsen from the line's centre outward until it is a blur of blocks, and then nothing. The chips on the board can no longer be turned over. This is the only use of `radialProgressivePixelate`.

---

## 9. Close (1 beat, ≈ 0:23)

### S8-1 Five kinds of move *(≈ 22 s)*
**VO:** "So when a prover is stuck, you have moves. Split the goal. Shift things between goal and context. Work backwards from a hypothesis. Add a fact going forwards. Split into cases, or hide what gets in the way. Each move reshapes the task, and once every new task is proved, so is the one you started with."

*Animation, slide S8-1.* The branch returns as one tall tree (*illustration*). It is built from the moves of this video, each knot labelled in its family colour: a `split_goal` knot, an `intros` knot, an `apply` knot, an `assert` knot, a `case` knot and a `hide` knot. As each family is named, its knots light up.
- The device is **a blossom**. On "every new task is proved", the leaf sheets turn green from the bottom, and green sap climbs through every knot. As it reaches each knot, a small blossom opens there in that knot's colour. The root's chip turns green last.

---

## Runtime estimate

| Section | Beats | ≈ time |
|---|---|---|
| 1. Opening | 2 | 1:01 |
| 2. Where you type them | 3 | 1:24 |
| 3. Splitting | 10 | 4:15 |
| 4. Goal and context | 3 | 0:59 |
| 5. Backwards | 6 | 2:14 |
| 6. Forwards | 5 | 1:36 |
| 7. Cases | 6 | 2:14 |
| 8. Hiding | 2 | 0:36 |
| 9. Close | 1 | 0:23 |
| **Total** | **38** | **≈ 14:41** (narration ≈ 11,424 characters ≈ 14:06 at 13.5 cps, three 4 s pauses, 0.6 s gaps) |

---

**Storyboard notes (2026-12-16).**

- **Files.** `video/src/script.mjs` (title *Reshape the Task*, slug `why3-guide-part9`, 9 chapters), with the narration in `video/src/script/p1.mjs` (S0 to S2) and `p2.mjs` (S3 to S8). Scenes are in `video/src/scenes/`: `_shared.tsx` (task sheet, branch, knot and sap, command field, labels), `a.tsx` (S0–S1), `b.tsx` (S2-1 to S2-5), `c.tsx` (S2-6 to S2-10), `d.tsx` (S3–S4), `e.tsx` (S5), `f.tsx` (S6–S8), `index.ts` and `thumb.tsx`. `video/src/model.ts` computes the clauses, the five goals and the `apply t with c,0` goals, and stops the build if they differ from the values in Appendix B. Spoken forms are in `video/tools/meta.mjs` (WRITTEN).
- **Size.** 38 scenes; storyboard page `storyboard/index.html` with 182 stills in `storyboard/stills/`. Estimated runtime 16:20 (narration 15:42 at 13.5 characters a second, with punctuation pauses, which the 14:41 estimate above left out). Three pause beats (S2-7, S4-3, S6-5) end on the 4 s ring, with nothing else in the scene moving.
- **Narration changes.** S7-1 no longer reads the long goal aloud ("y minus 1 plus 1 equals…" is ambiguous by ear): the screen shows it, and the voice gives the result. Otherwise the outline's text is kept, with digits and names written as spoken.
- **Deviations from the animation blocks.**
  - The task sheet is dark paper, not light, so the series' code colours stay readable.
  - S0-2: the sheet with no new tasks is `6 * 7 = 42` closed by `compute`, an example the source gives for "no sub-goal".
  - S2-2: the change to `split_goal_full` comes on "These also convert", and the shatter on "even a disjunction", so the plain split has time to be seen. The eight clauses fade in as the shards fall; the effect cannot settle its own shards.
  - S2-10: the noise recedes just before "not yet settled", because "leaves that goal alone" comes before "multiply" in the narration.
  - S4-2: the opening task is shown as the two scales of the slide rule, not as a full sheet again.
  - S5-1: the child tasks are written as in the rule (`Γ ⊢ h : n = 0`). On "as x0" they dim, and the pier shows the source's own example, `x = 0` named `x0`.
  - S6-2: the row of small piñatas hangs along the bottom, not the top, to clear the headline.
  - S6-6: the parent's chip stays amber, as unproved.
- **Effects.** All six are used once, on their planned slides, with no substitutions. `shatter`, `wave` and `zoomBlur` run only for their move. `speckle` punches holes in a dark square over a bright layer, so the specks read as points of light. `fractalNoise` is tinted teal and masked to the lower half.
- **Kit.** No `series.tsx` bug needed a workaround.

---

**Video (2026-12-16).** `out/why3-guide-part9.mp4`, 16:19, 1920×1080 at 30 fps, 9 chapters, 38 scenes. It was voiced by Clyde on eleven_v4 (about 11,522 characters). The storyboard was rebuilt at the voiced timing (182 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the render: the stamp album on S1-3 sits further left so its note is clear of the progress bar, and the last caption on S7-2 arrives in time to be read. It plays from `deck/`.

## Appendix A. Coverage

Every point on the pages used, with where the video communicates it. *VO* = spoken; *screen* = shown.

### A.1 Applying transformations (IDE and command line)

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | The context menu opens on a right-click on a row of the proof tree (it replaces the old left toolbar) | 45 | S1-1 | both (the history is dropped: it isn't needed) |
| 2 | Prover list: the detected provers; some can be hidden in File ‣ Preferences, Provers tab | 45 | S1-1 | VO; the Preferences note on screen |
| 3 | Strategy list | 45 | S1-1 | both |
| 4 | Edit: start an editor on the task | 45 | S1-1 | both |
| 5 | Replay valid obsolete proofs / Replay all obsolete proofs | 45 | S1-1 | VO "two kinds of replay"; names on screen. Replay in depth: *covered in another part* |
| 6 | Clean node (remove unsuccessful attempts where a successful one exists); Remove node | 45 | S1-1 | names in VO; the definition of clean is *covered in another part* |
| 7 | Interrupt: cancel all scheduled or running attempts | 45 | S1-1 | both |
| 8 | Tools ‣ Transformations gives access to all known transformations | 46 | S1-1 | both |
| 9 | Tools ‣ Strategies ‣ Split VC splits the current goal into subgoals | 46 | S1-3 | both |
| 10 | A prover can be run with another time limit by typing its name and the limit in the text command field (or by changing Preferences) | 46 | S1-2 | both (Preferences route dropped: one way is enough) |
| 11 | The text field sits between the source/task zone and the messages zone | 48 | S1-2 | both |
| 12 | `help` lists the available commands | 48 | S1-2 | both |
| 13 | Every menu command is also available as text | 48 | S1-2 | VO |
| 14 | The text interface can invoke transformations with arguments | 48 | S1-2 | both |
| 15 | Return moves the focus to the command line | 49 | S1-2 | both |
| 16 | `why3 show transformations` lists the transformations in your installation | 156 | S1-3 | both |
| 17 | `why3 prove -a <transform>` applies a transformation to the goals | 41 | S1-3 | both |
| 18 | The Split VC button is bound to the one-line strategy `t split_vc exit` | 175 | S1-3 | both (strategies in depth: *covered in another part*) |
| 19 | `split_vc` has no catalogue entry | 156–174 | S1-3 | both |

### A.2 The first half of the catalogue (this video)

| # | Entry and point | Page | Slide(s) | How |
|---|---|---|---|---|
| 20 | apply: modus ponens with a hypothesis whose conclusion matches the goal; the Γ ⊢ rule | 156 | S4-1 | both |
| 21 | apply instantiates variables by matching (zero_is_even, x := 0, goal is_zero 0) | 156 | S4-1 | both |
| 22 | apply helps provers that don't know which hypothesis to use | 156 | S4-1 | VO |
| 23 | apply with: for variables apply can't infer; the error message | 157 | S4-2 | both |
| 24 | `apply transitivity with c`: two goals, provable from ac and cb | 157 | S4-2 | both |
| 25 | Several values are given as a list: `apply t with c,0` | 157 | S4-3, S4-4 | both |
| 26 | assert: an intermediate subgoal, like a WhyML assert; one key argument for the provers; the Γ ⊢ rule | 157 | S5-1 | both |
| 27 | assert as: name the new hypothesis (`assert (x = 0) as x0`) | 157 | S5-1 | both |
| 28 | case: excluded middle on a formula; the Γ ⊢ rule; the `if x = 0` example | 157–158 | S6-1 | both |
| 29 | case gives provers a key argument of the reasoning | 158 | S6-1 | VO "handing the prover the key step" |
| 30 | case as | 158 | S6-1 | both |
| 31 | cut: assert with the subgoals in the opposite order | 159 | S5-2 | both |
| 32 | destruct: eliminate the head symbol of a hypothesis; the `p1 = True /\ …` example | 159 | S6-2 | both |
| 33 | destruct applies to false, true, /\, \/, ->, not, exists, if-then-else, match, (in)equality on constructors of one type | 159–160 | S6-2 | both |
| 34 | destruct_rec: recursion on the new hypotheses; the `(a -> b) /\ (b /\ c)` example | 160 | S6-3 | both |
| 35 | destruct_rec: recursion on implication and match stops inside an already destructed symbol; other symbols recurse | 160 | S6-3 | both |
| 36 | destruct_term: one task per constructor of the term's type; the `A \| B int` example | 160 | S6-4 | both |
| 37 | destruct_term introduces a new constant x for B's argument | 160 | S6-4 | both |
| 38 | destruct_term using: give names to the new constants | 161 | S6-4 | both |
| 39 | destruct_term_subst: also substitute the created term | 161 | S6-4 | both |
| 40 | exists: instantiate an existential with a witness; `exists 0` | 162 | S4-5 | both |
| 41 | hide: new constant equal to a term, every occurrence replaced; the `(1 + 1)` example | 162 | S7-1 | both |
| 42 | hide_and_clear: also remove the equality; the term can't be recovered | 162 | S7-2 | both |
| 43 | instantiate: new hypothesis with variables replaced; the `h 0, 1` example | 164 | S5-4 | both |
| 44 | Provers are generally better with instantiated hypotheses | 164 | S5-4 | VO |
| 45 | inst_rem: instantiate, then remove the original | 164 | S5-4 | both |
| 46 | introduce_premises: move antecedents and universal quantifications into the premises | 164 | S3-2 | both (illustration; no source example) |
| 47 | intros: introduce universal quantifiers; `intros n, m` example | 165 | S3-1 | both |
| 48 | intros_n: stop after the nth variable or premise; names kept | 165 | S3-1 | both |
| 49 | left: remove the right part of the head disjunction | 165 | S4-6 | both |
| 50 | pose: new constant equal to a term; `pose t (x + 2)` | 165–166 | S5-3 | both |
| 51 | revert: the opposite of intros; quantify hypotheses/constants in the goal; `revert x` | 168 | S3-3 | both |
| 52 | right: remove the left part of the head disjunction | 168–169 | S4-6 | both |
| 53 | split_all = split_premise + split_goal | 169 | S2-1 | both |
| 54 | split_all_full = split_premise + split_goal_full | 170 | S2-2 | both |
| 55 | split_goal: conjunctive goals become subgoals, a linear number without case-analysis attributes | 170 | S2-1 | both |
| 56 | `A && B` as a goal is `A /\ (A -> B)` | 170 | S2-3 | both |
| 57 | `A \|\| B` as a hypothesis is `A \/ ((not A) /\ B)`; a case analysis gets `not A` in the second case | 170 | S2-3 | both |
| 58 | `by` as a hypothesis is A; as a goal, B plus the side condition `B -> A` | 170 | S2-4 | both |
| 59 | Splitting stops at disjunctions and left sides of implications, but `by` is handled anywhere | 170 | S2-4, S2-5 | VO |
| 60 | `(A by B) && C` gives G1 B, G2 A -> C, G3 B -> A | 170 | S2-4 | screen; VO reads it |
| 61 | `(A by B) \/ (C by D)` gives `B \/ D`, `B -> A`, `D -> C` | 170 | S2-5 | both |
| 62 | `(A by B) \|\| (C by D)` gives `B \|\| D`, `B -> A`, `B \|\| (D -> C)`: the disjunction is kept | 170–171 | S2-5 | both |
| 63 | `exists x. P x by x = 42`: `exists x. x = 42` and `forall x. x = 42 -> P x`; context universally closed | 171 | S2-5 | both |
| 64 | `so` as a goal is A; as a hypothesis, `A /\ B` plus the side condition `A -> B` | 171 | S2-6 | both |
| 65 | `(((A so B) \/ C) -> D) && E` gives its three goals | 171 | S2-6 | both |
| 66 | The five-goal chain and its natural-language reading | 171 | S2-7, S2-8 | both |
| 67 | The split family is controlled by attributes | 171 | S2-9 | VO |
| 68 | `[@stop_split]` blocks splitting once; the attribute is removed, so splitting can go in steps | 172 | S2-9 | both |
| 69 | `[@stop_split]` in non-goal position erases by/so; such formulas act as local lemmas | 172 | S2-9 | both |
| 70 | `[@case_split]` forces case analysis on hypotheses; the `(A \/ B) -> C` example | 172 | S2-10 | both |
| 71 | Without it nothing happens, because case analysis can blow up exponentially | 172 | S2-10 | both |
| 72 | case_split's behaviour is not yet specified and likely to change | 172 | S2-10 | both |
| 73 | split_goal_full: also CNF; possibly exponential | 172 | S2-2 | both |
| 74 | split_intro = split_goal + introduce_premises | 172 | S2-1 | both |
| 75 | split_premise: axioms in conjunctive form become several axioms; linear | 172 | S2-1 | both (linearity in VO for split_goal only, implied for premise) |
| 76 | split_premise_full: CNF on axioms; possibly exponential | 172 | S2-2 | both |
| 77 | use_th: import a theory into one task, to keep the other goals' contexts small; `use_th int.Int`, `replace 5 (2 + 3)`, lemmas usable | 174 | S5-5 | both |
| 78 | use_th imports axioms too and can make the context inconsistent; prefer axiom-free theories | 174 | S5-5 | both |

### A.3 The second half of the catalogue (*covered in another part*)

| # | Entries | Page | Slide(s) | How |
|---|---|---|---|---|
| 79 | clear_but | 158 | — | *covered in another part* |
| 80 | compute [nodef] [branches] [in H], with the metas rewrite, rewrite_def, compute_max_steps and the `[@rewrite]` attribute | 158–159 | — | *covered in another part* |
| 81 | eliminate_algebraic, eliminate_builtin, eliminate_definition_func, eliminate_definition_pred, eliminate_definition, eliminate_if, eliminate_if_fmla, eliminate_if_term, eliminate_inductive, eliminate_let, eliminate_let_fmla, eliminate_let_term, eliminate_literal, eliminate_mutual_recursion, eliminate_recursion | 161–162 | — | *covered in another part* |
| 82 | encoding_smt, encoding_tptp | 162 | — | *covered in another part* |
| 83 | induction, induction_arg_pr, induction_arg_ty_lex, induction_pr, induction_ty_lex | 162–164 | — | *covered in another part* |
| 84 | inline_trivial, inline_goal, inline_all | 164 | — | *covered in another part* |
| 85 | inversion_arg_pr, inversion_pr | 165 | — | *covered in another part* |
| 86 | remove, remove_unused, remove_unused_keep_constant | 166 | — | *covered in another part* |
| 87 | replace (named once in S5-5, only as an example of what use_th makes possible) | 166 | S5-5 (mention) | *covered in another part* |
| 88 | rewrite, rewrite with, rewrite_list | 166–168 | — | *covered in another part* |
| 89 | simplify_array, simplify_formula, simplify_formula_and_task, simplify_recursive_definition, simplify_trivial_quantification, simplify_trivial_quantification_in_goal | 169 | — | *covered in another part* |
| 90 | subst, subst_all | 172–173 | — | *covered in another part* |
| 91 | unfold | 173–174 | — | *covered in another part* |

**Dropped: 2 sub-points, no whole rows.**
- The history that the context menu replaced a left toolbar (row 1) is a version note with no use to a viewer.
- The Preferences route for a different time limit (row 10): the video shows the text-field route only.

Rows 5, 6 and 18 are named here and taught in depth in another part (replay, cleaning, strategies). Rows 79–91 belong to the other half of the catalogue.

---

## Appendix B. Checks

Why3 is not installed and must not be. Every worked example was checked with Python scripts in `products/why3-guide/check/` (run with `python3 -I`):

- **`part9-split.py`: 1,679 checks pass.**
  - It is a small model of split_goal written from the source's prose rules: `&&` in goal position, `||` in hypothesis position, `by`, `so`, `exists`, `->`, `[@stop_split]` and `[@case_split]`. It reproduces, goal for goal, every listing the source gives:
    - `A && B` → A, A -> B;
    - `(A by B) && C` → B, A -> C, B -> A;
    - `(A by B) \/ (C by D)` → B \/ D, B -> A, D -> C;
    - `(A by B) || (C by D)` → B || D, B -> A, B || (D -> C);
    - `exists x. P x by x = 42` → its two goals;
    - `(((A so B) \/ C) -> D) && E` → its three goals;
    - the chain → **exactly five goals, G1–G5 as printed**;
    - the `[@case_split]` example → A -> C, B -> C.
  - For each example, the subgoals together imply the original goal on every truth assignment, reading `A by B` as A and `A so B` as A /\ B. For the chain and the exists example this is checked on every small first-order model, with domains of 1–3 elements (8,736 models for the chain).
  - None of the chain's five goals is redundant: dropping any one leaves a model where the other four hold and A fails.
  - `A && B` is equivalent to `A /\ (A -> B)`, and `A || B` as a hypothesis to `A \/ (not A /\ B)` with disjoint cases. The case_split pair is equivalent to `(A \/ B) -> C`.
  - In `(A by B) || (C by D)` the guard matters: there is an assignment where `B || (D -> C)` holds and `D -> C` does not.
  - Without `[@case_split]`, `(A \/ B) -> C` is left as one goal. With `[@stop_split]` on `A /\ B`, the first split leaves it whole and the second splits it. In hypothesis position, `[@stop_split] (A so B)` makes no side goal, while plain `A so B` does.
  - CNF: `(A1 /\ B1) \/ … \/ (An /\ Bn)` has 2ⁿ clauses (2, 4, 8, 16, 32 for n = 1–5), equivalent to the formula, while split_goal leaves it as one goal for n ≥ 2.
- **`part9-apply.py`: 889 checks pass.**
  - A first-order matcher of a hypothesis' conclusion against the goal finds x := 0 for zero_is_even (goal `is_zero 0`), and x := a, z := b for transitivity, with y left over. It prints the source's error text exactly: `apply: Unable to infer arguments (try using "with") for: y`.
  - `with c` gives `a = c`, `c = b`.
  - `apply t with c,0`: the leftover variables are y and k in quantifier order, so y := c and k := 0, giving three goals, `0 = 0`, `a = c`, `c = b`, all valid given `ac` and `cb`. One value is not enough.
  - The other plausible rule, order of first appearance in the premises, would be k then y, giving `c = c`, `a = 0`, `0 = b`, and `a = 0` fails in a model of `ac` and `cb`.
  - Soundness on small models of:
    - apply, exists, left and right (and that `left` can lose a true goal);
    - assert/cut, and case (both tasks together are equivalent to the `if` goal);
    - instantiate (h ⇒ Hinst; Hinst ⇒ p 0; Hinst does not imply h, so inst_rem loses information);
    - pose, and hide (same goal under `H`; without `H`, the goal is not fixed);
    - revert (valid before exactly when valid after, for all 512 relations G over a 3-value domain);
    - intros n, m (all 256 predicates over a 2-value domain), and intros_n's split of binders.
  - The source's hide axiom `h : forall x:int. x = (1 + 1)` is false.
- **`part9-cases.py`: 153 checks pass.**
  - destruct h: `h1 /\ h` says exactly what h said, and gives p2 0.
  - destruct_rec: `H2, H1, H` say exactly what H said.
  - destruct_term on `t = A | B int`, with B's argument in −2..2:
    - every value of `a` is covered exactly once;
    - the task with `h : a = B x` is not valid and the task with `h : a = A` is;
    - the original goal `a = A` was not valid;
    - for all 64 goals about `a`, both tasks are valid exactly when the original is.

What is **not** machine-checked: that Why3 1.9.0 prints these exact listings (they are copied from the source), the order in which Why3 lists the goals of `apply t with c,0`, and the IDE schematics. The split model is written from the source's rules and reproduces its examples. It is not Why3's code.

---

## Appendix C. Source notes and corrections

1. **`split_vc` has no entry** in the catalogue, although it is the transformation behind the Split VC button (`t split_vc exit`, p. 175) and the one used in the source's own command-line example (p. 43, `--apply-transform=split_vc`; p. 9's tutorial also uses Split VC). The video says so plainly in S1-3 and describes it no further than "splits the current goal into subgoals" (p. 46).
2. **`apply … with` order (p. 157).** The source says only that several values go "as a list", and that in `apply t with c,0` "a value can be provided for k". It never states which variables the values fill, or in what order. The video says they fill the variables apply couldn't infer, in the order the hypothesis quantifies them. That is the only reading that makes the example work: y := c, k := 0. Order of appearance would give k := c, y := 0 and unprovable goals. The order is deduced, not stated; see `check/part9-apply.py`.
3. **hide example (p. 162):** `axiom h : forall x:int. x = (1 + 1)` is false: it says every integer is 2, so the task is inconsistent. The example is about shape only. The video shows it exactly and doesn't claim anything is proved.
4. **apply, left and right examples:** `goal G: is_even 0` with only `zero_is_even` isn't provable, and neither is `x = 0` (left) or `x = 1` (right) for an unconstrained x. These examples show the shape of each move, not a proof, and the video doesn't mark them green.
5. **intros vs intros_n (p. 165):** intros is described as introducing universal quantifiers, but intros_n "stops after the nth quantified variable *or premise*", which suggests intros also introduces premises. The video uses only the quantifier example for both, and says "variable or premise" only for intros_n, as written.
6. **introduce_premises has no example.** S3-2's task is an illustration, and the name `H` of the new hypothesis is invented and labelled so.
7. **destruct_term using / destruct_term_subst (p. 161)** give no syntax and no example. The video shows no command line for `using`. Its `_subst` result (`B x = A`, `A = A`) is labelled an illustration, read from "it also substitutes the created term".
8. **destruct (p. 159)** lists the symbols it applies to, but shows the result only for `/\`. The video doesn't claim results for the other symbols.
9. **Typos:**
   - p. 160, "This restriction applies only to implication and match Other symbols…" has a missing full stop.
   - p. 172, "This is can be used".
   - p. 174, use_th: "to reduced the size" and "would the theory available" (missing "make").
   - p. 45, "activited".
   None affects meaning.
10. **The meaning of a transformation node**, that the parent counts as proved once every child is, is standard Why3 meaning. It isn't stated on these pages; the session pages and the tree's colouring imply it. It is used in S0-2 and S6-6.
11. **p. 9 vs p. 45:** an early tutorial page places Split VC in the context menu. The context menu on p. 45 lists a "Strategy list", and p. 46 puts Split VC under Tools ‣ Strategies. The video uses p. 45–46.
12. **The split model's rules** for nested hints (how `so` and `by` behave in hypotheses of hypotheses) go beyond what the prose states. They are fixed only so far as needed to reproduce the source's six examples, and the video states nothing beyond those examples.
13. **Two glosses not in the source.**
    - S4-6 warns that the kept side of a disjunction must be provable on its own, so `left` or `right` can turn a true goal into a false one. This is plain logic and is checked in `check/part9-apply.py`, but the source doesn't say it.
    - S3-3 says revert also takes "any hypothesis that mentions" x. The source says revert takes "hypotheses/constants", and its example removes `h : x = y` along with `x`. The general wording is read from that example.
14. Page images of pp. 156 and 157 were rendered and checked, because the extracted text drops the Γ ⊢ rule formulas for apply, assert and case. The rules on screen in S4-1, S5-1 and S6-1 are taken from the images.

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped in Parts 1–5 of this series, in the Aeneas tactic outlines (`peel-split-lift`, `step-until-stuck`, `proofs-that-last`) and across every `products/*/OUTLINE.md` (one combined file, case-insensitive).

- **Scissors cutting at connectives** for splitting (Part 4) and **a wishbone** (Part 1): now a tangram for the split family, `shatter` for CNF, and a Jenga tower for the five goals.
- **A goal/premise rule board** for `&&`/`||`/`by`/`so` (Part 5), and **valves**: now a bento box, a zip line, window envelopes and `wave`.
- **The goal view**, with muted hypotheses above a thin rule (Aeneas outlines): the task sheet has no rule and no dimmed half.
- **A tool rack with hooks** for the catalogue (Aeneas) and **a card catalogue** (rejected there too): now a stamp album with an empty slot.
- **A crane** or **magnet** for intros and revert (several): now a gangplank and a cocoon. **Funnels** and **trapdoors** for introduce_premises (21 and many uses): now fireflies. **A tide** (7 uses): not used.
- **A bridge** or **socket** for the missing middle of `apply with` (71 and several uses), and **dealt cards** for filling variables (24): now a slide rule and a muffin tin. **Theatre seats** were considered for the muffin tin's job, and `seat` has 118 uses.
- **A stepping stone** or **ladder** for assert (Part 3's terminology; `ladder` 43, `rung` 28): now a piton.
- **A label maker** (31), **cartridges** (30), **a turntable** (13) and **a revolving door** (6) for pose, use_th and cut: now a sparkler, a tea bag and a funicular.
- **A cell dividing** for case analysis (3–4 uses, one a goal card dividing for cases), **a coin** (15), **a forked path** (Part 5) and **a toll gate** (3): now a planet's day and night side for `case`, and chopsticks for `left`/`right`.
- **Ribbons** (40) and **an onion** (22) for destruct and destruct_rec, **moulds** and **chutes** for destruct_term (types as moulds; 50 chutes), and **a prism** (18): now a piñata, a fossil dig and a roulette wheel.
- **Dominoes** (57), **sticky notes** (14), **waypoints** (21), **flaps** (63), **wax seals** (12), **pneumatic tubes** (17), **a tape measure** (26), **tracing paper** (28), **a water wheel** (7), **a carousel** (10), **a comb** (16) and **beads** (129): considered and dropped for that reason. The branch's knot is deliberately not a bead.
- **A map legend** (81) for the close: now a blossom at every knot of the tree.
- **A keypad** (7) and **a dropdown context menu** (Part 1's schematic): now a radial menu and an egg timer.
