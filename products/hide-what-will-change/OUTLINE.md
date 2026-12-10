# Hide What Will Change
### Procedures, modules and classes: grouping data with the operations on it, and hiding the rest
*An explainer for Chapter 6, "Groupings of Data and Operations", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 209–252 (PDF pp. 229–272). The source is a scan in `material/PL-con-con.pdf`; code, figures and Fig. 6.5 were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the earlier ones on this source. Records, pointers, the heap, Pascal and C syntax, and the expression grammar are each re-introduced in a line where they are needed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 6.4", "Figure 6.9" or "Example 6.2". Section tags like *[§6.4]* are production notes only.
- **Forward and backward references are dropped.** The source points ahead to object-oriented programming and inheritance ("Chapter 7"), to exceptions, and to static type checking in ML. It points back to records (Section 4.4), nested procedures (Section 5.7) and a Pascal fragment (Section 3.1). The video says none of it. Where the idea matters, it says just enough and stops. For example, defined types "cannot be customized; customizing them is what object-oriented programming adds".
- **It is honest about dates.** The C++ is the C++ of the early 1990s. Where today's language differs in a way that would trip a viewer, the video uses the form that still compiles and says nothing about it (Appendix A.4–A.6). Claims about which Pascals have units are left out.
- **Corrections are made silently on screen and listed in Appendix A.** Five places in the source are wrong or misleading: the duplicate-removal loop, `copy` returning a boolean, "push" for "pop" in the template text, `delete` on arrays, and an output that depends on evaluation order.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S5.3, S7.4 and S9.5), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: what crosses a boundary, what is hidden behind it, what a call carries. None is decoration.
  - Every value on screen is from the source or from the checked traces (Appendix A.12). Values made up for a demonstration (the decision cards, `sort`, the folded listing, the `number` thread, `main` at the bridge, `push(5)` and `put(7)`, the machine-step timelines) are labelled *for example* on screen.
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During the three countdowns only the question shows; nothing that gives the answer away is drawn before the ring ends.
  - **Recurring elements**, named here as the exceptions to "no device twice":
    - the **module box**, public half plain and private half shaded, as the source draws it;
    - the **token chips** of `(512-487)*2;` (S2.2, S5.4, S6.1–S6.2);
    - the **buffer strip**, 3 cells with `front` above and `rear` below (S5.2–S5.3);
    - the **list ring** (S9.4–S9.5).
  - **Callbacks**, named as such: S11.1 returns to S3.4's spindle desk; S12.1 to S1.2's graft; S12.2 to S0.2's decision cards.
  - **Not repeated from earlier videos.** Three heavier effects, once each, each tied to a meaning. None appears in any earlier outline in this folder (checked on 2026-12-09):
    - `dropShadow`: the public half of a module lifting off the page (S3.1);
    - `tint`: a template copy coloured by the type filled in (S10.2);
    - `shadowsHighlights`: the shaded private part lifted until a reader can see it (S11.3).
  - Earlier signature devices are not reused. That includes the devices of the earlier explainers on this source: the camera dolly into nested `expr`/`term`/`factor` boxes, the `tok[ch]` chutes, the duplicate-removal tapes and run brackets, find-and-replace renaming, dashed binding tethers, the floor plan of lamps, the shelf of lidded boxes, claim tickets, the stencil, syntax charts and the lockstep lanes. Other earlier devices are left out too: lockers, rubber bands, the tape measure and the *you are here* pin.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`), with CSS 3D for the buffer curl (S5.2) and the pop-up stacks (S4.1).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~22 min (13 sections, 44 beats). The cuts in Appendix D bring it to about 19. |
| **Assumed audience** | Someone who has written procedures and records (structs) in some language, and used a pointer. No Pascal, Modula-2 or C++ background is needed. Object-oriented programming is not assumed. |
| **Thesis** | Data and the operations on it belong together, and the details of how they work belong out of sight. **Procedures** raise the level of a computation but leave the data out in the open. **Modules** group data and procedures into a unit of the static program text. A module has a public **interface** and a private **implementation**, so a design decision can be hidden and changed without touching the rest of the program. Modules can imitate new types by exporting an opaque type and its operations, but the imitation leaks: values must be initialized by hand, and `=` and `:=` act on pointers. **Classes** make new types first-class. Constructors initialize objects automatically, destructors clean up, and access to members is checked by the compiler. C++ lays objects out like records and expands small member functions in line, so hiding costs nothing at run time. |
| **One-line answer** | Group each piece of data with the operations on it, publish only the interface, and keep every decision that might change behind it. |

**Terminology (say each once, when it first appears):**
- **Behavior / implementation:** what is observable from outside a construct (its effect through parameters, results, input/output and variables) / the part accessible only from inside.
- **Module:** a collection of declarations (types, variables, procedures) in the static program text. Modules cannot be created or copied while the program runs.
- **Interface (public view) / implementation (private view):** the declarations a module makes visible / everything else, including procedure bodies and initialization.
- **Class:** short for "class of objects"; a user-defined type. **Object:** a run-time entity with data that operations act on. Objects can be created and destroyed while the program runs.
- **Constructor / destructor:** a member function run automatically when an object is created / just before it disappears (`Stack()` / `~Stack()`).
- **Abstract specification / concrete representation:** what an object does / how its data is laid out and manipulated.
- **Implementation hiding** (also encapsulation, representation independence): design so the implementation can change without affecting the rest of the program. **Data abstraction:** the ideal of fully abstract specifications, rarely reached.
- **Data invariant:** a property of an object's local state that holds whenever control is not inside the object.
- **Export / import:** marking a name as usable outside a construct / bringing an exported name into another construct, as if declared there.
- **Opaque type:** a type exported by name only, with no structure visible (in Modula-2, implicitly a pointer).
- **Member:** a variable or function declared in a class. **Public / private / protected** members.
- **Name-resolution operator `::`**, as in `Stack::pop`. **Overloading:** one name for several functions, told apart by their parameters.
- **`new` / `delete`**, **`p->info`**, **null pointer**, **`this`**.
- **Friend:** a class or function given access to another class's private members.
- **Container:** a data structure that holds objects. **Template / parameterized (polymorphic) type:** a class with a type parameter, `template<class T>`.
- **In-line expansion:** replacing a call by the function's body while keeping the call's meaning.
- **Separate compilation:** compiling parts of a program in separate files and linking them later.

### Notation on screen
- **Pascal and Pascal units** in their own syntax: bold keywords, `:=`, `^` for pointers, `unit … interface … implementation … end.`
- **C++ and C** in mono, as given, with the fixes in Appendix A.
- **Module and class boxes:** the public part plain and the private part shaded. This is how the source draws them.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram. Lists build one item at a time.

### Running examples (all from the source)
- **The expression evaluator.** `(512-487)*2;` is scanned into the tokens `lparen number(512) minus number(487) rparen times number(2) semicolon`, then parsed and evaluated to **50** (checked).
  - Its two modules, `Scanner` and `Parser`. `Scanner`'s interface is the type `token`, procedure `scan`, and variables `lookahead` and `lookvalue`. Its private part is `ch`, `tok`, `getch` and `getnum`, plus `scaninit` (public in the units version).
  - Its grammar: `expr ::= term { plus term }`, `term ::= factor { times factor }`, `factor ::= number | lparen expr rparen`.
  - Three organizations: procedures at one level, nested procedures, units.
- **Stacks**, in five forms:
  - the `StackManager` module with opaque type `stack` (Pascal-style, `^rep`);
  - C++ `struct Stack` with a fixed array of 101 `char`s;
  - `class Stack` with private members;
  - `Stack(int n)` with a heap array and a destructor;
  - `template<class T> class Stack`, used as `Stack<int> s(99)` and `Stack<char> t(80)`.
- **Removing adjacent duplicates** from a list of entries ending in 0, written with procedures, with modules, and with a class `Entry`. On the input `1 1 2 3 3 3 1 0` it writes `1 2 3 1` (*for example*; checked by script).
- **The bounded buffer:** `put(a) put(b) get() put(c) get() put(d)`. Publicly it holds `a`, `a b`, `b`, `b c`, `c`, `c d`. Privately it is a 3-cell array, with `front` marked from above and `rear` from below. After `put(d)`, `d` is in the leftmost cell (wrap-around).
- **Primes from 7 to 47**, as an abstract sequence vs an array vs a linked list.
- **`Complex`:** `Complex x(1,2)`, `Complex y(1)`, two overloaded constructors.
- **The circular list:** class `Cell` (private, `friend class List`) and class `List` with `rear`.
  - `push(1); push(2)` gives front-to-back `2 1`; `put(3)` gives `2 1 3`; three `pop`s return `2`, `1`, `3`, and a fourth returns `0`.
  - The cell `rear` points at holds no element; the list is empty when `rear == rear->next`.
  - All checked by compiling the source's code.
- **The C translation** of the C++ stack: `struct Stacklay`, `StackStack(&s)`, `Stackpush(&s, '!')`, `Stackpop(&s)`, with `p` playing the part of `this`.

### Pause beats (4 s countdown ring each)
1. **S5.3, Full or not?** The buffer is a 3-cell array, and it is full when the cell after `rear` is `front`. After `put(a) put(b) get() put(c)`, can it take another element? *(No. It holds `b c`; `rear` has wrapped to the leftmost cell, and the cell after it is `front`. Three cells hold at most two elements.)*
2. **S7.4, Equal stacks?** `s := newstack; t := newstack; push(10, s); push(10, t);` Is `s = t`? And after `s := t`? *(False, then true. `=` compares pointers, not contents. After `s := t` both point to `t`'s stack, and `s`'s old stack is garbage.)*
3. **S9.5, Push, put, pop.** An empty `List`, then `push(1); push(2); put(3);`, then `pop()` four times. What comes back? *(2, 1, 3, then 0: `push` adds at the front, `put` at the back, and `pop` on an empty list returns 0.)*

---

## S0. Cold open (~0.9 min) *[Ch. 6 epigraph (Parnas 1972); opening (Nygaard and Dahl 1981)]*

**S0.1: Natural units**
- In the early 1960s, the idea that data and operations go together was discovered independently in several places. In the Simula project, Nygaard and Dahl recalled finding many applications where collections of variables and procedures served as "natural units of programming".
- Programming with procedures alone, those units exist only in the programmer's mind.

*Animation, slide S0-1 · Natural units*
- Loose chips lie scattered over a dark page: square ones for variables and rounded ones for procedures, unlabelled.
- The Nygaard–Dahl quote card arrives, with names and year (1981). The chips drift together into three clusters, each holding a variable or two and the procedures that use them. A solid outline closes round each cluster: *natural units*.
- On "procedures alone", the outlines thin to dotted lines and shrink into a thought bubble above the page, and the chips drift apart again. The units are only in the programmer's head.

**S0.2: Hide the decision**
- Parnas, 1972: start with a list of difficult design decisions, or decisions likely to change, and design each module to hide one of them from the others. *(On screen: the quote, with name and year.)*
- So modules need not match the steps of the processing. This video follows that idea from procedures, to modules, to classes.

*Animation, slide S0-2 · Hide the decision*
- The Parnas quote card (1972) sits on the left. On the right, three index cards are written out one at a time. Each is a decision likely to change, taken from later in this video (*for example*): *how a stack is stored*, *how a token reaches the parser*, *where the buffer wraps*.
- Each card slides into its own module box, and the box's shaded half closes over it like a cover. Only the box's name still shows.
- The video's route writes in along the bottom: *procedures → modules → classes*.

## S1. Behavior and implementation (~1.0 min) *[§6.1 opening]*

**S1.1: Outside and inside**
- A construct's **behavior** is what you can observe from outside: its parameters and results, its input and output, the variables it changes.
- Its **implementation** is whatever is reachable only from inside.

*Animation, slide S1-1 · Outside and inside*
- One construct is drawn as a box with a thick border. As each kind of traffic is named, a crossing lights on the border: parameters in, a result out, input and output, and a variable outside that it changes. Each crossing leaves a tick on the border. Together the ticks are its *behavior*.
- Inside, the box's working lines are drawn dim. An arrow from outside aims at one of them and stops dead at the border: the *implementation*, reachable only from inside.

**S1.2: Three constructs**
- **Procedures** extend the built-in operators and actions. **Modules** group declarations in the program text. **Classes** define new types whose objects come and go at run time.
- They work together. Procedures implement the operations of a module or class, and modules can partition a program that uses classes.
- Pascal with **units**, a form of modules, illustrates modules. **C++**, C with the class construct of Simula 67 grafted on, illustrates classes.

*Animation, slide S1-2 · Three constructs*
- Three icons build in a row:
  - a toolbar of built-ins (`+`, `:=`, `read`) gains a new button, `sort` (*for example*): *procedures*;
  - a bracket closes round a few declarations on a page of text: *modules*;
  - under a class name, objects pop into and out of existence along a time axis: *classes*.
- Then the C++ badge is made the way the language was: a cutting labelled *Simula 67 class* is grafted onto a C stem and bound there. The Pascal *unit* badge sits beside it.

## S2. Procedures (~1.3 min) *[§6.1 "Procedures", Fig. 6.1]*

**S2.1: Design with procedures**
- **Behavior:** define a procedure for what an algorithm does. If an operation splits into simpler ones, those are candidates too.
- **Implementation:** hide the algorithm's details in the body, so it can change without affecting the rest. Duplicated code is another candidate.

*Animation, slide S2-1 · Design with procedures*
- A long listing of one algorithm sits in an editor with a gutter, labelled *for example*. Two stretches of it are identical, and both get the same highlight.
- A fold arrow appears in the gutter. The body collapses to one line, `procedure …  ▸`, and each duplicated stretch becomes a one-line call. The listing shrinks to an outline of what it does.
- The fold opens again on a rewritten body (a different loop), and the calls above it have not changed: *how* is free to change.

**S2.2: An expression evaluator**
- Evaluating `(512-487)*2;` splits into two jobs. **Scanning** groups characters into tokens: `lparen`, `number`, `minus`, `number`, `rparen`, `times`, `number`, `semicolon`. **Parsing** uses the structure of the tokens to compute the value: 50.
- The design starts with two procedures, `scan` (form the next token) and `expr` (parse and evaluate an expression).
- Procedures help. But `scan` and `expr` also work with data, and that is where modules come in.

*Animation, slide S2-2 · An expression evaluator*
- The characters `(512-487)*2;` stand in a row like loose metal type. A reading slit, the scanner, slides along them. Wherever characters belong together they are cast into a single slug: `5`, `1`, `2` fuse into one piece stamped `number 512`. Eight slugs drop to a second row: `lparen number minus number rparen times number semicolon`. These are the **token chips** that recur through the video.
- The chips fold up into the shape the parser sees. `512 − 487` collapses to `25`, then `25 × 2` to **50**.
- `scan` and `expr` stand as two labelled boxes. The characters and the chips are left lying on the floor between them, inside neither: *the data is out in the open*.

## S3. Modules (~1.7 min) *[§6.1 "Modules Partition the Static Program Text", Figs. 6.2–6.3]*

**S3.1: A black box in the text**
- A **module** is a collection of declarations, usually variables and procedures together. It is fixed in the program text; no copies are made at run time.
- It has an **interface**, the subset of declarations visible outside (the public view), and an **implementation**, everything else (the private view).

*Animation, slide S3-1 · A black box in the text*
- A page of declarations. A box draws round a group of them: the module. The box splits into the **module box** that recurs through the video. Its public half lifts off the page and casts a soft shadow (`dropShadow`, its only use). The private half stays flat on the page, shaded.
- A run-time clock starts in the corner. A faint copy of the box begins to peel away and snaps back: *fixed in the program text; no copies at run time*.

**S3.2: Scanner and Parser**
- `Scanner` publishes `scan`, the type `token`, and the variables `lookahead` and `lookvalue`. It keeps `ch`, `tok`, `getch` and `getnum` private.
- `Parser` publishes only `expr`, and keeps `factor` and `term` private.

*Animation, slide S3-2 · Scanner and Parser*
- Two module boxes, `Scanner` and `Parser`, are laid out side by side with their public and private names, as the source draws them.
- Inside `Parser`'s code, a cursor types `look`, and an autocomplete list drops down: `lookahead`, `lookvalue`. Then `sc` offers `scan`. The list only ever offers `Scanner`'s public names. Typing `getch` in full draws a red squiggle under it.
- `Parser`'s own `term` and `factor` slide down into its shaded half, and `expr` stays above.

**S3.3: Design with modules**
- **Role:** organize modules around data. If an operation affects some data, they may belong together. Describe roles in general terms.
- **Interface:** once roles are clear, design the interfaces; they fix the module's observable behavior.
- **Implementation:** hide design decisions in the private part.

*Animation, slide S3-3 · Design with modules*
- A drafting sheet is worked in three passes, one per step:
  - **role**, in pencil: two data blobs, *characters* and *tokens*, with operations as loose dots. Each dot is tied by a string to the data it touches, and the strings pull the dots into two groups;
  - **interface**, in ink: an outline is inked round each group, and its public names are lettered along the edge;
  - **implementation**, in hatching: the inside of each outline is hatched over, and the decisions inside go under it.

**S3.4: Imitating a type with a module**
- To have many stacks, a module `StackManager` exports a type `stack` and operations `newstack`, `push(a, s)` and `pop(s)`, each taking the stack as an explicit argument.
- `s := newstack; t := newstack; push(10, s)` works. But every stack must be created by an explicit call.

*Animation, slide S3-4 · Imitating a type with a module*
- `StackManager` is a desk with a row of receipt spindles, the spikes that notes are stacked on. Its interface, `newstack`, `push` and `pop`, is three slots in the front of the desk.
- `s := newstack` plants a new spindle and hands its number back as `s`. `t` holds no number yet and shows `?`, until its own `newstack` plants a second spindle.
- `push(10, s)` passes the number in with the value, and a note reading 10 goes onto spindle `s`. Every call carries the stack's number with it.

## S4. Classes, and a comparison (~1.9 min) *[§6.1 "User-Defined Data Types", "Comparison of the Approaches", Fig. 6.4]*

**S4.1: A class is a type**
- A **class** is a "class of objects", such as stacks, trees or circles. `class Stack` has public `push` and `pop`, private data, and a **constructor** `Stack()`, called automatically when an object is created. A **destructor** `~Stack()` would run just before it disappears.
- So `Stack s, t; s.push(7); t.push(8);` needs no creation call: both are ready to use.
- What defined types cannot do is be customized. Customizing them is what object-oriented programming adds.

*Animation, slide S4-1 · A class is a type*
- `class Stack`'s declaration lies flat like the page of a pop-up book. On `Stack s, t;`, two stacks fold up off the page, already standing. As each one rises, its constructor runs and `top = 0` lights inside it.
- `s.push(7)` and `t.push(8)` drop a value into each. There is no creation call anywhere.
- At the block's closing brace both fold flat again, where a destructor `~Stack()` would run. Beside the class, a dial marked *customize* stays greyed out: *what object-oriented programming adds*.

**S4.2: One problem, three ways**
- The problem: copy a list of entries ending in 0, dropping adjacent duplicates. `read x; while x ≠ 0: write x; repeat read next until next ≠ x; x := next`. On `1 1 2 3 3 3 1 0` it writes `1 2 3 1`.
- If entries are not a built-in type, their representation and operations must be programmed. In every version the amount of code is about the same.

*Animation, slide S4-2 · One problem, three ways*
- The input `1 1 2 3 3 3 1 0` is a row of droplets on a pane of glass. Neighbouring droplets with the same value run together and merge: the two 1s, then the three 3s. The last 1 stays apart, because it is not next to the first. The 0 dries away as the end marker, and what is left reads `1 2 3 1`.
- Three code columns, *procedures*, *modules* and *classes*, stand side by side at about the same height, and a level line is drawn across their tops.

**S4.3: What changes**
- **Procedures:** `readentry`, `writeentry` and the rest, with the representation (say, a pointer to a record) known throughout the program.
- **Modules:** an entry-manager module hides the representation, and access is checked. Entries start to feel like objects, not pointers.
- **Classes:** a class `Entry` hides it too, and also initializes each entry when it is created. The suffix `-entry` disappears: `e.read()`, `e.write()`, `e.equal(f)`, `e.copy(f)`.
- The difference is not in the code. It is in how well the organization is supported, and how evident it is to a reader.

*Animation, slide S4-3 · What changes*
- The three columns from S4.2 each get an editor scrollbar, and a search runs for the entries' record type. Its hits mark the scrollbars:
  - *procedures*: marks scattered all the way down;
  - *modules*: marks only in the entry manager's stretch;
  - *classes*: marks only in `class Entry`, with one more at its constructor.
- In the class column, `readentry(e)` rewrites itself: `e` hops to the front and the suffix `entry` drops off, giving `e.read()`. The same happens to `write`, `equal` and `copy`.

## S5. Information hiding (~2.4 min) *[§6.2, Example 6.1, Fig. 6.5]*

**S5.1: What versus how**
- An **abstract specification** says what an object does. A **concrete representation** says how: the data layout and the operations on it.
- The primes from 7 to 47 are one abstract sequence, but they could be laid out in an array or in linked cells.
- Fully abstract specifications are an ideal, rarely reached. The working principle is **implementation hiding**: design so an object's implementation can change without affecting the rest of the program. Scope rules, deciding which names are visible outside, are the main tool.

*Animation, slide S5-1 · What versus how*
- The primes from 7 to 47 float in mid-air as one abstract sequence of 12 numbers.
- A light above them throws their shadows onto two different floors. One floor shows an array of 12 cells. The other shows 12 linked cells joined by arrows. It is one thing with two concrete representations.
- A wall rises between the floors and the rest of the program. Behind the wall, one floor slides out and the other slides in, and nothing above the wall moves: *implementation hiding*.

**S5.2: A bounded buffer**
- A buffer that limits how many messages are in transit behaves as a queue. `put(x)` enters `x`, and `get()` removes the element that has been waiting longest.
- Public view: after `put(a) put(b)` it holds `a b`; `get()` returns `a`.
- Private view: a small array with `front` and `rear` marks, whose contents wrap around the right end.

*Animation, slide S5-2 · A bounded buffer*
- Two rows are driven by the same operations. Above is the public view, a queue. Below is the private view: the **buffer strip** that recurs through the video, a shaded 3-cell array with `front` marked above it and `rear` below.
- `put(a)`, `put(b)` and `get()` play one at a time. `get()` lifts `a` out of both rows at once.
- Then the strip's two ends curl round towards each other in 3D until the right end touches the left: *the contents wrap around*. The strip flattens again.

**S5.3: Data invariants** *(pause beat 1)*
- A **data invariant** holds whenever control is outside the object. For the buffer: it is empty when `front` equals `rear`; it is full when the cell after `rear` is `front`; and the elements between them are in arrival order.
- The principle: **design an object around a data invariant.**
- Pause: with 3 cells, after `put(a) put(b) get() put(c)`, can it take another element? *(No: full. Three cells hold at most two.)*

*Animation, slide S5-3 · Data invariants*
- The three invariants are printed under the buffer as a watermark. Whenever an operation runs inside the buffer, the watermark fades. As control comes back out, it prints back in: *holds whenever control is outside*.
- The pause shows the question, the four operations and an empty 3-cell strip. Nothing moves during the countdown.
- In the answer, the four operations play on the strip, leaving `b c`, with `rear` wrapped to the leftmost cell. A short arrow steps from `rear` to the next cell and lands on `front`: *full*.

**S5.4: Initialization and visible data**
- Private data can't be set up from outside, so initialization belongs inside the object. It is best done automatically, or private data may be used before its invariant holds.
- Public variables can break invariants. If `lookahead` and `lookvalue` are public, `Parser` could change them, and `lookahead` would no longer be the next token.
- The alternative is to hide `v` behind `getv()` and `setv(a)`. `getv()` alone gives read-only access.

*Animation, slide S5-4 · Initialization and visible data*
- A new object's private cells start out filled with static, each showing `?`. An *init* sweep fills them at the moment of creation, before any call can reach them.
- `Scanner`'s box has `lookahead` and `lookvalue` in its public half. A thread joins `lookahead` to the next token in the input (*for example*, `number`): *this is the next token*. `Parser`'s hand reaches into the public half and writes `lookahead := plus`, and the thread snaps.
- Then `v` slides into the private half, and two hatches open in the boundary: `getv()` and `setv(a)`. The `setv` hatch is boarded over: *read-only*.

**S5.5: Hiding is not design**
- Hiding preserves a design; it does not replace one. If the structure is wrong, hiding gets in the way. Finding the right objects and modules is the hardest part, and structure is adjusted as a program develops.
- Structure is often compromised for speed. Hence Jackson's two rules of optimization (1975): **Rule 1: Don't do it. Rule 2: Don't do it yet.**

*Animation, slide S5-5 · Hiding is not design*
- Module tiles hang on a pegboard, each with its lid shut. As the program grows, the tiles are lifted and re-hung in a new arrangement, and every lid stays shut the whole time. Hiding keeps a design; it does not choose one.
- A crowbar marked *speed* pries one lid open.
- Jackson's two rules arrive as two cards, with name and year (1975). On the second card the word *yet* is underlined.

## S6. Program design with modules (~2.6 min) *[§6.3, Figs. 6.6–6.8]*

**S6.1: Modules = visibility + initialization**
- That informal equation sums up what modules do to the program text. Without initialization, modules only control visibility and change nothing at run time.
- The evaluator handles two representations of an expression: characters, owned by the **scanner**, and tokens, owned by the **parser**. Design goes from role, to interface, to implementation.

*Animation, slide S6-1 · Modules = visibility + initialization*
- The equation types out: *modules = visibility + initialization*. Beneath it a run-time trace of the program plays as a strip of procedure calls.
- `+ initialization` is lifted off the equation. The trace replays, and it is identical frame for frame: *visibility alone changes nothing at run time*.
- The evaluator's two representations then split the screen into two territories: characters on the scanner's side, token chips on the parser's.

**S6.2: The scanner's interface**
- `type token = (plus, minus, times, divide, number, lparen, rparen, semi)`.
- How does a token reach the parser? As in compilers, through two variables: `lookahead` holds the token and `lookvalue` its value. The scanner sets them, so they are in its interface along with `scan`.
- Privately: `ch` (the current character), `tok` (maps a character to its token), `getch`, `getnum` and `scaninit`.

*Animation, slide S6-2 · The scanner's interface*
- The type `token` declares itself, and its eight values are dealt out as token chips.
- A two-slot pigeonhole is built into the wall of `Scanner`'s box, half inside and half outside. Its slots are `lookahead` and `lookvalue`. From inside, the scanner drops `number` into one slot and `512` into the other; from outside, the parser takes them out.
- The private names `ch`, `tok`, `getch`, `getnum` and `scaninit` settle into the shaded half.

**S6.3: The parser's insides**
- `expr`, `term` and `factor` mirror the grammar: `expr ::= term { plus term }`, `term ::= factor { times factor }`, `factor ::= number | lparen expr rparen`. Braces mean "repeat zero or more times", and the bar means "or".
- Only `expr` is public.

*Animation, slide S6-3 · The parser's insides*
- The three grammar rules are on the left, and the three procedure skeletons on the right.
- Each piece of notation turns into its piece of code. A pair of braces bends into a loop arrow and lands as `while`. The bar splits into a fork and lands as `if … else`. Each nonterminal becomes a call.
- `term` and `factor` sink into `Parser`'s shaded half, and `expr` stays above.

**S6.4: Three organizations**
- **Procedures at one level:** all nonlocal variables declared together, all procedures able to call one another. The scanner/parser split exists only in the designer's mind; `ch` and `tok` are visible everywhere, and a later change can break the split with no warning.
- **Nested procedures:** `getch` and `getnum` inside `scan`; `term` inside `expr`, and `factor` inside `term`. Procedures are hidden, but in Pascal a body's statements come after all its nested declarations, pages from its name. And variables reached across nesting levels cost a little at run time.
- **Units:** `unit Scanner; interface … implementation … end.`, `unit Parser`, and `program Controller; uses Scanner, Parser`. The split is now in the text, and the compiler checks that units meet only through interfaces.

*Animation, slide S6-4 · Three organizations*
- One set of procedure cards (`scan`, `getch`, `getnum`, `expr`, `term`, `factor`) is laid out three times, and the cards travel from one layout to the next:
  - **one level**: all the cards side by side on one table, with `ch` and `tok` set out in the middle. Lines of light run from them to every card, the parser's included;
  - **nested**: the cards stack inside one another. The view scrolls from the header `procedure expr` down past its nested declarations to its first statement, while a counter beside it adds up the lines in between: the body is *pages from its name*;
  - **units**: the cards are filed into three folders, `Scanner`, `Parser` and `Controller`, and each folder's tab lists its interface.

**S6.5: What the units version says**
- `uses Scanner` in `Parser`'s interface lets `Parser` call `scan` but not `getch` or `getnum`. Private variables such as `ch` and `tok` are reachable only from the scanner's own procedure bodies.
- Units have no initialization, so `scaninit` must be public and called by the controller. Modula-2 modules can run hidden initialization code automatically when execution begins.
- At run time, all three organizations execute the same procedures. Only the text differs.

*Animation, slide S6-5 · What the units version says*
- Seen from `Parser`, the `Scanner` folder shows only its tab. `ch` and `tok` are inside it, and they light only when `Scanner`'s own cards use them.
- `scaninit` steps out of the private half onto `Scanner`'s tab, and `Controller` calls it first. Beside it, a small Modula-2 box runs its own hidden initialization at the start of execution, without being called.
- All three organizations then run the evaluator, and their three run traces are drawn over one another. They coincide exactly.

## S7. Modules imitating types (~1.9 min) *[§6.4, Figs. 6.9–6.10]*

**S7.1: Exporting and importing**
- An **exported** name may be used outside its construct, and an **imported** name is treated as if declared at the point of import.
- `uses Scanner` imports everything `Scanner` exports. Modula-2 can import selectively: `from InOut import ReadInt, WriteInt`.

*Animation, slide S7-1 · Exporting and importing*
- Exported names carry a small export flag. `uses Scanner` deals `Scanner`'s whole hand of exported names into `Parser`'s declarations, where they settle among its own names as if declared there.
- `from InOut import ReadInt, WriteInt`: `InOut` fans out its exported names, and only the two named cards are drawn from the fan.

**S7.2: An opaque type**
- In Modula-2, `type stack;` in an interface exports only the name. Importers know nothing of its structure, though it is implicitly a pointer.
- Importers can declare `var s, t : stack`, assign stacks and compare them. Every other operation must be exported with the type: `newstack`, `push`, `pop`.

*Animation, slide S7-2 · An opaque type*
- In the interface, `type stack;` is a solid black tile with only the name *stack* on it. A short arrow tail sticks out from under it: *implicitly a pointer*.
- `var s, t : stack` gives an importer two tiles. Assigning and comparing work on the tiles themselves. Any other operation needs one of three handles hung beside the tile: `newstack`, `push` and `pop`.

**S7.3: Behind the name**
- Privately: `type stack = ^rep; rep = record elements : array [0..100] of integer; top : integer end`.
- `newstack` calls `new(s)`, sets `s^.top := 0`, and returns `s`.

*Animation, slide S7-3 · Behind the name*
- A trapdoor in the interface's floor opens under the tile, and below it are the private declarations: `stack = ^rep`, and the record `rep` with `elements [0..100]` and `top`.
- `newstack` runs: `new(s)` makes a record appear, `s^.top := 0` sets its counter, and the arrow `s` is handed back up through the trapdoor.

**S7.4: Where the imitation leaks** *(pause beat 2)*
- **Initialization is explicit.** Until `newstack` is called, `s` and `t` are dangling references.
- **Equality and assignment follow the rules for pointers.** Pause: two new stacks, each pushed 10. Is `s = t`? And after `s := t`? *(False, then true. After `s := t` both name one stack, and `s`'s old stack is unreachable: garbage.)*
- Classes are designed to remove both limits.

*Animation, slide S7-4 · Where the imitation leaks*
- Before `newstack` is called, `s` and `t` are two arrows hanging loose, their heads pointing at nothing.
- The pause shows only the four statements and the two questions. Nothing moves during the countdown.
- In the answer, two records appear, each holding 10, with an arrow from `s` and an arrow from `t`. `=` compares the arrowheads, which point to different records: *false*. On `s := t`, `s`'s arrow swings over to `t`'s record: *true*. `s`'s old record, now unreachable, greys out under a *garbage* tag.

## S8. Classes in C++ (~2.4 min) *[§6.5, Fig. 6.11, (6.1)–(6.3)]*

**S8.1: A structure with functions in it**
- In C++, a class generalizes a C structure, and members can be functions as well as data. `struct Stack { int top; char elements[101]; char pop(); void push(char); Stack(); };` has two data members and three function members.
- A complete program declares `Stack`, defines `Stack::pop` and `Stack::push`, and in `main` declares `Stack s`, pushes `'!'`, `'@'`, `'#'`, and pops them.

*Animation, slide S8-1 · A structure with functions in it*
- As the `struct Stack` declaration is read, each data member gets a small cube in the margin and each function member a small gear: *2 data, 3 functions*.
- The complete program runs in short form. `s.push('!')`, `'@'` and `'#'` fill a row of cells left to right as a `top` marker advances, leaving cell 0 unused, as the code does. Three pops lift off `#`, `@` and `!`, one at a time from the top.

**S8.2: Constructors, destructors and full names**
- The constructor has the class's name: `Stack() { top = 0; }`, a body short enough to put inside the class. The destructor, `~Stack()`, runs just before an object's lifetime ends.
- Bodies written outside use the full member name: `char Stack::pop() { … }`. `::` is the name-resolution operator.

*Animation, slide S8-2 · Constructors, destructors and full names*
- An object's lifetime is a lit span from a block's `{` to its `}`. At the left end the constructor fires and `top = 0` is set. At the right end `~Stack()` fires and the object goes dark.
- Then `char Stack::pop() { … }`, written outside the class, flies in and docks in the `char pop();` slot of the declaration. `Stack::` is the address that guides it there.

**S8.3: A class name is a type name**
- `Stack s;` declares an object whose lifetime follows the language's scope rules: a local lives as long as its activation. Members are selected with a dot: `c = s.pop();`.
- C needs `struct Complex x;`; C++ lets you write `Complex x;`.

*Animation, slide S8-3 · A class name is a type name*
- `Stack s;` is declared inside a function. The object is drawn inside that function's activation and vanishes with it.
- In `c = s.pop();`, the dot opens a short list of `s`'s members, and `pop` is chosen from it.
- `struct Complex x;` (C) and `Complex x;` (C++) sit side by side. On the C++ side the word `struct` lifts away, and the line still means the same thing.

**S8.4: Constructors with parameters**
- `Complex(float r, float i) { re = r; im = i; }`, used as `Complex x(1,2);`, which creates the object and calls the constructor; the integers are converted to `float`.
- Constructors can be overloaded, told apart by their parameters. `Complex(float r) { re = r; im = 0; }` is chosen by `Complex y(1);`.

*Animation, slide S8-4 · Constructors with parameters*
- The two constructors are two locks: one has a keyhole cut for two `float`s, the other for one. The arguments `(1,2)` are a key with two teeth and `(1)` a key with one. Each key fits only its own lock and turns it.
- As each lock turns, its object appears as a point on a small complex plane: `x` at (1, 2), then `y` at (1, 0). On the way in, each integer argument carries a small `→ float` subscript.

**S8.5: Public, private, protected**
- Access control is class-based. Keywords in the class declaration restrict code outside the class, while member functions see the data of every object of their class.
- **Public** members are open to all; **private** ones only to the class's member functions; **protected** ones also to classes derived from it.
- `struct X { … }` means `class X { public: … }`, and `class X { … }` means `struct X { private: … }`. So the class `Stack` with `public: Stack(); char pop(); void push(char);` and `private: int top; char elements[101];` hides its data.

*Animation, slide S8-5 · Public, private, protected*
- The class `Stack` is a building with three doors: *public*, *protected* and *private*. Three callers carry badges: `main`, a member function of `Stack`, and a class derived from `Stack`.
- Each badge is swiped in turn:
  - `main` opens only the public door;
  - the derived class opens the public and protected doors;
  - the member function opens all three, including the doors of a second `Stack` object: *access is by class, not by object*.
- Then `struct X {` slides over `class X { public:` and the two line up under ≡; the reverse pair follows.

## S9. Objects on the heap (~2.6 min) *[§6.6, Example 6.2, Fig. 6.12]*

**S9.1: Three ways to make an object**
- Objects come from variable declarations, from `new`, or as static objects that last the whole program.
- `new T` creates an object of type `T` and returns a pointer to it; it lives until `delete p`.
- Notation: `p->info` means `(*p).info`; a null pointer is written `0`; and inside a member function, `this` points to the object itself.

*Animation, slide S9-1 · Three ways to make an object*
- A lifetime chart, with time running left to right:
  - a declared object's bar starts and stops with its activation;
  - a `new` object's bar starts at `new` and stops at `delete p`;
  - a static object's bar runs the full width.
- The notation, one line each:
  - `p->info` unfolds into `(*p).info`;
  - a pointer slot reading `0` is the null pointer;
  - `this` is an arrow from a member function's code to the object it was called on. It points at `s` for `s.pop()` and swings to `t` for `t.pop()`.

**S9.2: A stack sized at run time**
- `Stack(int n)` stores `size = n`, allocates `elements = new char[size]`, and sets `top = 0`.
- Heap storage must be freed, so `~Stack()` deletes the array.
- Keeping allocation inside constructors and deallocation inside destructors insulates the rest of the program from storage management.

*Animation, slide S9-2 · A stack sized at run time*
- The object holds `size`, `top` and `elements`; the array it points to sits on the heap. A slider sets `n`. As it moves, the heap array stretches and shrinks, while the object itself stays the same size.
- `~Stack()` releases the array: the heap cells empty, with `delete[] elements` beside them.
- A boundary is drawn round the constructor, the destructor and the heap array. Nothing outside it touches storage. A small caption reads *capacity checks omitted*.

**S9.3: Cells and friends**
- Class `Cell` has `info` and `next`, two constructors, and no public members at all. `Cell(int i) { info = i; next = this; }` makes a cell that points to itself. `Cell(int i, Cell* n)` links a new cell in front of `n`.
- `friend class List;` lets `List` (and only `List`) use those private constructors.

*Animation, slide S9-3 · Cells and friends*
- The `Cell` box is drawn entirely shaded: it has no public half.
- `Cell(int i)` makes a cell whose `next` arrow curls round and points back at itself. `Cell(int i, Cell* n)` builds a cell in front of `n`.
- `friend class List;` lays one bridge from `List`'s box into `Cell`'s shaded interior. Another caller (*for example*, `main`) looks for a way in and finds none.

**S9.4: A circular list**
- `List` keeps one pointer, `rear`. The constructor makes `rear = new Cell(0)`, a cell pointing to itself, so the list is empty exactly when `rear == rear->next`.
- `push(x)` links a new cell just after `rear`, at the front. `put(x)` stores `x` in the rear cell, then adds a fresh empty cell after it and makes that the new `rear`, so the list works as a queue.
- `pop()` reroutes `rear->next` around the front cell, saves its `info`, deletes it, and returns the value. On an empty list it just returns 0, which is not very satisfying.

*Animation, slide S9-4 · A circular list*
- The list is a ring of cells, the **list ring** that recurs through the video. A flag marks `rear`, the one empty cell. An empty list is a single cell pointing to itself: `rear == rear->next`. Values below are *for example*.
- `push(5)` splices a new cell in just after the flag, at the front.
- `put(7)` writes 7 into the flagged cell, splices a fresh empty cell in after it, and moves the flag onto the fresh cell.
- `pop()` reroutes `rear->next` in an arc round the front cell. The cell is lifted out, and its value is returned.

**S9.5: Trace it** *(pause beat 3)*
- `List s; s.push(1); s.push(2); s.put(3);` then four `pop()`s. Pause: what comes back? *(2, 1, 3, then 0.)*
- `~List()` pops until empty, so a list frees its own cells.

*Animation, slide S9-5 · Trace it*
- The pause shows only the code and four empty answer boxes. Nothing moves during the countdown.
- In the answer, `push(1)`, `push(2)` and `put(3)` play on the ring, which reads 2 1 3 from front to back (the compiled trace). Four pops follow. The first three each take the front cell off the ring and drop its value into the next box: 2, 1, 3. The fourth finds only the empty cell and returns 0, shown in grey.
- `~List()` is a short replay of pops until the ring is down to its one cell.

## S10. Templates (~1.0 min) *[§6.7]*

**S10.1: Containers**
- Stacks are **containers**: `push` and `pop` never look inside what they hold, so they make sense for any element type.
- `template<class T> class Stack { … T* elements; … void push(T a); T pop(); … };` makes the element type a parameter.

*Animation, slide S10-1 · Containers*
- A stack of sealed crates. `push` and `pop` move the crates by their handles and never open one. The crates' labels change, `int`, `char`, `Complex`, and the moves stay the same.
- The stack's declaration then takes a parameter. Every place an element type appears becomes an empty slot marked `T`, and `template<class T>` is set above.

**S10.2: Supplying the type**
- `Stack<int> s(99);` is a stack of 99 integers, and `Stack<char> t(80);` a stack of 80 characters.
- A body written outside the class introduces the parameter afresh: `template<class X> void Stack<X>::push(X a) { … }`. The parameter is a bound name, so `X` works as well as `T`.

*Animation, slide S10-2 · Supplying the type*
- `Stack<int> s(99);`: `int` drops into the `T` slots of a copy of the template, and the copy takes a blue `tint` (its only use). `Stack<char> t(80);` makes a second copy, tinted amber.
- In `template<class X> void Stack<X>::push(X a)`, every `X` is coloured to match its binder. The letters change to `T`; the colours, and so the meaning, stay the same.

## S11. How objects are implemented (~1.6 min) *[§6.8, Fig. 6.13]*

**S11.1: Objects are records**
- An object is laid out like a record of its data members: `struct Stacklay { int top; char elements[101]; };`.
- Each member function becomes a C function that takes a pointer to that record: `StackStack(struct Stacklay* p)`, `Stackpop(p)`, `Stackpush(p, c)`. `p` does the job of `this`, so `top` becomes `p->top`. It is the `StackManager` idea again, with the stack passed explicitly.

*Animation, slide S11-1 · Objects are records*
- The class `Stack` comes apart as the compiler sees it. The data members fall into a plain `struct Stacklay`. The member functions slide out of the class to the top level, and each grows a new first parameter, `struct Stacklay* p`. Every `top` inside them picks up `p->`.
- The calls rewrite too: `s.push('!')` becomes `Stackpush(&s, '!')`.
- A callback to S3.4: `StackManager`'s spindle desk appears in miniature beside it, with `push(10, s)`. It is the same idea, with the stack passed explicitly.

**S11.2: In-line expansion**
- Hiding produces many small functions. C++ makes them cheap by **in-line expansion**: `if (s.isempty())` runs as if written `if (s.top == 0)`, keeping call-by-value meaning.
- So small functions, and private data reached through them, cost nothing at run time. Functions defined inside the class may be expanded in line; outside, `inline` is a hint.

*Animation, slide S11-2 · In-line expansion*
- Two timelines of machine steps for `if (s.isempty())`, labelled *for example*. The call version has blocks for the call, the compare `top == 0` and the return. The in-line version has only the compare.
- The call and return blocks are squeezed out one at a time until both rows end at the same point, labelled *as if written `s.top == 0`*.

**S11.3: Why private data shows in the declaration**
- The private members appear in the class declaration, so the representation is visible to a reader even though code can't touch it.
- The reason is separate compilation. A file that declares `Stack s;` must know the object's size and layout, and whether `isempty` can be expanded in line, even when the member bodies are compiled elsewhere.

*Animation, slide S11-3 · Why private data shows in the declaration*
- The class declaration, with its private part shaded. `shadowsHighlights` (its only use) lifts the shadows until the private members read clearly: *visible to a reader*. A line of code reaching for `top` is still stopped at the boundary.
- Separate compilation: two files on separate sheets. The file that says `Stack s;` traces the object's outline from the declaration, member by member, into its own space. The space is reserved before the member bodies in the other file are ever seen.

## S12. Close (~0.8 min) *[Bibliographic notes]*

**S12.1: Where the ideas came from**
- The ideas were found independently: grouping operations with data in the AED project (Ross and Rodriguez, 1963), criteria for modules in Parnas (1972), and modules in Mesa, CLU and Modula-2 in the 1970s. Wirth (1979): a module is "a bracket around a group of declarations establishing a scope of identifiers."
- Stroustrup (1991): C kept as a subset, with the class concept "borrowed from" Simula 67.

*Animation, slide S12-1 · Where the ideas came from*
- Separate streams rise at different points on a time axis and run towards one channel: AED (Ross and Rodriguez, 1963), Simula 67, Parnas (1972), and Mesa, CLU and Modula-2 (the 1970s). Where they join, the word *classes* is written.
- Wirth's line (1979) is set as it is read, with brackets closing round a short list of declarations. Stroustrup's line (1991) arrives beside the grafted C stem from S1.2, a callback.

**S12.2: The thread**
- Procedures name actions. Modules group data with its actions behind an interface. Classes make that grouping a type, created, initialized and cleaned up automatically, and compiled to records and plain function calls.
- Each step lets you hide a decision, so it can change.

*Animation, slide S12-2 · The thread*
- A callback to S0.2: the three decision cards return.
- A three-step strip builds: a procedure names an action; a module box closes round data and its actions; a class box sends out objects that come and go. At each step, a decision card slides behind a shaded half.
- The title settles in: *Hide What Will Change*.

---

## Storyboard notes (2026-12-09)

- **Built** in `video/` (Remotion), from this outline, with the kit of *Switch It Off*. There are 44 scenes in 13 chapters. Stills and narration are in `storyboard/index.html`.
- **Estimated length:** 24:50 of narration at 14.3 characters a second, 25:37 with chapter cards and gaps. On the last video the v4 voice ran about 4% under the estimate. That puts the video at about 24:30, two to three minutes over the target, and Appendix D's cuts would bring it back.
- **Shared motifs** are in `video/src/motifs.tsx`:
  - the recurring elements: `ModuleBox`, `TokenChip` with `TOKENS`, `BufferStrip` with `BUF`, and `ListRing`;
  - the callback props: `DecisionCard`, `SpindleDesk` and `Graft`;
  - a Pascal and C++ `Listing`, a `Quote` card, and `Fx`. `Fx` rounds its size, because `HtmlInCanvas` needs whole pixels.
  - `BUF` holds the six states of Fig. 6.5, read from the page image.
- **Changes from the outline:**
  - **S0002:** the three boxes are named `StackManager`, `Scanner` and `Buffer`, after the decision cards.
  - **S0102:** "they work together" is two lines of text with arrows, not arrows between the icons.
  - **S0201:** the folded procedure is `skipblanks`, and its rewritten body is `repeat read(ch) until ch <> ' '`. Both are tagged *for example*.
  - **S0202:** parsing is an expression tree that collapses to 25, then to 50.
  - **S0301:** the page of declarations is the scanner's own Pascal declarations, so S0302 repeats the same `Scanner` box. `dropShadow` reads only against a lighter page behind the box.
  - **S0302:** the parser's panel types `if lookahead = number then`, then `scan;`, then `getch;`, which gets a red squiggle.
  - **S0304:** the spindles are numbered `#1` and `#2`, and `s` and `t` hold those numbers.
  - **S0401:** the stacks read `top = 1` after a push. This follows the C++ code, where `push` increments `top` before storing.
  - **S0403:** the three columns are schematic bars with four real call lines.
  - **S0503:** before the question, the watermark demo plays only `put(a) put(b)`, so the answer state isn't shown before the pause.
  - **S0504:** the parser's write is a red arrow labelled `lookahead := plus`, not a hand.
  - **S0601:** the two call strips are labelled *with module boundaries* and *boundaries removed*, and tagged *for example*.
  - **S0603:** the procedure skeletons that mirror the grammar are tagged *outline, for example*. The source's bodies compute values, and the video doesn't show them.
  - **S0604:** the nested listing is an outline. Its line counter, 11, counts that outline, not the source.
  - **S0605:** the three run traces are a stylised call-depth line, tagged *for example*.
  - **S0701:** the InOut fan shows seven real InOut names.
  - **S0703:** the trapdoor opens as two sliding halves.
  - **S0704:** the records show *holds 10*, not `top` and an index.
  - **S0805:** the derived caller is `class D : public Stack`, a placeholder name.
  - **S0904–S0905:** state changes are short cross-fades. The pop uses a local copy of the ring that can lift one cell out.
  - **S1002:** the two tinted copies of the template have their bodies shortened to `…`.
  - **S1101:** the spindle-desk callback is drawn at 0.62 scale, without its slot labels.
  - **S1103:** `shadowsHighlights` alone is too weak to make the private lines readable, so a dark overlay on them also fades as the shadows lift.
  - **S1202:** the decision cards fade as they slide behind each shaded half.

## Video built (2026-12-09)

- **Narration:** Clyde on eleven_v4, about 19,400 characters, 23:21 of speech. A speech-to-text check flagged 8 of the 44 scenes, all for spelling: `getchar` and `lookvalue` against the hyphenated forms, and digits against spelled-out numbers. The lowest similarity was 0.847.
- **Render:** `out/hide-what-will-change.mp4`, 24:08, 1920×1080, H.264 with AAC audio, 261 MB. Also in `out/`: `chapters.txt` (13 chapters), the `.srt` (445 cues) and `thumbnail.png`.
- **Checks:** the stills were re-rendered with the voiced timing, and every scene's end state is complete. Frames pulled from the MP4 confirm the three effects (S0301, S1002, S1103) and that S0905's countdown shows four empty answer boxes.
- **Deck page:** `deck/` holds a hard link to the MP4, plus the thumbnail, chapters and captions. It is in `viewer/catalog.py` under Chapter 6, and has a row in `VIDEO_INDEX.md`. Local only.

## Appendix A: Facts to confirm or decide before building

1. **Duplicate removal, the procedural version** (§6.1 "Background"). The source has `do read x while next = x; x := next`. That reads into `x`, never into `next`, and does not terminate as intended. The class version in the same section has `do f.read(); while e.equal(f)`, which reads the next entry. The video writes `repeat read next until next ≠ x` (or `do read next while next = x`). Checked by script on `1 1 2 3 3 3 1 0` → `1 2 3 1`.
2. **`copy(Entry) : boolean`** in Fig. 6.4. `copy` is used as a statement (`e.copy(f)`), so the video lists it as a procedure.
3. **"The body of push"** for decrementing (§6.7). The second "push" in "Similarly, the body of push needs to check … before it executes `top--`" should be "pop".
4. **`delete elements` on an array** (Example 6.2 and the template). An array from `new char[size]` (or `new T[size]`) must be freed with `delete[] elements`. Plain `delete` on it is undefined behaviour. **Decision:** show `delete[]` with no comment (recommended).
5. **`main()` with no return type** (Figs. 6.11, 6.13). Implicit `int` is no longer accepted by C++ compilers. The video writes `int main()`.
6. **The output of `printf("%c %c %c\n", s.pop(), s.pop(), s.pop())`** depends on the order in which arguments are evaluated, which C and C++ leave unspecified. Clang prints `# @ !`; other compilers may print `! @ #`. The source shows no output, and neither does the video. It shows the pushes and the pops, not a printed line.
7. **Off-by-one capacity in `Stack(int n)` and the template.** `push` increments `top` before storing, so `elements[0]` is never used. With `n` elements allocated, at most `n − 1` fit before `elements[n]` would be written. The source says bounds checks are omitted "for completeness". The video shows the code as given and does not claim a capacity of `n`. **Decision:** leave it, or say "capacity checks omitted" on screen (recommended: the caption).
8. **The garbled `new Cell c(0)`** in the text layer is `new Cell(0)` on the page image.
9. **Fig. 6.5, read from the image.**
   - The array has 3 cells. `front` is drawn above the front element; `rear` below the next free cell.
   - The six snapshots: `[a| | ]`, `[a|b| ]`, `[ |b| ]`, `[ |b|c]`, `[ | |c]`, `[d| |c]`.
   - So capacity is 2. Pause beat 1 uses this.
10. **Quotes and history, with names and years on screen:**
    - Parnas (1972), the epigraph;
    - Nygaard and Dahl (1981), "natural units of programming";
    - Jackson (1975), the two rules;
    - Wirth (1979), the module as a bracket;
    - Stroustrup (1991), C as a subset and the class concept from Simula 67;
    - AED (Ross and Rodriguez, 1963).
    The footnote that Kernighan and Ritchie used Stroustrup's translator to test the ANSI C programs in their book is left out (Appendix D).
11. **Dated claims left out:** "commercial versions of Pascal support units", "Modula-2 has faded". The null pointer is written `0` because that is the code shown. Later C++ added `nullptr`, which the video doesn't mention.
12. **Checked by script** (`scratchpad/ch6chk/list.cpp`, compiled with clang as C++98):
    - `(512-487)*2 = 50`;
    - the duplicate removal on `1 1 2 3 3 3 1 0`;
    - the list after `push(1), push(2)` (front `2 1`, `rear` on an empty cell);
    - after `put(3)`, `2 1 3`;
    - four `pop`s, `2 1 3 0`.
    The bounded-buffer states and the pointer-equality answers are worked by hand from the source's rules.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| C++ | C plus plus | "C plus plus" |
| `::` | scope, colon colon | "colon colon" |
| `->` | arrow | "arrow" |
| `~Stack` | tilde Stack, destructor | "the destructor, tilde stack" |
| `Stack<int>` | Stack of int | "stack of int" |
| `lookahead`, `lookvalue` | look ahead, look value | "look-ahead", "look-value" |
| `getch`, `getnum` | get char, get num | "get-char", "get-num" |
| `scaninit` | scan init | "scan-init" |
| `newstack` | new stack | "new-stack" |
| Modula-2 | MOD-yoo-la two | "Modula two" |
| Simula 67 | SIM-yoo-la | "Simula sixty-seven" |
| Parnas | PAR-nus | "Parnas" |
| Nygaard | NEE-gord | "Nygaard" (check) |
| Stroustrup | STROH-strup | "Stroustrup" |
| CLU | clue | "clue" |
| Mesa | MAY-sa | "Mesa" |
| AED | A-E-D | "A-E-D" |
| `:=` | gets | "gets" |

## Appendix C: Build plan

The same Remotion pipeline as *A Frame for Every Call* and *Switch It Off*:
- the project in `products/hide-what-will-change/video/`, copied from the last video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 6, and a `VIDEO_INDEX.md` row.

Likely new pieces:
- the module box, with a public half that can lift and a shaded private half;
- the token-chip row and the type-slug scanner;
- the buffer strip, with the `front`/`rear` marks and a CSS 3D curl;
- the list ring, driven by the checked trace;
- a procedure-card layout that animates between the three organizations;
- the spindle desk.

Every value on screen comes from a script.

## Appendix D: Decisions

- **Title.** *Hide What Will Change* is a working title. Alternatives: *Natural Units*, *Behind the Interface*, *Data and Its Operations*.
- **Corrections.** Show the corrected forms with no comment (recommended), or point them out. See Appendix A.1–A.5.
- **Pause beats.** Other candidates:
  - which tokens does `(512-487)*2;` scan into?
  - can `Parser` call `getch` in the units version? (no)
  - after `put(d)`, which cell holds `d`? (the leftmost)
- **Exercises not used:**
  - 6.1, postfix evaluation with a stack;
  - 6.2, `Entry` in C++;
  - 6.3, a table with `insert` and `find`;
  - 6.4–6.5, a buffer as a module and as a class, and an array FIFO with a `holds` count;
  - 6.6, index entries;
  - 6.7, complex numbers as an exported type;
  - 6.8, a non-circular `List`;
  - 6.9, the expression evaluator, with Fig. 6.14's `E()` in C;
  - 6.10, a lexical analyzer with name numbering and an input window;
  - 6.11, a closure-set for graph reachability;
  - 6.12, the keyword-in-context index ("Ask not what your country can do").
  A later worked-problems video could take them up. The KWIC index is Parnas's own example, a natural choice.
- **Length.** If time is short, cut in this order:
  1. S5.5, hiding is not design (keep Jackson's rules as one line in S5.4);
  2. S8.4, constructors with parameters and overloading;
  3. S12.1's list of languages, keeping Wirth and Stroustrup;
  4. S6.5's Modula-2 note.
- **The K&R footnote** (Kernighan and Ritchie tested their ANSI C programs with Stroustrup's translator). Left out as trivia, or kept as one line in S1.2.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 6 epigraph (Parnas), opening (Nygaard and Dahl, Pascal units, C++ styles) | S0.1–S0.2, S1.2 |
| §6.1 behavior and implementation | S1.1 |
| §6.1 procedures, design with procedures, Fig. 6.1 | S2.1–S2.2 |
| §6.1 modules, design with modules, Fig. 6.2 | S3.1–S3.3 |
| §6.1 modules simulating types, Fig. 6.3 | S3.4 |
| §6.1 user-defined data types (class Stack pseudocode) | S4.1 |
| §6.1 comparison of the approaches, Fig. 6.4 | S4.2–S4.3 |
| §6.2 behavior vs implementation, primes, implementation hiding | S5.1 |
| §6.2 Example 6.1, Fig. 6.5 | S5.2–S5.3 |
| §6.2 data invariants | S5.3 |
| §6.2 initialization, visibility of data | S5.4 |
| §6.2 hiding and program development, Jackson's rules | S5.5 |
| §6.3 modules = visibility + initialization, design of the evaluator | S6.1 |
| §6.3 scanner interface, private parts, EBNF | S6.2–S6.3 |
| §6.3 Figs. 6.6–6.8 (procedures, nesting, units) | S6.4 |
| §6.3 discussion, uses, scaninit footnote (Modula-2 initialization) | S6.5 |
| §6.4 export and import, selective import | S7.1 |
| §6.4 opaque types, Fig. 6.9 | S7.2–S7.3 |
| §6.4 limitations, Fig. 6.10 | S7.4 |
| §6.5 structures with member functions (6.1), Fig. 6.11 | S8.1 |
| §6.5 constructors, destructors, full member names, (6.2) | S8.2 |
| §6.5 class names as types, struct keyword in C | S8.3 |
| §6.5 initialization with parameters, overloading | S8.4 |
| §6.5 public/private/protected, (6.3) | S8.5 |
| §6.6 new, delete, pointer notation, this | S9.1 |
| §6.6 Example 6.2 | S9.2 |
| §6.6 Cell, friends, Fig. 6.12 | S9.3 |
| §6.6 List: push, put, pop, destructor | S9.4–S9.5 |
| §6.7 templates | S10.1–S10.2 |
| §6.8 layout, Fig. 6.13 | S11.1 |
| §6.8 in-line expansion | S11.2 |
| §6.8 private members in the declaration, separate compilation | S11.3 |
| Exercises 6.1–6.12, Figs. 6.14–6.16 | not used (Appendix D) |
| Bibliographic notes | S12.1 |
