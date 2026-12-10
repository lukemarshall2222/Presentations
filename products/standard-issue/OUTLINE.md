# Standard Issue
### Standard ML from the prompt up: values and types, bindings and patterns, functions as values, polymorphism and overloading, datatypes and abstract types, exceptions, references, then structures, signatures and functors

*A series of explainers for Robert Harper, "Introduction to Standard ML" (School of Computer Science, Carnegie Mellon University; with exercises by Kevin Mitchell, Edinburgh), 106 PDF pages, in `material/PL-handouts/Harper-Intro.pdf`. Chapter 1 (Introduction) and Chapter 2 (The Core Language, with the answers to its exercises in Appendix A) are Parts 1–3 below. Chapter 3 (The Modules System) and Chapter 4 (Input-Output) are Parts 4 and 5. The PDF's text layer drops every digit and every ligature (for example `- ( + ) div ;`), so all code, replies and numbers were read from the page images at 100 dpi.*

A series of rendered videos with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **Each part is standalone.** Each assumes only that the viewer has programmed in some language. Parts 2 and 3 each open with a refresher of under a minute covering what they lean on, never "last time" or "next time". No part assumes any other video, including the ones on ML, Scheme or Prolog.
- **It never points at its source.** The screen and the voiceover never say "the notes", "the book", "the handout", "Chapter 2", "Section 2.5" or "Exercise 2.5.3". Section tags like *[§2.5]* are production notes only. Harper, Milner and the other people behind ML may be named as history.
- **Exercises become pause beats or worked examples.** The source's exercises (with their answers) supply all nine pause beats and several worked examples, but they are never called exercises or numbered.
- **No forward references.** The source says things like "we shall have more to say about this later" and "we will return to this problem later, when a more elegant mechanism … will be discussed". The video says none of it. A topic that belongs to a later part is simply not raised.
- **It is honest about dates.** The source was written for the Edinburgh compiler around 1988–1990. The video keeps its simple reply style (`- ` for the prompt, `> ` for the reply) but shows what Standard ML has meant since its 1997 revision wherever the two differ: `floor` returns an `int`, a lone `+` defaults to `int`, exceptions carry values with `of`, uncaught failures are reported as `uncaught exception Div` or `Bind`, and polymorphic references fall under the value restriction (Appendix A.2).
- **Corrections are made silently on screen and listed in Appendix A.** The source has about a dozen slips: wrong replies (`17 div 20` printed as `1`; `floor` typed `real`; `"\""` echoed as `"""`), one ill-typed call to `map`, a misprinted type for `compose`, and a colour-mixing function that does not compile (Appendix A.1).
- **Every reply on screen is checked.** No Standard ML system was available, and none was installed. Each phrase was translated to OCaml and run (`check/core.ml`: 127 checks, all passing), and the polymorphic types were compared with OCaml's inferred types (`check/types.ml`, `check/types.out`). Where SML and OCaml differ (equality types, overloading, the value restriction), the SML answer was settled by the rules of the 1997 Definition (Appendix A.3).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats per part**, each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: which part of a phrase gets which type, which binding a name finds, which clause a value falls into, where an exception lands. None is decoration.
  - **Every reply, value and type on screen is computed** (Appendix A.3). Things drawn only to explain, such as the Hanoi rods, the queens' board, the heap's lockers or a stream's coil, are tagged *illustration*.
  - Restraint (REMOTION_GUIDE.md §11): at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows; nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements, series-wide** (the only devices allowed to repeat; every other device appears once in the series):
    - **the prompt exchange:** a phrase is typed after `- `; its **type chip** (blue) docks in the reply line *before* the value (gold) prints after `> `, because the type is known before the phrase runs (1·S0.1 onward, in every part);
    - **the binding tower:** a right-margin stack of slim plates, `name = value : type`. A declaration adds a plate on top; a rebinding slides a new plate *over* the old one, which stays, covered, never changed (1·S4 onward; Part 4 frames the tower as a structure);
    - **the constructor tree:** a value drawn as the tree of constructors that built it (`::`, pairs, records, datatype constructors; violet nodes, gold leaves), which patterns are laid over (1·S3.3 onward).
  - **Heavy effects, each used once in the series and for one meaning** (allotted for this series so no two handout videos share one; checked against the ledger in `REMOTION_GUIDE.md` §11):
    - *Part 1:* `pageTurn`, the Definition of 1990 turning to its 1997 revision (1·S0.2); `chromaticAberration`, two types that won't register on each other in a type clash (1·S1.2); `regionBlur`, a binding hidden but not changed (1·S4.2); `speckle`, a value matched by `_` scattering away unbound (1·S5.4).
    - *Part 2:* `bevelAlpha`, a function as a polished pebble with no visible parts (2·S1.3); `lightTrail`, call-by-value evaluating `fact(n-1)` forever (2·S2.3); `irisWipe`, static scope opening from a use back to its definition (2·S4.1); `tile`, one function laid over every element by `map` (2·S4.3); `radialProgressiveBlur`, counting change's sub-counts multiplying past usefulness (2·S5.2).
    - *Part 3:* `contourLines`, recursion following the nested shape of a tree (3·S2.1); `tear`, a peek behind an abstract type's interface (3·S3.1); `shatter`, an exception that reaches the top level uncaught (3·S4.1); `noise`, what a polymorphic reference would garble (3·S6.3); `exposure`, a stream element computed once and fixed (3·S7.2).
    - *Part 4:* `checkerboard`, the gap where an unbound name would be (4·S1.2); `colorKey`, matching keying out a row the signature doesn't mention (4·S2.3); `linearGradientTint`, the signature's `t` taking on the structure's definition while matching (4·S3.2); `halftoneLinearGradient`, dependence by construction fading once `S` is built (4·S4.1); `noiseDisplacement`, `T.Barf`'s name unreadable outside `T`'s sight (4·S4.2); `pattern`, the pervasives as the ground a closed signature stands on (4·S4.3).
    - *Part 5:* `filmBurn`, a transparent view leaking `t = int` (5·S0.1); `linearGradient`, the opaque panel that `:>` paints over a structure (5·S1.1); `radialWipe`, a bug fix's recompilation sweeping every dependent unit (5·S3.3); `zoomBlur`, functors reapplied rather than recompiled (5·S3.5); `cylinder`, a character stream as a paper roll (5·S4.1); `evolve`, the board's rows appearing as they are output (5·S4.3).
  - **Recurring within Parts 4–5:** the binding tower **boxed into a framed structure**, its name engraved on the lintel (4·S1.1 onward, and 5·S0.1); in Part 5, the **functor machine** with a signature-shaped intake and outlet (5·S2.1 onward). Callbacks are named where they occur (the argument boxes in 4·S3.3, the dangling leg in 4·S4.4, the mail slot in 5·S2.3, the merge in 5·S3.5, and the close of 5·S5.1).
  - First choices that collided with earlier outlines, or with the other handout videos, and were replaced: a river confluence of dialects, a tunnel and a vending machine for function types, a switchboard for overloading, a zipper for structural equality, jars for references, a darkroom print for the memoised stream, frosted glass for abstraction, serial numbers for generative exceptions, an elevator between number lines, a hue shift for instantiating `'a`, a fraction snapping off under `floor`, and a safety net for handlers, a ring of four stations for the read-eval-print loop, a loop arrow curling back for recursion, a cell dividing for overloading, a fill-in-the-blank form for `nil`'s polytype, acetate overlays for type abbreviations, a cutaway and a blueprint for the three kinds of type, a film reel for streams, and a sealed tile for functions. For Parts 4–5: taut threads between modules, a carbon copy of the refresher, a plumb line for matching, a shimmer for `'a`, a shape sorter for functor arguments, a clamp for sharing, a graft for substitution, Hanoi's pegs (already used in Part 2), keys and locks for generality (Part 3 has lockers), notch tiles for arity, and wires converging on one `Symbol` and boxes pulled inside one another (both in *ML in the Large*).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~20 min per part. Part 1: ~20 min (7 sections, 22 beats). Part 2: ~21 min (8 sections, 22 beats). Part 3: ~22 min (9 sections, 22 beats). Appendix D lists cuts that bring Part 3 to about 19 minutes. Part 4: ~20 min (6 sections, 22 beats). Part 5: ~20 min (6 sections, 21 beats). Total about 1 h 43 min. |
| **Assumed audience** | Someone who has programmed in a language like C, Java or Python, and has met recursion. No functional programming, type inference or ML is assumed. Pascal, C and Lisp are mentioned only as points of comparison. |
| **Thesis** | ML is a language in which **every phrase has a type**, worked out by the compiler before anything runs. Values are built from constants by **constructors** and taken apart by **patterns**. Functions are values like any other, so they are passed, returned and built on the fly. Their types are **polymorphic**: as general as their definitions allow. New types are declared, not simulated, and **exceptions** and **references** are typed like everything else. |
| **One-line answer** | Say what something is, and ML works out what type it has; build values up with constructors and take them apart with patterns. |

**Terminology (say each once, when it first appears):**
- **Functional language; first-class function; interactive (read-eval-print) loop; top level; prompt and reply.**
- **Strongly typed; type error, syntax error, run-time error; exception.**
- **Type as a collection of values; atomic and compound types; constants; value constructors.**
- **`unit`, `bool`, `int`, `string`, `real`; conditional *expression*; `andalso`, `orelse`.**
- **Tuple, `σ * τ`; list, `τ list`, `nil`, `::` ("cons"); record, label, field.**
- **Recursive type definition; base case, recursion case.**
- **Type variable `'a` ("alpha"); polytype, instance, monotype.**
- **Declaration, value binding, identifier; environment; hiding (shadowing); `it`; simultaneous `and`; sequential `;`; `local … in … end`; `let … in … end`.**
- **Pattern, pattern matching; wildcard `_`; record wildcard `...`; selector `#label`; layered pattern `as`; linear patterns.**
- **Function application; call-by-value; function type `σ -> τ`, domain, range; admits equality.**
- **Function binding (`fun`); type constraint; recursive definition; clausal definition; match.**
- **Most general type; polymorphic function; non-local reference; static (lexical) scope.**
- **Higher-order function; curried function; `map`; composition; anonymous function `fn` (a lambda).**
- **Overloading vs polymorphism; equality type variable `''a`.**
- **Transparent type binding (type abbreviation); `datatype`; nullary constructor; parametric data type, type constructor; abstract type (`abstype`), implementation type, interface, client.**
- **Exception, `raise`, handler, `handle`; type `exn`; exception with a value; re-raising; generative exception declarations.**
- **Reference `ref`, contents `!`, assignment `:=`; sequencing `;`; `while`; value restriction.**
- **Stream (delayed list).**

### Notation on screen
- **Prompt and reply.** Phrases typed at ML start with `- ` and end with `;`. ML's reply starts with `> `. Replies follow the source's compact style: an expression's reply is `> 5 : int`; a declaration's reply is `> val x = 20 : int`; a function prints as `fn`; a value of an abstract type prints as `-`; a datatype prints as `> type color` followed by one `con` line per constructor.
- **Errors** use three short forms. A type error shows the phrase and the two types that clash, in one compiler's wording: `Type clash in: 3+true` / `Looking for a: int` / `I have found a: bool`. A run-time failure shows `uncaught exception Div`. A syntax error shows one line, `Parse error`.
- **Types** are written as ML prints them: `int * bool`, `'a list`, `('a -> 'b) -> 'a list -> 'b list`, `''a * ''a list -> bool`. `'a` is spoken "alpha" and `''a` "equality alpha".
- **Code font** is JetBrains Mono, so ASCII only in code: `->`, `=>`, `~`, `^`, `::`, `''a`. Greek `σ τ ρ` appear only in prose captions such as "σ -> τ".
- **Colours:** types in one colour (blue), values in another (gold), constructors and patterns in a third (violet), errors and exceptions in red.

### Running examples (all from the source; every reply checked)
- **Part 1:** `"Fish knuckles"`, `size "Walrus whistle"` (14); the tuple `(1, false, 17, "Blubber")`; the list `["Lo", "and", "behold"]`, taken apart by patterns again and again; the record `{name="Foo", used=true}`; the nested pair `(("foo", true), 17)`.
- **Part 2:** `twice`, `fact`, `append`, `reverse`; `pairwith("a", [1,2,3])`; `times`, `map`, `listify`, `compose` and `fourtimes 5` (20); counting change for a pound (4562 ways); the Towers of Hanoi (7 moves for 3 disks).
- **Part 3:** `datatype color = Red | Blue | Yellow` and `money`; `'a tree` and `frontier`; the abstract paint colours with `mix`; `head`, `foo` and `bar`; eight queens; references `x` and `y`; the stream of natural numbers and the stream of primes.

### Pause beats (4 s countdown ring each)
| Part | Beat | Question | Answer |
|---|---|---|---|
| 1 | 1·S3.2 | `("abc", (5*4) div 2) = ("a"^"bc", 11)` — true or false? | `false`: `20 div 2` is 10, not 11. |
| 1 | 1·S4.3 | `let val x = 1 in let val x = 2 and y = x in x + y end end` | `3`: `and` binds at once, so `y` gets the outer `x`, 1. |
| 1 | 1·S5.3 | `val [hd,tl] = ["Lo","and","behold"]` — what happens? | It fails (`uncaught exception Bind`): `[hd,tl]` is `hd::tl::nil`, a two-element list. |
| 2 | 2·S2.3 | `fun new_if(A,B,C) = if A then B else C`, then `fact` written with `new_if` — what does `fact 2` do? | It never returns: the arguments, including `fact(n-1)`, are evaluated before `new_if` is called, even at 0. |
| 2 | 2·S3.3 | `fun r [] = [] \| r(h::t) = append(r(t),[h])` — what does `r` compute? | It reverses a list, slowly: each step appends to the end. |
| 2 | 2·S4.4 | What type does ML give `fun compose(f,g)(x) = f(g(x))`? | `('a -> 'b) * ('c -> 'a) -> 'c -> 'b`. |
| 3 | 3·S3.3 | Why is this rejected: `let val tp = parts+parts' and rp = (parts*r+parts'*r') div tp in …`? | `tp` is not yet bound: bindings joined by `and` are made at once, so `rp` cannot see `tp`. |
| 3 | 3·S4.3 | With `foo n = if n mod 2 <> 0 then raise Odd else 17 div n` and `bar m = foo m handle Odd => 0 \| Div => 9999`: `bar 0`, `bar 3`, `bar 20`? | `9999`, `0`, `0` (`17 div 20` is 0). |
| 3 | 3·S6.2 | `val x = ref 0; val y = ref 0;` then `x = y` and `!x = !y`? | `false` and `true`: references are equal only if they are the same cell. |
| 4 | 4·S2.4 | `SIG` asks for `val n : 'a list`; why is `val n = [3,4]` rejected? | `[3,4]` is an `int list`; a value must be at least as general as its specification. |
| 4 | 4·S3.3 | Which of four signatures match `struct type 'a t = 'a * int val x = (true, 3) end`? | (a) and (b). |
| 4 | 4·S4.4 | `substitute s` on `g(x, z)`, with `s` mapping `x` to `f(y)`? | `g(f(y), z)`. |
| 5 | 5·S1.4 | After `structure Rect :> COMPLEX`, which of three expressions type-check? | Only (b), giving `1.0`. |
| 5 | 5·S2.3 | What does `I(S)` contain? | `t` and `eq`, but no `f`. |
| 5 | 5·S3.5 | Can two applications of `SymbolFun()` be shared? | No: each application makes a new `symbol` type. |

---

## Part 1 · Every Phrase Has a Type (~20 min)
*Values and their types; tuples, lists and records; bindings and environments; patterns. [Ch. 1; §2.1–2.4]*

### 1·S0. Cold open (~1.5 min) *[Ch. 1]*

**1·S0.1: A language that answers back**
- Type `3+2;` and ML replies `5 : int`: the value and its type. Everything in this language is like that. Every phrase you write has a type, worked out before it runs.
- What ML is, in eight words: **functional** (functions are values, passed, returned and stored), **interactive** (every phrase is analysed, compiled, run and reported with its type), **strongly typed** (no program can incur a type error at run time), **polymorphic** (each phrase gets its most general type), with **abstract types**, **static scope**, **type-safe exceptions** and **modules**.
- *On screen:* `- 3+2;` / `> 5 : int`, then the eight words.

*Animation, slide 1·S0-1 · A language that answers back*
- The first recurring element, **the prompt exchange**, is introduced. `- 3+2;` types itself in after the prompt. On "the value and its type" the reply line opens as `> ▢ : ▢`. The blue `int` chip docks in the type slot first; only then does the gold `5` fill the value slot.
- On "worked out before it runs" the same exchange replays at half speed with a small caption, *type first, then value*, so the order is seen, not just said.
- On the eight words, they set in a column to the right, one per phrase, each with its gloss in small type. *strongly typed* takes the chip's blue. Nothing else moves.

**1·S0.2: Where it came from**
- ML began at Edinburgh in the mid-1970s, with Mike Gordon, Robin Milner and Christopher Wadsworth, as part of the Edinburgh LCF system. Many dialects followed. Standard ML (the late 1980s) is a synthesis of them, drawing especially on Luca Cardelli's dialect and on HOPE (Rod Burstall, David MacQueen and Don Sannella). Its newest part, the modules system, is MacQueen's. The language was defined formally in 1990 (Milner, Tofte and Harper) and revised in 1997.
- *On screen:* a short timeline: 1970s Edinburgh LCF → dialects (Cardelli's ML, HOPE) → Standard ML → *The Definition of Standard ML* (1990, revised 1997).

*Animation, slide 1·S0-2 · Where it came from*
- Three strands draw in from the left: *Edinburgh LCF ML (mid-1970s; Gordon, Milner, Wadsworth)*, *Cardelli's ML* and *HOPE (Burstall, MacQueen, Sannella)*. On "a synthesis of them" they braid into one cord labelled *Standard ML*. On "the modules system, is MacQueen's" a short fourth strand, *modules: MacQueen*, joins the cord.
- The cord ends at a closed volume, *The Definition of Standard ML* (Milner, Tofte, Harper, 1990). On "revised in 1997" its cover turns under `pageTurn` (its only use in the series) to the title page *Revised 1997*, and stays open there.

### 1·S1. Talking to ML (~2 min) *[§2.1]*

**1·S1.1: Prompt, phrase, reply**
- The basic interaction is a read-eval-print loop, familiar to Lisp users: ML prompts with `-`, you enter a phrase ending in `;`, and ML analyses, compiles and runs it, then prints the value and its type after `>`.
- *On screen:* `- 3+2;` / `> 5 : int`.

*Animation, slide 1·S1-1 · Prompt, phrase, reply*
- `- 3+2;` is entered. On "analyses, compiles and runs it" a thin underline sweeps beneath the phrase in three coloured segments, labelled in turn *analysed* (its type, `int`, appears above the underline the moment this segment completes), *compiled* and *run*.
- On "prints the value and its type" the reply `> 5 : int` drops in under the phrase, chip before value as in 1·S0-1, now at normal speed. A fresh `- ` blinks below.

**1·S1.2: Three kinds of error**
- **Syntax errors**: `- let x=3 in x end;` → `Parse error: Was expecting "in"` (the binding needs `val`).
- **Run-time errors**, which are exceptions: `- 3 div 0;` → `uncaught exception Div`.
- **Type errors**, the unusual one: a value used improperly, caught before running. `- 3+true;` → `Type clash in: 3+true` / `Looking for a: int` / `I have found a: bool`.
- One error ML can't diagnose is the infinite loop. Interrupting it (Control-C) raises the exception `Interrupt` and returns to the top level.
- Error wording varies between compilers. The examples use one compiler's style.

*Animation, slide 1·S1-2 · Three kinds of error*
- A timeline runs under the prompt, cut by a vertical line marked *it runs*: *before running* to the left, *while running* to the right. Each error lands in its zone as the narration names it.
- *Syntax:* `- let x=3 in x end;` A caret appears under `x`, where `val` is missing, and `Parse error: Was expecting "in"` lands at the far left of the line.
- *Run time:* `- 3 div 0;` gives `uncaught exception Div`, which lands right of *it runs*.
- *Type:* on "type errors, the unusual one", `- 3+true;` is printed with `3` in int blue and `true` in bool's colour. `chromaticAberration` (its only use) pulls the phrase apart into two misregistered channels, two types that will not sit on top of each other. The clash message lands left of the line: caught before running.
- On "Control-C" a spinning arc sits right of the line; a `^C` keycap taps once, the arc stops, and `Interrupt` drops in beside it.

### 1·S2. Basic types (~4 min) *[§2.2–2.2.5]*

**1·S2.1: Types are collections of values**
- A type is a collection of values: the integers, the strings, the booleans. Given types σ and τ, the pairs (σ value, τ value) form a type, and so do the functions from σ to τ.
- Expressions denote values the way numerals denote numbers. Typing rules guarantee that **if an expression has a value, the value has the expression's type**.
- `unit` has exactly one value, `()`. It is used when an expression has no interesting value, or a function needs no argument.

*Animation, slide 1·S2-1 · Types are collections of values*
- Three soft-edged regions fill with sample values: *int* (…, `~1`, `0`, `1`, `2`, …), *string* (`"a"`, `"Walrus"`, …) and *bool* (`true`, `false`), each region's rim in its type colour.
- On "the pairs form a type", the int region and the bool region swing to right angles and a grid of pair dots fills the rectangle they span, labelled `int * bool`. A function type is named in a caption only.
- On "if an expression has a value, the value has the expression's type", the expression `3+2` sends a thin beam to the dot `5` inside the int region.
- On "`unit` has exactly one value", a tiny region with a single dot, `()`, sets in the corner.

**1·S2.2: Booleans, and `if` as an expression**
- `bool` is `true` and `false`, with `not`, `andalso` and `orelse`.
- `if e then e1 else e2` is a conditional **expression**, not a command as in Pascal. So `else` is not optional: with no `else`, a false test would leave the expression without a value. Both branches must have the same type, so `if true then true else ()` is ill-typed.
- *On screen:* `- not true;` `> false : bool`; `- false andalso true;` `> false : bool`; `- false orelse true;` `> true : bool`; `- if false then false else true;` `> true : bool`; `- if true then false else true;` `> false : bool`.

*Animation, slide 1·S2-2 · Booleans, and `if` as an expression*
- The `not`, `andalso` and `orelse` lines play as plain prompt exchanges.
- On "a conditional expression", `if e then e1 else e2` is drawn as a Y joint: two branch pipes, `e1` and `e2`, run into one outlet, and the outlet is labelled with one type.
- On "else is not optional", the `else` pipe lifts away: the joint is left with an open stub, and a dashed *false → ?* sits at it, a test with nowhere to send its value.
- On "both branches must have the same type", `if true then true else ()`: the `then` pipe is labelled `bool` and the `else` pipe `unit`. They meet at the joint along a red seam, and the outlet stays unlabelled.

**1·S2.3: Integers and strings**
- `int`: negatives are written with a tilde, `~24`. Arithmetic is `+ - * div mod`, comparison `< <= > >= = <>`, and comparisons return `bool`.
- *On screen:* `- 75;` `> 75 : int`; `- ~24;` `> ~24 : int`; `- (3+2) div 2;` `> 2 : int`; `- (3+2) mod 2;` `> 1 : int`; `- 3<2;` `> false : bool`; `- 3*2 >= 12 div 6;` `> true : bool`; `- if 4*5 mod 3 = 1 then 17 else 51;` `> 51 : int`.
- `string`: characters between double quotes; a quote inside is `\"`. `^` joins strings (an infix function, written between its arguments) and `size` gives the length.
- *On screen:* `- "Fish knuckles";` `> "Fish knuckles" : string`; `- "\"";` `> "\"" : string`; `- "Rhinoceros " ^ "Party";` `> "Rhinoceros Party" : string`; `- size "Walrus whistle";` `> 14 : int`.

*Animation, slide 1·S2-3 · Integers and strings*
- The integer lines play as prompt exchanges, with `~24`'s tilde in red where the narration says "a tilde".
- Strings are drawn as rows of character cells. `"Fish knuckles"` is a row of 13 cells; `"\""` is one cell holding a quote.
- On "`^` joins strings", the row `"Party"` slides up against the row `"Rhinoceros "` and the seam closes into a single row (the space is a cell of its own).
- On "`size` gives the length", `"Walrus whistle"`'s cells are counted one by one, a count-up to `14` (the space counts), and the reply `> 14 : int` arrives.

**1·S2.4: Reals, and no mixing**
- `real` literals need a decimal point or an exponent: `3.14159`, `3E2` (300.0), `3.14159E2` (314.159). The point is what tells a real constant from an integer constant.
- `~ + - *` work on reals too, and so do the comparisons, but **you can't mix**: a real is added only to a real. There is no `div` or `mod` on reals; `/` is real division. `sin`, `sqrt`, `exp` and `cos` are there. `real` turns an `int` into a `real`, and `floor` takes a real down to the greatest integer not above it. ML has no type inclusion, so every conversion is explicit.
- *On screen:* `- 3.0+2.0;` `> 5.0 : real`; `- (3.0+2.0) = real(3+2);` `> true : bool`; `- floor 3.2;` `> 3 : int`; `- floor ~3.2;` `> ~4 : int`; `- cos 0.0;` `> 1.0 : real`; `- cos 0;` → `Type clash in: (cos 0)` / `Looking for a: real` / `I have found a: int`.
- (Since 1997, comparing reals with `=` is not allowed. The `(3.0+2.0) = real(3+2)` line is the source's, from before then. In today's SML it would be written with `Real.==`. This is left out of the narration, and the line is replaced on screen by `- real(3+2);` `> 5.0 : real`. See Appendix A.2.)

*Animation, slide 1·S2-4 · Reals, and no mixing*
- Two scales, one above the other: a continuous ruler for `real`, and beneath it a dotted rail with a tick at each whole number for `int`.
- On "`real` turns an `int` into a `real`", the tick `5` rises straight up onto the ruler as `5.0` (the reply `> 5.0 : real`).
- On "`floor` takes a real down", markers at `3.2` and `~3.2` drop down and to the left onto the nearest tick at or below: `3`, and `~4`, visibly left of `~3.2`.
- On "you can't mix", `cos 0`: the tick `0` is offered up to `cos`'s input on the ruler and stays on its rail; the clash message prints.

### 1·S3. Tuples, lists and records (~4.5 min) *[§2.2.6–2.2.8]*

**1·S3.1: Tuples**
- `σ * τ` is the type of ordered pairs. Parentheses and commas build n-tuples for any n ≥ 2.
- *On screen:* `- (true, ());` `> (true,()) : bool * unit`; `- (1, false, 17, "Blubber");` `> (1,false,17,"Blubber") : int * bool * int * string`; `- (if 3=5 then "Yes" else "No", 14 mod 3);` `> ("No",2) : string * int`.
- Equality on tuples is component-wise, and comparing tuples of different types is a *type* error. It makes no sense to ask whether `(true,7)` equals `("abc",())`.
- *On screen:* `- (14 mod 3, not false) = (1+1, true);` `> true : bool`; `- (true, 7) = ("abc", ());` → `Type clash … Looking for a: bool*int` / `I have found a: string*unit`.

*Animation, slide 1·S3-1 · Tuples*
- A tuple is drawn as a segmented bar, one segment per component, each segment edged in its type's colour. For `(1, false, 17, "Blubber")` the type writes itself beneath, one factor per segment: `int * bool * int * string`.
- On "equality on tuples is component-wise", `(14 mod 3, not false)` and `(1+1, true)` stand one above the other; segment by segment each side reduces (`2`, `true`) and a tick lights between each matching pair. `> true : bool`.
- On "a type error", `(true, 7)` and `("abc", ())`: the segment edges are different colours, and the two bars refuse to line up, stopping a gap apart while the clash message prints.

**1·S3.2: True or false?** *(pause beat 1)*
- *Question:* `("abc", (5*4) div 2) = ("a"^"bc", 11)` — true or false? *(4 s countdown)*
- *Answer:* `> false : bool`. The strings agree, since `"a"^"bc"` is `"abc"`, but `(5*4) div 2` is `10`, not `11`.

*Animation, slide 1·S3-2 · True or false?*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* both sides reduce in place, innermost first. `"a"^"bc"` becomes `"abc"` and ticks against `"abc"`. `(5*4) div 2` becomes `20 div 2`, then `10`, and sits beside `11` with a red ≠. The reply `> false : bool` arrives, chip first.

**1·S3.3: Lists, built from `nil` and `::`**
- `τ list` holds finite sequences of τ values. A list is **either empty, or a value followed by a list**. The notation follows that: `nil` is the empty list, and `e :: l` ("cons", after Lisp's list-forming function) puts `e` in front of `l`. Every non-empty list is `e1 :: e2 :: … :: en :: nil`.
- This is a **recursive type definition**, with a base case (`nil`) and a recursion case (`::`). Functional programs are organised around the structure of their data, so such definitions are central.
- Square brackets are an abbreviation; `nil` and `::` are the primary form.
- *On screen:* `- nil;` `> [] : 'a list`; `- 3 :: 4 :: nil;` `> [3,4] : int list`; `- (3 :: nil) :: (4 :: 5 :: nil) :: nil;` `> [[3],[4,5]] : int list list`; `- ["This", "is", "it"];` `> ["This","is","it"] : string list`.

*Animation, slide 1·S3-3 · Lists, built from `nil` and `::`*
- The third recurring element, **the constructor tree**, is introduced. `3 :: 4 :: nil` builds as a spine leaning right: a violet `::` node for each cons, its gold element hanging left, ending in a `nil` leaf.
- On "a recursion case", one `::` node and the spine below it are bracketed together and captioned *a value followed by a list*.
- On "square brackets are an abbreviation", `[3,4]` is laid over the spine and the spine folds up into it. `[[3],[4,5]]` then shows a spine whose elements are themselves small spines.

**1·S3.4: The type of `nil`**
- `nil` has type `'a list`. `'a` ("alpha") is a **type variable**. Nothing about an empty list makes it a list of integers or of booleans, so ML doesn't invent a separate empty list for each type. `nil` is one **polymorphic** value, usable as an `int list`, a `bool list` or an `int list list`, but only as a list.
- A type with type variables is a **polytype**. Replacing its variables gives **instances**: `'a list` has instances `int list` and `(int * 'b) list`. A type with no variables is a **monotype**.
- List equality is element by element, so lists of different element types can't be compared.
- *On screen:* `- [1,2,3] = 1::2::3::nil;` `> true : bool`; `- [[1],[2,4]] = [[2 div 2],[1+1, 9 div 3]];` `> false : bool` (with `9 div 3` = 3 ≠ 4 marked).

*Animation, slide 1·S3-4 · The type of `nil`*
- A single `[]` token sits in the middle, labelled `'a list`. Around it, three uses: `3 :: []`, `true :: []` and `[3] :: []`. On "one polymorphic value", a thread runs from each use back to the same token, and at each thread's end the instance prints: `int list`, `bool list`, `int list list`. The token is never copied.
- On "but only as a list", a fourth use, `[] + 1`, sends a thread that stops short in red.
- On "instances", `'a list` writes two instances beneath itself, `int list` and `(int * 'b) list`; `int` is tagged *monotype*.
- The equality lines are shown still, with `9 div 3` and the `4` it is compared with circled: `3` ≠ `4`.

**1·S3.5: Records, and the constructor principle**
- A record is a set of labelled fields, like a Pascal record or a C struct. Its type lists `label : type` pairs. Order is immaterial, since fields are found by label, and equality is field by field.
- *On screen:* `- {name="Foo", used=true};` `> {name="Foo",used=true} : {name:string, used:bool}`; `- {name="Foo", used=true} = {used=not false, name="Foo"};` `> true : bool`; `- {name="Bar", used=true} = {name="Foo", used=true};` `> false : bool`.
- Tuples are records whose labels are `1`, `2`, …: `(3,4)` and `{1=3, 2=4}` mean exactly the same.
- The principle so far: **atomic types have constants, and compound values are built by value constructors**: the pairing `( , )`, `nil` and `::`, the brackets, and record syntax. It will matter for everything that follows.

*Animation, slide 1·S3-5 · Records, and the constructor principle*
- `{name="Foo", used=true}` and `{used=not false, name="Foo"}` are drawn as two cards of labelled rows. On "order is immaterial", the second card's rows reorder themselves by label until both read `name`, `used`; then the rows compare pairwise (`not false` → `true`) and `> true : bool` arrives.
- On "tuples are records whose labels are 1, 2", the segmented bar of `(3,4)` (from 1·S3-1) gains small labels `1=` and `2=` over its segments and reads `{1=3, 2=4}`.
- On "the principle so far", a two-column summary sets: *atomic types: constants* | *compound values: constructors*, the second column listing `( , )`, `nil`, `::`, `[ ]` and `{ }`.

### 1·S4. Bindings and environments (~3.5 min) *[§2.3]*

**1·S4.1: `val` binds, it doesn't assign**
- Identifiers must be declared before use (built-ins like `+` and `size` come pre-declared). A **value binding** evaluates the right-hand side and binds the name to the value.
- *On screen:* `- val x = 4*5;` `> val x = 20 : int`; `- val s = "Abc" ^ "def";` `> val s = "Abcdef" : string`; `- val pair = (x, s);` `> val pair = (20,"Abcdef") : int * string`.
- An expression typed at the top level is bound to `it`, so the next phrase can refer to it.
- ML's variables are like Pascal's `const`, not its `var`. **Binding is not assignment.** A binding creates a *new* identifier, unrelated to any earlier one of the same name, and its value never changes.

*Animation, slide 1·S4-1 · `val` binds, it doesn't assign*
- The second recurring element, **the binding tower**, is introduced at the right margin. Each declaration adds a plate on top as its reply prints: `x = 20 : int`, `s = "Abcdef" : string`, `pair = (20,"Abcdef") : int * string`.
- On "bound to `it`", a typed expression adds an `it` plate.
- On "binding is not assignment", the caption *a binding adds a plate; no plate is ever rewritten* sets beneath the tower.

**1·S4.2: Hiding, and `and`**
- Rebinding hides the old binding but doesn't change it. A use refers to the **closest textually enclosing** binding, as in any block-structured language.
- *On screen:* `- val x = 17;` `> val x = 17 : int`; `- val y = x;` `> val y = 17 : int`; `- val x = true;` `> val x = true : bool`; `- val z = x;` `> val z = true : bool` (with `y` still `17`).
- Bindings joined by `and` happen **simultaneously**: all right-hand sides first, then all bindings.
- *On screen:* `- val x = 17;` then `- val x = true and y = x;` `> val x = true : bool` / `val y = 17 : int`.
- A declaration builds an **environment**: the record of what each identifier means. Expressions are evaluated in an environment. `;` composes declarations sequentially: the second is evaluated in the environment the first produced, and may hide its names.

*Animation, slide 1·S4-2 · Hiding, and `and`*
- The tower shows `x = 17 : int`, then `y = 17 : int`, with a thin thread from `y`'s value to the `x` plate it read.
- On "rebinding hides the old binding", `x = true : bool` slides over the old `x` plate. The covered plate stays put under `regionBlur` (its only use): hidden, not changed. `y`'s thread still runs to it, so `y` is still `17`. `z = true` reads the top plate.
- On "simultaneously", `val x = true and y = x`: both right-hand sides read the tower as it stood, so `y` takes the old `17`, and then both plates land together.

**1·S4.3: `local` and `let`** *(pause beat 2)*
- `local d in d' end` makes `d` available while `d'` is evaluated, and only `d'`'s bindings come out. `let d in e end` does the same for an expression.
- *On screen:* `- local val x = 10 in val u = x*x + x*x val v = 2*x + (x div 5) end;` `> val u = 200 : int` / `val v = 22 : int`; `- let val x = 10 in x*x + 2*x + 1 end;` `> 121 : int`.
- *Worked first:* `val x = 1; local val x = 2 in val y = x+1 end; val z = x+1;` gives `x = 1`, `y = 3`, `z = 2`.
- *Question:* `let val x = 1 in let val x = 2 and y = x in x + y end end` *(4 s countdown)*
- *Answer:* `> 3 : int`. Inside, `x` is 2, but `y` was bound at the same time as that `x`, so it sees the outer `x`, which is 1.

*Animation, slide 1·S4-3 · `local` and `let`*
- `local val x = 10 in … end`: the plate `x = 10` goes onto a small side annex beside the tower. `u = 200` and `v = 22` are computed reading the annex and land on the tower; at `end` the annex folds away. The worked example plays the same way and leaves `x = 1`, `y = 3`, `z = 2`.
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* the inner `let` opens an annex holding `x = 2`. `y`'s thread passes the annex (bound at the same moment as that `x`) and reaches the outer `x = 1`. `x + y` = `2 + 1` and the reply `> 3 : int` arrives.

### 1·S5. Patterns (~4 min) *[§2.4]*

**1·S5.1: Taking values apart**
- Nothing so far gets the first component out of a pair. Values built by constructors are taken apart by **pattern matching**, guided by the same structure.
- *On screen:* `- val x = (17, true);` `> val x = (17,true) : int * bool`; `- val (left, right) = x;` `> val left = 17 : int` / `val right = true : bool`.
- A **pattern** is an expression built from variables and constants by constructors. Its variables are not references to earlier bindings: they are about to be bound. Matching walks the value and the pattern together. A variable matches anything and is bound to it, and a constant must be identical.

*Animation, slide 1·S5-1 · Taking values apart*
- `(17, true)` is shown as its constructor tree: a pair node with two leaves.
- On "a pattern", `(left, right)` is drawn as the same tree with empty holes where the leaves would be, and lowers onto the value. On "walks the value and the pattern together", node meets node and each hole takes its leaf; the plates `left = 17 : int` and `right = true : bool` drop onto the tower.

**1·S5.2: Matching can fail**
- Matching an integer against a pair is a type error, found at compile time. But a match can also fail at run time.
- *On screen:* `- val x = (false, 17);` `> val x = (false,17) : bool * int`; `- val (false, w) = x;` `> val w = 17 : int`; `- val (true, w) = x;` → `uncaught exception Bind`.
- Lists: a fixed pattern if the length is known, otherwise the shape of the definition, head `::` tail.
- *On screen:* `- val l = ["Lo", "and", "behold"];` `> val l = ["Lo","and","behold"] : string list`; `- val [x1, x2, x3] = l;` `> val x1 = "Lo" : string` / `val x2 = "and" : string` / `val x3 = "behold" : string`; `- val hd :: tl = l;` `> val hd = "Lo" : string` / `val tl = ["and","behold"] : string list`.
- `hd` is a `string` and `tl` a `string list`, because `::` builds a list from an element and a list.

*Animation, slide 1·S5-2 · Matching can fail*
- `val (false, w) = x`: the pattern's constant leaf `false` meets the value's `false`, identical, and locks; `w` takes `17`.
- `val (true, w) = x`: the constant `true` meets `false`. The pattern lifts back off the tree and `uncaught exception Bind` prints in red.
- On "the shape of the definition", `hd :: tl` lowers onto the three-node spine of `["Lo","and","behold"]`: `hd` takes the first element, and `tl`'s hole takes the whole rest of the spine, which lifts off as `["and","behold"]`.

**1·S5.3: A bracket too many** *(pause beat 3)*
- *Question:* `val [hd, tl] = ["Lo", "and", "behold"]` — what happens? *(4 s countdown)*
- *Answer:* the match fails (`uncaught exception Bind`). Expand the abbreviation: `[hd, tl]` is `hd :: tl :: nil`, a list of exactly two elements, and `l` has three.

*Animation, slide 1·S5-3 · A bracket too many*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* `[hd, tl]` unfolds into its spine, `hd :: tl :: nil`, two `::` nodes and a `nil` leaf. Laid over the value's three-node spine, `hd` and `tl` sit on `"Lo"` and `"and"`, but the pattern's `nil` meets the third `::` node and flashes red: `uncaught exception Bind`.

**1·S5.4: Wildcards and records**
- The **wildcard** `_` matches anything and binds nothing: `- val hd :: _ = l;` `> val hd = "Lo" : string`.
- Records match by label: `- val r = {name="Foo", used=true};` then `- val {used=u, name=n} = r;` `> val n = "Foo" : string` / `val u = true : bool`. The **record wildcard** `...` matches the rest: `- val {used=u, ...} = r;` `> val u = true : bool`. But the whole record type must be known from the context.
- `#name r` selects one field; `#name` is the function `fn {name=n, ...} => n`. So `fn x => #name x` is rejected, because `x`'s record type isn't fixed. Tuples are records with numeric labels, so `#2 (1, "a")` is `"a"`.

*Animation, slide 1·S5-4 · Wildcards and records*
- `val hd :: _ = l`: `hd` lands and makes a plate. The rest of the spine, under `_`, scatters away under `speckle` (its only use): matched, and bound to nothing, so no plate appears.
- On "the record wildcard", `{used=u, ...}` over the record card: `...` covers the remaining row as one grey bar, and only `u` makes a plate.
- On "`#name r` selects one field", the selector reaches into the card and lifts out `"Foo"`. On "rejected", `fn x => #name x` reaches for a card that isn't there, because `x`'s record type is unknown.

**1·S5.5: Nested and layered patterns**
- Patterns needn't be flat: `- val x = (("foo", true), 17);` then `- val ((ll, lr), r) = x;` `> val ll = "foo" : string` / `val lr = true : bool` / `val r = 17 : int`.
- A **layered pattern** names an intermediate part as well: `- val (l as (ll, lr), r) = x;` `> val l = ("foo",true) : string * bool` / `val ll = "foo" : string` / `val lr = true : bool` / `val r = 17 : int`.
- *A quick round:* bind `x` to the `0` in each. In `{a=1, b=0, c=true}` the pattern is `{b=x, ...}`. In `[~2, ~1, 0, 1, 2]` it is `[_, _, x, _, _]` (or `_::_::x::_`). In `[(1,2), (0,1)]` it is `[_, (x,_)]`.
- One limit: **patterns are linear**. A variable occurs at most once, so `(x, x)` cannot mean "a pair with equal halves".

*Animation, slide 1·S5-5 · Nested and layered patterns*
- `((ll, lr), r)` lowers onto the tree of `(("foo", true), 17)`, two levels deep, and three plates drop.
- On "a layered pattern", `l as (ll, lr)`: a bracket clamps round the inner pair node and labels it `l`, while `ll` and `lr` take its leaves. Four plates drop, `l` among them.
- The quick round: three small values, `{a=1, b=0, c=true}`, `[~2, ~1, 0, 1, 2]` and `[(1,2), (0,1)]`. As each pattern is named, its `x` lands on the `0` and the `0` flashes.
- On "patterns are linear", `(x, x)` sets with its second `x` struck through.

### 1·S6. Close (~0.5 min)

**1·S6.1: Build up, take apart**
- Constants and constructors build values; patterns, shaped the same way, take them apart. Bindings name them, and an environment remembers them. And every phrase along the way had a type that ML worked out by itself.
- *On screen:* the list `["Lo","and","behold"]` drawn as `"Lo" :: "and" :: "behold" :: nil`, with the pattern `hd :: tl` laid over it.

*Animation, slide 1·S6-1 · Build up, take apart*
- Callback of the constructor tree: `"Lo" :: "and" :: "behold" :: nil` builds node by node from its constructors; then `hd :: tl` lowers and lifts it apart into two plates. The chip `string list` stays docked under the whole value throughout: the type was there before anything ran.

---

## Part 2 · Functions Are Values (~21 min)
*Function application and types; defining functions by clauses; local functions and static scope; higher-order functions; polymorphism, overloading and equality types. [§2.5–2.6, with the answers to their exercises]*

### 2·S0. Refresher (~0.8 min)

**2·S0.1: What we lean on**
- ML answers every phrase with a value and a type. `val` binds names, and rebinding hides rather than changes. Values are built by constructors (`( , )`, `nil`, `::`) and taken apart by patterns.
- *On screen:* `- val l = 1 :: 2 :: nil;` `> val l = [1,2] : int list`; `- val hd :: tl = l;` `> val hd = 1 : int` / `val tl = [2] : int list`.

*Animation, slide 2·S0-1 · What we lean on*
- Callbacks only, each named as one: the prompt exchange gives `val l = [1,2] : int list`, chip before value; the binding tower takes the `l` plate; the constructor tree of `1 :: 2 :: nil` has `hd :: tl` lowered onto it, and `hd = 1` and `tl = [2]` drop onto the tower.

### 2·S1. Applying functions (~2.5 min) *[§2.5 opening]*

**2·S1.1: Application, by value**
- Applying a function is writing it next to its argument: `size "abc"`. **Every function takes one argument.** Several arguments travel as a tuple: `append(l1, l2)` takes the pair `(l1, l2)`. Infix `e1 + e2` means "apply `+` to the pair `(e1, e2)`".
- In general an application is `e e'`, and `e` can be any expression, not just a name. Evaluate `e` to get a function `f`, then evaluate `e'` to get a value `v`, then apply `f` to `v`. Because the argument is evaluated before the call, this is **call-by-value**.

*Animation, slide 2·S1-1 · Application, by value*
- `size "abc"` is set with the function and its argument side by side, no parentheses. On "every function takes one argument", `append(l1, l2)` shows `l1` and `l2` gathered into a single pair before anything is applied; then `e1 + e2` rewrites itself as `+ (e1, e2)`.
- On "evaluate `e`… then evaluate `e'`… then apply", three numbered markers appear over `e e'` in order: **1** over `e` (it becomes `size`'s `fn`), **2** over `e'` (it becomes `"abc"`), **3** between them (the result `3`). Marker 2 finishing before marker 3 is "call-by-value", captioned as it lights.

**2·S1.2: Function types**
- `σ -> τ` ("σ to τ"): applied to a σ, such a function returns a τ, if it terminates. σ is the **domain**, τ the **range**. `e e'` is legal only if `e : σ -> τ` and `e' : σ`, and then it has type τ.
- *On screen:* `- size;` `> fn : string -> int`; `- not;` `> fn : bool -> bool`; `- not 3;` → `Type clash in: not 3` / `Looking for a: bool` / `I have found a: int`.
- Functions are values, so `val` binds them too: `- val len = size;` `> val len = fn : string -> int`; `- len "abc";` `> 3 : int`.

*Animation, slide 2·S1-2 · Function types*
- `string -> int` is drawn as a short bar with a port at each end, the left port edged in string's colour, the right in int's. On "applied to a σ, returns a τ", a string chip docks on the left and an int chip comes out on the right (`size "abc"` gives `3`).
- On "`not 3`", `not`'s bar has a bool-edged port; the gold int chip `3` approaches, the edge colours don't match, and it bounces back. The clash message prints.
- On "`val` binds them too", the bar gets a plate on the binding tower, `len = fn : string -> int` (callback), and `len "abc"` docks the same way.

**2·S1.3: Functions have no visible structure**
- Functions aren't built from parts the way pairs are, so they print as `fn` and can't be pattern-matched. Their equality can't be tested even in principle. Every other type so far **admits equality**. A pair type admits it if both halves do. The rough rule: a type admits equality unless its values involve functions.

*Animation, slide 2·S1-3 · Functions have no visible structure*
- On the left, the pair `(1, true)` as a box that opens into its two parts. On the right, the function `not` as a polished pebble under `bevelAlpha` (its only use): smooth, labelled only `fn`, no seam to open it by.
- On "can't be tested even in principle", an `=` slides between two pebbles and greys out.
- On "admits equality", a short column of types takes ticks: `int` ✓, `string` ✓, `int * bool` ✓, `bool -> bool` ✗, with a tiny pebble beside the cross.

### 2·S2. Defining functions (~3.5 min) *[§2.5]*

**2·S2.1: `fun`**
- A **function binding** uses `fun`, then the function's name, then its parameter, which is a pattern.
- *On screen:* `- fun twice x = 2*x;` `> val twice = fn : int -> int`; `- twice 4;` `> 8 : int`; `- fun fact x = if x=0 then 1 else x*fact(x-1);` `> val fact = fn : int -> int`; `- fact 5;` `> 120 : int`; `- fun plus(x, y) : int = x+y;` `> val plus = fn : int * int -> int`; `- plus(4, 5);` `> 9 : int`.
- Applying it matches the argument against the parameter pattern, exactly like a value binding: `(4, 5)` against `(x, y)`. Then the body is evaluated. `: int` is a **type constraint**, which here says that integer addition is meant.
- Two small ones: `local val pi = 3.141592654 in fun circumference r = 2.0 * pi * r fun area r = pi * r * r end`, and `fun abs x = if x < 0.0 then ~x else x`. Each is a declaration like any other.

*Animation, slide 2·S2-1 · `fun`*
- The prompt exchanges for `twice`, `fact` and `plus` play down the left.
- On "exactly like a value binding", the call `plus(4, 5)` rewrites itself, character by character, into `val (x, y) = (4, 5)` written above the body `x+y`. The pattern `(x, y)` lowers onto the pair (the constructor tree, recurring), the body lights with `4+5`, and `> 9 : int` arrives.
- On "a type constraint", the `: int` in `plus`'s definition glows once.

**2·S2.2: Recursion, and the loop that never ends**
- Functions defined by `fun` are **recursive**: the `fact` on the right is the very function being defined. Each call's argument is smaller, so `fact` stops, when started at 0 or above.
- Non-terminating definitions are easy, and the bane of the beginner: `- fun f(x) = f(x);` `> val f = fn : 'a -> 'b`. Any call loops forever. Its type says the body commits to nothing about `x` or about the result.

*Animation, slide 2·S2-2 · Recursion, and the loop that never ends*
- On "the very function being defined", the `fact` on the right-hand side of `fun fact x = … fact(x-1)` opens like a window onto a smaller copy of the whole definition, which holds a smaller copy, and so on: a Droste-style nest. For `fact 5` each copy is labelled with its argument, 5, 4, 3, 2, 1, 0, and the innermost, at 0, is solid: it stops.
- On "the bane of the beginner", `fun f(x) = f(x)`: the same nest opens, but every copy is the same size and the same argument; it never reaches a solid one. Its type `'a -> 'b` sets beside it with both variables in hollow outline: commits to nothing.

**2·S2.3: A home-made `if`** *(pause beat 1)*
- Why not define a conditional as a function? `fun new_if(A, B, C) = if A then B else C`, then `fun fact n = new_if(n=0, 1, n*fact(n-1))`.
- *Question:* what does `fact 2` do? *(4 s countdown)*
- *Answer:* it never returns. `new_if` is a function, so all three arguments are evaluated before the call, call-by-value, and that includes `fact(n-1)`. It goes on at 0, then −1, and forever down. A built-in `if` evaluates only the branch it picks.

*Animation, slide 2·S2-3 · A home-made `if`*
- The two definitions set; on "why not", `new_if`'s three parameters are drawn as three empty slots.
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* `fact 2` becomes `new_if(2=0, 1, 2*fact(1))`. The first two slots fill (`false`, `1`). The third starts evaluating and the calls streak down the screen under `lightTrail` (its only use): `fact 1`, `fact 0`, `fact ~1`, `fact ~2`, … The trail never ends, and `new_if`'s third slot stays empty: it is never called. A built-in `if` beside it, given `fact 0`, lights only its `then` branch.

### 2·S3. Clauses, lists and the most general type (~3.5 min) *[§2.5]*

**2·S3.1: One clause per constructor**
- A function on lists must work whether the list is empty or not, so it is defined **by cases**, one clause per constructor, separated by `|`. That guarantees it accepts any list without failing. These are **clausal function definitions**.
- *On screen:* `- fun is_nil(nil) = true | is_nil(_::_) = false;` `> val is_nil = fn : 'a list -> bool`; `- is_nil nil;` `> true : bool`; `- is_nil [2,3];` `> false : bool`.

*Animation, slide 2·S3-1 · One clause per constructor*
- On "defined by cases", a two-way fork opens under `is_nil`, one branch labelled `nil` and the other `_::_`, each leading to its clause's right-hand side.
- `nil` arrives and takes the `nil` branch to `true`; `[2,3]` arrives, its top `::` node matches the other branch, and it goes to `false`.
- On "accepts any list without failing", the fork shows there is no third way in: every list has a top node that is `nil` or `::`.

**2·S3.2: `append`**
- *On screen:* `- fun append(nil, l) = l | append(hd::tl, l) = hd :: append(tl, l);` `> val append = fn : 'a list * 'a list -> 'a list`.
- Appending to the empty list is trivial. For `hd::tl`, cons `hd` onto the result of appending `l` to `tl`.
- By hand: `append([1,2],[3])` = `1 :: append([2],[3])` = `1 :: 2 :: append([],[3])` = `1 :: 2 :: [3]` = `[1,2,3]`.
- It works for any element type: `- append([], [1,2,3]);` `> [1,2,3] : int list`; `- append([1,2,3], [4,5,6]);` `> [1,2,3,4,5,6] : int list`; `- append(["Bowl","of"], ["soup"]);` `> ["Bowl","of","soup"] : string list`.
- ML gives each phrase its **most general type**, the one reflecting only the commitments the definition makes. The first argument is matched against `nil` and `::`, so it is some `'a list`. The second may be consed onto its elements, so it is an `'a list` too, and so is the result. Hence `'a list * 'a list -> 'a list`. By the same reasoning, `f(x) = f(x)` commits to nothing, so it gets `'a -> 'b`.

*Animation, slide 2·S3-2 · `append`*
- On "by hand", `append([1,2],[3])` unwinds: `1` peels off the first spine and waits above, then `2`; at `append([],[3])` the first clause returns `[3]`. Coming back, the waiting `2` and then `1` cons back on in front, and `[1,2,3]` sits there.
- The three `int`, `string` examples play as prompt exchanges.
- On "most general type", `'a list * 'a list -> 'a list` assembles, and each `'a` is tied by a thin thread to the code that forced it: the first argument's to the `nil` and `::` patterns, the second's and the result's to the `hd :: append(tl, l)` that conses onto it.

**2·S3.3: What does `r` compute?** *(pause beat 2)*
- *Question:* `fun r [] = [] | r(h::t) = append(r(t), [h])` — what does it compute? *(4 s countdown)*
- *Answer:* it **reverses** a list. It is inefficient, because each step appends one element to the end of a growing list, which costs a full pass.
- The efficient version keeps a **local function** with an accumulator. Function bindings are declarations, so they can be local: `- fun reverse l = let fun rev(nil, y) = y | rev(hd::tl, y) = rev(tl, hd::y) in rev(l, nil) end;` `> val reverse = fn : 'a list -> 'a list`. `rev` exists only inside the `let`.

*Animation, slide 2·S3-3 · What does `r` compute?*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* `r [1,2,3]` runs. Each `append(r t, [h])` puts one element at the far end of the growing list, and a small cursor walks the whole list to get there, with a step counter: 0, then 1, then 2 steps (it grows with the list). Result `[3,2,1]`.
- On "the efficient version", `reverse` with its local `rev` runs on the same list: each element moves in one step from the front of the input to the front of the accumulator `y`, and the counter rises by exactly one per element. `[3,2,1]` again.

### 2·S4. Higher-order functions (~4.5 min) *[§2.5]*

**2·S4.1: Non-local references and static scope**
- A function may use any variable visible where it is **defined**: `- fun pairwith(x, l) = let fun p y = (x, y) in map p l end;` `> val pairwith = fn : 'a * 'b list -> ('a * 'b) list`; `- val l = [1,2,3];` then `- pairwith("a", l);` `> [("a",1),("a",2),("a",3)] : (string * int) list`.
- `p` refers to `pairwith`'s `x`: the nearest enclosing binding, found from the program text. This is **static scope**, the same rule as Pascal's and different from most Lisps of the time.

*Animation, slide 2·S4-1 · Non-local references and static scope*
- `pairwith`'s definition is on screen. On "the nearest enclosing binding, found from the program text", an iris opens outward from the `x` inside `fun p y = (x, y)` under `irisWipe` (its only use) until its circle frames `fun pairwith(x, l)` and that `x`. The binding is found by reading outward in the text.
- Then `pairwith("a", [1,2,3])` gives `[("a",1),("a",2),("a",3)]`, chip first.

**2·S4.2: Functions that return functions: currying**
- Functions are values, with the same rights as any other, so they can be arguments and results. Such functions are **higher-order**.
- A function of type `τ -> (σ -> ρ)` takes a τ and returns a function. `f e1 e2` means `(f e1) e2`: apply `f` to `e1`, then apply the result to `e2`. That is **not** `f(e1, e2)`, which passes one pair.
- *On screen:* `- fun times (x:int) (y:int) = x*y;` `> val times = fn : int -> (int -> int)`; `- val twice = times 2;` `> val twice = fn : int -> int`; `- twice 4;` `> 8 : int`; `- times 3 4;` `> 12 : int`.

*Animation, slide 2·S4-2 · Functions that return functions: currying*
- `times` is drawn as a card with two empty slots in a row, `(x:int)` then `(y:int)`.
- On "`times 2`", the `2` fills the first slot and a new card is printed off it, with one slot left: `twice : int -> int`. It goes onto the binding tower. `twice 4` fills that slot and gives `8`; `times 3 4` fills both, one after the other, and gives `12`.
- On "that is not `f(e1, e2)`", a contrasting card with one pair-shaped slot takes `(e1, e2)` at once.

**2·S4.3: `map`**
- `map` takes a function and a list, and applies the function to each element.
- *On screen:* `- fun map f nil = nil | map f (hd::tl) = f(hd) :: map f tl;` `> val map = fn : ('a -> 'b) -> 'a list -> 'b list`. The type ties the list's elements to the function's domain, and the function's range to the result's elements.
- *On screen:* `- val l = [1,2,3,4,5];` then `- map twice l;` `> [2,4,6,8,10] : int list`; `- fun listify x = [x];` `> val listify = fn : 'a -> 'a list`; `- map listify l;` `> [[1],[2],[3],[4],[5]] : int list list`.

*Animation, slide 2·S4-3 · `map`*
- `map`'s type sets with `'a` tied to the list's elements and to the function's domain, `'b` to its range and to the result's elements.
- On "`map twice l`", the `twice` card is laid over every element of `[1,2,3,4,5]` under `tile` (its only use), one copy per element; each copy fires and the results drop into a new list, `[2,4,6,8,10]`.
- `map listify l` replays the tiling with `listify`, giving `[[1],[2],[3],[4],[5]]`.

**2·S4.4: Composition** *(pause beat 3)*
- `fun compose(f, g)(x) = f(g(x))` takes a pair of functions and returns a function.
- *Question:* what type does ML give `compose`? *(4 s countdown)*
- *Answer:* `> val compose = fn : ('a -> 'b) * ('c -> 'a) -> 'c -> 'b`. `x` must be in `g`'s domain, `'c`. `f` is applied to `g`'s result, so `f`'s domain is `g`'s range, `'a`. The result is whatever `f` returns, `'b`.
- *On screen:* `- val fourtimes = compose(twice, twice);` `> val fourtimes = fn : int -> int`; `- fourtimes 5;` `> 20 : int`.

*Animation, slide 2·S4-4 · Composition*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* `g` and `f` are drawn as two boxes in a line. The type labels flow along the wire: `x : 'c` goes into `g`; `g`'s output, `'a`, is the same wire as `f`'s input; `f`'s output is `'b`. The labels then gather into `('a -> 'b) * ('c -> 'a) -> 'c -> 'b`, chip first.
- On "`fourtimes 5`", both boxes become `twice`, and `5` travels the wire: `10`, then `20`.

**2·S4.5: Functions without names**
- Must every function have a name? `fn x => [x]` is a function constant, a **lambda** in Lisp's and the λ-calculus's terms.
- *On screen:* `- val listify2 = fn x => [x];` `> val listify2 = fn : 'a -> 'a list`; `- listify2 7;` `> [7] : int list`; `- (fn x => [x])(7);` `> [7] : int list`; `- map (fn x => [x]) [1,2,3];` `> [[1],[2],[3]] : int list list`.
- Anonymous functions match patterns too. Their clauses form a **match**: `- (fn nil => nil | hd::tl => tl)([1,2,3]);` `> [2,3] : int list`; `- (fn nil => nil | hd::tl => tl)([4]);` `> [] : int list`.
- The catch: an anonymous function can't call itself. That is what `fun` is for: it gives a function a name for itself while it is being defined.

*Animation, slide 2·S4-5 · Functions without names*
- `fn x => [x]` sits on screen as a value with no name.
- On "`val listify2 =`", a plate appears on the binding tower with an arrow pointing to that value: the name is added; the function was already there. `(fn x => [x])(7)` is applied directly, and no plate appears.
- The match `fn nil => nil | hd::tl => tl` takes `[1,2,3]` and `[4]`, giving `[2,3]` and `[]`.
- On "can't call itself", a call inside a `fn` reaches for a name to refer to and finds none (the reach fades out). Beside it, `fun` supplies the name, and the Droste nest of 2·S2-2 opens once more as a callback.

### 2·S5. Three worked problems (~3 min) *[exercises of §2.5 and their answers]*

**2·S5.1: All the subsets**
- *On screen:* `fun cons h t = h :: t`; `fun powerset [] = [[]] | powerset(h::t) = let val pst = powerset t in (map (cons h) pst) @ pst end` (`@` is the built-in append).
- The subsets of `h::t` are those of `t`, each with and without `h`. `cons h` is a curried function partially applied, ready for `map`. `- powerset [1,2];` `> [[1,2],[1],[2],[]] : int list list`; `powerset [1,2,3]` has 8.

*Animation, slide 2·S5-1 · All the subsets*
- `powerset [2]` is a column of two small lists, `[2]` and `[]`.
- On "with and without `h`", the column duplicates. `cons 1` is mapped down the copy, so each copied list gets a `1` in front, and the copy stacks above the original: `[[1,2],[1],[2],[]]`, the reply chip first.
- On "`powerset [1,2,3]`", the same doubling happens once more, and a count beside the column reads `8`.

**2·S5.2: Counting change**
- How many ways are there to make £1 from 1, 2, 5, 10, 20 and 50 pence coins? Fix an order on the coins. Then the ways using all kinds = the ways without the first kind + the ways using all kinds for the amount less that coin. An amount of 0 counts once. A negative amount, or no kinds left, counts zero.
- *On screen:* `fun cc(0, _) = 1 | cc(_, []) = 0 | cc(amount, kinds as (h::t)) = if amount < 0 then 0 else cc(amount-h, kinds) + cc(amount, t)`; `fun count_change coins amount = cc(amount, coins)`; `- count_change [1,2,5,10,20,50] 100;` `> 4562 : int`.
- Clauses, a layered pattern and a curried wrapper. It works, but the same sub-counts are recomputed over and over, which makes it a terrible way to count.

*Animation, slide 2·S5-2 · Counting change*
- The call tree of `cc` grows from its root, `cc(100, [1,2,5,10,20,50])`. Each node splits in two: *use the first coin* and *drop that kind*.
- On "recomputed over and over", the tree fans out ring after ring, and its outer rings blur under `radialProgressiveBlur` (its only use): far too many calls to follow. Sub-counts that recur flash in the same colour wherever they appear.
- A count-up beside the tree runs to `4562`, and the reply arrives.

**2·S5.3: The Towers of Hanoi**
- Move n disks from rod A to rod C, one at a time, never a larger disk on a smaller, with B as spare. To move n, move n−1 out of the way to the spare, move the largest, then move the n−1 back on top.
- *On screen:* `fun transfer(from, to, spare, 1) = [(from, to)] | transfer(from, to, spare, n) = transfer(from, spare, to, n-1) @ [(from, to)] @ transfer(spare, to, from, n-1)`; `- transfer("A", "C", "B", 3);` `> [("A","C"),("A","B"),("C","B"),("A","C"),("B","A"),("B","C"),("A","C")] : (string * string) list`, 7 moves (2ⁿ − 1).

*Animation, slide 2·S5-3 · The Towers of Hanoi*
- Three rods, A, B and C (*illustration*), with three disks on A.
- On the reply, the seven pairs of the computed list `[("A","C"),("A","B"),("C","B"),("A","C"),("B","A"),("B","C"),("A","C")]` highlight one at a time, and each moves the top disk accordingly. The tower ends on C, and a counter reads `7 = 2³ − 1`.

### 2·S6. Polymorphism and overloading (~3 min) *[§2.6]*

**2·S6.1: One algorithm, many types**
- A **polymorphic** function works uniformly for a whole family of types, because it doesn't care what the values are. `append` works for `int list`s, `bool list`s and `(int * bool) list`s, ad infinitum, and the family is exactly the instances of its polytype. Polymorphism isn't limited to functions: `nil` is a list of every type.

*Animation, slide 2·S6-1 · One algorithm, many types*
- `append` is drawn as one piece of machinery. Lists of `int`, of `bool` and of `(int * bool)` pass through it in turn. Their elements are drawn as closed crates labelled `'a`: the machinery moves them and never opens one.
- On "exactly the instances of its polytype", the three list types write themselves under `'a list` as its instances.

**2·S6.2: One symbol, several algorithms**
- **Overloading** is more ad hoc. `3+2` and `3.0+2.0` look like one function on two types, but integer addition and real addition are *different algorithms*. One symbol names two functions, and the types of the arguments choose between them.
- So in `fun plus(x, y) = x+y`, nothing says which `+`. Early compilers rejected it: *Unresolvable overloaded identifier*. Since 1997, Standard ML defaults it to integers: `> val plus = fn : int * int -> int`. To get the real one, constrain a type: `- fun plusr(x:real, y) = x+y;` `> val plusr = fn : real * real -> real`.
- Apart from overloading (and partial record patterns such as `fun f {x, ...} = x`), type information is never required. You may still write it as a double check: `- (plus, true) : (int*int->int) * bool;` `> (fn,true) : (int * int -> int) * bool`; `- 3 : bool;` → `Type clash`; `- fun id(x:'a) = x;` `> val id = fn : 'a -> 'a`.

*Animation, slide 2·S6-2 · One symbol, several algorithms*
- A single `+` sign sits on a cover plate. On "different algorithms", the plate lifts to show two different mechanisms behind it: an integer adder working digit by digit with carries (`3+2`), and a real adder aligning exponents before it adds (`3.0+2.0`). The argument types light the one that runs.
- On "nothing says which", `fun plus(x, y) = x+y`: the plate stays down and neither mechanism lights; the caption *rejected by early compilers* sets. On "since 1997", the integer adder lights by default and `> val plus = fn : int * int -> int` arrives. `x:real` lights the real adder for `plusr`.

**2·S6.3: Equality types**
- Equality sits in between. `=` works for every type that admits equality, so it's not overloaded in the ad hoc way, but not truly polymorphic either, because functions are excluded. ML tracks this with **equality type variables**, `''a`, which range only over types that admit equality.
- *On screen:* `- fun member(x, nil) = false | member(x, h::t) = if x=h then true else member(x, t);` `> val member = fn : ''a * ''a list -> bool`.
- `member` works on lists of integers, strings or pairs, but asking whether a function is a member of a list of functions is rejected at compile time.

*Animation, slide 2·S6-3 · Equality types*
- `''a` is drawn with its double prime as two short bars, a gauge. Types slide under it one by one: `int`, `string`, `int * string`, `int list` pass. `int -> int` slides in carrying a pebble (the function of 2·S1-3, as a callback) and catches on the bars.
- On "`member`", its type `''a * ''a list -> bool` sets, the `''a` keeping the gauge's colour.

### 2·S7. Close (~0.4 min)

**2·S7.1: Values like any other**
- Functions are applied by value, defined by clauses, typed as generally as their definitions allow, and passed around like numbers. `map`, `compose` and `fourtimes` needed nothing more.

*Animation, slide 2·S7-1 · Values like any other*
- Callback of the binding tower: plates for `twice`, `map`, `compose` and `fourtimes` stack on it among plates for numbers and lists, all the same shape. Each function plate's value reads `fn`, and its type is in full.

---

## Part 3 · Types of Your Own (~22 min)
*Type abbreviations; datatypes, recursive and parametric; abstract types; exceptions; references and iteration; streams. [§2.7–2.9, with the answers to their exercises]*

### 3·S0. Refresher (~0.8 min)

**3·S0.1: What we lean on**
- Every phrase has a type. Values are built by constructors and taken apart by patterns. Functions are defined by one clause per constructor, as in `fun length nil = 0 | length (_::t) = 1 + length t`. Types can be polymorphic (`'a list`), and equality works for types without functions in them (`''a`).
- *On screen:* that `length`, its type `'a list -> int`, and `length [1,2,3]` → `3`.

*Animation, slide 3·S0-1 · What we lean on*
- Callback of the constructor tree: `length [1,2,3]` runs down the spine of `1 :: 2 :: 3 :: nil`, a `1 +` lighting on each `::` node and `0` on the `nil` leaf; the sum climbs back up to `3`. The type `'a list -> int` docks first (the prompt exchange).

### 3·S1. Naming types and declaring new ones (~3.5 min) *[§2.7]*

**3·S1.1: Abbreviations**
- A **transparent type binding** names a type expression. It means nothing new: the name and its definition are interchangeable.
- *On screen:* `- type intpair = int * int;` `> type intpair = int * int`; `- fun f(x:intpair) = let val (l, r) = x in l end;` `> val f = fn : intpair -> int`; `- f(3, 2);` `> 3 : int`; `- type 'a pair = 'a * 'a;` `- type boolpair = bool pair;`.
- `:intpair` only changes how the type prints.

*Animation, slide 3·S1-1 · Abbreviations*
- `type intpair = int * int` sets. On "interchangeable", the reply chip of `f` flips its label back and forth between `intpair -> int` and `int * int -> int`: one type, printed two ways. `f(3, 2)` gives `3`, though `(3, 2)` was never called an `intpair`.
- On "`:intpair` only changes how the type prints", the flipping stops on `intpair`, and a caption sets: *same type, different spelling*.
- `type 'a pair` and `type boolpair = bool pair` set as plain lines.

**3·S1.2: `datatype`**
- A **datatype** declares a new type and its **value constructors** together, much like a Pascal enumeration.
- *On screen:* `- datatype color = Red | Blue | Yellow;` `> type color` / `con Red : color` / `con Blue : color` / `con Yellow : color`; `- Red;` `> Red : color`.
- `type color` prints with no equation, because it equals no earlier type. Constructors print as `con`, because they can be used in patterns. Even `bool` can be thought of as `datatype bool = true | false`.
- *On screen:* `- fun favorite Red = true | favorite Blue = false | favorite Yellow = false;` `> val favorite = fn : color -> bool`; `- val color = Red;` `> val color = Red : color`; `- favorite color;` `> true : bool`. The same name serves as a type and as a variable, harmlessly, because context tells them apart.

*Animation, slide 3·S1-2 · `datatype`*
- On "declares a new type and its value constructors together", `color` is drawn as a walled enclosure with exactly three gates, labelled `Red`, `Blue` and `Yellow`. The reply prints line by line, and each `con` line lights its gate. `type color` prints with no `=`: there is nothing it equals.
- On "`bool` can be thought of", a second enclosure with two gates, `true` and `false`, sets beside it.
- On "`favorite`", each gate gets an arrow to its result, `true`, `false`, `false`; `favorite color` sends the value `Red` through its gate to `true`.

**3·S1.3: Constructors with arguments, and equality**
- *On screen:* `- datatype money = nomoney | coin of int | note of int | check of string * int;` `> type money` / `con nomoney : money` / `con coin : int -> money` / `con note : int -> money` / `con check : string * int -> money`; `- fun amount(nomoney) = 0 | amount(coin(pence)) = pence | amount(note(pounds)) = 100*pounds | amount(check(bank, pence)) = pence;` `> val amount = fn : money -> int`.
- Two values of a datatype are equal if they are **built the same way**: the same constructor outside, and equal parts. So a datatype admits equality if every constructor's argument type does. `money` does, because `int` and `string` do.
- *On screen:* `- nomoney = nomoney;` `> true`; `- nomoney = coin(5);` `> false`; `- coin(5) = coin(3+2);` `> true`; `- check("TSB",500) <> check("Clydesdale",500);` `> true : bool`.

*Animation, slide 3·S1-3 · Constructors with arguments, and equality*
- `money`'s enclosure gains four gates; three of them have intakes, shaped `int`, `int` and `string * int`. `amount`'s clauses each take one gate.
- On "built the same way", `coin(5)` and `coin(3+2)` are drawn as two small constructor trees side by side. Their nodes light in pairs from the root down: `coin` with `coin`, then `5` with `3+2`, which reduces to `5`: `> true`.
- `check("TSB",500)` and `check("Clydesdale",500)`: the pairs light `check`, then `500`, but the bank leaves stay red, so `<>` gives `> true : bool`.

### 3·S2. Recursive and parametric datatypes (~3 min) *[§2.7]*

**3·S2.1: Binary trees**
- A datatype can mention itself. A binary tree is a leaf, or a node with two trees as children:
- *On screen:* `- datatype btree = empty | leaf | node of btree * btree;` `> type btree` / `con empty : btree` / `con leaf : btree` / `con node : btree * btree -> btree`; `- fun countleaves(empty) = 0 | countleaves(leaf) = 1 | countleaves(node(t1, t2)) = countleaves(t1) + countleaves(t2);` `> val countleaves = fn : btree -> int`.
- The pattern: **functions on recursive data are recursive**, and the definition follows the shape of the type. The built-in list is the same idea with a parameter: `datatype 'a list = nil | :: of 'a * 'a list` (setting aside that `::` is infix). `list` is a **type constructor**: it builds types from types, as value constructors build values from values.

*Animation, slide 3·S2-1 · Binary trees*
- `btree`'s declaration and `countleaves` set. A small tree, `node(node(leaf, empty), leaf)` (*for example*; its count is computed), is drawn beside them.
- On "functions on recursive data are recursive", `contourLines` (its only use) draws nested contour rings round each subtree, inner subtrees inside inner rings. `countleaves` descends ring by ring; the counts come back outward: `1` and `0` make `1`, which with the last `leaf`'s `1` makes `2`.
- On "`list` is a type constructor", `datatype 'a list = nil | :: of 'a * 'a list` sets beneath, with `'a` as a slot that the instances `int`, `string` fill.

**3·S2.2: Trees with something in the leaves**
- *On screen:* `- datatype 'a tree = empty | leaf of 'a | node of 'a tree * 'a tree;` `> type 'a tree` / `con empty : 'a tree` / `con leaf : 'a -> 'a tree` / `con node : 'a tree * 'a tree -> 'a tree`; `- fun frontier(empty) = [] | frontier(leaf(x)) = [x] | frontier(node(t1, t2)) = append(frontier(t1), frontier(t2));` `> val frontier = fn : 'a tree -> 'a list`; `- val tree = node(leaf("a"), node(leaf("b"), leaf("c")));` `> val tree = node(leaf "a",node(leaf "b",leaf "c")) : string tree`; `- frontier tree;` `> ["a","b","c"] : string list`.
- A harder question: do two trees have the **same frontier**, whatever their shapes? `frontier x = frontier y` is correct, but it flattens both trees in full, even when they differ at the first leaf. A good answer walks both trees a leaf at a time and stops at the first difference. *(The idea only; the code is not shown.)*

*Animation, slide 3·S2-2 · Trees with something in the leaves*
- `'a tree` and `frontier` set. On "`frontier tree`", the tree `node(leaf "a", node(leaf "b", leaf "c"))` is drawn, and its leaves drop, left to right, onto a ground line beneath, where they form `["a","b","c"]`.
- On "the same frontier, whatever their shapes" (*illustration*), two differently shaped trees stand side by side and drop their leaves in step, pair by pair. On "stops at the first difference", the first unequal pair lands, flashes, and every leaf still in the trees stays where it is.

### 3·S3. Abstract types (~3 min) *[§2.7]*

**3·S3.1: Hide the representation**
- An **abstract type** is a datatype together with functions on it, where only the functions, the **interface**, are visible to the code that uses it, the **client**. The **implementation type** is hidden, so it can change without touching any client.
- *On screen (paint mixing):* `abstype color = blend of int*int*int with val white = blend(0,0,0) and red = blend(15,0,0) and blue = blend(0,15,0) and yellow = blend(0,0,15) fun mix(parts:int, blend(r,b,y), parts':int, blend(r',b',y')) = if parts<0 orelse parts'<0 then white else let val tp = parts+parts' val rp = (parts*r+parts'*r') div tp val bp = (parts*b+parts'*b') div tp val yp = (parts*y+parts'*y') div tp in blend(rp,bp,yp) end end;`
- *Reply:* `> type color` / `val white = - : color` / `val red = - : color` / `val blue = - : color` / `val yellow = - : color` / `val mix = fn : int * color * int * color -> color`. Then `- val green = mix(2, yellow, 1, blue);` `> val green = - : color`; `- val black = mix(1, red, 2, mix(1, blue, 1, yellow));` `> val black = - : color`. *(Inside, these are `blend(0,5,10)` and `blend(5,4,4)`. The client never sees that, and the video shows it only as a peek behind the curtain.)*

*Animation, slide 3·S3-1 · Hide the representation*
- The `abstype` is drawn as a panel showing only its interface: `white`, `red`, `blue`, `yellow` and `mix`. Each value's reply is `- : color`.
- `val green = mix(2, yellow, 1, blue)` gives `> val green = - : color`. On "a peek behind the curtain", a narrow `tear` (its only use) opens in the panel and shows `blend(0,5,10)` behind `green`, then `blend(5,4,4)` behind `black`, and closes up again.

**3·S3.2: What the client can't do**
- No constructors are exported, so a client can't build a `color` except through `white`, `red`, `blue`, `yellow` and `mix`. It can't pattern-match on one, and abstract types don't admit equality. If clients need `=`, the implementor must supply an equality function. The functions inside the `with` *do* see `blend`, or the type would be useless.

*Animation, slide 3·S3-2 · What the client can't do*
- A one-way mirror stands between the client (left) and the implementation (right). From the client's side, every `color` shows as `-`.
- On "can't pattern-match on one", a client's `blend(r, b, y)` pattern meets the glass and stops. On "don't admit equality", an `=` between two colours greys out.
- On "the functions inside the `with` do see `blend`", `mix` reaches through from the implementation's side, where `blend(r,b,y)` is plainly visible.

**3·S3.3: The tempting `and`** *(pause beat 1)*
- *Question:* written with `let val tp = parts+parts' and rp = (parts*r+parts'*r') div tp and …`, `mix` is rejected. Why? *(4 s countdown)*
- *Answer:* bindings joined by `and` are made **simultaneously**: every right-hand side is evaluated first, in the outer environment. So `rp`'s `tp` isn't bound yet (*Unbound value identifier: tp*). Separate `val`s are sequential, and that's why the working version above uses them.

*Animation, slide 3·S3-3 · The tempting `and`*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* callback of the binding tower, as it stood before the `let`: `parts`, `parts'`, `r`, `r'` and the rest. All the `and`'s right-hand sides read this same tower. `rp` looks for `tp`: a probe runs down the plates, finds no `tp`, and stops in red: *Unbound value identifier: tp*.
- With separate `val`s, the `tp` plate lands first, and the probe for `rp` finds it.

**3·S3.4: Three ways to make a type**
- **Transparent bindings** abbreviate, for readability. **Datatypes** extend the type system with structural data, like trees, whose shape the client should see. **Abstract types** suit data defined by its behaviour, like a stack or a priority queue, where only the operations matter.
- *For example:* a set abstract type over a list, with `emptyset`, `singleton`, `union`, `member` and `intersection`. `member` compares with `=`, so its type comes out with an equality variable: `''a set`.

*Animation, slide 3·S3-4 · Three ways to make a type*
- Three displays side by side. *Transparent binding:* a clear label on a clear box, the name and the type both readable. *Datatype:* a parts diagram, every constructor and its shape shown, for a client to build with and take apart. *Abstract type:* a closed box with only buttons on the front, its operations.
- On "for example: a set", the set's operations become the buttons of the third box, and `member`'s `=` sets `''a set` beneath it.

### 3·S4. Exceptions (~5 min) *[§2.8]*

**3·S4.1: Giving up gracefully**
- What is the head of `nil`? Returning some default is no good: it's unclear which value it should be, and if `head nil` were `nil`, `head` would work only on lists of lists. ML lets a function **give up**, gracefully and type-safely, by raising an exception.
- *On screen:* `- exception Head;` `> exception Head`; `- fun head(nil) = raise Head | head(x::l) = x;` `> val head = fn : 'a list -> 'a`; `- head [1,2,3];` `> 1 : int`; `- head nil;` → `uncaught exception Head`. Dividing by zero raises `Div` in the same way.

*Animation, slide 3·S4-1 · Giving up gracefully*
- `head [1,2,3]` gives `1`.
- On "`head nil`", the phrase is evaluated, `raise Head` fires, nothing catches it, and on reaching the top level the phrase card shatters under `shatter` (its only use) as `uncaught exception Head` prints.
- "`Div` in the same way" stays a line of text.

**3·S4.2: Handlers**
- `e handle exn => e'` evaluates `e`. If that gives a value, it's the answer. If it raises `exn`, the answer is `e'`. If it raises any other exception, that one passes on. Both sides must have the same type, which is why `head2` below is `int list -> int`.
- *On screen:* `- fun head2 l = head(l) handle Head => 0;` `> val head2 = fn : int list -> int`; `- head2 [1,2,3];` `> 1 : int`; `- head2 nil;` `> 0 : int`.
- One handler can take several exceptions: `- exception Odd;` `- fun foo n = if n mod 2 <> 0 then raise Odd else 17 div n;` `> val foo = fn : int -> int`; `- fun bar m = foo(m) handle Odd => 0 | Div => 9999;` `> val bar = fn : int -> int`; `- foo 0;` → `uncaught exception Div`; `- foo 3;` → `uncaught exception Odd`.

*Animation, slide 3·S4-2 · Handlers*
- A raised exception is drawn as a small red flare, labelled with its name, rising from the call that raised it. A `handle` is a bracket round its expression, labelled with the names it catches.
- On "`head2 nil`", the flare `Head` rises from `head(l)`, meets the bracket `Head => 0`, which catches it, and `0` comes out.
- On "`foo 0`" and "`foo 3`", the flares `Div` and `Odd` rise with no bracket round them and reach the top.

**3·S4.3: `bar`'s three answers** *(pause beat 2)*
- *Question:* `bar 0`, `bar 3`, `bar 20`? *(4 s countdown)*
- *Answer:* `> 9999 : int` (`foo 0` divides by zero), `> 0 : int` (3 is odd), `> 0 : int` (`17 div 20` is 0).

*Animation, slide 3·S4-3 · `bar`'s three answers*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* a three-row table fills, one row per call, with columns *raised* and *result*. `bar 0`: `Div`, caught by `Div => 9999`, `9999`. `bar 3`: `Odd`, `0`. `bar 20`: nothing raised, `17 div 20`, `0`.

**3·S4.4: Exceptions are values**
- A handler is like an anonymous function on the type **`exn`**, and exceptions are constructors of `exn`, just as `nil` and `::` are constructors of lists. So exceptions can carry values, and handlers can match on them.
- *On screen:* `- exception oddlist of int list and oddstring of string;` `> exception oddlist of int list` / `exception oddstring of string`; `… handle oddlist(nil) => 0 | oddlist(h::t) => 17 | oddstring("") => 0 | oddstring(s) => size(s)-1`.
- Unlike a function whose match fails, which raises `Match`, an unmatched exception is **re-raised**, in the hope that an outer handler catches it.
- *On screen:* `- exception Theirs and Mine;`; `- fun f(x) = if x=0 then raise Mine else raise Theirs;` `> val f = fn : int -> 'a`; `- f(0) handle Mine => 7;` `> 7 : int`; `- f(1) handle Mine => 7;` → `uncaught exception Theirs`; `- (f(1) handle Mine => 7) handle Theirs => 8;` `> 8 : int`.
- Since exceptions are values, `raise` takes any `exn` expression: `fun f(x) = raise (if x=0 then Mine else Theirs)`. A wildcard handler, `handle _ => 0`, catches everything.
- `f : int -> 'a`: a function that always raises never returns, so its result type commits to nothing.

*Animation, slide 3·S4-4 · Exceptions are values*
- On "exceptions are constructors of `exn`", `exn` is drawn as an open-ended roster of constructors, its end dashed: `Head`, `Div`, `Odd`. On the `oddlist` / `oddstring` declaration, two more lines join it, with their arguments' types.
- The handler's clauses are laid out as patterns over a carried value, `oddlist(h::t)` and so on.
- On "re-raised", `(f(1) handle Mine => 7) handle Theirs => 8`: the `Theirs` flare (callback of 3·S4-2) rises through the inner bracket, labelled `Mine`, without stopping, and is caught by the outer `Theirs` bracket: `8`.

**3·S4.5: Each declaration makes a new exception**
- An exception declaration has a scope, and each one makes a **distinct** exception.
- *On screen:* `- exception Exc;` then `- (let exception Exc in raise Exc end) handle Exc => 0;` → `uncaught exception Exc`.
- The `Exc` raised inside is not the one the handler names. Outside its scope it can be caught only by a wildcard. The same goes for an exception declared inside a recursive function: each call makes a new one, so an outer call can't catch an inner call's.

*Animation, slide 3·S4-5 · Each declaration makes a new exception*
- On "each one makes a distinct exception", the word `Exc` is set twice in two different inks: the outer declaration's in one, the inner `let`'s in another. The handler's bracket is labelled `Exc` in the outer ink.
- The inner flare rises, spelled the same and inked differently, passes the bracket, and `uncaught exception Exc` prints.
- On "each call makes a new one", three levels of a recursive call each mint an `Exc` in a fresh ink.

### 3·S5. Backtracking with exceptions (~2 min) *[exercise of §2.8 and its answer]*

**3·S5.1: Eight queens**
- Place n queens on an n×n board so that none threatens another. Work row by row. Try columns 1, 2, …, and if a placement leads to a conflict later, **raise** it back to the last choice and try the next column there.
- *On screen:* `fun threat((x:int,y), (x',y')) = (x = x') orelse (y = y') orelse (x+y = x'+y') orelse (x-y = x'-y')`; `fun conflict(pos, []) = false | conflict(pos, h::t) = threat(pos,h) orelse conflict(pos,t)`; `exception conflict`; `fun addqueen(i,n,place) = let fun tryqueen(j) = (if conflict((i,j), place) then raise conflict else if i=n then (i,j)::place else addqueen(i+1,n,(i,j)::place)) handle conflict => if j = n then raise conflict else tryqueen(j+1) in tryqueen(1) end`; `fun queens(n) = addqueen(1, n, [])`.
- *On screen:* `- queens 4;` `> [(4,3),(3,1),(2,4),(1,2)] : (int * int) list`; `queens 8` puts its first queen in column 1 and the rest in 5, 8, 6, 3, 7, 2, 4. Asked for every solution, the same search finds 92 for eight queens.

*Animation, slide 3·S5-1 · Eight queens*
- A 4×4 board (*illustration*; every placement and retreat is the search's own, computed). Queens go down row by row, each trying columns 1, 2, … in turn. On "raise it back to the last choice", a placement with no safe square in the next row lifts, and the queen in the row above steps to its next column.
- The search settles on the reply `[(4,3),(3,1),(2,4),(1,2)]`, and its four squares light.
- On "`queens 8`", an 8×8 board fills with the first solution, columns 1, 5, 8, 6, 3, 7, 2, 4 row by row, and a count beside it reads `92` solutions.

### 3·S6. References (~3 min) *[§2.9]*

**3·S6.1: `ref`, `!` and `:=`**
- ML has **references**: a type-safe form of pointer to the heap. Assignment changes what a reference points to. `τ ref` is the type of references to τ values. `ref : 'a -> 'a ref` allocates a cell, `! : 'a ref -> 'a` reads it, and `:= : 'a ref * 'a -> unit` writes it.
- *On screen:* `- val x = ref 0;` `> val x = ref 0 : int ref`; `- !x;` `> 0 : int`; `- x := 3;` `> () : unit`; `- !x;` `> 3 : int`.

*Animation, slide 3·S6-1 · `ref`, `!` and `:=`*
- The heap is drawn as a row of numbered lockers. On "`ref` allocates a cell", `ref 0` opens locker #1 and puts `0` inside; `x` holds its key.
- On "`!` reads it", `!x` opens #1 and shows `0`. On "`:=` writes it", `x := 3` swaps the contents for `3`, and the reply is `> () : unit`. `!x` now shows `3`.

**3·S6.2: Same contents, different cells** *(pause beat 3)*
- *Question:* `val x = ref 0; val y = ref 0;` then `x = y` and `!x = !y`? *(4 s countdown)*
- *Answer:* `> false : bool` and `> true : bool`. Every reference type admits equality, and two references are equal only if they are **the same cell**. Equal cells have equal contents, but not the other way round: like two Pascal variables holding the same value, or Lisp's `eq` rather than `equal`.

*Animation, slide 3·S6-2 · Same contents, different cells*
- *Countdown:* only the question card and the ring; nothing moves.
- *Answer:* lockers #1 and #2, both holding `0`. On "`x = y`", the two keys are compared, #1 and #2: `> false : bool`. On "`!x = !y`", the two contents are compared, `0` and `0`: `> true : bool`.

**3·S6.3: Statements are expressions of type `unit`**
- The usual imperative constructs come along. A statement is an expression of type `unit`, valued for its effect on the store. `;` sequences them, and `while e do e'` repeats.
- *For example:* `- fun fact n = let val r = ref 1 val i = ref n in while !i > 0 do (r := !r * !i; i := !i - 1); !r end;` `> val fact = fn : int -> int`; `- fact 5;` `> 120 : int`.
- One restriction keeps references type-safe. A reference to a *polymorphic* value, `ref nil`, would let one part of a program store a `string list` and another read it back as an `int list`. So a declaration like `val r = ref nil` doesn't get a polymorphic type. Since 1997 this has been the **value restriction**: only declarations whose right-hand side is a value, such as a `fn` or a constructor application, are generalised.

*Animation, slide 3·S6-3 · Statements are expressions of type `unit`*
- The `while` factorial runs once for `fact 5`: lockers `r` and `i` (the 3·S6-1 lockers, as a callback) count in step, `i` down `5, 4, 3, 2, 1, 0` and `r` up `1, 5, 20, 60, 120, 120`, and `> 120 : int` arrives.
- On "would let one part of a program store a `string list`" (*illustration* of what the restriction prevents): one part of a program puts `["a"]` into a locker typed `'a list ref`, and another reads it as an `int list`. The read comes out garbled under `noise` (its only use).
- On "value restriction", the caption sets: *`val r = ref nil` is not generalised*.

### 3·S7. Streams: infinite lists, on demand (~2 min) *[exercises of §2.9 and their answers]*

**3·S7.1: A list that isn't built yet**
- *On screen:* `abstype 'a stream = stream of unit -> ('a * 'a stream) with fun next(stream f) = f() val mkstream = stream end;`. A stream holds a function that, when called, produces the first value and the rest of the stream.
- *On screen:* `- fun natural n = mkstream(fn () => (n, natural(n+1)));` `> val natural = fn : int -> int stream`; `- val s = natural 0;` `> val s = - : int stream`; `- val (first, rest) = next s;` `> val first = 0 : int` / `val rest = - : int stream`; `- val (second, _) = next rest;` `> val second = 1 : int`.
- The infinite list of primes, as a stream: test each candidate against the primes found so far. Taking ten gives `2, 3, 5, 7, 11, 13, 17, 19, 23, 29`.

*Animation, slide 3·S7-1 · A list that isn't built yet*
- A stream is drawn as a coil (*illustration*) with a function at its head, nothing yet drawn out. On "`next s`", one cell is drawn out, `0`, and the rest stays coiled, `- : int stream`. `next rest` draws out `1`.
- On "the infinite list of primes", ten cells are drawn out one by one, `2, 3, 5, 7, 11, 13, 17, 19, 23, 29`, and the coil never ends.

**3·S7.2: Compute once, with a reference**
- `next` recomputes an element every time it is asked for, which is wasteful when the answer can't change. Keep the function in a reference instead. The first `next` computes the pair, then overwrites the reference with a function that just returns it: `abstype 'a stream = stream of (unit -> ('a * 'a stream)) ref with fun next(stream f) = let val res = (!f)() in (f := fn () => res; res) end fun mkstream f = stream(ref f) end`.
- A small case of a large idea: a reference hidden inside an abstract type, invisible to every client.

*Animation, slide 3·S7-2 · Compute once, with a reference*
- On "wasteful when the answer can't change", `next` is called twice on the same cell of the coil, and the cell's computation runs twice.
- On "overwrites the reference", the improved stream: the first `next` computes the pair, and the cell flashes under `exposure` (its only use) as its value is fixed. A second `next` on the same cell returns that pair with no flash and no work.
- On "a reference hidden inside an abstract type", the reference is drawn inside the stream's interface panel, out of every client's sight.

### 3·S8. Close (~0.5 min)

**3·S8.1: New types, typed failure, typed state**
- `datatype` makes types whose shape the client sees, and `abstype` types whose shape it doesn't. Exceptions are values of one type, `exn`, raised and handled. References are cells with types. All of it is checked before anything runs.

*Animation, slide 3·S8-1 · New types, typed failure, typed state*
- A row of callbacks, each with its type chip: the walled `color` enclosure (`color`), the interface panel (`color`), a flare (`exn`) and a locker (`int ref`). The four chips then line up in a row under the caption *checked before anything runs*.

---

## Part 4 · A Structure Is an Environment (~20 min)
*Structures, qualified names and `open`; signatures and signature matching; types, type constructors and datatypes in signatures; MacQueen's kinds of dependence; substructures and the signature closure rule. [Ch. 3]*

### Production frame (Part 4)

| | |
|---|---|
| **Target runtime** | ~20 min (6 sections, 22 beats). |
| **Assumed audience** | Someone who can read small ML: `val`, `fun`, tuples, lists, `datatype`, `exception`, and types such as `int -> int` and `'a list`. 4·S0.3 recaps all of it in about a minute. Nothing about modules is assumed. |
| **Thesis** | A big program needs parts that can be built and understood apart. That is **insulation**. The parts must still talk to each other. That is **sharing**, and managing the tension between the two is what a module system is for. In ML, a part is a **structure**: an environment of bindings, turned into something you can name, pass around and look inside with **qualified names**. A structure has a type of its own, its **signature**. **Signature matching** checks a structure against a signature, much as type checking checks a value against a type, and it cuts the structure down to a **view** that contains only what the signature mentions. Types, type constructors and datatypes all have specifications. Dependence between structures comes in kinds (by construction, essential, explicit), and the **signature closure rule** pushes closely tied structures into one unit as **substructures**. |
| **One-line answer** | A structure is an environment you can hold; a signature says which part of it the world gets to see. |

**Terminology (say each once, when it first appears):**
- **Environment; module, package, cluster; structure (short for "environment structure").**
- **Encapsulated declaration (`struct … end`); structure binding; qualified name; structure path; `open`.**
- **Signature (`sig … end`); specification; signature binding; signature matching; view.**
- **At least as general (polymorphic matching); monotype (exceptions).**
- **Transparent type binding; type constructor and its arity; datatype specification; value constructor.**
- **Dependence: by construction (inessential), essential, explicit, implicit** (MacQueen's classification).
- **Substructure; signature closure rule; pervasives.**

**Notation on screen (Part 4):**
- ML in mono, in the series' reply style: a phrase typed at ML starts with `- `, ML's reply starts with `> ` (`> 6 : int`). Long `structure`, `signature` and `functor` declarations are shown as listings without the prompt; a binding's reply is the signature ML infers, `> structure S : sig … end`.
- A structure is drawn as a **framed environment**: a box of name–value rows (`t ↦ int`, `x ↦ 3`, `f ↦ fn`). Its signature is the same rows with **types in place of values** (`type t`, `val x : int`).
- At most about four lines of prose on screen beside a code panel.

**Running examples (from the source unless tagged; every reply computed by the OCaml check, §A.4.9):**
- `structure S = struct type t = int val x = 3 fun f(x) = if x=0 then 1 else x*f(x-1) end`:
  - `S.x` gives `3 : int`;
  - `S.f(S.x)` gives `6 : int`;
  - `S.x : S.t` gives `3 : S.t`;
  - `x` gives *unbound variable*;
  - `let open S in f(x) end` gives `6`.
- `signature SIG = sig val x : int val b : bool end`, with `structure S : SIG = struct val x = 2+1 val b = x=7 end`, gives `x = 3`, `b = false`.
- The extra `s = "Garbage"` is removed by matching. Two views of one structure, `SIG'` (`x`, `b`) and `SIG''` (`b`, `s`).
- Polymorphic specifications: `val n : 'a list`, `val l : int list`, `val f : 'a list -> 'a list`. These are matched by `nil`, `nil` and `fn x => x`, but `n = [3,4]` does not match.
- Exceptions: `Barf`, with `Crap = Barf`. `f(0)` raises `Barf`, `f(1)` raises `Barf` too (an alias), and `f(4) = 7`.
- Type constructors: `type 'a t = 'a * bool`, with `x = (3,true)`, matching `sig type 'a t val x : int t end`.
- Datatypes in signatures: `'a List = Nil | Cons of 'a * 'a List` with `Append`, specified three ways.
- Dependence:
  - `T.x = 7`, `S.y = T.x + 1 = 8`;
  - `T.foo` raising `T.Barf`;
  - `S.len = T.len : 'a T.List -> int`;
  - the substructure version with `SIGT` and `SIGS`.
- `EXP` and `SUBST`: expressions with identifiers and applications, and substitution over them.

**Pause beats (4 s countdown ring each):**
1. **4·S2.4, Too specific.** `SIG` asks for `val n : 'a list`. What's wrong with `structure S : SIG = struct val n = [3,4] val l = nil fun f(x) = x end`? *(`[3,4]` is an `int list`, and the signature promises a list of any type: a user may write `true :: S.n`. A value must be at least as general as its specification, so ML rejects it.)*
2. **4·S3.3, Which signatures match?** For `structure S = struct type 'a t = 'a * int val x = (true, 3) end`, which of four signatures match? (a) `sig type 'a t val x : bool * int end`, (b) `sig type 'a t val x : bool t end`, (c) `sig type 'a t val x : int t end`, (d) `sig type t val x : bool * int end`. *(Only (a) and (b). In (b), `bool t` means `bool * int`. In (c), `int t` would be `int * int`. In (d), `t` takes no argument, but `S.t` takes one.)*
3. **4·S4.4, Substitute.** With `s` mapping `x` to `f(y)`, what is `substitute s` applied to `g(x, z)`? *(`g(f(y), z)`: `x` is replaced, and `z`, which `s` doesn't mention, is left alone.)*

---

### 4·S0. Cold open (~1.8 min)

**4·S0.1: Programs too big to hold**
- Building and maintaining a large program depends on splitting it into fairly independent parts with well-defined interfaces. Languages call those parts modules, packages or clusters. There is no standard terminology. ML calls them **structures**, short for "environment structure".
- The idea is to treat **the environment as a thing**. The environment is where a program's names get their meanings: after `val x = 3`, it records that `x` is `3`, of type `int`. A module system **partitions the environment into chunks** that can be handled separately.
- "Fairly" independent, because the parts of one program must interact. So two needs pull against each other:
  - **insulation**, keeping a part from depending on the accidental details of another;
  - **sharing**, letting parts agree on what they have in common.

  Managing that tension decides everything else in the design.
*(On screen: an environment as a list of bindings, `x ↦ 3 : int`, splitting into labelled chunks. The two words* insulation *and* sharing.)*

*Animation, slide 4·S0-1 · Programs too big to hold*
- On "Building and maintaining a large program", one tall list of bindings (*illustration*: about thirty rows such as `x = 3 : int`, `parse = fn`, `type symbol`) scrolls up the right half faster than it can be read: one top-level environment, too big to hold.
- On "partitions the environment into chunks", gaps open in the list at three places and it settles as three labelled blocks (*lexer*, *parser*, *symbols*; illustration).
- On "insulation", the blocks slide apart. On "sharing", one row, `type symbol`, stays printed across the gap between *parser* and *symbols*, stretched over both edges: the one binding the two must agree on.
- End state: three blocks and one straddling row, the only gold on screen; *insulation* and *sharing* set beneath.

**4·S0.2: Structures and their types**
- Just as an expression has a type, a structure has a **signature**: a compile-time summary of what's in it. The name borrows from algebra, where a structure (a set with operations) is described by a signature (the operations' names and types).
- One thing is new. In the core language, writing down a type changes nothing at run time. **Ascribing a signature to a structure does**: it cuts the structure down to a limited view.
- Today's plan: structures, then signatures and matching, then types inside signatures, then how structures depend on each other.

*Animation, slide 4·S0-2 · Structures and their types*
- On "Just as an expression has a type", the line `3 : int` is set. On "a structure has a signature", a second line drops in beneath it, `struct … end : sig … end`, its colon exactly under the first colon: a proportion, *as 3 is to int, so a structure is to its signature*.
- On "borrows from algebra", a third line appears above in serif, colon in the same column: *(ℤ, +, 0) : (+ : binary, 0 : constant)* (*illustration*).
- On "cuts it down to a limited view", the `struct … end` on the second line shortens to the width of its `sig … end`; the cut-off part fades.
- On "Today's plan", four short labels set in a row under the proportion: *structures*, *signatures and matching*, *types in signatures*, *dependence*.

**4·S0.3: Enough ML for this**
- A one-minute refresher:
  - `val x = 3` binds a value; ML replies `val x = 3 : int`;
  - `fun f(x) = if x=0 then 1 else x*f(x-1)` is factorial, `int -> int`;
  - `nil` has the polymorphic type `'a list`;
  - `datatype 'a List = Nil | Cons of 'a * 'a List` declares a type and its constructors;
  - `exception Barf` declares an exception, which `raise Barf` raises.
- Every reply in this video comes from running the code.

*Animation, slide 4·S0-3 · Enough ML for this*
- The five phrases stand as a stack of index tabs, staggered left to right. As the narration reaches each one, its tab flips over to show its type on the back: `int`; `int -> int`; `'a list`; `'a List`, with `Nil` and `Cons` under it; `exn`.
- On "Every reply in this video comes from running the code", the tabs settle into a column at the left edge and fade.

### 4·S1. Structures (~2.8 min)

**4·S1.1: An environment you can name**
- The basic structure expression is an **encapsulated declaration**: declarations between `struct` and `end`.
  ```
  struct
    type t = int
    val x = 3
    fun f(x) = if x=0 then 1 else x*f(x-1)
  end
  ```
  Its "value" is a structure in which `t` is `int`, `x` is `3` and `f` is factorial.
- A structure is not an ordinary value. You can't type one at top level like `2+3`. You bind it with a **structure binding**:
  ```
  structure S = struct … end
  ```
  The reply is the environment the declarations built, as if they had been typed at top level. But they **don't** go into the top-level environment.
  ```
  > structure S : sig type t = int val x : int val f : int -> int end
  ```

*Animation, slide 4·S1-1 · An environment you can name*
- The `struct … end` listing types in at left. As each declaration line completes, its plate appears inside a framed box in the centre, in the style of the series' binding tower: `t = int`, `x = 3 : int`, `f = fn : int -> int`. This is the tower, boxed: the part's **framed structure**, used through Parts 4 and 5.
- On "structure binding", `structure S =` types in before `struct`, and the letter **S** is engraved into the frame's lintel.
- On "they don't go into the top-level environment", the top-level binding tower in the right margin gets no new plate. A faint copy of the three plates starts to drift toward it and fades halfway.
- End state: the framed `S` beside the reply `> structure S : sig type t = int val x : int val f : int -> int end`, and the top-level tower unchanged.

**4·S1.2: Qualified names**
- After the binding, `x` alone is unbound. Reach inside with a **qualified name**, a **structure path**, a dot, then an identifier:
  ```
  - x;          Unbound variable x
  - S.x;        > 3 : int
  - S.f(S.x);   > 6 : int
  - S.x : S.t;  > 3 : S.t
  ```
- The names reach types too: `S.t` is the type `t` declared in `S`, which is `int`.

*Animation, slide 4·S1-2 · Qualified names*
- The frame `S` sits in the centre; the top-level binding tower stands in the right margin.
- On "`x` alone is unbound", a small gold chevron, the lookup, runs down the top-level tower. Where `x` would be, the tower shows a transparent gap drawn as an image editor's grey-and-white `checkerboard` (its only use), and `Unbound variable x` prints in red.
- On "a qualified name", `S.x` is set and the chevron walks it one token at a time: to the lintel `S`, through the dot, down to the row `x`. The row's type and value come back to the prompt as `> 3 : int`. `S.f(S.x)` repeats the walk twice, faster, ending `> 6 : int`.
- On "The names reach types too", the chevron walks `S.t` to the row `t = int`, and `S.x : S.t` prints `> 3 : S.t`.

**4·S1.3: Opening a structure**
- Writing qualified names everywhere gets tedious. `open S` brings `S`'s bindings into the local environment.
- `let open S in f(x) end` gives `6`, with the bindings visible only inside the `let`. At top level, `open S;` adds `x`, `f` and `t` to the top-level environment.

*Animation, slide 4·S1-3 · Opening a structure*
- The frame `S` stands closed, its rows behind its walls. On "`open S`", its four walls fold down flat inside the brackets of `let … in … end`, like a box opened out, and the rows lie loose there.
- On "gives `6`", the bare `f` and `x` in the body find their rows with short direct lines, and `6` prints.
- On "visible only inside the `let`", the `end` bracket closes: the walls fold back up, and the frame sits closed again, outside the brackets.
- On "At top level", a quick second version: the walls fold flat and the plates join the top-level tower, and stay there.

### 4·S2. Signatures and matching (~4.5 min)

**4·S2.1: A signature describes a structure**
- Imagine ML replying to a structure binding the way it replies to `val`: a value, then a type.
  ```
  structure S = struct val x = 2+2 val b = (x=4) end
  ⇒ struct val x = 4 val b = true end
    : sig val x : int val b : bool end
  ```
  The values belong to the structure and the types to the **signature**.
- `sig … end` holds a **specification**: like a declaration, but it gives each name a type, not a value.
- Signatures can be named with a **signature binding**, at top level:
  ```
  signature SIG = sig val x : int val b : bool end
  ```

*Animation, slide 4·S2-1 · A signature describes a structure*
- The imagined reply, tagged *illustration* (ML doesn't print this), is set as one wide line: `struct val x = 4 val b = true end : sig val x : int val b : bool end`.
- On "The values belong to the structure", the line splits at its central colon. The value half slides up-left into a structure card, the type half slides down-right into a signature card, and the colon stays between them as a small hinge with a line to each.
- On "specification", each row of the signature card gets a thin underline and the label *specification*.
- On "signature binding", the card is labelled `SIG`, and `signature SIG = sig val x : int val b : bool end` types in beneath it.

**4·S2.2: Matching**
- A structure **matches** a signature if it satisfies its specification: for each `val x : τ`, the structure binds `x` to something of type `τ`.
- Attaching a signature to a binding asks for that check:
  ```
  structure S : SIG = struct val x = 2+1 val b = x=7 end
  ```
  It's accepted, because `S.x` is `3 : int` and `S.b` is `false : bool`.

*Animation, slide 4·S2-2 · Matching*
- The card `SIG` hangs above the frame `S` (`x = 3 : int`, `b = false : bool`).
- On "satisfies its specification", the card lowers onto the frame. Its rows click into line with the frame's rows one at a time, `val x : int` over `x = 3 : int`, then `b`, and at each click the two `int`s (then the two `bool`s) fuse into one label.
- On "It's accepted", card and frame lock together, and the line `structure S : SIG = …` gets a small green check.

**4·S2.3: A view, not a copy**
- The signature may ask for less than the structure has:
  ```
  structure S : SIG = struct val x = 2+1 val b = false val s = "Garbage" end
  ```
  This matches, and **`s` is gone**: `S.s` is unbound. Matching keeps only what the signature mentions. The signature defines a **view**.
- One structure, two views:
  ```
  signature SIG'  = sig val x : int val b : bool end
  signature SIG'' = sig val b : bool val s : string end
  structure S' : SIG' = S and S'' : SIG'' = S
  ```
  `S'` has `x` and `b`, and `S''` has `b` and `s`.

*Animation, slide 4·S2-3 · A view, not a copy*
- The frame now has three rows, `x`, `b` and `s = "Garbage" : string`. `SIG`, with only `x` and `b`, lowers on as in the last slide.
- On "`s` is gone", the `s` row, which the card left uncovered and which turns pure key green as the card lands, is removed with `colorKey` (its only use): it vanishes, and the frame's background shows where it was. `S.s` prints *unbound*.
- On "One structure, two views", the frame appears twice side by side, under `SIG'` and `SIG''`. The left one keys out `s`, the right one keys out `x`. Thin lines run from both up to one original frame above: one structure, two views.

**4·S2.4: At least as general** *(pause beat 1)*
- A polymorphic value satisfies a specification if the specified type is **an instance** of its type. So `nil`, which has type `'a list`, satisfies `int list`, and `bool list list` as well.
- If the **specification** is polymorphic, say `f : 'a list -> 'a list`, then the value must work for **every** list. `int list -> int list` isn't enough. The value must be **at least as general** as its specification. The identity `fn x => x`, `'a -> 'a`, takes anything, so it certainly takes any list.
  ```
  signature SIG = sig
    val n : 'a list
    val l : int list
    val f : 'a list -> 'a list
  end
  structure S : SIG = struct val n = nil val l = nil fun f(x) = x end
  ```
  This is accepted.
- **Pause:** what is wrong with `val n = [3,4]`? *(Countdown, then: `[3,4]` is an `int list`, but `SIG` promises any list, so `true :: S.n` would have to be legal. ML rejects it.)*

*Animation, slide 4·S2-4 · At least as general (pause beat 1)*
- Chips and slots, tagged *illustration*; each type has its colour. On "`nil` … satisfies `int list`", `nil`, of type `'a list`, is drawn as a clear, colourless chip. Two slots appear, an `int list` slot (blue) and a `bool list list` slot (green); the clear chip drops into each and takes its colour.
- On "If the specification is polymorphic", a slot labelled `'a list` appears whose colour cycles through every list type's colour (`int list`, `bool list`, `string list`, …), because it stands for all of them at once. The value `fn x => x`, type `'a -> 'a`, is a clear chip and sits in it through every colour. The `SIG` listing and its accepted structure type in beside it.
- **Pause:** only the question shows, with `val n = [3,4]` highlighted. Nothing moves during the countdown.
- After the ring: `[3,4]` is drawn as a solid blue `int list` chip and dropped into the cycling slot. It sits while the slot is blue; when the slot turns `bool list` green, the chip clashes red, as `true :: S.n` prints beside it. ML's rejection appears.

**4·S2.5: Exceptions in structures**
- Exceptions declared in a structure must have monotypes, as in the core language. Their specifications give only the type, and they match like values, without the polymorphic complications.
  ```
  structure S = struct
    exception Barf
    exception Crap = Barf
    fun f(x) = if x=0 then raise Barf
               else if x=1 then raise Crap else 7
  end
  ```
- `S.f(4)` gives `7`. `S.f(0)` raises `Barf`. `S.f(1)` raises `Barf` too, because `Crap = Barf` makes `Crap` another name for the same exception.

*Animation, slide 4·S2-5 · Exceptions in structures*
- The structure listing is at left. On "`exception Crap = Barf`", a single exception token, a red disc, appears with `Barf` on its face and `Crap` on its back, and turns once to show both.
- On "`S.f(4)` gives `7`", `7` prints. On "`S.f(0)` raises `Barf`", the token flies up out of the frame, face `Barf`.
- On "`S.f(1)` raises `Barf` too", it flies again: it leaves showing `Crap`, turns in the air, and lands showing `Barf`. One exception, two names.

### 4·S3. Types in signatures (~4.3 min)

**4·S3.1: Type specifications**
- A transparent type binding inside a structure, `type t = int`, is specified simply as `type t`: its "value" is a type.
- A type with a parameter is specified with it:
  ```
  structure S = struct type 'a t = 'a * int val x = (true,3) end
    : sig type 'a t val x : bool * int end
  ```

*Animation, slide 4·S3-1 · Type specifications*
- The frame shows the row `type t = int`. On "specified simply as `type t`", the specification is written on the signature card, and its `= int` folds back behind the card's edge: out of sight, still attached.
- On "A type with a parameter", an empty argument box is drawn in front of `t`, one box per parameter, as ML writes it: `□ t`. In `'a t` the box holds `'a`, labelled *arity 1*.
- The listing `struct type 'a t = 'a * int val x = (true,3) end : sig type 'a t val x : bool * int end` sets in below.

**4·S3.2: Matching through a type constructor**
- A specification may use the type constructors that the signature declares:
  ```
  signature SIG = sig type 'a t val x : int t end
  structure S : SIG = struct type 'a t = 'a * bool val x = (3,true) end
  ```
- `S` matches:
  - `S.t` takes one argument, as specified;
  - `S.x` has type `int * bool`, which is `int t` by `S`'s own definition of `t`.
- The rule: **during matching, the signature's type names refer to the structure's.** Here `int t` means `int S.t`.

*Animation, slide 4·S3-2 · Matching through a type constructor*
- `SIG` and the structure listing sit side by side. The structure's definition `type 'a t = 'a * bool` is violet, and the signature's `t` is neutral grey.
- On "refer to the structure's", a gradient tint (`linearGradientTint`, its only use) flows from the structure's definition across into the signature and colours its `t` violet: while matching, the signature's `t` is `S`'s `t`.
- On "`int t` by `S`'s own definition", the signature's `int t` reads out, under the tint, as `int * bool`, and lines up with `S.x : int * bool`. The argument box in front of `t` now holds `int`.

**4·S3.3: Which signatures match?** *(pause beat 2)*
- `structure S = struct type 'a t = 'a * int val x = (true, 3) end`
- (a) `sig type 'a t val x : bool * int end`
- (b) `sig type 'a t val x : bool t end`
- (c) `sig type 'a t val x : int t end`
- (d) `sig type t val x : bool * int end`
- **Pause.** *(Countdown, then: (a) and (b). `bool t` is `bool * int`. In (c), `int t` would be `int * int`, and `x` is `bool * int`. In (d), `t` takes no argument, but `S.t` takes one.)*

*Animation, slide 4·S3-3 · Which signatures match? (pause beat 2)*
- **Pause:** the structure and the four candidates (a)–(d) as cards. Nothing moves during the countdown.
- After the ring, the cards are tested in turn. (a) turns green at once. In (b), the abbreviation is rewritten in place, `bool t` becoming `bool * int` letter by letter, and it lines up with `x : bool * int`: green.
- (c): `int t` rewrites to `int * int`. Its first column, `int`, sits over `bool` and turns red.
- (d): the argument boxes from 4·S3-1 return as a callback. `S`'s `t` has one box in front of it and (d)'s `t` has none; the counts differ, and (d) turns red.

**4·S3.4: Datatypes in signatures, three ways**
- A structure with a datatype and an operation on it:
  ```
  datatype 'a List = Nil | Cons of 'a * 'a List
  fun Append(Nil, y) = y
    | Append(Cons(h,t), y) = Cons(h, Append(t,y))
  ```
  *(Corrected argument order; §A.4.3.)*
- There are three ways to specify it, each giving a different view:
  1. **The type only:** `sig type 'a List val Append : 'a List * 'a List -> 'a List end`. The constructors are hidden: `S.Nil` is unbound, and nothing outside can build or take apart a `List` except through `Append`.
  2. **Constructors as values:** adding `val Nil : 'a List` and `val Cons : 'a * 'a List -> 'a List`. Now `Nil` and `Cons` can **build** lists, but they are plain variables, not constructors, so they **can't be used in patterns**.
  3. **A datatype specification:** `sig datatype 'a List = Nil | Cons of 'a * 'a List val Append : … end`. The structure of the type is visible, and its constructors work in patterns.

*Animation, slide 4·S3-4 · Datatypes in signatures, three ways*
- The structure listing is at left; at right, three stacked cards hold the three signatures. Beside each card sit two icons: a hammer (*build a list*) and a pattern template (*take one apart in a pattern*).
- On "The type only", both icons grey out and only `Append` stays lit; `S.Nil` prints *unbound*.
- On "Constructors as values", the hammer lights and the template stays grey. A small clause beneath, `fun f(S.Nil) = …`, turns red.
- On "A datatype specification", both icons light. End state: a 3 × 2 grid of icons, from none lit, to half, to all.

### 4·S4. Dependence and substructures (~4.0 min)

**4·S4.1: Built from another, then free of it**
- Structures are built from one another. If `S` is built from `T`, **`S` depends on `T`**. David MacQueen sorts dependence two ways: **essential** or not, and **explicit** or **implicit**.
- The simplest case:
  ```
  structure T = struct val x = 7 end
  structure S = struct val y = T.x + 1 end      (* y = 8 *)
  ```
  `S` was defined using `T`, but it can be used without it. That is **dependence by construction**, which is inessential.

*Animation, slide 4·S4-1 · Built from another, then free of it*
- Two frames: `T` (`x = 7`) and `S` (`y = 8`). On "`S` was defined using `T`", an arrow runs from `T.x` into `S.y`, and the `8` is printed in `T`'s colour as a halftone of dots.
- On "it can be used without it", a `halftoneLinearGradient` (its only use) thins the dots from `T`'s side to nothing, and the `8` becomes plain ink in `S`'s colour. The frame `T` then lifts away off screen, and `S.y` still reads `8`.
- On "dependence by construction", the label sets under the ghost of the arrow.

**4·S4.2: Essential but implicit**
- ```
  structure T = struct
    exception Barf
    fun foo(x) = if x=0 then raise Barf else 3 div x
  end
  structure S = struct fun g(x) = T.foo(x) + 1 end
  ```
- `S.g(3)` gives `2`. `S.g(0)` raises `T.Barf`, and only code that can see `T` can handle it. So `S` **depends essentially** on `T` and belongs with it. The dependence is **implicit**: `S`'s signature, `sig val g : int -> int end`, never mentions `T`.

*Animation, slide 4·S4-2 · Essential but implicit*
- The frames `T` (with `exception Barf` and `foo`) and `S` (with `g`). On "`S.g(3)` gives `2`", `2` prints.
- On "`S.g(0)` raises `T.Barf`", the exception, labelled `T.Barf`, travels out of `S`'s frame into open space where only `S`'s signature, `sig val g : int -> int end`, is known. As it crosses the frame's edge, its label warps with `noiseDisplacement` (its only use) until it can't be read: out there, nothing can name it.
- On "only code that can see `T` can handle it", a handler `handle T.Barf => …` written beside `T` reads the label clearly.
- On "implicit", `S`'s signature card is outlined: there is no `T` in it.

**4·S4.3: Essential and explicit**
- ```
  structure T = struct
    datatype 'a List = Nil | Cons of 'a * 'a List
    fun len(Nil) = 0 | len(Cons(h,t)) = 1 + len(t)
  end
  structure S = struct val len = T.len end
  ```
  ML replies `structure S : sig val len : 'a T.List -> int end`.
- `S`'s signature can only be written by mentioning `T`. That is **explicit** dependence, and explicit dependence is always essential.
- **The signature closure rule:** a signature's free names should be only signature names and the built-ins (`+`, `::`, the **pervasives**). So no signature written on its own can describe this `S`. The rule is a nudge: `S` and `T` belong in one unit.

*Animation, slide 4·S4-3 · Essential and explicit*
- The reply `structure S : sig val len : 'a T.List -> int end` sets. Its signature card floats over a ground drawn as a repeating `pattern` (its only use) of small built-in symbols, `+`, `::`, `int` and `->`: the pervasives.
- On "only be written by mentioning `T`", each name in the signature drops a short leg to the ground. `int` and `->` land on the pattern. `T` has nothing under it, and its leg dangles, red.
- On "explicit dependence is always essential", a thin line runs from `T.List` back to `T`'s frame.
- On "`S` and `T` belong in one unit", the two frames are drawn closer together.

**4·S4.4: Substructures** *(pause beat 3)*
- Put `T` inside `S`:
  ```
  structure S = struct
    structure T = struct datatype 'a List = … fun len … end
    val len = T.len
  end
  ```
  Structure paths become dotted sequences. `S.T.len` is `len` in `T` in `S`.
- Now `S`'s signature can be written and stays closed:
  ```
  signature SIGT = sig
    datatype 'a List = Nil | Cons of 'a * 'a List
    val len : 'a List -> int
  end
  signature SIGS = sig
    structure T : SIGT
    val len : 'a T.List -> int
  end
  ```
  `T.List` is local to `SIGS`, because `T` is a substructure.
- A worked example in the same shape:
  ```
  signature EXP = sig
    datatype id = Id of string
    datatype exp = Var of id | App of id * (exp list)
  end
  signature SUBST = sig
    structure E : EXP
    type subst
    val subst : (E.id * E.exp) list -> subst
    val lookup : E.id * subst -> E.exp
    val substitute : subst -> E.exp -> E.exp
  end
  ```
  `Subst` represents a substitution as a list of pairs:
  - `lookup` returns the paired expression, or the variable itself if it is unmapped;
  - `substitute` replaces variables and maps over the arguments of applications.
- **Pause:** `s` maps `x` to `f(y)`. What is `substitute s (g(x, z))`? *(Countdown, then: `g(f(y), z)`.)*

*Animation, slide 4·S4-4 · Substructures (pause beat 3)*
- On "Put `T` inside `S`", `T`'s frame shrinks and slides into `S`'s frame like the inner tube of a collapsible telescope. On "`S.T.len`", the telescope extends one segment per name, `S`, then `T`, then the row `len`, each segment labelled, and collapses back.
- On "stays closed", `SIGS` sets, with `SIGT` nested inside it the same way. The leg that dangled in 4·S4-3 (a callback) now lands inside `SIGS`, green.
- `EXP` and `SUBST` set as listings. On "`lookup`" and "`substitute`", the two descriptions appear beside them.
- **Pause:** the question, with the tree of `g(x, z)` (root `g`, leaves `x` and `z`) and `s: x ↦ f(y)`. Nothing moves during the countdown.
- After the ring: the `x` leaf lifts out and `f(y)` drops into its place, its own leaf `y` hanging below. `z` stays put with a small *unmapped* note. The result reads `g(f(y), z)`.

### 4·S5. Close (~0.6 min)

**4·S5.1: Environments you can hold**
- A structure is an environment made into an object you can name, look inside and open. A signature is its type. Matching both checks a structure and cuts it down to a view.
- Types travel with their structures, `S.t` and `'a T.List`, and how closely structures depend on each other decides which belong in one unit.
- One-line answer: *a structure is an environment you can hold; a signature says which part of it the world gets to see.*

*Animation, slide 4·S5-1 · Environments you can hold*
- The frame `S` from 4·S1-1 (rows `t`, `x` and `f`) shrinks to pocket size. On "Matching both checks a structure and cuts it down to a view", it slips into a sleeve shaped like a signature (*illustration*: `sig val x : int val f : int -> int end`), with cut-out windows over the rows the signature names. `x` and `f` show through them; `t` is behind the sleeve.
- On "One-line answer", the sentence sets beneath the sleeve.

---

---

## Part 5 · Functors Do the Linking (~20 min)
*Abstractions (opaque signatures) and abstract types; functors and what they can take; sets as a functor; building a program from functors; sharing specifications; and ML's character streams. [Ch. 3; Ch. 4]*

### Production frame (Part 5)

| | |
|---|---|
| **Target runtime** | ~20 min (6 sections, 21 beats). |
| **Assumed audience** | Someone who reads small ML. 5·S0 recaps structures, signatures and matching in about 1.5 min, so the part stands alone. |
| **Thesis** | Matching cuts a structure down to a view, but a view still **leaks type identities**. An **abstraction** (written `:>` today) hides everything the signature doesn't say, which gives abstract types without a special construct. A **functor** is a function from structures to structures. It gets a degree of polymorphism from matching, and it plays the part of a **linking loader**: write every unit as a functor of the units it needs, and **linking is functor application**. Functors know their arguments only by signature, so where two arguments must agree, a **sharing specification** says so. Types made by different evaluations of a declaration are different, which is why sharing has to be stated and why it can fail. |
| **One-line answer** | Write each part as a function of the parts it needs; building the program is applying them, and sharing says which pieces must be the same. |

**Terminology (say each once, when it first appears):**
- **Transparent ascription; abstraction, opaque ascription (`:>`); abstract type, `abstype`.**
- **Functor, functor binding, functor application; parameter signature, result signature; functor closure restriction.**
- **Generic package, parameterized module; linking loader; separate compilation.**
- **Sharing specification: type sharing, structure sharing; generative (each evaluation makes a new type).**
- **Character stream; `instream`, `outstream`; producer, consumer.**

**Notation on screen (Part 5):** as in Part 4. A functor is drawn as a **machine with a signature-shaped intake and a signature-shaped outlet**.

**Running examples (from the source unless tagged; all computed, §A.4.9):**
- `SIG = sig type t val x : t -> t end`, with `type t = int` and `x = fn x => x`:
  - transparent, `S.x(3) : S.t` is fine;
  - opaque, `S.x(3)` is a type error.
- The `'a set` abstract type and the `Set :> SET` abstraction (`Set.set` is unbound).
- Complex numbers `Rect :> COMPLEX`:
  - (1+2i)+(3+4i) = 4+6i;
  - (1+2i)·(3+4i) = −5+10i;
  - (1+2i)/(3+4i) = 0.44+0.08i;
  - dividing by 0 raises `Divide`.
- `functor F(P : SIG) : SIG` builds equality on pairs, with `SIG = sig type t val eq : t*t -> bool end`:
  - `SS = F(S)` has `t = int * int`, and `SS.eq((1,2),(1,2))` is `true` while `SS.eq((1,2),(1,3))` is `false`;
  - `TT = F(T)` has `t = (string*int)*(string*int)`;
  - `G(P) = F(F(P))`;
  - `I(P) = P` drops `f`.
- `functor Set(O : ORD) : SET` on ordered lists, with integers:
  - `union({1,3,5},{2,3,4})` is `{1,2,3,4,5}`;
  - `intersect` gives `{3}`;
  - `member(4, {1,3,5})` is `false`.
- The parser example, with the signatures `SYMBOL`, `ABSTSYNTAX`, `SYMBOLTABLE`, `PARSER` and `PARSER_PIECES`, the functors `SymbolFun`, `AbstSyntaxFun`, `SymbolTableFun` and `ParserFun`, and the sharing between them.
- Towers of Hanoi with 3 disks printing its 7 moves. A 4-queens placement printed as a board.

**Pause beats (4 s countdown ring each):**
1. **5·S1.4, What still type-checks?** After `structure Rect :> COMPLEX = …`, which of these type-check?
   - (a) `Rect.rect(1.0, 2.0)`
   - (b) `Rect.real_part(Rect.rectangular {real=1.0, imag=2.0})`
   - (c) `Rect.eq(Rect.rectangular {real=1.0, imag=2.0}, (1.0, 2.0))`

   *(Only (b), which gives `1.0`. The constructor `rect` is hidden, and `complex` is not a pair as far as anyone outside knows.)*
2. **5·S2.3, What does `I(S)` contain?** With `functor I(P : SIG) : SIG = P`, and `S` holding `t`, `eq` and `f`. *(Only `t` and `eq`: the result signature cuts `f` away, so `I` isn't the identity.)*
3. **5·S3.5, Two symbol modules.** Is this accepted as `PARSER_PIECES` (with its sharing specification)?
   ```
   struct
     structure SymbolTable = SymbolTableFun(SymbolFun())
     structure AbstSyntax  = AbstSyntaxFun(SymbolFun())
   end
   ```
   *(No. Each application of `SymbolFun` makes a new `symbol` type, so the two `Symbol` substructures don't share it, and the sharing specification fails.)*

---

### 5·S0. Cold open (~1.5 min)

**5·S0.1: A view that still leaks**
- Refresher:
  - a **structure** is an environment you can name: `struct … end`, with qualified names such as `S.x`;
  - a **signature** is its type, `sig … end`;
  - **matching** a structure against a signature checks it and cuts it down to a view.
- But look:
  ```
  signature SIG = sig type t val x : t -> t end
  structure S : SIG = struct type t = int val x = fn x => x end
  - S.x(3);         > 3 : int
  - S.x(3) : S.t;   > 3 : S.t
  ```
  `SIG` says nothing about what `t` is, yet everyone can see that `S.t` is `int`. Matching hid nothing about the type.
- Today:
  - hiding properly;
  - functions from structures to structures;
  - assembling a whole program out of them;
  - and, at the end, how ML talks to files and terminals.

*Animation, slide 5·S0-1 · A view that still leaks*
- The refresher in one motion: a frame `S` (rows `t = int` and `x = fn`), the series' binding tower boxed into a frame, and the signature card `SIG` (`type t`, `val x : t -> t`) lowering onto it.
- On "But look", the two prompt lines run. On "everyone can see that `S.t` is `int`", the card's `type t` row scorches from its centre outward (`filmBurn`, its only use), and `= int` shows through the burnt patch: the view leaks the type.
- On "Today", four short labels set under it: *hiding*, *functors*, *a whole program*, *streams*.

### 5·S1. Abstractions (~4.2 min)

**5·S1.1: Hide everything else**
- An **abstraction** limits what is known about a structure to **exactly** what its signature says. Harper's ML had a declaration for it, `abstraction S : SIG = …`. Standard ML today writes it with an opaque colon:
  ```
  structure S :> SIG = struct type t = int val x = fn x => x end
  ```
- Now `S.t` is a new, abstract type. `S.x(3)` is a type error: `x` wants an `S.t`, and `3` is an `int`.
- *(On screen, a side note: plain `:` is transparent ascription, and `:>` is opaque.)*

*Animation, slide 5·S1-1 · Hide everything else*
- The frame `S` with `type t = int`. On "an opaque colon", the colon in `structure S : SIG` grows its `>`, and a `linearGradient` (its only use) paints an opaque panel over the frame's insides, dark at the top and fading to the frame's colour. The row names stay printed on the panel; what they're bound to doesn't.
- On "`S.x(3)` is a type error", the prompt line runs: `3 : int` and the slot `S.t` meet and turn red.
- The side note sets at the bottom: `:` transparent, `:>` opaque.

**5·S1.2: Abstract types, two ways**
- The core language's abstract type:
  ```
  abstype 'a set = set of 'a list
  with
    val empty_set = set([])
    fun union(set(l1), set(l2)) = set(l1@l2)
  end
  ```
  This gives the type `'a set` and the values `empty_set : 'a set` and `union : 'a set * 'a set -> 'a set`, with the constructor `set` hidden, so no client depends on the representation.
- The same thing as an abstraction:
  ```
  signature SET = sig
    type 'a set
    val empty_set : 'a set
    val union : 'a set * 'a set -> 'a set
  end
  structure Set :> SET = struct datatype 'a set = set of 'a list … end
  ```
  `Set.set` is unbound. `Set.empty_set : 'a Set.set`.

*Animation, slide 5·S1-2 · Abstract types, two ways*
- Left: the `abstype` listing. Right: the `SET` signature and `structure Set :> SET`.
- On "with the constructor `set` hidden", the left side's exports, `'a set`, `empty_set : 'a set` and `union : 'a set * 'a set -> 'a set`, are drawn as a dark silhouette list.
- On "The same thing as an abstraction", the right side's exports form a silhouette too. It slides left and lies exactly on top of the first, edge for edge.
- On "`Set.set` is unbound", the constructor `set`, behind the right side's panel, stays dark.

**5·S1.3: Which is more flexible?**
- An abstraction doesn't have to fit the "data type with operations" mould. It need not declare a type at all, and the type it hides need not be a datatype.
- An `abstype` is an ordinary declaration, so it can appear anywhere a declaration can. Abstractions, like structure bindings, appear only at top level or inside a structure. In practice that costs little, since types are usually declared at top level.
- Harper advised preferring abstractions. Today's ML still has `abstype`, but `:>` is the usual way.

*Animation, slide 5·S1-3 · Which is more flexible?*
- A nesting map of a program (*illustration*): concentric bands labelled *top level*, *inside a structure*, *inside a let* and *inside a function body*.
- On "an ordinary declaration", an `abstype` chip is held over the map, and every band lights green as a drop zone. On "only at top level or inside a structure", a `:>` chip is held over it: the outer two bands light green, the inner two stay grey.
- On "Harper advised preferring abstractions", the `:>` chip settles in the top-level band.

**5·S1.4: Complex numbers behind a signature** *(pause beat 1)*
- The signature:
  ```
  signature COMPLEX = sig
    type complex
    exception Divide
    val rectangular : {real : real, imag : real} -> complex
    val plus : complex * complex -> complex
    val minus : complex * complex -> complex
    val times : complex * complex -> complex
    val divide : complex * complex -> complex
    val eq : complex * complex -> bool
    val real_part : complex -> real
    val imag_part : complex -> real
  end
  ```
- The implementation, `structure Rect :> COMPLEX`, stores `rect of real * real` and uses the usual rules:
  - (a+bi)(c+di) = (ac−bd) + (ad+bc)i;
  - (a+bi)/(c+di) = ((ac+bd) + (bc−ad)i)/(c²+d²), raising `Divide` when c²+d² = 0.
- Values:
  - `plus` of 1+2i and 3+4i is 4+6i;
  - `times` gives −5+10i;
  - `divide` gives 0.44+0.08i;
  - dividing by zero raises `Divide`.
- **Pause:** which of (a), (b) and (c) type-check? *(Countdown, then: only (b), `1.0`. The constructor `rect` is unbound outside, and a `complex` is not known to be a pair.)*

*Animation, slide 5·S1-4 · Complex numbers behind a signature (pause beat 1)*
- The `COMPLEX` signature sets at left. On "uses the usual rules", a complex plane appears at right, with 1+2i and 3+4i drawn as arrows from 0.
- On "`plus`", the second arrow slides tip-to-tail onto the first, and the sum 4+6i is drawn. On "`times`", the first arrow turns by the second's angle (53.1°) and stretches by its length (5), landing on −5+10i. On "`divide`", it turns back by 53.1° and shrinks by 5 instead, landing on 0.44+0.08i. On "dividing by zero", a zero-length arrow and a red `Divide`.
- **Pause:** only the three expressions show. Nothing moves during the countdown.
- After the ring: (a) `Rect.rect` prints *unbound*; (b) prints `> 1.0 : real`; in (c) the pair `(1.0, 2.0)` and the `complex` slot meet and turn red.

### 5·S2. Functors (~5.0 min)

**5·S2.1: Functions on structures**
- A **functor** maps structures to structures. Elsewhere it's called a parameterized module or a generic package. The name echoes the mathematics behind "structure" and "signature".
  ```
  signature SIG = sig type t val eq : t * t -> bool end
  functor F(P : SIG) : SIG = struct
    type t = P.t * P.t
    fun eq((x,y),(u,v)) = P.eq(x,u) andalso P.eq(y,v)
  end
  ```
  Given any structure matching `SIG`, `F` returns one that matches `SIG` too. In general the result signature can differ from the parameter's.
- Applying it:
  ```
  structure S : SIG = struct type t = int val eq : t*t->bool = op = end
  structure SS : SIG = F(S)
  ```
  `SS.t` is `int * int`. `SS.eq((1,2),(1,2))` is `true` and `SS.eq((1,2),(1,3))` is `false`.
- Functor bindings appear only at top level.

*Animation, slide 5·S2-1 · Functions on structures*
- The functor `F` is drawn as a machine, the part's recurring element: an intake shaped like `SIG` on its left, an outlet shaped like `SIG` on its right, and the body listing on its side.
- On "Applying it", the frame `S` (`t = int`, `eq`) enters the intake. Out of the outlet comes `SS`, its `t` row reading `int * int`.
- On "`SS.eq((1,2),(1,2))` is `true`", the two pairs are compared component by component through `P.eq`: two small comparisons, both green, give `true`. With `(1,3)` the second turns red: `false`.
- On "only at top level", a small *top level only* tag hangs on the machine.

**5·S2.2: Polymorphism for free**
- Matching lets an argument have more than its parameter signature asks for, so one functor takes many structures:
  ```
  structure T : SIG = struct
    type t = string * int
    val eq : t * t -> bool = op =
    fun f(x:t) = (x,x)
  end
  structure TT : SIG = F(T)
  ```
  `TT.t` is `(string*int)*(string*int)`.
- **Only one argument?** Several structures can be packaged into one as substructures. Structures passed together are usually closely related anyway, so it's rarely a nuisance.
- **The functor closure restriction:** a functor body refers only to its parameter, its own local names, earlier functors and signatures, and the built-ins. It refers to no other values, types or exceptions from the environment.

*Animation, slide 5·S2-2 · Polymorphism for free*
- The frame `T` (rows `t = string * int`, `eq` and `f`) comes up to `F`'s intake, drawn now as a `SIG`-shaped slot like a mail slot. On "more than its parameter signature asks for", the `t` and `eq` rows pass through the slot; `f` doesn't fit it and stays outside, on `T`. `TT` comes out with `t = (string*int)*(string*int)`.
- On "Only one argument?", two small frames are packed as substructures into one frame and pass the slot together.
- On "The functor closure restriction", lines from the machine's body reach out to its parameter and to the built-ins only. A line toward an outside value is cut short with a red stub.

**5·S2.3: Bodies that aren't `struct`** *(pause beat 2)*
- A functor body can be any structure expression:
  ```
  functor G(P : SIG) : SIG = F(F(P))
  functor I(P : SIG) : SIG = P
  ```
  `G(S)` compares pairs of pairs: `((1,2),(3,4))` equals itself, but not `((1,2),(3,5))`. Functors can't be recursive.
- `structure S = struct type t = int val eq = op = fun f(x) = x end` has `t`, `eq` and `f : 'a -> 'a`.
- **Pause:** what does `I(S)` contain? *(Countdown, then: `t` and `eq` only. The result signature cuts `f` away, so `I` is not the identity function.)*

*Animation, slide 5·S2-3 · Bodies that aren't `struct` (pause beat 2)*
- On "`F(F(P))`", two `F` machines are piped in series to form `G`. `((1,2),(3,4))` goes through and compares equal to itself, green; against `((1,2),(3,5))`, the last component turns red. On "Functors can't be recursive", a pipe from `G`'s outlet back to its own intake is drawn dashed and struck through.
- `I` is drawn as a machine that is only its two `SIG`-shaped openings, with nothing between them.
- **Pause:** only the question and `S`'s listing show. Nothing moves during the countdown.
- After the ring: `S` goes through `I`'s intake the way `T` went through the mail slot in 5·S2-2 (a callback). `t` and `eq` pass, and `f` stays outside. Caption: *not the identity*.

**5·S2.4: Sets as a functor**
- The ordering becomes the argument:
  ```
  signature ORD = sig
    type elem
    val eq : elem * elem -> bool
    val lt : elem * elem -> bool
  end
  signature SET = sig
    type set
    structure O : ORD
    val emptyset : set
    val singleton : O.elem -> set
    val member : O.elem * set -> bool
    val union : set * set -> set
    val intersect : set * set -> set
  end
  functor Set(O : ORD) : SET = struct
    datatype set = set of O.elem list   (* kept sorted *)
    …
  end
  ```
  - `member` stops early once it passes the place the element would be;
  - `union` merges two sorted lists;
  - `intersect` keeps only the elements common to both.

  *(`ORD` uses `lt`; corrected, §A.4.6.)*
- Applied to the integers with `=` and `<`: `union({1,3,5}, {2,3,4})` = `{1,2,3,4,5}`, `intersect` gives `{3}`, `member(4, {1,3,5})` is `false` and `member(5, {1,3,5})` is `true`.

*Animation, slide 5·S2-4 · Sets as a functor*
- The `ORD`, `SET` and `Set` listings sit at left.
- On "Applied to the integers", two rows of tiles, `1 3 5` and `2 3 4`, sit one above the other. On "`union`", they slide into one row in order, and the two `3`s stack into one: `1 2 3 4 5`.
- On "`intersect`", only the stacked `3` stays lit.
- On "`member(4, {1,3,5})`", a marker walks `1`, `3`, `5` and stops at `5`, past the place `4` would be: `false`. On "`member(5, {1,3,5})`", it stops on the `5`: `true`.

### 5·S3. The modules system in practice (~5.3 min)

**5·S3.1: Four units**
- A sketch of a parser: it turns an input string into an abstract syntax tree and records symbols in a symbol table. It has four units, each with a signature:
  ```
  signature SYMBOL = sig
    type symbol
    val mksymbol : string -> symbol
    val eqsymbol : symbol * symbol -> bool
  end
  signature ABSTSYNTAX = sig
    structure Symbol : SYMBOL
    type term
    val idname : term -> Symbol.symbol
  end
  signature SYMBOLTABLE = sig
    structure Symbol : SYMBOL
    type entry
    type table
    val mktable : unit -> table
    val lookup : Symbol.symbol * table -> entry
  end
  signature PARSER = sig
    structure AbstSyntax : ABSTSYNTAX
    structure SymbolTable : SYMBOLTABLE
    val symtable : SymbolTable.table
    val parse : string -> AbstSyntax.term
  end
  ```
- The hierarchy follows essential use. The parser contains the syntax and the table. Both of those contain the symbols. *(Abbreviated and idealized, but plausible.)*

*Animation, slide 5·S3-1 · Four units*
- The four signatures set one after another as boxes. On "The hierarchy follows essential use", they arrange as nested containment: `PARSER` holds `AbstSyntax` and `SymbolTable`, and each of those holds a `Symbol` box. The two `Symbol` boxes are drawn the same size and colour.
- On "Abbreviated and idealized", the tag appears in the corner.

**5·S3.2: Wired by hand**
- The structures written directly:
  - `Symbol`;
  - `AbstSyntax`, which contains `structure Symbol = Symbol`;
  - `SymbolTable`, which also contains `structure Symbol = Symbol`;
  - `Parser`, whose `parse` contains `SymbolTable.lookup(AbstSyntax.idname(t), symtable)`.
- That last line type-checks **only because both include the same `Symbol`**. With two different structures matching `SYMBOL`, it wouldn't.

*Animation, slide 5·S3-2 · Wired by hand*
- The containment diagram stays. On "`SymbolTable.lookup(AbstSyntax.idname(t), symtable)`", the line is set below it. As the narration reads `idname`'s result type `Symbol.symbol`, the `Symbol` box it names lights; as it reads `lookup`'s argument type, the same box lights again: wired by hand, both names mean one structure.
- On "With two different structures", a second `Symbol` box appears beside the first; now the two type names light different boxes, and the call turns red.

**5·S3.3: Rebuilding after a bug fix**
- Fix a bug in the symbol table, and every structure written in terms of it has to be recompiled. With dozens of structures of thousands of lines each, that is unworkable. What's wanted is to recompile one unit alone and **relink**.
- ML's answer: **never write a structure directly.** Write each unit as a **functor of the units it depends on** (no argument if it depends on none):
  ```
  functor SymbolFun() : SYMBOL = struct … end
  functor AbstSyntaxFun(Symbol : SYMBOL) : ABSTSYNTAX = struct structure Symbol = Symbol … end
  functor SymbolTableFun(Symbol : SYMBOL) : SYMBOLTABLE = struct structure Symbol = Symbol … end
  signature PARSER_PIECES = sig
    structure SymbolTable : SYMBOLTABLE
    structure AbstSyntax : ABSTSYNTAX
  end
  functor ParserFun(Pieces : PARSER_PIECES) : PARSER = struct … end
  ```
- **Linking is application:**
  ```
  structure Symbol = SymbolFun()
  structure Pieces = struct
    structure SymbolTable = SymbolTableFun(Symbol)
    structure AbstSyntax  = AbstSyntaxFun(Symbol)
  end
  structure Parser = ParserFun(Pieces)
  ```
- Functors play the part of a **linking loader**.

*Animation, slide 5·S3-3 · Rebuilding after a bug fix*
- The unit diagram, every unit compiled and drawn white. On "Fix a bug in the symbol table", a small patch lands on `SymbolTable`. A `radialWipe` (its only use) sweeps once round the diagram from the patch and turns every unit that depends on it grey (*recompile*), while a line counter climbs into the thousands (*illustration*).
- On "never write a structure directly", each unit turns into a functor machine and the listing sets.
- On "Linking is application", the application lines highlight one at a time and their machines connect: `SymbolFun()` first, then the table and syntax machines fed from it, then `ParserFun`. On "linking loader", the joined chain is labelled.

**5·S3.4: Sharing**
- There's a snag. Inside `ParserFun`, `parse` knows only the **signatures** of its pieces, not that they were built from one `Symbol`. So `lookup(idname(t), …)` mixes two possibly different `symbol` types, and **`ParserFun` is rejected**.
- The fix is a **sharing specification**:
  ```
  signature PARSER_PIECES = sig
    structure SymbolTable : SYMBOLTABLE
    structure AbstSyntax : ABSTSYNTAX
    sharing SymbolTable.Symbol = AbstSyntax.Symbol
  end
  ```
  Only compatible pairs, with the same `Symbol`, can now be passed. `ParserFun` type-checks.
- There are two forms:
  - **structure sharing**, as above;
  - **type sharing**, when all that matters is the one type: `sharing type SymbolTable.Symbol.symbol = AbstSyntax.Symbol.symbol`.

  *(Today's ML treats structure sharing as sharing all the types the two structures have in common; §A.4.7.)*

*Animation, slide 5·S3-4 · Sharing*
- Inside `ParserFun`'s machine are the two pieces, known only by their signatures, each with its own `Symbol` sub-box. On "mixes two possibly different `symbol` types", `lookup(idname(t), …)` turns red: the two sub-boxes may not be the same.
- On "a sharing specification", the line `sharing SymbolTable.Symbol = AbstSyntax.Symbol` sets, and the two sub-boxes slide together and merge into one box, drawn once and reached from both pieces. `ParserFun` type-checks, green.
- On "type sharing", only the `symbol` rows inside the two sub-boxes merge, and the rest of each box stays separate.

**5·S3.5: When sharing fails** *(pause beat 3)*
- **Generativity:** two datatype declarations, even letter-for-letter identical, define **different** types. So does each evaluation of one declaration, such as each application of a functor that declares a datatype.
- **Pause:** is `struct structure SymbolTable = SymbolTableFun(SymbolFun()) structure AbstSyntax = AbstSyntaxFun(SymbolFun()) end` accepted as `PARSER_PIECES`? *(Countdown, then: no. Two applications of `SymbolFun` give two distinct `symbol` types, and the sharing fails.)*
- Back to the bug fix:
  1. fix `SymbolFun` and re-evaluate its binding;
  2. repeat the applications.

  The other functors **needn't be recompiled, only reapplied**.

*Animation, slide 5·S3-5 · When sharing fails (pause beat 3)*
- On "Generativity", the declaration `datatype symbol = …` runs twice, and each evaluation stamps its type with a fresh serial number: `symbol #1`, `symbol #2`. The letters are the same; the stamps differ.
- **Pause:** only the question shows. Nothing moves during the countdown.
- After the ring: the two `SymbolFun()` applications give `#1` and `#2`. The two `Symbol` sub-boxes slide toward each other, as in 5·S3-4 (a callback), and stop short; the `sharing` line turns red.
- On "Back to the bug fix", `SymbolFun` is patched and re-evaluated, then the applications run again in quick succession, each with a `zoomBlur` (its only use): reapplied, not recompiled. The other machines keep their colour, with no grey.

### 5·S4. Talking to the world: streams (~2.4 min)

**5·S4.1: Character streams**
- ML's input and output are built on **character streams**, finite or infinite sequences of characters:
  - an `instream` takes characters from a **producer**, such as a terminal or a file;
  - an `outstream` sends them to a **consumer**.
- The primitives, with their names in today's Standard ML (`TextIO`):
  - `stdIn` and `stdOut` are connected to the terminal;
  - `openIn` and `openOut` connect a file, raising `Io` if they can't;
  - `inputN(s, n)` reads up to `n` characters, waiting if they aren't there yet, and returning fewer at the end of the stream;
  - `lookahead(s)` peeks at the next character without taking it;
  - `endOfStream(s)` asks whether anything remains;
  - `inputLine(s)` reads a line up to `\n`;
  - `output(s, str)` writes;
  - `closeIn` and `closeOut` close; writing to a closed stream raises `Io`;
  - `print str` is shorthand for `output(stdOut, str)`.
- `use "file.sml"` loads a file as if it were typed in, which is handy for large programs.
- *(Early Standard ML named these `std_in`, `input`, `end_of_stream`, `input_line` and `io_failure`. §A.4.8 has the mapping.)*

*Animation, slide 5·S4-1 · Character streams*
- On "character streams", a paper strip printed with characters (`h e l l o \n …`, *illustration*) curves round a roller on the left, drawn with `cylinder` (its only use): the producer. It feeds right, past a reading edge: the `instream`. On the right, an `outstream` winds a strip onto a second, smaller roller: the consumer.
- On "`inputN(s, n)`", three characters tear off at the edge (n = 3). On "`lookahead(s)`", the next character lifts as a ghost and settles back, not taken. On "`endOfStream(s)`", the strip's end comes into view.
- On "`print str`", the outstream winds a short strip.
- The note on the old names sets as a side caption.

**5·S4.2: Hanoi, out loud**
- The Towers of Hanoi solver printing each move. It moves `n` disks from peg A to peg B using C, checks every move is legal, and prints `"Move " ^ Int.toString d ^ " from " ^ f ^ " to " ^ t ^ "\n"`.
- For 3 disks:
  ```
  Move 1 from A to B
  Move 2 from A to C
  Move 1 from B to C
  Move 3 from A to B
  Move 1 from C to A
  Move 2 from C to B
  Move 1 from A to B
  ```
  That's 7 moves, 2³ − 1.

*Animation, slide 5·S4-2 · Hanoi, out loud*
- The seven output lines print one at a time onto a terminal panel. Beside them, a 3-bit binary counter ticks once per line, `001` to `111`, with its lowest set bit highlighted: bit 1, 2, 1, 3, 1, 2, 1. That is the disk each line moves.
- On "That's 7 moves", the counter reads `111`: 7 = 2³ − 1.

**5·S4.3: A chess board**
- `printboard(place, n, s)` prints an `n × n` board to stream `s`, with ` Q ` where a queen stands and ` . ` elsewhere, row by row.
- A 4-queens placement, `[(1,2),(2,4),(3,1),(4,3)]`:
  ```
   .  Q  .  .
   .  .  .  Q
   Q  .  .  .
   .  .  Q  .
  ```

*Animation, slide 5·S4-3 · A chess board*
- On "`printboard`", an empty 4 × 4 frame. Each output row is revealed with `evolve` (its only use) as `printboard` writes it: ` .  Q  .  .`, then ` .  .  .  Q`, then ` Q  .  .  .`, then ` .  .  Q  .`.
- The placement `[(1,2),(2,4),(3,1),(4,3)]` sits above the board, and each pair lights as its row is written.

### 5·S5. Close (~0.6 min)

**5·S5.1: Parts, plugged together**
- An abstraction hides everything the signature doesn't say. A functor is a structure with its dependencies left as parameters. A program is linked by applying functors, and sharing states which parts must be the same. Because types are generative, sharing is a real condition that can fail, not a formality.
- One-line answer: *write each part as a function of the parts it needs; building the program is applying them, and sharing says which pieces must be the same.*

*Animation, slide 5·S5-1 · Parts, plugged together*
- The close is made of callbacks: the opaque panel (5·S1-1), then the functor machines (5·S2-1). The four machines apply in order and the two `Symbol` sub-boxes merge (5·S3-4).
- On "sharing states which parts must be the same", the whole linked chain closes into a single box under the outline of `PARSER`, labelled `Parser`.
- On "One-line answer", the sentence sets beneath it.

---

## Storyboard notes, Part 1 · Every Phrase Has a Type (2026-12-10)

The storyboard is `part1/storyboard/index.html`. It has 22 scenes in 7 chapters, with 109 stills. The stills are frames of the video itself: one per narration cue, plus each scene's end state.

| Measure | Time |
|---|---|
| Script-based estimate (`node tools/timing.mjs`, 14.3 characters a second) | 15:44 |
| Real estimate at eleven_v4's 12.3 characters a second (11,815 characters, plus the three 4 s countdowns, scene gaps and bumpers) | about 16:40 |

The Remotion project is `part1/video/`, built from the *Logic Plus Control* kit. Its node_modules is an APFS clone. No audio has been made.

### This project is the series kit

Parts 2–5 should copy `part1/video` and keep `src/sml.ts` and `src/motifs.tsx` unchanged. They should only add to these files: new datatypes, extra builtins, or a framed-structure variant for Parts 4–5.

**Reusable motifs** (all in `src/motifs.tsx`):
- **ML engine, `src/sml.ts`.** A small Standard ML '97 core:
  - a lexer and parser;
  - Hindley–Milner inference, covering overloaded `+ - * ~ abs < <= > >=` (defaulting to `int` at the end of the phrase), equality type variables `''a`, flexible records from `...` and `#label`, and the value restriction;
  - a call-by-value evaluator, with references and generative exceptions and datatypes;
  - a printer in the series' `> value : type` style.

  `new Session().run(phrase)` returns the reply lines. Use `ex(session, phrase)` in scenes, and `val0(ex)` for a reply's value and type text.
- **`Exchange`: the prompt exchange.** `- phrase;` types itself in. The reply line opens with empty slots, then the blue type chip docks, then the gold value prints. The component takes these props:

  | Prop | What it does |
  |---|---|
  | `at`, `reply`/`rd` | Timing of the phrase and the reply |
  | `slow` | Slows the reply; the cold open replays at 2.6 |
  | `typed` | The phrase is already typed |
  | `replyOnly`, `noReply` | Show only the reply, or only the phrase |
  | `cursor` | A fresh `- ` prompt follows |
  | `s` | Font size |

  Multi-line phrases use `\n`. Errors render in red: parse errors, `uncaught exception X`, and the three-line type clash. `exReplyAt()` gives the frame a reply opens, so other elements can sync to it.
- **`TypeChip`.** The blue type chip on its own. `tyColor()` gives per-type colours where a beat needs them: int blue, bool green, string teal, real pink, unit slate.
- **`Tower`, `Plate`, `towerLayout()`, `plateWidth()`: the binding tower.**
  - Plates stack upward from `base`, in the right margin (x 1430, width 420).
  - A plate with `over: id` slides in from the right over an earlier plate. It sits 30 px higher and 16 px to the left, so the covered plate's lower edge stays in view, dimmed.
  - Rows above a covered row are raised to make room.
  - A plate whose text needs more width grows to the left.
  - `frame="S"` draws the tower boxed, with the name on a lintel, for Parts 4–5.
  - `style(id)` lets a scene hide one plate and redraw it under an effect, as S0402 does with `regionBlur`.
- **`VTree`, `PTree`, `treeOf()`, `patTree()`, `layoutTree()`: the constructor tree.**
  - `treeOf` turns an engine value into a tree: `::` spines ending in a violet `nil` leaf, `( , )` nodes for tuples, `{ }` nodes for records, and datatype constructors. Nodes are violet; constant leaves are gold.
  - `patTree` parses a pattern and expands list brackets to `::` spines, so `[hd, tl]` becomes `hd :: tl :: nil`.
  - `PTree` lays the pattern over the value by path (`r`, `r.0`, `r.1.1`, …):

    | Prop | What it does |
    |---|---|
    | `drop` | 0 is lifted, 1 is seated |
    | `fill` | Holes take their leaves |
    | `bad`/`badP` | A red flash where a constructor or constant fails |
    | `lift` | Lifts the pattern back off |
    | `hide` | Hides parts of the pattern |

  - `VTree` takes an `appear(path)` callback for node-by-node building and a `style(path)` callback for moving, lighting or hiding subtrees.
- **Pause beats.** `Question` is the pause-beat card; the kit's `Ring` draws the countdown.
- **Smaller helpers:**
  - `Fx` is the HtmlInCanvas effect wrapper.
  - `Illus` is the "illustration" tag.
  - `Mono` and `Cap` place mono and caption text.
  - `wordAt(id, word, nth)` and `wordI(id, i)` give the frame of a narration word, found by exact text (case and punctuation ignored) or by index, never by regex.
  - `paintML` colours SML keywords.

### Narration

The narration is written as data in `video/src/script/p1.mjs` (chapters 0–3) and `p2.mjs` (chapters 4–6). It has `{cue}` marks and a `<gap 4>` at each of the three pauses. Spoken forms follow Appendix B and are listed at the top of `script.mjs`: "M L", "alpha", "cons", "tilde", "caret", "and also", "or else", "hash name", "h d", "t l", "L C F", "Hope", and numbers in words.

At 12.3 cps the narration runs about 16 minutes, under the outline's 20. Every beat's points are present; nothing needed tightening. A few worked lines are read out to use the room:
- `3*2 >= 12 div 6`, and the `if 4*5 mod 3 = 1` line;
- `"Rhinoceros " ^ "Party"`;
- the `if 3=5 …` component;
- `size s` followed by `it + 1`.

Cues were added where a scene's key moment had no still:
- `{z}` in S0402, so the hidden plate under `regionBlur` is caught;
- `{here}` and `{after}` in S0403, for the annex;
- `{match}` in S0502, for the `(false, w)` lock.

### Values

Every reply, value and type on screen comes from the engine at render time. Each scene throws if a reply differs from what it draws, for example if `[] + 1` were accepted or `(true, w)` matched.

`check/engine-test.ts` checks the engine. Run it with `check/run-engine-test.sh`, which uses the esbuild in node_modules.
- **118 of 118 pass:** every Part 1 phrase, plus a sample from Parts 2–3 to show the kit covers them (`fact`, `plus`, `append`, curried `map`, `compose`'s type, `member`'s `''a`, `foo`/`bar` giving 9999, 0, 0, references, `datatype color`, `'a tree`).
- **Type-error messages.** Their wording is the outline's illustrative style. The *types* in them are the engine's, chosen operand by operand:
  - `3+true`: looking for `int`, found `bool`;
  - `cos 0`: `real` against `int`;
  - `(true, 7) = ("abc", ())`: `bool*int` against `string*unit`.
- **The two rejections the outline gives no message for** show the engine's own short text:
  - `fn x => #name x`: "Unresolved flexible record type";
  - `(x, x)`: "a variable occurs at most once: rejected".

### Changes from the per-slide animations

| Scene | Change | Why |
|---|---|---|
| S0001 | The half-speed replay is a second, smaller exchange under the first, captioned *type first, then value*. The eight words are timed by word index. | So the chip-then-value order is seen next to the original. |
| S0002 | The Cardelli strand is captioned "Luca Cardelli", not a date. The 1997 title page credits Milner, Tofte, Harper and MacQueen, the revision's authors. | The outline gives no date for Cardelli's dialect. |
| S0101 | The analysed, compiled and run underline is 780 px wide, three segments, not the phrase's width. | `3+2;` is too short to carry three labelled segments. |
| S0102 | `true` is drawn in bool's colour (green) beside `3` in int blue. `chromaticAberration` acts only on the `- 3+true;` line, peaking at 12 px. | |
| S0201 | Copies of the int and bool values fly out to form the `int * bool` grid; the regions themselves stay. The beam goes to `5` inside the int region. `unit` sits at the right. | The later beam to `5` still needs the int region. |
| S0202 | The default pipes are a neutral slate-blue. On the last point they become `bool` green and `unit` slate, and meet at a red zigzag seam. | |
| S0203 | The tilde is circled in red, with a small "tilde: minus" tag. String cells show a space as a dim `·`. | The size count visibly includes the space. |
| S0204 | The literal exchanges (`3.14159`, `3E2`) are on screen. `cos 0` is shown as the int dot rising toward a `cos : real -> real` box and falling back. | |
| S0301 | The clash bars are stacked like the equality bars, and stop a dashed red gap apart. | |
| S0302 | The answer reduces in a two-row grid of boxes: left side above right side, components in columns. | |
| S0303 | The bracket labels read *a value*, *a list*, *recursion case* and *base case*. The `[[3],[4,5]]` tree is drawn smaller, at the lower right. | |
| S0304 | The `'a list` instances block also tags `int` *a monotype*. | |
| S0305 | The `(3,4)` bar is the S0301 bar style, with `1=` and `2=` labels. | |
| S0401 | `size s` and `it + 1` are shown. The second `it` plate covers the first. | A typed expression's `it` plate, and its rebinding. |
| S0402 | Phase two (`and`) fades the first tower and builds a fresh one, with a *right-hand sides first* card; its thread reads the old `x = 17`. The `regionBlur` plate is a separate copy under the tower. | |
| S0403 | The annex is a dashed violet box left of the tower; at `end` it folds downward. In the answer the inner annex holds `x = 2` and `y = 1`. `y`'s thread runs to the outer `x = 1` plate. | |
| S0501 | `(17, true)` is not a tower plate. | The exchange shows it. |
| S0502 | On failure, the lifted `(true, w)` pattern fades out completely. | |
| S0503 | The unfolded `hd :: tl :: nil` text is the pattern's caption. The red flash is on the pattern's `nil` over the value's third `::`. | |
| S0504 | `l` and `r` are not tower plates. Only `hd` and `u` appear, as the outline asks. `speckle` acts on the matched tail, redrawn inside `Fx`, with density 0.05→0.95 and size 4→26 while it fades and drifts. The selector is a violet hook from a `#name` label. The rejected case is a dashed `{ ?, ... }` card with a red dashed hook that stops short. | `l` and `r` plates would be too wide for the layout. |
| S0505 | `x` is not a tower plate. The layered rebinding covers the earlier `ll`, `lr` and `r` plates. In the quick round, each pattern sits above its value's cells, and a violet `x` badge lands on the zero cell, which flashes gold. | |
| S0601 | The `string list` chip is docked under the value from the first frame. | |

### Heavy effects as placed

| Effect | Scene | What it shows |
|---|---|---|
| `pageTurn` | S0002 | The 1990 cover turns to the 1997 title page, linear over 2 s |
| `chromaticAberration` | S0102 | `3+true` |
| `regionBlur` | S0402 | The covered `x = 17` plate |
| `speckle` | S0504 | The tail matched by `_` |

Each is used once, with its outline meaning. Mid-effect frames of `pageTurn`, `speckle` and `regionBlur` were rendered and checked; they are not all among the cue stills.

### Source or outline errors found

None beyond the outline's Appendix A. The engine agrees with every Part 1 reply in the outline, including the corrected `floor` (`int`) and the `"\""` echo.

### Pitfalls found

- Stills fall on cues, so a scene's key moment between cues needs a cue of its own; four were added.
- Translucent node backgrounds let tree edges show through. `VTree` nodes now sit on an opaque backing.
- A plate that's covered offset by only (−22, −14) hides everything under it, which defeats `regionBlur`. The cover offset is now (−16, −30), and the covered row gets extra room.
- Long tower plates such as `(string * bool) * int` overrun the exchange column. Keep big structured values out of the tower, or widen it to the left (`plateWidth`).
- Node 26's built-in type stripping can't run `sml.ts`, because it uses parameter properties. Bundle it with esbuild instead (`check/run-engine-test.sh`).
- `@remotion/effects` `pageTurn`: with an ease-out, the page is almost fully turned within half a second. Use linear progress, with the fold running from (1.25, 1.25) to (−0.45, −0.45).

## Video notes, Part 1 (2026-12-10)

- **Output:** `part1/out/standard-issue-part1.mp4`, **15:23** (922.9 s), 161 MB. The deck is `part1/deck/`: `index.html`, retitled, plus `video.mp4` as a hard link, `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`. The srt is `out/standard-issue-part1.srt`, with 295 cues.
- **Narration:** eleven_v4, Clyde. 14:58 of audio, of which 12 s are the three countdown gaps. 11,828 characters, so the real rate is **13.35 characters per second**. That is faster than *Logic Plus Control*'s 12.3, so the video came in under the 16:40 estimate.
- **Chapters:**

  | Start | Chapter |
  |---|---|
  | 0:00 | Cold open |
  | 1:22 | Talking to ML |
  | 2:43 | Basic types |
  | 5:47 | Tuples, lists and records |
  | 9:14 | Bindings and environments |
  | 11:44 | Patterns |
  | 15:01 | Close |

- **STT fixes.** The check flagged 5 of 22 scenes.
  - Only S0302 was a real problem: "a joined to b c" was heard as "adjoined to BC". It now reads "the letter a, joined to b c, is abc", and was revoiced.
  - The other four flags are not errors:
    - S0002 and S0204: numerals transcribed as digits.
    - S0303: "cons" is repeated on purpose.
    - S0503: "h d" transcribed as "Hd".
- **Post-voicing fixes:** none needed.
  - The as-voiced restill (`storyboard/index.html`, 15:23) shows every scene's end state complete, and nothing ends early or overlaps.
  - Checked in the MP4:
    - all three countdowns show only the question card and the ring;
    - all 22 scene end frames;
    - mid-effect frames of all four heavy effects: `pageTurn` curling, `chromaticAberration` on `3+true`, `regionBlur` on the covered plate, and `speckle` on the tail.
- **Pitfalls:**
  - With the machine at a load average of about 110, the first render and the first thumbnail still failed. The error was "Timed out after 25000 ms while trying to connect to the browser". A plain rerun worked.
  - `| tail` hides that error, because the last line printed is "Node.js v26…". Log to a file instead.
  - Extracting single frames with `npx remotion ffmpeg` from the 161 MB file took about a minute per frame under that load.

---

## Storyboard notes, Part 5 · Functors Do the Linking (2026-12-10)

The storyboard is `part5/storyboard/index.html`. It has 18 scenes in 6 chapters, one per beat of the outline, and 115 stills. Every still is a frame of the video itself: one per narration cue, plus each scene's end state.

| Measure | Time |
|---|---|
| Script-based estimate (`node tools/timing.mjs`, 14.3 characters a second) | 13:15 |
| Real estimate at eleven_v4's 12.3 characters a second (9,997 characters, plus the three 4 s countdowns, scene gaps and bumpers) | about 14:05 |

The outline asks for about 20 minutes. The narration covers every point in it and runs short only because the beats are short when read; nothing was padded.

The Remotion project is `part5/video/`, copied from `part1/video` (the series kit). Its node_modules is an APFS clone. No audio has been made.

### What was added to the series kit

`motifs.tsx` is unchanged. These were added:

- **`src/sml.ts`: the modules system.** Added as a new section at the end of the engine, plus small hooks in the core.
  - **What it covers:**
    - signatures;
    - structures, with qualified names such as `A.B.x`;
    - transparent (`:`) and opaque (`:>`) ascription;
    - functors with zero or one parameter;
    - substructures;
    - structure and type sharing;
    - generative datatypes;
    - `print`, `Int.toString`, and `TextIO.output`/`stdOut`, which write to a buffer read with `output()`.
  - **How it follows the 1997 Definition:**
    - A structure matches a signature when it has every specified type and value, each value at least as general as its specification. Specification type variables are rigid.
    - Opaque ascription replaces the specified types with new abstract types, which print as `-`.
    - A functor is checked once, against a generic instance of its parameter signature. Its body is elaborated afresh at each application, so a datatype declared in it is a new type every time.
  - **New Session methods:** `rows(path)`, `stampOf(type)`, `value(path)`, `typeText(type)`.
  - **Core hooks:**
    - `type` declarations are now resolved where they are declared (type functions), so `S.t` means the same thing outside `S`.
    - An annotation by a qualified abbreviation keeps its name, giving `3 : S.t`.
    - Datatypes declared in a structure print with its path, as in `IntSet.set`.
  - Part 1's 118 engine checks still pass against this copy.
- **`src/mod5.tsx`: Part 5's drawing pieces.**

  | Piece | What it draws |
  |---|---|
  | `Frame` | A structure: the tower's frame, with the bare name on the lintel, holding type rows and value plates |
  | `SigCard` | A signature |
  | `Machine` | THE FUNCTOR MACHINE: an intake and an outlet shaped like signatures, one labelled slot per component |
  | `Listing` | A code listing |
  | `Zoom` | Draws its contents at a larger scale |

  Part 4 published `modmotifs.tsx` only after these were built. `Frame` and `SigCard` were then restyled to match it: the bare name on the lintel, and a solid blue signature rim with a `sig NAME` tab. Part 5 keeps its top-down row order.
- **`src/programs.ts`:** every ML program Part 5 runs. **`scenes/common.tsx`:** `runAll`, `rowsOf` and `same`.

### Every value is computed

- **The engine test.** `part5/check/engine-test.ts`, run with `part5/check/run-engine-test.sh`, passes 44 of 44.
  - It runs every phrase and program on screen, and checks each reply against the value or verdict that the outline's OCaml cases confirm (`check/modules/cases` b01–b17, c01, c02).
  - It covers:
    - `3 : int` and `3 : S.t`;
    - the opaque `S.x(3)` clash;
    - `Set.set` unbound, and `- : 'a Set.set`;
    - 4+6i, −5+10i, 0.44+0.08i and `Divide`;
    - the three pause answers;
    - `SS.eq` true and false, `SS.t` and `TT.t`, and `G(S)`;
    - `I(S)` holding only `t` and `eq`;
    - `{1,2,3,4,5}`, `{3}`, and member false and true;
    - ParserFun rejected without sharing and accepted with structure sharing or with type sharing;
    - the hand-wired call, and its clash with a second `Symbol`;
    - two `SymbolFun()` applications giving two types, and the sharing violation;
    - the 7 Hanoi lines and the 4×4 board.
- **The scenes run the same programs.**
  - Each scene runs its programs when it loads and refuses to render if a fact it shows has changed.
  - For example, it checks that the rotated arrows land on the engine's `times` and `divide`, that the angle is 53.1° and the stretch is 5, that `member`'s walk agrees with its result, that each Hanoi line moves the disk the counter's lowest set bit names, and that the queens sit where the placement says.
- **Two outline values were tidied.**
  - The `#1` and `#2` serial numbers are the order of the engine's internal type stamps.
  - The parser's `ParserFun` body is a stub around the one line the outline shows (`SymbolTable.lookup(AbstSyntax.idname(t), symtable)`), as the OCaml check does.

### Narration

- **Where it is.** The narration is in `video/src/script/p1.mjs` (chapters 0–2) and `p2.mjs` (chapters 3–5). Its spoken forms are listed at the top of `script.mjs`: "M L", "the opaque colon", "S dot x", "Symbol Fun", "Abst Syntax", "parser pieces", "I O", and numbers in words.
- **Not read aloud.** The narration never says "the book" or similar. Harper is named only as history: he had a declaration called `abstraction`, and he advised preferring abstractions.
- **Cues added** so key moments get a still:
  - `{match}` in S0001;
  - `{four}` in S0301;
  - `{only}` in S0304;
  - `{fails}` in S0305;
  - `{stop}` in S0204.

### Heavy effects as placed

| Effect | Scene | What it shows |
|---|---|---|
| `filmBurn` | S0001 | `SIG`'s `type t` row burns from its centre, and `= int` shows through |
| `linearGradient` | S0101 | The opaque panel painting down over the frame's insides |
| `radialWipe` | S0303 | Sweeps round from the patched `SymbolTable` and greys only the units that depend on it |
| `zoomBlur` | S0305 | One pulse per application as they run again |
| `cylinder` | S0401 | The producer's paper roll |
| `evolve` | S0403 | Each board row, revealed as `printboard` writes it |

Each effect is used once, with its outline meaning. The only exception is `zoomBlur`: it pulses four times, once per application, with one meaning. Mid-effect frames of `filmBurn`, `radialWipe`, `zoomBlur` and `evolve` were checked.

### Changes from the per-slide animations

| Scene | Change | Reason |
|---|---|---|
| S0001, S0101 | The frame and card are drawn 1.3 times larger. The leak is shown by laying the card on the frame and burning the card's row. | At the series' plate size they left most of the screen empty. |
| S0101 | The panel's row names also show the abstract interface `x : S.t -> S.t`, from the engine. | — |
| S0102 | Right-hand silhouette rows show the abstraction's exports with the `Set.` prefix dropped, as the signature writes them; the scene checks they are identical to the abstype's. The hidden constructor is a dark panel over the `datatype` line. | — |
| S0103 | The `:>` chip settles in the top-level band's strip. | — |
| S0104 | The implementation isn't shown (the outline describes it), but it runs. `eq` compares reals with `<`, because `real` has no equality in SML '97. | — |
| S0201 | The component comparisons are boxes `P.eq(1,1) ✓`. A frame's value types are written in terms of its `t` (`t * t -> bool`), as the signature writes them; the engine's expanded types are checked to match. | — |
| S0202 | The packing of two structures into one is tagged *illustration*. The closure-restriction lines are labelled pills. | — |
| S0203 | The recursive pipe is a red dashed arc struck through above G. The answer's `I(S)` frame shows the view's own rows (`eq : int * int -> bool`). | — |
| S0204 | The `member` walk is on a copy of `a` under the union row. | — |
| S0301 | A one-line flow caption comes before the four signature cards. The diagram's caption reads "a box inside another: used essentially by it". | — |
| S0302 | The one `Symbol` sits outside the parser. Each unit's `structure Symbol = Symbol` row threads to it. The second structure is `Symbol2`, and both are ascribed to `SYMBOL`. | Unascribed, `eqsymbol` is polymorphic and no clash arises; the engine showed this. |
| S0303, S0305 | The units become small functor machines whose ports are labelled `sym`, `syn`, `tab`, `pcs` and `par`. | — |
| S0304 | The machine's openings read `PIECES` and `PARSER`. With type sharing, only the `type symbol` rows meet between the pieces. | `PARSER_PIECES` didn't fit the opening. |
| S0401 | The strip advances in steps on the cues: three characters torn off, a peek, then the end. The consumer roller and `print "hi\n"` are plain drawings. The old names are a bottom caption. | — |
| S0501 | The panel callback is a CSS gradient, not the effect. The machines are wired in application order. | — |

### Source or outline errors found

None beyond the outline's Appendix A.4. One clarification for the record: the outline's 5·S3.2 claim ("with two different structures matching `SYMBOL`, it wouldn't") holds only if the structures are ascribed to `SYMBOL`. Without that, `eqsymbol` stays polymorphic and the call type-checks.

### Pitfalls found

- `Cap` inside an unwidthed `In` collapses to zero width and wraps word by word. Give `In` (or the `Cap`) a width.
- Components that animate (`Machine`, `Frame`) are invisible in a `Still` such as the thumbnail, unless the frame is pinned with `FrameCtx`.
- A frame's translucent background dims anything drawn under it. Draw moving rows after (above) the frame they land in.
- `radialWipe` erases a whole canvas, so put only the units that should change inside its `Fx`.
- `filmBurn` burns to transparent with a hot edge. Lay what should show through underneath, not inside.

## Video notes, Part 5 (2026-12-10)

The video is `part5/out/standard-issue-part5.mp4`. It runs 12:46 and was rendered at concurrency 3.

**Narration**
- eleven_v4 with the Clyde voice; 12:26 of speech (746.2 s).
- About 10,018 characters were billed, so the real rate is about **13.4 characters a second**. That is faster than the 12.3 assumed for the storyboard, which is why the video is shorter than its 14:05 estimate.

**Files**
- In `out/`: `chapters.txt`, `standard-issue-part5.srt` (247 cues) and `thumbnail.png`.
- In `deck/`:
  - `index.html`, the Logic Plus Control page with its title changed;
  - `chapters.js`, `video.json` and `captions.vtt`;
  - `thumb.jpg`;
  - `video.mp4`, a hard link to the render.
- The storyboard was regenerated "as voiced".

**Chapters**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:57 | Abstractions |
| 4:02 | Functors |
| 7:13 | The modules system in practice |
| 10:20 | Talking to the world |
| 12:12 | Close |

**STT check** (cache: scratchpad `stt-cache-standard-issue-p5.json`)
- 18 scenes were checked and 2 flagged: S0102 (similarity 0.956, repeated "set") and S0302 (0.878, repeated "symbol").
- From the transcripts, both are the transcript's formatting, not the speech. It writes "dot" as `.` (`set.set`, `AbstSyntax.IDName`), and the names really are repeated in the narration ("structure Symbol, equals Symbol").
- The speech is right, so no script change was needed.

**After voicing**
- I checked every scene's end state in the "as voiced" stills, then in the MP4: all 18 end frames, the three countdown frames, and frames partway through `filmBurn`, `linearGradient` and `radialWipe`.
- The countdowns show only the question and the ring.
- Nothing needed changing.

**Pitfalls**
- Midway through, the "as voiced" restill failed with "not a valid Remotion project (404)": its temporary bundle disappeared while the machine was loaded. Rerunning `tools/stills.mjs` for the remaining scenes fixed it, and that run rewrote `index.html` in full.
- `ch6anim/when.mjs` offsets are in **frames**, not seconds.
- In zsh, `$id:end` applies the `:e` modifier, which turns `S0001:end` into `nd`. Write `${id}:end`.

---

## Storyboard notes, Part 2 · Functions Are Values (2026-12-10)

The storyboard is `part2/storyboard/index.html`. It has 22 scenes in 8 chapters, with 140 stills. The stills are frames of the video itself: one per narration cue, plus each scene's end state.

| Measure | Time |
|---|---|
| Script-based estimate (`node tools/timing.mjs`, 14.3 characters a second) | 15:31 |
| Real estimate at eleven_v4's 12.3 characters a second (11,581 characters, plus the three 4 s countdowns, scene gaps and chapter bumpers) | about 16:20 |

The Remotion project is `part2/video/`. It is a copy of the series kit `part1/video`, and its node_modules is an APFS clone. No audio has been made.

- `src/sml.ts` and `src/motifs.tsx` are unchanged from Part 1; nothing needed adding.
- `script.mjs` now exports `TITLE` and `SLUG`.
- The scenes are in `src/scenes/a.tsx` to `e.tsx`, with Part 2's helpers in `src/scenes/common.tsx`.

### Narration

The narration is written as data in `video/src/script/p1.mjs` (chapters 0–3) and `p2.mjs` (chapters 4–7). It has `{cue}` marks and a `<gap 4>` at each of the three pauses. Spoken forms follow Appendix B and are listed at the top of `script.mjs`:
- `'c` is "gamma", which Appendix B doesn't list;
- σ and τ are "sigma" and "tau";
- `e'` is "e prime";
- `@` is "at".

The narration runs about 15¾ minutes at 12.3 cps, against the outline's ~21. Every beat's points are present. The worked lines the outline lists are shown on screen and not read out, for example the `local … pi …` declaration and the check exchanges in S0602. One cue was added, `{clash}` in S0102, so the type clash of `not 3` gets a still.

### Values

Every reply, value and type on screen comes from the engine at render time. Wherever a scene draws a value itself (trees, cells, chips, wire labels, the tower), it is taken from the engine or checked against it with `must()`, so a scene throws if a reply changes.

`part2/check/engine-test.ts` runs every phrase Part 2 shows. Run it with `part2/check/run-engine-test.sh`, which bundles it with the esbuild in part2's node_modules. **76 of 76 pass.**

The derived traces are computed by small TypeScript models, each checked against the engine's reply:

| Scene | Trace | Checked against |
|---|---|---|
| S0202 | The `fact` nest's arguments 5…0, by stepping `x-1` in the engine until `x=0` | the engine |
| S0203 | The `fact 1, fact 0, fact ~1, …` stream, from the engine's `n - 1` | the engine |
| S0302 | `append`'s by-hand unwinding | `append([1,2],[3])` |
| S0303 | `r`'s walk lengths (0, 1, 2) and `rev`'s one move per element | `r [1,2,3]` and `reverse [1,2,3]` |
| S0403 | Each element's result | `map twice l` and `map listify l` |
| S0404 | The value on the wire (10, then 20) | `fourtimes 5` |
| S0501 | The doubling | `powerset [1,2]` and `powerset [1,2,3]` |
| S0502 | The call count and distinct sub-counts, from a port of `cc` | 4562 |
| S0503 | The rod states, from the engine's move list, checked never to put a larger disk on a smaller | the engine's move list |
| S0602 | The real adder's mantissas and exponents (`1.5 × 2^1 + 1.0 × 2^1 = 1.25 × 2^2`) | `3.0+2.0` |
| S0603 | The gauge's pass and fail for each type, by running `v = v` | the engine |

### Changes from the per-slide animations

| Scene | Change | Why |
|---|---|---|
| S0001 | After the callbacks, a small closing caption appears: *Now: functions · applied · defined · typed · values like any other*. | It matches the narration's last sentence. |
| S0101 | The infix rewrite shows `op + (e1, e2)` rather than `+ (e1, e2)`. Marker 3 sits between `e` and `e'`. The `append` pair is gathered from two loose `l1`, `l2` tokens. | `op +` is how Standard ML writes `+` applied to a pair, and the engine accepts it. |
| S0102 | A `{clash}` cue was added. The engine prints the clash location of an application in parentheses: `Type clash in: (not 3)`. | Part 1's engine style, unchanged. |
| S0102 | `len "abc"` docks on the same bar, relabelled `len : string -> int`, after the `len` plate lands. | |
| S0103 | The equality column is computed by running `v = v` in the engine for `1`, `"a"`, `(1, true)` and `not`. | |
| S0201 | The rewrite backspaces `plus` and types `val (x, y) = ` in front of `(4, 5)`, then the body `x+y` becomes `4+5`. The `local … pi …` declaration is shown as an exchange at the end; `fun abs` isn't shown. | `fun abs` is not narrated; space. |
| S0202 | The Droste nest is drawn as nested frames labelled `fact 5` to `fact 0`; the innermost is solid gold, *stops*. For `f(x) = f(x)`, nine same-size frames recede diagonally and fade. | |
| S0203 | `new_if`'s reply type, `bool * 'a * 'a -> 'a`, is shown; the outline gives none. The built-in `if` card is `if 0=0 then 1 else 0*fact(0-1)`, evaluated by the engine with the real `fact`, so `fact(~1)` is never called. | |
| S0301 | Branch labels sit below the branch ends, so the arriving `nil` and `[2,3]` tree stay clear of them. | |
| S0302 | The *by hand* lines and the examples fade out when the most general type assembles. The type sits mid-screen with its four threads up to the definition line. | |
| S0303 | Each `append(r t, [h])` is shown as its cells, the new element hovering, a ▲ cursor walking to the end, and a *steps to the end* counter. `rev` shows input and `y` rows with a *steps* counter. | |
| S0401 | `map` is defined silently in the scene's session, as ML's built-in `map` would be; `map` is only defined on screen in S0403. The dimmed code under the iris is a second copy of the listing. | |
| S0402 | The engine prints `times : int -> int -> int`; the outline writes `int -> (int -> int)`, the same type. The `twice` card is subtitled *x = 2 inside*. | ML prints no parentheses there. |
| S0403 | `tile()` mirrors every other copy, so the tiled card is left–right symmetric and the names are laid on top. A nearly transparent backing makes the tile exactly one cell wide. `twice` is defined silently. | |
| S0404 | The wire labels (`'c`, `'a`, `'b`) are cut from the engine's type for `compose`. | |
| S0405 | The plate's arrow runs from the tower to the value card. *Can't call itself* is `fn n => … ?(n-1)` with a red dashed reach that fades. The callback nest is six frames under a `fun fact` line. | |
| S0501 | The second doubling is of `powerset [2,3]`, with a caption. | That is what `powerset [1,2,3]` actually doubles. |
| S0502 | The call tree's first seven rings are drawn, with labels only on the first ring (`cc(99, 6 kinds)`, `cc(100, 5 kinds)`). Repeated sub-counts flash in shared colours under the blur. The count-up line also shows *calls made: 545,667 for 788 different sub-counts*. | The call count comes from a port of `cc`. |
| S0503 | The rods sit lower right, tagged *illustration*. The highlighted pair in the reply moves with each move. | |
| S0601 | The machine is one tall `append` box with three rows passing through it. The crates are counted from the computed lists. | |
| S0602 | The int adder is a column sum; the real adder shows mantissa and exponent, computed. Both are tagged *illustration*. The cover plate comes back down for `fun plus`, *nothing says which*. | |
| S0603 | Passing types file into a column right of the gauge. The pebble is CSS, not `bevelAlpha`. The rejection `member(twice, [twice])` is shown from the engine; the narration says it, and the outline's animation doesn't. | `bevelAlpha` stays in S0103. |
| S0701 | The tower uses value plates (`n = 5`, `l`, `m = 20`) among the function plates. It is centred-right, with the closing line on the left. | |

### Heavy effects as placed

| Effect | Scene | What it shows |
|---|---|---|
| `bevelAlpha` | S0103 | The function `not` as a polished pebble; the same pebble shape in miniature marks `bool -> bool` in the equality column |
| `lightTrail` | S0203 | `fact 1, fact 0, fact ~1, …` streaming downward forever, trails pointing back up |
| `irisWipe` | S0401 | A circle opening from the `x` in `(x, y)` until it frames `pairwith(x` |
| `tile` | S0403 | One function card repeated over every element of `[1,2,3,4,5]`, for `twice` and then for `listify` |
| `radialProgressiveBlur` | S0502 | The outer rings of `cc`'s call tree |

Each is used once, with its outline meaning. The S0603 pebble that catches on the gauge is a plain CSS gradient, not `bevelAlpha`, so the effect stays in one scene.

### Source or outline errors found

None beyond the outline's Appendix A. The engine agrees with every Part 2 reply in the outline, including the corrected `compose` type and the curried `map (fn x => [x]) [1,2,3]`.

One small inconsistency in the outline: its `times` reply is written `int -> (int -> int)`, but ML prints `int -> int -> int`. The engine's form is used.

### Pitfalls found

- **`tile()` copies.** `tile()` repeats the bounding box of the non-transparent pixels and mirrors every other copy. Use a symmetric source, and give it a nearly transparent full-cell backing so the copies line up with the cells. Growing a wrapper's width under `overflow: hidden` reveals the copies one by one without breaking HtmlInCanvas.
- **`lightTrail`.** It is faint at its defaults. Use intensity about 3, distance about 260 and decay about 0.96, with the direction pointing against the motion (90 for text moving down).
- **Stills.** Stills fall 16 frames after a cue, so a key moment between cues needs its own cue; `{clash}` was added in S0102.
- **Rendering under load.** A stills run started as `(… &)` inside a Bash call died with the call. Use a background task instead. With several projects rendering at once, a 7-scene run took about 5 minutes.

## Video notes, Part 2 (2026-12-10)

The final video is `part2/out/standard-issue-part2.mp4`, **15:28**, rendered at concurrency 3. The narration is 15:02, voiced by Clyde on eleven_v4: 11,581 characters at **12.84 characters a second**, a little faster than Part 1's assumed 12.3.

The sidecars are in `part2/out`: `chapters.txt`, `standard-issue-part2.srt` (299 cues) and `thumbnail.png`.

The deck is `part2/deck`:
- `index.html`, from the Logic Plus Control deck, retitled;
- `video.mp4`, a hard link to the render;
- `chapters.js`, `video.json` and `captions.vtt`;
- `thumb.jpg`.

| Start | Chapter |
|---|---|
| 0:00 | Refresher |
| 0:42 | Applying functions |
| 2:48 | Defining functions |
| 5:13 | Clauses and the most general type |
| 7:39 | Higher-order functions |
| 11:09 | Three worked problems |
| 13:05 | Polymorphism and overloading |
| 15:09 | Close |

- **STT check.** It checked 22 scenes and flagged 2, with lowest similarity 0.893.
  - S0001 and S0302 were flagged only for the intended "cons … cons" repetition.
  - The transcripts render "M L" as "ML" or "NL", and "hd"/"tl" as "HD"/"TL". The audio is right, so nothing was regenerated.
- **Post-voicing fixes.** Real durations left two fixed-length animations short of time:
  - S0503: the seven Hanoi moves now start 10 frames after the cue, 17 frames apart, so move 7 lands before the scene ends.
  - S0102: `len "abc"` docks 4 frames after its cue instead of 26, so the output `3` is out before the scene ends.

  Both scenes were restilled. The storyboard was regenerated as voiced.
- **MP4 check.** I checked frames from the MP4 itself: all three countdowns (S0203, S0303, S0404), each with only the question and the ring on screen; all 22 scene end frames; and one mid-effect frame for each of `bevelAlpha`, `lightTrail`, `irisWipe`, `tile` and `radialProgressiveBlur`. All are correct.
- **Pitfall.** Under load, `remotion still` for the thumbnail timed out connecting to Chrome. The Thumb composition hadn't changed, so the storyboard's `thumbnail.png` was reused for `out/thumbnail.png` and `deck/thumb.jpg`.

---

## Storyboard notes, Part 4 · A Structure Is an Environment (2026-12-10)

The storyboard is `part4/storyboard/index.html`. It has 20 scenes in 6 chapters, with 109 stills. The stills are frames of the video itself: one per narration cue, plus each scene's end state. The thumbnail is `part4/storyboard/thumbnail.png` (`scenes/thumb.tsx`): the series title card with the framed `S` and its signature, both computed.

| Measure | Time |
|---|---|
| Script-based estimate (`node tools/timing.mjs`) | 12:44 |
| Real estimate at eleven_v4's 12.3 characters a second (9,594 characters, plus the three 4 s countdowns, scene gaps and bumpers) | about 13:35 |

The outline budgets about 20 minutes. Every beat's points are present and nothing was cut, so the narration simply runs shorter. Like Parts 1 and 3, the outline's per-section times were generous.

The Remotion project is `part4/video/`, copied from `part1/video` (the series kit). Its node_modules is an APFS clone. No audio has been made.

### The engine: Part 1's, plus a modules layer

`src/sml.ts` is Part 1's engine, with additions only, each marked `MODULES`. No core-language reply changes.

**Syntax:**
- `structure S = …`, `structure S : SIG = …` and `and`-joined bindings;
- `struct … end`, structure paths, and `strexp : sigexp` ascription;
- `signature SIG = sig … end`, with `val`, `type` (with or without a definition), `datatype`, `exception` and `structure` specifications;
- `open`;
- `exception Crap = Barf`.

Qualified names (`S.x`, `S.T.len`, `'a T.List`, `E.Var` in patterns) resolve through nested structure environments, statically and at run time.

**Transparent signature matching (`Infer.match`):**
- Specifications are checked in order. Each type specification is first realised to the structure's own type, so later specifications' type names mean the structure's, which is the rule 4·S3.2 states.
- A `val` specification is checked "at least as general": the specification's type variables become rigid constants, the structure's scheme is instantiated fresh, and the two must unify. A failure reports `Signature mismatch: n / Looking for a: 'a list / I have found a: int list`.
- Type arity is checked, and so are datatype constructors and exception types.
- The result is a view holding only what the signature specifies. Constructors specified with `val` become plain variables in it, so `fun f(S.Nil) = …` gives `Not a constructor: S.Nil`.
- The run-time structure is cut to the same view.

**Printing:**
- `> structure S : sig … end` and `> signature SIG = sig … end`.
- A structure's own types print bare inside its signature and with their path outside it: `'a T.List`.
- A constraint through a qualified abbreviation keeps its name: `S.x : S.t` replies `3 : S.t`.

**Helpers for scenes:**
- `Session.rows(path)`: a framed structure's rows.
- `Session.specs(path)`: a structure's signature lines.
- `Session.raw(name)`: run-time values, used to draw the substitution tree.
- `sigNames(parseSig(…))`: sorts each name a signature uses into *pervasive*, *local* or *free*. S0403's legs and S0404's closed check use it.

**One core fix.** A constructor applied to a tuple printed with doubled parentheses: `Cons ((1,Nil))`. It now prints `Cons (1,Nil)`. Part 1 never showed such a value. Its 118-check test still passes, run against this engine.

**Tests.** `part4/check/engine-test4.ts`, run with `sh part4/check/run-engine-test4.sh`: **71 of 71 pass**, and the same script reruns Part 1's 118 against the Part 4 engine (**118 of 118**). They cover every phrase Part 4 shows and every accept/reject verdict that `check/modules` pins in OCaml:
- a01–a26: qualified names, `open`, matching, the two views, polymorphic matching and its rejection;
- exceptions and the `Crap = Barf` alias;
- the type constructor match, and the pause's (a) and (b) accepted, (c) and (d) rejected;
- the three datatype views: hidden `S.Nil`, constructors usable as values but not in patterns, the datatype specification;
- the source's swapped `Append` giving `[3,1,2]`;
- 8, 2 and `T.Barf`;
- `'a T.List -> int`, `SIGS`, and `g(f(y), z)`.

Every scene also asserts its own replies when it loads, so a scene refuses to render if a value changes.

### Parts 4–5 shared components: `src/modmotifs.tsx`

Part 5 can copy this file. It needs Part 4's `sml.ts` for `Session.rows`, `Session.specs` and matching.

| Component | What it does |
|---|---|
| `FramedStructure` | The binding tower, boxed. It is the series' `Tower` with its `frame` prop, unchanged. Type and exception rows are `TypePlate`s in the same slots. The name is engraved into the lintel on a cue. |
| `structRows`, `structPlates`, `frameLayout`, `rowId` | A structure's rows from the engine; plates for them; every plate's rectangle and the box and lintel. |
| `TypePlate`, `paintSpec` | A plate for non-value rows (`type t = int`, `exception Barf`), and colouring for specification lines. |
| `SigCard` | A signature as a card. Rows can sit at given y positions, so they line up with a frame's plates when the card docks. |
| `ArgBoxes` | A type constructor's argument boxes: `□ t`, `'a t`, `int t`. |
| `Leg` | A name's leg to its ground: it lands green, or dangles red. |
| `ExnToken` | An exception as a red disc, with a name on each face. |
| `Listing` | A code listing without the prompt. It can type in line by line, on per-line cues, with highlights. |

### Narration

The narration is written as data in `video/src/script/p1.mjs` (chapters 0–2) and `p2.mjs` (chapters 3–5). It has `{cue}` marks and a `<gap 4>` at each of the three pauses. Spoken forms follow Appendix B and are listed at the top of `script.mjs`: "M L", "alpha", "cons", "S dot x", "S dot T dot len", "alpha T dot List", "SIG prime", "SIG double prime", "MacQueen". Code is never read symbol by symbol.

- S0201's imagined binding is read once, in words. The phrase on screen is tagged *illustration · M L doesn't print this*.
- S0202 says "for each name specified with a type", not "for each `val x : τ`", so no Greek is spoken.

### Changes from the per-slide animations

| Scene | Change | Why |
|---|---|---|
| S0001 | `val x = 3 : int` is set at the left as the environment's example, on "after val x equals three". `type symbol` is an extra gold row across the gap between *parser* and *symbols*, not one of their rows; it stretches as the gap widens. | |
| S0002 | The algebra line is in STIX: `(ℤ, +, 0) : (+ : binary, 0 : constant)`. The cut narrows the `struct … end` box from its left edge to the `sig … end` box's width, so the colons stay in one column. The cut-off strip fades as a dashed ghost. | |
| S0003 | The tabs flip over vertically (rotateX). Each back keeps its phrase, small and dim, beside the type chip. The datatype's back lists `Nil : 'a List` and `Cons : 'a * 'a List -> 'a List`. | |
| S0101 | `type t = int`, `val x = 3` and the `fun f` line type in on the narration's words "t", "x" and "f"; each plate drops as its line completes. The lintel's **S** is engraved just after "structure binding". The top-level tower is empty (nothing has been bound at top level), with *no new plate* under it. | |
| S0102 | The unbound message is the engine's `Unbound value identifier: x`, not the outline's "Unbound variable x". It is the series' engine wording (Part 3 uses the same). The checkerboard gap is the empty tower's first plate slot. The chevron's walks: lintel, dot, row; for `S.f(S.x)`, lintel to `f`, back to the lintel, to `x`, faster. | |
| S0103 | The walls fold as a box net: the side and bottom walls become flaps lying outward, and the lintel flips over the top edge with its S kept upright. The `let … in … end` brackets are a teal enclosure with `let open S` at its head and `in f(x) end` at its foot. At "inside" the brackets dim, the frame closes and steps outside them. At top level, `open S;` then `f(x);` gives `6` after the plates land. | |
| S0201 | The value half slides into a framed structure, the type half into a signature card. The colon becomes a small hinge with lines to each. | |
| S0202 | The SIG card docks beside the frame, on its left, rather than over it. Each row's type then slides across into the plate's type, and the two fuse. | Text laid over text was illegible. |
| S0203 | The card docks beside the frame, as in S0202. | Same reason. |
| S0203 | `s`'s row turns pure #00ff00, including its text, then `colorKey`'s similarity ramps 0 → 0.55, so the whole row keys out. | Text left in its own colour would have survived the key. |
| S0203 | In the two views, each view's signature is printed above its frame. Dashed lines run up to the one original. | |
| S0204 | The chips and slots are pill shapes. The clear chip is white-edged and colourless. The cycling `'a list` slot shows the current instance's name under it. In the answer, the slot is blue (`int list`) when `[3,4]` lands; at its first change to `bool list` (green) the chip turns red, `true :: S.n;` is typed beside it, and the engine's rejection prints. | |
| S0205 | The token turns once at the alias. At "zero" it flies up from beside the frame showing `Barf`. At "one" a second flight leaves showing `Crap` and turns in the air to land showing `Barf`. | |
| S0301 | The specification is on a card beside the frame. `= int` is a flap off the card's right edge that swings back behind it; a blue sliver stays at the edge. The argument boxes are shown twice: empty `□ t`, then `'a t` with *arity 1*. | |
| S0302 | The tint runs in one band holding row 1 of both listings: the structure's `type 'a t = 'a * bool` (violet) and the signature's `type 'a t` (grey). Its end stop sweeps right, so the signature's row turns violet. `int t` then reads out as the engine's `int * bool`. A green line joins it to `S.x`'s `: int * bool`, and `ArgBoxes` shows `int t = int * bool`. | `linearGradientTint` replaces the colour of everything it covers, so the band is limited to that row. |
| S0303 | The rewrites type in letter by letter from the engine's types: (b) `bool * int`; (c) `int * int`, with `x is bool * int` beneath and its first column red. In (d), the argument boxes return: `S: 'a t` against `(d): t`. | |
| S0304 | The pattern template icon is a dashed ring with two dashed holes, the series' pattern look; it is a small SVG. The icons' states come from running each view: `S.Append(S.Cons(1,S.Nil),S.Nil)` to build, `fun f(S.Nil) = 0 \| f(_) = 1` to take apart. Each view is matched in its own session as `S`. | |
| S0401 | `S.y`'s value is also drawn large, `S.y = 8`, so the halftone reads; a plate's 27 px glyph is too small for dots. The dots are `halftoneLinearGradient` in solid teal masked to the glyph. Both stops sweep left to right with sizes 0 and 17, while the plain gold 8 fades in. T then lifts off, and `S.y;` still gives `8`. | |
| S0402 | `T.Barf` flies from `S`'s frame toward `S`'s signature card. `noiseDisplacement` ramps as it passes the frame's right edge. A clear copy of the token sits by `S.g(0) handle T.Barf => 0`. | |
| S0402 | `S.g(0)`'s reply is the engine's `uncaught exception Barf`. | SML prints the exception's name without the path. |
| S0403 | The ground is one `pattern` effect over a tile of `+  ::  int  ->`. The gap under `T.List` is a hole edged in red dashes, captioned *nothing under T*. Which legs land is computed by `sigNames`: `T.List` free; `->` and `int` pervasive. At "one unit" the card and ground fade and the frames move together. | |
| S0404 | The telescope is three nested tubes, `S`, `T` and `len`, under the scene. Beside it, `S.T.len;` gives `fn : 'a S.T.List -> int`. In the closure phase, the leg runs from `T.List` in `SIGS`'s last line around to `List` in the nested `SIGT`. | |
| S0404 | The substitution tree is the engine's result value, read through `Session.raw`. `g(x, z)` and `g(f(y), z)` are checked on load. | |
| S0404 | The arrow in `s : x → f(y)` is `→`. | `↦` is not certain in JetBrains Mono. |
| S0501 | The sleeve is drawn wider than the frame so the signature text fits: at least 700 px. The pocketed frame is at 0.86 scale. | |

### Heavy effects as placed

| Effect | Scene | Meaning |
|---|---|---|
| `checkerboard` | S0102 | The gap where the unbound `x` would be |
| `colorKey` | S0203 | Matching keys out what the signature doesn't mention (phase 1, and both views in phase 2: one meaning) |
| `linearGradientTint` | S0302 | The signature's `t` taking on the structure's definition |
| `halftoneLinearGradient` | S0401 | Dependence by construction fading once `S` is built |
| `noiseDisplacement` | S0402 | `T.Barf`'s name unreadable outside `T`'s sight |
| `pattern` | S0403 | The pervasives as the ground a closed signature stands on |

Mid-effect frames were rendered with `tools/frame.mjs` and checked, because cue stills miss them:
- S0401 f520 and f640;
- S0203 f236;
- S0302 f470;
- S0404 f300;
- S0205 f760.

### Source or outline errors found

None beyond the outline's Appendix A, whose corrections the engine reproduces (A.4.3: the source's `Append` gives `Cons (3,Cons (1,Cons (2,Nil)))`).

There is one wording difference from the outline: unbound names use the engine's `Unbound value identifier: x` throughout, not "Unbound variable x".

### Pitfalls found

- `linearGradientTint` replaces each covered pixel's colour, so it can't pick out one token. Keep its `Fx` to the band that should change colour.
- `colorKey` keeps anything that isn't key green, text included. Turn the whole element green before keying it out.
- A `TypePlate` placed in a `Tower` slot needs the Tower's own plate hidden by `style()`. `FramedStructure` does this.
- With the machine shared by other renders, the `npx remotion still … Board` call died silently. `node tools/frame.mjs OUT.jpg ID@fN …` rendered the same frames reliably.
- Plain inline `transform` strings need units: `translateY(${n}px)`. A missing `px` was silently ignored, and T never lifted until it was fixed.

## Video notes, Part 4 (2026-12-10)

**Files:**
- The video is `part4/out/standard-issue-part4.mp4`, 12:43 (12:42.9), 1920×1080 at 30 fps, with AAC stereo audio.
- Beside it in `part4/out/` are `chapters.txt`, `standard-issue-part4.srt` (234 cues) and `thumbnail.png`.
- `part4/deck/` holds the player page:
  - `index.html`, from Logic Plus Control's page, retitled;
  - `video.mp4`, a hard link to the MP4;
  - `thumb.jpg`;
  - `chapters.js`, `video.json` and `captions.vtt`.

**Narration:**
- eleven_v4 with the Clyde voice; 9,618 characters billed.
- Narration time is 12:21, including the three 4 s countdowns.
- The real rate is **13.2 characters a second** (9,594 spoken characters in 729 s), faster than the 12.3 the storyboard assumed.
- The video therefore runs 12:43, against the storyboard's 13:35 estimate.

**Chapters:**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 2:12 | Structures |
| 3:40 | Signatures and matching |
| 6:56 | Types in signatures |
| 9:15 | Dependence and substructures |
| 12:07 | Close |

**STT check:**
- 20 scenes checked, none flagged; the lowest similarity is 0.925.
- I also read the transcripts:
  - "MacQueen" comes back as "McQueen", which sounds the same;
  - `SIG′` is spoken "sig prime";
  - `S.x` and `T.List` are read as dotted names, as intended.
- No spoken-form fixes were needed.

**After voicing:**
- The storyboard was restilled with real timing (109 stills; index.html now shows the voiced timing), and every scene's end state was checked. No animation ends too early or too late, and none overlap, so no fixes were needed.
- From the MP4, these frames were extracted and checked:
  - all 20 scene end frames;
  - all 3 countdown frames, which show only the question and the ring;
  - mid-effect frames: the S0401 halftone, the S0402 `noiseDisplacement`, the S0203 key green, the S0102 checkerboard and the S0403 legs.

**Pitfalls:**
- The first render attempt failed with a 404 for `public/audio/S0404.mp3` from `localhost:3002`, while other projects were rendering at the same time. The retry succeeded.
- Since a shared port could in principle have served another project's identically named audio, the MP4's audio was checked against this project's own narration. I compared RMS envelopes of 6 s windows at five scenes (S0001, S0204, S0303, S0404, S0501). Each matched its own scene at 0.955–0.988, against at most 0.41 for any other scene.
- The bundled ffmpeg has no `s16le` muxer; write WAV instead.
- An orphaned headless Chrome from an earlier `remotion still` call in this project was stopped (only this project's own).

---

## Storyboard notes, Part 3 · Types of Your Own (2026-12-10)

The storyboard is `part3/storyboard/index.html`: 22 scenes in 9 chapters, with 124 stills, all reviewed. The stills are frames of the video itself, one per narration cue plus each scene's end state.

| Measure | Time |
|---|---|
| Script-based estimate (`node tools/timing.mjs`, 14.3 characters a second) | 15:46 with gaps and bumpers (narration 15:18) |
| Real estimate at eleven_v4's 12.3 characters a second (11,895 characters, plus the three 4 s countdowns, scene gaps and bumpers) | about 17:20 |

The outline asks for about 22 minutes, or about 19 with its own cut list (Appendix D.5). Nothing was cut, including eight queens and both stream beats; the narration simply came out shorter, as Part 1's did (16:40 against 20).

The Remotion project is `part3/video/`, copied from `part1/video`, the series kit. Its node_modules is an APFS clone. No audio has been made.

### Narration

The narration is written as data in `video/src/script/p1.mjs` (chapters 0–3) and `p2.mjs` (chapters 4–8), with `{cue}` marks and a `<gap 4>` at each of the three pauses (S0303, S0403, S0602).

- **Spoken forms** follow Appendix B and are listed at the top of `script.mjs`:

  | Written | Spoken |
  |---|---|
  | `'a` | "alpha" |
  | `->` in types | "to" |
  | `=>` in a handler | "arrow" |
  | `!x` | "the contents of x" |
  | `x := 3` | "x gets three" |
  | `abstype` | "abs type" |
  | `τ` | "tau" |
  | `e'` | "e prime" |

- **Shown rather than read:** the long code (the `abstype` colour mixing, `addqueen`, the stream `abstype`s) and most replies are on screen, not read out.
- **Three cues added** so key moments get a still:
  - `{unbound}` in S0303, for the probe that finds no `tp`;
  - `{like}` in S0404, for the clauses matching the carried value;
  - `{count}` in S0603, where the factorial's lockers start counting, in step with the spoken numbers.

### Values

Every reply, value and type on screen is computed at render time by Part 3's copy of the series engine, `video/src/sml.ts`. Scenes throw rather than draw a reply that changed; they use `must()` in `src/p3motifs.tsx`.

`check/engine-test.ts` checks every Part 3 phrase. Run it with `sh part3/check/run-engine-test.sh`; it passes 124 of 124. Values come from `../check/core.ml`, types from `../check/types.out` and the Definition.

**Engine additions.** Each is marked "Part 3 addition" in `sml.ts`, nothing restyled; Parts 4–5 may want them:
1. **`exception A and B of t`** now parses. It is parsed as a `local` with an empty head.
2. **A transparent type binding prints its equation:** `type intpair = int * int`, `type 'a pair = 'a * 'a`. Before, it printed `type intpair`.
3. **Parametric datatypes and abstypes print their parameters:** `type 'a tree`, `type 'a stream`. Before, they printed `type tree`. The shared `check/engine-test.ts` still expects `type tree` from Part 1's copy.
4. **A constructor with a tuple argument prints as the outline writes it:** `node(leaf "a",node(leaf "b",leaf "c"))`, not `node ((leaf "a",node ((…))))`. A bracketed argument such as `ref []` is no longer wrapped twice.
5. **An abstype's type doesn't admit equality outside its `with`.** Before, `green = black` answered `false`; now it is rejected (`Looking for a: ''a / I have found a: color`). Inside the `with` equality still works.

**Computed rather than drawn:**
- **S0101:** both spellings of `f`'s type, `intpair -> int` and `int * int -> int`, are checked by ascribing each to `f`.
- **S0201:** every subtree's leaf count is computed.
- **S0202:** the leaves' frontier is computed. So are both frontiers in the same-frontier illustration and their first difference.
- **S0301:** the hidden representations, `blend(0,5,10)` and `blend(5,4,4)`, come from the same declarations run as a plain `datatype`.
- **S0303:**
  - the tower's eight plates are the pattern bindings of `mix(2, yellow, 1, blue)`;
  - `tp = 3` is computed;
  - *Unbound value identifier: tp* is the engine's rejection of the `and` version.
- **S0304:** `member : ''a * ''a set -> bool` comes from a set `abstype` run in the engine.
- **S0401:** the type a nil-returning `head` would get, `'a list list -> 'a list`, is computed.
- **S0403:** the table's columns come from running `foo n` and `bar n` for each n.
- **S0404:** which clause takes `oddstring "abc"` is found by trying each clause alone.
- **S0501:**
  - the 4×4 search is the program's own: an instrumented copy logs every try, conflict and handled `Conflict`, and the board replays the log, 66 events;
  - `queens 8` and the count of 92 come from the same search, the count by raising `Conflict` after each solution.
- **S0603:** the `r` and `i` lockers replay a log of the `while` loop.
- **S0701:** the ten primes come from a primes stream run in the engine.
- **S0702:** "times computed" (1, 2 for the plain stream; 1, 1 for the memoised one) is read from a counter in the stream's function.
- **S0801:** the chips `color`, `exn` and `int ref` are engine types.

### Source or outline errors found

1. **Eight queens doesn't compile in Standard ML.** The source declares `exception conflict` after `fun conflict`. In SML, exception constructors and values share one namespace, so the exception rebinds `conflict`, and `conflict((i,j), place)` becomes a type error. The engine rejects it; the test confirms this. OCaml, which `check/core.ml` used, keeps exceptions apart, so the check passed. The video names the exception `Conflict`. This is the same kind of clash as Appendix A.4.6, which covers only Parts 4–5, and should be added to Appendix A.1.
2. **The memoised stream's `(f := fn () => res; res)`.** In the Definition's grammar, the right operand of an infix operator can't be a bare `fn`. The listing writes `(f := (fn () => res); res)`. Some compilers accept the original.
3. **`fun f(x:intpair) = …` replies `int * int -> int` in this engine.** The outline's reply is `intpair -> int`, which is how SML/NJ and the Edinburgh compiler print it. The scene draws its own reply line whose chip shows both spellings, as the animation asks, and each is checked.

### Changes from the per-slide animations

| Scene | Change | Why |
|---|---|---|
| S0001 | The tree is on screen from the start. The `1 +` badges light going down; the running sums replace them climbing back up. | |
| S0101 | The flipping chip is drawn by the scene, with the Exchange's reply hidden. Beside it, the caption *same type, different spelling* stacks both spellings. | |
| S0102 | Gates appear and light as each `con` line prints. A note under the enclosure reads *no `=`: it equals no earlier type*. The `bool` enclosure carries the caption *as if `datatype bool = true \| false`*. | |
| S0103 | Each `amount` clause's constructor is underlined as its gate lights. The equality half is a second phase that replaces the declarations and the enclosure. | No room for both. |
| S0201 | `contourLines` fills nested, rounded regions, one per subtree, masked to their alpha so the lines are denser in deeper rings. The ring outlines are drawn over them. The tree, `node(node(leaf, empty), leaf)`, is tagged *for example*. Nullary constructors are violet leaves. | |
| S0202 | The leaves fall as separate chips; the originals are hidden, so no edges stretch. The same-frontier trees are `node(leaf 1, node(leaf 2, leaf 3))` and `node(node(leaf 1, leaf 5), leaf 3)`, tagged *illustration*; they differ at the second leaf. | |
| S0301 | The `tear` acts on a separate *client's view* card (`green = - : color`, `black = - : color`) under the interface panel, not on the panel itself. It is horizontal, with the representation printed behind the seam. It opens at `{peek}`, shows `black` at `{black}`, and closes at the end of the scene. | A narrow vertical tear couldn't show a whole line of text. |
| S0302 | The client's `blend(r, b, y)` stops red at the glass, with the engine's message *Unbound constructor: blend*. The `=` greys out under the engine's three-line type clash. `mix(2, yellow, 1, blue) → - : color` gets an arrow from `mix`'s clauses through the glass. | |
| S0303 | The answer replaces the question card with the four `and` lines, then morphs them into `val`s. The probe is a dot running down the plates. | |
| S0304 | The three displays are cards: a clear dashed box labelled `intpair`; a `btree` parts diagram; a closed steel box whose buttons become the set's five operations. | |
| S0401 | The `head nil` card types itself inside the `shatter` canvas, then shatters (bricks) as `uncaught exception Head` prints. The opening question shows the two bad defaults. | |
| S0402, S0404, S0405 | A handler's bracket is an arch over its expression, so a rising flare meets it; its label reads `handle Head => 0`. Uncaught flares rise to a dashed *top level* line. | |
| S0403 | The table has four columns: *call*, *raised*, *caught by*, *result*. | |
| S0404 | The carried value is `oddstring "abc"` (*for example*), giving 2. The roster fades when the `Mine`/`Theirs` half begins. The `int -> 'a` caption sits beside `f`'s reply. | |
| S0405 | The handler's `Exc` is teal and the inner one amber. Three nested frames each mint an `Exc` in a fresh ink. A caption gives the wildcard's computed `0`. | |
| S0501 | The listing names the exception `Conflict`. Under the board, a status line names each step (*row 2, column 1: threatened*, *Conflict raised back*). The 8×8 board fills row by row, with the 92 beside it. | |
| S0601 | Four lockers stand for the heap; `x`'s key and `int ref` tag hang on #1. The three operators' types are listed with engine types. | |
| S0602 | The keys are compared first (`#1 vs #2`), then the contents. | |
| S0603 | A running table of `i` and `r` under the lockers. The illustration locker is typed `'a list ref`, and `noise` acts on a card reading `1 + hd(!r) = ?`. | |
| S0701 | Two coils: the `int stream` (0, 1) and the primes (ten cells, then `…`). | |
| S0702 | A *times computed* counter for each version. `exposure` flashes the memoised cell once. The closing panel lists `next` and `mkstream` with a dashed *inside: … ref* compartment. | |
| S0801 | The four callbacks are a mini enclosure, a mini interface panel, a flare and a locker. Their chips slide into one row. | |

### Heavy effects as placed

| Effect | Scene | What it shows |
|---|---|---|
| `contourLines` | S0201 | Recursion following the tree's nested shape |
| `tear` | S0301 | The peek behind the abstract type's interface |
| `shatter` | S0401 | `head nil` reaching the top level uncaught |
| `noise` | S0603 | What a polymorphic reference would garble (illustration) |
| `exposure` | S0702 | A stream cell computed once and fixed |

Each is used once, with the outline's meaning.

### Part 3's own pieces

`src/p3motifs.tsx` holds Part 3's own pieces: `Enclosure`, `Flare`, `Bracket`, `Locker`, `IPanel`, `Coil` and `Ink`, plus `runAll`, `valueOf`, `printed`, `tuples` and `must`. `motifs.tsx` is unchanged from Part 1.

### Pitfalls found

- **The engine's types:** see the five additions above. Without them, abstract types silently admitted equality, and parametric type names lost their parameters.
- **Gate labels positioned with `right:`** inside a zero-width absolute wrapper land off-screen; use `left` and `width` with `textAlign: right`.
- **Effects.** `contourLines` draws its own terrain, so shaping it needs `maskToSourceAlpha`. Give the source dark, translucent fills; white ones wash the tree out.
- **The thumbnail.** A component that uses `useS()` with an `at` of 0 is invisible at frame 0, so the thumbnail wraps its enclosure in `FrameCtx.Provider`. The thumbnail is rendered to `storyboard/thumbnail.png`.
- **Rendering was slow.** About 20 s a still while many renders shared the machine (load average over 100).

## Video notes, Part 3 (2026-12-10)

The video is `part3/out/standard-issue-part3.mp4`, 14:54 long, with narration of 14:27 (866.7 s). Clyde on eleven_v4 voiced 11,916 characters, which works out to **about 13.7 characters a second**, faster than the 12.3 the storyboard estimate assumed. The storyboard was restilled as voiced (`storyboard/index.html`, 124 stills).

The sidecars:
- `out/chapters.txt`;
- `out/standard-issue-part3.srt`, with 288 cues;
- `out/thumbnail.png`.

The deck page is `part3/deck/`: `index.html`, retitled from the Logic Plus Control deck, with `video.mp4` (a hard link), `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.

### Chapters

| Start | Chapter |
|---|---|
| 0:00 | Refresher |
| 0:40 | Naming types, declaring new ones |
| 2:56 | Recursive and parametric datatypes |
| 4:26 | Abstract types |
| 6:49 | Exceptions |
| 10:13 | Backtracking with exceptions |
| 11:24 | References |
| 13:15 | Streams |
| 14:32 | Close |

### STT check

All 22 scenes were checked against their transcripts and 3 were flagged:

| Scene | Similarity | What the transcript shows |
|---|---|---|
| S0301 | 0.947 | digits for spoken numbers, and a natural "and" |
| S0403 | 0.791 | digits for spoken numbers ("9,999") |
| S0701 | 0.931 | digits, and "make_stream" for "make stream" |

The narration itself was right in all three, so none needed regenerating.

### After voicing

- Every scene's end state was reviewed in the as-voiced storyboard, and nothing ends early, late or overlapping. No fixes were needed.
- The MP4 was checked at all three countdowns, which show only the question and the ring, and at every scene's end frame.
- Mid-effect frames checked: `contourLines`, `tear` (green's representation behind the seam), `shatter`, `noise`, `exposure`, and the 4×4 queens search part-way through.

### Pitfalls

- **zsh reads `$s:end` as the `:e` modifier.** Write `"${s}:end"` when building `when.mjs` arguments.
- **Under heavy load, `npx remotion still` failed once with only a Node banner.** Rerunning it worked.

---

## Appendix A: Corrections and machine checks

### A.1 Source errors, corrected silently on screen
1. **`"\""` echoed as `"""`.** A string containing one quote is printed back as `"\""`, not `"""`. On screen: `> "\"" : string`.
2. **`floor` typed as `real`.** `floor(3.2)` and `floor(~3.2)` are printed as `3 : real` and `~4 : real`. In Standard ML `floor : real -> int`, so the replies are `3 : int` and `~4 : int`.
3. **A reply printed with the prompt.** `let val x = 10 in x*x+2*x+1 end;` is answered `- 121 : int`, with the prompt sign instead of the reply sign. Also, `size;` and `not;` are shown without the reply sign. All are normalised.
4. **The type of `compose` is misprinted.** It is shown as `('a->'b * 'c->'a) -> ('c->'b)`, which, as written, parses as a different type. The correct type is `('a -> 'b) * ('c -> 'a) -> 'c -> 'b` (checked: OCaml infers the same shape).
5. **`map(fn x=>[x], l)` is ill-typed.** The `map` just defined is curried, `('a -> 'b) -> 'a list -> 'b list`, so it can't take a pair. On screen: `map (fn x => [x]) [1,2,3]`.
6. **`(fn nil => nil | hd::tl => tl)([])` replying `nil : int list`.** Nothing fixes the element type, and since 1997 the top-level result isn't generalised either (the value restriction). On screen the argument is `[4]`, giving `[] : int list`.
7. **The colour-mixing `abstype` does not compile.** `let val tp = parts+parts' and rp = (parts*r+parts'*r') div tp …`: bindings joined by `and` are simultaneous, so `tp` is unbound in `rp`, `bp` and `yp`. The video uses sequential `val`s, and turns the slip into pause beat 3·S3.3. With the fix, `green = blend(0,5,10)` and `black = blend(5,4,4)` (checked).
8. **`foo 20` and `bar 20` are printed as `1`.** `17 div 20` is `0`. On screen both are `0`, and this is pause beat 3·S4.3.
9. **The answer about `val [hd,tl] = l` talks about a different list** (`"Eat" :: "the" :: "walnut" :: nil`, where the question uses `["Lo","and","behold"]`). The video's answer uses the question's list.
10. **The perfect-number answer calls 1 perfect.** `isperfect n = (n < 2) orelse (addfactors(n div 2) = n)` returns `true` for 0 and 1, which aren't perfect. The video doesn't show `isperfect`. If it were used: `n > 1 andalso addfactors(n div 2) = n` (checked: 6, 28 and 496 are perfect, 12 is not).
11. **Spelling:** `"Rhinocerous "` → `"Rhinoceros "` (the joined-string example; its length isn't used).
12. **The Towers of Hanoi answer moves the tower to the wrong rod.** The problem moves the disks from A to C with B as the spare. The answer calls `transfer("A","B","C",n)`, which, by its own parameter order `(from, to, spare, n)`, moves them to B. On screen the call is `transfer("A","C","B",3)` (checked: 7 moves, ending `("A","C")`).
13. **The set exercise annotates `e: 'a` and then compares `e = h`.** That needs an equality type variable. Written with `'a`, it is rejected. The answer, which has no annotations, infers `''a set`, and that is what the video says.

### A.2 Dated points (the source predates the 1997 revision); the video shows today's Standard ML
1. **Overloaded `+` with no type information.** The source's compiler reports *Unresolvable overloaded identifier: +* for `fun plus(x,y) = x+y`. Standard ML '97 resolves it to `int` by default. The video says both in one sentence (2·S6.2).
2. **Run-time failure messages.** `Failure: Div`, `Failure: Head`, `Failure: match` → `uncaught exception Div`, `Head`, and **`Bind`** for a failed `val` pattern. (`Match` is for function and `fn` matches. The source uses "match" for both.)
3. **Exception syntax in two exercises and answers:** `exception exn: bool`, `raise exn with x`, `handle exn with true => …`, `exception conflict: ((int*int) list) list`. Today: `exception Exn of bool`, `raise Exn x`, `handle Exn true => …`. The main text already uses `of`. The video uses today's syntax throughout, and doesn't show those exercises verbatim.
4. **Polymorphic references.** The source's footnote says `τ` in `τ ref` must be a monotype "at present", pending a better rule. The 1997 revision adopted the **value restriction**, which the video describes in one beat (3·S6.3).
5. **Real equality.** `(3.0+2.0) = real(3+2)` was legal then. Since 1997, `real` doesn't admit equality. The line is replaced (1·S2.4).
6. **Replies.** The source's `> 5 : int` style (Edinburgh compiler, about 1988) is kept as the video's reply style, a simplification of what today's systems print (`val it = 5 : int`). `it` is still explained (1·S4.1).
7. **`Interrupt`**: the source writes the exception raised by Control-C as `interrupt`. Today it's `Interrupt`.

### A.3 Machine checks
- `check/core.ml` (run with OCaml 5.4: `ocaml core.ml`): **127 checks, 127 pass.** It translates every evaluating phrase shown in Parts 1–3: arithmetic with SML's flooring `div` and `mod`, strings, reals, tuple, list and record equality, every binding sequence (shadowing, `and`, `local`, `let`), every pattern match and match failure, `twice`, `fact`, `plus`, `is_nil`, `append`, `r`, `reverse`, `pairwith`, `times`, `map`, `listify`, `compose`/`fourtimes`, the `fn` examples, `powerset`, count change (4562, both the numbered-kinds and the list version), Hanoi (7 moves, in order), `member`, the datatype examples, `frontier`, the corrected `mix`, every exception example (including `foo 20 = 0` and the distinct inner `Exc`), n queens (`queens 4`, `queens 8`, 92 solutions), references and identity equality, the `while` factorial, and the natural and prime streams.
- `check/types.ml` → `check/types.out`: the OCaml toplevel's inferred types for `f`, `is_nil`, `append`, `reverse`, `pairwith`, `times`, `twice`, `map`, `listify`, `compose`, `id`, `member`, `head`, `head2`, the always-raising `f`, `'a tree`, `frontier` and `tree`. Each matches the SML type on screen, up to notation (`'a * 'b list -> ('a * 'b) list`, and so on). The exception is `member`, which OCaml types `'a * 'a list -> bool` because OCaml has no equality type variables. The SML type `''a * ''a list -> bool` follows from the Definition's rule that `=` requires an equality type.
- Not machine-checked, because they show no computed value: the type-error and parse-error messages (their wording is illustrative), `val white = - : color` and the other abstract-value replies, and `type`/`con` reply lines.

### A.4 Parts 4–5 (modules and I/O): corrections, dated points and checks

**A.4.1. Replies that can't be right.**
- **Book p. 72:** after `abstraction S : SIG`, the source shows `S.x(3)` replying `3 : int`, and `S.x(3) : S.t` failing with "Looking for: int / I have found: S.t". Under an abstraction `S.x : S.t -> S.t`, so `S.x(3)` is itself the type error: `3` is an `int`, not an `S.t` (checked, b02). The video shows the correct behaviour (5·S1.1).
- **Book p. 65:** with constructors specified as values, the reply prints `val Append = fn : 'a List * 'b List -> 'a List`. Both arguments must be `'a List`, as the signature says.
- **Book p. 76:** the reply for `TT` prints `val eq : t * t -> bool`, missing `= fn`.

**A.4.2. Typos in code.**
- **Book p. 59:** `structure S' : SIG' = S and S'' : SIG'' = s` should end `= S`, and the reply `"String" '' string` should read `: string`.
- **Book p. 73:** `S.empty_set` should be `Set.empty_set`.
- **Book p. 76:** "the result of the application F(S) will be the cut-down view of S" should say `I(S)`.

  The video uses the corrected forms silently.

**A.4.3. `Append`'s arguments are swapped.** The datatype example (pp. 64–65) defines `Append(x,Nil) = x | Append(x,Cons(h,t)) = Cons(h,Append(x,t))`, which puts the **second** list's elements first: `Append([1,2],[3])` gives `[3,1,2]` (checked, a20). Only its type matters there. The video uses the usual definition, `Append(Nil,y) = y | Append(Cons(h,t),y) = Cons(h,Append(t,y))`, silently.

**A.4.4. Exercise 3.2.3 lists no signatures.** It asks "Which signatures match the following structure?" but gives no candidates, and the answer names two. The pause beat (4·S3.3) supplies four candidates. Two are the answer's, and two are wrong (checked, a11–a14).

**A.4.5. Answer 3.2.4 answers a different question.** It says only `sig type t val f : t -> t end` "satisfies the signature closure rule". But all three signatures **match** `B` (checked, a25), and the other two are not closed only because they mention `A`. The video doesn't use this exercise. If used, say "all three match; only the third is closed".

**A.4.6. Answers that wouldn't compile.**
- **3.4.1 (sets functor):** `ORD` declares `eq` and `le`, but the functor calls `O.lt`. The video's `ORD` declares `lt` (checked, b14).
- **3.2.5 (stacks):** the signature has both `exception pop : unit` and `val pop : 'a stack -> 'a stack`. The structure has `exception pop` and `fun pop … raise pop`. In SML, exception constructors are value identifiers. The signature specifies `pop` twice, which is illegal, and inside `fun pop`, `raise pop` names the function, a type error. The same goes for `top`.
- **3.3.1 (complex):** the same clash. `exception divide` and `fun divide … raise divide`.

  The video's `COMPLEX` names the exception `Divide`.

  *Reasoned from the Definition of Standard ML (one value namespace for variables, constructors and exception constructors). Not machine-checked, because OCaml keeps exceptions in a separate namespace.*
- **`exception divide : unit`:** pre-standard syntax. In SML '97 it is `exception Divide`.

**A.4.7. Pre-1997 modules features.**
- **`abstraction`:** an early SML/NJ declaration, never part of the Definition. SML '97 has opaque ascription `:>`. **Decision (recommended):** show `structure S :> SIG`, saying once that Harper's ML wrote `abstraction`.
- **Structure sharing:** in SML '90 this meant identity of structures, "the same evaluation of the same struct expression or functor application". SML '97 replaced it with shorthand for sharing all the types the two structures have in common. The pause in 5·S3.5 has the same answer under both, because each `SymbolFun()` makes a new `symbol` datatype (checked, b15–b17, with OCaml's generative functors and `with type` standing for sharing).
- **Type sharing:** the source writes `sharing SymbolTable.Symbol.symbol = AbstSyntax.Symbol.symbol`. Both the 1990 and the 1997 Definitions require `sharing type …` for types. The video writes `sharing type`.
- **The footnote "avoid `abstype`, being phased out in favour of abstractions":** `abstype` is still in SML '97. 5·S1.3 says only that `:>` is the usual way.

**A.4.8. Input-output is pre-Basis.**
- `BasicIO` (`std_in`, `std_out`, `open_in`, `open_out`, `input`, `lookahead : instream -> string`, `end_of_stream`, `input_line`, `output`, `close_in`, `close_out`, `io_failure`) was replaced in SML '97 by the Basis Library's `TextIO`:
  - `stdIn`, `stdOut`;
  - `openIn`, `openOut`;
  - `inputN`, `lookahead : instream -> char option`;
  - `endOfStream`, `inputLine : instream -> string option`;
  - `output`, `closeIn`, `closeOut`, `print`;
  - exception `IO.Io`.
- `use` now takes one file name (`string -> unit`, in SML/NJ), not a list.
- The source's `val end_of_stream(s) = (lookahead(s) = "")` isn't legal ML. A function needs `fun`.
- Answer 4.0.1 uses `makestring` (now `Int.toString`) and `error` (not standard; use `raise Fail "Illegal move"`).
- **Decision (recommended):** show today's names, with the old ones in one caption (5·S4.1).

**A.4.9. Checks (OCaml translations).**
- 45 cases, all passing. They are in `check/modules/cases/*.ml`, run by `run.py`; destination `products/standard-issue/check/modules/`.
- How SML maps onto OCaml:

  | SML | OCaml |
  |---|---|
  | transparent `:` | `: SIG with type t = …` |
  | opaque `:>` | plain `:` |
  | datatype specifications | type definitions in signatures |
  | constructors-as-values | lowercase values |
  | sharing | `with type` constraints |
  | the zero-argument functor `SymbolFun()` | OCaml's generative functor `()` |

- What they confirm:
  - every value on screen: 3, 6, `3 : S.t`, 6 by `open`, 3/false, 8, 2, `T.Barf`, `S.f(1)` raising `Barf`, `[3,1,2]` for the source's `Append`, `g(f(y), z)`, 4+6i, −5+10i, 0.44+0.08i, `Divide`, true/false for `SS.eq` and `G(S).eq`, `{1,2,3,4,5}`, `{3}`, member false/true, the 7 Hanoi moves (Harper's `transfer`, transcribed), the 4×4 board;
  - every accepted match: SIG, the two views, polymorphic `S`, the type constructor, (a) and (b) of the pause, all three signatures for `B`, `SIGS`, `SUBST`, functors F/G/I, `Set`, `ParserFun` with sharing;
  - every rejection: unbound `x`, `S.s` after matching, `n = [3,4]`, (c) and (d) of the pause, hidden `S.Nil`, constructors-as-values in a pattern, the opaque `S.x(3)`, `Set.set`, `Rect.rect`, `Rect.eq` on a pair, `I(S).f`, `ParserFun` without sharing, and `Pieces` from two `SymbolFun()`s.
- Not machine-checked:
  - the exception/value namespace clash (A.4.6);
  - exact SML reply layout. The video's replies are SML '97's types, laid out uniformly.

**A.4.10. History, from the source's acknowledgements and bibliography.**
- Several examples follow Cardelli's *ML under UNIX* (1984), Milner's core-language definition, MacQueen's "Modules for Standard ML" (in Harper, MacQueen and Milner, *Standard ML*, Edinburgh report ECS-LFCS-86-2, 1986), and Abelson and Sussman (1985).
- MacQueen's dependence classification is credited to him.
- *The Definition of Standard ML* is Milner, Tofte and Harper (MIT Press, 1990). The revision is 1997.

## Appendix B: Pronunciation (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| ML, SML | em-ell, ess-em-ell | "M L", "Standard M L" |
| `'a`, `'b` | alpha, beta | "alpha", "beta" |
| `''a` | equality alpha | "equality alpha" |
| `::` | cons | "cons" |
| `~24` | minus twenty-four | "minus twenty-four" (narration); "tilde" when naming the symbol |
| `^` | caret | "caret" when naming it; otherwise "joined to" |
| `div`, `mod` | div, mod | "div", "mod" |
| `andalso`, `orelse` | and-also, or-else | "and also", "or else" |
| `fn x => [x]` | fn x to the list of x | "fn x, arrow, the list of x"; say `fn` as "fn" (eff-en) |
| `->` | to | "to" |
| `!x` | the contents of x | "the contents of x" |
| `x := 3` | x gets three | "x gets three" |
| `abstype` | abs-type | "abs type" |
| `#name` | select name | "the name selector" |
| `""` | the empty string | "the empty string" |
| Milner | MIL-ner | "Milner" |
| Wadsworth | WODZ-worth | "Wadsworth" |
| Cardelli | car-DELL-ee | "Cardelli" |
| MacQueen | mac-KWEEN | "MacQueen" |
| Sannella | sa-NELL-a | "Sannella" |
| Burstall | BUR-stall | "Burstall" |
| HOPE | hope | "Hope" |
| LCF | L-C-F | "L C F" |
| Edinburgh | ED-in-bruh | "Edinburgh" |
| `(* … *)` | — | not read |

### Parts 4–5 additions

| Written | Say |
|---|---|
| `struct … end`, `sig … end` | "struct", "sig" |
| `:>` | "opaque colon", or "sealed with" |
| `S.x`, `S.T.len` | "S dot x", "S dot T dot len" |
| `'a T.List` | "alpha T dot List" |
| `SIG'`, `SIG''` | "SIG prime", "SIG double prime" |
| `abstype` | "abs-type" |
| `SymbolFun()` | "Symbol Fun, applied to nothing" |
| `PARSER_PIECES` | "parser pieces" |
| `std_in`, `stdIn` | "standard in" |
| `inputN` | "input N" |
| MacQueen | mac-KWEEN |
| Harper | as spelt |
| functor | FUNK-ter |

## Appendix C: Build plan

- One Remotion project per part, `products/standard-issue/partN/video/`, from the house kit (copied with `cp -c -R node_modules`). Script in `src/script.mjs` with `{cue}` marks and `<gap 4>` at each pause. Scene IDs are S + 2-digit section + 2-digit beat, numbered within each part.
- A small **ML reply engine** in TypeScript, ported from `check/core.ml`'s definitions, so that every reply on screen comes from computed values, not typed-in strings. It covers lists, tuples, records, datatypes and exceptions as tagged values, plus a printer in the `> value : type` style. Types are taken from the outline, as checked in `check/types.out`.
- Renders and sidecars as for earlier videos: `tools/tts.mjs --final`, the STT check, render, `tools/meta.mjs`, then the deck page, the viewer catalog and VIDEO_INDEX.

### Parts 4–5

- A **framed-environment** component (rows of name ↦ value), with a signature variant (name : type), to show matching cutting rows away.
- A **functor-machine** component, with an intake and an outlet labelled by signatures.
- The parser's dependency diagram (four boxes, with `Symbol` inside two of them), plus the functor version and the application sequence.
- An OCaml-backed or precomputed table of every reply. All values are in `check/modules`. The videos print SML text, so the replies are written out, but each is pinned to a passing check.

## Appendix D: Decisions

1. **How many parts.** The core language is about 50 pages, with 30 exercises. Three parts of about 20 minutes each fit it without crowding: values and patterns (Part 1), functions and their types (Part 2), and new types, exceptions and state (Part 3). Fewer parts would mean dropping the patterns material or the exceptions. The modules and I/O material follows as further parts.
2. **Reply style.** The source's `- phrase;` / `> reply` format is kept, because it is the clearest on screen. Its content follows Standard ML '97 where they differ (A.2).
3. **Exercises.** Nine become pause beats. `powerset`, count change, Hanoi and eight queens become worked examples, with their answers' code, checked. `samefrontier` is told as an idea without code. Left out: the better count-change algorithm (its answer is a page of table-passing code), the ordered-set variant (it depends on module-style parameterisation), the two exception puzzles in pre-1990 syntax (their lesson is carried by 3·S4.5), and finite streams.
4. **`floor`, real equality and `"\""`** are shown as today's SML gives them, silently (A.1, A.2).
5. **Possible cut for Part 3 (to about 19 minutes):** drop 3·S5 (eight queens) and shorten 3·S7 to 3·S7.1.
6. **The colour-mixing slip and `foo 20`** become pause beats, so the correction teaches something.

### Parts 4–5

- **Titles.** Part 4: *A Structure Is an Environment*; Part 5: *Functors Do the Linking*.
- **Split.** Two parts of about 20 min. The I/O chapter (3 pages) is a short closing section of Part 5 (S4, ~2.4 min). Alternatives:
  - a short third part on I/O, which would be too thin;
  - folding I/O into a core-language part, if the last core-language part were short.
- **Dialect** (A.4.7, A.4.8). SML '97 forms on screen (`:>`, `sharing type`, `TextIO`), with one caption each for `abstraction` and the old I/O names (recommended). The alternative is the source's 1990 forms throughout, which no current compiler accepts.
- **Replies.** The series' `- ` / `> ` style, as in Parts 1–3; structure bindings reply `> structure S : sig … end`.
- **Corrections** (A.4.1 to A.4.6) silent (recommended).
- **Exercises not used as pauses:**
  - 3.2.1, `ORD` structures for `int` and `real * string`. Note that the source's answer uses `<`, a strict ordering, for `le`;
  - 3.2.4, closure;
  - 3.2.5, stacks;
  - 3.4.1 as an exercise (its fixed answer is shown in 5·S2.4);
  - 4.0.1 and 4.0.2 as exercises (their outputs are shown in 5·S4.2–S4.3).
- **Length.** If time is short, cut in this order:
  1. 4·S2.5, exceptions;
  2. 4·S4.1's classification vocabulary, keeping the example;
  3. 5·S1.3, abstype vs abstraction;
  4. 5·S4.3, the chess board.

## Appendix E: Coverage

| Source | Where |
|---|---|
| Ch. 1 highlights, history | 1·S0.1, 1·S0.2 |
| §2.1 interacting, three kinds of error, interrupt | 1·S1.1–1·S1.2 |
| §2.2 types and values; unit, bool, int, string, real | 1·S2.1–1·S2.4 |
| §2.2.6–2.2.8 tuples, lists, records; constructors principle | 1·S3.1–1·S3.5 |
| §2.3 bindings, hiding, `and`, environments, `;`, `local`, `let`; exercise 2.3.1 | 1·S4.1–1·S4.3 |
| §2.4 patterns, failure, lists, wildcard, records, `#`, nested, layered, linear; exercises 2.4.1, 2.4.2 | 1·S5.1–1·S5.5 |
| §2.5 application, function types, equality, `fun`, recursion, clauses, `append`, most general type, local functions, static scope, higher-order, currying, `map`, `compose`, `fn`, matches | 2·S1–2·S4 |
| exercises 2.5.1–2.5.10 | 2·S2.1 (2.5.1, 2.5.2), 2·S2.3 (2.5.3), 2·S3.2 (2.5.4), 2·S3.3 (2.5.5), 2·S5.1 (2.5.7), 2·S5.2 (2.5.8), 2·S5.3 (2.5.10); 2.5.6 perfect numbers and 2.5.9 left out |
| §2.6 polymorphism, overloading, type constraints, `''a` | 2·S6.1–2·S6.3 |
| §2.7 `type`, `datatype`, equality on datatypes, recursive and parametric types, `abstype`, three ways | 3·S1–3·S3 |
| exercises 2.7.1–2.7.3 | 3·S2.2 (idea), 3·S3.4 (2.7.2, as an example); 2.7.3 left out |
| §2.8 exceptions, handlers, values, re-raising, `exn`, wildcard, scope | 3·S4.1–3·S4.5 |
| exercises 2.8.1–2.8.3 | 3·S4.5 (2.8.1's lesson), 3·S5.1 (2.8.2, 2.8.3) |
| §2.9 references, equality, sequencing, `while` | 3·S6.1–3·S6.3 |
| exercises 2.9.1–2.9.3 | 3·S7.1 (2.9.1), 3·S7.2 (2.9.2); 2.9.3 left out |
| Bibliography | 1·S0.2 (names and dates only) |

### Chapters 3–4 and their answers (Parts 4–5)

| Source part | Beats |
|---|---|
| 3.1 Overview (environment structure, insulation vs sharing, signatures, functors, abstraction) | 4·S0.1–S0.2; 5·S2.1 |
| 3.2 structures, qualified names, `open` | 4·S1.1–S1.3 |
| 3.2 signatures, matching, views, `SIG'`/`SIG''` | 4·S2.1–S2.3 |
| 3.2 polymorphic matching, Ex. 3.2.2 | 4·S2.4 (pause 1) |
| 3.2 exceptions in structures | 4·S2.5 |
| 3.2 type specifications, type constructors, Ex. 3.2.3 | 4·S3.1–S3.3 (pause 2) |
| 3.2 signature closure rule, Ex. 3.2.4 | 4·S4.3 (exercise not used) |
| 3.2 datatypes in signatures, constructors as values, datatype specs | 4·S3.4 |
| 3.2 Ex. 3.2.5 stacks | not used (answer has errors, A.4.6) |
| 3.2 MacQueen's dependence, substructures, `SIGT`/`SIGS` | 4·S4.1–S4.4 |
| 3.2 Ex. 3.2.6 `EXP`/`SUBST` | 4·S4.4 (pause 3) |
| 3.3 abstractions, abstype vs abstraction | 5·S1.1–S1.3 |
| 3.3 Ex. 3.3.1 complex numbers | 5·S1.4 (pause 1) |
| 3.4 functors F, SS, TT, closure restriction, G, I | 5·S2.1–S2.3 (pause 2) |
| 3.4 Ex. 3.4.1 sets functor | 5·S2.4 |
| 3.5 parser signatures and structures | 5·S3.1–S3.2 |
| 3.5 functors as linking, `PARSER_PIECES`, sharing (structure and type), generativity, rebuilding | 5·S3.3–S3.5 (pause 3) |
| 4 streams, `BasicIO`, `input_line`, `use` | 5·S4.1 |
| Ex. 4.0.1 Hanoi with moves, Ex. 4.0.2 board | 5·S4.2–S4.3 |
| Bibliography, acknowledgements | A.4.10 |

