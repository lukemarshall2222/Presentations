# One Way In, One Way Out
### Statements, structured control flow, and the invariants that tie a program's text to what it does
*An explainer for Chapter 3, "Statements: Structured Programming", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 59–100 (PDF pp. 79–120). It also uses the Part II opening on book pp. 55–57 (PDF pp. 75–77). The source is a scan in `material/PL-con-con.pdf`. The figures, code fragments and proof rules were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the two earlier ones on this source. Every construct is explained on screen; no language background beyond "a little code" is needed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 3.5", "Figure 3.14" or "Exercise 3.13". Section tags like *[§3.5]* are production notes only.
- **Forward references are dropped.** The source points ahead to pointers and data structures ("Chapter 4"), procedures ("Chapter 5") and nondeterminism ("Chapter 12"), and back to the dangling else ("Section 2.4"). The video says none of it. The dangling else is re-explained in one line where it is needed.
- **It is honest about dates.** The source's picture of compilers and languages is from the mid-1990s. Implementation details, such as when a compiler uses a jump table, are presented as one compiler's strategy, not as how all compilers work today.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S3.4, S5.3 and S8.4), each with the 4-second countdown ring.
- **One animation per slide, and no device twice.** Each section ends with a list of its slides; each slide has one animation idea, and no idea is used on two slides. The rules for that list:
  - Each animation shows the idea the narration is on: where control goes, what an assertion claims, what a rule concludes. None is decoration.
  - Every program run on screen is the real run, from a small interpreter for the statements shown, so tokens, outputs and variable values are exact. Values invented for a demonstration are labelled *for example*.
  - The exceptions to "no device twice" are the recurring elements below, and one deliberate callback: S10-2 brings back the two programs from S0-1.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it. Ten heavier effects appear once each, each tied to a meaning:
    - `pixelDissolve`: the old value forgotten (S1-1);
    - `zoomBlur`: a short text unspooling into a long computation (S1-2);
    - `lightTrail`: control flowing through an if (S3-1);
    - ~~`cylinder`~~: replaced in the storyboard by a CSS 3D odometer (see Storyboard notes);
    - `venetianBlinds`: case opening one arm (S4-2);
    - `fisheye`: the "accident of syntax" (S5-1);
    - `tear`: one stray semicolon (S5-3);
    - `halftone`: the 1986 magazine experiment (S7-1);
    - `scanlines`: C reading characters from a terminal (S9-2);
    - `shatter`: the goto version, at the end (S10-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `@remotion/paths`).
  - Anything drawn that is not in the source is labelled on screen as an illustration. Appendix A.11 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~24 min (11 sections, 35 beats). The cuts in Appendix D bring it to about 22. |
| **Assumed audience** | Someone who has written a few loops and `if` statements in some language, and has met `goto`, `break` or `return` without thinking about why they are shaped the way they are. No background in proofs, compilers or Pascal is needed. |
| **Thesis** | In an imperative program, values change as it runs, and the text we write is not the computation that happens. **Structured statements** close that gap from one side. Each one has a single entry and a single exit, so the flow of control can be read off the shape of the text. That holds for sequence, if, while, repeat, for and case. Break, continue and return bend the rule but keep loops readable; goto breaks it. **Invariants** close the gap from the other side. An invariant is a condition that holds every time control reaches a point, so it describes every run at once. Single-entry, single-exit statements make invariants easy to state and to compose. Proof rules make them precise, and invariants are best used to *design* a program, not to check it afterwards. Small syntax choices matter too: semicolons, closing keywords and the else that dangles. |
| **One-line answer** | Give every statement one way in and one way out, and attach to each point a condition that holds every time control gets there; then the text tells you what the computation does. |

**Terminology (say each once, when it first appears):**
- **Action:** a step that can change the values of variables; an **assignment** `x := E` is the typical one (the old value is forgotten).
- **Program vs computation:** the static text we write vs the dynamic sequence of actions when it runs.
- **Structured control flow:** the flow of control is evident from the syntactic structure of the text. **Single-entry/single-exit:** control enters a construct at one point and leaves at one point.
- **Compound statement:** statements grouped by `begin … end` (or `{ … }` in C).
- **Definite iteration:** the number of passes is known when the loop starts (`for`). **Indefinite iteration:** it is decided by the computation (`while`, `repeat`).
- **Separator vs terminator:** a delimiter between elements vs after each element.
- **Assertion:** a true/false condition on the state of a computation. **Invariant:** an assertion that holds every time control reaches a given point. **Precondition / postcondition:** an assertion just before / just after a statement.
- **Sentinel:** a copy of the value being searched for, placed where the search is sure to stop.
- **Partial correctness:** if the precondition holds and the statement terminates, the postcondition holds. **Total correctness:** partial correctness plus termination.
- **Proof rule:** given formulas above a line, conclude the formula below it. **Axiom:** a rule with nothing above the line.

### Notation on screen
- **Code** keeps the source's Pascal-style pseudocode: bold keywords, italic names, `:=` for assignment, `≠` for not-equal. C fragments are shown in mono, exactly as the source gives them, with the one fix in Appendix A.1.
- **Assertions** sit in braces, `{ x ≥ y }`, as in the source, in a fixed colour.
- **Proof rules** are drawn as fractions: premises above a rule line, conclusion below, the rule's name to the right.
- **Never more than ~4 lines of text** on screen besides a code panel. Lists build one item at a time.

### Visual language
- **Canvas:** the same as the earlier videos on this source: a dark background and rounded cards. Figtree for prose; JetBrains Mono, with ligatures off, for code.
- **Colours for the whole video:**
  - **Gold:** control. The control token and every arrow it follows.
  - **Teal:** assertions and invariants: every `{ … }`, every pin.
  - **Blue:** values in variables and on input and output tapes.
  - **Green:** a check that passes, an answer. **Red:** a check that fails, an error, a jump you can't see the end of.
  - **One hue per language** where they are compared: Pascal (blue-white), Modula-2 (violet), C (orange).
- **Code panels** show the source's code exactly, with the fixes in Appendix A.1–A.2. The line being executed gets a gold bar in the gutter.
- **Never more than ~4 lines of text** on screen besides a code panel. Lists build one item at a time.

### Recurring elements
1. **The control token.** A small gold disc that *is* the flow of control. It walks the code panels in S0, S2, S3, S5 and S9, and runs through every flow diagram. Wherever it is, that is where the program is.
2. **The invariant pin.** A teal map-pin carrying `{ … }`, pushed into a program point. When the control token passes a pin, the pin checks its claim against the live values and flashes green. It is planted in S2-2 and returns in S7 and S10-2.
3. **The runs.** The input `1 1 2 2 2 3 1 4 4` drawn as number chips, with translucent brackets around the runs. It opens the video, carries S2, and closes it.

### Running examples (all from the source)
- **Remove adjacent duplicates:** `1 1 2 2 2 3 1 4 4` becomes `1 2 3 1 4`. It appears in three forms:
  - with gotos;
  - with `while` and `repeat`;
  - as the complete Pascal program `uniq`, which stops at a 0.
  Seen as runs: `[1 1] [2 2 2] [3] [1] [4 4]`. Checked by script: both versions give `1 2 3 1 4`, and `5 7` for `5 5 7 0`.
- **The leap-year conditional:** divisible by 400, then by 100, then by 4.
- **`while x ≥ y do x := x − y`:** the first invariant, with `{ x ≥ 0 and y > 0 }` before the loop and inside it.
- **Linear search with a sentinel:** the table `A[1..n]` with an unused `A[0]`. The search develops in four steps, (a) to (d), ending in three lines: `A[0] := x; i := n; while x ≠ A[i] do i := i − 1; return i`.
- **Binary search:** a short description that, in one experiment, only about 10 percent of professional programmers could turn into correct code.
- **C's line-skipping loop:** `for(;; c = getchar())` with `continue` for blanks and tabs, `break` for anything that is not a newline, and `++lineno`.

### Pause beats (4 s countdown ring each)
1. **S3.4, Leap or not?** Under the rule (divisible by 400: yes; else by 100: no; else by 4: yes), is 1900 a leap year? Is 2000? *(1900: no; 2000: yes.)*
2. **S5.3, One stray semicolon.** In Pascal, `if expr then ; stmt`. When `expr` is false, does `stmt` run? *(Yes, always. The semicolon ends the if, whose then part is an empty statement; `stmt` is the next statement in sequence.)*
3. **S8.4, Work backwards.** What precondition guarantees `{ j > 0 }` after `j := j − 1`? *(`j − 1 > 0`, which simplifies to `j > 1`.)*

---

## S0. Cold open (~1.0 min) *[Part II opening, Fig. II.1(a)–(b); Ch. 3 epigraph (Dijkstra 1972)]*

**S0.1: The same job, twice**
- Two short programs side by side. Both read numbers and remove adjacent duplicates.
  - **Left:** numbered lines and three `goto` statements. To follow it, your eye jumps from line to line.
  - **Right:** a `while` with a `repeat` inside it. Control flows down the page and loops back where the indentation says it will.
- Same input, same output: `1 1 2 2 2 3 1 4 4` becomes `1 2 3 1 4`.

**S0.2: Progress through the text**
- One language designer's aim: programs so well structured that the effort to understand them grows only with their length. Progress through the computation should be understood as progress through the text. *(On screen: "Edsger Dijkstra, 1972".)*
- Two ideas get us there: statements with **one way in and one way out**, and **invariants**, conditions that hold every time control reaches a point.

**Slides and animation**
- **S0-1 · The same job, twice.**
  - Split screen: the goto program on the left, the structured one on the right. One input tape, `1 1 2 2 2 3 1 4 4 0`, feeds both.
  - A control token runs each program at the same time, on the real run. On the left it leaps between numbered lines along gold arcs, each goto drawing its arc as it is taken, until the left side is a tangle. On the right it flows down the page and loops back along the indentation.
  - Two output tapes fill identically, `1 2 3 1 4`. The left one ends under 10 jumps along 3 distinct arcs, drawn heavier each time one is reused; the right one ends under a single loop rail.
- **S0-2 · Progress through the text.**
  - The structured program alone. A reading bar slides down its lines as the quote is read.
  - Beside it, the computation unrolls as a timeline of actions. Each action is tied by a thin line to the text line that caused it, and the lines fan back to the same few text lines on every pass. That is progress through the computation understood as progress through the text.
  - The two ideas land as two keystones: *one way in, one way out* and *invariants*.

## S1. Programs are not computations (~1.6 min) *[§3 opening; §3.1 opening, "Static Programs, Dynamic Computations", "Design Principles"; Part II opening (first-class values)]*

**S1.1: Values change**
- In imperative programming, values of variables change as the program runs. `x := 2 + 3` computes 5, gives it to x, and forgets x's old value.
- Arrays allow random access: `A[i] := x` changes one element by its position. Procedure calls such as `read(x)` and `writeln(x)` can change values too.

**S1.2: A short text, a long computation**
- The computation `writeln(1, 1*1)`, `writeln(2, 2*2)`, `writeln(3, 3*3)` is written once as `for i from 1 to 3 do writeln(i, i*i)`.
- `while there is input do something`: here the number of repetitions isn't known until the program runs.
- The static text is not the dynamic computation. Trouble starts when a reader can't tell from the text what will happen when it runs.

**S1.3: Two principles**
- **Structured programming:** the structure of the program text should help us understand what the program does.
- **Efficiency:** a language must let an assignment-oriented machine be used directly and efficiently.
- These don't fight. Structured programs can be just as fast, and they are easier to tune because they are easier to read.

**Slides and animation**
- **S1-1 · Values change.**
  - A variable box `x` holding `7`, labelled *for example*. `x := 2 + 3` types in, and `2 + 3` collapses to `5`.
  - The 5 slides into the box while the old 7 breaks into pixels and is gone (`pixelDissolve`, its only use): the old value is forgotten.
  - An array strip `A[1..5]` follows: `A[i] := x` drops 5 into the cell that the arrow `i` points at.
  - `read(x)` pulls the next value off an input tape into x.
- **S1-2 · A short text, a long computation.**
  - One line: `for i from 1 to 3 do writeln(i, i*i)`. A `zoomBlur` burst, its only use, and the line unspools downward into its three actions: `writeln(1, 1)`, `writeln(2, 4)`, `writeln(3, 9)`. Three printed lines fill a small output pane.
  - Then `while there is input do something`. Its strip keeps unspooling, with a dashed, open end labelled *length unknown until it runs*.
- **S1-3 · Two principles.**
  - Two cards, *Structured programming* and *Efficiency*. Each has a jigsaw edge. They slide toward each other as if to clash, then interlock cleanly.
  - The joined piece carries the line *structured programs can be just as fast, and are easier to tune*.

## S2. A first invariant (~2.0 min) *[§3.1 "A Running Example", "Invariants: Program Design"; Fig. 3.1]*

**S2.1: Runs**
- Remove adjacent duplicates: `1 1 2 2 2 3 1 4 4` becomes `1 2 3 1 4`. The two 1s that remain aren't adjacent.
- Think in **runs**, not elements: `[1 1] [2 2 2] [3] [1] [4 4]`. Repeatedly: read x, write x, skip past the duplicates of x.
- How do we know the duplicates have been skipped? Only by reading one element too far, because an element must be read before anything can be decided about it.

**S2.2: Start from the invariant**
- An **assertion** is a true/false condition on the state, such as `x > y`. An **invariant** is an assertion that holds *every time* control reaches its point.
- Correctness is a property of the computations, not of the text. An invariant is attached to a point in the text and speaks about every computation, so it bridges the two.
- Design from the invariant: `{ here, x is the first element of a run }`. Write x, then `repeat read(next) until next ≠ x`. Now `{ here, we have read one element too many }`, so `x := next` restores the invariant.

**Slides and animation**
- **S2-1 · Runs.**
  - The input chips sit on a conveyor. Translucent brackets snap around the runs one by one: `[1 1] [2 2 2] [3] [1] [4 4]`.
  - A reading head steps along. It reads x and copies it to the output, reads past the duplicates, and then reads one element past the run. That extra element flashes red, *one too far*, and slides into place as the next x.
  - The first run plays at reading speed, the rest fast. The output fills `1 2 3 1 4`.
- **S2-2 · Start from the invariant.**
  - The fragment from the source in a code panel. The invariant pin `{ here, x is the first element of a run }` is pushed into the top of the loop body (recurring element 2).
  - The program runs on the input. Each of the five times the control token reaches the pin, the pin flashes green and the current x on the conveyor lights as the first chip of its run.
  - A thin line from the pin fans out to five dots on a timeline below: *one point in the text, five moments in the computation*.
  - Then `{ here, we have read one element too many }` is pinned below the repeat, and `x := next` makes the first pin true again.

## S3. One way in, one way out (~3.2 min) *[§3.2: opening, Fig. 3.2, "Composition", "Selection: Conditional Statements", Example 3.1, "Looping Constructs", Example 3.2, Fig. 3.4]*

**S3.1: What "evident" means**
- **Structured control flow:** a program is structured if the flow of control is evident from its syntactic structure.
- "Evident" made precise: **single-entry/single-exit**. For `if E then S₁ else S₂`, control enters at the top, tests E, takes S₁ or S₂, and leaves at one exit at the bottom. There is no other way into S₁ or S₂.
- Every Pascal statement except `goto` has this shape.

**S3.2: Sequence and grouping**
- Control flows through `temp := x; x := y; y := temp` in order. Wrapped in `begin … end`, the three become one compound statement that can go wherever a statement can.
- The sequence can be empty: `begin end`.

**S3.3: Conditionals**
- `if E then S₁ else S₂`, and the variant `if E then S` with no else. Its control flow is described only in terms of its own parts, so it can be understood without the rest of the program.
- Style for nested choices: chain them as `if … then … else if … then … else …` instead of nesting ifs inside then parts.
- The leap-year rule, from the Gregorian calendar (adopted in Britain and its colonies after 1752):
  ```
  if year mod 400 = 0 then leap := true
  else if year mod 100 = 0 then leap := false
  else if year mod 4 = 0 then leap := true
  else leap := false
  ```

**S3.4: Leap or not?** — *pause beat 1*
- **Pause:** is 1900 a leap year? Is 2000?
- **Answer:** 1900 is not: divisible by 100, not by 400. 2000 is: divisible by 400. The order of the tests is the rule.

**S3.5: While and repeat**
- `while E do S` tests first: the body may run zero times. If nothing in the body can change E, control never leaves.
- `repeat S until E` runs the body first, then tests, and stops when E is true. The body runs at least once.
- Each can be written with the other:
  - `repeat S until E` is `S; while not E do S`;
  - `while E do S` is `if E then repeat S until not E`.
- The complete program:
  ```
  read(x);
  while x ≠ 0 do begin
    writeln(x);
    repeat read(next) until next ≠ x;
    x := next
  end
  ```
  Ending its input with 0, it turns `1 1 2 2 2 3 1 4 4 0` into `1 2 3 1 4`.

**Slides and animation**
- **S3-1 · What "evident" means.**
  - Fig. 3.2 is built from entry dot, diamond `E`, boxes `S₁` and `S₂`, and the exit dot.
  - The control token enters, tests, and takes the true branch under a `lightTrail`, its only use, which leaves a fading streak along the path. A second token takes the false branch.
  - A fence then closes round the whole diagram, with exactly one inlet and one outlet. An arrow from outside tries to reach S₁ directly; it bounces off the fence, red.
- **S3-2 · Sequence and grouping.**
  - Variable boxes `x = 3`, `y = 8`, `temp`, labelled *for example*.
  - `temp := x`, `x := y`, `y := temp` run one tile at a time. The values travel between the boxes and end swapped.
  - `begin` and `end` close round the three tiles like a clamp; they become one tile that drops into a single statement slot.
  - Then `begin end` closes on nothing and still fits the slot.
- **S3-3 · Conditionals.**
  - A nested if, written with ifs inside then parts, sits as a deep staircase of indentation. It morphs (`interpolatePath` on the indent guides) into the flat else-if ladder.
  - The leap-year rule then becomes a sorting chute with three gates: `mod 400 = 0`, `mod 100 = 0`, `mod 4 = 0`. Each gate has a side bin, *leap* or *not leap*, and a last bin at the bottom.
  - A ball marked `1756`, the source's own example, drops through and is caught by the third gate: *leap*.
- **S3-4 · Leap or not?** *(pause beat 1)*
  - During the countdown, two balls wait at the top of the chute: `1900` and `2000`.
  - For the answer, 2000 drops and is caught at the first gate: *leap*. 1900 passes the first gate and is caught at the second: *not leap*.
  - Then the gates reorder themselves, with `mod 4` first, and 1900 is dropped again. It lands in *leap*, red cross: *the order of the tests is the rule*.
- **S3-5 · While and repeat.**
  - Two small loop tracks side by side. The while track has its checkpoint at the entrance; the repeat track has it at the end of the lap.
  - A token arrives with the condition already false. On the while track it is turned away and runs zero laps. On the repeat track it runs one lap, then exits.
  - The two equivalence lines slide in under the tracks.
  - The complete program then runs on `1 1 2 2 2 3 1 4 4 0` in a panel with a live *watch* window for `x` and `next`. The values flick as it fast-forwards, and the output builds to `1 2 3 1 4`.

## S4. For and case (~2.6 min) *[§3.2 "Definite Iteration", "Selection: Case Statements", "Implementation of Case Statements", Figs. 3.5–3.6; Bibliographic notes (Hoare)]*

**S4.1: Definite iteration**
- `for i := 1 to limit do A[i] := 0` runs with i = 1, 2, …, limit. `downto` counts down.
- A for loop's design turns on its index, step and limit, and four questions:
  - Are the step and limit computed once, or every pass?
  - Is the limit tested before or after each pass?
  - May the body change the index?
  - Is the index defined after the loop?
- Pascal's answers, in order:
  - once;
  - before, so the body can be skipped entirely;
  - no;
  - no.

**S4.2: Case**
- `case E of c₁: S₁; c₂: S₂; …; cₙ: Sₙ end` evaluates E once and runs the statement whose constant matches.
- Common rules:
  - constants may come in any order;
  - they need not be consecutive;
  - several constants may share a statement;
  - no constant may appear twice, or the choice would be ambiguous.
- Variations matter. In Pascal it is an error if no case matches. Modula-2 adds a default case, and ranges such as `'0'..'9'`. Writing the ten digits out by hand is error-prone, and the letters would need 52 constants.
- The case statement is the design proposal one language designer said he was "still most proud of". *(On screen: "C. A. R. Hoare, 1981".)*

**S4.3: What it costs**
- Most statements translate straight into efficient jumps. `while E do S` becomes:
  1. evaluate E;
  2. if it is false, jump out;
  3. run S;
  4. jump back to the start.
- Case statements are the exception: how they are implemented affects how they should be used. One compiler of the time chose among three strategies:
  - fewer than about seven cases: a chain of tests;
  - more: a **jump table** with max − min + 1 entries, indexed by E, if at least half the entries are used;
  - otherwise: a hash table.
- Worked example: constants 1, 11 and 121 need 121 table entries, of which 3 are used. So that compiler would use tests, the same as writing `if n = 1 … else if n = 11 … else if n = 121 …`.

**Slides and animation**
- **S4-1 · Definite iteration.**
  - `for i := 1 to limit do A[i] := 0`, with limit = 6, labelled *for example*.
  - The index is a rolling number drum, a `cylinder`, its only use. It clicks 1, 2, …, 6, and with each click the matching array cell is zeroed.
  - The four design questions appear as four toggle switches, each labelled with its question. On *Pascal's answers*, they flip one by one: *once*, *before*, *no*, *no*.
- **S4-2 · Case.**
  - The case arms are horizontal slats: `1: S₁`, `3: S₂`, `4, 5: S₃`, labelled *for example*. E is evaluated to 3, and only the slat for 3 opens (`venetianBlinds`, its only use) to show its statement.
  - The rules tick on beside it.
  - Modula-2 adds a default slat at the bottom, and ranges: a typed-out list `'0','1',…,'9'` folds up like a concertina into one chip, `'0'..'9'`.
  - Hoare's line arrives as a small quote card.
- **S4-3 · What it costs.**
  - `while E do S` compiles into a four-line target listing whose two jumps are drawn as arrows: *out if false* and *back to the top*.
  - The case constants 1, 11 and 121 then lay out a jump table of 121 tiny cells, of which three light up. A gauge reads *3 of 121 used*, against a line at *half*. It stays far below, so the table dissolves into a chain of three tests.
  - The three strategies sit as three cards: *few: tests*, *dense: jump table*, *sparse: hash table*.

## S5. Syntax matters: semicolons and closing keywords (~2.4 min) *[§3.3: opening (Ritchie), "Separators Versus Terminators", "Pascal: Semicolons and Empty Statements", Figs. 3.7–3.9, "Modula-2: Closing Keywords", "Avoiding Dangling Elses", "Additional Keywords", Fig. 3.10]*

**S5.1: Details that change usability**
- Where operators, keywords and semicolons go has nothing to do with meaning, but it affects how usable a language is. One language designer said of his own language: "An accident of syntax contributed to the perceived complexity of the language." He meant the prefix `*` for following pointers. *(On screen: "Dennis Ritchie, 1993".)*
- Two concerns: where semicolons go, and the else that dangles.

**S5.2: Separators, terminators, empty statements**
- In Pascal, semicolons **separate** statements: `begin stmt₁ ; stmt₂ ; stmt₃ end`. Terminating each statement instead is believed to cause fewer errors.
- Pascal allows an **empty statement**, so an extra semicolon before `end` is harmless: it separates `stmt₃` from an empty statement. Even `begin ; stmt ; ; stmt ; ; ; end` parses.
- But the empty statement makes semicolons significant: one more semicolon can change what a program does.

**S5.3: One stray semicolon** — *pause beat 2*
- **Pause:** `if expr then ; stmt`. When `expr` is false, does `stmt` run?
- **Answer:** yes, always. It means `if expr then begin end ; stmt`: an if with an empty then part, followed by `stmt`.
- And a semicolon after S₁ in `if expr then S₁ else S₂` is a syntax error: it ends the if, and no statement starts with `else`.

**S5.4: Closing keywords**
- Modula-2 gives its constructs a closing `end`: `if expr then SL end`. A statement list fits between `then` and `end`, so stray semicolons there are harmless.
- The dangling else disappears too. In `if E then if E then S else S` an else could belong to either if; Pascal matches it with the nearest one. In Modula-2 the `end` keywords force you to write which one you mean.
- The cost is more keywords. A chain of else-ifs ends in a pile of `end end end`. Modula-2's `elsif` keeps it to one: `if … then … { elsif … then … } [ else … ] end`.

**Slides and animation**
- **S5-1 · Details that change usability.**
  - A short C pointer statement, `*p = *q;`, labelled *for example*. A `fisheye` lens, its only use, bulges the leading `*` while Ritchie's line is read.
  - Then two cards: *semicolons* and *the dangling else*.
- **S5-2 · Separators, terminators, empty statements.**
  - The semicolons are drawn as fence posts. As *separators*, they stand between the statements. As *terminators*, each statement has one after it.
  - Then the parse tree of `begin stmt₁ ; stmt₂ ; stmt₃ end` grows (Fig. 3.7). A semicolon is dropped before `end`; the tree re-grows with a new branch that ends in an `(empty)` leaf (Fig. 3.9).
  - Last, `begin ; stmt ; ; stmt ; ; ; end` fills with ghost empty statements between the semicolons.
- **S5-3 · One stray semicolon.** *(pause beat 2)*
  - During the countdown, the line `if expr then ; stmt` sits alone, with a `expr = false` chip.
  - For the answer, the line is torn apart at the semicolon (`tear`, its only use). The left piece, `if expr then ;`, shows an empty box where the then part should be. The right piece, `stmt`, drifts down to its own line.
  - A control token with expr false skips the empty box and still lands on `stmt`: *yes, always*.
  - Then `if expr then S₁ ; else S₂` gets a red squiggle under `else`, with the caption *no statement starts with else*.
- **S5-4 · Closing keywords.**
  - Modula-2's `if … then SL end` draws as a pair of bookends. Stray semicolons dropped between them bounce and settle harmlessly.
  - The dangling-else line from Pascal appears with two possible owner arcs from the else. In the Modula-2 version, an `end` keyword slides in and blocks one of the arcs.
  - A chain of else-ifs then drops its `end end end` as a stack of blocks that topple onto each other. An `elsif` broom sweeps them into a single `end`.

## S6. Breaking out: break, continue, return, goto (~2.4 min) *[§3.4, Example 3.3, Fig. 3.11; Bibliographic notes (Plankalkül, Kosaraju, Böhm–Jacopini); Exercises 3.13–3.14]*

**S6.1: Special cases in loops**
- **Break** sends control out of the enclosing loop. Use it to handle a short special case and leave, so the rest of the body handles only normal cases.
- **Continue** sends control back to the start of the loop. Use it after handling the normal case, once the loop's invariant holds again.
- A plainer reason for both is less indentation: without them, the special cases nest deeper and deeper inside else parts.

**S6.2: Two ways to one exit**
- In C's syntax, `while (E₁) { if (E₂) { S₁ break; } S₂ }`.
- The loop is still single-entry/single-exit, but its exit can be reached two ways: when E₁ is false, or after S₁ through the break. The inner if has two exits.
- Break and continue appeared in a 1940s design, the Plankalkül. It lay forgotten until the 1970s, so they must have been reinvented more than once. *(On screen: "Konrad Zuse's Plankalkül".)*
- Break adds real power: some loops with a break can't be written with only if and while, however much code is copied. Allow extra true/false variables, though, and if and while can express any flow diagram. *(On screen: "Kosaraju, 1974"; "Böhm & Jacopini, 1966".)*

**S6.3: Return and goto**
- **Return** leaves a procedure with a value. Linear search becomes:
  ```
  for i := n downto 1 do
    if x = A[i] then return i;
  return 0
  ```
- **Goto L** jumps to the statement labelled L. Neither the goto nor the label says where the other one is.
- Gotos can make unreadable programs, but they still have a place: programs are not always written by people, and a program that generates code may need them.

**Slides and animation**
- **S6-1 · Special cases in loops.**
  - A loop drawn as a circular track. *Break* is an exit ramp off the track, which a token takes once its special case is handled. *Continue* is a shortcut chord straight back to the start line.
  - Beside the track, a code column's indentation depth is drawn as a bar. It is deep without continue and shrinks when continue is used.
- **S6-2 · Two ways to one exit.**
  - Fig. 3.11 is built. Two tokens leave the entry together: one meets E₁ false, the other takes E₂ true, S₁ and the break. They race to the same single exit port.
  - A counter reads *2 paths, 1 exit*.
  - The Plankalkül note sits as a small card.
  - The two results, *break adds power* (Kosaraju, 1974) and *if + while + flags can express any flow diagram* (Böhm & Jacopini, 1966), land as two badges with their names.
- **S6-3 · Return and goto.**
  - The return search runs over a short array, labelled *for example*, from n down. On a hit, the index shoots up and out of the procedure box along a return arrow.
  - `goto L` then appears at the top of a long, fast-scrolling program, and `L:` far below it. Each has a small hand pointing off-screen, *somewhere*: neither knows where the other is.
  - A small *code generator* box prints a few lines with gotos in them, captioned *not always written by people*.

## S7. Programming with invariants (~3.4 min) *[§3.5: opening, Example 3.4, "Preconditions and Postconditions", the x ≥ y example, "Linear Search", Figs. 3.12–3.14]*

**S7.1: Ten percent**
- In one experiment, more than a hundred professional programmers were given a short description of binary search and asked to write it. Given ample time, only about 10 percent got it right. *(On screen: "Jon Bentley, 1986".)*
- With single-entry/single-exit statements, a statement's behaviour is described by conditions at its entry and exit: its **precondition** and **postcondition**.
- Around a while loop:
  - a precondition before the loop says when it can run;
  - an invariant inside it says when it can stay;
  - a postcondition after it says what holds on leaving.

**S7.2: Every time**
- `while x ≥ y do x := x − y`. Every time control reaches the assignment, `x ≥ y`. That holds not just the first time or the fifth time, but every time, whatever the rest of the program does.
- Start with `{ x ≥ 0 and y > 0 }`. The test adds `x ≥ y`, so inside the loop `{ y > 0 and x ≥ y }`. After `x := x − y`, `x ≥ 0` again, because the old x was at least y. The invariant holds for the next pass.

**S7.3: A table with a spare slot**
- A table keeps its elements in `A[1..n]`, with `0 ≤ n ≤ limit`. Position 0 is unused. `find(x)` returns the position where x was most recently inserted, or 0.
- The obvious search makes two tests per element: are any left, and is this x? Starting from the last element:
  ```
  while elements remain do
    if this element is x then return its position
    else consider the element to its left
  not found, so return 0
  ```

**S7.4: Design by invariant**
- The search should end with: x is not in the table, or the most recent x is `A[i]` with `0 < i ≤ n`.
- Put x in the spare slot first, `A[0] := x`, a **sentinel**. Then both cases read the same: `x = A[i]` and x is not in `A[i+1..n]`, and `0 ≤ i ≤ n`. The answer is simply i: 0 for not found.
- Searching backward, the condition for staying in the loop is `x ≠ A[i]`. The whole search:
  ```
  A[0] := x;
  i := n;
  while x ≠ A[i] do i := i − 1;
  return i
  ```
  One test per element instead of two.
- A worked trace with a made-up table, labelled *for example*: in `A[1..5] = 7 3 9 3 5`, find(3) returns 4 (the most recent 3), find(9) returns 3, and find(4) stops at the sentinel and returns 0. All three checked by script.

**Slides and animation**
- **S7-1 · Ten percent.**
  - A magazine-column page, rendered in `halftone`, its only use. On it is a grid of 100 small programmer figures.
  - As the narration reaches *only about 10 percent*, ten figures turn green and the other ninety fade.
  - The page slides away. The three roles of assertions are pinned onto a while-loop diagram: precondition before it, invariant inside it, postcondition after it.
- **S7-2 · Every time.**
  - `while x ≥ y do x := x − y` runs with x = 17 and y = 5, labelled *for example*.
  - Each time the token reaches the assignment, an `x ≥ y` stamp hits the line with a green check, and a tally counts *1st time, 2nd time, 3rd time*. After each assignment, `{ x ≥ 0 and y > 0 }` checks green.
  - On exit, x = 2 and the test fails, `¬(x ≥ y)`. The stamps stack up as a pile of three identical checks: *not just the first time, every time*.
- **S7-3 · A table with a spare slot.**
  - The table is drawn from Fig. 3.12. Cells 1..n are filled, cells n+1..limit are dimmed and empty, and cell 0 is outlined as *spare*.
  - The obvious search scans right to left with two gate icons per cell: *any left?* and *is it x?*. A tally counts the tests.
- **S7-4 · Design by invariant.**
  - The four code sketches (a)–(d) are one code panel that rewrites itself. Struck lines collapse; new lines expand into place.
  - On *sentinel*, x drops from above into cell 0 like a stone.
  - The final three lines then run on `7 3 9 3 5` (labelled *for example*):
    - find(3) stops at 4;
    - find(9) stops at 3;
    - find(4) runs all the way and stops on the sentinel at 0.
  - The gate icons above each cell drop from two to one, and the tally shows half as many tests.

## S8. Proof rules (~3.0 min) *[§3.6: opening, "Assertions and Formulas", rules for composition, conditionals, while, assignment, simplification, Fig. 3.15, "Statements in Pascal"; Bibliographic notes (Floyd, Hoare)]*

**S8.1: Triples and partial correctness**
- Subtle code stays subtle, however clearly its control flow is written, and size is no guide to subtlety. Proof rules are the theory behind invariants. They train you for subtle code even when applied informally.
- The formula `{P} S {Q}`: if P holds before S, *and S terminates*, then Q holds after. That is **partial correctness**. **Total correctness** adds a separate proof that S terminates.
- Example: `{ j − 1 = 0 } j := j − 1 { j = 0 }`.
- The rules assume that evaluating an expression changes nothing.

**S8.2: Rules from the shape of the statement**
- **Composition:** from `{P} S₁ {Q}` and `{Q} S₂ {R}`, conclude `{P} S₁; S₂ {R}`.
- **Conditional:** from `{P ∧ E} S₁ {Q}` and `{P ∧ ¬E} S₂ {Q}`, conclude `{P} if E then S₁ else S₂ {Q}`.
- **While:** from `{P ∧ E} S {P}`, conclude `{P} while E do S {P ∧ ¬E}`. The body must re-establish P, and control leaves only when E is false.
- Each rule reasons from a construct's parts to the construct, which is exactly what single-entry/single-exit allows.

**S8.3: The assignment axiom**
- `{ Q[E/x] } x := E { Q }`: whatever must hold of x afterwards must hold of E beforehand, since x gets E's value. Q[E/x] is Q with every x replaced by E. Nothing is needed above the line, so it is an **axiom**. That is why such rules are called an *axiomatic semantics*.
- Three instances, all ending in `{ j > 0 }`:
  - `{ i > 0 } j := i`;
  - `{ i − 1 > 0 } j := i − 1`;
  - `{ j − 1 > 0 } j := j − 1`.
  In the last one, the old j appears before and the new j after.
- It only looks backwards.

**S8.4: Work backwards** — *pause beat 3*
- **Pause:** what precondition guarantees `{ j > 0 }` after `j := j − 1`?
- **Answer:** substitute: `j − 1 > 0`. The **rule of consequence** lets it be simplified to `j > 1`: a precondition may be strengthened, and a postcondition weakened.
- Pascal's statements were designed so that rules like these are easy to write. That may be why all its control flow except goto is syntax-directed. Invariants on flow diagrams came first, in 1967; the rules here followed in 1969. *(On screen: "Robert Floyd, 1967"; "C. A. R. Hoare, 1969".)*

**Slides and animation**
- **S8-1 · Triples and partial correctness.**
  - `{P} S {Q}` as a tunnel. A state card enters stamped P and leaves stamped Q.
  - A second tunnel spirals away and never ends: a statement that doesn't terminate. Its exit stamp reads *no promise*, which is partial correctness.
  - *Total = partial + it ends* sets underneath.
  - The example `{ j − 1 = 0 } j := j − 1 { j = 0 }` runs with j = 1 and checks green.
- **S8-2 · Rules from the shape of the statement.**
  - Each rule is built like bricks. The premise bricks slide in above a rule bar; on the beat, they press down and the conclusion brick slides out below.
  - It happens three times, for composition, conditional and while. In the while rule, the P brick visibly comes back out of the body: *the body re-establishes P*.
- **S8-3 · The assignment axiom.**
  - Fig. 3.15's triangles: the postcondition tree Q has x at its leaves. Each x is lifted out and replaced by a small triangle E, which gives Q[E/x], the precondition.
  - The three instances then run as a quick substitution machine: `j > 0` in, the right side swapped in for j, the precondition out.
- **S8-4 · Work backwards.** *(pause beat 3)*
  - During the countdown: `{ ? } j := j − 1 { j > 0 }`, with the `?` box pulsing.
  - For the answer, `j − 1` flies into the place of j in `j > 0`, giving `j − 1 > 0`. Then the −1 moves across the `>`, changing sign, and it settles into `j > 1`, tagged *rule of consequence*.
  - Floyd's and Hoare's names sit on a thin two-point timeline, 1967 and 1969.

## S9. Control flow in C (~2.2 min) *[§3.7: correspondence table, Fig. 3.16, "Assignment Operators", Example 3.5, "For Loops in C", "Break and Continue", Example 3.6, Fig. 3.17]*

**S9.1: Same constructs, different spelling**
- Side by side:
  - `if (E) S` ↔ `if E then S`;
  - `if (E) S₁ else S₂` ↔ `if E then S₁ else S₂`;
  - `while (E) S` ↔ `while E do S`.
- C drops `begin`, `then`, `do` and `end`, groups statements with braces, and puts test expressions in parentheses.
- In C, `=` assigns, `==` tests equality and `!=` tests inequality. `while x ≠ A[i] do i := i − 1` becomes `while( x != A[i] ) i = i-1;`, or with the decrement operator, `while( x != A[i] ) --i;`.
- `do S while (E);` tests after the body, as repeat does.

**S9.2: Assignments inside expressions**
- `c = getchar()` reads a character into c, and also *has* that character as its value. So `while( (c = getchar()) != EOF ) putchar(c);` copies its input to the end of the file.
- The same loop with a break: `while( 1 ) { c = getchar(); if( c == EOF ) break; putchar(c); }`. A nonzero test counts as true, so the only way out is the break.

**S9.3: C's for**
- `for( E₁; E₂; E₃ ) S`:
  - E₁ runs once before the loop;
  - E₂ is the test for staying in;
  - E₃ runs before each next pass.
  Any of the three may be left out, and a missing test counts as true, so `for(;;)` reads as "forever". The search loop becomes `for( ; x!=A[i]; i=i-1) ;` with an empty body.
- A `continue` in the body goes to E₃, as reaching the end of the body would.
- A loop that skips blanks, tabs and newlines and counts the lines:
  ```
  c = getchar();
  for( ; ; c = getchar() ) {
    if( c == ' ' || c == '\t' )
      continue;
    if( c != '\n' )
      break;
    ++lineno;
  }
  ```
  Blank or tab: continue, which reads the next character. Anything but a newline: break. A newline: count it and go round. (The first line is added; see Appendix A.1.)

**Slides and animation**
- **S9-1 · Same constructs, different spelling.**
  - The Pascal line `while x ≠ A[i] do i := i − 1` translates itself into C, token by token:
    - `do` and the spaces fall away;
    - parentheses clip on round the test;
    - `≠` becomes `!=` and `:=` becomes `=`;
    - finally `i = i-1` contracts into `--i`.
  - The correspondence table and the `=` / `==` / `!=` legend build beside it.
- **S9-2 · Assignments inside expressions.**
  - A small terminal window with `scanlines`, its only use. The input `hi!` and then EOF arrive character by character.
  - Each character enters `c = getchar()`. The value goes into the `c` box and pops out of the expression as its value, splitting visibly in two, and is compared with `EOF`. `putchar` echoes it to the output line.
  - When EOF arrives, the comparison goes red and the loop ends. The `while( 1 )` version runs the same input in the same window and leaves through its break.
- **S9-3 · C's for.**
  - `for( E₁; E₂; E₃ )` is drawn as a lap: E₁ lights once at the start line, E₂ is a gate on every lap, E₃ lights just before each new lap.
  - The slots empty out one by one into `for(;;)`, and the lap closes into an ∞ sign.
  - The line skipper then runs on `␣␣↵⇥␣↵␣␣x` (labelled *for example*). Blanks and tabs take a short *continue* arc to E₃; each newline bumps a `lineno` counter, to 2 in the end; the `x` takes the *break* exit.
  - The added first line, `c = getchar();`, carries a small *added* tag (Appendix A.1).

## S10. Close (~1.0 min) *[Bibliographic notes (Fortran DO, Algol 60, Naur, Dijkstra 1968, Wilkes–Wheeler–Gill); §3.5 sentinel]*

**S10.1: How we got here**
- A short timeline:
  - **1951:** sentinels were already in use, as "tags".
  - **1957:** Fortran, built on assignments, arrays and DO loops, the ancestor of for.
  - **1960:** Algol 60 had structured statements, yet the examples in its own report still used gotos.
  - **1963:** the first published remarks on the harm gotos do.
  - **1968:** a famous letter, "Go to statement considered harmful": the goto "is just too primitive; it is too much an invitation to make a mess of one's program."
- *(On screen: "Wilkes, Wheeler & Gill, 1951"; "Peter Naur, 1963"; "Edsger Dijkstra, 1968".)*

**S10.2: Recap and title card**
- Three cards:
  - **One way in, one way out:** control flow you can read off the text.
  - **Invariants:** a condition that holds every time control gets there; design from it.
  - **Syntax matters:** semicolons, closing ends, and an else that dangles.
- The two programs from the opening return. The goto version fades; the structured one stays, now with its invariant: `{ here, x is the first element of a run }`. *One way in, one way out.*

**Slides and animation**
- **S10-1 · How we got here.**
  - A timeline drawn as a goto arc that slowly straightens.
  - Five dates ride it: 1951 *tags*, 1957 *Fortran DO*, 1960 *Algol 60 (still with gotos)*, 1963 *first warnings*, 1968 *the letter*.
  - At 1968, the letter's sentence is typed out in a typewriter face, and the arc snaps straight.
- **S10-2 · Recap and title card.** *(Callback to S0-1.)*
  - Three recap cards, each with a small live replay:
    - the fenced if-diagram with one inlet and one outlet (S3-1);
    - the invariant pin flashing green (S2-2);
    - the torn semicolon (S5-3).
  - Then the two programs from S0 return side by side. The goto version, with its tangle of arcs, breaks apart (`shatter`, its only use). The structured one stays, its invariant pin now in place.
  - *One way in, one way out* is set under it.

---

## Storyboard notes (2026-12-08)

The storyboard is in `storyboard/index.html`: 35 scenes and 179 stills, one per narration cue plus each scene's end state. The Remotion project is in `video/`.
- **Runtime:** the script estimate is 18:57 of narration, 19:36 with chapter cards. That is shorter than the ~24 min planned, because the narration came out tighter than the beats; nothing was cut.
- **Exact runs:** every program run on screen comes from the interpreters in `video/src/motifs.tsx` (`runUniq`, `runGoto`) and from the step lists in the scenes:
  - the goto version takes 10 jumps along 3 arcs;
  - the sentinel finds return 4, 3 and 0;
  - the line skipper ends with lineno = 2.

**Changes from the slide plan:**
- **S4-1:** the `cylinder` effect striped the digits, so the index drum is a CSS 3D odometer instead. Nine heavy effects remain, each used once.
- **S3-3:** the nested ifs and the flat else-if chain are two panels with an arrow, not a morph. The nested example uses generic `c₁…c₃`.
- **S3-5:** while's test is drawn on the entry line before the loop, and repeat's at the end of the lap, so the two tracks differ at a glance.
- **S5-3:** the tear splits the line at its centre, under the semicolon. Then the two pieces are shown apart, with a small flow diagram.
- **S6-3:** the return search runs on `5 8 2 8 4`, labelled *for example*. x = 8 returns 4, the most recent 8; x = 7 returns 0.
- **S7-1:** the halftone applies only to the figure grid, with source colours; the page and its title stay plain.
- **S7-2:** the assertions are written as lines in the code panel, not pins. The pins stay reserved for the uniq invariant.
- **S8-1:** a spiral stands for a statement that never ends.
- **S9-1:** the Pascal-to-C translation runs in five steps.
- **S10-1:** the timeline is a red arc that straightens and turns green at 1968.

**Pipeline fixes:**
- Code lines are flex rows, which drop whitespace-only text, so their content is wrapped in a `white-space: pre` span. Without it, `repeat read` showed as `repeatread` and indents were lost.
- `tools/frame.mjs` now parses `ID@cue-N` correctly.

## Appendix A: Facts to confirm or decide before building

1. **Fig. 3.17 reads `c` before it is set.** `for( ; ; c = getchar() )` has no initialization, so the first pass tests `c` before any character has been read. The source's prose doesn't notice. The video shows `c = getchar();` before the loop and says the line was added: "read the first character". Alternative: `for( c = getchar(); ; c = getchar() )`. Decision needed: show the fix, or show it as printed and point out the bug.
2. **The leap-year conditional** is printed as a conditional *expression* (`if … then true else if …`), though the prose says it "assigns true to variable leap". The video writes `leap := true` / `leap := false` in each branch, as the prose describes.
3. **Checked by script:**
   - both remove-duplicates programs, the goto version and `uniq`;
   - the leap years 1756, 1760, 1800, 1900, 2000 and 2400;
   - the x ≥ y loop's invariant at every step;
   - sentinel search on `7 3 9 3 5` (find 3 → 4, find 9 → 3, find 4 → 0);
   - the jump table for 1, 11, 121 (121 entries, 3 used);
   - the line-skipping loop on blanks, tabs and newlines, with the first read added.
4. **"Go to statement considered harmful"** is the title as published. Dijkstra's own title was different ("A Case against the GO TO Statement"); the journal's editor gave it the famous one. This is not in the source; leave it out unless wanted.
5. **The compiler's case strategy** ("fewer than seven", "at least half the entries") is one 1990s compiler's choice, as the source says ("the compiler in question"). The VO says "one compiler of the time".
6. **Bentley's 10 percent** is quoted as reported (Bentley 1986, from his column). On screen with the name.
7. **Kosaraju 1974 and Böhm–Jacopini 1966** come from an exercise and the bibliographic notes. The video states each as a result, with no proof and no promise of one.
8. **People named on screen only** (with a year): Dijkstra, Hoare, Ritchie, Bentley, Floyd, Naur, Zuse, Kosaraju, Böhm & Jacopini, Wilkes–Wheeler–Gill. The VO uses roles ("one language designer", "one study"). Plankalkül may be voiced as a language name.
9. **Dated claims.** "Pascal is widely used as a teaching language" and "efficiency is likely to remain a driving influence" stay out of the VO, or are put in the past.
10. **The runs diagram** `[1 1] [2 2 2] [3] [1] [4 4]` is read from the page image.
11. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the example values in S1-1 (x = 7), S3-2 (x = 3, y = 8), S4-1 (limit = 6), S4-2 (case 1/3/4,5 with E = 3), S6-3 (the return search array), S7-2 (x = 17, y = 5), S7-4 (`7 3 9 3 5`), S9-2 (`hi!`) and S9-3 (the blank/tab/newline input);
    - the C pointer statement in S5-1;
    - the 100-figure grid in S7-1, which is a picture of "about 10 percent", not data;
    - the code generator box in S6-3;
    - the racetrack, chute, tunnel and brick metaphors (S3-4, S3-5, S6-1, S8-1, S8-2).

    The program runs (S0-1, S2-1, S2-2, S3-5, S7-4, S9-2, S9-3) come from a small interpreter and are exact. Their outputs were checked by script (Appendix A.3).
12. **The tangle in S0-1:** on the source's input, the goto program takes 10 jumps along 3 distinct arcs (5 back to line 2, 4 back to line 4, 1 out to line 8), counted by script. The VO doesn't quote the number.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `:=` | gets | "gets" |
| `≠` / `!=` | not equal | "not equal" |
| `==` | equals equals / is equal to | "double equals" |
| `{ P } S { Q }` | P, S, Q | "P, then S, then Q" |
| `Q[E/x]` | Q with E for x | "Q, with E in place of x" |
| Modula-2 | MOD-yoo-luh two | Modula two |
| Pascal | pass-KAL | Pascal |
| Plankalkül | PLAHN-kal-kyool | Plankalkool |
| getchar | get-char | get char |
| EOF | E-O-F | E O F |
| `++lineno` | increment line no | "increment line number" |
| `for(;;)` | forever | "for, semicolon semicolon" |
| elsif | ELSE-if | else-if |

## Appendix C: Build plan

The same Remotion pipeline as *The Easy Part*:
- the project in `products/one-way-in/video/`, copied from `products/the-easy-part/video/`, with the kit's fixes (fixed `fps = 30`, ligatures off, ASCII `<…>` in BNF, `tools/frame.mjs`);
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 3, and a `VIDEO_INDEX.md` row.

Reusable pieces: the `TreeView` parse trees (S5.2's semicolon trees), `Gram` panels (S5.4, S8.2), the stack-style step strips and `Tok` chips. New pieces: a flow-diagram component (diamonds, boxes, entry/exit dots) for S3.1, S6.2 and S4.3, and a proof-rule fraction.

**Built (2026-12-08):**
- **Narration:** Clyde's voice, a v2 test pass and then the v4 final, about 14.8k characters each. The speech-to-text check flagged only digits and repeats the script itself contains. Narration runs 18:19.
- **Retimed to the real audio:** S3-5's program run now stretches to the time left, and S9-2's loop slowed so EOF lands with its line.
- **Video:** `out/one-way-in.mp4` (18:57, 1080p, 198 MB), with `chapters.txt`, `one-way-in.srt` (357 cues) and `thumbnail.png`.
- **Local only:** the deck page is in `deck/`, the video is in the viewer under Programming Languages → Chapter 3, and it has a row in `VIDEO_INDEX.md`. Nothing is uploaded.

## Appendix D: Decisions

- **Title.** *One Way In, One Way Out* is a working title, from single-entry/single-exit. Alternatives: *Every Time Control Gets Here*, *Progress Through the Text*, *Considered Harmful*.
- **Fig. 3.17 fix.** See Appendix A.1.
- **Pause beats.**
  - The jump-table question (constants 1, 11, 121: table or tests?) could replace or join pause 2.
  - The x ≥ y loop could become one ("start at 17 and 5: what is x at the end?" → 2), but the source never says the loop computes a remainder, so it stays a worked example.
- **Exercises not used:**
  - 3.1–3.4: rewriting nested ifs, flow diagrams, short-circuit `&&`/`||`, matching elses;
  - 3.5–3.12: for-loop translation, binary search, kth occurrence, uniq in C, goto rewrites, the comment stripper, two partition programs.
  - 3.13 and 3.14 appear only as the stated results in S6.2.
  - A later worked-problems video could cover them. Binary search (3.6) and partition (3.11–3.12) would suit the invariant method well.
- **Length.** If time is short, cut in this order:
  1. S4.3's hash-table strategy;
  2. S9.2's `while(1)` variant;
  3. S6.2's history line;
  4. S1.1's array and procedure details.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Part II opening, Fig. II.1(a)–(b) | S0.1 |
| Part II opening: first-class values, Fig. II.1(c), Pascal/Modula-2/C roadmap | S1.1 (values only); the rest not used |
| Ch. 3 epigraph (Dijkstra 1972) and opening | S0.2 |
| §3.1 actions, arrays, procedure calls, static vs dynamic | S1.1–S1.2 |
| §3.1 design principles | S1.3 |
| §3.1 running example, runs, invariant preview, Fig. 3.1 | S2.1–S2.2 |
| §3.2 structured control flow, Fig. 3.2, Fig. 3.3 (BNF, shown in part) | S3.1 |
| §3.2 composition, conditionals, Example 3.1 | S3.2–S3.4 (pause 1) |
| §3.2 while, repeat, equivalences, Example 3.2, Fig. 3.4 | S3.5 |
| §3.2 for, design questions, Pascal's answers | S4.1 |
| §3.2 case, Modula-2 default and ranges | S4.2 |
| §3.2 implementation, Figs. 3.5–3.6, jump tables | S4.3 |
| §3.3 Ritchie, separators/terminators, empty statements, Figs. 3.7–3.9 | S5.1–S5.2 |
| §3.3 `if expr then ; stmt`, the semicolon question | S5.3 (pause 2) |
| §3.3 Modula-2 closing keywords, dangling else, elsif, Fig. 3.10 | S5.4 |
| §3.4 break and continue, Example 3.3, Fig. 3.11 | S6.1–S6.2 |
| §3.4 return, goto | S6.3 |
| §3.5 Example 3.4 (Bentley), pre/postconditions | S7.1 |
| §3.5 the x ≥ y invariant | S7.2 |
| §3.5 table, Figs. 3.12–3.13 | S7.3 |
| §3.5 sentinel development, Fig. 3.14 | S7.4 |
| §3.6 formulas, partial/total correctness | S8.1 |
| §3.6 composition, conditional, while rules | S8.2 |
| §3.6 assignment axiom, Fig. 3.15, rule of consequence, Pascal designed for proof rules | S8.3–S8.4 (pause 3) |
| §3.7 correspondence, Fig. 3.16, `=`/`==`, `--i`, do-while | S9.1 |
| §3.7 Example 3.5 (assignments in expressions) | S9.2 |
| §3.7 for, `for(;;)`, continue, Example 3.6, Fig. 3.17 | S9.3 |
| Bibliographic notes: Fortran, Algol 60, Naur, Dijkstra 1968, Wilkes–Wheeler–Gill | S10.1 |
| Bibliographic notes: Hoare (case), Plankalkül, Floyd, Hoare 1969, Kosaraju, Böhm–Jacopini | S4.2, S6.2, S8.4 |
| Bibliographic notes: Gannon & Horning | S5.2 ("believed to cause fewer errors") |
| Bibliographic notes: Apt, Dijkstra 1976, Gries, Kernighan & Plauger, Knuth (TeX), Sedgewick | not used |
| Exercises 3.1–3.14 | not used (Appendix D), except 3.13–3.14 as results in S6.2 |
