# Build It, Take It Apart
### Structures, inductive types, pattern matching and recursion in Lean: values built from constructors, taken apart by matching their shape, and functions that follow that shape and stop
*An explainer for "Structures" (with "Updating Structures" and "Behind the Scenes") and "Datatypes and Patterns" (with "Pattern Matching" and "Recursive Functions") of D. T. Christiansen,* Functional Programming in Lean *(Lean FRO; built from github.com/leanprover/fp-lean, commit 5c905a9, against Lean v4.36.0-rc2), in `material/fp-lean/Getting-to-Know-Lean/Structures/` and `material/fp-lean/Getting-to-Know-Lean/Datatypes-and-Patterns/`. Section tags like *[§1.4.1]* are production notes only.*

A rendered video (Remotion, 1920×1080) of 30 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old deck's *Programming in Lean · video 2 of 4* is gone, and nothing says "Part 2", "as we saw" or "next time". The refresher (S1.1) states four plain facts with its own examples. The screen never says "the book", "the chapter", "the author(s)" or a section number; tags like *[§1.5.2]* are production notes only. The recorded voice refers only to "this video" (F01) and to an earlier moment of this video ("the dot you wrote earlier", F13, meaning S2.3); nothing in it breaks the rule (Appendix D).
- **No people.** The recorded voice names none. It names languages (C, Python, JavaScript, Java, C sharp, TypeScript), which appear only as grey captions and sketches. Anything drawn is a value, a frame, a tool or a diagram, never a figure or a hand.
- **Forward references are dropped** on screen. The source sends termination proofs to a later chapter; the voice says only that Lean accepts such a function once it is given the reason (F28), and the screen shows no `termination_by` or `decreasing_by` (the "Lean says no" card for `div` is cut before the source message's list of possible solutions).
- **Lean code is exact.** Every snippet, `#eval` result, `#check` type and error message on screen is the one the old deck showed (the source's, built against Lean v4.36.0-rc2) or is taken verbatim from the source; the two additions from the source are listed in Appendix D. Long messages are cut to their key lines, and the cut is shown with "…". Anything drawn that is not from the source is labelled: workshop props (*illustration*), sample values the source doesn't give (*for example*), other languages' code (*sketch*).
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times, same pause; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (9.64 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "constructor." (8.72 s)*). Nothing is scheduled past a scene's recorded end.
- **One pause beat** (S2.12, F15, *which names does `Book` create?*), found by the `<gap 4>` in its recorded voiceover: 4.0 s of silence from 15.39 s to 19.38 s. The question stays still and only the countdown ring moves (amber, top-right, emptying over exactly 4 s); nothing else is drawn in the top-right corner while the ring is up, and no animation step is timed inside the gap.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: parts seating in a constructor's slots, a stencil held up to a value and handing over what's inside, a type tag hanging off a value, a bead peeled off a number, a recursive call that never gets smaller. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-6 recalls S2-3's forms; S3-1 and S3-2 recall S2-3's filled `Point.mk` frame; S5-4 and S5-5 recall S4-3's peel; S6-1 recalls S0-1's frame and stencil, S3-3's bead-string and S5-1's shop card; S6-2 recalls S0-1).
  - The metaphor world of this video is **a carpenter's workshop**: a structure's declaration is a form that values are fitted into, a constructor makes a dry fit (parts held, nothing cut, nothing checked), a pattern is a plywood stencil, an accessor is a pair of calipers set to one dimension, the plan is a cutting list, `Float.floor` is a hand plane, the 3-4-5 check squares a corner, a structure pattern knocks a joint apart, the sum of two choices is a wall rack, the closing summary closes as a box joint. Plain code motion (a term stepping to its value, a type appearing, a match arm lighting) needs no metaphor. Nothing is borrowed from the other worlds of this series (a kitchen, a shipping port, a print shop) or from earlier remakes on close topics (the clockwork and tools of *Nothing But Functions*: gears, racks and pinions, wrenches, winches, lathes; the plugs, sockets and crates of *Only What Fits*).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes (the constructor frames are open frames with no lid), claim tickets, *VERIFIED* stamp, split-flap board, exploded view, shadow board, sorting screen, loading gauge, gear or cog, odometer or lap tally. ✓ and ✗ are small, beside a result, and never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `mirror` (S0-1): the constructor frame reflected across the screen's centre line into the stencil that takes it apart: building and taking apart are mirror images;
    - `levels` (S2-1): Cartesian and polar points crushed to the same flat grey (the data look the same), then lifted back to their own colours (they mean different things);
    - `roughenEdges` (S2-7): the update written out field by field, its edges going ragged like a part cut freehand: fragile;
    - `evolve` (S3-1): a tree growing another branch, data with no fixed size;
    - `fisheye` (S4-2): the outermost bead swelling under the lens while the rest of the number squeezes to the edge: the only bead the match looked at;
    - `tile` (S5-4): a run of three beads repeated four times into twelve: multiplication as repeated addition.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for evaluation steps, never ⟹; 1/2, never ½. Inside Lean code, symbols stay exactly as Lean prints them (`→`, `⊢`, `…`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 16:20.2 of recorded speech (980.2 s over 30 frames), about **16:40** with ~0.65 s per scene for tails and gaps. 7 sections, 30 slides. |
| **Assumed audience** | A programmer who knows variables, functions and data structures in an everyday language (Python, Java, C#, JavaScript) but has not used a functional language. S1.1 restates the four facts about Lean the video relies on (`#eval`, application by spaces, `def`, function types). |
| **Thesis** | In Lean, data is built from constructors and taken apart by matching its shape. A structure bundles named fields into a brand-new type; an inductive type offers a choice of constructors, some of which hold smaller values of the same type. `match` decides which constructor built a value and names what's inside in one step, and recursive functions follow the same shape down to a base case, which Lean checks they reach. |
| **One-line answer** | Build values from constructors, take them apart with `match`, and let recursion follow the shape of the data until it stops. |

**Terminology (all already in the recorded voiceover; each is said once, when it first appears):**
- **Structure:** a bundle of named fields that is a new type (*product type*). **Field**, **`Float`**, **curly-brace** construction `{ x := …, y := … }`, **dot notation** `origin.x`.
- **Structure update** with **`with`**: `{ p with x := 0 }` makes a new value; the old one never changes.
- **Constructor:** `Point.mk`, a function that only holds its arguments; renamed with `name ::`. **Accessor:** `Point.x : Point → Float`.
- **Generalized dot notation:** `TARGET.f ARG1 ARG2 …` calls `T.f` with TARGET as the first argument of type `T`.
- **Sum type, recursive type, inductive type** (`inductive`, a bar `|` per constructor). **`Nat.zero`**, **`Nat.succ`** (successor, one greater than).
- **`match`**, **pattern**, **arm**, the name a pattern binds (`k`).
- **Recursive function, base case, structural recursion, termination.** **`k'`** ("k-prime"): related to `k` but not the same.

### Notation on screen
- **Code in JetBrains Mono, ligatures off,** so `:=`, `=>` and `::` look as typed. Lean is coloured token by token as in the old deck: keywords lilac, capitalised type names teal, literals gold, `#eval` and `#check` blue, everything else paper-white.
- **Lean's replies are shown exactly as printed:** `0.000000`, `{ x := -6.500000, y := 32.200000 }`, `Point.mk : Float → Float → Point`. Error messages are cut to their key lines with "…".
- **Evaluation steps** are rows joined by ⇒, the sub-expression about to be replaced glowing gold before it changes (the old deck's ladders).
- **Numbers in captions** as the voice says them: `4.3`, `−8` (a true minus sign in captions, `-8` in code).
- **Never more than ~3 lines of prose** beside a code card. Lists build one item at a time.

### Spoken forms (recorded, Appendix B)
`#eval` is "hash-eval"; camelCase names are hyphenated (`add1` "add-one", `isZero` "is-Zero", `zeroX` "zero-x", `fourAndThree` "four-and-three", `modifyBoth` "modify-Both", `makeBook` "make-Book"); dotted names say "dot" (`Point.mk` "Point-dot-mk", `Nat.succ` "Nat-dot-succ"); `k'` is "k-prime"; C# is "C sharp".

### Visual language
- **Ground and type,** from the Remotion kit: near-black ground #16181d, panels #1f232b / #262b35, rules #3a404d, paper-white text #f3efe6, dim text #a3a9b6. Figtree for words, JetBrains Mono for code.
- **The series' colour roles,** with the kit's hex values:
  - **values** gold #ffbf5e (literals, `#eval` results, the numbers in a frame's slots);
  - **types** teal #5ec4b6 (type names, type tags `: Float`, `#check` replies);
  - **constructors and keywords** lilac #b39dff (the kit's `violet`: `structure`, `inductive`, `match`, constructor tabs, beads, stencils);
  - **functions and commands** blue #6aa9ff (`#eval`, `#check`, function names, calipers);
  - **errors** rose #ff6b6b (the kit's `red`: "Lean says no" cards, ✗, the loop that never stops);
  - **checked answers and sharing** green #5fd99a (✓, a pattern that fits, the names a pattern binds, the line from a shared field to its old value);
  - **unknowns and other languages** grey #a3a9b6 / slate #9aa3b5 (C#, Java and TypeScript sketches, "?").
  - The countdown ring is the kit's `amber` (#ffbf5e).
- **Workshop props are drawn in line,** in the rule grey with a faint pale-wood hatching (*illustration*), never filled gold or lilac, so the colour roles stay free for meaning.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Lean code card.** One look for all Lean: a dark rounded card, coloured tokens, a thin gutter bar per line, and under or beside it an **infoview strip** headed *Lean says* (teal edge) where `#eval` and `#check` replies print. Two variants of the same card: the **"Lean says no" card** (rose edge, the message cut to a few mono lines, then a plain-English reading in sans under a hairline), and **evaluation steps** (rows joined by ⇒). Used on nearly every slide; it is never a slide's device by itself.
2. **The constructor frame.** A value is an open joinery frame (no lid) with a lilac **tab** naming its constructor (`Point.mk`) and one **slot** per field, labelled with the field name (`x`, `y`), the contents gold. Introduced in S0-1; a slotless frame is a constructor with no arguments (S3-2).
3. **The stencil.** A pattern is a dashed lilac plywood template cut to a constructor's shape. Held over a value, it **fits** (outline turns green) or **misses** (dims); a named hole (`a`, `k`, `h`, `w`, `d`) captures what's beneath it and shows the name in green. Introduced in S0-1, used for `match` arms from S4-1 (the voice calls them stencils in F01, F20 and F21).
4. **The bead-string.** A `Nat` is a cord with an **end cap** (`Nat.zero`) on the right and one lilac **bead** per `Nat.succ` threaded on, the outermost bead on the left. Introduced in S3-3 (the voice's own picture, F18), used through S5.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft tick on 4, 3, 2, 1 and a small chime as it closes. Only in the pause beat (S2.12); nothing else is in the top-right corner while it is up.

### Running examples (all from the source)
- **`Point`** (`structure Point where x : Float y : Float`), **`origin`** (`{ x := 0.0, y := 0.0 }`) and **`fourAndThree`** (`{ x := 4.3, y := 3.4 }`): S0, S2, S6.
- **`addPoints`, `distance`, `zeroX`, `Point.modifyBoth`** on points (S2.4–S2.11); **`Point3D`** (S2.6, S4.4); **`Book`** with `makeBook ::` (S2.12).
- **`Bool`** and **`Nat`** as inductive types (S3); **`isZero`**, **`pred`**, **`depth`** (S4); **`even`**, **`evenLoops`**, **`plus`**, **`times`**, **`minus`**, **`div`** (S5).

### Pause beat (4 s countdown ring)
1. **S2.12, which names?** The `Book` declaration with its renamed constructor. *Which names does this declaration create, and what are their types?* *(Five: `Book : Type`; `Book.makeBook : String → String → Float → Book`; `Book.title : Book → String`; `Book.author : Book → String`; `Book.price : Book → Float`. Run in Lean v4.36.0-rc2, Appendix A.)*

---

## S0. Cold open (~0.4 min) *[§1.4, §1.5.1]*

**S0.1: Build it, take it apart**
- Two numbers, 4.3 and 3.4, snap together into one value, a point, built by its constructor `Point.mk`.
- A stencil of the same shape, `{ x := a, y := b }`, is held up to the point, and each slot hands over what's inside: `a` is 4.3, `b` is 3.4.
- That is how data works in Lean: build values out of constructors, take them apart by matching their shape.

*Voiceover (recorded, F01, 26.16 s; cues s1 4.16 · s2 9.64 · s3 16.52):*
> Two numbers: four point three, and three point four. {s1} Snap them together and you have a single value, a point, built by its constructor. {s2} To get the numbers back out, you hold up a stencil of the same shape, and each slot hands over what's inside. {s3} That's how data works in Lean. You build values out of constructors, and you take them apart by matching their shape. This video is about both halves.

*Animation, slide S0-1 · Build it, take it apart*
- On "four" (1.28 s) a gold tile `4.3` sets on the left of a bare bench line; on "three" (2.72 s) a second, `3.4`.
- **The device: a frame and its mirror image.** s1 (4.16 s): on "together" (4.64 s) the two tiles slide right and seat in the two slots of an open lilac frame (recurring 2), `x` then `y`, like tenons going into their mortises; on "point," (7.24 s) the frame pulls square; on "constructor." (8.72 s) its tab writes `Point.mk`.
- s2 (9.64 s): on "stencil" (11.80 s) a dashed vertical line draws down the centre of the screen. On "same" (12.56 s) `mirror` reflects the frame across that line for about 1.5 s, and the reflection settles on the right as a dashed plywood stencil (recurring 3) lettered `{ x := a, y := b }`: the shape that takes the value apart is the shape that built it, turned round. On "slot" (14.00 s) the stencil slides left over the frame and fits (green outline); on "hands" (14.40 s) a green label `a = 4.3` drops out under it, and on "inside." (15.48 s) `b = 3.4`.
- s3 (16.52 s): on "build" (19.08 s) a lilac caption under the frame, *build: constructors*; on "apart" (21.68 s) a blue caption under the stencil, *take apart: matching*; on "halves." (25.48 s) the two halves brighten once together, then hold.

---

## S1. A quick refresher (~1.0 min) *[§1.1–§1.3]*

**S1.1: A quick refresher**
- A program is an expression; running it means evaluating it. `#eval 1 + 2` shows `3`.
- A function is applied by writing its arguments after it, separated by spaces: `String.append "great " "oak"` ⇒ `"great oak"`.
- `def` gives a name to a value or a function; every expression has a type, functions included:
  ```lean
  def add1 (n : Nat) : Nat := n + 1
  #eval add1 7        -- 8
  ```
  and `add1` has the type `Nat → Nat`.

*Voiceover (recorded, F02, 32.40 s; cues s1 2.16 · s2 11.92 · s3 19.20 · s4 23.40):*
> First, a quick refresher. {s1} In Lean, a program is an expression, and running it means evaluating it. Write hash-eval in front of one, and Lean shows the value. {s2} A function is applied by writing its arguments after it, separated by spaces, with no parentheses or commas. {s3} The def keyword gives a name to a value, or to a function. {s4} And every expression has a type, functions included. add-one takes a Nat and gives back a Nat, so its type is Nat arrow Nat.

*Animation, slide S1-1 · A quick refresher*
- **The device: four cards hung on a French cleat.** On "refresher." (1.04 s) a long bevelled batten (a French cleat, *illustration*) draws across the upper third of the screen. Each card below has a matching bevel on its back and drops onto the cleat with a small settle.
- s1 (2.16 s): on "expression," (4.08 s) card 1 drops, holding a code card with `#eval 1 + 2`; on "hash-eval" (8.08 s) `#eval` glows blue; on "value." (10.96 s) its infoview prints `3`.
- s2 (11.92 s): on "applied" (12.72 s) card 2 drops with `String.append "great " "oak"`; on "spaces," (16.00 s) the two spaces between the function and its arguments take small blue ticks; on "parentheses" (17.24 s) the result row prints, ⇒ `"great oak"`.
- s3 (19.20 s): on "def" (19.36 s) card 3 drops with `def add1 (n : Nat) : Nat := n + 1`, `def` lilac; on "name" (20.80 s) `add1` underlines; on "function." (22.40 s) `#eval add1 7` and its reply `8`.
- s4 (23.40 s): on "type," (24.88 s) card 4 drops: a blue block `add1` with an input side and an output side; on "Nat" (28.08 s) the input side takes a teal `Nat`; on "back" (29.04 s) the output side another; on "arrow" (31.52 s) the two close into one teal tag, `: Nat → Nat`.

**S1.2: Build It, Take It Apart**
- The title, and the plan: structures (several values bundled into one new type); inductive types (values in one of several shapes, some containing smaller copies of themselves); pattern matching (the one tool for taking them apart); recursion (functions that follow the shape of the data, and why Lean insists they stop).

*Voiceover (recorded, F03, 26.08 s; cues s1 1.28 · s2 6.56 · s3 14.64 · s4 19.04):*
> Here's the plan. {s1} First, structures: how to bundle several values into one new type. {s2} Then inductive types, for values that come in one of several shapes, including shapes that contain smaller copies of themselves. {s3} Then pattern matching, the one tool for taking all of them apart. {s4} And finally recursion: functions that follow the shape of the data, and why Lean insists that they stop.

*Animation, slide S1-2 · Build It, Take It Apart*
- On "plan." (0.60 s) the title *Build It, Take It Apart* sets large, centred, then lifts to the top.
- **The device: the plan as a cutting list.** s1 (1.28 s): a cutting list (*illustration*: a ruled sheet with columns *No.*, *Part*, *Note*) slides onto the bench under the title. On "structures:" (1.92 s) row 1 writes itself in pencil, *structures*, lilac; on "bundle" (3.36 s) its note, *several values → one new type*.
- s2 (6.56 s): on "inductive" (7.04 s) row 2, *inductive types*, lilac; on "several" (9.84 s) its note, *one of several shapes*; on "themselves." (13.48 s) a small square drawn inside a square beside it.
- s3 (14.64 s): on "pattern" (15.04 s) row 3, *pattern matching*, blue; on "apart." (18.08 s) its note, *taking them apart*.
- s4 (19.04 s): on "recursion:" (19.84 s) row 4, *recursion*, blue; on "follow" (21.76 s) its note, *follows the shape of the data*; on "stop." (25.44 s) a second note in rose, *and stops*. The sheet holds.

---

## S2. Structures (~6.5 min) *[§1.4, §1.4.1, §1.4.2, §1.4 exercises]*

**S2.1: Concepts that come in parts**
- Programs start by finding the ideas in a problem and giving each a shape in code; often an idea is made of smaller parts.
- A point on a plane is an x and a y, two floating-point numbers. The same point can be given by a distance and an angle, also two floats (*for example*, (3, 4) is r = 5, θ ≈ 0.93).
- The data look the same but mean different things, and mixing them up would be a bug. A structure is a bundle of named parts that becomes a brand-new type, never confused with any other.

*Voiceover (recorded, F04, 35.12 s; cues s1 9.20 · s2 14.96 · s3 21.36):*
> Most programs start by finding the ideas in a problem and giving each one a shape in code. Often an idea is made of smaller parts. {s1} A point on a plane, for example, is an x and a y: two floating-point numbers. {s2} But a point can also be described by a distance and an angle, which is two floating-point numbers as well. {s3} The data look the same, but they mean different things, and mixing them up would be a bug. Lean's answer is the structure: a bundle of named parts that becomes a brand-new type, never confused with any other.

*Animation, slide S2-1 · Concepts that come in parts*
- On "parts." (8.16 s) a dim caption, *made of smaller parts*.
- s1 (9.20 s): on "plane," (9.84 s) a small plane with axes on the left; on "x" (11.52 s) a dashed leg out to x = 3, on "y:" (12.24 s) up to y = 4: the point (3, 4) (*for example*); on "two" (12.96 s) a constructor frame (recurring 2) labelled *Cartesian* sets under it, slots `x` `3.0`, `y` `4.0`.
- s2 (14.96 s): on "distance" (17.12 s) a radius draws from the origin to the same point, `r = 5`; on "angle," (18.00 s) its arc, `θ`; on "two" (19.28 s) a second frame, *Polar*, slots `r` `5.0`, `θ` `0.93`.
- **The device: two look-alike frames, levels crushed and lifted.** s3 (21.36 s): on "same," (22.24 s) `levels` crushes the scene's tonal range over about a second, until both frames are the same flat mid-grey and their labels can't be read: two pairs of numbers, nothing to tell them apart. On "different" (23.52 s) the levels open back out over a second, and each frame recovers its own label. On "bug." (26.16 s) the *Polar* frame slides toward a slot marked *expects a Cartesian point*, and a small rose ✗ stops it.
- On "structure:" (29.04 s) each frame's tab turns lilac and a teal type tag hangs under it, `Cartesian` and `Polar` (*for example*); on "brand-new" (32.08 s) a thin wall draws between the two; on "never" (33.36 s) the ✗ fades, and the scene holds.

**S2.2: Floats**
- `Float` is Lean's floating-point type. Any number written with a decimal point is a Float; without one, plain `0` is a `Nat`; a type annotation makes it a Float:
  ```lean
  #check 1.2              -- 1.2 : Float
  #check -454.2123215     -- -454.2123215 : Float
  #check 0.0              -- 0.0 : Float
  #check 0                -- 0 : Nat
  #check (0 : Float)      -- 0 : Float
  ```

*Voiceover (recorded, F05, 26.80 s; cues s1 16.00 · s2 21.20):*
> The parts of a point will be floating-point numbers, so a quick word about those. Lean's floating-point type is called Float, and any number written with a decimal point is a Float: one point two, a long negative number, zero point zero. {s1} Leave out the decimal point, though, and plain zero is a Nat, a natural number. {s2} If you want a Float there, say so with a type annotation: zero, colon, Float.

*Animation, slide S2-2 · Floats*
- On "Float," (7.28 s) the word *Float* sets in teal at the top.
- **The device: each type tag hangs from the decimal point, like a tag on a nail.** On "decimal" (9.36 s) the three `#check` lines set in a code card, and the `.` in each literal glows gold. On "one" (11.36 s) a teal tag `1.2 : Float` hangs from the first line's point on a short string; on "long" (12.84 s) the second, `-454.2123215 : Float`; on "zero" (14.24 s) the third, `0.0 : Float`.
- s1 (16.00 s): on "decimal" (16.64 s) `#check 0` sets, with no point to hang anything from; on "Nat," (19.04 s) its tag `0 : Nat` hangs from the digit's end instead, with a dim note, *no decimal point: a Nat*.
- s2 (21.20 s): on "annotation:" (23.68 s) `#check (0 : Float)` sets; on "colon," (25.64 s) its `: Float` lights teal in the code; on "Float." (26.28 s) its tag `0 : Float` hangs from the annotation itself, and a green note, *annotate it*.

**S2.3: Declaring a structure**
- The declaration: the keyword `structure`, the name, the fields.
  ```lean
  structure Point where
    x : Float
    y : Float

  def origin : Point := { x := 0.0, y := 0.0 }
  ```
- `#eval origin` gives `{ x := 0.000000, y := 0.000000 }`, the same curly-brace form.
- A dot reads one field: `#eval origin.x` gives `0.000000`.

*Voiceover (recorded, F06, 31.20 s; cues s1 10.88 · s2 18.80 · s3 23.44):*
> Here's how a point is declared. The keyword structure, the name Point, and then its fields: x, a Float, and y, a Float. That's a new type. {s1} To make a value of it, give every field a value inside curly braces. The origin is x zero, y zero. {s2} Evaluate origin, and Lean shows it back in the same curly-brace form. {s3} And to read a single field, use a dot, just as in C, Python or JavaScript. origin-dot-x is zero.

*Animation, slide S2-3 · Declaring a structure*
- On "structure," (2.72 s) `structure` sets in a code card, lilac; on "Point," (4.08 s) `Point`, teal; on "x," (6.56 s) the line `x : Float`; on "y," (8.08 s) `y : Float`.
- **The device: the declaration lifted off as a form.** On "type." (10.00 s) the declaration's outline lifts off the card and drops onto the bench as an empty wooden form (*illustration*) with two cavities lettered `x` and `y`, a teal `Point` stamped on its side.
- s1 (10.88 s): on "braces." (14.68 s) `def origin : Point := { x := 0.0, y := 0.0 }` sets under the declaration; on "x" (16.80 s) a gold `0.0` drops into the form's x cavity; on "y" (17.68 s) another into y, and the filled form becomes a constructor frame (recurring 2), its tab reading `Point.mk`.
- s2 (18.80 s): on "Evaluate" (18.80 s) `#eval origin` sets; on "form." (22.56 s) the infoview prints `{ x := 0.000000, y := 0.000000 }`, its braces lining up under the braces in the code.
- s3 (23.44 s): on "dot," (25.44 s) `#eval origin.x` sets, its dot gold; on "origin-dot-x" (28.96 s) the frame's x slot lifts a few pixels; on "zero." (30.56 s) the infoview prints `0.000000`.

**S2.4: Functions on points**
- A function on structures: adding two points adds their coordinates, and the result is built with curly braces.
  ```lean
  def addPoints (p1 : Point) (p2 : Point) : Point :=
    { x := p1.x + p2.x, y := p1.y + p2.y }

  #eval addPoints { x := 1.5, y := 32 } { x := -8, y := 0.2 }
  -- { x := -6.500000, y := 32.200000 }
  ```

*Voiceover (recorded, F07, 26.96 s; cues s1 15.36 · s2 22.00):*
> Functions can take structures as arguments. Adding two points means adding their coordinates: the new x is p-one's x plus p-two's x, and the same for y. The result is built with curly braces, just like origin. {s1} So one point five, thirty-two, plus minus eight, zero point two, adds slot by slot. {s2} Evaluate it, and Lean gives minus six point five, thirty-two point two.

*Animation, slide S2-4 · Functions on points*
- On "structures" (1.04 s) the `addPoints` code card sets, its name blue; on "x" (6.64 s) `p1.x + p2.x` lights; on "y." (10.80 s) `p1.y + p2.y`; on "braces," (13.28 s) the braces glow.
- **The device: a glue-up, slot on slot.** s1 (15.36 s): on "one" (15.84 s) a frame `p1` sets with `1.5` and `32`; on "minus" (18.08 s) a frame `p2` with `-8` and `0.2` sets under it. On "adds" (20.32 s) the two frames close face to face like two boards in a glue-up, slots aligned (*illustration*); on "slot" (20.56 s) the x pair squeezes into one slot reading `-6.5`; on "slot." (21.12 s) the y pair into `32.2`.
- s2 (22.00 s): on "Evaluate" (22.00 s) the `#eval addPoints …` line sets; on "minus" (24.00 s) the infoview prints `{ x := -6.500000, y := 32.200000 }`; on "two." (26.40 s) a small green ✓ beside the glued frame.

**S2.5: The distance between two points**
- The distance: take the differences in x and in y, square them, add them, take the square root.
  ```lean
  def distance (p1 : Point) (p2 : Point) : Float :=
    Float.sqrt (((p2.x - p1.x) ^ 2.0) + ((p2.y - p1.y) ^ 2.0))

  #eval distance { x := 1.0, y := 2.0 } { x := 5.0, y := -1.0 }
  -- 5.000000
  ```
- From (1, 2) to (5, −1) the legs are 4 and 3, so the distance is 5: a three-four-five triangle.

*Voiceover (recorded, F08, 23.92 s; cues s1 10.56 · s2 17.36):*
> Here's a second function: the distance between two points. Take the differences in x and in y, square them, add them, and take the square root. {s1} From one, two to five, minus one, the x difference is four and the y difference is three. {s2} So the distance is five, a three-four-five triangle, and Lean agrees: five point zero.

*Animation, slide S2-5 · The distance between two points*
- On "distance" (2.00 s) the code card sets; on "differences" (4.64 s) `p2.x - p1.x` and `p2.y - p1.y` light; on "square" (7.12 s) the two `^ 2.0`; on "add" (8.12 s) the `+`; on "root." (9.60 s) `Float.sqrt`.
- **The device: the carpenter's 3-4-5 check.** s1 (10.56 s): on "one," (10.80 s) a grid with the point (1, 2); on "five," (12.00 s) the point (5, −1). On "four" (14.72 s) a steel tape (*illustration*) pulls out along the horizontal leg and reads 4; on "three." (16.56 s) along the vertical leg, 3, and the corner takes a right-angle mark.
- s2 (17.36 s): on "five," (18.48 s) the tape runs the diagonal and reads 5, gold. On "three-four-five" (19.44 s) a try square drops into the corner and the three sides are lettered 3, 4, 5: the check a carpenter uses to set a corner square (*illustration*). On "five" (22.68 s) the `#eval` line and its infoview, `5.000000`, set along the hypotenuse.

**S2.6: Same field names, which structure?**
- Different structures can share field names:
  ```lean
  structure Point3D where
    x : Float
    y : Float
    z : Float
  ```
- Braces alone don't say which structure is meant. `#check { x := 0.0, y := 0.0 }` fails: `invalid {...} notation, expected type is not known`.
- The fix is to say which, around the braces or inside them:
  ```lean
  #check ({ x := 0.0, y := 0.0 } : Point)
  #check { x := 0.0, y := 0.0 : Point}
  ```
  Both have the type `Point`.

*Voiceover (recorded, F09, 31.60 s; cues s1 7.68 · s2 21.68):*
> Different structures can share field names. A three-dimensional point also has an x and a y, plus a z. {s1} So curly braces on their own aren't always enough. Check x zero, y zero with nothing else around it, and Lean refuses: the expected type is not known. It doesn't know which structure you mean. {s2} The fix is to say which. Add a type annotation around the braces, or, more briefly, put colon Point inside them, after the last field.

*Animation, slide S2-6 · Same field names, which structure?*
- On "three-dimensional" (3.20 s) the `Point3D` declaration sets beside `Point`'s, and under each its empty form (callback, S2-3): two cavities, three cavities; on "z." (6.80 s) the `z` line and the third cavity light.
- **The device: an unmarked part, then a pencil mark.** s1 (7.68 s): on "Check" (11.20 s) `#check { x := 0.0, y := 0.0 }` sets, and its braces lift off as a loose two-slot part with no mark on it; on "refuses:" (15.40 s) the part hovers between the two forms (it would seat in either) and a "Lean says no" card (recurring 1) sets: `invalid {...} notation,` / `expected type is not known`; on "structure" (20.08 s) its plain reading, *Point, or Point3D? Lean can't tell.*
- s2 (21.68 s): on "annotation" (24.80 s) `#check ({ x := 0.0, y := 0.0 } : Point)` sets; a pencil mark, `: Point`, writes itself on the outside of the part, the part seats in `Point`'s form, and a teal tag `: Point` hangs under it. On "inside" (29.28 s) the second fix, `#check { x := 0.0, y := 0.0 : Point}`, sets under the first, and the mark slides inside the braces; on "field." (30.96 s) it settles after the last field, with its own `: Point` tag.

**S2.7: Updating means copying**
- Setting a point's x to zero: elsewhere that overwrites memory; in Lean it makes a fresh point, the new x plus everything else copied from the old one.
- Written out in full, it is fragile: adding a field breaks every update like it; same-typed fields are easy to copy into the wrong place; it is long-winded.
  ```lean
  def zeroX (p : Point) : Point :=
    { x := 0, y := p.y }
  ```
- The shorthand: the old value, `with`, and only the fields that change.
  ```lean
  def zeroX (p : Point) : Point :=
    { p with x := 0 }
  ```

*Voiceover (recorded, F10, 37.76 s; cues s1 18.64 · s2 30.64):*
> Now suppose you want to set a point's x to zero. In most languages that means overwriting memory. In Lean it means making a fresh point, with the new x and everything else copied from the old one. You could write that out in full: x is zero, y is p's y. {s1} But that's fragile. Add a field to the structure and every update like this breaks. With several fields of the same type, it's easy to copy one into the wrong place. And it's long-winded. {s2} So Lean has a shorthand. Write the old value, then the keyword with, then only the fields that change.

*Animation, slide S2-7 · Updating means copying*
- On "zero." (2.48 s) a frame `p` with slots `x` and `y`. On "overwriting" (5.12 s) a grey caption, *elsewhere: overwrite x in place*, sets and is struck through. On "fresh" (8.64 s) a second, empty frame sets beside the first; on "copied" (11.52 s) the old y value copies across into it.
- On "full:" (14.40 s) the first `zeroX` sets in a code card; on "x" (15.36 s) `x := 0` lights; on "y" (16.64 s) `y := p.y`.
- **The device: a freehand copy with rough edges, then a jig.** s1 (18.64 s): on "fragile." (19.04 s) `roughenEdges` runs over the written-out line and the frame it builds for about two and a half seconds: their edges go ragged, like a part cut freehand. On "field" (20.40 s) a third, empty cavity labelled *new field* (*illustration*) opens in `Point`'s form, and on "breaks." (23.04 s) the two-slot copy no longer fits it: a rose gap. On "wrong" (27.60 s) the arrows that carry the fields across cross over, a value landing in the wrong slot, rose. On "long-winded." (29.36 s) the line stretches out to the card's edge.
- s2 (30.64 s): on "shorthand." (31.52 s) the second `zeroX` slides in on a clean-edged jig (*illustration*), green gutter; on "old" (32.96 s) `p` lights; on "with," (34.88 s) `with` lights lilac; on "change." (36.96 s) only `x := 0` lights gold, and the ragged line above dims.

**S2.8: The original stays put**
- Given the point
  ```lean
  def fourAndThree : Point :=
    { x := 4.3, y := 3.4 }
  ```
  applying `zeroX` doesn't touch it: it builds a new point with a fresh `0` for x and, for y, a reference to the very same `3.4`.
- Evaluating it, then `zeroX` of it, then it again shows the original unchanged:
  ```lean
  #eval fourAndThree          -- { x := 4.300000, y := 3.400000 }
  #eval zeroX fourAndThree    -- { x := 0.000000, y := 3.400000 }
  #eval fourAndThree          -- { x := 4.300000, y := 3.400000 }
  ```
- Since old values never change, a new value can always be understood in terms of the old one.

*Voiceover (recorded, F11, 32.96 s; cues s1 8.00 · s2 20.16):*
> Here's what that means in practice. Take a point, four-and-three, with x four point three and y three point four. {s1} Applying zero-x doesn't touch it. It builds a new point: a fresh zero for x, and for y, a reference to the very same three point four. Nothing is overwritten. {s2} Evaluate the original, then zero-x of it, then the original again, and the original hasn't changed. Since old values never change, you can always reason about a new value in terms of the old one.

*Animation, slide S2-8 · The original stays put*
- On "four-and-three," (3.12 s) the `fourAndThree` definition sets in a code card; on "four" (4.88 s) a frame `fourAndThree` sets with `4.3` in x; on "three" (6.56 s) `3.4` in y.
- **The device: a shared piece, and two readings laid over each other.** s1 (8.00 s): on "zero-x" (8.56 s) a blue arrow labelled `zeroX` leaves the frame; on "touch" (9.88 s) the original frame stays exactly where it is, a faint green outline holding it. On "new" (11.36 s) a new frame builds to its right; on "fresh" (12.56 s) a gold `0.0` sets in its x slot. On "reference" (15.40 s) its y slot stays empty and a green line runs from it back to the old frame's `3.4`: *shared, not copied*; on "overwritten." (19.00 s) a caption, *nothing is overwritten*.
- s2 (20.16 s): on "original," (20.80 s) `#eval fourAndThree` and its reply set; on "zero-x" (22.00 s) `#eval zeroX fourAndThree` and its reply; on "again," (23.84 s) `#eval fourAndThree` once more. On "hasn't" (25.52 s) the third reply lifts and lays itself exactly over the first, character for character, and a green ✓ *unchanged* sets beside them. On "reason" (30.00 s) the green line between the two frames brightens once: *the new, in terms of the old*.

**S2.9: Constructors just hold data**
- In Java or C#, a constructor is code that runs when an object is made; it can check its arguments and reject bad ones (*sketch*).
- A Lean constructor runs no code: it only gathers the data into the new value. Point's is `Point.mk`; you can call it directly, though braces are the usual style, and Lean answers in braces:
  ```lean
  #check Point.mk 1.5 2.8     -- { x := 1.5, y := 2.8 } : Point
  #check (Point.mk)           -- Point.mk : Float → Float → Point
  ```
- To rename it, write the new name and two colons at the top of the structure; the constructor is then `Point.point`:
  ```lean
  structure Point where
    point ::
    x : Float
    y : Float
  ```

*Voiceover (recorded, F12, 38.56 s; cues s1 5.04 · s2 14.00 · s3 29.12 · s4 33.28):*
> Every structure has a constructor, but the word means something different here. {s1} In Java or C sharp, a constructor is code that runs when an object is made. It can check its arguments and reject bad ones. {s2} A Lean constructor runs no code at all. It just gathers the data into the new value. By default, Point's constructor is called Point-dot-mk, and you can call it directly, though the curly braces are the usual style. {s3} It's an ordinary function: two Floats in, a Point out. {s4} And if you'd like a different name, write it, followed by two colons, at the top of the structure.

*Animation, slide S2-9 · Constructors just hold data*
- s1 (5.04 s): on "Java" (5.28 s) a grey card on the left (*sketch*, C# / Java): `Point(double x, double y) {` / `  validate(x, y);` / `  this.x = x; this.y = y;` / `}`. On "runs" (8.56 s) a grey highlight steps down its lines one by one: code running. On "reject" (12.36 s) the `validate` line flashes rose.
- **The device: a dry fit.** s2 (14.00 s): on "no" (15.68 s) an empty lilac frame (recurring 2) sets on the right; on "gathers" (17.52 s) gold `1.5` and `2.8` drop into its slots and are simply held: a dry fit, nothing cut, nothing checked (caption, *just holds the parts*). On "Point-dot-mk," (22.80 s) the tab writes `Point.mk`. On "directly," (25.56 s) `#check Point.mk 1.5 2.8` sets with its reply `{ x := 1.5, y := 2.8 } : Point`; on "braces" (27.00 s) the reply's braces glow: Lean answers in the usual style.
- s3 (29.12 s): on "function:" (29.92 s) `#check (Point.mk)` sets with its teal reply `Point.mk : Float → Float → Point`; on "two" (30.88 s) the two `Float`s light; on "out." (32.40 s) the final `Point`.
- s4 (33.28 s): on "name," (34.32 s) the declaration with `point ::` sets below, its second line highlighted; on "colons," (36.40 s) the `::` lights; on "structure." (37.76 s) the frame's tab rewrites itself to `Point.point`, with a dim note, *now Point.point instead of Point.mk*.

**S2.10: Accessors**
- Every field also gets an accessor function with the field's name:
  ```lean
  #check (Point.x)    -- Point.x : Point → Float
  #check (Point.y)    -- Point.y : Point → Float
  ```
- The dot is a shorter way to call it: `origin.x` and `Point.x origin` are the same call, and both give `0.000000`.

*Voiceover (recorded, F13, 24.88 s; cues s1 10.88 · s2 14.56):*
> Alongside the constructor, every field gets an accessor function with the field's name. Point-dot-x takes a Point and returns a Float, and so does Point-dot-y. {s1} Hand Point-dot-x a point, and out comes its x. {s2} In fact, the dot you wrote earlier is just a shorter way to call it. origin-dot-x and Point-dot-x origin are the same call, and both give zero.

*Animation, slide S2-10 · Accessors*
- On "accessor" (3.00 s) `#check (Point.x)` sets; on "Point-dot-x" (5.44 s) its teal reply, `Point.x : Point → Float`; on "Point-dot-y." (9.36 s) `#check (Point.y)` and `Point.y : Point → Float`.
- **The device: calipers set to one field.** s1 (10.88 s): on "Hand" (10.88 s) the `origin` frame sets, and a pair of blue calipers labelled `Point.x` (*illustration*) closes on its x slot; on "x." (13.76 s) the calipers' readout shows a gold `0.0`.
- s2 (14.56 s): on "dot" (15.44 s) `#eval origin.x` sets; on "Point-dot-x" (20.56 s) `#eval Point.x origin` sets beside it. On "same" (22.40 s) a short arc swings from the dot in `origin.x` round to the `Point.x` in front of `origin`, green: *the same call*; on "zero." (24.16 s) both replies print, `0.000000`.

**S2.11: Dot notation, in general**
- The general rule: `TARGET.f ARG1 ARG2 …` looks up `f` in the namespace of TARGET's type `T`, and passes TARGET in as the first argument of type `T`. So a string can call `String.append` with a dot, though `append` is no field:
  ```lean
  #eval "one string".append " and another"    -- "one string and another"
  ```
- The first argument of that type isn't always the first argument:
  ```lean
  def Point.modifyBoth (f : Float → Float) (p : Point) : Point :=
    { x := f p.x, y := f p.y }

  #eval fourAndThree.modifyBoth Float.floor
  -- { x := 4.000000, y := 3.000000 }
  ```
  The point fills the second slot, the first one that expects a `Point`; both coordinates are rounded down.

*Voiceover (recorded, F14, 44.88 s; cues s1 16.32 · s2 22.40 · s3 41.20):*
> That dot works for much more than fields. Here's the general rule. Write a target, a dot, a function name and some arguments. Lean looks up the function in the namespace of the target's type, and passes the target in as the first argument of that type. {s1} So a string can call String-dot-append with a dot, even though append isn't a field. {s2} The first argument of that type isn't always the first argument. modify-Both takes a function first and then a point, but you can still write four-and-three, dot, modify-Both, Float-dot-floor. The point slides into the second slot, because that's the first one that expects a Point. {s3} And both coordinates are rounded down: four and three.

*Animation, slide S2-11 · Dot notation, in general*
- On "rule." (3.68 s) a rule card sets, `TARGET.f ARG1 ARG2 …`; on "target," (4.96 s) `TARGET` lights lilac; on "function" (6.64 s) `f`, blue; on "arguments." (7.92 s) `ARG1 ARG2 …`. On "namespace" (10.56 s) a line under it, *calls T.f, where T is TARGET's type*; on "first" (14.24 s) a second, *TARGET goes in as the first argument of type T*.
- s1 (16.32 s): on "string" (16.88 s) the `#eval` with `"one string".append` sets; on "String-dot-append" (17.92 s) a small teal `String.` slides in front of `append` and fades; on "field." (21.64 s) the reply prints in gold.
- **The device: the target walking the parameter list to the first slot of its type.** s2 (22.40 s): on "first" (22.60 s) the `Point.modifyBoth` code card sets; on "function" (28.24 s) its `(f : Float → Float)` outlines; on "point," (29.68 s) its `(p : Point)`. On "four-and-three," (31.60 s) `#eval fourAndThree.modifyBoth Float.floor` sets. On "slides" (36.64 s) a lilac copy of `fourAndThree` lifts from in front of the dot and stops over the first parameter, whose teal `Float → Float` doesn't match it; on "second" (37.60 s) it moves on and drops into `(p : Point)`, which lights lilac; on "Point." (40.40 s) a caption, *first argument of type Point*.
- s3 (41.20 s): on "rounded" (42.52 s) the `fourAndThree` frame (`4.3`, `3.4`) sets small, and a hand plane (*illustration*) passes over each slot, a curl of shaving taking off the `.3` and then the `.4`; on "four" (43.80 s) the infoview prints `{ x := 4.000000, y := 3.000000 }`.

**S2.12: Your turn: which names?** *(pause beat)*
- A structure for books, with a renamed constructor:
  ```lean
  structure Book where
    makeBook ::
    title : String
    author : String
    price : Float
  ```
- Question: which names does this declaration create, and what are their types? *[countdown ring, 4 s]*
- Answer, five names:
  ```lean
  Book : Type
  Book.makeBook : String → String → Float → Book
  Book.title : Book → String
  Book.author : Book → String
  Book.price : Book → Float
  ```

*Voiceover (recorded, F15, 36.98 s; cues s1 11.52 · s2 19.38; pause 15.39–19.38):*
> Time to try it yourself. Here's a structure for books. Its constructor has been renamed make-Book, and it has three fields: a title, an author and a price. {s1} Which names does this declaration create, and what are their types? `<gap 4>` {s2} Five names. Book itself, a new type. Book-dot-make-Book, the constructor, which takes two strings and a Float and gives back a Book. And three accessors: title and author, each from a Book to a String, and price, from a Book to a Float.

*Animation, slide S2-12 · Your turn: which names?*
- On "books." (2.96 s) the `Book` declaration sets in a code card on the left; on "make-Book," (5.84 s) `makeBook ::` lights lilac; on "title," (8.64 s), "author" (9.52 s) and "price." (10.40 s) each field line lights in turn.
- s1 (11.52 s): on "names" (11.76 s) the question sets under the card: *Which names does this create, with what types?*; on "types?" (14.72 s) five blank ruled lines set on the right, the answer column, empty.
- Pause, 15.39–19.38 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: chalk lines snapped from each declaration line to the name it makes.** s2 (19.38 s): on "Five" (19.38 s) the ring is gone and the five blank lines number themselves 1 to 5. On "Book" (20.82 s) a blue chalk line (*illustration*) snaps taut from `structure Book` to line 1, leaving `Book : Type`; on "Book-dot-make-Book," (23.30 s) one snaps from `makeBook ::` to line 2, `Book.makeBook : String → String → Float → Book`, its types teal. On "accessors:" (30.26 s) the three field lines light; on "title" (31.38 s) a line snaps to `Book.title : Book → String`; on "author," (32.02 s) to `Book.author : Book → String`; on "price," (35.14 s) to `Book.price : Book → Float`. Each answer takes a small green ✓ as it lands.

---

## S3. Inductive types (~2.7 min) *[§1.5]*

**S3.1: When a structure isn't enough**
- Some ideas are choices: a user who can open a document is its owner, or an editor, or a reader; a calculator's operator is plus, or minus, or times.
- Some have no fixed size: a list can be one item longer, a tree can grow another branch, an expression can contain other expressions.
- A structure is an *and* (a product type); these need an *or* (a sum type). When the choices can contain smaller values of the same type, it is an inductive type, taken apart by pattern matching with recursive functions.

*Voiceover (recorded, F16, 50.72 s; cues s1 5.68 · s2 17.20 · s3 28.80 · s4 40.88):*
> Structures put several things together. But plenty of ideas don't look like that. {s1} Some are choices. A user who can open a document is its owner, or an editor, or a reader. A calculator's operator is plus, or minus, or times. {s2} Others have no fixed size: a list can always be one item longer, a tree can always grow another branch, and an arithmetic expression can contain other expressions. {s3} A structure is an and: this field and that field. These need an or. Types with a choice of shapes are called sum types, and structures are product types. {s4} When the choices can also contain smaller values of the same type, you have an inductive type. And you take them apart by pattern matching, with recursive functions.

*Animation, slide S3-1 · When a structure isn't enough*
- On "together." (1.76 s) the filled `Point.mk` frame (callback, S2-3) sets small on the left.
- **The device: a wall rack of alternatives, and a tree that grows.** s1 (5.68 s): on "owner," (9.76 s) a wall rack (*illustration*) takes a tabbed frame, `owner`; on "editor," (10.80 s) a second, `editor`; on "reader." (11.76 s) a third, `reader`, and the word *or* sets between them. On "plus," (14.48 s) a second rack takes `+`, on "minus," (15.36 s) `−`, on "times." (16.08 s) `×`.
- s2 (17.20 s): on "list" (19.80 s) a short chain of three links (*illustration*); on "longer," (21.52 s) a fourth link joins. On "tree" (22.56 s) a small tree; on "grow" (23.60 s) `evolve` runs on the tree for about two seconds, and a new branch grows out of it from bud to full length. On "expression" (25.76 s) `(1 + (2 × 3))` (*for example*) sets, its inner part outlined: an expression inside an expression.
- s3 (28.80 s): on "and:" (29.92 s) the `Point.mk` frame comes forward and both its slots glow, *this field AND that field*; on "or." (34.32 s) on the operator rack, one frame lifts out and the other two dim, *this OR that*. On "sum" (37.28 s) the rack takes the label *sum types*; on "product" (39.56 s) the frame takes *product types*.
- s4 (40.88 s): on "contain" (42.16 s) one frame on the rack opens a slot, and a smaller frame of the same kind sets inside it; on "inductive" (45.04 s) a lilac line, *recursive sum types are inductive types*; on "pattern" (48.00 s) a faint dashed stencil outline (recurring 3) sets beside the rack, and holds.

**S3.2: Bool is an inductive type**
- Many of Lean's built-in types are inductive types in the standard library. Bool is one: the first line names the type, and each line starting with a bar is a constructor.
  ```lean
  inductive Bool where
    | false : Bool
    | true : Bool
  ```
- Neither constructor takes arguments, so each value is an empty box with a name on it. The names live in Bool's namespace but are exported, so `true` and `false` are written on their own.
- As with structures, constructors only hold data; an inductive type can have more than one.

*Voiceover (recorded, F17, 37.44 s; cues s1 13.84 · s2 22.08 · s3 29.52):*
> Many of Lean's built-in types are inductive types, defined in the standard library. Bool is one. The first line names the new type, and each line after it, starting with a bar, describes a constructor. {s1} Bool has two: false and true, and neither takes any arguments, so each value is an empty box with a name on it. {s2} The constructor names live in Bool's namespace, but the library exports them, so you can write true and false on their own. {s3} As with structures, constructors just hold data and run no code. The difference is that an inductive type can have more than one.

*Animation, slide S3-2 · Bool is an inductive type*
- On "Bool" (5.60 s) the code card sets; on "first" (7.20 s) its first line lights; on "bar," (11.20 s) both bars `|` glow lilac; on "constructor." (12.84 s) each constructor line takes a small lilac tab marker in its gutter.
- s1 (13.84 s): on "false" (15.52 s) a constructor frame with no slots at all sets, tab `Bool.false`; on "true," (16.08 s) a second, `Bool.true`; on "empty" (20.16 s) their empty interiors shade in, *no arguments*.
- **The device: the namespace prefix folding away, like a segment of a folding rule.** s2 (22.08 s): on "namespace," (23.84 s) the `Bool.` part of each tab outlines; on "exports" (25.60 s) it folds back behind the tab on a hinge, like a segment of a carpenter's folding rule (*illustration*), leaving `false` and `true`; on "true" (27.44 s) the two words set alone in lilac mono under the frames.
- s3 (29.52 s): on "structures," (30.16 s) the `Point.mk` frame (callback, S2-3) sets small beside them; on "more" (36.48 s) count chips under each, *1 constructor* under `Point`, *2 constructors* under `Bool`.

**S3.3: Nat: zero, or one more**
- A Nat is either zero or the successor of another Nat; successor means one greater than.
  ```lean
  inductive Nat where
    | zero : Nat
    | succ (n : Nat) : Nat
  ```
- Four is `Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))`: four beads on a zero cap.
- `succ` takes an argument, and that argument is a `Nat`, the very type being defined: that's what makes Nat recursive, and why it can be as large as you like.

*Voiceover (recorded, F18, 39.12 s; cues s1 7.52 · s2 16.88 · s3 27.20):*
> The natural numbers are an inductive type too. A Nat is either zero, or the successor of another Nat. {s1} Successor means one greater than. Think of zero as an end cap, and each successor as a bead threaded on, wrapping a smaller number. {s2} So four is Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-zero: four beads on a zero cap. {s3} The only real difference from Bool is that succ takes an argument, and that argument is a Nat, the very type being defined. That's what makes Nat recursive, and why it can be as large as you like.

*Animation, slide S3-3 · Nat: zero, or one more*
- On "Nat" (3.44 s) the code card sets; on "zero," (4.48 s) the `zero` line lights; on "successor" (5.36 s) the `succ` line.
- s1 (7.52 s): on "zero" (10.64 s) an end cap (recurring 4) sets, labelled `zero`; on "bead" (13.68 s) one lilac bead threads onto the cord beside it; on "wrapping" (15.08 s) the bead turns translucent, showing the smaller number inside it, with a note, *succ: one greater than*.
- **The device: nested parentheses closing into beads.** s2 (16.88 s): the mono line builds as it is said: on "Nat-dot-succ" (18.32 s) `Nat.succ (`; on "Nat-dot-succ" (19.68 s), (20.96 s) and (22.16 s) one more each; on "Nat-dot-zero:" (23.36 s) `Nat.zero` and the four closing parentheses. On "four" (24.88 s) each pair of parentheses drops down and closes round what it holds into a bead, outermost first; on "cap." (26.24 s) four beads sit on a zero cap, with a gold `4` beside them.
- s3 (27.20 s): on "succ" (29.44 s) the `succ` line lights in the code; on "argument," (30.24 s) `(n : Nat)` outlines; on "Nat," (32.24 s) an arrow runs from that `Nat` back to the `Nat` in `inductive Nat`, *the type being defined*. On "recursive," (36.16 s) a note, *Nat is recursive*; on "large" (38.00 s) the cord continues to the left as a dotted line, faint beads fading in along it.

**S3.4: Compared with classes**
- In C# or Java, Nat might be an abstract class with two subclasses, Zero and Succ: three types, and Succ's constructor is code that runs (*sketch*).
- Lean's definition makes one type, Nat, with two constructors: more like subclasses than like constructors, but not types of their own.
- In TypeScript, a union of objects each with a tag saying which kind it is (*sketch*, `type Nat = Zero | Succ`); Lean's constructors are like those tags, without the extra types.

*Voiceover (recorded, F19, 36.00 s; cues s1 16.28 · s2 26.16):*
> If you've used an object-oriented language, here's the comparison. In C sharp or Java, you might write Nat as an abstract class with two subclasses, Zero and Succ. That makes three types, and Succ's constructor is code that runs. {s1} The Lean definition makes only one type, Nat, with two constructors. They're more like subclasses than like constructors, but they aren't types of their own. {s2} In TypeScript you'd write a union of objects, each with a tag saying which kind it is. Lean's constructors are like those tags, again without the extra types.

*Animation, slide S3-4 · Compared with classes*
- **The device: three type boxes collapsing into one type with two tabs.** On "abstract" (7.44 s) a grey box (*sketch*, C#) sets on the left, `abstract class Nat`; on "Zero" (10.08 s) and "Succ." (10.84 s) two grey subclass boxes hang under it. On "three" (12.36 s) each of the three takes a small grey chip, *type*; on "code" (14.80 s) a grey highlight runs down a constructor line inside `Succ`.
- s1 (16.28 s): on "one" (17.92 s) a single teal box `Nat` sets on the right; on "two" (19.68 s) two lilac tabs, `zero` and `succ`, slide out under it. On "subclasses" (21.68 s) the two grey subclass boxes on the left fly across and shrink into those tabs; on "aren't" (24.24 s) their *type* chips drop away.
- s2 (26.16 s): on "TypeScript" (26.32 s) a grey line (*sketch*), `type Nat = Zero | Succ`; on "tag" (29.44 s) each alternative shows a small tag naming its kind; on "tags," (33.36 s) the tags slide across onto Lean's two constructor tabs; on "extra" (35.04 s) the two loose *type* chips fade out.

---

## S4. Pattern matching (~2.2 min) *[§1.5.1]*

**S4.1: Pattern matching**
- Elsewhere, you first check which subclass you have (instance-of), then read its fields (*sketch*: `if (n is Succ s) … s.n …`).
- In Lean, one construct does both: `match`.
  ```lean
  def isZero (n : Nat) : Bool :=
    match n with
    | Nat.zero => true
    | Nat.succ k => false
  ```
- Each arm is a stencil: if `n` was built with `Nat.zero` the first fits and the answer is `true`; if with `Nat.succ`, the second, and the answer is `false`. Choosing the branch and naming the data inside happen together.

*Voiceover (recorded, F20, 39.20 s; cues s1 12.56 · s2 22.64 · s3 35.44):*
> So how do you use a value of an inductive type? In many languages, you first check which subclass you've got, with something like instance-of, and then read the fields that subclass has. {s1} In Lean, one construct does both: match. Here's is-Zero. It matches its argument n against each constructor in turn. {s2} Think of each arm as a stencil. If n was built with Nat-dot-zero, the first stencil fits and the answer is true. If it was built with Nat-dot-succ, the second fits and the answer is false. {s3} Choosing the branch and naming the data inside happen together.

*Animation, slide S4-1 · Pattern matching*
- On "check" (5.40 s) a grey sketch sets on the left, `if (n is Succ s) … s.n …`; on "instance-of," (8.16 s) a grey value block passes once under a kind label, *which kind?*; on "read" (9.84 s) it passes a second time and one field is read out: two passes.
- s1 (12.56 s): on "match." (15.52 s) the `isZero` code card sets on the right; on "is-Zero." (17.20 s) its name lights blue; on "constructor" (20.88 s) the two arms light in turn.
- **The device: the match arms lift off the code as stencils.** s2 (22.64 s): on "stencil." (24.16 s) each arm's pattern lifts out of the card as a plywood stencil (recurring 3), `Nat.zero` and `Nat.succ k`, each with its result beside it, `true` and `false`. On "Nat-dot-zero," (26.32 s) a bare zero cap slides under the first; on "fits" (28.48 s) that stencil's outline goes green; on "true." (29.84 s) `true` lights gold. On "Nat-dot-succ," (31.56 s) a two-bead string (*for example*) slides past the first stencil, which dims, to the second; on "fits" (33.20 s) it goes green; on "false." (34.40 s) `false` lights.
- s3 (35.44 s): on "branch" (36.12 s) the chosen result glows; on "naming" (36.60 s) the hole `k` glows green over the beads under it; on "together." (38.48 s) the grey two-pass sketch on the left fades: one pass.

**S4.2: isZero, step by step**
- `isZero Nat.zero` ⇒ `match Nat.zero with …` ⇒ `true`: the first stencil fits.
- `isZero 5` ⇒ `isZero (Nat.succ (Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))))` ⇒ `match … with` ⇒ `false`: five is `Nat.succ` applied five times to zero; it doesn't fit the zero stencil but does fit `Nat.succ k`.
- Lean only had to look at the outermost bead.

*Voiceover (recorded, F21, 25.44 s; cues s1 9.84 · s2 16.48):*
> Here it is step by step. is-Zero of zero becomes a match on Nat-dot-zero. The first stencil fits, so the result is true. {s1} Now is-Zero of five. Five is really Nat-dot-succ applied five times to zero. {s2} That value doesn't fit the zero stencil, but it does fit succ-k, so the result is false. Lean only had to look at the outermost bead.

*Animation, slide S4-2 · isZero, step by step*
- On "is-Zero" (2.04 s) the first steps start, `isZero Nat.zero`; on "becomes" (3.92 s) ⇒ `match Nat.zero with …`, with `Nat.zero` glowing gold; on "fits," (7.44 s) the `Nat.zero` stencil beside it goes green; on "true." (8.88 s) ⇒ `true`.
- s1 (9.84 s): on "five." (11.04 s) the second steps start under the first, `isZero 5`; on "Nat-dot-succ" (13.12 s) ⇒ `isZero (Nat.succ (Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))))`; on "five" (14.56 s) a five-bead string (recurring 4) sets under it.
- s2 (16.48 s): on "doesn't" (17.08 s) the string slides under the `Nat.zero` stencil, which dims; on "succ-k," (19.84 s) it slides on under `Nat.succ k`, which goes green; on "false." (21.92 s) the rows ⇒ `match … with` ⇒ `false` set.
- **The device: a fisheye on the outermost bead.** On "look" (23.76 s) `fisheye` centres on the leftmost bead for about a second and a half: it swells large while the four beads inside it and the cap squeeze toward the edge, the only bead the match looked at; on "bead." (24.80 s) it holds at full size until the scene ends.

**S4.3: pred: the name inside**
- `pred`, the predecessor, one less than a number; Nat has no negatives, so `pred 0` is `0`:
  ```lean
  #eval pred 5      -- 4
  #eval pred 839    -- 838
  #eval pred 0      -- 0
  ```
- The name in a pattern is useful: in the `Nat.succ k` arm, `k` stands for the number inside, which is exactly the predecessor.
  ```lean
  def pred (n : Nat) : Nat :=
    match n with
    | Nat.zero => Nat.zero
    | Nat.succ k => k
  ```
- `pred 5` ⇒ `pred (Nat.succ 4)` ⇒ `match Nat.succ 4 with …` ⇒ `4`: peel one bead, keep the rest.

*Voiceover (recorded, F22, 41.44 s; cues s1 17.92 · s2 30.08):*
> The name in a pattern isn't decoration. Take pred, the predecessor, one less than a number. Pred of five is four, pred of eight hundred thirty-nine is eight hundred thirty-eight, and since Nat has no negative numbers, pred of zero is just zero. {s1} The code checks which constructor built n. If it was zero, the answer is zero. If it was succ, the name k now stands for the number inside, and that's exactly the predecessor. {s2} So pred of five becomes pred of succ four. The pattern succ-k fits, k is four, and the answer is four: peel one bead, and keep the rest.

*Animation, slide S4-3 · pred: the name inside*
- On "pred," (3.44 s) the heading; on "five" (7.76 s) `#eval pred 5` and its reply `4`; on "eight" (9.68 s) `#eval pred 839`, `838`; on "zero" (15.60 s) `#eval pred 0`, `0`, with a dim note, *no negatives: stop at zero*.
- **The device: the name `k` chalked on what's inside the outer bead.** s1 (17.92 s): on "code" (18.08 s) the `pred` code card sets; on "zero," (21.36 s) its first arm lights; on "succ," (24.00 s) its second. On "k" (25.12 s) the `k` in `Nat.succ k` lights gold, and a five-bead string sets on the right; on "inside," (26.80 s) a chalk bracket labelled `k` (*illustration*) draws under the four inner beads and the cap, leaving the outer bead unmarked; on "predecessor." (28.80 s) the `k` after `=>` lights too.
- s2 (30.08 s): on "becomes" (31.36 s) the steps: `pred 5` ⇒ `pred (Nat.succ 4)`, with `Nat.succ 4` glowing gold; on "fits," (35.12 s) ⇒ `match Nat.succ 4 with …`; on "four," (36.32 s) ⇒ `4`. On "peel" (39.12 s) the outer bead slides off the cord and turns dashed; on "keep" (40.40 s) the beads under the `k` slide forward as the answer.

**S4.4: Matching a structure**
- Structures can be matched too, with a name for each field:
  ```lean
  def depth (p : Point3D) : Float :=
    match p with
    | { x := h, y := w, z := d } => d
  ```
- The point fits, each name captures its field, and the function returns `d` (*for example*, `3.0` for the point (1.0, 2.0, 3.0)).
- Here `p.z` would be simpler, but when several fields are needed at once a structure pattern can be the clearest way.

*Voiceover (recorded, F23, 25.68 s; cues s1 10.88 · s2 17.76):*
> Pattern matching works on structures too. To get the depth of a three-D point, match it against a pattern with a name for each field: h, w and d. {s1} The point fits, each name captures its field, and the function returns d, three point zero here. {s2} Here, p-dot-z would be simpler. But when you need several fields at once, a structure pattern can be the clearest way to write it.

*Animation, slide S4-4 · Matching a structure*
- On "depth" (3.44 s) the `depth` code card sets; on "pattern" (6.08 s) its pattern lifts out as a stencil (recurring 3) with three holes; on "h," (8.68 s), "w" (9.20 s) and "d." (10.08 s) each hole's name appears in green.
- **The device: a three-piece joint knocked apart.** s1 (10.88 s): on "point" (10.96 s) a `Point3D.mk` frame (`1.0`, `2.0`, `3.0`, *for example*) sets, drawn as three pieces dovetailed into one joint; on "fits," (11.28 s) the stencil drops over it and fits. On "captures" (12.72 s) the joint is knocked apart: its three pieces slide out of one another, each carrying its hole's name, `h`, `w`, `d`. On "returns" (14.92 s) the `d` piece lifts to the result line; on "three" (16.00 s) its gold `3.0` lights.
- s2 (17.76 s): on "p-dot-z" (18.32 s) a grey line `p.z` sets beside the code, *simpler, here*; on "several" (21.20 s) all three names light at once; on "clearest" (24.24 s) a caption, *several fields at once: a pattern*.

---

## S5. Recursion and termination (~2.9 min) *[§1.5.2]*

**S5.1: Recursion follows the data**
- Because Nat is recursive, you can't write one arm per number. Functions on it are recursive too, and follow a recipe: decide what to do at zero; then decide how to turn the answer for `k` into the answer for one more than `k`.
- `even`: zero is even; a successor is even exactly when the number before it isn't.
  ```lean
  def even (n : Nat) : Bool :=
    match n with
    | Nat.zero => true
    | Nat.succ k => not (even k)
  ```
- Start at the zero cap with `true`; each bead flips it: false, true, false. Three is not even. This shape is called structural recursion.

*Voiceover (recorded, F24, 38.08 s; cues s1 16.56 · s2 27.44):*
> Because Nat is recursive, you can't write one match arm per number. Functions on it are recursive too, and they follow a recipe. First, decide what to do at zero. Then, decide how to turn the answer for k into the answer for one more than k. {s1} Here's even. Zero is even, so that's true. And a successor is even exactly when the number before it isn't, so the answer is not, even of k. {s2} Start at the zero cap with true, and each bead flips it: false, true, false. Three is not even. This shape is called structural recursion.

*Animation, slide S5-1 · Recursion follows the data*
- On "arm" (3.20 s) a column of empty arms, `0 =>`, `1 =>`, `2 =>`, `3 =>`, …, trails off the bottom of the screen, grey; on "recipe." (7.60 s) it fades and a shop card pinned to the wall (*illustration*) sets, headed *the recipe*; on "zero." (10.24 s) its line 1, *what to do at zero*; on "k." (15.68 s) line 2, *the answer for k ⇒ the answer for k + 1*.
- s1 (16.56 s): on "even." (16.88 s) the `even` code card sets; on "Zero" (17.84 s) its first arm lights; on "true." (19.80 s) `true` gold; on "successor" (20.72 s) the second arm; on "not," (25.52 s) `not (even k)` lights, `even k` blue.
- **The device: a two-faced block rolled over each bead.** s2 (27.44 s): on "zero" (28.00 s) a three-bead string sets, and at its cap a small wooden block (*illustration*) shows `true` on its top face. On "false," (31.28 s) it rolls over the first bead onto its `false` face; on "true," (32.08 s) over the second, `true`; on "false." (32.64 s) over the third, `false`. On "Three" (33.60 s) a caption, `even 3` ⇒ `false`; on "structural" (36.56 s) the shop card's heading gains a line, *structural recursion*.

**S5.2: Every recursion must stop**
- Lean checks that every recursive function eventually reaches its base case: for programs, that rules out accidental infinite loops; for proofs, it matters even more.
- A broken `even` calls itself on `n` again instead of on `k`; nothing gets smaller, so it would go round forever:
  ```lean
  def evenLoops (n : Nat) : Bool :=
    match n with
    | Nat.zero => true
    | Nat.succ k => not (evenLoops n)
  ```
- Lean won't accept it (message cut): `fail to show termination for evenLoops` … `it is unchanged in the recursive calls`.

*Voiceover (recorded, F25, 31.84 s; cues s1 13.36 · s2 24.40):*
> Unlike most languages, Lean checks that every recursive function eventually reaches its base case. For programs, that rules out accidental infinite loops. For proofs, it matters even more. {s1} So here's a broken version of even. In the successor case, it calls itself on n again, instead of on k. Nothing ever gets smaller, so it would go round forever. {s2} Lean won't accept it. The message says it couldn't show termination, because the argument is unchanged in the recursive call.

*Animation, slide S5-2 · Every recursion must stop*
- On "checks" (2.00 s) a caption, *every recursive call reaches its base case*; on "loops." (9.44 s) a chip under it, *no accidental infinite loops*; on "proofs," (10.56 s) a second chip, *proofs depend on it*.
- **The device: a story stick that never moves.** s1 (13.36 s): on "broken" (14.04 s) the `evenLoops` code card sets; on "itself" (17.76 s) the recursive call lights; on "n" (18.48 s) its `n` is ringed rose; on "k." (19.92 s) a grey `k` sets beside it, where it should have been. On "Nothing" (20.88 s) a three-bead string sets beside a story stick (*illustration*: a lath with a pencil mark at the string's length); the string goes into the call and comes back out, and is laid against the stick again: same mark; on "smaller," (21.84 s) again, same mark; on "forever." (23.48 s) the stick's single mark darkens rose: it never moves.
- s2 (24.40 s): on "accept" (25.04 s) a "Lean says no" card sets: `fail to show termination for` / `  evenLoops` / `…` / `it is unchanged in the` / `  recursive calls`; on "unchanged" (29.76 s) those last two lines light; on "call." (31.20 s) its plain reading, *It never gets smaller.*

**S5.3: Adding by recursion**
- Addition looks only at the second number: adding zero to `n` gives `n`; adding the successor of `k'` gives the successor of `n` plus `k'`. The prime hints that `k'` is related to `k` but not the same.
  ```lean
  def plus (n : Nat) (k : Nat) : Nat :=
    match k with
    | Nat.zero => n
    | Nat.succ k' => Nat.succ (plus n k')
  ```
- `plus 3 2` ⇒ `plus 3 (Nat.succ (Nat.succ Nat.zero))` ⇒ `Nat.succ (plus 3 (Nat.succ Nat.zero))` ⇒ `Nat.succ (Nat.succ (plus 3 Nat.zero))` ⇒ `Nat.succ (Nat.succ 3)` ⇒ `5`.
- In beads: the two beads come off one at a time and are threaded back onto three.

*Voiceover (recorded, F26, 37.84 s; cues s1 18.80 · s2 31.52):*
> Addition can be written the same way. It takes two numbers, but only needs to look at the second. Adding zero to n gives n. Adding the successor of k-prime gives the successor of n plus k-prime. The prime is a hint that k-prime is related to k, but not the same. {s1} Here's plus three two. Two is succ of succ of zero. Each step matches one bead and moves it outside the recursive call, until the call reaches zero and gives back three. {s2} In beads: the two beads come off one at a time and are threaded back onto three. That's five.

*Animation, slide S5-3 · Adding by recursion*
- On "Addition" (0.00 s) the `plus` code card sets; on "second." (5.12 s) `match k with` lights; on "zero" (6.56 s) the first arm; on "successor" (9.44 s) the second. On "prime" (14.24 s) the `'` in each `k'` glows gold, with a note, *related to k, not the same*.
- **The device: beads moved from one cord to another, in step with the evaluation.** s1 (18.80 s): on "plus" (19.20 s) the steps start, `plus 3 2`; on "Two" (20.96 s) ⇒ `plus 3 (Nat.succ (Nat.succ Nat.zero))`; on "Each" (23.92 s) ⇒ `Nat.succ (plus 3 (Nat.succ Nat.zero))`, its outer `Nat.succ` gliding out in front of the call; on "outside" (26.60 s) ⇒ `Nat.succ (Nat.succ (plus 3 Nat.zero))`; on "zero" (29.28 s) ⇒ `Nat.succ (Nat.succ 3)`; on "three." (30.56 s) the `3` lights gold.
- s2 (31.52 s): on "beads:" (31.76 s) two strings set under the steps, three beads and two beads; on "off" (33.68 s) the first bead slides off the two-bead cord; on "one" (33.92 s) it crosses to the three-bead cord, and on "time" (34.32 s) the second follows; on "threaded" (35.12 s) both thread on. On "five." (37.20 s) the last step, ⇒ `5`, and a gold `5` beside five beads.

**S5.4: Multiplying and subtracting**
- Multiplication adds `n` to itself `k` times; subtraction takes the predecessor `k` times. Both have the same shape: an answer at zero, then a step from `k'` to its successor.
  ```lean
  def times (n : Nat) (k : Nat) : Nat :=
    match k with
    | Nat.zero => Nat.zero
    | Nat.succ k' => plus n (times n k')

  def minus (n : Nat) (k : Nat) : Nat :=
    match k with
    | Nat.zero => n
    | Nat.succ k' => pred (minus n k')
  ```
- `#eval times 3 4` gives `12`; `#eval minus 7 2` gives `5`; `#eval minus 2 7` gives `0`, because `pred` stops at zero.

*Voiceover (recorded, F27, 26.48 s; cues s1 17.64):*
> Once you see addition as applying successor k times, the rest follow. Multiplication adds n to itself k times, and subtraction takes the predecessor k times. Both have the same shape: an answer at zero, then a step from k-prime to its successor. {s1} Three times four is twelve. Seven minus two is five. And two minus seven is zero, because pred stops at zero.

*Animation, slide S5-4 · Multiplying and subtracting*
- On "Multiplication" (4.80 s) the `times` code card sets on the left, captioned *repeated plus*; on "subtraction" (8.16 s) the `minus` card on the right, *repeated pred*. On "shape:" (12.40 s) both `Nat.zero` arms light together; on "successor." (16.40 s) both `Nat.succ k'` arms.
- **The device: one run of beads tiled k times.** s1 (17.64 s): on "Three" (17.64 s) a run of three beads (*illustration*) sets in a narrow window; on "four" (18.24 s) `tile` repeats the window four times across for about a second and a half, and the tiles join into one cord of twelve beads on a cap; on "twelve." (18.88 s) `#eval times 3 4` and its reply `12`.
- On "Seven" (19.84 s) a seven-bead string; on "two" (20.72 s) two beads slide off it (the peel, callback S4-3); on "five." (21.44 s) `#eval minus 7 2`, `5`. On "two" (22.40 s) a two-bead string; on "seven" (22.96 s) both beads slide off and the empty cord bumps against its cap, which stays; on "zero," (23.80 s) `#eval minus 2 7`, `0`; on "stops" (25.20 s) the cap glows, *pred stops at zero*.

**S5.5: Not every recursion is structural**
- Division as repeated subtraction: if `n` is less than `k`, the answer is zero; otherwise one more than `n - k` divided by `k`.
  ```lean
  def div (n : Nat) (k : Nat) : Nat :=
    if n < k then
      0
    else Nat.succ (div (n - k) k)
  ```
- Lean rejects it (message cut): `fail to show termination for div` … `failed to prove termination` … `⊢ n - k < n`. The recursive call is on `n - k`, the result of another function, not on a bead peeled off the input, so Lean can't see it getting smaller.
- And with `k = 0` it really would loop: `div 5 0` ⇒ `Nat.succ (div (5 - 0) 0)` ⇒ `Nat.succ (div 5 0)` ⇒ …. When such a function really does terminate, you can give Lean the reason, and then it is accepted.

*Voiceover (recorded, F28, 40.48 s; cues s1 14.40 · s2 25.92 · s3 34.72):*
> Not every function fits the recipe. Division can be written as repeated subtraction: if n is less than k, the answer is zero; otherwise it's one more than n minus k, divided by k. {s1} Lean rejects it. The recursive call isn't on a bead peeled off the input. It's on n minus k, the result of another function, so Lean can't see that it's getting smaller. {s2} And it's right to worry. Divide five by zero, and five minus zero is five again, so the function would call itself forever. {s3} When a function like this really does terminate, you can give Lean the reason, and then it's accepted.

*Animation, slide S5-5 · Not every recursion is structural*
- On "Division" (2.80 s) the `div` code card sets, captioned *division as repeated subtraction*; on "less" (6.80 s) `n < k` lights; on "zero;" (8.56 s) the `0`; on "otherwise" (9.52 s) the `else` line.
- **The device: a saw cut instead of a peel.** s1 (14.40 s): on "rejects" (14.88 s) a "Lean says no" card sets: `fail to show termination for` / `  div` / `…` / `failed to prove termination` / `⊢ n - k < n`. On "peeled" (17.84 s) a bead-string for `n` sets, and its outer bead lifts and drops back (the peel, callback S4-3). On "minus" (20.32 s) a saw (*illustration*) cuts a run of beads off instead, a piece the size of `k`; on "smaller." (25.12 s) a grey "?" hangs over the cut string, and the card's plain reading sets: *Smaller, but not by peeling a bead.*
- s2 (25.92 s): on "Divide" (27.68 s) rose steps start, `div 5 0`; on "five" (29.84 s) ⇒ `Nat.succ (div (5 - 0) 0)`; on "zero" (30.56 s) the saw passes through the string and takes nothing; on "again," (31.44 s) ⇒ `Nat.succ (div 5 0)`; on "forever." (33.76 s) ⇒ `…`, with a rose loop arrow and *with k = 0, it never stops*.
- s3 (34.72 s): on "terminate," (36.88 s) the loop arrow fades; on "reason," (38.64 s) a green line sets under everything, *Give Lean a reason the function stops, and it accepts it*, and holds.

---

## S6. Outro (~0.6 min)

**S6.1: Build it, take it apart**
- You build values from constructors: structures bundle named fields; inductive types offer a choice of constructors, some containing smaller values of the same type.
- You take values apart with `match`, one arm per constructor, using the same shapes you built them with.
- Recursive functions follow the shape of the data: an answer at zero, a step to the next one, and a guarantee from Lean that they stop. Knowing how to build a value means knowing how to take it apart.

*Voiceover (recorded, F29, 32.16 s; cues s1 1.76 · s2 13.12 · s3 19.68):*
> So, in short. {s1} You build values from constructors: structures bundle named fields, and inductive types offer a choice of constructors, some of which can contain smaller values of the same type. {s2} You take values apart with match, one arm per constructor, using the same shapes you built them with. {s3} And recursive functions follow the shape of the data: an answer at zero, a step to the next one, and a guarantee from Lean that they stop. Knowing how to build a value means knowing how to take it apart.

*Animation, slide S6-1 · Build it, take it apart*
- On "short." (0.80 s) the heading, *In short*.
- s1 (1.76 s): on "build" (2.04 s) a lilac panel sets on the left with S0-1's frame (callback); on "structures" (4.56 s) its line *structures: named fields*; on "inductive" (6.64 s) *inductive types: a choice of constructors*; on "smaller" (10.72 s) a small frame sets inside one of the frame's slots.
- s2 (13.12 s): on "match," (14.72 s) a blue panel sets on the right with S0-1's stencil (callback), relettered `Nat.succ k`; on "arm" (15.76 s) *one arm per constructor*; on "shapes" (18.08 s) *the same shapes you built with*.
- s3 (19.68 s): on "recursive" (20.04 s) a green strip sets under both panels with a three-bead string and S5-1's shop card (callbacks); on "zero," (23.44 s) *an answer at zero*; on "step" (24.32 s) *a step to the next*; on "guarantee" (25.92 s) *and Lean checks they stop*.
- **The device: a box joint closing.** On "Knowing" (28.48 s) the facing edges of the build panel and the take-apart panel are cut into fingers (*illustration*); on "take" (31.12 s) the two panels slide together and interlock as one box joint, and the banner sets across them: *Knowing how to build a value means knowing how to take it apart.*

**S6.2: Title card**
- The title, *Build It, Take It Apart*, over a constructor frame and its stencil.

*Voiceover (recorded, F30, 2.00 s; cues s1 0.96):*
> Build it. {s1} Take it apart.

*Animation, slide S6-2 · Title card*
- **The device: the cold open's frame and stencil, once more** (callback, S0-1). On "Build" (0.00 s) the `Point.mk` frame with `4.3` and `3.4` sets faint at the left; s1 (0.96 s): on "Take" (0.96 s) the stencil `{ x := a, y := b }` lifts off it to the right; on "apart." (1.28 s) the title *Build It, Take It Apart* sets large across both, and nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline (`../OUTLINE.md` §§ 6–9 and § 22). Every Lean snippet and reply on screen comes from the source, which compiles each example and compares each message against Lean when it is built (here **Lean v4.36.0-rc2**, commit 5c905a9); the old deck showed the same. Nothing was run for this outline.
1. **The source's problems (§ 22) that touch this video:** none of its four prose slips is in this material. Its one forward reference here, the final chapter on termination proofs, is dropped: the voice says only that Lean accepts such a function once it is given the reason (F28), and S5-5's "Lean says no" card stops before the message's list of possible solutions (`termination_by`, `decreasing_by`).
2. **`div` really loops when `k = 0`** (the old outline's Check): `div 5 0` recurses on `5 - 0 = 5` forever, so the rejection is not a technicality. S5-5 shows the steps `div 5 0` ⇒ `Nat.succ (div (5 - 0) 0)` ⇒ `Nat.succ (div 5 0)` ⇒ ….
3. **The cut messages.** Full source text, for reference:
   - `evenLoops`: `fail to show termination for / evenLoops / with errors / failed to infer structural recursion: / Not considering parameter n of evenLoops: / it is unchanged in the recursive calls / no parameters suitable for structural recursion / well-founded recursion cannot be used, …`. The card shows the first two lines, "…", and "it is unchanged in the recursive calls".
   - `div`: `fail to show termination for / div / with errors / … / failed to prove termination, possible solutions: / … / k n : Nat / h✝ : ¬n < k / ⊢ n - k < n`. The card shows the first two lines, "…", "failed to prove termination" and the goal `⊢ n - k < n`.
   - `{ x := 0.0, y := 0.0 }` without a type: `invalid {...} notation, expected type is not known`, shown whole (S2-6).
4. **The pause answers (S2.12)** were run in Lean v4.36.0-rc2 for the old outline: `Book : Type`; `Book.makeBook : String → String → Float → Book`; `Book.title : Book → String`; `Book.author : Book → String`; `Book.price : Book → Float`.
5. **Replies on screen,** all from the source as the old deck showed them: `#eval origin` ⇒ `{ x := 0.000000, y := 0.000000 }`; `#eval origin.x` ⇒ `0.000000`; `addPoints` ⇒ `{ x := -6.500000, y := 32.200000 }`; `distance` ⇒ `5.000000`; `({ x := 0.0, y := 0.0 } : Point)` and `{ x := 0.0, y := 0.0 : Point}` both have type `Point`; `fourAndThree` ⇒ `{ x := 4.300000, y := 3.400000 }`, `zeroX fourAndThree` ⇒ `{ x := 0.000000, y := 3.400000 }`; `#check Point.mk 1.5 2.8` ⇒ `{ x := 1.5, y := 2.8 } : Point`; `Point.mk : Float → Float → Point`; `Point.x : Point → Float`, `Point.y : Point → Float`; `"one string".append " and another"` ⇒ `"one string and another"`; `fourAndThree.modifyBoth Float.floor` ⇒ `{ x := 4.000000, y := 3.000000 }`; `pred 5` ⇒ `4`, `pred 839` ⇒ `838`, `pred 0` ⇒ `0`; `times 3 4` ⇒ `12`, `minus 7 2` ⇒ `5`, `minus 2 7` ⇒ `0`; the `#check` types of `1.2`, `-454.2123215`, `0.0`, `0` and `(0 : Float)` (S2-2); the refresher's `#eval 1 + 2` ⇒ `3`, `"great oak"` and `#eval add1 7` ⇒ `8`.
6. **Spacing in `depth`.** The source writes the pattern `{ x:= h, y := w, z := d }` (no space before the first `:=`). The screen shows `{ x := h, y := w, z := d }`, as the old deck did; Lean reads the two the same.
7. **Values the source doesn't give** are marked *for example*: the Cartesian / polar pair (3, 4) and r = 5, θ ≈ 0.93 rad (S2-1); the `Point3D` value (1.0, 2.0, 3.0) and its depth `3.0` (S4-4; the source has no `#eval depth`); the two-bead string in S4-1; `(1 + (2 × 3))` in S3-1.
8. **Illustrations, not from the source,** each labelled where it could be mistaken for data: the bench line and tenon-and-mortise fit (S0-1); the French cleat (S1-1); the cutting list (S1-2); the levels crush (S2-1); the nail-and-tag hanging (S2-2); the wooden forms (S2-3, S2-6); the glue-up (S2-4); the steel tape and try square (S2-5); the pencil mark (S2-6); the *new field* cavity, the ragged edges and the jig (S2-7); the green holding outline and overlaid replies (S2-8); the dry fit and the C# / Java card (S2-9); the calipers (S2-10); the plane and shavings (S2-11); the chalk lines (S2-12); the wall rack, chain and tree (S3-1); the folding-rule hinge (S3-2); the parentheses closing into beads (S3-3); the C# boxes and the TypeScript tags (S3-4); the grey two-pass block (S4-1); the chalk bracket (S4-3); the dovetailed `Point3D` joint (S4-4); the shop card and the two-faced block (S5-1); the story stick (S5-2); the tiled window (S5-4); the saw (S5-5); the box joint (S6-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms in it. `tools/gen-narr.mjs` (`SPOKEN`) supplied "hash-eval" for `#eval`; every other form below was written that way in the storyboard's `vo` lines and recorded as written (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `#eval` | "hash-eval" | F02 |
| `add1` | "add-one" | F02 |
| `Nat → Nat` | "Nat arrow Nat" | F02 |
| `origin.x` | "origin-dot-x" | F06, F13 |
| `p1`, `p2` | "p-one", "p-two" | F07 |
| `(0 : Float)` | "zero, colon, Float" | F05 |
| `: Point` | "colon Point" | F09 |
| `zeroX` | "zero-x" | F11 |
| `fourAndThree` | "four-and-three" | F11, F14 |
| C# | "C sharp" | F12, F19 |
| `Point.mk` | "Point-dot-mk" | F12 |
| `Point.x`, `Point.y` | "Point-dot-x", "Point-dot-y" | F13 |
| `String.append` | "String-dot-append" | F14 |
| `modifyBoth` | "modify-Both" | F14 |
| `Float.floor` | "Float-dot-floor" | F14 |
| `makeBook`, `Book.makeBook` | "make-Book", "Book-dot-make-Book" | F15 |
| `Nat.succ`, `Nat.zero` | "Nat-dot-succ", "Nat-dot-zero" | F18, F20, F21 |
| `instanceof` | "instance-of" | F20 |
| `isZero` | "is-Zero" | F20, F21 |
| `Nat.succ k` | "succ-k" | F21, F22 |
| 3D | "three-D" | F23 |
| `p.z` | "p-dot-z" | F23 |
| `k'` | "k-prime" | F26, F27 |

## Appendix C: Build plan

A Remotion project in `products/everything-evaluates/part2/video/`, from the current Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/every-time-round/video/`: `package.json`, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/timeline.mjs`, `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Keep the kit's palette, which already matches the series' roles (gold values, teal types, `violet` as lilac for constructors and keywords, blue functions and commands, `red` as rose for errors, green checked answers, `dim` / `slate` grey).
2. **Replace `creusot.tsx` with `lean.tsx`,** ported from the Lean kit in `part2/storyboard/draw.js` (from about line 608): the token colouring (`lc`: the keyword set `KW`, the token regex `TOK`, capitalised names teal, literals gold, `#commands` blue), the code card (`codeL`, with a highlighted line), the infoview strip (`info`), the "Lean says no" card (`nope`), evaluation steps (`rung`, `ladder`, the ⟦…⟧ glow) and type tags (`ttag`). Write `motifs.tsx` for the recurring elements, ported from `cbox` (the constructor frame: tab, slots, an empty or slotless variant), `stencil` (fit / miss, named holes) and `beads` (cap, beads, `peel`, a label per bead); drop the old motifs from `every-time-round`. The countdown ring is the kit's `Ring`.
3. **Audio.** Copy `deck/audio/F01.mp3 … F30.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 30 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F30`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'12.56s'`, the word's start as written in this outline); a helper `at('same', 12.56)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **The pause.** F15 has one 4.0 s gap (at 15.386 s, 3.997 s long). The countdown ring runs exactly over it; every other element of the scene is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `mirror` (S0-1, on the frame layer only, 12.56–14.00 s), `levels` (S2-1, on both frames, 22.24–24.60 s, crushed then restored), `roughenEdges` (S2-7, on the written-out line and its frame, 19.04–21.60 s), `evolve` (S3-1, on the tree only, 23.60–25.60 s), `fisheye` (S4-2, centred on the outermost bead, 23.76–25.40 s), `tile` (S5-4, on the three-bead window, 18.24–19.80 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `mirror` reflects its input, so render the frame on its own layer and cross-fade the reflection into the drawn stencil as the effect ends; `levels` should be animated on its input and output ranges, not cut; `tile` repeats a whole layer, so give it a layer that holds only the three-bead window and hand over to a drawn twelve-bead cord at the end of its window; `fisheye` needs its centre on the bead's position. Test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during the gap, the top-right corner clear while the ring is up, no series line, Lean text identical to Appendix A); then render to `out/build-it-take-it-apart.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 16:40.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Build It, Take It Apart*, the old deck's title, kept: the recorded voice says it (F30) and the whole video is its two halves.
- **Recorded lines that break a rule:** none. F01 ("This video is about both halves") refers only to this video. F13 ("the dot you wrote earlier") refers to S2.3 of this video. F02 ("First, a quick refresher") is a refresher of plain facts and names no earlier video. The voice names no person, no source, no section and no other video; the languages it names are named as languages.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere (the old deck's *Programming in Lean · video 2 of 4* is gone).
  - The old refresher's 2 × 2 grid becomes four cards hung on a French cleat, and its blue "machine" for `add1` a plain function block with a type tag (S1-1).
  - The old numbered road map becomes a cutting list (S1-2).
  - The old red ✗ "same data, different types" becomes the `levels` crush and lift, with the ✗ kept small (S2-1).
  - The old constructor boxes are kept as the constructor frame (recurring 2) but drawn open, with no lid, so nothing echoes the lidded boxes of *A Frame for Every Call*; the old cog on the C# constructor is dropped (gears belong to *Nothing But Functions*) for a highlight stepping down the code (S2-9).
  - The old blue machine for `Point.x` becomes calipers (S2-10); the old rounding is shown with a hand plane (S2-11).
  - The old bead-string and stencils are kept (the recorded voice names both); the old "true/false light" for `even` becomes a two-faced block (S5-1); the old red loop arrow over `evenLoops` becomes a story stick whose mark never moves, so the loop arrow is used once only, for `div 5 0` (S5-5).
  - The old three cards and banner of the outro become two panels and a strip that close as a box joint (S6-1).
- **Lean added from the source, not shown by the old deck:** `def fourAndThree : Point := { x := 4.3, y := 3.4 }` (S2.8; the old deck drew the frame only), and `#check Point.mk 1.5 2.8` with its reply `{ x := 1.5, y := 2.8 } : Point` (S2.9; the old deck dropped `1.5` and `2.8` into the frame without the line). Both are verbatim from the source's Structures page, where the voice's "you can call it directly, though the curly braces are the usual style" comes from.
- **Workshop pieces drawn with Lean labels** (the forms in S2-3 and S2-6, the *new field* cavity in S2-7) carry no Lean code that the source doesn't have: the extra field in S2-7 is an empty cavity, not a new declaration.
- **Two values the voice says but the source doesn't print** are marked *for example*: θ ≈ 0.93 (S2-1) and `depth`'s `3.0` (S4-4).
- **Rejected first choices** (each collided with an earlier video or another part of this series): a sorting screen for Float / Nat (*Nothing But Functions*), a shadow board for the refresher (*Nothing But Functions*), drawers for accessors (Part 4's print shop has labelled drawers), an exploded view for `depth` (*Nothing But Functions*, *Chip to Grip*), a step counter for `evenLoops` (*Only What Fits*), a long workbench of stations for the outro (*Nothing But Functions*), and labelled jars for type tags (Part 1's kitchen).
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `mirror` build and take apart as reflections, `levels` same data that means different things, `roughenEdges` the fragile hand-written update, `evolve` data that keeps growing, `fisheye` the only bead a match looks at, `tile` multiplication as repetition.
- **Build deviations (Remotion build, 2026-12-10).**
  - Heavy-effect parameters as built (all six work in their windows): `mirror({direction: 'horizontal', position: 0.5})` on a full-frame `Fx` holding only the frame layer (an off-screen `Fx` is refused by HtmlInCanvas), its opacity crossing into the drawn stencil from 13.50 s; `levels({outputBlack: 0.42·c, outputWhite: 1 − 0.5·c, gamma: 1})` animated in and out over 22.24–24.60 s; `roughenEdges({amount, border: 22, scale: 0.08, seed: 231})` over 19.04–21.60 s; `evolve({progress, direction: 'angle', angle: 45, feather: 0.15})` on the tree only, 23.60–25.60 s; `fisheye({fieldOfView: 0 → 2.1, center: outer bead, radius: 0.9, zoom: 1})` from 23.76 s to the scene's end (25.44 s); `tile({horizontal: true, vertical: false})` on a clip that widens from the three-bead window to four times its width over 18.24–19.80 s, then a drawn twelve-bead cord.
  - F04: the outline's 19.28 s for "two" is 19.04 s in `timing.json`; the build keys on 19.04 s.
  - F09: the seated loose part grows a slot for its *: Point* mark, so Point's stamp is redrawn above it to stay readable.
  - F29: the panels are shorter (425 px) and the box-joint banner sits in the gap between the panels and the recursion strip, not over the panels' text; the small frame in the `y` slot is drawn without a tab.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | Source section |
|---|---|---|---|
| F01 | S0.1 | 6.hook (cold open) | §1.4, §1.5.1 |
| F02 | S1.1 | recap | §1.1–§1.3 |
| F03 | S1.2 | map (title, plan) | — |
| F04 | S2.1 | 6.1 (product types for domain concepts) | §1.4 |
| F05 | S2.2 | 6.1 (`Float`) | §1.4 |
| F06 | S2.3 | 6.1 (`structure Point`, `origin`, dot) | §1.4 |
| F07 | S2.4 | 6.1 (`addPoints`) | §1.4 |
| F08 | S2.5 | 6.1 (`distance`) | §1.4 |
| F09 | S2.6 | 6.1 (`Point3D`, annotations) | §1.4 |
| F10 | S2.7 | 6.2 (updating means copying, `with`) | §1.4.1 |
| F11 | S2.8 | 6.2 (`fourAndThree` unchanged) | §1.4.1 |
| F12 | S2.9 | 6.3 (constructors, `point ::`) | §1.4.2 |
| F13 | S2.10 | 6.3 (accessors) | §1.4.2 |
| F14 | S2.11 | 6.3 (generalized dot notation) | §1.4.2 |
| F15 | S2.12 | 6.ex (pause: `Book`) | §1.4 exercises |
| F16 | S3.1 | 7.1 (choices and unbounded data) | §1.5 |
| F17 | S3.2 | 7.2 (`Bool`) | §1.5 |
| F18 | S3.3 | 7.3 (`Nat`) | §1.5 |
| F19 | S3.4 | 7.4 (class hierarchies, TypeScript) | §1.5 |
| F20 | S4.1 | 8.1 (`match`, `isZero`) | §1.5.1 |
| F21 | S4.2 | 8.1 (`isZero` steps) | §1.5.1 |
| F22 | S4.3 | 8.2 (`pred`) | §1.5.1 |
| F23 | S4.4 | 8.3 (`depth`) | §1.5.1 |
| F24 | S5.1 | 9.1 (`even`, structural recursion) | §1.5.2 |
| F25 | S5.2 | 9.2 (`evenLoops`, termination) | §1.5.2 |
| F26 | S5.3 | 9.3 (`plus`) | §1.5.2 |
| F27 | S5.4 | 9.3 (`times`, `minus`) | §1.5.2 |
| F28 | S5.5 | 9.4 (`div`) | §1.5.2 |
| F29 | S6.1 | end (summary) | — |
| F30 | S6.2 | end (title card) | — |

Not used, as in the old deck: the exercises on `RectangularPrism`, `Segment` and `Hamster` (only `Book` is the pause beat); the source's pointer to a later chapter for termination proofs.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Lean code card, the constructor frame, the stencil, the bead-string, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | tiles seating like tenons in a frame; the frame mirrored into its stencil | `mirror` |
| S1-1 | four cards hung on a French cleat | — |
| S1-2 | the plan as a pencilled cutting list | — |
| S2-1 | two look-alike frames crushed to one grey and lifted apart | `levels` |
| S2-2 | type tags hung from the decimal point like tags on a nail | — |
| S2-3 | the declaration lifted off as a wooden form, filled by the braces | — |
| S2-4 | two frames glued up slot on slot | — |
| S2-5 | steel tapes on the legs; the carpenter's 3-4-5 check with a try square | — |
| S2-6 | an unmarked part hovering between two forms; a pencil mark outside, then inside (callback S2-3's forms) | — |
| S2-7 | a freehand copy with ragged edges, then a jig | `roughenEdges` |
| S2-8 | a shared piece linked back to the old frame; two replies laid exactly over each other | — |
| S2-9 | a dry fit beside a C# constructor whose lines run | — |
| S2-10 | calipers set to one field | — |
| S2-11 | the target walking the parameter list to the first Point slot; a hand plane taking off the fractions | — |
| S2-12 | chalk lines snapped from each declaration line to its name (pause ring) | — |
| S3-1 | a wall rack of alternatives, one lifted out; a tree growing a branch | `evolve` |
| S3-2 | slotless frames; the `Bool.` prefix folding away like a folding-rule segment | — |
| S3-3 | nested parentheses closing into beads on a cord | — |
| S3-4 | three type boxes collapsing into one type with two tabs; tags moving onto the tabs | — |
| S4-1 | two passes merged into one; match arms lifting off the code as stencils | — |
| S4-2 | a fisheye on the outermost bead | `fisheye` |
| S4-3 | a chalk bracket `k` under everything inside the outer bead; the peel | — |
| S4-4 | a dovetailed three-piece joint knocked apart by the pattern | — |
| S5-1 | a shop card; a two-faced block rolled over each bead | — |
| S5-2 | a story stick whose mark never moves | — |
| S5-3 | beads moved from one cord to another in step with the evaluation | — |
| S5-4 | a run of three beads tiled four times (callback S4-3's peel) | `tile` |
| S5-5 | a saw cut instead of a peel; a cut that takes nothing (callback S4-3's peel) | — |
| S6-1 | two panels cut into fingers and closed as a box joint (callbacks S0-1, S3-3, S5-1) | — |
| S6-2 | the cold open's frame and stencil under the title (callback S0-1) | — |
