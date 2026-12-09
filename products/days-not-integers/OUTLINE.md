# Days Are Not Integers
### Types in imperative languages: how data is represented, laid out in memory, and checked
*An explainer for Chapter 4, "Types: Data Representation", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 101–146 (PDF pp. 121–166). The source is a scan in `material/PL-con-con.pdf`. The figures, layouts and code were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the earlier ones on this source. Every type and layout is explained on screen; no Pascal or C is assumed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 4.7", "Figure 4.14" or "Example 4.5". Section tags like *[§4.7]* are production notes only.
- **Forward references are dropped.** The source points ahead to procedures and storage ("Chapter 5"), objects and classes ("Chapters 6 and 7"), templates ("Section 6.5"), functional languages and ML ("Chapter 8", "Section 8.6"), and a second kind of dangling pointer ("page 186"). The video says none of it.
- **It is honest about dates.** "C++ and ANSI C now strictly check the use of pointers" and "unions … have been eclipsed by objects" are claims from 1996. The video either puts them in the past or leaves them out.
- **Corrections are made silently on screen and listed in Appendix A.** Four places in the source are wrong or misattributed: a string table, `ord(Sun)`, the order of `boolean`, and a set operator.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S4.4, S6.2 and S7.4), each with the 4-second countdown ring.
- **One animation per slide, and no device twice.** Each section ends with a list of its slides; each slide has one animation idea, and no idea is used on two slides. The rules for that list:
  - Each animation shows the idea the narration is on: where the bits are, what they mean, what a rule accepts or rejects. None is decoration.
  - Every layout, address, bit pattern, list and string table on screen is computed, so the cells, offsets and arrows are exact. Values made up for a demonstration are labelled *for example*.
  - The exceptions to "no device twice" are the recurring elements below, and two callbacks:
    - S10-2 returns to the May 6 card from S0-1;
    - S7-5 reuses S2-3's index-entry record, now behind a pointer.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it.
  - Seven heavier effects appear once each, tied to a meaning, and none was used in the earlier videos on this source:
    - `pixelate`: a day becoming bits (S0-2);
    - `lensBlur`: what value-centred languages hide (S1-1);
    - `duotone`: types as colours painted on values (S1-3);
    - `cornerPin`: a matrix folding flat into memory (S4-5);
    - `whiteNoise`: real bits misread as an integer (S5-4);
    - `turbulentDisplace`: a freed cell coming apart (S7-4);
    - `irisWipe`: a type system that rejects everything (S9-4).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).
  - Anything drawn that is not in the source is labelled on screen as an illustration. Appendix A.11 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~24 min (11 sections, 38 beats). The cuts in Appendix D bring it to about 21. |
| **Assumed audience** | Someone who has used arrays, structs or records, and pointers or references in some language, without thinking about how they sit in memory or what a type checker actually checks. No Pascal, C or compiler background is needed. |
| **Thesis** | A program never holds the things it is about, only **representations** of them. A day becomes an integer, a word becomes a row of characters, an index entry becomes a record. **Types** classify those representations and serve three purposes: they say what a value represents, they lay it out in memory, and they let a compiler check that operations are applied properly. Imperative languages build types up from machine-sized **basic types** with a few constructors: arrays (by position, computed at run time), records (by name, fixed at compile time), variant records, sets (as bits) and pointers (indirect, for efficiency and for structures that grow). Each one has a **layout** that is known before the program runs. The design choices around them shape a language's character. Pascal confines pointers for safety, and C lets them roam for flexibility. A **type system** turns all of this into rules that can reject bad programs before they run: strongly or weakly, statically or dynamically, by structure or by name. |
| **One-line answer** | Types say what a bundle of bits represents, how it is laid out, and which operations make sense on it, and a type checker uses that to catch mistakes before the program runs. |

**Terminology (say each once, when it first appears):**
- **Data object / representation:** something meaningful to the application / how its values are organized in the program.
- **Basic type:** a type whose values fit machine locations (integer, real, char, boolean). **First-class:** usable freely: named, computed, assigned, passed.
- **Constructed (structured) type:** built from simpler types: array, record, set, pointer. **Type expression:** a description of how a representation is built, e.g. `array [0..99] of char`.
- **Enumeration:** a finite, ordered list of names, such as `(Mon, Tue, …, Sun)`. **Subrange:** a restriction of an integer or enumeration type, such as `0..99`.
- **Short-circuit evaluation:** the second operand of `and`/`or` is evaluated only if needed.
- **Coercion:** an automatic conversion from one type to another.
- **Layout vs allocation:** where elements sit relative to each other / reserving actual machine addresses.
- **Row-major / column-major:** the last / first subscript varies fastest in memory.
- **Record field (selector):** a named component, accessed as `E.f`. **Variant record:** a record whose later part has several possible shapes, selected by a **tag field**. **Union:** a variant record with no common part.
- **Pointer:** a value giving indirect access to an object of a known type. **Dereference:** follow the pointer (`p↑` in Pascal, `*p` in C). **Heap:** the area where `new` allocates.
- **Dangling pointer:** points to storage that has been freed or reused. **Garbage / memory leak:** storage still allocated but no longer reachable.
- **Binding:** associating a property with a name. **Static (early) / dynamic (late):** before / during the run.
- **Type system:** rules that assign a type to each expression, rejecting the rest. **Overloading:** one symbol, several meanings. **Polymorphism:** a type with a type parameter, such as a stack of anything.
- **Structural / name equivalence:** two types are the same if they are built the same way / if they have the same name.
- **Type error:** an operation applied to a value of the wrong type. **Type safe:** runs without type errors. **Strong / weak type system:** accepts only safe programs / lets some unsafe ones through.

### Notation on screen
- **Pascal** code uses its own syntax: bold keywords, `:=`, `↑` for pointers, `[a..b]` for subranges. **C** fragments are shown in mono exactly as the source gives them (with the fixes in Appendix A).
- **Memory** is drawn as a horizontal strip of cells with addresses underneath. Every layout in the video uses this one strip, so arrays, records, variants, sets and pointers can be compared directly.
- **Never more than ~4 lines of text** on screen besides a code panel or a memory strip. Lists build one item at a time.

### Visual language
- **Canvas:** the same as the earlier videos on this source: a dark background and rounded cards. Figtree for prose; JetBrains Mono, with ligatures off, for code and bits.
- **The type colours, which are the video's colour scheme.** S1-3 says types are like colours painted on values, so the video does exactly that, and every value keeps its colour wherever it appears:
  - **integer:** blue;
  - **char:** green;
  - **real:** orange;
  - **boolean:** violet;
  - **set bits:** teal;
  - **pointers:** gold arrows, drawn from one-word gold boxes;
  - **raw, uninterpreted bits:** grey;
  - **red:** an error, a rejection, or a pointer that dangles.
- **Code panels** show Pascal and C exactly as given, with the corrections in Appendix A.1–A.4 and execution bars where code runs.
- **Never more than ~4 lines of text** on screen besides a code panel or the memory strip. Lists build one item at a time.

### Recurring elements
1. **The memory strip.** One horizontal row of cells with addresses under it, along the lower third of the frame. Every layout in the video is drawn on it: basic values by width, array elements, record fields, the variant part, set bits, pointer words, the heap, and both string pools. The strip is the common ground for comparing them.
2. **The May 6 card.** A calendar page reading *May 6*, tied by a thin line to the integer 126 on a day tape. It opens the video (S0-1), turns into bits (S0-2), and closes it (S10-2).
3. **Pointer arrows.** Gold arcs from a one-word gold box to their target. They re-aim with a spring when assigned, and turn red when their target is freed. Every pointer in S2, S7, S8 and S9 uses them.

### Running examples (all from the source)
- **Days as integers:** January 1 is 1 and May 6 is 126, or 127 in a leap year. `tomorrow(d)` is `n + 1`, but multiplying two days means nothing. (126 and 127 checked for 2001 and 2000.)
- **Index entries:** "Backus, John 11", "Babbage, Charles 23". An entry is a record of a term (an array of 100 characters plus a length) and a page number. Then pointers to entries: swapping two pointers vs copying the whole entry.
- **The string "Mariner"** in an array with a length field.
- **A lexical analyzer** mapping characters to tokens with `array [char] of token`. Then the same choice written with a set: `if ch in ['+','-','*','/','(',')',';']`.
- **The expression-tree node:** leaf, unary or binary, as a variant record with a tag.
- **A linked list built at its front:** with `new(p); p↑.info := i; p↑.next := front; front := p`, starting from empty and inserting 1, 2, 3, then 4.
- **Two string tables:**
  - Pascal (from the TeX source): one character pool, with start positions as integer indices. The strings are TeX, troff and Word.
  - C (from Yacc): the same pool idea with pointers and an end-of-string mark. The strings are CPL, BCPL, C and C++.
- **The original Fortran type rule:** names starting I–N are integers; a decimal point makes a real; `X + I` is rejected.

### Pause beats (4 s countdown ring each)
1. **S4.4, Find the element.** `A : array [5..9] of integer`, 4 bytes each, starting at address 100. Where does `A[7]` start? *(108: 7·4 + (100 − 5·4) = 28 + 80.)*
2. **S6.2, Count the sets.** How many different values can a variable of type `set of [1..3]` hold? And what bits encode `[1, 3]`? *(8, every subset including the empty one; `101`.)*
3. **S7.4, What's left?** Two pointers p and q each point to their own cell. Then `p := q; dispose(p)`. Which cell is garbage, and which pointers dangle? *(p's original cell is garbage, a memory leak; both p and q dangle.)*

---

## S0. Cold open (~1.0 min) *[§4.1 Example 4.1; Ch. 4 epigraph (Zuse)]*

**S0.1: May the sixth**
- A parking lot counts the cars that enter each day. In the program, a day is an integer: January 1 is 1, January 31 is 31, February 1 is 32, and May 6 is 126.
- Tomorrow is easy: add one. But multiplying two days makes no sense, though multiplying two integers does.
- And is May 6 really 126? In a leap year it is 127. The representation is not the thing.

**S0.2: Bits, with levels**
- A 1945 design for a programming language built every data structure out of bit strings, organized in levels, so that any part of any structure could be named. *(On screen: "Konrad Zuse, on the Plankalkül".)*
- That is the idea in one line: everything is bits, and **types** say what the bits mean, how they are laid out, and what may be done with them.

**Slides and animation**
- **S0-1 · May the sixth.**
  - A day tape, 1 to 366, runs along the bottom. The month blocks drop onto it in order, January to May, and a *May 6* calendar card rides down to cell **126**.
  - *Tomorrow* is a one-cell hop to 127, which flips the card to May 7.
  - Then two lines side by side: `126 × 127 = 16002` computes, but *May 6 × May 7* gets a red ✗, because it means nothing.
  - Last, a leap-year toggle adds a February 29 tile. Everything after it shifts one cell, and May 6 now sits on **127**.
- **S0-2 · Bits, with levels.**
  - The May 6 card `pixelate`s (its only use) through coarser and coarser blocks until only a row of bits is left: `1111110`, which is 126.
  - Brackets stack above the bits in levels: *bits*, then *integer 126*, then *day of the year*, then *May 6*. Zuse's line sits beside them.

## S1. Why types (~1.6 min) *[§4 opening; §4.1 "Values and Their Types", "Type Expressions"]*

**S1.1: Data in imperative languages**
- Data structures in imperative languages have parts you can assign to, one value at a time.
- Their size and layout are usually fixed before the program runs. Structures that grow and shrink are built from fixed-size cells and pointers.
- Storage is usually allocated and freed explicitly. Languages built around values rather than storage hide all of this. Here we look at the representation directly.

**S1.2: Basic and constructed**
- **Basic types** (integers, characters, reals, booleans) fit in machine locations. They are first-class: they can be named, computed, assigned and passed, and their operations are built in.
- **Constructed types** are built from simpler ones and laid out in sequences of locations: arrays, records, sets and pointers.
- A **type expression** describes how a representation is built: `array [0..99] of char`.

**S1.3: Colours on values**
- Think of types as colours painted on values: integers blue, characters green. A colour means nothing by itself, but a colour scheme can be put to work.
- Types are used to:
  - represent the objects of the application;
  - lay out values in the machine;
  - check that operators are applied properly.

**Slides and animation**
- **S1-1 · Data in imperative languages.**
  - Three small demonstrations sit side by side:
    - a record whose cells are overwritten one at a time (*assignable parts*);
    - a ruler that snaps onto a structure before a *run* button is pressed (*fixed layout*);
    - *allocate* and *free* buttons that add and remove a cell (*explicit storage*).
  - A frosted pane slides over all three, under `lensBlur` (its only use), labelled *value-centred languages hide this*. Then it lifts: *here, we look underneath*.
- **S1-2 · Basic and constructed.**
  - Four basic chips each snap into a slot on the memory strip that fits its width: char, a byte; integer, a word; real, two words; boolean.
  - An integer chip then passes through four gates, which light in turn: *named*, *computed*, *assigned*, *passed*. That is first-class.
  - Four constructors appear as small presses that stamp chips into bigger shapes: array, record, set, pointer. The type expression `array [0..99] of char` assembles itself from its parts.
- **S1-3 · Colours on values.**
  - A grid of grey cells of raw bits. As *colours painted on values* is said, a `duotone` pass (its only use) paints them by type: integers blue, characters green, reals orange. These become the video's colours from here on.
  - The three uses land on the painted grid as three stamps: *represent*, *lay out*, *check*.

## S2. Building blocks and their layout (~2.0 min) *[§4.1 "Types in this Chapter", Fig. 4.1, "Static Layout Decisions", Fig. 4.2, "A Preview…", Example 4.2, Fig. 4.3]*

**S2.1: A small grammar of types**
- In Pascal:
  - a simple type is a name, an enumeration or a subrange;
  - a type is a simple type, an array, a record, a set, or a pointer `↑name`.
- The rules compose freely: arrays of arrays, pointers to records holding arrays, and so on.

**S2.2: One memory strip**
- **Basic values** take a fixed amount of space: a character might take a byte, an integer a word.
- **Array elements** sit in consecutive locations, all the same size.
- **Record fields** sit side by side, each with its own type and size.
- **A pointer** fits in one word, whatever it points to.
- **A set** is one bit per possible element: `set of [1..5]` holding 2, 3 and 5 is `01101`.

**S2.3: An index entry**
- Index entries pair a term with a page number:
  - "Backus, John 11";
  - "Babbage, Charles 23";
  - "Backus, John 25".
- A general-purpose language knows nothing of entries, so we build one from types:
  ```
  type entryrep = record
         term : termrep;
         page : integer
       end;
       termrep  = record
         spell  : array [0..99] of char;
         length : integer
       end
  ```
- A term is held as characters in elements 1 to `length`, as in "Mariner".

**Slides and animation**
- **S2-1 · A small grammar of types.**
  - The type rules sit on the left. On the right, one type is built by applying them, each new layer wrapping the last like an onion: `char`, then `array [0..99] of char`, then a record holding it, then a pointer to that record.
  - Each layer lights the rule that made it.
- **S2-2 · One memory strip.** *(The strip, recurring element 1, is introduced.)* Five layouts drop onto it one after another:
  - basic values, by width;
  - an array of three equal cells, bracketed `A[0] A[1] A[2]`;
  - a record of three fields of different widths;
  - a pointer, one gold word whose arrow jumps far along the strip;
  - a set as five bits `01101`, numbered 1 to 5, with 2, 3 and 5 lit.
- **S2-3 · An index entry.**
  - Three index slips appear. The slip *Backus, John 11* comes apart, and its pieces fly into nested boxes:
    - the term goes into `termrep`, an array of 100 cells plus a `length` field;
    - the number 11 goes into `page`;
    - both sit inside `entryrep`.
  - *Mariner* types into cells 1 to 7, and `length` reads 7.

## S3. Basic types (~2.8 min) *[§4.2: "Enumerations", "Integers and Reals", operators, "Short-Circuit Evaluation", "Subranges", "Layout of Basic Types", "Programming Style: Characters and Type Conversion", Fig. 4.4]*

**S3.1: Enumerations**
- `type day = (Mon, Tue, Wed, Thu, Fri, Sat, Sun)` makes seven named constants, in order: `Mon < Tue < … < Sun`. A name may belong to only one enumeration, so `Fri` always means a day.
- `boolean` is the enumeration `(false, true)`, and `char` is an enumeration fixed by the machine's character set. ASCII has 128 characters.
- Three operations work on any enumeration, and on integers too:
  - `ord(x)` gives the position, counting from 0, so `ord(Mon)` is 0 and `ord(Sun)` is 6;
  - `succ(x)` gives the next name;
  - `pred(x)` gives the previous name.
- `tomorrow(x)`: `if x = Sun then Mon else succ(x)`.

**S3.2: Integers, reals and operators**
- Integers and reals are whatever the machine provides; integers run from −MaxInt to MaxInt.
- Pascal's operator levels, lowest to highest:
  - comparisons and `in`;
  - `+ − or`;
  - `* / div mod and`;
  - `not`.
- So `5 div 3 = 1` and `5 mod 3 = 2`. Because `and` binds tighter than a comparison, `(i >= 0) and (x <> A[i])` needs its parentheses.
- C's `&&` and `||` are **short-circuit**: in `while (i >= 0 && x != A[i])`, `A[i]` is examined only when `i >= 0` is true. That keeps the index inside the array.

**S3.3: Subranges and layout**
- `0..99` keeps the integers 0 through 99. Subranges are of integers or enumerations, never reals, and they are typically used for array bounds.
- Basic types use the machine's own representation where possible: a character in a byte, an integer in a word, a real in two words. Knowing a range helps an implementation choose.

**S3.4: Characters are integers in C**
- A **coercion** is an automatic type conversion. C coerces characters to integers.
- A classic C program copies its input to its output:
  ```
  int c;
  c = getchar();
  while (c != EOF) {
    putchar(c);
    c = getchar();
  }
  ```
  Its only variable is declared an *integer*, not a character. Why? `getchar` must be able to return every character and one more value, `EOF`, which no character equals.
- Pascal converts explicitly: `ord(c)` gives a character's code, and `chr(i)` gives the character with code i.

**Slides and animation**
- **S3-1 · Enumerations.**
  - Seven day tiles slide onto a rail numbered 0 to 6.
  - `succ` is a hop one step right and `pred` one step left. `tomorrow(Sun)` hops off the end of the rail and loops back to Mon along a curved track.
  - Below, `boolean` is a two-tile rail, false at 0 and true at 1. `char` is a long rail, 0 to 127, that zooms out to show its whole length.
- **S3-2 · Integers, reals and operators.**
  - Pascal's operators are sorted onto the four floors of a small tower.
  - `i >= 0 and x <> A[i]` typed without parentheses gets bracket arcs showing how it would really group: `and` grabs `0` and `x` first. It flashes red. With the parentheses added, the arcs settle on the intended grouping.
  - Then C's short circuit as a toll gate. With `i = -1` (labelled *for example*), the gate after `i >= 0 &&` closes. `A[i]` fades to grey with the tag *never evaluated*, and the index never leaves the array.
- **S3-3 · Subranges and layout.**
  - A bracket clamps onto an integer number line from 0 to 99.
  - On a real number line, the same bracket tries to clamp and bounces off: *no subranges of reals*.
  - Width bars then line up against the memory strip: a byte, a word, two words.
- **S3-4 · Characters are integers in C.**
  - The copy program runs on a short input.
  - The source's diagram sits beside it: the set of characters inside the larger set of integers, with `EOF` as a dot outside the characters. As each character comes in, it shows as its code, `'h'` as 104 and `'i'` as 105, and lands inside the inner set. Then `EOF` lands outside it.
  - The answer to *why int?*: a char-shaped box can't hold the EOF dot, which bounces off it; an int box can.
  - `ord` and `chr` swap a character for its code and back.

## S4. Arrays: sequences of elements (~3.2 min) *[§4.3: "Array Types", Example 4.3, "Do Array Types Include Array Bounds?", "Array Layout", (4.1)–(4.4), Fig. 4.5, "Array Bounds and Storage Allocation", "Separating Layout from Allocation", "Static and Dynamic Array Bounds", "Array Values and Initialization"]*

**S4.1: Indexed by anything quick**
- The defining property: `A[i]` can be reached quickly for any i at run time. The index is often an integer, but it need not be:
  - `array [1996..2000] of real`;
  - `array [(Mon, Tue, Wed, Thu, Fri)] of integer`;
  - `array [char] of token`.
- A lexical analyzer reads `(512-487)*2;` and maps each operator character straight to its token through `tok[ch]`.

**S4.2: Should the bounds be part of the type?**
- Pascal originally said yes, so an array of 10 integers and an array of 100 had different types. One sort procedure couldn't take both.
- The fix is to pass the bounds as parameters (parameterized types).

**S4.3: Where is A[i]?**
- **Layout** fixes where elements sit relative to each other. **Allocation** reserves actual addresses. They can happen at different times.
- For `A : array [low..high] of T`, with each element w bytes wide and `A[low]` at `base`, element i starts at `i·w + (base − low·w)`.
- The bracket is a constant c, computed once. At run time only `i·w + c` remains: the same few instructions for any i. That is random access.
- In C, arrays start at 0, so this is just `i·w + base`.

**S4.4: Find the element** — *pause beat 1*
- **Pause:** `A : array [5..9] of integer`, 4 bytes each, starting at 100. Where does `A[7]` start?
- **Answer:** c = 100 − 5·4 = 80, so `A[7]` = 7·4 + 80 = **108**, the third element.

**S4.5: Arrays of arrays**
- `M : array [1..3] of array [1..2] of integer` is a 3 × 2 matrix.
- **Row-major** layout puts each row together: `M[1,1] M[1,2] M[2,1] M[2,2] M[3,1] M[3,2]`. The last subscript varies fastest.
- **Column-major** layout puts each column together: `M[1,1] M[2,1] M[3,1] M[1,2] …`.
- The address is still a run-time part plus a constant: `i₁·w₁ + i₂·w₂ + d`.

**S4.6: When are the bounds known?**
- There are three possibilities:
  - **at compile time**: Pascal's constant bounds, C's constant expressions;
  - **on procedure entry**: Algol 60 allowed `array [(if c < 0 then 2 else 1) .. 20]`;
  - **at any moment**: C++'s `new char[size]`.
- In C, `static char buffer[128]` is laid out and allocated once and keeps its contents between calls, while `char temp[128]` gets fresh storage on every call. Pascal has no static arrays.
- Whole array values are rare in imperative languages. One example is C's initializer, `int coin[] = { 1, 5, 10, 25, 50, 100 };`, which makes six elements, `coin[0]` to `coin[5]`.

**Slides and animation**
- **S4-1 · Indexed by anything quick.**
  - Three arrays appear with their index labels: years 1996 to 2000, the weekdays, and characters.
  - The lexer then reads `(512-487)*2;`. Each operator character drops through a `tok[ch]` chute and comes out as a token chip: lparen, minus, rparen, times, semi. Digits gather into number chips instead.
- **S4-2 · Should the bounds be part of the type?**
  - A sort procedure is drawn as a socket shaped for an array of exactly 10. The 10-array plugs in. The 100-array is too long and bounces, red.
  - The socket then turns adjustable, *bounds as parameters*, and both arrays fit.
- **S4-3 · Where is A[i]?**
  - On the memory strip, the array begins at `base`. A ghost cell appears to its left where element 0 *would* be, at `base − low·w`: the constant c, computed once.
  - For each i, a ruler measures `i·w` out from that ghost origin and lands on `A[i]`. The ruler's length changes with i, but the work it takes does not: *random access*.
- **S4-4 · Find the element.** *(pause beat 1)*
  - During the countdown: five unlabelled cells from 100 to 120, with `low = 5` and `w = 4`.
  - For the answer, the ghost origin drops in at **80**, the ruler stretches 7·4 = 28, and it lands on **108**, the third cell, which lights.
- **S4-5 · Arrays of arrays.**
  - A 3 × 2 grid of `M[i,j]` tiles stands upright. A `cornerPin` (its only use) tips it back and flattens it onto the memory strip, one row after another: *row-major*.
  - A second pass lifts the tiles and lays them down column by column instead, numbering each order 1 to 6 as it goes.
- **S4-6 · When are the bounds known?**
  - Three markers on a time arrow (*compile time*, *procedure entry*, *any moment*). Over each, an array bar shows how fixed its size is: padlocked, set on entry, or stretchy.
  - Then two calls of `produce()`, counted 1 and 2. `buffer` keeps the "abc" written in call 1 (labelled *for example*), while `temp` is wiped clean at the start of call 2.
  - Last, six coins (1, 5, 10, 25, 50, 100) pour into `coin[0..5]`.

## S5. Records, variants and their holes (~2.6 min) *[§4.4; §4.5: Example 4.4, Figs. 4.7–4.8, "Variant Records Compromise Type Safety", Example 4.5]*

**S5.1: Named fields**
- `type complex = record re, im : real end`. A record type is a template; storage comes only when a variable is declared: `var x, y, z : complex`.
- Fields are reached by name: `z.re := x.re + y.re`. Pascal also allows whole-record assignment, `x := y`, field by field. Reordering the fields doesn't change the meaning.

**S5.2: Arrays vs records**
- Two rows of comparison:
  - **components:** an array's are all the same type; a record's may differ;
  - **selection:** an array's is computed at run time, as `A[i]`; a record's is a name fixed at compile time, as `E.f`.
- Both layouts are fixed at compile time. The difference is *when the element is chosen*.

**S5.3: Variant records**
- Some objects share only some properties. Nodes of an expression tree are all nodes, but a constant has no children, `not` has one and `and` has two.
- A **variant record** has a common fixed part, a **tag field** k, and a variant part whose shape depends on k:
  ```
  type kind = (leaf, unary, binary);
       node = record
         c1 : T1;  c2 : T2;
         case k : kind of
           leaf   : ( );
           unary  : ( child : T3 );
           binary : ( lchild, rchild : T4 )
       end
  ```
- The variant part takes as much space as its largest variant.

**S5.4: The hole**
- Compilers rarely check that the tag matches the fields in use, and the tag is optional:
  ```
  type t = record case kind of
             1 : (i : integer);
             2 : (r : real)
           end;
  var x : t
  ```
- Then `x.r := 1.0; writeln(x.i)` is accepted. On one machine it printed **16512**: the bits of a real, read as an integer.
- Variant records are where a type system can be quietly fooled.

**Slides and animation**
- **S5-1 · Named fields.**
  - The `complex` record type is a dashed stencil. `var x, y, z` stamps three solid records from it.
  - `z.re := x.re + y.re` slides `1.5` and `2.0` (labelled *for example*) into `z.re` as `3.5`. Then `x := y` copies both fields of y into x at once.
  - Finally the stencil's two fields swap places. Every `.re` lookup follows its field to the new spot: *the meaning doesn't change*.
- **S5-2 · Arrays vs records.**
  - The left half is an array with a spinning dial for i, choosing a cell only at run time. The right half is a record with a fixed nameplate `.f` bolted to one field.
  - Beneath them, the two strips: equal cells for the array, mixed widths for the record. The two-row table fills in.
- **S5-3 · Variant records.**
  - A small expression tree (labelled *for example*) has a leaf, a unary node and a binary node. Each node lifts out and becomes a record.
  - The three records share the fixed part `c1 c2` and the tag `k`. As k changes between leaf, unary and binary, the variant part reshapes: no fields, one child, then two.
  - A dotted outline around the variant part stays the size of the largest variant the whole time.
- **S5-4 · The hole.**
  - The untagged record t has one shared area. `x.r := 1.0` writes orange real bits into it.
  - `writeln(x.i)` reads the same cells as an integer. A `whiteNoise` burst (its only use) crackles over the bits as they are misread, and resolves into **16512**, tagged *one machine's output*.

## S6. Sets (~1.6 min) *[§4.6: "Set Values", "Set Types", "Implementation of Sets", "Operations on Sets", Example 4.6]*

**S6.1: Sets as bits**
- Set values in Pascal: `[ ]`, `['0'..'9']`, `['a'..'z', 'A'..'Z']`, `[Mon..Sun]`.
- `set of S` really means "subset of S". Each possible element gets one bit, so set operations become bit operations:
  - union `+` is bitwise or;
  - intersection `*` is bitwise and;
  - difference `−` is "and not".
  - Membership is `x in A`; comparisons test subset and superset.
- The catch: a set must fit in a word or a few, so implementations limit how many elements a set may have.

**S6.2: Count the sets** — *pause beat 2*
- **Pause:** how many values can a `set of [1..3]` hold? What bits encode `[1, 3]`?
- **Answer:** 8, every subset: `[ ]`, `[1]`, `[2]`, `[3]`, `[1,2]`, `[1,3]`, `[2,3]`, `[1,2,3]`. And `[1, 3]` is `101`.

**S6.3: A case becomes a membership test**
- The lexical analyzer's long case labels, `'+', '-', '*', '/', '(', ')', ';'` and `'0', … ,'9'`, become two tests:
  - `if ch in ['+','-','*','/','(',')',';'] then …`;
  - `else if ch in ['0'..'9'] then …`.

**Slides and animation**
- **S6-1 · Sets as bits.**
  - Five bit switches stand for `set of [1..5]`.
  - Two sets light their switches in two rows, and the operations run column by column:
    - union lights a bit if either row has it;
    - intersection lights it only if both do;
    - difference keeps the first row's bit unless the second row has it.
  - `x in A` is a probe that touches a single switch.
  - A row of bits too long for its word box overflows and is turned away: *implementations limit set size*.
- **S6-2 · Count the sets.** *(pause beat 2)*
  - During the countdown, three switches labelled 1, 2 and 3, all off.
  - For the answer, the switches count in binary from `000` to `111`. Each subset's name ticks onto a list as it appears, until the list holds all 8. Then `101` lights up: `[1, 3]`.
- **S6-3 · A case becomes a membership test.**
  - The long case labels, as individual cards, fall into two set bags: `['+','-','*','/','(',')',';']` and `['0'..'9']`.
  - A `*` is dropped in. It sinks into the first bag, which lights, and `tok['*']` comes out.

## S7. Pointers (~3.2 min) *[§4.7: opening, "Pointer Types", "Operations on Pointers", "Data Structures that Grow and Shrink", Figs. 4.9–4.11, Example 4.7, "Dangling Pointers and Memory Leaks", "Design of Pointer Operations in Pascal", "Pointers as Proxies", Figs. 4.12–4.13, "Operations on Entries"]*

**S7.1: Why point?**
- **Efficiency:** move a small pointer instead of a large structure. **Dynamic data:** structures that grow and shrink are built from records and pointers.
- The **static layout principle**: the size and layout of every type is known before the program runs. So growth comes from adding fixed-size cells and linking them.
- Pascal's operations, where `p : ↑T`:
  - `new(p)` allocates a T on the heap;
  - `p↑` is the object p points to;
  - assignment and `=` / `≠` work between pointers of the same type;
  - `nil` points nowhere;
  - `dispose(p)` frees the object.
- A pointer is one word, whatever it points to, so `type link = ↑cell` can be declared before `cell` exists.

**S7.2: A list that grows at the front**
- `type cell = record info : integer; next : link end`.
- Each insertion runs four statements: `new(p); p↑.info := i; p↑.next := front; front := p`. Starting from `front = nil` and inserting 1, 2, 3 gives `3 → 2 → 1`, and inserting 4 gives `4 → 3 → 2 → 1`.
- The links, not the positions in memory, make the list: the cells can sit anywhere.

**S7.3: Dangling and leaking**
- A **dangling pointer** points to storage that has been freed or put to another use. Following it gives unpredictable results.
- **Garbage** is storage that is allocated but no longer reachable. A program that makes garbage has a **memory leak**.

**S7.4: What's left?** — *pause beat 3*
- **Pause:** p and q each point to their own cell. Run `p := q; dispose(p)`. Which cell is garbage? Which pointers dangle?
- **Answer:** `p := q` abandons p's cell: a leak. `dispose(p)` frees q's cell, which *both* pointed to, so **both p and q dangle**.
- Pascal's defence is to **confine pointers to the heap**. A pointer can never point into a variable, and only `new` creates heap objects, so only `dispose` can make a pointer dangle. An implementation that ignores `dispose` has no dangling pointers at all, only leaks, which waste memory but are safe. Pascal stresses safety; C stresses flexibility and trusts the programmer.

**S7.5: Pointers as proxies**
- With `type entry = ↑entryrep`, two variables e and f point to "Backus, John 11" and "Babbage, Charles 23".
- To swap them, swap the pointers: `temp := e; e := f; f := temp`. That is three word-sized moves.
- `e := f` makes e point where f points. `e↑ := f↑` copies the whole entry, 100 characters and more, element by element.
- Hide the pointer work behind procedures (`readentry`, `writeentry`, `equalentry`, `copyentry`), and the duplicate-removal loop that worked on integers now works on entries, unchanged in shape.

**Slides and animation**
- **S7-1 · Why point?**
  - A large record is dragged across the frame, slowly, its cells counted as they move. A single pointer arrow then swings to the same place in one motion: *move the pointer, not the data*.
  - The static layout principle is stamped on the memory strip. A heap region opens at its right end.
  - The pointer operations each act once on the strip:
    - `new` grows a cell in the heap, with an arrow to it;
    - `p↑` follows the arrow;
    - `nil` grounds the arrow;
    - `dispose` takes the cell away.
- **S7-2 · A list that grows at the front.**
  - The four statements run in a code panel, with an execution bar, four times (i = 1, 2, 3, 4).
  - Each new cell lands somewhere in the heap. The positions are deliberately scattered, not adjacent. Its `next` arrow aims at the old front, and the `front` arrow re-aims to the new cell.
  - The finished list reads `4 → 3 → 2 → 1` along the arrows while the cells stay scattered: *the links make the list*.
- **S7-3 · Dangling and leaking.**
  - Two definition cards, each with a small picture:
    - *dangling*: an arrow into a hatched, freed cell;
    - *garbage*: a cell with no arrows into it, floating loose.
- **S7-4 · What's left?** *(pause beat 3)*
  - During the countdown: p and q, each pointing to its own cell.
  - For the answer, `p := q` re-aims p's arrow onto q's cell. p's old cell, now with nothing pointing to it, drifts off, tagged *garbage: a leak*.
  - `dispose(p)` frees the shared cell, which comes apart under `turbulentDisplace` (its only use). Both arrows now point into empty, hatched space and turn red: *both dangle*.
  - Pascal's fence then rises between the heap and the variables. A pointer arrow that tries to reach into the variables bounces off.
- **S7-5 · Pointers as proxies.** *(Reuses S2-3's entry record.)*
  - e and f point to the two big entries. On *swap*, the two arrows cross over and a counter reads *3 moves*; the entries stay put.
  - Then `e↑ := f↑`. The entry's cells copy across one by one, and the counter races past 100.
  - The pointers then disappear behind four procedure blocks (`readentry`, `writeentry`, `equalentry`, `copyentry`). The duplicate-removal loop appears, written in terms of them.

## S8. Two string tables (~2.0 min) *[§4.8: Figs. 4.14–4.15, "Integers as Pointers", "Arrays and Pointers in C", the copy loop, "Discussion"]*

**S8.1: Pascal: integers as pointers**
- A typesetting program keeps its strings in one big character array, `pool`, and an array `start` giving where each string begins. With TeX, troff and Word, the pool is `TeXtroffWord` and `start` is `0, 3, 8, 12`.
- `pool[start[s]]` is the first character of string s, and its length is `start[s+1] − start[s]`: 3, 5 and 4.
- The cost: `start` holds plain integers, so no compiler can check that they are only ever used to index characters.
- *(On screen: "adapted from the TeX source, Knuth".)*

**S8.2: C: real pointers**
- A parser generator keeps its strings in a pool too, each ended by an end-of-string mark (EOS). Here `start[s]` is a *pointer* to the first character. The pool holds CPL, BCPL, C and C++.
- In C an array name is a pointer to element 0, and `A + i` points to `A[i]`. `*p` follows a pointer, and `&x` makes one: after `p = &x`, the line `*p = *p + 1` adds one to x.
- Copying a string into the pool:
  ```
  p = start[next];
  q = buffer;
  for (;;) {
    *p = *q;
    if (*p == EOS) break;
    p++;
    q++;
  }
  ```
- Pointer arithmetic, `p++`, is exactly what Pascal lacks, which is why its table stores integers. C's pointers are typed, so the compiler can catch some mistakes in using `start`.
- *(On screen: "adapted from Yacc, Johnson".)*

**Slides and animation**
- **S8-1 · Pascal: integers as pointers.**
  - The pool strip fills with `TeXtroffWord`, and the `start` array reads `0 3 8 12`. From each start entry, a *dashed* arrow (just a number) runs to its position in the pool.
  - The lengths appear as subtractions under the brackets: 3 − 0, 8 − 3, 12 − 8.
  - Then a stray integer, 5, labelled *illustration*, aims its dashed arrow into the middle of `troff`. Nothing stops it.
- **S8-2 · C: real pointers.**
  - The C pool lays out with `EOS` cells and the strings CPL, BCPL, C and C++. Solid gold pointer arrows run from `start`.
  - A short ruler shows `A + i` stepping along the array.
  - The copy loop then runs. Two fingers, p in the pool and q in the buffer, walk forward together, copying a character at each step, until `EOS` is copied and the loop breaks.

## S9. Types and error checking (~3.0 min) *[§4.9: "Variable Bindings", "Type Systems", Example 4.8, "The Basic Rule", "Overloading", "Coercion", "Polymorphism", Example 4.9, "Structural Equivalence", "Forms of Name Equivalence", Pascal/Modula-2 and C rules, "Circular Types", "Static and Dynamic Checking", Fig. 4.16]*

**S9.1: Types of variables and expressions**
- In Pascal and C a variable's type is fixed; only its value changes. In Lisp and Smalltalk a variable may hold any type at run time. In other words, Pascal binds types early (statically) and values late; Lisp binds both late.
- A **type system** gives every expression a type at compile time, and rejects any expression it cannot type.
- The original Fortran rules:
  - names beginning with I to N are integers and others are reals;
  - a number with a decimal point is real;
  - `+ − * /` need two operands of the same type.
  - So `I + J` is int, `X + Y` is real, and `X + I` is **rejected**.

**S9.2: One rule, three refinements**
- The basic rule: a function from A to B, applied to an element of A, gives an element of B.
- **Overloading:** `+` has two rules, int + int → int and real + real → real.
- **Coercion:** later languages accept `2 * 3.142` by quietly turning 2 into 2.0.
- **Polymorphism:** a stack that holds any type is defined once, with the type as a parameter. In Pascal and C only the built-in operations work this way.

**S9.3: When are two types the same?**
- `x, y : array [0..9] of integer` and, separately, `z : array [0..9] of integer`. In Pascal, x and y have the same type, but z does not. In C, all three do.
- **Structural equivalence:** the same if built the same way. **Name equivalence** comes in versions:
  - **pure:** the same only if the same name;
  - **transitive:** names can be declared equal to one another;
  - **type-expression:** identical expressions count as equal.
- Pascal left equivalence ambiguous. Its successor Modula-2 spelled out when types are compatible: the same name, a declared synonym, or subranges of a common type. C is structural except for structs, which are equal only by name. That rule also stops C from having to compare circular types.
- Circular types arise through pointers: `link = ↑cell`, and a cell contains a link. Following `p`, then `p↑`, then `p↑.next`, then `p↑.next↑` gives link, cell, link, cell, forever.

**S9.4: Static or dynamic, strong or weak**
- **Static checking** examines the text once, before the run. **Dynamic checking** adds code that checks during the run: slower, and an error can lurk in rarely run code for a long time. So implementations mostly check what they can statically. Array bounds, for instance, are rarely checked.
- A type system is **strong** if everything it accepts runs without type errors, and **weak** otherwise. Strong isn't everything: a system that rejects *every* program is strong, and useless.
- Three questions to ask of any language:
  - is the checking static or dynamic?
  - how many safe programs does it accept?
  - is it strong or weak?

**Slides and animation**
- **S9-1 · Types of variables and expressions.**
  - Two variable boxes. The Pascal box has a fixed, blue integer-shaped slot: it accepts 3 and then 4, but 3.14 bounces off. The Lisp box has no shape and takes anything.
  - The Fortran rules then paint names: `I` to `N` blue for integer, the rest orange for real.
  - Three expressions pass a type stamp: `I + J` gets *int*, `X + Y` gets *real*, and `X + I` gets a red **REJECTED**.
- **S9-2 · One rule, three refinements.**
  - A function machine with an A-shaped input and a B-shaped output.
  - **Overloading:** the `+` machine has two gears inside, int and real, and switches between them by the input's colour.
  - **Coercion:** a blue `2` rides the conveyor, is reshaped into an orange `2.0`, and enters the real gear.
  - **Polymorphism:** a stack container with a slot marked T fills first with integers, then with characters.
- **S9-3 · When are two types the same?**
  - x and y, declared together, share one name tag; z has its own. The Pascal judge rules *x ≡ y* ✓ and *z* ✗. The C judge overlays the blueprints of all three, finds them identical, and rules all ✓.
  - Then circular types: a ladder whose rungs alternate *link* and *cell* as `p`, `p↑`, `p↑.next`, `p↑.next↑` are followed. It keeps scrolling with no end.
- **S9-4 · Static or dynamic, strong or weak.**
  - Programs are a cloud of dots. A static gate stands before the run. Dynamic checks are sensors along the run, and they cost time on every trip.
  - The source's two diagrams build: weak overlapping safe, and strong inside safe.
  - Then an `irisWipe` (its only use) closes over the whole *all programs* region, leaving nothing accepted: *strong, and useless*.
  - The three questions land as cards.

## S10. Close (~0.8 min) *[Bibliographic notes]*

**S10.1: Where these came from**
- Arrays came from Fortran and Algol 60, built for scientific computing. Records came from Cobol, for business data. Records and pointers together appeared in Algol W, a forerunner of Pascal, in 1966. *(On screen: "Wirth & Hoare, 1966".)*
- Building types up level by level from basic types goes back to the Plankalkül.

**S10.2: Recap and title card**
- Three cards:
  - **Representation:** a day is an integer, but not every integer operation makes sense on a day.
  - **Layout:** arrays by computed position, records by name, sets as bits, pointers as one word.
  - **Checking:** rules that reject `X + I`, and the holes, such as variants and pointers, where they can be fooled.
- May 6 returns as 126, with a small "or 127". *Days are not integers.*

**Slides and animation**
- **S10-1 · Where these came from.**
  - A small family tree grows from its root.
  - The Plankalkül is at the root.
  - Fortran and Algol 60 branch off with *arrays*, and Cobol with *records*.
  - Algol W (1966) joins records and pointers and leads into Pascal.
- **S10-2 · Recap and title card.** *(Callback to S0-1.)*
  - Three recap cards, each with a small live replay:
    - the May 6 card landing on 126 (S0-1);
    - the memory strip with its five layouts (S2-2);
    - `X + I` getting its REJECTED stamp (S9-1).
  - Then the May 6 card returns at full size above 126, with a small *or 127*. *Days are not integers.*

---

## Storyboard notes (2026-12-08)

The storyboard is in `storyboard/index.html`: 38 scenes and 168 stills. The narration estimate is 18:25, or 19:05 with the bumpers. It is built from `video/` (Remotion; the kit is copied from One Way In, One Way Out). The scripts are in `src/p1.mjs`, `src/p2.mjs` and `src/p3.mjs`. The scenes are `src/scenes/a.tsx` to `f.tsx`. The shared parts (memory `Strip`, `PArrow`, `PtrBox` and the type colours `TC`) are in `src/motifs.tsx`.

Changes from the animation plan:

- **S0103:** the duotone runs once for each type region, not once over the whole frame.
- **S0202:** the memory strip has five rows (basic, array, record, variant, pointer), so every later layout points back to a row.
- **S0403:** the address strip shows a ghost element 0 with a ruler. The general example is A[3..7] at base 200, so the pause beat's numbers (A[5..9], base 100, answer 108) are not given away.
- **S0705:** the copy counter counts character by character and reaches 102. The swap counter shows 3 pointer moves.
- **S0802:** the copy loop copies into a buffer holding "ML".
- **S0903:** the type-ladder header stays fixed while the rungs scroll beneath it.
- **S0904:** the iris closes by growing its radius over 60 frames. The effect hides whatever is inside its radius, so a growing radius closes it.
- **Effects:** the cylinder effect is not used. The seven heavy effects each appear once, as planned.

Video built (2026-12-08):
- **Narration:** Clyde, a trial run on eleven_multilingual_v2, then the final on eleven_v4. The speech-to-text check passed; its 2 flags were false alarms from digits.
- **Output:** `out/days-not-integers.mp4`, 18:16, 194 MB. A hard link is at `deck/video.mp4`.
- **Sidecars:** chapters.txt (11 chapters), an .srt with 345 cues, and thumbnail.png.
- **Changes during the build:** the S0802 code panel was moved below the pool so it no longer hides the arrow to the new entry. The S0903 ladder heading now stays fixed.

## Appendix A: Facts to confirm or decide before building

1. **Fig. 4.14's start table is wrong.**
   - The figure gives `start = 0, 3, 8, 14` for the pool `TeXtroffWord`. With the stated rule, length = `start[s+1] − start[s]`, that would give Word a length of 6.
   - The pool positions give `0, 3, 8, 12` (lengths 3, 5, 4), checked by script.
   - The video shows 12.
2. **`ord(Sun)` is 6, not 7.** The source says "ord(Sun) equals 7". In Pascal, `ord` of an enumeration counts from 0 (`ord(Mon) = 0`), so `ord(Sun) = 6`. The video says "counting from 0".
3. **`boolean` is `(false, true)`.** The source writes `type boolean = (true, false)`, which would make true < false. Pascal defines it as `(false, true)`, so `ord(false) = 0` and false < true. The video uses Pascal's order.
4. **The set operator `/`.**
   - The source lists `/` for symmetric difference among set operations, in a passage about Pascal. Standard Pascal has `+`, `*` and `−` on sets, but no symmetric difference. `/` for symmetric difference is Modula-2's.
   - The video shows only `+ * −`.
   - **Decision:** confirm against a Pascal reference before building.
5. **Example 4.1's day numbers:** 126 in a common year, 127 in a leap year (checked: 2001, 2000).
6. **The 16512 output** (S5.4) is the source's report of one machine-dependent run. The video says "on one machine" and does not claim it is reproducible.
7. **Dated or forward-looking claims** stay out of the VO, or are put in the past:
   - "C++ and ANSI C now strictly check the use of pointers";
   - "unions … eclipsed by objects";
   - templates;
   - garbage collection in functional languages.
8. **The Johnson & Ritchie footnote** on C's early permissiveness with pointers and integers (1978): the UNIX port that found type violations, and the 1977 type-system extension. It is optional history; see Appendix D.
9. **Program sources:** the TeX table is adapted from Knuth's TeX (1986), the C table from Johnson's Yacc (1975), and the copy program from Kernighan & Ritchie (1988). Each is credited on screen as "adapted from".
10. **The Plankalkül epigraph** is paraphrased in the VO; the on-screen line keeps Zuse's words ("Any arbitrary structure may be described in terms of bit strings…").
11. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - **Example values:** `126 × 127 = 16002` (S0-1), `i = -1` (S3-2), the input in S3-4, `limit`/`low`/`w`/`base` in S4-3 and S4-4, the 3 × 2 values, "abc" in `buffer` (S4-6), `1.5`/`2.0` (S5-1), the expression tree in S5-3, and the stray integer 5 (S8-1).
    - **Metaphors:** the onion, the tower, the toll gate, the socket, the stencil, the dial and nameplate, the bags, the heap fence, the judges, the machines and the ladder. Each is a picture of the stated rule, not data.

    **Computed and exact:**
    - 126 in binary is `1111110`;
    - the address of `A[7]` is 108;
    - the row-major and column-major orders;
    - the 8 subsets of `[1..3]`, and `101`;
    - the list `4 → 3 → 2 → 1`;
    - the string tables `0 3 8 12` and CPL/BCPL/C/C++;
    - the Fortran typings;
    - `'h' = 104`, `'i' = 105`.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `↑T`, `p↑` | pointer to T, p up-arrow | "pointer to T", "what p points to" |
| `:=` | gets | "gets" |
| `div`, `mod` | div, mod | "div", "mod" |
| `ord`, `succ`, `pred` | ord, succ, pred | "ord", "successor", "predecessor" |
| `chr` | char | "char" |
| `&&`, `\|\|` | and-and, or-or | "and", "or" |
| `EOF`, `EOS` | E-O-F, E-O-S | "end of file", "end of string" |
| `*p`, `&x` | star p, address of x | "star p", "the address of x" |
| ASCII | ASK-ee | ASCII |
| TeX | tek | "tech" |
| troff | tee-roff | "tee-roff" |
| Yacc | yak | "yack" |
| BCPL, CPL | B-C-P-L, C-P-L | B C P L, C P L |
| Plankalkül | PLAHN-kal-kyool | Plankalkool |
| Algol W | AL-gol double-you | Algol W |
| MaxInt | max int | "max int" |

## Appendix C: Build plan

The same Remotion pipeline as *One Way In, One Way Out*:
- the project in `products/days-not-integers/video/`, copied from `products/one-way-in/video/`, with all its kit fixes (fixed `fps = 30`, ligatures off, `white-space: pre` code lines, `tools/frame.mjs`);
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 4, and a `VIDEO_INDEX.md` row.

New pieces needed: a memory-strip component (cells, addresses, brackets for elements and fields), pointer arrows that can be re-aimed, and a small simulator for the linked-list and dangling-pointer steps.

Storyboard built (see Storyboard notes).

## Appendix D: Decisions

- **Title.** *Days Are Not Integers* is a working title, from the opening example. Alternatives: *Bits With a Meaning*, *Representations*, *What the Bits Mean*.
- **Fig. 4.14 and the other corrections.** Show the corrected values with no comment (recommended), or point the errors out on screen. See Appendix A.1–A.4.
- **Pause beats.** Other candidates:
  - the type of `X + I` under the Fortran rules (rejected);
  - type equivalence of x, y and z in Pascal vs C;
  - row-major order (which element follows `M[1,2]`?).
- **Exercises not used:**
  - 4.1–4.6, programs: string equality, bucket sort, score histograms, precinct sorting, text-file echo, line magnifier;
  - 4.7–4.10, data structures: string-table operations, moving a list cell, binary search trees, string-indexed arrays.
  - A later worked-problems video could take them up.
- **Length.** If time is short, cut in this order:
  1. S4.6's static arrays and initializer;
  2. S9.3's Modula-2 rules;
  3. the C coercion story in S3.4;
  4. the Johnson & Ritchie footnote (A.8), which is already out.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 4 epigraph (Zuse) | S0.2 |
| Ch. 4 opening (imperative vs functional data) | S1.1 |
| §4.1 objects and representations, Example 4.1 | S0.1 |
| §4.1 values and types, type expressions, the three uses | S1.2–S1.3 |
| §4.1 Fig. 4.1, static layout, Fig. 4.2 | S2.1–S2.2 |
| §4.1 type names, arrays, records preview, Example 4.2, Fig. 4.3 | S2.3 |
| §4.2 enumerations, ord/succ/pred | S3.1 |
| §4.2 integers, reals, Pascal operators, short-circuit | S3.2 |
| §4.2 subranges, layout of basic types | S3.3 |
| §4.2 characters and coercion, Fig. 4.4 | S3.4 |
| §4.3 array types, Example 4.3 | S4.1 |
| §4.3 bounds in types | S4.2 |
| §4.3 layout, relative addresses, (4.1)–(4.2) | S4.3–S4.4 (pause 1) |
| §4.3 arrays of arrays, Fig. 4.5, (4.3)–(4.4) | S4.5 |
| §4.3 bounds and allocation, static arrays, initializers | S4.6 |
| §4.4 records, operations, comparison with arrays, Fig. 4.6 | S5.1–S5.2 |
| §4.5 variant records, Figs. 4.7–4.8, Example 4.5 | S5.3–S5.4 |
| §4.6 sets, bit vectors, operations, Example 4.6 | S6.1–S6.3 (pause 2) |
| §4.7 pointer types and operations, growth, Figs. 4.9–4.10, Example 4.7 | S7.1–S7.2 |
| §4.7 dangling pointers and leaks, Fig. 4.11, Pascal's design | S7.3–S7.4 (pause 3) |
| §4.7 pointers as proxies, Figs. 4.12–4.13, operations on entries | S7.5 |
| §4.7 footnote (Johnson & Ritchie) | not used (Appendix A.8) |
| §4.8 two string tables, Figs. 4.14–4.15, C pointers, copy loop | S8.1–S8.2 |
| §4.9 variable bindings, type systems, Example 4.8 | S9.1 |
| §4.9 basic rule, overloading, coercion, polymorphism | S9.2 |
| §4.9 type equivalence, Example 4.9, circular types | S9.3 |
| §4.9 static/dynamic checking, strong/weak, Fig. 4.16 | S9.4 |
| Bibliographic notes | S10.1 |
| Exercises 4.1–4.10 | not used (Appendix D) |
