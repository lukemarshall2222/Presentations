# Typed and Sewn
### Functional programming in a typed language: lists, patterns, higher-order functions, inferred and polymorphic types, datatypes, exceptions, and a little language built in ML
*An explainer for Chapter 9, "Functional Programming in a Typed Language", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 341–384 (PDF pp. 361–404). The source is a scan in `material/PL-con-con.pdf`. Code, figures and interpreter replies were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the one on Little Quilt, which this chapter implements. S7 re-introduces the quilt pieces, `turn` and `sew` in a minute. Lists, recursion and ML syntax are each introduced where they're first needed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 9.5", "Figure 9.7" or "Example 9.13". Section tags like *[§9.5]* are production notes only.
- **Forward and backward references are dropped.** The source points back to Little Quilt (§8.1, §8.2), to C++ templates (§6.7) and to modules (Chapter 6), and ahead to differentiation in Lisp (§10.4) and to Scheme (Chapter 10). The video says none of it. Where an idea matters it says just enough. For example, Scheme appears once as "a Lisp-family language" for contrast.
- **It is honest about dates.** The ML is Standard ML. Where today's Standard ML (the 1997 revision, with its standard library) answers or spells something differently from the source's interpreter, the video uses today's form and says nothing about the change (Appendix A.3–A.5).
- **Corrections are made silently on screen and listed in Appendix A.** Two examples in the source are wrong: `odd` is declared without its parameter, and an expression said to stand for v + (u*v) actually stands for v * (u + v).
- **Every value on screen is computed.** No ML system was available. Each example's result was reproduced by a Python model of the code (Appendix A.10), including both quilts' text displays, which match the source's printouts character for character.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S1.3, S3.2 and S6.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: what a pattern captures, where a list is built, which handler answers. None is decoration.
  - **Every value and every quilt on screen is computed** by the Python model or the quilt engine (Appendix A.10). Nothing made up for a demonstration appears without a *for example* tag.
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows; nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements:**
    - the **quilt pieces** in S7, computed by the quilt engine;
    - the **fire alarm** for exceptions, through S6 and reused by `sew`'s `fail` in S7.2 as a named callback.
    S8.2 calls back to S1.1's caterpillar.
  - **Not repeated from earlier videos.** One heavier effect, used once: `colorCorrection`, an old text terminal's cast on ML's quilt printouts (S7.4). It was one of only two effects still unused in any outline (checked 2026-12-09); the other is `translate`.
  - The first choices for many devices collided with earlier outlines and were replaced. Among them: faders, coat hangers, a yo-yo, tweezers, a ladder, a safety net, an usher, origami, shears, an adapter, a flare, a zipper, a robot arm, an abacus, a podium, a joker, a pantograph, balloons, a tug-of-war, pigeons and pneumatic tubes.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~22 min (9 sections, 28 beats). The cuts in Appendix D bring it to about 20. |
| **Assumed audience** | Someone who has written recursive functions in some language and has seen a list. No ML is assumed. Types like `int list` and the idea of a function value are introduced as they come. |
| **Thesis** | ML is a functional language whose influence is its **types**. Lists are its everyday structure: functions on them wind down the list and unwind back. **Declaring by cases** with **patterns** replaces `null`, `hd` and `tl` with the shape of the data itself. **Higher-order functions** (`map`, `remove_if`, `reduce`) do the work of control structures, and anonymous functions (`fn`) adapt others to fit them. ML **infers** types and lets functions be **polymorphic**, so `length` works on lists of anything. **Datatypes** define new types by their **value constructors**, which build values and take them apart again in patterns: trees, expressions, even lists themselves. **Exceptions** make failure explicit; handlers are found along the chain of calls. All of it comes together in a few lines that teach ML a whole little language of quilts. |
| **One-line answer** | Describe data by its shape, write functions by cases on that shape, pass functions around like values, and let the types be worked out for you. |

**Terminology (say each once, when it first appears):**
- **List; `nil`/`[]`; head and tail; cons (`::`); append (`@`).**
- **Linear recursive function; winding and unwinding phases.**
- **Declaration by cases; pattern; formal parameter; "don't care" (`_`); exhaustive and redundant cases.**
- **Higher-order function; filter; change function; `map`, `remove_if`, `reduce`; anonymous function (`fn x => …`); `op +`.**
- **Type inference; parametric polymorphism; type parameter (`'a`); ad hoc polymorphism (overloading).**
- **Datatype; value constructor; constant; recursive datatype; polymorphic datatype; type operator.**
- **Exception; `raise`; `handle`; uncaught exception.**
- **Function composition (`o`); string concatenation (`^`).**

### Notation on screen
- **ML** in mono. The interpreter's replies are indented beneath, as `val it = 14 : int`.
- **Lists** drawn as cells with a head and a tail where structure matters, and written `[1,2,3]` otherwise.
- **Trees** for `bitree` and `expr` values: open circles for leaves and filled circles for nonleaves, as the source draws them.
- **Quilts** drawn with the arcs and bands pieces, each with its dot, beside their ML list-of-rows form.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram.

### Running examples (all from the source; all values computed)
- **ML vs Lisp syntax.** `(+ 2 (* 3 4))` in Scheme and `2+3*4;` in ML. Both give 14; ML replies `14 : int`.
- **append and reverse.**
  - `fun append(x, z) = if null(x) then z else hd(x) :: append(tl(x), z)` and `fun reverse(x, z) = if null(x) then z else reverse(tl(x), hd(x)::z)`.
  - `append([1,2],[3,4,5])` = `[1,2,3,4,5]`. `reverse([1,2,3],[])` = `[3,2,1]`.
  - Winding: `reverse([2,3,4],[1])` → `reverse([3,4],[2,1])` → `reverse([4],[3,2,1])` → `reverse([],[4,3,2,1])` → `[4,3,2,1]`.
  - Unwinding: `append([],[1])` = `[1]`, `append([4],[1])` = `[4,1]`, then `[3,4,1]`, then `[2,3,4,1]`.
- **By cases.** `fun length([]) = 0 | length(a::y) = 1 + length(y)` and `fun append([], z) = z | append(a::y, z) = a :: append(y, z)`.
- **Precedence.** `3 * succ 4;` replies `15 : int`, and `3 * succ 4 :: [];` replies `[15] : int list`. `[15] = 3 * succ 4 :: [];` replies `true : bool`. `length 7::[]` is a type error, and `length(7::[])` is `1`.
- **Pattern pitfalls.**
  - `fun head(a::y) = a;` warns that the match is not exhaustive; then `head [7]` is `7`, and `head []` raises `Match`.
  - `fun f(nul) = 0 | f(a::y) = 1+f(y);` warns of a redundant pattern: `nul` is a variable.
  - `fun f(a, []) = [] | f(a, a::y) = f(a, y)` is an error: a duplicate variable in a pattern.
  - `strip(1, [1,1,2,3,1,1])` = `[2,3,1,1]`, by cases as `g` or with conditionals as `h`.
- **map, remove_if, reduce.**
  - `map square [1,2,3]` = `[1,4,9]`. `map first [(1,"a"),(2,"b"),(3,"c")]` = `[1,2,3]`. `map square (map first …)` = `[1,4,9]`.
  - Matrix `[[11,12,13,14],[21,22,23,24],[31,32,33,34]]`: `hd` gives the first row, `map hd` gives `[11,21,31]`, and `map tl` gives the remaining columns.
  - `map (fn x => x*2) [1,2,3,4,5]` = `[2,4,6,8,10]`.
  - `remove_if odd [0,1,2,3,4,5]` = `[0,2,4]`. `remove_if (fn x => x = 0) [0,7,0,4,0]` = `[7,4]`.
  - `reduce add [1,2,3,4,5] 0` = `15`, and `reduce multiply [1,2,3,4,5] 1` = `120`. `reduce op + [1,2,3,4,5] 0` = `15`. `(op *)` is read as a comment close, so it needs a space: `(op * )`.
- **Types.** `3*4;` replies `12 : int`. `fun succ n = n+1;` replies `int -> int`. `fun I(x) = x;` replies `'a -> 'a`. `length` has type `'a list -> int`, and `length(["hello","world"])` and `length([true,true])` are both `2`.
- **Datatypes.**
  - `datatype direction = north | south | east | west`.
  - `datatype bitree = leaf | nonleaf of bitree * bitree`. Five trees with `leafcount` 1, 2, 3, 3, 4.
  - `datatype quiltsyntax = a | b | turn of quiltsyntax | sew of quiltsyntax * quiltsyntax`.
  - `datatype expr = constant of int | variable of string | sum of expr * expr | product of expr * expr`, with `zero`, `one` and the differentiation function `d`.
  - `datatype 'a List = Nil | Cons of 'a * ('a List)`, with `Cons(1, Nil) : int List`.
- **Exceptions.**
  - `hd [];` raises `Hd`.
  - `member(3, [1,2,3,1,2,3])` = `[3,1,2,3]`, and `member(4, [])` raises `Nomatch`.
  - `2+3 handle Oops => 0` is 5. `(raise Oops) handle Oops => 0` is 0. `(raise Other) handle Oops => 0` raises `Other`.
  - `s(5,3)` = 2 and `s(5,15)` raises `Neg`; `subtract(5,3)` = 2 and `subtract(5,15)` = 0.
  - `fetch` tries patterns with `match … handle Nomatch => fetch(a, rest)`.
- **Little Quilt in ML.**
  - `datatype texture`, `datatype direction`, and `type square`, `row` and `quilt`.
  - `clockwise` and `turnsq`; `sew` by appending rows, raising `fail` when the heights differ.
  - `turn x = rev (map (turnsq o hd) x) :: turn (map tl x)`, stopping at `emptyquilt`.
  - `encode`, `cat`, `showrow` and `show`.
  - `quilt1`, three copies of a 4×2 `slice`, and `quilt2`, an octagon. Their text displays are computed and match the source.

### Pause beats (4 s countdown ring each)
1. **S1.3, Wind it down.** `reverse([2,3,4],[1])`, with `reverse(x, z) = if null(x) then z else reverse(tl(x), hd(x)::z)`. What comes back? *(`[4,3,2,1]`: each step moves the head onto the front of `z`.)*
2. **S3.2, Map twice.** `map square (map first [(1,"a"),(2,"b"),(3,"c")])`. What is it? *(`[1,4,9]`. The inner `map` takes the first of each pair, `[1,2,3]`, and the outer one squares them.)*
3. **S6.2, Which handler?** With exceptions `Oops` and `Other`: `(raise Other) handle Oops => 0`. What happens? *(`Other` is not caught: a handler for `Oops` has no effect on other exceptions, so it's raised on, uncaught.)*

---

## S0. Cold open (~1.2 min) *[Ch. 9 epigraph (Milner 1984); opening]*

**S0.1: Not *the* functional language**
- Milner, 1984, proposing Standard ML: "The proposed ML is not meant to be *the* functional language. There are too many degrees of freedom for such a thing to exist: lazy or eager evaluation, presence or absence of references and assignment, whether and how to handle exceptions, types-as-parameters or polymorphic type-checking, and so on." *(On screen: the quote, trimmed, with name and year.)*
- Functional languages share pure values, first-class functions and automatic storage management. They differ on evaluation and on types.

*Animation, slide S0-1 · Not *the* functional language*
- A combination lock with five dials, each labelled with one of Milner's degrees of freedom: *evaluation* (lazy | eager), *references and assignment* (yes | no), *exceptions* (how), *types* (parameters | polymorphic checking), and *…*. The dials spin while the quote is read, showing that there is no single right combination.
- On "shared", three dials go solid and stay put: *pure values*, *first-class functions*, *automatic storage*. These are the parts every functional language has in common.

**S0.2: A typed language**
- ML, short for Meta Language, was first designed for computer-assisted reasoning. Its influence is its types.
- Its syntax is familiar: `2+3*4` is written as is, and the interpreter replies `14 : int`, with the type. A Lisp-family language writes `(+ 2 (* 3 4))` and has no static types.
- What follows is the "core" of ML: no module system.

*Animation, slide S0-2 · A typed language*
- `2+3*4;` types in. The interpreter's reply comes back in a speech balloon, `14`, and the `: int` slides in after it in a second colour: *the reply carries its type*.
- Beside it, `(+ 2 (* 3 4))` types in, its parentheses nesting, with a dimmed caption: *no static types*.
- A small *core ML* tag sits in the corner; *modules* is greyed out next to it.

## S1. Exploring a list (~2.6 min) *[§9.1, Figs. 9.1–9.3]*

**S1.1: Lists and their parts**
- Lists are to functional programming what arrays are to imperative programming. In ML a list is a sequence of zero or more elements of one type: `[1,2,3]`.
- A list is either empty, `[]` or `nil`, or has the form `a :: y`, with head `a` and tail `y`. `[7]` is `7::[]`.
- The basic functions: `null` tests for empty, `hd` gives the first element, `tl` gives the rest, and `::` (cons) builds a list from a head and a tail.

*Animation, slide S1-1 · Lists and their parts*
- A list is a caterpillar: the head segment carries `1`, and the body segments carry `2` and `3`. `a :: y` labels the head `a` and the whole body `y`.
- `[]`, the empty list, is just the leaf the caterpillar sits on. `[7]` is a head segment on an empty body: `7::[]`.
- The four basic functions tag the parts: `null` (*on the leaf?*), `hd` (the head), `tl` (the body), and `::` (adds a new head).

**S1.2: Linear recursion: append and reverse**
- Most functions on lists look at the elements one by one: if the list is empty, something; otherwise, something involving `hd(x)`, `tl(x)` and the function itself. Control flow is recursion, and these functions are linear: the function appears once on the right.
- `append` implements `@`: `append([1,2],[3,4,5])` = `[1,2,3,4,5]`. Appending `[]` to `z` gives `z`; appending `a::y` to `z` gives `a :: append(y, z)`.
- `reverse(x, z)` moves the head of `x` onto `z`, one at a time: `reverse([1,2,3],[])` = `[3,2,1]`. ML's built-in `rev x` is `reverse(x, [])`.

*Animation, slide S1-2 · Linear recursion: append and reverse*
- `append([1,2],[3,4,5])`: the elements of the first list wait in line, and the result is built from the back, `5`, `4`, `3` unchanged, then `2` and `1` consed on: `[1,2,3,4,5]`.
- `reverse` as two stone cairns: the top stone of cairn `x` is lifted and set on top of cairn `z`, one stone at a time. `[1,2,3]` and `[]` end as `[]` and `[3,2,1]`, because the order flips as the stones move.
- A small `rev x = reverse(x, [])` tag.

**S1.3: Winding down, unwinding back** *(pause beat 1)*
- Linear recursive functions have two phases: a **winding** phase, in which the function works down the tail of the list, and an **unwinding** phase, in which control returns back up.
- Pause: `reverse([2,3,4],[1])`? *(`[4,3,2,1]`.)* With `reverse`, the cons happens on the way down, and the result is built in the second argument.
- With `append([2,3,4],[1])`, the calls wind down to `append([],[1])`, and the list is built on the way back: `[1]`, `[4,1]`, `[3,4,1]`, `[2,3,4,1]`.

*Animation, slide S1-3 · Winding down, unwinding back*
- During the countdown, only `reverse([2,3,4],[1])` and the question show.
- The answer: a climber rappels down a rock face, one ledge per call. Each ledge is labelled with the call's arguments: `([2,3,4],[1])`, `([3,4],[2,1])`, `([4],[3,2,1])`, `([],[4,3,2,1])`. The result is already complete at the bottom. The climb back up carries nothing new: *built on the way down*.
- Then `append([2,3,4],[1])` on the same rock face. The way down only collects the pending heads, and on the way back up each ledge adds its element: `[1]`, `[4,1]`, `[3,4,1]`, `[2,3,4,1]`: *built on the way back*.

## S2. Declaring functions by cases (~3.0 min) *[§9.2, Examples 9.1–9.5]*

**S2.1: Cases replace tests**
- A function on lists usually has two cases: the empty list, and a list `a::y`. ML lets you write the cases directly: `fun length([]) = 0 | length(a::y) = 1 + length(y)`.
- The structure is examined implicitly, with no `null`, `hd` or `tl`. `append` by cases is `fun append([], z) = z | append(a::y, z) = a :: append(y, z)`. It works exactly like the version with a conditional.

*Animation, slide S2-1 · Cases replace tests*
- A claw-machine grabber hangs over a list. Case `[]`: an empty tray, and the `0` lights. Case `a::y`: the claw picks up the head, labelled `a`, and the rest of the list slides out as `y`.
- The conditional version of `append` sits beside the version by cases, and the two run on the same input to the same result.

**S2.2: Application binds tightest**
- A function can be applied with or without parentheses, `f(x)` or `f x`, and application groups from the left: `f g x` is `(f g) x`.
- Application binds tighter than any operator; then come `*`, `/`, `div` and `mod`; then `+`, `-` and `^`; then `::` and `@`; and the comparisons bind loosest. So `3 * succ 4` is 15, and `3 * succ 4 :: []` is `[15]`.
- `length 7::[]` means `(length 7) :: []`, a type error, because `length` wants a list. `length(7::[])` is 1.

*Animation, slide S2-2 · Application binds tightest*
- `3 * succ 4 :: []` gets its grouping brackets dropped in, strongest first and each in its own colour: application (`succ 4`), then `*`, then `::`. It evaluates to `[15]`.
- `length 7::[]`: the application bracket grabs `length 7` first, and the bracket turns red, labelled *a list was expected*. With parentheses, `length(7::[])` = 1.

**S2.3: Patterns**
- A pattern is made of variables, constants, tuples, list constructors and value constructors: `[]`, `a::y`, `(x, y)`. The names in it are the formal parameters. `fun first(x, y) = x;`, and `_` matches anything and is ignored: `fun first(x, _) = x;`.
- The cases are tested in order, and ML warns about cases that are missing or can never be reached.
  - `fun head(a::y) = a;` gets *match not exhaustive*. It works on `[7]`, giving 7, but `head []` fails with `Match`.
  - Misspell `nil` as `nul`, and `nul` becomes a variable that matches every list, so the next case is *redundant*.

*Animation, slide S2-3 · Patterns*
- The space of all lists is drawn as a disc: a small slice for `[]` and the rest for `a::y`. `fun head(a::y) = a` shades only the `a::y` part, so the `[]` slice stays bare, with a warning tag: *not exhaustive*. `head [7]` lands in the shaded part and gives 7. `head []` lands on the bare slice: *Match*.
- `f(nul)` shades the whole disc at once, so the `a::y` case finds nothing left to cover: *redundant*.

**S2.4: One name per pattern**
- `strip(a, x)` removes leading `a`s: `strip(1, [1,1,2,3,1,1])` = `[2,3,1,1]`. It's tempting to write the case `f(a, a::y)`, but a formal may appear only once in a pattern: that's a *duplicate variable* error.
- Instead: `fun g(a, []) = [] | g(a, b::y) = if a=b then g(a,y) else b::y`. The same with conditionals alone is `h`, with `null`, `hd` and `tl`. Both give `[2,3,1,1]`, and declaration by cases usually reads better.

*Animation, slide S2-4 · One name per pattern*
- `strip(1, [1,1,2,3,1,1])`: the leading 1s drop off the front, leaving `[2,3,1,1]`.
- In the attempted pattern `f(a, a::y)`, both `a`s light red together: *one name per pattern*. Then `g` (by cases) and `h` (with conditionals) sit side by side, and both print `[2,3,1,1]`.

## S3. Functions as first-class values (~3.4 min) *[§9.3, Fig. 9.4, Examples 9.6–9.11]*

**S3.1: map**
- A **higher-order** function takes functions as arguments or returns them. Functions like `map` and `reduce` play the part of control structures, and they're defined, not built in.
- A **filter** copies a list, changing elements as it goes. `copy` changes nothing; `copysq` squares each element, so `[1,2,3,4,5]` becomes `[1,4,9,16,25]`.
- `map` takes the change function as an argument: `fun map f [] = [] | map f (a::y) = (f a) :: (map f y)`. `map square [1,2,3,4,5]` = `[1,4,9,16,25]`.

*Animation, slide S3-1 · map*
- `copysq` over `[1,2,3,4,5]`: a rolling pin rolls along the list, and each element it passes over comes out squared, `[1,4,9,16,25]`.
- The pin's handle is then unscrewed and relabelled *any f*: `map f`. The `map` definition types beside it, and `map square` replays the same roll.

**S3.2: Combining map** *(pause beat 2)*
- `map first [(1,"a"),(2,"b"),(3,"c")]` = `[1,2,3]`.
- Pause: `map square (map first [(1,"a"),(2,"b"),(3,"c")])`? *(`[1,4,9]`.)*
- A matrix as a list of rows: `hd` gives the first row, `map hd` the first column `[11,21,31]`, and `map tl` the remaining columns.

*Animation, slide S3-2 · Combining map*
- During the countdown, only the expression and the question show.
- The answer: the pairs roll under a *first* pin, which leaves `[1,2,3]`, then under a *square* pin, which leaves `[1,4,9]`.
- The matrix is an egg carton of three rows. `hd` lifts out the whole first row. `map hd` takes the first egg from each row, `[11,21,31]`, and `map tl` leaves the other three columns in the carton.

**S3.3: Anonymous functions and remove_if**
- `fn x => x*2` is a function without a name: an expression whose value is a doubling function. `map (fn x => x*2) [1,2,3,4,5]` = `[2,4,6,8,10]`.
- `remove_if f` copies a list, dropping the elements on which `f` is true. With `fun odd x = (x mod 2) = 1`, `remove_if odd [0,1,2,3,4,5]` = `[0,2,4]`, and `remove_if (fn x => x = 0) [0,7,0,4,0]` = `[7,4]`.

*Animation, slide S3-3 · Anonymous functions and remove_if*
- `fn x => x*2` appears as an unlabelled tool card with no name on it, and slots straight into `map`, which gives `[2,4,6,8,10]`.
- `remove_if odd [0,1,2,3,4,5]` as whack-a-mole: each element pops up in turn, the odd ones are whacked back down, and `[0,2,4]` remain. The predicate `fn x => x = 0` replays it on `[0,7,0,4,0]`, leaving `[7,4]`.

**S3.4: reduce**
- `sum_all` adds up a list, starting from 0; `product_all` multiplies, starting from 1. `reduce` generalizes them: `fun reduce f [] v = v | reduce f (a::y) v = f(a, reduce f y v)`.
- `reduce add [1,2,3,4,5] 0` = 15, and `reduce multiply [1,2,3,4,5] 1` = 120. Operators can be passed directly as `op +` and `op *`.
- A trap: `(op *)` ends with `*)`, which closes a comment, and the interpreter reports an unmatched close comment. Write `(op * )`.

*Animation, slide S3-4 · reduce*
- `reduce add [1,2,3,4,5] 0`: a snowball starts at the right end as the initial `0` and rolls leftward. It takes in each element through `f`: 5, then 9, 12, 14, and 15 at the left end. The `multiply` run follows, starting from 1 and ending at 120.
- The trap: in `(op *)`, the characters `*)` light like a closing comment bracket, and the interpreter's complaint appears. A space is added, and the snowball rolls again to 120.

## S4. Implicit types (~2.2 min) *[§9.4]*

**S4.1: Types without declarations**
- ML checks types strictly before running, yet its programs are almost free of type declarations: it infers them. `3*4;` replies `12 : int`. `fun succ n = n+1;` replies `val succ = fn : int -> int`: `n` must be an integer, because 1 is.
- A type can be stated with `expression : type`. Where `+` could be integer or real addition, ML picks integer unless a type somewhere says otherwise: `fun add(x, y) : real = x + y` gives `real * real -> real`.

*Animation, slide S4-1 · Types without declarations*
- An evidence board for `fun succ n = n+1`: a red string runs from the literal `1` (pinned *int*) to `+` (pinned *int*·*int* or *real*·*real*), and on to `n`, which gets pinned *int*. The board's conclusion is `int -> int`.
- `fun add(x, y) : real = x + y`: a new pin labelled *real* goes up on the result, the strings redraw, and the conclusion becomes `real * real -> real`.

**S4.2: Parametric polymorphism**
- `fun I(x) = x;` replies `'a -> 'a`. `'a` is a type parameter, so `I` works on integers, strings, functions, even itself. Polymorphism with parameterized types is **parametric polymorphism**; overloading is sometimes called *ad hoc* polymorphism.
- Lists make polymorphism natural. `[0,1,2]` is an `int list`, and `["zero","one","two"]` a `string list`. `length` has type `'a list -> int`: `length(["hello","world"])` is 2, and so is `length([true,true])`.
- ML was one of the earliest languages to let user-defined functions be polymorphic.

*Animation, slide S4-2 · Parametric polymorphism*
- `fun I(x) = x` replies `'a -> 'a`, and `'a` gets a small *any type* tag.
- `length` as a surveyor's measuring wheel. It rolls along `["hello","world"]` and clicks 2, then along `[true,true]` and clicks 2, never looking at what's in the cells. The type `'a list -> int` is written on the wheel's handle.
- A one-line note: *ad hoc polymorphism = overloading*.

## S5. Datatypes (~3.0 min) *[§9.5, Figs. 9.5–9.6, Examples 9.12–9.13]*

**S5.1: Value constructors**
- A datatype declaration introduces a type name and value constructors for making its values. In its simplest form it lists constants: `datatype direction = north | south | east | west`, like an enumeration.
- Constructors can take parameters, and the type can be recursive: `datatype bitree = leaf | nonleaf of bitree * bitree`. A bitree is `leaf`, or `nonleaf` applied to two bitrees. Five small trees and their expressions, from `leaf` to `nonleaf(nonleaf(leaf, leaf), nonleaf(leaf, leaf))`.
- Abstract syntax fits the same mould: `datatype quiltsyntax = a | b | turn of quiltsyntax | sew of quiltsyntax * quiltsyntax`.

*Animation, slide S5-1 · Value constructors*
- `datatype direction`: four plain beads appear, one per constant.
- `bitree` as a molecule model kit: `leaf` is a single atom, and `nonleaf` is a connector joining two parts. The five trees snap together from the kit, each with its expression beside it.
- `quiltsyntax` types in, with its four constructors lit to match the kit's vocabulary: two atoms, `a` and `b`; a one-armed connector, `turn`; and a two-armed one, `sew`.

**S5.2: Patterns take values apart**
- `fun leafcount(leaf) = 1 | leafcount(nonleaf(s, t)) = leafcount(s) + leafcount(t)`. The pattern `nonleaf(s, t)` binds the two subtrees. The five trees have 1, 2, 3, 3 and 4 leaves.
- Without patterns, you'd write `isleaf`, `left` and `right` and test explicitly. `left` and `right` are defined only for nonleaves; on a leaf they raise an exception at run time. Patterns do the classifying and the extracting in one step.

*Animation, slide S5-2 · Patterns take values apart*
- `leafcount` on the five trees: each leaf lights `1`, and the counts climb the branches, adding at each `nonleaf`, until the root shows 1, 2, 3, 3 and 4.
- The `isleaf`/`left`/`right` version follows as three explicit steps, compared with the pattern version's single step. `left(leaf)` flashes red: *defined only for nonleaves*.

**S5.3: Expressions and their derivatives**
- `datatype expr = constant of int | variable of string | sum of expr * expr | product of expr * expr`. `product(v, sum(u, v))` stands for v * (u + v).
- The rules of differentiation become cases of `d x E`: a constant gives `zero`; the variable `x` gives `one` and any other variable `zero`; a sum gives the sum of the derivatives; and a product gives `sum(product(d x e1, e2), product(e1, d x e2))`.
- Constructors work in both directions: on the left of `=` they take an expression apart, and on the right they build the result.

*Animation, slide S5-3 · Expressions and their derivatives*
- `product(v, sum(u, v))` builds as a tree, captioned v * (u + v).
- The rules of `d` stand as a five-row panel. Each node of the tree visits the panel, its matching row lights, and the result subtree appears in the output tree on the right, built node by node: `sum(product(d v v, sum(u,v)), product(v, d v (sum(u,v))))` (computed).
- One case is shown in both directions: on the left of `=`, `sum(e1, e2)` takes a node apart; on the right, `sum` builds the result.

**S5.4: Polymorphic datatypes**
- `datatype 'a List = Nil | Cons of 'a * ('a List)` defines lists themselves. `List` is a type operator: `Nil : 'a List`, and `Cons : 'a * 'a List -> 'a List`.
- `Cons(1, Nil)` replies `Cons (1,Nil) : int List`.

*Animation, slide S5-4 · Polymorphic datatypes*
- `Cons` is a two-pocket pouch: one pocket holds a value, and the other holds the rest of the list, itself a pouch or `Nil`, an empty pouch. `Cons(1, Nil)` is one pouch holding 1 and an empty pouch: `int List`.
- `List` takes `'a` as a parameter: the pouch's value pocket is labelled `'a`, then `int`.

## S6. Exceptions (~2.4 min) *[§9.6, Examples 9.14–9.17]*

**S6.1: Raising**
- What is the head of an empty list? `hd [];` gives *uncaught exception Hd*. Lisp programs often return the empty list for such cases, and C programs often return 0. ML makes the failure explicit.
- `exception Nomatch;` declares one, and `raise Nomatch` raises it. `member(a, x)` returns the list from the first `a` onward: `member(3, [1,2,3,1,2,3])` = `[3,1,2,3]`. On an empty list it raises `Nomatch`.

*Animation, slide S6-1 · Raising*
- **Exceptions as a fire alarm**, the recurring device for this section. `hd []` pulls the alarm, labelled `Hd`, and the bell rings: *uncaught exception Hd*.
- `exception Nomatch;` installs a new alarm, with its name on the pull-station. `member(3, [1,2,3,1,2,3])` returns `[3,1,2,3]`, and `member(4, [])` pulls `Nomatch`.

**S6.2: Handling** *(pause beat 3)*
- `expression handle name => expression2` behaves like the first expression, unless `name` is raised while evaluating it; then the value of `expression2` is the result.
- `2+3 handle Oops => 0` is 5, and `(raise Oops) handle Oops => 0` is 0. Pause: `(raise Other) handle Oops => 0`? *(Uncaught exception `Other`.)*

*Animation, slide S6-2 · Handling*
- `handle Oops => 0` is a fire warden whose armband reads *Oops*. In `2+3 handle Oops => 0`, no alarm rings and the result is 5. In `(raise Oops) handle Oops => 0`, the warden answers the alarm and the result is 0.
- During the countdown, only `(raise Other) handle Oops => 0` and the question show.
- The answer: the `Other` alarm rings, the Oops warden doesn't respond, and the bell keeps ringing: *uncaught exception Other*.

**S6.3: Handlers along the call chain**
- Exceptions are handled dynamically. If `f` calls `g`, `g` calls `h`, and `h` raises an exception, handlers are sought along `h`, `g`, `f`, and the first one found catches it.
- `s(m, n)` returns `m - n`, or raises `Neg` if that would be negative: `s(5,3)` = 2, and `s(5,15)` raises `Neg`. `subtract(m, n) = s(m, n) handle Neg => 0`: `subtract(5,15)` = 0.
- In pattern matching against a database, `fetch(a, pat::rest) = match(a, pat) handle Nomatch => fetch(a, rest)` tries each pattern in turn, and an empty database raises `Notfound`.

*Animation, slide S6-3 · Handlers along the call chain*
- A building with three floors, `f` on top, `g` in the middle and `h` at the bottom: a call chain. `h` pulls the alarm. It rings on `h`'s floor first, then on `g`'s, then on `f`'s, until a warden for that alarm answers.
- `subtract(5,15)`: `s` pulls `Neg`, and `subtract`'s Neg warden answers with 0. `fetch` replays over a list of patterns: each `match` that pulls `Nomatch` is answered by `fetch`, which moves on to the next pattern.

## S7. A little language, built in ML (~3.4 min) *[§9.7, Figs. 9.7–9.11]*

**S7.1: Quilts as types**
- A little language of quilts: two square pieces, `a` with arcs and `b` with bands, each with a dot in its north-east corner. `turn` rotates a quilt 90° clockwise. `sew` joins two quilts of equal height side by side. Its expressions use ML's syntax, so ML only needs four definitions: `a`, `b`, `sew` and `turn`.
- `datatype texture = arcs | bands; datatype direction = ne | se | sw | nw; type square = texture * direction; type row = square list; type quilt = row list;`. Then `val a = [[(arcs, ne)]]` and `val b = [[(bands, ne)]]`.

*Animation, slide S7-1 · Quilts as types*
- The quilt pieces return: `a` (arcs) and `b` (bands), each with its dot. `turn` and `sew` play once on them, quickly.
- The type declarations build as nested boxes: `quilt` ⊃ `row` ⊃ `square` ⊃ `(texture, direction)`. `val a = [[(arcs, ne)]]` slots into the innermost box.

**S7.2: sew**
- A quilt is a list of rows, so `sew` appends corresponding rows: `fun sew([], []) : quilt = [] | sew(r::x, s::y) = (r@s) :: sew(x, y) | sew(_) = raise fail`. Two quilts of different heights run out of rows at different times, and `fail` is raised.

*Animation, slide S7-2 · sew*
- `sew` on two quilts from the source's sewing figure: row 1 of the left quilt reaches across and hooks onto row 1 of the right, `r@s`, then row 2. The result is `[[(arcs,ne),(arcs,sw),(arcs,sw),(arcs,se)],[(bands,sw),(arcs,ne),(arcs,nw),(bands,se)]]` (computed).
- With unequal heights, one side runs out of rows first, and the hook finds nothing: `raise fail`, shown as the same fire alarm going off.

**S7.3: turn**
- `clockwise` maps `ne` to `se`, `se` to `sw`, `sw` to `nw` and `nw` to `ne`, and `turnsq (tex, dir) = (tex, clockwise dir)` turns one square.
- The left column of a quilt becomes its top row. `map hd x` extracts the first column, `map (turnsq o hd) x` turns those squares (`o` is composition), and `rev` puts them in order.
- So `turn x = rev (map (turnsq o hd) x) :: turn (map tl x)`, stopping when `emptyquilt x`: every row has been used up.

*Animation, slide S7-3 · turn*
- The source's 3×4 turning example: `map hd` lifts the left column out as a strip, `turnsq` gives each square a quarter turn (`clockwise` maps `ne` to `se`), `rev` flips the strip end for end, and it lies down as the new top row: `[(bands,se),(bands,se),(arcs,se)]` (computed).
- `map tl` leaves the rest of the quilt, and the step repeats on it until `emptyquilt` is reached. The finished turned quilt matches the engine's `turn`.

**S7.4: Showing quilts**
- ML is text-based, so each square becomes a pair of two-line strings: `encode (arcs, ne) = ("~~~", "  *")`, and so on for all eight squares. `cat` concatenates a list of strings with `reduce op^`, `showrow` prints a row on two lines, and `show` prints every row.
- `quilt1` sews three copies of a 4×2 slice side by side, and `quilt2` builds an octagon from four corners and four edges. `show` prints both as text, computed here, and identical to the source's printouts.

*Animation, slide S7-4 · Showing quilts*
- `encode` maps each square to two short strings. Each string is drawn as cross-stitch on aida cloth, one stitch per character, beside the square it encodes.
- `show quilt1` and `show quilt2` print. A `colorCorrection` (its only use) gives the printout the cast of an old text terminal: *ML is text-based*. Beside each printout, the same quilt is drawn with pieces, all computed, so the text and the picture match.

## S8. Close (~0.8 min) *[Bibliographic notes]*

**S8.1: Where it came from**
- ML began as the language of a system for machine-assisted formal proofs, which is why it emphasizes type checking. Standard ML's defining document is by Milner, Tofte and Harper (1990).
- McCarthy (1981) recalled that symbolic differentiation motivated much of Lisp: recursive functions with conditional expressions, a version of `map`, Church's lambda notation for anonymous functions (1941), and garbage collection. "No solution [for erasure of abandoned list structure] was apparent at the time, but the idea of complicating the elegant definition of differentiation with explicit erasure was unattractive."

*Animation, slide S8-1 · Where it came from*
- A scrapbook page with three items, each with its name and year: Milner, Tofte and Harper (1990), the definition of Standard ML; McCarthy (1981), whose quote is set as it is read; and Church (1941), lambda notation.
- A small note beside the first: *built for machine-assisted proof, so types matter*.

**S8.2: The thread**
- Data described by its shape, and functions written by cases on that shape. Functions passed around as values, types worked out for you, and failures made explicit. Put those together, and a few lines teach a language to draw quilts.

*Animation, slide S8-2 · The thread*
- A callback to S1.1: the caterpillar crawls once across the screen and its segments become `quilt2`'s rows. The title settles: *Typed and Sewn*.

---

## Storyboard notes (2026-12-09)

- **Built** in `video/` (Remotion), from this outline, with the kit and quilt engine of *Turn and Sew*. It has 28 scenes in 9 chapters; stills and narration are in `storyboard/index.html`.
- **Estimated length:** 17:04, including chapter cards and gaps, at 14.3 characters a second. That is under the outline's 22 minutes, because the narration came out tighter than budgeted.
- **The quilt engine** (`src/motifs.tsx`) now also computes the program's two quilts, `Q2.quilt1` and `Q2.quilt2`, exactly as the ML code builds them. It also holds the text encoding (`ENCODE`, `showLines`): the printed quilts are computed and match the source's printouts. `S0702`'s sew and `S0703`'s turn use the engine's `sew` and `turn`.
- **Changes from the outline:**
  - **S0001:** two dial labels are shortened to fit (*params | poly*, *how? | none*).
  - **Interpreter messages** are named in words (*match not exhaustive*, *duplicate variable in pattern*, *a list was expected*), not verbatim (Appendix A.5).
  - **S0302:** the answer's two rolls play in the first second of the answer, matching the short narration. `map tl` is a caption, not a separate step.
  - **S0401:** adds a *default int* note: without a hint, `int * int -> int`.
  - **S0503:** the rules panel has five rows (the variable rule is split in two). Unfinished derivatives show as dashed placeholders until their rule fills them.
  - **S0603:** the `fetch` patterns are generic *pattern 1, 2, 3* chips, tagged *for example*. The call-chain warden's armband reads *E*, because the narration names no exception there.
  - **S0702:** the failure case is `pile(a, b)` (2 rows) against `a` (1 row), the smallest pair of different heights.
  - **S0704:** each quilt sits beside its printout, and `colorCorrection` gives the printouts a terminal cast.
  - **S0802:** the closing caterpillar has four segments, which become `quilt2`'s four rows. Its values are 4, 3, 2, 1, not S0101's 1, 2, 3.
  - **Timing:** some steps inside scenes (S0302's matrix, S0503's rule walk, S0601–S0603, S0801's quote) use word times read from `timing.json`, so they follow the real audio once it exists.

## Video built (2026-12-09)

- **Rendered:** `out/typed-and-sewn.mp4`, 16:56 (1016.85 s), 1920×1080, H.264 with AAC. It has 28 scenes in 9 chapters, with 16:25 of narration (eleven_v4, Clyde).
- **Also in `out/`:** `chapters.txt`, `typed-and-sewn.srt` (310 cues) and `thumbnail.png`. `deck/` plays the video with chapters and captions, and is listed in the viewer under Chapter 9.
- **Checks:**
  - Speech-to-text flagged 5 of 28 scenes, all for formatting only (symbols and digits spoken as words).
  - The stills were re-rendered against the final audio.
  - The three pause countdowns (S0103, S0302, S0602) show only the question.
  - The quilt printouts in S0704 are computed and match the pictures square for square.
- **S0704 change after review:** the first `colorCorrection` barely showed, because near-white text can't take a tint. The printout text is now neutral grey, and the effect lowers whites and highlights before tinting (`tint -1, temperature -0.2, whites -0.5, highlights -0.4, saturation 1.6`). The result is a clear green-phosphor terminal.
- Not committed or uploaded.

## Appendix A: Facts to confirm or decide before building

1. **`fun odd = (x mod 2) = 1`** (§9.3, Example 9.9) has no parameter. It should be `fun odd x = (x mod 2) = 1`. The video writes the corrected form. Checked: `remove_if odd [0,1,2,3,4,5]` = `[0,2,4]`.
2. **"A counterpart of the expression v + (u*v) is product(v, sum(u,v))"** (§9.5) is wrong: `product(v, sum(u, v))` stands for v * (u + v). The counterpart of v + (u*v) would be `sum(v, product(u, v))`. The video says `product(v, sum(u, v))` stands for v * (u + v) (recommended), with no comment.
3. **Overloading** (§9.4). The source shows `fun add(x,y) = x + y;` rejected as unresolvable. Standard ML as revised in 1997 defaults an unresolved arithmetic operator to `int`. The video states today's rule and shows a type hint switching it to `real`.
4. **`output(std_out, …)`** (§9.7) is the pre-1997 I/O. Today's Standard ML writes `TextIO.output(TextIO.stdOut, …)`, or simply `print`. **Decision:** show `showrow` with `print` (recommended: `print (cat (map first encodings) ^ "\n")`), or as given with an *early ML* tag.
5. **Interpreter messages** (*match not exhaustive*, *redundant patterns*, *duplicate variable*, *tycon mismatch*, *unmatched close comment*) differ in wording between implementations. The video names each condition in words, with the source's wording only as a gist.
6. **`val w = variable("v")`** (§9.5) is most likely meant to be `variable("w")`, but `w` is never used. The video shows only `u` and `v`.
7. **The types of `g` and `h`** print as `''a * ''a list -> ''a list`. The double quote marks an equality type variable: these functions compare elements with `=`. The video shows the type without dwelling on the double quote, or adds one line explaining it. **Decision:** leave it out (recommended).
8. **Back references** to C++ templates (§6.7), modules (Ch. 6) and Little Quilt (§8.1) are dropped. S7.1 re-introduces the quilts in a beat.
9. **Exercises 9.1–9.14 aren't used** (Appendix D). Exercise 9.11 is based on Weizenbaum's Eliza; the video leaves the Eliza note out.
10. **Checked by script** (`scratchpad/ch9chk/check.py`, a Python model of each example):
    - `append`, and `reverse` with its winding trace;
    - `strip`, the precedence examples, `map`, `remove_if` and `reduce`;
    - the matrix `hd`, `map hd` and `map tl`;
    - `leafcount` on the five trees;
    - `d` on `product(v, sum(u, v))`;
    - `member`, `s` and `subtract`;
    - the turning figure's first row: `[(bands,se),(bands,se),(arcs,se)]`;
    - that the ML `turn` (`rev (map (turnsq o hd) x) :: turn (map tl x)`) equals the simulation's turn on every test quilt;
    - `quilt1` and `quilt2`: computed, with their `show` output matching the source's printouts exactly.
    No ML system was available, so the interpreter replies are the source's, apart from A.3–A.5.
11. **Names and years on screen:** Milner (1984), the epigraph; Milner, Tofte and Harper (1990); McCarthy (1981), with his quote; Church (1941).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| ML | M-L | "M L" |
| `::` | cons | "cons" |
| `@` | append | "append" |
| `^` | concatenate | "concatenate" |
| `o` | composed with | "composed with" |
| `'a`, `''a` | alpha | "alpha" |
| `hd`, `tl` | head, tail | "head", "tail" |
| `nil`, `Nil`, `Cons` | nil, cons | "nil", "cons" |
| `fn x => x*2` | fn x, x times two | "fn x, to x times two" |
| `remove_if` | remove-if | "remove-if" |
| `sum_all`, `product_all` | sum-all, product-all | "sum-all", "product-all" |
| `turnsq` | turn-square | "turn-square" |
| `emptyquilt` | empty-quilt | "empty-quilt" |
| `showrow` | show-row | "show-row" |
| `leafcount`, `nonleaf` | leaf-count, non-leaf | "leaf-count", "non-leaf" |
| `Nomatch`, `Notfound` | no-match, not-found | "no-match", "not-found" |
| Milner, Tofte, Harper | — | — |

## Appendix C: Build plan

The same Remotion pipeline as *Turn and Sew*:
- the project in `products/typed-and-sewn/video/`, copied from that video's kit, including its quilt engine and renderer;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 9, and a `VIDEO_INDEX.md` row.

New pieces:
- `quilt1` and `quilt2` added to the quilt engine, together with the text encoding, so the ASCII displays are computed too;
- a list-cell drawer for winding and unwinding;
- a tree drawer for `bitree` and `expr`;
- a call-chain drawer for exception handling.

## Appendix D: Decisions

- **Title.** *Typed and Sewn* is a working title. Alternatives: *By Cases*, *Shape of the Data*, *Map, Reduce, Raise*.
- **One video or two.** It fits one video of about 23 minutes. The natural split is after S4:
  1. lists, cases, higher-order functions and types, about 12 min;
  2. datatypes, exceptions and Little Quilt in ML, about 11 min.
- **Corrections** (Appendix A.1–A.2): silent (recommended), or pointed out.
- **I/O in `showrow`** (Appendix A.4): `print` (recommended), or the source's `output(std_out, …)` with a tag.
- **Pause beats.** Other candidates:
  - `append([2,3,4],[1])`;
  - `remove_if (fn x => x = 0) [0,7,0,4,0]`;
  - `leafcount` of the last tree (4);
  - `subtract(5,15)` (0).
- **Exercises not used:**
  - 9.1–9.2, list functions (`member`, `least`, `less`, `adjacent`, adjacent duplicates);
  - 9.3, tail recursion with accumulators;
  - 9.4, Quicksort;
  - 9.5–9.6, sets as lists;
  - 9.7–9.8, tracing `append`, `reverse` and `reduce`;
  - 9.9, matrices as lists;
  - 9.10, identities for `reduce`;
  - 9.11, an Eliza-style pattern matcher;
  - 9.12, printing `expr`;
  - 9.13, `show` on `sew(a, sew(b,a))`;
  - 9.14, `explode` and `implode`.

  9.3, 9.8 and 9.13 would make a good worked-problems video.
- **Length.** If time is short, cut in this order:
  1. S2.4's `g` vs `h`, keeping the duplicate-variable rule;
  2. S3.2's matrix example;
  3. S6.3's `fetch`;
  4. S7.4's `cat`/`showrow` detail, keeping the two quilt printouts.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 9 epigraph (Milner 1984), opening (ML vs Scheme, core ML) | S0.1–S0.2 |
| §9.1 operations on lists, Fig. 9.1 | S1.1 |
| §9.1 linear functions, length, append and reverse, Fig. 9.2 | S1.2 |
| §9.1 winding and unwinding, Fig. 9.3 | S1.3 |
| §9.2 declaration by cases | S2.1 |
| §9.2 function application, precedence, Examples 9.1–9.2 | S2.2 |
| §9.2 patterns, don't-care, case analysis, Examples 9.3–9.4 | S2.3 |
| §9.2 Example 9.5 (strip, g and h) | S2.4 |
| §9.3 higher order, filters, copy, copysq, map, Fig. 9.4 | S3.1 |
| §9.3 utility of map, Examples 9.6–9.7 | S3.2 |
| §9.3 anonymous functions, Example 9.8, remove_if, Example 9.9 | S3.3 |
| §9.3 reduce, Examples 9.10–9.11 | S3.4 |
| §9.4 type inference, explicit types, overloading | S4.1 |
| §9.4 parametric polymorphism | S4.2 |
| §9.5 value constructors, bitree, Fig. 9.5, quiltsyntax | S5.1 |
| §9.5 operations on constructed values, Example 9.12 | S5.2 |
| §9.5 differentiation, Fig. 9.6 | S5.3 |
| §9.5 polymorphic datatypes, Example 9.13, discussion | S5.4 |
| §9.6 exceptions, raise, Example 9.14 | S6.1 |
| §9.6 handle, Example 9.15 | S6.2 |
| §9.6 handlers along the call chain, Examples 9.16–9.17 | S6.3 |
| §9.7 opening, Fig. 9.7, representation of quilts | S7.1 |
| §9.7 operation sew, Fig. 9.9 | S7.2 |
| §9.7 operation turn, Fig. 9.10, auxiliary functions, Fig. 9.8 | S7.3 |
| §9.7 displaying a quilt, Fig. 9.11, Little Quilt expressions | S7.4 |
| Exercises 9.1–9.14, Figs. 9.12–9.13 | not used (Appendix D) |
| Bibliographic notes | S8.1 |
