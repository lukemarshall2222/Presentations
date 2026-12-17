# Types You Declare *(working title)*
### What a WhyML module can declare, and the rules each kind brings: records with mutable fields, invariants and private status, algebraic types, ranges and floats with built-in bounds, and the kinds of function, from where each may be used

*An outline for Part 7 of the Why3 guide series, from `material/Why3-docs.pdf` (Why3 1.9.0), PDF pp. 80–87 (§6.5 up to §6.5.5, the declarations grammar to the end of function declarations; module cloning is Part 8). A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.*

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number. It names no person, publication or event, and never refers to another video. Anything leaned on from elsewhere (a goal, ghost code, `old`, a variant) is re-taught in one line.
- **The promise.** At the start, a map of everything a module can declare is shown with its cells dark. By the end every cell this video covers is lit, and the viewer knows each kind's rule. The thesis: each kind of declaration is a promise about where its values can come from and where its names can be used, and Why3 checks those promises.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S1-5, S4-4, S5-7), each with the 4-second countdown ring. During a countdown only the question shows and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented code is tagged *illustration*; code copied from the source is shown exactly.
- **Recurring elements:**
  - **The declaration honeycomb.** Hexagonal cells, one per declaration keyword, grouped by family in four colours: types (teal), logic (violet), programs (blue), modules (grey). It is laid out in S0-2 with every cell dark, and a cell lights as its kind is covered. It returns in S6-1 with every covered cell lit; the module cells (`use`, `clone`, `scope`, `import`) stay outlined.
  - **The three-floor building.** Programs on the ground floor, ghost code on a mezzanine, logic on the top floor. It carries S5-2 to S5-5 and flattens into the table in S5-6.
  - **The series status chip**: green ✓ *verifies*, red ✗ *fails* or *rejected*, amber ? *open goal*. It is used for verdicts and for declarations Why3 refuses.
  - The countdown ring.
- **Heavy effects, each used once and for one meaning:**
  - `cornerPin`: a private record's interface card pinned onto a later implementation's frame (S2-1).
  - `sphere`: a queue's contents wrapped into an opaque ball, with only its ghost sequence printed on the surface (S2-2).
  - `dropShadow`: a ghost constructor argument as a shadow that the compiled value doesn't have (S3-5).
  - `rings`: a random-access list's levels as concentric rings, each holding pairs of the level inside (S3-6).
  - `dotGrid`: the integers as a row of dots, with a range type's band lit (S4-1).
  - `liquidContours`: the real numbers as a flowing surface with the representable floats as fixed islands (S4-5).

  All six are in this series' allotment for Part 7. In the related outlines grepped (Appendix D), `sphere` appears once, in a different meaning (a grid of callers wrapping into a globe); nobody else uses it for an opaque value.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min. 7 sections, 34 beats, about 10,200 characters of narration at about 13.5 characters a second (≈ 12:35), plus three 4 s pauses and ≈ 0.6 s gaps (≈ 13:10 in all). Real eleven_v4 runs have come in 10–25 % under such estimates, so expect 11–13 min. |
| **Assumed audience** | A programmer who has seen a WhyML function with `requires` and `ensures` and watched a goal turn green, and knows the idea of a record and a tagged union from some language. No logic beyond "and, implies, for all, there exists"; no floating-point internals. |
| **Thesis** | What you declare decides where values can come from and where names can be used. A record can carry mutable fields, an invariant, or private status; an algebraic type lists its shapes; a range or float type brings its bounds with it; and each kind of function declaration says whether it runs, whether ghost code may call it, and whether a specification may mention it. Why3 checks each promise. |
| **One-line close** | "Every declaration is a promise about where things come from and where they may go, and Why3 holds you to it." |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Module**, **declaration**, **WhyML** (Why3's language for programs and their specifications).
- **Record**, **field**, **projection**, **mutable field**, **`writes` clause**.
- **Type invariant**, **witness**, **private type**, **abstract type**, **ghost field**, **injectivity**.
- **Algebraic data type**, **constructor**, **sum**, **product**, **polymorphic**, **mutually recursive**, **non-uniform**, **tuple**.
- **Range type**, **cast**, **float type**, **exponent bits**, **significand bits**, **hidden bit**, **NaN**.
- **Ghost code** (code that exists only for the proof and is never compiled), **lemma function**, **partial**, **variant**.

### Notation on screen
- WhyML code in JetBrains Mono, at most 12 lines at a time, in the series' dark board.
- `->`, `/\`, `<-` stay as written inside code. Prose and labels use ≤ ≥ ≠ and ⇒. Fractions are written 1/2, never with a single fraction glyph.
- Generated names keep their tick: `t'vc`, `r'eq`, `r'inj`, `r'int`, `f'real`. They are spoken without it: "t-v-c", "r-eq", "r-inj", "r-int", "f-real".
- The three floors use fixed colours from S5-2 on: programs blue, ghost pale lilac, logic violet.
- "Why3" is always written Why3. WhyML is spoken "Why M L".

### Toy data (from `check/`)
- **The invariant record** (source): `type t = { mutable a: int; b: bool } invariant { b = true -> a >= 0 }`. `part7-invariant.py` replays every function on all states with a ∈ −5..7, b ∈ {false, true} that satisfy the invariant: `f` verifies, `f1` fails (at the call, from a = 0, b = true), `f2` fails (at the predicate, from a = 0, b = true), the second `f2` verifies. Witness `{ a = 42; b = true }` satisfies the invariant; `{ a = -1; b = true }` would not.
- **Pause functions** (*illustration*): `g` = `x.a <- x.a - 1; assert { x.a + 1 = old x.a }; x.a <- 0` ✓; `h` = `x.a <- x.a - 1; f x` ✗; `k` = `x.a <- x.a + 1` ✓.
- **A digit** (*illustration*): `type digit = <range 0 9>`: `(7:digit)` accepted, `(10:digit)` and `(-1:digit)` refused.
- **A 32-bit float** (*illustration*): `type f = <float 8 24>`: `(0.5:f)` and `(3.0:f)` accepted, `(0.1:f)` refused; largest finite value ≈ 3.4028 × 10³⁸; 1 + 8 + 23 = 32 stored bits.
- **The chandelier** (*illustration*): a tree of 4 nodes, root 1 with children 2 and 3, and 4 under 2; `size_tree` gives 4.
- **The random-access list** (*illustration*): five elements stored as `One`, `Zero`, `One`, which is five in binary, least significant digit first.

---

## 1. Opening (2 beats, ≈ 0:55)

### S0-1 A file is a list of modules *(≈ 25 s)*
**VO:** "A WhyML file is a list of modules, and a module is a list of declarations, each starting with a keyword. Type, constant, function, predicate, axiom, lemma, goal. Let, val, exception. Use, clone, scope. Each keyword makes a different promise, and Why3 holds you to it."

*Animation, slide S0-1.* A short module (*illustration*) is shown in full: `module Shop`, a type, a function, a lemma, a `let`, `end`. On "each starting with a keyword", the code dims and the first word of every declaration **lifts out into the left margin**, stacking into a vertical **keyword spine**. A thin line ties each keyword back to the rest of its line. As the VO lists the keywords, the spine grows with ghost entries for kinds the module doesn't use, each fading in at its own height: `constant`, `predicate`, `axiom`, `goal`, `val`, `exception`, `use`, `clone`, `scope`. End state: the spine of keywords beside the dimmed module.

### S0-2 The map *(≈ 30 s)*
**VO:** "This is the whole map. One family declares types, and a type can be an alias, a record, a tagged union, or a range or float with bounds built in. One family declares logic: functions, predicates, axioms, inductive definitions. One family declares programs. One brings in other modules, which we'll leave aside. We'll light the rest, one cell at a time."

*Animation, slide S0-2.* The spine's keywords drop one by one into a **honeycomb** of dark hexagonal cells and settle into four coloured clusters: types (teal: `type` with six sub-cells *abstract*, *alias*, *record*, *algebraic*, *range*, *float*), logic (violet: `constant`, `function`, `predicate`, `inductive`, `coinductive`, `axiom`, `lemma`, `goal`), programs (blue: `let`, `let rec`, `val`, `exception`, plus small modifier cells `ghost`, `partial`), modules (grey: `use`, `clone`, `scope`, `import`). On "leave aside", the grey cluster turns to outline only. Every other cell stays dark, with a faint inner edge. End state: the dark honeycomb, which shrinks into the top-right corner as a progress map for the rest of the video.

---

## 2. Records (6 beats, ≈ 3:35)

### S1-1 Fields are functions *(≈ 30 s)*
**VO:** "A record type has named, typed fields. You build one with braces, giving every field a value, and read a field with a dot. A record works in programs and in logic alike. Each field is also a function from the record to its value, called a projection, so x dot a can be written a x."

*Animation, slide S1-1.* The **record** cell in the corner honeycomb lights. Main board: `type t = { a: int; b: bool }`, then `{ a = 42; b = true }` builds a small two-slot card with the values in its slots. `x.a` types below. On "a projection", the expression rearranges itself. The dot **falls out** of `x.a`, leaving a gap; the `a` steps forward past the `x` and the gap closes to a space, giving `a x`. Beside it, the type `a : t -> int` writes in. End state: `x.a` and `a x` side by side with an equals sign between them, the card above.

### S1-2 Mutable fields *(≈ 25 s)*
**VO:** "A field marked mutable can be changed in place, with a left arrow. A function that changes one says so in a writes clause. That's how Why3 knows which parts of memory a call can touch, and which stay as they were."

*Animation, slide S1-2.* The card from S1-1 becomes a steel plate with two slots. Field `b` is held by four **flush bolts**; field `a` by a single **thumbscrew**. The declaration above changes to `type t = { mutable a: int; b: bool }`, and the word `mutable` lines up with the thumbscrew. On "a left arrow", `x.a <- 42` types and the thumbscrew turns. The slot slides out, swaps 42 in, and slides back. The bolts on `b` don't move. On "writes clause", `writes { x.a }` appears under a function header (*illustration*) with a hairline to the thumbscrew. End state: the plate, one screw, four bolts.

### S1-3 An invariant needs a witness *(≈ 45 s)*
**VO:** "A record can carry an invariant: here, if b is true then a is at least zero. In logic the invariant always holds, so you can no longer build such a record with braces. Instead Why3 asks a question first. Does any record satisfy the invariant at all? That's a goal called t-v-c: there exist an a and a b making the invariant true. You can answer it yourself with by, giving one example: a is forty-two, b is true. The example is really just the field values, in their declared order."

*Animation, slide S1-3.* The declaration grows `invariant { b = true -> a >= 0 }`. On "can no longer build", a brace pair `{ … }` tries to snap onto a logic formula and **bounces off**, with a red ✗ chip. On "does any record satisfy", a cloth-bound **guestbook** opens on a lectern with every line empty, headed *t'vc: exists a:int, b:bool. b = true -> a >= 0* and an amber ? chip. On "by", a pen writes the first entry: *a = 42, b = true*, and a tick lands in the margin; the chip turns green ✓ and the `by { a = 42; b = true }` line slides under the declaration. On "field values, in their declared order", the entry's two values detach and line up as a pair `(42, true)`, labelled *a, then b*. A crossed-out draft entry *(−1, true)* sits faint below it, labelled *breaks it*. End state: the declaration with its `by` line, the guestbook open at one entry.

### S1-4 Broken in the middle, restored by the end *(≈ 60 s)*
**VO:** "In programs the rule is looser. The invariant is assumed when a function starts and must hold again when it returns. In between it may break. This f lowers a, which can make it negative, then sets it to zero. It verifies. But f1 calls f while a may still be negative, and a call needs the invariant, so f1 fails. The second f2 hands x to a logic predicate in the middle, and that needs it too, so it fails. Just reading a field needs nothing. The second version of f2 only compares a with its old value, the value it had when the function started, and verifies."

*Animation, slide S1-4.* The record is drawn as a small **tent**: its two guy ropes are the fields, pegged into ground labelled *invariant holds*. Four code lines are stacked to the right, from the source: `f`, `f1`, `predicate p (x: t) = x.b` with `f2`, and the second `f2`, tagged *a second version*. As each one is spoken, the tent acts it out:
- `f`: on `x.a <- x.a - 1` the `a` rope loosens and the tent sags; on `x.a <- 0` the rope is re-staked. A green ✓ at the exit flap.
- `f1`: the rope loosens, then on `f x` a hand reaches in to borrow the sagging tent. A red ✗ at the hand.
- `f2`: the rope loosens, then on `assert { p x }` a camera flashes at the whole sagging tent for the logic predicate. A red ✗ at the camera.
- the second `f2`: the rope loosens, and on `x.a < old x.a` a luggage scale hooks onto that one rope only and reads it, beside a faded copy of its starting reading (the `old` value). A green ✓.

End state: four lines with chips ✓ ✗ ✗ ✓, the tent re-pitched.

### S1-5 Pause: three more functions *(question + 4 s countdown, ≈ 20 s)*
**VO:** "Your turn. Same record, same invariant. g lowers a, checks that a plus one equals its old value, then sets a to zero. h lowers a, then calls f. k only raises a by one. Which of them verify? Pause the video and try it."

*Animation, slide S1-5.* The declaration with its invariant at the top. Below it, three lines (*illustration*) with empty chip slots:
```
let g (x: t) = x.a <- x.a - 1; assert { x.a + 1 = old x.a }; x.a <- 0
let h (x: t) = x.a <- x.a - 1; f x
let k (x: t) = x.a <- x.a + 1
```
Countdown ring. Nothing moves.

### S1-6 Answer *(≈ 35 s)*
**VO:** "g verifies: its assertion only reads fields, and a is zero again before it returns. h fails: it calls f while a may be negative, so the call's requirement isn't met. Starting from a equal to zero with b true is enough to show it. k verifies: if a was at least zero, it still is."

*Animation, slide S1-6.* Each line grows a running **heart-monitor trace** to its right: the value of `a` over the function's steps, starting from a = 0, b = true, with a red **floor line** at zero labelled *invariant needs a ≥ 0*. `g`'s trace dips below the floor at step one, stays there through the assertion (the trace pulses but no alarm: *fields only*), and climbs back to zero before the exit marker: green ✓. `h`'s trace dips below the floor and hits the call marker `f x` while still under it. The monitor beeps and the trace turns red: red ✗, with the state *a = −1, b = true* printed. `k`'s trace only rises: green ✓. End state: three traces, three chips, from `check/part7-invariant.py`.

---

## 3. Private and abstract records (3 beats, ≈ 1:55)

### S2-1 Private: an interface, not a value *(≈ 45 s)*
**VO:** "A record declared private can't be built at all, in logic or in programs, and its mutable fields can't be assigned. So a create function with braces is rejected. What's the use? Interfaces. You declare functions that return or change such records, each with a contract, and leave the type for later. Another module can then supply a real record and real bodies, and must meet those contracts."

*Animation, slide S2-1.* The **record** cell gets a small padlock badge. `type t = private { mutable a: int; b: bool }` on the board. `let create () = { a = 42; b = true }` types beneath it and is stamped with a red ✗ chip, *cannot build*. Then the two source declarations write in:
```
val create (n: int) : t
  ensures { result.a = n }
val incr (x: t) : unit
  writes  { x.a }
  ensures { x.a = old x.a + 1 }
```
On "leave the type for later", the block becomes a printed **interface card**. On "another module", a second panel slides in on the right: an empty implementation frame (*illustration*) with a non-private `type t = { mutable a: int; b: bool }` header and two body slots. With `cornerPin`, the interface card's four corners lift and pin one by one onto the frame's four corners; the card stretches in perspective to fit exactly. Its two contracts sit over the two body slots, as requirements. End state: the card pinned onto the frame.

### S2-2 Ghost fields model the contents *(≈ 40 s)*
**VO:** "Private types usually go with ghost fields: fields that exist only for the proof. A queue of integers can be described by one ghost field, the sequence of what's inside, and nothing else. You can add invariants too, such as the sequence staying sorted for a priority queue. When every field is ghost, the word abstract says the same thing more briefly."

*Animation, slide S2-2.* A row of numbered tokens (*illustration*: 3, 7, 7, 12) sits in a queue lane. On "ghost field", with `sphere`, the row wraps onto an opaque matte ball that turns slowly. The tokens are gone from view; only their sequence is printed around the equator, `s = [3; 7; 7; 12]`, in pale lilac (ghost). `type queue = private { mutable ghost s: seq int }` writes beneath. On "sorted", the equator's numbers glow in ascending steps and a small `invariant` tag (*illustration*) clips on. On "abstract", the declaration's `private … ghost` fold away and `type queue = abstract { mutable s: seq int }` takes its place, with an equals sign between the two forms. End state: the ball, the two equal declarations.

### S2-3 Recursive records, and equal fields mean equal records *(≈ 35 s)*
**VO:** "A record can mention its own type, as in a list node with an optional next. But a recursive record can't have an invariant, mutable fields, or private status. And when two records agree on every field, they are the same record. For a record with an invariant, Why3 states that with a predicate, r-eq, and an axiom, r-inj. To use it, add by r-eq a b, or assert it."

*Animation, slide S2-3.* `type t = { a: int; next: option t }` on the left; beside it, three crossed-out tags, *invariant*, *mutable*, *private*, each with a red ✗ chip. On "same record", two records slide in on a checkout belt (*illustration*: `{ a = 5; b = true }` twice). Each field prints as a **barcode stripe**, and a scanner beam passes over both. The barcodes match stripe for stripe, the beam turns green, and the two records slide into one. The source lines write in: `predicate r'eq (a b : r) = a.f = b.f /\ ...` and `axiom r'inj: forall a b : r. r'eq a b -> a = b`, with the note *generated for non-private records with an invariant*. On "add by", `by r'eq a b` and `assert { r'eq a b }` appear as two hints. End state: the merged record, the two lines, the two hints.

---

## 4. Algebraic types (7 beats, ≈ 3:20)

### S3-1 Sum and product *(≈ 30 s)*
**VO:** "An algebraic type lists the shapes a value can take. Type maybe is either No or Yes with an integer. No takes no argument, so it's a constant. Yes builds values like Yes forty-two. Choosing between shapes is the sum. The arguments a shape carries are the product."

*Animation, slide S3-1.* The **algebraic** cell lights. `type maybe = No | Yes int`. Below it, a small form: two **radio buttons**, *No* and *Yes*. On "No takes no argument", *No* is selected and the form is complete: nothing more to fill in. On "Yes forty-two", *Yes* is selected and a single **text field** labelled *int* slides out under it, typing 42. Labels write in: *sum = which button*, *product = the fields under it*. End state: the form showing *Yes* with 42.

### S3-2 Polymorphic and recursive *(≈ 30 s)*
**VO:** "Types can take type parameters. Option of a is None or Some a, and it is already in the standard library. A type can also be recursive: a list of a is Nil, or Cons of an element and another list. That's in the standard library too."

*Animation, slide S3-2.* `type option 'a = None | Some 'a` above an open **lunchbox** with `'a` printed on its lid: on "None" it is empty, on "Some" a small block marked *int* drops in, then a block marked *bool* replaces it (the same box takes any type). On "recursive", `type list 'a = Nil | Cons 'a (list 'a)` writes in, and a **kite tail** unrolls from the left. Each paper bow is a `Cons` holding one block, tied to the rest of the tail. The tail ends in a bare knot labelled `Nil`. Library tags `option.Option` and `list.List` clip on. End state: the lunchbox and a three-bow kite tail.

### S3-3 Mutual recursion *(≈ 30 s)*
**VO:** "Two types can be defined together, each mentioning the other. A tree is a node holding an element and a forest. A forest is empty, or a tree followed by another forest. Neither makes sense alone, so they're declared in one step, joined by with."

*Animation, slide S3-3.* The source lines: `type tree = Node elt forest` / `with forest = Empty | Cons tree forest`, with a small note *elt: some element type, declared elsewhere*. A **chandelier** hangs from the top of the board (*illustration*, 4 nodes). Each `Node` is a glass drop (tree), and each brass arm holding further drops is a forest; an arm's bare end is `Empty`. On "each mentioning the other", the colours alternate down from the ceiling: glass drop, brass arm, glass drop. On "joined by with", both lines of code swing on the same ceiling hook as the chandelier. End state: the chandelier in two materials beside the two lines.

### S3-4 A field shared by every shape *(≈ 25 s)*
**VO:** "When every constructor has a field of the same type in the same role, you can name it, and the name becomes a projection. Here both shapes carry a size, so you get a function size from t to integers."

*Animation, slide S3-4.* The source type:
```
type t =
  | MayBe (size: int) (option int)
  | Many  (size: int) (list int)
```
is laid out as a **spreadsheet**: one row per constructor, columns *constructor*, *size*, *other*. On "you can name it", the *size* column header highlights and the whole column **lifts out** of the sheet as a separate strip, which folds into a function signature `size : t -> int`. End state: the sheet with a gap where the column was, and the signature.

### S3-5 Ghost constructor arguments *(≈ 20 s)*
**VO:** "A constructor argument can be ghost. Here Yes carries a ghost integer: the proof can use it, but the compiled program never stores it."

*Animation, slide S3-5.* `type answer = | Yes (ghost int) | No`. A token `Yes` with an integer behind it stands on a lit floor. With `dropShadow`, the integer is drawn only as the token's soft **shadow** on the floor, labelled *ghost: visible to the proof*. On "compiled program", the light swings to a flat overhead lamp marked *extracted code*: the shadow disappears and only `Yes` remains. End state: the token without its shadow, the line above.

### S3-6 Non-uniform types *(≈ 35 s)*
**VO:** "A type's recursive use can even change its parameter. In this random-access list, each level holds pairs of the level before. An element, then pairs, then pairs of pairs. Five elements are stored as One, Zero, One: five in binary. Functions on it call themselves at a different type, and Why3 supports that, in logic and in programs."

*Animation, slide S3-6.* The source type:
```
type ral 'a =
  | Empty
  | Zero    (ral ('a, 'a))
  | One  'a (ral ('a, 'a))
```
With `rings`, three concentric **rings** open around a centre point: the inner ring holds single elements, the middle ring holds pairs, the outer ring holds pairs of pairs. On "five elements" (*illustration*), five beads drop in. One bead settles on the inner ring (*One*), the middle ring stays empty (*Zero*), and four beads lock into a pair of pairs on the outer ring (*One*). The digits **1 0 1** light under the three rings, read outward, and the label *least significant first: five*. End state: the rings with beads, the digits.

### S3-7 Tuples and records are single shapes *(≈ 30 s)*
**VO:** "A tuple is an algebraic type with a single constructor, generated on the fly; you write its type with parentheses and commas. A record is also a single-constructor type. Only records, though, can have mutable fields, an invariant, or private status."

*Animation, slide S3-7.* A transparent **template sheet** labelled *one constructor* slides over two shapes. Under it, `(int, bool)` fits exactly. Then `{ a: int; b: bool }` fits too, but three **tabs** stick out from under the sheet's edge, labelled *mutable*, *invariant*, *private*. The tuple has no tabs. End state: the template over the record, three tabs showing.

---

## 5. Numbers with built-in bounds (6 beats, ≈ 3:20)

### S4-1 Range types *(≈ 35 s)*
**VO:** "A range type is a type of integers between two bounds. Digit, a range from zero to nine, is one example. To declare one, the integer theory must be imported. You get values by casting an integer literal, and Why3 checks the literal is in range while it type-checks, before any proof."

*Animation, slide S4-1.* The **range** cell lights. `use int.Int` above `type digit = <range 0 9>` (*illustration*). With `dotGrid`, the integers appear as a long row of evenly spaced dots, from −3 to 12, and the band of dots 0 to 9 brightens to teal. On "casting", `(7:digit)` drops onto dot 7, which glows: green ✓ *accepted*. `(10:digit)` drops onto dot 10, outside the band, and bounces: red ✗ *refused at typing*. `(-1:digit)` bounces the same way. End state: the dot row, the lit band, three verdicts.

### S4-2 What a range type brings *(≈ 40 s)*
**VO:** "Declaring a range brings generated names. r-int turns a value into its integer, and two constants give the bounds. r-eq and r-inj make r-int one-to-one. Unless you ask to keep literals, a later step adds an axiom saying every value lies between the bounds, and turns each cast into a constant with an axiom for its value. The standard library's bit-vector types are built this way."

*Animation, slide S4-2.* A **flat-pack box** labelled `type r = <range a b>` opens and its parts slide out onto the board, each on its own labelled card like a furniture parts list: `function r'int r : int`, `constant r'maxInt : int`, `constant r'minInt : int`, `predicate r'eq (x y : r) = (r'int x = r'int y)`, `axiom r'inj: forall x y : r. r'eq x y -> x = y`. On "unless you ask to keep literals", a small tag `meta keep:literal` hangs on the box. On "a later step", a second bag of parts marked `eliminate_literal` opens: `axiom r'axiom : forall i:r. r'minInt <= r'int i <= r'maxInt`, then the cast `(42:r)` turns into `constant rliteral7 : r` and `axiom rliteral7_axiom : r'int rliteral7 = 42`. On "bit-vector", four stickers: `bv.BV8`, `bv.BV16`, `bv.BV32`, `bv.BV64`. End state: the parts laid out by group.

### S4-3 Float types *(≈ 40 s)*
**VO:** "A float type follows the IEEE floating-point standard. You give two numbers: bits for the exponent, and bits for the significand, counting the hidden bit that's never stored. Eight and twenty-four give the usual 32-bit float. The real-number theory must be imported. Casting a real literal works only if the literal is exactly representable. Why3 won't round it for you; it refuses the cast."

*Animation, slide S4-3.* The **float** cell lights. `use real.Real` above `type f = <float 8 24>` (*illustration*). A strip of 32 empty bit cells fills from the left: 1 cell in grey (*sign*), 8 cells in teal (*eb = 8, exponent*), 23 cells in violet (*significand*). On "hidden bit", a 24th violet cell appears **outside** the strip, at its left edge, drawn dashed: *counted in sb, never stored*. The sum 1 + 8 + 23 = 32 writes under the strip. On "won't round it", a literal `0.1` approaches the strip, and a small rounding arrow tries to nudge it and is struck through. End state: the 32-cell strip with its dashed hidden cell.

### S4-4 Pause: which casts are accepted? *(question + 4 s countdown, ≈ 15 s)*
**VO:** "Your turn. In this 32-bit format, which casts does Why3 accept: point five, point one, or three? Pause the video and try it."

*Animation, slide S4-4.* `type f = <float 8 24>` at the top. Three cast cards with empty chip slots: `(0.5:f)`, `(0.1:f)`, `(3.0:f)`. Countdown ring. Nothing moves.

### S4-5 Answer: point one falls between *(≈ 35 s)*
**VO:** "Point five is one half, a power of two: accepted. Three is one-and-a-half times two: accepted. Point one is not. In binary it repeats forever, like a third in decimal, so it falls between two representable values. Why3 refuses the cast."

*Animation, slide S4-5.* With `liquidContours`, the real line becomes a slowly flowing **liquid surface** across the board. Representable floats near 0–3 stand out of it as small fixed **islands** that don't move with the flow. `0.5` drops onto an island: green ✓, label *1/2 = 2⁻¹*. `3.0` drops onto an island: green ✓, label *3/2 × 2¹*. `0.1` drops between two islands, sinks into the flow, and its card turns red ✗, label *0.000110011… repeats*. The cards and chips match `check/part7-numbers.py`. End state: the surface, the two islands occupied, the ripple where 0.1 sank.

### S4-6 Infinities, NaN, and what a float type brings *(≈ 45 s)*
**VO:** "A float format also holds infinities, and NaN, short for not a number, the result of something like zero divided by zero. Declaring a float type brings f-is-finite, which rules those out; f-real, the value as a real number, which says nothing about non-finite values; and the two bit counts as constants. Unless literals are kept, a later step adds an axiom that every finite value lies within the largest finite float, and turns each cast into a constant with an axiom for its value. The standard 32- and 64-bit types are built this way."

*Animation, slide S4-6.* A horizontal **number bar** for the finite floats, labelled −max to +max (*max ≈ 3.4028 × 10³⁸ for 8 and 24*), with two capped ends marked −∞ and +∞. On "NaN", a single tile `0/0 → NaN` falls beside the bar, not on it, and stays there. The generated lines write in: `predicate f'isFinite f` (a bracket spans the bar only), `function f'real f : real` (an arrow from the bar down to the real line; a dashed arrow from the caps and NaN to a `?`), `constant f'eb : int`, `constant f'sb : int`. On "a later step", `axiom f'axiom : forall x:f. f'isFinite x -> -. max_real <=. f'real x <=. max_real`, then `constant fliteral42 : f` and `axiom fliteral42_axiom : f'real fliteral42 = 0.5 /\ f'isFinite fliteral42`. Stickers: `ieee_float.Float32`, `ieee_float.Float64`. End state: the bar, the NaN tile, the five generated lines.

---

## 6. Function declarations (9 beats, ≈ 4:25)

### S5-1 let and val *(≈ 30 s)*
**VO:** "Now functions. A let gives a function its prototype, its contract, and its body. A val gives only the prototype and the contract: the caller is told what it promises, and nothing about how. A val with just a type declares a global variable."

*Animation, slide S5-1.* The **let** and **val** cells light. Two building plots side by side. The `let` plot (*illustration*, `let incr (x: ref int) ensures { !x = old !x + 1 } = x := !x + 1`) has a finished little house: foundation labelled *prototype*, walls labelled *contract*, rooms labelled *body*. The `val` plot has only a **builder's string line** on stakes marking the house's outline, with the same foundation and contract labels and no walls or rooms. A sign on its stakes reads *what it promises*. On "global variable", a third, tiny plot holds just a sign post: `val counter : ref int` (*illustration*). End state: the house, the string outline, the post.

### S5-2 Pure functions that specifications can use *(≈ 30 s)*
**VO:** "Let function and let predicate define pure program functions, with no side effects. Because they are pure, specifications can mention them too. Val function and val predicate declare the same, without a body. These are usable everywhere: in programs, in ghost code, and in logic."

*Animation, slide S5-2.* The **three-floor building** appears in section: ground floor *programs* (blue), mezzanine *ghost code* (lilac), top floor *logic* (violet). A central **stairwell** runs through all three. `let function` and `let predicate` cards (with `val function`, `val predicate` as outlined twins) step into the stairwell, and on "everywhere" a **door** opens onto each floor in turn, with light spilling out. End state: the building with three open doors on the stairwell.

### S5-3 Logic symbols in ghost code *(≈ 25 s)*
**VO:** "A plain function or predicate is a logic symbol. Specifications use it, and so can ghost code, which treats it as a program function. Ordinary program code can't call it."

*Animation, slide S5-3.* The **function** and **predicate** cells in the logic cluster light. In the building, a `function` card stands on the top floor. A narrow **spiral stair** winds down from it to the mezzanine and stops there; the mezzanine door opens. Where the stair would continue to the ground floor, the floor is solid and a small red ✗ chip sits on it. End state: the card on the top floor, the spiral stair ending at the mezzanine.

### S5-4 Lemma functions *(≈ 40 s)*
**VO:** "A let lemma is a function that is never meant to run. Its contract becomes a lemma: for all arguments, the precondition implies the postcondition. If it returns a result, the lemma says such a result exists. Once proved, the lemma joins the facts provers can use. Lemma functions are mostly how you prove things by induction inside Why3, with a recursive body as the proof."

*Animation, slide S5-4.* The **lemma** cell lights. On the mezzanine, a `let lemma` card (*illustration*: `let rec lemma sum_nonneg (n: int) requires { n >= 0 } ensures { sum n >= 0 } variant { n } = if n > 0 then sum_nonneg (n - 1)`). On "never meant to run", the card's body folds into a paper **sky lantern** frame, and the contract lights inside it as its flame: *forall n. n >= 0 -> sum n >= 0*. The lantern lifts up through the ceiling to the logic floor, where it settles on a shelf labelled *facts provers can use*. On "a result", a second, smaller lantern reads *forall n. pre -> exists r. post*. On "induction", the recursive call in the body traces a loop arrow labelled *variant n: the induction*. End state: the lanterns on the logic shelf, the body on the mezzanine.

### S5-5 ghost and partial *(≈ 35 s)*
**VO:** "Two markers change where a program function may go. Ghost means it exists only for the proof. It can be called from ghost code and is never compiled. Partial means running it can have effects its contract doesn't describe. Ghost code must leave no trace, so a partial function can't be called there, only from ordinary programs."

*Animation, slide S5-5.* The **ghost** and **partial** modifier cells light. On the mezzanine, a `let ghost` card sits behind a velvet **rope barrier**; on "never compiled", a compiler conveyor on the ground floor passes underneath and the card stays behind the rope. On the ground floor, a `let partial` card has a slowly **dripping tap**: drops land on the floor, labelled *effects the contract doesn't mention*. On "can't be called there", the mezzanine's floor plate slides shut over it, keeping the drips out. End state: the rope on the mezzanine, the dripping card on the ground floor.

### S5-6 The table *(≈ 35 s)*
**VO:** "Put it all together. A pure let: programs and ghost code. A let with real effects, or a partial one: programs only. A plain function: ghost code and logic. Let function: all three. A let ghost or a lemma: ghost code only. And a let ghost function: ghost code and logic."

*Animation, slide S5-6.* The building **flattens**: its three floors rotate down into three columns, *programs*, *ghost code*, *logic*. Each card slides into a row as it is named, leaving ✓ marks in the columns of the floors it could reach:

| Declaration | programs | ghost code | logic |
|---|---|---|---|
| `let` (pure) | ✓ | ✓ | |
| `let` (with non-ghost effects) | ✓ | | |
| `let partial` | ✓ | | |
| `function` | | ✓ | ✓ |
| `let function` | ✓ | ✓ | ✓ |
| `let ghost` / `let lemma` | | ✓ | |
| `let ghost function` | | ✓ | ✓ |

End state: the full table.

### S5-7 Pause: where may it go? *(question + 4 s countdown, ≈ 15 s)*
**VO:** "Your turn. Where can a plain function be used, and where can a let partial? Pause the video and try it."

*Animation, slide S5-7.* Two cards, `function` and `let partial`, above three empty columns, *programs*, *ghost code*, *logic*. The table is hidden. Countdown ring. Nothing moves.

### S5-8 Answer, and the combinations that never appear *(≈ 40 s)*
**VO:** "A plain function: ghost code and logic, not ordinary programs. A let partial: ordinary programs only. Notice two combinations never appear. Nothing is usable in logic alone, because anything usable in logic can be called from ghost code. For the same reason, nothing is usable in programs and logic but not in ghost code."

*Animation, slide S5-8.* The two cards fill their columns: `function` ✓ in *ghost code* and *logic*; `let partial` ✓ in *programs*. Green ✓ chips. Then a wire **cube** with axes *programs*, *ghost*, *logic* turns into view, and its eight corners are the eight yes/no combinations. The five combinations the table uses light up (green). Two corners stay dark with a red ✗ each: *logic only* and *programs + logic, no ghost*. A rule hangs on an arrow along the logic edge: *logic ⇒ ghost*. The eighth corner, *nowhere*, is greyed as useless. The numbers match `check/part7-types.py`. End state: the cube, five lit corners, two crossed.

### S5-9 Recursion needs let rec *(≈ 45 s)*
**VO:** "Finally, a recursive program function must be declared with let rec, and functions that call each other are joined with with. To count the nodes of a tree, size-tree adds one to the size of its forest, and size-forest adds up its trees. Each has a variant, a value that must shrink at every call: here, the tree or forest itself. Every call is on a smaller piece, so the counting stops. On our chandelier, it gives four."

*Animation, slide S5-9.* The **let rec** cell lights. The source code, exact:
```
let rec size_tree (t: tree) : int =
  variant { t }
  match t with
  | Node _ f -> 1 + size_forest f
  end
with size_forest (f: forest) : int =
  variant { f }
  match f with
  | Empty    -> 0
  | Cons t f -> size_tree t + size_forest f
  end
```
The chandelier from S3-3 returns beside it. Each call draws a soft glow around the part it is given, starting with the whole tree. Each next glow sits strictly **inside** the previous one, labelled *variant: smaller*. As each `Node` is reached, its glass drop lights and shows a counter number: 1, 2, 3, 4. The final `4` lifts to the top with a green ✓. End state: the numbered chandelier, the code, the total 4.

---

## 7. Close (1 beat, ≈ 0:30)

### S6-1 Every cell lit *(≈ 30 s)*
**VO:** "Records that can change, keep an invariant, or stay private. Types built from shapes. Numbers that carry their bounds. Functions that say where they run, where ghost code can call them, and whether logic can mention them. Every declaration is a promise about where things come from and where they may go, and Why3 holds you to it."

*Animation, slide S6-1.* The honeycomb returns to full size. As each phrase is said, its cluster's cells pulse once in turn: the record cells, the algebraic cells, range and float, then the program cells with ghost and partial. Every covered cell is now lit. The four module cells (`use`, `clone`, `scope`, `import`) remain as outlines, and the cells covered only by name (`inductive`, `coinductive`, `axiom`, `goal`, `constant`, `exception`) are lit at half strength. End state: the lit honeycomb with the closing line under it.

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part7/video/src`: `script.mjs` (title *Types You Declare*, slug `why3-guide-part7`, 7 chapters) with the narration in `script/p1.mjs` (chapters 0–3) and `script/p2.mjs` (chapters 4–6); `model.ts` (the numbers, verdicts and table shown on screen; only the table's five patterns and its logic ⇒ ghost rule are asserted at load, the rest are constants copied from the checks); `scenes/_shared.tsx` (honeycomb, corner progress map, chandelier, building, helpers), `scenes/a.tsx` (S0001–S0106), `b.tsx` (S0201–S0203), `c.tsx` (S0301–S0307), `d.tsx` (S0401–S0406), `e.tsx` (S0501–S0601), `scenes/index.ts`, `scenes/thumb.tsx` (the lit honeycomb under the title). `tools/meta.mjs` has the spoken-to-written caption forms. Storyboard page: `part7/storyboard/index.html`, with its stills in `part7/storyboard/stills/`.
- **Size.** 34 scenes, one per beat; 193 stills, one per cue plus each scene's end. The narration estimate is 13:46 including the three 4 s pauses, and the timeline with gaps and chapter bumpers is **14:19** (from the text at 13.5 characters a second, no audio). The outline's 13:10 did not count punctuation pauses or bumpers.
- **Checks.** The three `check/part7-*.py` scripts were re-run and pass (15, 15 and 2,138 checks). One pair of numbers is new: S0405's close-up shows the two 32-bit floats either side of 0.1 (0.099999994… and 0.100000001…). They were computed once with `struct` and `fractions`, not by a script in `check/`.
- **Narration changes** (everything else is the outline's VO with cue marks):
  - S1-4 said "The second f2 hands x to a logic predicate", but that is the first `f2`. It now says "Then f2 hands x …" and "A second version of f2 only compares …".
  - The three pause beats drop "Pause the video and try it", so the gap follows the question directly; the ring carries "pause and try".
  - Spoken forms: "I triple E" for IEEE, "size tree" and "size forest" for the two functions, and the tick names (t-v-c, r-eq and so on). All are mapped back for captions.
- **Deviations from the animation blocks:**
  - S0-1: the illustrated module also holds `use int.Int`, so `use` lifts out as a real keyword, not a ghost entry. The spine follows the order of the narration.
  - S0-2 onward: the corner map has no labels, because they would be too small to read. `type` lights with `record`, and `abstract` lights in S2-2.
  - S1-2: field `a` starts at 0, so that `x.a <- 42` visibly changes it; the function carrying `writes { x.a }` is a small invented `set`.
  - S1-4: the code lines sit under the tent, not to its right, because the longest one needs the width. The scale reads −1 against an old value of 0.
  - S2-1: the corners land in quick succession from one start, so the card shears in flight and is flat and readable when it lands.
  - S2-2: the two forms of the queue type sit side by side with an equals sign; the first dims and doesn't fold away.
  - S3-5: the ghost integer is 42, so its shadow reads as a number.
  - S4-3: the dashed hidden bit stands above the strip at the left edge of the *significand*, where that bit belongs, not at the left edge of the whole strip.
  - S4-5: the islands are drawn every quarter and tagged *not to scale*, since real 32-bit floats are far denser; the close-up shows the true neighbours of 0.1.
  - S5-1: *contract* labels the roof, *body* the rooms. The `val incr` card is invented, to match the `let`.
  - S5-2 to S5-5: the straight stairwell appears only in S5-2, so S5-3's spiral stair is the only way down from the logic floor.
  - S5-8: the cube's corners are labelled P, G and L in combination, with a legend.
  - S5-9: the glows follow one branch down to its `Empty`; the counters then appear in call order (root, first child, its child, second child).
  - S6-1: `alias` joins the half-lit cells, because it is only named.
- **Effects** (each once, with the outline's meaning): `cornerPin` S2-1, `sphere` S2-2, `dropShadow` S3-5, `rings` S3-6, `dotGrid` S4-1, `liquidContours` S4-5. No swaps.
- **`series.tsx`:** `Code` scales its provenance tag with the code (0.72 ×), which falls below the 24 px minimum for code under 34 px. A wrapper in `scenes/_shared.tsx` pins the tag to 24 px; the shared file is unchanged.

---

**Video (2026-12-16).** `out/why3-guide-part7.mp4`, 13:10, 1920×1080 at 30 fps, 7 chapters, 34 scenes. It was voiced by Clyde on eleven_v4 (about 10,169 characters). The storyboard was rebuilt at the voiced timing (193 stills). The three countdowns are silent, and only the ring moves during them. The transcript check found 'r-eq' read as 'r dash eq', so the generated names on S2-3 and S4-2 are now said 'r prime E Q' and were re-voiced. The sunk 0.1 label on S4-5 was made brighter. It plays from `deck/`.

## Appendix A. Coverage

Every point on PDF pp. 80–87 (§6.5 up to the start of §6.5.6), with where the video communicates it. *VO* = spoken; *screen* = shown.

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | A file is a list of modules; a module is a list of declarations (`module … end`) | 80 | S0-1 | both |
| 2 | The declaration kinds: type, constant, function, predicate, inductive, coinductive, axiom, lemma, goal, use, clone, scope, import, let, let rec, val, exception | 80 | S0-1, S0-2 | both |
| 3 | Type definitions: abstract, alias, algebraic, record, `<range>`, `<float>` | 80 | S0-2 | both |
| 4 | Record fields may be `ghost` and/or `mutable`; records may be `abstract` or `private` | 80 | S1-2, S2-1, S2-2 | both |
| 5 | A program declaration may be `val x : type` (a global variable) or a parameter list (an abstract function) | 80 | S5-1 | both |
| 6 | Record declaration `type t = { a: int; b: bool }` | 80 | S1-1 | both |
| 7 | Records usable in logic and programs | 81 | S1-1 | VO |
| 8 | Built with braces giving every field | 81 | S1-1 | both |
| 9 | Dot access `x.a` | 81 | S1-1 | both |
| 10 | Fields are projection functions: `a x` | 81 | S1-1 | both |
| 11 | `mutable` fields; `x.a <- 42` | 81 | S1-2 | both |
| 12 | `writes { x.a }` lists mutable fields | 81 | S1-2 | both |
| 13 | Record invariants: `invariant { b = true -> a >= 0 }` | 81 | S1-3 | both |
| 14 | In logic the invariant always holds; no brace construction in logic | 81 | S1-3 | both |
| 15 | `t'vc`: `exists a:int, b:bool. b = true -> a >= 0`, generated to avoid inconsistency | 81 | S1-3 | both |
| 16 | `by { a = 42; b = true }` gives a simpler VC | 81 | S1-3 | both |
| 17 | The witness is really a tuple in field order; the record form is sugar | 81 | S1-3 | both |
| 18 | In programs: assumed at entry, restored at exit, may break in between (`f` verifies) | 81 | S1-4 | both |
| 19 | Passing the record to another function needs the invariant (`f1` fails) | 81 | S1-4, S1-6 | both |
| 20 | Passing it to a logic function or predicate needs it (`f2` fails) | 81–82 | S1-4 | both |
| 21 | Field access needs no invariant, in logic or programs (second `f2` verifies) | 82 | S1-4, S1-6 | both |
| 22 | `private` records: no construction in logic or programs; `let create () = { … }` rejected | 82 | S2-1 | both |
| 23 | Mutable fields of private types can't be modified | 82 | S2-1 | VO |
| 24 | Purpose: interfaces refined later with implementations | 82 | S2-1 | both (cloning by name left to Part 8) |
| 25 | `val create … ensures { result.a = n }` and `val incr … writes … ensures …` | 82 | S2-1 | screen, VO summary |
| 26 | Private types with ghost fields model contents: `type queue = private { mutable ghost s: seq int }` | 82 | S2-2 | both |
| 27 | Invariants possible there (sorted for a priority queue) | 82 | S2-2 | both |
| 28 | `abstract` is shorthand when all fields are ghost; the two declarations are equivalent | 82–83 | S2-2 | both |
| 29 | Recursive records allowed: `type t = { a: int; next: option t }` | 83 | S2-3 | both |
| 30 | Recursive records: no invariants, no mutable fields, not private | 83 | S2-3 | both |
| 31 | Injectivity: equal fields ⇒ equal records; automatic for plain records (single-constructor) | 83 | S2-3 | VO |
| 32 | For non-private records with invariants: generated `r'eq` and `r'inj`; private records get none | 83 | S2-3 | both |
| 33 | Trigger with `by r'eq a b` or `assert { r'eq a b }` | 83 | S2-3 | both |
| 34 | Algebraic types combine sum and product: `type maybe = No | Yes int`; `No` a constant, `Yes 42` | 83 | S3-1 | both |
| 35 | Polymorphic `option 'a`, in `option.Option` | 83 | S3-2 | both |
| 36 | Recursive `list 'a`, in `list.List` | 83 | S3-2 | both |
| 37 | Mutually recursive types with `with` (`tree` / `forest`) | 83–84 | S3-3 | both |
| 38 | A field common to all constructors can be named; it becomes a projection `size : t -> int` | 84 | S3-4 | both |
| 39 | Ghost constructor arguments: `Yes (ghost int)` | 84 | S3-5 | both |
| 40 | Non-uniform types (`ral`); polymorphic recursion in logic and programs | 84 | S3-6 | both |
| 41 | Tuples: single-constructor, generated on the fly, `(type1, type2, ...)` | 84 | S3-7 | both |
| 42 | Records are single-constructor too, but only records have mutable fields, invariants, private status | 84 | S3-7 | both |
| 43 | `type r = <range a b>` projects into [a, b]; needs `int.Int` | 84 | S4-1 | both |
| 44 | Casts `(42:r)` checked at typing | 84 | S4-1 | both |
| 45 | Generated `r'int`, `r'maxInt`, `r'minInt`; `r'eq`/`r'inj` make `r'int` injective | 84–85 | S4-2 | both |
| 46 | `eliminate_literal` (unless `meta keep:literal`) adds `r'axiom` and replaces casts with `rliteral7` + axiom | 85 | S4-2 | both |
| 47 | Range types used in `bv.BV8`, `bv.BV16`, `bv.BV32`, `bv.BV64` | 85 | S4-2 | both |
| 48 | `type f = <float eb sb>` per IEEE-754; eb exponent bits, sb significand bits incl. hidden bit; needs `real.Real` | 85 | S4-3 | both |
| 49 | Casts `(0.5:f)` checked as representable; no implicit rounding; unrepresentable refused | 85 | S4-3, S4-5 | both |
| 50 | Generated `f'isFinite`, `f'real`, `f'eb`, `f'sb` | 85 | S4-6 | both |
| 51 | Infinities and NaN (e.g. 0/0); `f'isFinite` excludes them; `f'real` unspecified on non-finite | 85 | S4-6 | both |
| 52 | `eliminate_literal` adds `f'axiom` with `max_real` and replaces casts with `fliteral42` + axiom | 85–86 | S4-6 | both |
| 53 | Float types used in `ieee_float.Float32`, `ieee_float.Float64` | 86 | S4-6 | both |
| 54 | `let`: prototype, contract, body; `val`: prototype and contract | 86 | S5-1 | both |
| 55 | `let function` / `let predicate`: pure, usable in specifications | 86 | S5-2 | both |
| 56 | `val function` / `val predicate`: the declared forms | 86 | S5-2 | both |
| 57 | `function` / `predicate`: logic symbols, usable as program functions in ghost code | 86 | S5-3 | both |
| 58 | `let lemma`: contract becomes "for all parameters, pre ⇒ post", added to the provers' context | 86 | S5-4 | both |
| 59 | With a result: pre ⇒ there exists a result satisfying post | 86 | S5-4 | both |
| 60 | Lemma functions mostly used for induction proofs inside Why3 | 86 | S5-4 | both |
| 61 | `ghost`: only in ghost code, never compiled | 86 | S5-5 | both |
| 62 | `partial`: effects unaccounted for by the spec, so not in ghost code | 86–87 | S5-5 | both |
| 63 | The table of declaration kinds vs programs / ghost code / logic | 87 | S5-6, S5-8 | both |
| 64 | Missing combinations: logic only; programs + logic without ghost (any logic declaration is usable in ghost code) | 87 | S5-8 | both |
| 65 | Recursive program functions need `let rec`; mutual recursion with `with`; `size_tree`/`size_forest` with variants | 87 | S5-9 | both |
| — | **Dropped:** `inductive` / `coinductive` declarations | 80 | S0-2 (named only) | Grammar only on these pages, with no prose or example; their meaning is taught with inductive predicates elsewhere in the series. |
| — | **Dropped:** the `type_param` and `subst` grammar details (`'a` forms, `with type … = …`) | 80 | — | Pure syntax reference. `subst` belongs to cloning, which Part 8 covers; type parameters are shown by example in S3-2. |
| — | **Dropped:** the attribute positions in the grammar (`attribute*` after names) | 80 | — | Attributes are taught with the specification language (Part 5); repeating where they may appear adds nothing here. |
| — | **Dropped:** `axiom`, `goal`, `constant`, `exception` beyond naming them | 80 | S0-1, S0-2, S6-1 (named only) | Grammar lines only on these pages; logic declarations are taught where the logic is, and exceptions with programs (Part 6). |

65 points covered; 4 grammar-only rows dropped, each with its reason above.

---

## Appendix B. Checks

Why3 is not installed and must not be. Everything that can be computed was checked with Python scripts in `products/why3-guide/check/` (run with `python3 -I`):

- **`part7-invariant.py` — 15 checks pass.**
  - It models the record `t` with the invariant `b = true -> a >= 0`. It runs each function from every starting state with a ∈ −5..7 and b ∈ {false, true} that satisfies the invariant, and it checks the invariant at each point that needs it: calls to other functions, logic predicates on the whole record, and the exit. Field reads need nothing.
  - Verdicts: `f` ✓, `f1` ✗, `f2` ✗, second `f2` ✓ (as the source says). For the pause: `g` ✓, `h` ✗, `k` ✓.
  - `f1` and `h` fail at the call, starting from a = 0, b = true (a = −1 at the call). `f2` fails at `p x` from the same state.
  - The witness `(42, true)` satisfies the invariant, so `t'vc` holds; `(−1, true)` doesn't.
- **`part7-numbers.py` — 15 checks pass.** Exact rational arithmetic (`fractions.Fraction`).
  - `type digit = <range 0 9>`: `(7:digit)` accepted, `(10:digit)` and `(-1:digit)` refused; `r'axiom` holds for every value; `r'int` is injective; BV8's range has 256 values.
  - `<float 8 24>`: 0.5, 3.0, 0.75 and 2²⁴ are representable; 0.1, 1/3 and 2²⁴ + 1 are not. The largest finite value is 3.4028234663852886 × 10³⁸, so `(1e39:f)` is refused. The smallest subnormal is 2⁻¹⁴⁹.
  - `<float 11 53>`: max 1.7976931348623157 × 10³⁰⁸; 0.1 is not representable there either.
  - Stored widths: 1 + 8 + 23 = 32 and 1 + 11 + 52 = 64.
  - Pause answer: (0.5:f) accepted, (0.1:f) refused, (3.0:f) accepted.
- **`part7-types.py` — 2,138 checks pass.**
  - `size_tree` / `size_forest` equal the node count on 2,000 random trees, and every recursive call is on a strict subterm of its argument (the structural variant decreases). The S3-3/S5-9 chandelier has 4 nodes and counts to 4.
  - The named field `size` projects correctly from both constructors.
  - Random-access list: consing n = 1..64 elements gives digits that spell n in binary, least significant first, with the elements kept in order. Five elements give `One`, `Zero`, `One`.
  - The declaration table rebuilt from the rendered page image: in every row, logic ⇒ ghost. No row is logic-only, and no row is programs + logic without ghost. No `let ghost…` row is usable in programs; `let partial` is not usable in ghost code; `let function` is usable in all three. The 7 rows use 5 distinct patterns, matching the 5 lit corners in S5-8.

---

## Appendix C. Source notes and corrections

- **The `subst` grammar has a stray comma.** It reads `"with" ("," subst_elt)+`, which would require a leading comma; the intent is comma-separated elements. Not shown on screen (dropped row).
- **The grammar makes the record witness look mandatory.** `type_witness` is not marked optional, but the prose and examples treat `by …` as optional. The video treats it as optional.
- **The `let ghost?` rule repeats the name.** One alternative reads `let ghost? lident_nq attribute* fun_defn`, while `fun_defn` already includes the name. Not shown on screen.
- **The grammar has no `constant` kind for program declarations, nor `partial`.** The next page's text uses `val constant` and `partial`. The video teaches `partial` from the prose.
- **"The witness is in fact a tuple"**: the wording is loose. The meaning used in S1-3 is that the witness gives the field values in declared order; the record syntax is only sugar.
- **Two functions are both named `f2`.** The video shows the second one tagged *a second version*.
- **`f2` would also fail for a reason the text doesn't mention.** From a state with b = false, `assert { p x }` is simply false, since `p x` is `x.b`. The invariant isn't the problem there. The video makes only the source's point, at a = 0, b = true, where the invariant is broken at the predicate call.
- **`elt` is never declared** in the `tree`/`forest` example. S3-3 adds a note: *some element type, declared elsewhere*.
- **The NaN example `0/0` is displaced** in the extracted text (it appears after the literal axioms, at the page break). The rendered page puts it in the NaN sentence, and so does S4-6.
- **The generated literal's name** (`rliteral7` for the literal 42) is an internal counter, not the value. Shown exactly as in the source, without comment.
- **The table omits the `val` forms** (`val`, `val function`, `val predicate`) that the prose lists. S5-2 places them with their `let` twins; the table in S5-6 is shown as in the source.
- **`import` and `scope`** appear only in the grammar on these pages; they are named in S0-2 and left to Part 8.

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped across every `OUTLINE.md` and storyboard in `products/` before choosing:

- **Wax seal** (proving-programs), **mould** (plus-one-proved): rejected for private types.
- **Droste** (pause-and-encode), **nesting dolls** (Creusot outlines), **zipper** (verified-rust, pause-and-build part 1), **chain**, **train and buffer stop** (every-time-round's railway; buffer stops in the-last-value-written): rejected for recursive lists; S3-2 uses a kite tail.
- **Parking bay** (a union in hide-what-will-change, days-not-integers): rejected for `option`; S3-2 uses a lunchbox.
- **Bonsai and training wire** (Why3 Part 6, for ghost code), **hanging mobile** (purpose-built part 4): rejected for `tree` / `forest`; S3-3 uses a chandelier.
- **Tape measure** (ten outlines), **calipers**: rejected for the field read in S1-4; it uses a luggage scale.
- **Elevator** (standard-issue): rejected for moving between program, ghost and logic levels; S5 uses a stairwell, a spiral stair and floors.
- **Fingerprint** (Creusot outlines): rejected for record injectivity; S2-3 uses barcodes.
- **Jigsaw** (one-way-in), **specimen** (plus-one-proved, Why3 Part 3), **shape sorter** (verified-rust part 3), **tongs** (verified-rust part 3): rejected for sum and product.
- **Chalk** and **pencil/ink** (verified-rust, Creusot, proving-programs): rejected for `val` against `let`; S5-1 uses a builder's string line.
- **Display case** (before-after-throughout, the-last-value-written), **label peel**, **bulb** (pause-and-build part 1): rejected for private and ghost.
- **Keystone** (one-way-in, pure-and-total), **split-flap** (many outlines, including every-time-round and proving-programs), **periodic table** (pause-and-encode): rejected for the declaration map; S0-2 uses a honeycomb.
- **"Dot hops"** (Why3 Part 2): rejected for range casts; S4-1 uses `dotGrid` with bounce verdicts instead of hopping.
- **Stencil**, **blueprint**, **wireframe**, **dumbwaiter**, **territories/map** (verified-rust part 9), **folding rule**, **garden bed**: rejected.
- **The ripple of the invariant and the program/logic wall** (Why3 Part 3, S6) and the **colour-corrected broken invariant** (Why3 Part 4): this video re-teaches the same `f` / `f1` / `f2` content standalone, so it uses a tent, guy ropes and a heart monitor instead.
- **`sphere`** appears in verified-rust part 7, as a grid of callers wrapping into a globe. Here it means a different thing: a value whose insides are hidden, with only its ghost model on the surface. It is kept.
- Clear in the grep (no hits in any `OUTLINE.md`): tent and guy rope, guestbook, thumbscrew, spiral stair, rope barrier, dripping tap, flat-pack, sky lantern, chandelier, kite tail, lunchbox, builder's string line, wire cube, template sheet, checkout belt.
- Kept, with hits only in unrelated videos and in a different meaning: **honeycomb** (pause-and-backtrack, a four-cell outro of Prolog lessons; here a map of declaration kinds), **heart monitor** (purpose-built, not-a-computer: embedded hardware), **barcode** (an-algorithm-from-data, data rows), **radio buttons** (the ML videos; one-of-these rejected them for Rust enums, so the builder may swap S3-1's form for another one-of-several control if that series is shown together with this one), **spreadsheet** (room-to-grow, purpose-built).
