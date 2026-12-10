# Turn and Sew
### Elements of functional programming: a little language of quilts, values and types, functions, evaluation order, lexical scope and type checking in ML
*An explainer for Chapter 8, "Elements of Functional Programming", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 305–340 (PDF pp. 325–360), with two principles from the short introduction to the functional-programming part that precedes it (book pp. 301–303). The source is a scan in `material/PL-con-con.pdf`. Code, quilt figures and ML responses were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the earlier ones on this source. Expressions, BNF, recursion and type checking are each re-introduced in a line where they are needed. No ML is assumed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 8.4", "Figure 8.5" or "Example 8.3". Section tags like *[§8.4]* are production notes only.
- **Forward and backward references are dropped.** The source points ahead to Quilt-ML's implementation (§9.7), datatypes with parameters (§9.5), polymorphism (§9.4), Scheme (Chapter 10) and the lambda calculus (Chapter 14), and back to type checking (§4.9). The video says none of it. Where an idea matters it says just enough and stops, e.g. "ML can say a lot more about types like this one."
- **It is honest about dates.** The ML is Standard ML. Where today's Standard ML (the 1997 revision) answers differently from the source's interpreter, the video shows today's answer and says nothing about the change (Appendix A.1–A.2). The source's ML responses are otherwise shown as given, labelled as an interpreter's replies.
- **Corrections and uncertain points are listed in Appendix A.** No ML system was available to run the examples. Every quilt and every number on screen comes from a small simulation in Python (Appendix A.9), and the ML responses are the source's.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S2.2, S7.4 and S8.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: what an expression denotes, which argument gets evaluated when, where a name gets its value. None is decoration.
  - **Every quilt on screen is computed** by a port of the Python simulation (Appendix A.9); none is traced by hand. Values made up for a demonstration are labelled *for example* (the renamed labels `p1`, `p2`).
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows. Nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements:**
    - the **quilt pieces**: arcs and bands squares with a dot, drawn as the source draws them;
    - the **expression tree**: S2.2, then S9.1 for types;
    - the **binding lines**, the source's own arches from binding to bound occurrences (S8.2–S8.3).
    Callbacks are named as such: S5.3 and S10.2 return to S3.3's quilt.
  - **Sewing is the subject, not a borrowed metaphor.** The running stitch on a seam (S1.2), the woven labels (S2.1, S3.2) and the design wall (S3.3) show what the operations do. Other sewing images appear once each: the embroidery hoop, the lint roller, the buttonhole, the thimble and the knitting machine.
  - **Not repeated from earlier videos.** Three heavier effects, once each, each tied to a meaning. None appears in any earlier outline (checked 2026-12-09):
    - `dotGrid`: a quilt turning into a grid of values (S5.3);
    - `linearGradientTint`: a computation that never finishes, darkening into the distance (S7.4);
    - `whiteBalance`: one symbol, `+`, read in two lights (S9.3).
  - The first choices for many devices collided with earlier outlines and were replaced. Among them: a label maker, robot vacuum, balance scale, domino, magnets, funnel, railway points, corridor, turnstile, pennants, ping-pong, a pendulum, a shape sorter, knots, neon, bubbles and spools. The effects `flannel` and `hue` had also been used before, so S1.1's fabric texture is drawn in CSS instead.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min (11 sections, 31 beats). The cuts in Appendix D bring it to about 18. |
| **Assumed audience** | Someone who has written functions and conditionals in some language and has seen a grammar rule. No ML, and no functional programming, is assumed. |
| **Thesis** | Functional programming began as computing with expressions. In its pure form, the value of an expression depends only on the values of its parts: there are no assignments. A whole language can be built that way, from a few values, a few operations, and names for both. *Little Quilt* does it with two square pieces, *turn* and *sew*. Behind every such language are **types**: sets of values with operations on them, built from basic types by **products**, **lists** and **functions**. **Functions** are declared, applied, and can be recursive. How an expression is **evaluated** is a choice. **Innermost** (call-by-value) evaluates arguments first. **Outermost** substitutes them unevaluated and can finish where innermost never does. **Lexical scope** follows from one principle: renaming a bound variable changes nothing. **Type checking** rests on one rule, for applying a function, plus decisions about equivalence, overloading, coercion and polymorphism. ML infers the types itself. |
| **One-line answer** | Build values from values with functions, name them, and let the rules for evaluation, scope and types say what every expression means. |

**Terminology (say each once, when it first appears):**
- **Pure functional programming:** the value of an expression depends only on the values of its subexpressions. **Side effect:** a change to a variable's value during evaluation. **Garbage collection:** reclaiming storage that can no longer be reached. **First-class function:** a function usable like any other value: returned, passed, stored.
- **Quilt; primitive pieces `a` and `b`; `turn`** (clockwise 90°); **`sew`** (to the right, equal heights).
- **Expression; let-expression; value declaration (`val`); function declaration (`fun`).**
- **Type:** a set of values together with a set of operations. **Basic type:** atomic values. **Product** `A * B`, **pair**, **projection**; **list** `A list`, **`null`, `hd`, `tl`, `::` (cons)**; **function type** `A -> B`, **domain**, **range**, **total**, **partial**, **application**.
- **Datatype; value constructor; type declaration.**
- **Formal and actual parameter; recursive function; activation.**
- **Innermost evaluation (call-by-value); selective evaluation; outermost evaluation; short-circuit evaluation** (`andalso`, `orelse`).
- **Binding occurrence; scope; bound occurrence; lexical (static) scope; simultaneous binding** (`and`).
- **Type system; type inference; structural equivalence; overloading; coercion; polymorphism; type parameter** (`'a`).

### Notation on screen
- **ML** in mono. The interpreter's replies are shown indented beneath, as `val it = 4 : int`.
- **Little Quilt** in mono, with every quilt drawn beside its expression. Pieces are drawn as the source draws them: `a` with arcs, `b` with bands, and a dot that starts in the north-east corner, so turns can be seen.
- **Binding lines** (from a binding to its bound occurrences), drawn above the text as the source does.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram.

### Running examples (all from the source; all quilts computed)
- **The pieces.** `a` is the arcs square and `b` the bands square, each with its dot in the north-east corner. `turn` rotates a quilt 90° clockwise. `sew(x, y)` puts `y` to the right of `x`, and only works when they have equal heights.
- **`sew(turn(turn(b)), a)`.** Its subexpressions are `b`, `turn(b)`, `turn(turn(b))`, `a`, and the whole. The result is a 1×2 quilt: `b` with its dot in the south-west, then `a` with its dot in the north-east (*computed*).
- **`unturn` and `pile`.** `fun unturn(x) = turn(turn(turn(x)))` and `fun pile(x, y) = unturn(sew(turn(y), turn(x)))`. `pile` puts `x` above `y`, and needs equal widths.
  - `pile(unturn(b), turn(b))` is a 2×1 quilt: `b` with its dot north-west, above `b` with its dot south-east (*computed*).
  - As a let-expression with names: `let val bnw = unturn(b) val bse = turn(b) in pile(bnw, bse) end`.
- **The big quilt.** In one let-expression:
  - `aa = pile(a, turn(turn(a)))` and `bb = pile(unturn(b), turn(b))`;
  - `p = sew(bb, aa)` and `q = sew(aa, bb)`;
  - the result, `pile(p, q)`, is a 4×2 quilt (*computed*). From top to bottom its rows are (b nw, a ne), (b se, a sw), (a ne, b nw), (a sw, b se).
- **Quilts as ML data.** `datatype texture = arcs | bands;`, `datatype direction = ne | se | sw | nw;`, `type square = texture*direction;`, `type row = square list;`, `type quilt = row list;`.
  - `a` is `[[(arcs,ne)]]` and `sew(a, b)` is `[[(arcs,ne),(bands,ne)]]`.
  - `[[(arcs,ne),(bands,ne)],[(bands,sw),(arcs,sw)]]` is that row piled above itself turned twice (*computed*).
- **Functions.**
  - `fun successor n = n + 1;`;
  - `fun abs(n) = if n > 0 then n else 0 - n`;
  - `fun len(x) = if null(x) then 0 else 1 + len(tl(x))`, with `len ["hello","world"]` = 2;
  - `fun fib(n) = if n = 0 orelse n = 1 then 1 else fib(n-1) + fib(n-2)`, giving 1, 1, 2, 3, 5, 8, 13 (*computed*).
- **The 91-function** (attributed to John McCarthy). `fun f(x) = if x > 100 then x - 10 else f(f(x+11))`, with `f(100)` = 91 (*computed*). Innermost and outermost evaluation are traced side by side.
- **`or` as a function.** `fun or(x, y) = if x then true else y`. `or(true, F)` loops under innermost evaluation when `F` never finishes, and returns `true` under outermost.
- **Scope.**
  - `let val x = 2 in x + x end`;
  - `let val x = 3 in let val y = 4 in x*x + y*y end end` (25);
  - `let val x = 2 in let val x = x + 1 in x * x end end` (9);
  - `let val x = 2 in let fun f(x) = x + 1 in f(x) end end` (3);
  - `let fun even(x) = x = 0 orelse even(x - 2) in even(8) end` (true);
  - the mutually recursive `even` and `odd` with `and`, giving `(even(24), odd(24))` = `(true, false)`.
  All values *computed*.
- **Types.**
  - `2+2;` replies `val it = 4 : int`;
  - `[[(arcs,ne)]];` replies `(texture * direction) list list`;
  - `2.0+2.0;` replies `val it = 4.0 : real`;
  - `2*3.142;` is rejected;
  - `real(2);` replies `val it = 2.0 : real`;
  - `hd [1,2,3];` replies `1 : int`, and `hd ["a","b","c"];` replies `"a" : string`;
  - `hd;` replies `val it = fn : 'a list -> 'a`.

### Pause beats (4 s countdown ring each)
1. **S2.2, What does it denote?** `sew(turn(turn(b)), a)`: sketch the quilt. *(Two squares side by side: `b` turned halfway, its dot now in the south-west, then `a` unchanged, its dot in the north-east.)*
2. **S7.4, Which one finishes?** `or(true, F)`, where `F` never finishes. Under innermost evaluation? Under outermost? *(Innermost never finishes, because it evaluates `F` first. Outermost substitutes `F` unevaluated and gets `if true then true else F`, which is `true`.)*
3. **S8.3, Rename first.** `let val x = 2 in let val x = x + 1 in x * x end end`. What is its value? *(9. Rename the inner `x` to `y`: `let val y = x + 1 in y * y end`, with `x` = 2, so `y` = 3.)*

---

## S0. Cold open (~1.2 min) *[§8 opening; Part IV introduction, book pp. 301–303]*

**S0.1: Computing with expressions**
- Functional programming began as computing with expressions: `2`, a constant; `x`, a variable; `log n`, a function applied to `n`; `2 + 3`. Expressions can include conditionals: `if x > y then x else y` is the larger of `x` and `y`. They can also include function definitions.
- **Pure** functional programming starts from one principle: the value of an expression depends only on the values of its subexpressions. That rules out assignment, which can change a variable's value in the middle of evaluation, a **side effect**.

*Animation, slide S0-1 · Computing with expressions*
- An embroidery hoop sits centre screen. The five example expressions are embroidered onto it one at a time, thread filling each character: `2`, `x`, `log n`, `2 + 3`, `if x > y then x else y`.
- For the principle, `a + b` is stitched, and the values of `a` and `b` travel up two threads into the `+`. A hand-drawn arrow labelled `x := 5` tries to reach into the middle of the evaluation; it is snipped by scissors and drops away: *side effect: ruled out*.

**S0.2: Simple and powerful**
- Functional programs can be simple because the emphasis is on values, not on a machine's storage. Storage is allocated as needed and reclaimed automatically when nothing can reach it: **garbage collection**.
- They can be powerful because functions are **first-class**: a function can be the value of an expression, passed as an argument, or put in a data structure.
- The working language here is Standard ML, but the ideas apply to any language with expressions: values, types, names and functions.

*Animation, slide S0-2 · Simple and powerful*
- Values lie on a quilting table, joined by threads to the expressions that use them. One thread is cut, and its value is left unreachable. A lint roller rolls across the table and lifts the unreachable value away: *garbage collection*.
- A function token, `turn`, then appears in three places in turn: as the result of an expression, as an argument being handed in, and tucked into a list among values. A caption reads *first-class*.

## S1. A language of quilts (~1.4 min) *[§8.1 "What Does Little Quilt Manipulate?", "Basic Values and Operations", Figs. 8.1–8.2]*

**S1.1: Values first**
- A small language, *Little Quilt*, manipulates one kind of value: quilts, geometric objects with a height, a width and a texture. Like the integers and reals of early languages, they can be pictured without any language at all.
- There are two primitive pieces, a square with arcs and a square with bands. Each has a dot in its north-east corner, so you can see which way it has been turned.

*Animation, slide S1-1 · Values first*
- The two primitive pieces fade in as real fabric: the arcs square and the bands square, with a soft woven texture drawn under the pattern (a CSS weave, no effect). Each has a dot in its north-east corner.
- A finished quilt, the computed 4×2 quilt of S3.3, appears small beside them, captioned *made from just these two*. Then the fabric texture fades, leaving the clean line drawings. These are the **quilt pieces** that recur through the video.

**S1.2: Two operations**
- **Turn** rotates a quilt 90° clockwise. **Sew** attaches one quilt to the right of another of the same height.
- The rules: a quilt is a primitive piece, or a quilt turned, or two quilts of equal height sewn together. Nothing else is a quilt.

*Animation, slide S1-2 · Two operations*
- **Turn:** a piece rotates 90° clockwise in four steps, and the dot travels ne → se → sw → nw → ne.
- **Sew:** two quilts of equal height slide together and a running stitch is drawn down the seam. A short quilt beside a tall one tries to join: the stitch stops halfway, red.
- The four rules tick in beside a small example of each. The fourth, *nothing else is a quilt*, draws a closing border around the set.

## S2. Expressions (~1.8 min) *[§8.1 "Constants", "Expressions", Fig. 8.3]*

**S2.1: Names, then expressions**
- Name the pieces `a` (arcs) and `b` (bands), and the operations `turn` and `sew`. Like words in a language, these constants are where the language starts.
- Expressions mirror the rules: `expression ::= a | b | turn( expression ) | sew( expression , expression )`.

*Animation, slide S2-1 · Names, then expressions*
- The two pieces get woven name labels, sewn into their corners: `a`, `b`. The operations get the same labels on small tool icons: `turn`, a curved arrow; `sew`, a needle.
- The grammar builds one alternative at a time, and each alternative lights a tiny matching quilt beside it.

**S2.2: What a quilt expression denotes** *(pause beat 1)*
- The meaning of an expression is the quilt it denotes, built up from the quilts its subexpressions denote.
- Pause: `sew(turn(turn(b)), a)`. What quilt is it? *(`b` turned twice, its dot south-west, then `a`, its dot north-east.)*
- The answer, built as a table of subexpressions (1 `b`, 2 `turn(b)`, 3 `turn(turn(b))`, 4 `a`, 5 the whole), and as a tree whose nodes are those five.

*Animation, slide S2-2 · What a quilt expression denotes*
- During the countdown, only `sew(turn(turn(b)), a)` and the question show.
- The answer is built bottom up as a tree. The leaves `b` and `a` show their quilts. Each `turn` node rotates the quilt handed up to it, and the `sew` node joins its two children.
- Beside the tree, a five-row table fills in step: number, expression, quilt. The numbers 1–5 link each row to its node.

## S3. Functions and names (~2.0 min) *[§8.1 "Convenient Extensions", Figs. 8.4–8.6, "Review"]*

**S3.1: User-defined functions**
- Turning a quilt counterclockwise, or putting one quilt above another of the same width, is not built in, but both can be programmed. `fun unturn(x) = turn(turn(turn(x)))`: three turns make an unturn. `fun pile(x, y) = unturn(sew(turn(y), turn(x)))`.
- Once declared, they can be used as if they were built in, and `pile` itself uses `unturn`. `pile(unturn(b), turn(b))` puts the north-west `b` above the south-east `b`.

*Animation, slide S3-1 · User-defined functions*
- `unturn`: three quarter-turns play quickly, then fold into a single counterclockwise arc labelled `unturn`.
- `pile(x, y)` as a four-panel comic strip: (1) `x` and `y`; (2) both turned; (3) `turn(y)` and `turn(x)` sewn side by side; (4) the result unturned, with `x` on top. Then `pile(unturn(b), turn(b))` plays the strip once with the real pieces.

**S3.2: Local declarations and names for values**
- `let declarations in expression end` makes declarations local to one expression.
- `val name = expression` names a value. So the same quilt reads `let val bnw = unturn(b) val bse = turn(b) in pile(bnw, bse) end`. The names say where each dot went.
- Any other name would do instead of `bnw`. The meaning is the same.

*Animation, slide S3-2 · Local declarations and names for values*
- The let-expression is drawn with a soft boundary around `in … end`: the declared names glow inside it and grey outside it.
- `bnw` and `bse` are woven name labels sewn onto their quilts, and the labels read where the dot went. Then the labels are unpicked and resewn as `p1` and `p2` (*for example*), and the quilt under them doesn't change.

**S3.3: A bigger quilt**
- One let-expression builds a whole quilt. It declares `unturn` and `pile`; `aa = pile(a, turn(turn(a)))` and `bb = pile(unturn(b), turn(b))`; and `p = sew(bb, aa)` and `q = sew(aa, bb)`. The result is `pile(p, q)`.
- That's the whole language: two values, two operations, and names for functions and values. Its syntax is borrowed from ML, so it might as well be called Quilt-ML, and the same names with another language's syntax would give Quilt-Haskell or Quilt-Scheme.

*Animation, slide S3-3 · A bigger quilt*
- A quilter's design wall: the let-expression runs line by line, and each `val` sends its quilt onto the felt. `aa`, then `bb`, then `p` and `q` are assembled from them, and `pile(p, q)` presses them into the finished 4×2 quilt (computed).
- Three name plates over the wall swap: *Quilt-ML*, *Quilt-Haskell*, *Quilt-Scheme*. The quilt stays the same.

## S4. Types: values and operations (~2.2 min) *[§8.2 opening, "Operations for Constructing and Inspecting Values", basic types, products, lists, functions]*

**S4.1: What a type is**
- A **type** is a set of values together with a set of operations. Each structuring method below comes with operations to construct its values and to inspect them.
- Values in a functional language use the machine but aren't tied to it. Strings are basic values even though no machine has them built in.
- **Basic types** have atomic values, with no internal structure, like `true` and `false`. The one operation every basic type has is a test for equality.

*Animation, slide S4-1 · What a type is*
- A museum display case opens: a type is shown as values on the shelves and a placard of operations on the door. `bool` shows `true` and `false`, and a string sits on a shelf marked *not built into the machine*.
- Equality, for a basic type: two `true` tokens slide together until their printer's registration marks line up exactly, and a ✓ appears. The marks on `true` and `false` never line up.

**S4.2: Products and lists**
- The **product** `A * B` consists of pairs `(a, b)`. `(1, "one")` pairs an integer with a string. Projections take a pair apart: `fun first(x, y) = x;` and `fun second(x, y) = y;`.
- A **list** is a finite sequence, all of one type: `int list`, `[1, 2, 3]`, `["red", "white", "blue"]`. The empty list is `[]` or `nil`. `null(x)` tests for empty, `hd(x)` is the head, `tl(x)` the tail, and `a :: x` builds a list with head `a` and tail `x`.
- `[1, 2, 3]` = `1::[2, 3]` = `1::2::[3]` = `1::2::3::[]`. Cons is right associative.

*Animation, slide S4-2 · Products and lists*
- `(1, "one")` is a pair of mittens on one string, with `1` on the left mitt and `"one"` on the right. `first` pulls out the left mitt, and `second` the right.
- A list is a paper chain. `[1, 2, 3]` hangs as three links, and the equalities rebuild it from the end: `3::[]` adds a link to an empty hook, then `2::`, then `1::`, each added at the front. A small `::` tag shows the chain grouping from the right.

**S4.3: Functions as values**
- The type `A -> B` is the set of functions from `A` to `B`: `turn` is in `Q -> Q`, and `sew` in `Q * Q -> Q`. `A` is the **domain** and `B` the **range**. A function is **total** if it's defined for every element of its domain, and **partial** if not.
- **Application** takes a function and an argument. ML writes `f a`; parentheses don't change the value, so `f(a)` is the same. Application is left associative: `f a b` is `(f a) b`.

*Animation, slide S4-3 · Functions as values*
- A vending machine for `A -> B`: the coin slot is labelled with the domain, and the tray with the range. `turn` takes a quilt and gives a quilt. A partial function has a few buttons marked *not available*.
- `f a b`: `f a` drops out a *new* small machine, which then takes `b`. A bracket shows `(f a) b`.

## S5. Types in ML (~1.6 min) *[§8.2 "Types in ML", Fig. 8.8, datatype, type constructors, "A Representation of Quilts in ML", Fig. 8.9]*

**S5.1: Basic types, and new ones**
- ML's predeclared basic types:
  - `bool` (`true`, `false`);
  - `int` (`… -1, 0, 1, 2 …`, with `+`, `*`, `div`, `mod` and comparisons);
  - `real` (`0.0`, `3.14`, with `/`);
  - `string` (`"foo"`).
  Strings are atomic: ML can't pick a character directly out of one.
- New basic types are declared by listing their values: `datatype direction = ne | se | sw | nw;`. `ne`, `se`, `sw` and `nw` are **value constructors**: they make values of type `direction` out of nothing.

*Animation, slide S5-1 · Basic types, and new ones*
- ML's basic types are laid out like a periodic table: four large tiles, `bool`, `int`, `real` and `string`, each listing its values and operations in the corner. The `string` tile has a small lock: *atomic*.
- `datatype direction = ne | se | sw | nw;`: four new tiles appear out of empty space, one per constructor, and each one's dot lands in its corner of a small square.

**S5.2: Type constructors and names**
- Three type constructors, in decreasing precedence: `list` (postfix), `*` (infix) and `->` (infix). So `int list -> (string*string) list` is a function from lists of integers to lists of pairs of strings.
- `type intpair = int*int;` gives a type a name.

*Animation, slide S5-2 · Type constructors and names*
- The type constructor table builds: `->`, `*`, `list`.
- Brackets are drawn into `int list -> (string*string) list` in three passes, tightest first: `list` takes its operand, then `*` groups the pair, then `->` splits the whole into domain and range.
- `type intpair = int*int;`: a name tag hangs on the type.

**S5.3: Quilts as data**
- ML doesn't draw pictures, so a quilt becomes data. A quilt is a list of rows; a row is a list of squares; a square has a texture and a direction. `datatype texture = arcs | bands;`, then `type square = texture*direction; type row = square list; type quilt = row list;`.
- `a` is `[[(arcs,ne)]]`, a list of one row of one square. `sew(a, b)` is `[[(arcs,ne),(bands,ne)]]`. Pile that above itself turned twice, and it is `[[(arcs,ne),(bands,ne)],[(bands,sw),(arcs,sw)]]`.

*Animation, slide S5-3 · Quilts as data*
- The finished quilt from S3.3 slides in and comes apart in steps. It splits into rows, which peel off as strips; each row splits into squares; each square turns into a pair `(texture, direction)`.
- As it becomes data, a `dotGrid` (its only use) rises behind it, one dot per square: *a picture becomes a grid of values*.
- The three type declarations type out beside each stage. The source's examples print under their quilts: `[[(arcs,ne)]]`, `[[(arcs,ne),(bands,ne)]]`, and the two-row one.

## S6. Declaring functions (~1.6 min) *[§8.3]*

**S6.1: Name, parameter, rule**
- A function in a programming language comes with an algorithm. A declaration has three parts: the function's name, its parameter, and a rule for computing a result.
- `fun successor n = n + 1;`, or with parentheses, `fun successor(n) = n + 1;`. `n` is the **formal parameter**. In `successor(2+3)`, `(2+3)` is the **actual parameter**; the parentheses belong to it, not to the application.
- `fun abs(n) = if n > 0 then n else 0 - n`.

*Animation, slide S6-1 · Name, parameter, rule*
- `fun successor n = n + 1;`: the name, parameter and rule are underlined in three colours, with a label under each.
- In `successor(2+3)`, the parentheses lift off `successor` and wrap themselves around `2+3`: *they belong to the actual parameter*. *formal* and *actual* labels hang on `n` and `(2+3)`.
- `abs` prints with its two branches.

**S6.2: Recursion**
- A function is **recursive** if it can activate itself, directly or through other functions.
- `fun len(x) = if null(x) then 0 else 1 + len(tl(x))`. The empty list has length 0, and any other list is one longer than its tail: `len ["hello","world"]` = 1 + `len ["world"]`.
- `fun fib(n) = if n = 0 orelse n = 1 then 1 else fib(n-1) + fib(n-2)` gives 1, 1, 2, 3, 5, 8, 13.

*Animation, slide S6-2 · Recursion*
- `len ["hello","world"]`: each call snips the head off the list. The head drops into a tally as "1 +", until the list is empty and the tally reads `1 + 1 + 0`.
- `fib`: squares of side 1, 1, 2, 3, 5, 8 and 13 tile outward in a spiral, each square labelled with its value as `fib(0)` to `fib(6)` appear in a row beneath.

## S7. Approaches to evaluation (~2.8 min) *[§8.4, Example 8.3, Fig. 8.10, Example 8.4]*

**S7.1: Innermost: call-by-value**
- The rules here show what result must be computed, not how a real implementation stores things. They describe evaluation by substituting arguments into function bodies.
- **Innermost evaluation:** evaluate the actual parameter, substitute its value for the formal, evaluate the body, and return its value. `successor(2+3)`: evaluate `2+3` to 5, substitute it into `n + 1`, evaluate `5 + 1`, and return 6. Each evaluation of a body is an **activation**.
- This is **call-by-value**. It's efficient and widely used, and Standard ML uses it, but it evaluates every argument, needed or not.

*Animation, slide S7-1 · Innermost: call-by-value*
- `successor(2+3)`: `2+3` sits on a scratch-off card. Innermost scratches it first, revealing 5, before the 5 is carried into the body `n + 1`. The body evaluates to 6.
- The steps tick on a numbered list, and an activation counter clicks on each body evaluation. `successor(plus(2, 3))` replays: `plus` activates and returns first, then `successor`.

**S7.2: Selective evaluation and recursion**
- `if condition then E1 else E2` evaluates only one of `E1` and `E2`.
- A recursive call needs nothing new: `len ["hello","world"]` = 1 + `len ["world"]` = 1 + 1 + `len []` = 1 + 1 + 0 = 2.

*Animation, slide S7-2 · Selective evaluation and recursion*
- `if … then … else …` is a pair of drawbridges over a moat. The condition lowers one bridge, and evaluation crosses only that one; the other stays raised.
- `len ["hello","world"]` rewrites in place, one line under another, down to `= 2`.

**S7.3: Outermost evaluation**
- **Outermost evaluation:** substitute the actual parameter, unevaluated, for the formal, evaluate the body, and return its value. Arguments are evaluated only as they're needed. When both methods finish, they give the same result.
- McCarthy's 91-function, `fun f(x) = if x > 100 then x - 10 else f(f(x+11))`, applied to 100. Innermost: `f(f(111))`, then `f(101)`, then 91. Outermost: the unevaluated `f(100+11)` is copied into three places in the body, and the one in the test is evaluated to 101. The answer is again 91, but an implementation that doesn't notice the copies evaluates `f(100+11)` twice. Clever implementations remember it.

*Animation, slide S7-3 · Outermost evaluation*
- The 91-function: two columns, *innermost* and *outermost*, step through `f(100)` side by side.
- In the outermost column, `f(100+11)` appears in three places at once, highlighted. When the one in the test is evaluated to 101, the second and third copies are replaced by ditto marks, *〃 = 101*: *a clever implementation remembers*. Both columns end at **91**.

**S7.4: Short circuits** *(pause beat 2)*
- `E andalso F` and `E orelse F` evaluate `F` only if they must. `true orelse F` is `true` even if `F` would never finish.
- Written as an ordinary function, `fun or(x, y) = if x then true else y`. Pause: `or(true, F)`, where `F` never finishes, under innermost and under outermost evaluation? *(Innermost never finishes. Outermost gives `true`.)*
- So, in a language with call-by-value like ML, `orelse` can't be written as a function. It has to be built into the language.

*Animation, slide S7-4 · Short circuits*
- `F` is a knitting machine that knits an endless scarf. The scarf runs off screen, and a `linearGradientTint` (its only use) darkens it into the distance: *never finishes*.
- During the countdown, only `or(true, F)` and the question show.
- The answer: under innermost, evaluation walks to the knitting machine to wait for `F`, and its clock keeps spinning. Under outermost, `F` is substituted unevaluated, and `if true then true else F` collapses to `true` without going near the machine. The caption: *so `orelse` has to be built in*.

## S8. Lexical scope (~2.4 min) *[§8.5]*

**S8.1: Renaming changes nothing**
- Changing `fun successor(x) = x + 1` to `fun successor(n) = n + 1` should change nothing, and `successor(5)` is 6 either way. That principle, that bound variables can be renamed, is the basis of **lexical scope**.
- But in `fun addy(x) = x + y`, `y` is not a parameter. Which context gives it a value? Lexical, or **static**, scope says: the program text around the declaration.

*Animation, slide S8-1 · Renaming changes nothing*
- The two `successor` declarations are a lenticular card. As the card tilts, the text flips between `x` and `n`, and the `successor(5) = 6` beneath it never changes.
- `fun addy(x) = x + y`: the `y` is marked with a question mark. Ink bleeds outward from it through the surrounding program text until it reaches the text that binds `y`: *the program text decides*.

**S8.2: Val bindings**
- In `let val x = E1 in E2 end`, the `x` after `val` is a **binding**. The `x`s in `E2` are within its **scope**, and are **bound**; the `x`s in `E1` are not.
- `let val x = 2 in x + x end` and `let val z = 2 in z + z end` have the same value. In `let val x = 3 in let val y = 4 in x*x + y*y end end`, each binding reaches its two uses, and the value is 25.

*Animation, slide S8-2 · Val bindings*
- **Binding lines** are drawn as arches above the text, from each binding to its bound occurrences, as the source draws them. They recur through this section. In `let val x = E1 in E2 end`, `E1`'s `x`s get no arch.
- `x + x` and `z + z` stand one above the other, with identical arches and the same value. The two-binding `x*x + y*y` gets two sets of arches, one per name, and evaluates to 25.

**S8.3: Nested bindings of one name** *(pause beat 3)*
- When one name is bound twice, rename the inner binding first, and the scopes become clear.
- Pause: `let val x = 2 in let val x = x + 1 in x * x end end`. Its value? *(9. Renamed: `let val x = 2 in let val y = x + 1 in y * y end end`.)*

*Animation, slide S8-3 · Nested bindings of one name*
- During the countdown, only the expression and the question show.
- The answer: the inner `x` is renamed `y`, with its binding and its two uses changing colour together, and the arches redraw. `x = 2`, then `y = 3`, then **9**.

**S8.4: Fun bindings**
- In `let fun f(x) = E1 in E2 end`, the formal `x` is visible only in the body `E1`, but `f` is visible in both `E1` and `E2`. Uses of `f` in its own body are recursive calls: `let fun even(x) = x = 0 orelse even(x - 2) in even(8) end` is `true`. (For odd or negative `x` it never stops.)
- `let val x = 2 in let fun f(x) = x + 1 in f(x) end end` binds `x` twice, and evaluates to 3.
- A sequence of bindings is treated as nested, one inside the next. Mutually recursive functions must be bound together, with `and`: `let fun even(x) = … odd(x-1) and odd(x) = … even(x-1) in (even(24), odd(24)) end` gives `(true, false)`.

*Animation, slide S8-4 · Fun bindings*
- Scope is shown as a light colour wash under the text. `f`'s wash covers both the body and the `in` part, and `x`'s covers only the body.
- `even(8)` plays as hopscotch: a marker jumps 8 → 6 → 4 → 2 → 0 and lands on *true*.
- The two-binding expression evaluates to 3. Then `even` and `odd`, bound with `and`, pass a thimble back and forth, from 24 down to 0, ending at `(true, false)`.

## S9. Type checking (~2.8 min) *[§8.6]*

**S9.1: A type for every expression**
- A **type system** is a set of rules that associates a type with each expression, and rejects any expression it can't give a type. Since 2 is an integer, `2+2` is an integer too.
- ML **infers** types: `2+2;` replies `val it = 4 : int`. Each operator has a rule; for `+`, if `E` and `F` have type `int`, so does `E + F`.

*Animation, slide S9-1 · A type for every expression*
- An expression tree of `2+2` takes colour from the leaves up: both `2`s are coloured *int*, and the colour flows into the `+` node and its result. The interpreter's reply, `val it = 4 : int`, appears beneath.
- The rule for `+` types out beside it.

**S9.2: The rule at the heart**
- At the heart of every type system is the rule for applying a function: **if `f` has type `A -> B` and `a` has type `A`, then `f(a)` has type `B`.** Written prefix, `+` is a function of type `int * int -> int` applied to the pair `(E, F)`.
- So when are two types equal? Under **structural equivalence**, a type name equals itself; two type expressions are equal if the same type constructor is applied to equal types; and after `type n = T`, `n` equals `T`. ML uses structural equivalence.
- `[[(arcs,ne)]];` replies with the type `(texture * direction) list list`, which is structurally the same as `quilt`.

*Animation, slide S9-2 · The rule at the heart*
- The application rule as a button and buttonhole: `f`'s buttonhole is cut in the shape of `A`. A button of type `A` slips through, and out comes a `B`. A wrong-shaped button can't pass.
- Structural equivalence: two type trees are laid over each other and compared node by node, and every node matches. Then `quilt` unfolds into `row list`, then `square list list`, then `(texture * direction) list list`, matching the interpreter's reply.

**S9.3: One symbol, several meanings**
- `+` is **overloaded**: integer addition in `2+2`, real addition in `2.0+2.0` (`val it = 4.0 : real`). The rule for `+` is really two rules, one for `int` and one for `real`.
- `fun add(x, y) = x + y;` can't tell which `+` is meant from the function alone, so ML picks integer addition (Appendix A.1). A type anywhere settles it: `fun add(x, y) : real = x + y;` gives `real * real -> real`.

*Animation, slide S9-3 · One symbol, several meanings*
- `2+2` and `2.0+2.0` sit side by side over one large `+`. As the eye moves from one to the other, a `whiteBalance` shift (its only use) cools the scene for `int` and warms it for `real`: *one symbol, two meanings*.
- `fun add(x, y) = x + y;` settles cool (`int * int -> int`). Then `: real` is added to it, the scene warms, and the reply changes to `real * real -> real`.

**S9.4: No coercion; polymorphism**
- A **coercion** is a conversion the language inserts on its own. Most languages treat `2*3.142` as `2.0*3.142`. ML doesn't coerce: it rejects the expression, because `*` wants two operands of the same type. Conversions are written out: `real(2);` gives `2.0 : real`.
- `hd [1,2,3]` is `1 : int` and `hd ["a","b","c"]` is `"a" : string`. The type of `hd` is `'a list -> 'a`, where `'a` is a **type parameter**: hd is **polymorphic**, applicable to lists of any type.

*Animation, slide S9-4 · No coercion; polymorphism*
- `2*3.142`: the `int` and the `real` are drawn at different sizes and can't meet at the `*`, and the expression is rejected. `real(2)` turns the 2 into 2.0 in one visible step, and then it fits.
- `hd`'s type `'a list -> 'a` sits on a chameleon card. The `'a` takes on blue for `[1,2,3]` (giving `1 : int`), then green for `["a","b","c"]` (giving `"a" : string`).

## S10. Close (~0.8 min) *[Bibliographic notes]*

**S10.1: Where it came from**
- Lisp's list primitives were inspired by FLPL, a list-processing extension of Fortran. Lisp was designed partly because FLPL had no recursion, and no conditionals within expressions.
- ML is in the tradition of Landin's ISWIM (1966), "If You See What I Mean". Robin Milner created ML in the 1970s, and the standardization of Standard ML began in 1983. Turner's SASL, KRC and Miranda won people over to lazy evaluation, close kin of outermost evaluation. Haskell (Hudak's survey, 1989) consolidated many years of that research, and Backus's 1978 critique of "von Neumann languages" drew wide attention to the field.

*Animation, slide S10-1 · Where it came from*
- The history is pieced like a quilt. Each name is a patch sewn onto a growing panel in order: FLPL → Lisp; ISWIM (Landin, 1966) → ML (Milner, 1970s) → Standard ML (from 1983); SASL, KRC, Miranda (Turner) → Haskell (Hudak's survey, 1989). Backus's 1978 critique is a patch sewn along the border.

**S10.2: The thread**
- Values and operations first, then names for them, then a language. Types are sets of values with operations, built by products, lists and functions. Evaluation can go inside-out or outside-in. Scope follows from renaming, and type checking from one rule for application.

*Animation, slide S10-2 · The thread*
- A callback to S3.3: the big quilt is back on the design wall. Four short lines of recap appear beside it, each one lighting the part of the quilt it describes.
- The title settles: *Turn and Sew*.

---

## Storyboard notes (2026-12-09)

- **Built** in `video/` (Remotion), from this outline, with the kit of *The Receiver Decides*. It has 31 scenes in 11 chapters; stills and narration are in `storyboard/index.html`.
- **Estimated length:** 18:09, including chapter cards and gaps, at 14.3 characters a second. That is under the outline's 21 minutes, because the narration came out tighter than budgeted.
- **The quilt engine:** `src/motifs.tsx` ports `scratchpad/ch8chk/quilt.py` (`turn`, `sew`, `unturn`, `pile` on a list of rows). `Q.*` holds every running-example quilt, computed. `Piece` draws a square in its north-east form and rotates it by its direction, and `QuiltView` draws a whole quilt. No quilt on screen is drawn by hand. The 4×2 quilt reproduces the source's figure, with its four-pointed star in the centre.
- **Other motifs:** `Tree` (expression trees), `Arches` (binding lines over mono text) and an ML `Listing`, in which lines starting with `>` render as interpreter replies.
- **Changes from the outline:**
  - **S0101:** the source's two decorative quilts (the octagon and the diamond row) are not shown. They can't be derived from the computed examples, and drawing them by hand would break the rule. The computed 4×2 quilt stands in (outline text corrected).
  - **S0002:** the first-class examples (`if clockwise then turn else unturn`, `twice(turn, a)`, `[turn, unturn]`) are tagged *for example*.
  - **S0301:** the comic strip uses x = a, y = b, tagged *for example*, then replays with `unturn(b)` and `turn(b)`.
  - **S0302:** the rename to `p1` and `p2` happens in place and is tagged *for example*.
  - **S0401:** the `true` and `false` tokens stop apart, so their registration marks never meet.
  - **S0502:** the constructor table is in decreasing precedence (`list`, `*`, `->`).
  - **S0503:** `dotGrid` puts one dot on every square; the quilt's rows and squares separate on a fixed pitch so the dots stay aligned.
  - **S0602:** the 1×1 Fibonacci squares are unlabelled, and the row `fib(0)…fib(6)` gives every value.
  - **S0701:** the `successor(plus(2, 3))` replay appears as two activation chips during the call-by-value narration.
  - **S0702:** the drawbridges are bascule bridges. The condition `c = true` is tagged *for example*.
  - **S0704:** `linearGradientTint` covers only the far part of the scarf, so the knitting machine stays clear.
  - **S0801:** the binding the ink reaches, `val y = 10`, is tagged *for example*.
  - **S0804:** the thimble pass is a counter alternating between `even` and `odd` boxes. This is the densest slide.
  - **S0902:** the wrong-shaped button is an invented `c : C`. The tree comparison uses `int * int -> bool`.
  - **S0903:** `whiteBalance` swings between −1 (`int`) and +1 (`real`); smaller values were too faint to see.
  - **Timing:** a few steps inside scenes (the S0001 captions, S0301 strip panels, S0401 and S0403 sub-steps, and the S09xx–S1002 steps) are placed between cues or by word times, so they will follow the real audio once it exists.

## Video built (2026-12-09)

- **Narration:** Clyde on eleven_v4, 17:40 of speech (about 14,200 characters).
  - A speech-to-text check flagged 9 of the 31 scenes. All were spelling differences (digits, `bnw`, repeated "cons") except one.
  - In S0303 the names `aa` and `bb`, written "a-a" and "b-b", were heard as "R". They are now spelled "double-A" and "double-B", and that scene was regenerated; its similarity is now 0.944.
- **Render:** `out/turn-and-sew.mp4`, 18:16, 1920×1080, H.264 with AAC audio, 189 MB. `out/` also holds `chapters.txt` (11 chapters), the `.srt` (337 cues) and `thumbnail.png`.
- **Checks:**
  - The stills were re-rendered with the voiced timing.
  - Frames pulled from the MP4 confirm the three effects (`dotGrid`, `linearGradientTint`, `whiteBalance`).
  - All three countdowns show only the question.
  - The S2.2 tree builds bottom up after the pause.
- **Deck page:** `deck/` holds a hard-linked MP4, a thumbnail, chapters and captions. It is in `viewer/catalog.py` under Chapter 8, with a row in `VIDEO_INDEX.md`. Local only.

## Appendix A: Facts to confirm or decide before building

1. **`fun add(x,y) = x+y;` and "overloaded variable cannot be resolved"** (§8.6). The source shows an early ML rejecting this. In Standard ML as revised in 1997, an unresolved arithmetic operator defaults to `int`, so the declaration is accepted as `int * int -> int`. The source's point, that a single type hint decides the meaning, still holds. **Decision:** show today's behaviour, with the hint changing it to `real` (recommended), or show the old error with a small *early ML* tag.
2. **The wording of `2*3.142`'s error** is implementation-specific. The video shows that ML rejects it and why (`*` wants operands of one type), not a verbatim message.
3. **The source's "Standard ML uses call-by-value. Other languages, including some variants of ML, use a form of outermost evaluation."** The video says Standard ML uses call-by-value. The close names lazy evaluation in Turner's languages, but doesn't claim more about particular languages.
4. **`even` with `orelse`** never terminates for odd or negative arguments. The source footnotes this, and the video says it in a parenthesis.
5. **The pause in S2.2** can be answered by sketching. The answer quilt is computed, not traced from the figure.
6. **The epigraph** (Morris, 1982) compares functional programming to socialism and conventional languages to capitalist economics. **Decision:** leave it out (recommended); it is political in tone and not needed for the content.
7. **Part IV introduction.** The two principles of S0 (pure expressions; implicit storage management and first-class functions) come from the short introduction to the functional-programming part, which precedes the chapter. The video presents them without that framing.
8. **Exercise 8.2(d)'s `3*1 + 1`** should read `3*n + 1`. It isn't used.
9. **Checked by script** (`scratchpad/ch8chk/quilt.py`, a simulation of `turn`, `sew`, `unturn` and `pile` on the list-of-rows representation):
   - every quilt in the running examples, including the source's list representation `[[(arcs,ne),(bands,ne)],[(bands,sw),(arcs,sw)]]`;
   - that `pile` and `sew` need equal widths and heights;
   - the 91-function (`f(100)` = 91; also 92, 91, 91, 91, 91 for 102, 101, 11, 90, 89);
   - `fib` 1 1 2 3 5 8 13;
   - the scope examples' values.
   No ML system was available, so the ML replies are the source's. They match Standard ML's reply format, and A.1 is the one known difference.
10. **Names and years on screen:** McCarthy (the 91-function); Landin (1966), ISWIM; Milner (1970s); Standard ML (1983 onward); Turner (SASL, KRC, Miranda); Hudak (1989); Backus (1978). The video gives no other dates.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| ML | M-L | "M L" |
| `::` | cons | "cons" |
| `->` | to, arrow | "to" (in types) |
| `'a` | alpha | "alpha" |
| `hd`, `tl` | head, tail | "head", "tail" |
| `nil` | nil | "nil" |
| `andalso`, `orelse` | and-also, or-else | "and-also", "or-else" |
| `datatype` | data type | "data type" |
| `bnw`, `bse` | b north-west, b south-east | "b-n-w", "b-s-e" |
| `ne`, `se`, `sw`, `nw` | N-E … | "north-east", etc. on first mention |
| ISWIM | IS-wim | "ISWIM" |
| SASL, KRC | sassel, K-R-C | "SASL", "K-R-C" |
| Miranda, Haskell | — | — |
| FLPL | F-L-P-L | "F-L-P-L" |
| Milner, Landin | — | — |

## Appendix C: Build plan

The same Remotion pipeline as *The Receiver Decides*:
- the project in `products/turn-and-sew/video/`, copied from the last video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 8, and a `VIDEO_INDEX.md` row.

Likely new pieces:
- a quilt renderer: the list-of-rows representation drawn as arcs and bands squares with dots, ported from the Python simulation, so every quilt on screen is computed;
- an expression-tree drawer;
- a side-by-side evaluation trace for innermost and outermost;
- binding-line overlays for scope.

## Appendix D: Decisions

- **Title.** *Turn and Sew* is a working title. Alternatives: *Little Quilt*, *Inside Out*, *Values, Not Variables*.
- **One video or two.** At 36 pages this fits one video of about 21 minutes. If you'd rather split it, the natural cut is after S5:
  1. quilts, values and types, about 10 min;
  2. functions, evaluation, scope and type checking, about 11 min. The second part would need a short refresher on ML syntax and quilts.
- **The ML overloading example** (Appendix A.1): today's behaviour (recommended) or the source's error with a tag.
- **The epigraph** (Appendix A.6): leave out (recommended).
- **Pause beats.** Other candidates:
  - `f(102)` for the 91-function (92);
  - the type of `[[(arcs,ne)]]`;
  - `let val x = 2 in let fun f(x) = x + 1 in f(x) end end` (3).
- **Exercises not used:**
  - 8.1, specify five quilts;
  - 8.2–8.3, activations of `fact`, `square`, `even` and `g`, at 3 and −1;
  - 8.4, innermost traces of the 91-function;
  - 8.5, evaluation as tree rewriting;
  - 8.6, `fib`'s trees and inefficiency;
  - 8.7, primes;
  - 8.8, a fast Fibonacci;
  - 8.9–8.10, the linear-recursive form;
  - 8.11, integer square root;
  - 8.12–8.13, binding and bound occurrences;
  - 8.14, a `copy` operation for quilts.

  These would make a worked-problems video; 8.4, 8.8 and 8.12 especially.
- **Length.** If time is short, cut in this order:
  1. S5.2's type-constructor precedence;
  2. S4.3's total vs partial;
  3. S10.1's language history, keeping ISWIM and Milner;
  4. S3.3's Quilt-Haskell and Quilt-Scheme remark.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Part IV introduction (pure FP, implicit storage, first-class functions) | S0.1–S0.2 |
| §8 opening (computing with expressions, ML conventions) | S0.1–S0.2 |
| §8.1 what Little Quilt manipulates, Fig. 8.1 | S1.1 |
| §8.1 basic values and operations, rules, Fig. 8.2 | S1.2 |
| §8.1 constants, expressions, BNF | S2.1 |
| §8.1 semantics of expressions, Fig. 8.3 | S2.2 |
| §8.1 user-defined functions, Fig. 8.4 | S3.1 |
| §8.1 local declarations, value declarations | S3.2 |
| §8.1 Fig. 8.5, Fig. 8.6 summary, review, Quilt-ML | S3.3 |
| §8.2 types, constructing and inspecting values, basic types | S4.1 |
| §8.2 products, projections, lists, list operations, cons | S4.2 |
| §8.2 functions, total and partial, application | S4.3 |
| §8.2 types in ML, Fig. 8.8, datatype | S5.1 |
| §8.2 type constructors, precedence, type declarations | S5.2 |
| §8.2 representation of quilts, Fig. 8.9 | S5.3 |
| §8.3 functions as algorithms, syntax, formals and actuals, abs | S6.1 |
| §8.3 recursive functions, Examples 8.1–8.2 | S6.2 |
| §8.4 opening, innermost evaluation | S7.1 |
| §8.4 selective evaluation, recursive functions | S7.2 |
| §8.4 outermost evaluation, Example 8.3, Fig. 8.10 | S7.3 |
| §8.4 short-circuit evaluation, Example 8.4 | S7.4 |
| §8.5 renaming, addy, lexical scope | S8.1 |
| §8.5 val bindings | S8.2 |
| §8.5 nested bindings of one name | S8.3 |
| §8.5 fun bindings, nested and simultaneous bindings | S8.4 |
| §8.6 type systems, type inference | S9.1 |
| §8.6 rule (8.1), type equivalence, Example 8.5 | S9.2 |
| §8.6 overloading | S9.3 |
| §8.6 coercion, polymorphism | S9.4 |
| Exercises 8.1–8.14, Figs. 8.11–8.12 | not used (Appendix D) |
| Bibliographic notes | S10.1 |
