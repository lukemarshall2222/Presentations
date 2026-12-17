# Down to C and Java *(working title)*
### Extracting proved WhyML to C and to Java: pointers as a block plus an offset, the `valid` precondition, a maximum-finder beside its generated C, what C extraction accepts and refuses, records by value and by pointer, the no-aliasing assumption, modules as Java classes, the Java attributes, and a precondition that vanishes until you turn it into an exception

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): compiling to C and to Java (PDF pp. 116–124), the extraction and Java attributes (pp. 177–179), and the extract command's options as far as these targets use them (pp. 63–64).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final. WhyML is spoken "Why M L"; `ptr` is spoken "pointer"; `get_ofs` "get offs"; `int32_t` "int thirty-two t"; `__builtin_expect` "builtin expect".

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. It makes no promise of later videos. It assumes the viewer has written a small WhyML function with `requires`, `ensures` and a loop invariant, and has read some C and some Java. Anything else it leans on is re-taught in one line: what extraction is (writing a proved WhyML program out as code in another language), what a driver is (the file that tells extraction how to write each construct in the target language), and the four status chips.
- **Review only.** Why3 is not installed and is not run. Every WhyML, C and Java listing on screen is copied from the source (split where it is longer than 12 lines), or written for the video and labelled *illustration*. The generated C was compiled and run under address and undefined-behaviour sanitizers and tested against a Python reference, the pointer model was simulated, and the Java directory's behaviour was modelled; the Java listings could not be compiled because this machine has no Java runtime (Appendix B).
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S1-4, S2-4, S4-2), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures (the memory blocks, the tested arrays, the aliasing function, the Java client, the attribute examples) are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown (#e0a84a); red cross = invalid; grey clock = timeout. Here it marks the proved WhyML: the C and Java listings never carry one, since nothing proved them.
  - **The two-column card**: WhyML on the left under a thin green rule (*proved*), the target language on the right under a thin grey rule (*generated*). Used for every listing pair.
  - **The lost-wax casting**: built in S0-1, called back in S5-1.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `gridlines` | S1-2 | memory drawn as a grid of cells: one block from `malloc`, with the pointer's offset counted cell by cell |
| `levels` | S1-6 | the tonal range stretched into the shadows, bringing out a hazard a naive loop would hide: the step past the largest 32-bit integer |
| `halftone` | S2-1 | only fixed sizes print: the smooth mathematical integer cannot be reproduced, only dots of 16, 32 and 64 bits |
| `outline` | S2-5 | what has no C translation shows only as an outline: WhyML arrays and algebraic types |
| `flannel` | S3-3 | a flannel polishing cloth buffing WhyML names into Java's camel case |
| `paper` | S4-1 | a contract on paper: it binds the callers who signed it (proved WhyML code), not Java code that never saw it |

  `gridlines`, `halftone`, `outline` and `paper` are fresh to the series. `flannel` was the woven solution of a puzzle in its first use and `levels` washed specification-only code out to pale greys; here they carry different meanings.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14.3 min: 6 sections, 28 beats, about 11,200 characters of narration at about 13.5 characters a second (≈ 13.8 min), plus three 4 s pauses and about 0.6 s between scenes. Voiced videos have run 10–25 % under estimates, so expect 11–13 min. The attribute list and the supported-features table are shown in full and spoken in summary (Appendix A says which). |
| **Assumed audience** | Someone who has proved a small WhyML program and wants it to run inside a C or Java code base. Reads C pointers and Java classes. No knowledge of extraction beyond the idea. |
| **Thesis** | Extraction carries the code across and leaves the proof behind. What it can translate is a deliberate subset, chosen so the generated code means what the proof assumed: pointers modelled as a block and an offset, fixed-size integers, no aliasing. And every precondition the proof relied on becomes the caller's job in C or Java, unless you turn it into a check the code performs. |
| **One-line answer** | The code crosses; the contract stays home, unless you make it code. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **extraction**, **driver**;
- **block** (the memory a pointer points into, as returned by `malloc`), **offset**, **valid**;
- **by value**, **by reference**, **aliasing** (two names for the same memory);
- **module → class**, **attribute** (an annotation in `[@…]` that changes how code is extracted), **constructor**;
- **exceptional postcondition** (a `raises` clause: what holds when an exception escapes).

### Notation on screen
- Code and commands in JetBrains Mono on dark slate cards, at most 12 lines a card; commands start with `$`.
- WhyML keywords in the series blue, contracts in lilac, attributes `[@…]` in amber; C and Java in plain text colours with types in a soft cyan.
- ⇒ never ⟹; ≤ ≥ ≠ in prose; `->`, `/\`, `<>` as written in WhyML.

---

## S0. Opening (~1.0 min)

### S0-1 · Proved here, run there
**VO:** You've proved a function in Why M L. Now it has to run somewhere else: inside a C firmware image, or a Java service. Extraction writes your proved code out in that language. But only the code crosses over. The contracts, the invariants, the ghost code: all of that stays behind. So two questions matter. What can be translated at all? And what happens to the promises the proof relied on, once nobody is there to check them?

*Animation, slide S0-1 · Proved here, run there*
- **The device: a lost-wax casting.** A wax model of a small function stands on the board (*illustration*): its code lines are moulded in pale wax, with its `requires`, `ensures` and `invariant` lines as wax sprues around it, and a green ✓ chip on its base.
- On "Extraction writes" the model is invested in a plaster mould, which closes around it. On "only the code crosses over" molten metal pours in; the wax melts and runs out through a spout at the bottom, carrying the sprue lines with it as drips labelled *requires*, *ensures*, *invariant*, *ghost*.
- The mould cracks open: a metal casting of the code lines alone, no sprues, no chip. Two casts sit side by side, the letters *C* and *Java* raised in their metal.
- On "What can be translated" and "what happens to the promises", the two questions write themselves under the casts.

### S0-2 · Title: Down to C and Java
**VO:** This is about those two destinations. First C: how a pointer is described to the prover, a maximum-finder beside the C it becomes, and the features C extraction accepts and refuses, including how records are passed and why two pointers are assumed never to overlap. Then Java: modules become classes, attributes shape them, and a precondition disappears, until you turn it into an exception.

*Animation, slide S0-2 · Title*
- **The device: a diving bell.** The title *Down to C and Java* sets at the top. A diving bell hangs from a cable at the surface line, a WhyML card inside its front window.
- On "First C" the bell descends to a first depth mark, labelled *C*: four windows light along its side, one per clause (*pointers*, *a maximum-finder*, *what is accepted*, *records and aliasing*).
- On "Then Java" it descends again to a second mark, *Java*, and three more windows light: *classes*, *attributes*, *a vanished precondition*.
- The goal-status key (series element) sits small at the lower left.

---

## S1. Pointers, and a maximum in C (~3.4 min)

### S1-1 · The function
**VO:** Here's the running example. Locate max takes an array of sixty-four-bit integers and its size n, and returns the position of the largest element. It needs n to be positive, and promises a result between zero and n, with every element at most the one at the result. The body keeps the best index so far, and moves it whenever a later element is larger. The difference from ordinary Why M L is in the types: the array is a pointer to int64, and n is an int32.

*Animation, slide S1-1 · The function*
- **The device: a title belt.** Left: the code card, first half (copied from the source):
  ```
  use int.Int
  use map.Map as Map
  use mach.c.C
  use mach.int.Int32
  use mach.int.Int64
  function ([]) (a: ptr 'a) (i: int): 'a = Map.get a.data.Array.elts (a.offset + i)
  let locate_max (a: ptr int64) (n: int32): int32
    requires { 0 < n }
    requires { valid a n }
    ensures  { 0 <= result < n }
    ensures  { forall i. 0 <= i < n -> a[i] <= a[result] }
  ```
- Right (*illustration*): six boxers in a row, their heights the values `3 1 4 1 5 2`. A championship belt starts on boxer 0. On "moves it whenever a later element is larger" each challenger steps up in turn; the belt passes to boxer 2 (4 beats 3), then boxer 4 (5 beats 4), and stays.
- On "the difference … is in the types", `ptr int64` and `int32` in the signature outline in amber, and `use mach.c.C` and the two `mach.int` lines light with them.

### S1-2 · A pointer is a block and an offset
**VO:** The type pointer comes from the C library module, and it models a C pointer: here, int sixty-four t star. A pointer has two fields. Data is the whole memory block it points into, as malloc returned it, seen as an array. Offset is where the pointer sits inside that block, because a pointer doesn't have to point at the start. The bracket function at the top is just for the specification: a of i is the cell at offset plus i.

*Animation, slide S1-2 · A pointer is a block and an offset*
- **The device: memory as a grid of cells. `gridlines`, the video's only one.** The board turns into a memory map: `gridlines` lay a fine grid over the whole frame, each square one int64 cell.
- On "the whole memory block" a run of eight cells fills in slate along one row, bracketed below as *data (one block, from malloc)*, holding `9 4 7 2 8 6 1 3` (*illustration*).
- On "Offset is where the pointer sits" an arrow labelled `a` drops onto the block's third cell; the cells from the block's start to the arrow are counted off along the grid: *offset = 2*.
- On "a of i" a second, thin arrow walks right from `a`: `a[0]` = 7, `a[1]` = 2, `a[2]` = 8, each cell lighting as the formula `a.data[a.offset + i]` fills in beside it.

### S1-3 · Reading, writing, and `valid`
**VO:** In code, get offs a j is the C expression a of j. Set offs a j v writes it. Get a and set a v read and write the cell the pointer points at, star a. But a of j is only defined behaviour if the block was allocated, hasn't been freed, and is long enough to reach offset j. That's the precondition valid a n: the block extends at least to the pointer's offset plus n. With it, every read in locate max stays inside.

*Animation, slide S1-3 · Reading, writing, and valid*
- **The device: a pontoon with numbered berths.** A floating pontoon of berths (*illustration*) stretches right; the pointer `a` is a dock-master standing at berth `offset`.
- On "get offs a j" a boat in the berth *j* places to the right lifts a flag: `get_ofs a j` ⇔ `a[j]`. On "Set offs" a new boat glides into that berth: `set_ofs a j v` ⇔ `a[j] = v`. On "star a" the dock-master's own berth: `get a`, `set a v` ⇔ `*a`.
- On "only defined behaviour if", three tags hang off the pontoon: *allocated*, *not freed*, *long enough*.
- On "valid a n" a fleet of n boats (*n = 4*) arrives to moor from the dock-master's berth onward; the pontoon must reach the last one. The rule writes underneath: `valid a n` ⇔ *the block extends at least until* `a.offset + n`.
- The loop body slides in at the bottom (copied from the source):
  ```
  = let ref idx = 0 in
    for j = 1 to n - 1 do
      invariant { 0 <= idx < n }
      invariant { forall i. 0 <= i < j -> a[i] <= a[idx] }
      if get_ofs a idx < get_ofs a j then idx <- j
    done;
    idx
  ```

### S1-4 · Pause: how far may it read?
**VO:** A block of eight int64 cells. The pointer a sits at offset five. For which values of n does valid a n hold? And which n could you pass to locate max? Your turn. <gap 4>

*Animation, slide S1-4 · Pause*
- **The device: a harmonica.** An eight-hole harmonica lies across the board (*illustration*), holes numbered 0 to 7. A pair of lips, marked `a`, rests on hole 5. Beneath it: `valid a n` ⇔ `a.offset + n ≤ 8`? and `0 < n`?
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S1-5 · Answer, and the command
**VO:** Five plus n must be at most eight, so valid holds for n up to three, and with n positive, locate max accepts one, two or three. To get C, choose the C driver: why3 extract, dash capital D, c, and the file. Not every Why M L program can be extracted to C. This one can.

*Animation, slide S1-5 · Answer, and the command*
- **The device: a microscope nosepiece.** First, the harmonica answer resolves in place: holes 5, 6, 7 light under the lips, and hole positions 8 and beyond draw as empty air past the harmonica's end. The answer reads: `valid a n` for `n = 0 … 3`; with `0 < n`: **1, 2, 3**.
- The harmonica fades. A microscope's revolving nosepiece fills the right of the board, its objectives labelled with driver names (*illustration*): `ocaml64`, `c`, `java`. On "choose the C driver" the nosepiece turns until `c` clicks into place over the slide, which holds `locate_max.mlw`.
- The command card types:
  ```
  $ why3 extract -D c locate_max.mlw
  ```
  The `-D c` and the objective glow together.

### S1-6 · What came out
**VO:** Side by side. The pointer became int sixty-four t star, the int32s became int thirty-two t, and get offs a j became plain a of j. The contracts and invariants are simply gone. One detail is worth a look: the loop. Instead of j from one while j is at most n minus one, the C sets o to n minus one, checks one is at most o, and breaks when j equals o. That way j never has to step past o. A naive loop would, if n were the largest int32, overflow, and that's undefined behaviour in C.

*Animation, slide S1-6 · What came out*
- **The device: the loop's hidden hazard brought out of the shadows. `levels`, the video's only one.** The two-column card. Left: the WhyML body. Right (copied from the source):
  ```c
  #include <stdint.h>
  int32_t locate_max(int64_t * a, int32_t n) {
    int32_t idx;
    int32_t j, o;
    idx = 0;
    o = n - 1;
    if (1 <= o) {
      for (j = 1; ; ++j) {
        if (a[idx] < a[j]) {
          idx = j;
        }
        if (j == o) break;
  ```
  with the closing lines `} } return idx; }` on a small second strip. Thin dotted threads connect `ptr int64` ⇔ `int64_t *`, `int32` ⇔ `int32_t`, `get_ofs a idx < get_ofs a j` ⇔ `a[idx] < a[j]`. The WhyML card's lilac contract lines dim to nothing on "simply gone"; no line on the right corresponds to them.
- On "the loop", the right card dims to near-black except the loop. Beside it a ghost version writes in grey (*illustration: the loop a naive translation might use*): `for (j = 1; j <= o; ++j)`. On "if n were the largest int32", the frame's `levels` are stretched: the shadows open up, and in the darkest corner of the ghost loop a number line appears that the dark was hiding, ending at `2147483647`, with a hop `j + 1` that falls off its end, marked *overflow: undefined behaviour*. On the generated loop, the hops stop on `j == o` and break.

### S1-7 · The precondition is now the caller's
**VO:** This C does exactly what the proof says, with the same answer for ties: the first largest. But it relies on the preconditions now without checking them. Run it under a memory checker with a block that's exactly n long, and it's silent. Ask for one more element than the block holds, and it reads past the end. Inside Why M L, every caller had to prove valid a n. In C, every caller has to make sure of it.

*Animation, slide S1-7 · The precondition is now the caller's*
- **The device: a metal detector.** A row of heap blocks lies on sand (*illustration*), each with a call written on a tag beside it: `locate_max(blk, 5)` over a block of 5; `locate_max(blk + 2, 3)` over the block `100 0 2 8 1 50` (answer 1, the 8); `locate_max(blk, 1)` over a block of 1. A metal-detector wand sweeps along the row; over each it stays quiet and a small answer appears: the index of the first maximum, matching a reference column headed *expected*.
- On "Ask for one more element", a fourth call, `locate_max(blk, 6)` over a block of 5: the wand passes the block's end and screeches, and a red band marks the one cell past the end, captioned *read past the block*.
- On "every caller had to prove", the WhyML card's `requires { valid a n }` line lights green with a ✓ chip, and a dotted arrow drops it onto the C call site, where it becomes a sticky note without a chip: *caller: make sure*.

---

## S2. What C extraction accepts (~3.2 min)

### S2-1 · Numbers and truth values
**VO:** Start with basic types. Machine integers from the mach int library, of sixteen, thirty-two and sixty-four bits, signed or unsigned, become int thirty-two t, uint sixty-four t, and so on. The mathematical integer, int, is not supported: C has no type for it. Booleans become C ints, and the bitwise operators from the bool library work. Characters and strings are partly supported, through the string module of the C library. Floating-point types are not supported yet.

*Animation, slide S2-1 · Numbers and truth values*
- **The device: only fixed sizes print. `halftone`, the video's only one.** A smooth grey gradient bar labelled `int` (the mathematical integer, unbounded in both directions) sits across the top. On "become int thirty-two t" a printing pass runs over the board: `halftone` turns every image into dots of fixed sizes, and three dotted bars appear: `mach.int` 16 → `int16_t`, 32 → `int32_t`, 64 → `int64_t`, each with an unsigned twin (`uint16_t`, `uint32_t`, `uint64_t`).
- On "The mathematical integer … is not supported", the smooth `int` bar comes through the pass as a blank strip with a red ✗: a continuous tone has no dot size.
- Under it, a ✓/✗ table writes row by row: `bool` → C `int` ✓ (with `bool.Bool` bitwise operators); characters and strings ✓ partly, via `mach.c.String`; floating point ✗ *not yet*.

### S2-2 · Records without mutable fields: by value
**VO:** Records are supported, and how they're passed depends on whether they can change. A record with no mutable fields becomes a C struct, passed and returned by value. Swap here builds a new record with x and y exchanged. In C, swap takes a struct, fills a fresh one, and returns it. The caller's copy is never touched.

*Animation, slide S2-2 · Records without mutable fields: by value*
- **The device: a shoebox.** The two-column card. Left (copied from the source):
  ```
  use mach.int.Int32
  type r = { x : int32; y : int32 }
  let swap (a : r) : r = { x = a.y ; y = a.x }
  ```
  Right:
  ```c
  #include <stdint.h>
  struct r {
    int32_t x;
    int32_t y;
  };
  struct r swap(struct r a) {
    struct r r;
    r.x = a.y;
    r.y = a.x;
    return r;
  }
  ```
- Below (*illustration*): a shoebox labelled `a`, a left shoe marked `x = 1` and a right shoe marked `y = 2`. On "passed … by value" a second, empty box is unfolded beside the first; a pair of hands lifts each shoe's *description*, not the shoe, and packs matching shoes into the new box, swapped: `x = 2`, `y = 1`. The new box slides out labelled *returned*. The original box stays shut with `1, 2` inside.

### S2-3 · Records with mutable fields: by pointer
**VO:** Make the fields mutable, and the record becomes a pointer to a struct, passed by reference. Now swap returns nothing. It saves y in a temporary, copies x into y, and puts the temporary into x, all through the pointer, so the caller's own record changes.

*Animation, slide S2-3 · Records with mutable fields: by pointer*
- **The device: a laboratory glovebox.** The two-column card. Left (copied from the source):
  ```
  use mach.int.Int32
  type r = { mutable x : int32; mutable y : int32 }
  let swap (a : r) : unit =
     let tmp = a.y in a.y <- a.x; a.x <- tmp
  ```
  Right (copied from the source; *the `#include <stdint.h>` line is added, as in the other listings*):
  ```c
  #include <stdint.h>
  struct r {
    int32_t x;
    int32_t y;
  };
  void swap(struct r * a) {
    int32_t tmp;
    tmp = a->y;
    a->y = a->x;
    a->x = tmp;
  }
  ```
- Below (*illustration*): the caller's record sits sealed inside a glovebox, `x = 1`, `y = 2`. On "passed by reference" two gloved arms reach in through the ports, labelled `a->`. On "saves y in a temporary" one hand lifts `2` onto a small side tray (`tmp`); on "copies x into y" the other moves `1` into the y slot; on "puts the temporary into x" `2` goes into x. The box is never opened: the record inside now reads `x = 2`, `y = 1`.

### S2-4 · Pause: what does the caller hold?
**VO:** A caller has a record with x one and y two, and calls swap on it. In the by-value version, what does the caller's record hold afterwards, and what comes back? In the by-pointer version? Your turn. <gap 4>

*Animation, slide S2-4 · Pause*
- **The device: two closed pocket watches.** Two pocket watches lie side by side with their cases shut (*illustration*), engraved *by value* and *by pointer*. Under each: *caller's record after the call: ?* and *returned: ?*. Above both: `a = { x = 1; y = 2 }`, `swap a`.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S2-5 · Answer, and what C has no form for
**VO:** By value, the caller still holds one, two, and gets back two, one. By pointer, the caller's record now holds two, one, and nothing comes back. Two things have no C form at all. Why M L arrays are not supported: use the pointer type instead, as locate max does. And algebraic data types are not supported, not even plain enumerations.

*Animation, slide S2-5 · Answer, and what C has no form for*
- **The device: shapes left on faded wallpaper. `outline`, the video's only one.** First the watches spring open: *by value*: record `{1, 2}`, returned `{2, 1}`; *by pointer*: record `{2, 1}`, returned `()`, nothing.
- The watches fade. A wall of faded wallpaper fills the board, with framed pictures of the supported features hanging on it: *mach.int integers*, *bool*, *records*, *pointers (`ptr`)*, each with a green ✓.
- On "have no C form at all", two more frames are lifted off the wall and carried away. The `outline` effect leaves only their clean, unfaded shapes on the wallpaper, drawn as outlines with labels: *WhyML arrays: use `ptr`* and *algebraic types (even enumerations)*, each with a red ✗. An example ghost sits in the second outline: `type color = Red | Green | Blue` (*illustration*).

### S2-6 · Two pointers never overlap
**VO:** The pointer type is a mutable type in Why M L, so it follows Why M L's aliasing rules. In particular, two pointers passed to the same function are assumed not to point to the same memory. The proof relies on that. Take a function that writes one through p, two through q, and returns star p. Its proof can conclude the result is one. Call the C with the same pointer twice, and it returns two. Nothing in C stops you.

*Animation, slide S2-6 · Two pointers never overlap*
- **The device: two telephone extensions on one line.** Code card (*illustration*, written for the video):
  ```c
  int32_t f(int32_t * p, int32_t * q) {
    *p = 1;
    *q = 2;
    return *p;
  }
  ```
- Two handsets on two desks, labelled `p` and `q`, each wired to its own phone line and its own little memory cell. On "writes one through p" the `p` cell shows `1`; on "two through q" the `q` cell shows `2`; on "returns star p" the `p` handset reads back `1`, with a green ✓ chip: *what the proof assumes*.
- On "Call the C with the same pointer twice", the two cords are rerouted to a single wall jack, one cell. `*p = 1` writes it; `*q = 2` overwrites it; the `p` handset reads back `2`, with no chip: *f(&a, &a) returns 2*.
- Caption: *ptr is a mutable type: two pointer arguments are assumed not to alias*.

### S2-7 · Control flow, and two hints
**VO:** Control flow: sequences, conditionals, while loops and for loops are all supported, and so are break, continue and return. Pattern matching is not, and neither is raising or catching an exception. Two attributes help here. Extraction likely and unlikely mark a condition as probably true or probably false, and in C they become builtin expect. And extraction inline, on a function, copies its body into every call site, which suits a thin wrapper whose only job is to give another function a slightly different specification.

*Animation, slide S2-7 · Control flow, and two hints*
- **The device: a water park of slides.** A water park seen from above (*illustration*), each slide a control construct: a straight chute *sequence*; a chute that splits in two at a valve *if … then … else*; a lazy river that carries riders round and back to the top *while* and *for*; side pools where riders can leave early, marked *break*, *continue*, *return*. Each gets a green ✓ as it is named.
- On "Pattern matching is not", two slides at the edge of the park are drawn dry and closed, each with a red ✗: *match* and *raise / try … with*.
- On "likely and unlikely", at the split chute one branch is drawn wide with most of the riders, the other narrow with a few; the condition carries `[@extraction:likely]` and, in C, `__builtin_expect` (*schematic: the exact output is not shown in the source*).
- On "extraction inline", a short feeder chute labelled `wrapper [@extraction:inline]` is absorbed into the main slide where it joins: at each call site, the wrapper's body is drawn in place.

---

## S3. Java: modules become classes (~3.7 min)

### S3-1 · The Java driver
**VO:** Java has its own driver, and it only does modular extraction: each module, if it isn't empty, becomes a class with the same name, in its own file. So dash dash modular is mandatory, with dash o naming an existing directory. Imported modules aren't translated unless you add dash dash recursive, and since a module's class needs information from its dependencies, you should always add it. All the Java driver's attributes start with java colon.

*Animation, slide S3-1 · The Java driver*
- **The device: a root ball.** A young tree labelled `Directory` stands in a pot (*illustration*). On "only does modular extraction" it is lifted out, and its roots come with it in a root ball: two roots run to smaller plants, `Employee` and `EmployeeAlreadyExistsException`, and further down to library bulbs `mach.java.lang.String`, `mach.java.util.Map`.
- On "each module … becomes a class", each plant drops into its own pot labelled with a file: `Directory.java`, `Employee.java`, `EmployeeAlreadyExistsException.java`, in a tray labelled `-o .` (*an existing directory*).
- On "unless you add dash dash recursive", the plant is first lifted with the root ball cut away (only `Directory.java` is potted, and its label goes amber), then lifted again whole. The command card (copied from the source):
  ```
  $ why3 extract -L . -D java -o . --recursive --modular directory.Employee
  ```
- Caption: *Java attributes: `[@java:…]`*.

### S3-2 · The Employee module
**VO:** The running example is a company directory. First, an employee: name, room, phone and service. Integer and string come from modules that mimic Java's own types. Service is an algebraic type, but only of the plain kind: constructors with no arguments, just a list of names. That's the only algebraic type the Java driver accepts, and it becomes an enum. Create employee builds a record, and it's marked java colon constructor. Only marked functions may build records.

*Animation, slide S3-2 · The Employee module*
- **The device: a business card.** Code card (copied from the source):
  ```
  module Employee
    use mach.java.lang.Integer
    use mach.java.lang.String
    type service_id = HUMAN_RES | TECHNICAL | BUSINESS
    type t = {
      name: string;
      room: integer;
      phone : string;
      service : service_id;
    }
    let create_employee [@java:constructor] (name : string) (room : integer) (phone : string)
                                            (service : service_id) = { … }
  end
  ```
- Right (*illustration*): a blank business card whose four lines fill as they are named: *name*, *room*, *phone*, *service*. On "service is an algebraic type", three card stocks fan out beside it in three colours, `HUMAN_RES`, `TECHNICAL`, `BUSINESS`; one is chosen, and the card takes its colour. On "constructors with no arguments", a fourth stock with a fold-out flap, `CONTRACTOR of string` (*illustration*), is refused with a red ✗: *no arguments allowed*.
- On "marked java colon constructor", `[@java:constructor]` lights amber and a card press prints the filled card.

### S3-3 · What Employee.java holds
**VO:** In the generated class, service id becomes an inner enum, Service Id, because names are turned into camel case. The record's fields become final instance variables, since they're immutable in Why M L; a mutable field would give a variable that isn't final. The driver takes the first type definition it meets as the class's own type. An abstract type works too, for a class with no data, like an exception, or for an interface. And a module of plain functions needs no type at all: its functions become static methods. Cloning modules can surprise you here, because a clone can add types before yours.

*Animation, slide S3-3 · What Employee.java holds*
- **The device: a flannel cloth polishing names. `flannel`, the video's only one.** The two-column card. Right (copied from the source, in two strips):
  ```java
  /* This file has been extracted from module Employee. */
  public class Employee {
    public enum ServiceId
    {
       HUMAN_RES,
       TECHNICAL,
       BUSINESS
    }
    public final String name;
    public final int room;
    public final String phone;
    public final ServiceId service;
  ```
- On "camel case", a flannel polishing cloth (the `flannel` texture) rubs across `service_id`; the underscore buffs away and the letters shine into `ServiceId`. `create_employee` gets the same rub in passing (it will lose its name entirely in the next slide's constructor).
- On "final instance variables", the four field lines' `final` lights; a small inset shows `mutable phone : string` → `public String phone;` without `final` (*illustration*).
- On "the first type definition", a pointer runs down the WhyML module and stops at the first `type`: *this is the class's type*. Three small cards line up below: *record → instance variables*, *abstract type → no data (an exception) or an interface*, *no type → static methods*, and a fourth, amber: *careful with clones: they may add types first*.

### S3-4 · Always generated: equals, hashCode, constructors
**VO:** So that objects work inside Java containers, the driver always generates equals and hash code, field by field. They're final, so subclasses can't redefine them, and they can't be called from Why M L. Create employee becomes a constructor, and its name is lost in the translation. That's useful: you can mark several functions as constructors, with different signatures.

*Animation, slide S3-4 · Always generated: equals, hashCode, constructors*
- **The device: a waffle iron.** A cast-iron waffle iron whose plates are engraved with two patterns, `equals` and `hashCode`. Each time it closes on batter labelled `Employee`, the waffle comes out with both patterns pressed in (*illustration*): on "always generates", three waffles in a row, all with both patterns. On "They're final", the iron's hinge locks: the patterns are part of the plate, not changeable.
- A strip of the generated code (copied from the source, compressed):
  ```java
  public final boolean equals(Object obj) { … }      // field by field
  public final int hashCode() {
    int hashValue = 1;
    hashValue = 31 * hashValue + (this.name == null ? 0 : this.name.hashCode());
    hashValue = 31 * hashValue + this.room;
    hashValue = 31 * hashValue + (this.phone == null ? 0 : this.phone.hashCode());
    hashValue = 31 * hashValue + this.service.hashCode();
    return hashValue;
  }
  public Employee(String name, int room, String phone, ServiceId service) { … }
  ```
- On "its name is lost", the label `create_employee` floats off the batter bowl and dissolves, leaving `public Employee(…)`. On "several functions as constructors", two more bowls are poured, `Employee(String name)` and `Employee(String name, int room)` (*illustration*), each coming out as an `Employee` waffle.

### S3-5 · The Directory: one private field
**VO:** The directory holds a map from names to employees, using a map module that partly mimics Java's own. It's a record with a single field, and that matters: before extraction, a record with one field is normally replaced by the field's type itself. The attribute extraction preserve single field keeps the record. The field is marked java visibility private. In Java, you get a class with one private final map, a constructor that makes a fresh hash map, and add employee.

*Animation, slide S3-5 · The Directory: one private field*
- **The device: a pistachio shell.** Left (copied from the source, in two strips):
  ```
  module Directory
    use int.Int
    use mach.java.lang.String
    use mach.java.lang.Integer
    use mach.java.util.Map
    use Employee
    type t [@extraction:preserve_single_field]= {
      employees [@java:visibility:private] : Map.map string Employee.t
    }
    let create_directory [@java:constructor] () : t = {
      employees = Map.empty()
    }
  ```
- Right (*illustration*): a pistachio, its shell labelled `type t = { … }` and its kernel `employees : Map.map …`. On "normally replaced by the field's type", a hand cracks the shell and throws it away, leaving the bare kernel: `type t = { a : int }` → `type t = int`. Rewind. On "keeps the record", `[@extraction:preserve_single_field]` lights amber and the shell closes around the kernel and stays.
- On "java visibility private", the shell turns opaque. Then the Java strip (copied from the source):
  ```java
  public class Directory {
    private final Map<String,Employee> employees;
    public Directory() {
      this.employees = new HashMap<> ();
    }
  ```

### S3-6 · More attributes
**VO:** A few more attributes shape the class. Java class kind makes it abstract, an interface, or a plain class. Java implements lists interfaces, printed as they are and checked only by the Java compiler. Java package puts the class in a package, and its file in the matching folder under the output directory. And visibility: everything is public by default. A module's visibility passes to its functions and types, and a type's to its fields, unless one sets its own. The driver doesn't check these: mark a whole module private, and you get a private top-level class, which Java rejects.

*Animation, slide S3-6 · More attributes*
- **The device: a champagne tower.** A card fans out four attribute names first (shown in full, spoken in part): `[@java:class_kind:abstract | interface | class]`, `[@java:implements:Comparable, Cloneable]` (*illustration*, "printed as-is, unchecked"), `[@java:package:some.package]` with a folder path `-o out` → `out/some/package/Directory.java`, and `[@java:exception:…]` (*explained shortly*).
- On "visibility", a champagne tower of glasses (*illustration*): one glass at the top labelled *module*, two below labelled *functions* and *types*, and below the *types* glass, three labelled *fields*. Champagne poured at the top, tinted `package`, fills every glass down the tower. On "unless one sets its own", one field glass already holds its own tint, `private`, and the pour runs past it without changing its colour.
- On "mark a whole module private", the top glass is filled `private`, the whole class line on a code strip reads `private class Directory` with a red ✗ chip from a small `javac` badge: *top-level classes cannot be private*.

---

## S4. The contract that vanished (~2.5 min)

### S4-1 · Where did the precondition go?
**VO:** Here's add employee in Why M L. It requires that the name isn't in the directory yet, and ensures afterwards it is, with the right details. Now look at the Java. The requires and ensures are gone, and so is any check. That's expected: extraction drops all ghost code, and contracts with it. Inside Why M L, every caller was proved to respect the precondition. A Java caller wasn't. Nothing stops it.

*Animation, slide S4-1 · Where did the precondition go?*
- **The device: a contract on paper. `paper`, the video's only one.** The two-column card. Left (copied from the source):
  ```
  let add_employee (self : t) (name : string) (phone : string) (room : integer)
                              (service : service_id) : unit
    requires { not Map.containsKey self.employees name }
    ensures { Map.containsKey self.employees name }
    ensures { let m = Map.get self.employees name in
               m.name = name && m.phone = phone && m.room = room  && m.service = service }
  =
    Map.put self.employees name (Employee.create_employee name room phone service)
  ```
  Right (copied from the source):
  ```java
  public void addEmployee(String name, String phone, int room,
                          Employee.ServiceId service) {
    this.employees.put (name, new Employee(name, room, phone, service));
  }
  ```
- On "requires … ensures", the WhyML contract lines lift off the card onto a sheet with the `paper` texture: a printed agreement, with a signature line at the bottom. On "every caller was proved", small WhyML callers sign it, each with a green ✓.
- On "Now look at the Java", the paper stays on the WhyML side. On "A Java caller wasn't", a Java caller (*illustration*: `dir.addEmployee("Ada", …)`) walks past the sheet without signing; the signature line beside it stays blank.
- A small note under the Java: *phone and room swap places in the call: `addEmployee(name, phone, room, …)` builds `new Employee(name, room, phone, …)`, as the source writes them*.

### S4-2 · Pause: twice the same name
**VO:** A Java program calls add employee with the name Ada and room twelve, then again with the name Ada and room forty. What does the directory hold afterwards? Your turn. <gap 4>

*Animation, slide S4-2 · Pause*
- **The device: a wine rack.** A wine rack with labelled slots (*illustration*); one slot is labelled `"Ada"`. Two bottles wait above it: `Ada · room 12` and `Ada · room 40`, numbered *1st call*, *2nd call*. A caption: *how many entries? which room?*
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S4-3 · Answer, and an exception class
**VO:** One entry: Ada, in room forty. The map's put replaced the first entry, silently. In Why M L, that second call could never have been proved. The fix is to make the precondition a check. First, a class for the exception. The module is marked java exception colon RuntimeException, and the suffix is printed after extends, as is. The module must also declare a Why M L exception, here E, and like any class it can hold fields, here a message.

*Animation, slide S4-3 · Answer, and an exception class*
- **The device: a coat of arms.** First the wine rack resolves: the first bottle goes into the `"Ada"` slot; the second slides in and the first is pushed out the back and vanishes. The slot reads *Ada · room 40*, and *1 entry*.
- The rack fades. Left (copied from the source):
  ```
  module EmployeeAlreadyExistsException [@java:exception:RuntimeException]
    use mach.java.lang.String
    type t [@extraction:preserve_single_field] = { msg : string }
    exception E t
    let constructor[@java:constructor](name : string) : t = {
      msg = (String.format_1 "Employee '%s' already exists" name)
    }
    let getMessage(self : t) : string = self.msg
  end
  ```
- Right (*illustration*): a heraldic shield is drawn. On "printed after extends, as is", the upper quarter takes the arms of a parent shield labelled `RuntimeException`, copied in exactly, and the code strip types:
  ```java
  public class EmployeeAlreadyExistsException extends RuntimeException {
    public final String msg;
    public EmployeeAlreadyExistsException(String name) {
      this.msg = String.format("Employee '%s' already exists", name);
    }
    public String getMessage() { return this.msg; }
  }
  ```
- On "declare a Why M L exception", `exception E t` lights and the shield gains its own charge in the lower quarter, *E*; on "a message", a scroll beneath it reads `msg`.

### S4-4 · From raises to throws
**VO:** Now add employee loses its requires and gains a raises clause: if the exception is raised, the name was already in the directory before the call. The body checks first, and raises if so. This time the check is code, so it survives extraction. In Java, the method declares throws, and tests contains key before it puts. Because the class extends RuntimeException, Java doesn't force callers to catch it, but none of them can add a duplicate any more.

*Animation, slide S4-4 · From raises to throws*
- **The device: a goalkeeper.** The two-column card. Left (copied from the source):
  ```
  use EmployeeAlreadyExistsException
  let add_employee (self : t) (name : string) (phone : string) (room : integer)
                              (service : service_id) : unit
    ensures { Map.containsKey self.employees name }
    ensures { let m = Map.get self.employees name in
               m.name = name && m.phone = phone && m.room = room  && m.service = service }
    raises { EmployeeAlreadyExistsException.E _ -> Map.containsKey (old self.employees) name }
  =
    if Map.containsKey self.employees name then
      raise (EmployeeAlreadyExistsException.E (constructor name));
    Map.put self.employees name (Employee.create_employee name room phone service)
  ```
  Right (copied from the source):
  ```java
  public void addEmployee(String name, String phone, int room,
                          Employee.ServiceId service) throws EmployeeAlreadyExistsException {
    if (this.employees.containsKey (name)) {
      throw new EmployeeAlreadyExistsException(name);
    }
    this.employees.put (name, new Employee(name, room, phone, service));
  }
  ```
- Below (*illustration*): a goal mouth labelled `employees`, a goalkeeper in front labelled `containsKey`. On "raises if so", the replayed second ball, `Ada · room 40`, flies at the goal; the keeper catches it and throws it back out, the ball now labelled `EmployeeAlreadyExistsException: Employee 'Ada' already exists`. The net still holds one ball, `Ada · room 12`.
- On "This time the check is code", the `if Map.containsKey … raise` lines on the left and the `if … throw` lines on the right light together, threaded by a solid line, not a dotted one.

### S4-5 · Libraries that follow Java
**VO:** To make this work, Why3 ships library modules shaped like Java's. The lang library has bounded integers, Short, Integer and Long, strings for formatting, and an array module to use in place of Java arrays, plus some standard exceptions. The util library has containers, like the map used here. Their specifications try to follow Java's own rules, down to the odd ones: a collection's size can't go above the largest int, even if it holds more elements.

*Animation, slide S4-5 · Libraries that follow Java*
- **The device: a rain gauge.** Two shelves of jars (*illustration*), labelled `mach.java.lang` (`Short`, `Integer`, `Long`, `String` *formatting only*, `Array` *instead of Java arrays*, *standard exceptions*) and `mach.java.util` (`Map`, … *containers*). Each jar lights as it is named.
- On "a collection's size", a rain gauge stands beside the shelves, its scale reading `size()`, its top mark `Integer.MAX_VALUE` (2 147 483 647). Rain keeps falling into it; the water rises to the top mark and stops, overflowing down the side, while a counter beside it labelled *elements* keeps climbing past the mark. Quoted beneath, as the source quotes it: *"If this collection contains more than Integer.MAX_VALUE elements, returns Integer.MAX_VALUE."*

---

## S5. Close (~0.5 min)

### S5-1 · What crossed
**VO:** So: extraction writes your proved code in C or Java, and the proof stays home. In C, that means a modelled pointer, a modest subset of the language, and two promises the caller must keep: the block is long enough, and two pointers never overlap. In Java, it means modules as classes, attributes to shape them, and a choice for every precondition: trust the caller, or make it a check the code itself performs.

*Animation, slide S5-1 · What crossed*
- **The device: the lost-wax casting, called back.** The C and Java casts from S0-1 stand on the board. On "the proof stays home", the wax drips from S0-1 collect in a dish behind them, labelled *the proof*.
- On "two promises the caller must keep", two small tags hang from the C cast: *valid a n* and *no aliasing*.
- On "make it a check", one wax drip, *requires*, is picked out of the dish and re-cast in metal as a small bar on the Java casting labelled `if … throw`, the only part of the contract that crossed, because it became code.
- The title *Down to C and Java* returns at the top; the goal-status chip sits on the dish, green.

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part14/video/src`:
  - `script.mjs` (TITLE *Down to C and Java*, SLUG `why3-guide-part14`, 6 chapters), with the narration in `script/p1.mjs` (chapters 0–2) and `script/p2.mjs` (chapters 3–5);
  - `model.ts`: the computed values on screen, asserted at load (the belt's holders, the pointer's cells, the two pause answers, the four `locate_max` calls, both swaps, the aliasing results, both directories). All three `check/part14-*.py` scripts were re-run and pass;
  - `scenes/_code.ts` (the listings), `scenes/_shared.tsx` (code cards with known line positions, the castings, the wax), `a.tsx` (S0001-S0107), `b.tsx` (S0201-S0207), `c.tsx` (S0301-S0306), `d.tsx` (S0401-S0501), `index.ts` and `thumb.tsx` (the two castings with the wax left behind).
  - `tools/meta.mjs` has the spoken-to-written caption forms, checked by printing them; `meta.mjs` itself was not run.
  - Storyboard page: `part14/storyboard/index.html`, with its stills in `part14/storyboard/stills/`.
- **Size.** 28 scenes, 220 stills (one per cue plus each scene's end). Narration is estimated at 15:11 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **15:38** (from the text at 13.5 characters a second, no audio). The production frame's 14.3 min left out the tool's punctuation pauses and the bumpers.
- **Narration changes:**
  - S1-2: "The bracket function at the top" is now "The bracket function", since the line stands in its own card there.
  - S1-7 opens with what was tested ("Tried on hundreds of arrays, this C gives the right answer every time: the first largest, when there's a tie") instead of "does exactly what the proof says": the proof doesn't promise the first largest.
  - S3-3: "As a rule of thumb, the driver takes the first type definition it meets, enumerations aside, as the class's own type." The source calls it a rule of thumb. "Enumerations aside" is inferred from its own example, where `service_id` comes before `type t` and still becomes an inner enum. Worth a second look before voicing.
  - The rest is the outline's text with cue marks.
- **Deviations from the animation blocks:**
  - S0-1, S5-1: the mould is drawn as a cutaway, so the metal can be seen replacing the wax. The castings carry a few shortened code lines as *illustration*.
  - S0-2: the windows are panes beside each depth mark, so their labels are readable; the bell carries the WhyML card.
  - S1-3: `set_ofs` sails in a boat marked `v`. The fleet of four then fills the berths between.
  - S1-6: the WhyML is two cards (contract, body), because together they run to 12 lines plus a title. The overflow number line shows the last three values before 2147483647.
  - S1-7: the fourth call appears only on its phrase, and the sticky note sits beside the C call.
  - S2-2: no hands; small value cards fly from the caller's box to the fresh one.
  - S2-5: the opened watches show the answer on their dials. The two removed frames leave more vivid wallpaper, ringed by the `outline` effect.
  - S2-6: after the cords are re-routed, the three lines run again on the one cell before *2* is read back.
  - S2-7: *early exits* labels the three side pools together. The wrapper is a gold feeder that becomes a gold stretch of the *sequence* slide.
  - S3-1: the command is on screen from the start, and its options light as they are named. The tree stands for the whole directory program, while the source's command names only `directory.Employee`; a note on the card says so.
  - S3-2: the module is split into two cards (10 and 3 lines).
  - S3-3: the cloth polishes only `service_id`; `create_employee` loses its name in S3-4.
  - S3-4: the two extra constructors are bowls of batter beside the code, not extra waffles.
  - S4-1: the contract on the sheet is paraphrased in plain words; the exact clauses stay on the card.
  - S4-4: the goal stands upright beside the two listings, not below them, where there is no room. The solid thread between the check in both languages is drawn on "tests contains key", when the Java check is named.
  - The shared `Code` card colours attributes teal, not amber as under *Notation*; the attribute being spoken about is ringed in amber.
- **Effects.** All six used once, with the outline's meaning and no swaps: `gridlines` S1-2, `levels` S1-6, `halftone` S2-1, `outline` S2-5, `flannel` S3-3, `paper` S4-1. Notes: `levels` lowers the white point over a panel drawn almost black, so the number line is really there before it shows. `outline` fills the inside of transparent shapes, so the two holes are opaque patches of unfaded wallpaper. The text on the paper sheet is drawn over the textured layer, to stay sharp.
- **`series.tsx`.** No bug worked around.

---

**Video (2026-12-17).** `out/why3-guide-part14.mp4`, 13:59, 1920×1080 at 30 fps, 6 chapters, 28 scenes. It was voiced by Clyde on eleven_v4 (about 11,274 characters). The storyboard was rebuilt at the voiced timing (220 stills). The three countdowns are silent, and only the ring moves during them. The transcript check found 'RuntimeException' garbled and one sentence on S4-1 misheard, so S4-1, S4-3 and S4-4 were re-voiced with 'Runtime Exception' and a reworded line. The waffle iron on S3-4 opens less far, clear of the title. The Java listings are from the source and have not been compiled here. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | `extract` produces code in languages other than OCaml by choosing a driver | 116 | S0-1, S1-5 | V+S |
| 2 | locate_max: returns the position of the maximum of an array of size n | 116 | S1-1 | V+S |
| 3 | The listing's imports: `int.Int`, `map.Map as Map`, `mach.c.C`, `mach.int.Int32`, `mach.int.Int64` | 116 | S1-1 | S |
| 4 | The specification-only bracket function `([])`: `Map.get a.data.Array.elts (a.offset + i)` | 116 | S1-1, S1-2 | V+S |
| 5 | Contract: `0 < n`, `valid a n`, `0 <= result < n`, every element ≤ `a[result]` | 116 | S1-1 | V+S |
| 6 | Body and loop invariants (`0 <= idx < n`; all `a[i] <= a[idx]` for `i < j`) | 116 | S1-3 | S (+V summary in S1-1) |
| 7 | The array is a `ptr int64`, modelling C's `int64_t *` | 116 | S1-1, S1-2 | V+S |
| 8 | `ptr 'a` has fields `data` (an `array 'a`, the block as allocated by malloc) and `offset` (the pointer's position in it; need not be the start) | 116 | S1-2 | V+S |
| 9 | `get_ofs a j` is C `a[j]`; `set_ofs a j v` is `a[j] = v`; `get a` / `set a v` are `*a` (`a[0]`) | 116 | S1-3 | V+S |
| 10 | Well-defined access needs the block allocated, not freed, and large enough for the offset | 116 | S1-3 | V+S |
| 11 | `valid a n`: the block extends at least until `a.offset + n` | 117 | S1-3, S1-4, S1-5 | V+S |
| 12 | Command `why3 extract -D c locate_max.mlw` | 117 | S1-5 | V+S |
| 13 | The generated C: `int64_t *`, `int32_t`, `a[j]`, the `o = n - 1` / `if (1 <= o)` / `break` loop | 117 | S1-6 | V+S |
| 14 | Contracts do not appear in the generated code | 117 (implicit), 122 | S1-6, S4-1 | V+S |
| 15 | Not all WhyML code can be extracted to C (source: "Not any") | 117 | S1-5 | V |
| 16 | mach.int integers of 16, 32, 64 bits → C types of matching size and sign (`int32_t`, `uint64_t`) | 117 | S2-1 | V+S |
| 17 | Mathematical `int` not supported | 117 | S2-1 | V+S |
| 18 | `bool` → C `int`; `bool.Bool` bitwise operators supported | 117 | S2-1 | V+S |
| 19 | Characters and strings partly supported via `mach.c.String` | 117 | S2-1 | V+S |
| 20 | Floating-point types not yet supported | 117 | S2-1 | V+S |
| 21 | Records without mutable fields → C structs, passed and returned by value; swap example | 117–118 | S2-2 | V+S |
| 22 | Records with mutable fields → pointers to structs, passed by reference; swap example | 118 | S2-3 | V+S |
| 23 | WhyML arrays not supported; pointers via `ptr` from `mach.c.C` | 118 | S2-5 | V+S |
| 24 | Algebraic datatypes not supported, even enumerations | 118 | S2-5 | V+S |
| 25 | `ptr` is a mutable type under WhyML's aliasing rules; two pointer arguments are implicitly not aliased | 118 | S2-6 | V+S |
| 26 | Sequences, conditionals, while and for loops supported | 118 | S2-7 | V+S |
| 27 | Pattern matching not supported | 118 | S2-7 | V+S |
| 28 | Raising and catching exceptions not supported | 118 | S2-7 | V+S |
| 29 | break, continue, return supported | 118 | S2-7 | V+S |
| 30 | `[@extraction:inline]`: body inlined at every call site; useful for trivial wrappers giving a different specification | 177 | S2-7 | V+S |
| 31 | `[@extraction:likely]` / `[@extraction:unlikely]` on a Boolean expression; C uses `__builtin_expect` | 177 | S2-7 | V+S |
| 32 | The Java driver does not support flat extraction: `--modular` mandatory | 119 | S3-1 | V+S |
| 33 | Each non-empty module M → a class named M | 119 | S3-1 | V+S |
| 34 | Imported modules not translated without `--recursive`; it should be used systematically | 119 | S3-1 | V+S |
| 35 | `--modular` needs `-o` with an existing directory; `-L` to find the file when naming a module | 64, 120 | S3-1 | V+S |
| 36 | Java attributes are prefixed `@java:` | 119 | S3-1 | V+S |
| 37 | New standard-library modules come with the driver | 119, 124 | S4-5 | V+S |
| 38 | The running example: a company directory of employees (name, service, phone, office) | 119 | S3-2 | V+S |
| 39 | `integer` and `string` types mimic Java's, from modules shipped with the driver | 119 | S3-2 | V+S |
| 40 | Algebraic types → inner Enum classes, only with argument-free constructors; enums are the only form allowed | 119, 120 | S3-2, S3-3 | V+S |
| 41 | `create_employee [@java:constructor]` (prose says "create_member"); redundant with `{ … }` record syntax; only marked functions may build records | 119 | S3-2 | V+S |
| 42 | The extract command line for `directory.Employee` | 120 | S3-1 | S |
| 43 | Identifiers translated to camel case | 120 | S3-3 | V+S |
| 44 | Fields → `final` instance variables; mutable fields → non-final | 120 | S3-3 | V+S |
| 45 | The first type definition is the class's type; usually a record whose fields become instance variables | 120 | S3-3 | V+S |
| 46 | Abstract types for data-less classes (e.g. exceptions) or interfaces (`java:class_kind:`) | 120 | S3-3, S3-6 | V+S |
| 47 | Module cloning can be hard to use, because new types may be added | 120 | S3-3 | V+S |
| 48 | No type needed for a collection of static methods | 120 | S3-3 | V+S |
| 49 | `equals` and `hashCode` always generated, for use with Java containers; `final`; not available from WhyML | 120–121 | S3-4 | V+S |
| 50 | The equals/hashCode code for Employee | 120–121 | S3-4 | S (hashCode in full, equals compressed) |
| 51 | `java:constructor` functions → constructors; the function's name is lost, so several constructors with different signatures are possible | 121 | S3-4 | V+S |
| 52 | Directory: a `Map` from `mach.java.util.Map`, partly mimicking the JDK's | 121 | S3-5 | V+S |
| 53 | `[@extraction:preserve_single_field]`: single-field records are otherwise rewritten to the field's type (`type t = { a : int }` → `type t = int`) | 121, 178 | S3-5 | V+S |
| 54 | `[@java:visibility:private]` on `employees` to prevent direct access | 121 | S3-5 | V+S |
| 55 | `create_directory [@java:constructor]` → `Directory()` creating a `HashMap` | 121–122 | S3-5 | V+S |
| 56 | add_employee's contract (requires not present; ensures present with given data) | 121–122 | S4-1 | V+S |
| 57 | The extracted `addEmployee` has no contract and no check | 122 | S4-1 | V+S |
| 58 | extract removes all ghost code; WhyML callers are guaranteed the precondition; non-extracted client code is not | 122 | S4-1, S4-2, S4-3 | V+S |
| 59 | The fix: raise an exception when the precondition fails | 122 | S4-3, S4-4 | V+S |
| 60 | An exception module: `[@java:exception:exn-class]`, suffix printed as-is after `extends`; must define a WhyML exception (`E`) | 122–123, 178 | S4-3 | V+S |
| 61 | Exceptions may declare instance variables (`msg`); `String.format_1` → `String.format` | 122–123 | S4-3 | V+S |
| 62 | The generated exception class | 123 | S4-3 | S |
| 63 | Revised contract: precondition removed, exceptional postcondition `raises { E _ -> Map.containsKey (old self.employees) name }`; check before inserting | 123 | S4-4 | V+S |
| 64 | Java: `throws EmployeeAlreadyExistsException` in the signature, and the translated `containsKey` test | 123 | S4-4 | V+S |
| 65 | `mach.java.lang`: Short, Integer, Long, String (formatting only), `Array` in place of Java arrays, standard exceptions | 124 | S4-5 | V+S |
| 66 | `mach.java.util`: containers such as Map, specified to follow Java semantics; `Collection.size()` caps at `Integer.MAX_VALUE` | 124 | S4-5 | V+S |
| 67 | `java:class_kind:` abstract / interface / class | 178 | S3-6 | V+S |
| 68 | `java:constructor` marks functions that yield constructors | 178 | S3-2, S3-4 | V+S |
| 69 | `java:implements:` comma list of interfaces, printed as-is, unchecked (left to the Java compiler) | 178 | S3-6 | V+S |
| 70 | `java:package:` → `package` statement and a `some/package/` directory under `-o` | 178 | S3-6 | V+S |
| 71 | `java:visibility:public / package / private`; default public; not checked by the driver | 178–179 | S3-6 | V+S |
| 72 | `private` on a module gives a private top-level class, which Java does not allow | 179 | S3-6 | V+S |
| 73 | Functions and types inherit the module's visibility; instance variables inherit their type's; each may override | 179 | S3-6 | V+S |
| 74 | extract targets: a file, a module `f.M` (with `-L`), a symbol `f.M.s` | 63–64 | S1-5, S3-1 | S (file and module forms only) |
| 75 | `--flat` default (single file; stdout without `-o`); `--recursive` valid with both | 64 | S3-1 | V (partial) — *dropped in part: the flat mode and the symbol target are OCaml-side detail, not needed for C or Java* |
| 76 | Custom drivers and OCaml-specific extraction at the top of p. 116 | 116 | — | *dropped: belongs to OCaml extraction, outside this part's topic* |
| 77 | The rest of p. 177–180 attributes (induction, infer, inline:trivial, model_trace, rewrite, vc:*, …) and the end of the forward-propagation strategy on p. 177 | 177–180 | — | *dropped: outside this part's topic (not extraction or Java)* |

77 rows; 3 dropped in whole or in part (rows 75–77), all because they are outside this part's topic of C and Java extraction, not because they are unimportant. Nothing on pp. 116–124 that bears on C or Java is dropped.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. All pass.

| Script | What it checks | Result |
|---|---|---|
| `check/part14-c.py` | The source's generated C, compiled exactly as printed with clang `-fsanitize=address,undefined -fno-sanitize-recover=all` and run. **locate_max** agrees with a Python reference (first index of the maximum) and meets both postconditions on 409 arrays: n = 1, all ties, a tie for the maximum, negatives, `INT64_MIN`/`INT64_MAX`, and random blocks read through a pointer at a random offset (the ptr model's offset). The S1-7 example (block `100 0 2 8 1 50`, offset 2, n 3) gives 1. Sanitizers stay silent whenever `offset + n ≤ block length`; n one past the block, and offset + n past it, both give an ASan heap-buffer-overflow (S1-7). The generated loop shape runs to `j == INT32_MAX` under UBSan without overflow, while a naive `j <= o` loop triggers UBSan's signed-overflow report (S1-6). **Both swaps**: by value returns the swapped copy and leaves the argument as it was; by pointer swaps in place; 205 pairs including `INT32_MIN`/`INT32_MAX` (pause S2-4). The **by-pointer listing as printed** fails to compile for want of `<stdint.h>`; with it, all three listings compile with `-std=c99 -Wall -Wextra -pedantic -Werror`. The **aliasing illustration** `f(p, q)` returns 1 for distinct pointers and 2 for `f(&a, &a)` (S2-6). | 1249 checks pass |
| `check/part14-ptr.py` | The ptr model in Python: `data` shared between pointers, `offset`, `a[i] = data[offset + i]`, `get_ofs`/`set_ofs`/`get`/`set`, `valid a n` ⇔ `0 ≤ offset ∧ offset + n ≤ length`. locate_max written against the model, with both loop invariants asserted at every iteration and at exit and both postconditions at the end, on 3000 random valid (block, offset, n); every `get_ofs` index lies in `[0, n)`. Without `valid a n` (offset 3, n 3, block 5) the first access off the block is cell 5; without `0 < n`, n = 0 returns 0, breaking `0 ≤ result < n`. Two pointers into one block see each other's writes. **Pause S1-4: offset 5 in a block of 8 → `valid a n` for n = 0…3; with `0 < n`: 1, 2, 3.** | 12009 checks pass |
| `check/part14-java.py` | **The Java listings were not compiled: this machine has no Java runtime** (`/usr/bin/javac` is the macOS stub: "Unable to locate a Java Runtime"), and nothing was installed. The script compiles them automatically when a JDK is present. Instead, a Python model of the generated `Directory` (both versions) and `Employee`: **pause S4-2: version 1 keeps one entry, Ada in room 40** (put replaces, nothing complains); version 2 raises with message `Employee 'Ada' already exists` and leaves the map unchanged; over 500 random add sequences, every raise happens exactly when the name was already a key (the `raises` clause) and every normal return satisfies both `ensures`, despite the phone/room argument order differing between `addEmployee` and the constructor; the generated `hashCode` is the usual 31-based hash, equal employees hash equally. | 2309 checks pass |

Not checkable without Why3 or a JDK: that Why3 1.9.0 emits exactly these listings, the exact C for `extraction:likely` (shown as *schematic*), and that the Java listings compile. The listings are copied from the source.

---

## Appendix C: Source notes and corrections

- **create_member versus create_employee (p. 119).** The prose says "We define a function create_member"; the code defines `create_employee`. The video uses `create_employee`.
- **A broken sentence (p. 122).** "The reader should have noticed that the contract of add_employee." has lost its verb: it means the contract has disappeared from the Java. The video says so (S4-1).
- **An abrupt end (p. 124).** The Java library subsection stops on the quoted `Collection.size()` Javadoc with no conclusion. The video states the point the quote is there to make: the specifications follow Java's semantics, odd rules included (S4-5).
- **The mutable swap's C omits `#include <stdint.h>` (p. 118)**, unlike the other two listings; as printed it does not compile (`check/part14-c.py`). The video shows the include and says it was added.
- **"Not any WhyML code can be extracted to C" (p. 117)** means "not all". The video says "not every".
- **`java:constructor` (p. 178)** is cut off: "This attribute is used to mark functions". The video completes it from p. 119: functions that yield Java constructors.
- **`--modular` (p. 64)** says the directory is "populated with the resulting OCaml files", though the option serves every target, and the Java driver requires it. The video says "files".
- **Broken cross-references (pp. 119, 121):** "see section extraction:preserve_single_field" and "see Extension of Why3 Standard Library" are link texts that lost their targets. Not shown.
- **"Floating-point types are not yet supported" (p. 117)** is stated for 1.9.0; the video says "not supported yet", which is what the source claims at that version.
- **The generated loop is safer than a naive one (p. 117), unexplained in the source.** `o = n - 1`, `if (1 <= o)`, `for (j = 1; ; ++j) … if (j == o) break;` never increments `j` past `o`, so it is correct even for `n = INT32_MAX`, where `j <= o` would need `j = INT32_MAX + 1` (signed overflow, undefined in C). Checked under UBSan; explained in S1-6. `n - 1` itself is safe only because `0 < n`.
- **Argument order (pp. 119, 122).** `add_employee` takes `name phone room service`, the constructor `name room phone service`; the generated call reorders correctly. Not a slip, but a trap for a reader; noted on screen in S4-1.
- **`throws` on an unchecked exception (p. 123).** The class extends `RuntimeException`, so Java does not require callers to handle it; the `throws` clause documents it. Added from standard Java, said in S4-4.
- **hashCode (p. 121)** null-checks `name` and `phone` but not `service`; a `null` service would throw. An observation only; not shown.
- **Typos not shown:** "kinda redundant", "types … that mimics", "that correspond to", "requires that no entry already exists the same employee's name" (missing "with"), "Let fix this issue", "accroding", "JDKL's", "coma-separated", "This three attributes", "theses interfaces", "Instance variables actually inherits".

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped across the 185 `OUTLINE.md` files under `products/` (including Parts 1–11 of this series):

- **A sieve** (Part 2 and nine other outlines) for what crosses and what stays: replaced by a lost-wax casting (S0-1, S5-1).
- **A signpost** and **a compass rose** (Parts 3, 5, 6, 10 and many others) for the two destinations: replaced by a diving bell (S0-2). Its lit openings are windows, not portholes (Part 12 of this series uses a porthole).
- **A summit flag** (Part 8) and **a high-jump bar** (*Patch by Patch*) for the running maximum: replaced by a title belt (S1-1).
- **A tape measure** (Parts 7–9) and **stepping stones** (Parts 3, 9, 10) for `valid a n`: replaced by a pontoon (S1-3).
- **Parking bays** (Part 7) and **theatre seats** (Part 9) for the offset pause: replaced by a harmonica (S1-4).
- **A turret** (*Nothing but Functions*) for choosing a driver: replaced by a microscope nosepiece (S1-5).
- **Lockers** (*Pause and Build* Part 2) and **fortune cookies** (*The Receiver Decides*) for the swap pause: replaced by pocket watches (S2-4).
- **A display case** (Part 7) and **a shadow board** (*Pause and Encode*, *Model-Checked Rust*) for unsupported features: replaced by outlines on faded wallpaper (S2-5).
- **A doorbell** (*Never Twice*), **a remote control** (*Purpose-Built*), **marionettes** (*Fewer Dimensions*) and **a two-way switch** (*Purpose-Built* Part 9) for aliasing: replaced by two telephone extensions on one line (S2-6).
- **A shape sorter** (Parts 7, 8), **cookie cutters** (*Close Enough*), **road signs** (Part 6), **repeat signs on a stave** (*A Number to Guess*) and **a trail map of branches** (*Model-Checked Rust* Part 2, *Read, Spec, Step*) for control flow: replaced by a water park of slides (S2-7).
- **A grabber** (*Typed and Sewn*) for passing by reference: replaced by a glovebox (S2-3).
- **A felt board** (rejected in Part 6) for the class layout: `flannel` is used instead as a polishing cloth (S3-3).
- **A minting press** (*Verified Rust*) and **rivets / welding** (Part 8, Part 5) for always-generated final methods: replaced by a waffle iron (S3-4).
- **Nesting dolls** (Parts 7, 10 and many others) for the single-field record: replaced by a pistachio shell (S3-5).
- **A fountain** (*Proofs That Last*, *Built for the Unknown*) for visibility inheritance: replaced by a champagne tower (S3-6).
- **Pigeonholes** (Part 2 and others) and **place cards** (*Proofs That Last*) for the duplicate-name pause: replaced by a wine rack (S4-2).
- **A staff badge on a lanyard** (Part 12 of this series) for the Employee record: replaced by a business card (S3-2).
- **A label maker** (Part 9, *Purpose-Built*) for the exception class: replaced by a coat of arms (S4-3).
- **A turnstile** (Part 2 and many others) for the check that refuses a duplicate: replaced by a goalkeeper (S4-4).
- **A measuring jug** (*Everything Evaluates*) and **a kitchen scale** (*Chip to Grip*) for the capped `size()`: replaced by a rain gauge (S4-5).
- **A photocopier** (Part 4) for passing by value: not used; S2-2 uses a shoebox.
- **A train of cars** and **a coat check** (*Pause and Build*), **the conveyor, plates and VERIFIED stamp** (series rule), **stamps** of any kind: not used.
- **Kept clear of the parallel parts' topics:** no compiler or build-pipeline imagery (OCaml extraction and drivers), no execution traces or counterexample tables (counterexamples), no translation dictionaries (other input languages), no proof-assistant editors (interactive provers), no API diagrams (library use).
