# Proved, Then Compiled *(working title)*
### From a proved WhyML program to running OCaml: the extract command, mathematical versus 63-bit integers, one symbol or its whole closure, flat and modular output, functors built from scopes, drivers of your own; and on the prover side, driver files, the configuration file and a driver for your own theory

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): compiling WhyML to OCaml (PDF pp. 112–116), the extract command (pp. 63–64), and prover detection, the configuration file, prover drivers and drivers for user theories (pp. 152–156, with the driver dependency figures on pp. 153–155 redrawn from page images).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. It makes no promise of later videos. It assumes the viewer has written a small WhyML function with a contract and seen its goals go green, and knows a little OCaml (a `let`, a list, compiling a file). It re-teaches in one line anything else it leans on: the max_sum program, the amortized queue, what a scope is, and what an SMT solver is.
- **Review only.** Why3 and OCaml are not installed and are not run. Every command and every piece of generated OCaml on screen is copied from the source. Anything written for the video (the three functor layouts, the printed `sum=45, max=10`, the illustrative configuration lines, the 16-bit value) is labelled *illustration*. The dependency closure, the driver substitution, the functor rule, the configuration lookup, the bit extraction and the max_sum result are checked by `check/part13-*.py` (Appendix B).
- **Dated material is shown as dated.** The bit-vector example attaches its driver to CVC4; CVC4's successor is cvc5, and the narration says so once. The build tool in the example is `ocamlbuild`; the narration calls it "the example's build tool" and says any OCaml build will do, provided ZArith is linked. Coq is now called Rocq ("Coq, now Rocq" is said once).
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-3, S3-4, S5-8), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures (the rocket, the cookie press, the stock pot, the seabed, the pastry case, the camera, the lace-maker's pattern card, the radio, the water towers, the field guide, the train, the xylophone, the switches, the helmets) are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown or obsolete (#e0a84a); red cross = invalid; grey clock = timeout. Here it marks the proved program in S0-1 and the verdicts in S3-5.
  - **The charm bracelet**: a fine chain with five charms, one per part of the video: a cookie press (*extract and run*), a ladle (*choose what*), a pastry case (*functors*), a fill-in card (*your own driver*), a radio (*prover drivers*). Built in S0-2; at each section's first slide (S1-1, S2-1, S3-1, S4-1, S5-1) a small copy in the top-right corner lights that section's charm; all five are called back in S6-1.
  - **The max_sum program** (sum and maximum of an array; re-taught in one line in S0-1), used for the first extraction in S1.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `linearGradient` | S1-4 | mathematical integers have no end: the open-water lane fades off with no far wall |
| `lightTrail` | S2-4 | `--recursive` follows dependencies: create and the queue type are pulled up after enqueue, streaking light |
| `uvTranslate` | S2-5 | flat extraction with no `-o`: the code streams past on standard output, wrapping as it scrolls |
| `pattern` | S3-3 | the pattern you must follow: the scope layout pricked into a lace-maker's pattern card |
| `cylinder` | S5-4 | the configuration lookup: a rotary card drum turning through the places Why3 looks, in order |
| `xyTranslate` | S5-9 | msb as a shift: the high eight bits slide eight places down into the low positions |

  `linearGradient`, `lightTrail`, `pattern` and `cylinder` are this part's four fresh effects. `xyTranslate` was used once before in this series (Part 1, S6-1) for a camera travelling along the prove pipeline; here it moves content, not the camera, and means a bit shift. `uvTranslate` was used once before (Part 2, S1-4) for a printing roller stamping out clones; here the texture is a stream of program text scrolling on standard output.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12.9 min: 7 sections, 28 beats, about 10,000 characters of narration at about 13.5 characters a second (≈ 12.4 min), plus three 4 s pauses and about 0.6 s between scenes. Option lists and the driver graphs are shown in full on screen and spoken in summary (Appendix A says which). Nothing important is dropped. |
| **Assumed audience** | Someone who has proved a small WhyML program and wants to use it: run it, ship it inside an OCaml project, or make a prover understand a function of their own. They read OCaml but don't know how Why3 talks to compilers or provers. |
| **Thesis** | A proved WhyML program becomes ordinary OCaml through `why3 extract`, and what decides every line of that OCaml is a **driver**: a plain file that says how each symbol is printed. The same idea faces the provers: each prover has drivers that print goals in its dialect, a configuration file says which driver goes with which prover, and you can add rules of your own on either side. |
| **One-line answer** | Extract with a driver; pick a symbol, a module or a file; and when a symbol should print as something you already have, write the rule yourself. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **extraction** (translating a WhyML program into another language, specifications left out), **driver** (a file of rules saying how each symbol is printed for one target);
- **ZArith** (OCaml's arbitrary-precision integer library, type `Z.t`), **63-bit integers** (OCaml's native `int` on a 64-bit machine);
- **entry point** (the file, module or symbol you ask to extract), **recursive extraction**, **flat** and **modular** output;
- **scope** (a named group of declarations inside a module), **functor** (an OCaml module that takes modules as parameters), **non-defined symbol** (an abstract type, a function signature or an exception);
- **prover driver**, `.drv` / `.gen` / `.aux`, **why3.conf**, **section**, **extra configuration file**;
- **bit-vector**, **extract** (the SMT-LIB operation that takes a range of bits).

### Notation on screen
- Commands in JetBrains Mono on dark slate cards, each starting with `$` only where the source writes one.
- WhyML and OCaml in JetBrains Mono, at most 12 lines a card; WhyML cards carry a small green *WhyML* tab, OCaml cards an orange *OCaml* tab. Driver and configuration files carry a sand *driver* or *config* tab.
- Code is copied exactly from the source, including `->`, `<>` and `/\`. In prose ≤ ≥ ≠ and ⇒ (never ⟹).
- Bits are written most significant first, in groups of four, with bit numbers 15 … 0 above them.

---

## S0. Opening (~0.9 min)

### S0-1 · Proved is not the same as running
**VO:** Here is a proved program. It takes an array and returns its sum and its maximum, and every goal is green. But a prover never runs your code; it only reads it. To use the program, Why3 can translate it into OCaml, which you compile like any other OCaml. The file that steers that translation is called a driver. And drivers have a second job, on the other side: they translate your goals for each prover.

*Animation, slide S0-1 · Proved is not the same as running*
- **The device: a rocket on a launch pad.** A rocket stands on its pad (*illustration*); painted up its side is the signature `let max_sum (a: array int) (n: int) : (int, int)`, and on the pad's inspection board a column of goal-status chips, all green ✓.
- On "never runs your code" nothing moves; the sky above is an empty dotted outline labelled *running*.
- On "translate it into OCaml" the engines light and the rocket lifts off into the sky, which fills in and is labelled *OCaml*. Its exhaust leaves a curved white plume.
- On "called a driver" the guidance fins light sand-coloured and take the label *driver*.
- On "a second job" the view widens: on a second pad nearby, small goal cards rise one after another on narrow sounding rockets into a different sky, labelled *provers*, each with the same sand fins.

### S0-2 · Title: Proved, Then Compiled
**VO:** So: proved, then compiled. First, extracting one file and running it. Then choosing exactly what to extract, and what comes with it. Then functors, built from scopes. Then a driver of your own. And last, the drivers and the configuration on the prover side, where you can teach a prover about your own functions.

*Animation, slide S0-2 · Title*
- **The device: a charm bracelet.** The title *Proved, Then Compiled* sets at the top. A fine chain draws across the board below it, and on each clause one charm drops onto the chain and swings to rest: a cookie press (*extract and run*), a ladle (*choose what*), a pastry case (*functors*), a fill-in card (*your own driver*), a radio (*prover drivers*). Each charm's label writes under it as it settles.
- The goal-status key (series element) sits small at the lower left: green ✓ proved, amber ? unknown or obsolete, red ✗ invalid, grey clock timeout.

---

## S1. Extract, compile, run (~2.2 min)

### S1-1 · One command
**VO:** The command is why3 extract. Give it a driver with dash capital D, then the WhyML file, then an output file with dash o. Here the driver is ocaml64. A driver says how each theory and module of the standard library turns into OCaml: which OCaml type stands for an array, which function does addition. The sixty-four means it assumes a 64-bit machine. Afterwards, max_sum dot ml holds OCaml code for the function max_sum. Swap the driver, and you can target another language; here, it's OCaml.

*Animation, slide S1-1 · One command*
- **The device: a cookie press with an interchangeable disc.** The bracelet in the corner lights its cookie-press charm.
- A command card types:
  ```
  why3 extract -D ocaml64 maxsum.mlw -o max_sum.ml
  ```
  Beside it, a cookie press (*illustration*): its barrel is filled with dough labelled `maxsum.mlw`.
- On "Give it a driver" a disc slides into the nozzle end and clicks: it is stamped `ocaml64`, and its cut-outs carry small mappings (*illustration*): `array → array`, `+ → Z.add`, `int → Z.t`. The `-D ocaml64` part of the command underlines in sand.
- On "a 64-bit machine" a small *64-bit* mark lights on the disc's rim.
- On "max_sum dot ml" the plunger presses; a shaped piece drops onto a tray labelled `max_sum.ml`, and `-o max_sum.ml` underlines.
- On "Swap the driver" the disc slides half out, showing a second disc behind it marked only *another language*, then clicks back to `ocaml64`.
- Small under the card: long form `--driver=<driver>`.

### S1-2 · What comes out
**VO:** What comes out is just the code. The requires clauses, the postcondition, the loop invariant: everything only the proof needed is left out of the OCaml. The program is correct because you proved it, not because it checks anything at run time. There's one change you have to know about. Why3's int is a mathematical integer, with no upper bound. So it becomes Z dot t, the arbitrary-precision integers of a library called ZArith.

*Animation, slide S1-2 · What comes out*
- **The device: lights out on glow-in-the-dark paint.** A WhyML card shows max_sum, copied from the source:
  ```
  let max_sum (a: array int) (n: int) : (int, int)
    requires { n = length a }
    requires { forall i. 0 <= i < n -> a[i] >= 0 }
    returns  { sum, max -> sum <= n * max }
  = let sum = ref 0 in
    let max = ref 0 in
    for i = 0 to n - 1 do
      invariant { !sum <= i * !max }
      if !max < a[i] then max := a[i];
      sum := !sum + a[i]
    done;
    !sum, !max
  ```
- On "left out of the OCaml" the board's lights go down. The code lines glow pale green, painted in luminous paint; the `requires`, `returns` and `invariant` lines were painted in ordinary paint and vanish into the dark.
- On "not because it checks anything at run time" a caption sets under the glowing lines: *no contract checks in the extracted code*.
- On "a mathematical integer" each `int` in the glowing signature pulses amber. On "Z dot t" they re-letter one by one as `Z.t`, and a tag hangs beside the card: *ZArith: arbitrary-precision integers*. Under it, the shape this gives (*illustration, the type main.ml relies on*):
  ```
  max_sum : Z.t array -> Z.t -> Z.t * Z.t
  ```

### S1-3 · Calling it from OCaml
**VO:** To run it, write a small main dot ml. It builds the array, converting each number with Z dot of_int. It calls max_sum, from the module Max_sum, with ten as the length, and prints both results. Then build the two files together. The example's build tool is ocamlbuild, with dash pkg zarith, because the integers come from ZArith. Run the program, and it prints sum equals forty-five, max equals ten.

*Animation, slide S1-3 · Calling it from OCaml*
- **The device: a two-piece flute fitted at its joint.** The two pieces of a flute (*illustration*) lie apart: the head joint is `max_sum.ml` (its text too small to read, the word `max_sum` legible along the tube); the body carries a card, `main.ml`, copied from the source:
  ```
  let a = Array.map Z.of_int [| 9; 5; 0; 2; 7; 3; 2; 1; 10; 6 |]
  let s, m = Max_sum.max_sum a (Z.of_int 10)
  let () = Format.printf "sum=%s, max=%s@." (Z.to_string s) (Z.to_string m)
  ```
  Each phrase underlines on its words: `Z.of_int`, `Max_sum.max_sum`, `(Z.of_int 10)`, `Z.to_string`.
- On "build the two files together" the head joint slides into the body and twists home; the joint ring between them is labelled `-pkg zarith`, and a command card types:
  ```
  ocamlbuild -pkg zarith main.native
  ```
- On "Run the program" the assembled flute reads `main.native` along its body; it plays one note, and the note prints as one line: `sum=45, max=10` (*illustration: computed, see Appendix B*).

### S1-4 · Native integers instead
**VO:** Arbitrary precision never overflows, but it is slower than OCaml's own integers. For native integers, write the program with Why3's 63-bit types instead: integers from mach dot int dot Int63, and arrays from mach dot array dot Array63. Those types are bounded, so each arithmetic step comes with a proof that it stays in range. That's the trade: ZArith is exact, and costs speed; 63-bit integers are fast, and cost proofs.

*Animation, slide S1-4 · Native integers instead*
- **The device: an open-water lane and a pool lane. `linearGradient`, the video's only one.** Two swim lanes run away from the viewer (*illustration*). The left lane is labelled `int → Z.t (ZArith)`; its rope lines run on and on, and `linearGradient` fades the water from bright near the viewer to nothing at the top of the frame: no far wall ever appears.
- The right lane is labelled `mach.int.Int63 → OCaml int`, with `mach.array.Array63 → OCaml array` beneath. It ends at a hard wall, and on the wall: *max 4 611 686 018 427 387 903 (2⁶² − 1)*.
- On "each arithmetic step comes with a proof" a swimmer in the right lane reaches a buoy at each length, and at each buoy a small amber ? goal chip appears and turns green ✓: *stays in range*.
- On "That's the trade" two captions set under the lanes: left *exact · slower*, right *fast · more goals to prove*.

---

## S2. Choosing what to extract (~2.2 min)

### S2-1 · A file, a module or a symbol
**VO:** You don't have to extract a whole file. The extract command takes three kinds of target. A file name extracts every module in it. f dot M extracts only module M of file f. And f dot M dot s extracts one symbol: a function, a type or an exception. For those last two, add dash capital L and a directory, to say where to find the file.

*Animation, slide S2-1 · A file, a module or a symbol*
- **The device: serving from a stock pot.** The bracelet lights its ladle charm. A stock pot labelled `f.mlw` sits on a stove (*illustration*); inside, three bowls' worth of soup, each a module, one labelled `M`.
- On "A file name" the whole pot tips into a tureen; command card: `why3 extract -D <driver> f.mlw`.
- On "only module M" a ladle lifts one bowlful: `why3 extract -D <driver> -L <dir> f.M`.
- On "one symbol" a teaspoon lifts a single piece from that bowl: `why3 extract -D <driver> -L <dir> f.M.s`, with the tag *s: a function, a type or an exception*.
- On "where to find the file" the stove's knob lights, labelled `-L <dir>`: the place the pot stands.

### S2-2 · Just enqueue
**VO:** Take an amortized queue: a front list and a reversed rear list, with both lengths stored, and the rule that the front is never shorter than the rear. Its enqueue calls a smart constructor, create, which rebuilds the queue when the rule would break. Extract just the symbol enqueue, and you get three lines of OCaml. The list cons becomes OCaml's double colon. Plus one becomes Z dot add with a one. The queue's type parameter moves to the front. And the postcondition is gone.

*Animation, slide S2-2 · Just enqueue*
- **The device: Scrabble tiles lifted and re-laid.** A Toolkit card at the left re-teaches the queue in one line (*illustration*): `front ++ reverse rear`, *lengths stored*, *invariant: length front ≥ length rear*.
- A command card types:
  ```
  why3 extract -D ocaml64 -L . aqueue.AmortizedQueue.enqueue -o aqueue.ml
  ```
- Below it, the WhyML enqueue from the source is laid out as letter tiles on a rack:
  ```
  let enqueue (x: 'a) (q: queue 'a) : queue 'a
    ensures { sequence result = sequence q ++ Cons x Nil }
  = create q.front q.lenf (Cons x q.rear) (q.lenr + 1)
  ```
- On "double colon" the tiles `Cons x q.rear` lift and re-lay as `x :: (q.rear)`. On "Z dot add" the tiles `q.lenr + 1` lift and re-lay as `Z.add (q.lenr) (Z.of_string "1")`. On "moves to the front" `queue 'a` swaps its two tiles to `'a queue`. On "the postcondition is gone" the whole `ensures` row of tiles slides off the rack into the box lid.
- The rack now reads the OCaml from the source:
  ```
  let enqueue (x: 'a) (q: 'a queue) : 'a queue =
    create (q.front) (q.lenf) (x :: (q.rear))
      (Z.add (q.lenr) (Z.of_string "1"))
  ```

### S2-3 · Pause: what is missing?
**VO:** That is the whole of aqueue dot ml. Give it to the OCaml compiler, and it refuses. Which two names does the file use but never define? Your turn. <gap 4>

*Animation, slide S2-3 · Pause*
- **The device: a table set with two empty chairs.** The three-line OCaml listing sits on a card above a small dinner table (*illustration*). `enqueue` sits at the head; two chairs stand empty, each with a blank place card: *?* and *?*.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S2-4 · Answer, and --recursive
**VO:** create, and the type queue. Extracting one symbol gives you only that symbol. Add dash dash recursive, and Why3 follows the dependencies: first the record type, then create, then enqueue, each defined before it's used. Nothing else comes along. Not empty, head or tail. And not sequence, which only the specification uses. Now it compiles, provided ZArith is there. Notice what is still missing: the queue's invariant. It was proved, so the code never checks it.

*Animation, slide S2-4 · Answer, and --recursive*
- **The device: a line that hauls up enqueue, and what is tied to it. `lightTrail`, the video's only one.** The place cards fill: `create` and `'a queue`.
- The table fades; the module is now a seabed (*illustration*) with seven shells on the sand, each labelled with a declaration: `queue`, `sequence`, `empty`, `head`, `create`, `tail`, `enqueue`. The command card gains `--recursive`.
- On "follows the dependencies" a fishing line hooks `enqueue` and hauls it up. Two finer lines are tied to it, and `queue` and `create` rise behind it, each streaking a light trail through the water (`lightTrail`). At the surface they settle in order: `queue`, `create`, `enqueue`.
- On "Not empty, head or tail" those three shells stay on the sand, unlit. On "only the specification uses" `sequence` gets a tag: *specification only*.
- The extracted file, copied from the source, shows in two cards as the shells surface: first the type,
  ```
  type 'a queue = {
    front: 'a list;
    lenf: Z.t;
    rear: 'a list;
    lenr: Z.t;
    }
  ```
  then create, with enqueue beneath it,
  ```
  let create (f: 'a list) (lf: Z.t) (r: 'a list) (lr: Z.t) : 'a queue =
    if Z.geq lf lr
    then
      { front = f; lenf = lf; rear = r; lenr = lr }
    else
      let f1 = List.append f (List.rev r) in
      { front = f1; lenf = Z.add lf lr; rear = []; lenr = (Z.of_string "0") }
  let enqueue (x: 'a) (q: 'a queue) : 'a queue =
    create (q.front) (q.lenf) (x :: (q.rear))
      (Z.add (q.lenr) (Z.of_string "1"))
  ```
  `List.append` and `List.rev` underline, with the note *from the driver: `++` and `reverse`*.
- On "the queue's invariant" a faint dashed line where the WhyML `invariant { … }` would sit under the type card, captioned *proved, not checked at run time*.

### S2-5 · Flat or modular
**VO:** There are two layouts. Flat is the default: everything goes into one file, and if you leave out dash o, the code is printed to standard output. Modular puts each module in its own file. Then dash o is required, and it must name a directory that already exists. Recursive works with either.

*Animation, slide S2-5 · Flat or modular*
- **The device: a stream on the left, a knife block on the right. `uvTranslate`, the video's only one.** Left half, headed `--flat` *(default)*: a terminal window labelled *standard output*. On "printed to standard output" program text streams up through it, the texture scrolling and wrapping endlessly (`uvTranslate`): no `-o`, so nowhere to keep it. On "into one file" (replayed as a caption) a single file `aqueue.ml` slides under the window and the stream pours into it: `-o <file>`.
- Right half, headed `--modular`: an empty knife block standing on a counter, its base labelled `-o <directory>` *(must already exist)*. On "its own file" knives slide into its slots one per module, each blade engraved in the `f__M.ml` form (*illustration*: `aqueue__AmortizedQueue.ml`, `bst__BST.ml`).
- On "Recursive works with either" a small `--recursive` tag clips first to the terminal, then to the knife block.

---

## S3. Functors from scopes (~2.1 min)

### S3-1 · No functors, only scopes
**VO:** OCaml has functors: modules that take other modules as parameters. Why M L has no functors, and no sub-modules either. What it has are scopes, which group declarations under a name. So a functor is written as a pattern of scopes. Here is a binary search tree. Scope Make holds the tree. Inside it, scope Ord declares a type t and a compare function, without defining either. That inner scope is the parameter.

*Animation, slide S3-1 · No functors, only scopes*
- **The device: a pastry case baked blind.** The bracelet lights its pastry-case charm.
- The BST from the source, in two cards (specifications omitted in the source too):
  ```
  module BST
    scope Make
      scope Ord
        type t
        val compare : t -> t -> int
      end
      type elt = Ord.t
      type t = E | N t elt t
      use int.Int
  ```
  ```
      let rec insert (x: elt) (t: t)
      = match t with
        | E -> N E x E
        | N l y r ->
            if Ord.compare x y > 0 then N l y (insert x r)
            else N (insert x l) y r
        end
    end
  end
  ```
- On "Scope Make holds the tree" a pastry case (*illustration*) bakes around the cards: its crimped rim follows `scope Make … end`.
- On "scope Ord declares" the `scope Ord` lines sit in the case's well, drawn dashed, weighed down with ceramic baking beans: `type t` and `val compare` are *declared, not defined*. A label: *the filling comes later: the parameter*.
- On "no sub-modules" (replayed as a caption) a small note: *a Why M L file is a list of modules; a module is a list of declarations, grouped by scopes*.

### S3-2 · What OCaml gets
**VO:** Extract it with dash dash modular, and scope Make becomes a real OCaml functor. Its parameter, Ord, is a signature with the type t and compare. The body holds the tree type and insert. That's the same shape as OCaml's own Set and Map, which take an ordering as their parameter. Two details. compare returns Z dot t here, because it returned int in Why M L. And this insert keeps duplicates: an element equal to the root goes left.

*Animation, slide S3-2 · What OCaml gets*
- **The device: a camera body with interchangeable lenses.** A command card types `why3 extract -D ocaml64 bst.mlw --modular -o .`.
- The extracted functor, copied from the source, in two cards:
  ```
  module Make (Ord: sig type t
    val compare : t -> t -> Z.t end) =
  struct
    type elt = Ord.t
    type t =
    | E
    | N of t * Ord.t * t
  ```
  ```
    let rec insert (x: Ord.t) (t: t) : t =
      match t with
      | E -> N (E, x, E)
      | N (l, y, r) ->
          if Z.gt (Ord.compare x y) Z.zero
          then N (l, y, insert x r)
          else N (insert x l, y, r)
  end
  ```
- Beside them a camera body (*illustration*) labelled `Make`, with an empty lens mount labelled `Ord: sig type t val compare … end`. On "Set and Map" two lenses click onto the mount in turn, *integer order* and *string order* (*illustration*); through the viewfinder, a small tree of numbers, then a tree of words.
- On "returns Z dot t" `Z.t` in the signature pulses amber. On "keeps duplicates" the viewfinder's number tree takes a second `5`, which drops to the left of the first.

### S3-3 · The pattern to follow
**VO:** The rule in general. Inside module M of a file f dot mlw, a scope A that contains scopes X, Y and Z becomes module A, taking X, Y and Z as parameters. It's written to the file f, two underscores, M dot ml. The parameter scopes may hold only things that have no definition: abstract types, function signatures and exceptions. And functors come out only from modular extraction.

*Animation, slide S3-3 · The pattern to follow*
- **The device: a lace-maker's pricked pattern card. `pattern`, the video's only one.** A pattern card is pinned to a round lace pillow (*illustration*); `pattern` repeats its prick marks, row on row, across the card. The WhyML shape from the source is drawn on it as regions of the design:
  ```
  module M
    scope A
      scope X ... end
      scope Y ... end
      scope Z ... end
    end
    ...
  end
  ```
  `scope A` is the main region; `X`, `Y` and `Z` are three smaller regions inside it.
- On "becomes module A" bobbins cross thread over the main region, and the finished lace lifts off the pillow in the OCaml shape from the source, its three small regions left open as the parameters:
  ```
  module A (X: ...) (Y: ...) (Z: ...) = struct
    ...
  end
  ```
  and a tag tied to the lace: *file f__M.ml*.
- On "only things that have no definition" pins go into the three small regions but no thread crosses them, and each gets a printed note: *pins only: abstract types · function signatures · exceptions*.
- On "only from modular extraction" the card's envelope reads *`--modular` only*.

### S3-4 · Pause: which ones extract?
**VO:** Three ways to lay out the same tree. With dash dash modular, which of them extract as a functor? Your turn. <gap 4>

*Animation, slide S3-4 · Pause*
- **The device: three easels.** Three numbered easels (*illustration*), each holding a short WhyML layout:
  1. `scope Make` containing `scope Ord` (`type t`, `val compare`), then `type elt = Ord.t`, `type t`, `let rec insert`;
  2. the same, but `scope Ord` also holds a defined function: `let max (x y: t) : t = if compare x y > 0 then x else y`;
  3. no `scope Make`: `scope Ord` sits directly in the module, followed by `type elt`, `type t`, `let rec insert`.
- At "Your turn" the countdown ring starts. Nothing moves.

### S3-5 · Answer
**VO:** Only the first. The second puts a defined function inside Ord, and a parameter scope may only declare. The third has no surrounding scope like Make, so nothing can become the functor. Both are refused, with a complaint about non-defined symbols that can't be extracted.

*Animation, slide S3-5 · Answer*
- **The device: a cabin-bag sizer.** Beside the easels, a metal sizer frame (*illustration*) shaped like the pattern of S3-3: an outer frame (A) with a compartment (the parameter). Each layout is pushed in as a bag.
- Layout 1 slides in and through: green ✓ chip.
- Layout 2 sticks: the `let max` line juts out of the compartment and catches on the frame; red ✗ chip, caption *defined and non-defined mixed*.
- Layout 3 has no outer shell; its contents scatter loose through the frame; red ✗ chip, caption *no surrounding scope*.
- Under both red chips: *error: non-defined symbols cannot be extracted* (*paraphrase*).

---

## S4. A driver of your own (~0.9 min)

### S4-1 · Map a symbol to OCaml you already have
**VO:** Drivers aren't only for the standard library. You can write one that maps your own symbols to existing OCaml. Take a module M with an abstract type elt, a function f that is declared but not defined, and double, which is f x x. A driver file, mydriver dot drv, says: in module file dot M, print the type elt as int, and print f as percent one plus percent two. The percent numbers stand for the actual arguments, in order.

*Animation, slide S4-1 · Map a symbol to OCaml you already have*
- **The device: a fill-in-the-blanks card.** The bracelet lights its fill-in-card charm.
- Two cards, copied from the source. `file.mlw`:
  ```
  module M
    type elt
    val f (x y: elt) : elt
    let double (x: elt) : elt = f x x
    ...
  ```
  `mydriver.drv`:
  ```
  module file.M
    syntax type elt "int"
    syntax val  f   "%1 + %2"
  end
  ```
- On "print f as" the string `"%1 + %2"` lifts off the driver card and grows into a printed fill-in card: *____ + ____*, the first blank captioned *%1: first argument*, the second *%2: second argument*.
- On "the actual arguments" the call `f x x` from `double` sends its two arguments up: `x` writes into the first blank and `x` into the second. The card reads `x + x`.

### S4-2 · Stack the drivers
**VO:** Pass dash capital D twice: first ocaml64, then your driver. The output is: let double, x of type int, returning int, equals x plus x. One restriction. With a custom driver you can't give a file name; name the module you want, here file dot M, with dash capital L saying where the file is.

*Animation, slide S4-2 · Stack the drivers*
- **The device: an optometrist's trial frame.** A command card types, copied from the source:
  ```
  $ why3 extract -D ocaml64 -D mydriver.drv -L . file.M
  ```
- A trial frame (*illustration*) stands in front of the line `let double (x: elt) : elt = f x x`. On "first ocaml64" a lens marked `ocaml64` slots into the frame; the line looks unchanged. On "then your driver" a second lens, `mydriver.drv`, slots in front of it; seen through both, the line reads, copied from the source:
  ```
  let double (x: int) : int = x + x
  ...
  ```
- On "can't give a file name" a ghost command `why3 extract -D ocaml64 -D mydriver.drv file.mlw` appears under the real one and is struck through; `-L . file.M` in the real one underlines.

---

## S5. Drivers on the prover side (~4.2 min)

### S5-1 · One translator per prover
**VO:** The other kind of driver faces the provers. Each prover reads its own input language: SMT-LIB for solvers such as Z3 and cvc5, TPTP for first-order provers such as Vampire, and each proof assistant its own. A prover driver tells Why3 how to work with one prover. Driver files come in three kinds. A dot drv file is a full driver, which the configuration links to a prover. A dot gen file is a shared piece, imported by other drivers. And dot aux files are generated when Why3 itself is built.

*Animation, slide S5-1 · One translator per prover*
- **The device: a radio dial.** The bracelet lights its radio charm. An old radio (*illustration*) with a long tuning dial; the stations along it are driver names: `z3_4_12.drv`, `cvc5.drv`, `alt_ergo.drv`, `vampire.drv`, `coq.drv`.
- On "SMT-LIB" the needle sweeps to `z3_4_12.drv` and the speaker grille shows a line of SMT-LIB (*illustration*): `(assert (not (<= sum (* n max))))`. On "TPTP" it moves to `vampire.drv`: `fof(goal, conjecture, …)`. On "each proof assistant" it moves to `coq.drv`: `Theorem G : …`.
- On "three kinds" three labels slide out under the dial:
  - `.drv` · *a full driver, linked to a prover in why3.conf*
  - `.gen` · *a shared piece, imported by other drivers*
  - `.aux` · *generated when Why3 is built*

### S5-2 · How drivers share
**VO:** Drivers import each other, and the imports form a graph. All six TPTP drivers import one shared file, tptp dot gen. Coq, now Rocq, Isabelle and PVS each have the same small shape: the driver and a realize driver both import a common file, which imports a generated realizations file. The SMT drivers form a dense web. Most import the shared SMT-LIB file plus pieces for bit-vectors, floats or strings, and each counterexample variant imports the driver it extends.

*Animation, slide S5-2 · How drivers share*
- **The device: water towers piping to houses.** *Redrawn and simplified from the source's figures.* An import is a pipe from the shared file (a tower) to the file that imports it (a house).
- On "All six TPTP drivers" one tower, `tptp.gen`, fills, and pipes run to six houses: `eprover.drv`, `iprover.drv`, `metis.drv`, `safeprover.drv`, `spass.drv`, `vampire.drv`.
- On "the same small shape" three identical little systems draw side by side. In each, a tank (`coq-realizations.aux`, `isabelle-realizations.aux`, `pvs-realizations.aux`) is filled by a pump labelled *generated at build time*; it feeds a tower (`coq-common.gen`, …), which pipes to two houses (`coq.drv` and `coq-realize.drv`, and likewise for `isabelle` and `pvs`).
- On "a dense web" the view pulls back to a town: towers `smt-libv2.gen`, `smt-libv2-bv.gen`, `smt-libv2-floats.gen`, `smtlib-strings.gen`, `common-transformations.gen` and `no-bv.gen`, piping to houses `z3_4_12.drv`, `cvc5.drv`, `alt_ergo_smt.drv`, `colibri2.drv`, `alt_ergo.drv` and others, with dozens of pipes crossing. On "each counterexample variant" small annexes (`cvc5_counterexample.drv`, `z3_4_12_counterexample.drv`) pipe from their main house, not from a tower.
- Caption at the end: *the SMT graph alone has 57 driver files*.

### S5-3 · Recognising provers
**VO:** Before any driver is used, Why3 has to find the provers installed on your machine. The data that why3 config uses to recognise them is kept in one file, provers-detection-data dot conf, which is installed with Why3, typically under user local share why3.

*Animation, slide S5-3 · Recognising provers*
- **The device: a field guide.** A field guide (*illustration*) opens on a page of entries, one per prover: a silhouette of the executable, its name, and a line *how to recognise it*. Its cover reads `provers-detection-data.conf`.
- On "why3 config uses" a command card `why3 config` (*illustration*) turns the pages; each prover found on the machine gets a small tick in the margin.
- On "installed with Why3" a shelf label sets under the guide: *Why3's installed data directory*.

### S5-4 · Where the configuration comes from
**VO:** The configuration file is why3 dot conf, and Why3 looks for it in order. First, a file given with the dash dash config option. Then a file named by the environment variable WHY3CONFIG. Then dot why3 dot conf in your home directory; or, for a local build, why3 dot conf at the top of the sources. The first one that exists is used. If none does, Why3 falls back on built-in defaults.

*Animation, slide S5-4 · Where the configuration comes from*
- **The device: a rotary card drum. `cylinder`, the video's only one.** A rotary card file (*illustration*) holds four cards on a drum; `cylinder` wraps the card faces round it as it turns. On each clause the drum turns one card forward:
  1. `why3 --config <file>`
  2. `WHY3CONFIG` *(environment variable)*
  3. `$HOME/.why3.conf` · on Windows `%USERPROFILE%\.why3.conf` · local build: `why3.conf` at the top of the sources
  4. *built-in defaults*
- On "The first one that exists" the drum replays a run (*illustration*): card 1 is blank (no option given), card 2 is blank (variable not set), card 3 lights green, and the drum stops there; card 4 stays turned away.

### S5-5 · Sections and keys
**VO:** The file is made of sections. Each starts with a header in square brackets: either a single name, like main, or a family and an argument, like prover alt-ergo. A section runs until the next header. Inside are lines of the form key equals value, where a value is an integer, a boolean or a quoted string. Some keys may appear several times, and then their order matters. And every command accepts dash dash extra-config, to read more files on top: extra driver rules, for instance.

*Animation, slide S5-5 · Sections and keys*
- **The device: a train of coupled carriages.** A short train (*illustration*) rolls in. Each carriage is a section, its nameboard the header: `[main]`, then `[prover alt-ergo]`. On "runs until the next header" the coupling between carriages lights.
- On "key equals value" the windows fill with lines (*illustration*): `[main]` holds `timelimit = 5`; `[prover alt-ergo]` holds `editor = "emacs"`. A legend on the platform gives the source's three value kinds: `-555` *integer* · `true`, `false` *boolean* · `"emacs"` *string*.
- On "several times" three seats in one carriage show the same key, numbered 1, 2, 3: *order matters*.
- On "extra-config" two more carriages couple on at the back, both with the nameboard `[prover_modifiers]`, from a file labelled `my.conf`. Caption: *also used to ship realizations, proofs of a theory's axioms in an interactive prover*.

### S5-6 · A driver for your own theory
**VO:** Your own theories can have driver rules too. Say a file bvmisc dot mlw declares two functions on 16-bit vectors: lsb, the least significant eight bits, and msb, the most significant eight. To a prover, they're just unknown functions. But SMT solvers with bit-vector support have an extract operation built in. So an extension driver, my dot drv, prints lsb as extract seven zero, and msb as extract fifteen eight.

*Animation, slide S5-6 · A driver for your own theory*
- **The device: a sixteen-bar xylophone.** Two cards, copied from the source. `bvmisc.mlw`:
  ```
  theory T
    use bv.BV8
    use bv.BV16
    function lsb BV16.t : BV8.t (** least significant bits *)
    function msb BV16.t : BV8.t (** most significant bits *)
  end
  ```
  `my.drv`:
  ```
  theory bvmisc.T
    syntax function lsb "((_ extract 7 0) %1)"
    syntax function msb "((_ extract 15 8) %1)"
  end
  ```
- Below them, a xylophone of sixteen bars (*illustration*), longest on the left, numbered 15 … 0.
- On "To a prover, they're just unknown functions" both function names show a small grey *?* tag: *declared, no definition*.
- On "extract seven zero" a mallet strikes bar 7 and glides down to bar 0; those eight bars glow and the label `lsb` sets under them. On "extract fifteen eight" it strikes 15 and glides to 8; those glow, labelled `msb`. A caption: *`(_ extract i j)`: bits i down to j*.

### S5-7 · Attach it, run it
**VO:** Then tell Why3 when to use it. A small extra configuration file, my dot conf, has one prover modifiers section per prover: one adds my dot drv to CVC4, the other adds it to Z3. Finally, run any command with dash dash extra-config equals my dot conf. CVC4 has since been succeeded by cvc5; today you'd name that instead.

*Animation, slide S5-7 · Attach it, run it*
- **The device: a decal slid onto two helmets.** Two helmets on a shelf (*illustration*), lettered `CVC4` and `Z3`. The card `my.conf`, copied from the source, types line by line:
  ```
  [prover_modifiers]
  prover = "CVC4"
  driver = "my.drv"

  [prover_modifiers]
  prover = "Z3"
  driver = "my.drv"
  ```
  As each section completes, a sand water-slide decal printed `my.drv` floats off its backing paper and settles onto that prover's helmet.
- On "run any command" a command card types, copied from the source:
  ```
  why3 --extra-config=my.conf prove myfile.mlw
  ```
- On "succeeded by cvc5" a small amber note clips to the CVC4 helmet: *now cvc5*.

### S5-8 · Pause: msb and lsb
**VO:** Here is a 16-bit value, shown in binary. What do msb and lsb return for it? Your turn. <gap 4>

*Animation, slide S5-8 · Pause*
- **The device: a row of sixteen light switches.** A wall plate of sixteen switches (*illustration*), numbered 15 … 0 above, up for 1 and down for 0: `1011 1110 1110 1111`. Under the plate two blanks: *msb = ________*, *lsb = ________*.
- At "Your turn" the countdown ring starts. Nothing moves.

### S5-9 · Answer
**VO:** msb is the left half: one zero one one, one one one zero. lsb is the right half: one one one zero, one one one one. Taking msb is the same as shifting the value right by eight places. With the driver, the solver sees its own extract operation and can reason about these bits directly. Without it, lsb and msb would stay two functions it knows nothing about.

*Animation, slide S5-9 · Answer*
- **The device: the high byte sliding down. `xyTranslate`, the video's only one.** The blanks fill: *msb = `1011 1110`*, *lsb = `1110 1111`*.
- On "shifting the value right by eight places" the left eight switches slide as one block eight places to the right (`xyTranslate`), over the low positions 7 … 0, and the plate's left half is left empty, reading `0000 0000`; the slid block is labelled `msb = value shifted right by 8`.
- On "sees its own extract operation" a line of SMT-LIB (*illustration*) sets beneath: `((_ extract 15 8) b)` with a green ✓ chip; beside it, struck faint, `(msb b)` with an amber ? chip: *unknown function*.

---

## S6. Close (~0.4 min)

### S6-1 · Proved, then compiled
**VO:** So a proof can become a program. why3 extract writes it out as OCaml: specifications gone, integers exact unless you choose 63-bit ones, one symbol or its whole closure, functors from scopes. Drivers decide how each symbol is printed, for the compiler and for the provers alike. And a few lines of your own can extend them.

*Animation, slide S6-1 · Proved, then compiled*
- **The device: the charm bracelet, called back.** The bracelet from S0-2 returns to the centre. Each charm lights on its clause: the cookie press (*as OCaml*), the ladle (*one symbol or its whole closure*), the pastry case (*functors from scopes*), the radio (*for the provers*), and last the fill-in card (*a few lines of your own*).
- Behind it the rocket's plume from S0-1 arcs across the top of the board. The line *Proved, then compiled.* sets beneath the bracelet.

**Storyboard notes (2026-12-16)**

- **Files.** In `part13/video/src`:
  - `script.mjs` (TITLE *Proved, Then Compiled*, SLUG `why3-guide-part13`, 7 chapters), with the narration in `script/p1.mjs` (chapters 0–2) and `script/p2.mjs` (chapters 3–6);
  - `model.ts`: the computed values on screen, asserted at load (sum 45 and max 10, 2⁶² − 1, the closure of `enqueue`, the tree inserts with the second 5 on the left, msb and lsb, the `%1 + %2` substitution, the driver-file count). All six `check/part13-*.py` scripts were re-run and pass;
  - `scenes/_shared.tsx` (code card with language tab, marks and typing; the charm bracelet; the rocket and plume), `a.tsx` (S0001–S0104), `b.tsx` (S0201–S0205), `c.tsx` (S0301–S0402), `d.tsx` (S0501–S0505), `e.tsx` (S0506–S0601), `index.ts` and `thumb.tsx` (the rocket lifting off beside the title).
  - `tools/meta.mjs` has the spoken-to-written caption forms (checked by printing them; `meta.mjs` itself was not run).
  - Storyboard page: `part13/storyboard/index.html`, with its stills in `part13/storyboard/stills/`.
- **Size.** 28 scenes, one per beat; 180 stills (one per cue plus each scene's end). Narration is estimated at 13:48 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **14:17** (from the text at 13.5 characters a second, no audio). The header's 12.9 min did not count punctuation pauses or bumpers.
- **Narration changes.** The text is the outline's VO with cue marks and spoken forms ("max sum dot M L", "S M T lib", "C V C five", "B V misc dot M L W" and so on, all mapped back for captions). One sentence is added in S1-3: "Any OCaml build will do, as long as Zarith is linked", which the header promises but the VO lacked. ZArith is spelled "Zarith" for the voice.
- **Correction: 57 driver files, not 56.** S5-2's caption said the SMT graph has 56 files. Counting the boxes in the page image, by eye and by a script, gives 57 (12 + 23 + 14 + 7 + 1 by column). The screen and the S5-2 block above both say 57.
- **Deviations from the animation blocks:**
  - S0-1: the goals on the inspection board are named in words, and the rocket's signature becomes `max_sum` in flight, where the full line would be too small to read.
  - S1-1: the cut-outs with the mappings are on a face-on view of the disc, joined by a dotted line to the disc in the nozzle.
  - S1-2: the type `max_sum : …` is set on two lines.
  - S1-3: adds the caption that the file `max_sum.ml` is the module `Max_sum`.
  - S2-2: each tile is a word or an argument, not a letter. `q.front` and `q.lenf` gain their parentheses with the cons.
  - S2-4: the command is shown in full on four lines; `create` and `enqueue` share one ten-line card.
  - S2-5: adds a caption defining `--recursive`.
  - S3-1: the terms *functor* and *scope* stand alone until "Here is a binary search tree" (an added cue), when the code arrives. The rim runs round both cards, and the two lines that open and close `scope Make` light.
  - S3-2: the words tree uses kiwi, fig, plum and lime (*illustration*). The integer lens comes back for the duplicate 5.
  - S3-5: each bag fades from the sizer back to its own place, with its chip beside it, so the end state shows all three verdicts.
  - S4-2: the trial frame's other eye is covered.
  - S5-2: the SMT town draws eight drivers and 19 imports, only those that are clear in the page image. `no-bv.gen` is drawn for `z3_432.drv` and `alt_ergo.drv`.
  - S5-3: the cover slides in over the open pages. The "runs as …" lines are an illustration.
  - S5-4: the drum turns on an upright axis, so the cards stay level, and the four places are also listed at the right.
  - S5-5: the seats say `key`, because the source never says which keys may repeat.
  - S5-9: the sliding block carries its eight switches; the left half shows 0s.
- **Effects** (each once, with the outline's meaning, no swaps): `linearGradient` S1-4, `lightTrail` S2-4, `uvTranslate` S2-5, `pattern` S3-3, `cylinder` S5-4, `xyTranslate` S5-9. `linearGradient` replaces whatever it is applied to, so it paints a plain block clipped to the lane's shape. `uvTranslate` does not wrap, so the stream's text repeats every 16 lines and the shift is taken modulo one repeat.
- **`series.tsx`:** no bug found. The part's `CC` wrapper draws the language tab, file name and provenance tag in its own row above the shared `Code` card, so that marks can be placed exactly on the code.

---

**Video (2026-12-17).** `out/why3-guide-part13.mp4`, 13:14, 1920×1080 at 30 fps, 7 chapters, 28 scenes. It was voiced by Clyde on eleven_v4 (about 10,202 characters). The storyboard was rebuilt at the voiced timing (180 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the final render: the plaque on S5-3 no longer covers the provers it names, and on S2-2 the last tile makes room when its neighbour changes. The SMT driver picture on S5-2 is simplified; some of its links are filled in from how Why3's drivers generally import each other, because the source's drawing is too dense to trace. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | WhyML can be compiled to an existing language as an alternative to interpreting it | 112 | S0-1 | V+S |
| 2 | `why3 extract -D ocaml64 maxsum.mlw -o max_sum.ml` | 112 | S1-1 | V+S |
| 3 | extract requires a driver, which says how standard-library theories and modules are translated | 112 | S1-1 | V+S |
| 4 | `ocaml64` assumes a 64-bit architecture | 112 | S1-1 | V+S |
| 5 | `-o` names the output file; the result holds OCaml for max_sum | 112 | S1-1 | V+S |
| 6 | Specifications are not part of the extracted code (visible in every extracted listing) | 112–116 | S1-2, S2-2, S2-4 | V+S |
| 7 | main.ml: the array built with `Z.of_int`, `Max_sum.max_sum a (Z.of_int 10)`, printing with `Z.to_string` | 112 | S1-3 | V+S |
| 8 | `ocamlbuild -pkg zarith main.native` compiles and links both files | 112 | S1-3 | V+S |
| 9 | Why3's `int` becomes ZArith arbitrary-precision integers, hence `-pkg zarith` | 113 | S1-2, S1-3 | V+S |
| 10 | Native OCaml integers need `mach.int.Int63` and `mach.array.Array63` | 113 | S1-4 | V+S |
| 11 | Extracting one function: `why3 extract -D ocaml64 -L . aqueue.AmortizedQueue.enqueue -o aqueue.ml`, run from the file's directory | 113 | S2-2 | V+S (`-L .` on screen; "where to find the file" spoken in S2-1) |
| 12 | The three-line enqueue output | 113 | S2-2 | V+S |
| 13 | Choosing a symbol as the entry point focuses on part of the program | 113 | S2-1, S2-2 | V |
| 14 | That output doesn't type-check: `create` and `'a queue` are undefined | 113 | S2-3, S2-4 | V+S (pause) |
| 15 | `--recursive` extracts the dependencies: the record type, create, enqueue | 113 | S2-4 | V+S |
| 16 | The recursive output is accepted by the OCaml compiler, provided ZArith is available | 113 | S2-4 | V |
| 17 | WhyML and OCaml are both ML dialects, but their module systems differ: a program is a list of modules, a module a list of declarations, organised in scopes | 114 | S3-1 | V (+S caption) |
| 18 | No sub-modules, and no syntax for functors | 114 | S3-1 | V |
| 19 | A functor is represented as a module containing only abstract symbols, and the pattern must be followed exactly | 114 | S3-1, S3-3 | V+S |
| 20 | The BST example (specification omitted) | 114 | S3-1 | S (+V summary) |
| 21 | `why3 extract -D ocaml64 bst.mlw --modular -o .` | 114 | S3-2 | V+S |
| 22 | The extracted functor `Make (Ord: sig … end) = struct … end` | 114 | S3-2 | V+S |
| 23 | Like OCaml's Set and Map, parameterised by an order | 115 | S3-2 | V+S |
| 24 | Scope Make becomes the functor; nested scope Ord its argument | 115 | S3-1, S3-2 | V+S |
| 25 | General rule: `module M / scope A / scope X, Y, Z` in f.mlw → `module A (X: ...) (Y: ...) (Z: ...)` in f__M.ml | 115 | S3-3 | V+S |
| 26 | Parameter scopes may contain only non-defined symbols: abstract types, function signatures, exceptions | 115 | S3-3 | V+S |
| 27 | Mixing defined and non-defined symbols, or no surrounding scope, gives an error about non-defined symbols | 115 | S3-4, S3-5 | V+S (pause) |
| 28 | Functor extraction only with `--modular` | 115 | S3-3 | V+S |
| 29 | `-D` may be given several times | 115 | S4-2 | V+S |
| 30 | A custom driver maps symbols of your development to existing OCaml | 115 | S4-1 | V |
| 31 | The module M example: abstract `elt`, declared `f`, `double = f x x` | 115 | S4-1 | V+S |
| 32 | mydriver.drv: `syntax type elt "int"`, `syntax val f "%1 + %2"` | 115 | S4-1 | V+S |
| 33 | `%1`, `%2`, … are replaced with the actual arguments | 116 | S4-1 | V+S |
| 34 | `$ why3 extract -D ocaml64 -D mydriver.drv -L . file.M` gives `let double (x: int) : int = x + x` | 116 | S4-2 | V+S |
| 35 | With custom drivers, file names can't be passed; name the modules | 116 | S4-2 | V+S |
| 36 | Other target languages are a matter of choosing a driver | 116 | S1-1 | V+S |
| 37 | `why3 extract` extracts `.mlw` programs to another language | 63 | S1-1 | V |
| 38 | Three targets: a file, a module, a symbol (function, type or exception), with their command forms | 63–64 | S2-1 | V+S |
| 39 | `-L` is needed for module and symbol targets, to locate f.mlw | 64 | S2-1 | V+S |
| 40 | `-o <file|dir>`: a file for flat, a directory for modular | 64 | S2-5 | V+S |
| 41 | `-D <driver>`, `--driver=<driver>` | 64 | S1-1 | V+S (long form on screen only) |
| 42 | `--flat` is the default: one file; without `-o`, printed to standard output | 64 | S2-5 | V+S |
| 43 | `--modular`: one file per module; `-o` mandatory, an existing directory, populated with the OCaml files | 64 | S2-5 | V+S |
| 44 | `--recursive` extracts all dependencies of the entry point; valid with flat and modular | 64 | S2-4, S2-5 | V+S |
| 45 | Prover detection data in `provers-detection-data.conf`, installed with Why3 (typically `/usr/local/share/why3`) | 152 | S5-3 | V+S (the directory spoken, not shown) |
| 46 | why3.conf lookup order: `--config`, `WHY3CONFIG`, `$HOME/.why3.conf` | 152 | S5-4 | V+S |
| 47 | `%USERPROFILE%` on Windows; for a local installation, why3.conf at the top of the sources | 152 | S5-4 | V (local) +S (both) |
| 48 | If none exists, a built-in default configuration | 152 | S5-4 | V+S |
| 49 | Sections: a header in brackets, running to the next; a single identifier (`[main]`) or family and argument (`[prover alt-ergo]`) | 152 | S5-5 | V+S |
| 50 | `key=value`; values are integers (`-555`), booleans or strings (`"emacs"`) | 152 | S5-5 | V+S |
| 51 | Some keys may occur several times, and their order then matters | 152 | S5-5 | V+S |
| 52 | `--extra-config` reads extra files: driver extensions and realizations | 152 | S5-5 | V (drivers) +S (realizations) |
| 53 | Prover drivers are readable files in the `drivers` directory, describing how Why3 interacts with a prover | 152 | S5-1 | V (directory name dropped, see below) |
| 54 | `.drv`: can be associated with a prover in why3.conf | 152 | S5-1 | V+S |
| 55 | `.gen`: imported by other drivers | 152 | S5-1 | V+S |
| 56 | `.aux`: generated from the main Makefile | 152 | S5-1, S5-2 | V+S ("when Why3 is built") |
| 57 | SMT driver dependency graph | 153–154 | S5-2 | S (+V summary), redrawn |
| 58 | TPTP graph: six drivers → `tptp.gen` | 154 | S5-2 | V+S |
| 59 | Coq graph: `coq.drv`, `coq-realize.drv` → `coq-common.gen` → `coq-realizations.aux` | 154 | S5-2 | V+S |
| 60 | Isabelle/HOL and PVS graphs, same shape | 155 | S5-2 | V+S |
| 61 | Users can extend the system drivers with rules for their own theories | 155 | S5-6 | V |
| 62 | bvmisc.mlw: theory T with `lsb`, `msb : BV16.t → BV8.t` | 155 | S5-6 | V+S |
| 63 | Worth doing for provers with built-in bit-vectors (Z3, CVC4) | 155 | S5-6, S5-7 | V |
| 64 | my.drv: `syntax function lsb "((_ extract 7 0) %1)"`, msb `"((_ extract 15 8) %1)"` | 155 | S5-6 | V+S |
| 65 | my.conf: one `[prover_modifiers]` section per prover, `prover = …`, `driver = "my.drv"` | 156 | S5-7 | V+S |
| 66 | `why3 --extra-config=my.conf prove myfile.mlw` | 156 | S5-7 | V+S |
| — | *Dropped:* the bibliography reference for the functor encoding | 114 | — | names a publication |
| — | *Dropped:* the `drivers` directory's name and the `/usr/local/share/why3` path on screen | 152 | — | install detail; the data file's name is shown, the path spoken only |
| — | *Dropped:* cross-references to interpretation, runtime assertion checking and realizations | 63, 112, 152 | — | pure reference; realizations get a one-line definition in S5-5 |
| — | *Dropped:* the "(excerpt)" remark on the BST listing | 114 | — | duplicate: the listing is shown as an excerpt, its `end`s included |

66 rows communicated, 4 dropped (one publication, one install path, cross-references, one duplicate remark). The interpretation material on p. 112 (`why3 execute`, `test ()`) and the start of the realize command on p. 64 belong to other parts of the series and are not on this part's list.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. All pass.

| Script | What it checks | Result |
|---|---|---|
| `check/part13-closure.py` | The amortized-queue module as declarations with kinds (type, specification-only, program) and references. A flat extraction of `enqueue` leaves exactly `create` and `queue` undefined (**pause S2-3**); `--recursive` gives `queue`, `create`, `enqueue` in that order, closed, each defined before use, and never `sequence`, `empty`, `head` or `tail`; a whole-module extraction never contains `sequence`. Then the extracted OCaml logic (translated to Python) is run on 300 random enqueue/tail sequences: the type invariant holds after every step, and `sequence` matches a list model. | 21,790 checks pass |
| `check/part13-bits.py` | SMT-LIB `(_ extract i j)` defined bit by bit, on all 65,536 16-bit values: `lsb` (extract 7 0) is the low byte, `msb` (extract 15 8) the high byte, both 8 bits wide, `msb` equals the value shifted right by 8 (**S5-9**), and `msb·256 + lsb` gives the value back. The `%1` substitution in both driver strings. **Pause S5-8:** `1011 1110 1110 1111` gives msb `1011 1110`, lsb `1110 1111`, and msb is the left half as written. | 327,684 checks pass |
| `check/part13-config.py` | A resolver for the stated lookup order, on every combination of which candidates exist: `--config` first, then `WHY3CONFIG`, then the home file (or the sources' why3.conf for a local install, `%USERPROFILE%` on Windows), else built-in defaults. A reader for the stated format: `[name]` and `[family argument]` headers, integer, boolean and string values (`-555`, `true`, `"emacs"`), repeated keys kept in order, and the source's my.conf read as two `[prover_modifiers]` sections for CVC4 and Z3, in order. | 20 checks pass |
| `check/part13-driver.py` | A toy printer for `double` with drivers layered in `-D` order: with ocaml64 alone it prints `let double (x: elt) : elt = f x x`; with mydriver.drv it prints exactly the source's `let double (x: int) : int = x + x`. `%n` substitution: arguments in order, reordering, repetition, two-digit placeholders. | 7 checks pass |
| `check/part13-functor.py` | The stated functor rule: the BST gives `module Make (Ord: ...)` in `bst__BST.ml`, the general shape gives `module A (X: ...) (Y: ...) (Z: ...)` in `f__M.ml`, and flat extraction refuses. **Pause S3-4:** layout 1 extracts; layout 2 fails (mixed scope); layout 3 fails (no surrounding scope). `insert` from the extracted OCaml on 500 random integer lists: in-order traversal sorted, and duplicates kept (an equal element goes left, **S3-2**); a second order (strings by length) through the same code. | 1,007 checks pass |
| `check/part13-ints.py` | max_sum on main.ml's array gives sum 45 and max 10 (**S1-3**), with the loop invariant and postcondition holding at every step; the 63-bit bounds 2⁶² − 1 = 4 611 686 018 427 387 903 and −2⁶² (**S1-4**); a sum exact in ZArith wraps in 63-bit arithmetic. | 15 checks pass |

Not checkable without Why3 and OCaml: the exact text extraction prints, the error message wording, and the driver graphs beyond what the page images show. These are copied from the source (the graphs redrawn and simplified, and labelled so).

---

## Appendix C: Source notes and corrections

- **File name.** The extraction example compiles `maxsum.mlw`, while the program's own presentation calls the file `max_sum.mlw`. The video uses `maxsum.mlw` throughout, as in the commands it shows, and never shows the other name.
- **The printed result of main.ml is not in the source.** The source shows how to build `main.native` but not its output. The video shows `sum=45, max=10`, labelled *computed*; the format string `"sum=%s, max=%s@."` and the array give exactly that (`check/part13-ints.py`; the interpreter run elsewhere in the source gives the same pair).
- **`compare` returns `Z.t` in the extracted functor** (p. 114), a consequence of the WhyML `int` result that the source doesn't mention. The video says so (S3-2).
- **The BST's insert keeps duplicates.** With `if Ord.compare x y > 0 … else …`, an element equal to the root goes left. The source omits the specification, so this isn't an error, but it differs from OCaml's Set, which the source compares it to. The video states it in one line (S3-2; checked).
- **"(excerpt)" with misplaced parentheses** ("the following (excerpt) of a WhyML module", p. 114). Not shown.
- **`-o .`** (p. 114) names the current directory; the source never shows the resulting file name. By the rule on p. 115 it is `bst__BST.ml`; the video shows that name only as an example of the `f__M.ml` form (S2-5).
- **The "no surrounding scope" error** (p. 115) is described, not quoted. The video's caption is marked *paraphrase*.
- **Which why3.conf keys may repeat** (p. 152) is never listed. The video says only "some keys", and its repeated-key picture is an illustration.
- **"The first one that exists is used"** (S5-4) is the natural reading of "look for it in the following order"; the source doesn't spell it out.
- **"a extension driver file"** (p. 155) is a typo for "an extension driver file". Not shown.
- **CVC4 is dated.** The example attaches my.drv to CVC4 and Z3; CVC4's successor is cvc5, and the driver graph itself already includes `cvc5.drv`. The video copies `my.conf` exactly and adds an amber note *now cvc5* (S5-7).
- **The driver figures are images only** (pp. 153–155), and the SMT figure has no caption on its own page (its caption opens p. 154). The video redraws the TPTP, Coq, Isabelle and PVS graphs exactly and the SMT graph simplified, labelled *redrawn and simplified*. One quirk: `alt_ergo_common.drv` is a `.drv` that other drivers import, although the prose says imported pieces are `.gen` files. The video doesn't single it out.
- **`ocamlbuild` is dated** as OCaml's usual build tool. The command is shown as in the source; the narration calls it "the example's build tool".
- **Added from standard Why3 and OCaml behaviour, not stated on these pages:**
  - specifications and ghost code don't appear in extracted code (only shown by the listings here);
  - ZArith is slower than native integers;
  - bounded integers bring an overflow goal for each arithmetic step;
  - OCaml's native int on a 64-bit machine has range −2⁶² to 2⁶² − 1;
  - an OCaml file `max_sum.ml` is the module `Max_sum`;
  - SMT-LIB is the input language of Z3 and cvc5, TPTP that of the first-order provers, and an undefined function in a theory is unknown to the prover;
  - realizations are proofs of a theory's axioms in an interactive prover (the one-line definition in S5-5).
- **The SMT-LIB and TPTP lines on the radio in S5-1** and the `(msb b)` line in S5-9 are illustrations, not prover output.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped across the 185 `OUTLINE.md` files under `products/`, including Parts 1–11 of this series, and against Parts 12, 14 and 17, which appeared while this part was being written (Parts 15 and 16 didn't exist yet):

- **A tuning fork** (this series, Parts 6 and 8; *Pure and Total*) and **a signpost** (Part 5 and 24 others) for the title's two directions: replaced by a charm bracelet (S0-2, S6-1).
- **A lighthouse** (*Verified Rust* Part 8) and **a weathervane** (*Verified Rust* Part 1): considered for the title, not used.
- **A water-filter cartridge** (cartridges in *Plus One Proved*, *Verified Rust* and Parts 1 and 9 of this series) for the driver as a swappable part: replaced by a cookie press's disc (S1-1).
- **An X-ray** (*Proving Programs* and 25 others) and **a gold pan** (*Every Call Comes Back*) for erasing specifications: replaced by glow-in-the-dark paint with the lights out (S1-2).
- **A dovetail joint** (*Pure and Total*), **a zipper** (*Verified Rust*, Parts 6 and 7 of this series) and **signatures sewn into a booklet** (Part 17 of this series) for linking two files: replaced by a two-piece flute fitted at its joint (S1-3).
- **A spice rack** (Part 12 of this series) for one file per module: replaced by a knife block (S2-5).
- **A dressmaker's paper pattern** (too close to Part 15's dressmaker's mannequin) for the scope layout: replaced by a lace-maker's pricked pattern card (S3-3).
- **A tape measure** (Part 9 of this series and 12 others), **a ladder** (46 outlines), **a torch or searchlight beam** (*Proving Programs*, *Verified Rust*, Part 10 of this series) and **a spool of thread** (*What Actually Runs*, *One Way In*) for unbounded versus bounded integers: replaced by an open-water lane and a pool lane (S1-4).
- **A library call number** (*Checked Twice*, *Never Twice*) for file, module and symbol: replaced by serving from a stock pot (S2-1).
- **A split-flap board** (*Proving Programs* and 25 others), **subtitles** (too close to Part 2's interlinear gloss) and **a conveyor** (112 outlines) for translating one line: replaced by Scrabble tiles (S2-2).
- **A jigsaw with missing pieces** (*One Way In*, *Verified Rust*, Parts 7 and 10 of this series) and **a recipe card** (27 outlines) for the pause on missing names: replaced by two empty chairs (S2-3).
- **A pulled carrot with its roots** (*Written, Never Run*) and **a magnet** (21 outlines) for recursive extraction: replaced by a fishing line hauling shells off a seabed (S2-4).
- **A stencil** (32 outlines) and **a keyhole** (too close to Part 6's key-cutting machine) for an abstract parameter scope: replaced by a pastry case baked blind (S3-1).
- **Coffee pods** (*Ten Percent Right*, *Verified Rust*, Part 2 of this series) and **a drill chuck** for a functor's parameter: replaced by a camera body with interchangeable lenses (S3-2).
- **A shape sorter** (*Verified Rust* Part 3, Parts 7 and 8 of this series), **a blueprint** (Parts 3, 7 and 8 of this series), **a display case** (Part 7) and **a referee's cards** (*Switch It Off*) for the functor layouts: replaced by three easels (S3-4) and a cabin-bag sizer (S3-5).
- **Stacked overhead transparencies** (transparencies in *Verified Rust*, *Model, Test, Prove* and others) for layered drivers: replaced by an optometrist's trial frame (S4-2).
- **Interpreters' headsets** (*Rust In, Proof Out*), **a phrasebook** (Part 6), **a loom or Jacquard cards** (Part 9 of this series, *Convenience First*) and **a plug strip or jack panel** (Parts 10 and 1) for a prover driver: replaced by a radio dial (S5-1).
- **Grafting** (Part 8 of this series), **tributaries** (Part 1) and **hub and spokes** (*Verified Rust*, *Model-Checked Rust*) for the driver graphs: replaced by water towers piping to houses (S5-2).
- **Piano keys** (*Every Call Comes Back* and 25 others), **light bulbs on a marquee** (*Pause and Build* Part 1, Parts 7 and 10 of this series) and **punched paper tape** (*Verified Rust* Part 4) for sixteen bits: replaced by a xylophone (S5-6) and a row of light switches (S5-8).
- **A paper clip** (*Ten Percent Right*, *Model-Checked Rust*), **prover badges on lanyards** (Part 12 of this series) and **a bell** (Parts 12 and 14) for attaching a driver to a prover: replaced by a decal on two helmets (S5-7).
- **A ship launched down a slipway** for the opening: dropped because Part 16 uses a ship in a bottle; replaced by a rocket on a launch pad (S0-1, S6-1).
- **Stamps** (series rule), **card flips** (rejected in Part 5), **a drawer** (Part 1), **a tool roll** (Part 6), **a hotel key board** (Part 2) and **tree rings** (Part 11): not used.
