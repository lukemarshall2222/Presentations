# Puzzles and Programs *(working title)*
### A logic puzzle proved from its hints, and two array programs proved from their contracts: theories, clones and axioms; modules, contracts, references and loop invariants; lemmas; and the shorthand that drops the bangs

*An outline for one standalone video on `material/Why3-docs.pdf` (the Why3 1.9.0 manual), PDF pp. 13–20 (the start of "Why3 by Examples": the opening overview, Einstein's problem, Sum and Maximum, Inverting an Injection), plus the auto-dereference passages on pp. 76–77 and 195–196. Part 2 of the Why3 guide series; see `../BRIEF.md`.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", "Section 3.2", "Figure", "Problem 1 of the competition" as a source reference, or page numbers, and never refers to another video. No people are named (not the puzzle's contributor), and no publications or events are named: the programs are "from a verification competition". No paths from the distribution appear on screen; the file names on screen are ones a viewer would type (`einstein.why`, `max_sum.mlw`).
- **Review only.** Why3 is not run. All WhyML on screen is copied exactly from the source, or tagged *illustration* where written for the video (two lines: the extra `ensures` in S3-7, and nothing else). Every number on screen comes from `../check/part2-*.py` (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S1-5, S2-5, S3-2), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on; one moving idea per slide, moving only while the narration is on it. Invented pictures (the houses, the ferry, the cups, the arcs) are tagged *illustration* the first time they appear.
- **Recurring elements (deliberate):**
  - **The goal-status chip** (series element): green check = proved (Why3 green #4fb37a), amber question mark = unknown (#e0a84a), red cross = invalid, grey clock = timeout. Used in S0-3, S1-8, S2-7, S4-1.
  - **Three postcards**, one per example (a row of houses, an array with a sum and a max, an array with return arcs), pinned in S0-1 and called back in S4-1.
  - **Code cards**: JetBrains Mono on a slate card, WhyML keywords in Why3 green, at most 12 lines per card.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `longShadows` | S1-1 | The five houses at dusk: the puzzle's world, laid out in a row |
| `uvTranslate` | S1-4 | A printing roller rolls the Bijection template across five strips: cloning copies a theory with its types substituted |
| `snowFall` | S1-6 | The 21 pairs the wildcard catches drift down into the `_` bin |
| `flannel` | S1-9 | The one solution as a woven cloth: five pairings interlaced, one thread per attribute |
| `linearGradientTint` | S2-4 | The processed prefix of the array tinted as the loop index sweeps right |
| `shadowsHighlights` | S3-5 | An axiom stays in shadow (trusted); a lemma is lifted into the light (proved, then used) |

All six were assigned to this part in the series brief; none is used twice here.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14 min: 5 sections, 31 beats, about 11,000 characters of narration at about 13.5 characters a second (13.6 min), plus three 4 s pauses and the ~0.6 s scene gaps. |
| **Assumed audience** | A programmer who reads code comfortably (functions, loops, arrays, pattern matching in some language) and knows roughly what it means to prove something, but has not used Why3. Knowing that Why3 sends goals to automatic provers helps; the video says it in one line. |
| **Thesis** | A Why3 file holds theories (pure logic) or modules (logic plus programs). A theory proves a goal from axioms, so the axioms had better be consistent. A module proves a program from its contract, and the key ingredient is a loop invariant: true at the start, kept by every round, strong enough at the end. Facts the provers can't find alone go in as lemmas, which are proved, not trusted. |
| **One-line takeaway** | Say what must be true, and the provers check it; but read what you said: an axiom is trusted, and a contract may say less than the task. |

**Terminology** (each said once where it first appears, with its definition on screen):
- **Theory**, **module**, **goal**, **axiom**, **lemma**.
- **Verification condition (VC)**: a formula that, once proved, means the code meets its contract.
- **Prover**: an automatic program that tries to prove a VC (Alt-Ergo, CVC4/cvc5, Z3), or an interactive one where a person writes the proof (Coq, now Rocq).
- **Abstract type**, **enumeration type**, **clone**, **predicate**, **or-pattern**, **wildcard**.
- **Contract**: `requires` (precondition), `ensures` / `returns` (postcondition); a Hoare triple.
- **Reference** (`ref`, `!` to read, `:=` to write), **auto-dereference** (`let ref`, `<-`, `&`).
- **Loop invariant**, **variant** (said once: "a for loop needs none").
- **Injective**, **surjective**.

### Notation on screen
- WhyML exactly as written: `->`, `/\`, `\/`, `<>`, `<=`, `!sum`, `:=`, `<-`. In prose captions: ≤, ≥, ≠, ×.
- Arrays as rows of cells with the index above in small grey type; the loop index `i` as a green caret under the row.
- Houses H1–H5 left to right; colours drawn as the colour names say; the fish as a small fish glyph (*illustration*).

---

## 1. Section map

| § | Section | Beats | Pause |
|---|---|---|---|
| S0 | Two kinds of file | 3 | |
| S1 | A puzzle in pure logic | 9 | S1-5 |
| S2 | Sum and maximum | 10 | S2-5 |
| S3 | Inverting an injection | 8 | S3-2 |
| S4 | Close | 1 | |

---

## S0. Two kinds of file

### S0-1 · Three proofs

> A logic puzzle about five houses, and two small programs about arrays. Why3 proves all three. Along the way, you'll meet the two kinds of thing a Why3 file can hold: theories, which are pure logic, and modules, which add programs.

*Animation, slide S0-1*
- **The device: three postcards pinned to the board.** On "puzzle" the first postcard (*illustration*) swings in and pins at the left: a row of five small houses with a question mark over a fish. On "programs" two more pin beside it: an array of four bars with *sum* and *max* tags; an array whose cells send arcs down to a second row.
- On "proves" a grey outline chip appears under each card (not yet proved).
- On "theories" the first card gets a small tag `theory`; on "modules" the other two get `module`.

### S0-2 · What a module holds

> Logic-only files end in dot why, and hold theories. Files with programs end in dot M L W, and hold modules. A module can hold three kinds of declaration. First, logic: types, which can be abstract, records, or algebraic data types; functions and predicates; and axioms, lemmas and goals. Second, program data types: a record's fields can be mutable, or ghost, and a whole record type can be abstract, its fields visible only to specifications and ghost code. Third, programs: assignment to mutable fields, sequences, loops, exceptions, local and anonymous functions, ghost parameters and ghost code, and annotations: preconditions and postconditions, assertions, and loop invariants.

*Animation, slide S0-2*
- **The device: a three-tier tiffin carrier.** On "dot why" a small file tab `hello.why` → `theory` sets in at the left; on "dot M L W" a second tab `max_sum.mlw` → `module` beside it, and the module tab opens into a stacked three-tier tin carrier (*illustration*), tiers labelled **logic**, **program data**, **programs**.
- On "logic" the top tin's lid lifts and chips settle into it in step with the words: `type` (abstract · record · algebraic), `function`, `predicate`, `axiom`, `lemma`, `goal`.
- On "program data types" the middle lid lifts: `mutable` field, `ghost` field, `abstract` record (with a small note *fields visible only to specs and ghost code*).
- On "programs" the bottom lid lifts: `<-` field assignment, `;` sequence, loops, exceptions, local and anonymous functions, ghost parameters and code, and an annotations chip that fans into `requires`, `ensures`, `assert`, `invariant`.

### S0-3 · Asking for proofs

> A program may run forever, but only if it says so. By default, Why3 asks for proof that every loop and every recursive call ends. To see what must be proved, run why3 prove on the file. It lists the verification conditions: formulas which, once proved, mean the code meets its contract. Add dash capital P alt dash ergo, and they go to the Alt-Ergo prover. Or open the file in why3 I D E, and do the same by clicking.

*Animation, slide S0-3*
- **The device: terminal lines condensing into chips.** A terminal strip (*illustration*) types `why3 prove max_sum.mlw`; on "lists" three lines print, each naming a verification condition, and a caption defines the term.
- On "Alt-Ergo" the command is retyped with `-P alt-ergo`, and each printed line shrinks into a goal-status chip that turns green, one after another.
- On "I D E" the strip slides aside for a small window frame labelled `why3 ide max_sum.mlw` (no screenshot; a plain frame with a tree of goals).
- Throughout, a small corner note on "only if it says so": *loops and recursion must be shown to end, or the function is marked `diverges`*.

---

## S1. A puzzle in pure logic

### S1-1 · The puzzle

> First, the puzzle. Five people of five nationalities live in five houses in a row, each painted a different colour. Each person owns a different pet, drinks a different drink, and smokes a different brand of cigar. Fifteen hints follow. The Englishman lives in the red house. The Swede has dogs. The Dane drinks tea. The green house is on the left of the white one. And so on, down to the last: the man who smokes Blends has a neighbour who drinks water. The question: who owns the fish?

*Animation, slide S1-1*
- **The device: the street at dusk, `longShadows`, the video's only one.** Five plain houses (*illustration*), unpainted, stand in a row labelled H1 to H5. On "row" the light drops low and each house throws a long shadow to the right.
- On "colour", "pet", "drink", "cigar" four empty name rails slide under the row, one per attribute; a fifth rail on "nationalities" sits above the doors.
- On "Fifteen hints" a numbered list of all fifteen hints rolls down at the right, small; each of the four read aloud brightens as it is spoken, then the list scrolls to hint 15, which brightens on "Blends".
- On "fish" a fish glyph with a question mark hovers over the street.

### S1-2 · A theory of pairings

> The solution starts with a general theory, called Bijection. It declares two abstract types, t and u, with nothing known about them. Then two functions: of, from t to u, and to underscore, back again. The underscore is there because "to" on its own is a keyword. Two axioms say the functions undo each other. Go from t to u and back, and you're where you started. The same the other way round. That's a one-to-one pairing.

```
theory Bijection
  type t
  type u
  function of t : u
  function to_ u : t
  axiom To_of : forall x : t. to_ (of x) = x
  axiom Of_to : forall y : u. of (to_ y) = y
end
```

*Animation, slide S1-2*
- **The device: a ferry between two islands.** The code card sits at the left. On "abstract types" two islands (*illustration*) rise at the right, labelled `t` and `u`, each with five unlabelled dots and a dock per dot.
- On "of" a small ferry carries one dot from `t` across to a dock on `u`; on "back again" it returns along a second lane drawn in another shade, labelled `to_`.
- On "keyword" the `_` in `to_` blinks once.
- On "where you started" the ferry completes `t → u → t` and lands at the same dock it left, and `To_of` lights; on "the other way round" it runs `u → t → u`, and `Of_to` lights.

### S1-3 · The cast

> A second theory, Einstein, introduces the cast. Six enumeration types: houses, H1 to H5; colours; persons; drinks; cigars; and pets, five values each.

```
type house  = H1 | H2 | H3 | H4 | H5
type color  = Blue | Green | Red | White | Yellow
type person = Dane | Englishman | German | Norwegian | Swede
type drink  = Beer | Coffee | Milk | Tea | Water
type cigar  = Blend | BlueMaster | Dunhill | PallMall | Prince
type pet    = Birds | Cats | Dogs | Fish | Horse
```

*Animation, slide S1-3*
- **The device: six pegboards.** As each `type` line types in, a pegboard (*illustration*) drops beside it with five labelled pegs, so the six boards form a column at the right, each with exactly five pegs. `theory Einstein` heads the card.

### S1-4 · Cloning a theory

> Each house has exactly one colour, and each colour one house. Rather than say that again from scratch, Einstein clones Bijection. Clone Bijection as Color, with type t equal to house, and type u equal to colour. Cloning copies every declaration of a theory, substituting what you ask. The result: two new functions, Color dot of, from houses to colours, and Color dot to underscore, back; plus the two axioms about them. Four more clones pair houses with persons, and persons with drinks, cigars and pets.

```
clone Bijection as Color with type t = house,  type u = color
clone Bijection as Owner with type t = house,  type u = person
clone Bijection as Drink with type t = person, type u = drink
clone Bijection as Cigar with type t = person, type u = cigar
clone Bijection as Pet   with type t = person, type u = pet
```

*Animation, slide S1-4*
- **The device: a printing roller, `uvTranslate`, the video's only one.** The Bijection card from S1-2, shrunk, wraps around a roller (*illustration*) at the top of the screen; its text is the roller's surface. On "clones" the roller rolls down across a blank strip, the texture sliding over it, and the strip comes out printed: `Color.of : house → color`, `Color.to_ : color → house`, and the two axioms, with `t` and `u` printed as `house` and `color` in green.
- On "Four more" the roller rolls four more times over four strips: `Owner`, `Drink`, `Cigar`, `Pet`, each with its own substitutions highlighted. The five clone lines type in at the left, one per pass.

### S1-5 · Pause: who is left of whom

> Next, neighbours. The predicate leftof takes two houses and matches on the pair. One branch lists the four pairs where the first house is just left of the second, joined by bars into a single or-pattern, and gives true. The underscore catches every other pair, and gives false. Of the twenty-five possible pairs of houses, how many fall to the underscore? <gap 4>

```
predicate leftof (h1 h2 : house) =
  match h1, h2 with
  | H1, H2
  | H2, H3
  | H3, H4
  | H4, H5 -> true
  | _      -> false
  end
```

*Animation, slide S1-5*
- **The device: a 5 × 5 board of house pairs.** A grid (*illustration*), rows `h1`, columns `h2`. On "four pairs" the four squares (H1,H2), (H2,H3), (H3,H4), (H4,H5) light green in step with the four lines of the or-pattern; on "single or-pattern" the bars between the lines glow.
- On "underscore" the other squares dim, and a large `_` bin stands empty at the right.
- During the countdown: the grid, the code and the empty bin, still. Nothing moves.

### S1-6 · Twenty-one, and a reading made precise

> Twenty-one. Then rightof is leftof with its arguments swapped, and neighbour is leftof or rightof. Notice that leftof means immediately to the left. The hint in English only said "on the left of". Writing it down settles the reading, and the reading matters: if green could be anywhere to the left of white, the hints would allow seven different solutions.

```
predicate rightof (h1 h2 : house) =
  leftof h2 h1
predicate neighbour (h1 h2 : house) =
  leftof h1 h2 \/ rightof h1 h2
```

*Animation, slide S1-6*
- **The device: snowfall into the wildcard, `snowFall`, the video's only one.** On "Twenty-one" the 21 dimmed squares loosen and drift down like snow into the `_` bin, and a counter on the bin reads 21. The four green squares stay.
- On "rightof" the grid mirrors its green squares across the diagonal in amber (the swapped pairs); on "neighbour" both sets stay lit, eight squares in all.
- On "seven" a small note slides in under the grid: *hint 4 read loosely: 7 solutions · read as written: 1* (tag: *checked by brute force*).

### S1-7 · Hints as axioms

> A third theory, EinsteinHints, uses Einstein and states the fifteen hints as axioms. "The Englishman lives in a red house" becomes: Color dot of, applied to Owner dot to underscore of Englishman, equals Red. Read it from the inside out: the Englishman's house, then that house's colour. The last hint: the house of the Blend smoker and the house of the water drinker are neighbours.

```
theory EinsteinHints
  use Einstein
  axiom Hint1: Color.of (Owner.to_ Englishman) = Red
  ...
  axiom Hint15:
    neighbour (Owner.to_ (Cigar.to_ Blend)) (Owner.to_ (Drink.to_ Water))
end
```

*Animation, slide S1-7*
- **The device: an interlinear gloss.** The English hint sits on one line; on "becomes" each phrase underlines and its WhyML twin rises beneath it: *the Englishman* → `Englishman`, *lives in* → `Owner.to_ …` (labelled *his house*), *a red house* → `Color.of (…) = Red`.
- On "inside out" the parentheses of `Hint1` light from the innermost outward: `Englishman`, then `Owner.to_ Englishman`, then `Color.of (…)`.
- On "last hint" the same gloss runs for Hint 15: *the man who smokes Blends* → `Owner.to_ (Cigar.to_ Blend)`; *a neighbour who drinks water* → `Owner.to_ (Drink.to_ Water)`; *has a neighbour* → `neighbour`.

### S1-8 · The goal

> The goal sits in a fourth theory, Problem, which uses the other two. Goal G: Pet dot to underscore of Fish equals German. The fish's owner is the German. Why3 prove, with Alt-Ergo, answers Valid, in about a second and a quarter, and nine hundred and eighty-nine steps.

```
theory Problem
  use Einstein
  use EinsteinHints
  goal G: Pet.to_ Fish = German
end
```
```
$ why3 prove -P alt-ergo einstein.why
einstein.why Problem G: Valid (1.27s, 989 steps)
```
(tagged *example output*; see Appendix C, note 2)

*Animation, slide S1-8*
- **The device: the fish swims home.** The street from S1-1 returns small at the top, still unpainted. On "Fish equals German" the fish glyph lifts its question mark and swims along the row to house H4, where a `German` door plate appears.
- On "Valid" the goal-status chip beside `goal G` turns green, and the output line prints under it.

### S1-9 · Can we trust it?

> One caution. Axioms are taken on trust. If the fifteen hints contradicted each other, every goal would follow from them, and Valid would mean nothing. These don't. Of the nearly twenty-five billion ways to pair everything up, exactly one satisfies all fifteen hints. In it, house four is green, and its owner is the German, who drinks coffee, smokes Prince, and keeps the fish.

*Animation, slide S1-9*
- **The device: the solution woven, `flannel`, the video's only one.** On "contradicted" a pair of opposed hint cards flash red and a fan of random goals all turn green at once (*illustration of a contradiction*), then fade.
- On "twenty-five billion" a counter reads `24,883,200,000` (= 120⁵, tagged *checked by brute force*); on "exactly one" it collapses to `1`.
- On "In it" the street is painted: five rails of the solution interlace as threads across the five houses, a woven cloth with the `flannel` texture, one coloured thread per attribute. The full solution, house 1 to 5: Yellow, Blue, Red, Green, White; Norwegian, Dane, Englishman, German, Swede; Water, Tea, Milk, Coffee, Beer; Dunhill, Blend, PallMall, Prince, BlueMaster; Cats, Horse, Birds, Fish, Dogs. On "house four" its column brightens.

---

## S2. Sum and maximum

### S2-1 · The task

> Now programs. Two of them come from a verification competition. The first: given an array of N natural numbers, compute their sum and their maximum. The precondition: N is at least zero, and every element is at least zero. The postcondition to prove: the sum is at most N times the maximum.

*Animation, slide S2-1*
- **The device: liquid poured into N cups.** An array of four bars (*illustration*: 3, 7, 2, 5) stands at the left, labelled `a`, `N = 4`. On "maximum" the 7 bar is ringed. On "N times the maximum" four identical cups appear at the right, each as tall as the 7 bar. On "at most" the four bars melt into liquid (17 units) and pour into the cups; they fill without spilling, 17 of 28.
- Caption: *sum ≤ N × max*.

### S2-2 · A module and its imports

> In a file, max underscore sum dot M L W, a new module, MaxAndSum. It uses int dot Int for arithmetic, exactly as a theory would. It also uses two modules from the standard library: ref dot Ref, for references, and array dot Array, for arrays, each with its operations and the usual syntax. A function is introduced with let. max underscore sum takes an array a and its size n, and returns a pair of integers. The size is redundant, since an array knows its length, but it keeps close to the task.

```
module MaxAndSum
  use int.Int
  use ref.Ref
  use array.Array

  let max_sum (a: array int) (n: int) : (int, int) = ...
```

*Animation, slide S2-2*
- **The device: tags snapping onto a rail.** The module header line lies flat as a rail (*illustration*). On "int dot Int", "ref dot Ref" and "array dot Array" a tag drops onto the rail for each, and each tag unfolds a one-line label: *integer arithmetic*; *type `ref 'a`: a mutable cell*; *type `array 'a`: indexing `a[i]`, `length`*.
- On "redundant" `(n: int)` gets a small amber note: *= length a, kept to match the task*.

### S2-3 · The contract

> The function is a Hoare triple: a precondition, a program, and a postcondition. The first requires clause says n equals the length of a; the checks that every index is in bounds will need it. The second says every element is at least zero. The ensures clause unpacks the result into sum and max, and says sum is at most n times max. A returns clause says the same thing more briefly, naming the parts of the result directly.

```
let max_sum (a: array int) (n: int) : (int, int)
  requires { n = length a }
  requires { forall i. 0 <= i < n -> a[i] >= 0 }
  ensures  { let (sum, max) = result in sum <= n * max }
= ... expression ...
```
```
  returns { sum, max -> sum <= n * max }
```

*Animation, slide S2-3*
- **The device: a sleeve around the body.** The body `... expression ...` sits as a grey block; on "precondition" a sleeve (*illustration*) wraps around it, its left cuff printed with the two `requires`, its right cuff with the `ensures`.
- On "in bounds" a faint bracket from `n = length a` reaches to an `a[i]` mark on the block.
- On "more briefly" the `ensures` line's letters re-form into the `returns` line, `let (sum, max) = result in` falling away and `sum, max ->` taking its place.

### S2-4 · The code

> The code holds no surprises. Two local references, sum and max, start at zero. A for loop runs i from zero to n minus one. If the maximum so far is below a of i, max becomes a of i. Then a of i is added to sum. Bang reads a reference; colon equals writes one. At the end, the pair: bang sum, bang max. On three, seven, two, five, that's seventeen and seven.

```
= let sum = ref 0 in
  let max = ref 0 in
  for i = 0 to n - 1 do
    if !max < a[i] then max := a[i];
    sum := !sum + a[i]
  done;
  !sum, !max
```

*Animation, slide S2-4*
- **The device: the processed prefix tinted, `linearGradientTint`, the video's only one.** The array `3 7 2 5` lies under the code with the green caret `i`. Two small boxes, `sum` and `max`, show 0 and 0. On "for loop" the caret steps cell by cell; a gradient tint follows it, colouring the cells already processed, its leading edge soft at the caret.
- The boxes update with each step: max 3, 7, 7, 7; sum 3, 10, 12, 17. On "Bang" a `!` pulses on the box being read; on "colon equals" a `:=` pulses on the box being written.
- On "seventeen and seven" the pair `(17, 7)` lifts out of the boxes.

### S2-5 · Pause: what stays true?

> As it stands, this can't be proved. The loop needs an invariant: a fact true before the first round, kept by every round, and strong enough at the end. Which fact, about sum, i and max, gives sum at most n times max when the loop ends? <gap 4>

*Animation, slide S2-5*
- **The device: an empty slot that glows.** The loop code with a blank line after `do`: `invariant { ? }`, its braces glowing amber. Three small labels hang off it: *true at the start*, *kept each round*, *strong enough at the end*. During the countdown: still.

### S2-6 · The invariant

> Sum is at most i times max. Before the loop, i is zero and so is sum. Each round keeps it. When the loop ends, i has reached n, and that's the postcondition. The invariant goes right after do. A for loop needs no variant: it always ends.

```
module MaxAndSum
  use int.Int
  use ref.Ref
  use array.Array
  let max_sum (a: array int) (n: int) : (int, int)
    requires { n = length a }
    requires { forall i. 0 <= i < n -> a[i] >= 0 }
    returns  { sum, max -> sum <= n * max }
  = let sum = ref 0 in
    let max = ref 0 in
    for i = 0 to n - 1 do
      invariant { !sum <= i * !max }
```
```
      if !max < a[i] then max := a[i];
      sum := !sum + a[i]
    done;
    !sum, !max
end
```

*Animation, slide S2-6*
- **Callback (named): the cups from S2-1.** The invariant fills the slot from S2-5. Under it, the cups return: on "Before the loop" zero cups, sum 0; each round adds one cup as tall as the current max, and the sum so far pours in without spilling: 1 cup of 3 holds 3; 2 cups of 7 hold 10; 3 cups of 7 hold 12; 4 cups of 7 hold 17. On "reached n" the fourth cup lands and the caption changes from *sum ≤ i × max* to *sum ≤ n × max*.
- On "no variant" a small note beside `for`: *for loops always end*. The listing then pages to its second card.

### S2-7 · One condition, two provers

> Why3 shows a single verification condition for max underscore sum. Proving it takes a little non-linear arithmetic: i times max multiplies two unknowns. So some provers fail on it, while others prove it, for instance CVC4, since succeeded by cvc5. You can also run the code, to test it before or after proving it. A test checks one input. The proof covers them all.

*Animation, slide S2-7*
- **The device: one product term under a lens of colour.** A single VC card, its text abstract (`… !sum + a[i] <= (i + 1) * … `, *illustration*); on "non-linear" the product `i * !max` turns amber and pulses once.
- On "some provers fail" two goal-status chips under the card, labelled *prover A* and *CVC4 (now cvc5)*: the first ends amber `?`, the second green ✓.
- On "run the code" a single sample `[3, 7, 2, 5] → (17, 7)` ticks; on "covers them all" the sample's box widens to a band labelled *every array*.

### S2-8 · A precondition the proof never uses

> A curious detail. The proof never needs the second precondition. Max starts at zero and only grows, so it's at least every element, negative or not. The sum of n elements, each at most max, is at most n times max. The non-negative elements come from the task's wording, not from what the proof needs.

*Animation, slide S2-8*
- **The device: a tide gauge.** The second `requires` line dims and gets a tag *never used* (*checked*). A vertical tide-gauge post rises with a datum line at 0, and water marks for the elements `[-4, 6, -1, 3]` (*illustration*), two of them below the datum. A green `max` collar starts at the datum and climbs only when a mark passes it, ending at 6, above every mark.
- On "n times max" the four marks slide up to the collar one by one: sum 4 ≤ 24.

### S2-9 · Dropping the bangs

> Bangs everywhere get tiresome. Since version one point two, Why3 has auto-dereference. Write let ref sum equals zero, instead of let sum equals ref zero, and sum then stands for its value: no bang, in the code or in the invariant. Assignment uses the left arrow, sum gets sum plus a of i, instead of colon equals. And the results can be named in the return type: sum and max. The contract is unchanged.

```
let max_sum (a: array int) (n: int) : (sum: int, max: int)
= let ref sum = 0 in
  let ref max = 0 in
  for i = 0 to n - 1 do
    invariant { sum <= i * max }
    if max < a[i] then max <- a[i];
    sum <- sum + a[i]
  done;
  sum, max
```

*Animation, slide S2-9*
- **The device: the bangs puff away.** The S2-6 code sits on the card. On "let ref" `let sum = ref 0` rewrites itself as `let ref sum = 0`; on "no bang" each `!` lifts off as a small puff, in the code and in the invariant, one after another.
- On "left arrow" each `:=` re-forms into `<-`. On "named" `(int, int)` grows into `(sum: int, max: int)`.

### S2-10 · Only notation

> It's only notation. Let ref x stands for let ampersand x equals ref. The ampersand marks x as a reference. Using x means x dot contents, and x gets a value means x dot contents gets it. It works in logic too, but such variables can't be introduced inside a logical term. A parameter can be a reference: incr, of ampersand x, a ref int, adds one with x gets x plus one. And the caller hands over the reference itself, with ampersand x. Ref binders need no import of ref dot Ref. The bang and colon equals still do, and colon equals is fully replaced by the arrow.

| auto-dereference | stands for |
|---|---|
| `let ref x = ...` | `let &x = ref ...` |
| `let &x = ... in` | `let (x: ref ...) = ... in` |
| `f x` | `f x.contents` |
| `x <- ...` | `x.contents <- ...` |
| `match e with (x,&y) -> y end` | `match e with (x,(y: ref ...)) -> y.contents end` |
| `let incr (&x: ref int) = x <- x + 1` | `let incr (x: ref int) = x.contents <- x.contents + 1` |
| `let incr (ref x: int) ...` | `let incr (&x: ref int) ...` |
| `g &x` (caller) | `g x` |

*Animation, slide S2-10*
- **The device: a before/after slider.** The left column's lines sit on a card; a vertical divider bar rests at the left edge. On "stands for" the divider drags right across the first row, and the desugared form shows through beneath it; the bar snaps back and repeats row by row in step with the narration.
- On "in logic too" a small note: *works in logic; can't be introduced inside a logical term; allowed at top level too*. On "parameter" the `incr` rows; on "caller" the `g &x` row, with a note *`&` only on a variable*. Footnote, small: *functions with such parameters keep the argument from being dereferenced in logic; pure logical symbols can't take them*.
- On "need no import" a chip `use ref.Ref` greys out over the top four rows and stays bright beside `!`, `:=`, the `ref` type and `contents`; then `:=` gets a strike and an arrow to `<-`.

---

## S3. Inverting an injection

### S3-1 · The task

> The second program from the competition. Invert an injective array A of N elements, whose values lie between zero and N minus one. The output array B must satisfy B of A of i equals i, for every i. The code is one line: for i from zero to n minus one, b of a of i gets i. So the work is all in the specification, and in getting the proof through automatically.

```
for i = 0 to n - 1 do b[a[i]] <- i done
```

*Animation, slide S3-1*
- **The device: arcs and their reflections.** A row `a` of five cells (*illustration*: 3, 0, 4, 1, 2) sits above a horizontal mirror line drawn as a thin rule. On "injective" arcs fall from each index above to the value it holds, none landing on the same spot. On "B of A of i equals i" the arcs are reflected below the rule and run backwards into a row `b`: `b = [1, 3, 4, 0, 2]`. On "one line" the loop types in under the rows.

### S3-2 · Pause: invert it

> Try one. A is two, zero, three, one. What is B? <gap 4>

*Animation, slide S3-2*
- **Still slide.** `a = [2, 0, 3, 1]` with indices 0–3 above, and four empty cells `b = [ , , , ]`. The countdown ring. Nothing moves.

### S3-3 · The answer

> B is one, three, zero, two. A sends zero to two, so B sends two back to zero. A sends one to zero, so B of zero is one. And so on.

*Animation, slide S3-3*
- **The device: hops that fill the cells.** On "A sends zero to two" a dot hops from index 0 of `a` to cell 2 of `b` and drops a `0` there; on "A sends one to zero" a second hop drops `1` in cell 0; on "And so on" the last two hops drop `2` in cell 3 and `3` in cell 1. The finished row reads `b = [1, 3, 0, 2]` (*checked*).

### S3-4 · Three predicates

> To write the specification, three predicates, pure logic. Injective: two different positions never hold the same value. Surjective: every value from zero to n minus one appears somewhere. And range: every element lies between zero and n minus one.

```
predicate injective (a: array int) (n: int) =
  forall i j. 0 <= i < n -> 0 <= j < n -> i <> j -> a[i] <> a[j]
predicate surjective (a: array int) (n: int) =
  forall i. 0 <= i < n -> exists j: int. (0 <= j < n /\ a[j] = i)
predicate range (a: array int) (n: int) =
  forall i. 0 <= i < n -> 0 <= a[i] < n
```

*Animation, slide S3-4*
- **The device: a scorecard for two arrays.** Two sample arrays (*illustration*) head two columns: `[2, 0, 3, 1]` and `[0, 0, 3, 1]`. Three rows, one per predicate, fill in as each is read: injective ✓ / ✗ (the two 0s flash); surjective ✓ / ✗ (the missing 2 flashes as an empty value slot); range ✓ / ✓.

### S3-5 · A lemma, not an axiom

> The key fact: an injective array of size n, with every value in range, is also surjective. There are n positions and n possible values, and no value is used twice, so every value is used. It's declared as a lemma, not an axiom, because it can be proved. An axiom is taken on trust. A lemma is first a goal to prove, and then a fact for everything after it. This one needs induction, beyond what the automatic provers do here. It can be proved in an interactive proof assistant, such as Coq, now called Rocq.

```
lemma injective_surjective:
  forall a: array int, n: int.
    injective a n -> range a n -> surjective a n
```

*Animation, slide S3-5*
- **The device: shadow and light, `shadowsHighlights`, the video's only one.** Two cards side by side: `axiom injective_surjective` and `lemma injective_surjective`, the same statement. On "taken on trust" the axiom card's tones sink into shadow, with a small tag *trusted, never checked*. On "first a goal" the lemma card's highlights lift, and it gains a goal-status slot (*to prove*); on "then a fact" an arrow runs from it down to a small stack labelled *later goals*.
- On "induction" the lemma's slot gets a small tag *by induction, in Coq (now Rocq)*.

### S3-6 · The function

> Now the function. It takes b as an argument; returning a fresh array would be just as easy. It requires n to equal the length of a and the length of b, written as one chained equality, and a to be injective and in range. It ensures b is injective. The loop invariant records what has been written so far: for every j below i, b of a of j equals j. With the lemma in the context, every verification condition is discharged automatically.

```
module InvertingAnInjection
  use int.Int
  use array.Array
  (* injective, surjective, range, and the lemma, as above *)
  let inverting (a: array int) (b: array int) (n: int)
    requires { n = length a = length b }
    requires { injective a n /\ range a n }
    ensures  { injective b n }
  = for i = 0 to n - 1 do
      invariant { forall j. 0 <= j < i -> b[a[j]] = j }
      b[a[i]] <- i
    done
end
```
(The comment line stands for the predicates and lemma of S3-4 and S3-5, which the module contains in full; it is the video's elision, tagged *shortened*.)

*Animation, slide S3-6*
- **The device: a hotel key board.** Beside the code, a board of hooks labelled `b[0]` to `b[3]` (*illustration*); each round hangs key tag `j` on hook `a[j]`, and a card below lists the pairs as `j` and `b[a[j]]`. On "chained equality" `n = length a = length b` splits briefly into `n = length a` and `length a = length b`, then rejoins. On "what has been written so far" one key hangs per round, and the card gains a row, for `a = [2, 0, 3, 1]`: `0 → b[2] = 0`, `1 → b[0] = 1`, `2 → b[3] = 2`, `3 → b[1] = 3`, and a bracket labelled *j < i* grows down the filled card rows.
- On "discharged automatically" goal-status chips line the right edge, all green.

### S3-7 · What the contract says

> Read what the contract actually promises. It ensures that b is injective, and that needs the lemma: only because a hits every value is every cell of b written. But the task asked for more: b of a of i equals i. That follows straight from the invariant when the loop ends, but no ensures clause states it. One more line would.

```
    ensures  { forall i. 0 <= i < n -> b[a[i]] = i }
```
(*illustration*: not in the source)

*Animation, slide S3-7*
- **The device: a checklist with a ghost row.** Two rows: *b is injective*, with a green check and a small tag *stated*; *b[a[i]] = i*, drawn faint, with the tag *implied by the invariant, not stated*. On "every cell of b written" four cells of `b` fill in sequence beside the first row.
- On "One more line" the illustrative `ensures` slides into the contract card, and the ghost row firms up and gets its own check.

### S3-8 · Why the preconditions matter

> And the preconditions matter. If a is zero, zero, the second write lands on the same cell as the first. B of zero ends up as one, so the invariant breaks, and b of one is never written at all.

*Animation, slide S3-8*
- **The device: a write that lands on top of another.** `a = [0, 0]`, `b = [ , ]`. The first write drops `0` into `b[0]`; on "same cell" a second write drops `1` on top of it, the `0` knocked out of the cell. On "never written" `b[1]` stays empty with a dashed outline and a small `?` (*checked*).

---

## S4. Close

### S4-1 · Two kinds of file, three proofs

> Three proofs, two kinds of file. The puzzle was pure logic: theories, a cloned pairing, fifteen axioms, and one goal, worth believing because the axioms have a solution. The programs live in modules: a contract around the code; a loop invariant that's true at the start, kept by every round, and strong enough at the end; and a lemma, proved once, then used by the provers for everything after it. Say what must be true, and the provers check it. Then read what you said.

*Animation, slide S4-1*
- **Callback (named): the three postcards from S0-1.** They return to their pins; on "puzzle" the first card's chip turns green and three tags attach (*clone*, *axioms*, *one solution*); on "modules" the second card's chip turns green with *contract*, *invariant*; the third with *lemma*, *invariant*, and a small faint tag *says less than the task*.
- On "read what you said" the three cards hold, and the board darkens to end.

**Storyboard notes (2026-12-15)**: Files: `video/src/script.mjs`, `video/src/script/p1.mjs`, `p2.mjs` (narration with cues), `video/src/model.ts` (puzzle solution, 15 hints, the max/sum trace, the inversion example, all checked when the module loads), `video/src/scenes/_m.tsx` (part-local helpers: postcards, fish, houses, cells, cups) and `a.tsx` to `g.tsx`, `index.ts`, `thumb.tsx`; `video/tools/meta.mjs` (the WRITTEN table, see below); `storyboard/index.html`, `storyboard/stills/` and `storyboard/thumb.jpg`. 31 scenes, 172 stills; narration estimated at 15:15, about 15:43 with gaps and bumpers. Checks: Einstein solution, German owns the fish, 21 for the wildcard hint and the 120^5 space all hold (the loose reading of "left of" gives 7 solutions); max/sum trace for [3, 7, 2, 5] and the bound sum <= N*max hold over 2,998,810 cases; inversion a = [2, 0, 3, 1] gives b = [1, 3, 0, 2] (58,943 cases). Deviations: S0-3 shows `myfile.mlw` with three generic VCs (f'VC, g'VC, h'VC, tagged *illustration*), since max_sum has only one; the `hello.why` tab in S0-2 is illustrative; S1-3 names the theory on the card title; S1-4's roller turns vertically with printed strips and `Color.of : house -> color`; S1-6 adds a caption "leftof = immediately to the left" and a counter on the bin; S1-7 glosses Hint 15 instead of Hint 1 and puts the nested labels in one row; S1-9's contradictory hints A/B and goal names are invented (tagged); S2-1 shows cups on "at most"; S2-3 cuffs show prose, not code; S2-5's `invariant { ? }` placeholder is tagged; S2-7's VC text is abridged (tagged) and the prover is "prover A"; S2-8 keeps labels in place while the marks slide; S3-1's lower arcs run from tick i to cell a[i] rather than a literal mirror; S3-6 splits the code into a 4-line header card and a 9-line function card to keep within 12 lines, and puts the generically named VC chips (tagged) in a bottom row; S3-7 dedents the contract by 2 spaces; S3-8 adds a caption for the broken invariant and a `b[a[i]] <- i` card; S4-1 puts the tags under the chips. Narration changes: S2-1 gains "Pour the elements into N cups, each as tall as the maximum, and they never overflow." so the pour has a cue; S3-3's "And so on." becomes "Two goes to three, and three goes to one, so B of three is two, and B of one is three."; hypotheses are spoken "H one to H five", VCs "C V C four"/"C V C five"; pause beats S1-5, S2-5 and S3-2 carry a {q} cue before the 4 s gap. Effect substitutions: none swapped. snowFall runs as a timed overlay behind CSS-falling squares; linearGradientTint washes dark text, so the S2-4 cells are light inside the effect with the numbers drawn on top outside it; shadowsHighlights at full strength barely moves mid-tones, so S3-5 stacks two passes per card and puts the cards on a dark stage in the effect's range; flannel is at 0.4 over coloured thread bands; longShadows grows from 0 to 150; uvTranslate does not wrap, so S1-4 uses a periodic texture three windows tall inside a clipped window. series.tsx: no bug worked around (`Code` drops trailing blank lines, so overlays reserve lines with zero-width-space lines). Kit bug: `tools/meta.mjs` had literal backspace bytes where `\b` was meant in the `Why M L` pattern; fixed in this part's copy only.

---

**Video (2026-12-16).** `out/why3-guide-part2.mp4`, 14:46, 1920×1080 at 30 fps, 5 chapters, 31 scenes. It was voiced by Clyde on eleven_v4 (about 11,195 characters). The storyboard was rebuilt at the voiced timing (172 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the final render: the cloning slide (S1-4) now opens on the house and colour pairing it describes; it used to show only its title for eight seconds. It plays from `deck/`.

## Appendix A: Coverage

Every point on the source pages, with where it is communicated. *VO* = spoken; *screen* = on screen; *both*. Page numbers are PDF pages.

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | WhyML files have suffix `.mlw` and hold modules; a module is a list of declarations | 13 | S0-2 | both |
| 2 | Logic-only files (`.why`) hold theories (from p.6 and p.13's contrast) | 13 | S0-1, S0-2 | both |
| 3 | Logical declarations: types (abstract, record, algebraic); functions and predicates; axioms, lemmas, goals | 13 | S0-2 | both |
| 4 | Program data types: mutable and/or ghost fields; abstract records (fields visible only in ghost code / specs) | 13 | S0-2 | both |
| 5 | Program constructs: field assignment, sequence, loops, exceptions, local and anonymous functions, ghost parameters and code, annotations (pre/post, assertions, loop invariants) | 13 | S0-2 | both |
| 6 | A program may be non-terminating; termination can be proved (corrected: proved by default unless `diverges`) | 13 | S0-3 | both; Appendix C note 1 |
| 7 | `why3 prove myfile.mlw` shows the VCs | 13 | S0-3 | both |
| 8 | `why3 prove -P alt-ergo myfile.mlw` runs Alt-Ergo on them | 13 | S0-3 | both |
| 9 | All of it can be done in `why3 ide` | 13 | S0-3 | both |
| 10 | The examples: a logic puzzle, then problems from a verification competition | 13 | S0-1, S2-1 | VO |
| 11 | Source files for the examples are in the distribution | 13 | — | *dropped*: distribution paths are not shown (series rule) |
| 12 | The puzzle: five persons, nationalities, houses in a row, colours, pets, drinks, cigars | 13–14 | S1-1 | both |
| 13 | The fifteen hints | 14 | S1-1 | screen (all 15 listed); VO reads 4 + the last |
| 14 | The question: the fish's owner's nationality | 14 | S1-1 | both |
| 15 | Theory Bijection: two abstract types, two functions, two inverse axioms | 14 | S1-2 | both |
| 16 | `to_` because `to` is a keyword (our note; the source just writes `to_`) | 14 | S1-2 | VO |
| 17 | Theory Einstein: six enumeration types | 14 | S1-3 | both |
| 18 | `clone Bijection as Color with type t = house, type u = color` | 14 | S1-4 | both |
| 19 | Cloning copies all declarations, with a user-given substitution | 15 | S1-4 | both |
| 20 | The clone yields `Color.of`, `Color.to_` and two new axioms | 15 | S1-4 | both |
| 21 | The four other clones: Owner, Drink, Cigar, Pet | 15 | S1-4 | both |
| 22 | `leftof` by pattern matching on a pair | 15 | S1-5 | both |
| 23 | Or-pattern for the four positive cases; universal pattern for the remaining 21 | 15 | S1-5, S1-6 | both (pause) |
| 24 | `rightof` and `neighbour` complete theory Einstein | 15 | S1-6 | both |
| 25 | Theory EinsteinHints uses Einstein, holds the 15 hypotheses | 15 | S1-7 | both |
| 26 | Each hint stated with `to_` and `of`; Hint1 as the example | 15 | S1-7 | both |
| 27 | Hint15 with `neighbour` | 15 | S1-7 | both |
| 28 | Theory Problem uses both; `goal G: Pet.to_ Fish = German` | 16 | S1-8 | both |
| 29 | Discharged by any prover; Alt-Ergo: Valid (1.27 s, 989 steps) | 16 | S1-8 | both (output corrected, Appendix C note 2) |
| 30 | The file is in the distribution's examples | 16 | — | *dropped*: distribution path |
| 31 | Task 1: N-element array of naturals, compute sum and max | 16 | S2-1 | both |
| 32 | Precondition N ≥ 0, a[i] ≥ 0; postcondition sum ≤ N × max | 16 | S2-1 | both |
| 33 | File `max_sum.mlw`, `module MaxAndSum` | 16 | S2-2 | both |
| 34 | `use int.Int`, exactly as in a theory | 16 | S2-2 | both |
| 35 | `use ref.Ref`, `use array.Array`: types `ref 'a`, `array 'a`, their operations and syntax, from the standard library | 16 | S2-2 | both (the file names `ref.mlw`, `array.mlw` are not shown) |
| 36 | A function definition is introduced with `let`; two arguments | 16 | S2-2 | both |
| 37 | `length` exists; `n` is kept to match the statement | 17 | S2-2 | both |
| 38 | The body as a Hoare triple | 17 | S2-3 | both |
| 39 | `requires { n = length a }`, needed for array bound checks | 17 | S2-3 | both |
| 40 | `requires` all elements non-negative | 17 | S2-3 | both |
| 41 | `ensures { let (sum, max) = result in sum <= n * max }` | 17 | S2-3 | both |
| 42 | `returns { sum, max -> sum <= n * max }` as the alternative | 17 | S2-3 | both |
| 43 | Two local references | 17 | S2-4 | both |
| 44 | The for loop updating max and sum | 17 | S2-4 | both |
| 45 | Returning `!sum, !max` | 17 | S2-4 | both |
| 46 | Not provable without a loop invariant | 17 | S2-5 | both (pause) |
| 47 | The invariant `!sum <= i * !max` (enough because only sum ≤ n × max is required) | 17 | S2-6 | both |
| 48 | `invariant` goes immediately after `do` | 17 | S2-6 | both |
| 49 | No variant needed: for loops terminate | 17 | S2-6 | both |
| 50 | The complete module | 17–18 | S2-6 | screen (two cards) |
| 51 | One VC for max_sum (named "WP max_sum" on this page) | 18 | S2-7 | VO; the name is not shown (Appendix C note 3) |
| 52 | Needs non-linear arithmetic; some SMT solvers fail, others (CVC4) succeed | 18 | S2-7 | both (CVC4 → cvc5, Appendix C note 4) |
| 53 | The code can be executed to test it, before or after proving | 18 | S2-7 | both |
| 54 | Auto-dereference: `let ref x` instead of `let x = ref`; no `!` | 18 | S2-9 | both |
| 55 | The rewritten program: contract unchanged, results named `(sum: int, max: int)` | 18 | S2-9 | both |
| 56 | `<-` instead of `:=`; no `!` in the invariant or the code | 18 | S2-9 | both |
| 57 | Task 2: invert an injective array A on N elements in 0..N−1; B[A[i]] = i | 18 | S3-1 | both |
| 58 | The code is one line | 18 | S3-1 | both |
| 59 | It's a matter of specification and of automation | 19 | S3-1 | VO |
| 60 | `module InvertingAnInjection`, `use int.Int`, `use array.Array` | 19 | S3-6 | screen |
| 61 | Predicates `injective`, `surjective` (pure logic) | 19 | S3-4 | both |
| 62 | Predicate `range` | 19 | S3-4 | both |
| 63 | Lemma: injective ∧ in range ⇒ surjective | 19 | S3-5 | both |
| 64 | A lemma, not an axiom, because provable; needs induction; e.g. in Coq | 19 | S3-5 | both (Coq → Rocq, Appendix C note 5) |
| 65 | `inverting`'s contract and loop invariant | 19 | S3-6 | both |
| 66 | `b` as an argument; a fresh array equally simple | 19 | S3-6 | VO |
| 67 | The whole module | 19–20 | S3-4, S3-5, S3-6 | screen (spread over three cards; S3-6 marks the elision) |
| 68 | VCs discharged automatically thanks to the lemma | 20 | S3-6 | both |
| 69 | Auto-dereference table: `let &x`, `f x`, `x <- ...`, `let ref x` | 76, 195 | S2-10 | both |
| 70 | `&` adds the typing constraint `(x: ref ...)` | 76, 195 | S2-10 | both |
| 71 | Top-level `let/val ref` and `let/val &` are allowed | 76, 195 | S2-10 | screen (note) |
| 72 | Works in logic; such variables can't be introduced inside logical terms | 76, 195 | S2-10 | both |
| 73 | The while-loop example with `let ref x` | 76 | — | *dropped*: duplicates the max_sum rewrite |
| 74 | Pattern matching `(x,&y)` | 76, 195 | S2-10 | screen (table row) |
| 75 | Parameters `(&x: ref int)` and `(ref x: int)`; the type annotation is optional | 76–77, 195 | S2-10 | both |
| 76 | Such parameters stop the argument being dereferenced in logic; pure logical symbols can't take them | 77, 195 | S2-10 | screen (footnote) |
| 77 | Suppression doesn't work mid relation chain (`0 < x :< 17`) | 77, 195 | — | *dropped*: rare edge case needing a custom ref-taking operator |
| 78 | Caller side `g &x`; `&` only on a variable; works in logic | 77, 196 | S2-10 | both |
| 79 | Ref-binders need no `ref.Ref`; the `ref` type, `ref` function and `contents` do; `:=` and `!` need `ref.Ref` | 196 | S2-10 | both |
| 80 | `:=` is fully subsumed by `<-` | 196 | S2-10 | both |
| 81 | Introduced in version 1.2 | 195 | S2-9 | VO |
| 82 | Example file `isqrt.mlw` | 195 | — | *dropped*: distribution path |
| 83 | (checked) Exactly one solution, so the axioms are consistent; answer German | — | S1-9 | both |
| 84 | (checked) `leftof` reads hint 4 as *immediately* left; a loose reading gives 7 solutions | — | S1-6 | both |
| 85 | (checked) The second precondition of max_sum is never needed | — | S2-8 | both |
| 86 | (checked) The stated postcondition of `inverting` is weaker than the task; the invariant gives the rest | — | S3-7 | both |
| 87 | (checked) Without injectivity the invariant breaks and a cell stays unwritten | — | S3-8 | both |

87 rows: 82 from the source pages, of which 77 are communicated and 5 dropped (3 distribution paths, 1 duplicate example, 1 rare edge case); and 5 added by the checks.

---

## Appendix B: Checks

All run with `python3 -I` from `products/why3-guide/check/` (2026-12-15). Why3 itself was not run.

| Script | What it checks | Result |
|---|---|---|
| `part2-einstein.py` | Brute force over all assignments (pruned search over 120⁵ = 24,883,200,000) with `leftof` as immediately left. Exactly one solution; the German owns the fish; 21 of 25 pairs fall to the wildcard. Also the loose reading of hint 4 (anywhere left, neighbours still adjacent). | 4 checks pass. Solution, houses 1–5: Yellow/Norwegian/Water/Dunhill/Cats; Blue/Dane/Tea/Blend/Horse; Red/Englishman/Milk/PallMall/Birds; Green/German/Coffee/Prince/Fish; White/Swede/Beer/BlueMaster/Dogs. Loose reading: 7 solutions, fish owner Dane, German or Norwegian. |
| `part2-maxsum.py` | The program as written on 200,000 random natural-number arrays and 100,000 arrays with negatives: invariant at every loop head (including the exit), postcondition, and that the results are the true sum and max(0, …). Preservation of the invariant from 300,000 arbitrary states satisfying it, without using a[i] ≥ 0. The on-screen trace. | 2,998,810 checks pass. Trace on [3, 7, 2, 5]: (i, sum, max) = (0,0,0), (1,3,3), (2,10,7), (3,12,7), (4,17,7); 17 ≤ 28. |
| `part2-invert.py` | The lemma on every array of length n ≤ 6 with values in 0..n−1 (n^n arrays). The loop on every permutation for n ≤ 7, from arbitrary b: invariant at each head, `injective b` and b[a[i]] = i at exit. The non-injective a = [0, 0]. The pause example. | 58,943 checks pass. a = [2, 0, 3, 1] → b = [1, 3, 0, 2]. With a = [0, 0]: invariant broken, b[1] unwritten. |

Hand argument for S2-8 (the unused precondition), matching the random test: if max < a[i], then sum + a[i] ≤ i·max + a[i] ≤ i·a[i] + a[i] = (i+1)·a[i], using i ≥ 0; otherwise a[i] ≤ max, so sum + a[i] ≤ (i+1)·max. Neither case uses a[i] ≥ 0.

---

## Appendix C: Source notes and corrections

1. **Termination (p.13).** "A program may be non-terminating. (But termination can be proved if we wish.)" is dated. Since version 1.0, termination is checked by default: a loop or recursive call without a variant produces a warning and an unprovable VC, and non-termination must be declared with `diverges` (pp. 107–108; release notes p.196). S0-3 says it the current way.
2. **The prove output (p.16).** `einstein.why Goals G: Valid (1.27s, 989 steps)` names the theory "Goals", but the goal sits in theory `Problem`, and `why3 prove` prints *file theory goal* (as on p.12). Shown as `einstein.why Problem G: Valid (1.27s, 989 steps)`, tagged *example output*; timings vary by machine and version.
3. **The VC's name (p.18 versus p.106).** p.18 says the session shows a VC named `WP max_sum`, while p.106 says each function gets a goal named `f'VC`. The video doesn't name it ("a single verification condition for max_sum").
4. **CVC4 (p.18)** has been succeeded by cvc5; said as "CVC4, since succeeded by cvc5".
5. **Coq (p.19)** is now called Rocq; said once as "Coq, now called Rocq".
6. **An unused precondition (p.17).** The proof of `max_sum` never uses `forall i. ... a[i] >= 0` (Appendix B). It comes from the task's "natural numbers". Said in S2-8 as an observation, not as an error.
7. **A contract weaker than the task (p.19).** The task asks for B[A[i]] = i, but `inverting` only ensures `injective b n`. The missing property follows from the loop invariant at exit; S3-7 adds it as one *illustration* line.
8. **"On the left of" (p.14).** The English hint is ambiguous; `leftof` encodes *immediately* left, and that reading is needed for a unique solution (7 solutions otherwise). Said in S1-6.
9. **Elisions in the source.** p.15 shows only Hint1 and Hint15 ("And so on"); the other 13 are shown on screen in English only (S1-1), not as WhyML, since the source doesn't give their WhyML. p.22's while-loop variant of list search belongs to Part 3.
10. The brief's other known slips (p.12 "Simplify", p.21's missing `use option.Option`, p.27's cast, p.107's `f 3`) fall outside this part's pages.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped across the related outlines named in `../BRIEF.md` (Creusot, Verified Rust, Proving Programs, One Way In, Ten Percent Right, Pause and Build Part 1): 39 files.

- **A stamp for cloning.** Stamps are a signature device (*VERIFIED* stamp; 177 matches). Replaced by a printing roller (S1-4).
- **An odometer counting down the search space.** Listed among the devices to avoid in *Every Call Comes Back*. Replaced by a single counter collapsing to 1, plus the woven solution (S1-9).
- **A sieve filtering candidates by hint.** Used in *Written, Never Run*. Dropped.
- **Threads from a value to what it names, for the inversion.** Used in *Every Time Round* ("threads from each name to what it names"). Replaced by arcs reflected in a mirror line (S3-1).
- **Dots stacked into a triangle and rectangle for a sum.** Used in *Every Time Round* for 1 + … + n. Replaced by cups of height max (S2-1, S2-6).
- **Drawers or a cabinet for a module's contents.** Used in *Before, After, Throughout* (a storage drawer; the prover cabinet) and *Plus One, Proved* (the sample cabinet). Replaced by a three-tier tiffin carrier (S0-2).
- **A turnstile for a contract.** Used in *Before, After, Throughout* and *Never Twice*. Replaced by a sleeve with printed cuffs (S2-3).
- **Pigeonholes for the counting argument.** Used in *Verified Rust* Part 5 and *Pointers with Permits*. The argument is spoken only; the slide shows shadow and light (S3-5).
- **Lamps testing the predicates.** Lamps are common (121 matches; a UV lamp in *Before, After, Throughout*). Replaced by a scorecard (S3-4).
- **Racing lanes for two provers.** Lanes are common (112 matches). Replaced by two status chips on one VC card (S2-7).
