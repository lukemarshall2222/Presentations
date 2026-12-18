# More Than an Address *(working title)*
### Smart pointers in Rust, in three parts: a box and how to see through it, cleaning up and sharing, and changing a value from the inside

*An outline for three videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Smart Pointers": `material/The-Rust-PL.pdf`, PDF pp. 262–290. Builder tags like *[p. 264]* name the source pages, for the builder only. Every program, count and compiler message on screen was compiled, and run where it compiles, with rustc/cargo 1.98.1. `check/check.py` rebuilds all 63 cases in a scratch copy and diffs against `check/expected/`: 63/63 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Three videos, each standalone.**
  - ***More Than an Address*** (Part 1 here, ~11 min): what a smart pointer is; `Box`; types that contain themselves; the `*` operator and `Deref`; deref coercion.
  - ***The Last One Out*** (Part 2 here, ~9 min): the `Drop` trait, when it runs and in what order; dropping early; `Rc`, for a value with several owners; counting them.
  - ***Changed from the Inside*** (Part 3 here, ~12 min): the borrowing rules checked while the program runs; `RefCell`; a test double that keeps notes; `Rc` with `RefCell`; reference cycles; `Weak`.

  "Part 1" to "Part 3" are labels for the builder. No video says them, and none mentions another. Parts 2 and 3 recap what they need in a sentence or a beat.
- **They never point at their source.** Not "the book", "chapter", "listing" or a section name. No forward references: the source's pointers to threads, trait objects, associated types and unsafe code are dropped, or answered on the spot in a sentence.
- **Code, counts and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A lists every difference from the printed text). Every reference count on screen is one that a program in `check/` printed, or follows from one by a drop the program also shows. Unused-variable and dead-code warnings are trimmed, labelled *warnings trimmed*. Anything drawn that isn't real output, or code that isn't in the source, is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the three, or from earlier outlines in `products/` (grepped; the replacements are in Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `skew`, a flat address given sides and turned into a box (S1-2);
    - `longShadows`, the weight of a value that has to be copied (S2-3);
    - `scale`, the camera backing away from a size that never ends (S3-4);
    - `lensBlur`, focus pulled from the pointer to the value (S4-1);
    - `mirror`, one five seen twice, against two fives (S4-3);
    - `halftone`, our own box as a printed picture of the real one (S4-4).
  - **Part 2:**
    - `lightLeak`, daylight through the hut's opening door (S0-2);
    - `brightness`, lamps put out on the way back to the door (S2-3);
    - `vignette`, the scope that follows a value into a function (S2-5);
    - `roughenEdges`, a hut taken down twice (S3-3);
    - `contourLines`, the ground that several paths share (S4-1);
    - `whiteBalance`, the fire going out at a count of zero (S6-2).
  - **Part 3:**
    - `barrelDistortion`, the thick glass on the visitors' side (S0-1);
    - `regionBlur`, what the compiler can't make out (S1-2);
    - `chromaticAberration`, two writers on one value (S3-3);
    - `wave`, one change arriving at three windows (S4-2);
    - `liquidContours`, memory that has leaked (S5-1);
    - `saturation`, two values that nobody can reach (S5-4).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `::`, `*`, `&`, `&mut`, `<Vec<Rc<Node>>>`, `'a`, `->` and rustc's gutter in JetBrains Mono. Ligatures stay off, so that `->` and `>>>` read as separate characters.

---

## 0. Production frame

| | Part 1 · *More Than an Address* | Part 2 · *The Last One Out* | Part 3 · *Changed from the Inside* |
|---|---|---|---|
| **Target runtime** | ≈ 11 min: 7 sections, 29 beats | ≈ 9 min: 8 sections, 26 beats | ≈ 12 min: 8 sections, 31 beats |
| **Assumed audience** | Has written a little Rust: ownership, references, structs, enums, generics, traits. Knows the stack from the heap. | Same. A box gets one sentence. | Same. `Rc` and `Drop` get a short recap. |
| **Thesis** | A reference is only an address. A smart pointer is a struct that holds an address and does more with it, and it usually owns what it points to. `Box` is the simplest: one fixed-size pointer, with the data on the heap. That fixed size is what lets a type contain itself. `Deref` is what lets you use a box, or a type of your own, as if it were a plain reference. | Rust puts your cleanup code in for you, at the end of the value's scope, exactly once. `Drop` says what that code is. With `Rc` a value can have several owners: each clone adds one to a count, each drop takes one away, and the value is cleaned up when the count gets to zero. | The borrowing rules can be checked while the program runs instead of when it's compiled. `RefCell` does that, so a value that looks immutable from outside can change inside. With `Rc` you get shared data that can change, and with it the chance to build a ring of owners that never lets go. `Weak` points without owning. |
| **One-line answer** | It's a struct that points, usually owns, and can be used like a reference. | Cleaned up once, by whoever leaves last. | The same rules, checked later, and a pointer that doesn't hold on. |

**Terminology** (say each once, where it first appears):
- **Part 1:** pointer; reference; smart pointer; stack and heap; `Box`; recursive type; cons list, `Cons`, `Nil`; variant; indirection; dereference; `Deref`; associated type (as "the type you get"); deref coercion; `DerefMut`.
- **Part 2:** resource; scope; `Drop`; destructor; double free; `drop` the function against `drop` the method; owner; `Rc`, reference counting; `Rc::clone`; deep copy; `strong_count`.
- **Part 3:** compile time and run time; conservative; interior mutability; unsafe code (as "code where the programmer has checked the rules"); `RefCell`; test double, mock object; `borrow`, `borrow_mut`, `Ref`, `RefMut`; memory leak; reference cycle; strong and weak reference; `downgrade`, `upgrade`.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:** keywords violet; types, traits and variants teal; values and literals gold; functions, methods and macros blue; attributes and lifetimes orange; compiler errors and panics red; warnings gold; successful runs green; terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding real output;
  3. **the compiler message card**, laid out as rustc prints it;
  4. **the countdown ring;**
  5. **the memory diagram**, the same in all three videos: a column of stack variables on the left, heap blocks on the right, and a line from each pointer to what it points at. The kind of line never changes its meaning:
     - an **owning pointer** is a solid line with a filled dot at its start;
     - a **reference** is a thin solid line with an open dot;
     - a **weak pointer** (Part 3 only) is a dashed line;
  6. **the count plate** (Parts 2 and 3): a small plate on a heap block held by an `Rc`, with its strong count in gold, and in Part 3 its weak count in slate beside it. It only ever shows a number a program printed, or one that follows from a drop on screen;
  7. **the attendant's board** (Part 3 only): the sign for a `RefCell`'s own count, *readers* and *writer*. It's introduced in S1-3.
- **Worlds,** used lightly, and only where they show the mechanism:
  - Part 1: **a toymaker's workshop.** The bench is the stack; the storeroom shelf behind it is the heap. Pull-along ducks, a wind-up toy, a marble run, a glue pot.
  - Part 2: **a mountain hut.** Lamps, a porch, a register by the door, and a fire that the last person out has to put out.
  - Part 3: **an aquarium from the keepers' side.** Sealed glass in front, a hatch behind, pumps, and an intercom between tanks.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - **The list that holds itself** (`list_direct`):
    ```text
    error[E0072]: recursive type `List` has infinite size
     --> src/main.rs:1:1
      |
    1 | enum List {
      | ^^^^^^^^^
    2 |     Cons(i32, List),
      |               ---- recursive without indirection
      |
    help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle
      |
    2 |     Cons(i32, Box<List>),
      |               ++++    +
    ```
  - **Sizes** (`message_size`, `list_size`, `box_move`, *for example*), on a 64-bit machine:

    | What | Bytes |
    |---|---|
    | `Move { x, y }` / `Write(String)` / `ChangeColor` / the whole `Message` | 8 / 24 / 12 / 24 |
    | `i32` / `Box<List>` / `List` | 4 / 8 / 16 |
    | a list of one number / a list of three | 16 / 16 |
    | moving `[u8; 100_000]` / moving a box of it | 100000 / 8 |
  - **`Vec<Box<dyn Display>>`** holding `5`, `"five"` and `5.5` (`box_trait`, *for example*): prints all three.
  - **`assert_eq!(5, y)` with `y = &x`** (`ref_nostar`): ``error[E0277]: can't compare `{integer}` with `&{integer}` ``.
  - **`x += 1` after `Box::new(x)`** (`box_copy`, *for example*): `x = 6, *y = 5`.
  - **`MyBox`:**
    - without `Deref` (`mybox_bare`): ``error[E0614]: type `MyBox<{integer}>` cannot be dereferenced``, at `src/main.rs:14:19`, with the label `can't be dereferenced`;
    - with it, both assertions pass (`mybox_deref`), and so does `*(y.deref())` written out (`mybox_explicit`);
    - with a line printed inside `deref` (`mybox_trace`, *for example*): `deref called`, once, then `got 5`;
    - a method that returns the value itself (`mybox_byvalue`, *for example*): ``error[E0507]: cannot move out of `self` which is behind a shared reference``.
  - **`hello(&m)`** with `m: MyBox<String>`: `Hello, Rust!`. The long form `hello(&(*m)[..])` prints the same. With no `Deref` at all (`hello_noderef`, *for example*): ``expected `&str`, found `&MyBox<String>` ``.
  - **`DerefMut`** (*for example*), with `shout(text: &mut String)` and `length(text: &String)`:
    - with the trait, `Rust! is 5 long` (`derefmut`);
    - without it, ``trait `DerefMut` is required to modify through a dereference`` (`derefmut_missing`);
    - `shout(&m)`: ``types differ in mutability`` (`derefmut_fromshared`).
- **Part 2:**
  - **`CustomSmartPointer`** (`drop_two`):
    ```text
    CustomSmartPointers created
    Dropping CustomSmartPointer with data `other stuff`!
    Dropping CustomSmartPointer with data `my stuff`!
    ```
  - **Three values, the middle one in an inner block** (`drop_scope`, *for example*): `second`, then `end of main`, then `third`, then `first`.
  - **Passed to `keep`** (`drop_moved`, *for example*): ``keep has `some data` ``, the *Dropping* line, then `end of main`.
  - **`c.drop()`** (`drop_method`): ``error[E0040]: explicit use of destructor method``, `explicit destructor calls not allowed`, ``help: consider using `drop` function``.
  - **`drop(c)`** (`drop_fn`): *created*, *Dropping*, *dropped before the end of main*, in that order. Using `c` afterwards (`drop_after`, *for example*): E0382, ``borrow of moved value: `c` ``.
  - **Two lists that share a tail:**
    - with `Box` (`share_box`): ``error[E0382]: use of moved value: `a` ``;
    - with references, returned from a function (`share_ref`, *for example*): ``error[E0515]: cannot return value referencing local variable `tail` ``;
    - with `Rc` (`share_rc`) it compiles, and both tails are the same list (`share_same`, *for example*: `true`, `true`).
  - **Counts** (`rc_counts`): 1 after `a`, 2 after `b`, 3 after `c`, 2 after the inner block ends.
  - **The last owner** (`rc_last`, *for example*):
    ```text
    count = 2
    first has gone, count = 1
    the fire is out
    second has gone
    ```
  - **`b = Rc::clone(&a)`, `c = b`, `d = &a`** (`rc_quiz`, *for example*): `count = 2`.
  - **Cloning a `Vec` and cloning an `Rc`** (`rc_clone_kinds`, *for example*): same data afterwards? `false`, `true`.
  - **`a.push_str(…)` through an `Rc`** (`rc_mutate`, *for example*): ``error[E0596]: cannot borrow data in an `Rc` as mutable``.
  - **An `Rc` moved to another thread** (`rc_thread`, *for example*): `` `Rc<i32>` cannot be sent between threads safely``.
- **Part 3:**
  - **`&mut x` with `x` not `mut`** (`x_mut`): E0596, ``cannot borrow `x` as mutable, as it is not declared as mutable``.
  - **`&mut v[0]` and `&mut v[1]` together** (`two_items`, *for example*): E0499, ``cannot borrow `v` as mutable more than once at a time``.
  - **The mock:**
    - with a plain `Vec` (`mock_plain`): E0596, ``cannot borrow `self.sent_messages` as mutable, as it is behind a `&` reference``;
    - with a `RefCell` (`mock_refcell`): `1 passed`;
    - with two `borrow_mut` at once (`mock_twice`): it compiles, then `panicked at src/lib.rs:63:53:` `RefCell already borrowed`.
  - **Counting borrows** (`cell_counts`, *for example*): two readers; `can write now? false`; both dropped; `can write now? true`.
  - **Read, then push** (*for example*): with references it prints `3` and `[1, 2, 3, 4]` (`ref_quiz`); with a `RefCell` it prints `3`, then panics with `RefCell already borrowed` (`cell_quiz`); with the read in its own block it works (`cell_quiz_fixed`).
  - **A `RefCell` shared between threads** (`cell_thread`, *for example*): `` `RefCell<i32>` cannot be shared between threads safely``.
  - **`Rc<RefCell<i32>>`** (`shared_value`):
    ```text
    a after = Cons(RefCell { value: 15 }, Nil)
    b after = Cons(RefCell { value: 3 }, Cons(RefCell { value: 15 }, Nil))
    c after = Cons(RefCell { value: 4 }, Cons(RefCell { value: 15 }, Nil))
    ```
  - **The cycle** (`cycle`): `a` is 1; after `b` is made `a` is 2 and `b` is 1; after the link both are 2. Printing it (`cycle_print`) repeats `Cons(10, …Cons(5, …` until `thread 'main' has overflowed its stack`.
  - **Two tanks** (`cycle_leak`, *for example*), each printing a line when dropped: in a chain, `b drained`, `a drained`; in a cycle, nothing.
  - **`Weak`** (`weak_basics`, *for example*): `strong = 1, weak = 1`, `Some(5)`, and after the drop `None`.
  - **The tree** (`tree_weak`): `leaf parent = None`, then `leaf parent = Some(Node { value: 5, parent: RefCell { value: (Weak) }, … })`.
  - **Its counts** (`tree_counts`; `tree_dropped` adds the line `node 5 dropped`, *for example*):

    | Moment | leaf strong / weak | branch strong / weak |
    |---|---|---|
    | leaf made | 1 / 0 | |
    | branch made and linked | 2 / 0 | 1 / 1 |
    | inner block over | 1 / 0 | dropped; `leaf parent = None` |

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.7, One or three.** A list with one number, and a list with three. How many bytes is each `List` value? *(Both 16. The value holds one number and one pointer, and the rest of the list is somewhere else.)*
  2. **S4.3, Which five?** `x` is 5. `y` is `Box::new(x)`. Then 1 is added to `x`. What is `*y`? *(Still 5. The box got its own copy.)*
  3. **S5.5, One of these is refused.** `length` wants a shared reference, `shout` wants a mutable one. Which of `length(&m)`, `length(&mut m)`, `shout(&m)` won't compile? *(The last. Mutable can become shared, never the other way.)*
- **Part 2:**
  1. **S2.4, Three values, one inner block.** `first`, then `second` inside a block, then `third`. In what order are they dropped? *(`second`, `third`, `first`.)*
  2. **S2.5, Handed over.** `main` passes a value to `keep`, then prints *end of main*. Which comes first, the *Dropping* line or *end of main*? *(The* Dropping *line. `keep` owns the value, so it goes when `keep` ends.)*
  3. **S6.3, Count the owners.** `b = Rc::clone(&a)`, `c = b`, `d = &a`. What's the count? *(2. A move doesn't add an owner, and neither does a borrow.)*
- **Part 3:**
  1. **S3.4, Read, then push.** Borrow a list to read its length, then push onto it. With plain references it compiles. With a `RefCell`, what happens? *(It panics. The reader is still alive, because a `Ref` lives to the end of its block.)*
  2. **S5.4, Who gets cleaned up?** `a` and `b` point at each other, both counts are 2, and `main` ends. Which one is dropped? *(Neither. Each count goes from 2 to 1, and stays there.)*
  3. **S6.5, One weak left.** `branch` has a strong count of 1 and a weak count of 1. Its block ends. Is it dropped? *(Yes. Only the strong count matters.)*

---

# PART 1 · *More Than an Address* (~11 min)

## S0. Cold open (~0.5 min) *[pp. 264–265]*

**S0.1: A list that can't be built**
- Here's a list, in its simplest form. A list is either empty, or it's a number followed by another list. That's a perfectly good definition, and you could read it out to anyone. But Rust won't compile it. It says this type has infinite size. The fix is one short word, and it's our way into smart pointers.
- *On screen:* `enum List { Cons(i32, List), Nil, }`; the error's first line.

*Animation, slide S0-1*
- The toymaker's bench by lamplight, with the enum written on a drawing pinned above it. On "a number followed by another list", a wooden pull-along duck with `1` painted on its side rolls into the light.
- On "another list", the bench opens a compartment in the duck's body, and the part that should go inside it is a whole duck of the same size. It's offered up to the opening and plainly can't fit. It's set down again.
- On "infinite size", the compiler's line prints across the drawing in red. End state: the opened duck, the one that won't go in, and the error.

**S0.2: Title**
- Title "More Than an Address"; subtitle "boxes, and pointers you can see through".
- *On screen:* the title card.

*Animation, slide S0-2*
- The workshop's sign board, seen close: the letters of the title are cut-out wooden pieces, and they drop into their slots from left to right, each with a small bounce.
- The subtitle is chalked along the bottom edge once the last letter has settled. Nothing else moves.

## S1. Pointers (~0.7 min) *[p. 262]*

**S1.1: An address and nothing else**
- A pointer is a value that holds an address: the place in memory where some other value is. The one you use all the time in Rust is the reference, written with an ampersand. It borrows the value, it points at it, and that's all. It costs nothing extra, and it can't do anything extra.
- *On screen:* the memory diagram: `x` holding `5`, `y` with a thin line to it; `let y = &x;`.

*Animation, slide S1-1*
- The recurring memory diagram is built for the first time, on the bench: a slot labelled `x` with a gold `5` in it, and a slot labelled `y`.
- On "holds an address", a wooden ring on a string is put in `y`'s slot. The string runs to the toy in `x`. On "points at it", the ring is tugged and the five rocks once, so the string is clearly tied to it.
- On "nothing extra", the string is drawn down to the diagram's thin line with an open dot: the sign for a reference from now on. End state: two slots, one line.

**S1.2: A struct around an address**
- A smart pointer also holds an address, but it's a struct, so it can carry other things and do other work. And there's a second difference. A reference only borrows. A smart pointer usually owns what it points to. Two traits make it behave. `Deref` lets you use it like a reference. `Drop` says what happens when it goes away.
- *On screen:* "points, usually owns"; `Deref`; `Drop`.

*Animation, slide S1-2*
- A flat paper label with an address on it lies on the bench. On "it's a struct", `skew` (its only use) tips the flat label into the front face of a small wooden box, and two more sides are drawn to complete it. The address is still there, on the front.
- On "owns", the thin line from the box turns into a thick one with a filled dot: the sign for an owner.
- On their words, two small brass fittings are screwed to the box's lid, engraved `Deref` and `Drop`. End state: the box, its thick line, the two fittings.

## S2. `Box` (~1.1 min) *[pp. 263–264]*

**S2.1: One value on the heap**
- The simplest smart pointer is the box. `Box::new(5)` puts a five on the heap. What stays on the stack is the pointer to it. Print `b` and you get five, just as if the number were right there. At the end of `main` the box goes out of scope, and both are cleaned up: the pointer on the stack, and the five on the heap.
- *On screen:* `let b = Box::new(5);`, `println!("b = {b}");`; `b = 5`; the memory diagram.

*Animation, slide S2-1*
- The wall behind the bench slides aside and shows the storeroom shelf, labelled *heap*; the bench edge is labelled *stack*. They keep these places for the whole video.
- On "puts a five on the heap", the `5` travels from the code to the shelf, and a thick line is drawn back from it to a slot `b` on the bench.
- On "cleaned up", the closing brace lights, and the line reels in from the bench end. As it goes, the shelf place and the slot are wiped clear in one move. End state: an empty slot, an empty shelf, `b = 5` in the terminal.

**S2.2: When to use one**
- A single number is better off on the stack, so you won't see boxes used like that. There are three usual reasons. A type whose size can't be known when you compile, in a place that needs an exact size. A lot of data, when you want to hand it over without copying it. And a value where you don't care what type it is, only what it can do.
- *On screen:* "size not known"; "a lot of data"; "any type that can do this", with `Vec<Box<dyn Display>>` and its output `5`, `five`, `5.5`, *for example*.

*Animation, slide S2-2*
- The five is taken back off the shelf and set on the bench, where it belongs: a one-second move with no comment beyond the words.
- Three empty places on the shelf light in turn. In the first, on its word, a folding rule opens, reaches the end of the place and keeps unfolding out of frame. In the second, a tall stack of planks. In the third, three plainly different toys, a number, a word and a decimal, stand side by side with the same one-word tag, `Display`.
- End state: three filled places, each with its short label.

**S2.3: Moving a lot of data**
- Take the second one. Here's an array of a hundred thousand bytes. Move it, and that can mean copying a hundred thousand bytes from one place on the stack to another. Put it in a box, and moving the box copies eight bytes: the pointer. The data itself stays where it was.
- *On screen:* the two sizes, `100000` and `8`, measured, *for example*; `data stayed put: true`.

*Animation, slide S2-3*
- A great block of wood stands on the bench, marked `100000`. `longShadows` (its only use) gives it a shadow that runs the length of the bench: this is something heavy. On "move it", it's dragged to the next slot, slowly, with its shadow swinging after it.
- The block goes back on the shelf, where it has a thick line to a slot on the bench. On "moving the box", only the ring at the end of the line is lifted across to the next slot. It's light and it goes in a third of the time. The block doesn't stir.
- End state: the block on the shelf, the ring in its new slot, the two numbers.

## S3. A type that contains itself (~3.1 min) *[pp. 264–267]*

**S3.1: The cons list**
- Back to the list. It's an old idea, from the language Lisp, and it's called a cons list, from *construct*. Each item is a pair: a number, and the rest of the list. The rest is a pair too. The last one is `Nil`, which just says the list ends here. `Nil` isn't a missing value or a null. It's an ordinary value that means *no more*.
- *On screen:* `(1, (2, (3, Nil)))`.

*Animation, slide S3-1*
- `(1, (2, (3, Nil)))` is written large, all in slate. On "a number", `1` turns gold. On "the rest of the list", one bracket underneath takes in everything after the first comma.
- On "a pair too", the bracket contracts to the next pair, and then to the next, the number in front of it turning gold each time. It stops under `Nil`.
- On "no more", a wooden end-stop of the kind that keeps a train on its track is set after `Nil`, and the bracket taps against it. End state: three gold numbers and the stop.

**S3.2: In Rust**
- In Rust that's an enum with two variants. `Cons` holds a number and a list. `Nil` holds nothing. And one, two, three is written as a `Cons` in a `Cons` in a `Cons`, with `Nil` at the bottom.
- *On screen:* the enum; `let list = Cons(1, Cons(2, Cons(3, Nil)));`.

*Animation, slide S3-2*
- The pair notation from the last slide stays at the top, and the Rust line types in underneath it. As each `Cons(` is typed, a thin rule drops from the matching `(` above it, and the number follows down its own rule.
- On "`Nil` at the bottom", the last rule lands and the two lines are seen to be the same sentence, with the same nesting.
- End state: the two lines tied together, the enum above them.

**S3.3: How big is an enum?**
- To see what's wrong, look at how Rust works out a size. It has to know one for every type, when it compiles, because it sets aside that much room. For an enum it asks how much each variant needs, and takes the largest. `Quit` needs nothing. `Move` has two integers: eight bytes. `ChangeColor`, three: twelve. `Write` holds a `String`: twenty-four. A `Message` is only ever one of them at a time, so twenty-four is enough for any of them.
- *On screen:* `enum Message`; the four sizes; `Message takes 24`, *for example*.

*Animation, slide S3-3*
- Four wooden bars stand on end against a rule, one for each variant, and each grows to its height on its number: 0, 8, 12, 24. They stand in the order they're spoken.
- On "takes the largest", a flat board comes down from above, touches the tallest bar, and stops. A packing carton is folded to exactly that height.
- On "one of them at a time", `Move` is dropped into the carton, with air above it, then taken out and replaced by `Write`, which fits exactly. End state: the carton marked `24`.

**S3.4: A size that never ends**
- Now ask the same about our list. `Cons` needs four bytes for the number, plus however much a `List` needs. How much does a `List` need? Enough for a `Cons`: four bytes, plus a `List`. So four, plus four, plus four, and it never stops. There's no size Rust could write down. That's what *infinite size* means.
- *On screen:* `size of List = 4 + size of List`; the sum growing, `4 + 4 + 4 + …`.

*Animation, slide S3-4*
- One board on the bench, painted as a four-byte block, with an empty bracket after it marked *List*. On "four bytes, plus a `List`", the bracket is filled by another block and another empty bracket.
- It goes on, and each time the row reaches the edge of the frame, `scale` (its only use) pulls the camera back so that the whole row fits. The blocks shrink, and the row reaches the edge again. Three pulls, each quicker than the last.
- On "never stops", the camera gives up and stays still. The row runs out of both the bench and the frame, and the size box beside it is left empty. End state: a row of tiny blocks with no end, and the empty box.

**S3.5: Indirection**
- The compiler doesn't only refuse. It suggests a fix: insert some indirection. That means, don't put the next list inside this one. Put a pointer to it inside this one, and keep the list somewhere else. A pointer is always the same size, however big the thing it points at. So change `List` to `Box<List>`.
- *On screen:* the compiler message card in full; then `Cons(i32, Box<List>)`.

*Animation, slide S3-5*
- The compiler message prints as rustc lays it out. On "insert some indirection", its `help` line brightens and the rest dims.
- On "a pointer to it", the row of `+` signs under the suggestion turns solid: `Box<` and `>` drop from the message into the code card below, push `List` apart from its comma, and close round it.
- On "always the same size", the word `Box` in the code is boxed with a fixed width, `8 bytes`. The text inside the angle brackets grows and shrinks twice, and the frame round it doesn't change. End state: the corrected line.

**S3.6: Side by side**
- Now the list builds. Each `Cons` is a number and a box, and the box points to the next `Cons`, out on the heap. The items aren't inside one another any more. They're next to one another, each pointing on to the next. And that's a size Rust can work out: a number, plus a pointer.
- *On screen:* the `Box::new(Cons(…))` program; the memory diagram of 1, 2, 3, `Nil`.

*Animation, slide S3-6*
- The duck from the opening (callback to S0-1). Its compartment is closed up, and a small hook is screwed to its back instead. On "points to the next", a second duck, `2`, is hooked on behind it by a short string. Then a third, `3`, and behind that a bare wooden tail-piece, `Nil`.
- On "next to one another", the toymaker's hand takes the ring at the front and pulls. The ducks roll off in a line, the strings going tight one after another, and stop in the diagram's places: the first on the bench, the rest on the shelf.
- The strings turn into the diagram's thick lines. End state: the memory diagram, with three ducks faintly under it.

**S3.7: One or three** *(pause beat)*
- So here's a list with one number in it, and here's a list with three. If you ask Rust for the size of each `List` value, what do you get?
- 4 s.
- The same: sixteen bytes. Four for the number, eight for the pointer, and four of padding, so that the pointer sits at an address it likes. The rest of the list isn't part of the value. It's only pointed at.
- *On screen:* `short` and `long`; then `i32 4`, `Box 8`, `List 16`, `short 16`, `long 16`, *for example*.

*Animation, slide S3-7*
- The two lists, as the code that makes them, one above the other. Then stillness: the question and the ring.
- On "sixteen bytes", two identical trays sixteen squares long are laid under the two lines. On each part's words four squares fill with gold for the number, four are hatched for the padding, and eight fill with teal for the pointer, in both trays at once.
- From the second tray the line runs out to the rest of the list, which stays outside it. End state: two equal trays, one with more behind it. The order of the parts is labelled *one possible layout*.

**S3.8: That's all a box does**
- If you want a list in real code, use a `Vec`. It's simpler and faster. The cons list is here because it shows the trick with nothing else in the way, and the trick works for any type that contains itself, such as a tree. A box gives you that one step of indirection and somewhere on the heap. It does nothing else, so apart from using the heap, it costs nothing else.
- *On screen:* `Vec<i32>` for lists; `Box<…>` for a type that contains itself.

*Animation, slide S3-8*
- The three numbers leave their ducks and sit down in one tray with three places, a `Vec`, ready to be read straight along. The ducks are parked to one side.
- On "such as a tree", the same hook and string is used twice on one wooden block, to the left and to the right, and each of those blocks has two of its own: a small family of blocks fans out downwards from one ring.
- End state: the tray on the left, the fan of blocks on the right, one label each.

## S4. Following the pointer (~2.8 min) *[pp. 267–270]*

**S4.1: The star**
- Now for using what a pointer points to. `x` is five, and `y` is a reference to `x`. To get at the number through `y` you write a star in front of it: star `y`. It's called dereferencing, and it means *follow the pointer, and give me what's there*. So five equals `x`, and five equals star `y`.
- *On screen:* `let y = &x;`, `assert_eq!(5, x);`, `assert_eq!(5, *y);`.

*Animation, slide S4-1*
- A shallow view along the bench: the ring of `y` close to us, the gold five of `x` far behind it, with the string running between them. `lensBlur` (its only use) holds the ring sharp and the five soft.
- On "a star in front of it", the `*` types in, and on "follow the pointer" the focus travels along the string until the five is sharp and the ring is soft.
- End state: the five in focus, the `*` in the code lit, both assertions ticked.

**S4.2: Without it**
- Leave the star out and it doesn't compile: *can't compare integer with reference to integer*. An address and a number are different types, and Rust won't guess which one you meant.
- *On screen:* `assert_eq!(5, y);`; the E0277 line and its label.

*Animation, slide S4-2*
- A pair of scales with a notch in each pan instead of a flat plate. The left takes the number `5`, and it sits. The right is offered the ring from `y`. It's round where the notch is square, it rocks, and it won't seat. The beam is never released.
- The compiler message prints under it, and `{integer}` and `&{integer}` are tied to the two pans.
- End state: one seated, one not, the message. (The scales are drawn locked, so nothing suggests that one side is heavier.)

**S4.3: Which five?** *(pause beat)*
- The star works on a box in just the same way. Swap the reference for `Box::new(x)`, and the two assertions still hold. But something is different underneath. Here `x` is five, `y` is a box made from `x`, and then we add one to `x`. What's star `y`?
- 4 s.
- Still five. `Box::new` was given the value, and for a number that means a copy of it. A reference points at the five you already have. A box has a five of its own.
- *On screen:* `let y = Box::new(x);`, `x += 1;`, *for example*; then `x = 6, *y = 5`.

*Animation, slide S4-3*
- The three lines of code. Then stillness: the question and the ring.
- On "points at the five you already have", a wooden block with five pegs in it, in the pattern of a die, stands on the bench. `mirror` (its only use) shows it a second time in the polished bench top: one block, seen twice. It's labelled `&x`.
- On "a five of its own", the reflection is replaced by a real second block on the shelf. A sixth peg is pushed into the first block, and the second one keeps its five. End state: `x = 6`, `*y = 5`, two blocks.

**S4.4: A box of our own**
- What makes the star work on a box? The best way to find out is to build one. `MyBox` is a struct with one thing in it, of any type, and a `new` that puts it there. This one doesn't use the heap, so it isn't a real box. It only has to behave like one.
- *On screen:* `struct MyBox<T>(T);` and `MyBox::new`.

*Animation, slide S4-4*
- The real box from S1-2 stands on the left, solid, with its line to the shelf. On "build one", a flat picture of the same box is pulled from a printing frame and set beside it, its dots plain to see: `halftone` (its only use). It's labelled `MyBox`.
- On "doesn't use the heap", there's no line from the picture to the shelf, and the `5` is tucked in behind its front.
- End state: the real one and the print, the struct's code beside the print.

**S4.5: It can't be dereferenced**
- Try the star on it, and the compiler stops us: *type MyBox cannot be dereferenced*. Rust knows how to follow a plain reference. It doesn't know what following a `MyBox` would mean. Nobody's told it.
- *On screen:* `assert_eq!(5, *y);`; the E0614 message.

*Animation, slide S4-5*
- A tin wind-up toy, with `MyBox` painted on it. A star-ended key comes in from the right, lettered `*`. It's walked over the toy's side, looking for a hole, and there isn't one: just smooth painted tin.
- The key stops and the message prints under it, its label `can't be dereferenced` at the spot where the key is.
- End state: a key with nowhere to go.

**S4.6: Implementing `Deref`**
- So we tell it, by implementing the trait `Deref`. It asks for two things. `Target` names the type you'll get. And the method `deref` hands back a reference to what's inside. `self.0` is the first thing in the struct, and the ampersand makes it a reference. Now the same program compiles, and both assertions pass.
- *On screen:* the `impl<T> Deref for MyBox<T>` block.

*Animation, slide S4-6*
- The block is written in three moves. On "`Target`", a blank plate is fixed to the tin toy and stamped `T`. On "`deref`", a star-shaped hole is punched through the plate. On "a reference to what's inside", the side is briefly cut away to show a thin line from the hole to the `5` in the middle.
- The key from the last slide goes in, seats with a click, and turns a quarter. The toy waddles forward one step.
- End state: the toy with its key in, the `impl` block, two ticks on the assertions.

**S4.7: What the star really does**
- When you write star `y`, Rust runs this: call `deref` on `y`, then follow the plain reference that comes back. One call, then one ordinary star. It does it once for each star you write, and you end up with the number, not with another pointer to chase. Put a print inside `deref` and you can watch it happen.
- *On screen:* `*y` ⇒ `*(y.deref())`; `deref called`, `got 5`, *for example*.

*Animation, slide S4-7*
- `*y` in large mono. On "Rust runs this", the characters part and `(`, `.deref()` and `)` slide into the gap, so `*y` is stretched into `*(y.deref())` with the same `*` and the same `y`.
- On "call `deref`", the inner part lights and is replaced by what it returns, `&5`. On "one ordinary star", `*&5` closes up to `5`.
- The terminal prints its two lines in step with those two moves. End state: the three forms, one under another, ending in `5`.

**S4.8: Why a reference?**
- You might ask why `deref` doesn't just return the value. Because then it would have to take the value out of the box. Looking at something shouldn't take it away from its owner, and Rust won't let it: *cannot move out of self*. So `deref` lends you a reference, and the plain star does the rest.
- *On screen:* a method `fn give(&self) -> T { self.0 }`, *for example*; its E0507 line.

*Animation, slide S4-8*
- The box is fixed to the bench and its `5` has been replaced by a wooden bird, `"Rust"`, held in by a dab from the glue pot, labelled *owned*. On "take the value out", a hand pulls at the bird. The whole box strains on its screws and nothing comes away. The compiler's line appears.
- On "lends you a reference", the hand lets go, and a thin line with an open dot is drawn from the bird to the hand.
- End state: the bird still in its box, the thin line, the glue pot beside it.

## S5. Deref coercion (~2.2 min) *[pp. 270–271]*

**S5.1: It just works**
- Here's where this pays off. `hello` takes a string slice. We have a `MyBox` with a `String` in it. Those aren't the same type, but pass a reference to the box, and it prints *Hello, Rust*. Rust saw that the types didn't match, and looked for `Deref`. `MyBox` gives it a `String`. `String` has `Deref` too, and gives it a string slice. And that's what `hello` wanted.
- *On screen:* `hello(&m);`; `&MyBox<String>` ⇒ `&String` ⇒ `&str`; `Hello, Rust!`.

*Animation, slide S5-1*
- A marble run on the wall, three shelves high. At the bottom is the call's opening, cut to one shape and labelled `&str`. The marble `&m` starts at the top and carries its type as a collar, `&MyBox<String>`. It rolls up to a gauge the shape of the opening and doesn't fit.
- On "`MyBox` gives it a `String`", the marble drops one shelf through a gate marked `deref`, and its collar comes off at the gate: `&String`. On "a string slice", a second gate, and now it's `&str`.
- It rolls through the opening, and the terminal prints. End state: the run with its two gates, the two discarded collars, `Hello, Rust!`.

**S5.2: The long way round**
- It's called deref coercion, and here's what you'd write without it. Star `m` to get the `String`, then square brackets with two dots to take all of it, then an ampersand to make that a slice. It does the same thing, and it's much harder to read. Rust works out the steps when it compiles, so the short version isn't any slower.
- *On screen:* `hello(&(*m)[..]);` above `hello(&m);`; "worked out when you compile".

*Animation, slide S5-2*
- `hello(&(*m)[..]);` is fitted together on the bench from loose wooden characters, in the order they're spoken: `(*m)`, then `[..]`, then `&`. As each piece is tapped home, the type it makes appears under it: `String`, `str`, `&str`.
- On "much harder to read", the assembled line and the short one are stood one above the other. The pieces `(*`, `)` and `[..]` are lifted out, the rest closes up, and the two lines match.
- End state: `hello(&m);` with the loose characters in a tray beside it.

**S5.3: Why it's worth having**
- This is why you can write a function that takes a plain reference, and call it with a reference, a box, or a smart pointer of your own. It works for method calls as well: ask our `MyBox` for `len`, and you get the length of the `String`. It only happens where a type has `Deref`. Take our implementation away, and the call is an ordinary type error.
- *On screen:* the three calls and their three lines of `Hello, Rust!`; `m.len()` ⇒ `4`; then ``expected `&str`, found `&MyBox<String>` ``, *for example*.

*Animation, slide S5-3*
- One puppet-sized stage door, `hello(name: &str)`, with three callers lined up outside: `"Rust"`, `&Box<String>` and `&MyBox<String>` (*for example*). Each steps through and takes its turn without the door changing at all. They're callbacks: the ring, the real box, the tin toy.
- On "`len`", the tin toy's key turns and a paper strip with `4` comes out of it.
- On "take our implementation away", the punched plate is unscrewed and the tin toy is stopped at the door with the compiler's line. End state: two through, one refused, the message.

**S5.4: Mutable references**
- There's a second trait for mutable references, `DerefMut`. With it, a function that wants to change a `String` can be given our box. Without it, the compiler says so: *trait `DerefMut` is required to modify through a dereference*. So there are three cases. Shared to shared, with `Deref`. Mutable to mutable, with `DerefMut`. And mutable to shared, with `Deref`.
- *On screen:* a three-row table: `&T` ⇒ `&U`; `&mut T` ⇒ `&mut U`; `&mut T` ⇒ `&U`, each with its trait; `Rust! is 5 long`, *for example*.

*Animation, slide S5-4*
- The tin toy gets a second plate beside the first, `DerefMut`, with the same star hole and a paintbrush engraved next to it. On "wants to change a `String`", the key goes into this one, the side is cut away, and a brush on the end of the line adds `!` to `Rust` inside.
- The table's rows are written in on their words. The rows for `&mut` have the brush mark; in the third row the brush is set down between the two types.
- End state: the table, the toy with two plates, `Rust!`.

**S5.5: One of these is refused** *(pause beat)*
- `length` takes a shared reference. `shout` takes a mutable one. Here are three calls. Which one won't compile?
- 4 s.
- The last. A mutable reference can always be used as a shared one: it's the only reference there is, so making it weaker can't break a rule. Going the other way would need a promise that no other shared reference exists, and nobody can make that promise. So a shared reference never turns into a mutable one.
- *On screen:* `length(&m)`, `length(&mut m)`, `shout(&m)`, *for example*; then ``types differ in mutability``.

*Animation, slide S5-5*
- The three calls, stacked. Then stillness: the question and the ring.
- On "the last", `shout(&m)` turns red with the compiler's label, and the other two are ticked.
- On "used as a shared one", a push-button latch, like the one on a toy chest: the tongue slides out easily from `&mut` to `&`. On "the other way", it's pushed back from the `&` side, and its square shoulder meets the plate. Behind the plate, several other thin lines are seen to be holding the same value. End state: the latch, its one direction marked.

## S6. Close (~0.3 min)

**S6.1: Points, owns, and can be used like a reference**
- So a smart pointer is a struct that holds an address and does more than point. `Box` is the plainest: it owns one value on the heap, and it's always the size of one pointer. That's why a list can hold a list. And `Deref` is why you hardly notice it's there.
- *On screen:* "It owns what it points to."; "It's always the same size."; "It can be used like a reference."

*Animation, slide S6-1*
- The line of ducks (callback to S3-6) stands on the bench. On "`Box` is the plainest", the front one's ring is picked up. On "a list can hold a list", it's pulled, and the line rolls across the frame from left to right and out of the workshop door.
- As the last one passes, the three lines of text are left on the empty bench, one for each duck.
- End state: the text, the lamp, the open door.

---

# PART 2 · *The Last One Out* (~9 min)

## S0. Cold open (~0.5 min) *[p. 272]*

**S0.1: Two lines nobody asked for**
- Here's a small program. It makes two values, prints one line, and ends. But when you run it, three lines come out. After *created*, there are two more, about dropping things, and nothing in `main` asks for them. Rust put those calls in. It does that for every value you make, and you can decide what happens when it does.
- *On screen:* `main` from the `CustomSmartPointer` program; its three lines of output.

*Animation, slide S0-1*
- `main` on the left, the terminal on the right. A thin rule joins each printed line to the line of code that caused it. On "prints one line", the rule runs from the `println!` to *CustomSmartPointers created*.
- On "two more", the last two lines of output print, and their rules reach back towards the code and find no statement. They slide down past the last one and end on the closing brace, `}`, which lights.
- End state: three lines of output, two of them hanging from a brace.

**S0.2: Title**
- Title "The Last One Out"; subtitle "cleaning up, and sharing, in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- The dark inside of a mountain hut, with only the line of light round the door. The door swings inwards and `lightLeak` (its only use) floods in along its edge, showing a table, a stove, a row of lamps, a register on a stand.
- The title stands in the doorway as the light settles. The door stays ajar. Nothing else moves.

## S1. Cleaning up (~0.7 min) *[pp. 271–272]*

**S1.1: When you have to remember**
- Some things have to be given back when you've finished with them. Memory, files, network connections, locks. In some languages that's your job: every time you finish with one, you call the code that frees it. Forget it in one place and nothing happens, at first. But the program keeps holding more and more, and one day it runs out.
- *On screen:* "memory, files, connections, locks"; four empty tick boxes.

*Animation, slide S1-1*
- A typed card on the hut's wall: *Before you leave*, with four lines, one for each thing, and a box to tick beside each. A visitor's hand ticks three and goes; the fourth is left. Nothing happens.
- On "more and more", the next visits go by as a quick run of cards, dropping one over another, each with one box unticked. Through the window the pile of empty fuel cans by the door gets a little higher each time.
- End state: the pile up to the window sill, the light from the window nearly gone.

**S1.2: When the language does it**
- In Rust you write that code once, for the type, and the compiler puts in the call wherever a value goes out of scope. There's nothing to remember at each place you use it, so there's no place to forget it.
- *On screen:* a block with one value in it, and the call the compiler adds at its end, shown in grey as `// drop(c) goes here`, *illustration*.

*Animation, slide S1-2*
- The card on the wall is replaced by a cord from the door to everything in the room: the tap, the lamp, the window, the stove's damper. On "goes out of scope", the door closes, the cord is drawn, and all four shut together.
- Beside it, the grey line of code writes itself in just above the closing brace, in step with the door.
- End state: the closed door, the four things shut, the grey line.

## S2. The `Drop` trait (~1.8 min) *[pp. 271–273]*

**S2.1: Saying what to do**
- You say what that code is with the `Drop` trait. It has one method, `drop`, and it's given a mutable reference to the value. Here it only prints a line, so that we can see when it runs. In real code this is where you'd close the file or free the memory. You don't need a `use` line. `Drop` is already in scope.
- *On screen:* `struct CustomSmartPointer`; the `impl Drop` block.

*Animation, slide S2-1*
- The `impl Drop` block types on, and the string inside `println!` is the last thing to appear.
- On "only prints a line", the string is circled in gold. On "close the file or free the memory", it's crossed through and two other lines are written in its place, in the same spot: `// close the file`, `// free the memory`, *illustration*. They're wiped off and the real line comes back.
- End state: the struct, the `impl` block, and the gold line.

**S2.2: Watch it run**
- Make two values, `c` and then `d`. Print a line to say they exist. Then `main` ends. And out come the two messages, without a call in sight. A box does just this, by the way: its own `drop` frees the memory it points to.
- *On screen:* `main`; the output, line by line.

*Animation, slide S2-2*
- A marker goes down the gutter of `main`, one line at a time. As it passes `c` and `d`, each gets a slot in the memory diagram, filled with its text. At the `println!`, its line prints.
- The marker reaches the closing brace and stops there. On "out come the two messages", the marker doesn't move on. From the brace, the two slots empty, first `d` and then `c`, and each prints its line as it empties.
- End state: the marker still on the brace, two empty slots, three lines of output.

**S2.3: Last made, first dropped**
- Look at the order. `c` was made first, and `d` is dropped first. Values go in the reverse of the order they were made. That's the safe way round, because something you made later may be using something you made before it.
- *On screen:* "made: c, d"; "dropped: d, c".

*Animation, slide S2-3*
- A dark passage runs straight away from us into the hut, with two lamps on the wall: `c` near the door and `d` deeper in. On "made first", a visitor walking in lights `c`, then `d`.
- On "dropped first", they turn and walk out, and have to put out `d` before they get back to `c`. `brightness` (its only use) takes the passage down one step for each lamp, from the far end towards us.
- On "may be using something", the light of `c` is seen to be what they walk out by. End state: a dark passage, the two orders written one above the other.

**S2.4: Three values, one inner block** *(pause beat)*
- Try a harder one. `first` is made. Then, inside a block of its own, `second`. The block closes. Then `third`, and then `main` prints *end of main* and finishes. In what order are the three dropped?
- 4 s.
- `second`, `third`, `first`. `second` goes at the end of its own block, before `third` is even made. The other two wait for the end of `main`, and then go in reverse.
- *On screen:* the program, *for example*; then its four lines of output.

*Animation, slide S2-4*
- The program, with the inner block indented. Then stillness: the question and the ring.
- On "its own block", three bars are drawn beside the code, one for each value, from the line where it's made to the place where it ends. `second` is a short bar that ends at the inner brace. `third` starts below that and `first` runs the whole height.
- On "in reverse", the bars' lower ends are numbered 1, 2 and 3, and the output prints in that order, with *end of main* between 1 and 2. End state: three bars, three numbers, four lines.

**S2.5: Handed over** *(pause beat)*
- Now a move. `main` makes a value, passes it to a function called `keep`, and afterwards prints *end of main*. Which comes first: the *Dropping* line, or *end of main*?
- 4 s.
- The *Dropping* line. Passing the value gave it away. `keep` owns it now, so it's dropped when `keep` ends, not when `main` does. The cleanup goes with the owner.
- *On screen:* `keep(c);` and the function, *for example*; then the three lines of output.

*Animation, slide S2-5*
- `main` and `keep` as two code cards side by side. Then stillness: the question and the ring.
- On "gave it away", the value slides across from `c` into `p`, and `vignette` (its only use) moves with it: the bright area leaves `main` and settles round `keep`, and `c` is left in the dark.
- On "when `keep` ends", `keep`'s closing brace lights, the value goes, and the line prints. The vignette opens out to show both cards again. End state: the three lines, with *end of main* last.

## S3. Dropping early (~1.6 min) *[pp. 273–274]*

**S3.1: Sometimes you can't wait**
- Usually the end of the scope is soon enough. Not always. Say a value holds a lock, and lets go of it when it's dropped. Other code further down the same function needs that lock. You want the first one gone now, not at the closing brace.
- *On screen:* `let guard = …` near the top, a line that needs the lock in the middle, `}` at the bottom, *illustration*.

*Animation, slide S3-1*
- The hut's one wash-room, with its sliding bolt shut. Outside, someone waits with a towel over their arm. A cutaway of the wall shows there's nobody inside: whoever shut it has finished, and is sitting at the table with the bolt's key in front of them.
- On "not at the closing brace", a bar beside the code shows the lock held from its first line to the brace, and a dotted line marks where it was last needed, a third of the way down.
- End state: the waiting figure, the long bar with its unused two thirds hatched.

**S3.2: Not like that**
- So you'd try calling the method: `c.drop()`. And Rust refuses: *explicit destructor calls not allowed*. A destructor is the general name for code that cleans up a value, the opposite of a constructor, which makes one.
- *On screen:* `c.drop();`; the E0040 message and its `help`.

*Animation, slide S3-2*
- `c.drop();` types in, and the compiler card comes up under it. Its underline `^^^^` is drawn exactly under the four letters `drop`.
- On "destructor", two words are set out on one line, *constructor* and *destructor*. Under the first, the value's slot fills. Under the second, the same slot empties.
- End state: the refused call and the message, with its last line, ``consider using `drop` function``, still dim.

**S3.3: Why not?**
- Why not? Because the call at the end of the scope would still happen. The value would be cleaned up twice: once by you, and once by Rust. The second time, it'd be freeing something that's already gone. That's called a double free, and it's a real way for programs to corrupt their own memory.
- *On screen:* two drops on one value: yours, and the one at `}`, marked *illustration*.

*Animation, slide S3-3*
- The hut from outside, in plan on the snow. On "once by you", it's neatly taken down and carried off, leaving a clean rectangle of ground. On the next line of the plan, somebody else puts up a tent there: the memory has been given to something new.
- On "once by Rust", the second demolition arrives for the same rectangle, and goes to work on the tent. `roughenEdges` (its only use) eats into the tent's outline.
- On "corrupt their own memory", it holds there, damaged. End state: the ruined tent, the two drops listed, the words *double free*.

**S3.4: The function that does nothing**
- What you want is a function that's also called `drop`. You pass it the value: `drop(c)`. And the lovely thing is that it has nothing in it. It takes ownership of what you give it, and then it ends. So the value goes out of scope there and then, and it's cleaned up in the normal way.
- *On screen:* `drop(c);`; `pub fn drop<T>(_x: T) {}`, as in the standard library; the output, with *Dropping* in the middle.

*Animation, slide S3-4*
- The hut's porch, seen from the side: a small empty room with a door at each end, labelled `drop`. The value walks in through the first door. There's nothing in there. The first door shuts behind it, and the second never opens.
- On "it's cleaned up", the *Dropping* line prints, between *created* and *dropped before the end of main*.
- The function's empty body, `{}`, is ringed. End state: the porch, the one-line function, the three lines of output.

**S3.5: Exactly once**
- After that, `c` is gone. Try to use it and you get the ordinary error about a moved value. And because it was moved away, Rust doesn't drop it again at the end. So cleanup happens once: never twice, and you can't forget it. The same ownership rules that keep references valid give you that for nothing.
- *On screen:* `println!("{}", c.data);` after `drop(c);`, *for example*; its E0382 line; "once, not twice".

*Animation, slide S3-5*
- The diagram's slot `c` after the move: an outline with nothing in it. A line of code reaches for it, `c.data`, and the compiler's label takes the place of the missing value: `value borrowed here after move`.
- On "doesn't drop it again", the closing brace lights, as it did before, and its check runs down the column of slots. It stops at each full one and goes past the empty outline without stopping.
- End state: the error, the empty outline, the words *exactly once*.

## S4. More than one owner (~0.9 min) *[p. 274]*

**S4.1: Who owns the meeting point?**
- So far every value had one owner, and the owner going away is what cleans it up. Usually you know who that is. But think of a map of places joined by paths. Several paths lead to the same place. Which of them owns it? All of them do. The place has to stay as long as any path leads to it, and it can go when none does.
- *On screen:* one node with three edges leading to it.

*Animation, slide S4-1*
- A walker's map, its ground drawn by `contourLines` (its only use) as a faint background. Three paths are inked in from three edges of the sheet, and they meet at one hut.
- On "which of them owns it", an owner's thick line is tried from the hut to one path, then another, then the third, and each time the other two go grey. On "all of them", all three stay thick.
- On "when none does", the paths are rubbed out one at a time. The hut stays for two of them and goes with the third. End state: a bare map, then the three paths and the hut drawn back in.

**S4.2: `Rc`, and the fire**
- For that there's `Rc`, which is short for *reference counting*. It keeps a count of how many owners a value has, and cleans it up when there are none left. It's like the fire in a hut. The first to arrive lights it. Others come in and share it. Nobody puts it out while someone's still sitting there. Whoever is last to leave does. If you knew beforehand who'd be last, you could simply make them the owner. `Rc` is for when you can't know.
- *On screen:* the hut's fire with a count plate on it.

*Animation, slide S4-2*
- The hut's room, with a stove in the middle, a register by the door, and the first use of the count plate, screwed to the stove. The first walker signs, lights the fire, and the plate reads `1`. Two more come in, each signs a line, and it reads `2`, `3`.
- On "nobody puts it out", one gets up, crosses out their line and leaves: `2`. The fire doesn't change. Then another, and it's `1`.
- On "whoever is last", the third crosses out the last line, the plate reads `0`, and they bank the fire on their way past it. End state: an empty room, `0`. It's tagged *illustration*.

## S5. Sharing a list (~1.6 min) *[pp. 275–276]*

**S5.1: Two lists with one tail**
- Let's use it. This list is built from pairs: each item is a number and a pointer to the rest. `a` is five, then ten, then the end. Now we want two more lists. `b` is three, followed by all of `a`. `c` is four, followed by all of `a`. One tail, and two lists that share it.
- *On screen:* the shared-tail diagram, `a`, `b`, `c`.

*Animation, slide S5-1*
- A trail seen from above with three cairns, `5`, `10` and a closed gate, `Nil`. Its start is labelled `a`.
- On "three, followed by all of `a`", a side path with its own cairn, `3`, comes down from the upper left and joins the trail just before `5`. On "four", one from the lower left, `4`, joins at the same spot.
- A pulse walks down from `b` and another from `c`, one after the other, and both go through `5` and `10`. End state: the trail settles into the memory diagram, two lines arriving at one block.

**S5.2: A box can't do it**
- Suppose the pointer is a `Box`, which owns what it points to and is the only owner. `b` is made from `a`, so `a` has moved into `b`. Then `c` asks for `a` too, and there's no `a` left to give. *Use of moved value*.
- *On screen:* `let b = Cons(3, Box::new(a));`, `let c = Cons(4, Box::new(a));`; the E0382 message.

*Animation, slide S5-2*
- The diagram with one thick line. On "moved into `b`", the line's filled dot slides from `a` to `b`'s block, and `a`'s slot is left as an outline.
- On "`c` asks for `a`", a second thick line starts from `c`, gets as far as the outline, and stops, with its end open.
- The compiler message types on, and its three marks, `move occurs because`, `value moved here` and `value used here after move`, are tied to the three lines of code they name. End state: the message and the unfinished line.

**S5.3: References?**
- Could each item hold a plain reference instead? It could, with a lifetime on the type. But then every piece of a list has to live at least as long as the list does, because nobody in the list owns anything. Build one inside a function and try to return it, and the tail is gone when the function ends. *Cannot return value referencing local variable*.
- *On screen:* `Cons(i32, &'a List<'a>)`; the function and its E0515 line, *for example*.

*Animation, slide S5-3*
- The function drawn as a room with a closing door. Inside, `tail` sits in its own slot. `Cons(3, &tail)` is picked up and carried towards the door, trailing its thin line back to `tail`.
- On "when the function ends", the door begins to shut and stops on the line. `tail` can't come through, and the line can't let go.
- The compiler's line is set along the edge of the door. End state: the list half out, the line caught.

**S5.4: With `Rc`**
- So change the box to an `Rc`. Now `a` is an `Rc` holding the list. To make `b`, we don't give `a` away. We call `Rc::clone` on it, which makes another owner of the same list. The same again for `c`. It compiles, and there's only ever one five and one ten.
- *On screen:* `Cons(i32, Rc<List>)`; the three lines of `main`; `b's tail is a: true`, `c's tail is a: true`, *for example*.

*Animation, slide S5-4*
- In the enum, `Box` is lifted out and `Rc` set in its place. Round the first block of the tail, a frame is drawn with room for a count plate.
- `a`'s thick line is drawn, and the plate reads `1`. On "another owner", `Rc::clone(&a)` lights in the code and a second thick line grows from `b` to the same block: `2`. Then `c`: `3`.
- End state: three thick lines into one block, the plate at `3`, the two `true`s in the terminal.

**S5.5: What a clone costs**
- `clone` often means a full copy, and for a big value that's slow. `Rc::clone` copies none of the data. It adds one to the count, and that's it. You could also write `a.clone()`. People write `Rc::clone(&a)` so that when you're looking for slow copies, you can see at a glance that this isn't one.
- *On screen:* `v.clone()` and `Rc::clone(&r)`, with "same data afterwards?" `false` and `true`, *for example*.

*Animation, slide S5-5*
- Two halves. On the left, `v.clone()`: somebody builds a second hut next to the first, log by log, and they're still at it when the line of narration ends. On the right, `Rc::clone(&r)`: somebody signs one more line in the register. It takes half a second.
- On "that's it", the plate on the right goes from `1` to `2`, and nothing else there has changed.
- On "at a glance", three lines of code go past with one `Rc::clone` among two plain `.clone()`s, and the eye's route skips it: a thin rule runs down the margin and stops only at the plain ones. End state: two huts, one longer register.

## S6. Counting (~1.6 min) *[pp. 276–277]*

**S6.1: Up and down**
- We can ask for the count, with `Rc::strong_count`. After making `a`, it's one. After `b`, two. Then, inside an inner block, `c`: three. The block ends, `c` goes out of scope, and it's two again. Notice that we called something to make it go up. We didn't call anything to bring it down. That's the `Drop` trait again: dropping an `Rc` takes one off the count.
- *On screen:* the program; its four lines: 1, 2, 3, 2.

*Animation, slide S6-1*
- The code on the left, and beside it a graph drawn as steps, its levels 0 to 3. A line moves down the code, and the graph goes up a step at `Rc::new`, at the first `Rc::clone` and at the second. Each step is joined to its line of code, and each prints.
- At the inner closing brace the graph comes down a step by itself.
- On "to make it go up", the three up-steps light with the calls beside them. On "to bring it down", the down-step lights, and beside it there's only `}`. End state: the stepped graph 1, 2, 3, 2, and the output.

**S6.2: Nobody left**
- What the program doesn't show is the end. `b` goes, and the count is one. `a` goes, and it's zero, and now the list is cleaned up. Here's a smaller example where you can see it. Two owners of a fire. The first is dropped: the count goes to one, and nothing else happens. The second is dropped, and the fire is out.
- *On screen:* the `Fire` program, *for example*; its four lines of output.

*Animation, slide S6-2*
- The hut's room, warm, with two names in the register and the plate at `2`. The terminal prints beside it. On "the first is dropped", a name is crossed out, the plate turns to `1`, and the light doesn't change at all.
- On "the second is dropped", the second name is crossed out, the plate turns to `0`, and at that moment `whiteBalance` (its only use) takes the room from firelight to the blue of the snow outside. *the fire is out* prints.
- End state: the cold room, `0`, the four lines.

**S6.3: Count the owners** *(pause beat)*
- `a` is a new `Rc`. `b` is a clone of it. `c` is `b`. And `d` is a reference to `a`. What's the count?
- 4 s.
- Two. The clone made a second owner. `c = b` moved that one from one name to another. And `d` only borrows, so it doesn't own anything.
- *On screen:* the four lines, *for example*; then `count = 2`.

*Animation, slide S6-3*
- The four lines, and four empty slots in the diagram. Then stillness: the question and the ring.
- On "a second owner", thick lines are drawn from `a` and from `b`. On "from one name to another", `b`'s line swings over to `c`, keeping its end on the block, and `b` is left as an outline. On "only borrows", `d` gets a thin line, and it goes to `a`'s slot and not to the block.
- Count the thick lines: two, and the plate agrees. End state: the diagram, `count = 2`.

**S6.4: Look, but don't change**
- There's a limit. Through an `Rc` you can read the value, but not change it. With several owners, one of them could change it while another was in the middle of using it, and that's the very thing the borrowing rules are there to stop. One more limit: an `Rc` stays in one thread. Its count isn't built for two threads changing it at once, so the compiler won't let you send one across.
- *On screen:* `a.push_str(" of the day");` and its E0596 line, *for example*; ``cannot be sent between threads safely``.

*Animation, slide S6-4*
- The hut's menu board: one word, `soup`, with three walkers reading it from three sides. One of them takes out a piece of chalk to add *of the day*. The other two are half way through the word. The chalk is stopped a little short of the board by the compiler's line, ``cannot borrow data in an `Rc` as mutable``.
- On "one thread", a second hut stands across a gorge with no bridge. The register's page is held out towards it, and the second message is written across the gap.
- End state: the untouched board, the two messages.

## S7. Close (~0.3 min)

**S7.1: Once, by the last one out**
- So you never have to remember to clean up. Every value goes once, at the end of its scope, or sooner if you pass it to `drop`. The `Drop` trait says what that means for your type. And if a value needs several owners, `Rc` counts them, and leaves the cleaning up to the last one out.
- *On screen:* "once"; "at the end of its scope"; "by the last owner".

*Animation, slide S7-1*
- The hut from the title (callback to S0-2), seen from outside at dusk with smoke from its chimney. Two walkers leave by two paths. The window stays lit.
- On "the last one out", a third comes out and pulls the door to. The window goes dark, the smoke thins and stops, and the cord's four fittings (callback to S1-2) click shut in order.
- End state: the dark hut in the snow, with three sets of tracks leading away, and the three short lines.

---

# PART 3 · *Changed from the Inside* (~12 min)

## S0. Cold open (~0.5 min) *[pp. 277–279]*

**S0.1: Not `mut`, and it changed**
- Here's a value called `list`. There's no `mut` on it. By everything you know about Rust, it can't change. Then we push a number onto it, and its contents change anyway, and the compiler doesn't mind. Nothing's been broken. The rules are the same. They're being checked at a different time.
- *On screen:* `let list = RefCell::new(vec![1, 2, 3]);`; `list.borrow_mut().push(4);`; `RefCell { value: [1, 2, 3, 4] }`, *for example*.

*Animation, slide S0-1*
- The front of an aquarium tank, seen from the visitors' side. `barrelDistortion` (its only use) bends the view slightly at the edges, as thick glass does. Three small fish, `1`, `2`, `3`, hang in the water. A hand pressed to the glass gets no further.
- On "push a number", the view goes round to the back of the tank, the distortion clears, and a hatch above the water is open. A keeper lowers in a net and lets go a fourth fish, `4`.
- End state: back at the front, four fish, and glass that was never opened.

**S0.2: Title**
- Title "Changed from the Inside"; subtitle "`RefCell`, reference cycles and weak pointers".
- *On screen:* the title card.

*Animation, slide S0-2*
- A long dark gallery with a row of tank windows. The lights in the tanks come up one at a time from left to right, and the title is in the window frames, one word to a window, as if written on the water behind.
- The subtitle is on the brass rail in front. A few slow bubbles; nothing else moves.

## S1. The rules, checked later (~2.2 min) *[pp. 277–278]*

**S1.1: Before it runs**
- You know the borrowing rules. At any moment, a value has either one mutable reference, or any number of shared ones, never both. And a reference must always point at something that exists. With ordinary references the compiler checks all this before the program ever runs. So mistakes show up early, and checking costs nothing while it runs. That's the right choice nearly all the time.
- *On screen:* "many readers"; "or one writer"; "checked when you compile".

*Animation, slide S1-1*
- The gallery in front of one tank. On "any number of shared ones", visitors fill the rail, all looking. On "one mutable", the blind comes down over the visitors' side, and one keeper is at the back with the hatch open. The two states change places twice, and never overlap.
- On "before the program ever runs", both states are seen to be drawings on an inspector's plan, with the building itself still dark behind it. The plan is stamped with a date, and the date is before opening day.
- End state: the approved plan, the two states side by side on it.

**S1.2: Correct, and still refused**
- But reading code can only tell you so much. Here's a list with two numbers in it. We take a mutable reference to the first, and one to the second. They're different numbers, so nothing can go wrong. And it's refused: *cannot borrow `v` as mutable more than once*. The compiler sees two borrows of `v`, and it can't work out in general that two positions are different. When it isn't sure, it says no. That's called being conservative. Turning away a correct program is a nuisance. Letting in a wrong one would mean you couldn't trust any of them.
- *On screen:* `&mut v[0]` and `&mut v[1]`, *for example*; the E0499 line.

*Animation, slide S1-2*
- The two lines of code, sharp. On "the compiler sees", `regionBlur` (its only use) softens just the two index brackets, `[0]` and `[1]`, so that what's left to read is `&mut v` and `&mut v`. The error's two underlines are drawn under exactly those.
- On "in general", the soft patches hold a `?` each.
- On "a nuisance", the effect clears and a small balance sheet is written under it: *correct, refused: annoying*; *wrong, accepted: never*. End state: the sharp code, the message, the two lines.

**S1.3: `RefCell`**
- `RefCell` is for those times. It owns one value, and it keeps the very same rules. But it checks them while the program is running, at the moment you ask for a reference. Follow the rules and it lets you through. Break them, and you don't get a compiler error. Your program panics.
- *On screen:* "same rules"; "checked while it runs"; "break them ⇒ panic".

*Animation, slide S1-3*
- The inspector's plan from S1-1 is folded and put in a drawer. In its place an attendant sits by the tank's hatch, on a tall stool, with a small board in front of them: *readers 0, writer no*.
- On "at the moment you ask", a keeper walks up and asks, and the attendant looks at the board, then lifts the bar. On "break them", another asks while the board says *writer yes*. The bar stays down and a red lamp comes on over the whole gallery.
- End state: the attendant, the board, the lamp off again. The board is this video's sign for a `RefCell`'s count.

**S1.4: Interior mutability**
- This has a name: interior mutability. From the outside the value is immutable. Inside, it can change. To do that, a `RefCell` contains a little unsafe code. That's code where the programmer has checked the rules instead of the compiler. But it's wrapped up, and what you can reach from outside is safe to use.
- *On screen:* "outside: can't change"; "inside: can, with a check".

*Animation, slide S1-4*
- The tank is sliced down the middle and the halves drawn apart, showing three layers: the sealed glass, a narrow keepers' passage, and the water. Each is labelled as it's spoken. The passage has a lamp and a warning stripe: *unsafe, checked by hand*.
- On "wrapped up", the halves come together again and the stripe can't be seen from anywhere outside. Only the hatch shows, with the attendant at it.
- End state: the closed tank, two labels.

**S1.5: Which one?**
- So here are three smart pointers, side by side. `Box`: one owner, and borrows are checked when you compile. `Rc`: many owners, who can only read. `RefCell`: one owner, who can read or write, and it's checked as the program runs. Neither of the last two can be shared between threads.
- *On screen:* a three-row table: owners; read or write; when it's checked.

*Animation, slide S1-5*
- Three tanks of one size, in a row, each with its name on the plinth. The table is filled in by what's put round them, a column at a time.
- On "owner", keepers with keys stand behind: one, three, one. On "read or write", a net hangs beside the first and the third, and none by the second. On "checked", a plan is pinned to the first two, and the attendant sits by the third.
- The drawings then settle into the table's cells as words. End state: the table.

## S2. When you need it (~1.6 min) *[pp. 278–282]*

**S2.1: A library that sends warnings**
- When would you want this? Here's a real case. We have a small library. It watches a number against a maximum, say how much of your quota you've used, and sends a warning at 75 per cent, at 90, and at 100. It doesn't know how to send it. That's up to whoever uses it. All it asks for is something that has a `send` method, and `send` takes a shared reference to itself.
- *On screen:* `trait Messenger { fn send(&self, msg: &str); }`; the three warnings' limits.

*Animation, slide S2-1*
- An overflow gauge on the side of a tank: a tall glass tube with three marks, 75, 90 and 100. The water in it rises with `value`. At each mark it lifts a small float, and a wire from the float runs to a socket on the wall, labelled `Messenger`.
- On "that's up to whoever uses it", three different things are plugged in and taken out again: a bell, a loudspeaker, a telephone.
- On "a `send` method", the socket is seen close, with its shape given by the trait's one line. `&self` is lit. End state: the gauge at 80, an empty socket.

**S2.2: Testing it**
- How do you test that? Setting the value doesn't return anything we could check. What we want to know is whether the right message was sent. So for the test we plug in a stand-in. It doesn't send anything. It just writes down what it was asked to send, and afterwards we read its notes. That's called a mock object. Like a stunt double, it takes the real one's place.
- *On screen:* `struct MockMessenger { sent_messages: Vec<String> }`; the test: `set_value(80)`, then `len()` should be `1`.

*Animation, slide S2-2*
- The gauge's wire is plugged into a plain wooden box the size of the loudspeaker, with a roll of paper in it and a pen. On "writes down", the water goes to 80, the float lifts, and the pen is seen to swing down towards the paper. It stops just above it, for the moment.
- On "we read its notes", the test's last line is written beside it: *one message?*, with the answer left blank.
- End state: the stand-in plugged in, the pen raised, the blank.

**S2.3: It isn't allowed to write**
- And it doesn't compile. `send` is given a shared reference to the mock, so it can't change it, not even to add a line to its own list. The compiler suggests making it a mutable reference, in the trait as well. But then everyone who uses the library would have to change, only to suit our test. The design was right. It's the test that has to find a way.
- *On screen:* `self.sent_messages.push(…)`; the E0596 message with its suggestion.

*Animation, slide S2-3*
- The stand-in again. A sheet of glass lies between the pen and the paper: `&self`. The pen comes down and clicks on it. The compiler's line appears, underlined where the pen touches: `self.sent_messages`.
- On "the compiler suggests", `&mut self` is offered to the wall socket. As it comes near, the socket's shape would change, and the bell, the loudspeaker and the telephone all come loose together. It's withdrawn, and they seat again.
- End state: the glass still there, the trait's line unchanged.

**S2.4: Put it in a `RefCell`**
- So put the list in a `RefCell`. `send` still takes a shared reference, just as the trait says. But now, inside, it can call `borrow_mut`, get a mutable reference to the list, and push. In the check at the end we call `borrow` to read it. The test passes: one message.
- *On screen:* `sent_messages: RefCell<Vec<String>>`; `.borrow_mut().push(…)`; `.borrow().len()`; `1 passed`.

*Animation, slide S2-4*
- `RefCell<` and `>` close round the field's type in the code. On the stand-in, the glass gets a hatch in it, with the attendant's board beside it, small.
- On "`borrow_mut`", the hatch lifts, the pen goes through and writes *Warning: You've used up over 75% of your quota!*, and the hatch drops behind it. On "`borrow`", the paper is read through the glass.
- The blank from S2-2 fills in: `1`. The terminal prints `1 passed`. End state: the note, the closed hatch, the green line.

## S3. Keeping count (~2.0 min) *[pp. 282–283]*

**S3.1: `Ref` and `RefMut`**
- How does it check? `borrow` doesn't give you a plain reference. It gives you a small smart pointer called a `Ref`, and `borrow_mut` gives you a `RefMut`. You use them like references. But the cell counts how many are out. When one goes out of scope, it's handed back, and the count goes down by itself.
- *On screen:* `borrow()` ⇒ `Ref<T>`; `borrow_mut()` ⇒ `RefMut<T>`; the board.

*Animation, slide S3-1*
- The attendant's board seen large: a row of numbered hooks with a visitor's pass on each, and one larger hook with a single red pass, *writer*. On "gives you", a pass comes off its hook, and its owner clips it on: `Ref`. The board reads *readers 1*.
- On "counts how many are out", a second goes: *readers 2*. On "handed back", a closing brace lights in the code, and the pass flies back to its own hook on a spring reel.
- End state: the board with one pass out, its hook empty.

**S3.2: Readers first**
- Watch it. Two borrows, both reading: that's fine. Can I write now? `try_borrow_mut` asks without panicking, and the answer's no. Drop both readers, ask again, and it's yes. It's the same rule you know, many readers or one writer. Only now you can ask about it.
- *On screen:* the program, *for example*; `can write now? false`, `can write now? true`.

*Animation, slide S3-2*
- A strip of time runs left to right under the code. `one` and `two` are drawn as two bars on it as their lines light. On "can I write now", a probe is let down onto the strip, touches both bars, and comes back with `false`.
- On "drop both", the bars end one after the other. The probe goes down again, finds the strip clear, and comes back with `true`.
- End state: two bars, two probes, two answers in the terminal.

**S3.3: Two writers**
- Now break the rule on purpose. Go back to the stand-in, and in `send` ask for two mutable borrows in the same block. It compiles without a word. The mistake is there, but the compiler has left it to the cell. Run the test, and the second `borrow_mut` panics: *RefCell already borrowed*.
- *On screen:* `one_borrow`, `two_borrow`; the terminal: `panicked at src/lib.rs:63:53:`, `RefCell already borrowed`.

*Animation, slide S3-3*
- Both lines of code in view, and a green *compiled* that holds just long enough to be uncomfortable. The first writer's hand goes through the hatch to the list.
- On "the second", another hand reaches in. For a few frames `chromaticAberration` (its only use) pulls the list into two coloured copies, one under each hand: the thing that must never be allowed. It's cut short: the hatch comes down, the lamp goes red, and the list is single and whole again.
- The terminal prints the panic, with `63:53` tied to the second `borrow_mut`. End state: one list, unharmed, and the message. The thread's number is trimmed.

**S3.4: Read, then push** *(pause beat)*
- This one catches people. With plain references: borrow a list, print its length, then push to it. That compiles and runs. Now the same thing with a `RefCell`: borrow, print the length, `borrow_mut`, push. What happens?
- 4 s.
- It panics. With a plain reference, the compiler sees you've finished with it after the print. But a `Ref` is a value with a drop, so it lives to the end of its block, whether you use it again or not. The cell still has a reader. Put the reading in a block of its own, and it works.
- *On screen:* the two programs side by side, *for example*; then their outputs; then the version with the inner block.

*Animation, slide S3-4*
- The two programs, line for line. Then stillness: the question and the ring.
- On "sees you've finished", a bar beside the left program runs from the borrow to the print and stops. On "to the end of its block", the bar on the right runs on past the push to the closing brace, and the push's line falls inside it. It turns red there.
- On "a block of its own", two braces slide in round the right-hand borrow and print, the bar is cut back to the inner brace, and the push is clear. `RefCell { value: [1, 2, 3, 4] }` prints. End state: two short bars, two working programs.

**S3.5: What you pay**
- So there's a price. You find the mistake later: maybe in a test, maybe when the program's already in use. And there's a small cost each time, to keep the count. And it can't be shared between threads. Try it, and the compiler stops you. Use it when you're sure your code keeps the rules and the compiler can't see that it does.
- *On screen:* "found later"; "a small cost, every borrow"; "not shared between threads".

*Animation, slide S3-5*
- A time line for one mistake, with three stations along it: *compile*, *test*, *in use*. A small leak at the first is a drip that's wiped up with a cloth. The same leak found at the second has made a puddle. At the third, visitors stand in it.
- On "a small cost", the attendant moves one pass on the board and back, a tiny fixed motion, repeated with each borrow.
- On "between threads", the compiler's line about `RefCell<i32>` is shown alone for a moment. End state: the three stations and the three phrases.

## S4. Shared, and it can change (~0.7 min) *[pp. 283–284]*

**S4.1: Two layers**
- Here's where it gets really useful. `Rc` lets a value have many owners, but they can only read. `RefCell` has one owner, who can change what's inside. Put a `RefCell` in an `Rc`, and you get a value with many owners, any of whom can change it. The order matters. The count of owners is on the outside, the check on borrowing is on the inside.
- *On screen:* `Rc<RefCell<i32>>`, with its two layers labelled.

*Animation, slide S4-1*
- The type is built from the middle out, in large mono with the drawing above it. `i32`: some water with a `5` in it. `RefCell<…>`: the tank closes round it, with its hatch and board. `Rc<…>`: the tank is set on a plinth with a count plate, and three thick lines arrive at it.
- On "the order matters", the labels are read inwards: *who owns it*, *who's using it*, *the value*. A thin rule ties each to its part of the type.
- End state: the type and the tank, with three labels.

**S4.2: One change, seen by all**
- `value` is a five, shared like that. Our list `a` holds it. `b` and `c` are two more lists, and they both end with `a`. Now add ten through `value`. Print all three lists, and each of them shows fifteen. We changed it once. There was only ever one of it.
- *On screen:* `*value.borrow_mut() += 10;`; the three lines of output.

*Animation, slide S4-2*
- Three windows, `a`, `b` and `c`, look into the gallery from three sides, and behind them all is one tank with a `5`. `b` and `c` each have a small tank of their own in front, `3` and `4`.
- On "add ten", the keeper reaches through the hatch and the number changes to `15`. `wave` (its only use) goes out from that point across the water and reaches the three windows at the same moment, and each one's reflection of the number turns over to `15`.
- The three lines print, with the `15`s in one column lit. End state: one tank, three windows, three `15`s.

## S5. Cycles (~2.0 min) *[pp. 284–286]*

**S5.1: Leaks are allowed**
- There's a trap in this, though. Rust promises you'll never use memory that's been freed. It does not promise that all memory gets freed. Memory that's never given back is called a leak, and a leak is safe. It's wasteful, but nothing goes wrong until you run out. It's hard to make one by accident in Rust. But with `Rc` and `RefCell` together you can do it in two lines.
- *On screen:* "never used after it's freed: promised"; "always freed: not promised".

*Animation, slide S5-1*
- The concrete floor of the pump room, dry, with the two sentences painted on it. On "a leak", a dark patch spreads from under one tank, drawn by `liquidContours` (its only use) as slow curved bands. It creeps round the feet of the other tanks and touches nothing else.
- On "until you run out", the gauge of the main supply on the wall is seen to be a little lower than it was.
- End state: the patch held still with its edge at the second sentence, the gauge down by a third.

**S5.2: Two lists, so far so good**
- An `Rc` counts its owners, and the value goes when the count is zero. Take two list items. `a` holds five, and the end. `b` holds ten, and then `a`. So `a` has two owners: the name `a`, and `b`. Its count is two, and `b`'s is one. The pointer in each item sits in a `RefCell`, so we can change where it points.
- *On screen:* `Cons(i32, RefCell<Rc<List>>)`; the memory diagram; `a` count 2, `b` count 1.

*Animation, slide S5-2*
- The memory diagram, plain: names on the left, blocks `5` and `10` on the right, each with its count plate. Lines are drawn as they're spoken, and a plate changes only when a line arrives: `a` at `1`; then the line from `10` to `5`, and it's `2`; `b` at `1`.
- On "change where it points", the far end of the line leaving `5`, which now goes to `Nil`, is drawn with a small movable fitting on it.
- End state: the diagram, `2` and `1`, and the four lines of output that say so.

**S5.3: Closing the ring**
- Now use that. A small method called `tail` gets us to the pointer in `a`. Change it so that it points to `b`. `b` already points to `a`. They each own the other, and we've made a ring. Both counts are two.
- *On screen:* `if let Some(link) = a.tail() { *link.borrow_mut() = Rc::clone(&b); }`; `b rc count after changing a = 2`, `a rc count after changing a = 2`.

*Animation, slide S5-3*
- The two blocks are now two tanks, each with a pump (the diagram's lines stay, drawn as pipes). Each tank's pump is worked by the water that the other one sends. The line from `5` is unhooked from `Nil`, swings across and is connected to `10`.
- As it connects, both pumps start, each driven by the other. The plate on `b` goes to `2`, and the two lines print.
- End state: water going round and round between two tanks.

**S5.4: Who gets cleaned up?** *(pause beat)*
- So `a` and `b` own each other, and both counts are two. `main` ends, and the names `a` and `b` go away. Which of the two values is cleaned up?
- 4 s.
- Neither. Dropping the name `b` takes its count from two to one. Dropping `a` does the same. One isn't zero. Each is kept alive by the other, and there's no name left in the program that leads to either. They'll stay there until it ends.
- *On screen:* the diagram with both plates; then `cycle:`, `end of main`, with nothing between them, beside `no cycle:`, `b drained`, `a drained`, *for example*.

*Animation, slide S5-4*
- The two tanks, pumps stopped for the pause, both plates at `2`. Then stillness: the question and the ring.
- On "takes its count from two to one", the line from the name `b` is taken away, and the plate turns to `1`. Then `a`. The pumps start again.
- On "no name left", `saturation` (its only use) drains the colour out of the two tanks and leaves everything else alone. The water still goes round in grey.
- The two outputs print side by side. End state: two grey tanks, `1` and `1`, and an output with nothing in it.

**S5.5: Round and round**
- You'll meet the same ring if you try to print the list. `a` prints `b`, which prints `a`, which prints `b`, until the program runs out of stack and is stopped.
- *On screen:* `Cons(10, RefCell { value: Cons(5, RefCell { value: Cons(10, …`; `thread 'main' has overflowed its stack`.

*Animation, slide S5-5*
- The real output is typed along one line, and the line is laid round the ring: `Cons(10` on one side, `Cons(5` on the other. It laps itself, each time a little further out, and the typing speeds up.
- With each lap a level is added to a stack of thin plates at the side. When the top plate touches the frame's edge, everything stops, and the last line prints: *has overflowed its stack*.
- End state: a wound-up coil of text, a full stack, one red line. It's labelled *output trimmed*.

**S5.6: What to do about it**
- Rust won't find this for you. It's a mistake in your design, so it takes tests and careful reading to catch. The usual cure is to ask, of each pointer, whether it really needs to own. If one pointer in every ring only points, and doesn't own, then the ring can't keep itself alive.
- *On screen:* the ring with one line dashed; "does this one need to own?"

*Animation, slide S5-6*
- The ring of two, drawn plain. A question mark goes round it and stops at each line in turn. At the second, the solid line breaks up into dashes: the sign for a weak pointer, from now on.
- The names are taken away again. `a`'s plate goes to `0`, its block goes, and with it the line it was holding, so the other plate goes to `0` too. The ring comes apart from that one place.
- End state: an empty frame with the dashed line's outline, and the question. It's tagged *illustration*.

## S6. `Weak` (~2.8 min) *[pp. 286–289]*

**S6.1: A pointer that doesn't hold on**
- That pointer is called `Weak`. You get one from an `Rc`, with `Rc::downgrade`. An ordinary clone is a strong reference, and it adds to the strong count. A weak one adds to a separate count, the weak count, and that one doesn't keep anything alive. So the value may be gone by the time you want it. That's why you have to ask. `upgrade` gives you `Some`, with a real `Rc` in it, or `None`.
- *On screen:* `Rc::downgrade(&strong)`; `strong = 1, weak = 1`; `Some(5)`, then `None`, *for example*.

*Animation, slide S6-1*
- Two rooms with an intercom between them, its wire drawn as the dashed line. The count plate on the far room has its second number for the first time, in slate: `1 | 1`.
- On "you have to ask", the button is pressed, and a light comes on in the far room: `Some(5)`. The line is solid while the light's on, and dashed again after.
- On "or `None`", the strong line has been taken away and the room has been cleared. The button's pressed, there's only a hum, and the panel shows `None`. End state: the intercom, the two answers.

**S6.2: A tree**
- Let's see it do a job. A tree is made of nodes. Each has a value and a list of its children. The children are held by `Rc`, so a node owns them, and our own variables can own them as well. The list is in a `RefCell`, so we can add to it. Here's a leaf with three in it, and a branch with five, whose only child is the leaf. From the branch you can get to the leaf. From the leaf there's no way back.
- *On screen:* `struct Node { value: i32, children: RefCell<Vec<Rc<Node>>> }`; the two nodes.

*Animation, slide S6-2*
- The type `RefCell<Vec<Rc<Node>>>` is opened from the outside in, one layer per phrase, each lifting off with its reason: *so we can add to it*, *as many as you like*, *owned, and shared*.
- Then the two nodes: `5` above, `3` below. A thick line is drawn from a place in `5`'s list down to `3`, and another from the variable `leaf`.
- On "no way back", a light at `3` looks for an upward line and there's none. End state: the two nodes, two thick lines into the leaf.

**S6.3: Who should own whom?**
- We'd like the leaf to know its parent. If that were an `Rc`, the branch would own the leaf and the leaf would own the branch: a ring. So ask who should own whom. Drop a branch, and its leaves should go too. Drop a leaf, and the branch should stay. So parents own children, and children only know their parents. The pointer up is a `Weak`.
- *On screen:* `parent: RefCell<Weak<Node>>` added to the struct.

*Animation, slide S6-3*
- The two nodes. On "a ring", a thick line is tried from `3` up to `5`, the loop closes in red, and it's taken off.
- On "drop a branch", `5` is lifted away and `3`, hung from it by the thick line, goes with it. Both are put back. On "drop a leaf", `3` is unhooked and taken away, and `5` doesn't move. Back again.
- On "only know their parents", the dashed line is drawn up from `3` to `5`, and the `parent` field types into the struct. End state: one thick line down, one dashed line up.

**S6.4: Finding the parent**
- In code, the leaf starts with an empty `Weak`. Ask for its parent and you get `None`. Make the branch, with the leaf as its child. Then set the leaf's parent to a downgraded pointer to the branch. Ask again, and there it is: the node with five in it. And the printout ends. Where the old one went round for ever, a weak pointer just prints as the word *Weak*, in brackets.
- *On screen:* `*leaf.parent.borrow_mut() = Rc::downgrade(&branch);`; `leaf parent = None`; `leaf parent = Some(Node { value: 5, parent: RefCell { value: (Weak) }, …`.

*Animation, slide S6-4*
- The intercom from S6-1 (callback) is mounted at `3`, its wire ending in the air. It's pressed on "ask for its parent": `None`.
- On "set the leaf's parent", the line of code runs, and the end of the wire travels up and is fixed to `5`. It's pressed again, and `5` lights: `Some(…)`.
- The long output line is then laid out over the tree, each part on the node it describes. At the leaf's `parent` it comes to `(Weak)` and stops there. End state: the tree with its output on it, *output wrapped*.

**S6.5: One weak left** *(pause beat)*
- Last, the counts. This time the branch is made inside an inner block. While it's alive, the leaf has two strong owners, the variable and the branch. The branch has one strong, and one weak, from the leaf. Now the block ends, and the variable `branch` goes. The leaf still has its weak pointer. Is the branch dropped?
- 4 s.
- Yes. The strong count went to zero, and that's all that matters. The weak count isn't asked. With the branch gone, its hold on the leaf goes too, and the leaf is back to one.
- *On screen:* the table of counts; then `node 5 dropped`, `leaf strong = 1, weak = 0`, *for example*.

*Animation, slide S6-5*
- The tree with both plates filled in: leaf `2 | 0`, branch `1 | 1`. Each number is tied to the line it counts. Then stillness: the question and the ring.
- On "went to zero", the variable's line goes, and the branch's plate reads `0 | 1`. The gold `0` is ringed. The slate `1` is greyed out as it's passed over. `5` goes, and `node 5 dropped` prints.
- On "back to one", its thick line to the leaf goes with it, and the leaf's plate turns to `1 | 0`. End state: the leaf alone, its dashed line ending in nothing.

**S6.6: Nothing dangling**
- And the leaf's pointer to its parent? It isn't left pointing at freed memory. Ask it, and it says `None`. Because the answer is an `Option`, Rust makes you deal with that case. You get pointers in both directions, no leak, and nothing that points at something that isn't there.
- *On screen:* `leaf parent = None`; a `match` with its two arms, *illustration*.

*Animation, slide S6-6*
- The leaf's dashed line reaches up to the place where `5` was. In another language, the place would already hold something else: a wrong shape fades in there, and the line nearly touches it. It's struck out with the word *never*.
- The line turns instead into the word `None`, and the word drops into one of two slots, `Some(parent)` and `None`, both of which have to be filled before the code will close.
- End state: both arms written, `leaf parent = None`.

## S7. Close (~0.4 min)

**S7.1: Who owns, and who only looks**
- So `RefCell` keeps the rules you know, and checks them while the program runs. That lets a value change inside when it can't from outside. With `Rc` round it, many owners can share something that changes. Just watch for rings. Decide which pointers own and which ones only look, and make the ones that only look weak.
- *On screen:* "`RefCell`: the same rules, checked later"; "`Rc<RefCell<…>>`: shared, and it can change"; "`Weak`: looks, doesn't own".

*Animation, slide S7-1*
- The gallery from the title (callback to S0-2), with three windows lit. On "checks them while the program runs", the attendant sits by the first (callback to S1-3). On "many owners", three visitors share the second. In the third, two small tanks are joined by one pipe and one dashed wire.
- On "watch for rings", the dashed wire flickers once and holds.
- The three lines settle on the brass rail, one under each window. End state: three windows, three lines.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **`RefCell`'s panic message has changed.** The source prints `already borrowed: BorrowMutError`. Today it's `RefCell already borrowed`. S3.3 and S3.4 of Part 3 show today's.
2. **Other messages that differ from the print:**
   - E0614 (`*y` on a `MyBox`) now carries the label `can't be dereferenced`; the print has bare carets;
   - E0040 (`c.drop()`): the suggestion is shown as a removed and an added line, `- c.drop();` and `+ drop(c);`, where the print has one line with `+++++ ~`;
   - E0596 on the mock: the label ends `so it cannot be borrowed as mutable` (print: `so the data it refers to cannot be borrowed as mutable`);
   - E0382 on the shared tail now adds a note suggesting `Clone`; it's trimmed on screen, labelled *output trimmed*;
   - E0277 (`assert_eq!(5, y)`) lists other types that implement `PartialEq`; trimmed the same way. The print's `{integer} ==&{integer}` is missing a space.
   - Panic lines carry the thread's number. `check.py` normalises it to `(TID)`, and it's left out on screen.
3. **Line numbers.** The panic is at `src/lib.rs:63:53` and the mock's error at `61:13`; the print says `60:53` and `58:13`. The print breaks three long lines of the listing in two, which its own line numbers don't count. The cases here keep the print's line breaks, so the numbers on screen match the code on screen. In the same way `c.drop()` is at `19:7` (print: `16:7`).
4. **A `List` is 16 bytes, not 12.** The source says any `List` value takes "the size of an i32 plus the size of a box's pointer data". That's 4 + 8, but alignment adds 4 bytes of padding. `list_size` prints 16. S3.7 of Part 1 says so. The order of the number, the padding and the pointer isn't promised, so the drawing is labelled *one possible layout*.
5. **`Nil` doesn't take less room.** "It needs less space on the stack than the Cons variant" is true of what the variant holds, not of a value: every `List` value has the same size, `Nil` included. The narration doesn't repeat it.
6. **`Message` is 24 bytes** (`message_size`), the size of its largest variant, because the tag fits in unused bit patterns of the `String`. The source's rule, "the largest of its variants", leaves the tag out, and an enum can need extra room for it. S3.3 is worded for this enum: "twenty-four is enough for any of them".
7. **"The `drop` function in Rust is one particular destructor"** (p. 273) means the trait's *method*. `std::mem::drop` is an ordinary function with an empty body. S3.2 and S3.4 of Part 2 keep them apart.
8. **`RefCell` and threads.** The source says you get a compile-time error "if you try using it in a multithreaded context". It can't be *shared* between threads (`cell_thread`), but it can be *moved* to one (`cell_moved_thread` compiles and prints 6). The narration says "shared".
9. **"The runtime checks … protect us from data races"** (p. 284): a data race needs two threads, and a `RefCell` can't be shared between threads at all. Not repeated.
10. **"Cleaned up" with weak pointers left.** When the strong count is zero the value is dropped, but the block of memory itself is kept until the weak count is zero too. S6.5 of Part 3 says only that the branch is *dropped*, which is right. Don't add "its memory is freed".
11. **The real `Box`** isn't just a one-field tuple struct: it has a second, hidden field for the allocator. The narration doesn't claim otherwise.
12. **Claims checked rather than taken on trust:**
    - moving a box leaves its data where it was (`box_move`: the same address before and after);
    - `deref` is called once for one `*` (`mybox_trace`);
    - both lists really share one tail (`share_same`, with `Rc::ptr_eq`);
    - `Rc::clone` doesn't copy the data, and `Vec`'s `clone` does (`rc_clone_kinds`);
    - the cycle really is never dropped (`cycle_leak`), and printing it ends in a stack overflow (`cycle_print`, exit by signal).
13. **Added and compiled for the videos** (*for example*):
    - Part 1: `message_size`, `list_size`, `box_move`, `box_trait`, `box_copy`, `mybox_trace`, `mybox_byvalue`, `hello_noderef`, `hello_three`, `hello_len`, the three `derefmut` cases, `mybox_stack`;
    - Part 2: `drop_scope`, `drop_moved`, `drop_boxed`, `drop_after`, `share_ref`, `share_same`, `rc_last`, `rc_quiz`, `rc_clone_kinds`, `rc_mutate`, `rc_thread`;
    - Part 3: `cell_opening`, `two_items`, `cell_counts`, the three read-then-push programs, `cell_thread`, `cell_moved_thread`, `cycle_leak`, `weak_basics`, `tree_dropped` (the source's program with a `Drop` added).
    - Not compiled, drawn only and tagged *illustration*: the grey `// drop(c) goes here`, the two comment lines in S2-1, and `let guard = …` in S3-1 (Part 2); the `match` in S6-6 (Part 3). `pub fn drop<T>(_x: T) {}` is quoted from the standard library's documentation.
14. **`check/check.py`:** 63 cases, each in a scratch copy, 63/63 match. Run with `python3 check/check.py`, with `--update` to re-record, or with case names to run a few. `cycle_print`'s runaway line is cut to its first 160 characters. No `target/` folders are left in `check/`.

## Appendix B: Pronunciation (ElevenLabs)
- `Box<T>` "box"; `Box::new` "box new"; `MyBox` "my box"; `Rc` "R-C"; `Rc::clone` "R-C clone"; `Rc::downgrade` "R-C downgrade"; `RefCell` "ref cell"; `RefMut` "ref mute"; `Weak` "weak".
- `Deref` "dee-ref"; `DerefMut` "dee-ref mute"; `*y` "star y"; `&` "ampersand"; `deref coercion` "dee-ref co-er-shun".
- `&mut` "and mute" only in a code reading; otherwise "a mutable reference". `mut` "mute".
- `borrow_mut` "borrow mute"; `try_borrow_mut` "try borrow mute"; `strong_count` "strong count"; `a.clone()` "a dot clone"; `self.0` "self dot zero"; `c.drop()` "c dot drop".
- `Cons` "cons" (rhymes with "bonds" without the d); `Nil` "nil"; Lisp "lisp".
- A lone `a`, `b`, `c`, `d`, `x`, `y`, `v` is said as its letter. Check every sentence that starts with `a`: write "The list `a`" if the voice reads it as the article. The densest places are Part 2 S5.1, S6.2, S6.3 and Part 3 S4.2, S5.2–S5.5.
- `&str` "a string slice"; `String` "string"; `Vec` "vec"; `i32` isn't read aloud.
- Don't open a sentence with "Impl" or "Deref" alone; the voice may swallow it. Error codes are shown, not read.
- `len` "len" (as in "lend" without the d).

## Appendix C: Build plan
- **Projects:** three Remotion projects, `part1/video` to `part3/video`, from the Rust series kit. Copy the kit from `products/too-much-in-main`, where the compiler card, the orange lifetimes and the caption fix are current.
- **New shared component: the memory diagram** (stack slots, heap blocks, and lines of three kinds: owning, borrowing, weak) with the count plate. Build it once, in Part 1, with the plate as an option, and copy it into Parts 2 and 3. Lines must be able to swing from one end point to another, retract, and change kind.
- **New drawings:**
  - Part 1: bench and storeroom shelf, pull-along duck, wooden box with fittings, tin wind-up toy and star key, packing carton and bars, marble run, glue pot;
  - Part 2: hut outside, hut inside (stove, table, lamps, register, cord), passage with two lamps, porch, walker silhouettes, contour map;
  - Part 3: gallery with tank windows, one tank in section, the attendant and board, overflow gauge, the stand-in recorder, two pumped tanks, the intercom.
- **Effect notes:**
  - `skew` has to start from 0 and end on the angle of a box face drawn in the same projection.
  - `longShadows` goes on the block's own layer, above a dark backing.
  - `scale` is stepped three times by its parameters; don't also animate the camera in that slide.
  - `lensBlur` works on two layers, one for the ring and one for the five, with opposite amounts.
  - `mirror` reflects half of its layer, so the layer is the block and an empty strip below it, and nothing with text on it.
  - `halftone` goes on a still picture of the box, sampled in colour.
  - `lightLeak` runs on a copy layer at reduced opacity behind a soft mask (REMOTION_GUIDE, section 8).
  - `contourLines` draws its own random ground, so the paths are drawn over it and don't follow it.
  - `roughenEdges` goes on the tent's layer alone.
  - `regionBlur` blurs inside its rectangle: two small ones, over the two index brackets, taken from `rustGeom`.
  - `chromaticAberration` needs a dark backing under the list and lasts about a third of a second.
  - `liquidContours` is masked to the patch's outline; the outline does the creeping.
  - `saturation` acts on the two tanks' layer only.
- **Values:** all outputs come from `check/expected/*.txt`, and every count plate is driven by the numbers in the table in section 0. Nothing is typed by hand.

## Appendix D: Decisions and cuts
1. **Split in three,** as the material divides: a pointer and how to see through it; cleanup and shared ownership; changing inside, and the trouble that can bring. Part 3 is the longest, because cycles only make sense once `Rc` and `RefCell` have been put together.
2. **Two kinds of drawing.** The memory diagram carries every claim about who points at what. The worlds only carry the idea behind it. Where they'd say the same thing, the diagram is used alone.
3. **The television** that the last person switches off is the source's picture for `Rc`. A fire in a hut does the same job, and can be put out on screen.
4. **`Weak` as an intercom:** you can ask, and somebody may not answer. It shows why `upgrade` gives an `Option`, which a dashed line doesn't.
5. **Added:** sizes measured in bytes; the copy made by `Box::new(x)`; reverse drop order's reason (something made later may use something made before); a value dropped by the function it's passed to; `try_borrow_mut`; a `Ref` that outlives its last use. The last is the mistake people really make with `RefCell`.
6. **Dropped or folded in:** that the cons list could be generic; `Rc` and `Ref` in the opening list of types; the halting problem (put as "reading code can only tell you so much"); automatic dereferencing in `value.borrow_mut()`; making your own memory allocator with `Drop`; the pointer to further reading; `Mutex` and the thread-safe versions.
7. **Trait objects** get one phrase ("you don't care what type it is, only what it can do") and one compiled line, with no name.
8. **Cuts if long, in order:**
   - Part 1: S5.2 folded into S5.1; S3.8's tree; S2.2 reduced to its three phrases.
   - Part 2: S3.1 folded into S3.2; S5.3; the thread sentence in S6.4.
   - Part 3: S5.5 folded into S5.4; S1.4 folded into S1.3; S3.2.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 262 | opening: pointers and references; smart pointers as structs; owning; `Deref` and `Drop`; the types covered | 1·S1 |
| p. 263 | *Using `Box<T>` to Point to Data on the Heap*: three uses; cost | 1·S2.2, 1·S2.3 |
| pp. 263–264 | *Storing Data on the Heap* | 1·S2.1, 1·S2.2 |
| p. 264 | *Enabling Recursive Types with Boxes*; *Understanding the Cons List* | 1·S0.1, 1·S3.1, 1·S3.2, 1·S3.8 |
| p. 265 | the infinite-size error | 1·S0.1, 1·S3.5 |
| pp. 265–266 | *Computing the Size of a Non-recursive Type*; the infinite list | 1·S3.3, 1·S3.4 |
| pp. 266–267 | *Getting a Recursive Type with a Known Size*: indirection; sizes; what a box does and doesn't do | 1·S3.5–S3.8 |
| p. 267 | *Treating Smart Pointers Like Regular References*; *Following the Reference to the Value* | 1·S4.1, 1·S4.2 |
| p. 268 | *Using `Box<T>` Like a Reference*: the copied value | 1·S4.3 |
| pp. 268–269 | *Defining Our Own Smart Pointer*: `MyBox`; E0614 | 1·S4.4, 1·S4.5 |
| pp. 269–270 | *Implementing the `Deref` Trait*: `Target`; `*(y.deref())`; why a reference; once per star | 1·S4.6–S4.8 |
| pp. 270–271 | *Using Deref Coercion in Functions and Methods*: the chain; the long form; no cost at run time | 1·S5.1–S5.3 |
| p. 271 | *Handling Deref Coercion with Mutable References*: the three cases, and the missing fourth | 1·S5.4, 1·S5.5 |
| pp. 271–273 | *Running Code on Cleanup with the `Drop` Trait*: forgetting; the program; reverse order | 2·S0.1, 2·S1, 2·S2 |
| pp. 273–274 | dropping early: locks; E0040; destructors; double free; `std::mem::drop`; exactly once | 2·S3 |
| p. 274 | *A Reference-Counted Smart Pointer*: several owners; the last one out; when you can't know | 2·S4 |
| p. 275 | single thread only | 2·S6.4 |
| pp. 275–276 | *Sharing Data*: the shared tail; `Box` refused; references and lifetimes; `Rc`; what `clone` costs | 2·S5 |
| pp. 276–277 | *Cloning to Increase the Reference Count*: 1, 2, 3, 2; zero at the end; reading only | 2·S6 |
| p. 277 | *The Interior Mutability Pattern*: the idea; unsafe code in a safe wrapper | 3·S0.1, 3·S1.4 |
| pp. 277–278 | *Enforcing Borrowing Rules at Runtime*: compile time against run time; conservative; which pointer to choose | 3·S1.1–S1.3, 3·S1.5 |
| pp. 278–279 | *Using Interior Mutability*: the plain error | 3·S0.1; `x_mut` is compiled but not on screen: S2.3's error makes the same point |
| pp. 279–282 | *Testing with Mock Objects*: `LimitTracker`; the mock; E0596; the `RefCell` version | 3·S2 |
| pp. 282–283 | *Tracking Borrows at Runtime*: `Ref` and `RefMut`; counting; two writers; the trade-offs | 3·S3 |
| pp. 283–284 | *Allowing Multiple Owners of Mutable Data* | 3·S4 |
| p. 284 | *Reference Cycles Can Leak Memory*: leaks are safe | 3·S5.1 |
| pp. 284–286 | *Creating a Reference Cycle*: the two lists; the counts; what's left at the end; printing it; what to do | 3·S5.2–S5.6 |
| p. 286 | *Preventing Reference Cycles Using `Weak<T>`*: `downgrade`, `upgrade`, `weak_count` | 3·S6.1 |
| p. 287 | *Creating a Tree Data Structure* | 3·S6.2 |
| pp. 287–288 | *Adding a Reference from a Child to Its Parent* | 3·S6.3, 3·S6.4 |
| pp. 289–290 | *Visualizing Changes to `strong_count` and `weak_count`* | 3·S6.5, 3·S6.6 |
| p. 290 | *Summary* | 1·S6, 2·S7, 3·S7 |

## Appendix F: Device ledger

**Part 1** (toymaker's workshop):
- S0-1: a duck that would have to hold a duck of its own size.
- S0-2: cut-out letters dropping into their slots.
- S1-1: a ring on a string (the memory diagram, recurring, introduced).
- S1-2: **`skew`**, a label becoming the face of a box; two brass fittings.
- S2-1: the storeroom shelf behind the bench; the line reeled in at `}`.
- S2-2: a folding rule that doesn't stop, a stack of planks, three toys with one tag.
- S2-3: **`longShadows`**; a heavy block dragged, a ring lifted.
- S3-1: a bracket that contracts pair by pair; an end-stop.
- S3-2: two notations tied by rules.
- S3-3: bars measured by a lowered board; a carton.
- S3-4: **`scale`**, backing away from a row that never ends.
- S3-5: the `+` signs dropping out of the compiler's message.
- S3-6: ducks hooked in a line and pulled.
- S3-7: two equal trays of sixteen squares (pause).
- S3-8: one tray of three; a fan of blocks.
- S4-1: **`lensBlur`**, a focus pull along the string.
- S4-2: a scale pan with the wrong notch.
- S4-3: **`mirror`**, one five seen twice (pause).
- S4-4: **`halftone`**, a printed box.
- S4-5: a star key with no keyhole.
- S4-6: the plate punched, the toy walks.
- S4-7: `*y` stretched into `*(y.deref())` and closed up again.
- S4-8: a bird glued in its box.
- S5-1: a marble run whose gates take off a collar each.
- S5-2: loose characters tapped together.
- S5-3: one door, three callers.
- S5-4: a brush on the end of the line.
- S5-5: a one-way latch (pause).
- S6-1: callback to the ducks.

**Part 2** (mountain hut):
- S0-1: rules from each printed line to its cause; two end on `}`.
- S0-2: **`lightLeak`** through the opening door.
- S1-1: an unticked box, and a pile outside the window.
- S1-2: one cord from the door to everything.
- S2-1: the line in `drop` rewritten and put back.
- S2-2: a marker that waits on the closing brace.
- S2-3: **`brightness`**, two lamps put out from the far end.
- S2-4: three bars of different length (pause).
- S2-5: **`vignette`**, the bright area following the value (pause).
- S3-1: a bolted wash-room with nobody in it.
- S3-2: constructor and destructor, one slot.
- S3-3: **`roughenEdges`**, a second demolition on somebody else's tent.
- S3-4: an empty porch.
- S3-5: the sweep that passes an empty outline.
- S4-1: **`contourLines`**; three paths to one hut.
- S4-2: the register and the fire (the count plate, recurring, introduced).
- S5-1: two side paths joining one trail.
- S5-2: an owner's line that slides away; another that can't finish.
- S5-3: a door closing on a thin line.
- S5-4: a third thick line into one block.
- S5-5: a second hut built log by log, against one signature.
- S6-1: a stepped graph tied to the code.
- S6-2: **`whiteBalance`**, the fire out at zero.
- S6-3: a line that swings from one name to another (pause).
- S6-4: chalk stopped short of the menu board; a gorge with no bridge.
- S7-1: callback to the hut, now dark.

**Part 3** (aquarium, keepers' side):
- S0-1: **`barrelDistortion`**, the glass in front; a net through the hatch.
- S0-2: tank lights coming up along a gallery.
- S1-1: visitors at the rail or the blind down; a plan approved before opening day.
- S1-2: **`regionBlur`** over two indexes.
- S1-3: the attendant at the hatch (the board, recurring, introduced).
- S1-4: the tank in section.
- S1-5: three tanks, fitted out a column at a time.
- S2-1: an overflow gauge with three floats.
- S2-2: a stand-in with a pen and a roll of paper.
- S2-3: a pen that clicks on glass.
- S2-4: a hatch for the pen.
- S3-1: passes on spring reels.
- S3-2: a probe let down onto a strip of time.
- S3-3: **`chromaticAberration`**, two hands on one list, cut short.
- S3-4: a bar that outruns its last use (pause).
- S3-5: one leak found at three stations.
- S4-1: a type built from the middle out.
- S4-2: **`wave`**, one change at three windows.
- S5-1: **`liquidContours`**, a creeping leak.
- S5-2: the bare diagram, a movable end.
- S5-3: two tanks, each driving the other's pump.
- S5-4: **`saturation`**, two grey tanks still running (pause).
- S5-5: the output wound round its own ring.
- S5-6: one solid line breaking into dashes.
- S6-1: an intercom that may not be answered.
- S6-2: a nested type opened layer by layer.
- S6-3: which one comes away with which.
- S6-4: callback to the intercom; the output laid over the tree.
- S6-5: two numbers on one plate, one ignored (pause).
- S6-6: a wrong tenant struck out; two slots that both need filling.
- S7-1: callback to the gallery.

**Considered and rejected, because earlier outlines use them:** nesting dolls and a picture inside itself for the infinite list (*Sketches Are Cheap*, *Standard Issue*); claim tickets and lidded boxes for pointers (*A Frame for Every Call*); a flask or a mould for `deref` (*Car, Cdr, Cons*, *For Every Type*); a light switch for going out (on the rejected list of *Share Without Racing* already); a trapdoor for `drop` (*Verified Rust*).
**Near neighbours, kept on purpose:** *Logic Plus Control* has a guest book whose blank lines are filled in later; here the register is only a count of names. *Nothing but Functions* is set in clockwork; here one tin toy has a key. *Never Twice* uses a water level for a stack limit; here the gauge is the thing being tested.
