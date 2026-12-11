# Any Type Will Do
### Types as arguments in Lean: polymorphic structures and functions, a first dependent type, lists as numbers with luggage, implicit arguments and metavariables, the standard toolkit (Option, pairs, sums, Unit, Empty), and the messages Lean gives about datatypes
*An explainer for the polymorphism pages of D. T. Christiansen, *Functional Programming in Lean* (built HTML in `material/fp-lean/`, from github.com/leanprover/fp-lean at commit 5c905a9, Lean v4.36.0-rc2): Polymorphism and its subsections Linked Lists, Implicit Arguments, More Built-In Datatypes (Option, Prod, Sum, Unit, Empty, why "sum" and "product") and Messages You May Meet *[§1.6, §1.6.1–1.6.4]*, with a one-minute refresher of evaluation, functions, structures and pattern matching *[§1.1, §1.3–1.5]*. Code and messages are the old deck's, as Lean v4.36.0-rc2 printed them (Appendix A).*

A rendered video (Remotion, 1920×1080) of 32 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old storyboard's "Programming in Lean · video 3 of 4" is gone, and nothing says "part", "last time" or "as we saw". The one minute of background it needs (evaluation, `def`, function types, one argument at a time, structures, inductive types, `match`) is S1, stated as plain facts. The screen never says "the book", "the chapter", "the author(s)", "exercise" or a section number; tags like *[§1.6.2]* are production notes only. The recorded voice refers only to "this video" (F01) and to "here" and "what follows" (F03, F04), never outside it (Appendix D).
- **No people.** The recorded voice names none; it names languages only (C#, Java, Kotlin, C), which are written as plain grey text. Anything drawn is a container, a ship, a crane, a gate, a bead, a card or a diagram, never a figure.
- **Forward references are dropped** on screen. The source points to a later chapter for universe levels and to "the next section" for simultaneous matching; neither is shown, and the voice says neither.
- **Lean code and outputs are exact.** Every snippet, `#eval` result, `#check` type and error message on screen is the one the old deck showed (checked against Lean v4.36.0-rc2; the source's own code, built by its Verso toolchain). No new Lean output is invented, and no snippet beyond the old deck's is shown (Appendix D). Long messages are cut to their key lines, and the cut is shown with "…". Anything drawn that is not from the source is labelled: the port pictures (*illustration*), the bill-of-lading ditto marks, the quay-desk lever, the expression tree with its tags, the polarity marks, and the customs form (*illustration*).
- **The voiceover is fixed.** Same 32 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (18.48 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "luggage." (11.20 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One pause beat** (S5.9, F27), found by the `<gap 4>` in its recorded voiceover. It has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a type argument filling every place that mentions it, an argument used up from the front of a type, a match deciding both a value and its type, a list's luggage dropped to leave its length, a type keyed out of a call because Lean can find it, two unknowns that are one, a box that cannot be read until it is opened, slots counted two ways. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S2-4 recalls S1-1's replaced call; S3-1 recalls S2-2's container; S3-4 recalls S3-1's two constructors; S4-3 recalls S4-1's placard reader; S4-4 carries S4-3's chips and cord; S5-4 recalls S0-1's crane; S5-6 carries S5-5's name tags; S5-9 recalls S5-8's bay plan and quay row; S7-1 recalls S2-2, S3-3, S3-4 and S4-3; S7-2 recalls S2-2's setpoint panel).
  - The metaphor world of this video is **a shipping port**: a value is a container with its constructor stencilled on the door, its cargo inside and its type on a placard; a type argument is the one setting that every compartment follows; a function that works for any type is a crane that serves every berth; a pair is a twin-lift; a sum is a box that opens at one end only; a product's values fill a ship's bay plan. Plain code motion (a term reducing, a type appearing in the infoview, a pattern lighting its arm) needs no metaphor. Nothing is borrowed from the other worlds of this series (a kitchen, a carpenter's workshop, a print shop) or of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp; none of the shipping-crate devices of the simply-typed explainer (a crate that must contain itself, a loading gauge on a dock, a dock crane lifting a declaration, a riveted data plate, a waybill, stencils stamping crates, a label printer); no mould, pour or sprue for substitution; no gears, hoppers, clutch or tool turret; no flags on halyards; no tally counter, split-flap board or railway.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `burlap` (S3-3): the woven sacking of the cargo sacks that hang from the beads, so a list's entries read as luggage, not as part of the string;
    - `colorKey` (S4-1): the types' teal keyed out of two calls, leaving exactly what you write once the type argument is implicit;
    - `saturation` (S4-4): colour flooding back into two grey unknowns at the same instant, when naming `α := Int` solves both;
    - `lensBlur` (S5-1): the contents of an `Option Int` thrown out of focus, readable only once you look inside;
    - `irisWipe` (S5-7): the iris closing on `Empty`, a type with nothing in it to see, ever;
    - `gridlines` (S5-8): the rows and columns of a ship's bay plan, ruled over `Bool × Unit` so that every pair has its slot.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for evaluation steps, never ⟹; 1/2, never ½. Inside Lean code, symbols stay exactly as Lean prints them (`→`, `×`, `⊕`, `:=`, `α`, `?m.3`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 18:39.5 of recorded speech (1119.5 s over 32 frames, including the one 4 s pause), about **19:00** with ~0.65 s per scene for tails and gaps. 8 sections, 32 slides. |
| **Assumed audience** | A programmer who knows variables, functions and data structures in an everyday language (Python, Java, C#, JavaScript), but has not used a functional language. S1 restates the six facts the video relies on: a program is an expression, `def`, function types, one argument at a time, structures, and inductive types taken apart by `match`. |
| **Thesis** | In Lean a type is an ordinary value, so a datatype or a function can take one as an argument, and the rest of its type can mention it; any argument can be named that way, which is what dependent types are. Lists are the everyday example: an inductive type with a type argument, shaped like a natural number, so functions over them follow the same two-arm shape. Lean usually works type arguments out for itself; when it can't, a metavariable in the message says to add a type. The standard toolkit (Option, pairs, sums, Unit, Empty) is built the same way, and the messages Lean gives about datatypes each teach one rule. |
| **One-line answer** | Pass types like any other argument, let Lean fill them in where it can, and build everyday data from type-taking constructors. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Type argument:** a type passed to a datatype or a function, like any argument (`List Nat`, `PPoint Nat`, `replaceX Nat`). **Polymorphism:** datatypes and definitions that take types as arguments (not subclass overriding).
- **`Type`:** the type of types (`Nat : Type`). **α, β:** the customary names for type arguments.
- **Dependent type:** a type computed from a value (`posOrNegThree`).
- **`List`, `nil`, `cons`, head, tail;** `[]` for nil, `::` (read "cons") for cons; `xs`, `ys` read "exes", "whys".
- **Implicit argument** `{α : Type}`, filled in by Lean; **named argument** `(α := Int)`.
- **Metavariable** `?m.3`: an unknown part of the program.
- **`Option`** (`some`, `none`); **`Prod`** (`α × β`, pairs `(a, b)`); **`Sum`** (`α ⊕ β`, `inl`, `inr`, left and right injection); **`Unit`** (`()`); **`Empty`**.
- **`deriving Repr`:** asks Lean to write the display code when the type is defined. **Universe level** (named only) and **non-positive occurrence** (shown, not explained further).

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `:=`, `=>`, `->`-style arrows and `::` look as typed; Lean's own `→`, `×`, `⊕` and `α` are kept. At most 9 lines in a code card (`posOrNegThree`, S2.5).
- **Evaluation steps** are stacked with ⇒ between them (the rewrite ladder), as in S1.1 and S3.3; the part about to be replaced glows gold first.
- **Error messages** are cut to one to three lines, the cut shown with "…", exactly as in the old deck.
- **Captions are plain English,** at most ~3 lines beside a code card. Lists build one item at a time.
- **Spoken forms:** P-Point (`PPoint`), replace-X, nat-origin, pos-or-neg-three, primes-under-ten, add-one (`add1`), head-question-mark (`head?`), head-bang (`head!`), head-D (`headD`), in-L, in-R, pet-name, how-many-dogs, My-Type, Repper (`Repr`), hash-check (`#check`), question-mark-m-three (`?m.3`), colon-equals (`:=`), circled plus (`⊕`), cross (`×`). The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit: near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **The series' colour roles, everywhere** (old outline §21), with the kit's hex values:
  - **values** gold #ffbf5e (numbers, strings, `true`, cargo);
  - **types** teal #5ec4b6 (placards, `: Nat` tags, type arguments);
  - **constructors and keywords** lilac #b39dff (`def`, `match`, `inductive`, container door stencils, `List.cons`);
  - **functions and commands** blue #6aa9ff (`#eval`, `#check`, function names, the crane);
  - **errors** rose #ff6b6b ("Lean says no" cards);
  - **checked answers** green #5fd99a (✓, banners);
  - **unknowns and other languages** grey #9aa3b5 (`?m.3`, `List<Nat>`, Kotlin's `T??`).
  - The countdown ring is amber, the kit's #ffbf5e, and appears only in S5.9.
- **The port is drawn flat:** containers as rounded rectangles with faint vertical corrugation, double doors at one end, a lilac stencil for the constructor and a teal clip-on placard for the type; ships as low hull outlines with a deck line; the quay as one pale line with bollards; cranes as simple blue gantries. No people, no shipping-line names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Lean code card.** One look for all code: a dark panel, Lean coloured token by token (keywords lilac, types teal, literals gold, commands blue, comments dim), with an **infoview** strip under or beside it headed *Lean says* in which `#eval` and `#check` replies print (values gold, types teal). Its rose variant, **"Lean says no"**, carries an error cut to a few mono lines. Every slide that shows Lean uses it.
2. **The container.** A value drawn as a shipping container: its constructor stencilled on the door in lilac (`Point.mk`, `List.cons`, `some`), one compartment per field with its cargo in gold, and a teal placard for its type. A container whose compartments are marked `α` is generic. First drawn in S1.2; appears in S2.2, S2.4, S2.6, S3.1, S3.4, S5.1–S5.5, S5.7, S6.1, S7.1 and S7.2.
3. **The bead-string.** A natural number as `succ` beads on a `zero` cap, the shape the recorded voice names (F04, F13). Lists are the same string with luggage hanging from the beads. First drawn in S1.2; appears in S3.3, S4.3 (a lone cap: the empty list), S4.4 and S7.1.
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S5.9. Nothing else is in the top-right while it is up.

### Running examples (all from the source, as the old deck showed them)
- **`PPoint`, `natOrigin`, `replaceX`** (S2, S4):
  ```lean
  structure PPoint (α : Type) where
    x : α
    y : α

  def natOrigin : PPoint Nat :=
    { x := Nat.zero, y := Nat.zero }

  def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α :=
    { point with x := newX }
  ```
- **`primesUnder10`** `[2, 3, 5, 7]` and **`length`** (S3, S4).
- **`posOrNegThree`** (S2.5, S2.6).
- **`List.head?`** and the empty list `[]` (S4.3, S4.4, S5.3).
- **`fives`, `sevens`** (S5.4); **`PetName`, `animals`, `howManyDogs`** (S5.5, S5.6).
- **`WoodSplittingTool`, `Firewood`, `MyType`** (S6).

### Pause beat (4 s countdown ring)
1. **S5.9, count them.** `Bool × Bool` and `Bool ⊕ Bool` on a question card. *How many values does each have?* *(Four and four: the pair picks true or false twice, 2 × 2; the sum picks a side, then true or false, 2 + 2. The same number, for different reasons.)*

---

## S0. Cold open (~1.0 min) *[§1.6 intro]*

**S0.1: One length for every list**
- Three lists of three types: `[2, 3, 5, 7] : List Nat`, `["Sourdough", "bread"] : List String`, `[true, false] : List Bool`.
- One `length` function counts all three: 4, 2 and 2. No separate length per entry type.
- The trick: in Lean, a type can be passed to a function like any other argument. That is what this video is about.

*Voiceover (recorded, F01, 30.72 s; cues s1 8.64 · s2 18.48):*
> Here are three lists. Some prime numbers, a couple of words, and two true-or-false values. Each one has a different type. {s1} Now count them. Do you need three different length functions, one for each kind of entry? In Lean, you don't. One function handles all three. {s2} Four, two and two. The trick is that in Lean, a type can be passed to a function like any other argument. That one idea, and what it lets you build, is what this video is about.

*Animation, slide S0-1 · One length for every list*
- On "three" (0.48 s) three low ships slide in at three berths along a quay (*illustration*). Each deck carries one list's entries as small gold containers: on "prime" (2.00 s) `2 3 5 7`; on "words," (3.44 s) `"Sourdough" "bread"`; on "true-or-false" (4.80 s) `true false`. On "different" (7.36 s) a teal placard hangs from each bow: `List Nat`, `List String`, `List Bool`.
- s1 (8.64 s): on "three" (10.40 s) three faint grey cranes flicker in, one per berth, each labelled `length` with a different grey suffix (*for numbers*, *for strings*, *for Bools*); on "don't." (15.04 s) all three fade.
- **The device: one quay crane that serves every berth.** On "One" (15.92 s) a single blue gantry crane labelled `length` stands on the quay rail. On "handles" (16.64 s) it rolls along the rail, stopping over each ship in turn while its spreader touches each container once. s2 (18.48 s): the counts land beside each berth in gold, on "Four," (18.48 s) `4`, on "two" (19.36 s) `2`, on "two." (20.00 s) `2`.
- On "type" (22.88 s) each ship's teal placard lifts off its bow and slides into one slot on the crane's cab, marked `α`, one after the other, the last landing on "argument." (25.40 s); a teal caption sets under the crane: *the type is just another argument*. Nothing moves after "about." (30.20 s).

**S0.2: Title and road map**
- The title, *Any Type Will Do*.
- Five stops: types as arguments; lists; letting Lean find the type; a toolkit (Option, pairs, sums); when Lean says no.

*Voiceover (recorded, F02, 28.56 s; cues s1 1.28 · s2 6.96 · s3 12.40 · s4 17.52 · s5 24.72):*
> Here's the plan. {s1} First, types as arguments: datatypes and functions that work for any type. {s2} Then lists, the most common example, and why a list is shaped like a number. {s3} Then how Lean works out type arguments for you, and what to do when it can't. {s4} Then a small toolkit every Lean program uses: Option instead of null, pairs, and sums. {s5} And finally, a few messages you'll meet when Lean says no.

*Animation, slide S0-2 · Title and road map*
- On "Here's" (0.00 s) the title *Any Type Will Do* sets large along the corrugated side of one long container (*illustration*), upper third; on "plan." (0.40 s) a clipboard slides in under it, headed *manifest*, with five empty numbered lines.
- **The device: a cargo manifest filled in line by line.** Each line is written as it is named, with a small cargo-code square at its left in its section's colour: s1 (1.28 s), on "types" (2.00 s), teal *1 · types as arguments*; s2 (6.96 s), on "lists," (7.52 s), lilac *2 · lists*.
- s3 (12.40 s), on "works" (13.44 s), blue *3 · letting Lean find the type*; s4 (17.52 s), on "toolkit" (18.40 s), gold *4 · a toolkit: Option, pairs, sums*.
- s5 (24.72 s), on "messages" (26.00 s), rose *5 · when Lean says no*. On "no." (28.00 s) the first line's square fills; nothing else moves.

---

## S1. A quick refresher (~1.3 min) *[§1.1, §1.3–1.5, recapped]*

**S1.1: Refresher: expressions and functions**
- In Lean a program is an expression, and running it means evaluating it.
- `def add1 (n : Nat) : Nat := n + 1`; evaluating `add1 7`: `add1 7 ⇒ 7 + 1 ⇒ 8`.
- Every function has a type: `add1 : Nat → Nat`. Every function takes one argument at a time: `maximum : Nat → Nat → Nat`, given `3`, is `maximum 3 : Nat → Nat`, waiting for the second number.

*Voiceover (recorded, F03, 37.36 s; cues s1 9.84 · s2 24.80):*
> First, a quick refresher, so everything here stands on its own. In Lean, a program is an expression, and running it means evaluating it. {s1} You define names with def. Here, add-one takes a natural number, a Nat, and adds one. To evaluate add-one of seven, Lean replaces the call with the body, seven plus one, and then that with eight. {s2} Every function has a type. Add-one's is Nat arrow Nat. And every function takes one argument at a time: maximum, given three, hands back a new function, waiting for the second number.

*Animation, slide S1-1 · Refresher: expressions and functions*
- On "refresher," (1.16 s) a small heading *A quick refresher* sets top-left; on "expression," (6.32 s) the Lean code card (recurring 1) opens, empty.
- s1 (9.84 s): on "def." (11.12 s) `def add1 (n : Nat) : Nat := n + 1` types into the card; on "seven," (18.48 s) `add1 7` sets below it.
- **The device: the call cut out and the body set in its place.** On "replaces" (19.52 s) `add1 7` lifts a few pixels out of its line, gold-edged, leaving a gap; on "body," (20.80 s) the body `n + 1` drops into the gap with the `7` riding into `n`'s place: `7 + 1`. On "eight." (23.84 s) `7 + 1` folds to a gold `8`. The three states stay stacked as a ladder: `add1 7 ⇒ 7 + 1 ⇒ 8`.
- s2 (24.80 s): on "Nat" (27.68 s) teal `add1 : Nat → Nat` sets beside the card. On "maximum," (32.32 s) a blue card `maximum : Nat → Nat → Nat`; on "three," (33.44 s) a gold `3` slides under its first `Nat`, which fills gold; on "new" (34.88 s) the rest, `Nat → Nat`, lifts out as a second blue card `maximum 3 : Nat → Nat`; on "waiting" (35.92 s) its one open `Nat` pulses once.

**S1.2: Refresher: data from constructors**
- A structure bundles named fields into a new type; its constructor just holds them:
  ```lean
  structure Point where
    x : Float
    y : Float
  ```
  `Point.mk` holding `1.5` and `2.8`.
- An inductive type is a choice of constructors. `inductive Nat where | zero : Nat | succ (n : Nat) : Nat`; three is `succ (succ (succ zero))`, three beads on a zero cap.
- `match` takes data apart: the value drops through the first pattern it fits, and a name like `k` captures what is inside.
  ```lean
  def pred (n : Nat) : Nat :=
    match n with
    | Nat.zero => Nat.zero
    | Nat.succ k => k
  ```
  `pred 3  ⇒  2`.

*Voiceover (recorded, F04, 38.32 s; cues s1 14.48 · s2 27.76):*
> Second: data. A structure bundles named fields into a brand-new type. A Point holds an x and a y, and its constructor, Point-dot-mk, just holds them, like a box with two slots. {s1} An inductive type offers a choice of constructors. The natural numbers are built from zero and succ, short for successor: one more than another number. So three is three succ beads on a zero cap. {s2} And you take data apart with match. The value drops through the first pattern it fits, and a name like k captures what's inside. That's all you need for what follows.

*Animation, slide S1-2 · Refresher: data from constructors*
- On "structure" (2.24 s) `structure Point where …` sets in the code card; on "constructor," (8.80 s) the container (recurring 2) draws beside it, door stencilled `Point.mk`, two compartments; on "two" (13.12 s) gold `1.5` and `2.8` slide in under the field names `x` and `y`.
- s1 (14.48 s): on "inductive" (14.68 s) `inductive Nat where …` replaces the structure in the card. On "zero" (19.36 s) a lilac cap labelled `zero`; on "succ," (20.08 s) one bead labelled `succ` beside it. On "three" (25.28 s) the bead-string (recurring 3) for 3 builds, beads threading onto the cap on "three" (25.28 s), "succ" (25.60 s) and "beads" (25.92 s); on "cap." (26.88 s) the caption `succ (succ (succ zero))`.
- **The device: the outer bead unclipped and the rest named.** s2 (27.76 s): on "match." (29.52 s) `def pred …` sets in, its two arms as two rows. On "drops" (30.96 s) the bead-string for 3 slides down past the `Nat.zero` row, which dims (it fits only a bare cap), and stops at `Nat.succ k`; on "captures" (34.64 s) the outermost bead unclips and falls away, and a green bracket closes round the two beads left, labelled `k`; on "inside." (35.44 s) `pred 3  ⇒  2` sets under it.

---

## S2. Types as arguments (~3.7 min) *[§1.6 intro]*

**S2.1: Types take arguments**
- Types can take arguments: `List Nat`, `List String`, `List (List Point)`.
- In C# or Java that is `List<Nat>`; Lean uses a space, the way it passes any argument to a function.
- In functional programming, polymorphism means datatypes and definitions that take types as arguments, not subclasses overriding their parent's behaviour.

*Voiceover (recorded, F05, 42.08 s; cues s1 14.64 · s2 24.80):*
> Start with something familiar. In Lean, types can take arguments. List Nat is a list of natural numbers, List String a list of strings, and List of List Point a list of lists of points. {s1} If you've used C-sharp or Java, that's List of Nat in angle brackets. Lean just uses a space, the same way it passes an argument to a function. {s2} In functional programming, this is what polymorphism means: datatypes and definitions that take types as arguments. It's not the object-oriented sense, of subclasses overriding their parent's behavior. Here, polymorphism always means types as arguments.

*Animation, slide S2-1 · Types take arguments*
- On "List" (5.20 s) teal `List Nat` sets large on the left; on "List" (8.24 s) `List String` under it; on "List" (11.04 s) `List (List Point)`, its inner `List Point` underlined faintly as one argument.
- s1 (14.64 s): on "C-sharp" (15.36 s) a grey column sets on the right, labelled *C#, Java*: `List<Nat>`, `List<String>`, `List<List<Point>>`.
- **The device: angle brackets folding into a space.** On "space," (20.96 s) the `<` and `>` of each grey line fold flat and shrink to nothing while the gap after `List` widens to one space; the grey lines now spell what the teal ones say, and slide left to sit on them. On "function." (23.60 s) a small caption: *a space: how Lean passes any argument*.
- s2 (24.80 s): on "polymorphism" (26.88 s) a teal card *polymorphism = types as arguments*; on "object-oriented" (33.28 s) a grey card beside it, *subclasses overriding behaviour*, with a small grey class tree; on "Here," (38.16 s) the grey card slides back and dims; on "always" (39.68 s) the teal card takes a green ✓.

**S2.2: A point of any type**
- A plain `Point` insists on `Float` coordinates; nothing about points needs that.
  ```lean
  structure PPoint (α : Type) where
    x : α
    y : α
  ```
  Greek letters are the custom for type arguments.
- Give it `Nat`, and `α` is replaced by `Nat` everywhere: `def natOrigin : PPoint Nat := { x := Nat.zero, y := Nat.zero }`.
- `Type` is the type of types: `Nat : Type`, `List String : Type`, `PPoint Int : Type`. Types are ordinary values, so passing one needs no special syntax.

*Voiceover (recorded, F06, 38.16 s; cues s1 15.84 · s2 25.84):*
> Here's a point that works for any type. A plain Point insists its coordinates are Floats. But nothing about points needs that. P-Point takes a type, named alpha, and uses it for both fields. Greek letters are the custom for type arguments. {s1} Give it Nat, and alpha is replaced by Nat everywhere: both fields become Nats. Nat-origin is a P-Point of Nat with both coordinates zero. {s2} And what's the type of a type? It's called Type. Nat, List String and P-Point Int all have type Type. Types are ordinary values, so passing one needs no special syntax.

*Animation, slide S2-2 · A point of any type*
- On "Point" (2.96 s) a plain container (recurring 2) stencilled `Point.mk`, both compartments marked teal `Float`; on "nothing" (6.16 s) the two `Float` marks fade to dashed blanks.
- On "P-Point" (8.32 s) `structure PPoint (α : Type) where …` sets in the code card, and the door re-stencils `PPoint α`; on "both" (11.96 s) both compartments take a teal `α`.
- **The device: a reefer's single setpoint.** On "Greek" (13.12 s) a small control panel appears on the container's end wall, like a refrigerated container's (*illustration*), showing one setting: `α`. s1 (15.84 s): on "Nat," (16.16 s) the setting turns to `Nat`; on "replaced" (17.52 s) a teal wash runs from the panel through the whole interior, and on "everywhere:" (18.56 s) both compartments re-mark `Nat` in the same frame. On "Nat-origin" (21.68 s) `def natOrigin …` sets in the card, and on "zero." (24.88 s) gold `Nat.zero` cargo drops into both compartments.
- s2 (25.84 s): on "Type." (28.56 s) a teal rack labelled `Type` stands at the right; on "Nat," (29.52 s), "List" (30.08 s) and "P-Point" (31.04 s) three placards slot into it, reading `Nat : Type`, `List String : Type`, `PPoint Int : Type`; on "ordinary" (34.40 s) the three placards take a thin gold outline, the colour of values, and hold.

**S2.3: A function that takes a type**
- `replaceX` swaps out the `x` of a `PPoint`. To work for any type, its first argument is the type itself:
  ```lean
  def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α :=
    { point with x := newX }
  ```
- The later arguments mention `α`: whatever type comes first, the rest must agree with it.
- `#check (replaceX)` shows the first argument named inside the type:
  ```lean
  replaceX : (α : Type) → PPoint α → α → PPoint α
  ```

*Voiceover (recorded, F07, 38.56 s; cues s1 12.16 · s2 22.96):*
> Functions can take types too. Replace-X swaps out the x coordinate of a P-Point. To work for points of any type, its first argument is the type itself, alpha. {s1} The later arguments mention alpha: the point is a P-Point of alpha, and the new x is an alpha. Whatever type comes first, the rest must agree with it. {s2} Ask Lean for its type with hash-check, and you'll see the first argument named inside the type: alpha, of type Type, then arrow P-Point alpha, arrow alpha, arrow P-Point alpha. The later parts refer back to that name.

*Animation, slide S2-3 · A function that takes a type*
- On "Replace-X" (2.48 s) the definition sets in the code card; on "x" (4.40 s) `x := newX` takes a gold underline. On "first" (8.88 s) the binder `(α : Type)` lifts into a teal box.
- **The device: ditto marks, as on a bill of lading.** s1 (12.16 s): on "mention" (13.20 s) every later `α` in the first line (in `PPoint α`, in `newX : α`, and the result `PPoint α`) turns for a moment into a teal ditto mark 〃 pointing back up at the boxed `α`, the way a bill's later lines say *same as above* (*illustration*). On "agree" (21.76 s) the marks turn back into `α`, each now joined to the box by a fine teal arc.
- s2 (22.96 s): on "hash-check," (24.64 s) `#check (replaceX)` sets below, and the infoview answers `replaceX : (α : Type) → PPoint α → α → PPoint α`. On "named" (26.88 s) `(α : Type)` in the reply rings teal.
- Each later piece of the reply lights as it is read: on "P-Point" (31.60 s) the first `PPoint α`, on "alpha," (33.36 s) the lone `α`, on "P-Point" (34.56 s) the last `PPoint α`; on "refer" (36.96 s) arcs draw from the three back to the ring, and hold.

**S2.4: Substitution, one level up**
- Supplying the arguments one at a time, the type changes with each:
  ```lean
  replaceX : (α : Type) → PPoint α → α → PPoint α
  replaceX Nat : PPoint Nat → Nat → PPoint Nat
  replaceX Nat natOrigin : Nat → PPoint Nat
  replaceX Nat natOrigin 5 : PPoint Nat
  ```
- Giving `Nat` replaces every `α` in the rest of the type: a function call's substitution, done in the type.
- Evaluating works as usual: `#eval replaceX Nat natOrigin 5` gives `{ x := 5, y := 0 }`.

*Voiceover (recorded, F08, 34.88 s; cues s1 4.24 · s2 18.16 · s3 23.76 · s4 26.72):*
> Watch what happens as you supply the arguments one at a time. {s1} Give replace-X the type Nat, and every alpha in the rest of its type becomes Nat. It's exactly how a function call works: the argument's name is replaced by its value, only this time in the type. {s2} Give it nat-origin, and what's left is a function from Nat to a P-Point of Nat. {s3} Give it five, and you have a P-Point of Nat. {s4} And evaluating it works as usual: x is five, y is still zero. A type argument doesn't get in the way of running the code.

*Animation, slide S2-4 · Substitution, one level up*
- On "Watch" (0.00 s) S2-3's reply line sits alone mid-screen: `replaceX : (α : Type) → PPoint α → α → PPoint α`.
- **The device: the colon as a slider.** Each argument joins the left side, and the colon slides right past the piece of the type it uses up. s1 (4.24 s): on "Nat," (6.48 s) a gold `Nat` joins `replaceX`, and the colon slides past `(α : Type) →`; on "every" (7.52 s) each remaining `α` turns to `Nat` in one left-to-right teal sweep that ends on "Nat." (9.92 s): `replaceX Nat : PPoint Nat → Nat → PPoint Nat`.
- On "replaced" (14.48 s), a callback to S1-1: a faint copy of `add1 7 ⇒ 7 + 1` sets underneath, its `n`-to-`7` lined up under the `α`-to-`Nat`; it fades on "type." (17.20 s).
- s2 (18.16 s): on "nat-origin," (18.56 s) gold `natOrigin` joins and the colon slides past `PPoint Nat →`, leaving `Nat → PPoint Nat`. s3 (23.76 s): on "five," (24.08 s) `5` joins and the colon slides past `Nat →`, leaving `PPoint Nat`. Each earlier row stays above, dimmed, so the four rows read as a column.
- s4 (26.72 s): on "evaluating" (26.96 s) `#eval replaceX Nat natOrigin 5` sets in the code card, the infoview answers `{ x := 5, y := 0 }`, and a `PPoint Nat` container (recurring 2) takes the values: on "five," (29.44 s) `5` in `x`, on "zero." (30.96 s) `0` in `y`.

**S2.5: Types that depend on values**
- Any argument can be named, not just a type. `Sign` has two values:
  ```lean
  inductive Sign where
    | pos
    | neg

  def posOrNegThree (s : Sign) :
      match s with | Sign.pos => Nat | Sign.neg => Int :=
    match s with
    | Sign.pos => (3 : Nat)
    | Sign.neg => (-3 : Int)
  ```
- The return type is a `match` on the sign (Nat for `pos`, Int for `neg`); the body matches on the same sign; the two move in lockstep.
- A type that depends on a value: that is what "dependent types" means.

*Voiceover (recorded, F09, 36.56 s; cues s1 11.12 · s2 28.56):*
> Type arguments are named, so later types can refer to them. But nothing says only types can be named. Here's a type with two values, positive and negative. {s1} Pos-or-neg-three takes a sign, and its return type is computed by a match on that sign: Nat for positive, Int for negative. The body matches on the same sign: three as a Nat, or minus three as an Int. The two matches move in lockstep. {s2} A type that depends on a value. That's what the phrase dependent types means, and it's the most unusual thing about Lean.

*Animation, slide S2-5 · Types that depend on values*
- On "Here's" (7.28 s) `inductive Sign where …` sets in the code card; on "positive" (9.28 s) and "negative." (10.08 s) two lilac chips `Sign.pos` and `Sign.neg` set beside it.
- s1 (11.12 s): on "Pos-or-neg-three" (11.12 s) the rest of the code sets in. On "computed" (15.04 s) the type's `match` (lines 5–6) takes a teal bar.
- **The device: one lever, two matches.** On "sign:" (16.32 s) a two-position lever marked `s` appears beside the code (*illustration*: a lever on a quay control desk), with a rod to the type's `match`. On "Nat" (17.20 s) it throws to `pos` and the arm `Sign.pos => Nat` lights; on "Int" (18.64 s) it throws to `neg` and `Sign.neg => Int` lights. On "body" (20.32 s) the body's `match` (lines 7–9) takes a gold bar and a second rod couples it to the same lever.
- On "lockstep." (27.44 s) the lever throws to `pos` and back to `neg`: each time, both matches light their matching arms together, `Nat` with `(3 : Nat)`, then `Int` with `(-3 : Int)`.
- s2 (28.56 s): on "depends" (29.48 s) a teal card sets in, *a type computed from a value*; on "dependent" (32.08 s) its heading writes in, *dependent types*.

**S2.6: Evaluating in the type, too**
- Apply `posOrNegThree` to `Sign.pos`. The expression and its type both mention the sign:
  - the expression `posOrNegThree Sign.pos`, its type `match Sign.pos with | Sign.pos => Nat | …`;
  - the name is replaced by its body: `match Sign.pos with | Sign.pos => (3 : Nat) | …`;
  - both matches are decided at once: `(3 : Nat)` and `Nat`;
  - the value: `3`, of type `Nat`.
- Evaluation happens in the expression and in its type, by the same rules.

*Voiceover (recorded, F10, 32.32 s; cues s1 11.60 · s2 16.72 · s3 25.60):*
> Here's how that evaluates. Apply pos-or-neg-three to positive. On the left, the expression. On the right, its type, which mentions the very same sign. {s1} First, the function's name is replaced by its body: a match on the sign. {s2} Now both matches can be decided at once. The sign is positive, so the value becomes three, as a Nat, and the type becomes Nat. {s3} Three, of type Nat. Evaluation happens in the expression and in its type, by the same rules.

*Animation, slide S2-6 · Evaluating in the type, too*
- On "Apply" (2.00 s) a container (recurring 2) is seen end-on, its twin doors closed (*illustration*). On "left," (5.52 s) the left door takes the gold heading *the expression* and `posOrNegThree Sign.pos`; on "right," (7.68 s) the right door takes the teal heading *its type* and `match Sign.pos with | Sign.pos => Nat | …`. On "same" (10.24 s) the `Sign.pos` on each door glows.
- s1 (11.60 s): on "replaced" (13.36 s) the left door's line is replaced by `match Sign.pos with` / `| Sign.pos => (3 : Nat) | …`; the right door is unchanged.
- **The device: one locking bar across both doors.** s2 (16.72 s): on "both" (17.12 s) a single locking bar drops across both doors, its handle tagged `Sign.pos`. On "decided" (18.08 s) the handle turns; on "positive," (20.24 s) both doors swing open together: behind the left, on "three," (22.16 s) gold `(3 : Nat)`; behind the right, on "Nat." (24.80 s) teal `Nat`.
- s3 (25.60 s): on "Three," (25.60 s) the two halves slide together into one cargo item, a gold `3` with a teal `: Nat` placard and a green ✓. On "same" (31.28 s) a caption: *the same rules, in both*.

---

## S3. Lists (~2.4 min) *[§1.6.1]*

**S3.1: Lists, in square brackets**
- Lean's standard list is written in square brackets: `def primesUnder10 : List Nat := [2, 3, 5, 7]`.
- Behind the brackets, `List` is an inductive type with a type argument, the type of its entries (the library's real definition differs slightly):
  ```lean
  inductive List (α : Type) where
    | nil : List α
    | cons : α → List α → List α
  ```
- `nil` is the empty list; `cons` puts an entry, the head, in front of another list, the tail.

*Voiceover (recorded, F11, 32.32 s; cues s1 9.52 · s2 22.40):*
> Lean's standard list is written in square brackets. Primes-under-ten is the list two, three, five, seven: a List of Nat. {s1} Behind the brackets, List is an inductive type, and like P-Point, it takes a type argument: alpha, the type of its entries. The real library definition differs slightly, but this is the idea. {s2} It has two constructors. Nil is the empty list. Cons takes an entry, called the head, and another list, called the tail, and puts the head in front.

*Animation, slide S3-1 · Lists, in square brackets*
- On "square" (1.92 s) a pair of large lilac square brackets; on "Primes-under-ten" (3.44 s) the definition sets in the code card, and the numbers fill the brackets as said: "two," (5.44 s), "three," (6.16 s), "five," (6.76 s), "seven:" (7.28 s); on "List" (8.08 s) a teal `List Nat` placard clips onto the bracket line.
- **The device: a tarpaulin pulled off.** s1 (9.52 s): on "brackets," (10.00 s) the bracketed line lifts at one corner and folds back like a tarpaulin off a stack (*illustration*), uncovering `inductive List (α : Type) where …` underneath.
- On "P-Point," (13.28 s), a callback to S2-2: a thumbnail of the `PPoint α` container sets beside the code, and its `α` and the `α` of `List α` pulse together; on "entries." (17.20 s) the `α` in `List (α : Type)` takes the caption *the type of its entries*. On "differs" (19.60 s) a small dim note bottom-left: *the library definition differs slightly*.
- s2 (22.40 s): two containers (recurring 2) set on the right: on "Nil" (24.24 s) `List.nil`, empty and flat as an end cap; on "Cons" (26.24 s) `List.cons`, two compartments; on "head," (28.08 s) the left takes teal `α`, labelled *head*; on "tail," (30.08 s) the right takes lilac `List α`, labelled *tail*; on "front." (31.76 s) a short arrow runs from head to tail.

**S3.2: Behind the brackets: a chain of cons cells**
- The same list, built with its constructors:
  ```lean
  def explicitPrimesUnder10 : List Nat :=
    List.cons 2 (List.cons 3 (List.cons 5 (List.cons 7 List.nil)))
  ```
- Each cons is a cell with two slots: an entry, and an arrow to the rest of the list. The chain ends at `nil`.
- A list with n entries has exactly n cons cells, the last pointing at `nil`. `[2, 3, 5, 7]` is the same list, and much easier to read.

*Voiceover (recorded, F12, 30.48 s; cues s1 11.12 · s2 19.68):*
> Written out with its constructors, the same list looks like this: cons two, onto cons three, onto cons five, onto cons seven, onto nil. {s1} Picture each cons as a cell with two slots: an entry, and an arrow to the rest of the list. The chain ends at nil. {s2} A list with n entries has exactly n cons cells, and the last one points at nil. The two definitions are completely equivalent. The brackets are just much easier to read.

*Animation, slide S3-2 · Behind the brackets: a chain of cons cells*
- On "Written" (0.00 s) the definition sets in the code card, its nested parentheses marked by nested lilac underlines.
- **The device: a yard stack, read from the top.** On "cons" (4.24 s) a cons container holding gold `2` stands in a yard slot (*illustration*). On each "onto" the stack so far lifts and a new container slides in under it, as said: "onto" (5.36 s) `3`, "onto" (6.84 s) `5`, "onto" (8.28 s) `7`; on "onto" (9.60 s) a flat lilac ground plate labelled `nil` slides under them all, and on "nil." (10.00 s) the column settles: 2, 3, 5, 7 on `nil`.
- s1 (11.12 s): on "Picture" (11.12 s) the stack tips over to the right and lies flat as a chain; on "cell" (12.56 s) each container splits into two slots; on "entry," (14.40 s) the left slots glow gold; on "arrow" (15.44 s) arrows draw from each right slot to the next cell; on "nil." (18.64 s) the last arrow lands on the `nil` cap.
- s2 (19.68 s): on "entries" (20.56 s) small dim counts `1 2 3 4` set under the cells; on "last" (23.52 s) the fourth arrow pulses into `nil`. On "equivalent." (27.40 s) `[2, 3, 5, 7]` sets beside the code with a green ✓ and the caption *the same list*; on "easier" (29.52 s) the bracket form brightens and the long form dims.

**S3.3: A list is a number with luggage**
- A natural number is a string of `succ` beads on a `zero` cap; two is two beads.
- A list is the same shape with luggage: every cons is a bead with an entry hanging off it, and `nil` is the cap.
- Finding a list's length means dropping the luggage: each cons becomes a succ, nil becomes zero (`cons ↦ succ`, `nil ↦ zero`):
  ```lean
  length String ["Sourdough", "bread"]
  ⇒ length String (List.cons "Sourdough" (List.cons "bread" List.nil))
  ⇒ Nat.succ (length String (List.cons "bread" List.nil))
  ⇒ Nat.succ (Nat.succ (length String List.nil))
  ⇒ Nat.succ (Nat.succ Nat.zero)
  ⇒ 2
  ```

*Voiceover (recorded, F13, 38.40 s; cues s1 9.28 · s2 19.84 · s3 27.36):*
> Here's a useful way to see a list. Remember the natural numbers: a string of succ beads on a zero cap. Two is two beads. {s1} A list is the same shape with luggage. Every cons is a bead with an entry hanging off it, and nil is the cap. A list is a number with luggage. {s2} So finding a list's length means dropping the luggage: replace each cons with a succ, and nil with zero. {s3} For the list sourdough, bread: unfold the brackets, turn the first cons into a succ, then the second, and nil into zero. Two succs on zero is two.

*Animation, slide S3-3 · A list is a number with luggage*
- On "Remember" (2.56 s) the bead-string (recurring 3) for 2 sets top-left: two `succ` beads on a `zero` cap; on "Two" (7.28 s) the caption *a Nat: 2*.
- **The device: luggage on the beads (`burlap`).** s1 (9.28 s): on "luggage." (11.20 s) a second string of four beads draws below, and from each bead a small cargo sack swings down on a short line, stencilled gold `2`, `3`, `5`, `7`. The sacks carry the `burlap` texture of woven sacking (*illustration*) from 11.20 s to 18.80 s, so the entries read as cargo hung on the string, not part of it. On "nil" (15.60 s) the cap glows, captioned *nil is the cap*; on "luggage." (18.80 s) the caption *a list: a number with luggage*, and the texture eases off.
- s2 (19.84 s): on "dropping" (22.00 s) the four sacks' lines part and the sacks drop off the bottom of the screen; on "succ," (24.80 s) the four beads relabel `succ`; on "zero." (26.32 s) the cap relabels `zero`. A card sets at the right: `cons ↦ succ`, `nil ↦ zero`.
- s3 (27.36 s): the ladder builds across the bottom, one row per step: on "sourdough," (28.00 s) row 1; on "unfold" (30.08 s) row 2; on "first" (31.60 s) row 3, its first `List.cons` turning to `Nat.succ` in a gold glow; on "second," (33.52 s) row 4; on "zero." (35.12 s) row 5; on "two." (37.84 s) row 6, a gold `2`.

**S3.4: Functions follow the shape of the data**
- `length` takes the entry type `α` and a list of alphas, `xs`; it is polymorphic (it takes a type) and recursive (it calls itself):
  ```lean
  def length (α : Type) (xs : List α) : Nat :=
    match xs with
    | List.nil => Nat.zero
    | List.cons y ys => Nat.succ (length α ys)
  ```
- Two constructors, so two arms: nil gives zero, cons gives succ of the tail's length. Recursive data leads to recursive functions, polymorphic data to polymorphic ones.
- Patterns can be written the way lists are written: `[]` for nil, `y :: ys` for cons (`| [] => 0`, `| y :: ys => Nat.succ (length α ys)`). `xs` and `ys` are plurals, "exes" and "whys".

*Voiceover (recorded, F14, 42.88 s; cues s1 12.32 · s2 28.88 · s3 37.44):*
> Here's length as a function. It takes the entry type alpha, and a list of alphas, called exes. It's polymorphic, because it takes a type, and recursive, because it calls itself. {s1} Notice the shape. The list type has two constructors, so the match has two arms: nil gives zero, and cons gives succ of the length of the tail. Recursive data leads to recursive functions, and polymorphic data to polymorphic ones. {s2} Lean lets you write the patterns the way lists are written: empty brackets for nil, and a double colon, read cons, between head and tail. {s3} And names like exes and whys are plurals: lists of x's and y's.

*Animation, slide S3-4 · Functions follow the shape of the data*
- On "length" (0.40 s) the definition sets in the code card; on "alpha," (3.44 s) `(α : Type)` takes a teal box, on "exes." (5.84 s) `(xs : List α)` a lilac one. On "polymorphic," (7.20 s) a teal chip *polymorphic* hangs on `(α : Type)`; on "recursive," (9.68 s) a lilac chip *recursive* hangs on the inner `length α ys`.
- **The device: each arm moored to its constructor.** s1 (12.32 s): on "constructors," (14.96 s), a callback to S3-1, the two containers `List.nil` and `List.cons` berth on the right, a quay edge between them and the code (*illustration*). On "nil" (18.24 s) a mooring line runs from the arm `| List.nil => Nat.zero` to a bollard on `List.nil`; on "cons" (19.92 s) a second from `| List.cons y ys => …` to `List.cons`. On "Recursive" (22.96 s) the cons container's tail compartment and the arm's recursive call glow together.
- s2 (28.88 s): the patterns rewrite in place, as the old deck's second version: on "empty" (32.12 s) `List.nil => Nat.zero` morphs to `[] => 0`; on "double" (33.68 s) `List.cons y ys` morphs to `y :: ys`. The mooring lines hold: the shorter patterns moor to the same containers.
- s3 (37.44 s): bottom-left, a small note: on "exes" (38.32 s) one `x` multiplies into `x x x`, captioned `xs` *"exes"*; on "whys" (39.04 s) the same for `ys` *"whys"*; on "plurals:" (39.76 s) *plurals: lists of x's and y's*.

---

## S4. Letting Lean find the type (~2.3 min) *[§1.6.2]*

**S4.1: Let Lean work out the type**
- Passing the type every time is bureaucratic: in `#eval replaceX Nat natOrigin 5` the `Nat` is already decided by `natOrigin`, and in `#eval length String ["Sourdough", "bread"]` the `String` by the list.
- Curly braces make an argument implicit:
  ```lean
  def replaceX {α : Type} (point : PPoint α) (newX : α) : PPoint α :=
    { point with x := newX }
  ```
- Lean fills `α` in from the types of the other arguments: `natOrigin : PPoint Nat`, so `α := Nat`. `#eval replaceX natOrigin 5` gives `{ x := 5, y := 0 }`, the same answer as before.

*Voiceover (recorded, F15, 35.52 s; cues s1 15.04 · s2 23.84):*
> Passing the type every time is bureaucratic. In replace-X Nat nat-origin five, the Nat is already decided by nat-origin: it's a P-Point of Nat. The same goes for String in length String sourdough bread. {s1} So Lean lets you make an argument implicit: wrap it in curly braces instead of parentheses. Now alpha isn't written at the call. {s2} Lean fills it in itself, by looking at the types of the arguments you did give. Nat-origin's type tag says P-Point Nat, so alpha must be Nat. The answer is the same as before.

*Animation, slide S4-1 · Let Lean work out the type*
- On "Passing" (0.00 s) the two `#eval` lines set in the code card, the type arguments `Nat` and `String` teal as always. On "bureaucratic." (1.84 s) both take a grey ring. On "decided" (7.36 s) a thin arrow runs from `natOrigin` back to `Nat`; on "String" (12.08 s) one from `["Sourdough", "bread"]` back to `String`.
- s1 (15.04 s): on "implicit:" (17.04 s) the new definition sets in above; on "curly" (18.40 s) the `(` `)` round `α : Type` turn into `{` `}`, glowing blue.
- **The device: the type keyed out of the call (`colorKey`).** On "written" (22.56 s) a colour key tuned to the types' teal runs over the two call lines only, 22.56–23.80 s: `Nat` and `String` drop out of the calls and leave gaps, which close up on "call." (23.04 s): `#eval replaceX natOrigin 5`. What is left is exactly what you write. The definition above is not keyed and keeps its teal.
- s2 (23.84 s): **a placard reader**, the kind of camera frame a port gate uses to read a container's code (*illustration*): on "looking" (25.80 s) it sweeps over `natOrigin`; on "tag" (29.60 s) natOrigin's teal placard `: PPoint Nat` lights inside the frame; on "Nat." (32.80 s) teal `α := Nat` prints under it. On "answer" (33.60 s) the infoview answers `{ x := 5, y := 0 }`.

**S4.2: Implicitly, and by name**
- `length` with an implicit type; the recursive call is just `length ys`:
  ```lean
  def length {α : Type} (xs : List α) : Nat :=
    match xs with
    | [] => 0
    | y :: ys => Nat.succ (length ys)
  ```
- `#eval length primesUnder10` gives `4`. The library calls it `List.length`, so dot notation works: `#eval primesUnder10.length` gives `4`.
- An implicit argument can be given by name: `#check List.length (α := Int)` gives `List.length : List Int → Nat`.

*Voiceover (recorded, F16, 36.80 s; cues s1 10.44 · s2 22.60):*
> Length works the same way. With alpha in curly braces, the recursive call is just length of whys, and you can apply it straight to primes-under-ten. {s1} Four. The standard library calls this function List-dot-length, so the dot notation you'd use for a structure's fields works too: primes-under-ten dot length, also four. {s2} Sometimes Lean can't work out an implicit argument, or you want to fix it yourself. Then give it by name, in parentheses, with colon-equals. List-dot-length with alpha set to Int is a function from lists of integers to Nat.

*Animation, slide S4-2 · Implicitly, and by name*
- On "Length" (0.00 s) the definition sets in the code card; on "curly" (2.88 s) `{α : Type}` glows blue; on "whys," (6.24 s) the recursive call `length ys` takes a gold underline: no `α` in it. On "primes-under-ten." (8.48 s) `#eval length primesUnder10` sets below.
- s1 (10.44 s): on "Four." (10.44 s) the infoview answers `4`.
- **The device: the function name stepping over its argument.** On "List-dot-length," (13.28 s) a second line starts as a copy of `#eval length primesUnder10`; on "dot" (15.28 s) `length` hops over `primesUnder10` and lands after it, a gold `.` appearing where it lands: `#eval primesUnder10.length`. On "four." (21.28 s) the infoview's second line answers `4`.
- s2 (22.60 s): **a form filled in by field name.** On "name," (28.32 s) `#check List.length (α := Int)` sets in, its `(α := …)` drawn for a moment as a field on a customs form (*illustration*): label `α`, box empty. On "colon-equals." (30.16 s) the `:=` lights; on "Int" (33.68 s) teal `Int` writes into the box; on "function" (34.60 s) the infoview answers `List.length : List Int → Nat`, its `Int` underlined to match.

**S4.3: When there's nothing to look at**
- `head?` asks for a list's first entry, if it has one. Try it on the empty list: `#eval [].head?`.
- Two errors, each cut to two lines:
  ```
  don't know how to synthesize implicit argument `α`
    @_root_.List.head? ?m.3 []
  ```
  ```
  don't know how to synthesize implicit argument `α`
    @List.nil ?m.3
  ```
- The empty list has no entries, so there is nothing to read the type from. `?m.3` is a metavariable, an unknown part of the program; both messages use the same one, so Lean knows the two unknowns are the same type, just not which.

*Voiceover (recorded, F17, 37.28 s; cues s1 9.28 · s2 23.84):*
> Here's a case where inference fails. Head-question-mark asks for the first entry of a list, if it has one. Try it on the empty list. {s1} Lean replies with two errors. It doesn't know how to synthesize the implicit argument alpha: once for head-question-mark, and once for the empty list itself. The empty list has no entries, so there's nothing to read the type from. {s2} The question-mark-m-three in the messages is a metavariable: an unknown part of the program. Both messages use the same one, so Lean knows the two unknowns are the same type. It just doesn't know which type.

*Animation, slide S4-3 · When there's nothing to look at*
- On "Head-question-mark" (2.80 s) a dim caption: *head? asks for a list's first entry, if it has one*. On "empty" (8.00 s) `#eval [].head?` sets in the code card, and a lone `nil` cap (recurring 3, no beads, no luggage) sits on the right.
- s1 (9.28 s): on "two" (10.40 s) the first rose "Lean says no" card sets in, on "errors." (10.72 s) the second. On "head-question-mark," (16.04 s) the first card's line `@_root_.List.head? ?m.3 []` underlines; on "empty" (18.00 s) the second card's `@List.nil ?m.3`.
- A callback to S4-1's placard reader: on "nothing" (21.92 s) the reader's frame sweeps over the lone `nil` cap and finds no placard and no cargo to read; on "from." (22.96 s) its readout shows a grey `?`.
- **The device: two errors, one unknown.** s2 (23.84 s): on "question-mark-m-three" (24.00 s) the `?m.3` in each card rings grey; on "metavariable:" (26.64 s) the two lift out of the cards as two grey chips; on "same" (31.36 s) a dashed grey cord ties them together; on "which" (36.40 s) a grey `?` hangs from the knot.

**S4.4: Telling Lean the type**
- Name the implicit argument: `#eval [].head? (α := Int)` gives `none`; both unknowns are solved at once. An empty list has no first entry.
- Or annotate the list: `#eval ([] : List Int).head?` gives `none` too.
- Rule of thumb: when an error mentions a metavariable, Lean is missing a type, and an annotation usually fixes it.

*Voiceover (recorded, F18, 30.00 s; cues s1 3.20 · s2 15.44 · s3 21.76):*
> The fix is to give Lean the missing piece. {s1} Name the implicit argument: head-question-mark with alpha set to Int. Now both unknowns are solved at once, and the answer is none: an empty list has no first entry. {s2} Or annotate the list itself: the empty list, as a List of Int. Same answer. {s3} A rule of thumb worth keeping: when an error mentions a metavariable, Lean is missing a type, and an annotation usually fixes it.

*Animation, slide S4-4 · Telling Lean the type*
- On "The" (0.00 s) the two grey `?m.3` chips and their cord from S4-3 sit centre-right, with the lone `nil` cap under them; on "missing" (1.76 s) the knot pulses once.
- s1 (3.20 s): on "head-question-mark" (5.20 s) `#eval [].head? (α := Int)` sets in the code card; on "Int." (7.52 s) its `Int` glows teal.
- **The device: colour returning to the unknowns (`saturation`).** The two chips are drawn as teal chips with the effect's saturation at 0, so they read grey. On "both" (8.88 s) a teal pulse runs from the code's `Int` down the cord; from "solved" (9.80 s) the `saturation` effect lifts both chips from 0 to full together, done by "once," (10.32 s), while their text crossfades from `?m.3` to `Int`. On "none:" (11.92 s) the infoview answers `none`.
- s2 (15.44 s): on "annotate" (15.92 s) `#eval ([] : List Int).head?` sets in; on "Int." (19.68 s) a teal `List Int` placard clips onto the lone `nil` cap; on "Same" (20.48 s) the infoview answers `none`.
- s3 (21.76 s): on "rule" (21.84 s) a green banner sets in, *a metavariable in an error: Lean is missing a type*; on "annotation" (28.08 s) it ends *add one*.

---

## S5. The toolkit: Option, pairs, sums, Unit, Empty (~5.7 min) *[§1.6.3]*

**S5.1: Option, instead of null**
- Many languages mark a missing value with null; Lean doesn't. Its standard library has `Option`:
  ```lean
  inductive Option (α : Type) : Type where
    | none : Option α
    | some (val : α) : Option α
  ```
  `some` holds a value; `none` holds nothing.
- An `Option Int` is a different type from `Int`, so it can't be used where an `Int` is expected: you look inside first, and decide what to do about `none`.
- So the type checker won't let you forget the check for nothing. Nullable types in C# or Kotlin do something similar, with one important difference.

*Voiceover (recorded, F19, 35.52 s; cues s1 15.84 · s2 25.72):*
> Many languages mark a missing value with null. Lean doesn't. Instead, the standard library has a type called Option, which wraps another type with a way to say nothing's there. Some holds a value. None holds nothing. {s1} An Option Int is a different type from Int, so you can't use one where an Int is expected. You have to look inside first, and decide what to do about none. {s2} That means the type checker won't let you forget the check for a missing value. A nullable type in C-sharp or Kotlin does something similar, with one important difference.

*Animation, slide S5-1 · Option, instead of null*
- On "null." (2.32 s) a grey `null` chip at the left; on "doesn't." (3.76 s) it dims away. On "Option," (7.68 s) the definition sets in the code card. On "Some" (12.16 s) a container (recurring 2) stencilled `some`, doors open on a gold `360`; on "None" (14.00 s) a second, stencilled `none`, doors open on nothing.
- **The device: a box you can't read until you open it (`lensBlur`).** s1 (15.84 s): on "Option" (16.08 s) the `some 360` container's doors close and a teal placard `Option Int` clips on. On "different" (17.20 s) the `lensBlur` effect throws its contents out of focus, 17.20–22.44 s: the cargo is there, but not readable through the type. On "expected." (20.76 s) the container slides towards a dashed teal berth marked `expects Int`, too big for it, and stops short with a small rose ✗.
- On "look" (22.08 s) the doors open; by "inside" (22.44 s) the blur has pulled back to sharp and `360` reads again; on "none." (24.80 s) the empty `none` container takes a small caption, *and if it's none?*
- s2 (25.72 s): on "checker" (26.56 s) a green banner: *the type checker won't let you forget the check for nothing*; on "Kotlin" (31.76 s) a grey chip `Int?` *(C#, Kotlin)* sets beside it; on "difference." (34.72 s) the chip takes a small grey `?`.

**S5.2: Options nest**
- `Option (Option Int)` has three kinds of value: `none`; `some none`, a box holding an empty box; and `some (some 360)`.
- Kotlin's nullable types don't nest: a doubly nullable type is the same as a singly nullable one, `T?? = T?`.
- Rarely matters; but it can tell "there was no answer" apart from "the answer was nothing".

*Voiceover (recorded, F20, 31.84 s; cues s1 13.68 · s2 23.04):*
> Here's that difference. Options nest. An Option of Option Int has three kinds of value: none; some none, a box holding an empty box; and some of some three-sixty. {s1} Kotlin's nullable types don't nest that way. A doubly nullable type is the same as a singly nullable one, so the inner layer simply disappears. {s2} It rarely matters in practice. But when you need to tell 'there was no answer' apart from 'the answer was nothing', the extra layer is there.

*Animation, slide S5-2 · Options nest*
- On "Options" (1.68 s) the type `Option (Option Int)` sets large in teal mono, top.
- **The device: containers inside containers.** On "none;" (7.12 s) an empty 40-foot container (recurring 2) stencilled `none`. On "some" (8.00 s) a second 40-foot container stencilled `some`; on "box" (9.04 s) its doors open on a 20-foot container inside, stencilled `none`, whose own doors open on "empty" (9.84 s) on nothing. On "some" (11.44 s) a third, `some`, holding a 20-foot `some`, which holds a gold `360` on "three-sixty." (12.32 s). Mono labels under each: `none`, `some none`, `some (some 360)`.
- s1 (13.68 s): on "Kotlin's" (13.68 s) on the right, in grey, a dashed outer box `T??` holding a dashed inner box `T?`. On "inner" (20.72 s) the inner box's outline dissolves and leaves one box; on "disappears." (21.84 s) the caption `T?? = T?`.
- s2 (23.04 s): on "rarely" (23.24 s) a dim caption *rarely matters*; on "tell" (25.88 s) the `none` container takes the caption *there was no answer*; on "answer" (28.64 s) the `some none` container takes *the answer was nothing*; on "extra" (30.24 s) the inner box of `some none` glows, and holds.

**S5.3: head?, head!, headD and head**
- `List.head?` is written with a match:
  ```lean
  def List.head? {α : Type} (xs : List α) : Option α :=
    match xs with
    | [] => none
    | y :: _ => some y
  ```
  `#eval primesUnder10.head?` gives `some 2`.
- `_` matches anything without naming it: the tail is ignored.
- Operations that might fail come as a family: `head?` returns an Option, `head!` crashes on an empty list, `headD` takes a default, and plain `head` asks for evidence that the list isn't empty. `?` and `!` are just part of the names.

*Voiceover (recorded, F21, 37.28 s; cues s1 10.00 · s2 17.92 · s3 33.36):*
> Head-question-mark is written with a match: the empty list gives none, and a cons gives some of its head. On primes-under-ten, that's some two. {s1} The underscore in the second pattern matches anything without giving it a name. It says, clearly, that the tail is ignored. {s2} Lean names operations that might fail as a family. Head-question-mark returns an Option. Head-bang crashes on an empty list. Head-D takes a default to return instead. And plain head asks you for evidence that the list isn't empty. {s3} The question mark and the exclamation mark are simply part of the names.

*Animation, slide S5-3 · head?, head!, headD and head*
- On "Head-question-mark" (0.00 s) the definition sets in the code card; on "none," (3.92 s) the arm `[] => none` lights; on "head." (6.08 s) the arm `y :: _ => some y`. On "primes-under-ten," (7.12 s) `#eval primesUnder10.head?` sets in, and on "two." (9.12 s) the infoview answers `some 2`.
- s1 (10.00 s): on "underscore" (10.16 s) the `_` takes a gold ring; on "name." (13.68 s) the pattern's cons container (recurring 2) sets beside it: the head compartment carries a name tag `y`, the tail compartment a blank tag; on "ignored." (16.72 s) the tail compartment dims.
- **The device: four windows of one port office** (*illustration*), the same request posted at each: *the first entry of `[]`*. s2 (17.92 s): on "family." (20.40 s) four windows set in a row, labelled `head?`, `head!`, `headD`, `head`. On "Option." (23.20 s) `head?`'s window hands back an empty `none` container (gold); on "crashes" (24.64 s) `head!`'s shutter slams down with a small rose burst; on "default" (27.68 s) `headD`'s window hands back the default you supplied (green); on "evidence" (31.04 s) `head`'s window stays shut, with a teal slot marked *proof that the list isn't empty*.
- s3 (33.36 s): on "question" (33.60 s) the `?` of `head?` underlines, on "exclamation" (34.44 s) the `!` of `head!`; on "names." (36.48 s) the caption *just part of the name*.

**S5.4: Pairs: Prod**
- `Prod` joins two values of possibly different types, a first and a second: a structure with two type arguments.
  ```lean
  structure Prod (α : Type) (β : Type) : Type where
    fst : α
    snd : β
  ```
- Written `α × β`, with pairs in parentheses:
  ```lean
  def fives : String × Int := { fst := "five", snd := 5 }
  def fives : String × Int := ("five", 5)
  ```
- Both notations nest to the right: a triple is a pair whose second half is another pair.
  ```lean
  def sevens : String × Int × Nat := ("VII", 7, 4 + 3)
  def sevens : String × (Int × Nat) := ("VII", (7, 4 + 3))
  ```
  For your own ideas, a structure with good field names is usually clearer; pairs are for generic code and tiny jobs.

*Voiceover (recorded, F22, 41.04 s; cues s1 13.36 · s2 26.24 · s3 32.72):*
> Next, pairs. Prod, short for product, joins two values of possibly different types: a first and a second. It's a structure with two type arguments, alpha and beta. {s1} Pairs are so common they get special notation. The type is written alpha cross beta, like a Cartesian product, and a pair is written in parentheses: five the string, and five the number. {s2} Both notations nest to the right: a triple is really a pair whose second half is another pair. {s3} For ideas in your own program, a structure with good field names is usually clearer. Pairs are for generic code, and for tiny jobs.

*Animation, slide S5-4 · Pairs: Prod*
- On "Prod," (2.00 s) the definition sets in the code card; on "first" (7.36 s) and "second." (8.16 s) a `Prod.mk` container (recurring 2) shows its two compartments `fst` and `snd`; on "alpha" (11.80 s) and "beta." (12.52 s) they take teal `α` and `β`.
- s1 (13.36 s): on "alpha" (17.36 s) teal `α × β` sets large; on "parentheses:" (22.12 s) the two `fives` lines set in, record form above, pair form below; gold `"five"` fills `fst` on "five" (23.40 s) and `5` fills `snd` on "five" (24.72 s).
- **The device: a twin-lift**, a callback to S0-1's crane. s2 (26.24 s): on "nest" (27.20 s) the two `sevens` lines set in. On "triple" (28.84 s) the crane's spreader comes down over three boxes in a row, `"VII"`, `7` and `4 + 3`; on "pair" (30.00 s) it can lift only two units, so it takes `"VII"` and, on "another" (31.60 s), `7` and `4 + 3` already locked together as one twin with a lilac bracket: `("VII", (7, 4 + 3))`.
- s3 (32.72 s): on "structure" (34.80 s) a card *your own idea? a structure, with good field names*; on "generic" (38.56 s) a second card *generic code, tiny jobs? a pair*.

**S5.5: Choices: Sum**
- A product is this and that; a sum is this or that:
  ```lean
  inductive Sum (α : Type) (β : Type) : Type where
    | inl : α → Sum α β
    | inr : β → Sum α β
  ```
  Left injection and right injection, written `α ⊕ β`.
- Pet names: dogs on the left, cats on the right:
  ```lean
  def PetName : Type := String ⊕ String

  def animals : List PetName :=
    [Sum.inl "Spot", Sum.inr "Tiger", Sum.inl "Fifi",
     Sum.inl "Rex", Sum.inr "Floof"]
  ```
- Each name carries its side: Spot, Fifi and Rex are dogs; Tiger and Floof are cats. In a real program a custom type with constructors `dog` and `cat` would read better.

*Voiceover (recorded, F23, 44.80 s; cues s1 17.84 · s2 32.08):*
> If a product is this and that, a sum is this or that. A Sum of alpha and beta is either in-L applied to an alpha, or in-R applied to a beta: left injection, and right injection. It's written alpha, circled plus, beta. {s1} Say a pet's name is either a dog's name or a cat's name. Both are strings, so pet-name is String, circled plus, String: in-L for dogs, in-R for cats. Here are five pets. {s2} Each name carries which side it's on. Spot, Fifi and Rex are dogs; Tiger and Floof are cats. In a real program, a custom type with constructors named dog and cat would read better.

*Animation, slide S5-5 · Choices: Sum*
- On "that," (1.36 s) a small `Prod.mk` container with both compartments full, captioned *this and that*; on "sum" (2.24 s) beside it a container with doors at both ends (*illustration*), captioned on "or" (3.20 s) *this or that*.
- **The device: the box that opens at one end only.** On "Sum" (4.24 s) the definition sets in the code card. On "in-L" (6.56 s) the left doors open on teal `α`, the end stencilled `inl`; on "in-R" (8.88 s) the left doors close and the right doors open on teal `β`, stencilled `inr`. Never both at once. On "circled" (15.20 s) teal `α ⊕ β` sets above.
- s1 (17.84 s): on "pet-name" (23.28 s) `def PetName …` sets in; on "in-L" (27.04 s) the box's left end is tagged *dogs*, on "in-R" (28.40 s) the right end *cats*. On "five" (30.88 s) `def animals …` sets in.
- s2 (32.08 s): five gold name tags set along a quay line in list order (*illustration*); on "side" (33.36 s) each slides to its side of a centre line, `inl` left and `inr` right. The tags light as named: "Spot," (34.80 s), "Fifi" (35.12 s), "Rex" (35.76 s) on the left; "Tiger" (37.28 s), "Floof" (37.92 s) on the right. On "custom" (41.12 s) a dim note: *a custom type with `dog` and `cat` would read better*.

**S5.6: Counting the dogs**
- Match on the list: the empty list has no dogs; an `inl` (a dog) counts the rest and adds one; an `inr` (a cat) just counts the rest. Underscores ignore the names.
  ```lean
  def howManyDogs (pets : List PetName) : Nat :=
    match pets with
    | [] => 0
    | Sum.inl _ :: morePets => howManyDogs morePets + 1
    | Sum.inr _ :: morePets => howManyDogs morePets
  ```
- Down the list: Spot 1, Tiger skip, Fifi 2, Rex 3, Floof skip. `#eval howManyDogs animals` gives `3`.
- `howManyDogs morePets + 1` means `(howManyDogs morePets) + 1`: function calls bind more tightly than operators like `+`.

*Voiceover (recorded, F24, 38.96 s; cues s1 17.52 · s2 26.88):*
> To count the dogs, match on the list. The empty list has no dogs. If the first name is an in-L, a dog, count the rest and add one. If it's an in-R, a cat, just count the rest. The underscores ignore the names themselves. {s1} Down the list: Spot, one. Tiger, skip. Fifi, two. Rex, three. Floof, skip. {s2} Three dogs. One detail in the code: how-many-dogs more-pets plus one means count the rest, then add one. Function calls bind more tightly than operators like plus.

*Animation, slide S5-6 · Counting the dogs*
- On "count" (0.16 s) the definition sets in the code card; its arms light as named: on "empty" (3.04 s) `| [] => 0`; on "in-L," (6.76 s) the `Sum.inl` arm; on "in-R," (11.20 s) the `Sum.inr` arm; on "underscores" (14.72 s) both `_` take a gold ring.
- **The device: a two-lane port gate** (*illustration*). s1 (17.52 s): S5-5's five tags queue at a gate with a left lane (the `inl` arm, `+ 1`) and a right lane (the `inr` arm). Each passes as named, and the arm it takes lights in the code: on "Spot," (18.72 s) left lane, a green `1` chalked on it on "one." (19.52 s); on "Tiger," (20.32 s) right lane, *skip* on "skip." (21.12 s); on "Fifi," (21.92 s) left, `2` on "two." (22.72 s); on "Rex," (23.60 s) left, `3` on "three." (24.40 s); on "Floof," (25.20 s) right, *skip* on "skip." (26.00 s).
- s2 (26.88 s): on "Three" (26.88 s) `#eval howManyDogs animals` sets in and the infoview answers `3`.
- On "how-many-dogs" (30.00 s) the expression `howManyDogs morePets + 1` lifts out large; on "count" (32.96 s) grey brackets close round `howManyDogs morePets`; on "add" (34.24 s) the `+ 1` lights outside them; on "bind" (36.16 s) the caption `(howManyDogs morePets) + 1`.

**S5.7: Unit, and Empty**
- `Unit` has exactly one constructor with no arguments, so exactly one value, written `()`:
  ```lean
  inductive Unit : Type where
    | unit : Unit
  ```
- In polymorphic code it is a placeholder: an expression type annotated at every node.
  ```lean
  inductive ArithExpr (ann : Type) : Type where
    | int : ann → Int → ArithExpr ann
    | plus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann
    | minus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann
    | times : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann
  ```
  From a parser, `ArithExpr SourcePos`; built by hand, `ArithExpr Unit`. It also plays the part of `void` in C: a return with nothing interesting.
- `Empty` has no constructors at all, so no values; it marks code that can never be reached.

*Voiceover (recorded, F25, 43.36 s; cues s1 11.44 · s2 29.36 · s3 36.08):*
> Two small types finish the kit. Unit has exactly one constructor, unit, with no arguments, so it has exactly one value, written as empty parentheses. {s1} On its own, that's not much. But in polymorphic code it's a placeholder. This arithmetic-expression type is annotated at every node. Expressions from a parser might carry source positions. Expressions built by hand have none to give, so their annotation type is Unit. {s2} It also plays the part of void in C: a function can return a Unit, meaning nothing interesting. {s3} Empty goes further: no constructors at all, so no values. It marks code that can never be reached.

*Animation, slide S5-7 · Unit, and Empty*
- On "Unit" (2.48 s) the definition sets in the code card; on "constructor," (3.84 s) one container (recurring 2) stencilled `Unit.unit`, with no compartments at all; on "parentheses." (10.08 s) its stencil morphs to `()` and a teal `: Unit` placard clips on.
- **The device: annotation tags at every node.** s1 (11.44 s): on "arithmetic-expression" (16.96 s) the `ArithExpr` definition sets in; on "every" (19.60 s) a small expression tree draws beside it (*illustration*: `plus` over two `int` nodes), a teal tag hanging from each node. On "parser" (21.84 s) the tags read `SourcePos` and the tree's placard `ArithExpr SourcePos`; on "hand" (25.12 s) a second copy of the tree slides in, and on "Unit." (28.48 s) its tags shrink to `()` and its placard reads `ArithExpr Unit`.
- s2 (29.36 s): on "void" (30.72 s) a dim grey card `void` *(C)*; on "Unit," (33.44 s) beside it teal `Unit`, captioned *a return with nothing interesting*.
- **The empty box (`irisWipe`).** s3 (36.08 s): on "Empty" (36.08 s) a dashed container outline labelled `Empty`, no stencil, no compartment, no doors. On "constructors" (37.92 s) the iris closes onto it, 37.92–40.40 s, down to black: there is nothing in it to see; on "values." (39.84 s) the caption *no values* sits on the black. On "never" (42.24 s) a faint code path (*illustration*) draws towards the black and stops short: *never reached*.

**S5.8: Why "sum" and "product"?**
- Count the values: `Bool` has 2 (`true`, `false`), `Unit` has 1.
- `Bool × Unit` picks one of each: `(true, ())`, `(false, ())`, 2 × 1 = 2. `Bool ⊕ Unit` is a Bool on the left or a Unit on the right: `Sum.inl true`, `Sum.inl false`, `Sum.inr ()`, 2 + 1 = 3.
- In general, for types with finitely many values: if α has n and β has k, `α × β` has n × k and `α ⊕ β` has n + k.

*Voiceover (recorded, F26, 40.72 s; cues s1 8.88 · s2 17.60 · s3 29.44):*
> Why are they called sums and products? Count the values. Bool has two, true and false. Unit has one. {s1} A pair of a Bool and a Unit picks one of each: true with unit, or false with unit. Two values: two times one. {s2} A sum of Bool and Unit is either a Bool on the left or a Unit on the right: in-L true, in-L false, or in-R unit. Three values: two plus one. {s3} In general, for types with finitely many values: if alpha has n and beta has k, the product has n times k values, and the sum has n plus k.

*Animation, slide S5-8 · Why "sum" and "product"?*
- On "Bool" (4.24 s) a pill *Bool: 2 values*, and gold `true`, `false` under it on "true" (5.68 s) and "false." (6.32 s); on "Unit" (7.28 s) a pill *Unit: 1 value*, with `()`.
- **The device: a ship's bay plan (`gridlines`).** s1 (8.88 s): on "pair" (9.04 s) teal `Bool × Unit` heads a stowage bay plan (*illustration*), Bool's values down the side, Unit's along the top; the `gridlines` effect rules its rows and columns, 9.04–14.00 s, so every pair has one slot. On "true" (12.08 s) the slot `(true, ())` fills gold, on "false" (13.44 s) `(false, ())`. On "two" (16.08 s) the caption `2 × 1 = 2`.
- s2 (17.60 s): on "sum" (17.76 s) teal `Bool ⊕ Unit` heads a single row of quay slots with a divider between a left part and a right part; the slots fill as said: on "in-L" (22.48 s) `Sum.inl true`, on "in-L" (23.60 s) `Sum.inl false`, on "in-R" (25.12 s) `Sum.inr ()`. On "two" (27.92 s) the caption `2 + 1 = 3`.
- s3 (29.44 s): on "finitely" (30.96 s) a small grey tag *(finite types)*; a green banner builds under the two: on "alpha" (33.04 s) *α has n values, β has k*; on "product" (36.08 s) *α × β has n × k*; on "sum" (38.80 s) *α ⊕ β has n + k*.

**S5.9: Your turn: count them** *(pause beat)*
- Question: how many values do `Bool × Bool` and `Bool ⊕ Bool` each have?
- Answer: four, and four. The pair picks true or false twice: `(true, true)`, `(true, false)`, `(false, true)`, `(false, false)`, 2 × 2 = 4. The sum picks a side, then true or false: `Sum.inl true`, `Sum.inl false`, `Sum.inr true`, `Sum.inr false`, 2 + 2 = 4.
- The same number, for different reasons.

*Voiceover (recorded, F27, 25.89 s; cues s1 5.60 · s2 11.89; pause 7.89–11.89):*
> Now try one yourself. Here are two more types, each built from two Bools. {s1} How many values does each one have? `<gap 4>` {s2} Four, and four. The pair picks true or false twice: two times two. The sum picks a side, then true or false: two plus two. The same number, for different reasons.

*Animation, slide S5-9 · Your turn: count them*
- On "try" (0.36 s) a gold question card sets in; on "two" (2.16 s) `Bool × Bool` and `Bool ⊕ Bool` set in it, large mono, side by side; on "Bools." (4.48 s) each `Bool` underlines once.
- s1 (5.60 s): on "How" (5.60 s) the question *How many values does each have?* sets under them.
- Pause, 7.89–11.89 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the same four slots, counted two ways**, a callback to S5-8's bay plan and quay row. s2 (11.89 s): on "Four," (11.89 s) a 2 × 2 bay plan opens under `Bool × Bool`; on "pair" (14.33 s) its slots fill row by row, `(true, true)`, `(true, false)`, `(false, true)`, `(false, false)`, the last on "twice:" (15.81 s); on "two" (16.85 s) `2 × 2 = 4`. On "sum" (18.85 s) a row split in two opens under `Bool ⊕ Bool`; on "side," (19.81 s) the left half takes `Sum.inl true`, `Sum.inl false`, and on "true" (20.53 s) the right half `Sum.inr true`, `Sum.inr false`; on "two" (21.93 s) `2 + 2 = 4`.
- On "same" (23.57 s) a green ✓ links the two 4s, captioned *same number, different reasons*.

---

## S6. When Lean says no (~1.6 min) *[§1.6.4]*

**S6.1: A type with no printer**
- A type of wood-splitting tools; one prints fine:
  ```lean
  inductive WoodSplittingTool where
    | axe
    | maul
    | froe
  ```
  `#eval WoodSplittingTool.axe` gives `WoodSplittingTool.axe`.
- A list of all three doesn't: `#eval allTools` gives "Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type List WoodSplittingTool". To show a list, Lean needs display code for the entries.
  ```lean
  def allTools : List WoodSplittingTool := [
    WoodSplittingTool.axe,
    WoodSplittingTool.maul,
    WoodSplittingTool.froe
  ]
  #eval allTools
  ```
- `deriving Repr` makes Lean write that code when the type is defined: `inductive Firewood where | birch | pine | beech deriving Repr`, and the list prints `[Firewood.birch, Firewood.pine, Firewood.beech]`.

*Voiceover (recorded, F28, 32.08 s; cues s1 14.72 · s2 23.84):*
> When Lean says no, the message usually teaches you something. Here are a few you'll meet with datatypes. A type of wood-splitting tools: axe, maul and froe. Evaluate one, and Lean prints it. {s1} But put all three in a list and evaluate that, and Lean can't. To show a list, it needs display code for the entries, and there isn't any yet. {s2} Add deriving Repper to the definition, and Lean writes the display code when the type is defined. Now a list of firewood prints fine.

*Animation, slide S6-1 · A type with no printer*
- On "teaches" (2.80 s) a small heading *when Lean says no*; on "wood-splitting" (7.84 s) the definition sets in the code card; on "prints" (13.76 s) `#eval WoodSplittingTool.axe` sets in and the infoview answers `WoodSplittingTool.axe`.
- **The device: a manifest pocket** on the type's container (recurring 2), where display code would go (*illustration*). s1 (14.72 s): on "list" (15.84 s) the `allTools` lines set in; on "can't." (18.00 s) a rose "Lean says no" card carries the message, cut to three lines. On "display" (20.32 s) a container stencilled `WoodSplittingTool` appears with a manifest pocket on its door, empty; on "yet." (23.08 s) the pocket's outline pulses rose once.
- s2 (23.84 s): on "deriving" (24.08 s) the `Firewood` definition sets in, `deriving Repr` in lilac; on "defined." (28.64 s) a second container stencilled `Firewood` appears with a filled manifest sheet already in its pocket, marked `Repr`. On "prints" (31.04 s) the infoview answers `[Firewood.birch, Firewood.pine, Firewood.beech]`, with a green ✓.

**S6.2: Forgetting a type argument**
- The constructor's type ends with `MyType`, but `MyType` takes an argument, and it's missing:
  ```lean
  inductive MyType (α : Type) : Type where
    | ctor : α → MyType
  ```
  Lean says: `type expected, got (MyType : Type → Type)`.
- `MyType : Type → Type` is a template with an empty socket: a function from types to types, not yet a type itself.
- Fill the socket and it is accepted:
  ```lean
  inductive MyType (α : Type) : Type where
    | ctor : α → MyType α
  def ofFive : MyType Nat := MyType.ctor 5
  ```
  The same message appears wherever a type argument is forgotten, a definition's signature included.

*Voiceover (recorded, F29, 33.84 s; cues s1 10.40 · s2 23.44):*
> Here's a confusing one. In this definition, the constructor's type ends with My-Type. But My-Type takes an argument, alpha, and it's missing. {s1} Lean says it expected a type, and got My-Type, whose own type is Type arrow Type. That's a template with an empty socket: a function from types to types, not yet a type itself. {s2} Fill the socket, My-Type alpha, and the definition is accepted. The same message appears anywhere you forget a type argument: for example, in a definition's signature.

*Animation, slide S6-2 · Forgetting a type argument*
- On "definition," (2.24 s) the code sets in the code card; on "My-Type." (4.96 s) the final `MyType` of the `ctor` line takes a rose underline; on "missing." (9.28 s) a dashed empty box opens just after it.
- s1 (10.40 s): on "expected" (11.20 s) a rose "Lean says no" card: `type expected, got` / `(MyType : Type → Type)`; on "Type" (14.96 s) teal `MyType : Type → Type` lifts out of it, large.
- **The device: a chassis with open twistlocks.** On "template" (17.04 s) `MyType` is drawn as a bare container chassis (*illustration*: the trailer frame a container rides on), lilac, its four twistlocks open under the dashed outline of a missing box labelled `α`; on "function" (19.28 s) an arrow `Type → Type` runs from the outline to a finished container; on "itself." (22.24 s) the caption *a function from types to types, not yet a type*.
- s2 (23.44 s): on "Fill" (23.44 s) a teal `α` box lowers onto the chassis; on "My-Type" (24.48 s) the twistlocks turn and lock, and the code's last `MyType` becomes `MyType α`; on "accepted." (26.72 s) `def ofFive : MyType Nat := MyType.ctor 5` sets below with a green ✓ *accepted*. On "signature." (33.04 s) a dim caption: *the same message, wherever a type argument is missing*.

**S6.3: Two refusals that protect the logic**
- A constructor that takes any type as an argument is rejected with a message about universe levels:
  ```lean
  inductive MyType : Type where
    | ctor : (α : Type) → α → MyType
  ```
  ``Invalid universe level in constructor `MyType.ctor` …``. The practical fix: make the type an argument of the whole datatype, `inductive MyType (α : Type)` with `| ctor : α → MyType α`.
- A constructor can't take a function that consumes the type being defined:
  ```lean
  inductive MyType : Type where
    | ctor : (MyType → Int) → MyType
  ```
  `(kernel) arg #1 of 'MyType.ctor' has a non positive occurrence of the datatypes being declared`.
- Allowing it would let you encode functions that never finish, and undermine Lean's logic, the part it uses for proofs.

*Voiceover (recorded, F30, 31.44 s; cues s1 4.32 · s2 18.96):*
> Two last refusals, both about what a constructor may take. {s1} A constructor that takes any type as an argument is rejected, with a message about universe levels. The practical fix: make the type an argument of the whole datatype, My-Type alpha, instead of an argument of the constructor. {s2} And a constructor can't take a function that consumes the very type being defined. Allowing that would let you encode functions that never finish, and that would undermine Lean's logic, the part it uses for proofs.

*Animation, slide S6-3 · Two refusals that protect the logic*
- On "refusals," (0.76 s) two empty columns open; on "constructor" (2.56 s) a small lilac caption spans them: *what may a constructor take?*
- s1 (4.32 s): on "constructor" (4.68 s) the left code sets in; on "type" (5.84 s) its `(α : Type) →` glows teal; on "rejected," (7.44 s) the rose card `Invalid universe level in` / ``constructor `MyType.ctor` …``.
- **The device: the parameter moving up a line.** On "fix:" (11.20 s) the glowing `(α : Type)` lifts out of the constructor line, and on "whole" (13.76 s) slides up into the header, after `MyType`; on "My-Type" (15.04 s) the fixed pair sets in green, `inductive MyType (α : Type)` / `  | ctor : α → MyType α`; on "constructor." (17.60 s) the old line greys out.
- **Polarity marks** (*illustration*). s2 (18.96 s): on "constructor" (19.20 s) the right code sets in. On "consumes" (21.20 s) a small rose `−` appears over the `MyType` on the left of the arrow in `(MyType → Int)`, a green `+` over the result `MyType`; on "being" (22.64 s) the rose `−` pulses, captioned *the type being defined, on the consuming side*.
- On "Allowing" (24.00 s) the rose card with the kernel message, cut to three lines; on "never" (26.32 s) a small arrow loops from that `MyType` back into `ctor` and keeps circling until, on "undermine" (28.16 s), a rose bar stops it; on "proofs." (30.72 s) the caption *Lean's logic, used for proofs*.

---

## S7. Outro (~0.7 min)

**S7.1: In short**
- Types are values in Lean, so a datatype or a function can take one as an argument, and the rest of its type can mention it.
- A list is a number with luggage, and functions follow the shape of their data: one arm per constructor, recursive where the type is.
- Curly braces let Lean work out type arguments; when it can't, a metavariable in the message says to add a type.
- The standard kit: Option instead of null, products for this and that, sums for this or that, Unit for nothing much, Empty for nothing at all.

*Voiceover (recorded, F31, 37.52 s; cues s1 1.20 · s2 10.08 · s3 18.96 · s4 26.96):*
> So, in short. {s1} Types are values in Lean, so a datatype or a function can take one as an argument, and the rest of its type can mention it. {s2} A list is a number with luggage, and functions follow the shape of their data: one arm per constructor, recursive where the type is. {s3} Curly braces let Lean work out type arguments for you. When it can't, a metavariable in the message tells you to add a type. {s4} And the standard kit: Option instead of null, products for this and that, sums for this or that, Unit for nothing much, and Empty for nothing at all.

*Animation, slide S7-1 · In short*
- On "short." (0.72 s) the outline of one ship's deck with four empty container slots (*illustration*).
- **The device: the summary loaded as four containers.** s1 (1.20 s): on "Types" (1.20 s) the first container sets into slot 1, teal: S2-2's `PPoint α` with its setpoint panel (callback), captioned *types are arguments*; on "mention" (9.12 s) its α marks flash once.
- s2 (10.08 s): on "luggage," (11.60 s) slot 2, lilac: S3-3's beads with luggage (callback); on "arm" (15.36 s) two short mooring lines from S3-4 (callback) appear on it; caption *functions follow the data*.
- s3 (18.96 s): on "Curly" (18.96 s) slot 3, blue: `{α : Type}`; on "metavariable" (23.80 s) a grey `?m` chip (callback S4-3), which turns teal on "add" (25.84 s); caption *braces: Lean finds the type · ?m: add one*.
- s4 (26.96 s): slot 4, gold, takes its items as named: on "Option" (28.72 s) a `some` / `none` pair, on "products" (30.40 s) `×`, on "sums" (32.00 s) `⊕`, on "Unit" (33.84 s) `()`, on "Empty" (35.76 s) a dashed outline; caption *the toolkit*.

**S7.2: Title card**
- One definition, written once: *Any Type Will Do*.

*Voiceover (recorded, F32, 4.00 s; cues s1 2.72):*
> One definition, written once. {s1} Any type will do.

*Animation, slide S7-2 · Title card*
- On "One" (0.00 s) a single faint `PPoint α` container (recurring 2) sits centred, its setpoint panel from S2-2 reading `α` (callback); on "once." (1.84 s) its outline brightens.
- s1 (2.72 s): on "Any" (2.72 s) the title *Any Type Will Do* sets large over it; on "type" (2.96 s) three ghost placards, `Nat`, `String` and `Bool`, fan out from the panel and fold back into `α` by "do." (3.44 s). Nothing moves after.

---

## Appendix A: Facts and corrections

**Lean version.** Every code sample and message on screen is the old deck's, which took them from the source as built (fp-lean commit 5c905a9; Verso compiles every example and compares every message against Lean v4.36.0-rc2, and the build finished cleanly). The video shows them as built; long messages are cut to their key lines, the cut shown with "…".

**Checked outputs used on screen (Lean v4.36.0-rc2):**

| Slide | Input | Lean's reply |
|---|---|---|
| S2.3 | `#check (replaceX)` | `replaceX : (α : Type) → PPoint α → α → PPoint α` |
| S2.4, S4.1 | `#eval replaceX Nat natOrigin 5`, `#eval replaceX natOrigin 5` | `{ x := 5, y := 0 }` |
| S4.2 | `#eval length primesUnder10`, `#eval primesUnder10.length` | `4`, `4` |
| S4.2 | `#check List.length (α := Int)` | `List.length : List Int → Nat` |
| S4.3 | `#eval [].head?` | two errors: ``don't know how to synthesize implicit argument `α` `` with `@_root_.List.head? ?m.3 []` and with `@List.nil ?m.3` |
| S4.4 | `#eval [].head? (α := Int)`, `#eval ([] : List Int).head?` | `none`, `none` |
| S5.3 | `#eval primesUnder10.head?` | `some 2` |
| S5.6 | `#eval howManyDogs animals` | `3` |
| S6.1 | `#eval WoodSplittingTool.axe` | `WoodSplittingTool.axe` |
| S6.1 | `#eval allTools` | ``Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type List WoodSplittingTool`` |
| S6.1 | `#eval` of the `Firewood` list | `[Firewood.birch, Firewood.pine, Firewood.beech]` |
| S6.2 | `ctor : α → MyType` | `type expected, got (MyType : Type → Type)` |
| S6.3 | `ctor : (α : Type) → α → MyType` | ``Invalid universe level in constructor `MyType.ctor` …`` |
| S6.3 | `ctor : (MyType → Int) → MyType` | `(kernel) arg #1 of 'MyType.ctor' has a non positive occurrence of the datatypes being declared` |

The evaluation ladders (`add1 7 ⇒ 7 + 1 ⇒ 8`, S1.1; `pred 3 ⇒ 2`, S1.2; the `length String ["Sourdough", "bread"]` ladder, S3.3; the `posOrNegThree Sign.pos` steps, S2.6) and the substituted types of S2.4 are the source's own steps, as the old deck showed them. The metavariable number `?m.3` is exact for v4.36.0-rc2 and may differ in other versions (old outline §22).

**Source problems from the old outline's §22 that bear on screen:**
1. **Counting holds for finite types only.** The source states n × k and n + k without the condition; Nat and List have infinitely many values. The recorded voice says "for types with finitely many values" (F26), and S5.8's banner carries the tag *(finite types)*.
2. **Universe levels, explained "in a later chapter".** The screen gives only the practical fix (make the type a parameter, S6.3) and no pointer.
3. **"Simultaneous matching, described in the next section"** (really two sections on). The `sameLength` card is not in this video, so the pointer does not arise.
4. **Forward references** (the universe chapter) are dropped, on screen and in the voice.

**The pause question** (S5.9, `Bool × Bool` and `Bool ⊕ Bool`) extends the source's `Bool`/`Unit` example; both counts are immediate (2 × 2 = 4, 2 + 2 = 4), and the eight values listed are all the values there are.

**The `List` definition on screen is the source's simplified one;** the library's real definition differs slightly, as the recorded voice says (F11) and S3.1's note shows.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the ships, berths, crane and placards (S0-1, S5-4); the manifest clipboard (S0-2); the reefer setpoint panel (S2-2, S7-1, S7-2); the bill-of-lading ditto marks (S2-3); the quay-desk lever (S2-5); the end-on doors and locking bar (S2-6); the tarpaulin (S3-1); the yard stack (S3-2); the beads' cargo sacks (S3-3); the quay edge and mooring lines (S3-4); the placard reader (S4-1, S4-3); the customs form (S4-2); the `expects Int` berth (S5-1); the nested 40-foot and 20-foot containers (S5-2); the four port-office windows (S5-3); the double-ended box and the name tags on the quay (S5-5); the two-lane gate (S5-6); the expression tree and its tags (S5-7); the bay plan and quay row (S5-8, S5-9); the manifest pocket (S6-1); the chassis and twistlocks (S6-2); the polarity marks and the circling arrow (S6-3); the ship's deck (S7-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied hash-check, My-Type and Repper; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `#check` | "hash-check" | F07 |
| `MyType` | "My-Type" | F29, F30 |
| `Repr` | "Repper" | F28 |
| `add1` | "add-one" | F03 |
| `Point.mk` | "Point-dot-mk" | F04 |
| `succ` | "succ" (short for successor) | F04, F13, F14 |
| `PPoint` | "P-Point" | F06–F08, F11, F15 |
| `replaceX` | "replace-X" | F07, F08, F15 |
| `natOrigin` | "nat-origin", "Nat-origin" | F06, F08, F15 |
| `posOrNegThree` | "pos-or-neg-three" | F09, F10 |
| `Sign.pos`, `Sign.neg` | "positive", "negative" | F09, F10 |
| `primesUnder10` | "primes-under-ten" | F11, F16, F21 |
| `xs`, `ys` | "exes", "whys" | F14, F16 |
| `::` | "a double colon, read cons" | F14 |
| `List.length` | "List-dot-length" | F16 |
| `primesUnder10.length` | "primes-under-ten dot length" | F16 |
| `:=` (named argument) | "colon-equals" | F16 |
| `α`, `β` | "alpha", "beta" | throughout |
| `head?`, `head!`, `headD` | "head-question-mark", "head-bang", "head-D" | F17, F18, F21 |
| `?m.3` | "question-mark-m-three" | F17 |
| `360` | "three-sixty" | F20 |
| `α × β` | "alpha cross beta" | F22 |
| `α ⊕ β` | "alpha, circled plus, beta" | F23 |
| `inl`, `inr` | "in-L", "in-R" | F23, F24, F26 |
| `PetName` | "pet-name" | F23 |
| `howManyDogs morePets + 1` | "how-many-dogs more-pets plus one" | F24 |
| `ArithExpr` | "arithmetic-expression" | F25 |
| `()` | "empty parentheses" | F25 |
| `Nat → Nat`, `Type → Type` | "Nat arrow Nat", "Type arrow Type" | F03, F29 |
| C# | "C-sharp" | F05, F19 |
| `WoodSplittingTool` | "wood-splitting tools" | F28 |

## Appendix C: Build plan

A Remotion project in `products/everything-evaluates/part3/video/`, from the current Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/every-time-round/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (timing, `stills.mjs`, `frame.mjs`, `meta.mjs`). Recolour to this series' roles: values gold #ffbf5e, types teal #5ec4b6, constructors and keywords lilac (`violet`) #b39dff, functions and commands blue #6aa9ff, errors rose (`red`) #ff6b6b, checked answers green #5fd99a, unknowns and other languages slate #9aa3b5.
2. **Replace `creusot.tsx` with `lean.tsx`,** ported from the Lean kit in `storyboard/draw.js` (from about line 608): the tokeniser and keyword set (`KW`, `TOK`, `lc`: keywords lilac, capitalised dotted names and `Type`/`Prop` teal, literals gold, `#commands` blue, comments dim); `CodeCard` (from `codeL`, with highlighted rows); `Infoview` (from `info`: *Lean says*, values gold); `LeanSaysNo` (from `nope`: rose card, message lines, an optional plain reading); and `Ladder` (from `rung`/`ladder`: ⇒ rows, a gold glow behind the part about to be replaced). Write `motifs.tsx` for the recurring elements: `Container` (door stencil, compartments with cargo, placard, door state open/closed, optional end panel), `BeadString` (beads, cap, optional hanging cargo), and the countdown ring (the kit's `Ring`).
3. **Audio.** Copy `deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F32`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'12.4s'`, the word's start as written in this outline); a helper `at('luggage.', 11.2)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pause.** F27 has one 4.0 s gap, 7.889–11.886 s. The countdown ring runs exactly over it; every other element in that scene is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `burlap` (S3-3, F13): on the four cargo sacks only, 11.20–18.80 s, easing in and out over ~0.3 s;
   - `colorKey` (S4-1, F15): on the two call lines' layer only, keyed to teal #5ec4b6, 22.56–23.80 s; the gaps close as plain DOM after the key has run;
   - `saturation` (S4-4, F18): on the two chips only, from 0 to 1 over 9.80–10.32 s (0 from the scene's start);
   - `lensBlur` (S5-1, F19): on the `some 360` container's interior only, 17.20–22.44 s, focusing back over the last 0.36 s;
   - `irisWipe` (S5-7, F25): whole frame, closing 37.92–40.40 s onto the `Empty` outline; the caption and the code path draw over the black as plain DOM;
   - `gridlines` (S5-8, F26): on the bay plan only, 9.04–14.00 s, its spacing matched to the plan's cells.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. `colorKey` must see only the call lines (the definition above keeps its teal), so render those lines on their own layer.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during the gap, the top-right corner clear while the ring is up, no series line anywhere, code and replies exactly as in Appendix A); then render to `out/any-type-will-do.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:00.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build deviations (Remotion storyboard, 2026-12-10):**
- **Arrow width.** JetBrains Mono as loaded has no `→`; the fallback glyph is 1.0 em, not 0.6. Every overlay placed on code after an arrow uses `advEm`/`cg().at()` in motifs.tsx rather than the kit's column maths.
- **F12:** the yard stack tips to the left, so the head reads first when it lies flat as the chain.
- **F15:** `colorKey` similarity is 0.16. At 0.32 it also keyed the blue `#eval`.
- **F21:** a plain caption over the four windows, *The same request at every window: the first entry of `[]`*.
- **F23:** the double-ended box shows the carried type (α / β) as an illustration.
- **F25:** `irisWipe` makes the inside of its polygon transparent, so it runs on a black layer whose hole closes onto the `Empty` outline. From 40.40 s a plain black layer holds the frame.
- **F26:** after the `gridlines` window (9.04–14.00 s), plain SVG lines keep the plan's cells.
- **F28:** as in the old deck, the Firewood reply is shown without an `#eval` line.
- **F29:** the fix appends a teal ` α` to the ctor line in place. `def ofFive …` sets in as the card's third line, with ✓ *accepted* under the card. On the right, the chassis carrying an α box is labelled `MyType α : Type`.
- **F30:**
  - The lifted `(α : Type)` chip hovers over the header at the insertion point and fades as the fixed pair sets in. The header text is not respliced.
  - The right card has two empty rows under the code, holding the polarity marks and the circling arrow.
- **F31:** slot 2's two mooring lines run from `::` and `[]` tags to the first bead and the cap.

## Appendix D: Decisions

- **Title.** *Any Type Will Do*, the old deck's title, kept: the recorded voice ends on "Any type will do" (F32).
- **Recorded lines that break a rule:** none. F01 ("what this video is about"), F03 ("so everything here stands on its own") and F04 ("That's all you need for what follows") refer only to this video, and are fine as they are. The voice names no person, no source, no section and no other video; C#, Java, Kotlin and C are languages. F19's "with one important difference" points only to the next slide.
- **No new Lean.** Every snippet, reply and message on screen is one the old deck showed. Nothing is taken from the source beyond it: the source's `def ofFive : MyType := ctor 5` (the signature case the voice mentions in F29) is not shown, since its message was not in the old deck; the voice's "for example, in a definition's signature" is carried by a caption only.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere (the old storyboard header named "video 3 of 4"); the title card is the title alone.
  - The old three lilac chains and a `length` machine (F01) become three ships served by one crane; the old five road-map rows (F02) become a manifest.
  - The old `maximum` machines (F03) become a card whose first `Nat` is filled, the rest lifting out; the old two-stencil `pred` picture (F04) becomes the outer bead unclipped.
  - The old `PPoint α` box with an α socket (F06) becomes a container with a reefer setpoint; the old dashed arcs (F07) become ditto marks, then arcs; the old type rows (F08) become the colon sliding right.
  - The old Sign table (F09) becomes a lever coupled to both matches; the old two columns (F10) become the two doors of one container under one locking bar.
  - The old cons chain (F12) is first built as a yard stack, then laid flat as the old chain; the old cargo boxes on the beads (F13) become sacks with the `burlap` texture; the old dashed lines from arm to constructor (F14) become mooring lines.
  - The old grey rings round the type arguments (F15) stay, and the old fade of `Nat` becomes the `colorKey`; the old arrow from natOrigin's tag becomes the placard reader.
  - The old grey `?m.3` chips and thread (F17, F18) stay; their change to `Int` is the `saturation` effect.
  - The old gift-box Option (F19) becomes a container whose contents blur (`lensBlur`); the old four cards for the `head` family (F21) become four port-office windows; the old Prod box (F22) gets the twin-lift; the old dog-ear and cat-ear tags (F23) become tags sliding to the two sides of a line; the old green counts (F24) become a two-lane gate.
  - The old dashed `Empty` box (F25) gets the `irisWipe`; the old 2 × 1 grid (F26) becomes a bay plan with `gridlines`.
  - The old printer badge (F28) becomes a manifest pocket (a label printer was an earlier video's device); the old template box with a socket (F29) becomes a chassis with twistlocks; the old two-column refusals (F30) gain the parameter moving up a line and polarity marks.
  - The old four summary cards (F31) become four containers on one ship's deck.
- **Colours.** The old deck drew types in #5fd3e0; the Remotion kit's teal #5ec4b6 is used instead, so every series video built on the kit matches. The other roles keep the old deck's hues.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `burlap` the luggage, `colorKey` the type you no longer write, `saturation` the unknowns solved at once, `lensBlur` the value you can't use until you look inside, `irisWipe` the type with nothing in it, `gridlines` the product's slots.
- **Device collisions avoided.** The simply-typed explainer used shipping crates, a dock crane lifting a declaration, a loading gauge on a dock, a riveted data plate, a waybill and a label printer; none of those is reused. The crane here serves berths (S0-1) and twin-lifts a pair (S5-4, named as a callback); the containers carry constructors and placards, never a crate inside itself.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | Source sections |
|---|---|---|---|
| F01 | S0.1 | 10.hook | §1.6 intro (motivation) |
| F02 | S0.2 | 10.hook (title, road map) | — |
| F03 | S1.1 | recap (evaluation, functions) | §1.1, §1.3 |
| F04 | S1.2 | recap (structures, Nat, match) | §1.4, §1.5 |
| F05 | S2.1 | 10.1 | §1.6 intro |
| F06 | S2.2 | 10.2 | §1.6 intro (`PPoint`, `Type`) |
| F07 | S2.3 | 10.3 | §1.6 intro (`replaceX`, `#check`) |
| F08 | S2.4 | 10.3 | §1.6 intro (substituted types) |
| F09 | S2.5 | 10.4 | §1.6 intro (`Sign`, `posOrNegThree`) |
| F10 | S2.6 | 10.4 | §1.6 intro (evaluation in the type) |
| F11 | S3.1 | 11.1 | §1.6.1 |
| F12 | S3.2 | 11.1 | §1.6.1 |
| F13 | S3.3 | 11.2 | §1.6.1 (length trace) |
| F14 | S3.4 | 11.3 | §1.6.1 (`length`, patterns, names) |
| F15 | S4.1 | 12.1 | §1.6.2 |
| F16 | S4.2 | 12.2 | §1.6.2 (`List.length`, named argument) |
| F17 | S4.3 | 12.3 | §1.6.2 (`[].head?`, metavariables) |
| F18 | S4.4 | 12.3 | §1.6.2 (the fixes) |
| F19 | S5.1 | 13.1 | §1.6.3.1 |
| F20 | S5.2 | 13.1 | §1.6.3.1 (nesting, Kotlin) |
| F21 | S5.3 | 13.1 | §1.6.3.1 (`head?` and its family) |
| F22 | S5.4 | 13.2 | §1.6.3.2 |
| F23 | S5.5 | 13.3 | §1.6.3.3 |
| F24 | S5.6 | 13.3 | §1.6.3.3 (`howManyDogs`) |
| F25 | S5.7 | 13.4 | §1.6.3.4, §1.6.3.5 |
| F26 | S5.8 | 13.5 | §1.6.3.6 |
| F27 | S5.9 | 13.pause | §1.6.3.6 (extended; Appendix A) |
| F28 | S6.1 | 14.1 | §1.6.4 (`deriving Repr`) |
| F29 | S6.2 | 14.2 | §1.6.4 (forgetting a type argument) |
| F30 | S6.3 | 14.3 | §1.6.4 (universe level, non-positive occurrence) |
| F31 | S7.1 | end | — |
| F32 | S7.2 | end | — |

Not used, as in the old deck: the exercises of §1.6.3 (last entry, `findFirst?`, `Prod.switch`, `zip`, `take`, the two type-arithmetic functions); `Sum α Empty` ruling out a constructor; the `sameLength` termination card of §1.6.4; the source's pointers to later chapters.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Lean code card, the container, the bead-string, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | three ships with typed placards served by one quay crane; the placards slotting into its cab | — |
| S0-2 | a cargo manifest filled in line by line; the title on a container's side | — |
| S1-1 | the call cut out and the body set in its gap; a type's first `Nat` filled, the rest lifting out | — |
| S1-2 | a bead-string dropping past `Nat.zero`, its outer bead unclipped and the rest named `k` | — |
| S2-1 | angle brackets folding into a space | — |
| S2-2 | a reefer's single setpoint: `α` set to `Nat`, both compartments following | — |
| S2-3 | ditto marks back to the first `α`, as on a bill of lading; each `α` in the reply lit as read | — |
| S2-4 | the colon sliding right as each argument is given (callback S1-1's replacement) | — |
| S2-5 | one quay-desk lever coupled to both matches | — |
| S2-6 | a container's two doors, expression and type, opened by one locking bar | — |
| S3-1 | a tarpaulin of brackets pulled back off the inductive definition (callback S2-2) | — |
| S3-2 | a yard stack built box onto box, tipped flat into a chain of cells | — |
| S3-3 | cargo sacks hung from beads, then dropped to leave the length | `burlap` |
| S3-4 | match arms moored to their constructors (callback S3-1); patterns rewritten in place | — |
| S4-1 | the types' teal keyed out of two calls; a placard reader finding `α := Nat` | `colorKey` |
| S4-2 | the function name stepping over its argument after a dot; a form filled by field name | — |
| S4-3 | two errors whose `?m.3` lift out and are tied by one cord (callback S4-1's reader) | — |
| S4-4 | colour flooding into both unknowns at once | `saturation` |
| S5-1 | an `Option Int` container too big for an `Int` berth, its cargo unreadable until opened | `lensBlur` |
| S5-2 | containers inside containers; Kotlin's inner box dissolving | — |
| S5-3 | four windows of a port office answering the same empty request | — |
| S5-4 | a twin-lift taking a triple as two units (callback S0-1's crane) | — |
| S5-5 | a box with doors at both ends, only one end opening; tags sliding to their side | — |
| S5-6 | a two-lane gate: dogs chalked 1, 2, 3, cats waved through | — |
| S5-7 | annotation tags shrinking to `()`; an iris closing on `Empty` | `irisWipe` |
| S5-8 | a ship's bay plan for `Bool × Unit`; a divided quay row for `Bool ⊕ Unit` | `gridlines` |
| S5-9 | the same four slots counted two ways (pause ring; callback S5-8) | — |
| S6-1 | a manifest pocket, empty for one type and filled by `deriving Repr` for another | — |
| S6-2 | a bare chassis whose twistlocks lock when `α` is lowered on | — |
| S6-3 | the parameter moving up from constructor to header; polarity marks and a circling arrow barred | — |
| S7-1 | the summary as four containers set on one ship's deck (callbacks S2-2, S3-3, S3-4, S4-3) | — |
| S7-2 | ghost placards fanning from one setpoint panel under the title (callback S2-2) | — |
