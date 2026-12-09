# A Frame for Every Call
### Procedures, parameters, scope, and the stack of activation records that makes them work
*An explainer for Chapter 5, "Procedure Activations", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 147–203 (PDF pp. 167–223). The source is a scan in `material/PL-con-con.pdf`. Figures, code and stack snapshots were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the earlier ones on this source. The heap, pointers and Pascal/C syntax are re-introduced in a line each where they are needed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 5.7", "Figure 5.26" or "Example 5.12". Section tags like *[§5.7]* are production notes only.
- **Forward references are dropped.** The source points ahead to modules and collections of procedures ("Chapter 6"), closures ("Chapter 13", "Section 13.6") and exception handling ("Section 9.6"), and back to an earlier binary search ("Example 3.4"). The video says none of it. Where the idea matters (a procedure passed as a parameter carries its environment with it), the video says that much and stops.
- **It is honest about dates.** "Heap allocation is being considered for imperative languages" and "some successors of Pascal have abandoned stack allocation" are claims from 1996, and the second is doubtful (Appendix A.6). The video leaves both out.
- **Corrections are made silently on screen and listed in Appendix A.** Three places in the source are wrong: the rule for setting up an access link, "deallocated upon block entry", and the return type of the function that returns `&x`.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S4.3, S5.2 and S9.5), each with the 4-second countdown ring.
- **One animation per slide, and no device twice.** Each section ends with a list of its slides; each slide has one animation idea, and no idea is used on two slides. The rules for that list:
  - Each animation shows the idea the narration is on: where a name looks, what a call hands over, which frame a link reaches. None is decoration.
  - Every value, frame, link count and output on screen is computed by a small interpreter or by script, so the numbers are exact. Values made up for a demonstration are labelled *for example*.
  - The exceptions to "no device twice" are the recurring elements below, and two callbacks:
    - S8-4 returns to program L from S5-2, now as frames;
    - S11-2 returns to the three-link chain from S1-1.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it.
  - Eight heavier effects were planned, once each (seven made it into the storyboard; see the storyboard notes), tied to a meaning, and none was used in the earlier videos on this source:
    - `filmBurn`: the 1944 notebooks, as archive film (S0-1);
    - ~~`tile`~~: a macro's text copied to every use (S6-1). In the storyboard this became plain DOM copies, because `tile` mirrors alternate copies and the text read backwards;
    - `emboss`: binding occurrences raised out of the text (S7-1);
    - `regionBlur`: the holes in a scope (S7-2);
    - `vignette`: control is in one activation at a time (S8-1);
    - `tvSignalOff`: a frame switched off under a pointer (S9-3);
    - `contourLines`: nesting depth as height (S10-4);
    - `radialWipe`: the last activation winding up into the title (S11-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).
  - Anything drawn that is not in the source is labelled on screen as an illustration. Appendix A.12 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~26 min (12 sections, 46 beats). The cuts in Appendix D bring it to about 23. |
| **Assumed audience** | Someone who has written functions in some language and used recursion, without thinking about what a call does to memory, what a parameter really is, or how a name finds its variable. No Pascal, C or compiler background is needed. |
| **Thesis** | A procedure is a named piece of code; each run of its body is an **activation**. Getting from a name in the source to a value at run time takes three steps, made at three different times. **Scope rules** link each use of a name to a declaration, at compile time. **Activation** binds each declaration to a fresh location, every time the body runs. **Assignment** changes the value in that location, while the program runs. Parameter passing decides what a call hands over: a value, a location, or the text itself. **Lexical scope** lets the compiler settle every name from the source text; **dynamic scope** and naive copying do not. Because calls return in last-in, first-out order, the storage for each activation (its **activation record**, or frame) can live on a **stack**. C needs only a control link per frame, because its procedures do not nest. Pascal's nested procedures also need an **access link**, or a **display**, to reach the variables of enclosing procedures. |
| **One-line answer** | Every call gets its own frame on a stack, and the compiler decides from the source text which frame, and which slot in it, each name refers to. |

**Terminology (say each once, when it first appears):**
- **Procedure / function:** a named piece of code; a function procedure returns a result, a proper procedure does not. C calls both "functions", Modula-2 calls both "procedures".
- **Body / activation:** the code of a procedure / one execution of that body. A procedure is **recursive** if it can be activated while an earlier activation is still running.
- **Formal / actual parameter:** the placeholder in the declaration (`x` in `square(x)`) / what a call supplies (`2+3` in `square(2+3)`).
- **Call-by-value / by reference / by value-result / by name:** pass the value / the location / copy in on entry and copy out on exit / the text itself, with renaming.
- **Alias:** two expressions that denote the same location.
- **Scope rule:** decides which declaration a use of a name refers to. **Lexical (static) scope:** decided from the source text. **Dynamic scope:** decided at run time, by the chain of calls.
- **Binding / bound occurrence:** the occurrence that declares a name / an occurrence that uses it. **Visible:** a declaration is visible where a use of its name would refer to it. A **hole** is a region where an inner redeclaration hides it.
- **Block:** a grouping of declarations and statements (a compound statement in C, a procedure or program in Pascal).
- **Activation tree:** one node per activation; a node's children are the activations it calls, left to right.
- **Activation record (frame):** the storage for one activation: parameters, locals, saved state, links, result.
- **Control (dynamic) link:** points to the caller's frame. **Access (static) link:** points to the frame of the lexically enclosing procedure.
- **Stack discipline:** frames are allocated and freed in last-in, first-out order. **Heap:** an area where storage lives as long as it is needed, reclaimed by **garbage collection** or by hand.
- **Static variable:** one location shared by every activation, allocated before the run.
- **Frame pointer:** a register pointing into the current frame; variables are at *frame pointer + displacement*.
- **Tail-recursive call:** a recursive call that is the last thing its activation does.
- **Nesting depth:** the program is depth 1, each enclosed procedure one more. **Display:** an array `d[1..k]`, where `d[i]` points to the most recent frame at depth `i`.

### Notation on screen
- **Pascal** uses its own syntax: bold keywords, `:=`, `var` for reference parameters, `↑` for pointers. **C** fragments are shown in mono exactly as the source gives them (with the fix in Appendix A.3).
- **Frames** are drawn as stacked boxes with labelled fields. The stack grows **downward**, as in the source's snapshots. Control links are drawn on the left of the stack, access links on the right, as in the source.
- **Never more than ~4 lines of text** on screen besides a code panel or a stack drawing. Lists build one item at a time.

### Visual language
- **Canvas:** the same as the earlier videos on this source: a dark background and rounded cards. Figtree for prose; JetBrains Mono, with ligatures off, for code.
- **Colours carry the three steps and the four methods.** Every element keeps its colour wherever it appears:
  - **scope** (name → declaration): teal;
  - **locations** and frames (declaration → location): blue;
  - **values** (location → value): amber;
  - **control links:** gold, always on the left of a stack;
  - **access links:** violet, always on the right;
  - the parameter methods: **value** blue, **reference** gold, **value-result** teal, **name / macro** violet;
  - **red:** a wrong answer, a captured name, or a pointer that dangles.
- **Code panels** show Pascal and C exactly as given, with the corrections in Appendix A.1–A.3 and execution bars where code runs.

### Recurring elements
1. **The three-link chain.** `name → declaration → location → value`, in teal, blue and amber. It is built in S1-1, rides as a thin ribbon at the top of each later section with the link that section is about lit, and closes the video in S11-2.
2. **The frame stack.** Frames are cards that stack downward on the right half of the frame, with control links curving on the left and access links on the right. Every frame in S8, S9 and S10 is drawn this way.
3. **Program L's code card.** The 13-line program with `W`, `D` and the two `n`s keeps one card and one position, so S5, S6 and S8 read as the same program seen three ways.

### Running examples (all from the source)
- **Three mappings:** name occurrence → declaration → location → value. `x := x + 1` changes the value, not the location.
- **`square`** in Pascal: name, formal `x`, result type, body `square := x*x`. Calls `square(2)` = 4 and `square(2+3)` = 25.
- **Area under a curve:** `area(a, b, f) = (b − a)·(f(a) + f(b))/2`, called as `area(2, 5, square)`. It gives 43.5; the true area is 39. Only `area` needs to change to get a better answer. (Both checked by script.)
- **Factorial** `f(3)`: three nested activations below it, and 6 on the way out. With `pred`, the activation tree has 7 nodes. (Checked by script.)
- **Swaps:**
  - `muchAdo(a, b)` swaps its copies and leaves `a` and `b` alone (by value);
  - `swap(i, A[i])` with `i = 2`, `A[2] = 99` gives `i = 99`, `A[2] = 2` (by reference, and by value-result);
  - the same call by macro expansion sets `A[99]`, not `A[2]`;
  - `swapc(&a, &b)` in C swaps through pointers.
  (All checked by script.)
- **`foo(i, j)`** with body `i := y`, after `i := 2; j := 3`: by reference `i` ends as 3; by value-result the copy-out restores `i` to 2. (Checked by script.)
- **Program L:** `W` writes a nonlocal `n`; `L` sets its `n` to `'L'`, calls `W`, then calls `D`, which declares its own `n := 'D'` and calls `W`. Lexical scope prints **L L**; dynamic scope prints **L D**.
- **Binary search in C:** `X = {0, 11, 22, 33, 44, 55, 66, 77}`, `search(1, 7)`. For 55: frames with `k` = 4, 6, 5, then found. For 40: `(1,7) k=4`, `(1,3) k=2`, `(3,3) k=3`, `(4,3)` empty, so not found after 4 activations. (Both checked by script.)
- **Static `count`** in a C factorial: after `f(3)`, `count` is 4.
- **Program M** with `P` inside `M`, `Q` inside `P`, `R` inside `Q`; `P` declares `x, y, z`. `P` sets `x`, `Q` sets `y`, `R` sets `z`, and `R` calls `P` again. Nesting depths 1, 2, 3, 4.

### Pause beats (4 s countdown ring each)
1. **S4.3, Copy back.** `i := 2; j := 3; foo(i, j)`, where `foo(x, y)` has the body `i := y`. What is `i` afterwards by reference, and by value-result? *(3 by reference; 2 by value-result, because copying `x` back out restores it.)*
2. **S5.2, Which n?** Program L calls `W` directly, then calls `D`, which calls `W`. What does it print under lexical scope, and under dynamic scope? *(L L; L D.)*
3. **S9.5, Search for 40.** The same table, recursive search, but for 40, which is not there. How many activations of `search` are set up, and what comes back? *(4: ranges 1..7, 1..3, 3..3, then the empty 4..3; the result is no.)*

---

## S0. Cold open (~1.0 min) *[Ch. 5 opening: Hopper; epigraphs (Perlis, Bauer)]*

**S0.1: Pieces of coding**
- In 1944, programmers built programs by copying "pieces of coding" out of each other's notebooks. *(On screen: Grace Hopper's recollection.)*
- A procedure gives such a piece a name. Calling the name runs the piece, the procedure's **body**. Each run is an **activation**.

**S0.2: An afterthought**
- When Algol 60 was designed, recursive procedures went in almost as an afterthought. One designer recalled that they did not understand the implications, except McCarthy. *(On screen: Alan Perlis, 1978.)*
- Another recalled that his group already had a plan for storage allocation "even for recursive situations". *(On screen: F. L. Bauer, 1981.)*
- If one procedure can be running several times at once, where do its variables live? That question is the rest of the video.

**Slides and animation**
- **S0-1 · Pieces of coding.**
  - The slide opens as archive film (`filmBurn`, its only use): two notebook pages, side by side.
  - A boxed block of coding is cut from one page and slides onto the other, leaving a faint carbon copy behind. The burn clears as the block lands.
  - The block gets a name tag, `getch`, and a call button. Each press lights the body from top to bottom and stamps a numbered tally under it: *activation 1, 2, 3*.
- **S0-2 · An afterthought.**
  - The Perlis and Bauer quote cards sit on the left, one after the other.
  - On the right, one procedure card fans out into three translucent copies of itself, all running at once. In each copy, the slot where its variable `n` should live holds a pulsing question mark: *where do these live?*

## S1. From a name to a value (~1.3 min) *[§5 opening, Fig. 5.1; §5.5 opening, Fig. 5.10]*

**S1.1: Three questions**
- A name in the source reaches a value at run time in three steps.
- **Name to declaration.** The same `x` can mean a point's coordinate in one procedure and a grammar symbol in another. Which declaration does this `x` refer to? This is decided by **scope**.
- **Declaration to location.** Each activation binds the procedure's variables to locations. Which location does this declaration mean right now? This is decided by **activation**.
- **Location to value.** `x := x + 1` changes the value in `x`'s location, not the location. This is the **state**.

**S1.2: Three different times**
- In a lexically scoped language, the three steps happen at three different times. Names are matched to declarations at **compile time**. Declarations get locations at **activation time**, freshly for each activation. Values change at **run time**, by assignment.
- In a recursive procedure, one local variable means a different location in each activation in progress.

**Slides and animation**
- **S1-1 · Three questions.**
  - A relay of three arrows builds the chain. The name `x` in a line of code sends a teal arrow searching. There are two candidate declarations, in a drawing procedure and in a parser; the arrow picks one.
  - From that declaration, a blue arrow drops to a memory cell at an address.
  - Then `x := x + 1` runs: the amber value in the cell ticks from 41 to 42 *(for example)*, while the address under the cell pulses once and stays put. Only the value changed.
- **S1-2 · Three different times.**
  - A three-zone timeline: compile time, activation time, run time. Each arrow of the chain lifts off and pins itself into its zone.
  - Then the blue arrow fans out: one declaration of `n` in a recursive procedure splits into three cells, one per live activation, labelled `n` = 3, 2, 1.

## S2. Procedures (~2.4 min) *[§5.1: "Procedure Calls", "Elements of a Procedure", Examples 5.1–5.4, Figs. 5.2–5.5, "Benefits of Procedures"]*

**S2.1: Calls**
- Functions extend the built-in operators and are called inside expressions: `r * sin(angle)`. Proper procedures extend the statements: `read(ch)`.
- A call is written prefix: the procedure name, then the **actual parameters** in parentheses. C writes `getch()` even with no parameters; Pascal drops the empty parentheses.
- So `while eoln do readln; read(ch)` holds three calls: a function with no parameters, a procedure with none, and a procedure with one.

**S2.2: The parts of a procedure**
- A declaration names four parts: the procedure's **name**, its **formal parameters** (placeholders for actuals), an optional **result type**, and a **body**.
- `square`: name `square`, formal `x : integer`, result `integer`, body "return `x * x`".
- Most languages return a result with `return x*x`. Pascal assigns to the function's name instead: `square := x*x`, and the last value assigned is returned when control leaves the body.

**S2.3: Area under a curve**
- A complete Pascal program: `area(a, b, f)` approximates the area under curve `f` from `a` to `b` with one straight line, `(b − a)·(f(a) + f(b))/2`. Here the function `f` is itself a parameter.
- `area(2, 5, square)` gives 43.5. The true area is 39.
- A better approximation, with two or more line segments, means changing only the body of `area`. Nothing that calls it changes.

**S2.4: Recursion**
- A procedure is **recursive** if it can be activated from inside its own body, directly or through other procedures.
- The factorial `f(n)`: if `n = 0` then 1, else `n * f(n − 1)`. The call `f(3)` needs `f(2)`, which needs `f(1)`, which needs `f(0)`. Four activations are in progress at once, and the results come back 1, 1, 2, 6.

**S2.5: Why procedures**
- **Procedure abstraction:** a name like `sort` says *what*, not *how*.
- **Implementation hiding:** change `getch` to handle the end of input, and nothing else changes.
- **Modular programs:** pieces that can be understood alone. **Libraries:** `sin`, `log` and input/output extend the language.

**Slides and animation**
- **S2-1 · Calls.**
  - A call highlighter: as each call is named, a bracket snaps under it with a tag. In `r * sin(angle)`, `sin` is tagged *function*. In `read(ch)`, `read` is tagged *procedure*, `ch` *actual*.
  - For `while eoln do readln; read(ch)`, three brackets snap on in turn, with three tags.
  - Last, `getch()` in C and `getch` in Pascal sit side by side, and the empty parentheses blink on the C side only.
- **S2-2 · The parts of a procedure.**
  - An exploded view: the line `function square(x: integer): integer` and its body fly apart into four labelled parts on leader lines: name, formal, result type, body. Then they snap back together.
  - Then `square := x*x`: for a moment the name `square` becomes a cell that receives 9, and the cell leaves through a door marked *return*.
- **S2-3 · Area under a curve.**
  - A plot of `y = x²` from 2 to 5. One straight segment joins (2, 4) and (5, 25), and the trapezoid under it fills: **43.5**. The true area under the curve fills a lighter shade: **39**.
  - Then only `area`'s body card flips over, while the call line `area(2, 5, square)` stays pinned. The segment splits into 2, 4, then 8 segments, and the readout steps down 40.125, 39.28, 39.07 *(computed)*.
- **S2-4 · Recursion.**
  - A staircase going down: `f(3)` stands on the top step. Each call steps down one stair with its own `n`, to `f(0)` at the bottom.
  - Then the results climb back up, one stair at a time, multiplying as they go: 1, 1, 2, 6. All four steps stay lit while they are in progress.
- **S2-5 · Why procedures.**
  - A shelf of lidded boxes, one per benefit. `sort` is closed, with only its name on the lid: *what, not how*.
  - `getch`'s lid opens, its insides are swapped for a version that handles the end of input, and the lid closes. The wires from its callers never move.
  - Then a row of library boxes, `sin`, `log` and `read`, slides onto the shelf.

## S3. Passing parameters: value and reference (~2.6 min) *[§5.2: opening, "Call-by-Value", Examples 5.5–5.7, "Call-by-Reference", Example 5.8 and its footnote, C pointers]*

**S3.1: What does `A[j]` stand for?**
- In a call `P(A[j])`, the actual could stand for its **value**, its **location**, or its **text**. Those are call-by-value, call-by-reference, and call-by-name.
- Pascal passes by value unless the formal is marked `var`, which passes by reference. C passes only by value. C++ has both.

**S3.2: Call-by-value**
- The formal gets the actual's value, then the body runs. `square(2+3)`: `2+3` is evaluated to 5, `x` becomes 5, and the result is 25.
- It works most of the time. But `nget(c)`, which reads a character into its formal `c`, leaves the caller's `ch` untouched.
- And `muchAdo(a, b)`, a swap with value parameters, exchanges its own `x` and `y` and leaves `a` and `b` exactly as they were.

**S3.3: Call-by-reference**
- With `var`, the formal becomes another name for the actual's **location**. So the actual must have a location: a variable or an assignable part of a structure, not `a + b`.
- The location is fixed when the call begins. `swap(i, A[i])` with `i = 2` and `A[2] = 99`: `x` is `i`, `y` is `A[2]`, and the swap gives `i = 99`, `A[2] = 2`, even though `i` changes partway.
- In early Fortran, which did not check this, `swap(1, 2)` could swap the constants 1 and 2 themselves, because each constant sat in a memory location.

**S3.4: References by hand, in C**
- C only passes values, but a value can be a pointer. `swapc(&a, &b)` passes the addresses of `a` and `b`.
- Inside, `*px` means "the variable `px` points to": `z = *px; *px = *py; *py = z;` swaps `a` and `b` themselves.

**Slides and animation**
- **S3-1 · What does `A[j]` stand for?**
  - The actual `A[j]` peels apart into three stacked layers, like transparencies: its **text** `A[j]`, its **location** (address 208), and its **value** 42 *(for example)*. Each layer is labelled with the method that passes it.
  - Then language badges snap onto the layers: Pascal on value (and on location, marked `var`), C on value only, and C++ on value and location.
- **S3-2 · Call-by-value.**
  - A glass wall separates caller and callee. For `square(2+3)`, the expression collapses to 5 on the caller's side, and a photocopy of the 5 slides through the wall into `x`. The original stays where it was.
  - For `nget`, a character drops into the callee's `c`; the caller's `ch`, behind the glass, stays empty.
  - For `muchAdo(a, b)`, `x` and `y` cross over inside the wall, and `a` and `b` get a stamp: *unchanged*.
- **S3-3 · Call-by-reference.**
  - The formals are clip-on name tags. `x` clips onto the caller's box `i`; `A[i]` is evaluated once, and `y` clips onto `A[2]`, with a small padlock on the clip.
  - The swap runs through `z`. Even when `i` becomes 99 halfway, the padlocked tag stays on `A[2]`. The result: `i = 99`, `A[2] = 2`.
  - Then the old Fortran trap: two cells labelled *the constant 1* and *the constant 2* get tags clipped on, and their contents swap.
- **S3-4 · References by hand, in C.**
  - `px` and `py` are gold pointer boxes, with gold arrows to `a` and `b`.
  - Each `*px` or `*py` in the swap sends a bright pulse along its arrow, and the pulse writes the new value at the far end. Three statements, three pulses, and `a` and `b` themselves are swapped.

## S4. Copy in, copy out (~1.8 min) *[§5.2 "Call-by-Value-Result", Ada parameter modes, aliases, Example 5.9]*

**S4.1: Copy-in / copy-out**
- **Call-by-value-result:** on entry, compute each actual's value and location; copy the values into the formals and keep the locations. On exit, copy the formals' final values back out to those locations.
- `swap(i, A[i])` still swaps: the location `A[2]` was saved on entry, so the copy-out reaches it even though `i` is now 99.

**S4.2: Ada lets the compiler choose**
- Ada has three modes: `in` (by value), `out` (the copy-out half), and `in out`, which may be implemented by reference or by copy-in/copy-out, at the compiler's choice.
- That works only if the two give the same answer. They differ when there are **aliases**, two names for one location, so Ada calls a program that relies on aliases erroneous, though a compiler cannot always catch it.

**S4.3: Copy back** — *pause beat 1*
- `foo(x, y)` has the body `i := y`, which assigns to `i` directly. The program sets `i := 2; j := 3` and calls `foo(i, j)`, so `x` is an alias for `i`.
- *Pause.* What is `i` afterwards, by reference and by value-result?
- By reference, `i := y` sets `i` to 3, and that is that. By value-result, `x` still holds the copied-in 2, and the copy-out writes it back over `i`: `i` is 2 again.

**Slides and animation**
- **S4-1 · Copy-in / copy-out.**
  - At the callee's door, each actual hands over two things: its value, which rides in on a conveyor into the formal, and a claim ticket with its location, which is hung on a hook by the door.
  - On exit, each formal's final value rides back out to the location on its ticket.
  - For `swap(i, A[i])`, the ticket reads `A[2]` the whole time, so the copy-out lands there although `i` is now 99.
- **S4-2 · Ada lets the compiler choose.**
  - Three pipes into a procedure, with valves: `in` flows inward only, `out` flows outward only, and `in out` flows both ways. On `in out`, a switch flips between *reference* and *copy* to show the compiler may pick either.
  - Then two pipes from different names join at one location, an alias, and a red label reads *erroneous*.
- **S4-3 · Copy back** (pause).
  - Two lanes run the same program in lockstep, with a shared step counter: *by reference* above, *by value-result* below.
  - They stop before the final step for the countdown ring.
  - Then the reveal: in the top lane `i` shows 3 and stays. In the bottom lane, the copy-out arrow from `x` writes 2 back over `i`.

## S5. Lexical and dynamic scope (~2.0 min) *[§5.3: opening, "Lexical and Dynamic Scope", Example 5.10, Fig. 5.6, "Lexical Scope and the Renaming of Locals"]*

**S5.1: Two rules**
- **Scope rules** decide which declaration a use of a name refers to.
- **Lexical** (static) scope decides it from the source text, at compile time, for every program. **Dynamic** scope decides it at run time: a name means the most recent declaration still active in the chain of calls.
- Most languages are lexical. Early Lisp was dynamic; modern Lisps lean lexical.

**S5.2: Which n?** — *pause beat 2*
- Program L declares `n`. Procedure `W` writes `n` but declares none. Procedure `D` declares its own `n`, sets it to `'D'`, and calls `W`. The main program sets its `n` to `'L'`, calls `W`, then calls `D`.
- *Pause.* What does it print under lexical scope, and under dynamic scope?
- Lexically, `W`'s `n` is the one around `W` in the text, L's, both times: **L L**. Dynamically, the second call comes from inside `D`, so it finds `D`'s `n`: **L D**.

**S5.3: Renaming locals**
- McCarthy, Lisp's designer, called its dynamic scope "just a bug".
- Rename `D`'s local `n` to `r`. Now there is one `n`, and the program prints **L L** under both rules.
- The **renaming principle**: consistently renaming local names should not change what a program does. A language that obeys it has lexical scope, because renaming can give every name a single declaration, and that is the lexical one.

**Slides and animation**
- **S5-1 · Two rules.**
  - A two-position switch, *lexical | dynamic*, sits above one short program.
  - On *lexical*, a use of `n` sends its search outward through the nested boxes of the text. On *dynamic*, the same use searches backward along a chain of call bubbles, newest first. The switch flips once; the program does not change.
- **S5-2 · Which n?** (pause).
  - Program L's code card on the left, with a play head stepping through it. On the right, a teletype output roll with two columns, *lexical* and *dynamic*.
  - The ring counts down with both columns blank.
  - Then the roll types **L L** in the first column and **L D** in the second, one character per call of `W`.
- **S5-3 · Renaming locals.**
  - McCarthy's line sits at the top.
  - A find-and-replace bar opens on `D` only: `n → r`. The two `n`s inside `D` morph letter by letter into `r`, and the `n`s outside `D` are not touched.
  - Both teletype columns now type **L L**.

## S6. Copying the body: macros and call-by-name (~2.2 min) *[§5.3: "Macro Expansion and Dynamic Scope", "Naming Conflicts", Example 5.11, Fig. 5.7, "Parameter Passing: Textual Substitution", Example 5.12, "Call-by-Name and Lexical Scope"]*

**S6.1: Macro expansion**
- One way to explain a call is to copy the body in place of it. A macro processor does just that: substitute the actuals' text for the formals, then the body's text for the call.
- C's preprocessor works this way: `#define MAXBUF 4` replaces every `MAXBUF` with `4` before compiling.

**S6.2: Captured**
- Macro-expand the call of `W` inside `D`: `D`'s body now contains `writeln(n)`, and that `n` is captured by `D`'s own declaration.
- The program prints **L D**. Naive copying gives dynamic scope.

**S6.3: Swap by text**
- `swap(i, A[i])` by macro becomes `z := i; i := A[i]; A[i] := z`.
- With `i = 2` and `A[2] = 99`: `z` is 2, `i` becomes 99, and then the last line sets `A[99]`, not `A[2]`, to 2. The swap misses.

**S6.4: Call-by-name**
- Algol 60 had call-by-value and **call-by-name**, which copies too, but renames to avoid capture.
- First, the actuals' text replaces the formals, and any local of the body that clashes with a name in the actuals is renamed (a local `i` becomes `j`).
- Then the body replaces the call, and any local at the call site that clashes with a nonlocal of the body is renamed (a local `n` becomes `m`).
- The result keeps lexical scope. Call-by-name is now mostly history.

**Slides and animation**
- **S6-1 · Macro expansion.**
  - `#define MAXBUF 4` sits on a card. The card tiles itself (`tile`, its only use) into a grid of copies, and each copy flies to one `MAXBUF` in a page of code and replaces it with `4`.
  - Then the same move for a procedure: the text of a body is copied over the call, and the call disappears.
- **S6-2 · Captured.**
  - `W`'s body text, `writeln(n)`, is pasted over the call inside `D`.
  - `D`'s declaration `var n` grows a small magnet. The pasted `n`'s teal link, which was heading for L's `n`, swings over and snaps onto `D`'s. The link turns red, and the output reads **L D**.
- **S6-3 · Swap by text.**
  - A fill-in-the-blanks line: `z := ▢; ▢ := ▢; ▢ := z`. The texts `i` and `A[i]` slide into the blanks as plain text.
  - Then it runs over an array strip. `z` gets 2 and `i` becomes 99. The strip scrolls fast past `A[3]` … to reach `A[99]`, and the 2 lands there. `A[2]`, scrolled off far behind, still holds 99, marked with a red ✗.
- **S6-4 · Call-by-name.**
  - Clash detection: when the actual's text `A[i]` meets the body, its `i` and the body's local `i` both glow red. A sticky note reading `j` covers the body's `i`, and the glow goes out.
  - At the call site, the same thing happens to the caller's local `n` and the body's nonlocal `n`: a sticky note `m` covers the caller's.
  - The finished text is shown with the renamed names in violet.

## S7. Nested scopes in the source (~2.0 min) *[§5.4: "The Scope of a Declaration", Examples 5.13–5.14, "Nested Scopes: Variable Declarations in C", Fig. 5.8, "Nested Scopes: Procedure Declarations in Pascal", Fig. 5.9]*

**S7.1: Binding and bound**
- A **binding occurrence** introduces a name: a declaration, or a formal parameter. Every other occurrence is a **bound** occurrence.
- In `procedure swap(var x, y: T); var z: T; begin z := x; x := y; y := z end`, the occurrences of `swap`, `x`, `y` and the first `z` are binding; the six in the body are bound. The scope of `x`, `y` and `z` is the body; only `swap` is usable outside.
- A declaration is **visible** wherever a use of its name would refer to it.

**S7.2: Blocks in C**
- In C, declarations can open any compound statement: `{ int i; … }`. So a variable can be declared right where it is needed.
- Blocks nest, and so do scopes. The scope of a declaration is its block, including nested blocks, except where the name is declared again. Each redeclaration makes a **hole**.
- The **most-closely-nested rule**: a use of a name refers to the innermost enclosing declaration of it. *(On screen: three `i`s and one `c`; the outer `i` has two holes, `c` has none.)*

**S7.3: Nested procedures in Pascal**
- Pascal nests procedures inside procedures, and the same rule applies. In an expression evaluator, `expr` contains `term`, which contains `factor`, and each declares its own `val`.
- Inside `factor`, `val` means `factor`'s own. Inside `getch`, nested in `scan`, `ch` means the program's.

**Slides and animation**
- **S7-1 · Binding and bound.**
  - The `swap` procedure in a code panel. The binding occurrences (`swap`, `x`, `y`, and the declared `z`) rise out of the text in relief (`emboss`, its only use), while every bound occurrence stays flat.
  - Dashed tethers then run from each binding occurrence to its bound ones: one to `z`'s two uses, and so on, as in the source's own diagram. Only `swap`'s tether reaches outside the body.
- **S7-2 · Blocks in C.**
  - The nested C blocks of `main` as boxes, with the scope of the outer `i` shaded teal.
  - The two inner blocks that redeclare `i` go out of focus (`regionBlur`, its only use): those are the holes. `c`'s scope, shaded next, has none.
  - Then one use of `i` sends a box expanding outward, block by block, until it touches the first enclosing `int i;`. That is the most-closely-nested rule.
- **S7-3 · Nested procedures in Pascal.**
  - A camera dolly into nested boxes: from the program box, into `expr`, into `term`, into `factor`. Each level shows its own `val` tag as it passes.
  - Inside `factor`, a use of `val` lights `factor`'s tag. Then the camera pulls back out to `getch` inside `scan`, where a use of `ch` links all the way out to the program's `ch`.

## S8. Activations and their records (~3.0 min) *[§5.5: "Control Flow Between Activations", Example 5.15, Fig. 5.11, "Activation Trees", Example 5.16, Fig. 5.12, "Elements of an Activation Record", Fig. 5.13, Examples 5.17–5.19, Figs. 5.14–5.15, "Heap Allocation…", "Stack Allocation…", Fig. 5.16, "Limitations of the Stack Discipline", "Allocating Static Variables", Example 5.20, Fig. 5.17]*

**S8.1: Last in, first out**
- Control is in one activation at a time. When P calls Q, P waits; when Q finishes, P resumes. So if P calls Q and Q calls R, control returns from R to Q, then from Q to P.
- A traced factorial prints `→ f(3)`, `→ f(2)`, `→ f(1)`, `→ f(0)`, then `← f(0) = 1`, `← f(1) = 1`, `← f(2) = 2`, `← f(3) = 6`. The arrows nest like parentheses.
- *(One line.)* Coroutines are different: they can suspend, hand control back, and resume later, as in Simula 67's `resume`.

**S8.2: Activation trees**
- An **activation tree** draws each activation as a node; its children are the activations it calls, left to right.
- A factorial that computes `n − 1` by calling `pred(n)`: `f(3)` calls `pred(3)` and then `f(2)`, and so on down to `f(0)`. Seven activations in all.

**S8.3: What a record holds**
- Each activation gets an **activation record**, or **frame**: the parameters, the local variables, a slot for the function result, saved state for resuming the caller, and two links.
- Every activation of `f` has the same layout, but `f(3)` and `f(2)` are live at once, so each needs its own `n`.

**S8.4: Two links**
- A **control link** points to the caller's frame. An **access link** points to the frame of the procedure that encloses this one in the source.
- Program L again, at run time: L calls `W` (W₁), then `D`, which calls `W` (W₂). Under dynamic scope, `W` finds `n` by following control links to the nearest frame with an `n`: L's from W₁, D's from W₂. Under lexical scope, `W`'s `n` is always L's, so `W`'s frame needs a link to L's, wherever L's frame is.

**S8.5: Heap or stack**
- One option: allocate frames in a **heap** and keep each as long as anything can reach it, with **garbage collection** reclaiming the rest.
- Pascal and C use a **stack** instead, an idea introduced to handle recursion in Algol 60. When P calls Q and Q calls R, frames are pushed P, Q, R and popped R, Q, P. *(The stack is drawn growing down.)*
- The cost: a frame disappears when its activation ends. So these languages allow only procedures written in the source, never ones made at run time.

**S8.6: Static variables**
- A **static** variable is allocated once, before the run, and shared by every activation; it keeps its value between them. In a language without recursion, like early Fortran, every variable can be static.
- In C, `static int count = 0;` inside the factorial counts activations: after `f(3)`, `count` is 4, while each activation had its own `result`.

**Slides and animation**
- **S8-1 · Last in, first out.**
  - A spotlight (`vignette`, its only use) follows the one activation that holds control; every other activation stays dim.
  - The traced factorial prints line by line, indented: `→ f(3)` down to `→ f(0)`, then `←` lines back out. A bracket joins each `→` to its `←` as it appears, so the nesting reads like parentheses.
  - For the coroutine aside, two small figures pass a baton back and forth, in one line.
- **S8-2 · Activation trees.**
  - The tree grows like a plant as the program runs. `f(3)` is the root. `pred(3)` sprouts to the left, then `f(2)` to the right, and so on down.
  - Nodes that have returned fade to outline. A counter at the corner ticks to **7**.
- **S8-3 · What a record holds.**
  - A blank form, the frame template for `f`, with labelled slots: parameters, locals, result, saved state, control link, access link.
  - The template is stamped twice, once for `f(3)` and once for `f(2)`. The two forms are identical except for the `n` slot, 3 in one and 2 in the other.
- **S8-4 · Two links.**
  - Program L's frames: L, then W₁ (popped), then D and W₂, stacked. A gold control-link thread runs from each frame back to its caller on the left; a violet access-link thread runs from each `W` to L on the right.
  - A lookup of `n` from W₂ is a bead. On the *dynamic* setting it slides up the gold thread and stops at `D`'s `n`. On *lexical* it rides the violet thread to L's.
- **S8-5 · Heap or stack.**
  - On the left, a heap: frames lie scattered, and a broom sweeps away the ones nothing points to.
  - On the right, a spring-loaded plate dispenser: frames P, Q, R are pushed in and sink down, then pop back up R, Q, P.
  - A last frame pops, and a dashed outline marks where it was: nothing can be left pointing there.
- **S8-6 · Static variables.**
  - A tally counter is mounted on the wall outside the stack, in the static area, reading 0.
  - Each new frame of `f` reaches out and clicks it, so it reads 1, 2, 3, 4 as the frames stack up. Each frame keeps a private `result` slot, which fills on the way out (1, 1, 2, 6). The counter still reads 4 when the stack is empty.

## S9. Procedures in C (~3.4 min) *[§5.6: "Memory Layout for C Programs", Fig. 5.18, "Storage for Local Variables", "Procedure Call and Return in C", Fig. 5.19, "Variable Access at Run Time", "Procedures as Parameters", "Dangling Pointers", "Tail-Recursion Elimination", Example 5.21, Figs. 5.20–5.23]*

**S9.1: Two places to look**
- C procedures cannot nest. A name in a procedure is either local to it or global to all procedures, so C needs no access links, only control links.
- Memory for a running C program: the **code** (with the program counter moving through it), **static** global data, the **stack** of frames, and at the other end the **heap**, for data allocated and freed by library calls.
- A block's locals live in its procedure's frame. Blocks that never run at the same time can share the same space.
- Passing a procedure as a parameter is simple in C: its nonlocals are all globals, at places fixed at compile time. A sort can take a comparison function; a menu can take the procedure to run for each item.

**S9.2: A C frame**
- From the top: incoming parameters, saved state (including the control link), local variables, temporaries for partial results, and, at the bottom, outgoing parameters that become the next frame's incoming ones.
- The **caller** evaluates the actuals and places them, and saves what is needed to resume, including the return address. The **callee** reserves its locals and temporaries, runs, puts any result where the caller can find it, restores the registers, returns to the saved address, and the stack is popped.
- Every variable is at **frame pointer + displacement**, with the displacement fixed at compile time. `printf`, whose arguments vary, reads its first argument, the format, from a known place, and uses it to find the rest.

**S9.3: Returning the address of a local**
- `int f(void) { int x = 1; return x; }` is fine: the value 1 is copied out.
- `int *g(void) { int x = 1; return &x; }` returns the address of a local, and that frame is popped on return. The pointer now **dangles**, and using it gives unpredictable results.

**S9.4: Binary search, recursively**
- `search(lo, hi)` looks for `T` in the sorted `X[lo..hi]`: empty range, no; middle element equals `T`, yes; otherwise search the half that can still hold `T`.
- `X = {0, 11, 22, 33, 44, 55, 66, 77}`, `search(1, 7)` for 55: the first frame has `k = 4` (44, too small), the second `lo = 5, hi = 7, k = 6` (66, too big), the third `lo = 5, hi = 5, k = 5`: found. "Yes" is copied back up through three frames.

**S9.5: Search for 40** — *pause beat 3*
- *Pause.* Same table, same recursive search, but for 40. How many activations of `search`, and what comes back?
- Four: `1..7` (`k = 4`, 44 is too big), `1..3` (`k = 2`, 22 is too small), `3..3` (`k = 3`, 33 is too small), and `4..3`, which is empty, so "no".

**S9.6: Tail calls become jumps**
- Each recursive call here is the last thing its activation does: a **tail call**. The caller's frame just waits to be popped.
- So replace `search(lo, k−1)` by `hi = k−1; goto L;`, where `L` labels the first statement. One frame, overwritten in place: `k = 4`, then `6`, then `5`.

**Slides and animation**
- **S9-1 · Two places to look.**
  - A memory map as a tall strip: code at the top, with a program-counter cursor sliding through it; then static globals; then the stack, growing down; and the heap at the bottom, growing up. The gap between stack and heap breathes as calls come and go.
  - Then a single frame slot is time-shared: two disjoint blocks take turns in it, its label alternating between `i` and `j`.
  - Last, for procedure parameters, a `compare` plug slots into a sort.
- **S9-2 · A C frame.**
  - The frame is built field by field, top to bottom. Fields the caller fills are tinted one shade and those the callee fills another, with a brace for each side.
  - The frame pointer is pinned at the saved state, and a ruler unrolls from it, marking each field by its displacement *(for example, fp + 8, fp − 4)*.
  - For `printf`, the first argument glows and draws lines to the arguments after it: it is the map to the rest.
- **S9-3 · Returning the address of a local.**
  - `f`'s frame hands its value 1 out to the caller before it pops, and nothing is lost.
  - `g`'s frame returns `&x`: a gold arrow from the caller points into `g`'s frame. The frame then switches off like an old TV (`tvSignalOff`, its only use), shrinking to a bright line and then nothing.
  - The arrow is left pointing into the dark space and turns red.
- **S9-4 · Binary search, recursively.**
  - The sorted table is a ruler, 0 to 77, with two calipers for `lo` and `hi`. The jaws close in on each call: `1..7` with `k = 4`, then `5..7` with `k = 6`, then `5..5` with `k = 5`.
  - A new frame stacks for each call, with its `lo`, `hi` and `k`. On *found*, "yes" bubbles up through the three frames.
- **S9-5 · Search for 40** (pause).
  - The question and the table are shown, next to an empty counter: *? activations*.
  - After the countdown, frames drop one at a time like coins into a slot, and the counter clicks to **4**. The last frame reads `lo = 4, hi = 3`: empty, so it answers no.
- **S9-6 · Tail calls become jumps.**
  - In the code, `return search(lo, k-1);` morphs into `hi = k-1; goto L;`, and a loop arrow curls back up to the label `L`.
  - On the stack there is now one frame. On each pass, an eraser swipes over the changed fields and the new values are chalked in: `k` = 4, then 6, then 5.

## S10. Nested procedures in Pascal (~3.6 min) *[§5.7: "Visibility Rules", "Access to Nonlocals: Control and Access Links", Fig. 5.24, Figs. 5.25–5.26, "Variable Access", "Setting Up Access Links", "Procedure Call and Return", "Procedures as Parameters", "Displays for Faster Access", Figs. 5.27–5.28, "Display Maintenance"]*

**S10.1: Who can see what**
- `program U` contains `V` and `A`; `V` contains `W`; `A` contains `B`. A variable of `U` is visible in all five; one of `V` in `V` and `W`; one of `W` only in `W`.
- Procedure names follow the same rule: `V` can be called from `V`, `W`, `A` and `B`, but `W` from neither `A` nor `B`.

**S10.2: A Pascal frame**
- A layout based on the portable Pascal P-compiler, which helped spread Pascal to many machines: function result, access link, control link, saved state, parameters, local variables, and temporaries.
- The caller reserves the top part, up to the parameters; the callee reserves the rest.

**S10.3: Why access links**
- `M` contains `P`, `P` contains `Q`, `Q` contains `R`; `P` declares `x`, `y`, `z`. `P` sets `x` and calls `Q`; `Q` sets `y` and calls `R`; `R` sets `z` and calls `P` again.
- After `M → P → Q → R`, each callee is nested in its caller, so both links point to the caller. Then `R` calls `P`: the new P's control link points to `R`, but its access link points to `M`, which encloses `P` in the text.
- `P` can recurse, so how many frames sit between a `P` and `M` cannot be known at compile time. The access link finds `M` at run time.

**S10.4: Following links**
- Nesting depths: `M` 1, `P` 2, `Q` 3, `R` 4. A nonlocal is reached by following *(use's depth − declaration's depth)* access links, then a fixed displacement in the frame reached.
- `y` in `Q`: one link, to the right `P`. `z` in `R`: two links. Both counts are known at compile time.
- Setting up a link: when `R` (depth 4) calls `P` (depth 2), follow 3 access links from `R`'s frame to reach `M`, and point the new P's access link there.

**S10.5: Procedures as parameters**
- A procedure passed as a parameter carries an access link with it: its lexical environment. When it is finally called, that link becomes the access link of its frame.

**S10.6: Displays**
- A **display** is an array `d[1..k]` with `d[i]` pointing to the most recent frame at depth `i`. A nonlocal at depth `i` is one array lookup away, plus the displacement. Here `k` is 4.
- One way to keep it right: save the whole display in the caller's frame on each call, and restore it on return. This also handles procedure parameters, but every call pays for it.
- A cheaper way, when no procedures are passed as parameters: a callee at depth `i` saves only the old `d[i]` in its frame and points `d[i]` at itself; on return, it restores `d[i]`. When `R` calls `P`, `d[2]` moves to the new P, and `d[3]`, `d[4]` wait, untouched, for the return to `R`.

**Slides and animation**
- **S10-1 · Who can see what.**
  - A floor plan: house `U`, with rooms `V` and `A`; `W` is inside `V`, and `B` inside `A`.
  - A lamp placed in a room is a variable. Its light fills that room and every room inside it, but no room outside. The lamp moves from `U` (the whole house) to `V` (`V` and `W`) to `W` (`W` alone).
  - Procedure names light up the same way: `V`'s name is lit in `V`, `W`, `A` and `B`, while `W`'s stays dark in `A` and `B`.
- **S10-2 · A Pascal frame.**
  - The Pascal frame slides in beside the C frame, and lines join the matching fields.
  - The fields C does not have (the access link and the function-result slot) get a *new* badge. A brace marks *caller reserves* above the parameters and *callee reserves* below.
- **S10-3 · Why access links.**
  - Three stack snapshots play in sequence: `M → P → Q → R`, then `R` calls `P`, then that P calls `Q`. Control links are on the left and access links on the right, as curves.
  - When `R` calls `P`, the new P's access link arcs past `R`, `Q` and the old P to land on `M`.
  - Then frames are added between that `P` and `M` (more recursion), and the access link stretches like an elastic band, still holding on.
- **S10-4 · Following links.**
  - Nesting depth becomes height on a contour map (`contourLines`, its only use): `M` is the plain at level 1, and `R` is the peak at level 4.
  - Going from `R` down to `P` crosses 2 contour lines, which is 2 access links. Going down to `M` crosses 3.
  - The map folds back into the stack, where a hop counter on the violet links counts 1 for `y` in `Q`, 2 for `z` in `R`, and 3 to set up the new P.
- **S10-5 · Procedures as parameters.**
  - A procedure card is packed with a luggage tag: its access link, pointing to its home frame.
  - It is carried into another procedure's frame. When it is finally called, the tag unclips and becomes the access link of its new frame, pointing home.
- **S10-6 · Displays.**
  - A switchboard of four sockets, `d[1]` to `d[4]`, each with a cable plugged into a frame.
  - When `R` calls `P`, the `d[2]` cable is unplugged, its old plug is tucked into a pocket in the new P's frame (a heavy line), and the cable is replugged into the new P. `d[3]` and `d[4]` go grey but stay plugged.
  - On return, the plug comes back out of the pocket and goes back in its old socket.

## S11. Close (~0.8 min) *[Bibliographic notes]*

**S11.1: Where these came from**
- Recursion reached Algol 60 through one clarifying sentence in its report. Its immediate consequence: several activations of one procedure can be live at once, so variables cannot all be placed before the run.
- Displays were described by Dijkstra in 1960; Randell and Russell's 1964 Algol 60 compiler had stack allocation, displays and arrays sized at run time.

**S11.2: Recap and title card**
- Name to declaration: scope, settled from the text. Declaration to location: a fresh frame for every call. Location to value: assignment, while it runs.
- Title card: *A Frame for Every Call*.

**Slides and animation**
- **S11-1 · Where these came from.**
  - A page from the Algol 60 report. A highlighter swipes along the single clarifying sentence that brought in recursion.
  - Two library cards slide in beside it: *Dijkstra, 1960: displays* and *Randell & Russell, 1964: stack, displays, arrays sized at run time*.
- **S11-2 · Recap and title card.**
  - The three-link chain from S1-1 returns, each link labelled with its time: compile time, activation time, run time.
  - The last frame on the stack finishes and pops, and a clock-hand sweep (`radialWipe`, its only use) turns from it into the title card: *A Frame for Every Call*.

---

## Storyboard notes (2026-12-09)

The storyboard is in `storyboard/index.html`: 46 scenes and 197 stills. The narration estimate is 20:04, or 20:51 with the bumpers. It is built from `video/` (Remotion; the kit is copied from Days Are Not Integers). The scripts are in `src/script/p1.mjs`, `p2.mjs` and `p3.mjs`. The scenes are `src/scenes/a.tsx` to `g.tsx`. The shared parts are in `src/motifs.tsx`: `FrameCard`, `LCard` (program L), `Ribbon` (the three-link chain) and the colour scheme `FC`.

Changes from the animation plan:

- **The three-link ribbon** is added to every scene in sections 3–10 by `scenes/index.ts`, with that section's link lit. Every scene also gets a default text colour there, so bare mono text never renders black.
- **S6-1:** `tile` mirrors alternate copies, so `#define MAXBUF 4` read backwards. The copies are now plain DOM cards that fly to each `MAXBUF`. Seven heavy effects remain, once each.
- **S7-1:** `emboss` is a relief texture, not a raise. It textures the binding-occurrence chips, which also lift with a shadow.
- **S9-3:** `tvSignalOff` shows colour bars. They flash for under a second, then the frame fades to a dashed *popped* outline under the red pointer.
- **S10-4:** `contourLines` draws a generated terrain. Four nested rings for depths 1–4 are drawn on top, and the crossed rings light in gold.
- **S8-1:** the spotlight eases off once the brackets appear, so the whole trace can be read.
- **S0-1:** the film burn starts at 0.3 and clears as the block lands.
- **Fixes after review:** call-label collisions in S2-1, the lid angle in S2-5, the tags in S3-3 moved under their boxes, label wrapping in S4-2 and S4-3, the S6-2 magnet drawn as SVG, S9-6's eraser stopped after the last value, and S10-4's depth labels moved onto one line.

Video built (2026-12-09):
- **Narration:** Clyde, a trial on eleven_multilingual_v2, then the final on eleven_v4: 19:32 of narration. The speech-to-text check passed; its 5 flags were digits or real repeats.
- **Output:** `out/a-frame-for-every-call.mp4`, 20:19, 214 MB. A hard link is at `deck/video.mp4`.
- **Sidecars:** chapters.txt (12 chapters), an .srt with 384 cues, and thumbnail.png.
- **Pause beats:** all three show no answer during the countdown.

## Appendix A: Facts to confirm or decide before building

1. **Setting up an access link.**
   - Step 3 of the Pascal calling sequence says: if the caller's and callee's nesting depths differ by *d*, "the callee's access link will point to a frame found by following *d* access links from the callee's frame".
   - That cannot be followed from the callee's frame, whose link is the thing being set. Counting from the caller, it takes *d* + 1 links (caller depth − callee depth + 1). The source's own example agrees: `R` (depth 4) calling `P` (depth 2) follows 3 links from `R` to `M`.
   - The video uses the worked example and the corrected count.
2. **"Deallocated upon block entry"** should read "upon block exit" (in "Storage for Local Variables" for C). The video says "exit".
3. **`g` returns a pointer.** The dangling-pointer example declares `int g(void) { int x = 1; return &x; }`. Returning `&x` needs a pointer result, so the video writes `int *g(void)`.
4. **Example 5.2** says "the formal parameter `x` and its result type `integer` appear within parentheses"; it means "its type". The figure is right. The video follows the figure.
5. **Exercise 5.9** refers to the stack snapshots "in Fig. 5.22 and 5.23"; the recursive snapshots are Fig. 5.21. Not used in the video.
6. **"Some successors of Pascal, such as Oberon and Modula-3, have abandoned stack allocation in favor of heap allocation."** Doubtful: both are commonly implemented with a stack of frames, and added garbage-collected heaps for dynamic data. **Decision:** leave out (recommended), or confirm against their reports first.
7. **Fig. 5.17's trace** prints `count` on entry before it is incremented (0, 1, 2, 3), and 4 on every exit. The video shows it that way and says "after `f(3)`, `count` is 4".
8. **Algol 60 history.** The epigraphs (Perlis 1978; Bauer 1981) and the bibliographic notes (Naur on McCarthy, the clarifying sentence) are quoted or paraphrased with names and years on screen. Perlis's quote mentions confusion over whether the committee voted against recursion or against a `recursive` keyword; the video leaves that detail out.
9. **The early Fortran footnote** (`swap(1, 2)` swapping constants) is told as the source tells it, as something early compilers allowed, with no specific compiler named.
10. **Program sources.** The binary search is the source's own C program (Figs. 5.20, 5.22); the C frame layout is credited to Johnson and Ritchie (1981); the Pascal frame layout to the P-compiler (Nori et al., 1981). Each is credited on screen as "adapted from".
11. **Checked by script:** `area(2, 5, square) = 43.5` vs 39; the swaps under value, reference, value-result and macro; `foo(i, j)` under reference and value-result; the 7-node activation tree; the `count` trace; both binary searches.
12. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - **Example values:** `x` 41 → 42 (S1-1), the address 208 and value 42 (S3-1), the character read by `nget` (S3-2), and the displacements `fp + 8`, `fp − 4` (S9-2).
    - **Metaphors:** the notebook cut-and-paste, the call button and tally, the staircase, the shelf of lidded boxes, the glass wall and photocopy, the clip-on tags, the claim tickets, the valves, the magnet, the sticky notes, the plate dispenser, the broom, the wall counter, the calipers, the coins, the floor plan and lamp, the contour map, the luggage tag and the switchboard. Each is a picture of the stated rule, not data.

    **Computed and exact:**
    - the area readouts 43.5, 40.125, 39.28, 39.07 and the true 39;
    - the factorial results 1, 1, 2, 6 and the 7-node activation tree;
    - every swap outcome and both `foo` outcomes;
    - both outputs of program L, before and after renaming;
    - the binary-search frames for 55 and for 40;
    - the `count` values 0 to 4;
    - the access-link counts 1, 2 and 3.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `:=` | gets | "gets" |
| `eoln`, `readln` | end of line, read line | "end-of-line", "read-line" |
| `&a`, `*px` | address of a, star p x | "the address of a", "star p-x" |
| `#define` | define | "define" |
| `MAXBUF` | max buf | "max buff" |
| `printf`, `scanf` | print-f, scan-f | "print-f", "scan-f" |
| `d[2]` | d of 2 | "d of two" |
| `fp` | frame pointer | "frame pointer" |
| W₁, W₂ | W one, W two | "the first W", "the second W" |
| Algol 60 | AL-gol sixty | "Algol sixty" |
| Ada | AY-da | "Ada" |
| Simula 67 | SIM-yoo-la | "Simula sixty-seven" |
| Modula-2 | MOD-yoo-la two | "Modula two" |
| Dijkstra | DIKE-stra | "Dike-stra" |
| Rutishauser | ROO-tis-how-zer | (not spoken) |

## Appendix C: Build plan

The same Remotion pipeline as *Days Are Not Integers*:
- the project in `products/a-frame-for-every-call/video/`, copied from `products/days-not-integers/video/`, with all its kit fixes (fixed `fps = 30`, ligatures off, `white-space: pre` code lines, `tools/frame.mjs` with the output file first);
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 5, and a `VIDEO_INDEX.md` row.

New pieces likely needed: a frame-stack component (stacked records with fields, control links on the left, access links on the right), an activation-tree drawer, and small interpreters for the swap variants and the scope rules, so every value on screen is computed.

Storyboard built (see Storyboard notes).

## Appendix D: Decisions

- **Title.** *A Frame for Every Call* is a working title. Alternatives: *Which n?*, *Last In, First Out*, *Where the Variables Live*.
- **Corrections.** Show the corrected forms with no comment (recommended), or point them out on screen. See Appendix A.1–A.3.
- **Pause beats.** Other candidates:
  - `area(2, 5, square)`: what does the one-line approximation give? (43.5);
  - `count` after `f(3)` (4);
  - how many access links from `R` to `M`? (3).
- **Exercises not used:**
  - 5.1–5.3, parameter passing: one fragment that differs under all four methods, `swap2` under each method, and call-by-name with `A[p()]`;
  - 5.4–5.5, balanced parentheses in C and their activation trees;
  - 5.6, why macro expansion gives dynamic scope;
  - 5.7, quicksort with entry/exit traces;
  - 5.8, `printf` in the calling sequence;
  - 5.9, snapshots for a search for 40 (the pause beat in S9.5 takes the count from it);
  - 5.10, dynamic arrays in the frame;
  - 5.11–5.12, Fig. 5.25 step by step, with access links and with a display.
  - A later worked-problems video could take them up.
- **Length.** If time is short, cut in this order:
  1. S10.5, procedures as parameters;
  2. S2.5, why procedures;
  3. S4.2, Ada's modes;
  4. the whole-display method in S10.6, keeping only the cheaper one.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 5 epigraphs (Perlis, Bauer), opening (Hopper, procedures, activations) | S0.1–S0.2 |
| Ch. 5 opening, Fig. 5.1 (three mappings) | S1.1 |
| §5.1 procedure calls, `eoln`/`readln`/`read(ch)` | S2.1 |
| §5.1 elements of a procedure, Examples 5.1–5.2, Fig. 5.2 | S2.2 |
| §5.1 Example 5.3, Figs. 5.3–5.4 (area) | S2.3 |
| §5.1 recursion, Example 5.4, Fig. 5.5 | S2.4 |
| §5.1 benefits of procedures | S2.5 |
| §5.2 opening, Pascal/C/C++ defaults | S3.1 |
| §5.2 call-by-value, Examples 5.5–5.7 | S3.2 |
| §5.2 call-by-reference, Example 5.8, Fortran footnote | S3.3 |
| §5.2 C pointers, `swapc` | S3.4 |
| §5.2 call-by-value-result, Ada modes, aliases, Example 5.9 | S4.1–S4.3 (pause 1) |
| §5.3 opening, lexical vs dynamic, Example 5.10, Fig. 5.6 | S5.1–S5.2 (pause 2) |
| §5.3 renaming of locals | S5.3 |
| §5.3 macro expansion, naming conflicts, Example 5.11, Fig. 5.7 | S6.1–S6.2 |
| §5.3 textual substitution, Example 5.12 | S6.3 |
| §5.3 call-by-name and lexical scope | S6.4 |
| §5.4 binding and bound occurrences, Examples 5.13–5.14 | S7.1 |
| §5.4 C blocks, Fig. 5.8, most-closely-nested rule | S7.2 |
| §5.4 nested Pascal procedures, Fig. 5.9 | S7.3 |
| §5.5 opening, Fig. 5.10 (three times) | S1.2 |
| §5.5 control flow, coroutines, Example 5.15, Fig. 5.11 | S8.1 |
| §5.5 activation trees, Example 5.16, Fig. 5.12 | S8.2 |
| §5.5 elements of a record, Fig. 5.13, Examples 5.17–5.18 | S8.3 |
| §5.5 control and access links, Example 5.19, Figs. 5.14–5.15 | S8.4 |
| §5.5 heap, stack, Fig. 5.16, limitations | S8.5 |
| §5.5 static variables, Example 5.20, Fig. 5.17 | S8.6 |
| §5.6 memory layout, Fig. 5.18, storage for locals | S9.1 |
| §5.6 call and return, Fig. 5.19, variable access, `printf` | S9.2 |
| §5.6 procedures as parameters in C | S9.1 (one line: globals are found at fixed places) |
| §5.6 dangling pointers | S9.3 |
| §5.6 tail recursion, Example 5.21, Figs. 5.20–5.23 | S9.4–S9.6 (pause 3) |
| §5.7 visibility rules | S10.1 |
| §5.7 frame layout, Fig. 5.24 | S10.2 |
| §5.7 access links, Figs. 5.25–5.26 | S10.3 |
| §5.7 variable access, setting up links, call and return | S10.4 |
| §5.7 procedures as parameters | S10.5 |
| §5.7 displays, Figs. 5.27–5.28, maintenance | S10.6 |
| Exercises 5.1–5.12 | Not used (Appendix D) |
| Bibliographic notes | S11.1 |
