# ML in the Large *(working title)*
### Standard ML's modules in four videos: one example taken from a few declarations to a functor; a method for building systems from signatures and functors; what sharing and signature matching really mean; and a small ML interpreter grown in versions behind fixed signatures
*An outline for a four-part presentation of M. Tofte, "Four Lectures on Standard ML", LFCS report ECS-LFCS-89-73, Laboratory for Foundations of Computer Science, University of Edinburgh, March 1989 (53 pp.). The source is `material/PL-handouts/Tofte-Lectures.pdf`. Its text layer drops digits and ligatures and interleaves the two columns, so every page, code sample and figure was read from the page images.*

Four rendered videos with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final). The material falls into four parts, each about 19 minutes (Appendix D).
- **Each part is standalone.** A part assumes no other video, this series' other parts included. Parts 2–4 open with a refresher of about a minute that states what that part needs (structure, signature, functor; and in Part 4 sharing). No part says "last time", "in the previous video" or "next time".
- **It never points at its source.** The screen and the voiceover never say "the notes", "the lecture", "Lecture 2", "the report", "the handout", "the exercise", "Appendix A" or a section or page number. Tags like *[§2.6]* are production notes only. Exercises the video uses become plain questions or worked steps. Crediting people as history is fine: Mads Tofte, Robin Milner, Dave MacQueen, Rod Burstall and Butler Lampson, and Nick Rothwell for the interpreter's parser and evaluator.
- **It is honest about dates.** The source follows the 1989–90 Definition of Standard ML. Standard ML was revised in 1997, and the code on screen is written so that today's compilers accept it, with the same meaning (Appendix A.2). Where the 1997 revision changed an idea, not just a spelling, the video says so in one phrase. The one such case is `:>` for opaque constraints, in Part 1 S2.3 and Part 2 S2.2.
- **Corrections are made silently on screen and listed in Appendix A.** There are four source errors: a signature gives `t` the wrong type, a signature uses `fun` for `val`, a `depth` function lacks its `1 +`, and one of the four substitutions in the worked unification is wrong.
- **Every value and every type-checking claim on screen is checked.** No Standard ML system was available, and none was installed. The checks are in `check/` and run with `check/run.sh`, 88 in all, all passing (Appendix A.6). They are of four kinds:
  - the core examples, run as literal OCaml translations;
  - every "this is accepted" or "this is a type error" claim about modules, run as OCaml module snippets that check the error is the claimed one;
  - every sharing and matching claim, worked by a small model of names and decorations;
  - every Mini ML type and reply, from a Python model of the source's type checker.
- **Short gaps between scenes:** about 0.6 s, with no end holds. **Three pause-and-try beats per part**, each with the 4-second countdown ring: 12 in all.
- **One animation per slide, written under its beat, and no device twice**, within a part or across the four parts (69 slides: Part 1 16, Part 2 19, Part 3 17, Part 4 17). The rules:
  - Each animation shows the idea the narration is on: which component a signature keeps, which name a declaration claims, which type a unification fills, which wire a sharing equation follows. None is decoration, and each moves on the words that name it.
  - **Every value, reply, type and name on screen is the checked one** (Appendix A.6). Invented pictures are tagged *illustration*: the file-drawer cabinet (1·S0-1), the parser layer stack (2·S1-1), the toy hash by length (2·S1-2), the empty-bucket lookup (2·S2-1), the cell addresses `#1`, `#2` (3·S6-1), the substitution arrows (4·S3-3) and the 1989 report page (4·S4-2).
  - Restraint (`REMOTION_GUIDE.md` §11): at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows; nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements** (deliberate, the only repeats):
    - **the heap tree**, items at the nodes, `≤` on the edges (Part 1);
    - **the hash buckets**, a row of buckets each holding a short list of (symbol, value) pairs (Part 2, 2·S1-2 to 2·S3-2);
    - **the build board**, one block per structure declaration, wires for arguments (2·S6-1, 2·S6-2; called back in 4·S2-2);
    - **name chips**, hollow for a bound name, solid for an actual one, filled by a realisation (Part 3);
    - **the name supply**, a field of unclaimed dots that generative declarations claim (3·S2-1; called back in 3·S6-2);
    - **the `tc` and `eval` toggles** on the interpreter's wire (4·S0-2; called back in 4·S2-2 and 4·S2-3).
  - **Heavy effects, each used once in the series and for one meaning**, from this series' allotment (no other video in the handout batch uses them; ledger in `REMOTION_GUIDE.md` §11):
    - **Part 1:** `xyTranslate`, ML's I/O as one endless character stream (1·S0-1); `snowFall`, `initial` zeros settling into every node (1·S1-4); `shrinkwrap`, declarations packed into a structure (1·S2-1); `levels`, components outside the signature clipped to black (1·S2-3); `whiteNoise`, the one fault beat, `max` on an `int` (1·S3-2); `mirror`, `≤` reflected to `≥` for a largest-on-top heap (1·S3-4).
    - **Part 2:** `burlap`, the bottom-up program as a shopping list on a sack (2·S0-2); `fisheye`, starting in the middle layer (2·S1-1); `dropShadow`, the one function behind two views (2·S2-2); `magnify`, the two different `Sym` prefixes (2·S5-1); `curves`, code darkening as `open`s pile up (2·S7-2).
    - **Part 3:** `zigzag`, a sharing equation that doesn't hold (3·S1-2); `dotGrid`, the supply of fresh names (3·S2-1); `gridlines`, signature and structure decorations aligned for a realisation (3·S4-1); `tvSignalOff`, components forgotten by matching (3·S4-2); `shine`, sharing that survives a constraint (3·S5-1).
    - **Part 4:** `cornerPin`, a new implementation pinned into the old one's place (4·S4-1); `halftone`, a reported 1989 measurement (4·S4-2); `barrelDistortion`, the type environment as a lens (4·S5-1); `waves`, one scheme rolling out many types (4·S5-2); `radialProgressivePixelate`, the pieces not yet built (4·S6-1).
  - **Collisions replaced.** First choices that earlier outlines (or the parallel handout outlines) already used, and their replacements:
    - a language map with pins → the COBOL drawers and the stream;
    - pattern stencils sliding over the tree → the term read bracket by bracket;
    - a card flip from definitions to types → definitions evaporating;
    - a signature as a stencil → `levels` clipping;
    - two lamps casting two shadows, then two picture mats → two labels on one block;
    - two `Sym` boxes merging into one → blocked tokens admitted into `update`'s slots;
    - in-place re-spelling → types dropping into holes, and the interlinear gloss;
    - ripple rings per application → two cells with addresses;
    - a tally counter → the name supply called back;
    - a lasso → type variables sliding into the `∀` binder;
    - a newspaper clipping → a report page;
    - a functor as a machine with shaped intake and outlet (taken by *Standard Issue*) → a notch, a slot and a stand-in.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | Four videos: Part 1 ~19 min, Part 2 ~19 min, Part 3 ~20 min, Part 4 ~19 min, about 77 min in all. Appendix D gives the cut order for each. |
| **Assumed audience** | A programmer who knows one typed language (Pascal, C, Java) and has met recursion and a binary tree. No ML is assumed: Part 1 teaches the core language it uses, and every other part re-states what it needs. Parts 3 and 4 are for someone curious how a type checker sees modules and types; no type theory is assumed. |
| **Thesis** | Standard ML is two languages. The **core language** has values (functions among them), datatypes, type abbreviations and exceptions. The **modules language** has three things: **structures** (a package of declarations), **signatures** (a structure's type) and **functors** (functions from structures to structures). A signature can hide components without hiding what a type *is*. That one design choice is why a whole system can be written as signatures and functors and only then assembled. It is also why the compiler must keep track of **sharing**: whether two types or structures are the same. Sharing is decided by **names**: each `datatype` and each `struct … end` gets a fresh one, and a functor gets fresh ones every time it is applied. Behind fixed signatures, an implementation can be swapped without touching its users. A small ML interpreter shows this, growing from adding integers to polymorphic `let`. |
| **One-line answer** | Write the signatures first; let functors say what each part needs; let names decide what is the same. |

**Terminology (say each once, when it first appears in a part; Parts 2–4 re-introduce what they use):**
- **Core language; modules language; declaration; session; expression vs statement; reference.**
- **Type, value, type abbreviation, `datatype`, constructor; pattern, pattern matching; recursive function; `infix`.**
- **Exception, `raise`, `handle`; `let … in … end`; scope.**
- **Structure; long identifier; signature; specification; matching; signature constraint; coercive (cutting-down) matching.**
- **Functor; formal parameter; result signature; body; functor application; nullary functor; module (informal).**
- **Free identifier; substructure; sharing specification (structure sharing, type sharing); `include`; `open`; `use`; separate compilation.**
- **Signature expression vs signature; elaboration; principal signature.**
- **Name: structure name, type name; to share; generative; decoration; bound and free names.**
- **Instance, realisation; signature instantiation; matching = instantiation + forgetting components and polymorphism.**
- **Generative names of a functor; external sharing; sharing between argument and result; explicit result signature.**
- **Interpreter, type checker, evaluator; abstract syntax tree; Mini ML.**
- **Type variable; substitution; unification; type environment; type scheme `∀α₁…αₙ.τ`; instance of a scheme; closing a type; polymorphism.**
- **Applicative vs imperative representation of type variables.**

### Notation on screen
- **Standard ML** in mono. Following the source's typeset style, reserved words are upright and bold-weight, and identifiers are in the code colour. An interactive line is shown with the `-` prompt, and the system's reply sits beneath it in a second colour, as in `> val it = 7 : int`. Replies are shown only where the point is the reply.
- **Mini ML input** is shown as a string passed to `interpret`, with its reply string beneath: `interpret "1+2"` gives `"3 : int"`.
- **Trees** (heaps) are drawn as node-and-edge diagrams with the item at each node, beside their term `N(7, L 11, N(9, L 17, L 15))`.
- **Decorations** (Part 3) are subscripts on the code: `structure Stack`ₙ₁, `datatype stack`ₜ₁. Bound names are listed in parentheses after a signature's name, `StackSig`₍ₘ₁,ₛ₁,ₛ₂₎, and a functor's generative names after its `=`.
- **Types and substitutions** in math with mono type names: `'a1 ↦ int`, `∀'a1. 'a1 list`.
- **Never more than ~4 lines of prose** on screen besides a code panel or a diagram.

### Running examples (all from the source; every value computed)
- **Part 1, the heap.** `t = N(7, L 11, N(9, L 17, L 15))`.
  - `top t = 7`, `depth t = 3`, `isHeap t = true`.
  - `replace(10, t)` gives `(7, N(9, L 11, N(10, L 17, L 15)))`, and `t` is unchanged.
  - `replace(20, t1)` gives `(9, N(10, L 11, N(15, L 17, L 20)))`.
  - `initHeap 3 = N(0, N(0, L 0, L 0), N(0, L 0, L 0))`, and `initHeap 0` raises `InitHeap`.
  - Through the functor: `StringHeap.replace("abe", StringHeap.initHeap 1)` gives `(" ", L "abe")`, then `replace("man", t1)` gives `("abe", L "man")`.
- **Part 2, the symbol table.** Signatures `OTable`, `TTable` and `SymTblSig`; structure `SymTbl` and functor `SymTblFct`, applied to `FastIntMap`, `Data` and `Identifier`. Then `LexSig`, `ParseFct` with its sharing specification, and the build sequence.
- **Part 3, the stacks.** `Stack`, `StackUser1` and `StackUser2`; the signatures `StackSig`, `TranspSig`, `StackSigA`, `StackSigB` and `WrongSig`; `Tree` and `TreeSig`; `StackFct`, `StackFct'` and `MyPervasives`; and `SymDir`.
- **Part 4, Mini ML.** The `INTERPRETER` signature and the grammar, then four versions of the type checker.
  - `[ [], [[5]] ] : int list list list`.
  - `let x = [] in (4::x)::x end : int list list`.

### Pause beats (4 s countdown ring each)
**Part 1, *Heaps of Anything***
1. **S1.5, Replace again.** `t1 = N(9, L 11, N(10, L 17, L 15))`. What are `out2` and `t2` after `val (out2, t2) = replace(20, t1)`? *(`out2 = 9`, `t2 = N(10, L 11, N(15, L 17, L 20))`. The old top 9 comes out; 20 sinks right, past 10 and then 15.)*
2. **S2.3, What gets through?** After `structure Heap : HEAP = struct type item = int … end` with the short `HEAP`, which of these are accepted: `Heap.t`, `Heap.replace(7, Heap.initHeap 3)`, `Heap.N(7, Heap.L 1, Heap.L 2)`? *(Only the second. `t` and the constructors are cut away, but `item` is still `int`, so 7 is an item.)*
3. **S3.2, Why intmax?** Inside the `Heap` functor, why may `depth` not use `max`, as the integer version did? *(Inside the functor, `max` compares items with `Item.leq`, so it has type `item * item -> item`. But `depth` returns an `int`, and nothing says `item` is `int`. So it needs its own `intmax` on integers.)*

**Part 2, *Signatures First***

4. **S3.3, Real numbers out?** `structure MyTbl = SymTblFct(structure IntMap = FastIntMap structure Val = Data structure Sym = Identifier)`, where `Identifier.sym` is `string` and `Data.value` is `real`. Does `sqrt(MyTbl.lookup(t, "pi"))` type-check? *(Yes. `MyTbl`'s signature is the functor's result signature with the actual argument types put in: `lookup : table * Identifier.sym -> Data.value`, that is `table * string -> real`.)*
5. **S5.1, Why not?** In `ParseFct(structure SymTbl: SymTblSig structure Lex: LexSig)`, why is `SymTbl.update(table, Lex.getsym(), "declared")` a type error? *(`Lex.getsym()` has type `Lex.Sym.sym`, and `update` wants a `SymTbl.Sym.sym`. Nothing says the two `Sym`s are the same structure, and a functor must work for every argument that fits its parameters.)*
6. **S6.2, Spot the bug.** The build applies `SymFct()` once for the table and again, separately, for the lexer, then `ParseFct(structure SymTbl = TTable structure Lex = Lex)`. What goes wrong? *(Each application of `SymFct` makes a new structure with a new `sym` type. `TTable.Sym` and `Lex.Sym` are different, so the sharing `SymTbl.Sym = Lex.Sym` is not met and the compiler rejects the application.)*

**Part 3, *Same Name, Same Type***

7. **S1.2, Same type?** `StackUser2` binds `Stack2 = Stack` and then declares its own `datatype stack = ST of elt list ref`, written exactly like `Stack`'s. Is `Stack.stack = StackUser2.stack`? *(No. Every `datatype` declaration makes a new type, however it is spelt. But `StackUser1.Stack1 = StackUser2.Stack2` holds: both are `Stack`.)*
8. **S5.2, Which is valid?** `NewSym` matches `SymSig` with `sym` shared with `string`; the original `Sym` matches it with `datatype sym = SYM of string * int`. Which is valid: `"a" ^ NewSym.mksym "d"` or `"a" ^ Sym.mksym "d"`? *(Only the first. The constraint hides components, never sharing, so `NewSym.sym` is still `string`. `Sym.sym` is a datatype, not a string.)*
9. **S6.3, Three equations.** `StackFct'()` is applied twice, giving `Stack1'` and `Stack2'`. Which hold: `Stack1' = Stack2'`; `Stack1'.MyPer = Stack2'.MyPer`; `type Stack1'.stack = Stack2'.stack`? *(No, yes, yes. Each application gets a fresh structure name. But `MyPervasives` was declared outside the functor, so its name is external and is the same both times. And `stack` abbreviates `MyPer.num list ref` in both.)*

**Part 4, *A Small ML in ML***

10. **S2.3, What comes back?** In the bare system, the type checker knows only integer constants and `+`. What does `interpret "[1,2]"` reply? *(`"Typechecker not fully implemented (lists)"`. The type is worked out before the value, and the checker's exception is caught and turned into that message. With type checking switched off, `tc := false`, the reply is `"Evaluator not fully implemented"`.)*
11. **S3.2, The type of a list of lists.** What type does Mini ML give `[ [], [[5]] ]`? *(`int list list list`. The second element is an `int list list`, so the first, `[]`, must be one too.)*
12. **S5.2, The second x.** In `let x = [] in (4::x)::x end`, `x` has the scheme `∀'a1. 'a1 list`, and its last occurrence gets the fresh instance `'a3 list`. What does unification bind `'a3` to? *(`'a3 ↦ int list`. The element `4::x` is an `int list`, so the list it is consed onto must be an `int list list`. The whole expression is an `int list list`.)*

---

# PART 1 — Heaps of Anything (~19 min)
*Standard ML in one example: a heap from a few declarations, wrapped in a structure, described by a signature, and generalised by a functor. [§1, "ML at a Glance"]*

## P1 S0. Cold open (~1.2 min) *[§1 opening]*

**S0.1: Where ML sits**
- Draw a map of programming languages. COBOL and ML are far apart. COBOL's input and output work on particular devices, such as index-sequential files. ML has only **streams**, sequences of characters like UNIX streams. ML is far more concise, and far better at structuring data and algorithms.
- ML is closer to Pascal: both have data types and a type checker that checks programs before they run. Both follow Algol in giving variables local scope fixed by the program text.
- But they differ in how an algorithm is expressed. Pascal updates variables with `:=` and loops with `while`. In ML, **statements are replaced by expressions**: evaluating one produces a value. **Variables cannot be updated.** **References** are special values that can be, and they are rarely used. **Recursion** replaces loops. **Functions are values**, passed and returned like any other.
- Lisp is functional too, and treats programs as data more directly. ML's type discipline catches many mistakes that pass unnoticed in Lisp.
- Like Ada, ML has constructs for large programs. A **structure** is like an Ada **package**, a **signature** like a **package interface**, a **functor** like a **generic package**. But a functor can take whole structures as parameters, not just types.

*(On screen: the four comparisons, COBOL, Pascal, Lisp and Ada, one row each, with ML's position.)*

*Animation, slide 1·S0-1 · Where ML sits*
- On "COBOL", a cabinet of index-sequential file drawers (*illustration*) stands at the left. On "streams", ML's side shows one ribbon of characters that loops seamlessly under `xyTranslate` (its only use in the series): a stream, not a device.
- The ribbon stops on "Pascal". The comparison table then fills one row per language as it is named (COBOL, Pascal, Lisp, Ada), ML's cell last in each row. Ada's row ends with three pairs: *structure ≈ package*, *signature ≈ interface*, *functor ≈ generic package*.
- End: the four-row table, the still ribbon at the top.

**S0.2: One example, all the way**
- ML is two languages: the **core language** and the **modules language**. This video follows one example, a heap, through both. It starts as a few declarations, becomes a structure, is described by a signature, and ends as a functor that builds heaps of any kind of item.

*Animation, slide 1·S0-2 · One example, all the way*
- A small outline of the heap (the tree of S1.1) sits at the centre. On "a few declarations" a curly brace forms round it; on "a structure" the brace closes into a box; on "described by a signature" a dashed copy of the box's outline appears beside it; on "a functor" the box gains a notch in its left wall, where an item type will plug in.
- End: the four states in a row, the same heap outline in each.

## P1 S1. The core language, by heap (~7 min) *[§1.1–1.4]*

**S1.1: A session, and a heap**
- An ML session is a dialogue. You type a **program**, one or more **declarations** each ending in a semicolon, and the system either accepts them or reports an error.
- A **heap** is a binary tree of **items** in which every item is less than or equal to every item below it. The smallest item is always on top, and items are easy to insert and remove. Heaps began as "priority queues" for scheduling processes, where *p ≤ q* means *p runs no later than q*. They also give **heap sort**: insert the items one by one, then take them out one by one.

*(On screen: the tree 7; 11 and 9 below it; 17 and 15 below the 9.)*

*Animation, slide 1·S1-1 · A session, and a heap*
- A `-` prompt blinks once on "dialogue". On "binary tree of items" the heap draws node by node (7; 11 and 9; 17 and 15), and on "less than or equal" a faint `≤` appears on each edge.
- On "heap sort" the tree dims and its items lift off one at a time into a row beneath, smallest first: `7 9 11 15 17` (the sorted order; the intermediate trees are not drawn).
- End: the tree restored, the sorted row under it.

**S1.2: Types and values**
- Declarations, as typed in:
```sml
type item = int;
fun leq(p: item, q: item): bool = p <= q;
infix leq;
fun max(p, q) = if p leq q then q else p
and min(p, q) = if p leq q then p else q;
datatype tree = L of item
              | N of item * tree * tree;
val t = N(7, L 11, N(9, L 17, L 15));
fun top(L i) = i
  | top(N(i, _, _)) = i;
```
- `type item = int` makes `item` an **abbreviation** for `int`. `leq` is `<=` on items, and `infix leq` lets it be written between its arguments, as in `max` and `min`.
- A **datatype** declaration says every tree is either a leaf holding an item or a node holding an item and two trees. Datatypes are automatically **recursive**. `L` and `N` are **constructors**: `7` is an item, but `L 7`, *L applied to 7*, is a tree. The heap in the picture is bound to `t`.
- To define a function on trees, give its value for a leaf and for a node. `(L i)` and `(N(i, _, _))` are **patterns**. Applying `top` to `t` matches `t` against the patterns in turn until one fits. `top t` evaluates to `7`.

*Animation, slide 1·S1-2 · Types and values*
- The declarations type in at the prompt, one per narration phrase.
- On "every tree is either a leaf … or a node", a cursor reads the term `N(7, L 11, N(9, L 17, L 15))` left to right. As each constructor's parenthesised span closes, its part of the drawing lights: `L 11` lights the leaf 11, `N(9, L 17, L 15)` the right subtree, the outer `N` the whole tree.
- On "top t evaluates to 7", the root brightens and the reply `> val it = 7 : int` prints.

**S1.3: Recursive functions**
```sml
fun depth(L _) = 1
  | depth(N(i, l, r)) = 1 + max(depth l, depth r);

fun isHeap(L _): bool = true
  | isHeap(N(i, l, r)) =
      i leq top l andalso
      i leq top r andalso
      isHeap l andalso
      isHeap r;
```
- `depth` is **recursive**, defined in terms of itself: a leaf has depth 1, and any other tree has 1 plus the larger depth of its subtrees. `depth t` evaluates to `3`.
- `isHeap` returns `true` when its tree is a heap: `isHeap t` is `true`. For the same tree with 5 in place of 9, it is `false`.

*Animation, slide 1·S1-3 · Recursive functions*
- On "a leaf has depth 1", a small `1` sits by each leaf. On "1 plus the larger", the numbers climb their edges and combine: the 9 shows `2`, the root `3` (computed), and the reply prints.
- On "with 5 in place of 9", the 9 is replaced by 5; the edge 7–5 turns red with `7 ≤ 5` crossed, and the `isHeap` reply flips from `true` to `false`.

**S1.4: Exceptions and local declarations**
```sml
val initial = 0
exception InitHeap
fun initHeap n =
  if n < 1 then raise InitHeap
  else if n = 1 then L(initial)
  else let val t = initHeap(n - 1)
       in N(initial, t, t)
       end
```
- `initHeap n` builds a heap of depth `n`, which makes sense only for `n ≥ 1`. For smaller `n` it raises an **exception**. `raise e` stops the current evaluation. A `handle` expression can catch it; if nothing does, it reaches the top level and is reported as uncaught.
- `let dec in exp end`: evaluate `initHeap(n - 1)`, bind it to `t`, then evaluate the body. The **scope** of this `t` is just the body. It has nothing to do with the heap bound to `t` earlier.
- Computed: `initHeap 3` is `N(0, N(0, L 0, L 0), N(0, L 0, L 0))`, and `initHeap 0` raises `InitHeap`.

*Animation, slide 1·S1-4 · Exceptions and local declarations*
- On "initHeap 3", an empty depth-3 tree outline appears. Under `snowFall` (its only use in the series) zeros drift down and settle one per node, leaves first and then the inner nodes, as the recursion builds from the bottom: `N(0, N(0, L 0, L 0), N(0, L 0, L 0))`.
- On "scope", the inner `t` and the body get a dashed outline; the heap bound to `t` earlier stays in the corner, untouched.
- On "initHeap 0", no snow: the line `raise InitHeap` lights red, captioned *uncaught: reaches the top level*.

**S1.5: Replace the top**
```sml
fun replace(i, h) = (top h, insert(i, h))
and insert(i, L _) = L(i)
  | insert(i, N(_, l, r)) =
      if i leq min(top l, top r)
      then N(i, l, r)
      else if (top l) leq (top r) then
        N(top l, insert(i, l), r)
      else (* top r < min(i, top l) *)
        N(top r, l, insert(i, r));

val (out1, t1) = replace(10, t);
t;
val (out2, t2) = replace(20, t1)
```
- `replace(i, h)` returns the top of `h` and a heap with `i` put in place of the top. To keep it a heap: if `i` is no bigger than both subtrees' tops it stays on top; otherwise it swaps places with the smaller top and goes down that side. `and` joins two **mutually recursive** functions, and `(* … *)` is a comment.
- Typing an expression followed by a semicolon evaluates and prints it: `t;`.
- Computed: `replace(10, t)` gives `out1 = 7` and `t1 = N(9, L 11, N(10, L 17, L 15))`. And `t` is still `N(7, L 11, N(9, L 17, L 15))`. Nothing was replaced inside `t`: `replace` made a new value, which is now bound to `t1`.
- **Pause beat 1.** What are `out2` and `t2`? Then the answer: `9` and `N(10, L 11, N(15, L 17, L 20))`. 20 goes right because 10 < 11, then right again because 15 < 17.

*Animation, slide 1·S1-5 · Replace the top*
- On "replace(10, t)", the 7 lifts off the root to the left and becomes `out1`; the 10 enters the root.
- On "swaps places", a small `min = 9` tag appears under the 10; the 9 rises, the 10 sinks right; at the next level `10 ≤ min(17, 15)` holds and it stops. The new tree is labelled `t1`.
- On "t is still", the original tree fades in beside it, unchanged, labelled `t`.
- Countdown: only `t1` and the question; nothing moves. Answer: the 9 lifts off as `out2`; the 20 sinks right twice (tags `min = 10`, then `min = 15`), leaving `N(10, L 11, N(15, L 17, L 20))`.

**S1.6: Why going left is safe**
- When `insert` goes into the left subtree, the new node's item is `top l`. Is it really no bigger than everything in `r`? Yes: that branch is taken only when `top l ≤ top r`, and `top r` is the smallest item in `r`. And `top l` is no bigger than anything left in `l`, nor than `i`, which got here because it was bigger than `min(top l, top r)`.

*Animation, slide 1·S1-6 · Why going left is safe*
- A generic node (*illustration*: `i`, `l`, `r`) on the left branch. On "top r is the smallest item in r", a bracket labelled `≥ top r` closes round the whole of `r`; on "taken only when", the link `top l ≤ top r` lights; the chain `top l ≤ top r ≤ everything in r` reads left to right, one link per clause.

## P1 S2. Structures and signatures (~5 min) *[§1.5–1.7]*

**S2.1: A structure**
- The heap declarations belong together. A **structure** packages a sequence of declarations between `struct` and `end`:
```sml
structure Heap =
struct
  type item = int
  fun leq(p: item, q: item): bool = p <= q
  fun max(p, q) = ...
  and min(p, q) = ...
  datatype tree = L of item | N of item * tree * tree
  val t = ...
  fun top(L i) = ...
  fun depth(L _) = ...
  fun isHeap(L _): bool = ...
  val initial = 0
  exception InitHeap
  fun initHeap n = ...
  fun replace(i, h) = ...
  and insert(i, L _) = ...
end
val smallHeap = Heap.initHeap(1);
Heap.replace(20, smallHeap);
```
- Outside the structure, its parts are reached by **long identifiers**: `Heap.initHeap` (read "the initHeap in Heap", or "Heap dot initHeap"). In a large program, a long identifier tells the reader where to find the definition. Computed: `Heap.replace(20, smallHeap)` is `(0, L 20)`.

*Animation, slide 1·S2-1 · A structure*
- The heap declarations stand as one tall listing. On "packages", a clear film draws round them and shrinks tight under `shrinkwrap` (its only use in the series); the label *Heap* prints on the wrap.
- On "long identifiers", `Heap.initHeap` types; the dot pierces the wrap at the `initHeap` line and draws it out. The call `Heap.replace(20, smallHeap)` replies `(0, L 20)`.

**S2.2: A signature**
- A structure's "type" is a **signature**. It can **specify** a type without saying what the type is, and specify each value by its type without saying how it is defined:
```sml
signature HEAP =
sig
  type item
  val leq: item * item -> bool
  val max: item * item -> item
  val min: item * item -> item
  datatype tree = L of item | N of item * tree * tree
  val t: tree
  val top: tree -> item
  val depth: tree -> int
  val isHeap: tree -> bool
  val initial: item
  exception InitHeap
  val initHeap: int -> tree
  val replace: item * tree -> item * tree
  val insert: item * tree -> tree
end
```
- `Heap` **matches** `HEAP`. Every type specified has a corresponding type, every exception a corresponding exception, and every value a corresponding value of the specified type. *(Corrected silently: the source specifies `val t: item`; Appendix A.1.)*

*Animation, slide 1·S2-2 · A signature*
- The structure listing on the left. On "without saying how it is defined", each definition's right-hand side evaporates, line by line, leaving only the name and its type: `fun leq(...) = p <= q` thins to `val leq: item * item -> bool`. `type item = int` loses its `= int` last.
- What remains drifts right and sets as `signature HEAP`. On "matches", a tick appears by each specification, top to bottom.

**S2.3: Cutting down**
- That signature gives away details users shouldn't need. `t` is unnecessary, and with `initHeap` and `replace` available there is no reason to hand out the constructors `L` and `N`. Pruned:
```sml
signature HEAP =
sig
  type item
  val leq: item * item -> bool
  type tree
  val top: tree -> item
  exception InitHeap
  val initHeap: int -> tree
  val replace: item * tree -> item * tree
end
```
- In practice, **write the signature before the structure**: decide which types and operations are needed before thinking about algorithms. Then impose it with a **signature constraint**:
```sml
structure Heap: HEAP =
struct
  type item = int
  ...
end
```
- **Pause beat 2.** Which are accepted: `Heap.t`, `Heap.replace(7, Heap.initHeap 3)`, `Heap.N(7, Heap.L 1, Heap.L 2)`? Then the answer: only the second.
  - `Heap.t` is rejected: `t` is not in `HEAP`.
  - The constructors are rejected because `tree` is specified as a plain `type`.
  - But `HEAP` does not say `item` is `int`, and the system still knows that it is, which is why 7 is accepted as an item.
- So a signature constraint can **hide components** but does **not hide the identity of types**. The one exception is that specifying a datatype as a `type` hides its constructors. *(Today's Standard ML adds `:>`, an opaque constraint that hides type identities as well. The constraint here is the transparent `:`.)*

*Animation, slide 1·S2-3 · Cutting down*
- The full `HEAP` beside the structure. On "pruned", the components the short `HEAP` drops (`t`, `max`, `min`, the constructors, `depth`, `isHeap`, `initial`, `insert`) are pulled down under `levels` (its only use in the series) until they clip to black; seven lines stay lit.
- `item` stays lit, with a faint `= int` still legible beside it.
- Countdown: only the three expressions; nothing moves. Answer: ✗, ✓, ✗ appear beside them, and the faint `= int` brightens on "7 is accepted as an item".

## P1 S3. Functors (~5 min) *[§1.8–1.9]*

**S3.1: What the heap really needs**
- Almost everything above works for heaps of any kind of item. All it needs is some type `item`, a binary function `leq` on items, and an `initial` item:
```sml
signature ITEM =
sig
  type item
  val leq: item * item -> bool
  val initial: item
end
```
- What we want is a structure **parameterised** on any structure `Item` matching `ITEM`. In ML, a parameterised structure is a **functor**:
```sml
functor Heap(Item: ITEM): HEAP =
struct
  type item = Item.item
  fun leq(p: item, q: item): bool = Item.leq(p, q)
  fun intmax(i: int, j) = if i <= j then j else i
  infix leq
  fun max(p, q) = if p leq q then q else p
  and min(p, q) = if p leq q then p else q
  datatype tree = L of item | N of item * tree * tree
  fun top(L i) = i
    | top(N(i, _, _)) = i
  fun depth(L _) = 1
    | depth(N(i, l, r)) = 1 + intmax(depth l, depth r)
  fun isHeap(L _): bool = true
    | isHeap(N(i, l, r)) = i leq top l andalso i leq top r
                           andalso isHeap l andalso isHeap r
  exception InitHeap
  fun initHeap n =
    if n < 1 then raise InitHeap
    else if n = 1 then L(Item.initial)
    else let val t = initHeap(n - 1) in N(Item.initial, t, t) end
  fun replace(i, h) = (top h, insert(i, h))
  and insert(i, L _) = L(i)
    | insert(i, N(_, l, r)) =
        if i leq min(top l, top r) then N(i, l, r)
        else if (top l) leq (top r) then N(top l, insert(i, l), r)
        else N(top r, l, insert(i, r))
end
```
*(On screen: the changed lines highlighted against the structure version: `Item.item`, `Item.leq(p, q)`, `intmax`, and the two `Item.initial`s.)*
- `Item` is the **formal parameter**, `HEAP` the **result signature**, and everything after `=` the **body**. `item` and `leq` are declared in the body because the result signature specifies them, so they must be provided.

*Animation, slide 1·S3-1 · What the heap really needs*
- On "parameterised", the integer `Heap` structure morphs into the functor. Only the changed tokens move, each highlighting amber as it rewrites: `int` becomes `Item.item`, `p <= q` becomes `Item.leq(p, q)`, `max` in `depth` becomes `intmax`, and both `initial`s become `Item.initial`. The unchanged lines stay still.
- On "formal parameter", `Item: ITEM` lights; on "result signature", `HEAP`; on "body", a bracket spans everything after `=`.

**S3.2: Why intmax**
- **Pause beat 3.** Why may `depth` not use `max` here? Then the answer: inside the functor, `max` compares items with `Item.leq`, so it has type `item * item -> item`. `depth` returns an `int`, and nothing says `item` is `int`. The type checker refuses it. Checked: with `max`, the functor is a type error; with `intmax`, it is accepted. Tofte reports making exactly this mistake when he first wrote the functor.

*Animation, slide 1·S3-2 · Why intmax*
- Countdown: the question and the `depth` lines written with `max`; nothing moves.
- Answer: on "refuses", `max(depth l, depth r)` bursts with `whiteNoise` static (its only use in the series; the part's one fault beat), and the clash *item vs int* prints under it. On "with intmax", `intmax` replaces `max` and the static clears.

**S3.3: Applying a functor**
- Apply `Heap` to different argument structures to get heaps of different items. Only structures that match `ITEM` are accepted, and the compiler checks.
```sml
structure StringItem =
struct
  type item = string
  fun leq(i: item, j) = ord(String.sub(i, 0)) <= ord(String.sub(j, 0))
  val initial = " "
end

structure StringHeap = Heap(StringItem)

val (out1, t1) = StringHeap.replace("abe", StringHeap.initHeap(1));
val (out2, t2) = StringHeap.replace("man", t1);
```
- Strings are compared by their first character's code. Computed: `out1 = " "`, `t1 = L "abe"`; `out2 = "abe"`, `t2 = L "man"`.
- *(The source's `ord(i)` took a string in 1990's ML. Today `ord` takes a character, so the first character is taken with `String.sub(i, 0)`; Appendix A.2.)*

*Animation, slide 1·S3-3 · Applying a functor*
- On "apply", `StringItem` slides into the notch of the functor; on "different items", every `item` in the body re-sets as `string`, top to bottom, then reverts.
- The two `replace` calls run on small leaf drawings: `L " "` becomes `L "abe"`, then `L "man"`, with `out1 = " "` and `out2 = "abe"` printed beside. On "first character", each string's first character shows its code in small type (32, 97, 109).

**S3.4: More heaps from the same functor**
- An integer heap: declare `IntItem` with the original `int` declarations, then `structure IntHeap = Heap(IntItem)`.
- A heap whose top is always the **largest** item: give it a `leq` that is really `>=`. Computed: in a depth-2 heap of zeros, replacing with 3 and then 9 leaves 9 on top.
- Even **heaps of heaps**: an `ITEM` whose items are integer heaps, ordered by comparing their tops with `IntHeap.top`.

*Animation, slide 1·S3-4 · More heaps from the same functor*
- `IntHeap = Heap(IntItem)` sets in one line. On "largest", the depth-2 heap of zeros takes 3, then 9 (computed: 9 on top), and under `mirror` (its only use in the series) its edge signs reflect from `≤` to `≥`.
- On "heaps of heaps", each node of a small tree opens to hold a tiny integer heap, compared by their tops.

## P1 S4. Close (~0.8 min) *[§1.10]*

**S4.1: Two languages**
- ML is a **core language**, with values (functions are values), data types, type abbreviations and exceptions, and a **modules language**, with structures, signatures and functors.
- ML has no construct called a module. ML programmers say "module" to mean a structure or a functor.
- Recap on screen, in one line each: the heap's declarations; the structure `Heap`; its signature `HEAP`, cut down; the functor `Heap(Item: ITEM)`; and three heaps from one functor.

*Animation, slide 1·S4-1 · Two languages*
- Callback to S0.2: its four heap states return as a strip and gain a fifth, three heaps from one functor. Each caption types in as it is said. On "two languages", *core* underlines the first frame and *modules* the other four.

---

# PART 2 — Signatures First (~19 min)
*A method for writing a whole system with signatures and functors, illustrated by a parser's symbol table. [§2, "Programming with ML Modules"]*

## P2 S0. Cold open (~1.8 min) *[§2.1]*

**S0.1: In one minute**
- The refresher this part needs. ML's modules language has three constructs:
  - a **structure**, a package of declarations: types, datatypes, values, exceptions, even other structures;
  - a **signature**, which specifies types and gives the types of values and exceptions;
  - a **functor**, a function from structures to structures.
- Functors cannot take functors as arguments or return them. The aim is to show that even this simple notion of functor is a powerful extension of the core language: a whole system can be written using only signatures and functors, and then built by applying functors.

*(On screen: one six-line example of each, taken from the symbol table below.)*

*Animation, slide 2·S0-1 · In one minute*
- Three hinged panels unfold left to right, a triptych, on "structure", "signature" and "functor", each holding six lines of the symbol table. On "cannot take functors", an arrow from one functor panel into another functor's parameter list is drawn and struck out.

**S0.2: The shopping list**
- An interactive language tempts you to work strictly bottom-up: declare one value or type after another, each in terms of the ones before. A program written that way ends up like a long shopping list, with items in the order they came to mind.
- Large programs need dividing into fairly independent units that can be written, read, compiled and changed in relative isolation.
- **One approach:** language-independent tools that organise program collections, usually by making programmers document them in set ways. The problem is keeping the documentation consistent with the programs.
- **The other** (Ada, ML) is to put modules into the language. Many operations in programming in the large mirror programming in the small. It is a type error in the small to add `true` and 7, and it should be a type error in the large to combine a module assuming `M1` provides `f` with an `M1` that has no `f`, or an `f` of the wrong type.

*Animation, slide 2·S0-2 · The shopping list*
- On "shopping list", a list handwritten on a market sack under `burlap` (its only use in the series): the symbol table's declarations in the order they came to mind (*illustration*).
- On "fairly independent units", the items lift off the sack and regroup into three labelled bundles.
- On "type error in the large", two lines side by side: `true + 7` ✗ and a module asking `M1` for an `f` that isn't there ✗.

**S0.3: Why ML's modules are a separate layer**
- This suggests one language for both small and large programs. **Pebble**, by Burstall and Lampson, does that: records can contain types, so a module is itself a value that can be passed to a function.
- ML's type checker is built on a strict separation of compile time and run time, so operations on types must stay more restricted than operations on values. The result is a **stratified** language: the modules language contains core phrases, but not the other way round.
- Words: "module" just means a relatively independent program unit. Other languages say packages, clusters or modules; ML says **structure**. The type of a module has been called a package description or an interface; ML says **signature**. Ada has generic packages; ML has **functors**.

*Animation, slide 2·S0-3 · Why ML's modules are a separate layer*
- A cross-section of two strata: core below, modules above. On "Pebble", the boundary dissolves and the layers mix; on "stratified", it re-forms.
- A core phrase (`fun lookup …`) rises into the modules layer and settles; a structure that tries to sink into the core layer stops at the boundary.
- On "words", three pairs set along the top: *package / structure*, *interface / signature*, *generic package / functor*.

## P2 S1. Sketch with signatures (~3 min) *[§2.1 end, §2.2]*

**S1.1: Start in the middle**
- Suppose we are writing a parser. Rather than start at the top, start at an intermediate level: a **symbol table**, which stores and retrieves information about symbols. In ML you sketch a structure by writing its signature:
```sml
signature OTable =
sig
  type table
  exception Lookup
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end
```
- It is **opaque**, in the sense that it reveals few implementation details. We don't know yet what symbols will be or what values will be stored with them, so we imagine structures `Sym` and `Val` declaring types `sym` and `value`. `Sym.sym` is a **long type constructor**. `Sym` and `Val` are **free** in `OTable`.

*Animation, slide 2·S1-1 · Start in the middle*
- A three-layer stack (*illustration*): *parser* over *symbol table* over *symbols and values*. On "intermediate level", `fisheye` (its only use in the series) bulges the middle layer, and `OTable` writes inside it.
- On "we imagine structures", dashed ghost boxes `Sym` and `Val` appear outside the stack, joined by dashed lines to the names in `OTable`: free.

**S1.2: Choosing an implementation**
- An association list of (symbol, value) pairs would do, but the table will be used heavily.
- An array is no good: arrays map integers, not symbols, to values. (The language definition of the time didn't even include arrays, though most implementations provided them.)
- So use a **hash table**. Require `Sym` to provide a hash function from symbols to integers, and assume a structure `IntMap` that maps integers to values. Different symbols can hash to the same integer, so the map takes each integer to a list of (symbol, value) pairs:
```sml
signature TTable =
sig
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end
```
*(On screen: a row of buckets indexed by hash values, each holding a short list of pairs.)*

*Animation, slide 2·S1-2 · Choosing an implementation*
- Recurring element: the hash buckets. A symbol card `"pi"` tries three containers. In an association list, a pointer walks a long chain pair by pair. In an array indexed `0 … n`, the card won't fit an integer slot and bounces off. In a row of buckets, it is hashed (`"pi"` ↦ 2, the check's toy hash, the length; labelled *toy hash*) and drops into bucket 2.
- End: the row of buckets, each holding a short list of pairs.

## P2 S2. A structure, and different views of it (~3 min) *[§2.3]*

**S2.1: The symbol table**
```sml
structure SymTbl =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup

  fun find(sym, []) = raise Lookup
    | find(sym, (sym', v)::rest) =
        if sym = sym' then v else find(sym, rest)

  fun lookup(TBL map, s) =
    let val n = Sym.hash(s)
        val l = IntMap.apply(map, n)
    in find(s, l)
    end handle IntMap.NotFound => raise Lookup
  ...
end
```
- `lookup` hashes the symbol, fetches that bucket, and searches it. A missing bucket raises `IntMap.NotFound`, which is turned into this table's own `Lookup`.

*Animation, slide 2·S2-1 · The symbol table*
- `lookup(t, "pi")` traced on the buckets: hash 2, bucket 2 highlights, `find` steps along the pairs and lifts out the value.
- On "missing bucket", a lookup for a symbol whose bucket is empty (*illustration*) produces an `IntMap.NotFound` token; as it crosses the structure's border, its label flips to `Lookup`.

**S2.2: One structure, several views**
- A **signature constraint** on the binding hides everything the signature doesn't mention:
```sml
structure SymTbl : OTable =
struct
  ...
end
```
  Here that hides the constructor `TBL` and the function `find`, plus any extra values, exceptions and types the `...` declares. Checked: `find` is no longer visible.
- Often no single signature is best, because different parts of a program should see different amounts of detail. The parser should use the opaque view. A structure that prints the table, for testing, needs to know more.
- ML's designers decided it is vital to admit **different views of the same structure**. One way is to bind it more than once, with different constraints:
```sml
structure SymTbl : TTable =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  fun find ...
  fun lookup ...
  ...
end

structure SmallTbl : OTable = SymTbl
```
- Evaluating `struct … end` yields one environment. Dynamically there is just one `lookup` function, shared by `SymTbl` and `SmallTbl`. Statically there are two views, and since it is the same function, `SymTbl.lookup` and `SmallTbl.lookup` must have the same type. So the types `SymTbl.table` and `SmallTbl.table` are **shared**. *(This constraint is the transparent kind. Today's `:>` would make `SmallTbl.table` a new abstract type; Appendix A.2.)*

*Animation, slide 2·S2-2 · One structure, several views*
- On "hides", the constrained listing greys `TBL` and `find`; the caption *find: not visible* (checked) sets.
- On "bind it more than once", one structure block, with two labels hung on it: `SymTbl : TTable` (its row shows `TBL`) and `SmallTbl : OTable` (no `TBL` row).
- On "just one lookup function", both labels' `lookup` rows draw dotted lines to a single function box, which lifts off the page under `dropShadow` (its only use in the series): one function, two views. On "shared", `SymTbl.table = SmallTbl.table` sets between the labels.

## P2 S3. Functors close the gaps (~3.5 min) *[§2.4]*

**S3.1: Free identifiers**
- Neither `OTable` nor `SymTbl` makes sense on its own: both mention structures declared nowhere, `Sym`, `Val` and `IntMap`. Neither can be compiled in the initial top-level environment. We need to **abstract them over their free identifiers**, and that abstraction is a **functor**:
```sml
functor SymTblFct(
    structure IntMap: IntMapSig
    structure Val: ValSig
    structure Sym: SymSig):
  sig
    type table
    exception Lookup
    val lookup: table * Sym.sym -> Val.value
    val update: table * Sym.sym * Val.value -> table
  end =
struct
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  exception Lookup
  fun find ...
  fun lookup ...
  ...
end
```
- Now `Sym`, `Val` and `IntMap` in the result signature and body are bound as formal parameters. It remains to declare the three parameter signatures, which needs no structures at all. Writing them is healthy: it makes you sum up what a symbol table needs to know about symbols, values and integer maps.

*Animation, slide 2·S3-1 · Free identifiers*
- `OTable` and `SymTbl` side by side; `Sym`, `Val` and `IntMap` are underlined with red dashes wherever they occur.
- On "that abstraction is a functor", the header writes above the body. As each parameter line appears, its identifier's underlines turn solid green throughout.

**S3.2: What the table needs (a worked answer)**
```sml
signature IntMapSig =
sig
  type 'a map
  exception NotFound
  val empty: 'a map
  val apply: 'a map * int -> 'a
  val update: 'a map * int * 'a -> 'a map
end

signature ValSig = sig type value end

signature SymSig =
sig
  eqtype sym
  val hash: sym -> int
end

(* in the body of SymTblFct: *)
val empty = TBL IntMap.empty
fun update(TBL map, s, v) =
  let val n = Sym.hash s
      val l = IntMap.apply(map, n) handle IntMap.NotFound => []
  in TBL(IntMap.update(map, n, (s, v)::l))
  end
```
- `eqtype` says symbols can be compared with `=`, which `find` needs. The sketch had no way to make a table in the first place, so `empty` joins the signatures here; this is the "extend your signatures if needed" a real design hits. Checked with a toy integer map and string symbols hashed by length: after updating `"pi"` and `"e"`, `lookup` finds both. Two symbols with the same hash, `"ab"` and `"cd"`, share a bucket and are both found. An absent symbol raises `Lookup`.

*Animation, slide 2·S3-2 · What the table needs*
- The three parameter signatures set as small cards on "sum up".
- Buckets callback: the checked toy run. `update` with `"pi"` and `"e"` puts each pair on the front of its bucket (2 and 1); `"ab"` and `"cd"` both hash to 2 and go in front of `"pi"`; each `lookup` finds its value (a tick). An absent symbol raises `Lookup`.

**S3.3: Applying it**
- With actual structures `FastIntMap`, `Data` and `Identifier` written later, a particular table is one application away:
```sml
structure MyTbl =
  SymTblFct(structure IntMap = FastIntMap
            structure Val = Data
            structure Sym = Identifier)
```
- Dynamically, a functor's body is evaluated not when it is declared but **once for each application**, just as a function's body runs per call.
- At the application, the compiler checks that each actual argument matches its parameter's signature. If `Identifier` had no type `sym`, or `FastIntMap.apply` took three arguments instead of two, the application would be rejected, so inconsistent structures can't be put together.
- **Pause beat 4.** Does `sqrt(MyTbl.lookup(t, "pi"))` type-check? Then the answer: yes. `MyTbl`'s signature is not simply the functor's result signature, which mentions the formal `Val` and `Sym`. It is that signature with the **actual argument types substituted**:
```sml
sig
  type table
  exception Lookup
  val lookup: table * Identifier.sym -> Data.value
  val update: table * Identifier.sym * Data.value -> table
end
```
  Checked: with `"pi"` stored as 3.14159, the square root is 1.77245.

*Animation, slide 2·S3-3 · Applying it*
- On "one application away", `FastIntMap`, `Data` and `Identifier` slide into the functor's three parameter slots.
- Countdown: the question only; nothing moves.
- Answer: the result signature shows holes where `Sym.sym` and `Val.value` were. `Identifier.sym` and `Data.value` drop from the argument boxes along dotted guides into the holes, and `string` and `real` set beneath them. `sqrt(MyTbl.lookup(t, "pi"))` gets a tick and `1.77245`.

## P2 S4. Substructures (~2 min) *[§2.5]*

**S4.1: One signature for every table**
- `MyTbl`'s signature depends on the actual arguments. So no one signature describes every table `SymTblFct` can make. How, then, could we write a functor `ParseFct` that works with any of them?
- Make the dependency explicit: a symbol table **contains** its `Val` and `Sym`.
```sml
signature SymTblSig =
sig
  structure Val: ValSig
  structure Sym: SymSig
  type table
  val lookup: table * Sym.sym -> Val.value
  val update: table * Sym.sym * Val.value -> table
end
```
- The specifications of `Val` and `Sym` no longer refer to particular structures outside the signature: `Val` and `Sym` are now bound in it. Structures can contain other structures, called **substructures**.
- To make the functor's result match, declare them in the body by binding them to the formal parameters:
```sml
functor SymTblFct(
    structure IntMap: IntMapSig
    structure Val: ValSig
    structure Sym: SymSig): SymTblSig =
struct
  structure Val = Val
  structure Sym = Sym
  datatype table = TBL of (Sym.sym * Val.value) list IntMap.map
  ...
end
```

*Animation, slide 2·S4-1 · One signature for every table*
- Arrows run from outside boxes `Val` and `Sym` into the table's box. On "contains", the two boxes are pulled inside as nested boxes and the arrows vanish.
- On "binding them to the formal parameters", `structure Val = Val` and `structure Sym = Sym` light in the functor body.

## P2 S5. Sharing (~3 min) *[§2.6]*

**S5.1: A lexer and a first parser**
- A lexical analyser reads characters and assembles them into symbols, such as reserved words and identifiers:
```sml
signature LexSig =
sig
  structure Sym: SymSig
  val getsym: unit -> Sym.sym
end
```
  It has a `Sym` substructure because a lexer needs to know about symbols. To declare `LexSig` before any particular `Sym` exists, we are forced to include it.
- A first attempt at the parser:
```sml
functor ParseFct(
    structure SymTbl: SymTblSig
    structure Lex: LexSig) =
struct
  ...
    let val next = Lex.getsym()
    in SymTbl.update(table, next, "declared")
    end
  ...
end
```
- **Pause beat 5.** Why is this not type correct? Then the answer: `next` has type `Lex.Sym.sym`, but `update`'s second argument must be a `SymTbl.Sym.sym`. We said each depends on *a* `Sym` structure, never that they depend on *the same* one. The type checker won't identify the two types, because the functor must work for **any** arguments that satisfy the parameter specification, not only ones that happen to share more. Checked: OCaml rejects the same functor with exactly that complaint.

*Animation, slide 2·S5-1 · A lexer and a first parser*
- `Lex` drawn as a box with its own `Sym` inside; the parser's parameters as two boxes, `SymTbl` and `Lex`, each with a `Sym` inside.
- Countdown: the question only; nothing moves.
- Answer: `magnify` (its only use in the series) moves over `Lex.Sym.sym`, then `SymTbl.Sym.sym`; their prefixes are tinted two colours, and no line joins the two `Sym` boxes.

**S5.2: Sharing specifications**
- So the needed sharing must be specified, just as the needed components are, with a **sharing specification**:
```sml
functor ParseFct(
    structure SymTbl: SymTblSig
    structure Lex: LexSig
    sharing SymTbl.Sym = Lex.Sym) =
struct
  ...
end
```
- One more is needed: "declared" is a string, so the table's values must be strings. That is a **type** sharing:
```sml
functor ParseFct(
    structure SymTbl: SymTblSig
                      where type Val.value = string
    structure Lex: LexSig
    sharing SymTbl.Sym = Lex.Sym) =
struct
  ...
    let val next = Lex.getsym()
    in SymTbl.update(table, next, "declared")
    end
  ...
end
```
  Checked: with both, the functor is accepted; without the `string` constraint, `"declared"` is rejected.
- Sharing can be specified for **structures and types**, but not for values or exceptions. *(The source writes the second as `and type SymTbl.Val.value = string`, sharing with `string` itself. The 1997 revision forbids sharing with a type that is already defined and writes it `where type`; Appendix A.2.)*

*Animation, slide 2·S5-2 · Sharing specifications*
- `update` drawn as a call with three typed slots. The token `next : Lex.Sym.sym` waits blocked at slot 2, and `"declared"` at slot 3.
- On "sharing SymTbl.Sym = Lex.Sym", `next` drops into slot 2; on "where type … string", `"declared"` drops into slot 3. A tick sets on "accepted".

## P2 S6. Building the system (~3 min) *[§2.7–2.8]*

**S6.1: Assembly**
- The parser has been written only as signatures and functors, without a single top-level structure declaration. Now turn to the basics and write functors that implement `Sym` and `Val`. These can be **nullary**, with no formal parameters: `ValFct()`, `SymFct()`, `IntMapFct()`.
- The whole system is then built by functor applications and structure declarations:
```sml
structure Val = ValFct()
structure Sym = SymFct()
structure TTable =
  SymTblFct(structure IntMap = IntMapFct()
            structure Val = Val
            structure Sym = Sym)
structure Lex = LexFct(Sym)
structure Parser =
  ParseFct(structure SymTbl = TTable
           structure Lex = Lex)
```
- The compiler checks that the sharing `ParseFct` specifies really holds of the actual arguments. Here it does: `TTable.Sym` and `Lex.Sym` are both `Sym`. Checked: accepted.

*Animation, slide 2·S6-1 · Assembly*
- Recurring element: the build board. Each declaration drops a block onto a board as it is read: `Val`, `Sym`, an unnamed `IntMap`, `TTable`, `Lex` and `Parser`, with wires for their arguments.
- On "checks that the sharing … holds", the wires `TTable.Sym` and `Lex.Sym` are traced back; both end at the one `Sym` block, and `Parser` turns green.

**S6.2: A broken build**
```sml
structure Val = ValFct()
structure TTable =
  SymTblFct(structure IntMap = IntMapFct()
            structure Val = Val
            structure Sym = SymFct())
structure Lex = LexFct(SymFct())
structure Parser =
  ParseFct(structure SymTbl = TTable
           structure Lex = Lex)
```
- **Pause beat 6.** What goes wrong? Then the answer: `SymFct()` is applied twice, and each application makes a new structure with a new `sym` type. `TTable.Sym` and `Lex.Sym` are different, so `ParseFct`'s sharing fails and the last declaration is rejected. Checked: rejected, because `Lex.Sym.sym` is not `TTable.Sym.sym`.

*Animation, slide 2·S6-2 · A broken build*
- Countdown: the code only; nothing moves.
- Answer: the board (callback to S6.1) is rebuilt from this code. `SymFct()` drops two `Sym` blocks in two colours. Tracing `TTable.Sym` and `Lex.Sym` ends at different blocks, and the `Parser` block turns red: *rejected*.

**S6.3: Separate compilation**
- Some ML implementations can compile declarations, functor declarations for example, so the compiled code persists between sessions. Even without that, signatures and functors already let you compile modules separately, though the result won't outlive the session.
- Most ML systems have a `use` function that reads source from a file. Keep each signature in its own file and `use` them at the start of each module:
```sml
use "symb.sig";
use "val.sig";
use "symtbl.sig";
use "lex.sig";
use "parse.sig";

functor ParseFct(
    structure SymTbl: SymTblSig where type Val.value = string
    structure Lex: LexSig
    sharing SymTbl.Sym = Lex.Sym): ParseSig =
struct
  ...
end
```
  This avoids repeating a signature in many files, and having to update every copy when it changes.

*Animation, slide 2·S6-3 · Separate compilation*
- The five `use` lines; each signature file is one card on the left. On "at the start of each module", lines fan out from each card to every module that reads it. On "repeating a signature", ghost copies of a file appear beside each module and are crossed out.

## P2 S7. Style (~2 min) *[§2.9–2.10]*

**S7.1: Good style**
- Keep signatures as small as possible. Written this way, a functor's parameters show exactly which components it needs.
- Different functors need different detail. Instead of growing one signature until it is huge, enrich a small one with `include`:
```sml
signature SmallTbl = sig ... end

signature BigTbl =
sig
  include SmallTbl
  datatype DebugInfo = ...
  val printInfo: unit -> unit
end
```

*Animation, slide 2·S7-1 · Good style*
- `SmallTbl` as a small framed card. On "include", a wider border grows round it carrying `DebugInfo` and `printInfo`: `BigTbl`. A functor's parameter list beside it lights exactly the pieces its body uses.

**S7.2: Bad style**
- Signature declarations may contain free structure and type identifiers, and structure declarations may contain free identifiers of any kind. That allows `structure Parser: ParseSig = ParseFct(...)`, but it also allows this:
```sml
structure Parser =
struct
  structure Lex = Lex
  structure MyPervasives = MyPervasives
  structure ErrorReports = ErrorReports
  structure PrintFcns = PrintFcns
  structure Table = Table
  structure BigTable = BigTable
  structure Aux = Aux

  fun f(...) = ... Table.lookup ...
end
```
  The programmer has tried to show what the parser depends on. But if a couple of structures are missing from the list, nothing notices, so a reader can't trust that it is complete.
- To find `lookup`'s type, a reader looks in `Table`'s declaration, then in its signature if it has one, and otherwise in the code. Worst of all, at a call of `lookup` there is no telling whether it has side effects that matter to other structures. Structuring into substructures is then purely cosmetic: all it gives is a pointer to where a name is declared.
- **The misuse of `open`.** `open S` adds all of `S`'s bindings to the current environment. That helps with one structure used everywhere, such as `MyPervasives`. But:
```sml
structure Parser =
struct
  structure Lex = Lex
  open MyPervasives ErrorReports PrintFcns
       Table BigTable Aux
  fun f(...) = ... lookup ...
end
```
  Now finding `lookup` is pure guesswork.
- **Signatures and functors only.** Most of this criticism fades if a system is written as signatures and functors. A functor's parameter list is exhaustive, because its body can see nothing else, and each parameter's type is a signature that says what `lookup` is.

*Animation, slide 2·S7-2 · Bad style*
- The `Parser` structure with its seven listed substructures. On "a reader looks", three hops are drawn from `Table.lookup`: to `Table`'s declaration, to its signature, into its code.
- On "the misuse of open", the `open` version. As each structure is opened, `curves` (its only use in the series) pulls the code's midtones down a step; by the last, `lookup` is murky, and six question-marked arrows fan out to the six candidates.

**S7.3: Close**
- The method in one line each: sketch in signatures; abstract over free identifiers with functors; put dependencies in as substructures; state sharing; assemble at the end.

*Animation, slide 2·S7-3 · Close*
- The method sets in five lines, each with a small icon called back from this part: the bulged middle layer, the solid underline, the nested boxes, the admitted token and the build board.

---

# PART 3 — Same Name, Same Type (~20 min)
*The static semantics of ML modules: how the compiler decides that two types or structures are the same, and what it means for a structure to match a signature. [§3, "The Static Semantics of Modules"]*

## P3 S0. Cold open (~1.5 min) *[§3 opening, §3.1]*

**S0.1: In one minute**
- The refresher this part needs:
  - a **structure** packages declarations;
  - a **signature** specifies them;
  - a **functor** maps structures to structures;
  - a **sharing specification** in a functor's parameters, such as `sharing SymTbl.Sym = Lex.Sym`, demands that two structures, or two types, be the same.
- This part explains what "the same" means: the crucial notions of **signature matching** and **sharing**.

*Animation, slide 3·S0-1 · In one minute*
- The four refresher lines set one by one. On "what the same means", the `=` in `sharing SymTbl.Sym = Lex.Sym` enlarges and the question *same how?* sets under it.

**S0.2: Two signatures, one meaning**
```sml
sig
  type table
  exception Lookup
  val lookup: table * Identifier.sym -> Data.value
  val update: table * Identifier.sym * Data.value -> table
end

sig
  type table
  exception Lookup
  val lookup: table * string -> real
  val update: table * string * real -> table
end
```
- These look very different. The first depends on free structures `Data` and `Identifier`; the second only on built-in types. But if `Identifier.sym` is `string` and `Data.value` is `real`, they are two ways of writing the same thing, and in that sense they are equal.
- To keep this straight, distinguish a **signature expression** (the text) from a **signature** (its meaning). Going from one to the other is **elaboration**. It is not evaluation, because all of it can be done statically, by the compiler.
- The result depends on what the expression's free identifiers mean. A signature expression elaborates to infinitely many signatures if to any. But some are **principal**: all the others are instances of them, and a principal one is always taken as a top-level signature's meaning.
- Elaboration also turns structure expressions into **structures** and functor declarations into **functor signatures**. In essence, the modules language is a language for computing these, and this part is about the principles that govern it.

*Animation, slide 3·S0-2 · Two signatures, one meaning*
- The two signatures side by side. On "if Identifier.sym is string", an interlinear gloss in small type appears under each identifier: `Identifier.sym` *string*, `Data.value` *real*. The second signature's built-in types gloss as themselves, and the two gloss lines read identically.
- On "signature expression", the text is labelled *signature expression* and the gloss line *signature*, with an arrow *elaboration* between. On "infinitely many", faint copies fan out behind, and the front one is labelled *principal*.

## P3 S1. Names (~3 min) *[§3.2]*

**S1.1: Three structures**
```sml
structure Stack =
struct
  type elt = int
  datatype stack = ST of elt list ref
  val initStack = ST(ref [])
end

structure StackUser1 =
struct
  structure Stack1 = Stack
  ...
end

structure StackUser2 =
struct
  structure Stack2 = Stack
  ...
  datatype stack = ST of elt list ref
end
```

*Animation, slide 3·S1-1 · Three structures*
- The three panels set. On "Stack1 = Stack" and "Stack2 = Stack", an arrow runs from each to the `Stack` panel. On `StackUser2`'s own `datatype stack`, its line highlights beside `Stack`'s identical line: the same spelling twice.

**S1.2: Which sharing equations hold?**
- These hold:
  - `StackUser1.Stack1 = StackUser2.Stack2`;
  - `elt = int`;
  - `Stack.stack = StackUser1.Stack1.stack`.
- **Pause beat 7.** Is `Stack.stack = StackUser2.stack`? Then the answer: no. Neither is `StackUser1 = StackUser2`. Checked by the names model, and the type equations again in OCaml.
- Sharing equations are decided by decorating programs with **names**. There are two kinds:
  - **structure names** `n1, n2, …, m1, m2, …`;
  - **type names** `t1, t2, …, s1, s2, …`, plus `unit`, `int`, `bool` and `→`.
- Two structures **share** if they are decorated with the same structure name; two types share if they are decorated with the same type name. Names are semantic objects, quite distinct from identifiers: `string` and `Identifier.sym` are different identifiers that can elaborate to the same type name.

*Animation, slide 3·S1-2 · Which sharing equations hold?*
- The three true equations set one at a time, each with a tick.
- Countdown: the question only; nothing moves.
- Answer: the `=` in `Stack.stack = StackUser2.stack` buckles into a ≠ under `zigzag` (its only use in the series); `StackUser1 = StackUser2` is struck plainly beneath it.
- Recurring element: the name chips. On "names are semantic objects", `string` and `Identifier.sym` each draw a line to one solid chip.

## P3 S2. Decorating structures (~2.5 min) *[§3.3]*

**S2.1: Generative declarations**
- Each elaboration of `struct … end` yields a **fresh structure**, decorated with a new name, so these are called **generative structure expressions**. Each elaboration of a `datatype` declaration yields a **fresh type**.
```sml
structure Stackₙ₁ =
struct
  type eltᵢₙₜ = int
  datatype stackₜ₁ = ST of elt list ref
  val initStackₜ₁ = ST(ref [])
end

structure StackUser1ₙ₂ =
struct
  structure Stack1ₙ₁ = Stack
  ...
end

structure StackUser2ₙ₃₈ =
struct
  structure Stack2ₙ₁ = Stack
  ...
  datatype stackₜ₂₃ = ST of elt list ref
end
```
- Read the equations off the names. `Stack1` and `Stack2` are both `n1`. `StackUser1` is `n2` but `StackUser2` is `n38`. `Stack.stack` is `t1`, but `StackUser2.stack` is `t23`.
- A complete decoration would name every component and subcomponent. A structure expression that is a functor application doesn't reveal the components of its result. To keep decorations small, only the top names are usually shown.

*Animation, slide 3·S2-1 · Generative declarations*
- Recurring element: the name supply. A field of unclaimed dots under `dotGrid` (its only use in the series), labelled *name supply*.
- As the decorated code is read, each `struct` and `datatype` claims a dot, which lights and flies to its subscript: `n1` (`Stack`), `t1` (`stack`), `n2` (`StackUser1`), `n38` and `t23` (`StackUser2` and its `stack`). The aliases `Stack1` and `Stack2` take no dot; they point to `n1`.

## P3 S3. Decorating signatures (~2.5 min) *[§3.4]*

**S3.1: Bound and free names**
```sml
signature StackSig₍ₘ₁,ₛ₁,ₛ₂₎ =
sigₘ₁
  type eltₛ₁
  type stackₛ₂
  val newᵤₙᵢₜ→ₛ₂ : unit -> stack
end

signature TranspSig₍ₘ₁,ₛ₁₎ =
sigₘ₁
  type eltₛ₁
  type stackₜ₁
  sharing type stack = Stack.stack
  val newᵤₙᵢₜ→ₜ₁ : unit -> stack
end
```
- A signature's **bound names** are collected at its identifier, in parentheses, as a reminder that they are mere placeholders. `StackSig` has bound names `m1`, `s1`, `s2`, and free names `unit` and `→`. `TranspSig` binds only `m1` and `s1`: its `stack` shares with `Stack.stack`, so `t1` is **free**, along with `unit` and `→`.
- A small one, worked: `signature Symbol = sig type symbol type value sharing type value = int end` has two bound names, `m1` and `s1` (for `symbol`), and one free name, `int` (for `value`).
- **If static analysis finds two structures share, they really are the same structure at run time.** So when decorating signatures, if two structures share, everything visible in both must share too. For example, in a parser signature where `Lex.Sym` and `Tbl.Sym` share, they are one name, `m`, and so are their `sym` types and `hash` functions.

*(On screen: a decoration as a tree: `Sym` at `m1`, with `sym` at `s1` and `hash` at `s1 → int`.)*

*Animation, slide 3·S3-1 · Bound and free names*
- Name chips: bound names are hollow, free names solid. `StackSig`'s three hollow chips gather into the parentheses after its name. In `TranspSig`, `stack`'s chip is solid `t1`, shared with `Stack.stack`.
- On "a small one, worked", `Symbol` shows two hollow chips and one solid (`int`).
- On "if two structures share", the decoration tree for the parser's `Sym` (`m` → `sym` `s1`, `hash` `s1 → int`) sets, with `Lex.Sym` and `Tbl.Sym` both pointing to the one `m`.

## P3 S4. Instances and matching (~4 min) *[§3.5–3.6]*

**S4.1: Instances**
```sml
structure Stackₙ₁ =
struct
  type eltᵢₙₜ = int
  datatype stackₜ₁ = ST of elt list ref
  fun newᵤₙᵢₜ→ₜ₁() = ST(ref [])
end

signature StackSigA₍ₘ₁,ₛ₁,ₛ₂₎ =
sigₘ₁
  type eltₛ₁
  datatype stackₛ₂ = ST of elt list ref
  val newᵤₙᵢₜ→ₛ₂ : unit -> stack
end
```
- Substitute `n1` for `m1`, `int` for `s1` and `t1` for `s2` in `StackSigA`'s decoration and you get `Stack`'s. So `Stack` is an **instance** of `StackSigA`.
- A structure is an instance of a signature if its decoration can be obtained from the signature's by substituting names for the signature's **bound** names. The free names must be left alone. That substitution is a **realisation**.
- With `StackSigB`, whose `stack` shares with `Stack.stack` (so `t1` is free), `Stack` is an instance via `{m1 ↦ n1, s1 ↦ int}`.
- A failure:
```sml
structure OddStrₙ₁ =
struct
  type eltᵢₙₜ = int
  val testᵦₒₒₗ = false
end

signature WrongSig₍ₘ₁,ₛ₁₎ =
sigₘ₁
  type eltₛ₁
  val testₛ₁ : elt
end
```
  `s1` would have to become `int`, because of `elt`, but then `test` is decorated `int` in the signature and `bool` in the structure. `OddStr` is not an instance of `WrongSig`. Checked by the model and in OCaml.

*Animation, slide 3·S4-1 · Instances*
- `gridlines` (its only use in the series) rules a grid: `Stack`'s decoration in the upper row, `StackSigA`'s in the lower, columns aligned.
- On "substitute", the hollow chips `m1`, `s1` and `s2` fill with `n1`, `int` and `t1`, column by column: the realisation. With `StackSigB`, only two fill; `t1` is already solid.
- On "a failure", `WrongSig`'s `s1` is pulled toward `int` by `elt` and toward `bool` by `test`, and splits into two halves that don't match: ✗.

**S4.2: Matching**
- Matching a structure against a signature combines two operations. **Instantiation** maps the signature's bound names to the structure's real names. The second step **ignores what the signature doesn't need**.
- A structure **matches** a signature if it can be cut down to an instance of it by:
  1. **forgetting components**;
  2. **forgetting polymorphism** of values.
```sml
structure Treeₙ₁ =
struct
  datatype 'a treeₜ₁ = LEAF of 'a | NODE of 'a tree * 'a tree
  type intTreeᵢₙₜ ₜ₁ = int tree
  fun max(a: int, b: int) = if a > b then a else b
  fun depth'ₐ ₜ₁→ᵢₙₜ(LEAF _) = 1
    | depth(NODE(left, right)) = 1 + max(depth left, depth right)
end

signature TreeSig₍ₘ₁,ₛ₁,ₛ₂₎ =
sigₘ₁
  type 'a treeₛ₁
  type intTreeₛ₂
  val depthₛ₂→ᵢₙₜ : intTree -> int
end
```
- `Tree` matches `TreeSig`. Realise `{m1 ↦ n1, s1 ↦ t1, s2 ↦ int t1}`. Then cut `Tree` down: forget `LEAF`, `NODE` and `max`, and instantiate `depth`'s type `'a t1 → int` to `int t1 → int`. *(Corrected silently: the source writes `fun depth` in the signature for `val depth`, and its `depth` lacks the `1 +`; Appendix A.1.)*
- Type or datatype? A type declared as a `datatype` matches a `datatype` specification and a plain `type` specification. A type declared as a `type` abbreviation matches a `type` specification, but **not** a `datatype` specification: it has no constructors. Checked in OCaml.

*Animation, slide 3·S4-2 · Matching*
- `Tree` above `TreeSig`; the realisation chips fill. On "forgetting components", `LEAF`, `NODE` and `max` collapse to a bright line and go dark under `tvSignalOff` (its only use in the series).
- On "forgetting polymorphism", `depth`'s type `'a t1 → int` narrows: the `'a` is replaced by `int`.
- On "type or datatype", a two-by-two table sets: three ticks, and one ✗ where a `type` abbreviation meets a `datatype` specification.

## P3 S5. Signature constraints (~2 min) *[§3.7]*

**S5.1: What a constraint leaves**
- In `structure Tree: TreeSig = struct … end`, the resulting view of `Tree` is exactly the instantiated signature. It hides `NODE`, `LEAF` and `max`.
- But `intTree` is decorated by the instance of `s2`, which is `int t1`, the decoration of `int tree`. So `Tree.intTree` and `int Tree.tree` now mean the same thing. That sharing came through **realisation**; it was never written in `TreeSig`. Checked: OCaml accepts `int Tree.tree` where a `Tree.intTree` is expected.
- **Explicit signature constraints can remove components and polymorphism, but never existing sharing.**

*Animation, slide 3·S5-1 · What a constraint leaves*
- The constrained `Tree` shows only `TreeSig`'s view. On "never written in TreeSig", a `shine` glint (its only use in the series) travels along a thin link between `Tree.intTree` and `int Tree.tree`: the sharing realisation carried through.

**S5.2: Two symbol structures**
```sml
signature SymSig =
sig
  type sym
  type code = int
  val hash: sym -> int
  val mksym: string -> sym
  val nameof: sym -> string
end

structure Sym : SymSig =
struct
  datatype sym = SYM of string * int
  type code = int
  fun convert(s: string): code = ...
  fun hash(SYM(s, n)) = n
  fun mksym(s) = SYM(s, convert s)
  fun nameof(SYM(s, _)) = s
end
```
- Another structure, `NewSym`, also constrained by `SymSig`, implements `sym` as `string` itself.
- **Pause beat 8.** Which is valid: `"a" ^ NewSym.mksym "d"` or `"a" ^ Sym.mksym "d"`? Then the answer: only the first, which gives `"ad"`. The constraint leaves `NewSym.sym` shared with `string`. `Sym.sym` is a datatype, a type of its own. Checked in OCaml. *(The source writes `sharing type code = int` in the signature, which 1997's Standard ML writes `type code = int`.)*

*Animation, slide 3·S5-2 · Two symbol structures*
- `Sym`'s `sym` gets its own chip; `NewSym.sym`'s chip is the same chip as `string`'s.
- Countdown: the question only; nothing moves.
- Answer: each expression is drawn as two tiles. `"a"` and `NewSym.mksym "d"` carry matching chips and join into `"ad"`; `"a"` and `Sym.mksym "d"` carry different chips and won't join: ✗.

## P3 S6. Decorating functors (~3 min) *[§3.8–3.9]*

**S6.1: Fresh names per application**
```sml
functor StackFct() =
struct
  datatype stack = ST of int list ref
  val data = ST(ref [])
  ...
end

structure Stack1 = StackFct()
structure Stack2 = StackFct()
```
- Dynamically, a functor's body is evaluated once per application. The two applications create two distinct references, so `Stack1` and `Stack2` are different and must not be seen to share.

*Animation, slide 3·S6-1 · Fresh names per application*
- On "once per application", each `StackFct()` runs the body and leaves an empty reference cell, drawn as a small box with an address (`#1`, `#2`; *illustration*). `Stack1.data` points to `#1` and `Stack2.data` to `#2`.

**S6.2: Generative names**
- Decorate the body as usual, but each time a fresh name is needed, record it at the `=` in the first line. These are the functor's **generative names**. They are bound: placeholders for fresh names chosen when the functor is applied. Unlike a signature's bound names, they go on the right of the `=`, because they concern the right side only.
```sml
functor StackFct() =₍ₘ₁,ₛ₁₎
structₘ₁
  datatype stackₛ₁ = ST of int list ref
  val dataₛ₁ = ST(ref [])
  ...
end

structure Stack1ₙ₇ = StackFct()
structure Stack2ₙ₈ = StackFct()
```
- A nullary functor's result is decorated like its body, with each generative name replaced by a fresh one. So `Stack1` and `Stack2` don't share, nor do their `stack` types. `Stack1.data` and `Stack2.data` have different types, and the checker stops one being mistaken for the other. Checked in OCaml.

*Animation, slide 3·S6-2 · Generative names*
- The functor's generative names `m1` and `s1` sit at its `=` as hollow chips.
- On each application, two fresh dots are taken from the name supply (callback to S2.1) and fill copies of the chips: `n7` for `Stack1`, `n8` for `Stack2`, each with its own `stack` type. The type chips of `Stack1.data` and `Stack2.data` differ.

**S6.3: External sharing**
- A functor's body may use identifiers declared outside the functor, which occur **free** in it. Their names come from outside, giving **external sharing**:
```sml
structure MyPervasives =
structₙ₁
  datatype numₜ₁ = NUM of int
  ...
end

functor StackFct'() =₍ₘ₂₎
structₘ₂
  structure MyPerₙ₁ = MyPervasives
  type stackₜ₁ ₗᵢₛₜ ᵣₑ𝒻 = MyPer.num list ref
  val dataₜ₁ ₗᵢₛₜ ᵣₑ𝒻 : stack = ref []
end

structure Stack1'ₙ₈ = StackFct'()
structure Stack2'ₙ₉ = StackFct'()
```
- External names are not generative: they stay the same when the functor is applied.
- **Pause beat 9.** Which hold: `Stack1' = Stack2'`; `Stack1'.MyPer = Stack2'.MyPer`; `type Stack1'.stack = Stack2'.stack`? Then the answer: no, yes, yes. Checked by the model and in OCaml.

*Animation, slide 3·S6-3 · External sharing*
- `MyPervasives`' chip `n1` sits outside the functor, with a cable into the body's `MyPer`. At each application the cable passes into the result unchanged, while `m2` becomes `n8` and then `n9`.
- Countdown: the three equations only; nothing moves. Answer: ✗, ✓, ✓ set beside them in turn.

## P3 S7. Functors with arguments (~3 min) *[§3.10–3.12]*

**S7.1: Assume exactly the signature**
```sml
signature SymSig₍ₘ₁,ₛ₁₎ =
sigₘ₁
  eqtype symₛ₁
end

functor SymDir(Sym: SymSig) =₍ₘ₂,ₛ₂₎
structₘ₂
  datatype dirₛ₂ = DIR of Sym.sym -> int
  fun update ...
end
```
- To decorate a functor body with an argument, assume a structure that **precisely** matches the parameter signature: no more components and no more sharing than it specifies. The functor must apply to every actual argument that matches.
- So take `Sym`'s name to be `m1` and `Sym.sym`'s to be `s1`, and generate names from `m2` and `s2` on. With `structure Actual = struct type sym = string end` and `structure Result = SymDir(Actual)`, `Result` gets a fresh structure name and `Result.dir` a fresh type name. `Actual` matches `SymSig`.

*Animation, slide 3·S7-1 · Assume exactly the signature*
- On "precisely matches", the parameter `Sym` is a cardboard stand-in with exactly the signature's slots (`eqtype sym`, hollow chip `s1`) and nothing more. On "Actual matches", `Actual` slides behind it, and `Result` gets fresh chips for itself and `dir`.

**S7.2: Sharing between argument and result**
- Now let the result mention the argument's type:
```sml
functor SymDir(Sym: SymSig) =₍ₘ₂₎
structₘ₂
  type dirₛ₁→ᵢₙₜ = Sym.sym -> int
  fun update ...
end
```
- `s1` is shared between the argument and the body. When the functor is applied, that becomes sharing between the actual argument and the actual result: `Result.dir` is `string → int`.
- So `fn (d: Result.dir) => d "abc"` is legal with this definition, and illegal with the earlier `datatype` one, where a `dir` is not a function but a `DIR` wrapping one. Checked in OCaml.
- **The recipe** for the full decoration of an application:
  1. match the actual argument against the formal parameter signature, giving a realisation from its bound names to names in the actual argument;
  2. apply that realisation to the decoration of the functor body;
  3. substitute fresh names for the body's generative names.

*Animation, slide 3·S7-2 · Sharing between argument and result*
- On "mention the argument's type", a wire runs from the argument's `sym` chip into `dir`'s chip. On application, the wire carries `string`: `Result.dir = string -> int`. `fn (d: Result.dir) => d "abc"` gets ✓ beside a greyed ✗ for the `datatype` version.
- On "the recipe", its three steps number in.

**S7.3: Explicit result signatures**
- When a functor declaration has a result signature:
  1. decorate the functor without it;
  2. decorate the result signature. If an instance of it can be obtained by removing components and polymorphism from the decorated body, that instance is used as the formal result. Otherwise the declaration is rejected.
- Then, on application, sharing propagates as before, but only the result signature's components and polymorphism are visible in the actual result.

*Animation, slide 3·S7-3 · Explicit result signatures*
- On "remove components and polymorphism", the result signature is a window frame laid over the decorated body. The components inside the window stay; the rest fade behind it. The caption *an instance, or rejected* sets.

## P3 S8. Close (~0.5 min)
- In one line each: names, not spellings, decide sharing. `struct` and `datatype` are generative. A signature binds names, a structure instantiates them, and matching may forget components and polymorphism but never sharing. A functor's generative names are renewed at every application, while external names stay.

*Animation, slide 3·S8-1 · Close*
- Five one-line summaries, each with a chip-sized icon: a name in place of a spelling, a fresh dot, a hollow chip being filled, a filled chip that survives cutting down, and a cable from outside.

---

# PART 4 — A Small ML in ML (~19 min)
*Program development with modules: an interpreter for a small ML, whose type checker grows in four versions behind signatures that never change. [§4, "Implementing an Interpreter in ML", Appendices A–B]*

## P4 S0. Cold open (~1.5 min) *[§4 opening]*

**S0.1: In one minute**
- The refresher this part needs:
  - a **structure** packages declarations;
  - a **signature** is a structure's type, and can keep a type abstract;
  - a **functor** builds a structure from structures;
  - a **sharing specification** in a functor's parameters demands that two structures or types be the same.
- The worked example: a small ML system, **Mini ML**, written with modules. Users can't declare types or datatypes. But it has arithmetic on the built-in integers, `if … then … else`, lists, higher-order functions and recursion, so it is far from trivial.

*Animation, slide 4·S0-1 · In one minute*
- The four refresher lines set. On "Mini ML", a feature list ticks: arithmetic, `if`, lists, higher-order functions, recursion. *Declaring types or datatypes* sets greyed.

**S0.2: The plan**
- It is an **interpreter**, not a compiler, but it still has a **type checker**, and it will implement a restricted form of polymorphism. A parser, given ready-made, turns a string into an **abstract syntax tree**. A type checker checks it and an evaluator evaluates it.
- Both start by handling only a tiny subset of Mini ML, and are extended in steps.
- The type checker and evaluator can be developed independently as long as their **signatures stay fixed**. Either can be switched off by assigning `false` to the variables `tc` and `eval`.

*Animation, slide 4·S0-2 · The plan*
- Recurring element: the toggles. The interpreter is drawn as one wire: a string goes through *parser* to an *abstract syntax tree*, which branches to *type checker* and *evaluator* and rejoins as a reply. On "switched off", two toggle switches on the branches, `tc` and `eval`, flick off and back on.

## P4 S1. The pieces (~3 min) *[§4 grammar; Appendix A signatures and Interpreter functor]*

**S1.1: Interface and syntax**
```sml
signature INTERPRETER =
sig
  val interpret: string -> string
  val eval: bool ref
  and tc  : bool ref
end;
```
```
exp ::= exp + exp | exp - exp | exp * exp | true | false | exp = exp
      | if exp then exp else exp | exp :: exp | [ exp1 , … , expn ]   (n ≥ 0)
      | let x = exp in exp | let rec x = exp in exp | x | fn x => exp
      | exp ( exp ) | n | ( exp )
```
- The abstract syntax is one datatype:
```sml
signature EXPRESSION =
sig
  datatype Expression =
      SUMexpr of Expression * Expression
    | DIFFexpr of Expression * Expression
    | PRODexpr of Expression * Expression
    | BOOLexpr of bool
    | EQexpr of Expression * Expression
    | CONDexpr of Expression * Expression * Expression
    | CONSexpr of Expression * Expression
    | LISTexpr of Expression list
    | DECLexpr of string * Expression * Expression
    | RECDECLexpr of string * Expression * Expression
    | IDENTexpr of string
    | LAMBDAexpr of string * Expression
    | APPLexpr of Expression * Expression
    | NUMBERexpr of int
end
```
  A `let` is a `DECLexpr`: a name, the bound expression and the body.

*Animation, slide 4·S1-1 · Interface and syntax*
- `INTERPRETER` and the grammar set. On "one datatype", the characters of `"1+2"` lift out of the string and regroup into `SUMexpr(NUMBERexpr 1, NUMBERexpr 2)`, drawn as a small tree.

**S1.2: The interpreter functor**
```sml
functor Interpreter
  (structure Ty: TYPE
   structure Value: VALUE
   structure Parser: PARSER
   structure TyCh: TYPECHECKER
   structure Evaluator: EVALUATOR
   sharing Parser.E = TyCh.Exp = Evaluator.Exp
   sharing TyCh.Type = Ty
   sharing Evaluator.Val = Value
  ): INTERPRETER =
struct
  val eval = ref true      (* toggle for evaluation *)
  and tc = ref true        (* toggle for type checking *)
  fun interpret(str) =
    let val abstsyn = Parser.parse str
        val typestr = if !tc then Ty.prType(TyCh.typecheck abstsyn)
                      else "(disabled)"
        val valuestr = if !eval then Value.printValue(Evaluator.evaluate abstsyn)
                       else "(disabled)"
    in valuestr ^ " : " ^ typestr
    end
    handle Evaluator.Unimplemented => "Evaluator not fully implemented"
         | TyCh.NotImplemented msg => "Typechecker not fully implemented " ^ msg
         | Value.Value => "Run-time error"
         | Parser.Syntax msg => "Syntax Error: " ^ msg
         | Parser.Lexical msg => "Lexical Error: " ^ msg
         | TyCh.TypeError(_, msg) => "Type Error: " ^ msg
end;
```
- The program is all signatures and functors; this is the first functor. The sharing says parser, type checker and evaluator agree on one `Expression` type. `Ty.prType` turns a type into a string such as `"int"`. `abstsyn` is an `Expression`. Anything not yet implemented raises an exception, caught here and turned into a message. *(The 1997 revision writes the source's `sharing … and …` as separate `sharing` lines; Appendix A.2.)*

*Animation, slide 4·S1-2 · The interpreter functor*
- The five parameter boxes set. On "agree on one Expression type", `Parser.E`, `TyCh.Exp` and `Evaluator.Exp` all take on the one colour of `Expression`.
- On "caught here and turned into a message", each `handle` row lights in turn, with an example exception and the message it becomes.

## P4 S2. Version 1: the bare type checker (~3 min) *[§4.1; Appendix A]*

**S2.1: An abstract `Type`**
```sml
signature TYPE =
sig
  type Type
  exception Type
  val mkTypeInt: unit -> Type
  and unTypeInt: Type -> unit
  val mkTypeBool: unit -> Type
  and unTypeBool: Type -> unit
  val prType: Type -> string
end
```
- The type `Type` is abstract, but there are functions to build basic types and take them apart. `unTypeInt` raises `Type` on any type but `int`, however `int` is represented. This is a common way of hiding implementation details.
- The type checker depends on the abstract syntax and a `Type` structure. But all it knows about types is what `TYPE` says, so the representation can change later without changing the checker.

*Animation, slide 4·S2-1 · An abstract Type*
- `Type` is drawn as a sealed box with two hatches per basic type: `mk…` puts a type in, `un…` takes one out. On "raises Type", `unTypeInt` is applied to a `BOOL` inside; the hatch stays shut and `Type` is raised.

**S2.2: The checker and the build**
```sml
functor TypeChecker(structure Ex: EXPRESSION
                    structure Ty: TYPE) =
struct
  structure Exp = Ex
  structure Type = Ty
  exception NotImplemented of string
  exception TypeError of Ex.Expression * string
  fun tc (exp: Ex.Expression): Ty.Type =
    case exp of
      Ex.BOOLexpr b => raise NotImplemented "(boolean constants)"
    | Ex.NUMBERexpr _ => Ty.mkTypeInt()
    | Ex.SUMexpr(e1, e2) => checkIntBin(e1, e2)
    | Ex.DIFFexpr _ => raise NotImplemented "(minus)"
    | Ex.PRODexpr _ => raise NotImplemented "(product)"
    | Ex.LISTexpr _ => raise NotImplemented "(lists)"
    | ...
  and checkIntBin(e1, e2) =
    let val t1 = tc e1
        val _ = Ty.unTypeInt t1 handle Ty.Type => raise TypeError(e1, "expected int")
        val t2 = tc e2
        val _ = Ty.unTypeInt t2 handle Ty.Type => raise TypeError(e2, "expected int")
    in Ty.mkTypeInt()
    end
  val typecheck = tc
end
```
```sml
functor Type(): TYPE =
struct
  datatype Type = INT | BOOL
  exception Type
  fun mkTypeInt() = INT
  and unTypeInt(INT) = () | unTypeInt(_) = raise Type
  fun mkTypeBool() = BOOL
  and unTypeBool(BOOL) = () | unTypeBool(_) = raise Type
  fun prType INT = "int" | prType BOOL = "bool"
end
```
```sml
structure Expression = Expression();
structure Parser = Parser(Expression);
structure Value = Value();
structure Evaluator = Evaluator(structure Expression = Expression
                                structure Value = Value);
structure Ty = Type();
structure TyCh = TypeChecker(structure Ex = Expression
                             structure Ty = Ty);
structure Interpreter = Interpreter(structure Ty = Ty
                                    structure Value = Value
                                    structure Parser = Parser
                                    structure TyCh = TyCh
                                    structure Evaluator = Evaluator);
open Interpreter;
```
- Computed replies:
  - `interpret "1+2"` gives `"3 : int"`;
  - `interpret "true"` gives `"Typechecker not fully implemented (boolean constants)"`;
  - `interpret "2*3"` gives `"Typechecker not fully implemented (product)"`;
  - with `tc := false`, `interpret "2*3"` gives `"6 : (disabled)"`.
- The first extension is easy: `true`, `false` and multiplication.

*Animation, slide 4·S2-2 · The checker and the build*
- Callback to Part 2's build board: each line of the build drops a block, wired to its arguments; `open Interpreter` lights the last block.
- On "computed replies", the four `interpret` calls type in with their replies; on `tc := false`, the `tc` toggle from S0.2 flicks off for the last call.

**S2.3: Lists in the bare system**
- **Pause beat 10.** What does `interpret "[1,2]"` reply? Then the answer: `"Typechecker not fully implemented (lists)"`. The type is computed before the value, so the checker's exception arrives first. With `tc := false`, the evaluator gets its turn and the reply is `"Evaluator not fully implemented"`.

*Animation, slide 4·S2-3 · Lists in the bare system*
- Countdown: the question only; nothing moves.
- Answer: `"[1,2]"` reaches the type checker first and the reply prints. Then the `tc` toggle (callback to S0.2) flicks off; the string runs on to the evaluator, and the reply changes to `"Evaluator not fully implemented"`.

## P4 S3. Version 2: lists, type variables and unification (~4 min) *[§4.2]*

**S3.1: The type of `[]`**
- So far, a type came straight from the expression (`true`) or from its parts (`+`). Lists break that. In `if ([] = [9]) then 5 else 7`, checking `[]` alone can't tell that it's meant to be an integer list. So the checker gives it the type `'a list`, where `'a` is a **type variable**. `[9]` is an `int list`. Comparing `'a list` with `int list`, the checker finds they can be made the same by the **substitution** mapping `'a` to `int`.
- So the type of `[]` depends on its **context**, which can force it to be more specific. That comparison is **unification**, an algebraic operation of great importance in symbolic computing: whole languages, Prolog for one, have grown around it.

*Animation, slide 4·S3-1 · The type of []*
- In `if ([] = [9]) then 5 else 7`, `[]`'s type is drawn as `□ list`, the blank tile labelled `'a`. On "comparing", the tile meets `[9]`'s `int` and fills: `'a ↦ int`. On "context", a bracket spans the whole condition.

**S3.2: A worked example**
- `[ [] , [[5]] ]` is well typed: the `[]` can be an `int list list`.
- **Pause beat 11.** What type does it get? Then the answer: `int list list list`.
- How the checker gets there. First it rewrites the list with conses: `[] :: (((5 :: []) :: []) :: [])`. Then:
  - the first `[]` gets `'a1 list`;
  - `5` is `int`, the `[]` after it gets `'a2 list`, and unifying `int list` with `'a2 list` gives **S1: `'a2 ↦ int`**, so `(5 :: [])` is an `int list`;
  - the next `[]` gets `'a3 list`, and unifying it with `int list list` gives **S2: `'a3 ↦ int list`**, so `((5 :: []) :: [])` is an `int list list`;
  - the next `[]` gets `'a4 list`, and unifying it with `int list list list` gives **S3: `'a4 ↦ int list list`**, so the right-hand side is an `int list list list`;
  - finally, the first `[]` is an element of that list, so `'a1 list` must be `int list list`, giving **S4: `'a1 ↦ int list`**.

  *(Corrected silently: the source writes `S4('a1) = int list list`, from unifying `'a1 list` with the whole list's type; Appendix A.1.)*
- `[ [4] , [[5]] ]` is **not** well typed: computing S4 now needs `int list` and `int list list` to be equal. Computed reply: `"Type Error: element and list have different types"`.

*Animation, slide 4·S3-2 · A worked example*
- Countdown: the question only; nothing moves.
- Answer: the cons rewrite types out. Strips `S1`–`S4` appear one per line, each pinned to its type variable (`'a2`, `'a3`, `'a4`, `'a1`) with its value, and the final type `int list list list` sets.
- On "not well typed", `[ [4], [[5]] ]`: strip `S4` can't be pinned (`int list` against `int list list`, in red), and the error reply prints.

**S3.3: Extending the signatures**
```sml
signature TYPE =
sig
  eqtype tyvar
  val freshTyvar: unit -> tyvar
  ...
  val mkTypeTyvar: tyvar -> Type
  and unTypeTyvar: Type -> tyvar
  val mkTypeList: Type -> Type
  and unTypeList: Type -> Type
  type subst
  val Id: subst                        (* the identity substitution *)
  val mkSubst: tyvar * Type -> subst   (* make a singleton substitution *)
  val on: subst * Type -> Type         (* application *)
  val prType: Type -> string           (* printing *)
end

signature UNIFY =
sig
  structure Type: TYPE
  exception NotImplemented of string
  exception Unify
  val unify: Type.Type * Type.Type -> Type.subst
end;
```
- The type checker can be extended without knowing anything about how unification works. Just add a formal parameter of signature `UNIFY`, with `sharing Unify.Type = Ty`:
```sml
| Ex.LISTexpr [] =>
    let val new = Ty.freshTyvar ()
    in Ty.mkTypeList(Ty.mkTypeTyvar new)
    end
| Ex.CONSexpr(e1, e2) =>
    let val t1 = tc e1
        val t2 = tc e2
        val new = Ty.freshTyvar ()
        val newt = Ty.mkTypeTyvar new
        val t2' = Ty.mkTypeList newt
        val S1 = Unify.unify(t2, t2')
                 handle Unify.Unify => raise TypeError(e2, "expected list type")
        val S2 = Unify.unify(S1 on newt, S1 on t1)
                 handle Unify.Unify =>
                   raise TypeError(exp, "element and list have different types")
    in S2 on (S1 on t2)
    end
```
- And the `Type` functor grows the simplest way, with substitutions as functions:
```sml
functor Type(): TYPE =
struct
  type tyvar = int
  val freshTyvar = let val r = ref 0 in fn () => (r := !r + 1; !r) end
  datatype Type = INT | BOOL | LIST of Type | TYVAR of tyvar
  ...
  type subst = Type -> Type
  fun Id x = x
  fun mkSubst(tv, ty) =
    let fun su(TYVAR tv') = if tv = tv' then ty else TYVAR tv'
          | su(INT) = INT
          | su(BOOL) = BOOL
          | su(LIST ty') = LIST(su ty')
    in su
    end
  fun on(S, t) = S(t)
  ...
end;
```

*Animation, slide 4·S3-3 · Extending the signatures*
- `TYPE` grows its new lines in green. `UNIFY` sets as a closed panel with no insides, captioned *used, never opened*.
- On "substitutions as functions", a substitution is drawn as arrows from types to their images: `TYVAR 2` to `INT`, `INT` to itself, `LIST(TYVAR 2)` to `LIST INT` (*illustration*).

## P4 S4. Version 3: same signatures, different types (~2.5 min) *[§4.3]*

**S4.1: Type variables as references**
- Version 3 replaces only the `Type` functor. Instead of substitutions as functions, type variables are **references**, and substituting is **assignment**:
```sml
functor ImpType(): TYPE =
struct
  datatype Type = INT | BOOL | LIST of Type | TYVAR of tyvar
  withtype tyvar = Type option ref
  fun freshTyvar() = ref NONE
  exception Type
  fun mkTypeInt() = INT
  and unTypeInt(INT) = ()
    | unTypeInt(TYVAR(ref (SOME t))) = unTypeInt t
    | unTypeInt _ = raise Type
  ...
  type subst = unit
  val Id = ()
  exception MkSubst
  fun mkSubst(tv, ty) =
    case tv of
      ref NONE => tv := SOME ty
    | ref (SOME t) => raise MkSubst
  fun on(S, t) = t
  fun prType ...
    | prType (TYVAR (ref NONE)) = "a?"
    | prType (TYVAR (ref (SOME t))) = prType t
end;
```
- `withtype` declares a type abbreviation locally within a `datatype` declaration.
- Neither the type checker functor nor the unification functor changes at all. Just extend the final structure declarations to build both systems side by side.

*Animation, slide 4·S4-1 · Type variables as references*
- The `Type` functor's panel sits in a slot labelled `TYPE`. On "replaces only", the `ImpType` panel flies in and is pinned exactly onto the old panel's four corners under `cornerPin` (its only use in the series); the checker and unifier panels beside it don't move.
- On "substituting is assignment", a type variable is an empty cell `ref NONE`; `mkSubst` fills it: `SOME int`.

**S4.2: Which is faster?**
- Tofte was surprised: the functional version was sometimes twice as fast, and never slower. *(His 1989 measurement, reported, not re-run.)* The relative speed varies a lot from expression to expression.
- ML implementors normally choose the imperative version. In fairness, composing substitutions is much easier imperatively, and this fragment hasn't needed to compose any yet.
- The lesson: don't worry about performance too early; it is surprisingly hard to predict where it matters. What mattered was the structure. Keeping `Type`'s constructors out of `TYPE`, and writing unification without using `Type`'s insides, made switching cheap. Without that, we would probably have chosen the imperative version on faith and never tried the obvious applicative one.

*Animation, slide 4·S4-2 · Which is faster?*
- A typed report page (*illustration*) quotes Tofte's finding, its grain under `halftone` (its only use in the series). The expected winner, *imperative*, is struck through, and the caption *reported, 1989; not re-run* sets.
- On "the structure", the corner-pinned slot from S4.1 is shown again, small.

## P4 S5. Version 4: variables and `let` (~3.5 min) *[§4.4]*

**S5.1: Type environments and type schemes**
- `tc` now takes two arguments, `tc(TE, e)`. `TE` is a **type environment**, mapping the variables free in `e` to **type schemes**. If `TE` maps `x` and `y` to `int`, `tc` finds `x+y : int`; if it maps `y` to `bool`, that is a type error.
- Variables can be bound to expressions whose inferred types contain type variables. To check `let x = [] in 4 :: x end`:
  1. check `[]` and get `'a1 list`;
  2. bind `x` to the type scheme `∀'a1. 'a1 list`;
  3. at each lookup of `x`, **instantiate** the bound variables with fresh ones. Checking `4 :: x` gives `x` the type `'a2 list`, and unifying `int list` with `'a2 list` binds `'a2 ↦ int`. Computed type: `int list`.
- A fresh instance at every lookup lets `x` be an `int list` in one place and an `int list list` in another.

*Animation, slide 4·S5-1 · Type environments and type schemes*
- The expression `x+y`. A round lens labelled `TE` passes over it under `barrelDistortion` (its only use in the series); through it, `x` and `y` bulge to show `int`. When `TE` maps `y` to `bool`, the `y` shows `bool` and the `+` turns red.
- The three steps for `let x = [] in 4 :: x end` then set as a numbered list, ending `int list`.

**S5.2: Using x twice**
- **Pause beat 12.** `let x = [] in (4::x)::x end`, with the last `x` instantiated to `'a3 list`. What is `'a3` bound to? Then the answer: `'a3 ↦ int list`. The element `4::x` is an `int list`, so the list it goes onto, `'a3 list`, must be an `int list list`. Computed: the expression's type is `int list list`, the first `x`'s instance is bound to `int`, and the second's to `int list`.
- That is **polymorphism**: once `x` is declared, its occurrences can have infinitely many types, `int list`, `bool list`, `int list list` and so on, all captured by `∀'a1. 'a1 list`. In ML a type scheme always has the form `∀α₁…αₙ.τ`, n ≥ 0. So far, every type variable in τ is among the αᵢ. Once functions arrive, that is no longer so.

*Animation, slide 4·S5-2 · Using x twice*
- Countdown: the question only; nothing moves.
- Answer: the scheme `∀'a1. 'a1 list` sends two instances to the two `x`s, `'a2 list` and `'a3 list`; `'a2 ↦ int` and `'a3 ↦ int list` pin beside them, and the type `int list list` sets.
- On "polymorphism", a row of types (`int list`, `bool list`, `int list list`) rolls out of the scheme under `waves` (its only use in the series).

**S5.3: The code**
```sml
signature TYPE =
sig
  ...
  type TypeScheme
  val instance: TypeScheme -> Type
  val close: Type -> TypeScheme
end
```
```sml
| Ex.DECLexpr(x, e1, e2) =>
    let val t1 = tc(TE, e1)
        val typeScheme = Ty.close(t1)
    in tc(TE.declare(x, typeScheme, TE), e2)
    end
| Ex.IDENTexpr x =>
    (Ty.instance(TE.retrieve(x, TE))
     handle TE.Retrieve _ =>
       raise TypeError(exp, "identifier " ^ x ^ " not declared"))
```
```sml
datatype TypeScheme = FORALL of tyvar list * Type

fun instance(FORALL(tyvars, ty)) =
  let val old_to_new_tyvars = map (fn tv => (tv, freshTyvar())) tyvars
      exception Find
      fun find(tv, []) = raise Find
        | find(tv, (tv', new_tv)::rest) =
            if tv = tv' then new_tv else find(tv, rest)
      fun ty_instance INT = INT
        | ty_instance BOOL = BOOL
        | ty_instance (LIST t) = LIST(ty_instance t)
        | ty_instance (TYVAR tv) =
            TYVAR(find(tv, old_to_new_tyvars) handle Find => tv)
  in ty_instance ty
  end

fun close(ty) =
  let fun fv(INT) = []
        | fv(BOOL) = []
        | fv(LIST t) = fv(t)
        | fv(TYVAR tv) = [tv]
  in FORALL(fv ty, ty)
  end
```
- The checker gets a new parameter, `structure TE: ENVIRONMENT`, whose signature was already there for the evaluator's use. `close` quantifies **every** type variable, which is right only while there are no `fn`s. Computed:
  - an undeclared identifier gives `"identifier y not declared"`;
  - `let x = [] in x + 1 end` gives `"expected int"`.

*Animation, slide 4·S5-3 · The code*
- On "close", the free type variables of `t1` slide left into the brackets of the `∀` binder. On "instance", each bound variable in a scheme is replaced by a freshly numbered one, the numbers ticking up.
- The two computed error replies type in last.

## P4 S6. Where it goes next (~1 min) *[§4.4 end, §4.5]*

**S6.1: The next steps**
- `if … then … else` is the easy next extension.
- Functions, `fn` and application, are the hard one:
  - arrow types, with constructors and destructors;
  - `close` must take the type environment too, and quantify only the type variables not free in it;
  - a lambda's parameter is bound to a trivial scheme, a fresh type variable with nothing quantified, so the environment now holds free type variables;
  - `tc` must return a substitution as well as a type, composing them as it checks subexpressions;
  - unification must handle arrows.
- Credits: Nick Rothwell wrote the parser, the evaluator and their signatures.

*Animation, slide 4·S6-1 · The next steps*
- A small map of the type checker: the parts built so far are sharp. On "if … then … else", its piece sets sharp beside them. On "functions", the five pieces still needed appear at the map's edge, pixelated under `radialProgressivePixelate` (its only use in the series), worst at the rim.
- The credit to Nick Rothwell sets as a caption.

**S6.2: Close**
- Four versions, and the signatures never changed. The interpreter functor was written once. The type checker gained lists, then let-polymorphism. The types were swapped for an imperative implementation and back, without the checker noticing.

*Animation, slide 4·S6-2 · Close*
- The `TYPE` and `TYPECHECKER` signatures sit as a fixed header. Four version columns slide past beneath it (V1–V4), and the header never moves.

---

## Storyboard notes, Part 1 · *Heaps of Anything* (2026-12-10)

The storyboard is `part1/storyboard/index.html`:
- **Scenes.** 16 scenes in 5 chapters.
- **Stills.** 103 stills, frames of the video itself: one per narration cue, plus each scene's end state.
- **Running time.** 12:17 by the script estimate, which assumes 14.3 characters per second and runs fast. At the voice's real pace of about 12.3 characters per second, the 9,343 narrated characters take about 12:40, and the whole video about 13:10 with the three 4 s pauses, chapter cards and scene gaps.
- **The project.** It is `part1/video/`, built from the *Logic Plus Control* kit. It is the series kit: Parts 2–4 copy it.

### Narration
- **Where it lives.** Written as data in `video/src/script/p1.mjs`. It has `{cue}` marks and a `<gap 4>` at each of the three pause beats: S0105, S0203 and S0302.
- **Spoken forms.** Listed in a comment at the top of `src/script.mjs`. ML is "M L"; `leq` is "L E Q" in code and "less-or-equal" in prose. `HEAP` is "Heap in capitals" on first mention. On screen, ML is always written "ML".
- **Length.**
  - The narration is about 9,300 characters, shorter than the outline's 19 minutes.
  - Every beat's points are kept, and nothing was dropped to save time.
  - Some examples are shown rather than read: the comparison table, the full `HEAP` and the functor listing, the computed replies.
  - If more length is wanted, the room is in S0001 and S0201.
- **Order changes.**
  - S0104 says `initHeap 3` before `let` and scope, so the narration follows the animation's order of events.
  - S0106 states "top r is the smallest in r" before "taken only when", for the same reason.

### Every value is computed
- **The heap engine.** `video/src/heap.ts` ports `check/p1_heaps.ml` to TypeScript: `makeHeap(leq, initial)` is the functor. It gives `top`, `depth`, `isHeap`, `initHeap`, `replace` and `insert`, plus `replaceTrace`, which records each comparison of `insert`. The instances are `IntH`, `StrH` (first-character codes), `MaxH` (`>=`) and `HeapH` (heaps ordered by their tops).
- **The check.** `part1/check/heap-test.ts` runs the engine and compares it with `check/p1_heaps.expected`: **21/21 lines match**. Run it with `node part1/check/run-heap-test.mjs`.
- **What comes from the engine.** Every tree, item, reply and tag on screen:
  - `replace` moves its discs and prints `min = 9`, then `10 ≤ 15: stays`;
  - `t2` is `N(10, L 11, N(15, L 17, L 20))`;
  - the depth badges;
  - `initHeap 3`, and `L 0` and `(0, L 20)`;
  - the string heap's `" "`, `"abe"`, `"man"` and the codes 32, 97 and 109;
  - the max-heap's outs, 0 then 3, and `9 on top`;
  - the heap of heaps.
- **Listings.** `video/src/code.ts` holds the listings, copied from the outline.
- **Reply types.** The types in replies are the true types: `int`, `bool`, `tree`, `Heap.tree`, `int * Heap.tree`. How a particular system abbreviates them may differ.

### Changes from the per-slide animations
- **1·S0-1.**
  - The cabinet labels (`ISAM 1–4`) are invented, so the cabinet is tagged *illustration*.
  - The COBOL row of the table appears with the Pascal row, on "Pascal", which is when the table first appears.
- **1·S1-1.** The blinking prompt sits in a small terminal box, as a block caret that blinks once. A *priority queues: p ≤ q* caption appears when the narration reaches priority queues.
- **1·S1-2.** The term is shown above the tree as `t = N(7, …)`. The tree stays dim until the reading cursor closes each span.
- **1·S1-3.**
  - "With 5 in place of 9": the `isHeap` exchange's argument changes to the literal tree `N(7, L 11, N(5, L 17, L 15))` and its reply flips to `false`. Writing `isHeap t` would be wrong, because `t` is unchanged.
  - The depth badges dim once `isHeap` begins.
- **1·S1-4.**
  - `snowFall` falls over the empty tree, and the zeros settle in drops: leaves first, then the two inner nodes, then the root.
  - The `initHeap 0` reply is shown as `uncaught exception InitHeap`, with the caption *uncaught: it reaches the top level*.
- **1·S1-5.**
  - The discs move on the spoken words "rises" and "stops". In the answer they move on "rises", "rises" and "settles".
  - The stop tag reads `10 ≤ 15: stays`. The outline's `min(17, 15)` is shown as the computed min, 15.
- **1·S1-6.** The chain gains two more lines on the words "either" and "nor": `top l ≤ everything left in l` and `top l < i`. That last is strict, since `i` went down only because it was bigger than the min. A closing caption reads *so the new node is still a heap*.
- **1·S2-1.**
  - The wrap starts loose and shrinks onto the listing. The `structure Heap = struct … end` lines fade in as it closes.
  - The two calls (`smallHeap`, `replace`) are shown as exchanges at the right.
- **1·S2-2.**
  - For `datatype` and `exception`, the specification is the same as the declaration, so nothing evaporates.
  - After the drift, a dimmed copy of the structure returns at the left, so "Heap matches HEAP" has both sides.
- **1·S2-3.**
  - The dropped lines are drawn on a second, identical layer, and `levels` pulls that layer to black.
  - `datatype tree` then loses its "data" and reads `type tree`.
  - The answer shows the short `HEAP` at the right, with the faint `= int` that brightens on "seven".
  - The `:>` sentence is a caption.
- **1·S3-1.**
  - The structure's `val t = …` line is left out of the structure being morphed: it is a test value, not part of the heap.
  - Its `val initial = 0` collapses away on the cue where both `initial`s become `Item.initial`.
  - The functor is set in two columns at 21 px.
- **1·S3-2.**
  - The answer puts `: item * item -> item` beside `max`.
  - `whiteNoise` bursts and then hisses on `max(depth l, depth r)` until `intmax` replaces it.
  - The `intmax` declaration is then shown under the listing.
- **1·S3-3.**
  - The argument is a small `StringItem` piece with a tab, plugged into the functor's notch. Its full listing is shown above.
  - "Every `item` re-sets as `string`" runs over the three body lines that mention `item`.
  - Each string's first character code is captioned `first code 32` (97, 109) rather than as `ord`: today `ord` takes a character.
- **1·S3-4.**
  - The max-heap item structure (`fun leq(p: item, q) = p >= q`) is tagged *for example*.
  - For `mirror`, see Pitfalls: the sign slides into a mirror line at the right edge of its window, and its reflection comes back out.
  - The heaps of heaps are computed and tagged *for example*. Each is built by `replace` from `initHeap 2`: `A = N(3, L 6, L 4)`, `B = N(8, L 12, L 9)` and `C = N(5, L 6, L 7)`. Filling the heap of heaps with A, B, C gives `N(A, L C, L B)`, with tops 3, 5 and 8.
- **1·S4-1.**
  - The fifth frame shows the functor's notched shape over three small heaps from it: integers, the string `"man"`, and the max-heap.
  - The core and modules lists are captions under the underlines.

### Heavy effects, as placed

| Effect | Scene | What it shows |
|---|---|---|
| `xyTranslate` | S0001 | the endless character stream; it stops on "Pascal" |
| `snowFall` | S0104 | zeros settling into `initHeap 3`'s nodes |
| `shrinkwrap` | S0201 | the declarations packed into `Heap` |
| `levels` | S0203 | the dropped components clipped to black |
| `whiteNoise` | S0302 | the fault beat, `max` on an `int` |
| `mirror` | S0304 | `≤` turning into `≥` |

Each is used once.

### Series kit (for Parts 2–4)
- **What to copy.** Copy `part1/video` and keep `kit.tsx`, `chrome.tsx`, `lib.tsx`, `motifs.tsx`, `timeline.mjs` and `tools/`. Replace `src/script/`, `src/code.ts`, `src/heap.ts` (Part 1's engine) and `src/scenes/`.
- **Per-part settings.** `script.mjs` exports `TITLE` and `SLUG`: the storyboard heading and the output file names read them.
- **What `motifs.tsx` provides:**
  - `paintSml`, the SML colouring: reserved words bold violet, numbers amber, strings green, type variables gold, comments dim italic;
  - `SmlListing`, which handles `- ` input lines, `> ` reply lines, `hl`, `show(i)` typing, `diff` bars and per-line `line(i)` overrides;
  - `lineY`/`colX`, the overlay geometry;
  - `Sml1`, one line of code;
  - `Exchange`, which types `- input` and sets `> reply`;
  - `HeapTree`, `treePos` and `Disc`: trees from computed terms, and item discs that move between slots;
  - `ModShape`, the series' module shapes: structure solid, signature dashed, functor with a notch, argument with a tab;
  - `Mark` (✓/✗), `Fx`, `Illus`, `Lab` and `Mono`;
  - `wordAt`.
- **Pause beats.** `Question` is the pause-beat card, in `scenes/common.tsx`. `wordF(id, word, nth)` there matches exact words by index.

### Pitfalls found
- **`HtmlInCanvas` must stay inside its clip.** It fails with "no cached paint record" when the canvas is moved so that its left edge sits outside an `overflow: hidden` window. A canvas that extends past the window's right edge is fine, as in *Logic Plus Control*. So `mirror` does the moving inside the canvas, not by moving the canvas.
- **`mirror` with `invert: true`** reflects the right half onto the left: the left half shows the right half reflected.
- **Opaque nodes.** Tree nodes need an opaque base under their translucent fill, or the edges show through them.

## Video notes, Part 1 (2026-12-10)

- **The video.** `part1/out/ml-in-the-large-1-heaps-of-anything.mp4`, named from the kit's `SLUG`.
  - It runs **11:52**. Its narration, eleven_v4 with the Clyde voice, runs 11:34, including the three 4 s pauses.
  - The local player is `part1/deck/`: `index.html` (titled *Heaps of Anything*), `video.mp4` as a hard link, `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`. The srt and `chapters.txt` are in `part1/out/`.
- **Chapters.**

  | Starts | Chapter |
  |---|---|
  | 0:00 | Cold open |
  | 1:27 | The core language, by heap |
  | 5:55 | Structures and signatures |
  | 8:25 | Functors |
  | 11:14 | Close |

- **Pace.** The voice actually spoke at **13.7 characters per second**: 9,343 characters in 682 s of speech. That is faster than *Logic Plus Control*'s 12.3, so the video is shorter than the storyboard's 13:10 estimate.
- **STT check.** It flagged two scenes, and both are only how the transcriber writes things:
  - S0301 (similarity 0.905): "L E Q" is transcribed as "leq", and "Item dot item" as "Item.item".
  - S0303 (0.867): the numbers come back as digits, and "A B E" as "ABE".

  Listening by transcript turned up no mispronunciations or repeated words, so no scene was regenerated.
- **Fixes after voicing.** Two scenes now move on spoken words instead of fixed frame offsets, so they follow the real audio:
  - S0303: the leaf changes on "single" and "man", and the second `out` label appears on the second "out".
  - S0304: the max-heap takes its 3 on "three" and its 9 on "nine".

  Every scene's end state was checked on the as-voiced stills. The storyboard was restilled "as voiced": 11:52.
- **Checking the MP4.** Frames were taken from the MP4 itself:
  - all three countdowns, 2 s before each answer: they show only the question, its code and the ring, and nothing has given the answer away;
  - every scene's end frame;
  - mid-effect frames for `xyTranslate`, `snowFall`, `shrinkwrap`, `levels`, `whiteNoise` and `mirror`.

  All were correct, so nothing was re-rendered.
- **Pitfalls.**
  - In zsh, `"$s:end"` is read as the `:e` modifier on `$s`. Write `${s}:end`.
  - `npx remotion ffmpeg -i file` without an output never exits. Read the duration from the timeline instead.

---

## Storyboard notes, Part 2 · *Signatures First* (2026-12-10)

The storyboard is `part2/storyboard/index.html`:
- **Scenes.** 19 scenes in 8 chapters, one per beat.
- **Stills.** 151 stills, frames of the video itself: one per narration cue, plus each scene's end state.
- **Running time.** 16:36 by the script estimate, which assumes 14.3 characters per second and runs fast. At the voice's real pace of about 12.3 characters per second, the 12,814 narrated characters take about 17:22, and the whole video about 18:00 with the three 4 s pauses, seven chapter bumpers and the scene gaps. The outline asked for about 19 minutes.
- **Thumbnail.** `part2/out/thumbnail.png`: the title, a dashed `OTable` signature and the notched functor shape.
- **The project.** It is `part2/video/`, copied from the Part 1 series kit. These files are unchanged: `kit.tsx`, `chrome.tsx`, `lib.tsx`, `motifs.tsx`, `timeline.mjs`, `tools/`, and `heap.ts`, which `motifs.tsx` imports a type from. Part 2's own files are:
  - `src/script/p2.mjs`;
  - `src/code.ts`;
  - `src/symtbl.ts`;
  - `src/scenes/a–f.tsx`;
  - `src/scenes/common.tsx`;
  - `src/scenes/thumb.tsx`.

### Narration
- **Where it lives.** Written as data in `video/src/script/p2.mjs`. It has `{cue}` marks and a `<gap 4>` at each of the three pause beats: S0303 (pause 4), S0501 (pause 5) and S0602 (pause 6).
- **Spoken forms.** Listed in a comment at the top of `src/script.mjs`:
  - "O table" and "T table";
  - "Sym table" and "the Sym table functor";
  - "Int map" and "Fast int map";
  - "eq type" and "T B L";
  - "colon greater-than";
  - every long identifier read with "dot";
  - "A B" and "C D";
  - "square root".
- **Length.** Every point in the outline is kept. Nothing was cut from the outline's cut-order list (S6.3, S7.2's first listing, Pebble), because the narration already fits.
- **Shown rather than read.**
  - The listings.
  - The toy run's four `update` calls and their lookups.
  - The `use` lines.
  - The result signature with the actual types.
- **No reference to "Lecture 2", "the exercise" or anything outside the video.** The outline's worked answers (the parameter signatures and `update`, and the broken build) are given as plain steps and as a question.

### Every value is computed
- **The symbol-table engine.** `video/src/symtbl.ts` is a TypeScript port of the symbol table in `check/snippets.py`:
  - `SymTblFct` over `FastIntMap`, an association list whose `update` conses on the front;
  - `Identifier`, whose toy hash is the length of the symbol.

  It provides `update`, `lookup`, and `trace`, which records the hash, the bucket, where `find` matched, and which exception was raised first. It also provides the bucket view.
- **The check.** `part2/check/symtbl.ml` runs the same table in OCaml. `node part2/check/run-symtbl-test.mjs` compares the two: **12/12 lines match**. Run it with `node part2/check/run-symtbl-test.mjs`.
- **What comes from the engine.** Every bucket, pair, step and value on screen:
  - `"pi"` ↦ bucket 2;
  - after `pi`, `e`, `ab`, `cd`: bucket 1 is `[e]` and bucket 2 is `[cd, ab, pi]`;
  - `lookup(t, "pi")` finds `3.14159` as the third pair;
  - `"tau"` ↦ 3, where `IntMap.apply` raises `NotFound`, which becomes `Lookup`;
  - `lookup(t, "x")` raises `Lookup` from `find`;
  - `sqrt` of pi's value is `1.77245`, which equals the outline's checked value.
- **Listings.** `video/src/code.ts` holds them. Every listing is the outline's text character for character, as checked by a script against `OUTLINE.md`. The one exception is `SYMTBL_OT` (S0202), where the outline writes `structure SymTbl : OTable = struct ... end`. Its body is filled in from the `SymTbl : TTable` listing, so that `TBL` and `find` have something to grey out.
- **Accepted and rejected claims.** All of these are the outline's checked claims (`check/snippets.py`):
  - `find` hidden;
  - the sharing failure;
  - `"declared"` without `= string`;
  - the good build;
  - the broken build.

### Changes from the per-slide animations
- **2·S0-1.**
  - The three panels are the series' module shapes: structure solid, signature dashed, functor notched.
  - Each holds a six-line excerpt of the symbol table, cut with `...` as the outline's listings are.
  - "Cannot take functors": a dashed arrow from the functor panel into the notch of a second functor shape labelled *another functor*, struck out in red.
- **2·S0-2.**
  - The sack's list is nine declaration names of the symbol table, in a scrambled order, handwritten in Caveat. It is tagged *illustration*.
  - The bundles are *symbols*, *values* and *the table*.
  - A faint trace of the list stays on the sack after the items lift off.
  - "In the large": a module box `M1` holding only `g` and `h`, and a module that uses `M1.f`. The link between them is crossed: *no f in M1*.
- **2·S0-3.**
  - The two strata are filled with dots. On "Pebble" the boundary fades and the dots mix; on "stratified" they return.
  - The rising core phrase is `fun lookup ...`. It settles inside a structure outline.
  - The sinking structure is `structure SymTbl = ...`. It stops with its bottom on the boundary.
  - The three word pairs are set along the top.
- **2·S1-1.** `fisheye` bulges the middle layer and relaxes before `OTable` is written in, so the code is never warped. Each use of `Sym` and `Val` is outlined in place, and joined from the end of its line to the dashed ghost structure.
- **2·S1-2.**
  - The association list is the same four pairs, newest first. The pointer walks to `"pi"` in four steps.
  - The array has slots `0 … n`, and `"pi"` bounces off.
  - The card drops into bucket 2 from above, with `hash "pi" = 2` and a *toy hash: length* tag.
  - `TTable` sets below, its `datatype table` line lit.
- **2·S2-1.**
  - The table's internals are drawn as buckets 0–3 inside a `SymTbl` box. Only these are shown; the symbols have lengths 1–3.
  - The missing-bucket symbol is `"tau"`, which is computed. It is tagged *for example* rather than *illustration*.
  - The token waits below the empty bucket as `raise IntMap.NotFound`. It reads `raise Lookup` once it crosses the box's bottom border.
- **2·S2-2.**
  - Phase one is the constrained listing, with `TBL` and `find` greyed.
  - Phase two: one violet `struct ... end` block, *one environment*, with two tags hung on it, each headed by its binding line.
  - The `fun lookup ...` box lifts under `dropShadow`.
  - The `:>` note is a caption.
- **2·S3-1.**
  - The two listings stand side by side with every `IntMap.`, `Val.` and `Sym.` underlined in dashed red.
  - On "functor" the lines move into place as the functor's result signature and body, and the headers fade.
  - The parameter lines write in on "Int map", "Val" and "Sym". Each turns its identifier's underlines solid green throughout.
- **2·S3-2.** The cards light in turn: `IntMapSig`, `ValSig`, then the `eqtype` line, then the `empty` lines in both listings. The toy run is drawn on buckets 0–3:
  - each `update` call is listed;
  - every chip ticks green on "each lookup";
  - the absent symbol is `"x"`, which raises `Lookup`.
- **2·S3-3.**
  - The functor is a notched shape with three dashed slots; the argument structures slide into them.
  - The answer's holes are dashed boxes sized for the actual types.
  - `↑ string` and `↑ real` are set under the listing card, pointing up at the holes. Set under the holes, they would have read as `end = string`.
- **2·S4-1.** `Val` and `Sym` wait left of the table's box with straight arrows into its wall. On "contains" they slide inside. `SymTblSig` lights its two `structure` lines, and the functor lights `structure Val = Val` and `structure Sym = Sym`.
- **2·S5-1.**
  - The answer sets the two types as `next:  Lex.Sym.sym` and `wants: SymTbl.Sym.sym`, prefixes tinted teal and amber. The caption under the parameter diagram reads *nothing says the two Syms are one*.
  - `magnify` is a small lens that reads along the first type, then the second.
  - The parameter diagram returns with the two `Sym` boxes tinted and nothing drawn between them.
- **2·S5-2.** The barriers above slots 2 and 3 are red bars. Each disappears as its token drops in and turns green.
- **2·S6-1.**
  - The unnamed `IntMapFct()` block is labelled *(unnamed)*.
  - The traced wires are teal for `TTable.Sym` and amber for `Lex.Sym`, and the `Sym` block glows where they meet.
  - The listing lights each declaration as its block drops.
- **2·S6-2.** The two `SymFct()` blocks are teal and amber. The *two applications* caption is set under the listing.
- **2·S6-3.**
  - `ParseFct`'s five `use` lines are from the listing.
  - Which files `SymTblFct` (three) and `LexFct` (two) read is an example, tagged *for example*.
  - The crossed-out copies read *a copy of signature SymSig*.
- **2·S7-1.**
  - `SmallTbl`'s contents stay `sig ... end`, as the source writes it.
  - "Each functor asks for just the signature it uses" is shown with two functors, tagged *for example*: `UseTbl(structure T: SmallTbl)` lights the inner card, and `DebugTbl(structure T: BigTbl)` the outer frame.
- **2·S7-2.**
  - `curves` pulls the midtones down in six steps as the six names light in the `open` line.
  - Six arrows, each with a `?`, draw out from the end of the `lookup` line.
  - The closing point, signatures and functors only, is a green caption box.
- **2·S7-3.** The five icons are small SVGs: the bulged middle layer, `Sym` with a solid green underline, nested boxes, a token in a slot with a tick, and a three-block board.

### Heavy effects, as placed

| Effect | Scene | What it shows |
|---|---|---|
| `burlap` | S0002 | the bottom-up program as a list on a sack |
| `fisheye` | S0101 | starting in the middle layer |
| `dropShadow` | S0202 | the one `lookup` function behind two views |
| `magnify` | S0501 | the two different `Sym` prefixes |
| `curves` | S0702 | the code darkening as `open`s pile up |

Each is used once, as the outline places it.

### Recurring elements
- **The hash buckets.** `BucketRow` and `BucketPairs` in `scenes/common.tsx`, used in S0102, S0201 and S0302.
- **The build board.** `BuildBoard`, used in S0601 and S0602. Part 4 calls it back in 4·S2-2, so copy it from here.

Part 1's module shapes (`ModShape`), listing (`SmlListing`) and `Question` card are reused unchanged.

### Pitfalls found
- **Paths drawn by moving their endpoint.** A Bézier drawn by lerping its endpoint with fixed control points loops while it draws. `DPath` in `common.tsx` draws with `pathLength={1}` and a dash offset instead.
- **Whitespace in flex containers.** `paintSml`'s spans lose their spaces when they are direct children of a flex container: `fun lookup` became `funlookup`. Wrap them in a `white-space: pre` span.
- **`magnify`'s `size`** is a radius in pixels of the canvas. A lens bigger than the line spacing magnifies two lines into each other.
- **`burlap`** textures only the painted pixels of its canvas, so a sack shape under it reads as cloth with the background untouched.

## Video notes, Part 2 · *Signatures First* (2026-12-10)

- **The video.** `part2/out/ml-in-the-large-2-signatures-first.mp4` runs **15:08** (908.2 s) and has 8 chapters. Narration is 14:44 (884.0 s): eleven_v4, Clyde, all 19 scenes real.
- **Pace.** 12,814 spoken characters (12,838 billed) took 884 s, about **14.5 characters per second**. That is much faster than the 12.3 the brief assumed, so the video came in at 15:08 rather than the ~18 estimated.
- **Chapters:**

  | Starts | Chapter |
  |---|---|
  | 0:00 | Cold open |
  | 2:40 | Sketch with signatures |
  | 4:11 | A structure, and different views of it |
  | 5:54 | Functors close the gaps |
  | 8:43 | Substructures |
  | 9:27 | Sharing |
  | 11:19 | Building the system |
  | 13:05 | Style |

- **Files written:**
  - `out/chapters.txt`, `out/ml-in-the-large-2-signatures-first.srt` (284 cues) and `out/thumbnail.png`;
  - in `deck/`: `index.html` (title *Signatures First*), `chapters.js`, `video.json`, `captions.vtt`, `thumb.jpg`, and `video.mp4`, a hard link to the MP4.
- **STT check** (cache `$S/stt-cache-ml-in-the-large-p2.json`). Three scenes were flagged: S0101 (similarity 0.95), S0501 (0.95) and S0602 (0.90). All three flags are the intended repeated words in long identifiers read aloud ("Sym dot sym", "Lex dot Sym dot sym"). The transcripts match the script, so no fixes or regenerations were needed.
- **Fix after voicing.** S0603 opened with 18 s of narration over one static caption. Its two sentences are now set as they are spoken, the second on the word "even", with the session caveat under it.
- **Checked in the MP4.**
  - All 19 end frames.
  - The three countdowns (S0303, S0501, S0602): only the question and the ring show.
  - Frames from each heavy effect: burlap, fisheye, dropShadow, magnify, curves.
- **Pitfalls found.**
  - On a loaded machine, one `npx remotion ffmpeg` per frame took minutes each. Running one ffmpeg call with many `-ss … -i` inputs and `-map i:v` outputs, through `node node_modules/.bin/remotion ffmpeg`, pulled all 27 frames in one pass.
  - Stdout piped through `tail` stays empty until the command exits, so progress was watched by counting `public/audio/*.json`.

---

## Storyboard notes, Part 4 · *A Small ML in ML* (2026-12-10)

The storyboard is `part4/storyboard/index.html`:
- **Scenes.** 17 scenes in 7 chapters, one per outline beat.
- **Stills.** 116 stills, frames of the video itself: one per narration cue, plus each scene's end state.
- **Running time.** 14:58 by the script estimate, which assumes 14.3 characters per second and runs fast. At the voice's real pace of about 12.3 characters per second, the 11,463 narrated characters take about 15:32, and the whole video about 16:20 with the three 4 s pauses, chapter cards and scene gaps. That is under the outline's 19 minutes: no point was dropped, and nothing was padded.
- **The project.** It is `part4/video/`, copied from the series kit in `part1/video`. Kept unchanged: `kit.tsx`, `chrome.tsx`, `lib.tsx`, `motifs.tsx`, `timeline.mjs` and `tools/`. `heap.ts` stays only because `motifs.tsx` imports its `Tree` type. `node_modules` is an APFS clone of Part 1's.

### Narration
- **Where it lives.** Written as data in `video/src/script/p4.mjs`. It has `{cue}` marks and a `<gap 4>` at each of the three pause beats: S0203, S0302 and S0502.
- **Spoken forms.** Listed in a comment at the top of `src/script.mjs`. Examples:
  - `'a1` is "alpha one", `↦` is "maps to", `tc` is "T C";
  - `TYPE` is "Type, in capitals";
  - `[]` is "the empty list", `::` is "cons";
  - `"[1,2]"` is "the list one, two".
- **Shown rather than read.**
  - The grammar, the `EXPRESSION` datatype and the five-parameter `Interpreter` functor.
  - The build's seven declarations.
  - The `CONSexpr` code and both `Type` functors, read only by what they do.
  - The `instance`/`close` code.
- **Order changes.**
  - S0602 names the versions in their own order, V1 to V4. The outline puts the imperative swap after let-polymorphism.
  - S0601 opens with one sentence of its own ("That is as far as the type checker goes here"), so the map is on screen before "if … then … else".

### Every value is computed
- **The engine.** `video/src/minml.ts` is a TypeScript port of `check/minml.py`. It has:
  - Version 1's `tc1`;
  - Version 2/4's `tc` with trace, the unifier and `close`/`instance`;
  - `interpret`, with the source's handler order and message strings;
  - Version 1's evaluator;
  - a small parser for the strings on screen. The source's parser isn't printed; this one handles only the forms used.
- **The check.** `part4/check/minml-test.ts`, run with `node part4/check/run-minml-test.mjs`, runs all 19 claims of `minml.py` against the port, plus 7 more: `[ [4], [[5]] ]`'s reply, the S1–S4 order, the scheme, the `TE` cases, the parse of `"1+2"` and the unifier. **26/26 pass**, and `minml.py` itself still passes 19/19.
- **What comes from the engine:**
  - every `interpret` reply: the four Version 1 replies, `[1,2]` with `tc` on and off, `[ [4], [[5]] ]`, and the two Version 4 errors;
  - the tree for `"1+2"` and its printed form `SUMexpr(NUMBERexpr 1, NUMBERexpr 2)`;
  - `'a ↦ int` for `[] = [9]`;
  - the names `'a1`–`'a4` (the four `[]`s in the order the checker meets them), their bindings, and the order the bindings become known, which gives S1–S4;
  - `int list ≠ int list list` in the bad list;
  - `x + y : int`, and the `bool` type error;
  - both `let` examples, with their instances and bindings;
  - the scheme, `close`, and `instance` numbering;
  - the three instances rolled out of the scheme (`int list`, `bool list`, `int list list`);
  - the thumbnail's `int list list list`.
- **Small ports in the scene files:**
  - Version 1's `unTypeInt` (S0201: on a `BOOL` it raises `Type`);
  - Version 2's `mkSubst(2, INT)` arrows (S0303);
  - `ImpType`'s `mkSubst` and `prType` (S0401: `"a?"` before, `"int"` after).
- **Listings.** `video/src/code.ts` was generated from the outline's Part 4 code blocks, character for character.

### Changes from the per-slide animations
- **4·S0-1.** The four refresher lines each get a small module shape:
  - structure solid, signature dashed and functor notched, as in the series kit's `ModShape`;
  - sharing as two boxes joined by `=`.

  The Mini ML features tick on their spoken words. *Declaring types or datatypes* greys and is struck on "cannot".
- **4·S0-2.**
  - Two captions, *both start tiny, and grow in steps* and *developed independently: signatures fixed*, set on their sentences.
  - The toggles flick off together, a few frames apart, and back on.
- **4·S1-1.**
  - `INTERPRETER` and the grammar give way to the `EXPRESSION` listing on "one datatype". The characters of `"1+2"` lift into the computed tree about a second later, on the next sentence.
  - The `SUMexpr` and `NUMBERexpr` lines are marked.
  - On "let", the `DECLexpr` line lights, with the caption *a let: the name, the bound expression, the body*.
- **4·S1-2.**
  - Each parameter box carries chips for its components. On "agree", the three expression chips take one colour (gold). Then, beyond the outline, `TyCh.Type`/`Ty.Type` take teal and `Evaluator.Val`/`Value.Value` take violet, because the narration also names the second sharing.
  - The `handle` rows: three have computed example inputs and replies (`[1,2]` with `tc` off, `[1,2]`, and `[ [4], [[5]] ]` tagged *once lists exist*). Version 1 can't produce a `TypeError`.
  - `Value.Value`, `Syntax` and `Lexical` show only their rule. Their messages depend on the parser and evaluator, which the source doesn't print.
- **4·S2-1.** The sealed box is hatched gold with four hatches.
  - An `int` enters by `mkTypeInt` and becomes a sealed `Type` capsule.
  - A capsule showing a faint `BOOL` stops at `unTypeInt`'s shut, red-lit hatch, and `raise Type` sets beneath the box.
  - On "depends", a notched `TypeChecker` shape with its two parameters appears.
- **4·S2-2.**
  - The checker listing highlights the `NUMBERexpr`, `SUMexpr` and `checkIntBin`, and the not-implemented lines, in turn. `Version 1's types` sets beside it.
  - The build board is drawn by this part (`scenes/common.tsx` `BuildBoard`), because Part 2 was being built in parallel. **When both exist, match Part 4's board to Part 2's board style** so the callback reads.
  - On the replies, the board shrinks to the top right and stays.
  - The replies are shown as `> val it = "…" : string`. `tc := false;` is typed with no reply, and a small `tc` toggle beside it flicks off.
- **4·S2-3.**
  - The answer replaces the question with the wire.
  - When `tc` flicks off, the `"[1,2]"` token restarts from the syntax tree down the evaluator branch, rather than travelling back.
  - The caption *the type is worked out before the value* sets with the first reply.
- **4·S3-1.**
  - Two small examples precede the expression: `true : bool` *from the expression* and `1+2 : int` *from its parts*, both computed.
  - The `'a` tile sits under `[]`, slides over `[9]`'s `int`, fills and returns.
  - `unification` and its Prolog caption set on their own cue.
- **4·S3-2.**
  - The question card holds the expression.
  - Each `[]` in the cons rewrite gets its `'aN` pin as the narration reaches it.
  - Each S strip sets on the spoken "S".
  - The bad case runs at the right, with the remaining content dimmed. The S4 strip is red and crossed, and the computed reply follows.
- **4·S3-3.**
  - The new `TYPE` lines type in on a green bar: the variables first, the substitutions on "substitutions".
  - The `UNIFY` panel is hatched and closed, captioned *used, never opened*. On "parameter", `structure Unify: UNIFY` and `sharing Unify.Type = Ty` set beneath it.
  - Then the `CONSexpr` case (three highlight steps), then the `Type` functor.
  - The substitution arrows are straight, from `TYVAR 2`, `INT` and `LIST (TYVAR 2)` to their computed images, tagged *illustration*.
- **4·S4-1.**
  - The `TYPE` slot is a dashed gold frame; the old `Type` functor fills it.
  - `cornerPin` warps a full-width canvas, holding the `ImpType` panel at the slot's place, from a small turned quad near the top right to the identity. Four gold pins flash at the slot's corners on landing. After landing, a plain listing with the same geometry takes over, so it can highlight lines.
  - The type checker and unification shapes are wired to the slot (*sees only TYPE*) and never move. On "Neither…", they get ✓ marks and *unchanged: both systems build side by side*.
  - The `ref NONE` → `ref (SOME int)` cell also shows `prType` and `on(S, t) = t`.
- **4·S4-2.**
  - `halftone` (solid, ink dots) prints the page's text and shading over a paper panel. The source-colour mode turned the page dark and unreadable.
  - The page's wording is a paraphrase, not a quotation, and is tagged *illustration* and *reported, 1989; not re-run*.
  - The lesson is a caption.
  - The callback slot is a static, scaled copy of S0401's end state, with two captions naming why switching was cheap.
- **4·S5-1.**
  - The lens is a 300 px circle: an `HtmlInCanvas` under `barrelDistortion` (0.55) inside a round clip. It shows a second layer of `x + y` with the types under the variables.
  - The `TE` table at the right changes `y` to `bool`; the `+` turns red; the computed error sets.
  - The three steps then set as a numbered list.
- **4·S5-2.**
  - The answer draws curves from the scheme to both `x`s. Their instance labels sit on two staggered rows, because the `x`s are four characters apart.
  - The asked-about pin, `'a3 ↦ int list`, sets first; `'a2 ↦ int` on "first"; the type on "whole".
  - `waves` (masked to the text's alpha, offset scrolling) colours the three instances as they roll out of the scheme into a row.
  - The general form `∀α₁ … αₙ. τ` sets as a caption.
- **4·S5-3.**
  - `close` is shown as `∀ ____ . 'a1 list`, with `'a1` arcing into the blank.
  - `instance` shows `→ 'a2 list`, then `→ 'a3 list` with *next lookup, next number*. Both are computed by `instance(scheme, n)`.
  - The two error exchanges replace these at the bottom.
- **4·S6-1.**
  - The map holds the eight built pieces and the green `if … then … else`.
  - The five needed pieces appear on their spoken words at the rim, under `radialProgressivePixelate`. The end block size was lowered to 16, so the pieces stay recognisable as words while still blurred.
  - A caption *still to build: functions, fn and application* sets on "functions". The credit is a caption.
- **4·S6-2.**
  - The header is two dashed signature shapes and *never changed*.
  - The four version cards slide so that the one being spoken of sits in the middle.

### Heavy effects, as placed

| Effect | Scene | What it shows |
|---|---|---|
| `cornerPin` | S0401 | `ImpType` pinned onto the old `Type` functor's corners |
| `halftone` | S0402 | the reported 1989 measurement, printed |
| `barrelDistortion` | S0501 | the type environment as a lens |
| `waves` | S0502 | one scheme rolling out many types |
| `radialProgressivePixelate` | S0601 | the pieces not yet built |

Each is used once.

### Series elements reused
- **From the kit's `motifs.tsx`:** `SmlListing`, `Sml1`, `Exchange`, `ModShape`, `Mark`, `Fx`, `Illus`, `Lab`, `Mono`, `paintSml`.
- **New in `part4/video/src/scenes/common.tsx`:**
  - `Wire` (the interpreter's wire) and `Toggle`, the recurring `tc`/`eval` element: S0002, S0203, and the small toggle in S0202;
  - `AstTree`/`astPos`;
  - `BuildBoard`;
  - `Reply`, `Strike`;
  - Part 1's `wordF` and `Question`.

### Pitfalls found
- **Words, not the spoken spelling.**
  - Spelled-out names are separate words in the timing: `tc`, spoken "T C", is the words `T` and `C`. Look up `wordF(id, 't')`, not `'tc'`.
  - Check `nth` for common words: "two" first occurs in "two constructors", before "two times three".
- **`halftone` with `colorMode: 'source'`** draws its dots over black, so a light page goes dark. For a printed look, put the paper outside the canvas and use `solid` ink dots.
- **A flex row with mixed text and spans** spaces every fragment by `gap`. Wrap the text in one span.
- **Checked by frame:** all three countdowns (S0203, S0302, S0502) show only the question and the ring. The thumbnail (`scenes/thumb.tsx`) renders.

## Video notes, Part 4 (2026-12-10)

- **The video.** `part4/out/ml-in-the-large-4-a-small-ml-in-ml.mp4`, **14:06**. Narration is 13:45 (824.8 s), eleven_v4 with Clyde. Deck: `part4/deck/` (`index.html`, `video.mp4` hard link, `thumb.jpg`, `chapters.js`, `video.json`, `captions.vtt`). Also written: `out/chapters.txt`, `out/ml-in-the-large-4-a-small-ml-in-ml.srt` (258 cues) and `out/thumbnail.png`.
- **Chapters.**

  | Start | Chapter |
  |---|---|
  | 0:00 | Cold open |
  | 1:22 | The pieces |
  | 2:52 | Version 1: the bare type checker |
  | 5:01 | Version 2: lists and unification |
  | 8:23 | Version 3: same signatures, different types |
  | 9:56 | Version 4: variables and let |
  | 13:01 | Where it goes next |

- **Real pace.** 11,463 characters in 824.8 s: **13.9 characters a second**. That is faster than the 12.3 the storyboard planned with, so the video is shorter than the storyboard's 16-minute estimate.
- **STT check.** 17 scenes; lowest similarity 0.931, from digits spelled as words. One flag: S0501 for "alpha" repeating. It is a false positive, from "alpha one, alpha one list". No narration changes.
- **Fixes after voicing.**
  - **S0102 handler rows.** The six rows lit 34 frames apart, so in the voiced scene the last row (`TyCh.TypeError`) never appeared. Their spacing now fits the scene's real length.
  - **S0202 build board.** Part 2's storyboard was finished by then, so S0202 now uses Part 2's `BuildBoard`, copied into `scenes/common.tsx` (Part 2 untouched):
    - rows from top to bottom, with wires from an argument's bottom edge to its user's top edge;
    - per-structure colours and the *THE BUILD BOARD* label;
    - `Interpreter` tinted gold on `open`.
- **Checked in the MP4:**
  - every scene's end frame;
  - all three countdowns: only the question and the ring;
  - S0203's first reply;
  - mid-effect frames for `cornerPin` (in flight), `halftone`, `barrelDistortion`, `waves` and `radialProgressivePixelate`.
- **Pitfall.** Animations that step through a list on a fixed beat (here every 34 frames) can run past a voiced scene's end. Space the steps by the scene's real length.

---

## Storyboard notes, Part 3 · *Same Name, Same Type* (2026-12-10)

The storyboard is `part3/storyboard/index.html`:
- **Scenes.** 17 scenes in 9 chapters, one per outline beat.
- **Stills.** 118 stills, frames of the video itself: one per narration cue, plus each scene's end state.
- **Running time.** 15:09 by the script estimate, which assumes 14.3 characters per second and runs fast. At the voice's real pace of about 12.3 characters per second, the 11,580 narrated characters take about 15:41, and the whole video about 16:20 with the three 4 s pauses, the chapter cards and the scene gaps. The outline planned ~20 min; nothing was cut (see Narration).
- **Thumbnail.** `scenes/thumb.tsx`, rendered to `part3/out/thumbnail.png`: the title over two `datatype stack` lines decorated `t1` and `t23`, with ≠.
- **The project.** It is `part3/video/`, copied from the series kit in `part1/video/`. `kit.tsx`, `chrome.tsx`, `lib.tsx`, `motifs.tsx`, `timeline.mjs` and `tools/` are Part 1's, unchanged. Part 1's `heap.ts` is gone; `script/`, `code.ts` and `scenes/` are this part's own.

### Narration
- **Where it lives.** Written as data in `video/src/script/p3.mjs`. It has `{cue}` marks and a `<gap 4>` at each of the three pause beats: S0102 (pause 7), S0502 (pause 8) and S0603 (pause 9).
- **Spoken forms.** Listed in a comment at the top of `src/script.mjs`, from the outline's pronunciation table. Names are read as "n one", "t twenty-three"; `'a` is "alpha"; identifiers are read as words ("Stack User One", "Stack Fct Prime", "Transp Sig", "Odd Str", "Sym Tbl"). Test "Transp", "Odd Str", "Fct" and "Tbl" before the final voice; fall-backs are in the comment. The screen shows the identifiers either way.
- **Length.** About 11,600 characters. Every point of every beat is kept. The outline's ~20 min assumed more read-out text; here the decorated listings, the realisations, the grid and the equations are shown rather than read. No cut from the outline's cut order was needed. If more length is wanted, the room is in S0101 (only four sentences) and S0703.
- **Wording.** "This video" is used in S0001–S0002 for the refresher's framing; no source, part or other video is mentioned. The S0.1 refresher is stated in four lines, as the outline asks.

### Every value is computed
- **The names model.** `video/src/names.ts` ports `check/names.py` to TypeScript and extends it:
  - a name supply that hands out the labels the video shows (n1, t1, n2, n38, t23, n7, n8, n9…) and refuses any label twice, so every "fresh" claim is checked;
  - generative `struct`/`datatype`, aliases, nullary functor applications, external names (`MyPervasives`);
  - `match(structure, signature)`: realisation of the signature's bound names, cutting down (forgotten components, instantiated polymorphism), and the `type`/`datatype` rule;
  - the constraint's view of `Tree` (`Tree.intTree = int Tree.tree`), `Sym`/`NewSym` under `SymSig`, both `SymDir` versions, and the S0.2 gloss;
  - `namesOf(listing)`: bound and free names read off a decorated listing.
- **The check.** `part3/check/names-test.ts` runs the model against the 17 answers `check/names.py` asserts, plus 22 Part 3 claims (realisations, forgotten components, `'a ↦ int`, the 2×2 type/datatype table, `"ad"`, the gloss, the bound/free lists, and that the decorated listings strip to the outline's plain ones). **39/39 pass.** Run it with `node part3/check/run-names-test.mjs`.
- **What comes from the model.** Every tick and cross, every realisation (`{m1 ↦ n1, s1 ↦ int, s2 ↦ t1}`, `{m1 ↦ n1, s1 ↦ int}`, `{m1 ↦ n1, s1 ↦ t1, s2 ↦ int t1}`), the forgotten list `LEAF, NODE, max`, `depth`'s `'a t1 → int` becoming `int t1 → int`, WrongSig's two pulls (`int`, `bool`), the view of `Tree`, the chips of `Sym.sym` (`t1`) and `NewSym.sym` (`string`), `"ad"`, `Stack1.data : t7 ≠ Stack2.data : t8`, the three external-sharing answers (✗ ✓ ✓), and `Result.dir = string -> int`. Each scene that depends on a claim throws at load if the model disagrees.
- **Listings.** `video/src/code.ts` holds the listings, copied from the outline. Decorated listings write subscripts as `_{…}`; `plain()` strips them, and the test checks the stripped `Stack`, `StackUser1`, `StackUser2` equal the outline's undecorated listings.

### New pieces in the series kit (Part 3 only, in `src/deco.tsx`)
- `NameChip`: the series' name chip. Hollow dashed gold for a bound name (`m1`, `s1`), solid blue for a structure name (`n1`), solid teal for a type name (`t1`, `int`, `unit`).
- `DecoListing`: an SML card whose `_{…}` subscripts are set as chips. It is laid out absolutely, so `decoGeom` gives the centre of every chip and the x of every plain-text column. Overrides: `chip(k, j, name)` relabels or glows a chip, `subO(k)` fades a subscript, `hide` blanks a column range for an overlay, `wide` reserves room for a longer label (a realisation filling in place).
- Part 4 can reuse both if it decorates anything.

### Changes from the per-slide animations
- **3·S0-1.**
  - Each refresher line carries the series' module shape (`ModShape`): structure, signature, functor. The sharing line carries two `n1` chips joined by `=`.
  - `sharing SymTbl.Sym = Lex.Sym` is set large under the four lines, and its `=` enlarges there.
- **3·S0-2.**
  - The two `val` lines of each signature are double-spaced so the gloss sits under them. The gloss is computed by substituting `Identifier.sym ↦ string`, `Data.value ↦ real`.
  - A caption and ✓ say the gloss lines read the same.
  - *signature expression* labels the card. An *elaboration* arrow runs from a code line to its gloss, and *signature* labels the gloss.
  - The fan of faint copies is behind the right-hand signature, whose front copy is labelled *principal*. The last sentence is a two-line caption.
- **3·S1-1.** Arrows run from the `Stack1`/`Stack2` lines to the `Stack` panel. A caption, *the same spelling twice*, sits under the two highlighted `datatype` lines.
- **3·S1-2.**
  - `zigzag` (see Heavy effects) draws the `=` as two bands, the bar colour and the background colour with no gap. At amplitude 0 those are the two strokes of `=`. The amplitude then grows, so the strokes buckle and redden, and a slash turns the `=` into ≠.
  - The equations dim during the countdown, which shows only the question.
  - "Names, of two kinds" sets both kinds as chips. "string and Identifier.sym" draws both to one solid `string` chip, tagged *when sym is string*.
- **3·S2-1.**
  - The five generative declarations (`n1`, `t1`, `n2`, `n38`, `t23`) each claim a dot, which lights and flies to its subscript. Each claimed cell goes dark in the field.
  - `elt`'s `int` and `initStack`'s `t1` claim nothing and appear with their declaration.
  - The aliases `Stack1`/`Stack2` take no dot: a dashed arrow points each to `Stack`'s `n1`.
  - On "read the equations", the chips glow in pairs: the two `n1`s green, `n2`/`n38` red, `t1`/`t23` red.
- **3·S3-1.**
  - The listings are written for today's Standard ML (see Errors):
    - `TranspSig` has `type stack = Stack.stack`;
    - `Symbol` has `type value = int`.
  - The bound and free lists under each card are read off the decorated listing.
  - The parser's decoration is a small tree: `m` (bound) with `sym s1` and `hash s1 → int`, and `Lex.Sym` and `Tbl.Sym` both pointing to the one `m`.
- **3·S4-1.**
  - The grid is a table under the two listings, ruled by `gridlines`. Its columns are *name, elt, stack, new*; its rows are the structure and the signature.
  - The hollow chips fill column by column, and the realisation sets beneath.
  - `StackSigB` has no listing in the outline. The lower row is relabelled `StackSigB`: its `stack` chip becomes a solid `t1` and `new` becomes `unit→t1`. A caption says its `stack` shares with `Stack.stack`.
  - For the failure, the listings and rows switch to `OddStr`/`WrongSig`. The `s1` chip appears between the columns and splits into an `int` half and a red `bool` half, with ✗.
- **3·S4-2.**
  - The two steps of matching are a caption before `Tree` arrives.
  - `TreeSig`'s chips fill in place: `wide` reserves room for `int t1`.
  - Forgetting polymorphism is a line under `Tree`: `depth : 'a t1 → int`, in which `'a` drops out and `int` drops in.
  - The type/datatype question is a 2×2 table of three ✓ and one ✗.
  - `tvSignalOff`: see Pitfalls for how it actually works.
- **3·S5-1.**
  - The view of `Tree` is `TreeSig` with the realisation applied, computed, with a *hidden: LEAF, NODE, max* line beneath it.
  - *← the instance of s2* points at `intTree`'s `int t1`.
  - `shine` sweeps along a link between `Tree.intTree` and `int Tree.tree`, each carrying its computed `int t1` chip.
- **3·S5-2.**
  - `NewSym` has no listing in the outline, so it is a two-line caption.
  - The chips sit at the right: `Sym.sym` has its own `t1`, and `NewSym.sym` and `string` point to one `string` chip.
  - The answer is drawn as tiles with chips: the first pair joins into `"ad"` ✓; the second pair won't join, ✗, captioned *different chips: no join*.
- **3·S6-1.** The cells hold `ref []`, with addresses `#1`/`#2` tagged *illustration*.
- **3·S6-2.**
  - The source decorates only `Stack1`ₙ₇ and `Stack2`ₙ₈. Their `stack` types are labelled `t7` and `t8` here: fresh labels that the supply checks.
  - The name-supply callback is plain dots, without `dotGrid`, which is used once.
  - *← generative names, right of the =* sits beside the card.
- **3·S6-3.**
  - `MyPervasives`' cable runs from its `n1` chip, through the gap between the cards, into the functor's `MyPer` line.
  - The cables to the results leave from the end of that line, so no cable crosses code.
  - The results are two boxes, `Stack1'` `n8` and `Stack2'` `n9`, each with `MyPer` `n1`, which glows on "stay the same".
  - The answer marks set inside the question card.
- **3·S7-1.**
  - `Actual` is a blue box that slides in behind the cardboard stand-in. A strip of it, showing `type sym = string`, stays visible beneath.
  - A ✓ marks the match.
  - `Result` gets fresh chips `n4` and `t4`: the source doesn't number them, and any unused names do.
- **3·S7-2.**
  - The wire runs from the argument's `sym` chip to `dir`'s `s1` chip, routed along the short `struct` line so it crosses no code.
  - On application the argument's chip becomes `string` and the wire turns teal. The functor's own decoration keeps `s1`; `Result.dir = string -> int` sets at the right.
- **3·S7-3.**
  - The outline gives no code for this beat, so it is a **schematic** (tagged): a decorated body (`datatype dir`, `val update`, `val lookup`, `val helper`) with the result signature as a gold window frame over its first three rows. `val helper` fades behind the frame.
  - On "otherwise rejected", a red frame with a slot the body lacks (`val remove`) gets ✗.
- **3·S8-1.** As written. The icons are: a struck spelling with a `t1` chip; a gold dot; `m1` filling to `n1`; a `t1` chip beside a dashed cut; a cable into `n1`.

### Heavy effects, as placed

| Effect | Scene | What it shows |
|---|---|---|
| `zigzag` | S0102 | the `=` of `Stack.stack = StackUser2.stack` buckling into ≠ |
| `dotGrid` | S0201 | the name supply, a field of unclaimed dots |
| `gridlines` | S0401 | the grid aligning structure and signature decorations |
| `tvSignalOff` | S0402 | the components forgotten by matching |
| `shine` | S0501 | the sharing that survives a constraint |

Each is used once.

### Errors found in the source or outline
- **`TranspSig` (outline P3 S3.1) writes `sharing type stack = Stack.stack`.** In 1997 Standard ML a sharing equation may name only types the signature itself specifies, so this is illegal today. It is the same rule the outline's Appendix A.2 applies to `sharing type value = int` and `sharing type code = int`. The video writes `type stack = Stack.stack`, which keeps the meaning: `stack` is `Stack.stack`, decorated with the free `t1`.
- **`Symbol`.** The outline's prose still shows `sharing type value = int`; per Appendix A.2 the video writes `type value = int`.
- **`SymSig` names two different signatures.** One is in S5.2 (`sym`, `code`, `hash`, `mksym`, `nameof`), the other in S7.1 (`eqtype sym`). This follows the source, and each scene shows its own.

### Pitfalls found
- **`tvSignalOff` is not an animation.** It blends the source towards SMPTE colour bars, masked to the source's alpha. The "signal off" collapse is therefore built around it: a translucent backing makes the bars fill the run, a CSS `scaleY` squeezes it to a line, a brightness flash follows, then a fade.
- **`zigzag` with `maskToSourceAlpha` shows the source through its gaps.** It needs two colours (a single-colour array is rejected) and `gap: 0`, with the background colour as the second band.
- **Mid-effect frames fall between the cue stills.** Check them with `npx remotion still … Board --props='{"ids":["S0402@f1270"],…}'`, which pins the frame.
- **Variable-width chips push the code after them.** That's why `DecoListing` is laid out absolutely and exposes `decoGeom`; a relabelled chip needs `wide` so its line doesn't overlap.

## Video notes, Part 3 (2026-12-10)

- **Output.** `part3/out/ml-in-the-large-3-same-name-same-type.mp4`.
  - Running time: **14:34** (1920×1080, 30 fps, 146 MB).
  - Rendered with `--concurrency=3`.
  - Sidecars: `out/chapters.txt`, `out/ml-in-the-large-3-same-name-same-type.srt` (262 cues), `out/thumbnail.png`.
  - Deck: `part3/deck/`, with `index.html` titled *Same Name, Same Type*, `video.mp4` (a hard link), `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.
- **Narration.** eleven_v4, voice Clyde. It runs 850.3 s (14:10), including the three 4 s countdowns. The storyboard was regenerated "as voiced"; its page now says 14:35.
- **Real pace.** 11,580 characters in about 838 s of speech is **≈13.8 characters per second**. That is faster than the 12.3 the brief assumed (Logic Plus Control's rate), so the video came in shorter than the storyboard's real-pace estimate of about 16:20.
- **Chapters:**

  | Starts | Chapter |
  |---|---|
  | 0:00 | Cold open |
  | 1:44 | Names |
  | 3:23 | Decorating structures |
  | 4:33 | Decorating signatures |
  | 5:40 | Instances and matching |
  | 8:00 | Signature constraints |
  | 9:27 | Decorating functors |
  | 11:50 | Functors with arguments |
  | 14:06 | Close |

- **STT check.** 8 of 17 scenes were flagged; the lowest similarity was 0.795. Almost every flag was spelling, which I judged by reading the transcripts:
  - identifiers written by the transcriber as `StackUser1.stack1`, `N1`, `TranspSig`;
  - normal repeats of "stack".
  - **Fixed:** "Stack Fct" came out as "Stack-fict" and "Stack fixed prime". It is now "Stack F C T" in S0601 and "Stack F C T Prime" in S0603. Both scenes were regenerated and now transcribe as "Stack FCT".
  - **Accepted:**
    - `sym` is spoken "sim";
    - `dir` is spoken "der";
    - `OddStr` is spoken "odd str", for Odd Str.

    These are usual ways to say these identifiers, and the screen shows the spelling.
- **After voicing.** I checked every scene's end state in the regenerated stills. Nothing ended too early or too late, and nothing overlapped, so no fixes were needed.
- **MP4 check.** I extracted 26 frames from the MP4: every scene's end, the three countdown midpoints, and mid-effect frames (`tvSignalOff` test bars, the buckled `zigzag` ≠, the `shine` glint, `dotGrid` with a dot in flight, `gridlines` filling, the name-supply callback). All were correct. Each countdown shows only the question and the ring, and nothing gives the answer away. No re-render was needed.
- **Pitfalls.**
  - `when.mjs` takes the arguments as `ID:end` or `ID:cue:off`. Piped through `xargs`, it failed on an `end` argument, though run directly it works; pass the arguments on the command line.
  - The countdown midpoint is best taken from `timing.json`'s `gaps[0].at` plus the scene's start plus LEAD, not from the `q` cue, because the question sentence runs about 4 s before the gap.

---

## Appendix A: Corrections, dates and checks

1. **Source errors, corrected silently on screen.**
   1. The first, full `HEAP` signature specifies `val t: item`. `t` is a tree, so the video writes `val t: tree` (P1 S2.2).
   2. `TreeSig` writes `fun depth: intTree -> int`. A signature specifies values with `val`, so the video writes `val depth` (P3 S4.2).
   3. `Tree`'s `depth` is `depth(NODE(left, right)) = max(depth left, depth right)`, with no `1 +`, so every tree has depth 1. The video adds the `1 +`. Checked: the depth of `NODE(LEAF 1, NODE(LEAF 2, LEAF 3))` is 3.
   4. In the worked unification of `[ [], [[5]] ]`, the source unifies `'a1 list` with `int list list list` and gets `S4('a1) = int list list`. The first `[]` is an element of the `int list list list`, so it is an `int list list`, and `'a1 ↦ int list`. S1–S3 are right. The final type, `int list list list`, is right. Checked by `check/minml.py` (P4 S3.2).
2. **1989–90 Standard ML vs today's (the 1997 revision).** The code on screen is legal today and means the same:
   - `ord` took a string in 1990 and takes a character today, so `StringItem` uses `ord(String.sub(i, 0))`, the code of the first character (P1 S3.3).
   - `makestring` (in `prType` and `printValue`) is `Int.toString` today; it appears only in code not shown in full.
   - Sharing with a defined type is not allowed in 1997 Standard ML:
     - `sharing type value = int` and `sharing type code = int` in a signature become `type value = int` and `type code = int` (P3 S3.1, S5.2);
     - `and type SymTbl.Val.value = string` in a functor's parameter becomes `where type Val.value = string` on the parameter (P2 S5.2, S6.3).
   - `sharing A = B and C = D` becomes two `sharing` lines (P4 S1.2).
   - `sqrt` is `Math.sqrt`, available as `sqrt` at top level in most systems. Kept as `sqrt`.
   - `option` is built in today; `ImpType` declares its own, so the video omits that line (P4 S4.1).
   - **The big change: 1997 added `:>`**, an opaque constraint that makes the specified types abstract. The source's `:` is the transparent constraint, which still exists with the same meaning, so every example behaves as described. The video says this once each in P1 S2.3 and P2 S2.2.
   - The functor syntax with named `structure` parameters, `functor F(structure A: S …)`, is still legal.
3. **Inconsistencies, resolved.**
   - Version 4 is said to extend Version 3, but its `instance` and `close` are written for Version 2's applicative `Type` functor: they don't follow `ref (SOME t)` links. The video presents Version 4's code as the source prints it and doesn't say which representation it extends.
   - `ImpType` declares `type tyvar = Type option ref` twice, once with `withtype` and again as a type declaration. The video shows it once.
   - The static-semantics material says the `MyTbl` signatures "stem from" the core-language introduction; they come from the symbol-table method. The video makes no back-reference.
4. **Not checked, reported as the author's.** Tofte's timing of the applicative and imperative type representations ("sometimes twice as fast, never slower", 1989). The video attributes it to him.
5. **Typos, not visible in the video:** "Coersive", "relisation", "decoaration", "argumets", "polymorphicm", "Avaiable", "helpfull", "shemes", "istead", "implentation", "decstructors", "abbreviaton".
6. **Checks** (`check/run.sh`): **88 checks, all passing.**
   - **`check/p1_heaps.ml`**, 21 lines, all values traced by hand as well. The heap example as an OCaml translation: `top`, `depth`, `isHeap`, both `replace`s, `initHeap`, the string heap, the integer heap and a max-heap.
   - **`check/snippets.py`**, 31 cases. OCaml translations of every "accepted" and "rejected" claim, and each rejection is confirmed to be the claimed error:
     - `HEAP` hiding `t` and the constructors but not `item = int`;
     - `depth` with `max` rejected, with `intmax` accepted;
     - the `Pair` functor;
     - the symbol table and the `sqrt` lookup;
     - `find` hidden;
     - `ParseFct` without sharing, with it, and without `value = string`;
     - the good and broken builds;
     - the `Stack` sharing equations;
     - `StackFct` and `StackFct'` applied twice;
     - the four `type`/`datatype` matching cases;
     - `OddStr`/`WrongSig`;
     - `Tree`/`TreeSig`, including `Tree.intTree = int Tree.tree`;
     - the `NewSym`/`Sym` concatenations;
     - both `SymDir` versions.

     OCaml differs from Standard ML in ways that matter here, and the translations allow for them:
     - OCaml's `: S` is opaque, so the transparent SML constraint becomes `S with type t = …`;
     - OCaml functors with named arguments are applicative, so generativity is checked with OCaml's generative `F ()` functors;
     - `sharing` becomes `with module` / `with type`.
   - **`check/names.py`**, 17 checks. A model of names and decorations:
     - generative `struct` and `datatype`, fresh names per functor application, external names kept;
     - every sharing equation in P3;
     - the realisations for `StackSigA` and `StackSigB`;
     - `WrongSig`'s failure;
     - `SymDir`'s result types.

     The `Symbol` count (2 bound, 1 free) is by reasoning, recorded as a check.
   - **`check/minml.py`**, 19 checks. A Python model of the source's `tc` for Versions 1, 2 and 4 (Version 3 has the same behaviour by construction), its `close`/`instance`, and `interpret`'s message order:
     - the Version 1 replies;
     - `[ [], [[5]] ]` and S1–S4;
     - `[ [4], [[5]] ]`;
     - both `let x = []` examples with their instance bindings;
     - the undeclared identifier and `x + 1` errors.

     The unifier is a standard one; the source prints only its signature.
7. **Not checked because not shown:** the parser (not printed in the source), the evaluator beyond Version 1, `IntMapFct`/`SymFct`/`ValFct` bodies (the video shows only their applications), and `LexFct`.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| ML, SML | M-L, Standard M-L | "M L", "Standard M L" |
| Tofte | TOF-tuh | "Tofte"; test, fall back to "Toff-tuh" |
| MacQueen | mac-KWEEN | "MacQueen" |
| Burstall, Lampson | BUR-stawl, LAMP-son | as written |
| Rothwell | ROTH-well | as written |
| `'a`, `'a1` | alpha, alpha one | "alpha", "alpha one" |
| `'a list` | alpha list | "alpha list" |
| `∀'a1. 'a1 list` | for all alpha one, alpha one list | as said |
| `↦` | maps to | "maps to" |
| `andalso`, `orelse` | and also, or else | "and also", "or else" |
| `leq` | L-E-Q, or "less or equal" | "less-or-equal" in prose, "L E Q" when reading code |
| `infix` | IN-fix | as written |
| `sig`, `struct` | sig, struct | as written |
| `eqtype` | eek-type | "eq type" |
| `withtype` | with-type | "with type" |
| `^` | concatenated with | "joined to" |
| `!r`, `:=` | the contents of r, gets | "the contents of r", "gets" |
| `OTable`, `TTable` | O table, T table | "O table", "T table" |
| `SymTbl`, `SymTblFct` | sym table, sym table functor | "sym table", "sym table functor" |
| `ParseFct`, `LexFct` | parse functor, lex functor | as said |
| `IntMap` | int map | "int map" |
| `tyvar` | type variable | "type variable" |
| `prType`, `tc` | print type, T C | "print type", "T C" |
| `n1`, `t23`, `m1`, `s1` | n one, t twenty-three | as said |
| `DECLexpr`, `CONSexpr` | decl expr, cons expr | "declaration expression", "cons expression" |
| Pebble | PEB-ul | as written |

## Appendix C: Build plan

The same Remotion pipeline as *Logic Plus Control*, once per part, in `products/ml-in-the-large/partN/`:
- **The project:** a `video/` project copied from that kit.
- **The script:** data with `{cue}` marks and `<gap 4>` at each part's three pause beats.
- **Audio and checking:** timing, storyboard stills, narration (v2 for experiments, v4 for the final) and an STT check.
- **Output:** the render, meta files and a thumbnail.
- **Publishing locally:** a deck page per part and viewer entries in a new category for these handouts. Plus `VIDEO_INDEX.md` rows.

New pieces:
- an **SML listing** with bold reserved words, a `-` prompt and replies beneath, and a **highlight-diff mode** that marks the changed lines (P1 S3.1);
- a **decorated listing** that sets names as subscripts on identifiers and keywords, with bound names in parentheses (P3);
- a **heap tree drawer** driven by computed terms (P1);
- the **Mini ML model** ported to TypeScript, so every type, substitution and reply in P4 is computed in the video; the heap functions likewise for P1;
- a **signature/structure matcher panel** that shows realisations as name-to-name arrows (P3 S4).

## Appendix D: Decisions

- **Title.** *ML in the Large* (series) is a working title. Parts:
  1. *Heaps of Anything*;
  2. *Signatures First*;
  3. *Same Name, Same Type*;
  4. *A Small ML in ML*.

  Series alternatives: *Structures, Signatures, Functors*; *Modules All the Way Up*. Part 3 alternative: *What Sharing Means*.
- **The split: four parts, one per topic of the source, recommended.**
  - Each topic is self-contained and runs 18–20 minutes at the house pace. The four have different audiences and difficulty: a language tour, a design method, a semantics, and a worked project. So a viewer can stop after any part.
  - **Three parts** would fold the project into the static semantics. Rejected: Part 3 is the densest, and adding 15 minutes of code would make a 35-minute video.
  - **Five parts** would split Part 4 at Version 2 and Version 3. Rejected: the payoff, swapping the types behind a fixed signature, needs both sides.
  - **Merging Parts 1 and 2** into one 38-minute "Modules" video: rejected for length.
  - Each part opens with a refresher of about a minute (P2 S0.1, P3 S0.1, P4 S0.1), so none relies on another.
- **Dialect on screen** (Appendix A.2): 1997-legal code with the original meaning (recommended), saying "today's Standard ML" once where it matters. Or the source's 1990 code verbatim, with a "1990 syntax" tag; that would show `sharing type code = int`, which no current compiler accepts.
- **Corrections** (A.1): silent (recommended), or pointed out on screen. The S4 slip in P4 S3.2 is the most visible, and could be a one-line *"often mis-stated as…"* note.
- **The source's exercises:**
  - **Used, as worked steps or pause beats:**
    - why going left is safe (P1 S1.6);
    - the second `replace` (pause 1);
    - why `intmax` (pause 3);
    - a max-heap and heaps of heaps (P1 S3.4);
    - the parameter signatures and `update` (P2 S3.2, answer checked);
    - the broken build (pause 6);
    - style under signatures-and-functors only (P2 S7.2);
    - `Symbol`'s names (P3 S3.1);
    - `type` vs `datatype` matching (P3 S4.2);
    - the two concatenations (pause 8);
    - the three equations (pause 9);
    - `Result.dir` (P3 S7.2);
    - the `Let` constructor (P4 S1.1);
    - `prType` (P4 S1.2);
    - the second `x` (pause 12);
    - if-then-else and `fn` as next steps (P4 S6.1).
  - **Not used:**
    - a heap with seven given integers;
    - `size`, `maxItem`, `leftSub`/`rightSub`;
    - the `Pair` functor (checked, but left out for time; it could replace the heaps-of-heaps line);
    - writing the nullary functors;
    - decorating the whole parser signature family;
    - `convert`;
    - completing the decorations of `Stack1`/`Stack2` and of `Result`;
    - when a functor's result signature equals constraining the result (its condition is subtle and the source doesn't answer it);
    - extending with equality;
    - finding an expression where the imperative types win.
- **Pause-beat alternatives:**
  - `depth t` (`3`);
  - `isHeap` with 5 in place of 9 (`false`);
  - "after `structure SymTbl : OTable`, is `SymTbl.find` visible?" (no);
  - `Stack1.data` vs `Stack2.data` (different types);
  - `interpret "2*3"` (`"Typechecker not fully implemented (product)"`);
  - `[ [4], [[5]] ]` (type error).
- **Length.** If time is short, cut in this order:
  - **Part 1:** S1.6, then S3.4's heaps of heaps, then S0.1's Lisp and COBOL rows.
  - **Part 2:** S6.3, then S7.2's first listing (keep the `open` one), then S0.3's Pebble.
  - **Part 3:** S7.3, then S4.2's type/datatype list, then S3.1's `Symbol`.
  - **Part 4:** S4.2's performance discussion down to one line, then S5.3's `instance`/`close` code (keep the signature), then S6.1's bullet list.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Title page: aims, independence of implementation, the four topics | Series header; P1 S0.2, P2 S0.1, P3 S0.1, P4 S0.1 |
| §1 ML at a glance (COBOL, Pascal, Lisp, Ada) | P1 S0.1 |
| §1.1 An ML session; heaps | P1 S1.1 |
| §1.2 Types and values (`item`, `leq`, `infix`, `tree`, `t`, `top`, patterns) | P1 S1.2 |
| §1.3 Recursive functions (`depth`, `isHeap`) | P1 S1.3 |
| §1.4 Raising exceptions (`initHeap`, `let`), `replace`/`insert`, comments, printing | P1 S1.4–S1.6 |
| §1.5 Structures, long identifiers | P1 S2.1 |
| §1.6 Signatures, matching | P1 S2.2 |
| §1.7 Coercive signature matching | P1 S2.3 |
| §1.8 Functor declaration (`ITEM`, `Heap` functor, intmax) | P1 S3.1–S3.2 |
| §1.9 Functor application (`StringItem`, `StringHeap`, `ord`; int, max- and heap-heaps) | P1 S3.3–S3.4 |
| §1.10 Summary | P1 S4.1 |
| §2.1 Introduction (shopping list, tools vs language, Pebble, stratification, terminology) | P2 S0.1–S0.3 |
| §2.2 Signatures (`OTable`, implementation choices, `TTable`) | P2 S1.1–S1.2 |
| §2.3 Structures (`SymTbl`, constraints, views, `SmallTbl`, shared types) | P2 S2.1–S2.2 |
| §2.4 Functors (`SymTblFct`, parameter signatures, `MyTbl`, checking, result signature) | P2 S3.1–S3.3 |
| §2.5 Substructures (`SymTblSig`) | P2 S4.1 |
| §2.6 Sharing (`LexSig`, `ParseFct`, sharing specifications) | P2 S5.1–S5.2 |
| §2.7 Building the system; the broken build | P2 S6.1–S6.2 |
| §2.8 Separate compilation, `use` | P2 S6.3 |
| §2.9 Good style (`include`) | P2 S7.1 |
| §2.10 Bad style (free identifiers, `open`) | P2 S7.2 |
| §3 opening, §3.1 Elaboration | P3 S0.2 |
| §3.2 Names | P3 S1.1–S1.2 |
| §3.3 Decorating structures | P3 S2.1 |
| §3.4 Decorating signatures; `Symbol`; the parser signatures (only the sharing point) | P3 S3.1 |
| §3.5 Signature instantiation (`StackSigA`, `StackSigB`, `WrongSig`) | P3 S4.1 |
| §3.6 Signature matching (`Tree`, `TreeSig`; type vs datatype) | P3 S4.2 |
| §3.7 Signature constraints (`Tree: TreeSig`; `SymSig`, `Sym`, `NewSym`) | P3 S5.1–S5.2 |
| §3.8 Decorating functors (`StackFct`, generative names) | P3 S6.1–S6.2 |
| §3.9 External sharing (`MyPervasives`, `StackFct'`) | P3 S6.3 |
| §3.10 Functors with arguments (`SymDir`) | P3 S7.1 |
| §3.11 Sharing between argument and result; the recipe | P3 S7.2 |
| §3.12 Explicit result signatures | P3 S7.3 |
| §4 opening (Mini ML, interpreter, versions, toggles); `INTERPRETER`, grammar | P4 S0.1–S0.2, S1.1 |
| §4.1 Version 1 (`TYPE`, `TypeChecker`, build) | P4 S2.1–S2.3 |
| §4.2 Version 2 (type variables, unification, the worked example, `TYPE`/`UNIFY`, `CONSexpr`, `Type` functor) | P4 S3.1–S3.3 |
| §4.3 Version 3 (`ImpType`, performance, the moral) | P4 S4.1–S4.2 |
| §4.4 Version 4 (environments, schemes, `instance`, `close`) | P4 S5.1–S5.3 |
| §4.4 end, §4.5 (if, `fn`, acknowledgement) | P4 S6.1–S6.2 |
| Appendix A (bare interpreter: signatures, `Interpreter`, `Evaluator`, `TypeChecker`, `Type`, `Expression`, `Value`) | P4 S1.1–S2.2 (signatures and functors shown; `Value` and the evaluator summarised) |
| Appendix B (files, `use "interp3.sml"`) | Not used: the files aren't available, and file paths would point outside the video |
