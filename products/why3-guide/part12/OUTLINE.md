# When It Says No *(working title)*
### Counterexamples in Why3: asking a prover for values, reading them in the graphical tool, checking them by running the code (`--check-ce` and its five verdicts), running WhyML yourself with `why3 execute` and `--rac`, and reading a counterexample as JSON

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): the prove command's answers, counterexample options and validated counterexamples (PDF pp. 39–43), displaying counterexamples in the graphical tool (pp. 50–52), the execute command and runtime assertion checking (pp. 62–63), interpreting WhyML (p. 112) and the counterexample JSON schema (pp. 181–193).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications (the research paper behind `--check-ce` and the two papers on counterexample generation stay unnamed). It makes no promise of later videos. It assumes the viewer has run a prover on a Why3 goal and seen it fail, and it re-teaches in one line anything else it leans on: the eight prover answers, what max_sum computes, what a postcondition and a loop invariant are.
- **Review only.** Why3 is not installed and is not run. Every tool output on screen is copied from the source and labelled *example output*, or written for the video and labelled *illustration*. The two counterexamples, the map pause, the `test ()` result, the five verdicts on the `incr`/`main` example, the RAC verdict rules, the `--real` precision triples and the illustrative JSON are checked by `check/part12-*.py` (Appendix B).
- **Dated versions are shown as dated.** The source's screenshots show CVC4 1.7. It appears only inside *example output* frames; the narration names the supported provers as the source lists them (CVC4 from 1.5, CVC5, Z3 from 4.4.0, Alt-Ergo from 2.6.0).
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-3, S3-4, S4-2), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures (the returned test paper, the birdhouses, the paper boats, the skittles, the JSON file) are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown or obsolete (#e0a84a); red cross = invalid; grey clock = timeout.
  - **The rope ladder**: four rungs hanging down from a red chip, one per part of the video (*the prover's values*, *checking them by running*, *running your code*, *values as data*). Built in S0-2, each rung lights as its part begins (S1-1, S3-1, S4-1, S5-1), and all four are called back in S6-1.
  - **Pause figures carried into their answers**: the birdhouses (S2-3 → S2-4) and the skittles (S4-2 → S4-3) are named callbacks; the answer beat animates the figure the pause froze. The paper boats of S3-4 are answered by a different device (S3-5).
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `regionBlur` | S1-4 | the task's long text blurred away, leaving only the list of values at its end in focus |
| `lensBlur` | S2-5 | polymorphic code: the values that come back drift out of focus |
| `invert` | S3-3 | the "underspecified" verdict: the picture flips, and the blame moves from the code to a contract |
| `whiteNoise` | S4-4 | an annotation runtime checking can neither reduce nor prove: the readout fills with static |
| `emboss` | S5-1 | the JSON's nesting raised out of flat text into relief, layer by layer |
| `irisWipe` | S5-3 | the eye closing onto the one model line marked `is_vc_line` |

  `invert`, `irisWipe`, `lensBlur` and `regionBlur` are new to the series. `emboss` was first used (Part 1, S4-2) for proof attempts pressed into a session record, and `whiteNoise` (Part 4, S3-1) for the goal `false`; here each carries a different meaning, as listed.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14.5 min: 7 parts, 27 beats, about 11,300 characters of narration at about 13.5 characters a second (≈ 14.0 min), plus three 4 s pauses and about 0.6 s between scenes. Option lists and the schema's full set of value kinds are shown on screen in full and spoken only in part (Appendix A says which). |
| **Assumed audience** | Someone who writes WhyML, has run a prover on a goal and seen it fail, and now wants to know *why*. No JSON Schema knowledge needed; reading a JSON object is enough. |
| **Thesis** | A failed proof needn't be a bare no. A prover that can build a **model** gives values that break the goal; Why3 maps them onto your source as a **potential counterexample**, then **runs the code** to check them, concretely and abstractly, and says whether the code is wrong or a contract is too weak. The same interpreter runs WhyML on its own, checking annotations as it goes, and the values can leave Why3 as JSON. |
| **One-line answer** | Ask for values, run them, and let the verdict tell a bug from a weak contract. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **model** (values for the variables that make the goal false), **potential counterexample** (the model mapped onto the source), **validated counterexample**;
- **runtime assertion checking** (RAC: running the code and checking each annotation as it is reached), **oracle**;
- **concrete run**, **abstract run** (calls and loops not entered: their results are taken from the model and their contracts assumed);
- **underspecified** (a contract too weak to prove what the caller needs);
- **function literal** (`[| i => v; _ => d |]`);
- **interval arithmetic**;
- **JSON schema**, **VC line**.

### Notation on screen
- Code and commands in JetBrains Mono on dark slate cards; commands start with `$`. Counterexample comments in amber italic between code lines, as the graphical tool shows them.
- JSON in JetBrains Mono, keys in the series green, strings in amber, numbers and booleans in the default text colour.
- ⇒ never ⟹; ≤ ≥ ≠ in prose. WhyML operators (`<=`, `<>`, `/\`) stay as written in code.
- "Why3" is always written Why3 on screen; WhyML is spoken "Why M L"; `--check-ce` is spoken "check C E".

---

## S0. Opening (~0.9 min)

### S0-1 · A no with no reason
**VO:** You write a function and its contract, you call a prover, and the goal comes back unproved. That tells you something is wrong. It doesn't tell you what. Is the code wrong? Is the contract too weak? Or did the prover just give up? What you want is an example: actual values for the variables, which you can follow through the code by hand and watch the promise break.

*Animation, slide S0-1 · A no with no reason*
- **The device: a returned test paper** (*illustration*). A sheet slides onto the board with a short WhyML function printed on it and, in the margin, one big red cross, nothing else. The goal-status chip beside the title line turns red.
- On "Is the code wrong? Is the contract too weak? Or did the prover just give up?" three faint pencil question marks appear in the margin, one per question, next to the body, the `ensures` line and the cross.
- On "an example" a second copy of the same paper slides in beside the first. Its margin holds the same red cross, plus a teacher's worked note in amber: `x = 0, y = 3 → x = 3, not ≥ 17`. The pencil question marks on the first paper fade.

### S0-2 · Title: When It Says No
**VO:** Why3 can give you that example. This video follows it from the prover to your screen. First, asking a prover for values and reading them. Then checking those values by running the code, which tells a bug from a weak contract. Then running Why M L yourself. And last, counterexamples as data you can read from your own tools.

*Animation, slide S0-2 · Title*
- **The device: a rope ladder.** The title *When It Says No* sets at the top. A red goal chip hangs under it, and from the chip a rope ladder unrolls downward, one rung per clause: *the prover's values*, *checking them by running*, *running your code*, *values as data*. Each rung's label writes along it as the rung drops into place.
- The goal-status key (series element) sits small at the lower left: green ✓ proved, amber ? unknown or obsolete, red ✗ invalid, grey clock timeout.

---

## S1. Asking for values (~2.2 min)

### S1-1 · Eight answers, and the question they leave
**VO:** When Why3 calls a prover, there are eight possible answers. Valid: proved. Invalid: the prover knows the goal can't be proved. The other six give no verdict. Unknown: the prover stopped searching. Timeout, OutOfMemory and StepLimitExceeded: it hit a limit. Failure: it reported one. HighFailure: the call itself went wrong, or the output matched nothing. Unknown is not false. But Invalid or Unknown, you are left with the same question: what goes wrong?

*Animation, slide S1-1 · Eight answers*
- The ladder's first rung, *the prover's values*, lights green and the ladder shrinks to the upper right corner.
- **The device: a fortune-teller's eight-ball** (*illustration*). A black ball sits centre board. It rocks once per answer, and its window floats up one word at a time, each staying as a chip around the ball: *Valid* (green ✓), *Invalid* (red ✗), *Unknown* (amber ?), *Timeout* (grey clock), *OutOfMemory*, *StepLimitExceeded*, *Failure*, *HighFailure* (amber). The six no-verdict chips group on the right under a bracket: *no verdict*.
- On "what goes wrong?" the ball rocks once more and its window shows only *?*.

### S1-2 · Provers that answer with values
**VO:** Some provers can do more than say no. They can hand back a model: a value for each variable that makes the goal false. Why3 supports this for CVC4 from version 1.5, CVC5, Z3 from 4.4.0, and Alt-Ergo from 2.6.0. Such a prover is set up a second time, under an alternative called counterexamples. Run it that way, and Why3 turns the model into values for the variables of your own source. That is a potential counterexample.

*Animation, slide S1-2 · Provers that answer with values*
- **The device: a lanyard with two badges** (*illustration*). A prover's badge hangs from a lanyard: *CVC4 · 1.7*. On "set up a second time" a second badge clips on below the first, same name and version, with a tab reading *(counterexamples)*.
- On the four provers, four small lanyards hang side by side behind it, their badges reading *CVC4 ≥ 1.5*, *CVC5*, *Z3 ≥ 4.4.0*, *Alt-Ergo ≥ 2.6.0*.
- On "a model" the second badge flips its back toward us: a short list `x = 0`, `y = 3`. On "your own source" the list slides off the badge onto a faint outline of a code card, each value landing beside its variable, and the card is captioned *potential counterexample*.
- An *illustration* command card at the bottom: `$ why3 prove -P CVC4,1.7,counterexamples file.mlw`.

### S1-3 · Asking in the graphical tool
**VO:** Here's a small example. test c e takes a reference x between zero and ten, and a y between three and seventeen. It adds y to x and promises that x ends between seventeen and forty-two. Run CVC4 on it, and the goal is not proved. To ask for values, click the status icon of that proof attempt, or press G, or type get dash c e in the command field. Each of the three reruns the same prover with its counterexamples alternative.

*Animation, slide S1-3 · Asking in the graphical tool*
- The code card (copied from the source):
  ```
  use int.Int

  let test_ce (ref x : int) (y:int)
      requires { 0 <= x <= 10 /\ 3 <= y <= 17 }
      ensures  { 17 <= x <= 42 }
    = x <- x + y;
  ```
  The `requires` ranges tint green and the `ensures` range amber as the narration reads them.
- On "Run CVC4" a tree row slides in beside the card: *test_ce'vc · CVC4 1.7 · ?* (*example output*), its chip amber.
- **The device: three bell-pulls ringing one bell.** Above the tree row hangs a small bell labelled *CVC4 1.7 (counterexamples)*. Three cords hang from it, each with a handle: *click the status icon*, *key G*, *`get-ce`*. On each named way its cord is pulled; the bell swings once each time, and a new tree row appears under the first: *CVC4 1.7 (counterexamples)*.

### S1-4 · Where the values appear
**VO:** The values show up in two places. At the end of the Task tab, as a list of variable equals value, ordered by the line where the variable takes that value. And in the Counterexample tab, as comments between the lines of your code. Here x starts at zero and y at three, which the precondition allows. After the assignment x is three, and the postcondition wants at least seventeen. That's the failure, in numbers you can check by hand.

*Animation, slide S1-4 · Where the values appear*
- Left, on "the Task tab": a tall card of task text (*illustration*: a long goal with its hypotheses) scrolls to its end, and the whole card blurs except its last three lines, a short list of `variable = value` pairs (**`regionBlur`**, its only use: everything but the values goes soft).
- **The device: lyrics set between the staves.** Right, on "the Counterexample tab": the code lines are drawn as staves, and the counterexample comments write in under them like lyrics under music (*example output*, copied from the source):
  ```
  let test_ce (ref x : int) (y:int)
  (* x : int = 0; y : int = 3 *)
      requires { 0 <= x <= 10 /\ 3 <= y <= 17 }
      ensures  { 17 <= x <= 42 }
      (* x : int = 3; x : int = 3 *)
    = x <- x + y;
    (* x : int = 3 *)
  ```
- On "x starts at zero and y at three" the first lyric line lights, and the `requires` ranges tick green. On "x is three" the last lyric lights, and `17 <= x` in the `ensures` line turns red with a small *3 < 17*.

---

## S2. Reading the values (~2.5 min)

### S2-1 · How values are written
**VO:** Values come in several types, and each has its own written form. Integers and reals are written in decimal. Bitvectors appear in decimal and in binary. A range type shows its projection to an integer. A floating-point value appears as its bit pattern and in hexadecimal, and can be plus infinity, minus infinity or not a number. Algebraic and record values are written just as Why M L writes them. And maps are written as function literals.

*Animation, slide S2-1 · How values are written*
- **The device: a spice rack of six labelled jars** (*illustration*). On each type its jar slides onto the rack, and the label on its front writes the form: *int, real: decimal*; *bitvector: decimal and binary*; *range type: its integer projection*; *float: bit pattern and hex · +oo, -oo, NaN*; *algebraic, record: Why3 syntax*; *map: function literal*.
- The last jar, *map*, is taller than the rest and stays lit as the others dim.

### S2-2 · A map, as a function literal
**VO:** A function literal reads like a list of cases. Between bracket-bar and bar-bracket, each case is an index, an arrow, and a value, separated by semicolons. The last case is an underscore and a value, for every index not listed. So this one says: at index one the map holds three, and everywhere else it holds zero. The underscore case is what makes it a whole map, defined at every integer.

*Animation, slide S2-2 · A map, as a function literal*
- The literal sets large in mono: `[|1 => 3; _ => 0|]`. Its parts underline in turn as named: `[|` `|]`, `1 => 3`, `;`, `_ => 0`.
- **The device: a row of numbered garden plots** (*illustration*). Under the literal, a long row of square plots numbered … −1, 0, 1, 2, 3 … runs off both edges. On "at index one" plot 1 sprouts three tulips. On "everywhere else" every other plot fills with plain lawn marked *0*, the fill running outward in both directions past the board's edges.

### S2-3 · Pause: which maps break it?
**VO:** Here is a ghost function whose postcondition is plainly false. test map takes a map x, sets index zero to three, and returns the result. It promises that the result at zero differs from the result at one. Which maps x break that promise? Try it. <gap 4>

*Animation, slide S2-3 · Pause*
- The code card (copied from the source):
  ```
  use int.Int
  use map.Map

  let ghost test_map (ghost x : (map int int)) : map int int
    ensures { result[0] <> result[1] }
   =
     Map.set x 0 3
  ```
- **The device: two birdhouses on a fence post** (*illustration*), numbered *0* and *1*, each with a small counter for its eggs, both showing *?*. A note under them: *`Map.set x 0 3` puts 3 eggs in house 0.* The question: *Which x make houses 0 and 1 hold the same?*
- At "Try it" the countdown ring starts. Nothing moves.

### S2-4 · Answer: three at index one
**VO:** Any map with three at index one. Index zero is overwritten with three, so if index one already holds three, the two are equal. The prover's model picks exactly such a map: three at one, zero everywhere else. Why3 shows the result too: three at zero, three at one, zero elsewhere, and the same value again as the result of the call to Map dot set. Two numbers, and you can see the failure.

*Animation, slide S2-4 · Answer*
- **The birdhouses, called back.** House 1's counter turns to *3*; house 0's starts at *?*, then three eggs drop into it on "overwritten with three" and its counter reads *3*. A small amber equals sign lights between the two houses, and the `ensures` line's `<>` turns red.
- On "the prover's model" the counterexample comments write into the code card (*example output*, an excerpt copied from the source):
  ```
  (* x : int -> int = [|1 => 3; _ => 0|]; *)
  (* result : int -> int = [|0 => 3; 1 => 3; _ => 0|] *)
  ```
  The `1 => 3` in the first and the `0 => 3; 1 => 3` in the second light amber.
- On "result of the call" a third comment line slides under `Map.set x 0 3`: *result of call … = [|0 => 3; 1 => 3; _ => 0|]*.

### S2-5 · Where counterexamples struggle
**VO:** Counterexamples have known limits, and the main one is polymorphism. To talk to a prover, Why3 often makes a separate copy of polymorphic code for each type it is used at. That copying interacts badly with counterexamples, and they often don't come out right. The standard library's arrays are the case to watch: arrays are polymorphic, so counterexamples on array code are a known problem for now. On polymorphic code, treat the values with care.

*Animation, slide S2-5 · Where counterexamples struggle*
- **The device: a pasta machine** (*illustration*). A sheet of dough printed with a polymorphic signature, `'a`, feeds through the rollers and comes out as three typed strips: `int`, `bool`, `real`. On "separate copy … for each type" the strips fan out.
- On "interacts badly" a counterexample card (*illustration*: `a : array int = …`) is laid over the strips and drifts out of focus as the strips multiply (**`lensBlur`**, its only use: values that no longer line up with the code they came from).
- On "arrays" a small tag reads *standard library: `array.Array`*, and the goal chip beside it shows amber ?.

---

## S3. Checking the values by running them (~3.7 min)

### S3-1 · Potential is not validated
**VO:** A potential counterexample comes from the prover's view of the goal, and that view can mislead. The prover may give up and still return a model. So Why3 can check it, with the option dash dash check C E. It runs the function the goal belongs to, with runtime assertion checking: it executes the code, and checks each assertion and contract as it goes. Whatever the run can't compute itself, like the function's arguments, or the value of an any expression, it takes from the potential counterexample. The model becomes an oracle, asked only when needed. This works only with a prover set up to give counterexamples.

*Animation, slide S3-1 · Potential is not validated*
- The ladder's second rung, *checking them by running*, lights.
- **The device: a theatre prompter's box** (*illustration*). The code of `test_ce` is drawn as a stage script on a lectern. A small marker (the run) walks down its lines. A prompter's hood sits at the front of the stage, holding the potential counterexample on a card: `x = 0, y = 3`.
- On "runtime assertion checking" each annotation line the marker passes gets a small check box, ticked or crossed.
- On "the function's arguments" the marker stops at the signature line; the prompter leans out and passes up `x = 0`, then `y = 3`. On "an any expression" a second, dashed script line `any int` (*illustration*) appears and the prompter passes up a value for it too.
- A caption under the stage: *`--check-ce`: validate a counterexample by runtime assertion checking (RAC); the model answers only what the run cannot compute.*

### S3-2 · Two runs: concrete and abstract
**VO:** It actually runs the function in two ways. A concrete run executes everything, including the functions it calls and its loops. An abstract run doesn't enter them. At each call, it takes the result from the model and assumes the callee's postcondition. At each loop, it takes the values the loop changes from the model and assumes the loop invariant. So the abstract run sees what the prover saw: the contracts, not the code behind them.

*Animation, slide S3-2 · Two runs*
- **The device: a book read cover to cover, and a book read by its blurb** (*illustration*). A call `incr a` in a code line is drawn as a closed book titled `incr`.
- On "a concrete run" a reader's hand opens the book and leafs through its pages (the body `x + 1`), and a value comes out: *result = a + 1*.
- On "an abstract run" the hand turns the book over instead and reads only the back-cover blurb: `ensures { result > x }`. A value is handed over from a model card beside it (*result = 5*), and it is held up against the blurb: *5 > 0 ✓, accepted*.
- On "each loop" a second closed book, `while … do … done`, gets the same treatment: blurb `invariant { … }`, values from the model.

### S3-3 · Five verdicts
**VO:** That gives five possible verdicts. The program does not comply: an execution broke an assertion, so the code is wrong. The contracts are underspecified: the abstract run broke an assertion, so a callee's postcondition or a loop invariant is too weak. Either of the two, when Why3 can't tell which. Sorry, we don't have a good counterexample: nothing broke, so the model was invalid, and nothing is shown. And the model could not be verified: the run couldn't finish, so the potential counterexample is shown, with a warning.

*Animation, slide S3-3 · Five verdicts*
- **The device: a lamp grid.** Two rows of lamps, *concrete run* and *abstract run*, each lamp able to show *broke*, *passed* or *couldn't finish* (*illustration*, labelled on screen *a reading aid*; production note: the source describes the five verdicts but gives no grid). Five verdict plates hang beside it, each lit with its lamp pattern on its words:
  - *does not comply*: concrete lamp red;
  - *underspecified*: concrete green, abstract red. On this plate the whole grid inverts for a beat (**`invert`**, its only use: the blame flips from the code to a contract), then returns;
  - *either*: concrete grey dashed, abstract red;
  - *sorry, no good counterexample*: both green; the counterexample card beside the grid fades away;
  - *could not be verified*: grey dashed; the counterexample card stays, with a small amber warning triangle.
- The plates carry Why3's own verdict messages, verbatim: *The program does not comply to the verification goal*, *The contracts of some function or loop are underspecified*, *… or the contracts of some loop or function are too weak*, *Sorry, we don't have a good counterexample for you :(*, *The counterexample model could not be verified*.

### S3-4 · Pause: bug or weak contract?
**VO:** Try one. incr adds one to x, but its contract only promises a result greater than x. main calls incr twice and promises a plus two. The prover can't prove main: for all it knows, incr might add five. Under check C E, the concrete run gives a plus two. So which verdict is it: a bug in main, or a contract that's too weak? Try it. <gap 4>

*Animation, slide S3-4 · Pause*
- The code card (*illustration*):
  ```
  let incr (x: int) : int
    ensures { result > x }
  = x + 1

  let main (a: int) : int
    ensures { result = a + 2 }
  = incr (incr a)
  ```
- **The device: two paper boats in two gutters** (*illustration*). Two parallel gutters run left to right under the card, labelled *concrete run* and *abstract run*, each with two little locks marked *incr* and a finish post marked *result = a + 2?*. Both boats sit at the start, *a = 0* written on their sails. Two verdict plates below: *does not comply*, *underspecified*.
- At "Try it" the countdown ring starts. Nothing moves.

### S3-5 · Answer: the contract, and its fix
**VO:** Too weak. The concrete run satisfies main's postcondition. The abstract run takes incr's results from the model, say one and then five for a equal to zero, both allowed by result greater than x, and main's postcondition fails. So the code is fine, and incr's contract is underspecified. Tighten it to result equals x plus one, and main is proved. Had main called incr only once, the concrete run itself would fail, and the verdict would be: the program does not comply.

*Animation, slide S3-5 · Answer*
- The concrete boat sails through both locks, its sail reading *1*, then *2*, and touches the finish post: green ✓. The abstract boat skips through the locks with values handed in from a model card (*1*, then *5*) and stops at the post: red ✗, *5 ≠ 2*. The *underspecified* plate lights.
- **The device: a ring sizer** (*illustration*). The `ensures { result > x }` line lifts off the card and is drawn as a loose ring on a ring-sizing stick, with many values (*1, 2, 5, 9 …*) able to slide through. On "Tighten it" it slides down the stick to a snug fit and rewrites as `ensures { result = x + 1 }`; only *x + 1* passes through. `main`'s goal chip turns green.
- On "called incr only once" the body line flickers to `= incr a` (*illustration*), the concrete boat's finish shows *1 ≠ 2* in red, and the *does not comply* plate lights.

### S3-6 · Options for the check
**VO:** A few options tune the check. Dash dash rac prover names a prover for formulas the run can't simply evaluate, with its own time and step limits. Dash dash rac try negate also tries the negated formula when that prover can't decide. Dash dash c e log verbosity sets how much of the run is logged: from one, imported values only, through calls, loops and termination, to five, global initialisation. The default is four. And a tip: check C E works best when the goal belongs to a single function, so split the goal first, with dash a split underscore v c.

*Animation, slide S3-6 · Options*
- An *illustration* command card types line by line, each option lighting as named:
  ```
  $ why3 prove -P CVC4,1.7,counterexamples --check-ce \
      -a split_vc \
      --rac-prover=Alt-Ergo,2.6.0 --rac-timelimit=2 \
      --rac-steplimit=1000 --rac-try-negate \
      --ce-log-verbosity=2 file.mlw
  ```
- **The device: a five-detent volume knob.** On "log verbosity" a knob turns under the card through five detents, each printing its label on a strip as the knob passes it: *1 imported values*, *2 + function calls*, *3 + loops*, *4 + termination*, *5 + global initialisation*. On "the default is four" it settles on 4, which glows.
- On "split the goal first" the `-a split_vc` line glows amber, and a small tree beside the card splits one goal into three, one of them marked with the function's name.

---

## S4. Running WhyML yourself (~2.5 min)

### S4-1 · why3 execute
**VO:** The same interpreter runs Why M L directly. why3 execute takes a file and an expression. Dash dash use names a module, whose definitions the expression can then use. So this command calls f, from module Mod1, on forty-two. When the run finishes, Why3 prints the result, and the value of every global mutable variable the call changed.

*Animation, slide S4-1 · why3 execute*
- The ladder's third rung, *running your code*, lights.
- A command card (copied from the source): `$ why3 execute myfile.mlw --use=Mod1 'f 42'`, its three parts underlined in turn: *file*, *module to use*, *expression*. The general form sits under it: `why3 execute [options] <file> <expr>`.
- **The device: a gumball machine** (*illustration*). A coin labelled with the expression, `f 42`, goes into the slot; the crank turns on its own and the gumballs in the globe churn while the call runs. On "When the run finishes" a capsule drops into the chute and pops open: *result: …* and *globals: …*.

### S4-2 · Pause: what does test () print?
**VO:** Here's a test for max sum, the function that returns the sum and the maximum of an array of non-negative integers. test makes an array of ten zeros, fills it with nine, five, zero, two, seven, three, two, one, ten and six, and calls max sum. What does why3 execute print for test? Try it. <gap 4>

*Animation, slide S4-2 · Pause*
- The code card (copied from the source), with the command under it:
  ```
  let test () =
    let n = 10 in
    let a = make n 0 in
    a[0] <- 9; a[1] <- 5; a[2] <- 0; a[3] <- 2;  a[4] <- 7;
    a[5] <- 3; a[6] <- 2; a[7] <- 1; a[8] <- 10; a[9] <- 6;
    max_sum a n
  ```
  `$ why3 execute maxsum.mlw --use=MaxAndSum 'test ()'`
- **The device: ten skittles** (*illustration*) in a row, heights 9, 5, 0, 2, 7, 3, 2, 1, 10, 6 (the 0 a flat disc), each numbered on its base. A one-line reminder card: *max_sum a n returns (sum, max).* Below: `result: (int, int) = ( __ , __ )`.
- At "Try it" the countdown ring starts. Nothing moves.

### S4-3 · Answer: forty-five and ten
**VO:** Forty-five and ten: the sum, then the largest element. The output gives the result with its type, a pair of ints, then a globals line, which is empty, because the test changes no global variable. Running code like this needs no prover at all. It's a quick check, before or after the proof.

*Animation, slide S4-3 · Answer*
- **The skittles, called back.** A ribbon of tally runs along their tops from left to right, adding each height as it passes: *9, 14, 14, 16, 23, 26, 28, 29, 39, 45*. At the same time a small crown hops onto each new tallest skittle: 9, then 10 at the ninth.
- The blanks fill (*example output*, copied from the source):
  ```
  result: (int, int) = (45, 10)
  globals:
  ```
  The empty `globals:` line gets a small grey note: *no global variable changed*.

### S4-4 · Checking annotations as it runs
**VO:** Add dash dash rac, and the run also checks every annotation it meets: assertions, function contracts and loop invariants, though not type invariants yet. Each annotation is first simplified by the compute transformation. If it reduces to true, the run goes on. If it reduces to false, the run stops and reports the contradiction. If it reduces to neither, and you named a prover with dash dash rac prover, that prover gets a try. An annotation nobody can decide is skipped, and the run goes on, unless you add dash dash rac fail cannot check.

*Animation, slide S4-4 · Checking annotations as it runs*
- **The device: a lift bridge on the run's road** (*illustration*). A road runs left to right with the run as a small car. Each annotation is a lift bridge with a control readout on its tower.
- *Assertion, reduced to true*: the readout shows *compute → true*; the bridge stays down and the car crosses.
- *Reduced to false*: the readout shows *compute → false*; the bridge rises, the car stops, and a card reads *annotation violated: execution stops*.
- *Neither*: the readout tries *compute → ?*, then *rac-prover → ?*, and fills with static (**`whiteNoise`**, its only use: an annotation that can be neither reduced nor proved). The bridge stays down and the car crosses with a grey *unchecked* tag; on "unless" a switch labelled `--rac-fail-cannot-check` flips and the same bridge rises instead.
- A side strip lists the run's other options: `--rac-timelimit`, `--rac-memlimit`, `--rac-steplimit`, `--rac-try-negate`, and a small grey note: *type invariants: not checked yet*.

### S4-5 · Real numbers, as intervals
**VO:** Real numbers are run with interval arithmetic: each real is kept between two floating-point bounds. Dash dash real sets their precision with three numbers: the smallest exponent, the largest, and the bits of mantissa. Minus one forty-eight, one twenty-eight and twenty-four give single precision. The default, minus sixteen four nine three, sixteen three eight four and one thirteen, is quadruple precision. This needs a Why3 built with M P F R.

*Animation, slide S4-5 · Real numbers*
- **The device: a nutcracker closing on a real** (*illustration*). The exact value *1/3* sits on a short number line. A nutcracker's two jaws, *lower bound* and *upper bound*, close around it. On "single precision" the jaws stop a visible gap apart, labelled `--real=-148,128,24`; on "quadruple precision" they close to a hairline, labelled `-16493,16384,113 (default)`.
- A caption under the line: *emin, emax, precision in bits · needs MPFR*. A small amber note: *corrected: these numbers are quadruple precision (binary128), not x87 long double.*

---

## S5. Counterexamples as data (~2.2 min)

### S5-1 · The shape of the JSON
**VO:** Last, counterexamples as data. They can be exported as JSON, following a published schema, and why3 prove can print its own output as JSON with dash dash json. A counterexample has four layers. Outside, a list with one entry per file: a filename and a model. The model lists source lines, sorted by line, each with its line number, a flag called is V C line, and its model elements. Each element names a variable, says where it is, and carries its value.

*Animation, slide S5-1 · The shape of the JSON*
- The ladder's fourth rung, *values as data*, lights.
- **The device: a tiered cake** (*illustration*), built from the bottom up, one tier per layer, each tier's key names piped onto its side in raised icing that lifts out of the flat board (**`emboss`**, its only use: the JSON's nesting raised into relief):
  - base: *file* · `filename`, `model`;
  - second: *line* · `line` (a string), `is_vc_line`, `model_elements`;
  - third: *element* · `lsymbol`, `location`, `kind`, `attrs`, `value`;
  - top: *value* · `value_concrete_term`, `value_term`, `value_type`.
- Beside the top tier, a short list of the kinds a concrete value can take, in two small columns: *Integer, Real, Fraction, BitVector, Float, Boolean, String* · *FunctionLiteral, Record, Proj, Var, Apply, If, Epsilon, Quant, Binop, Not, Function*.

### S5-2 · The map example, as JSON
**VO:** Here's the map example as such a file, written for this video. One file, test map dot m l w. Its model lists three lines: line three, where x is declared; line four, the ensures clause; and line six, the call to Map dot set. The line numbers are strings, in quotes. Only line four has is V C line set to true, because the goal came from the postcondition written there.

*Animation, slide S5-2 · The map example, as JSON*
- **The device: a jeweller's sorting tray** (*illustration*). The JSON's outer structure is laid out as a tray with one large compartment (the file) holding three small ones (the lines), each with its lid labelled:
  ```json
  [ { "filename": "test_map.mlw",
      "model": [
        { "line": "3", "is_vc_line": false,
          "model_elements": [ { … x … } ] },
        { "line": "4", "is_vc_line": true,
          "model_elements": [ { … result … } ] },
        { "line": "6", "is_vc_line": false,
          "model_elements": [ { … result … } ] } ] } ]
  ```
- A mini listing of `test_map` with line numbers 1–6 sits beside the tray; each compartment, as named, draws a thin thread to its source line. On "only line four" compartment *4*'s `true` lights green and the others' `false` dim.

### S5-3 · Reading one element
**VO:** So reading one is simple. Find the line whose is V C line is true: the failing goal comes from there. Then read each element. lsymbol's name is the variable, and location says where it is. The value holds three views: its type, the value as a logical term, and the concrete term, the form you want. A concrete term has a type tag and a val. Here x is a FunctionLiteral: index one, value three, and zero for the others. Integers come as strings, with a value and the text as written.

*Animation, slide S5-3 · Reading one element*
- **The device: a ship's porthole.** The tray from S5-2 shrinks behind a round brass porthole; the view closes in an iris onto the one line marked `"is_vc_line": true` (**`irisWipe`**, its only use: the eye narrowing to the VC line), then opens onto the element for `x` (*illustration*):
  ```json
  { "lsymbol": { "name": "x" },
    "location": { "file-name": "test_map.mlw",
      "start-line": 3, "start-char": 26,
      "end-line": 3, "end-char": 27 },
    "value": {
      "value_type": { "Tyapp": { "ty_symbol": "map", "ty_args": [ … ] } },
      "value_concrete_term": { "type": "FunctionLiteral", "val": {
        "funliteral_elts": [ { "indice": 1, "value": 3 } ],
        "funliteral_others": 0 } } } }
  ```
  The three integers are shown here in short; a fold-out under the card shows one in full: `{ "type": "Integer", "val": { "int_value": "3", "int_verbatim": "3" } }`.
- Keys light as named: `name`, `location`, `value_type`, `value_concrete_term`, `type`/`val`, then `indice` *1* and `value` *3*, then `funliteral_others` *0*. A small note: *`value_term`, `kind` and `attrs` are also present; a location can also be `"NO_LOC"`.*

### S5-4 · Two slips in the schema
**VO:** If you validate against that schema, watch for two slips. The function literal case requires fields named array elts and array others, but its fields are called funliteral elts and funliteral others, so a strict validator rejects every map value. And nested values refer back with a hash reference, which means the whole document, not a term or a type. So a nested integer, or the int inside map int int, can never match. Read by field name, and don't lean on strict validation.

*Animation, slide S5-4 · Two slips in the schema*
- **The device: sewing-pattern pieces whose notches don't line up** (*illustration*). Two tissue pattern pieces lie on the board. The first is printed `required: ["array_elts", "array_others"]` along one edge, the second `properties: funliteral_elts, funliteral_others` along the matching edge. On "a strict validator rejects" they are slid together and their notches miss each other; a red ✗ marks the gap, with the caption *corrected: required should name funliteral_elts, funliteral_others*.
- On "a hash reference" a third piece, printed `"$ref": "#"`, is laid down; a dotted line from its notch runs not to a small piece marked *term* but all the way out to the outline of the whole pattern, marked *the whole document: an array of files*. Red ✗; caption *corrected: `#/$defs/concrete_term`, `#/$defs/term`, `#/$defs/type`*.
- A grey footnote strip: *also: float tags matched by a prefix only (`^NaN`), and the element `kind` values aren't listed.*

---

## S6. Close (~0.5 min)

### S6-1 · A no, with a reason
**VO:** So when a proof says no, ask for values. A prover's model becomes a potential counterexample on your source. Check C E runs it, concretely and abstractly, to tell a bad program from a weak contract. why3 execute runs your code directly, and with rac it checks every annotation on the way. And the same values come out as JSON for your own tools. A no, with a reason.

*Animation, slide S6-1 · Close*
- **The rope ladder, called back.** The ladder returns to the centre, hanging from its red chip, and each rung relights on its clause: *the prover's values*, *checking them by running*, *running your code*, *values as data*. On "a reason" the red chip at the top gains a small amber tag beneath it: `x = 0, y = 3`.

---

**Storyboard notes (2026-12-16)**

- **Files.** Narration in `video/src/script.mjs` and `video/src/script/p1.mjs`, `p2.mjs`; scenes in `video/src/scenes/a.tsx` to `e.tsx`, with part-local helpers in `_shared.tsx` and the thumbnail in `thumb.tsx`; on-screen values in `video/src/model.ts`, which fails the build if they differ from the results in Appendix B. The storyboard page is `storyboard/index.html`. 27 scenes in 7 chapters, 201 stills, estimated runtime 15:44 (15:17 of narration and pauses; no audio yet). That is about a minute longer than the production frame's 14.5 min.
- **Narration.** The outline's VO is used almost word for word, with cue marks added. Spoken forms changed for speech: "L symbol's name", "fun literal elts", "fun literal others". Their written forms, and those of the command options, are in `video/tools/meta.mjs` (not run).
- **Deviations from the animation blocks.**
  - S1-2: the narration says "a model" before the second badge exists, so the model first appears as a card, then tucks behind the second badge, which flips to show it.
  - S1-4 and S2-4: code with counterexample comments uses a part-local card in the series style, because the shared `Code` card can't colour comments amber or open lines between lines.
  - S3-1: the `ensures` line is drawn last, in the order the run reaches it. The box for `any` is a dashed extra line, marked as part of the illustration.
  - S3-2: no hand is drawn; the cover opens or the book turns over by itself.
  - S3-3: *could not be verified* shows both lamps dashed.
  - S3-5: once the contract is tightened, the abstract boat's value becomes 2 and passes; with a single call, the abstract gutter fades, as the narration covers only the concrete run.
  - S4-4: the three outcomes run on three parallel roads, so they can be compared at the end.
  - S5-2: the closing `] } ]` sits on the tray, below the third compartment.
  - JSON keys and strings share the series' amber (the shared `Code` colouring), not green keys as under *Notation*.
  - S6-1: the amber tag hangs beside the red chip, since the first rung is directly beneath it.
- **Effects.** All six from the table are used once, on their slides. `irisWipe` cuts a hole rather than keeping a disc, so it runs on a hull plate in front of the JSON, and the hole is the porthole. `emboss` adds its own raised dash pattern and doesn't raise the content's outlines, so it textures the icing while the key names are drawn flat on top, to stay legible. No substitutions.
- **`series.tsx`.** No bug worked around; only the two `Code` colouring limits above.

---

**Video (2026-12-17).** `out/why3-guide-part12.mp4`, 14:12, 1920×1080 at 30 fps, 7 chapters, 27 scenes. It was voiced by Clyde on eleven_v4 (about 11,382 characters). The storyboard was rebuilt at the voiced timing (201 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the render: the model's values on S1-2 no longer spill past their badge, S5-1 has a closing line so the list of value kinds can be read, and S5-4 starts its picture sooner. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | The eight prover answers and their meanings (Valid, Invalid, Unknown, Timeout, OutOfMemory, StepLimitExceeded, Failure, HighFailure) | 40–41 | S1-1 | V+S |
| 2 | Unknown is not Invalid | 40–41 | S1-1 | V |
| 3 | The prove pipeline's ten steps (parse, configuration, plugins, typecheck, goal selection, transformations, `--sub-goal`, driver, prover call) | 39–40 | — | *dropped*: duplicate; taught earlier in the series. Only step 10 is new here |
| 4 | Step 10: a validated counterexample is derived with RAC if `--check-ce` is given and the prover produced one | 40 | S3-1 | V+S |
| 5 | Prove options `-F`, `-T`, `-G`, `-a`, `-P`, `-D`, `--extra-expl-prefix`, `--timelimit`, `--stepslimit`, `--memlimit`, `--meta`, `--print-theory`, `--print-namespace`, `--parse-only`, `--type-only`, `--color` | 41–42 | — | *dropped*: duplicate or pure reference; `-P` and `-a` appear on screen in S1-2 and S3-6 |
| 6 | `--sub-goal=[file][:line][@expl]` and its output | 41 | — | *dropped*: duplicate; taught earlier in the series |
| 7 | `--json`: print output in JSON | 42 | S5-1 | V+S |
| 8 | `--check-ce`: validate and categorize by RAC; only with a prover configured for counterexamples | 42 | S3-1 | V+S |
| 9 | `--rac-prover` (with `--check-ce`) | 42 | S3-6 | V+S |
| 10 | `--rac-timelimit`, `--rac-steplimit` (with `--check-ce`) | 42 | S3-6 | V+S |
| 11 | `--rac-try-negate` (with `--check-ce`) | 42 | S3-6 | V+S |
| 12 | `--ce-log-verbosity` levels 1–5, default 4 | 42 | S3-6 | V+S |
| 13 | Potential counterexample: the prover generates a model; Why3 elaborates it into values for source locations and variables | 43 | S1-2 | V+S |
| 14 | Validated counterexample derived by executing the relevant function with RAC | 43 | S3-1 | V+S |
| 15 | The potential counterexample as oracle for values RAC can't compute (arguments, `any`-expressions) | 43 | S3-1 | V+S |
| 16 | The validated counterexample is a trace of the RAC execution | 43 | S3-1, S3-3 | S (+V summary) |
| 17 | Verdict: the program does not comply (execution violated an assertion) | 43 | S3-3, S3-5 | V+S |
| 18 | Verdict: contracts underspecified (abstract execution: calls and loops not executed, results chosen from the model according to postconditions and loop invariants) | 43 | S3-2, S3-3, S3-5 | V+S |
| 19 | Verdict: either of the two | 43 | S3-3 | V+S |
| 20 | Verdict: "Sorry, we don't have a good counterexample": nothing violated, model invalid, nothing shown | 43 | S3-3 | V+S |
| 21 | Verdict: model could not be verified: RAC incomplete, potential counterexample shown with a warning | 43 | S3-3 | V+S |
| 22 | The relevant function is defined when the counterexample is for a split VC, e.g. after `--apply-transform=split_vc` | 43 | S3-6 | V+S (as a tip; Appendix C) |
| 23 | Supported provers: CVC4 ≥ 1.5, CVC5, Z3 ≥ 4.4.0, Alt-Ergo ≥ 2.6.0 | 50 | S1-2 | V+S |
| 24 | Counterexamples turn the prover's counter-model into values for the free variables of the input | 50 | S1-2 | V+S |
| 25 | Usage in the graphical tool: run the prover normally first, then click the attempt's status icon, or key G, or `get-ce` | 50 | S1-3 | V+S |
| 26 | The same prover is rerun with its "counterexamples" alternative | 50 | S1-2, S1-3 | V+S |
| 27 | Display 1: at the end of the Task tab, "variable = value" pairs ordered by line | 50 | S1-4 | V+S |
| 28 | Display 2: the Counterexample tab, interleaved with the code | 50 | S1-4 | V+S |
| 29 | The `test_ce` example and its counterexample (x = 0, y = 3, then x = 3) | 50–51 | S1-3, S1-4 | V+S |
| 30 | Value formats: int and real in decimal | 51 | S2-1 | V+S |
| 31 | Bitvectors in decimal and binary | 51 | S2-1 | V+S |
| 32 | Integer range types shown by their projection to int | 51 | S2-1 | V+S |
| 33 | Floats as bitvector representation and hex; +oo, -oo, NaN | 51 | S2-1 | V+S |
| 34 | Algebraic and record values in Why3 syntax | 51 | S2-1 | V+S |
| 35 | Maps in function-literal syntax | 51–52 | S2-1, S2-2 | V+S |
| 36 | The `test_map` example: `x = [|1 => 3; _ => 0|]`, so result[0] = result[1] = 3 | 51–52 | S2-3, S2-4 | V+S |
| 37 | "result of call" values are also shown | 52 | S2-4 | V+S |
| 38 | Limitation: polymorphism and monomorphisation break counterexamples, notably for `array.Array` | 52 | S2-5 | V+S |
| 39 | The limitations list is non-exhaustive and under active development | 52 | S2-5 | V ("known problem for now") |
| 40 | Pointers to the implementation papers and to the API for counterexamples | 52 | — | *dropped*: publications may not be named; the API is another topic |
| 41 | `why3 execute [options] <file> <expr>`, `--use=<M>`, the `myfile.mlw --use=Mod1 'f 42'` example | 62 | S4-1 | V+S |
| 42 | The result and the modified global mutable variables are printed | 62 | S4-1, S4-3 | V+S |
| 43 | `--rac` checks assertions, function contracts and loop invariants | 62 | S4-4 | V+S |
| 44 | RAC strategy 1: reduce with `compute`; true valid, false invalid | 62 | S4-4 | V+S |
| 45 | RAC strategy 2: if irreducible and `--rac-prover` is given, use the prover | 62–63 | S4-4 | V+S |
| 46 | A wrong annotation stops execution and reports the contradiction | 62 | S4-4 | V+S |
| 47 | An uncheckable annotation lets execution continue, unless `--rac-fail-cannot-check` | 62–63 | S4-4 | V+S |
| 48 | `--real=<emin>,<emax>,<prec>`: interval arithmetic with floating-point bounds; single precision -148,128,24; default -16493,16384,113; needs MPFR | 63 | S4-5 | V+S |
| 49 | `--rac-prover` takes a prover name with optional version and alternative, e.g. `Alt-Ergo,2.6.0` | 63 | S3-6 | S |
| 50 | `--rac-timelimit`, `--rac-memlimit`, `--rac-steplimit` for execute | 63 | S4-4 | S |
| 51 | `--rac-try-negate` for execute | 63 | S3-6, S4-4 | V (S3-6) + S |
| 52 | RAC does not check type invariants yet | 63 | S4-4 | V+S |
| 53 | Interpreting WhyML: the `test ()` function for max_sum | 112 | S4-2 | V+S |
| 54 | `why3 execute maxsum.mlw --use=MaxAndSum 'test ()'` prints `(45, 10)` and an empty `globals:` line | 112 | S4-2, S4-3 | V+S |
| 55 | The interpreter optionally supports RAC | 112 | S4-4 | V+S |
| 56 | Testing by execution is possible before or after proving (from the max_sum note, p. 18) | 18 | S4-3 | V |
| 57 | Counterexamples exported as JSON following a published schema | 181 | S5-1 | V+S |
| 58 | Top level: array of {filename, model} | 181 | S5-1, S5-2 | V+S |
| 59 | model: list sorted by file and line; each entry has `line` (a string), `is_vc_line`, `model_elements` | 181–182 | S5-1, S5-2 | V+S |
| 60 | `is_vc_line`: true when the line is the source element the VC comes from | 182 | S5-2, S5-3 | V+S |
| 61 | Element fields: `attrs`, `kind`, `location`, `lsymbol` {name, attrs, loc}, `value` | 182 | S5-1, S5-3 | V+S |
| 62 | `value`: `value_concrete_term`, `value_term`, `value_type` | 182 | S5-1, S5-3 | V+S |
| 63 | Location: `"NO_LOC"` or {file-name, start-line, start-char, end-line, end-char} | 183 | S5-3 | S |
| 64 | Types: null, `Tyvar`, `Tyapp` {ty_symbol, ty_args} | 183 | S5-3 | S |
| 65 | Logical terms (`Tvar`, `Tconst`, `Tapp`, `Tif`, `Teps`, `Tfun`, `Tquant`, `Tbinop`, `Tnot`, `Ttrue`, `Tfalse`, `Tlet`, `Tcase`) | 184–188 | S5-3 | V ("the value as a logical term"); the constructor list *dropped*: pure reference |
| 66 | Concrete terms tagged {type, val}; kinds Integer, Real, Fraction, BitVector, Float, Boolean, String, Var, Record, Proj, FunctionLiteral, If, Apply, Epsilon, Quant, Binop, Not, Function | 188–193 | S5-1, S5-3 | S (+V summary) |
| 67 | Integer: `int_value` and `int_verbatim` strings; Real and BitVector similarly carry verbatim text; Float special values or sign/exponent/mantissa plus hex | 189–190 | S5-3 | V (Integer) + S |
| 68 | FunctionLiteral: `funliteral_elts` (indice, value) and `funliteral_others` | 192 | S5-3 | V+S |
| 69 | Schema slip: FunctionLiteral's `required` lists `array_elts`/`array_others` | 192 | S5-4 | V+S |
| 70 | Schema slip: recursive `"$ref": "#"` points to the whole document | 183–193 | S5-4 | V+S |
| 71 | Schema slips, minor: unanchored float patterns; `kind` values not listed (only a source-file pointer); `Tlet`/`Tcase` are opaque strings | 182–193 | S5-4 | S (Tlet/Tcase: Appendix C only) |
| 72 | The schema's file path in the distribution and the pointer to `model_parser.mli` | 181–182 | — | *dropped*: distribution paths are not shown on screen |

72 rows; 6 dropped in whole (rows 3, 5, 6, 40, 72, and the constructor list in row 65): three as duplicates of material taught earlier in the series (the prove pipeline's first nine steps, its general options, `--sub-goal`), two because they name publications or distribution paths, and one as pure reference. The session-file DTD on pp. 180–181 is outside this part's range.

---

## Appendix B: Checks

All run with `python3 -I`; Why3 is not installed and was not run.

| Script | What it checks | Result |
|---|---|---|
| `check/part12-values.py` | `test_ce`: x = 0, y = 3 meets the precondition; x becomes 3; the failure is the lower bound 17 ≤ x; 99 of the 165 starting states fail, all at the lower bound, and the model is the smallest. `test_map`: `Map.set x 0 3` on `[|1 => 3; _ => 0|]` gives `[|0 => 3; 1 => 3; _ => 0|]`, so result[0] = result[1] = 3. Pause S2-3: over every x with values in −2…5 at indices 0, 1 and the default, the postcondition fails exactly when x[1] = 3. The printed function literals parse back to those maps. | 528 checks passed |
| `check/part12-checkce.py` | A toy `--check-ce`: concrete and abstract runs of `incr`/`main` with the model as oracle. Weak `incr` contract: concrete passes, abstract fails, verdict *underspecified*, for every model the prover could give (a in −3…3, small r1 > a, r2 > r1, r2 ≠ a + 2). One call to `incr`: *does not comply*. Exact contract with a spurious model: *sorry*. An undecidable annotation: *could not be verified*. Concrete stuck plus abstract failure: *either*. A loop with the weak invariant `0 <= i`: *underspecified*; with `0 <= i <= n`, no abstract run fails. | 189 checks passed |
| `check/part12-execute.py` | `test ()` = (45, 10); the loop invariant `!sum <= i * !max` holds at every iteration and at exit (what `--rac` would check), and the postcondition holds. RAC verdict rules: reduction first, then the RAC prover, then continue or (with `--rac-fail-cannot-check`) stop. `--real` triples: -148,128,24 is binary32 in MPFR's convention; -16493,16384,113 is binary128 (quadruple), not x87 long double (-16444,16384,64). | 26 checks passed |
| `check/part12-json.py` | The illustrative JSON of S5-2/S5-3 round-trips; one file; lines sorted; line is a string; exactly one `is_vc_line`, on the `ensures` line; x's location spans `x`; x and result decode to the right maps and result = `Map.set x 0 3`. A small validator (type, properties, required, items, oneOf, pattern, `$ref`) with the schema fragments as printed rejects the illustration, and only for the two slips: the FunctionLiteral `required` names, and `"$ref": "#"` resolving to the top-level array (a nested Integer and `map int int` fail). With both fixed it validates; with only the names fixed it still fails. `^NaN` also accepts `NaNo`. | 20 checks passed |

The five-verdict decision rule in `part12-checkce.py` (and the lamp grid of S3-3) is a reconstruction: the source describes each verdict but gives no table of when each applies. The rule used matches every description.

---

## Appendix C: Source notes and corrections

1. **Garbled sentence (p. 43):** "When the selected prover has alternative counterexample, the prover is instructed to generate a model". Read with p. 50, it means "when the selected prover is configured with its *counterexamples* alternative". S1-2 says so.
2. **Unclear footnote (p. 43):** "The relevant function is generally only defined, when the counterexample is not generated for the VC of the complete program, for example by applying a split transformation using --apply-transform=split_vc." Read as: `--check-ce` needs a single function to execute, which is identified when the goal has been split down to one function's VC. S3-6 states it as a tip ("works best when the goal belongs to a single function, so split the goal first"), not as a rule.
3. **Verdict conditions:** the source describes the five verdicts but not when "either" applies or how the two runs combine. The video says only what each verdict means; the S3-3 grid is labelled a reading aid, and the check script's rule is a reconstruction (Appendix B).
4. **"Displayed on the standard input" (p. 62):** should be standard output. The video says "prints".
5. **En dash (p. 62):** "–rac-fail-cannot-check" in the prose is the option `--rac-fail-cannot-check`, as the options list on p. 63 spells it.
6. **"Long double-precision (128-bits)" (p. 63):** the default triple -16493,16384,113 is IEEE binary128, quadruple precision; x87 long double has a 64-bit significand. Checked in `part12-execute.py`; corrected on screen in S4-5.
7. **`--rac-memlimit`** exists for `execute` (p. 63) but is not listed among the prove options for `--check-ce` (p. 42). The video lists it only with execute (S4-4).
8. **Duplicate value in the screenshot (p. 51):** the Counterexample tab shows `(* x : int = 3; x : int = 3 *)` after the `ensures` line, x twice. Shown as copied (*example output*), not explained.
9. **Line number in the map example (p. 52):** "result of call at line 7, characters 5-18" doesn't match the six-line listing printed above it (the call is on its sixth line), presumably because the real file has another line. S2-4 shows the comment without the line number ("result of call …"); the JSON illustration numbers the listing as printed.
10. **Typo (p. 52):** "This is current an issue" for "currently". Not shown.
11. **Schema, FunctionLiteral (p. 192):** `"required": ["array_elts","array_others"]`, but the properties are `funliteral_elts` and `funliteral_others`. A strict validator rejects every map value. Shown as *corrected* in S5-4; checked in `part12-json.py`.
12. **Schema, recursive references (pp. 183–193):** `"$ref": "#"` inside `type`, `term` and `concrete_term` refers to the schema's root (an array of files), not to the definition it sits in. Nested values can never validate. Shown as *corrected* in S5-4 (`#/$defs/concrete_term`, `#/$defs/term`, `#/$defs/type`); checked.
13. **Schema, minor:** the Float patterns (`^Infinity`, `^Plus_zero`, `^Minus_zero`, `^NaN`, `^Float_value`) lack a closing `$`; `Tlet` and `Tcase` are opaque strings; `kind` has no listed values (only a pointer to a source file); no field anywhere is `required` at the top two levels. The first two are noted on screen in S5-4.
14. **"indice"** is the schema's key for a function-literal index (not "index"). Shown as is.
15. **How to export the JSON** isn't stated next to the schema. The video says only that counterexamples "can be exported as JSON" and, separately, that `--json` prints `why3 prove`'s output as JSON; it doesn't claim the two are the same switch.
16. **Prover name syntax:** the command-line forms `-P CVC4,1.7,counterexamples` (S1-2, S3-6) follow the "name, version, alternative" comma form the source gives for `--rac-prover`; labelled *illustration*.
17. **The `incr`/`main` example** (S3-2, S3-4, S3-5) and the abstract-run picture are written for the video, as the source has no worked `--check-ce` example; labelled *illustration* and checked.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped the device lines of Parts 1–11 of this series and the 185 `OUTLINE.md` files under `products/`:

- **A model note pinned to the source, then tried for real** (Part 1, S6-3, the series' only earlier counterexample slide): replaced by a lanyard's second badge (S1-2) and a theatre prompter (S3-1).
- **Bins for the answers** (Part 1) and **a split-flap board** (26 outlines): the eight answers come from a fortune-teller's eight-ball (S1-1).
- **Tracing paper** (18 outlines, including *The Ghost Heap*) and **a zipper** (13) for comments interleaved with code: replaced by lyrics set between staves (S1-4).
- **A wanted poster** (*Verified Rust* part 1, a loop-invariant outline) for the opening: replaced by a returned test paper (S0-1).
- **Stepping stones** (13 outlines) and **lanterns** (Part 7's sky lantern) for the recurring progress element: replaced by a rope ladder (S0-2, S6-1).
- **Corridors** (14) for the three ways to ask: replaced by three bell-pulls ringing one bell (S1-3).
- **Parking bays** (9), **a street of houses** (*Chip to Grip*) and **mailboxes** (Part 10) for a function literal: replaced by garden plots (S2-2).
- **Lockers** (4), **pigeonholes** (8), **cups** (Part 2) and **an abacus** (*Draw the Line*, *Pause and Sort*, *Ask the Neighbours*) for the two map cells: replaced by birdhouses (S2-3, S2-4).
- **A see-saw** (10) and **scale weights** (Part 4) for result[0] = result[1]: replaced by the birdhouses' equals sign.
- **A cookie cutter** (*Close Enough*, *Pause and Map*) and **a photocopier** (Part 4) for monomorphisation: replaced by a pasta machine (S2-5).
- **A running track** (*Written, Never Run*; *Pure and Total*, Creusot outlines) and **a relay baton** (Part 4) for the two runs: replaced by paper boats in two gutters (S3-4).
- **A funnel** (11) for tightening a contract: replaced by a ring sizer (S3-5).
- **A railway semaphore** (6), **a turnstile** (18), **a toll booth** (Part 10) and **a ticket punch** (Part 10) for RAC verdicts: replaced by a lift bridge (S4-4).
- **Calipers** (15), **tweezers** (7) and **brackets closing round the number line** (Part 3) for interval bounds: replaced by a nutcracker (S4-5).
- **Nested cards** (Part 4), **tree rings** (Part 11), **a bento** (Part 9) and **a drawer** (Part 1) for the JSON's layers: replaced by a tiered cake (S5-1).
- **A camera shutter** (17) and **a keyhole** (Part 3, *Proving Programs*) for narrowing to the VC line: replaced by a porthole (S5-3).
- **An erratum slip** (Part 8) for the schema's slips: replaced by sewing-pattern pieces whose notches miss (S5-4).
- **A desk calculator**, **till receipts** (Parts 10, 4) and **a tide gauge** (Part 2) for summing max_sum: replaced by skittles with a running tally and a crown (S4-2, S4-3).
- **A music box** (Part 8) and **a player piano** (*What Actually Runs*) for the interpreter: replaced by a gumball machine (S4-1).
- Kept clear of the other parts written alongside this one: no factory, compiler or translation imagery (extraction, drivers), no coffee or pointer-arrow imagery (C and Java), no dialect or phrasebook imagery (other input languages), no workshop or hand-off imagery (interactive provers), and no building-block imagery (the library interface).
