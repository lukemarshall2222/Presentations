# Pause and Encode
### Six worked problems in ML: a search tree for any item, what its types promise, logic as a datatype, loops as functions, Fibonacci with continuations, and a tree made by a functor. Each comes with four seconds to try it first.

*A worked-problems video for six programming problems in Standard ML; the problem statements were supplied as screenshots. The statements give no answers: the worked answers are in this outline. Every answer was run when this outline was written: `check/run_all.py`, 1,902 checks, all pass (Appendix A).*
- *No SML system is installed, so the ML answers were run as OCaml translations (same inference, same call-by-value). Where SML and OCaml differ, the outline says so.*
- *The C contrast was compiled and run with clang.*

*Animation content: one animation per slide, written directly under each beat as an* Animation, slide … *block. The slide ids follow the beats:*
- *`S0` (intro), `A` (Toolkit card A);*
- *`P2-Q1` (Problem 2's first question card), `P2-W1` (its first work frame);*
- *`S1` (outro).*

**Animation rules** (after `REMOTION_GUIDE.md` §11):
- **One moving idea per slide**, on the words the VO says. The cue words quoted in each block come from the drafted VO; the storyboard re-times them to the recorded words. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends: answer pictures start on the work frame.
- **One world: the workshop.** Every device comes from making and testing parts, and each is named in bold the first time it appears.
  - No device is used twice in this video, except the recurring elements below and callbacks named as callbacks.
  - Every device noun was grepped against all 169 earlier outlines (`products/**/OUTLINE.md`); the replaced collisions are listed below.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each, for one meaning, for a few seconds. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** Deals in with the tag *Problem k of 6*, or *Problem k of 6 · card j of m* for a problem with several cards. Its text prints as it is read; then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame the card shrinks to a strip along the top.
- **R4 answer box and ✗.** The green answer box lands with a spring. A tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** Slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** A card whose rows print one per phrase. Each Toolkit card has its own device beside the rows.
- **R7 four-step strip** *Question → 4 s → Answer → In plain words*, shown in the intro and called back in the outro.
- **R8 the SML prompt pane.** A dark pane in SML/NJ style:
  - input after `- `, the reply as `val it = … : …`, printed output in grey before the reply;
  - a program the compiler refuses is shown as a grey comment saying why, e.g. *rejected: `"kiwi"` is a string, the tree holds ints*. Error messages are never quoted (Appendix A.3).
- **R9 type-variable inks.** `'a` is amber and `'b` is teal wherever they appear, on code and in pictures; `int` is blue and `string` is green when an instance is shown.

**Heavy effects** (allotted to this video only):

| Effect | Slide | Meaning |
|---|---|---|
| `curves` | P1-W3 | the subtrees `insert` never touches, toned down as old stock it shares |
| `burlap` | P2-W2 | C's `void *`: the item's type wrapped out of sight |
| `zigzag` | P3-W4 | the fracture when an assignment makes the expression false |
| `radialProgressivePixelate` | P4-W2 | the `whilestat` that builds copies of itself forever and never comes into focus |
| `linearGradient` | P5-W2 | the heap filling with continuations while the stack stays flat |
| `bevelAlpha` | E | opaque ascription: the module potted solid, only its terminals showing |
| `duotone` | P6-W3 | two functor applications, two distinct tree types |

**Collisions replaced.** These devices are already in earlier outlines and were replaced:
- a casting mould and a sprue tree for type variables (*Only What Fits*, *For Every Type*): now an adjustable wrench, and keyed-alike locks;
- a chuck and drill bit, and a no-go gauge (*Model-Checked Rust* part 3): now a print wheel and a dial indicator;
- ganged valves on one rod (*Multilayer Perceptrons*): now keyed-alike locks;
- a pneumatic tube and safety nets for exceptions (*Typed and Sewn*, *Standard Issue*): now catch nets at stations;
- a label maker: now a ribbon cable;
- a tray of cells and a two-pocket pouch: now a workpiece carrier with two seats;
- a blueprint and a Droste regress: now an assembly cell building itself;
- a pallet of boxes and pigeonholes: now a filing rack of slots;
- a housing and a bolt pattern (*Purpose-Built*): now epoxy potting and terminal blocks;
- calipers, a shadow board, a pegboard and an exploded view: now an inspection report, and the timecard callback;
- a stencil plate for instances (*Only What Fits*): now keyed-alike locks;
- a gear train for the intro: now a timecard;
- a cloth sack: one earlier outline has a coarse-cloth sack for a downloaded crate (*Verified Rust*). This video's `burlap` wraps *parts*, not a parcel, and means an erased type, so it was kept.

Already used **on these exact topics**, and avoided:
- the bucket brigade (CPS, Fibonacci);
- the functor notch with an item structure sliding in;
- definitions evaporating into a signature;
- triptych panels;
- the combination lock;
- the molecule kit;
- the chameleon card;
- the measuring wheel;
- the button and buttonhole;
- the museum case;
- the periodic table;
- the pinball search tree;
- the alarm pull-station for exceptions;
- nested boxes for types;
- unit blocks;
- `longShadows` on closures.

**Standalone rules:**
- **One video, about 23 minutes.** The six problems run in their given order: they build on one another (Problem 2 asks about Problem 1's functions; Problem 6 rebuilds Problem 1 with modules). A seventh, optional problem in the source is not part of this video.
- **It never points at its source.**
  - The screen and the voiceover never say *homework*, *assignment* (in the coursework sense), *problem set*, *course*, *in class*, *the book*, *chapter*, *section*, *figure*, *handout*, *submission*, or the names of any submission system.
  - In Problem 3 "an assignment of truth values" is the logical term and is kept.
  - Problems are numbered on screen as *Problem k of 6*.
- **Whatever a problem takes from outside itself is put on screen,** on a Toolkit card or the question card:
  - the C version of a generic search tree (Problem 2's card, as *a generic binary search tree in C*);
  - the encoding of states, expressions, `assignx`, `seq` and `ifstat` (Toolkit C);
  - `fact`, `facttr` and `factcc` (Toolkit D);
  - SML's overloaded `<` and the printing helpers (Toolkit A).
- **One pause per question card.** Each question card is read out, then **4 s of real silence** with a countdown ring. Problems with several parts are split into cards: 15 cards, 15 pauses.
- **Model answers are short and concrete.** Code, one run in the prompt pane, and two or three sentences of why. Every value is one that was run (Appendix A).
- **Short gaps between frames:** about 0.6 s after each frame's narration, no end holds.
- **Mono rules:** JetBrains Mono for code.
  - SML syntax throughout (`fun`, `fn x => …`, `::`, `'a`, `andalso`, `orelse`); C in C11.
  - Use ⇒, never ⟹; write 1/2, never ½.
  - `≠` and `≥` in prose; `<>` and `>=` inside code.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~23 min, from the voiceover drafted here: ~17,200 narration characters at 13.5 characters per second (21.3 min), plus 4 s for each of 15 pauses (1.0 min) and 0.6 s for each of 41 frames (0.4 min). Rates measured on recent videos run 12.3–14.3 characters a second, so the storyboard may land anywhere from ~21.5 to ~25 minutes; trim the longest VO beats (P2-W1, P3-W4, P6-W3) first if it runs long. |
| **Assumed audience** | Students who have written a little ML: `fun`, pattern matching, lists, `datatype`. They have met polymorphic types once and are about to meet exceptions, continuations and modules properly. The Toolkit cards recap what each problem needs but don't teach ML from scratch. |
| **Promise** | Six problems, in the same rhythm: the question, four seconds to try it, the worked answer with a real run, and one line on why it works. |
| **One-line answer** | Encode it: a tree as a datatype, a formula as a datatype, a statement as a function on states, the rest of a computation as a function, and a whole tree package as a functor. Then let the type checker hold you to it. |

### 0.1 The six problems

| # | Short title | Toolkit card before it | Cards / pauses |
|---|---|---|---|
| 1 | A search tree for any item | A Types with holes | 3 |
| 2 | What the types promise (and what C can't) | (A) | 2 |
| 3 | Logic as a datatype | B Exceptions | 4 |
| 4 | Loops as functions | C Programs as functions on states | 2 |
| 5 | Fibonacci, passing the rest along | D Passing the rest along | 1 |
| 6 | A tree from a functor | E Modules | 3 |

The cards are lettered A–E in this outline only. On screen a Toolkit card is titled by topic ("Types with holes").

**Frame list (41 frames):**
- `S0`;
- `A`, `P1-Q1`, `P1-W1`, `P1-Q2`, `P1-W2`, `P1-W3`, `P1-Q3`, `P1-W4`;
- `P2-Q1`, `P2-W1`, `P2-Q2`, `P2-W2`;
- `B`, `P3-Q1`, `P3-W1`, `P3-Q2`, `P3-W2`, `P3-Q3`, `P3-W3`, `P3-Q4`, `P3-W4`;
- `C`, `P4-Q1`, `P4-W1`, `P4-W2`, `P4-Q2`, `P4-W3`, `P4-W4`;
- `D`, `P5-Q`, `P5-W1`, `P5-W2`;
- `E`, `P6-Q1`, `P6-W1`, `P6-Q2`, `P6-W2`, `P6-Q3`, `P6-W3`;
- `S1`.

### 0.2 Terminology (each said once, where it first matters)
- **Type variable** `'a`: a placeholder for any type. **Instance:** the type you get by putting a type in for it. **Polymorphic:** having a type with type variables.
- **Curried function:** takes its arguments one at a time, `f a b`.
- **Exception:** `raise E` abandons the current computation. `e handle E => e'` catches it at the nearest enclosing handler, and carries on with `e'`.
- **Tautology:** a formula true under every assignment of truth values to its variables.
- **State:** a tuple of the program variables' values. **Tuple transformer:** a function from states to states, which is how a statement is encoded here.
- **Call-by-value:** a function's arguments are evaluated before the call.
- **Value restriction:** a `val` whose right side is an application, not a value, isn't made polymorphic.
- **Tail call:** a call whose result is the caller's result, with nothing left to do. **Continuation:** a function that receives a result and does the rest of the computation.
- **Structure, signature, functor:** a package of declarations; its interface; a function from structures to structures.
- **Transparent `:` / opaque `:>` ascription:** the signature is checked, and the types are visible / hidden.

### 0.3 Notation on screen
- **Question cards:** the question as given, lightly trimmed, with any given code exactly as given.
- **Working:** code first, then one run in the prompt pane (R8), then up to three short lines of why. Never more than ~14 lines of code on screen at once; longer code scrolls with a highlight bar.
- **Answers:** the final answer in a green answer box (R4). A tempting wrong answer, when shown, gets a red ✗ and a one-line reason.
- **Types:** written as SML prints them; `'a` amber, `'b` teal (R9).

### 0.4 The frame template (every problem uses it)
1. **Question frame (Q).** The top-left tag reads *Problem k of 6* (and *card j of m*). The card holds the question. The VO reads it in plain words, then a short cue: "Pause the video and try it." the first time, then "Your turn." or "Try it." Then `<gap 4>`: 4 s of silence with the countdown ring.
2. **Work frame(s) (W).** The question shrinks to a strip along the top (R3) and the working builds below it. The answer lands in the green box.
3. **Takeaway (T).** The last work frame of each card ends with one sentence in a banner (R5), read by the VO.

---

## S0. Intro (~25 s)
- Title card *Pause and Encode*; the four-step strip (R7).
  - VO: "Six problems in ML. We'll build a search tree that works for any kind of item, and see what its types promise. Then we'll write logic as a datatype, loops as plain functions, Fibonacci with continuations, and finally the tree again, built by a functor. For each question you get four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through the answer together."

*Animation, slide S0 · Pause and Encode*
- The title types in. Under it, R7 is laid out as a **timecard** (*illustration*): a buff card with four ruled slots, *Question*, *4 s*, *Answer*, *In plain words*, and a time clock's slot above it.
- On "four seconds of quiet", the card drops into the clock and the *4 s* slot is punched with a small ring-shaped mark (static). On "pause the video", the *Question* slot is punched. On "go through the answer together", *Answer* and *In plain words* are punched in turn, each with a short downward stroke and a printed tick.
- End state: the title above, the punched card below. Nothing moves after "together".

## A. Toolkit: types with holes (~45 s)
- Card rows:
  1. **`datatype`** makes a new type from constructors. With a **type variable** `'a`, it makes a whole family: `'a list` is `int list`, `string list`, …
  2. **Curried functions** take their arguments one at a time: `f a b`. Leaving out the last ones gives a function waiting for them.
  3. **`e1; e2`** evaluates both and keeps the value of `e2`.
  4. **`<` and `=` are overloaded.** Passed bare as a function, `op <` settles on `int`. For any other type, define your own: `fun strLt (a : string, b) = a < b`.
  5. **Printing:** `print : string -> unit` writes a string; `Int.toString 153` is `"153"`.
  - Grey footnote: *To see whole values in SML/NJ: `Control.Print.printDepth := 100; Control.Print.printLength := 100;`*
  - VO: "First, the toolkit for the first two problems. A datatype makes a new type out of constructors, and with a type variable, tick a, it makes a whole family of types at once: a list of ints, a list of strings, and so on. Functions are curried: they take their arguments one at a time, so leaving off the last few gives you a function that's waiting for them. A semicolon between two expressions evaluates both and keeps the second. Less-than and equals are overloaded, so if you pass less-than on its own, ML settles on ints; for strings, define your own. And print writes a string, while Int dot toString turns a number into one."

*Animation, slide A · Toolkit: types with holes*
- R6 rows print. Beside row 1, an **adjustable wrench** (*illustration*) whose jaw is labelled `'a` in amber (R9).
- On "a list of ints", the jaw screws closed onto a small blue hex nut stamped `int`, and the label beside the wrench reads `int list`. On "a list of strings", the jaw opens and closes again onto a green nut stamped `string`, and the label reads `string list`. One tool, set to fit each time.
- On "ML settles on ints", a second, fixed-size wrench stamped `op <` appears; it fits only the blue `int` nut and slips on the green one. On "define your own", a wrench stamped `strLt` sized for green sets beside it. Rows 3 and 5 print without motion.

---

## Problem 1. A search tree for any item (~3.5 min)

**P1.Q1**
- Card *(Problem 1 of 6 · card 1 of 3)*: *Write a `datatype` that can represent a binary search tree of any kind of element, but all of whose elements are of the same type.*
  - VO: "Problem one, a search tree for any kind of item. First, declare a datatype that can hold a binary search tree of any element type, as long as all the elements in one tree have the same type. Pause the video and try it." `<gap 4>`

*Animation, slide P1-Q1 · Q: a tree type for any item*
- R1 only. R2 for 4 s.

**P1.W1**
```sml
datatype 'a tree = Empty
                 | Node of 'a tree * 'a * 'a tree
```
- `Empty` is the empty tree. `Node (l, v, r)` holds an element `v` between a left subtree `l` and a right subtree `r`.
- **One type variable does both jobs:** the tree may hold any type `'a`, and every node and both subtrees of an `'a tree` hold that same `'a`. An `int tree` can't contain a string.
- The ordering, smaller on the left and larger on the right, is a rule the functions keep. The type can't enforce it.
  - VO: "One line does it. A tree is either Empty, or a Node holding a left subtree, an element, and a right subtree. The type variable tick a lets the element be any type. And because both subtrees are tick a trees too, every element in one tree has that same type. What the type can't say is that the tree is ordered, smaller on the left and larger on the right. That's a promise the functions keep, and we'll keep it."
- **T:** *One type variable, used at every level, makes the tree any type but only one type.*

*Animation, slide P1-W1 · W: one type variable, every level*
- R3; the declaration types in. Beside it, the tree is drawn as **pipe fittings** (*illustration*): `Node` is a **tee fitting** with a left outlet, a centre port holding the element, and a right outlet; `Empty` is a **blanking plug**.
- On "a left subtree, an element, and a right subtree", a tee assembles: plug, tee, plug, with an amber `'a` gauge sticker on the centre port.
- On "both subtrees are tick a trees too", a second tee screws onto the left outlet, and its amber sticker matches the first. A green `string` sticker offered to a third port won't seat and drops away. On "a promise the functions keep", a faint `<` arrow appears along the left outlet and `>` along the right, in grey, labelled *kept by the functions, not the type*. R5 banner.

**P1.Q2**
- Card *(card 2 of 3)*: *Write `member`, which checks whether an item is in a tree, and `insert`, which puts an item into a tree. Each takes an ordering relation and an equality relation as arguments, and should let the compiler check that the relations are of the right type.*
  - VO: "Next, write member, which checks whether an item is in a tree, and insert, which adds one. Each should take an ordering relation and an equality relation as arguments, so the same code works for any element type, and the compiler can check that the relations fit. Your turn." `<gap 4>`

*Animation, slide P1-Q2 · Q: member and insert*
- R1 only. R2 for 4 s.

**P1.W2: member**
```sml
fun member lt eq x Empty = false
  | member lt eq x (Node (l, v, r)) =
      if eq (x, v) then true
      else if lt (x, v) then member lt eq x l
      else member lt eq x r

fun intLt (a : int, b) = a < b      fun intEq (a : int, b) = a = b
fun strLt (a : string, b) = a < b   fun strEq (a : string, b) = a = b
```
- Pane:
```
- member intLt intEq 7 nums;     val it = true : bool
- member intLt intEq 6 nums;     val it = false : bool
```
  - `nums` is the tree built from `5, 3, 8, 1, 4, 7, 9, 3` in the next frame.
- The relations come first, so `member intLt intEq` is already a membership test for int trees.
  - VO: "Member: the empty tree has nothing in it. At a node, if the item equals the element, we've found it. Otherwise, if it's smaller, look left, and if not, look right. Only one path is ever followed. The relations come in as the first two arguments, so member applied to int less-than and int equals is a membership test for int trees. Those relations are the re-defined operators: one less-than and one equals for each type. On a tree of ints, seven is there and six isn't."

*Animation, slide P1-W2 · W: member, one path down*
- R3; the code types in. Beside it, the `nums` tree (5 at the root; 3 and 8; 1, 4, 7, 9), each node with a small **dial indicator** (*illustration*) on its face: a needle at centre rest.
- On "if it's smaller, look left", the search for `7` starts: at `5` the needle swings right (*greater*), at `8` it swings left (*less*), at `7` it settles dead centre and the face glows: `true`.
- On "six isn't", the search for `6` runs: right at `5`, left at `8`, left at `7`, and then the path ends at an empty outlet, where a needle-less dial reads *Empty*: `false`. The visited path stays traced; the other dials never move.

**P1.W3: insert**
```sml
fun insert lt eq x Empty = Node (Empty, x, Empty)
  | insert lt eq x (t as Node (l, v, r)) =
      if eq (x, v) then t
      else if lt (x, v) then Node (insert lt eq x l, v, r)
      else Node (l, v, insert lt eq x r)
```
- An item already present gives back the same tree (`t as …` names it), so `3` is stored once.
- **Nothing is changed in place.** `insert` builds new nodes only along the search path, and reuses every subtree off that path.
- Green box: **member follows one path; insert rebuilds that one path and shares the rest.**
  - VO: "Insert follows the same path. If it reaches an empty tree, it puts a new node there. If the item is already present, it hands back the tree it was given, so duplicates are stored once. And on the way back up, each node on the path is rebuilt with its new subtree, while every subtree off the path is shared, untouched. The old tree is still there, unchanged."
- **T:** *Pass the comparisons in, and one definition serves every element type.*

*Animation, slide P1-W3 · W: rebuild the path, share the rest*
- R3; the code types in. Beside it, the tree `5; 3, 8; 1, 4` and the item `7` to insert.
- On "puts a new node there", a fresh, bright-steel node `7` appears under `8`. On "each node on the path is rebuilt", new bright copies of `8` and `5` assemble above it, one per step back up.
- On "every subtree off the path is shared", the subtrees `3 (1, 4)` and the old pieces gain a **patina** (*illustration*): `curves` (its only use) lowers their tone curve to an aged bronze in about a second. They are old stock, reused by both the old and the new tree, and thin links run to them from both roots.
- On "the old tree is still there", the old root `5` stays beside the new one, patinated. R4 box, R5 banner.

**P1.Q3**
- Card *(card 3 of 3)*: *Write `printtree`, which takes a tree and a function that prints one element, and prints the tree's contents in order. Then test everything on trees of integers and of strings.*
  - VO: "Last part: write print tree. It takes a tree and a function that knows how to print one element, and prints the whole tree in order. Then test your functions on a tree of integers and a tree of strings. Try it." `<gap 4>`

*Animation, slide P1-Q3 · Q: printtree and tests*
- R1 only. R2 for 4 s.

**P1.W4**
```sml
fun printtree pr Empty = ()
  | printtree pr (Node (l, v, r)) = (printtree pr l; pr v; printtree pr r)

val nums  = foldl (fn (x, t) => insert intLt intEq x t) Empty [5,3,8,1,4,7,9,3]
val fruit = foldl (fn (x, t) => insert strLt strEq x t) Empty ["pear","fig","apple","plum","kiwi"]
```
- Pane:
```
- printtree (fn n => print (Int.toString n ^ " ")) nums;
1 3 4 5 7 8 9
- printtree (fn s => print (s ^ " ")) fruit;
apple fig kiwi pear plum
- member strLt strEq "kiwi" fruit;   val it = true : bool
- member strLt strEq "grape" fruit;  val it = false : bool
- insert intLt intEq "kiwi" nums;
  (* rejected: "kiwi" is a string, nums holds ints *)
```
- In order means left subtree, element, right subtree, so a search tree prints sorted. The duplicate `3` appears once.
  - VO: "Print tree is an in-order walk: print the left subtree, then the element, then the right subtree. For a search tree, that's sorted order. The caller supplies how to print one element: for ints, convert and print; for strings, just print. The int tree comes out one, three, four, five, seven, eight, nine, with three only once. The fruit come out alphabetically. Kiwi is found and grape isn't. And trying to put the string kiwi into the int tree doesn't even compile."
- **T:** *The caller decides how an element looks; the tree decides the order.*

*Animation, slide P1-W4 · W: the walk prints in order*
- R3; the code types in, then the pane (R8). Beside it, the `nums` tree and a **print wheel** (*illustration*) on a small carriage under the tree, its rim stamped with digits.
- On "print the left subtree, then the element, then the right subtree", the carriage travels the in-order route, and the wheel strikes each element onto a paper strip as it passes: `1 3 4 5 7 8 9`.
- On "for strings, just print", the caller lifts the digit wheel off and fits a lettered wheel. The tree is swapped for `fruit`, and the strip prints `apple fig kiwi pear plum`. On "doesn't even compile", the lettered wheel is pressed against `nums`: the carriage won't engage, and the grey rejection comment prints in the pane. R5 banner.

---

## Problem 2. What the types promise (~2.5 min)

**P2.Q1**
- Card *(Problem 2 of 6 · card 1 of 2)*: *What types does ML give `insert` and `member` from Problem 1? Explain how these types make sure, at compile time, that type errors can't happen at run time.*
  - VO: "Problem two. What types does ML infer for insert and member? And how do those types guarantee, before the program runs, that no type error can happen while it runs? Your turn." `<gap 4>`

*Animation, slide P2-Q1 · Q: the types of insert and member*
- R1 only. R2 for 4 s.

**P2.W1**
```
val insert : ('a * 'a -> bool) -> ('a * 'a -> bool) -> 'a -> 'a tree -> 'a tree
val member : ('a * 'b -> bool) -> ('a * 'b -> bool) -> 'a -> 'b tree -> bool
val printtree : ('a -> 'b) -> 'a tree -> unit
```
- **`insert`:** one type variable throughout. The item becomes a node of the tree, so the item, the tree's elements and both relations' arguments are all the same `'a`.
- **`member`:** more general than you might expect. The item `'a` and the elements `'b` may differ, as long as both relations compare an `'a` with a `'b`. That's still safe. To force one type, annotate: `(x : 'a) (t : 'a tree)`.
- **`printtree`:** `pr`'s result is thrown away by `;`, so it may be anything; with `print` it is `unit`.
- **How this prevents run-time type errors:** at each use, each type variable is given exactly one type, and every place it occurs must agree. A mismatch is a compile-time error:
  - `insert intLt intEq "kiwi" nums` is rejected: `'a` can't be both `int` and `string`.
  - `member strLt intEq "kiwi" fruit` is rejected: the two relations disagree.
  - A program that compiles never applies a relation to the wrong kind of value, so nothing has to be checked while it runs.
  - VO: "Here's what ML infers. Insert has a single type variable throughout: the two relations compare tick a's, the item is a tick a, and the tree is a tick a tree. That's because the item ends up inside the tree. Member is more general than you might expect: the item can be a tick a and the elements a tick b, as long as both relations compare a tick a with a tick b. That's still safe. And print tree's helper can return anything, because its result is thrown away. Here's the guarantee: every time you use one of these functions, each type variable gets exactly one type, everywhere it appears. A string item with int relations, or mismatched relations, is rejected before the program runs. So once it compiles, no relation is ever handed the wrong kind of value."
- **T:** *A type variable is one type per use, everywhere it appears: a mismatch can't survive compilation.*

*Animation, slide P2-W1 · W: one type per use, everywhere*
- R3; the three types type in, `'a` amber and `'b` teal (R9). Under `insert`'s type, each `'a` sits in a small padlock; the four padlocks are **keyed alike** (*illustration*), with a matching amber key bow drawn on each.
- On "every time you use one of these functions", a blue key labelled `int` turns in the first padlock, and all four open together: each `'a` now reads `int`. On "a string item with int relations", a green `string` key is tried in the third padlock and won't turn. The others stay open on blue, and the grey rejection prints.
- Under `member`'s type, the padlocks form two keyed-alike sets, amber and teal. On "as long as both relations compare", one key turns each set separately; the item's set and the elements' set open independently. R5 banner.

**P2.Q2**
- Card *(card 2 of 2)*: *Here is a generic binary search tree in C.*
```c
typedef struct node { void *item; struct node *left, *right; } node;
typedef int (*rel)(void *, void *);

int   member(node *t, void *x, rel lt, rel eq);
node *insert(node *t, void *x, rel lt, rel eq);

int intLt(void *a, void *b) { return *(int *)a < *(int *)b; }
int strLt(void *a, void *b) { return strcmp((char *)a, (char *)b) < 0; }
```
  *What can the C compiler check about a call to `member`? What happens if the relations don't match the items?*
  - VO: "Now compare a generic search tree in C. Items are void pointers, and the relations are pointers to functions that take two void pointers. What can the C compiler check when you call member? And what happens if the relations don't match the items in the tree? Your turn." `<gap 4>`

*Animation, slide P2-Q2 · Q: the same tree in C*
- R1 with the C code. R2 for 4 s.

**P2.W2**
- The run, on a C tree of the ints `5, 3, 8`:
```c
member(t, &v[1], intLt, intEq)    /* 1: 3 is there */
member(t, "kiwi", strLt, strEq)   /* int tree, string relations */
```
```
$ clang -std=c11 -Wall -Wextra mixup.c     (no warnings)
$ ./a.out
1
0
```
- The compiler checks only that each argument is *some* pointer and that the relations take two `void *`. Any pointer converts to `void *`, so it accepts the mismatched call **without a single warning**.
- At run time, `strLt` reads the bytes of the stored integers as if they were text. Here it quietly answers `0`; in general the result is undefined and may be garbage or a crash.
- Green box: **ML ties the relations to the items with one type variable and rejects a mismatch before the run. C's `void *` erases the item's type, so the mismatch compiles and shows up, if at all, as a wrong answer.**
  - VO: "In C, the item is a void pointer, and a void pointer could point at anything. All the compiler can check is that you passed pointers, and functions taking two void pointers. So asking an int tree about the string kiwi, with string comparisons, compiles cleanly, with every warning switched on. At run time, the string compare reads the integers' bytes as if they were text. Here it quietly says zero. It could just as well say one, or crash. In ML, the same mistake never gets past the compiler, because the type variable connects the relations to the items. In C, void pointer throws that connection away."
- **T:** *`'a` keeps the item's type and connects everything to it; `void *` throws it away.*

*Animation, slide P2-W2 · W: what void * hides*
- R3; the two calls and the terminal output type in.
- Beside them, the C tree's three items `5`, `3`, `8` are drawn as small machined parts. On "could point at anything", each part is wrapped in coarse cloth, `burlap` (its only use) texturing the wrapping, until the parts are indistinguishable bundles: the type is out of sight.
- On "compiles cleanly", a green `strLt` tool is applied to a wrapped bundle; with nothing to tell it otherwise, it goes through. On "quietly says zero", the cloth falls open on the bundle it touched: an int part inside, and a small grey `0` beside it.
- On "In ML, the same mistake never gets past the compiler", a callback to P2-W1 (named): the keyed-alike padlocks reappear in miniature, and the green key fails to turn. R4 box, R5 banner.

---

## B. Toolkit: exceptions (~30 s)
- Card rows:
  1. **`exception Fail`** declares an exception; **`exception Unbound of string`** declares one that carries a value.
  2. **`raise Fail`** abandons whatever is being evaluated.
  3. **`e handle Fail => e'`** evaluates `e`; if `Fail` is raised inside it and not caught deeper down, the result is `e'` instead.
  4. **The nearest handler wins:** a raised exception passes up through the calls in progress until a handler for it is found.
  - VO: "The toolkit for problem three: exceptions. You declare an exception, and it can carry a value. Raise abandons whatever is being evaluated. An expression followed by handle evaluates normally, but if that exception is raised inside it and not caught deeper down, you get the handler's expression instead. A raised exception passes up through the calls in progress until it reaches the nearest handler for it."

*Animation, slide B · Toolkit: exceptions*
- R6 rows print. Beside them, a small stack of three calls drawn as three stacked workstations, each with a **catch net** (*illustration*) hung under it: the bottom station's net labelled `Fail`, the middle station's net labelled `Unbound`, the top station with none.
- On "Raise abandons whatever is being evaluated", a part labelled `Fail` drops from the top station. On "passes up through the calls in progress", it falls past the middle station's `Unbound` net, which doesn't match and stays slack. The `Fail` net at the bottom station catches it and the net draws taut, and that station's handler expression lights.

---

## Problem 3. Logic as a datatype (~4 min)

**P3.Q1**
- Card *(Problem 3 of 6 · card 1 of 4)*: *Logical expressions are built from propositional variables with `and`, `or` and `not`. For example, `and(or(p,q),not(p))`. Under the assignment p = F, q = T it is true. (1) Declare a datatype for these expressions, with variables as strings. (2) Describe a representation for an assignment of truth values to variables.*
  - VO: "Problem three, logic. Expressions are built from propositional variables using and, or, and not. For example, p or q, and not p. If p is false and q is true, that's true. First, declare a datatype for these expressions, with variables named by strings. Second, choose a way to represent an assignment of truth values to the variables. Try it." `<gap 4>`

*Animation, slide P3-Q1 · Q: a datatype for logic*
- R1 only. R2 for 4 s.

**P3.W1**
```sml
datatype exp = Var of string
             | And of exp * exp
             | Or  of exp * exp
             | Not of exp

val e1 = And (Or (Var "p", Var "q"), Not (Var "p"))   (* and(or(p,q),not(p)) *)

(* an assignment: a list of (variable, value) pairs *)
val l = [("p", false), ("q", true)]
```
- One constructor per way of building an expression. The datatype is recursive, so expressions nest to any depth.
- An assignment is a list of pairs. A function from names to booleans would also work, but a list can be built, printed and extended easily.
  - VO: "One constructor for each way of building an expression: a variable, holding its name; and, or, each holding two smaller expressions; and not, holding one. Because the constructors hold expressions, they nest as deep as you like, so the example is an And of an Or and a Not. For the assignment, a list of pairs works well: each variable's name, paired with true or false."
- **T:** *One constructor per way to build an expression; the datatype is the grammar.*

*Animation, slide P3-W1 · W: the expression on a breadboard*
- R3; the datatype types in. Beside it, `e1` is laid out on a **breadboard** (*illustration*): an AND chip, an OR chip and a NOT chip, wired as the constructors nest. On "an And of an Or and a Not", the chips seat one at a time and their jumper wires route: OR's output and NOT's output into AND.
- On "a list of pairs", a **DIP switch** bank with two switches labelled `p` and `q` clips onto the board's input rail. On "true or false", `p` flips down to *off* and `q` up to *on*, and beside the bank the list `[("p", false), ("q", true)]` types in, one pair per switch.

**P3.Q2**
- Card *(card 2 of 4)*: *Define `eval`, which takes an expression `E` and an assignment `L` and returns the truth value of `E` under `L`.*
  - VO: "Now define eval. It takes an expression and an assignment, and returns the expression's truth value. Your turn." `<gap 4>`

*Animation, slide P3-Q2 · Q: eval*
- R1 only. R2 for 4 s.

**P3.W2**
```sml
exception Unbound of string
fun lookup x [] = raise Unbound x
  | lookup x ((y, v) :: rest) = if x = y then v else lookup x rest

fun eval (Var x) l = lookup x l
  | eval (And (a, b)) l = eval a l andalso eval b l
  | eval (Or (a, b)) l = eval a l orelse eval b l
  | eval (Not a) l = not (eval a l)
```
- Pane:
```
- eval e1 [("p", false), ("q", true)];   val it = true : bool
- eval e1 [("p", true), ("q", true)];    val it = false : bool
- eval e1 [("p", false)];
uncaught exception Unbound
```
- One clause per constructor, each using ML's own operation. A variable the assignment doesn't mention raises `Unbound` with its name, here `"q"`.
  - VO: "Eval has one clause for each constructor. A variable is looked up in the assignment. And, or and not are computed from their parts with ML's own andalso, orelse and not. On the example, with p false and q true, it's true, as promised. With p true, it's false. And if the assignment leaves a variable out, lookup raises Unbound, carrying the missing name, here q."
- **T:** *Evaluation follows the datatype: one clause per constructor.*

*Animation, slide P3-W2 · W: probing the board*
- R3; the code types in, then the pane. The breadboard from P3-W1 (callback, named) sits beside it, its switches still `p` off, `q` on.
- On "computed from their parts", a **logic probe** (*illustration*) touches each chip's output in evaluation order. At OR, the probe's tip lamp lights green (*true*); at NOT, green; at AND, green. On "as promised", a small LED at AND's output lights.
- On "With p true", the `p` switch flips up. The probe re-touches NOT, and its lamp goes red; at AND it goes red, and the output LED goes dark: `false`. On "leaves a variable out", the `q` switch is unclipped from the bank. The probe touches the OR chip's `q` pin, finds a floating input, and the grey `Unbound "q"` tag hangs from it.

**P3.Q3**
- Card *(card 3 of 4)*: *Define `varsInExp`, which returns a list of the variables in an expression, with exactly one entry for each variable.*
  - VO: "Next, vars in exp. Given an expression, return the list of its variables, with each one appearing exactly once. Try it." `<gap 4>`

*Animation, slide P3-Q3 · Q: varsInExp*
- R1 only. R2 for 4 s.

**P3.W3**
```sml
fun addVar x vs = if List.exists (fn y => y = x) vs then vs else vs @ [x]

fun vars (Var x) vs = addVar x vs
  | vars (And (a, b)) vs = vars b (vars a vs)
  | vars (Or (a, b)) vs = vars b (vars a vs)
  | vars (Not a) vs = vars a vs

fun varsInExp e = vars e []
```
- Pane:
```
- varsInExp e1;
val it = ["p","q"] : string list
- varsInExp (And (Or (Var "q", Var "p"), Or (Not (Var "q"), Var "r")));
val it = ["q","p","r"] : string list
```
- `vars` walks the expression left to right, carrying the list found so far. `addVar` adds a name only if it isn't already there, so each variable appears once, in the order first seen.
  - VO: "Walk the expression left to right, carrying the list of names found so far. At a variable, add its name, but only if it isn't already in the list. For and and or, collect from the left part, then pass that list on to the right part. So the example gives p and q, with p once, even though it appears twice. And an expression with q, p, q again and r gives q, p, r: each once, in the order first seen."
- **T:** *Carry what you've found so far; add a name only the first time.*

*Animation, slide P3-W3 · W: one wire per variable*
- R3; the code types in. Beside it, the second test expression is drawn as a row of its variable occurrences, left to right: `q p q r` (*illustration*). Above them, a grey **ribbon cable** with no conductors yet.
- On "add its name, but only if it isn't already in the list", the occurrences are visited in turn. `q` adds the cable's first conductor, labelled `q`, and taps into it. `p` adds a second conductor. The second `q` finds the `q` conductor already there and simply taps into it: a small second tap appears on the same wire, and no new wire is added. `r` adds a third.
- On "each once, in the order first seen", the cable's three conductors read `q`, `p`, `r` across its end connector, and the pane's list matches. R5 banner.

**P3.Q4**
- Card *(card 4 of 4)*: *A tautology is an expression that is true under every assignment to its variables. Define `isTaut`, which returns `true` if its argument is a tautology. Hint: think of a game in which you try to falsify the expression and give up after trying everything. Use `varsInExp`, `eval`, and exceptions to run the search.*
  - VO: "Last part. A tautology is true under every assignment. Define is taut, which says whether an expression is one. Here's a hint: play a game where you try to make the expression false, and give up only after trying everything. Use vars in exp, eval, and exceptions to do the searching. Your turn." `<gap 4>`

*Animation, slide P3-Q4 · Q: isTaut*
- R1 only. R2 for 4 s.

**P3.W4**
```sml
exception Fail

fun falsify e [] l = if eval e l then raise Fail else l
  | falsify e (x :: xs) l =
      falsify e xs ((x, true) :: l)
      handle Fail => falsify e xs ((x, false) :: l)

fun isTaut e = (falsify e (varsInExp e) []; false) handle Fail => true
```
- **The game:**
  - `falsify` sets the variables one at a time, `true` first.
  - When every variable is set, it evaluates. If the expression is true, this attempt has failed to falsify it: `raise Fail`.
  - The nearest handler catches it and tries `false` for the most recent variable. Exceptions do the backtracking.
  - If an assignment makes the expression false, `falsify` returns it, and `isTaut` says `false`.
  - If every attempt raises `Fail`, the last one escapes to `isTaut`'s own handler: the falsifier gives up, so it's a tautology.
- Pane:

| Expression | `isTaut` | Evaluations |
|---|---|---|
| `e1` = (p or q) and not p | `false`, falsified by p = true, q = true | 1 |
| p or not p | `true` | 2 |
| not (p and q) or p | `true` | 4 |
| p or q | `false` | |
| not p or (not q or p) | `true` | |

- `falsify e1 ["p","q"] []` returns `[("q",true),("p",true)]`: the counterexample.
  - VO: "Here's the game. Falsify sets the variables one at a time, trying true first. When they're all set, it evaluates. If the expression comes out true, this attempt has failed, so it raises Fail. The nearest handler catches that, and tries false for the most recent variable instead. That's backtracking, done with exceptions. If some assignment makes the expression false, falsify returns it, and is taut answers false. Our example breaks on the very first try: p true and q true. But if every attempt raises Fail, the last one escapes all the way out to is taut's own handler. The falsifier has given up, so it's a tautology. Not p and q, or p, holds under all four assignments."
- **T:** *Raise to say "this try failed"; the handler tries the next one. Escaping every handler means there was nothing left to try.*

*Animation, slide P3-W4 · W: the stress-test rig*
- R3; the code types in, then the pane table. Beside it, a **stress-test rig** (*illustration*): a clamp holding the expression as a test bar, with two switches `p`, `q` on its control box and a binary tree of trials drawn faintly below (p: T/F, then q: T/F, four leaves).
- On "Our example breaks on the very first try", `e1` is clamped. Both switches go to *true*, the rig loads the bar, and it fractures: `zigzag` (its only use) breaks the bar along a zigzag line, and the leaf *p = T, q = T* is ringed: the counterexample.
- On "if every attempt raises Fail", the bar is swapped for *not (p and q) or p*. The rig loads it four times, one leaf at a time: T T, T F, F T, F F. Each time the bar holds, and a small `Fail` tag flies up its branch of the trial tree to the nearest handler, which flips the next switch. After the fourth, the tag flies out past the top of the tree to `isTaut`, which shows `true`. The evaluation count beside the rig reads 4. R5 banner.

---

## C. Toolkit: programs as functions on states (~45 s)
- Card rows (all given):
  1. **A state is a tuple** of the variables' values. With variables `x` and `y` holding 1 and 2, the state is `(1, 2)`.
  2. **An expression is a function from states to values:** `x + y` is `fn (x, y) => x + y`.
  3. **A statement is a tuple transformer,** a function from states to states:
```sml
fun assignx exp state = let val (x, y) = state in ((exp state), y) end
(* x := x + y   becomes   assignx (fn (x, y) => x + y) *)
```
  4. **Control flow is higher-order:**
```sml
fun seq stmt1 stmt2 = (fn x => (stmt2 (stmt1 x)))
fun ifstat test stmt1 stmt2 = (fn x => if (test x) then (stmt1 x) else (stmt2 x))
```
  5. **No references, no ML loops:** the point is to *encode* an imperative program as functions, not to imitate it with ML's own `ref` and `while`.
  - VO: "Problem four needs a way to write imperative programs as plain functions. A state is a tuple of the variables' values. An expression becomes a function from states to values, so x plus y is a function of the pair x, y. A statement becomes a function from states to new states: assign x takes an expression and a state, and gives back the state with x replaced by the expression's value. Sequencing is just composition: run the first statement, then the second. And if-then-else is a function that tests the state and runs one statement or the other. No references, and no built-in loops. That would miss the point."

*Animation, slide C · Toolkit: programs as functions on states*
- R6 rows print. Beside them, a **workpiece carrier** (*illustration*): a machined plate with two seats engraved `x` and `y`, holding `1` and `2`.
- On "gives back the state with x replaced", the carrier passes through a station labelled `assignx (fn (x,y) => x + y)`. It comes out with `3` in the `x` seat and `2` unchanged in `y`.
- On "Sequencing is just composition", two stations bolt together end to end and a carrier passes straight through both. On "runs one statement or the other", a two-way gate with a `test` sensor forks the carrier's path between two stations. The carrier is read, and it takes one branch only.

## Problem 4. Loops as functions (~4 min)

**P4.Q1**
- Card *(Problem 4 of 6 · card 1 of 2)*: *Define `whilestat` and `repeatstat`, which simulate the `while`-`do` and `repeat`-`until` statements.*
  - VO: "Problem four. Using these encodings, define while stat and repeat stat, the functions that play the part of a while-do loop and a repeat-until loop. Your turn." `<gap 4>`

*Animation, slide P4-Q1 · Q: while and repeat*
- R1 only. R2 for 4 s.

**P4.W1**
```sml
fun whilestat test stmt = fn x => if test x then whilestat test stmt (stmt x) else x

fun repeatstat stmt test = seq stmt (whilestat (fn x => not (test x)) stmt)
```
- Pane:
```
val whilestat = fn : ('a -> bool) -> ('a -> 'a) -> 'a -> 'a
val repeatstat = fn : ('a -> 'a) -> ('a -> bool) -> 'a -> 'a
```
- **while:** if the test holds of the state, run the body and loop on the new state; otherwise the state is the result.
- **repeat S until E** is **S; while not E do S**: the body always runs at least once, and the loop stops when the test becomes true.
- Checked:
  - `repeatstat` with a test already true still runs its body once: `(0, 0)` becomes `(1, 0)`.
  - `whilestat` with a false test runs the body zero times.
  - VO: "While stat takes a test and a body, and returns a function on states. Given a state, if the test holds, run the body once and go round again on the new state. If it doesn't, the state is the answer. Repeat until is then just a sequence: run the body once, and after that, while the test is not yet true, run it again. So a repeat always runs its body at least once, and a while might not run it at all. And look at the types: a test on states, a statement on states, and the result, another statement."
- **T:** *A loop is a function that calls itself on the next state.*

*Animation, slide P4-W1 · W: round again on the new state*
- R3; the code types in, then the pane. Beside it, a callback to the carrier (Toolkit C, named) at a body station, with a test gate at the station's exit.
- On "if the test holds, run the body once and go round again", the carrier leaves the station, the gate reads *true*, and the carrier rides a **return chute** (*illustration*) that curves back to the station's entrance; a pass counter ticks. On "the state is the answer", the gate reads *false* and the carrier exits straight on.
- On "Repeat until is then just a sequence", a second layout draws below: the body station first, then the same station with its gate and return chute. The carrier always passes the first station before any gate sees it: *at least once*.

**P4.W2: the tempting definition that never stops**
- Red ✗ on a definition built from the given pieces:
```sml
fun whilestat test stmt = ifstat test (seq stmt (whilestat test stmt)) (fn x => x)
```
- It reads like the definition of a while loop. But ML is **call-by-value**: to apply `whilestat test stmt`, it must first evaluate the argument `seq stmt (whilestat test stmt)`. That contains `whilestat test stmt` again, which needs the same argument again, and so on. It builds itself forever **before it sees a single state**, until the stack overflows (checked).
- Fix: one more argument delays the recursion until a state arrives:
```sml
fun whilestat test stmt x = ifstat test (seq stmt (whilestat test stmt)) (fn x => x) x
```
  Now `whilestat test stmt` is a function still waiting for `x`, so nothing runs early (checked: it counts `(3, 9)` down to `(0, 9)`).
  - VO: "There's a tempting shortcut: a while loop is if test, then body followed by the while loop again, else do nothing. Written with if stat and seq, it looks exactly right, and it never stops. ML evaluates arguments before it calls a function. So to build while stat of test and stat, it first has to build the argument, which contains while stat of test and stat again, which needs its own argument, and so on. It's building copies of itself before it has seen a single state, until the stack runs out. The fix is one more parameter, the state. Then the recursive call is a function waiting for its state, and it's only built when a state arrives."
- **T:** *Under call-by-value, a recursive definition must wait for an argument before it recurses.*

*Animation, slide P4-W2 · W: building itself before it runs*
- The ✗ definition sits with R4's red ✗. Beside it, an **assembly cell** (*illustration*): a machine labelled `whilestat test stmt` whose first job, before it can open its input door, is to assemble a smaller copy of itself in its bay.
- On "which contains while stat of test and stat again", the smaller copy starts assembling its own smaller copy, and so on inward. `radialProgressivePixelate` (its only use) coarsens the image toward the centre, so the copies never come into focus. No carrier ever reaches the input door, which stays shut. On "until the stack runs out", a small grey *stack overflow* tag hangs on the outermost machine and the regress stops.
- On "one more parameter, the state", the fixed definition types beneath. The cell is redrawn with a **foot pedal** at its input door, and its bay is empty. On "only built when a state arrives", a carrier presses the pedal, and one copy is built for that pass. R5 banner.

**P4.Q2**
- Card *(card 2 of 2)*: *Write two simple but meaningful imperative programs using only these constructs, for example gcd, integer square root, exponentiation, factorial or Fibonacci. Show each as pseudocode and as an ML expression, then run them.*
  - VO: "Now put them to work. Write two small but meaningful imperative programs, such as gcd, integer square root, or factorial, using only these constructs. Give each one as pseudocode, then as an ML expression, and run it. Try it." `<gap 4>`

*Animation, slide P4-Q2 · Q: two programs*
- R1 only. R2 for 4 s.

**P4.W3: gcd by subtraction**
- Pseudocode, state `(x, y)`, with `x, y > 0`:
```
while x <> y do
    if x > y then x := x - y else y := y - x
```
- In ML:
```sml
fun assigny exp state = let val (x, y) = state in (x, (exp state)) end

val gcd = whilestat (fn (x, y) => x <> y)
            (ifstat (fn (x, y) => x > y)
                    (assignx (fn (x, y) => x - y))
                    (assigny (fn (x, y) => y - x)))
```
- Pane:
```
- gcd (48, 18);   val it = (6,6) : int * int
- gcd (17, 5);    val it = (1,1) : int * int
- gcd (7, 7);     val it = (7,7) : int * int
```
- The states after each pass from `(48, 18)`: `(30, 18)`, `(12, 18)`, `(12, 6)`, `(6, 6)`. Checked against Euclid's algorithm for every pair 1 ≤ a, b ≤ 40.
  - VO: "Program one: gcd by repeated subtraction. While x and y differ, take the smaller from the larger. We need assign y as well as assign x, written the same way. In ML, it's a while stat whose body is an if stat: two assignments, one test. Starting from forty-eight and eighteen, the states go thirty, eighteen; twelve, eighteen; twelve, six; and six, six, where the loop stops. The gcd is six. Seventeen and five give one."

*Animation, slide P4-W3 · W: cut the longer bar*
- R3; the pseudocode, then the ML, type in; the pane prints. Beside them, two **stock bars** (*illustration*) on a bandsaw table, lengths to scale: `48` and `18`.
- On "take the smaller from the larger", the **bandsaw** cuts `18` off the 48 bar, leaving `30`. On "thirty, eighteen; twelve, eighteen", it cuts again, leaving `12`. Now the 18 bar is longer, and the saw takes `12` off it, leaving `6`. Then `6` comes off the 12 bar. The offcuts drop into a bin.
- On "six, six, where the loop stops", the two bars lie side by side, equal at `6`, and the saw stops. The state readout under the table matches each cut: `(30,18) (12,18) (12,6) (6,6)`.

**P4.W4: integer square root**
- Pseudocode, state `(x, y)`, with `x ≥ 0`:
```
y := 0;
repeat y := y + 1 until y * y > x;
y := y - 1
```
- In ML:
```sml
val isqrt : int * int -> int * int =
  seq (assigny (fn _ => 0))
      (seq (repeatstat (assigny (fn (x, y) => y + 1)) (fn (x, y) => y * y > x))
           (assigny (fn (x, y) => y - 1)))
```
- Pane:
```
- isqrt (17, 0);    val it = (17,4) : int * int
- isqrt (16, 99);   val it = (16,4) : int * int
- isqrt (0, 0);     val it = (0,0) : int * int
```
- Checked for every `0 ≤ x ≤ 200`: y² ≤ x < (y + 1)².
- **Keep the type annotation.** The starting `y` is never read, so its type is left open. And `val isqrt = seq …` is an application, not a value, so ML's **value restriction** won't make it polymorphic. Without the annotation, SML/NJ gives the open type a dummy type, and then `isqrt (17, 0)` is rejected. (`gcd` reads both parts of the state, so it needs no annotation.)
  - VO: "Program two: the integer square root, with a repeat. Set y to zero. Repeat: add one to y, until y squared is bigger than x. Then step back by one. For seventeen, y climbs to five, because twenty-five is the first square past seventeen, then steps back to four. Sixteen gives four too, and zero gives zero. One ML detail: write the type. The starting y is overwritten without being read, so ML can't tell its type. And because this val is the result of a function call, ML won't make it polymorphic. So without the annotation, the compiler gives that open type a dummy name, and calling it on seventeen, zero is rejected."
- **T:** *Two loops, built only from functions on states, and they compute the right answers.*

*Animation, slide P4-W4 · W: grow the square past x*
- R3; the code types in; the pane prints. Beside it, a sheet of `17` unit squares laid out as an irregular strip (*illustration*), and a **square steel blank** that grows on each pass: 1 × 1, 2 × 2, 3 × 3, 4 × 4, each laid over the strip's area count.
- On "y climbs to five", the 5 × 5 blank is laid on, and its `25` overshoots the `17`: the overhang is shaded. On "steps back to four", the blank is trimmed back to 4 × 4 (`16`), which fits.
- On "write the type", a small grey type tag on the code line reads `int * ? -> int * int`. On "dummy name", the `?` stays blank. On the annotation, the tag fills with `int * int -> int * int`. R5 banner.

---

## D. Toolkit: passing the rest along (~50 s)
- Card rows (all given):
```sml
fun fact 0 = 1
  | fact n = n * (fact (n - 1))

fun facttr 0 acc = acc
  | facttr n acc = facttr (n-1) (n * acc)

fun factcc 0 c = (c 1)
  | factcc n c = factcc (n-1) (fn x => c (n * x))
```
  1. **`fact`** must come back after each recursive call to multiply, so it keeps one frame per call on the stack.
  2. **`facttr`** is **tail recursive**: the recursive call is the last thing done, so each frame can be dropped. But the rewrite was done by hand.
  3. **`factcc`**, in **continuation-passing style:** instead of returning, each call receives the rest of the computation as a function `c` and passes its value to it.
  4. **To start, pass the identity:** `factcc 5 (fn x => x)` gives `120`, as do `fact 5` and `facttr 5 1`.
  - VO: "The toolkit for problem five. The plain factorial has to come back after each recursive call to do a multiplication, so the stack holds a frame for every call. The accumulator version is tail recursive: the recursive call is the last thing it does, so frames can be thrown away. But that rewrite took some cleverness. The third version is in continuation-passing style. Instead of returning its value, each call is handed the rest of the computation, as a function, and gives its value to that. The multiplication that used to wait on the stack now waits inside the new continuation. To start it off, pass the identity function. All three give a hundred and twenty for five."

*Animation, slide D · Toolkit: passing the rest along*
- R6 rows print. Beside them, a **routing sheet** (*illustration*), the workshop document that travels with a part and lists what to do next. It starts with one line: *hand the result over unchanged* (`fn x => x`).
- On "each call is handed the rest of the computation", each call of `factcc 5`, then 4, then 3, then 2, then 1, writes a new line at the top of the sheet: *multiply by 5, then …*, *multiply by 4, then …*. The sheet travels down with the calls, and no call waits behind.
- On "pass the identity function", the last call (`factcc 0`) hands `1` to the sheet. The lines are carried out from the top down, ×1, ×2, ×3, ×4, ×5, and the running value climbs to `120`.

## Problem 5. Fibonacci, passing the rest along (~2.5 min)

**P5.Q**
- Card *(Problem 5 of 6)*: *Transform*
```sml
fun fib 0 = 0
  | fib 1 = 1
  | fib n = (fib (n-1)) + (fib (n-2))
```
  *into `fibcc`, which takes an extra continuation argument and is tail recursive. Test it against `fib`:*
```
- fib 11;               val it = 89 : int
- fibcc 11 (fn x => x); val it = 89 : int
```
  - VO: "Problem five. Apply the same transformation to Fibonacci. Fib of n adds fib of n minus one and fib of n minus two. Write fib C C, with an extra continuation argument, so that every call is a tail call. Fib of eleven is eighty-nine, and fib C C of eleven, with the identity, should be too. Your turn." `<gap 4>`

*Animation, slide P5-Q · Q: Fibonacci in continuation-passing style*
- R1 only. R2 for 4 s.

**P5.W1**
```sml
fun fibcc 0 c = c 0
  | fibcc 1 c = c 1
  | fibcc n c = fibcc (n-1) (fn a => fibcc (n-2) (fn b => c (a + b)))
```
- Pane:
```
val fibcc = fn : int -> (int -> 'a) -> 'a
- fibcc 11 (fn x => x);   val it = 89 : int
```
- Two recursive calls, so two continuations nest:
  1. Compute `fib (n-1)`, with a continuation that takes its result `a`;
  2. that continuation computes `fib (n-2)`, with one that takes `b`;
  3. that one hands `a + b` to `c`.
- Trace of `fibcc 3 (fn x => x)` (5 calls):
```
fibcc 3 id
→ fibcc 2 k1        k1 = fn a  => fibcc 1 (fn b  => id (a + b))
→ fibcc 1 k2        k2 = fn a' => fibcc 0 (fn b' => k1 (a' + b'))
→ k2 1  → fibcc 0 (fn b' => k1 (1 + b'))  → k1 1
→ fibcc 1 (fn b => id (1 + b))  → id 2  =  2
```
- Checked against `fib` for every `0 ≤ n ≤ 25`.
  - VO: "The base cases hand zero or one to the continuation. For larger n there are two recursive calls, so two continuations nest. First, compute fib of n minus one, with a continuation that receives its result, call it a. That continuation computes fib of n minus two, with another that receives b. And that one hands a plus b to c. Follow fib C C of three: it calls two with continuation k1, which calls one with k2. One is a base case, so k2 gets one, and computes fib of zero, which hands zero to its own continuation. That gives k1 one. k1 computes fib of one and adds: two. Every call was the last thing its caller did."

*Animation, slide P5-W1 · W: two calls, two nested instructions*
- R3; the code types in, then the pane. Beside it, a callback to the routing sheet (Toolkit D, named), now written as a **two-part form** (*illustration*) for each non-base call: the top part reads *then compute fib(n−2)*, the bottom part *then add, and pass on*.
- On "Follow fib C C of three", the trace lines print one per phrase. As `k1` and `k2` are created, a two-part form is clipped on for each, labelled `k1` and `k2`.
- On "k2 gets one", `k2`'s top part is torn off and carried out: a `fibcc 0` call appears, returns `0`, and the bottom part adds `1 + 0` and passes `1` to `k1`. On "k1 computes fib of one and adds: two", `k1`'s form does the same, and `2` reaches the identity's line: the answer box `2`.

**P5.W2: what it costs**
- **Every call is a tail call.** Nothing waits on the stack: the pending additions are inside the continuations.
- **The stack stays flat, but the heap grows.** Each continuation is a closure on the heap, holding its `n`, its `a` and the continuation `c` it will call.
- **It's still exponential.** `fib 11` makes 287 calls, and `fibcc 11` makes 287 calls too. CPS moves where the waiting work is kept; it doesn't reduce the work.
- Grey aside: `fibcc 10 Int.toString` is `"55"`. The continuation decides what to do with the answer, even change its type.
- Green box: **fibcc is tail recursive, with the same results as fib; the pending work has moved from the stack into continuations.**
  - VO: "What did we gain? Every call is now a tail call, so the stack doesn't grow. The pending additions haven't disappeared, though. They live in the continuations, as closures on the heap, each remembering its n, its a, and the continuation it will call. And it's still exponential: fib of eleven makes two hundred and eighty-seven calls, and fib C C of eleven makes exactly as many. Continuation-passing style changes where the waiting work is kept, not how much there is. That's why compilers use this transformation internally: with every call a tail call, control becomes explicit, and programmers can keep writing ordinary recursion."
- **T:** *CPS keeps the stack flat by moving the pending work into continuations; it doesn't make the work smaller.*

*Animation, slide P5-W2 · W: flat stack, filling heap*
- R3; the four points print one per phrase. Beside them, two side-by-side gauges (*illustration*): *stack*, drawn as a single shallow slot, and *heap*, drawn as a **filing rack** of slots.
- On "the stack doesn't grow", a run of `fibcc 11` starts. The stack slot holds only the current call's card, swapped in place at each call; it never stacks up.
- On "They live in the continuations, as closures on the heap", each new continuation is filed as a slip in the rack, and the rack's fill rises as a `linearGradient` (its only use) from the bottom, cool to warm. Slips are pulled out again as continuations are used.
- On "two hundred and eighty-seven calls", two counters, `fib` and `fibcc`, run up side by side and stop together at `287`. R4 box, R5 banner.

---

## E. Toolkit: modules (~45 s)
- Card rows:
  1. **`structure`**: a named package of declarations, `struct … end`.
  2. **`signature`**: an interface, `sig … end`, listing types and the types of values.
  3. **`functor F (X : SIG) = struct … end`**: a function from structures to structures.
  4. **Transparent `S : SIG`** checks the structure against the signature, and leaves its types visible. **Opaque `S :> SIG`** also hides every type the signature doesn't define.
  5. **`SIG where type t = …`** adds a definition to a signature, to keep one type visible.
  - VO: "The last toolkit, modules. A structure is a named package of declarations. A signature is an interface: it lists types, and the types of values. A functor is a function from structures to structures. When you match a structure to a signature with a plain colon, it's checked, and its types stay visible. With colon greater-than, the opaque match, every type the signature leaves abstract is hidden, so outside code can't see how it's built. And where type adds a definition to a signature, to keep one particular type visible."

*Animation, slide E · Toolkit: modules*
- R6 rows print. Beside them, a small module drawn as a circuit assembly (*illustration*) with four screw terminals along its edge: `initTree`, `insert`, `member`, `print`. Its inner parts are visible: the `Empty` and `Node` constructors.
- On "with a plain colon", a clear conformal coat is brushed over it: still visible, labelled `:`.
- On "colon greater-than, the opaque match", the assembly is set in **epoxy potting**: black resin pours in and sets, and `bevelAlpha` (its only use) bevels the cured block's edges so it reads as a solid. Only the four terminals stand clear of the block; `Empty` and `Node` are gone from view. Labelled `:>`.
- On "keep one particular type visible", a small window in the block's top stays clear of resin, showing a single label: `item = int`.

## Problem 6. A tree from a functor (~4 min)

**P6.Q1**
- Card *(Problem 6 of 6 · card 1 of 3)*: *Polymorphism through modules. Define a signature `BTREE` for binary search tree structures that provide `initTree` (an empty tree), `insert`, `member`, and `print` (the contents in sorted order). The tree representation must be abstract, and `BTREE` must suit trees of any kind of item. Define a signature `ITEM` holding whatever a structure needs to know about a kind of item to build such a tree.*
  - VO: "Problem six: the search tree again, but this time with modules. First, two signatures. B TREE, for structures that provide an empty tree, insert, member, and print, which prints the contents in sorted order. The tree's representation must stay hidden, and B TREE must work for any kind of item. And ITEM, which says everything a tree needs to know about one kind of item. Pause and try it." `<gap 4>`

*Animation, slide P6-Q1 · Q: two signatures*
- R1 only. R2 for 4 s.

**P6.W1**
```sml
signature ITEM =
sig
  type item
  val lt : item * item -> bool
  val eq : item * item -> bool
  val toString : item -> string
end

signature BTREE =
sig
  type item
  type tree
  val initTree : tree
  val insert : item * tree -> tree
  val member : item * tree -> bool
  val print : tree -> unit
end
```
- **`ITEM`** is exactly what Problem 1's functions were handed one at a time: the ordering, the equality, and how to print. Here they're gathered with the item type itself.
- **`BTREE`** names `tree` with no definition, so the representation isn't part of the interface. `item` is a type too, so `BTREE` fits a tree of any item.
  - VO: "ITEM holds what a tree needs to know about one kind of item: the type itself, a less-than, an equals, and a way to turn an item into a string for printing. These are exactly the things the functions in problem one were handed as arguments; now they travel together. B TREE has two types, item and tree, with tree left undefined, so its representation isn't part of the interface. Then the four operations: an empty tree, insert, member, and print."
- **T:** *A signature says what you may use, and nothing about how it's built.*

*Animation, slide P6-W1 · W: two terminal blocks*
- R3; `ITEM` types in, then `BTREE`. Beside each, a **terminal block** (*illustration*), a strip of labelled screw terminals.
  - `ITEM`'s block has four: `item`, `lt`, `eq`, `toString`.
  - `BTREE`'s block has six: `item`, `tree`, `initTree`, `insert`, `member`, `print`.
- On "These are exactly the things the functions in problem one were handed as arguments", three thin wires from a miniature of `member lt eq x t` (callback to P1-W2, named) lift off its first two arguments and the printing helper. They land on `ITEM`'s `lt`, `eq` and `toString` terminals.
- On "with tree left undefined", `BTREE`'s `tree` terminal is drawn with no wire behind it: a capped, blank terminal.

**P6.Q2**
- Card *(card 2 of 3)*: *Define a functor `BTree` that takes a structure matching `ITEM` and produces a structure matching `BTREE`.*
  - VO: "Next, the functor: B tree takes any structure matching ITEM, and produces a structure matching B TREE. Your turn." `<gap 4>`

*Animation, slide P6-Q2 · Q: the functor*
- R1 only. R2 for 4 s.

**P6.W2**
```sml
functor BTree (I : ITEM) :> BTREE where type item = I.item =
struct
  type item = I.item
  datatype tree = Empty | Node of tree * item * tree
  val initTree = Empty
  fun insert (x, Empty) = Node (Empty, x, Empty)
    | insert (x, t as Node (l, v, r)) =
        if I.eq (x, v) then t
        else if I.lt (x, v) then Node (insert (x, l), v, r)
        else Node (l, v, insert (x, r))
  fun member (x, Empty) = false
    | member (x, Node (l, v, r)) =
        I.eq (x, v) orelse (if I.lt (x, v) then member (x, l) else member (x, r))
  fun print Empty = ()
    | print (Node (l, v, r)) = (print l; TextIO.print (I.toString v ^ " "); print r)
end
```
- **`:>` (opaque):** outside the functor, `tree` is abstract. Nobody can see `Empty` or `Node`, so nobody can build an unordered tree by hand. Only `insert` builds trees.
- **`where type item = I.item`:** without it, `item` would be hidden too, and you couldn't insert anything. With it, an `IntTree` inserts ints.
- **`TextIO.print`:** inside the structure, `print` is our own function, so the real output must be named in full.
- The body is Problem 1's code, with the relations taken from `I` instead of from arguments.
  - VO: "The body is problem one's code, with two changes. The comparisons come from the item structure, I dot lt and I dot eq, instead of from arguments. And insert and member take a pair, as the signature says. Now the matching. The opaque match hides the tree type, so outside the functor no one can see Empty or Node, and no one can build a tree that isn't ordered. But it would hide item too, and then you couldn't insert anything. So where type item equals I dot item keeps that one type visible. One more catch: inside the structure, print means our own print, so the real output function is called by its full name, Text I O dot print."
- **T:** *Opaque, except for the one type the user needs: `:>` with `where type`.*

*Animation, slide P6-W2 · W: pot it, but leave a window*
- R3; the functor types in with a scrolling highlight bar. Beside it, the potted block from Toolkit E (callback, named) is drawn open, before the resin: the `datatype tree` parts inside, and an `I : ITEM` terminal block wired to its input side.
- On "The comparisons come from the item structure", the wires from the `I` block's `lt` and `eq` terminals run into the comparison points inside, where `I.lt` and `I.eq` light in the code.
- On "The opaque match hides the tree type", resin fills the block. On "it would hide item too", the resin starts to cover the `item` label as well. On "keeps that one type visible", that patch clears to an **inspection window** showing `item = I.item`, and the resin sets around it.
- On "called by its full name", a grey lead runs from the `print` terminal out through the resin to an outside terminal labelled `TextIO.print`, not to the block's own `print` terminal.

**P6.Q3**
- Card *(card 3 of 3)*: *Define `ITEM` structures for integers and strings, and use the `BTree` functor to make integer and string tree structures. Build specific trees, check whether particular items are in them, and print them. Choose your tests carefully and explain them.*
  - VO: "Last card. Write ITEM structures for integers and for strings, and apply the functor to make an int tree structure and a string tree structure. Then build some trees, test membership, and print them. Choose your tests carefully, and say why you chose each one. Try it." `<gap 4>`

*Animation, slide P6-Q3 · Q: structures and tests*
- R1 only. R2 for 4 s.

**P6.W3**
```sml
structure IntItem : ITEM =
  struct type item = int     fun lt (a : int, b) = a < b
                             fun eq (a : int, b) = a = b      val toString = Int.toString end
structure StringItem : ITEM =
  struct type item = string  fun lt (a : string, b) = a < b
                             fun eq (a : string, b) = a = b   fun toString s = s end

structure IntTree    = BTree (IntItem)
structure StringTree = BTree (StringItem)

val t = foldl IntTree.insert IntTree.initTree [50,30,70,20,40,60,80,30]
val s = foldl StringTree.insert StringTree.initTree ["pear","Fig","apple","plum","fig"]
```
- `insert : item * tree -> tree` already has the shape `foldl` wants.
- The tests, and why each was chosen:

| Test | Result | Why |
|---|---|---|
| `IntTree.print t` | `20 30 40 50 60 70 80` | sorted, and the second `30` was not stored again |
| `IntTree.member (50, t)` | `true` | the root |
| `IntTree.member (60, t)` | `true` | a leaf, reached by going right and then left |
| `IntTree.member (55, t)` | `false` | absent, but it would sit between 50 and 60 |
| `IntTree.member (20, IntTree.initTree)` | `false` | the empty tree; `IntTree.print IntTree.initTree` prints nothing |
| `StringTree.print s` | `Fig apple fig pear plum` | capitals sort before lower case; `"Fig"` and `"fig"` are different items |
| `StringTree.member ("fig", s)` | `true` | an exact match |
| `StringTree.member ("FIG", s)` | `false` | equality is exact, case included |

- Rejected at compile time, as they should be:
  - `IntTree.Node (…)`: the representation is hidden.
  - `IntTree.insert ("pear", t)`: an `IntTree` item is an `int`.
  - `StringTree.member ("x", t)`: `t` is an `IntTree.tree`. Each functor application makes its own tree type, so the two trees can't be mixed up.
  - VO: "The item structures are three lines each. The transparent match keeps item equals int visible, so the functor's result can be used with ints. Applying the functor twice gives an int tree and a string tree. Now, tests with a purpose. Print shows the ints sorted, with thirty stored once though it was inserted twice. Member finds the root, and a leaf two steps down, and correctly misses fifty-five, which falls in a gap between fifty and sixty. The empty tree contains nothing and prints nothing. The strings sort with capitals first, because that's how character codes are ordered, and Fig and fig are different items. And three things the compiler refuses: building a node by hand, inserting a string into the int tree, and asking the string tree about an int tree. Each functor application makes a brand-new tree type."
- **T:** *A functor builds one tree package per kind of item, each with its own sealed tree type.*

*Animation, slide P6-W3 · W: two sealed units, one inspection report*
- R3; the structures and trees type in. Beside them, two potted blocks (callback, named): `IntTree` and `StringTree`.
- On "Applying the functor twice", the two blocks are tinted by `duotone` (its only use), each in its own two-tone scheme, blue-and-slate for `IntTree` and green-and-slate for `StringTree`: two distinct types.
- On "tests with a purpose", an **inspection report** (*illustration*) clips to a board beside the blocks. Each row is written as it is narrated, test, result and reason, and gets a tick as the pane confirms it.
- On "asking the string tree about an int tree", the green-and-slate `StringTree.member` terminal is offered the blue-and-slate `t`. The colours don't match, it won't connect, and the grey rejection prints. R5 banner.

---

## S1. Outro (~25 s)
- The six problems in one line each:
  1. One type variable makes a tree of any item, but one item type per tree.
  2. Types tie the relations to the items, so mismatches can't compile; `void *` lets them through.
  3. A formula is a datatype, and exceptions run the search for a counterexample.
  4. A loop is a function that calls itself on the next state, once it has a state.
  5. Continuations make every call a tail call, without reducing the work.
  6. A functor makes one sealed tree package per kind of item.
  - VO: "Six problems, one idea: encode it, and let the types hold you to it. A tree for any item, with types that tie everything together. A formula as a datatype, searched with exceptions. Loops as functions on states. Fibonacci with continuations. And a tree package made by a functor. Thanks for working through them."

*Animation, slide S1 · Outro*
- The six lines type in, one per phrase.
- Callback to the intro's timecard (named): on "Thanks for working through them", the card drops into the clock once more and a final *out* column is punched beside the four slots. End state: the six lines and the punched card. Nothing moves after the last word.

---

## Appendix A: Checks, and corrections

### A.1 Machine checks (`check/run_all.py`: 1,902/1,902 pass)
No SML system is installed, and none was installed. The ML answers were run as OCaml translations (same Hindley–Milner inference, same call-by-value); the C contrast was compiled with clang.

| Check | What it runs | Result |
|---|---|---|
| `check/ml/answers.ml` (run with `ocaml`) | Every runtime value in this outline, from OCaml translations. Problem 1: the int and string trees, their printouts, member 7/6 and kiwi/grape, the duplicate 3 stored once. Problem 3: `eval` (true, false, `Unbound "q"`), `varsInExp` (`["p","q"]`, `["q","p","r"]`), `isTaut` on six formulas with evaluation counts 1, 2, 4, and the counterexample `[("q",true),("p",true)]`. Problem 4: `gcd` (48,18 → 6,6 with the four intermediate states; 17,5 → 1,1; 7,7) and **against Euclid for all 1 ≤ a, b ≤ 40** (1,600 checks); `isqrt` (17 → 4, 16 → 4, 0 → 0) and **the defining inequality for all 0 ≤ x ≤ 200** (201 checks); repeat runs once, while runs zero times; the composed `whilestat` raising `Stack_overflow`, and the extra-argument fix counting (3,9) to (0,9). Problem 5: `fib 11 = fibcc 11 id = 89`; fibcc against fib for 0–25; `fibcc 10 Int.toString = "55"`; `fibcc 11 (2·)` = 178; **287 calls for both `fib 11` and `fibcc 11`; 5 calls for `fibcc 3`**. Toolkit D: `fact 5 = facttr 5 1 = factcc 5 id = 120`. Problem 6: the functor, both trees, every row of P6-W3's test table. | 1,882/1,882 |
| `ocamlc -i check/ml/types.ml` | The inferred types against those shown: `member`, `insert`, `printtree`, `whilestat`, `repeatstat`, `seq`, `gcd`, `fibcc`, `eval`, `varsInExp`, `isTaut` (OCaml spells these the same way); `isqrt` without its annotation has a non-generalised (weak) type. | 12/12 |
| `check/ml/reject_*.ml` | Rejected at compile time: a string item into the int tree; mixed relations; `IntTree.Node`; `IntTree.insert ("pear", t)`; `StringTree.member ("x", t)`. | 5/5 |
| `check/c/mixup.c` (clang `-std=c11 -Wall -Wextra`) | The generic C tree: compiles with **no warnings**; the right call prints `1`; the int tree with string relations prints `0`. | 3/3 |

**Translation caveats (OCaml for SML):**
- `fun … | …` became `let rec … = match …`.
- SML's `print` became an output function passed in, so output could be captured. In SML the structure calls `TextIO.print` directly.
- `foldl`'s argument order differs: OCaml's `List.fold_left` passes `(acc, x)`, SML's `foldl` passes `(x, acc)`, which is why `foldl IntTree.insert` works directly in SML. The OCaml check uses a small lambda.
- SML's `<` is overloaded and defaults to `int`; OCaml's is polymorphic. The re-defined `intLt`/`strLt` are what both run.
- OCaml's error texts differ from SML/NJ's, so the cards never quote an error message.
- The value-restriction point (P4-W4) is SML/NJ behaviour: it instantiates the open type to a dummy type, and the call is then rejected. OCaml shows the same restriction as a weak type variable; that much was checked.
- The SML/NJ reply `uncaught exception Unbound` (P3-W2) is the standard top-level message, shown without the extra detail it may print.

### A.2 Gaps and ambiguities in the problem statements, and how the video handles them
1. **"An ordering relation and a comparison relation"** (the `insert` part) means the same pair as `member`'s ordering and equality relations; the video says *ordering and equality relations* for both.
2. **The C version is defined elsewhere** in the original statement ("a generic binary search tree type in C" from earlier work). The video puts a minimal `void *` version on Problem 2's second card and says *a generic binary search tree in C*. The functions' bodies are in `check/c/mixup.c`.
3. **"Explain how they help ensure … that type errors do not arise at run-time"** is answered with the types ML actually infers. `member`'s is more general than "everything is `'a`", which a solver might not expect. The video shows the real type and explains why it's still safe.
4. **"Re-define operators so they can be passed as functions"**: `intLt`, `intEq`, `strLt`, `strEq`, introduced with `member` (P1-W2).
5. **Problem 4's `assignx` is given; `assigny` isn't.** The answer defines `assigny` the same way, and says so.
6. **Problem 4's note** (don't imitate with references or ML's own loops) is on Toolkit C as row 5.
7. **Problem 5's closing remarks** (who invented CPS, its use in compilers) are not a question. One sentence in P5-W2's VO covers the compiler point; the history isn't narrated.
8. **Problem 6's `print` must print "in sorted order"**. The in-order walk gives that; it's the first row of the test table.
9. **The source's optional seventh problem is not in this video.**

### A.3 Points to keep straight when building
- Show `member`'s type with `'a` and `'b` exactly as inferred; don't "tidy" it to `'a` only.
- The composed `whilestat` (P4-W2) must be shown *with* the red ✗. Its fix adds the parameter `x` at the end of both the head and the body.
- `isqrt`'s annotation stays in the code on screen; `gcd` has none.
- In the gcd trace, the states are `(30,18) (12,18) (12,6) (6,6)`; four passes.
- `fibcc 3` makes 5 calls; `fib 11` and `fibcc 11` make 287 each.
- P6-W3's string order (`Fig apple fig pear plum`) depends on character codes; don't alphabetise it by hand.
- The word *assignment* appears only in its logical sense (Problem 3) and in `assignx`/`assigny` (Problem 4).

---

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Narration spelling |
|---|---|
| `'a`, `'b` | "tick a", "tick b" (as in the series) |
| `fn x => …` | "a function of x that…" (never "fn") |
| `::` | "cons" |
| `printtree` | "print tree" |
| `intLt`, `intEq` | "int less-than", "int equals" |
| `strLt`, `strEq` | "string less-than", "string equals" |
| `Int.toString` | "Int dot toString" ("to string") |
| `andalso`, `orelse` | "and also", "or else" |
| `varsInExp` | "vars in exp" |
| `isTaut` | "is taut" |
| `Unbound` | "unbound" |
| `whilestat`, `repeatstat`, `ifstat` | "while stat", "repeat stat", "if stat" |
| `assignx`, `assigny` | "assign x", "assign y" |
| `seq` | "seq" (rhymes with "check"); in prose "sequence" |
| `gcd` | "G C D" (in prose "the gcd") |
| `isqrt` | "the integer square root" |
| `fact`, `facttr`, `factcc` | "fact", "fact T R", "fact C C" |
| `fib`, `fibcc` | "fib", "fib C C" |
| `k1`, `k2` | "k one", "k two" |
| `void *` | "void pointer" |
| `strcmp` | "string compare" |
| `BTREE`, `BTree` | "B TREE", "B tree": spell "Bee tree" if the voice reads "btree" |
| `ITEM` | "item" |
| `:>` | "colon greater-than" |
| `TextIO.print` | "Text I O dot print" |
| `initTree` | "init tree" |
| `IntTree`, `StringTree` | "int tree", "string tree" |
| `SML/NJ` | "S M L of New Jersey"; only on screen |

---

## Appendix C: Build plan
- **Kit:** a Remotion project at `products/pause-and-encode/video`, copied from Pause and Trace Part 3 (`series.tsx`: question card, countdown ring, question strip, answer box, takeaway banner, Toolkit card), with a new R8 SML prompt pane.
- **Values on screen:** export the checked values to `check/values.json` (a small addition to `answers.ml`'s output) at the storyboard stage, and read them in the scenes. No number is typed by hand that the check computes.
- **Pauses:** a `<gap 4>` after each of the 15 question cards' VO; check every countdown in the rendered MP4.
- **Voice:** Clyde; `eleven_multilingual_v2` for drafts, `eleven_v4` for the final. Budget for 12.3–14.3 characters a second.
- **Heavy effects:** the seven in the header table, each once; read each effect's `.d.ts` before use. `curves` and `linearGradient` haven't been used in a built video yet: test them first.
- **Order of work:** storyboard (re-time the cue words), then video; add the video to `viewer/catalog.py` and the video index when it ships.
