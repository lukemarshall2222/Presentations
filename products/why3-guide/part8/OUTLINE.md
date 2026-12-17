# Prove Once, Clone Many *(working title)*
### Write an algorithm over an abstract operation, prove it once, and make instances by cloning; hide an implementation behind an interface; and find your way round the standard library

*An outline for Part 8 of the Why3 guide series, from `material/Why3-docs.pdf` (Why3 1.9.0), PDF pp. 87–95 (§6.5.6–§6.6). The top of p. 87 (the declaration table and `size_tree`) belongs to Part 7 and is not covered here. A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.*

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and it names no person, publication or event. It never refers to another video. The ideas it leans on (modules and `use`, contracts, loop invariants and variants, lemma functions, goal status) are re-taught on the Toolkit card in S0-2.
- **The promise.** The cold open shows two calculations that look unrelated: 3 to the 13th by repeated squaring, and 7 × 13 by halving and doubling. By the end they are one module, proved once, cloned twice. That is the thesis: in Why3 you write an algorithm against an abstract operation and two laws, prove it once, and every clone only has to check the laws.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S1-8, S2-4, S4-5), each with the 4-second countdown ring. During a countdown only the question shows and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented code and pictures are tagged *illustration*. Code copied from the source is shown exactly; where a listing is longer than 12 lines it is split across slides at a declaration boundary.
- **Recurring elements:**
  - **The paint-by-numbers canvas**: the `Exp` module's three declared symbols drawn as three unpainted regions (S1-1), painted in for the integer clone (S2-1, named callback) and for the addition clone (S2-6, named callback).
  - **The floor of tiles**: one square `Exp` tile repeated into a floor of instances (S0-1, with `tile`), returning as a still callback with every tile labelled and green in S5-1.
  - **The series goal-status chip**: green ✓ *proved*, amber ? *unknown*, red ✗ *invalid*, grey clock *timeout*. Used on the goals a clone generates (S2-3, S2-5, S2-6) and on Main's assertion (S3-6).
  - **The Toolkit card** (S0-2), the series' card for ideas taught elsewhere.
  - The countdown ring.
- **Heavy effects, each used once and for one meaning:**
  - `tile`: one proved module becoming many instances, a whole floor laid from one tile (S0-1). `tile` mirrors alternate copies, so it repeats a symmetric, unlettered tile; the instance labels are plain DOM laid over it afterwards.
  - `starburst`: a clone turning the two axioms into goals, rays bursting out of the axiom key into two new chips (S2-3).
  - `vignette`: verification seeing only the interface, the dark closing in round the `Set` card while the implementation fades into it (S3-1).
  - `contourLines`: the standard library as terrain, each file a hill and each module a named summit on it (S4-1).
  - `lut`: extraction to OCaml, the `mach` panel regraded through a lookup that sends each machine type to its native OCaml type (S4-2).
  - `hue`: the rows where the two division flavours disagree, swung round the colour wheel away from the rows where they agree (S4-6).

  All six are this series' allotment for Part 8. In the ledger each has 11 uses. In the related outlines grepped (Appendix D), `lut` meant substitution (`A[α := B]`) and re-grading old code into new, and `hue` meant recolouring a type for each instance. So here `lut` is kept away from cloning's substitution (it marks extraction only) and `hue` away from instantiation (it marks disagreement).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16:40. 6 sections, 38 beats, 13,023 characters of narration at about 13.5 characters a second (≈ 16:05), plus three 4 s pauses and ≈ 0.6 s gaps. Real eleven_v4 runs have come in 10–25 % under such estimates, so expect 12:30–15 min. Everything important on the pages is kept; nothing needed compressing. |
| **Assumed audience** | A programmer who has written a little WhyML: a function with `requires` and `ensures`, a loop with an invariant, a `use int.Int` at the top. Knows what an algebraic law is (associativity) but not the word *monoid*. Has never cloned a module. |
| **Thesis** | Write the algorithm once against an abstract type, an abstract operation and the laws it needs. Prove it once. Each clone substitutes real symbols and only has to prove the laws, which arrive as goals; everything else is reused, rewritten, not re-proved. The same mechanism checks an implementation against an interface, and the standard library is organised the same way. |
| **One-line close** | "Prove once, clone many." |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Module**, **declared symbol** (a name with a type and no body), **defined symbol** (a name with a body).
- **Axiom**, **lemma**, **lemma function**, **monoid** (a type with an associative operation and a neutral element).
- **Clone**, **substitution**, **instance**, **namespace**.
- **Interface**, **implementation**, **ghost field**, **type invariant**, **witness**, **coercion**, **extraction**.
- **Standard library**, **load path**, **machine integer**, **Euclidean division**, **computer division**, **precondition**.

### Notation on screen
- WhyML code in JetBrains Mono, at most 12 lines at a time, on the series' dark board. Every raw div carries `color: C.text`.
- `->`, `/\`, `\/`, `<>`, `<->` stay as written inside code. Prose and labels use ≤ ≥ ≠ and ⇒. Halves are written 1/2, never as a single glyph.
- Why3 green #4fb37a means *proved*; amber #e0a84a means *unknown*. The three declared symbols of `Exp` keep fixed colours on every slide: `t` slate blue, `one` sand, `mul` coral.
- "Why3" is always written Why3. WhyML is spoken "Why M L". `mach.int.Int63` is spoken "mach dot int dot Int sixty-three".

---

## 1. Opening (2 beats, ≈ 1:05)

### S0-1 Two calculations, one algorithm *(≈ 35 s)*
**VO:** "Three to the power thirteen takes twelve multiplications if you go one at a time. By repeated squaring it takes four turns of a loop. Seven times thirteen can be worked out the same way, by halving one number and doubling the other. These are the same algorithm, run over two different operations. In Why3 you can write that algorithm once, prove it once, and then make as many copies as you like, each for its own operation, without proving the algorithm again."

*Animation, slide S0-1.* Two narrow panels. Left, *3¹³*: three small readouts `p 3 · q 13 · r 1` step through four rows to `r 1594323`. Right, *7 × 13*: two columns, `13 | 7`, `6 | 14`, `3 | 28`, `1 | 56`, and a sum `7 + 28 + 56 = 91`. On "the same algorithm", both panels slide together and their row-by-row motions line up beat for beat: the two are one shape. They fold into one plain square tile marked only by a thin green border. On "as many copies as you like", `tile` (its only use) repeats the square outward into a floor of identical tiles. After the effect settles, plain labels fade onto a few tiles: *int, ×*, *int, +*, and, tagged *illustration*, *strings, concatenation* and *2×2 matrices, product*. The floor stays as a background until S0-2.

### S0-2 Toolkit card *(≈ 30 s)*
**VO:** "Four ideas carry this video. A module groups declarations, and use brings another module in. A contract says what a function requires and what it ensures. A loop carries an invariant, true at every turn, and a variant, a number that shrinks each turn and never goes below zero. And a lemma function is a function whose contract is the lemma: its recursive call is the induction step."

*Animation, slide S0-2.* **The Toolkit card** is drawn line by line by a pen plotter: the pen carriage sweeps across the card and leaves each row behind it, one per idea as it is named:
- `module M … end`, `use int.Int`: *bring a module in*;
- `requires { … }`, `ensures { … }`: *the caller's duty, the function's promise*;
- `invariant { … }`, `variant { … }`: *true every turn; shrinks, stays ≥ 0*;
- `let rec lemma f … ensures { P }`: *the recursive call is the induction step*.

The plotter parks at the edge. The card shrinks to the top-right corner.

---

## 2. A module with holes (11 beats, ≈ 4:45)

### S1-1 Three declared symbols *(≈ 40 s)*
**VO:** "The module is called Exp. It starts with a type t that is only declared: nothing says what it is. A constant one of that type, and a function mul that combines two of its values, are declared with val, so programs and specifications can both use them, and neither has a definition. Two axioms are all we know about them. One is neutral: multiplying by one, on either side, gives x back. That axiom is a chain, so it's two equations. And mul is associative."

*Animation, slide S1-1.* The opening of the module, exactly as in the source:
```
module Exp
  use int.Int
  use int.ComputerDivision
  type t
  val constant one : t
  val function mul t t : t
  axiom one_neutral: forall x. mul one x = x = mul x one
  axiom mul_assoc: forall x y z. mul x (mul y z) = mul (mul x y) z
```
Beside the code, **the paint-by-numbers canvas**: three unpainted regions with thin outlines, numbered and labelled `t`, `one` and `mul` in the fixed colours, only the outlines coloured. Under the canvas the colour key reads *any colour may be used, provided:* and the two axioms appear there as its two rules. On "two equations", the chain `mul one x = x = mul x one` splits in the key into `mul one x = x` and `x = mul x one`.

### S1-2 What the two laws allow *(≈ 35 s)*
**VO:** "Why these two laws? Associativity says the brackets don't matter: x times y, times z, is x times y times z grouped the other way. So a long product can be regrouped however is convenient, and the fast algorithm depends on exactly that. A type with an associative operation and a neutral element is called a monoid. Integers with multiplication are one. Integers with addition are another."

*Animation, slide S1-2.* A hanging mobile: three weights `x`, `y`, `z` hang from two bars. On "grouped the other way" the bars re-hang, so the first pair is now `x`–`y` instead of `y`–`z`. The weights keep their left-to-right order and the mobile still balances: `mul x (mul y z) = mul (mul x y) z`. An empty hook labelled `one` hangs at the end and the balance does not move (neutral). On "called a monoid" the word appears over the mobile; on "integers with multiplication" and "with addition" two small captions hang from it, *int, ×, 1* and *int, +, 0*.

### S1-3 exp, the slow definition *(≈ 35 s)*
**VO:** "Next comes exp, defined by recursion, mostly so it can be used in specifications. x to the zero is one. x to the n is x times x to the n minus one. It requires n to be at least zero, and n is its variant, so the recursion stops. Declared as let rec function, it can be used in code and in logic alike."

*Animation, slide S1-3.*
```
  let rec function exp (x: t) (n: int) : t
    requires { n >= 0 }
    variant  { n }
  = if n = 0 then one else mul x (exp x (n - 1))
```
A folded paper fan opens blade by blade for `exp x 4`: each blade printed `mul x (`, and the last blade printed `one` in sand, then four closing brackets along the rivet. The open fan reads `mul x (mul x (mul x (mul x one)))`. As each blade opens, the `n` on the rivet counts down 4, 3, 2, 1, 0 (the variant).

### S1-4 Lemma: exp_add *(≈ 40 s)*
**VO:** "Two lemmas come with the module, and both need induction, so they're written as lemma functions. The first: x to the n plus m equals x to the n times x to the m. The body only calls itself on n minus one. That call hands the prover the same fact one step down, which is the induction hypothesis. The variant n makes the induction well founded. The function computes nothing; it exists to be proved."

*Animation, slide S1-4.*
```
  let rec lemma exp_add (x: t) (n m: int)
    requires { 0 <= n /\ 0 <= m }
    variant  { n }
    ensures  { exp x (n + m) = mul (exp x n) (exp x m) }
  = if n > 0 then exp_add x (n - 1) m
```
A garland of `n + m` small pennants, each lettered `x`, strung on a cord. A knot is tied after the first `n` pennants: the garland is now two garlands, `exp x n` and `exp x m`, joined by a coral knot `mul`. On "one step down", the first pennant unhooks and the knot slides one place left: the same picture with `n − 1`. The pennant count on the left side ticks 3, 2, 1, 0 (*illustration*, n = 3, m = 2).

### S1-5 Lemma: exp_mul *(≈ 30 s)*
**VO:** "The second: x to the n times m is x to the n, all raised to the power m. Here the induction is on m. With both lemmas in hand, the prover can reason about powers without unfolding exp again and again."

*Animation, slide S1-5.*
```
  let rec lemma exp_mul (x: t) (n m: int)
    requires { 0 <= n /\ 0 <= m }
    variant  { m }
    ensures  { exp x (n * m) = exp (exp x n) m }
  = if m > 0 then exp_mul x n (m - 1)
```
A chocolate bar of `m` rows of `n` squares, each square lettered `x` (*illustration*, n = 4, m = 3). Read square by square it is `exp x 12`. On "raised to the power m", it snaps along its scores into three rows: each row is one `exp x 4` piece, and the three pieces lie side by side as `exp (exp x 4) 3`. On "induction is on m", one row is broken off and set aside, and the bar left is the case for `m − 1`.

### S1-6 fast_exp: contract and state *(≈ 35 s)*
**VO:** "Now the algorithm itself. fast_exp takes x and n, requires n at least zero, and ensures the result is exp x n. So the slow definition is the specification, and the code is the fast way to meet it. It keeps three mutable variables, declared with let ref: p starts as x, q as n, and r as one."

*Animation, slide S1-6.* The first part of `fast_exp`, exactly as in the source:
```
  let fast_exp (x: t) (n: int) : t
    requires { n >= 0 }
    ensures  { result = exp x n }
  = let ref p = x in
    let ref q = n in
    let ref r = one in
```
Three seven-segment readouts light up under the code, one per `let ref` as it is read, labelled `p`, `q`, `r`, showing `x`, `n` and `one` (in sand). A thin green line joins `ensures { result = exp x n }` back up to the `exp` of S1-3 (now a small card in the margin): *the spec is the slow definition*.

### S1-7 fast_exp: the loop *(≈ 45 s)*
**VO:** "While q is positive: if q is odd, multiply r by p. Then square p, and halve q, rounding down. When q reaches zero, r is the answer. The variant is q, which halves every turn. The invariants say that q stays at least zero, and that r times p to the q is always x to the n, the answer we want. Note mod and div here: they come from the integer division module named at the top of Exp."

*Animation, slide S1-7.* The rest of `fast_exp`, exactly as in the source (10 lines):
```
    while q > 0 do
      invariant { 0 <= q }
      invariant { mul r (exp p q) = exp x n }
      variant   { q }
      if mod q 2 = 1 then r <- mul r p;
      p <- mul p p;
      q <- div q 2
    done;
    r
end
```
The loop body sits on a slowly turning carousel: three seats carrying the three assignment lines, one revolution per turn. For x = 3, n = 13 the carousel makes one revolution and stops; as each seat passes the front, the readouts from S1-6 change: `r 1 → 3`, `p 3 → 9`, `q 13 → 6`. On "the integer division module", `use int.ComputerDivision` at the top of the module (shown as a one-line ghosted header above the code) brightens, and `mod` and `div` brighten with it.

### S1-8 Pause: thirteen *(question + 4 s countdown, ≈ 15 s)*
**VO:** "Your turn. With x three and n thirteen, how many times does the loop run, and on which turns does r change?"

*Animation, slide S1-8.* The question on screen: *x = 3, n = 13. How many turns? On which turns does r change?* The three readouts sit frozen at `p 3 · q 13 · r 1`. The countdown ring runs 4 s. Nothing moves.

### S1-9 Answer: thirteen in binary *(≈ 40 s)*
**VO:** "Four turns. q goes thirteen, six, three, one, zero. r changes on turns one, three and four: just where thirteen, written in binary as one one zero one, has a one, read from the right. p goes three, nine, eighty-one, six thousand five hundred and sixty-one, each the square of the one before. And r ends at one million, five hundred and ninety-four thousand, three hundred and twenty-three, which is three to the thirteenth."

*Animation, slide S1-9.* A music-box cylinder with four positions, its pins set at the 1-bits of `1101`. It turns from the right; at each position the comb plucks if there is a pin, and a row is added to a table:

| turn | q | p | r |
|---|---|---|---|
| start | 13 | 3 | 1 |
| 1 | 6 | 9 | 3 |
| 2 | 3 | 81 | 3 |
| 3 | 1 | 6561 | 243 |
| 4 | 0 | 43046721 | 1594323 |

On a plucked turn the `r` cell lights green; on turn 2 there is no pin, nothing is plucked and `r` stays 3. The final `r` gets a label: *= 3¹³*.

### S1-10 Why the invariant holds *(≈ 50 s)*
**VO:** "Why is the invariant true? Count in powers of x. Say r is x to the a, and p is x to the b. Then the invariant says a plus b times q equals n. At the start that's zero plus one times thirteen. When q is odd, one b moves into a. Then b doubles and q halves, and the total is still thirteen. When q is zero, a is thirteen, so r is the answer. The argument used only two facts about mul: associativity, so terms can be regrouped, and that one is neutral. That's why the proof works for any monoid."

*Animation, slide S1-10.* Matchsticks. `r`'s pile is on the left and holds `a` sticks. On the right are `q` bundles, each tied from `b` sticks. Start: no sticks in the pile, 13 bundles of one stick. Each turn, if the bundle count is odd, one bundle is untied into `r`'s pile. Then the remaining bundles are tied together in pairs: there are half as many, each twice as thick. A running caption under the picture keeps the sum:

| a | b | q | a + b·q |
|---|---|---|---|
| 0 | 1 | 13 | 13 |
| 1 | 2 | 6 | 13 |
| 1 | 4 | 3 | 13 |
| 5 | 8 | 1 | 13 |
| 13 | 16 | 0 | 13 |

On "two facts about mul" the two axioms from the S1-1 key appear beside the picture, *regroup* under `mul_assoc` and *start from nothing* under `one_neutral`.

### S1-11 Declared and defined *(≈ 30 s)*
**VO:** "So Exp mixes two kinds of symbol. t, one and mul are declared: a name and a type, nothing more. exp and fast_exp are defined: they have bodies. The lemmas and the loop were proved once, here, for any t, any one and any mul that satisfy the two axioms."

*Animation, slide S1-11.* A sign-writer's board. The five names are painted on it as lettering. `t`, `one` and `mul` are hollow letters, outlines only, in their fixed colours: *declared*. A brush then fills `exp` and `fast_exp` solid: *defined*. A green ✓ chip settles beside each of `exp_add`, `exp_mul` and `fast_exp`, captioned *proved once, for every t, one and mul obeying the two axioms*.

---

## 3. Making instances (10 beats, ≈ 4:05)

### S2-1 Clone with integers *(≈ 35 s)*
**VO:** "To use Exp with integers, clone it. Cloning makes a copy of the module and substitutes symbols as it goes: type t becomes int, one becomes the integer one, and mul becomes ordinary multiplication, written as the operator in brackets. That's the whole module: four lines."

*Animation, slide S2-1.*
```
module ExponentiationBySquaring
  use int.Int
  clone Exp with type t = int, val one = one, val mul = (*)
end
```
Named callback to **the paint-by-numbers canvas**. As each substitution in the `clone` line is read, its region on the canvas is painted in: `t` with *int*, `one` with *1*, `mul` with *×*. The outlines stay visible under the paint.

### S2-2 Two namespaces *(≈ 30 s)*
**VO:** "In val one equals one, the two ones are different names. The one on the left is Exp's constant, the thing being replaced. The one on the right is the name as it stands here, in the module doing the cloning, where use int dot Int brought in the integer one."

*Animation, slide S2-2.* The `clone` line, enlarged. From the left-hand `one` a homing line curves up into a small `Exp` card and lands on `val constant one : t`. From the right-hand `one` a homing line curves the other way, into a small `int.Int` card brought in by `use int.Int`, and lands on its integer constant one. The same happens, more faintly, for `t`/`int` and `mul`/`(*)`. Caption: *left: inside the module being cloned · right: here*.

### S2-3 Axioms become goals *(≈ 45 s)*
**VO:** "And the axioms? A clone turns every axiom into a lemma, a claim to be proved. So this clone produces two goals: that one is neutral for multiplication, and that multiplication is associative. Both are quickly proved. To keep an axiom as an axiom instead, name it in the substitution, as axiom mul_assoc. Why3 can't tell which axioms you meant to keep, so by default it plays safe and asks for proofs of them all."

*Animation, slide S2-3.* The canvas key with its two rules. On "turns every axiom into a lemma", `starburst` (its only use) bursts rays out of the key, and two goal chips land below the clone line, amber ?: `one_neutral` and `mul_assoc`. They turn green ✓ one after the other. On "name it in the substitution", a ghost copy of the line gains `, axiom mul_assoc` at its end (tagged *illustration*). The `mul_assoc` chip folds back into the key and only `one_neutral` is left as a goal.

### S2-4 Pause: a slip of the finger *(question + 4 s countdown, ≈ 20 s)*
**VO:** "Suppose you meant addition but left one as one. Of the two goals this clone produces, which one fails?"

*Animation, slide S2-4.* On screen, tagged *illustration*:
```
clone Exp with type t = int, val one = one, val mul = (+)
```
Below it, two amber ? chips, `one_neutral` and `mul_assoc`. The countdown ring runs 4 s. Nothing moves.

### S2-5 Answer: one is not neutral for addition *(≈ 30 s)*
**VO:** "one_neutral fails: one plus x is never x. mul_assoc still holds, because addition is associative. So the slip shows up at once, as a goal in the clone that can't be proved, not as a wrong answer much later. With this clone, exp two three would come out as seven, not six."

*Animation, slide S2-5.* A dog on a short leash marked `1`: the owner is `x`, the dog is `1 + x`. The owner walks up and down a short track (x = −3 … 3); the dog always walks one step ahead and is never level with the owner. The `one_neutral` chip turns red ✗ and `mul_assoc` turns green ✓. A small sum underneath: `exp 2 3 = 2 + (2 + (2 + 1)) = 7`.

### S2-6 What is not proved again *(≈ 40 s)*
**VO:** "Everything else in Exp comes across without new proof. The lemmas exp_add and exp_mul are not proved again. They arrive in the new module with the substitution applied to their statements, so now they're about integers. exp and fast_exp aren't re-verified either: their types and definitions are rewritten, and you get a fresh fast_exp that takes two integers and returns one. You also don't have to substitute every declared symbol, only the ones you want."

*Animation, slide S2-6.* A moving van pulls up beside a small house labelled `ExponentiationBySquaring`. Four cartons are carried in: `exp_add`, `exp_mul`, `exp` and `fast_exp`, each sealed with green tape that bears the ✓ from S1-11. On each carton the old address label `t` is peeled off and replaced with `int`, and the tape is never cut. The last carton's label reads `fast_exp : int -> int -> int`.

### S2-7 Clone with addition *(≈ 50 s)*
**VO:** "Clone again, this time with zero and addition. Now exp x n adds x to itself n times, which is multiplication, and the goal checks it: exp two three is six. fast_exp becomes the old method of multiplying by halving and doubling. Thirteen times seven: halve thirteen to six, three, one; double seven to fourteen, twenty-eight, fifty-six; strike out the rows where the halved number is even, and add the rest: seven, twenty-eight and fifty-six make ninety-one. The algorithm needed no new proof."

*Animation, slide S2-7.*
```
module Multiplication
  use int.Int
  clone Exp with type t = int, val one = zero, val mul = (+)
  goal G: exp 2 3 = 6
end
```
Named callback to **the paint-by-numbers canvas**: a second canvas beside the first, painted *int*, *0*, *+*. Below it, a two-column tally sheet: `13 | 7`, `6 | 14`, `3 | 28`, `1 | 56`. A pencil line strikes through the `6 | 14` row. The surviving right-hand numbers slide down into `7 + 28 + 56 = 91`. Beside the goal line a chip goes amber ? then green ✓ for `G`.

### S2-8 Defined symbols can be substituted too *(≈ 40 s)*
**VO:** "A clone can also substitute symbols that already have definitions, but only with symbols that have exactly the same definition. That works for logic functions and predicates, inductive and coinductive predicates, algebraic types, immutable records without invariants, range types and floating-point types. Here's a module A with four such definitions: a predicate, a function that uses it, a list type and a record."

*Animation, slide S2-8.* Module A, exactly as in the source:
```
module A
  use int.Int
  predicate pos (n : int) =
    n >= 0
  function abs (n : int) =
    if pos n then n else -n
  type 'a list =
    | Nil
    | Cons 'a (list 'a)
  type r = { a : int; b : string; }
end
```
Beside it, a game of pairs: six face-down cards are laid out, labelled on their backs *logic function / predicate*, *(co)inductive*, *algebraic type*, *immutable record, no invariant*, *range type*, *floating-point type*. As each kind is named, its card turns face up and a matching card turns up beside it with the identical face. Caption: *a pair only matches if the two faces are identical*.

### S2-9 Module B: the same, word for word *(≈ 35 s)*
**VO:** "Module B repeats those definitions. Logic functions and predicates must be the same symbol for symbol. When abs is compared, the substitution of pos is already taken into account, so B's abs, which calls B's pos, matches A's abs, which calls A's pos."

*Animation, slide S2-9.* The first part of module B, exactly as in the source:
```
module B
  use int.Int
  (* logical functions and predicates must be syntactically equal. *)
  predicate pos (n : int) =
    n >= 0
  (* The substitution of pos is taken into account when checking
   * that the definitions are identical. *)
  function abs (n : int) =
    if pos n then n else -n
```
A typing test: B's text is typed over a faint copy of A's, symbol by symbol, and each symbol turns green as it matches. The error counter in the corner stays at 0. On "already taken into account", `pos` inside B's `abs` is joined to A's `pos` by a dashed line labelled *substituted first*, before `abs` is compared.

### S2-10 Same constructors, same fields, same order *(≈ 35 s)*
**VO:** "For an algebraic type, the same definition means the same constructors in the same order. For a record, the same fields in the same order. Then the clone names the four symbols it takes from A. Swap two fields of the record and it's no longer the same definition."

*Animation, slide S2-10.* The rest of module B, exactly as in the source (12 lines shown; the closing `end` follows):
```
  (* For algebraic types, same definition means same constructors
   * in the same order. *)
  type 'a list =
    | Nil
    | Cons 'a (list 'a)
  (* Similarly records' fields must be in the exact same order. *)
  type r = { a : int; b : string; }
  clone A with
   predicate pos,
   function abs,
   type list,
   type r
```
Each definition is shown as a resistor with coloured bands, one band per constructor or field, in order: `list` has two bands (`Nil`, `Cons`), and `r` has two (`a : int`, `b : string`). A's resistors and B's have identical bands. On "swap two fields", an *illustration* resistor `{ b : string; a : int }` appears with its bands reversed. Its value reads differently, and it gets a red ✗ *not the same definition*.

---

## 4. Interfaces (6 beats, ≈ 2:30)

### S3-1 A high-level view *(≈ 35 s)*
**VO:** "Cloning also powers module interfaces. An interface is a high-level view of a module. When other code is verified, only the interface is used, and cloning checks that the implementation really matches it. When the program is extracted to run, the real implementation is what goes into it."

*Animation, slide S3-1.* Two cards: `Set` (the interface, short) and `ListSet` (the implementation, long and dense). On "only the interface is used", `vignette` (its only use) closes the dark in round the `Set` card, and `ListSet` fades into the shadow. On "cloning checks", a thin dashed line runs from `ListSet` to `Set` with a green ✓ chip on it. On "extracted to run", the vignette opens again, and an arrow labelled *extraction* runs from `ListSet` out to the frame edge.

### S3-2 The interface: Set *(≈ 40 s)*
**VO:** "Here's the interface: sets of integers. Type t is abstract, with one field, contents, a finite set of integers. Meta coercion function contents lets you write a value s wherever a set is expected; Why3 reads it as contents s. So result equals empty means the result's contents is the empty set. empty, add and mem are declared with val: only their contracts, no code."

*Animation, slide S3-2.*
```
module Set
  use set.Fset
  type t = abstract { contents : fset int }
  meta coercion function contents
  val empty () : t
    ensures { result = empty }
  val add (x : int) (s : t) : t
    ensures { result = add x s }
  val mem (x : int) (s : t) : bool
    ensures { result <-> mem x s }
end
```
A pneumatic tube runs behind the code. On "wherever a set is expected", the `result` in `ensures { result = empty }` drops into the tube with a soft thump and arrives at the other end as `contents result` (the inserted word in grey), then slides back into place. The same happens to `s` in `add x s`.

### S3-3 The implementation: ListSet *(≈ 45 s)*
**VO:** "The implementation is ListSet, and colon Set after its name says which interface it implements. A set is a record with two fields: a ghost field contents, the set it stands for, used only in proofs; and an ordinary list. Two type invariants tie them together: a number is in contents exactly when it's in the list, and the list is sorted. The by clause gives a witness, an empty set with an empty list, which shows that such a record can exist."

*Animation, slide S3-3.* The head of `ListSet`, exactly as in the source:
```
module ListSet : Set
  use int.Int
  use set.Fset
  use list.List
  use list.Mem
  use list.SortedInt
  type elt = int
  type t = { ghost contents : fset elt; list : list elt }
  invariant { forall x. Fset.mem x contents <-> mem x list }
  invariant { sorted list }
  by { contents = empty; list = Nil }
  meta coercion function contents
```
A flower-seed packet. The picture printed on the front is the ghost field (`contents`, drawn faint, *for proofs only*) and the seeds inside are the `list`. On the first invariant, each seed is matched to a flower in the picture by a thin line, one to one. On "sorted", the seeds line up by number. On "witness", an empty packet with a blank picture is held up: an empty picture and no seeds still satisfy both rules.

### S3-4 empty and add *(≈ 35 s)*
**VO:** "empty builds the empty record. add_list puts x into a sorted list: it requires a sorted list, and ensures the result holds exactly the old elements plus x, still sorted. Its body isn't given here. add updates both fields: contents gets x added, and the list goes through add_list."

*Animation, slide S3-4.*
```
  let empty () =
    { contents = empty; list = Nil }
  let rec add_list x ys
    requires { sorted ys }
    variant { ys }
    ensures { forall y. mem y result <-> mem y ys \/ y = x }
    ensures { sorted result }
  = ...
  let add x s
    ensures { result = add x s }
  =
    { contents = add x s.contents; list = add_list x s.list }
```
A team bench with numbered jerseys sitting in order, 1, 4, 7 (*illustration*). On "puts x into a sorted list", player 5 walks along and sits between 4 and 7, and the others shuffle up. A small note on `= ...`: *body not shown*.

### S3-5 mem *(≈ 25 s)*
**VO:** "mem_list tests membership in a sorted list, again with only its contract shown, and mem asks it about the record's list. Every one of these functions must keep the two invariants, and the clone checks each against the interface's contract."

*Animation, slide S3-5.*
```
  let rec mem_list x ys
    requires { sorted ys }
    variant { ys }
    ensures { result <-> mem x ys }
  = ...
  let mem x s =
    mem_list x s.list
end
```
A finger runs down a phone book in which the entries are numbers in order, 1, 2, 3, 7, 9, looking for 4 (*illustration*). It stops at 7 without reading further, since the entries are sorted, and the answer is *false*. On "checks each against the interface's contract", three green ✓ chips appear beside `empty`, `add` and `mem`, each joined by a dashed line to its `val` in `Set`.

### S3-6 Main sees the front *(≈ 45 s)*
**VO:** "Main uses ListSet. It adds one, two and three, then asks whether three and four are members. The assert says true and false. To prove it, the prover sees only Set's contracts: add puts x in the set, mem tests membership. ListSet's invariants about sorted lists never enter these goals, so the goals stay small. But when Main is extracted, it's ListSet's list code that runs."

*Animation, slide S3-6.*
```
module Main
  use ListSet
  let main () =
    let s = empty () in
    let s = add 1 s in
    let s = add 2 s in
    let s = add 3 s in
    let b1 = mem 3 s in
    let b2 = mem 4 s in
    assert { b1 = true /\ b2 = false };
    (b1, b2)
end
```
A tapestry hangs beside the code. Its front shows a clean picture, the three `Set` contracts, labelled *what the prover sees*. The `assert` gets its goal chip: amber ?, then green ✓. On "when Main is extracted", the tapestry turns over. Its back is the knotted working of the weave, `add_list` and `mem_list` threads in a sorted row, labelled *what runs*. It turns back to the front.

---

## 5. The standard library (8 beats, ≈ 3:50)

### S4-1 file.Module *(≈ 40 s)*
**VO:** "Why3 comes with a standard library of general-purpose modules, for logic, for programs, or both, and you can browse it on the Why3 website. Each file holds one or more modules. To use or clone module M from a file called f dot m l w, write f dot M. That works anywhere, because the library is on Why3's default load path. So use int dot Int brings in the integers, and use array dot Array brings in arrays."

*Animation, slide S4-1.* `contourLines` (its only use) draws a terrain of rounded hills in faint lines. Each hill is labelled with a file name: `int.mlw`, `array.mlw`, `list.mlw`, `set.mlw`, `map.mlw`. On "one or more modules", summit markers appear on the `int` hill: `Int`, `Abs`, `EuclideanDivision`, `ComputerDivision`, `Power`. On "write f dot M", the reference `int.Int` is written beside the map like a grid reference, and a dotted route runs from the label to the `Int` summit on the `int` hill. The two lines appear at the bottom:
```
use int.Int
use array.Array
```
The address *https://www.why3.org/stdlib/* sits small in the lower corner.

### S4-2 Machine arithmetic *(≈ 40 s)*
**VO:** "The integers in int dot Int are mathematical: they never overflow. For code that runs on a machine, a sub-folder called mach models machine arithmetic. mach dot int dot Int sixty-three gives sixty-three-bit integers, and mach dot array dot Array sixty-three gives arrays indexed by them. When the code is extracted to OCaml, their types and operations map straight onto OCaml's native ones."

*Animation, slide S4-2.*
```
use mach.int.Int63
use mach.array.Array63
```
On the left, `int` drawn as a number line running off both edges, labelled *mathematical: unbounded*. On the right, `Int63` drawn as the same line cut at two ends, labelled *machine: bounded*. On "extracted to OCaml", a two-row lookup card appears, `Int63 → OCaml int`, `Array63 → OCaml array` (*illustration*). `lut` (its only use) regrades the `mach` panel through that lookup, from the Why3 board's palette into a second palette tagged *OCaml*, as if the code were passing through the card.

### S4-3 The int library *(≈ 45 s)*
**VO:** "The int library has many modules. int dot Int is the main one: addition, multiplication and comparisons. Around it are absolute value, minimum and maximum, induction schemes, sums, factorial, Fibonacci, and the two division modules, both built on absolute value. And look at Power: it's built on Exponentiation, which is built on a general monoid. The library proves once and clones many, too."

*Animation, slide S4-3.* The module dependencies of the int library, redrawn from the source's figure as a pedigree chart. Each module is a name plate; each line goes up from a module to the modules it is built on.
- `int.Int`, with `algebra.OrderedUnitaryCommutativeRing` above it.
- `int.Abs`, with `int.EuclideanDivision` and `int.ComputerDivision` below it.
- `int.MinMax` → `relations.MinMax`; `int.Lex2` → `relations.Lex`.
- `int.Exponentiation` → `algebra.Monoid`; `int.Power` → `int.Exponentiation`.
- `int.SimpleInduction`, `int.Induction`, `int.HOInduction`.
- `int.Fibonacci`, `int.Div2`, `int.NumOf`, `int.Sum`, `int.SumParam`, `int.Fact`, `int.Iter`.
- `int.IntInf` → `relations.TotalOrder`; `int.WFltof` → `relations.WellFounded`.

The plates light as each is named. On "look at Power", the line `int.Power → int.Exponentiation → algebra.Monoid` lights green, and a small paint-by-numbers swatch (a callback to the canvas) appears beside `algebra.Monoid`.

### S4-4 Two ways to divide *(≈ 35 s)*
**VO:** "Division comes in two flavours. In int dot EuclideanDivision, the remainder is never negative. int dot ComputerDivision matches C, Java and OCaml: the quotient is rounded toward zero, so the remainder takes the sign of the number being divided. Both satisfy x equals y times the quotient, plus the remainder, with the remainder smaller than y in size."

*Animation, slide S4-4.* A paper trimmer with a strip marked off in units, and the exact quotient as a cut mark (*illustration*, 7 ÷ 2 = 3 1/2). With the Euclidean blade the cut falls so that the leftover piece is never negative. With the computer blade the fraction is trimmed off toward zero. For 7 ÷ 2 both blades land at 3, with a leftover of 1. The identity sits underneath in plain text: *x = y · div x y + mod x y, |mod x y| < |y|*.

### S4-5 Pause: minus seven *(question + 4 s countdown, ≈ 15 s)*
**VO:** "Now divide minus seven by two. In each flavour, what are the quotient and the remainder?"

*Animation, slide S4-5.* On screen: *−7 divided by 2. Euclidean: quotient? remainder? Computer: quotient? remainder?* The trimmer from S4-4 rests on the strip unmoved. The countdown ring runs 4 s. Nothing moves.

### S4-6 Answer: where they part *(≈ 45 s)*
**VO:** "Euclidean: minus four, remainder one, because the remainder can't be negative. Computer: minus three, remainder minus one, rounding toward zero. Both make minus seven. With a negative divisor, seven by minus two gives minus three and one in both. Minus seven by minus two gives four and one, against three and minus one. The two agree whenever both numbers are positive, which is why fast_exp, which only ever divides a non-negative q by two, doesn't care which it uses."

*Animation, slide S4-6.* A thermometer below zero for −7: the Euclidean reading drops to the mark −8 (quotient −4) and climbs back +1; the computer reading rises to −6 (quotient −3) and drops back −1. Then a table:

| x by y | Euclidean div, mod | Computer div, mod |
|---|---|---|
| 7 by 2 | 3, 1 | 3, 1 |
| −7 by 2 | −4, 1 | −3, −1 |
| 7 by −2 | −3, 1 | −3, 1 |
| −7 by −2 | 4, 1 | 3, −1 |

On "against", `hue` (its only use) swings the two rows where the flavours disagree (−7 by 2, −7 by −2) round the colour wheel to rose, and the agreeing rows stay in the board's colours. On "doesn't care", a small `fast_exp` card with `mod q 2`, `div q 2` and `0 <= q` slides into the agreeing rows.

### S4-7 Division in program code *(≈ 45 s)*
**VO:** "Can program code divide? You may read that these two modules give no division for programs, and that you need mach dot int dot Int instead. In the library as it stands, both modules also declare program versions of div and mod, each requiring a divisor that isn't zero. That's how fast_exp can write div q two and mod q two in its loop: the precondition, two isn't zero, is trivial. mach dot int dot Int adds the familiar infix forms, x slash y and x percent y, with the same precondition."

*Animation, slide S4-7.* The claim *these modules give no division for programs; use mach.int.Int* appears in grey italics. An erratum slip is pasted over it: *both also declare program `div` and `mod` with `requires { y <> 0 }`*. Below the slip, the shape of those declarations, tagged *illustration (shape of the library's declaration)*:
```
val div (x y: int) : int
  requires { y <> 0 }
  ensures  { result = div x y }
```
Beneath that, the loop lines `if mod q 2 = 1 …` and `q <- div q 2` with a green ✓ chip for `2 <> 0`. Last, `x / y` and `x % y`, each with a small `y <> 0` tag hanging under its operator, labelled `mach.int.Int`.

### S4-8 Arrays *(≈ 40 s)*
**VO:** "Arrays live in array dot Array, built on int dot Int and on maps. a bracket i reads a cell, and a bracket i, arrow, e writes one, each with a precondition that i is a valid index. a dot length is the length. make l v builds a fresh array of length l with every cell set to v. Around Array sit modules for sorted arrays, swaps and permutations, equality, sums, counting, inversions, and conversion to lists and sequences."

*Animation, slide S4-8.* Code fragments in a column: `a[i]`, `a[i] <- e`, `a.length`, `make l v`, each with a one-line caption (*read, index checked*, *write, index checked*, *length*, *l cells, all v*). On the right, the source's figure for the array library is redrawn as a constellation: `array.Array` is the bright star in the middle, joined up to `int.Int` and `map.Map`. Around it, dimmer stars light as their group is named, and each is joined to what it is built on:
- `ArraySwap`, `ArrayExchange`, `ArrayPermut`, `ArrayEq`, linked to `map.MapExchange`, `map.MapPermut` and `map.MapEq`;
- `Sorted`, `IntArraySorted` (→ `map.MapSorted`), `Init`;
- `ArraySum` (→ `int.Sum`), `NumOf` (→ `int.NumOf`), `NumOfEq`, `Inversions`;
- `ToList` (→ `list.List`, `list.Append`), `ToSeq` (→ `seq.Seq`).

---

## 6. Close (1 beat, ≈ 0:25)

### S5-1 Prove once, clone many *(≈ 35 s)*
**VO:** "One module, Exp, proved once against two laws. Cloned with multiplication, it computes powers. Cloned with addition, it multiplies. Each clone only had to check the two laws. Interfaces use the same mechanism to keep proofs small, and the standard library is built the same way. Prove once, clone many."

*Animation, slide S5-1.* Callback to **the floor of tiles** from S0-1, as a still with no effect. Each tile is now labelled and carries a chip: *int, ×* ✓ ✓ (its two law goals), *int, +* ✓ ✓ and goal `G` ✓, *Set ← ListSet* ✓, *int.Power ← int.Exponentiation* ✓. The untried *illustration* tiles stay plain. The title *Prove Once, Clone Many* settles over the floor.

---

## Runtime estimate

| Section | Beats | ≈ time |
|---|---|---|
| 1. Opening | 2 | 1:05 |
| 2. A module with holes | 11 | 4:45 |
| 3. Making instances | 10 | 4:05 |
| 4. Interfaces | 6 | 2:30 |
| 5. The standard library | 8 | 3:50 |
| 6. Close | 1 | 0:25 |
| **Total** | **38** | **≈ 16:40** (narration 13,023 characters ≈ 16:05 at 13.5 cps, three 4 s pauses, 0.6 s gaps) |

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part8/video/src`: `script.mjs` (TITLE, SLUG `why3-guide-part8`, 6 chapters) with the narration in `script/p1.mjs` (chapters 0–1) and `script/p2.mjs` (chapters 2–5); `model.ts` (the 3¹³ trace, the a + b·q rows, the 7 × 13 tally, `exp 2 3` in both addition clones, the division table and Main's result, computed and asserted at load against the results of `check/part8-exp.py`, `part8-division.py` and `part8-listset.py`, all three re-run and passing); `scenes/_shared.tsx` (helpers, the source code shown, the canvas, the floor of tiles); `scenes/a.tsx` (S0001–S0105), `b.tsx` (S0106–S0111), `c.tsx` (S0201–S0210), `d.tsx` (S0301–S0306), `e.tsx` (S0401–S0501), `index.ts` and `thumb.tsx`. Caption forms are in `tools/meta.mjs` `WRITTEN`. The page is `part8/storyboard/index.html`.
- **Size.** 38 scenes (S0001 … S0501, one per beat), 244 stills, estimated runtime **18:07** (narration 17:33 at 13.5 characters a second, including the three 4 s pauses, plus bumpers and gaps). The outline's 16:40 left out the tool's punctuation pauses and the bumpers.
- **Narration.** The outline's VO with cue marks; nothing cut and no sentence reworded. Identifiers are written as spoken ("fast exp", "exp add", "mul assoc", "List Set", "f dot m l w") and mapped back for captions.
- **Deviations from the animation blocks:**
  - S0-1: the panels slide side by side (not on top of each other) so their rows can flash in step; the floor returns in S0-2 as plain drawn tiles that fade out.
  - S1-3: three closing brackets and a fourth blade lettered `mul x`, not four brackets and `mul x (`: `mul x (mul x (mul x (mul x one)))` has three.
  - S1-4: all three pennants leave one after another, and the garland re-hangs, so the count reaches 0.
  - S1-5: the three pieces are stacked with gaps, not laid end to end, so each reads as one `exp x 4`.
  - S1-10: one bundle is untied on "one b moves into a", the pairs are tied on "Then b doubles"; the remaining turns play quickly after it.
  - S2-3: the two chips land on "two goals", just after the burst. S2-7: the chip for `G` turns green on "exp two three is six".
  - S2-6: the cartons' tape reads *proved once*; the type `int -> int -> int` is a caption under the house, as it doesn't fit a label.
  - S2-8: the card faces carry small example definitions, tagged *illustration*. S2-9: A's two definitions also stand in their own card, for the dashed line to `pos` to land on.
  - S3-1: the two cards are tagged *shortened*. S3-2: the changed lines appear in their own cards at the tube's outlet, and the source card stays as it is.
  - S4-1: the hills can't be given peaks (see effects), so the file names and summit markers are drawn on top of the terrain.
  - S4-3: `IntInf` and `WFltof` light with the induction group and `Lex2` with minimum and maximum, since the narration doesn't name them. The swatch beside `algebra.Monoid` is unlettered at that size.
  - S4-4 and S4-5: the strip is 7 long on a scale marked in 2s, and the leftover piece is labelled *left 1*.
  - S4-6: the `fast_exp` card stops beside the 7 by 2 row, so it covers no number.
  - S4-8: the links down to the built-on modules run beside the names, one colour per module.
  - S5-1: the two law chips are named *neutral* and *assoc*, the others *matches* and *cloned*.
- **Effects.** All six used once, with the outline's meaning and no swaps: `tile` S0-1, `starburst` S2-3, `vignette` S3-1, `contourLines` S4-1, `lut` S4-2, `hue` S4-6. Notes:
  - `tile` fills its whole canvas at once, so a growing CSS mask lays the floor outward; a nearly transparent margin round the tile gives the gaps.
  - `starburst` paints opaque rays over its source, so it sits behind the key under a radial mask.
  - `vignette` runs in `alpha` mode; in `color` mode its rectangle showed against the board.
  - `contourLines` draws its own random terrain.
  - `lut` has no strength parameter, so the regraded panel is wiped in over the plain one.
  - `hue` wraps the two disagreeing rows separately.
- **`series.tsx`.** Two limits worked around in `scenes/_shared.tsx`, file not edited: `Code` colours line by line, so a comment spanning two lines loses its comment colour (a `com` option in the local `CodeBox` draws those lines); and its title and tag are 0.72 × the code size, under 24 px on most cards (`CodeBox` puts them in a 24 px header strip).

---

**Video (2026-12-16).** `out/why3-guide-part8.mp4`, 16:41, 1920×1080 at 30 fps, 6 chapters, 38 scenes. It was voiced by Clyde on eleven_v4 (about 13,063 characters). The storyboard was rebuilt at the voiced timing (244 stills). The three countdowns are silent, and only the ring moves during them. Two misheard lines were reworded and re-voiced (S1-5 'the second exponent', S2-5 'the associativity goal'). Fixed before the render: the plotter on S0-2 no longer strikes through its own text, the implementation side stays in view at the end of S3-6, and the division labels on S4-4 are inside the frame. It plays from `deck/`.

## Appendix A. Coverage

Every point on PDF pp. 87–95 (§6.5.6–§6.6), with where the video communicates it. *VO* = spoken; *screen* = shown.

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | Declaration table (programs / ghost / logic) and the two missing combinations | 87 | — | *dropped*: belongs to the previous topic (function declarations), outside this part's range |
| 2 | `let rec size_tree … with size_forest` | 87 | — | *dropped*: same, outside this part's range |
| 3 | Cloning makes an instance of a module by substituting some of its declarations with other symbols | 87 | S2-1 | both |
| 4 | Purpose: implement and verify once, reuse in various contexts (integers, floating-point numbers, matrices…) | 87 | S0-1, S5-1 | both (matrices and strings on screen as *illustration*) |
| 5 | `Exp` starts with a monoid: abstract `type t`, `val constant one`, `val function mul` | 87–88 | S1-1, S1-2 | both |
| 6 | `use int.Int`, `use int.ComputerDivision` at the top of `Exp` | 87 | S1-1, S1-7 | both |
| 7 | Axioms `one_neutral` (a chain: two equations) and `mul_assoc` | 88 | S1-1, S1-2 | both |
| 8 | `exp`: `let rec function`, requires n ≥ 0, variant n, recursive definition | 88 | S1-3 | both |
| 9 | `exp` is "mostly for the purpose of specification" | 88 | S1-3, S1-6 | both |
| 10 | The lemmas need induction, so they are lemma functions | 88 | S1-4 | both |
| 11 | `exp_add`: contract, variant n, recursive call as induction | 88 | S1-4 | both |
| 12 | `exp_mul`: contract, variant m, recursive call | 88 | S1-5 | both |
| 13 | `fast_exp`: requires/ensures `result = exp x n` | 88 | S1-6 | both |
| 14 | `let ref p/q/r` | 88 | S1-6 | both |
| 15 | The loop: `mod q 2 = 1`, `p <- mul p p`, `q <- div q 2`; returns `r` | 88 | S1-7, S1-9 | both |
| 16 | Loop invariants `0 <= q`, `mul r (exp p q) = exp x n`; variant `q` | 88 | S1-7, S1-10 | both |
| 17 | `Exp` mixes declared symbols (t, one, mul) and defined symbols (exp, fast_exp) | 88 | S1-11 | both |
| 18 | Instance by substituting some declared symbols, "not necessarily all of them" | 88 | S2-6 | VO |
| 19 | `ExponentiationBySquaring`: `clone Exp with type t = int, val one = one, val mul = (*)` | 88–89 | S2-1 | both |
| 20 | In `val one = one`, left side = namespace of the cloned module, right side = current namespace | 89 | S2-2 | both |
| 21 | A clone turns every axiom into a lemma; this clone generates two VCs | 89 | S2-3 | both |
| 22 | Keep an axiom by naming it in the substitution (`axiom mul_assoc`) | 89 | S2-3 | both (the full line on screen as *illustration*) |
| 23 | Why3 can't tell which axioms to prove, so it proves all by default (the safe path) | 89 | S2-3 | VO |
| 24 | Lemmas proved in the cloned module are not re-proved; the substitution is applied to their statements; they're part of the new namespace | 89 | S2-6 | both |
| 25 | Defined functions are not re-proved; substitution applied to argument types, return type and definition; a fresh `fast_exp : int -> int -> int` | 89 | S2-6 | both |
| 26 | Russian multiplication: `clone Exp with type t = int, val one = zero, val mul = (+)`, `goal G: exp 2 3 = 6` | 89 | S2-7, S0-1 | both |
| 27 | Defined symbols can be substituted by symbols with exactly the same definition: logic functions and predicates, (co)inductives, algebraic types, immutable records without invariants, range and floating-point types | 89 | S2-8 | both |
| 28 | Module A (pos, abs, `'a list`, record r) | 89 | S2-8 | screen; VO names the four |
| 29 | Logic functions and predicates must be syntactically equal | 89 | S2-9 | both |
| 30 | The substitution of `pos` is taken into account when checking `abs` | 89 | S2-9 | both |
| 31 | Algebraic types: same constructors in the same order | 90 | S2-10 | both |
| 32 | Records: same fields in the exact same order | 90 | S2-10 | both |
| 33 | `clone A with predicate pos, function abs, type list, type r` | 90 | S2-10 | screen; VO "names the four symbols" |
| 34 | Interfaces: verification uses only a high-level view | 90 | S3-1 | both |
| 35 | Correspondence between implementation and interface is checked by cloning | 90 | S3-1, S3-5 | both |
| 36 | Extraction still uses the actual implementation | 90 | S3-1, S3-6 | both |
| 37 | `Set`: `type t = abstract { contents : fset int }` | 90 | S3-2 | both |
| 38 | `meta coercion function contents` | 90 | S3-2, S3-3 | both |
| 39 | `val empty`, `val add`, `val mem` with their ensures | 90 | S3-2 | both |
| 40 | `module ListSet : Set` (implementation of an interface) | 90 | S3-3 | both |
| 41 | Its `use`s, `type elt = int`, record with ghost `contents` and `list` | 90 | S3-3 | both |
| 42 | Two type invariants (membership agrees; list sorted) | 90 | S3-3 | both |
| 43 | Witness `by { contents = empty; list = Nil }` | 90 | S3-3 | both |
| 44 | `empty`, `add_list` (requires sorted, variant, two ensures; body elided), `add` | 91 | S3-4 | both (*body not shown* note) |
| 45 | `mem_list` (body elided), `mem` | 91 | S3-5 | both |
| 46 | `Main`: adds 1, 2, 3; `mem 3`, `mem 4`; `assert { b1 = true /\ b2 = false }` | 91 | S3-6 | both |
| 47 | Verifying `main` sees only `Set`'s specification; VCs not polluted by ListSet's invariants | 91 | S3-6 | both |
| 48 | During extraction, ListSet's code is used | 91 | S3-6 | both |
| 49 | Standard library: general-purpose modules for logic and/or programs | 91 | S4-1 | VO |
| 50 | Browsable online at https://www.why3.org/stdlib/ | 91 | S4-1 | both |
| 51 | Each file contains one or several modules; `file.M` to use or clone M from `file.mlw` | 91 | S4-1 | both |
| 52 | Library files are on the default load path | 91 | S4-1 | VO |
| 53 | `use int.Int`, `use array.Array` | 91 | S4-1 | screen |
| 54 | Sub-directory `mach/` models machine arithmetic: `use mach.int.Int63`, `use mach.array.Array63` | 91–92 | S4-2 | both |
| 55 | Mapped to native OCaml types and operations on extraction to OCaml | 92 | S4-2 | both |
| 56 | int (mathematical) vs mach.int (bounded) | 92 (implied) | S4-2 | both |
| 57 | The int library's module dependencies (Fig. 6.1) | 92–93 | S4-3 | screen, every module; VO names the groups |
| 58 | int.Int: addition, multiplication, comparisons | 93 | S4-3 | VO |
| 59 | Division in two flavours: EuclideanDivision (remainder never negative) vs ComputerDivision (as C, Java, OCaml) | 93 | S4-4, S4-5, S4-6 | both |
| 60 | "These modules do not provide any division or modulo operations to be used in programs" | 93 | S4-7 | both, corrected (Appendix C.1) |
| 61 | `mach.int.Int` provides `x / y` and `x % y` with proper preconditions | 93 | S4-7 | both |
| 62 | The array library's module dependencies (Fig. 6.2) | 94 | S4-8 | screen, every module; VO names the groups |
| 63 | array.Array: `a[i]`, `a[i] <- e` with index preconditions | 94 | S4-8 | both |
| 64 | `a.length` | 94–95 | S4-8 | both |
| 65 | `make l v` | 95 | S4-8 | both |
| 66 | `use import`, `use export`, `scope` | — | — | *dropped*: not on these pages (only plain `use` appears); taught with modules elsewhere in the series |
| 67 | Cross-reference to extraction to OCaml | 92 | — | *dropped*: a cross-reference only; the video says "extracted to OCaml" without pointing anywhere |

67 rows: 63 covered, 4 dropped. Two are dropped because they belong to the previous part's pages, one because it's a bare cross-reference, and one (row 66) because use/import/export/scope are covered only as far as these pages show them, and they show only plain `use`.

---

## Appendix B. Checks

Why3 is not installed and must not be. Everything that can be computed was checked with Python scripts in `products/why3-guide/check/` (run with `python3 -I`):

- **`part8-exp.py`: 124,324 checks pass.**
  - Implements `exp` (both the loop and the source's recursion), `exp_add`, `exp_mul` and `fast_exp` over four instances: int with 1 and ×, int with 0 and + (Russian multiplication), and as *illustrations* strings with "" and concatenation (not commutative), and 2×2 integer matrices with the identity and matrix product. For each, both axioms are tested on 300 random triples, `exp_add` and `exp_mul` for n, m in 0..8, and `fast_exp = exp` for n in 0..8 and n = 13, 31, 32, 100.
  - At every loop head of every `fast_exp` run, it checks both invariants (`0 <= q` and `mul r (exp p q) = exp x n`) and that the variant `q` strictly decreases and stays ≥ 0.
  - The S1-9 trace for 3¹³: q = 13, 6, 3, 1, 0; p = 3, 9, 81, 6561, 43046721; r = 1, 3, 3, 243, 1594323 = 3¹³. That is 4 turns, with r changing on turns 1, 3 and 4, and 13 = 1101 in binary.
  - The S1-10 exponent rows (a, b, q) = (0,1,13), (1,2,6), (1,4,3), (5,8,1), (13,16,0), with a + b·q = 13 on every row.
  - The S2-7 trace for 7 × 13 in the (0, +) clone: p = 7, 14, 28, 56; r = 0, 7, 7, 35, 91. Also goal `G`: exp 2 3 = 6.
  - The S2-4 pause clone (`one = 1`, `mul = +`): `one_neutral` fails for every x tried (1 + x ≠ x for x in −1000..1000), and `mul_assoc` holds on all of −8..8³. exp 2 3 = 7. As a side note, not used on screen: `fast_exp`'s loop invariant is already false on entry in that clone.
- **`part8-division.py`: 21,066 checks pass.**
  - Implements Euclidean division (remainder ≥ 0) and computer division (quotient truncated toward zero) for x in −60..60, y in −12..12, y ≠ 0. For both it checks x = y·div + mod and |mod| < |y|. It checks that the Euclidean mod is never negative, that the computer mod has the sign of x, and that the two agree whenever x ≥ 0 and y > 0.
  - The S4-6 table: 7 by 2 → (3, 1) both; −7 by 2 → (−4, 1) vs (−3, −1); 7 by −2 → (−3, 1) both; −7 by −2 → (4, 1) vs (3, −1).
  - For q in 0..9999, `div q 2` and `mod q 2` agree in both flavours, which is why `fast_exp` doesn't care.
- **`part8-listset.py`: 766,935 checks pass.**
  - Simulates `ListSet` with one plausible body each for `add_list` and `mem_list`; the source elides both. After every operation in 3,000 random runs of up to 25 inserts, it checks both type invariants (contents agrees with the list; the list is sorted, ≤ as in `list.SortedInt`). It checks `add_list`'s two postconditions and the `Set` contracts of `empty`, `add` and `mem`.
  - `Main` returns (true, false) with list [1, 2, 3], so the assertion holds.
- **Narration length.** The 38 VO paragraphs total 13,023 characters (counted by script from the `**VO:**` lines), ≈ 16:05 at 13.5 characters a second.

What is **not** machine-checked: that Why3 1.9.0 proves the clone goals, or that `fast_exp` verifies (both are stated in the source); the exact name and form of the stdlib's program `div`/`mod` (read from the stdlib source, Appendix C.1); and that `ListSet`'s real elided bodies are like the simulated ones. The checks verify the contracts, not the bodies.

---

## Appendix C. Source notes and corrections

1. **p. 93, division in programs: the sentence is outdated.** The source says int.EuclideanDivision and int.ComputerDivision "do not provide any division or modulo operations to be used in programs" and sends you to `mach.int.Int`. Yet its own `fast_exp` (p. 88) uses `use int.ComputerDivision` and calls `mod q 2` and `div q 2` in program code.
   - The standard library's `int.mlw` declares, in both modules, program symbols `val div (x y:int) : int requires { y <> 0 } ensures { result = div x y }` and the same for `mod`, overloading the logic functions. This was read in the Why3 1.8.2 source, as packaged by Debian; the 1.9.0 source was not at hand.
   - Program-symbol overloading arrived in Why3 1.0, according to its change log.
   - So `fast_exp`'s use is legitimate: the precondition `2 <> 0` is trivial.
   - `mach.int.Int` does `use export int.ComputerDivision` and adds infix `(/)` and `(%)`, defined through `div`/`mod` with a `y <> 0` precondition labelled "check division by zero".
   - The video says this in S4-7 ("You may read that… In the library as it stands…") without naming its source.
2. **p. 89, typo:** "We can make plenty other instances of our module Exp.Module For instance" should read "…of our module Exp. For instance". Not shown.
3. **p. 93, typo:** "The division of modulo operations" should read "division and modulo". Not shown.
4. **p. 91, elided bodies:** `add_list` and `mem_list` have bodies shown as `= ...`. On screen they stay as in the source, with a *body not shown* note. The check simulates plausible bodies against the contracts.
5. **p. 89, keeping an axiom:** the source names the substitution item (`axiom mul_assoc`) but doesn't show the full clone line. The line in S2-3 is marked *illustration*.
6. **Figures:** pp. 92–94 were rendered and read from page images, since the dependency graphs are lost in the extracted text. Every module in both figures appears on screen in S4-3 and S4-8. `int.WFltof` is spelled as printed.
7. **Real-world callback (S4-3):** the stdlib's `int.Exponentiation` declares `type t`, `constant one`, `function (*)` and does `clone export algebra.Monoid … axiom .`. `int.Power` does `clone export Exponentiation with type t = int, …`. Read in the 1.8.2 source, and consistent with the arrows in the figure. The video says only "built on", which the figure itself shows.
8. **Fast_exp's division flavour is irrelevant:** `q ≥ 0` (invariant) and the divisor is 2 > 0, so Euclidean and computer division agree (checked, Appendix B). The video says so in S4-6.

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped in Parts 1–5 of this series and in the sibling outlines that exist so far (Parts 6, 7, 10, 11); in the Creusot outlines (`plus-one-proved`, `every-time-round`, `before-after-throughout`, `the-ghost-heap`, `the-last-value-written`, `what-actually-runs`, `written-never-run`, `pure-and-total`, `seen-from-outside`, `frozen-for-the-proof`, `every-call-comes-back`, `true-between-calls`, `know-the-edges`, `in-order-nothing-lost`, `common-ground`, `pointers-with-permits`, `taken-on-trust`, `one-command-away`); in `proving-programs`, `verified-rust` (all parts), `one-way-in`, `ten-percent-right` and `pause-and-build/part1`; and, because they cover modules, interfaces and functors, in `pass-the-dictionary`, `ml-in-the-large`, `standard-issue` and `hide-what-will-change`. `what-the-proof-used/OUTLINE.md` doesn't exist locally.

- **Printing roller, photocopier, carbon copy** for making copies (this series, Parts 2, 4, 5): now `tile` laying a floor, and a moving van for what isn't re-proved.
- **Stencils, moulds, templates, blueprint, cutaway, shape sorter, clamp, graft** for a parameterised module (ML-module outlines): now a paint-by-numbers canvas.
- **A functor machine with a shaped intake and a mail slot** (ML in the Large): not used.
- **A crossword** for blanks (Proving Programs): replaced by the paint-by-numbers canvas.
- **Tape measure** for unfolding a recursion (Hide What Will Change, Verified Rust 5): now a paper fan.
- **Nested cards** for lemma induction (this series, Part 4): now a garland losing one pennant.
- **Split-flap display** for loop variables (Every Time Round, Proving Programs): now seven-segment readouts.
- **Punched card** for the binary trace (Ten Percent Right, this series' Part 10): now a music-box cylinder.
- **Coins, marbles, bricks** for the exponent bookkeeping (Standard Issue, Verified Rust, this series' Part 11): now matchstick bundles.
- **Neon, wireframe** for declared versus defined (Verified Rust 6, this series' Part 7): now a sign-writer's hollow and filled letters.
- **Pins on a map** for namespaces (ML in the Large): now homing lines.
- **Running figures, candles, balloons** for the slip clone's answer (Ten Percent Right, Seen From Outside, this series' Part 11): now a dog on a leash.
- **Spot-the-difference panels, tracing paper, fingerprints, barcodes, tuning forks, lockstep** for "same definition" (Every Time Round, Pause and Build 2, this series' Parts 3, 6, 7; several Creusot outlines; Hide What Will Change): now a game of pairs, a typing test and resistor colour bands.
- **Seating plan** for field order (Verified Rust 4): now resistor colour bands.
- **Invisible ink, a tinted prefix, autocomplete, a revolving door, an elevator** for the coercion (Verified Rust 6, this series' Part 2, Hide What Will Change, Standard Issue): now a pneumatic tube.
- **Museum labels, theatre, backstage, a shadow-puppet screen** for interface versus implementation (Creusot outlines, Seen From Outside, ML-module outlines): now a seed packet (ghost picture vs seeds) and a tapestry (front vs back).
- **Abacus beads, a hand of cards, clothes rails** for sorted insertion (Pause and Build 1, this series' Part 10, Hide What Will Change): now a team bench in jersey order.
- **Compass, weather vane, playground slide, grooves** for the rounding rules (Verified Rust): now a paper trimmer.
- **Language map with pins, lenses, projectors, the VERIFIED stamp, stamps and postmarks** (several): not used.
- **`hue` for instantiating a type variable** (Pass the Dictionary, One of These): here `hue` marks only disagreement between the division flavours.
- **`lut` for substitution or for re-grading old code** (For Every Type, Pass the Dictionary): here `lut` marks extraction to OCaml only.
- **`tile` on text** (A Frame for Every Call, In Order, Nothing Lost): `tile` mirrors alternate copies, so here it repeats an unlettered square and the labels are laid on afterwards.
