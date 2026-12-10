# Nothing But Functions
### The untyped lambda calculus: two ways to build, one way to compute, and the trouble that leads to types
*An explainer for Chapter 1, "Untyped lambda calculus", of Rob Nederpelt & Herman Geuvers, Type Theory and Formal Proof: An Introduction (Cambridge University Press, 2014), book pp. 1–31 (PDF pp. 30–61 of `material/nederpelt_geuvers__type_theory_and_formal_proof_an_introduction.pdf`). Section tags like *[§1.8]* and the page ranges in Appendix E are production notes only.*

A rendered video (Remotion, 1920×1080) of 41 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 41 files `F01.mp3` … `F41.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series, and introduces everything it needs on screen. Nothing on screen points at an earlier or later video.
- **It never points at its source.** The screen never says "the book", "the chapter", a figure, a definition number or a page. The recorded voiceover says "the book" four times (F24, F38, F40, F41); those lines are left as recorded and listed in Appendix D, and the screen does not echo them.
- **No people beyond the ones the recorded voice already names:** Alonzo Church, Haskell Curry, Schönfinkel, Rosser (in "Church–Rosser"), Barendregt, Turing (in "Church–Turing"), de Bruijn, Hindley and Seldin. The old deck's captions naming Takahashi, McCarthy, Herbrand and Gödel, and the attribution of the `UU` combinator, are dropped (Appendix D). People appear only as names in captions, never drawn.
- **Forward references are dropped on screen.** The old final card *Next in the book: the simply typed lambda calculus* is gone; the voice's last line ("That's where the book goes next") stays as recorded, with only the title on screen.
- **Notation exactly as fixed below** (§0, Notation on screen): `λx. M`, `MN`, `M[x := N]`, `→β`, `↠β`, `=β`, `=α`, `≡`, `FV`. Every formula on screen has been checked by hand (Appendix A).
- **The voiceover is fixed.** Same 41 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*swap (2.96 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "redex" (4.6 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **No countdown ring.** The recorded voiceover has no `<gap 4>`. The one question to the viewer (S4.3) says "Pause, if you like" and reveals about a second later; the viewer pauses the player. Nothing on screen counts down.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on at that moment: a binder catching its variables, an argument dropping into the holes of a β-step, a substitution walking down a tree, two reduction paths meeting. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the β gear and its step, binding wires, the tree, the Ledger, Ω's twin gears) and callbacks named as callbacks.
  - The video's metaphors come from one world, **clockwork and tools**: racks and pinions, clutches, turnbuckles, winches, label makers, wrenches, side cutters, stud finders, ratchets, stopwatches, scissor jacks, lathe chucks, drill presses, cranks. Plain diagram motion (trees, terms morphing, rules lighting up) needs no world.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11): no conveyor (the old outline's "two conveyor belts" in S5.3 became two wrenches), no staircase, no lidded boxes (the old "sealed box" for `pred` is a grey outline), no claim tickets, no *VERIFIED* stamp. ✓ and ✗ appear small, beside a result; they are never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - The six heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `bevel-alpha`: `λx. x²` rising off the page as a solid part, a function as a thing, beside the flat number `x²` (S1-1);
    - `contrast`: ordinary maths crushed into the background, leaving only functions (S2-1);
    - `fractal-noise`: a fog round the letter λ, whose origin no one is sure of (S2-3);
    - `noise-displacement`: the unbracketed `λy. y(xy)` wobbling between two readings until its tree pins it (S2-5);
    - `barrel-distortion`: `ΔΔ` bulging outward as every step makes it bigger (S7-1);
    - `tv-signal-off`: `xx` and `Ω` switched off by the types layer, "rule out the bad" (S10-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, one camera pan in S9-3). Effect parameters are not yet checked (Appendix C).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.16 lists these. Material from the exercises is labelled *from the exercises*.
  - Mono rules: write 1/2, never ½; use ⇒ (not ⟹) in captions. `→β` is the reduction arrow and is never replaced by ⇒.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:37 of recorded speech (877.4 s over 41 frames), about **15:04** with ~0.65 s per scene for tails and gaps. 11 sections, 41 slides. |
| **Assumed audience** | Programmers who are comfortable with functions, and maybe closures or lambdas in some language. No logic or formal-methods background is assumed. |
| **Thesis** | Strip "function" down to its bones and you get a tiny language: variables, two ways to build terms, and one rule for computing. It can express any computation. Its answers, when they exist, are unique. But it also lets a function swallow itself, lets computations run forever, and gives every function a fixed point. Those flaws are why type theory adds types. |
| **One-line answer** | A λ-term is a variable, an application `MN`, or an abstraction `λx. M`. Computing means **β-reduction**: `(λx. M)N` becomes `M` with `N` substituted for `x`. By **Church–Rosser**, every term has at most one outcome, but some terms have none. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **λ-term:** an expression of the calculus. **Λ** is the set of all of them.
- **Abstraction** builds a function (`λx. M`). **Application** builds a call (`MN`). Application only *builds* the call; it does not run it. Running is β-reduction (S1.3).
- **Currying:** taking one argument at a time; a function of two arguments becomes a function that returns a function.
- **Subterm:** a piece of a term; exactly a subtree of its tree. The `x` written in a `λx` node is a label, not a subterm.
- **Free, bound, binding** occurrences of a variable. **FV(M):** the set of free variables of M. **Closed term (combinator):** a term with no free variables.
- **α-conversion (renaming):** renaming a binder together with every variable on its wire. **Modulo α:** treating α-equivalent terms as one. **Barendregt convention:** every binder gets its own name, different from every free variable.
- **Substitution** `M[x := N]`: N in place of the free x's of M. **Capture:** a free variable of N becoming bound after substitution.
- **Redex:** a reducible spot of the form `(λx. M)N`. **Contractum:** what it becomes. **Compatibility:** a redex may be reduced anywhere inside a term.
- **β-reduction** `→β` (one step), `↠β` (zero or more steps), **β-equality** `=β` (a zigzag of steps either way).
- **β-normal form:** a term with no redex left, the "answer". **Weakly normalising:** some path reaches a normal form. **Strongly normalising:** every path does.
- **Church–Rosser theorem (confluence):** two reducts of one term can always be brought back together.
- **Fixed point:** an input a function leaves unchanged. **Y combinator:** a term that finds a fixed point for any term.
- **Church numerals, booleans** (*from the exercises*). **Church–Turing thesis.** **Combinatory logic**, **de Bruijn indices**, **evaluation strategy**, **leftmost** reduction.

### Notation on screen
- **Terms in JetBrains Mono,** with the book's conventions: `λx. M` (space after the dot), application by juxtaposition `MN`, nested binders merged `λxy. M`. Variables are single upright letters; `Ω`, `Δ`, `Y`, `K`, `S`, `L`, `M`, `N`, `P`, `Q` as written.
- **Arrows and equalities:** `→β` one step; `↠β` zero or more; `=β` β-equal; `=α` α-equivalent; `≡` syntactically identical (modulo α). Substitution `M[x := N]`; renaming `M^{x→y}`.
- **Each symbol gets a plain-English subtitle the first time** (*reduces in one step to*, *M with N in place of x*, *is β-equal to*).
- **Ordinary maths** keeps its usual look: `x² + 1`, `√7`, `sin x − cos x`, `(3 + 5)·(7 − 3)`. Fractions are written `b/(2a)`, never stacked or ½.
- **Never more than ~3 lines of formal definition** on screen at once, always beside a worked example.
- **Spoken letters on screen are joined:** the voice says "z v", the screen shows `zv`.

### Visual language
- **Canvas:** near-black ground (#16181d), flat shapes, rounded cards (#1b1f27, hairline #343a46). Figtree for words, JetBrains Mono for terms. Ink #ebe7e0, dim ink #8b919c.
- **Colour code, fixed for the whole video** (the old deck's palette, from `storyboard/draw.js`):
  - **Paper grey #c9ced6:** ordinary maths (`x² + 1`, `sin`, `3 + 5`), before it is stripped away.
  - **Blue #6aa9ff:** abstraction: the `λx.` binder, λ-nodes in trees, the λ card.
  - **Amber #ffbf5e:** application nodes, the apply card, the **redex glow** when a call is ready to run, and the β gear.
  - **Binding wires:** each binder gets its own pastel hue, in this order: cyan #5fd3e0, pink #ee8fd8, violet #b39dff, orange #ff9f6b. Its bound occurrences carry the same hue and are joined to it by a thin arc.
  - **Dim grey #8b919c, dangling:** free variables, whose wires hang loose off the top of the term.
  - **Green #5fd99a:** β-normal forms (answers) and the Ledger's *gained* column.
  - **Red #ff6b6b:** capture, infinite reductions, and the Ledger's *went wrong* column.
- **The variable card is ink white,** not paper grey, so it survives S2-1's stripping of the grey maths.
- **Terms morph in place, never cut.** Tools and mechanisms are drawn flat and simple, in the same palette, as diagrams rather than photographs; each is labelled *illustration* the first time it appears in a slide.

### Recurring elements
1. **The β gear and the β step.** A small amber gear, first seen in S0-1, that lives in the bottom-right corner and turns one tooth for every β step on screen, and stays still otherwise. A β step always looks the same: the redex glows amber, the binder and the argument detach, the bound variable's occurrences are holes, and the argument drops into each hole (copies if there are several). Before the wires exist (S3-1), holes are outlined in the binder's blue.
2. **Binding wires.** From S3-1 on: arcs from each bound occurrence up to its binder, in the binder's hue; free variables carry short grey wires that dangle off the top. Renaming relabels a whole wire at once; capture is a wire landing on the wrong binder, with a small red spark.
3. **The tree.** Any term can flip into its syntax tree: amber `a` (application) nodes with two children, blue `λx` nodes with one, variable leaves. Subterms are subtrees; free and bound are decided on the root path; substitution and β are tree surgery. First built in S2-4.
4. **The Ledger.** A two-column card, *what we gained* (green) and *what went wrong* (red). It opens with a "?" in each column (S0-3), takes the parked `xx` (S1-5), the two outcome lemmas (S7-4) and the fixed-point entries (S8-5), fills completely (S9-1), and gives up its red column to the outro (S10-1).
5. **Ω's twin gears.** Two identical gears, each engraved `λx. xx`, meshed so that each turns the other: the term that reduces to itself, turning forever and going nowhere. It replaces the old deck's snake. First in S0-2; seen again in S6-3, S7-1 and S7-2.

### Running examples (all from the source; arithmetic checked)
- **Warm-up:** `(λx. x² + 1)(3) →β 3² + 1`, which is 10. Curried: `λx. (λy. x² + y)` given 3 and then 5 reduces to `3² + 5` (14); given 3 alone, to `λy. 3² + y`.
- **The hero term** `(λx. (λy. yx)z)v`. Bound: x, y. Free: z, v. Redex 1, the whole term, gives `(λy. yv)z`; redex 2, the inner part, gives `(λx. zx)v`. Both reduce to `zv`, a normal form. Used in S2-4 (tree), S3-2 (free and bound), S6-2 (two redexes), S6-4 (β-equality) and S7-1 (normal form).
- **Capture:** `(λy. yx)[x := xy]`. Naively `λy. y(xy)`, where the free y is captured: wrong. Renaming first gives `λz. z(xy)`: right.
- **Renaming gone wrong:** `λx. y` renamed to `λy. y` turns a constant function into the identity; `λx. λy. x` renamed to `λy. λy. y` turns "return the first input" into "return the second".
- **Order of substitutions:** `x[x := y][y := x] ≡ x`, but `x[y := x][x := y] ≡ y`.
- **The loopers:** `Ω := (λx. xx)(λx. xx)`, with `Ω →β Ω`; `Δ := λx. xxx`, with `ΔΔ →β ΔΔΔ →β ΔΔΔΔ →β …`; and `(λu. v)Ω`, which gives `v` in one step from the outside and never finishes from the inside.
- **Fixed points:** `M := (λx. L(xx))(λx. L(xx))`, with `M →β LM`; `Y ≡ λy. (λx. y(xx))(λx. y(xx))`, with `L(YL) =β YL`; and the equation `Mx =β xMx`, solved by `M := YL` with `L := λy. λx. xyx`.
- **From the exercises** (labelled *from the exercises* on screen): `zero := λfx. x`, `one := λfx. fx`, `two := λfx. f(fx)`; `add := λmnfx. mf(nfx)` with `add one one ↠β two`; `true := λxy. x`, `false := λxy. y`, if-then-else `λx. xuv`; `iszero := λz. z(λx. false)true`; `K := λxy. x`, `S := λxyz. xz(yz)`, with `SKK ↠β λx. x`.

### Pause beat (no countdown ring)
1. **S4.3, Which mean the same?** Which of these are α-equivalent to `λx. x(λx. x)`? (a) `λy. y(λx. x)`, (b) `λy. y(λx. y)`, (c) `λy. y(λy. x)`. *(Only (a). In (b) the inner function returns the outer input. In (c) the last x is free, bound by nothing.)* The recording has no silence for it: "Pause, if you like" at 7.3 s, the reveal at 9.3 s.

---

## S0. Cold open (~0.8 min) *[§1.1, §1.8–1.9]*

**S0.1: A function, given an input**
- A single line: `(λx. x² + 1)(3)`. Swap the input in where the variable was: `3² + 1`, which is 10.
- The first β step of the video, shown without naming it.

*Voiceover (recorded, F01, 8.6 s; cues line 0.08 · swap 2.96 · ten 8.00):*
> [warmly] {line} Here's a function, being given an input. {swap} Swap the input in, where the variable was, and you get three squared, plus one. {ten} Ten.

*Animation, slide S0-1 · A function, given an input*
- line (0.08 s): a cursor blinks on the dark ground and `(λx. x² + 1)(3)` types itself, finished by "input" (2.2 s). The `λx.` is blue, the body paper grey, and the `x` in the body is drawn as a blue-outlined hole.
- **The device: a rack and pinion.** swap (2.96 s): the line's baseline grows a row of fine teeth, a rack, and the β gear (recurring element 1) rolls in from the right and meshes with it. As the gear turns one tooth, on "in" (3.6 s), the `λx.` and the brackets slide off along the rack and fade, and on "variable" (4.3 s) the `3` lifts out of `(3)` and drops into the hole: `3² + 1`.
- On "three" (6.0 s), "squared" (6.2 s) and "plus" (6.9 s) each piece of `3² + 1` brightens as it is read.
- ten (8.00 s): `3² + 1` folds into `10`, with a soft ding. The rack's teeth fade back into a plain baseline and the gear settles into the bottom-right corner, where it stays for the rest of the video.

**S0.2: The term that never finishes**
- A second line, built from nothing but λs, letters and brackets: `(λx. xx)(λx. xx)`.
- The same swap runs: the right half goes into both holes of the left half's body. Out comes exactly the same term. Again, and again: it never finishes.

*Voiceover (recorded, F02, 16.8 s; cues swap 4.88 · same 9.28 · again 12.96):*
> Here's another one, written in the same language, using nothing but functions. {swap} Do the same swap: the right half goes into both holes on the left. {same} And out comes... exactly what you started with. {again} Do it again. And again. It never finishes.

*Animation, slide S0-2 · The term that never finishes*
- From "Here's" (0.0 s) to "functions" (3.8 s) the line builds left to right: two identical halves, the left `λx.` blue with two holes in its body `xx`, the right half its argument.
- swap (4.88 s): on "right" (6.5 s) the right half lifts; on "both" (7.7 s) it becomes two copies that drop into the two holes (the β step; the gear turns a tooth).
- same (9.28 s): the result settles into the line's place. On "exactly" (10.8 s) a faint copy of the starting line, kept above, slides down over it and every character lands on its twin: *the same term*.
- **The device: a hand tally counter**, a small chrome clicker beside the line, reading 1. again (12.96 s): on "again" (13.3 s) the step runs once more, the term unchanged, and the counter clicks to 2; on "again" (14.5 s), 3. On "never" (15.6 s) the clicks run together into a blur while the line stays still.
- On "finishes" (15.9 s) Ω's twin gears (recurring element 5) appear beside the line: two identical gears engraved `λx. xx`, each turning the other, going nowhere.

**S0.3: Three pieces, and a ledger**
- The λ-calculus: one kind of thing, functions, built two ways (abstraction, application) and run by one rule (β).
- Small enough to fit on a card, and powerful enough to compute anything a computer can (the Church–Turing thesis, S9.2).
- The plan: build it, see what it guarantees, and see what goes wrong, because what goes wrong is the reason types exist.

*Voiceover (recorded, F03, 22.2 s; cues pieces 0.00 · gear 6.24 · ledger 13.92):*
> {pieces} This is the lambda calculus: one kind of thing, functions, built two ways... {gear} and run by one rule. It's small enough to fit on a card, and powerful enough to compute anything a computer can. {ledger} Let's build it from scratch, see what it guarantees, and see what goes wrong. Because what goes wrong is the reason types exist.

*Animation, slide S0-3 · Three pieces, and a ledger*
- **The device: a watchmaker's parts tray** (*illustration*), an open tray with four felt-lined wells. pieces (0.00 s): on "lambda" (0.8 s) the words *the λ-calculus* above it. On "functions" (3.8 s) the white variable card lies in the first well; on "two" (5.1 s) a pair of tweezers sets the blue λ card (*abstraction*) and the amber apply card (*application*) into the next two.
- gear (6.24 s): on "rule" (7.4 s) the β gear lifts from its corner into the fourth well and turns once, labelled *β*.
- On "card" (9.7 s) the tray shrinks to the size of an index card with all four parts still in it: *small enough to fit on a card*. On "anything" (11.8 s) a caption: *powerful enough to compute anything a computer can*.
- ledger (13.92 s): the tray slides left and the Ledger (recurring element 4) opens on the right: *what we gained* in green, *what went wrong* in red, a "?" in each. On "guarantees" (15.9 s) the green "?" pulses; on "wrong" (17.8 s) the red one. On "types" (21.0 s) a small tag hangs under the red column: *the reason types exist*.

---

## S1. What a function is made of (~1.8 min) *[§1.1–1.2]*

**S1.1: From expression to function**
- `x² + 1` tells you how to get an output from an input: set x to 3, out comes 10.
- Put `λx.` in front: `λx. x² + 1`, *the function mapping x to x² + 1*. The λ says x is not a particular value but a placeholder for whatever comes in.
- So `x²` on its own is a number (the square of some fixed but unknown x), while `λx. x²` is a function.

*Voiceover (recorded, F04, 28.8 s; cues dial 5.68 · lambda 8.80 · cards 22.24):*
> An expression like x squared plus one tells you how to get an output from an input. {dial} Set x to three, and out comes ten. {lambda} Put a lambda x in front, and it becomes the function itself: the function mapping x to x squared plus one. The lambda says x isn't a particular value. It's a placeholder for whatever comes in. {cards} So x squared, on its own, is a number. Lambda x, x squared, is a function.

*Animation, slide S1-1 · From expression to function*
- `x² + 1` alone, in paper grey. dial (5.68 s): a knurled thumbwheel (*illustration*) sits on the `x`; on "three" (6.4 s) it rolls to 3, and on "ten" (7.8 s) a readout beside the expression shows 10.
- lambda (8.80 s): the thumbwheel slides away and on "lambda" (9.1 s) a blue `λx.` slides in front. On "mapping" (13.4 s) the subtitle: *the function mapping x to x² + 1*. On "placeholder" (20.1 s) the `x` in the body empties into a blue-outlined hole.
- cards (22.24 s): two cards side by side. On "number" (24.6 s) the left one shows `x²` printed flat on a paper slip: *a number: the square of some fixed x*.
- **`bevel-alpha`, the video's only one.** On "Lambda" (25.6 s) the right card's `λx. x²` rises off the page: its edges and letters bevel into a solid, lit, machined part with an opening where x goes. It is fully raised by "function" (28.0 s) and holds to the end: *a function: a thing you hand an input*. The flat number beside it never rises.

**S1.2: Two ways to build, one way to compute**
- **Abstraction:** from a term M and a variable x, build `λx. M`. **Application:** from terms M and N, build `MN`.
- **β-reduction:** `(λx. M)N →β M[x := N]`, *M with N in place of x*.
- Three examples, one at a time:
  ```
  (λy. 5)(3)                 →β  5                          a constant function
  (λx. x)(λy. y)             →β  λy. y                      a function as an input
  (λx. sin x − cos x)(3 + 5) →β  sin(3 + 5) − cos(3 + 5)    ordinary maths inside
  ```

*Voiceover (recorded, F05, 26.7 s; cues app 7.20 · beta 10.80 · examples 19.80):*
> That gives us two ways to build things. Abstraction: from an expression and a variable, make a function. {app} Application: put a function next to an argument. {beta} And one way to compute, called beta-reduction: a function applied to an argument becomes its body, with the argument in place of the variable. {examples} A function can ignore its input, it can take another function as its input, and ordinary maths still works inside.

*Animation, slide S1-2 · Two ways to build, one way to compute*
- **The device: a shadow board** (*illustration*), a pegboard with three painted tool outlines and room for nothing else. On "two" (0.8 s) two of the outlines brighten. On "Abstraction" (2.7 s) a blue tool hangs into the first, with its card: *from a term M and a variable x, build λx. M*.
- app (7.20 s): an amber tool hangs into the second: *from terms M and N, build MN*. On "next" (9.2 s) an `M` and an `N` slide up against each other on the card.
- beta (10.80 s): on "compute" (11.8 s) the third outline, gear-shaped, receives the β gear: `(λx. M)N →β M[x := N]`. On "body" (16.6 s) the `M` brightens; on "argument" (17.7 s) the `N` slides into the place of `x`, and the subtitle reads *M with N in place of x*.
- examples (19.80 s): three lines build under the board, each with one tick of the gear: on "ignore" (20.7 s) the constant function; on "another" (22.5 s) the function as an input; on "ordinary" (24.6 s) the `sin x − cos x` line, its paper-grey maths carried along unchanged.

**S1.3: "Application" doesn't run anything**
- `(λx. √x)(7)`: the call has been built. Nothing has happened yet.
- "Application" here only means writing a function next to its argument; that builds a new expression.
- The answer, `√7`, appears only when we reduce: it comes from β-reduction.

*Voiceover (recorded, F06, 17.3 s; cues word 5.04 · turn 13.36):*
> Careful with one word. Here, a function is applied to seven. {word} But applying, in this sense, just means writing a function next to its argument. That builds a new expression, and nothing has happened yet. {turn} The answer, root seven, only appears when we reduce.

*Animation, slide S1-3 · "Application" doesn't run anything*
- On "seven" (4.1 s) the `7` slides up next to `(λx. √x)`: the call `(λx. √x)(7)` is built. The β gear hangs above it on a short shaft.
- word (5.04 s): on "applying" (5.2 s) a caption: *application: writing a function next to its argument*. **The device: a clutch.** A small lever beside the gear is pulled out: the shaft spins, the gear on it is disengaged and stands still. On "nothing" (11.8 s) the caption under it: *built, not run*.
- turn (13.36 s): the lever drops in with a click, the gear engages and turns one tooth (the β step), and on "root" (14.2 s) `√7` appears.
- On "reduce" (16.4 s): *the answer comes from β-reduction*. The lever stays in.

**S1.4: One argument at a time**
- `λ(x, y). x² + y` takes a pair. Take one argument at a time instead: `λx. (λy. x² + y)`, a function that takes x and returns a function that takes y.
- Give it 3, then 5: two β steps later, `3² + 5`.
  ```
  (λx. (λy. x² + y))(3)(5)  →β  (λy. 3² + y)(5)  →β  3² + 5
  ```
- Give it only 3: `λy. 3² + y`, a perfectly good function, still waiting for y.
- This is called **currying**, after Haskell Curry; Schönfinkel had the idea first (1924).

*Voiceover (recorded, F07, 27.2 s; cues curry 4.16 · both 11.12 · one 17.28):*
> What about a function of two arguments, one that takes a pair? {curry} Take one argument at a time instead. The function takes x, and returns a function that takes y. {both} Give it three, and then five, and two reductions later you get three squared plus five. {one} Give it only three, and you get a function still waiting for y. This trick is called currying, after Haskell Curry, though Schönfinkel had the idea first.

*Animation, slide S1-4 · One argument at a time*
- On "pair" (3.1 s) `λ(x, y). x² + y` is drawn as a small machine (*illustration*) with one wide hopper marked *(x, y)*.
- **The device: one hopper becomes two in series.** curry (4.16 s): on "one" (4.5 s) the wide hopper splits in two. On "x" (7.9 s) the machine keeps only the first, marked *x*; on "returns" (8.6 s) its output chute delivers not a value but a second, smaller machine with its own hopper marked *y*. The term above morphs to `λx. (λy. x² + y)`.
- both (11.12 s): on "three" (11.4 s) a 3 drops into the first hopper (gear tick) and out comes the second machine, `λy. 3² + y`; on "five" (12.5 s) a 5 drops into its hopper (gear tick); on "later" (14.4 s) `3² + 5` slides out.
- one (17.28 s): the first machine again. On "three" (17.8 s) a 3 drops in and the second machine comes out with its *y* hopper open and empty; on "waiting" (19.8 s) the hopper's rim blinks softly. The term: `λy. 3² + y`.
- On "currying" (22.5 s) the caption *currying*; on "Curry" (24.2 s) *after Haskell Curry*; on "Schönfinkel" (25.2 s) *Schönfinkel had the idea first, 1924*.

**S1.5: A loose end**
- Nothing in the rules stops us writing `xx`: x applied to itself. Or `y(λu. u)`.
- For now, `xx` is treated like any other term. But it is parked, to be remembered.

*Voiceover (recorded, F08, 9.3 s; cues pin 4.72):*
> Notice that nothing stops us writing x, applied to itself. {pin} For now, we'll treat it like any other expression. [thoughtful] But remember it.

*Animation, slide S1-5 · A loose end*
- On "writing" (2.0 s) `xx` is written; on "itself" (3.6 s) a thin arrow loops from the second x back to the first. Beside it, `y(λu. u)`, another legal oddity.
- pin (4.72 s): on "treat" (5.6 s) `xx` slides into a row of ordinary terms (`x`, `y(λu. u)`, `λx. x`) and sits there, no different from them.
- **The device: a red hang tag.** On "remember" (8.2 s) a red cardboard tag on a string is tied to `xx`, printed *parked*, and a small copy hangs in the Ledger's red column, shown as an inset in the bottom-left.

---

## S2. Stripping it down: λ-terms (~1.7 min) *[§1.3]*

**S2.1: Throw away the numbers**
- To study functions in their purest form, the λ-calculus throws away numbers, arithmetic, everything except functions themselves.
- What is left: variables, the two ways to build (abstraction, application), and the one rule (β).

*Voiceover (recorded, F09, 13.8 s; cues fall 5.04 · remain 8.96):*
> To study functions in their purest form, the lambda calculus throws away numbers, {fall} arithmetic, everything except functions themselves. {remain} What's left is variables, the two ways to build, and the one rule.

*Animation, slide S2-1 · Throw away the numbers*
- A heap of familiar maths in paper grey, `x² + 1`, `sin`, `+`, `3`, `√7`, `×`, `10`, with the white variable card, the blue λ card, the amber apply card and the gear among them. On "numbers" (4.3 s) the numbers dim to a dull mid-grey.
- fall (5.04 s): on "arithmetic" (5.0 s) the operators and `sin` dim too.
- **`contrast`, the video's only one.** On "everything" (6.0 s) the contrast rises steeply over about two seconds: every dull mid-grey is crushed into the black ground and disappears, while the bright white, blue and amber pieces stay sharp. On "functions" (7.2 s) the caption: *everything except functions themselves*. The contrast is back to normal by "What's" (9.0 s).
- remain (8.96 s): what is left lines up in a row: on "variables" (10.0 s) the variable card, on "two" (11.3 s) the λ and apply cards, on "rule" (13.2 s) the gear.

**S2.2: The grammar**
- The whole language, as three rules: *a variable is a term*; *if M and N are terms, (MN) is a term*; *if u is a variable and M a term, (λu. M) is a term*. And nothing else is a term.
- As one line of abstract syntax: `Λ = V | (ΛΛ) | (λV. Λ)`.
- Every term is built by one of the three steps, and the last step says what kind it is: `x`; `(xz)`; `(λx. (xz))`; `((λx. x)(λx. x))`.

*Voiceover (recorded, F10, 23.1 s; cues cards 4.64 · stamp 12.48 · grammar 14.48 · examples 17.20):*
> Here is the entire language. A variable is a term. {cards} Two terms side by side make a term. And lambda, a variable, dot, a term, makes a term. {stamp} Nothing else is a term. {grammar} Written as a grammar, it's one line. {examples} Every term is built by one of those three steps, and the last step tells you what kind of term it is.

*Animation, slide S2-2 · The grammar*
- **The device: a three-station tool turret** (*illustration*), like a turret lathe's, with exactly three tool stations round its hub. On "variable" (2.5 s) the turret shows station 1: *a variable is a term*, with an `x`.
- cards (4.64 s): on "Two" (4.6 s) the turret indexes a third of a turn to station 2: *if M and N are terms, (MN) is a term*; on "lambda" (7.9 s) to station 3: *if u is a variable and M a term, (λu. M) is a term*.
- stamp (12.48 s): on "Nothing" (12.5 s) a locking pin drops into the hub: there is no fourth station, *and nothing else*.
- grammar (14.48 s): on "grammar" (15.0 s) the three stations' labels slide out into one line, `Λ = V | (ΛΛ) | (λV. Λ)`.
- examples (17.2 s): on "Every" (17.2 s) four terms drop in, each under the station that made its last step; on "last" (20.4 s) the turret turns briefly to each in turn: `x` (station 1), `(xz)` and `((λx. x)(λx. x))` (station 2), `(λx. (xz))` (station 3).

**S2.3: Meet the λ-calculus**
- Invented by Alonzo Church in the 1930s, as a foundation for mathematics and to pin down exactly which functions can be computed.
- Why the letter λ? Nobody is quite sure.

*Voiceover (recorded, F11, 14.0 s; cues note 10.32):*
> The lambda calculus was invented by Alonzo Church in the nineteen-thirties, as a foundation for mathematics, and to pin down exactly which functions can be computed. {note} Why the letter lambda? Even the historians aren't sure.

*Animation, slide S2-3 · Meet the λ-calculus*
- **The device: a maker's plate** (*illustration*), a small brass plate riveted on, as on a machine. On "Church" (2.6 s) its first line: *made by Alonzo Church*; on "nineteen-thirties" (3.2 s) *1930s*; on "foundation" (4.7 s) *for: a foundation for mathematics*; on "computed" (9.0 s) *and: which functions can be computed*.
- note (10.32 s): on "letter" (10.6 s) a large blue λ lifts off the plate.
- **`fractal-noise`, the video's only one.** On "lambda" (11.0 s) a slow fog of fractal noise begins to drift round the λ, and on "historians" (12.6 s) it thickens until the λ is half lost in it: *why λ? origin unclear*. It drifts on to the scene's end, about three seconds in all.

**S2.4: Terms are trees**
- Every term has a tree: application nodes (`a`) have two children, λ nodes have one, variables are leaves. `y(λx. (xz))` gives `a` → `y`, `λx` → `a` → `x`, `z`.
- The subterms are exactly the subtrees: six of them, counting the term itself (`y(λx. (xz))`, `y`, `λx. (xz)`, `xz`, `x`, `z`).
- The `x` written inside the `λx` node is a label, not a subterm.
- A second tree, the hero term `(λx. (λy. yx)z)v`, which the video keeps coming back to.

*Voiceover (recorded, F12, 23.5 s; cues sub 9.60 · label 14.40 · hero 20.40):*
> Every term has a shape, and it's a tree. Application nodes have two children, lambda nodes have one, and the variables are leaves. {sub} The pieces of a term, its subterms, are exactly the subtrees. {label} One catch: the x written inside a lambda node is a label, not a subterm. {hero} And here's a second tree, which we'll keep coming back to.

*Animation, slide S2-4 · Terms are trees*
- On "tree" (2.3 s) `y(λx. (xz))` unfolds downward into its tree (recurring element 3). On "Application" (3.3 s) the amber `a` nodes pulse with their two children; on "lambda" (5.7 s) the blue `λx` node with its one; on "leaves" (8.6 s) the leaves `y`, `x`, `z`.
- **The device: an exploded view**, as in an engineering drawing. sub (9.60 s): on "subterms" (11.4 s) the six subtrees separate outward along dashed leader lines, each labelled with its term; on "subtrees" (13.1 s) they slide back together into one tree.
- label (14.40 s): on "label" (18.1 s) the `x` inside the `λx` node is drawn as an engraved label on the node; on "not" (18.8 s) a dashed outline round it tries to lift out with the rest, and stays put.
- hero (20.40 s): on "second" (21.0 s) the hero term `(λx. (λy. yx)z)v` builds its own tree on the right; on "back" (22.8 s) it gets a small pennant: *hero term*. It stays on screen into S3.

**S2.5: Fewer parentheses, and a trap**
- Four shortcuts, each removing brackets from one fully bracketed term:
  ```
  ((λx. (λy. (λz. (z((xy)z)))))(λu. u))
  1. drop the outer brackets:          (λx. (λy. (λz. (z((xy)z)))))(λu. u)
  2. application groups to the left:   (λx. (λy. (λz. (z(xyz)))))(λu. u)
  3. application binds tighter than λ: (λx. λy. λz. z(xyz))(λu. u)
  4. nested λs merge:                  (λxyz. z(xyz))(λu. u)
  ```
- The trap: `λy. y(xy)` means `λy. (y(xy))`, one function, not `(λy. y)(xy)`. When in doubt, draw the tree.

*Voiceover (recorded, F13, 27.0 s; cues r12 4.80 · r34 8.80 · trap 13.76):*
> Fully bracketed terms are hard to read, so there are four shortcuts. {r12} Drop the outer brackets, and let application group to the left. {r34} Application binds tighter than lambda, and nested lambdas merge into one. {trap} These save ink, but they're treacherous. Lambda y, y applied to x y, is all one function... not lambda y, y, applied to something. When in doubt, draw the tree.

*Animation, slide S2-5 · Fewer parentheses, and a trap*
- **The device: brackets as clamps.** The fully bracketed term, with each bracket pair drawn as a small C-clamp (*illustration*) gripping its part. On "four" (3.2 s) four rule slots appear beside it.
- r12 (4.80 s): on "Drop" (4.8 s) the outer clamp unscrews and lifts away (rule 1); on "left" (7.8 s) the clamp round `(xy)` lifts away, leaving `xyz` (rule 2).
- r34 (8.80 s): on "tighter" (9.9 s) the clamps round the λ bodies lift away (rule 3); on "merge" (12.3 s) `λx. λy. λz.` slide together into `λxyz.` (rule 4): `(λxyz. z(xyz))(λu. u)`.
- **`noise-displacement`, the video's only one.** trap (13.76 s): the line `λy. y(xy)` stands alone with no clamps. On "treacherous" (15.5 s) it starts to wobble under noise displacement, its letters swimming as if they could regroup either way, with faint ghost brackets flickering in two places. On "all" (20.1 s) the correct tree, `λy. (y(xy))`, draws under it and the wobble stops dead: ✓ *one function*.
- On "not" (21.7 s) the tempting tree, `(λy. y)(xy)`, appears beside it with a small ✗. On "draw" (26.2 s) the correct tree's outline brightens: *when in doubt, draw the tree*.

---

## S3. Free and bound (~1.2 min) *[§1.4]*

**S3.1: Same letter, different jobs**
- In `x(λx. xy)` the letter x plays three roles: the first x is **free** (nothing binds it); the x right after λ is **binding**; the x inside is **bound**, tied to that λ. And y is free.
- From now on every binder gets its own colour and a wire to every variable it binds; free variables dangle.

*Voiceover (recorded, F14, 25.2 s; cues tags 5.12 · wires 17.12):*
> Look at this term. The same letter, x, plays three different roles. {tags} The first x is free: nothing binds it. The x right after the lambda is binding. The x inside is bound, tied to that lambda. And y is free. {wires} From now on, every binder gets its own colour, and a wire to every variable it binds. Free variables are left dangling.

*Animation, slide S3-1 · Same letter, different jobs*
- `x(λx. xy)`, large, no wires. On "three" (3.4 s) the three x's flash together.
- tags (5.12 s): small labels drop under each occurrence as it is named: on "first" (5.3 s) *free*; on "binding" (10.3 s) *binding*; on "bound" (12.9 s) *bound*; on "y" (15.5 s) *free*.
- **The device: a turnbuckle.** On "tied" (13.6 s) a thin wire runs from the bound x up to its λ, and a tiny turnbuckle (*illustration*) in the middle of it twists until the wire is taut: *tied to that λ*. Then the turnbuckle fades, leaving the wire: the first binding wire (recurring element 2).
- wires (17.12 s): on "colour" (19.6 s) the binder and its wire take the first wire hue, cyan. On "dangling" (24.4 s) the free x and the y each get a short grey wire that hangs slack off the top.

**S3.2: The root-path test**
- On the tree, from a variable, walk up toward the root. Pass a λ with the same name: bound. Reach the root without one: free.
- In the hero term, x and y are bound; z and v are free: `FV = {z, v}`.

*Voiceover (recorded, F15, 18.3 s; cues walk 2.72 · free 10.00):*
> On a tree, there's a simple test. {walk} From a variable, walk up toward the root. If you pass a lambda with the same name, the variable is bound. {free} If you reach the root without one, it's free. In our hero term, x and y are bound, and z and v are free.

*Animation, slide S3-2 · The root-path test*
- The hero term's tree from S2-4, centred.
- **The device: a bead and a latch.** walk (2.72 s): each leaf is a small bead on its root path, a thin rod up to the root. On "walk" (3.9 s) the `x` bead slides up; each λ node has a spring latch shaped to its own letter. On "same" (7.3 s) the `λx` latch snaps shut on the `x` bead; on "bound" (9.0 s) the bead takes `λx`'s wire hue.
- free (10.00 s): on "reach" (10.4 s) the `z` bead slides up past `λy` (the latch does not fit), past `λx`, to the root and off the top; on "free" (12.1 s) it hangs from a grey dangling wire.
- On "x" (14.6 s) and "y" (15.0 s) those two beads are latched; on "z" (16.4 s) and "v" (17.0 s) those two dangle. On "free" (17.8 s): `FV = {z, v}`.

**S3.3: Computing the free variables**
- Three rules, by the shape of the term:
  ```
  FV(x)      = {x}
  FV(MN)     = FV(M) ∪ FV(N)
  FV(λx. M)  = FV(M) \ {x}
  ```
- Worked on `λx. xy`: `FV(xy) \ {x} = ({x} ∪ {y}) \ {x} = {y}`.

*Voiceover (recorded, F16, 16.4 s; cues worked 12.64):*
> The same idea, as three rules. A variable is free in itself. The free variables of an application are those of both sides. And a lambda removes its own variable. {worked} For lambda x, x y, that leaves just y.

*Animation, slide S3-3 · Computing the free variables*
- On "rules" (1.7 s) three empty rule rows. On "itself" (4.6 s) row 1: `FV(x) = {x}`, a variable token in its own set.
- On "both" (8.3 s) row 2: two small sets slide together and merge, `FV(M) ∪ FV(N)`.
- **The device: a horseshoe magnet.** On "removes" (10.5 s) row 3: the `λx` binder turns into a small horseshoe magnet (*illustration*) that lifts the `x` token out of the set below it: `FV(M) \ {x}`.
- worked (12.64 s): on "lambda" (12.8 s) `FV(λx. xy)`; on "y" (14.2 s) `{x} ∪ {y}` builds; on "leaves" (15.0 s) the magnet lifts out the `x`; on "y" (15.8 s) `{y}` remains, its token grey: free.

**S3.4: Closed terms**
- A term with no free variables, no dangling wires, is **closed**; closed terms are also called **combinators**.
- `λxyz. xxy` and `λxy. xxy` are closed. `λx. xxy` is not: its y hangs loose.

*Voiceover (recorded, F17, 13.6 s; cues closed 5.56):*
> A term with no free variables, no dangling wires, is called closed. {closed} Closed terms are also called combinators. These two are closed. This one isn't: its y is hanging loose.

*Animation, slide S3-4 · Closed terms*
- Three terms with their wires. On "dangling" (2.5 s) the grey dangling wire on the third term's `y` flickers; on "closed" (4.2 s) the word *closed*.
- closed (5.56 s): on "combinators" (7.1 s) the word *combinator* under it.
- **The device: a cable tie.** On "These" (8.6 s) a cable tie (*illustration*) loops round each of the first two terms and zips tight: every wire is inside the loop. On "This" (10.5 s) a tie loops round the third and cannot close, because the `y` wire sticks out through the gap; on "loose" (12.9 s) the loose wire sways.

---

## S4. Renaming: α-conversion (~1.5 min) *[§1.5, §1.7]*

**S4.1: Names don't matter**
- The name of an input is a temporary label: `λx. x²` and `λu. u²` are the same function. Their wires are identical.
- So a binder may be renamed together with every variable on its wire: **α-conversion**. `λx. M =α λy. M^{x→y}`; for example `λx. x(λz. xy) =α λu. u(λz. uy)`.

*Voiceover (recorded, F18, 15.7 s; cues rule 9.20):*
> The name of an input is just a temporary label. Lambda x, x squared, and lambda u, u squared, are the same function. {rule} So we may rename a binder, together with every variable on its wire. That's called alpha-conversion.

*Animation, slide S4-1 · Names don't matter*
- On "Lambda" (3.4 s) `λx. x²` with its cyan wire; on "u" (6.2 s) `λu. u²` beside it. On "same" (7.9 s) the two wires lift off their terms and slide on top of each other: an exact fit.
- **The device: a label maker.** rule (9.20 s): `λx. x(λz. xy)` with its wires. On "rename" (9.8 s) a hand-held label maker (*illustration*) prints a short strip with the letter `u`.
- On "together" (11.0 s) the strip is cut into three pieces that land at the same instant on the binder and on both x's of its wire: `λu. u(λz. uy)`. The `λz` and the dangling `y` are untouched.
- On "alpha-conversion" (14.4 s) the rule appears: `λx. M =α λy. M^{x→y}`, *rename a binder and its whole wire*.

**S4.2: Two ways renaming goes wrong**
- Condition 1: the new name must not already be free inside. `λx. y` renamed to `λy. y`: the loose y is captured. *Every input gives y* has become *every input gives itself*: a constant function has become the identity.
- Condition 2: the new name must not be a binder inside. `λx. λy. x` renamed to `λy. λy. y`: the inner λy grabs the renamed variable. *Return the first input* has become *return the second*.
- Renaming must never change which binder a variable belongs to.

*Voiceover (recorded, F19, 33.2 s; cues fail1 6.56 · cond2 15.20 · fail2 18.88):*
> But renaming has two conditions. First, the new name mustn't already be free inside. {fail1} Rename x to y in lambda x, y... and the loose y gets captured. A constant function has become the identity. {cond2} Second, the new name mustn't be a binder inside. {fail2} Rename x to y in lambda x, lambda y, x... and the inner lambda grabs it. "Return the first input" has become "return the second". Renaming must never change which binder a variable belongs to.

*Animation, slide S4-2 · Two ways renaming goes wrong*
- On "free" (5.1 s) the first condition card: *the new name must not be free inside*.
- **The device: a winch.** fail1 (6.56 s): `λx. y`, its `y` dangling on a grey wire. On "Rename" (6.6 s) the binder relabels to `λy` and becomes a small winch drum (*illustration*); on "captured" (11.3 s) it reels the loose y wire in, with a red spark, and the wire takes the binder's hue: `λy. y`. On "constant" (12.3 s) a behaviour strip, *every input ↦ y*, and on "identity" (13.9 s) it rewrites as *every input ↦ itself*.
- cond2 (15.20 s): on "binder" (17.4 s) the second condition card: *the new name must not be a binder inside*.
- fail2 (18.88 s): `λx. λy. x`, its x wired to the outer binder. On "Rename" (18.9 s) the outer binder and the x relabel to y; on "inner" (23.4 s) the inner `λy` becomes the winch and reels the renamed wire in instead, red spark: `λy. λy. y`. On "first" (25.8 s) the strip *return the first input*, and on "second" (28.2 s) *return the second*.
- On "never" (30.1 s) both bad results dim behind a single line: *renaming must never change which binder a variable belongs to*.

**S4.3: Pause and try**
- Which of these mean the same as `λx. x(λx. x)`? (a) `λy. y(λx. x)`, (b) `λy. y(λx. y)`, (c) `λy. y(λy. x)`.
- Only (a). In (b) the inner function returns the outer input. In (c) the last x isn't bound by anything.

*Voiceover (recorded, F20, 18.3 s; cues reveal 9.28):*
> Try one. Which of these mean the same as lambda x, x applied to lambda x, x? Pause, if you like. {reveal} Only the first. In the second, the inner function returns the outer input. And in the third, the last x isn't bound by anything.

*Animation, slide S4-3 · Pause and try*
- On "Which" (1.1 s) `λx. x(λx. x)` appears with its two wires (cyan to the outer binder, pink to the inner). On "lambda" (5.2 s) the three options appear in a row, **without wires**, so the screen gives nothing away. On "Pause" (7.3 s) a small caption: *pause, if you like*.
- **The device: a key and three locks.** reveal (9.28 s): the original's wire pattern is cut into the bit of a key (*illustration*), one notch per wire; each option is drawn as a lock whose pins are its own wires, which now appear. On "Only" (9.3 s) the key slides into lock (a) and turns.
- On "second" (11.0 s) the key enters lock (b) and jams: the inner `y`'s wire runs to the outer `λy`, a pin in the wrong place, which glows red. On "outer" (13.4 s) the caption *returns the outer input*.
- On "third" (15.0 s) the key enters lock (c) and jams: the last `x` has no wire at all, a missing pin, and its grey wire dangles. On "bound" (17.0 s) *bound by nothing*.

**S4.4: Working modulo α**
- Since renaming changes nothing, `λx. λy. x`, `λu. λv. u`, `λa. λb. a`, `λp. λq. p` are really one term. We treat them as one and work **modulo α**. α-equivalence is an equivalence relation and works inside subterms.
- **The Barendregt convention:** every binder gets its own name, different from every free variable. So `(λxy. xz)(λxz. z)` is written `(λxy. xz)(λuv. v)`. From here on, clashes simply can't happen.

*Voiceover (recorded, F21, 22.2 s; cues one 4.56 · conv 8.96):*
> Since renaming changes nothing, all of these are really one term. {one} We treat them as one and the same, and say we work modulo alpha. {conv} And we choose names to make life easy: every binder gets its own name, different from every free variable. This is called the Barendregt convention, and from here on, it means clashes simply can't happen.

*Animation, slide S4-4 · Working modulo α*
- On "these" (2.6 s) the four variants in a row, each with identical wires; on "one" (3.3 s) they slide into a single stack, wires coinciding.
- **The device: a bench file.** one (4.56 s): on "modulo" (7.4 s) a flat file (*illustration*) strokes across the stack's letters and files the names away to blank circles, leaving one shape of wires: *one term, modulo α*.
- conv (8.96 s): on "every" (11.7 s) a rule card: *every binder gets its own name, different from every free variable*. Below it `(λxy. xz)(λxz. z)`; on "different" (13.8 s) the clashes flash: the second term's `λx` (another binder's name) and `λz` (the name of the free z).
- On "Barendregt" (17.0 s) the caption *the Barendregt convention*, and the second term relabels to `(λuv. v)`. On "clashes" (20.2 s) the flashes go out.

---

## S5. Substitution, done properly (~1.3 min) *[§1.6]*

**S5.1: Four clauses**
- Substitution, `M[x := N]`, puts N in place of x, by the shape of the term:
  ```
  x[x := N]        ≡ N
  y[x := N]        ≡ y                          if x ≢ y
  (PQ)[x := N]     ≡ (P[x := N])(Q[x := N])
  (λy. P)[x := N]  ≡ λz. (P^{y→z}[x := N])      z fresh: not free in N
  ```
- On a λ you go inside, but if the λ's variable occurs free in N, rename it first.
- The square-bracket notation is not itself a term. It is an instruction, carried out until it disappears.

*Voiceover (recorded, F22, 29.3 s; cues p2 9.44 · p3 12.24 · p4 15.76 · note 22.68):*
> Beta-reduction needs substitution: putting N in place of x. Here it is, precisely. On x itself, you get N. {p2} On any other variable, nothing happens. {p3} On an application, substitute on both sides. {p4} And on a lambda, you go inside... but if the lambda's variable occurs free in N, rename it first. {note} The square-bracket notation isn't itself a term. It's an instruction, carried out until it disappears.

*Animation, slide S5-1 · Four clauses*
- **The device: a pick-and-place gantry.** On "precisely" (5.9 s) the instruction `[x := N]` is drawn as a gantry head (*illustration*) riding a rail above a small tree, holding N's subtree in its gripper.
- On "itself" (7.6 s) clause 1: the head lowers onto an `x` leaf, and on "N" (8.6 s) sets N's whole subtree in its place.
- p2 (9.44 s): clause 2: the head lowers over a `y` leaf; on "nothing" (10.9 s) it lifts away, the leaf unchanged.
- p3 (12.24 s): clause 3: over an `a` node, on "both" (14.5 s) the head splits into two heads that go down both branches.
- p4 (15.76 s): clause 4: on "inside" (17.2 s) the head reaches a `λy` node; on "free" (20.0 s) a `y` inside the carried N glows grey, a clash; on "first" (21.8 s) the node relabels to `λz` with its wire before the head passes through.
- note (22.68 s): on "square-bracket" (22.8 s) the head is labelled with its notation; on "disappears" (28.3 s) the last head sets down its subtree and the rail and the `[x := N]` label evaporate: *an instruction, not a term*.

**S5.2: Capture**
- `(λy. yx)[x := xy]`: the y in `xy` is free.
- Done naively, the result is `λy. y(xy)`: the y put in is captured by the λy. It was free, and now it is bound; that changes the meaning.
- The fix: rename the binder first, to z: `λz. zx`. Then substitute: `λz. z(xy)`. The y stays free.

*Voiceover (recorded, F23, 24.8 s; cues naive 7.52 · rename 16.48 · graft 20.20):*
> Here's why that last rule matters. Substitute x y for x, in lambda y, y x. {naive} Do it naively, and the y you put in gets captured by the lambda y. It was free, and now it's bound. That changes the meaning. {rename} The fix: rename the binder first, to z. {graft} Then substitute. Now the y stays free, exactly as it should.

*Animation, slide S5-2 · Capture*
- On "Substitute" (2.6 s) `[x := xy]` waits in S5-1's gantry head (callback) above `λy. yx`; on "x" (3.3 s) the carried `xy` shows its `y` with a grey dangling wire.
- naive (7.52 s): on "naively" (7.9 s) the head sets `xy` in place of `x`. On "captured" (10.3 s) the dangling y wire is pulled onto the `λy` above it and turns that binder's hue, with a red spark. On "free" (12.5 s) the label under the y reads *free*, and on "bound" (13.8 s) it flips to *bound*. On "meaning" (15.6 s) a small ✗ beside `λy. y(xy)`.
- **The device: a safety interlock.** rename (16.48 s): the scene steps back to before the graft, and on "fix" (16.8 s) a yellow-and-black guard (*illustration*) swings down over the `λy`: the head cannot pass. On "z" (19.4 s) the binder and its wire relabel to `z`, `λz. zx`, and the guard lifts.
- graft (20.20 s): on "substitute" (20.5 s) the head sets `xy` in place; on "free" (22.8 s) the y's grey wire still dangles: `λz. z(xy)`, with a small ✓ on "should" (24.4 s).

**S5.3: Order matters**
- `x[x := y][y := x] ≡ x`, but `x[y := x][x := y] ≡ y`.
- The safe way to swap two substitutions: also substitute into N, and make sure L has no free x:
  ```
  M[x := N][y := L]  ≡  M[y := L][x := N[y := L]]      if x ≢ y and x ∉ FV(L)
  ```
- The proof is left out: "not hard, but rather boring".

*Voiceover (recorded, F24, 23.4 s; cues belt2 8.48 · lemma 11.36 · boring 18.24):*
> Doing two substitutions in a row? Order matters. Put y for x, then x for y, and you get x back. {belt2} Do them the other way round, and you get y. {lemma} There is a safe way to swap them: also substitute into N, and make sure L has no free x. {boring} The book skips the proof. Not hard, it says... but rather boring.

*Animation, slide S5-3 · Order matters*
- **The device: two wrenches that each fit one letter.** On "Order" (2.6 s) two wrenches (*illustration*) labelled `[x := y]` and `[y := x]`, and a single nut stamped `x`. Each wrench grips only a nut with its own letter.
- On "Put" (4.1 s) the `[x := y]` wrench grips the nut and turns it: it now reads `y`. On "then" (5.5 s) the `[y := x]` wrench grips it and turns it back; on "back" (7.7 s) `x`.
- belt2 (8.48 s): a fresh `x` nut. On "other" (9.0 s) the `[y := x]` wrench goes first, finds no y, and slides off without gripping; then the `[x := y]` wrench turns the nut, and on "y" (10.4 s) it reads `y`.
- lemma (11.36 s): the safe-swap line builds. On "also" (13.6 s) the `[y := L]` inside `N[y := L]` brightens; on "L" (16.0 s) the side condition `x ∉ FV(L)` lights.
- boring (18.24 s): on "proof" (19.1 s) a small caption: *proof left out: "not hard, but rather boring"*.

---

## S6. β-reduction: computing (~1.3 min) *[§1.8]*

**S6.1: One step**
- Wherever a λ meets an argument there is a **redex**, a reducible expression: `(λx. M)N →β M[x := N]`. What it becomes is the **contractum**.
- Reduce it: strip off the λ, and drop the argument into every hole its variable left. If x appears twice, there are two copies: `(λx. x(xy))N →β N(Ny)`.
- **Compatibility:** a redex can sit anywhere, deep inside a bigger term: `λz. ((λx. x)(λy. y)) →β λz. λy. y`.

*Voiceover (recorded, F25, 20.6 s; cues surgery 7.52 · copies 13.36 · inside 16.40):*
> Now, computing. Wherever a lambda meets an argument, there's a redex: a reducible expression. {surgery} Reduce it: strip off the lambda, and drop the argument into every hole its variable left. {copies} If x appears twice, you get two copies. {inside} And a redex can sit anywhere, even deep inside a bigger term.

*Animation, slide S6-1 · One step*
- `(λx. x(xy))N` as a term and a tree. On "lambda" (2.6 s) the `λx` node brightens; on "argument" (3.5 s) N does; on "redex" (4.6 s) the whole redex glows amber, labelled *redex: a reducible expression*.
- **The device: side cutters.** surgery (7.52 s): on "strip" (8.6 s) a pair of side cutters (*illustration*) snips out the root `a` node and the `λx` node; on "drop" (10.0 s) the β step runs on the tree, N dropping into each hole the x left (gear tick). On "left" (12.5 s) the result, `N(Ny)`, is labelled *contractum*.
- copies (13.36 s): on "twice" (14.2 s) the two holes flash; on "two" (15.2 s) the two copies of N do.
- inside (16.40 s): `λz. ((λx. x)(λy. y))`. On "anywhere" (17.6 s) a stud finder (*illustration*) slides along the term; on "deep" (18.9 s) it beeps over the inner redex, which glows amber. On "term" (20.0 s) that redex reduces in place (gear tick): `λz. λy. y`.

**S6.2: Two redexes, one destination**
- The hero term `(λx. (λy. yx)z)v` has two redexes: the whole term, and the inner `(λy. yx)z`.
- Outside first: `(λy. yv)z`. Inside first: `(λx. zx)v`. Different results.
- One more step on each, and they meet again: `zv`. (Hold that thought: S7.3.)
  ```
  (λx. (λy. yx)z)v  →β  (λy. yv)z  →β  zv
  (λx. (λy. yx)z)v  →β  (λx. zx)v  →β  zv
  ```

*Voiceover (recorded, F26, 20.9 s; cues r1 2.72 · r2 8.08 · meet 15.12):*
> Our hero term has two redexes. {r1} Reduce the outside one, and you get lambda y, y v, applied to z. {r2} Reduce the inside one instead, and you get lambda x, z x, applied to v. Different results. {meet} But take one more step on each, and they meet again: z v. Hold that thought.

*Animation, slide S6-2 · Two redexes, one destination*
- **The device: a clock face** (*illustration*): the hero term sits at twelve o'clock on a large plain dial with two hands. On "two" (1.4 s) both of its redexes glow amber.
- r1 (2.72 s): on "outside" (3.3 s) the first hand sweeps clockwise one quarter (gear tick); at three o'clock, on "z" (7.3 s), `(λy. yv)z`.
- r2 (8.08 s): on "inside" (8.6 s) the second hand sweeps anticlockwise one quarter (gear tick); at nine o'clock, on "v" (13.0 s), `(λx. zx)v`. On "Different" (13.8 s) the two results flash.
- meet (15.12 s): on "step" (16.0 s) both hands sweep on towards six o'clock (two gear ticks); on "meet" (17.4 s) they land on top of each other; on "z" (18.6 s) `zv` turns green. On "Hold" (19.8 s) the dial dims and stays faintly behind as the scene ends.

**S6.3: The snake**
- The term that never finished is called **Ω**: `Ω := (λx. xx)(λx. xx)`. The whole thing is a redex.
- Its body is `xx`, and both x's get a copy of the argument. Which gives Ω again: `Ω →β Ω`.

*Voiceover (recorded, F27, 14.2 s; cues body 6.24 · again 11.52):*
> Remember the term that never finished? Call it omega. The whole thing is a redex. {body} Its body is x applied to x, and both x's get a copy of the argument. {again} Which gives you... omega, again.

*Animation, slide S6-3 · The snake*
- On "Remember" (0.0 s) Ω's twin gears (recurring element 5, callback to S0-2) turn slowly in the corner. On "omega" (3.0 s) the term `(λx. xx)(λx. xx)` gets its name, `Ω :=`.
- **The device: braces that snap back.** Under the term, two underbraces: *function* under the left half, *argument* under the right. On "redex" (5.2 s) the whole term glows amber.
- body (6.24 s): on "body" (6.5 s) the braces lift away and the body `xx` brightens, its two holes outlined; on "copy" (10.2 s) two copies of the argument drop in (the β step, gear tick).
- again (11.52 s): on "omega" (12.8 s) the two underbraces drop back under the result in exactly their old places, *function* and *argument*, and the name `Ω` settles over it. The twin gears turn one more tooth.

**S6.4: Many steps, both directions**
- `↠β`: several steps in a row (zero or more), always forwards.
- `=β`, **β-equality**: two terms are equal if a zigzag of steps, each pointing either way, connects them. All four hero terms are β-equal.
- Mathematicians calculate backwards all the time. Completing the square is exactly that:
  ```
  ax² + bx + c  =  a(x + b/(2a))² − b²/(4a) + c
  ```
  read off for the extreme value, `c − b²/(4a)` at `x = −b/(2a)`.

*Voiceover (recorded, F28, 19.3 s; cues zigzag 4.00 · square 12.24):*
> Several steps in a row are written with a double-headed arrow. {zigzag} And if we allow steps in either direction, we get beta-equality: two terms are equal if a zigzag of steps connects them. {square} That sounds odd, but mathematicians calculate backwards all the time. Completing the square is exactly that.

*Animation, slide S6-4 · Many steps, both directions*
- **The device: a ratchet and a free wheel.** On "double-headed" (2.4 s) `↠β` appears beside a ratchet wheel (*illustration*) with its pawl down; on "arrow" (3.0 s) it clicks forward three teeth as three `→β` arrows run left to right: *zero or more steps, forwards only*.
- zigzag (4.00 s): on "either" (5.4 s) the pawl lifts and the wheel rocks freely both ways. On "beta-equality" (6.9 s) `=β`. On "zigzag" (9.9 s) the four hero terms line up in a zigzag, `(λy. yv)z ←β (λx. (λy. yx)z)v →β (λx. zx)v →β zv`, its arrows pointing both ways; on "connects" (11.1 s) a single `=β` bracket spans all four.
- square (12.24 s): on "backwards" (15.0 s) `ax² + bx + c` on the left and `a(x + b/(2a))² − b²/(4a) + c` on the right, with an arrow from right to left labelled *expanding*. On "Completing" (16.8 s) a second arrow runs from left to right, the same equality travelled backwards. On "that" (18.8 s) the term `− b²/(4a) + c` brightens: *the extreme value*.

---

## S7. Normal forms and confluence (~1.5 min) *[§1.9]*

**S7.1: What counts as an answer**
- A term with no redex left is in **β-normal form**: an answer. `zv` is one. (*M has a normal form* means M is β-equal to one.)
- Some terms never get there. Ω only ever reduces to itself. And `ΔΔ`, with `Δ := λx. xxx`, is worse: every step makes it bigger.
  ```
  ΔΔ  →β  ΔΔΔ  →β  ΔΔΔΔ  →β  …
  ```

*Voiceover (recorded, F29, 16.4 s; cues omega 7.12 · delta 12.32):*
> When a term has no redex left, it's in normal form. That's an answer, and z v is one. {omega} But some terms never get there. Omega only ever reduces to itself. {delta} And delta delta is worse: every step makes it bigger.

*Animation, slide S7-1 · What counts as an answer*
- On "redex" (1.0 s) a term with its redexes glowing; one by one they go out. On "normal" (2.6 s) the words *β-normal form*; on "z" (5.4 s) `zv` turns green: *an answer*. The β gear in its corner has nothing to turn.
- omega (7.12 s): on "Omega" (9.3 s) Ω's twin gears (recurring element 5) turn in place beside `Ω →β Ω →β …`; on "itself" (11.3 s) the caption *no normal form*.
- delta (12.32 s): on "delta" (12.6 s) `ΔΔ`, with `Δ := λx. xxx` under it. A small pressure gauge (*illustration*) sits beside it, needle low.
- **`barrel-distortion`, the video's only one.** On "every" (14.5 s) the steps run, `ΔΔ →β ΔΔΔ →β ΔΔΔΔ`, and each time the term grows the barrel distortion bulges it outward from its centre, as if under pressure, while the gauge needle climbs into the red; on "bigger" (15.8 s) the bulge is at its widest. It eases off in the scene's last half-second.

**S7.2: Choice matters**
- `(λu. v)Ω` has two redexes: the whole term, and Ω inside it.
- Outside first: u does not appear in the body, so Ω is thrown away, and the answer is `v` in one step. Keep reducing Ω instead, and you never finish.
- A term can have an answer and still let you miss it. **Weakly normalising:** some path reaches an answer. **Strongly normalising:** every path does.

  | | weakly normalising | strongly normalising |
  |---|---|---|
  | `(λx. (λy. yx)z)v` | yes | yes |
  | `(λu. v)Ω` | yes | no |
  | `Ω` | no | no |
  | `ΔΔ` | no | no |

*Voiceover (recorded, F30, 25.5 s; cues a 5.68 · b 11.92 · table 15.28):*
> Now look at lambda u, v, applied to omega. It has two redexes. {a} Reduce the outside first, and omega is simply thrown away: you get v, in one step. {b} But keep reducing omega, and you never finish. {table} So a term can have an answer, and still let you miss it. We call it weakly normalising if some path reaches an answer, and strongly normalising if every path does.

*Animation, slide S7-2 · Choice matters*
- On "omega" (2.7 s) `(λu. v)Ω`, the Ω drawn as the small twin-gear emblem (recurring element 5); on "two" (4.2 s) both redexes glow amber.
- **The device: two stopwatches** (*illustration*), one for each path, started together. a (5.68 s): on "outside" (6.2 s) the outer redex reduces (gear tick). On "thrown" (8.6 s) the body `v` has no hole for u, so the Ω emblem slides off the edge; on "v" (10.1 s) `v` turns green and path A's stopwatch stops at *1 step*.
- b (11.92 s): on "reducing" (12.4 s) path B contracts Ω again and again, the twin gears turning and the gear in the corner ticking; its stopwatch keeps running, and on "never" (14.0 s) its hand blurs.
- table (15.28 s): on "miss" (17.9 s) path A's green `v` dims behind path B's running watch. On "weakly" (19.4 s) the table appears; on "some" (20.8 s) its *weakly* column fills; on "every" (24.3 s) the *strongly* column fills.

**S7.3: Church–Rosser**
- If a term reduces to two different things, those two can always be brought back together: there is a term both reduce to. The **Church–Rosser theorem**, or **confluence**:
  ```
  if M ↠β N₁ and M ↠β N₂, then there is N₃ with N₁ ↠β N₃ and N₂ ↠β N₃
  ```
- What you expect from arithmetic: `(3 + 5)·(7 − 3)` goes to `8·(7 − 3)` or `(3 + 5)·4`, and both go to `8·4`, then `32`.
- In the λ-calculus it is a theorem, and its proof is much harder than it looks.

*Voiceover (recorded, F31, 22.2 s; cues close 5.12 · arith 11.84 · proof 17.20):*
> Here's the big theorem. If a term can reduce to two different things... {close} those two can always be brought back together. It's called the Church-Rosser theorem, or confluence. {arith} It's what you expect from arithmetic: the order you work in shouldn't change the answer. {proof} In the lambda calculus, that's a theorem, and its proof is surprisingly hard.

*Animation, slide S7-3 · Church–Rosser*
- On "term" (2.2 s) `M` at the top; on "two" (3.4 s) two `↠β` arrows run down to `N₁` and `N₂`. S6-2's clock face (callback) shows faintly behind, its twelve, three and nine o'clock in the same places.
- **The device: a scissor jack** (*illustration*). close (5.12 s): the two arrows are the jack's upper arms; on "always" (6.0 s) its lower arms extend from `N₁` and `N₂` and lock together at `N₃`, the six o'clock of the old dial. On "Church-Rosser" (8.8 s) the caption *the Church–Rosser theorem*; on "confluence" (10.6 s) *(confluence)*.
- arith (11.84 s): on "arithmetic" (13.0 s) the jack is relabelled with `(3 + 5)·(7 − 3)` on top, `8·(7 − 3)` and `(3 + 5)·4` at the sides, `8·4` at the bottom; on "order" (14.2 s) both sides are worked, and on "answer" (16.3 s) `32` appears under the jack.
- proof (17.20 s): on "theorem" (19.3 s) the arithmetic fades back to `M`, `N₁`, `N₂`, `N₃`; on "hard" (21.7 s) a caption: *the proof is much harder than it looks*.

**S7.4: Why the outcome is unique**
- Any zigzag between two terms (`M =β N`) can be zipped up, diamond by diamond, into a single term L below both: `M ↠β L` and `N ↠β L`.
- So: (1) if a term has an answer, you can reach it just by computing forwards (`M ↠β` its normal form); (2) a term has **at most one** normal form.
- An answer, if there is one, is the answer. But notice that "if".

*Voiceover (recorded, F32, 25.1 s; cues zip 5.92 · l 8.68 · cards 11.28):*
> Confluence has a powerful consequence. Take any zigzag between two terms. {zip} It can be zipped up, diamond by diamond, {l} into a single point below both. {cards} So if a term has an answer, you can reach it just by computing forwards. And a term can't have two different answers. An answer, if there is one, is the answer. [thoughtful] But notice that "if".

*Animation, slide S7-4 · Why the outcome is unique*
- On "zigzag" (3.7 s) a zigzag from `M` to `N` of peaks and valleys, its β steps pointing downhill.
- **The device: a zipper** (the voice's word). zip (5.92 s): on "zipped" (6.4 s) a zipper pull (*illustration*) starts at the left end; on "diamond" (7.2 s) the first pair of neighbouring slopes closes into a diamond below them, and on "diamond" (7.9 s) the next; the pull runs right.
- l (8.68 s): on "single" (9.0 s) the last diamond closes at one point `L` below both `M` and `N`: *M ↠β L and N ↠β L*.
- cards (11.28 s): on "forwards" (15.1 s) a green card: *if a term has a normal form, computing forwards reaches it*; on "two" (17.6 s) a second: *at most one normal form*. On "answer" (21.8 s) both cards slide into the Ledger's green column. On "if" (24.3 s) the word *if* on the first card glows amber.

---

## S8. Every function has a fixed point (~1.9 min) *[§1.10, with exercises 1.9–1.14 and 1.19]*

**S8.1: Fixed points in ordinary maths**
- A fixed point of a function is an input it leaves unchanged. Squaring, `n ↦ n²` on the naturals, has two: 0 and 1.
- Adding one, `n ↦ n + 1`, has none at all: every number moves.

*Voiceover (recorded, F33, 11.4 s; cues succ 7.68):*
> A fixed point of a function is an input it leaves unchanged. Squaring has two: zero, and one. {succ} Adding one has none at all. Every number moves.

*Animation, slide S8-1 · Fixed points in ordinary maths*
- **The device: a dial test indicator** (*illustration*), the needle gauge a machinist uses to see whether anything moved. On "unchanged" (2.9 s) it reads 0: *in = out*.
- On "Squaring" (4.2 s) the inputs 0, 1, 2, 3 pass under the gauge one by one with their squares; on "zero" (5.9 s) the needle stays at 0 and the 0 is circled, and on "one" (6.7 s) again for 1; for 2 and 3 the needle jumps.
- succ (7.68 s): on "Adding" (7.7 s) the same inputs under `n + 1`; on "none" (8.6 s) the needle reads +1 every time. On "moves" (10.6 s) every input gets a small arrow to its neighbour: no circle anywhere.

**S8.2: Every term has one**
- **Theorem:** for every term L there is a term M with `LM =β M`. The proof takes one step.
- Build `M := (λx. L(xx))(λx. L(xx))`. It is a redex, and reducing it gives L applied to M itself:
  ```
  (λx. L(xx))(λx. L(xx))  →β  L((λx. L(xx))(λx. L(xx)))  ≡  LM
  ```
- The trick is `xx`, the self-application set aside in S1.5.
- Packaged up: Curry's **Y combinator**, `Y ≡ λy. (λx. y(xx))(λx. y(xx))`, with `L(YL) =β YL` for every L.
- Even the λ-version of "add one" gets a fixed point, though it isn't a number.

*Voiceover (recorded, F34, 30.4 s; cues build 5.76 · xx 13.52 · y 18.88 · plus 24.24):*
> [curious] In the lambda calculus, every term has a fixed point. And the proof takes one step. {build} [clear, steady voice] Given any L, build this term M. It's a redex, and reducing it gives L, applied to M itself. {xx} The trick is x applied to x: the self-application we set aside earlier. {y} Package it up, and you get Curry's Y combinator, which finds a fixed point for anything. {plus} Even "add one" gets a fixed point, though it isn't a number. That's not how functions are supposed to behave.

*Animation, slide S8-2 · Every term has one*
- On "fixed" (2.6 s) the theorem: `LM =β M`. On "step" (4.9 s) a single gear tooth is outlined in amber: *one step*.
- build (5.76 s): on "build" (7.1 s) M assembles, `(λx. L(xx))(λx. L(xx))`; on "redex" (9.2 s) it glows amber; on "gives" (10.8 s) the β step runs (gear tick), and on "itself" (12.4 s) the inner copy is bracketed `M`: `L M`.
- xx (13.52 s): on "x" (14.4 s) both `xx`'s glow. On "self-application" (16.4 s) S1-5's red *parked* tag (callback) swings in from the Ledger and hangs from the first `xx`: *this is the trick*.
- **The device: a lathe chuck.** y (18.88 s): on "Package" (18.9 s) each `L` is replaced by a variable `y` and a `λy.` wraps the whole: `Y ≡ λy. (λx. y(xx))(λx. y(xx))`. On "anything" (23.4 s) Y is drawn as a three-jaw chuck (*illustration*) that clamps a card marked `L` and spins: everything on the card blurs except the centre, which stays put: `L(YL) =β YL`.
- plus (24.24 s): on "add" (24.6 s) the card in the chuck is swapped for one marked *add one (as a λ-term)*; it spins, and its centre stays put too. On "number" (27.1 s) a tag on the centre: *a fixed point, but not a number*. On "behave" (29.7 s) the chuck stops.

**S8.3: Recursive equations come free**
- Any equation where M appears on both sides, `M =β …M…`, has a solution: replace M on the right with a variable, wrap it in a λ, `L ≡ λz. …z…`, and take the fixed point, `M := YL`.
- For example: find M with `Mx =β xMx`. Take `L := λy. λx. xyx` and `M := YL`:
  ```
  M ≡ YL  =β  L(YL)  →β  λx. x(YL)x  ≡  λx. xMx
  so  Mx  =β  (λx. xMx)x  →β  xMx
  ```

*Voiceover (recorded, F35, 21.4 s; cues recipe 7.76 · worked 13.12):*
> That strange theorem has a useful consequence. Any equation where M appears on both sides has a solution. {recipe} Replace M on the right with a variable, wrap it in a lambda, and take the fixed point. {worked} For example: find an M where M x equals x M x. Take this L, apply Y, and you're done.

*Animation, slide S8-3 · Recursive equations come free*
- On "both" (5.4 s) `M =β …M…`, the M on the right glowing.
- **The device: a drill press.** recipe (7.76 s): on "Replace" (7.8 s) a drill press (*illustration*) lowers onto the right-hand M and bores it out, leaving an empty hole; on "variable" (9.4 s) the hole is labelled `z`. On "wrap" (10.2 s) a `λz.` clamps round the right-hand side: `L ≡ λz. …z…`. On "fixed" (12.0 s) `M := YL`.
- worked (13.12 s): on "find" (14.3 s) `Mx =β xMx`, M glowing on both sides; on "L" (18.8 s) the drilled-out right side becomes `L := λy. λx. xyx`; on "Y" (19.8 s) `M := YL`.
- On "done" (20.8 s) the two-line check slides in under it, its last `xMx` meeting the equation's right side.

**S8.4: Numbers from nothing** *(from the exercises)*
- Numbers built from functions: a numeral n applies f n times.
  ```
  zero := λfx. x        one := λfx. fx        two := λfx. f(fx)
  add  := λmnfx. mf(nfx)
  ```
- Adding one and one really does reduce, step by step, to two:
  ```
  add one one  →β  (λnfx. one f (nfx)) one
               →β  λfx. one f (one f x)
               ↠β  λfx. one f (fx)          (2 steps)
               ↠β  λfx. f(fx)  ≡  two       (2 steps)
  ```

*Voiceover (recorded, F36, 17.8 s; cues add 11.20 · chain 13.20):*
> Without numbers, how do you count? You build numbers out of functions. Zero applies f no times, one applies it once, two applies it twice. {add} Addition is a function too. {chain} And adding one and one really does reduce, step by step, to two.

*Animation, slide S8-4 · Numbers from nothing*
- A small label, *from the exercises*, top-left for the whole slide. On "functions" (4.0 s) an `x` on a spindle, with a crank beside it (*illustration*).
- **The device: a hand crank.** Each turn of the crank wraps one `f` round what is on the spindle. On "Zero" (5.2 s) the crank does not move: `λfx. x`. On "one" (7.7 s) one turn: `λfx. fx`. On "two" (9.4 s) two turns: `λfx. f(fx)`.
- add (11.20 s): on "Addition" (11.2 s) `add := λmnfx. mf(nfx)`: two cranks on one spindle, n's turned first and m's after.
- chain (13.20 s): on "adding" (13.5 s) the chain runs line by line, the gear in the corner ticking at each `→β` and twice at each `↠β`; on "step" (16.0 s) the last line arrives; on "two" (17.2 s) it is marked `≡ two`, and its spindle shows two turns.

**S8.5: Booleans, and recursion** *(from the exercises)*
- `true := λxy. x` picks the first of two things; `false := λxy. y` picks the second; so if-then-else is just application: with `λx. xuv`, `true u v ↠β u` and `false u v ↠β v`.
- A test for zero: `iszero := λz. z(λx. false)true`; `iszero zero ↠β true`.
- With multiplication and a predecessor, factorial is an equation with fac on both sides, and the fixed-point combinator solves it:
  ```
  fac x  =β  if (iszero x) then one else mult x (fac (pred x))
  fac    :=  Y(λf. λx. if (iszero x) then one else mult x (f (pred x)))
  ```
  `mult` and `pred` are not shown (`pred` is harder).
- Numbers, branching, recursion: all of it is just functions. Into the Ledger: green, *recursive equations can be solved*; red, *every term has a fixed point* and *self-application is allowed*.
- A footnote: another fixed-point combinator is `UU`, with `U := λzx. x(zzx)`; there are infinitely many.

*Voiceover (recorded, F37, 32.9 s; cues iszero 10.00 · fac 12.16 · ledger 20.64):*
> True and false are functions as well. True picks the first of two things, false picks the second, so if-then-else is just application. {iszero} There's a test for zero, too. {fac} With multiplication and a predecessor, factorial becomes an equation with fac on both sides, and the fixed-point combinator solves it. {ledger} Numbers, branching, recursion: all of it, just functions. Into the ledger go recursion, in green... and fixed points everywhere, and self-application, in red.

*Animation, slide S8-5 · Booleans, and recursion*
- **The device: a rocker arm** (*illustration*), a lever on a pivot with a cup at each end. On "True" (2.7 s) `true := λxy. x`, and the rocker tips to drop the first of two tokens; on "false" (5.1 s) `false := λxy. y`, and it tips the other way. On "if-then-else" (7.2 s) the rocker itself is the condition: `true u v ↠β u`, `false u v ↠β v`.
- iszero (10.00 s): on "zero" (10.8 s) `iszero := λz. z(λx. false)true`, and below it `iszero zero ↠β true`.
- fac (12.16 s): on "multiplication" (12.4 s) `mult` and, on "predecessor" (13.5 s), `pred` appear as grey outlines marked *not shown*. On "factorial" (14.5 s) the equation builds; on "fac" (16.5 s) its two `fac`s glow; on "solves" (19.5 s) the `Y(λf. …)` line slides in beneath.
- ledger (20.64 s): on "Numbers" (20.6 s), "branching" (21.4 s) and "recursion" (22.2 s) three words line up: *numbers · branching · recursion*. On "ledger" (26.0 s) the Ledger opens; on "green" (27.8 s) *recursive equations can be solved* goes into the green column; on "fixed" (28.9 s) *every term has a fixed point* into the red; on "self-application" (30.9 s) *self-application is allowed* into the red, next to S1-5's parked tag, which now has its entry.

---

## S9. The Ledger, and the wider world (~1.3 min) *[§1.11–1.12]*

**S9.1: The balance sheet**
- **Gained (green):** a clean account of functions (abstraction, application, β); variable binding; rigorous substitution; calculation as equality (conversion); outcomes (normal forms); confluence; unique answers; recursion through fixed points; a language as powerful as any computer.
- **Went wrong (red):** functions can be applied to themselves (`xx`, `MM`); computations can run forever (no normal form guaranteed); every function has a fixed point.

*Voiceover (recorded, F38, 26.5 s; cues good 2.40 · bad 17.92):*
> Here's the book's own balance sheet. {good} We gained a clean account of functions, variable binding, rigorous substitution, calculation as equality, outcomes, confluence, unique answers, recursion through fixed points, and a language as powerful as any computer. {bad} And on the other side: functions can be applied to themselves, computations can run forever, and every function has a fixed point.

*Animation, slide S9-1 · The balance sheet*
- The Ledger, full size, headers only: *what we gained*, *what went wrong*.
- **The device: a pantograph engraver** (*illustration*), a jointed arm whose stylus engraves each line into the card as it is said. good (2.40 s): green lines on "functions" (4.0 s), "binding" (5.1 s), "substitution" (6.4 s), "calculation" (7.5 s), "outcomes" (9.4 s), "confluence" (10.3 s), "unique" (11.3 s), "recursion" (12.4 s) and "language" (14.6 s).
- bad (17.92 s): the arm swings to the red column: on "themselves" (20.9 s) *functions applied to themselves*, on "forever" (23.4 s) *computations that run forever*, on "fixed" (25.8 s) *every function has a fixed point*. The arm parks.

**S9.2: As powerful as any computer**
- Church defined "computable" as definable in the λ-calculus (1936); Turing defined it with his machines (1936). They capture exactly the same functions, and so did every other definition tried (general recursive functions, among others).
- The belief that this is the right notion of computable is the **Church–Turing thesis**: a thesis, not a theorem.

*Voiceover (recorded, F39, 18.7 s; cues others 7.20 · thesis 13.44):*
> Church defined "computable" as definable in the lambda calculus. Turing defined it with his machines. {others} They turned out to capture exactly the same functions, and so did every other definition people tried. {thesis} The belief that this is the right notion of computable is called the Church-Turing thesis.

*Animation, slide S9-2 · As powerful as any computer*
- **The device: punched cards** (*illustration*), each with a hole wherever a function is computable in that sense. On "definable" (2.2 s) card 1, *λ-definable*, with a small λ; on "Turing" (4.7 s) card 2, *Turing machines*, with a sketch of a tape and head.
- others (7.20 s): on "same" (9.1 s) card 2 slides over card 1 and every hole lines up; light shines straight through. On "every" (11.1 s) two more cards, *general recursive functions* and *other definitions*, drop onto the stack; the light still comes through every hole.
- thesis (13.44 s): on "belief" (13.5 s) the caption *the Church–Turing thesis*; on "thesis" (17.9 s) a smaller line: *a thesis, not a theorem*.

**S9.3: Neighbours and descendants**
- **Combinatory logic:** just two combinators, `K := λxy. x` and `S := λxyz. xz(yz)`, and no variables at all. For example, `SKK ↠β λx. x`.
- **de Bruijn indices:** names replaced by numbers that count binders, so renaming disappears: `λx. λy. x` becomes `λ λ 2` (*illustrative notation*).
- **Lisp**, in 1958, turned the λ-calculus into a programming language.
- **Evaluation strategies:** with many redexes, a language needs a rule for which to reduce. Always reducing the **leftmost** one finds the answer if there is one: `(λu. v)Ω →β v`.
- For more: Barendregt (1981); Hindley & Seldin (2008).

*Voiceover (recorded, F40, 33.0 s; cues bruijn 8.48 · lisp 13.20 · strat 18.56 · reading 28.72):*
> A few neighbours. Combinatory logic gets by with just two combinators, K and S, and no variables at all. {bruijn} De Bruijn replaced names with numbers, so renaming disappears. {lisp} Lisp, in nineteen fifty-eight, turned the lambda calculus into a programming language. {strat} And since a term can have many redexes, a language needs a strategy. Always reducing the leftmost one is guaranteed to find the answer, if there is one. {reading} For more, the book points to Barendregt, and to Hindley and Seldin.

*Animation, slide S9-3 · Neighbours and descendants*
- **The device: a camera pan along one long workbench** (*illustration*), four stations laid out left to right, the bench three screens wide. On "Combinatory" (1.5 s) station 1: two tools on hooks, `K := λxy. x` and `S := λxyz. xz(yz)`; on "variables" (6.9 s) the line `SKK ↠β λx. x` (*for example*) appears under them.
- bruijn (8.48 s): the camera pans to station 2. On "numbers" (10.2 s) in `λx. λy. x` the x's wire is replaced by the number 2, counting binders outward, and the names fall away: `λ λ 2` (*illustrative notation*). On "disappears" (11.8 s) the label *α* under it fades out.
- lisp (13.20 s): pan to station 3; on "nineteen" (14.0 s) *Lisp, 1958*; on "programming" (17.0 s) `((lambda (x) (* x x)) 3)` (*for example*).
- strat (18.56 s): pan to station 4: `(λu. v)Ω` with its two redexes glowing on "many" (19.8 s). On "leftmost" (24.4 s) a pointer stops on the leftmost redex, the outer one (callback to S7-2's path A); on "answer" (26.6 s) it reduces (gear tick) to a green `v`.
- reading (28.72 s): the camera pulls back to show the whole bench, with two book spines at its end: on "Barendregt" (30.2 s) *Barendregt (1981)*, on "Hindley" (31.6 s) *Hindley & Seldin (2008)*.

---

## S10. Outro (~0.4 min) *[§1.11; the step to types]*

**S10.1: Types, as a filter**
- The untyped λ-calculus is beautiful, and dangerously permissive: a function can eat itself, a calculation can run forever, and every function has a fixed point.
- The fix is to add types: natural restrictions on which terms are allowed. Keep the good, and rule out the bad.
- Title: *Nothing But Functions*.

*Voiceover (recorded, F41, 22.3 s; cues types 12.40 · filter 17.80 · title 20.59):*
> The untyped lambda calculus is beautiful, and dangerously permissive. A function can eat itself, a calculation can run forever, and every function has a fixed point. {types} The fix is to add types: natural restrictions on which terms are allowed. {filter} Keep the good, and rule out the bad. {title} [warmly] That's where the book goes next.

*Animation, slide S10-1 · Types, as a filter*
- On "permissive" (4.3 s) the Ledger's red column lifts off and hovers. Its three entries brighten as they are said: on "itself" (6.6 s) `xx`, on "forever" (8.8 s) `Ω`, on "fixed" (11.1 s) `Y`.
- **The device: a sorting screen.** types (12.40 s): on "types" (14.0 s) a thin steel screen with shaped slots (*illustration*), labelled *types*, slides in under the three cards and the gear; on "restrictions" (15.4 s) its slots are seen to come in a few shapes only.
- filter (17.80 s): on "Keep" (17.8 s) the hero term drops through a slot and lands safely below, green.
- **`tv-signal-off`, the video's only one.** On "rule" (18.9 s) `xx` and `Ω` hit the screen, fit no slot, and their panel switches off like an old television: it collapses to a bright line, then a dot, then dark, in about a second and a half.
- title (20.59 s): on "That's" (20.6 s) the title card fades in, *Nothing But Functions*, with the three cards and the β gear under it. No series line and nothing about what comes next.

---

## Appendix A: Facts and corrections

Every reduction and formula on screen was checked by hand when the deck was made, and again for this outline; the checks that matter on screen:
1. **The "2n" slip.** §1.10 says `g(n) = 2n` has no fixed point, but 0 is one (the source counts 0 in ℕ, since it gives 0 as a fixed point of n²). **2n is never on screen**; S8-1 uses only n² (fixed points 0 and 1) and n + 1 (none).
2. **Church's dates.** The chapter says the 1930s (citing work from 1933 and 1936); the source's preface says "the 1940s", which is the simply typed calculus. On screen and in the voice: 1930s (S2-3).
3. **Why λ.** The source cites historians for both the β story and the letter λ. The screen keeps the voice's framing, *origin unclear* (S2-3), and tells no typography legend as fact. The old note that Curry named β-reduction is not on screen (the voice does not say it).
4. **Lisp, 1958.** As the source gives it. Its designer is not named on screen (the voice does not name him).
5. **de Bruijn indices.** The source gives no notation. The screen uses 1-based indices counting binders outward from the variable (`λx. λy. x` ↦ `λ λ 2`) and labels them *illustrative notation* (S9-3).
6. **Exercise material** (numerals, booleans, `iszero`, if-then-else, `K` and `S`, `UU`) is not in the main text; it is labelled *from the exercises* or *for example*. Checked:
   - `add one one ↠β two` in 6 steps (S8-4 shows them as 2 + 2 + 2);
   - `SKK →β (λyz. Kz(yz))K →β λz. Kz(Kz) →β λz. (λy. z)(Kz) →β λz. z ≡ λx. x`;
   - `iszero zero →β zero (λx. false) true →β (λx. x) true →β true`; `iszero one ↠β false`;
   - `true u v ↠β u`, `false u v ↠β v`, so `(λx. xuv)B →β Buv` acts as if-then-else;
   - `UU →β λx. x(UUx)`, so `UUL ↠β L(UUL)`.
7. **"Anything a computer can" (S0-3).** The source ties this to the Church–Turing thesis (§1.12). S9-2 shows it as *a thesis, not a theorem*; the caption in S0-3 states no theorem.
8. **Subterms (S2-4).** `y(λx. (xz))` has six subterms, counting itself: `y(λx. (xz))`, `y`, `λx. (xz)`, `xz`, `x`, `z`. The binder's `x` is not one.
9. **Bracket conventions (S2-5).** `((λx. (λy. (λz. (z((xy)z)))))(λu. u))` abbreviates to `(λxyz. z(xyz))(λu. u)`; the intermediate lines on screen were checked one rule at a time.
10. **Renaming conditions (S4-1, S4-2).** `λx. M =α λy. M^{x→y}` requires y ∉ FV(M) and y not a binding variable in M. The two failure examples break exactly one condition each.
11. **Substitution, clause 4 (S5-1).** `(λy. P)[x := N] ≡ λz. (P^{y→z}[x := N])`, where `λz. P^{y→z}` is an α-variant of `λy. P` with z ∉ FV(N). The voice's "if the lambda's variable occurs free in N, rename it first" is the practical reading.
12. **The safe swap (S5-3).** `M[x := N][y := L] ≡ M[y := L][x := N[y := L]]` holds if x ≢ y and x ∉ FV(L). The proof is omitted in the source ("not hard, but rather boring"); the screen quotes the phrase without attributing it.
13. **Hero term (S2-4, S3-2, S6-2, S6-4, S7-1).** FV = {z, v}. Outer redex: `(λy. yv)z`; inner: `(λx. zx)v`; both `→β zv`. The two intermediate terms are not α-equivalent. The zigzag in S6-4 uses only these four terms.
14. **Loopers (S6-3, S7-1, S7-2).** `Ω →β Ω` (the only reduct). `ΔΔ →β ΔΔΔ`, and `ΔΔΔ = (ΔΔ)Δ →β (ΔΔΔ)Δ = ΔΔΔΔ`. `(λu. v)Ω →β v` since u does not occur in `v`. The table in S7-2: hero term strongly (so weakly) normalising; `(λu. v)Ω` weakly only; Ω and ΔΔ neither.
15. **Fixed points (S8-2, S8-3).** `(λx. L(xx))(λx. L(xx)) →β L((λx. L(xx))(λx. L(xx)))`, so `LM =β M`. `YL →β (λx. L(xx))(λx. L(xx))`, so `YL =β L(YL)`. For `Mx =β xMx`: `YL =β L(YL) →β λx. x(YL)x`, and applied to x gives `x(YL)x`. The fixed point of the λ-version of "add one" is not a numeral (Remark 1.10.2).
16. **Illustrations, not from the source.** Each is labelled on screen:
    - the rack and pinion (S0-1); the tally counter and the twin gears (S0-2); the parts tray and tweezers (S0-3);
    - the thumbwheel and the raised part (S1-1); the shadow board (S1-2); the clutch (S1-3); the hopper machines (S1-4); the red hang tag (S1-5);
    - the heap of maths (S2-1); the tool turret (S2-2); the maker's plate and the fog (S2-3); the exploded view (S2-4); the clamps (S2-5);
    - the turnbuckle (S3-1); the beads and latches (S3-2); the magnet (S3-3); the cable ties (S3-4);
    - the label maker (S4-1); the winch and the behaviour strips (S4-2); the key and locks (S4-3); the file (S4-4);
    - the gantry (S5-1); the safety guard (S5-2); the wrenches and nuts (S5-3);
    - the side cutters and the stud finder (S6-1); the clock face (S6-2); the braces (S6-3); the ratchet and free wheel (S6-4);
    - the pressure gauge (S7-1); the stopwatches (S7-2); the scissor jack (S7-3); the zipper (S7-4);
    - the dial test indicator (S8-1); the lathe chuck (S8-2); the drill press (S8-3); the crank and spindle (S8-4); the rocker arm (S8-5);
    - the pantograph engraver (S9-1); the punched cards (S9-2); the workbench, the Lisp line (*for example*) and the book spines (S9-3);
    - the sorting screen (S10-1).
17. **People on screen** are only those the voice names: Church (S2-3, S9-2), Curry and Schönfinkel (S1-4), Barendregt (S4-4, S9-3), Rosser (in *Church–Rosser*), Turing (S9-2), de Bruijn (S9-3), Hindley and Seldin (S9-3). The voice says "Curry's Y combinator" (S8-2); the screen writes only *Y combinator*.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `narration/main/F*.txt` (`tools/tts.mjs` has no spoken-forms table; the narration was written in spoken form). Nothing here is to be re-recorded.

| Written | Spoken | Where |
|---|---|---|
| `λx. x² + 1` | "lambda x, x squared plus one" (or "the function mapping x to x squared plus one") | F04 |
| `x² + 1`, `3² + 1` | "x squared plus one", "three squared, plus one" | F01, F04 |
| `√7` | "root seven" | F06 |
| `xx` | "x applied to x", "x, applied to itself" | F08, F27, F34 |
| `λy. y(xy)` | "lambda y, y applied to x y" | F13 |
| `λx. y`, `λx. λy. x` | "lambda x, y", "lambda x, lambda y, x" | F19 |
| `xy`, `zv`, `Mx`, `xMx` | letters spoken separately: "x y", "z v", "M x", "x M x" | F23, F26, F29, F35 |
| `(λu. v)Ω` | "lambda u, v, applied to omega" | F30 |
| `Ω`, `ΔΔ` | "omega", "delta delta" | F27, F29, F30 |
| α, β | "alpha", "beta" (alpha-conversion, modulo alpha, beta-reduction, beta-equality) | F05, F18, F21, F28 |
| `↠β` | "a double-headed arrow" | F28 |
| `M[x := N]` | "putting N in place of x", "substitute x y for x" | F22, F23 |
| redex | "redex" | F25, F26 |
| 1930s, 1958 | "nineteen-thirties", "nineteen fifty-eight" | F11, F40 |
| Church–Rosser, Church–Turing | "Church-Rosser", "Church-Turing" | F31, F39 |
| Schönfinkel | "Schönfinkel" | F07 |
| Barendregt | "Barendregt" | F21, F40 |
| de Bruijn | "De Bruijn" | F40 |
| `Y` | "Curry's Y combinator", "apply Y" | F34, F35 |
| `fac` | "fac" | F37 |
| `K`, `S` | "K and S" | F40 |

**Audio tags as recorded:** `[warmly]` (F01, F41), `[thoughtful]` (F08, F32), `[curious]` then `[clear, steady voice]` as a reset (F34). No `[whispers]`.

## Appendix C: Build plan

A Remotion project in `products/nothing-but-functions/video/`, built on the Verified Rust kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, `package-lock.json`, `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`), `public/sfx/` and `src/` except `src/scenes/` and the Verus-specific `verus.tsx`. Its `new-video.mjs` is written for `verified-rust/partN`; adapt its paths (part folder → `products/nothing-but-functions`) or copy by hand. `node_modules` as an APFS clone of a working install, as `new-video.mjs` does.
2. **Palette.** Swap the kit's `C` in `kit.tsx` for this video's: ground #16181d, card #1b1f27, hairline #343a46, ink #ebe7e0, dim #8b919c, paper #c9ced6, blue #6aa9ff, amber #ffbf5e, green #5fd99a, red #ff6b6b, and the wire hues #5fd3e0, #ee8fd8, #b39dff, #ff9f6b.
3. **Motifs.** A new `src/motifs.tsx` for the recurring elements, ported from `storyboard/draw.js` where it already has them: a term renderer that draws binding wires from a term string (`term()`), the syntax-tree parser and layout (`tree()`), the Ledger card, the β gear (with a `tick(t)` that turns one tooth and a β-step helper that flies an argument into each hole), and Ω's twin gears.
4. **Audio.** Copy `deck/audio/F01.mp3 … F41.mp3` unchanged into `video/public/audio/`.
5. **Timing.** Build `video/src/timing.json` from the 41 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty here) and `words` (`{w, s, e}`). **No TTS is run.** Scene ids are `F01 … F41`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`swap`) or a recorded time key (`'12.4s'`, from the word times in this outline); a helper `at('redex')` that finds a word's start in a scene's `words` keeps scene code readable, with the time here as a check.
6. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `bevel-alpha` (S1-1), `contrast` (S2-1), `fractal-noise` (S2-3), `noise-displacement` (S2-5), `barrel-distortion` (S7-1), `tv-signal-off` (S10-1). **Parameters are unchecked;** read each `.d.ts` before building. `fractal-noise` is a generated pattern and will replace its input rather than distort it: render it on its own layer, masked round the λ and blended over the scene. `contrast` must leave the saturated pieces readable: dim the maths to mid-grey first, then raise contrast, and check on a still that the white variable card survives. `bevel-alpha` needs the raised term on its own transparent layer. `tv-signal-off` applies to the `xx`/`Ω` panel only, not the scene. Test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted word (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, every formula exactly as in this outline, the β gear ticking only on β steps); then render to `out/nothing-but-functions.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:04.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Nothing But Functions*, the old deck's title, kept: the cold open's "using nothing but functions" (F02) and the S8 line "all of it, just functions" (F37) carry it.
- **Recorded lines that break the rules,** left as recorded (the voiceover is fixed):
  - F24 (S5.3): "The book skips the proof. Not hard, it says... but rather boring." Points at the source. On screen only *proof left out: "not hard, but rather boring"*.
  - F38 (S9.1): "Here's the book's own balance sheet." On screen the title is *the balance sheet*.
  - F40 (S9.3): "For more, the book points to Barendregt, and to Hindley and Seldin." Points at the source and names further reading. On screen only the two references, with no "the book".
  - F41 (S10.1): "That's where the book goes next." Points at the source and forward. On screen only the title card; the old *Next in the book: the simply typed lambda calculus* is dropped.
  - F11 (S2.3) names Alonzo Church, and F07, F21, F31, F34, F39, F40 name other people; all are allowed (named by the voice), and nobody else is named on screen.
  - F20 (S4.3): "Pause, if you like." There is no recorded silence, so there is no countdown ring; the reveal comes 2 s later.
- **On screen versus the old reveal.js deck:**
  - Ω's emblem is two meshed twin gears, not a snake eating its tail, to keep the video in one world (clockwork) and to say what Ω does: two identical halves driving each other, going nowhere. The frame title "The snake" (F27) stays only as a slide name.
  - `ΔΔ`'s balloon becomes a pressure gauge, and the bulge is the video's one `barrel-distortion`.
  - The old "two conveyor belts" for substitution order (S5.3) become two wrenches that each grip only their own letter, avoiding the conveyor signature.
  - The old "sealed box" for `pred` is a grey outline marked *not shown*, avoiding the lidded-box signature.
  - The old magnifying glass that finds a redex inside a term (S6.1) becomes a stud finder (and no `magnify`, already used in several videos).
  - The mini ID card becomes a maker's plate; its "fun fact" becomes the fog of `fractal-noise`.
  - The old captions *the proof is "a little more than four pages" in Barendregt (1992); a short proof by Takahashi (1995)* (S7.3) and *named after H. B. Curry; already in Schönfinkel (1924)* are replaced by *the proof is much harder than it looks* and *after Haskell Curry; Schönfinkel had the idea first, 1924* (the voice names both).
  - Herbrand–Gödel computability is shown as *general recursive functions* and *other definitions*, without names (S9.2); Lisp's designer is not named (S9.3); the `UU` combinator is a footnote without its inventor's name (S8.5).
  - "Pause and try: `SKK ↠β λx. x`" (old S9.3) is not a pause beat: the voice never asks it. The line is shown as *for example*.
  - Figure and definition numbers ("the book's Fig. 1.1", "Lemma 1.6.5", "Theorem 1.10.1") are production notes only and never on screen.
  - Binding wires do not appear before S3-1, where the voice introduces them ("From now on, every binder gets its own colour"); before that, a bound variable's places are blue-outlined holes.
- **The β gear as a counter.** It ticks only on β steps actually shown, which makes it the one honest step-counter in the video; it is still when nothing reduces (S7-1, "nothing to turn") and when an application is merely built (S1-3, the clutch).
- **The completing-the-square arrows (S6-4).** The source's point is that calculating "backwards" is ordinary. The screen labels expanding as the forward direction and shows completing the square as the same equality travelled the other way, with the extreme value marked. Alternative: show only the equality and the vertex, without arrows.
- **Pacing of the heavy effects.** `fractal-noise` (S2-3) and `bevel-alpha` (S1-1) fall in the last ~3 s of their scenes and run to the scene's end; if that reads as a hold into the 0.6 s gap, fade them over the tail.

- **Build deviations (Remotion storyboard, 2026-12-09).** What the build changed from the plan above:
  - `tv-signal-off` (S10-1) only mixes in colour bars (its one parameter is `amount`). The collapse to a bright line, then a dot, then dark is a CSS scale on the same `xx`/`Ω` panel, timed to the effect, and takes about 1.2 s rather than 1.5 s. The effect list is empty outside 19.28–20.5 s.
  - `fractal-noise` (S2-3) is drawn on its own layer, screen-blended over the scene and masked to a radial patch round the λ, as planned.
  - `contrast` (S2-1) also shifts the saturated hues a little while the grey maths is crushed. The white variable card survives.
  - The β gear's shape also stands as the third tool in F03 (parts tray), F05 (shadow board) and F06 (clutch). In F41 the gear leaves its corner at "types" (12.4 s) to join the three cards (variable, abstraction, application), and ends under the title with them.
  - F37: the `UU` footnote is left out (no room on the Ledger beat).
  - F41: the lifted red column carries a small term badge on each entry (`xx`, `Ω`, `Y`). Only `xx` and `Ω` drop onto the screen; the caption *fits no slot* is added.
  - F40: the pulled-back bench is too small for readable text, so the station names and the two references are drawn at screen size (*for more*: *Barendregt (1981)*, *Hindley & Seldin (2008)*) beside two plain spines.
  - Captions not in the outline: F39 *every hole lines up*; F40 *leftmost: the outer redex*, *illustrative notation: 2 counts binders outward*, *α: renaming*; F38 headline *the balance sheet*.
  - Symbols that the JetBrains Mono subset lacks (→ ↠ ≡ ⇒ ↦ ← ∪ ∉ ∖ √) fall back to STIX Two Math. Subscripts and the β/α after an arrow are drawn as lowered small glyphs.
  - The shared *illustration* tag (from `fx.tsx`, not edited) is 20 px, below the 24 px floor.

## Appendix E: Coverage

| Frame | Slide | Old beat (`b` in `storyboard/frames.js`) | Book pages |
|---|---|---|---|
| F01 | S0.1 | S0.1a | pp. 1–2 (§1.1–1.2) |
| F02 | S0.2 | S0.1b | p. 20 (§1.9, Ω) |
| F03 | S0.3 | S0.2 | pp. 1, 26 (§1.1, §1.11) |
| F04 | S1.1 | S1.1 | pp. 1–2 (§1.1–1.2, Remark 1.2.2) |
| F05 | S1.2 | S1.2 | pp. 2–3 (§1.2) |
| F06 | S1.3 | S1.2 (Remark 1.2.5) | p. 3 (§1.2) |
| F07 | S1.4 | S1.3 | p. 3 (§1.2, currying) |
| F08 | S1.5 | S1.4 | p. 4 (§1.2–1.3) |
| F09 | S2.1 | S2.1 | p. 4 (§1.3) |
| F10 | S2.2 | S2.2 | pp. 4–5 (§1.3, Definition 1.3.2) |
| F11 | S2.3 | S2.2 (ID card) | pp. 4–5, 27 (§1.3, §1.12) |
| F12 | S2.4 | S2.3 | pp. 5–6 (§1.3, Figure 1.1) |
| F13 | S2.5 | S2.4 | pp. 6–7 (§1.3, Notation 1.3.10) |
| F14 | S3.1 | S3.1 | p. 8 (§1.4) |
| F15 | S3.2 | S3.2 | pp. 8–9 (§1.4) |
| F16 | S3.3 | S3.3 | p. 8 (§1.4, Definition 1.4.1) |
| F17 | S3.4 | S3.4 | p. 9 (§1.4, closed terms) |
| F18 | S4.1 | S4.1–4.2 | pp. 9–10 (§1.5) |
| F19 | S4.2 | S4.2 | p. 10 (§1.5) |
| F20 | S4.3 | S4.3 (Exercise 1.2) | p. 29 (exercises) |
| F21 | S4.4 | S4.4 | pp. 10, 14–15 (§1.5, §1.7, Barendregt convention) |
| F22 | S5.1 | S5.1 | pp. 11–12 (§1.6, Definition 1.6.1) |
| F23 | S5.2 | S5.2 | pp. 11–12 (§1.6) |
| F24 | S5.3 | S5.3 | pp. 12–13 (§1.6, Lemma 1.6.5) |
| F25 | S6.1 | S6.1 | pp. 16–17 (§1.8) |
| F26 | S6.2 | S6.2 | pp. 17–18 (§1.8, Example 1.8.2) |
| F27 | S6.3 | S6.3 | pp. 17–18, 20 (§1.8–1.9) |
| F28 | S6.4 | S6.4 | pp. 17–19 (§1.8–1.9) |
| F29 | S7.1 | S7.1 | pp. 19–20 (§1.9) |
| F30 | S7.2 | S7.2 | pp. 20–21 (§1.9) |
| F31 | S7.3 | S7.3 | pp. 21–22 (§1.9, Church–Rosser, Figure 1.6) |
| F32 | S7.4 | S7.4 | pp. 22–23 (§1.9, Corollary 1.9.9, Lemma 1.9.10) |
| F33 | S8.1 | S8.1 | p. 24 (§1.10) |
| F34 | S8.2 | S8.2 | pp. 24–25 (§1.10, Theorem 1.10.1, Remark 1.10.2) |
| F35 | S8.3 | S8.3 | p. 25 (§1.10, Examples 1.10.3) |
| F36 | S8.4 | S8.4 (Exercises 1.10–1.11) | pp. 29–30 (exercises) |
| F37 | S8.5 | S8.4–8.5 (Exercises 1.12–1.14, 1.19) | pp. 25–26, 30–31 (§1.10–1.11, exercises) |
| F38 | S9.1 | S9.1 | p. 26 (§1.11) |
| F39 | S9.2 | S9.2 | pp. 27–28 (§1.12) |
| F40 | S9.3 | S9.3 | pp. 27–28 (§1.12) |
| F41 | S10.1 | S10 | p. 26 (§1.11) |

Page numbers are book pages, from the PDF's running heads (book p. = PDF p. − 29); within a section they are approximate.

Not used, as in the old outline: the full proof of Church–Rosser and the induction of the zigzag lemma (shown as one zip, S7-4); the book's Figs 1.2–1.3 picture of the safe swap; the de Bruijn index convention beyond one illustrative example; `mult` and `pred` (shown as outlines); `not` (checked, not shown); the remaining exercises.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the β gear and step, binding wires, the tree, the Ledger, Ω's twin gears) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | rack and pinion: the β gear meshes with the line and moves the 3 into the hole | — |
| S0-2 | the result laid over the start, then a hand tally counter clicking while nothing changes | — |
| S0-3 | watchmaker's parts tray shrinking to the size of a card | — |
| S1-1 | knurled thumbwheel on x; `λx. x²` rising as a solid part beside the flat number | `bevel-alpha` |
| S1-2 | shadow board with exactly three tool outlines | — |
| S1-3 | a clutch: the gear disengaged while the call is only built | — |
| S1-4 | one wide hopper becoming two hoppers in series; the second left waiting | — |
| S1-5 | red hang tag *parked* tied to `xx` | — |
| S2-1 | ordinary maths dimmed and crushed into the black, functions left | `contrast` |
| S2-2 | three-station tool turret with a locking pin | — |
| S2-3 | maker's plate; a fog round the λ | `fractal-noise` |
| S2-4 | exploded view of the subtrees; the binder's label that won't lift | — |
| S2-5 | brackets as clamps unscrewed one rule at a time; the bare line wobbling until its tree pins it | `noise-displacement` |
| S3-1 | role labels; a turnbuckle tightening the first wire | — |
| S3-2 | beads sliding up root paths; latches that fit only their own letter | — |
| S3-3 | a horseshoe magnet lifting the bound variable out of the set | — |
| S3-4 | cable ties that close round closed terms and not round the open one | — |
| S4-1 | wires overlaid; a label maker relabelling a whole wire at once | — |
| S4-2 | a binder as a winch reeling in a loose wire (capture), twice | — |
| S4-3 | a key cut from the wire pattern; three locks, one turns | — |
| S4-4 | a bench file filing the names off a stack of variants | — |
| S5-1 | pick-and-place gantry carrying N down the tree, splitting at applications | — |
| S5-2 | capture as a wire turning colour; a safety interlock over the binder until it is renamed | — |
| S5-3 | two wrenches that each grip only their own letter | — |
| S6-1 | side cutters for tree surgery; a stud finder locating a deep redex | — |
| S6-2 | a clock face: two hands sweep opposite ways and meet at six | — |
| S6-3 | underbraces that snap back into the same places after the step | — |
| S6-4 | ratchet (`↠β`, forwards only) versus a free wheel (`=β`); completing the square as a backwards arrow | — |
| S7-1 | a normal form with nothing for the gear to turn; `ΔΔ` bulging with a pressure gauge | `barrel-distortion` |
| S7-2 | two stopwatches, one stopping at 1 step, one running for ever | — |
| S7-3 | a scissor jack closing the diamond (clock face callback, S6-2) | — |
| S7-4 | a zipper closing the zigzag diamond by diamond | — |
| S8-1 | a dial test indicator reading 0 only at fixed points | — |
| S8-2 | the parked tag returns (callback S1-5); Y as a lathe chuck whose centre stays put | — |
| S8-3 | a drill press boring M out of the right-hand side | — |
| S8-4 | a hand crank: each turn wraps one more f | — |
| S8-5 | a rocker arm choosing first or second; outlines for `mult` and `pred` | — |
| S9-1 | a pantograph engraver writing the Ledger's lines | — |
| S9-2 | punched cards whose holes all line up | — |
| S9-3 | camera pan along one long workbench of four stations | — |
| S10-1 | a sorting screen of types; `xx` and Ω switched off | `tv-signal-off` |
