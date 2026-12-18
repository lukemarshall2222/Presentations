# Carry It With You *(working title)*
### Closures and iterators in Rust, in two parts: functions that bring their surroundings along, and sequences that do nothing until something asks

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Functional Language Features: Iterators and Closures": `material/The-Rust-PL.pdf`, PDF pp. 231–247. Builder tags like *[p. 235]* name the source pages, for the builder only. Every program, test run and compiler message on screen was compiled and run with rustc/cargo 1.98.1. `check/check.py` rebuilds all 52 cases in a scratch copy and diffs against `check/expected/`: 52/52 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Carry It With You*** (Part 1 here, ~11 min): what a closure is; its syntax and its types; the three ways it captures; `move`; the traits `FnOnce`, `FnMut` and `Fn`; asking for a closure with `unwrap_or_else` and `sort_by_key`.
  - ***Nothing Until You Ask*** (Part 2 here, ~11.5 min): what an iterator is; `next`; using an iterator up; adapters and laziness; `map`, `filter`, `collect`; a small search program rewritten with iterators; what it all costs at run time.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other. The second recaps in one sentence what a closure is.
- **It never points at its source.** Not "the book", "chapter", "listing", or a section name. No forward references: threads are explained in one sentence where they're needed, and associated types are handled on the spot.
- **Code, commands and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A lists every difference from the printed text). Timings are ours, measured on one laptop and labelled so. The source's own benchmark figures don't appear. Anything drawn that isn't real output, or code that isn't in the source, is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `outline`, the one argument that is code, not a value (S1-2);
    - `snowFall`, silt settling on a closure nobody has called (S2-4);
    - `radialProgressiveBlur`, how little of the scope a closure takes hold of (S3-1);
    - `turbulentDisplace`, the water where the boat used to be: a reference to something gone (S4-1);
    - `exposure`, a hand flare, good for one use (S5-2);
    - `linearGradientTint`, the three traits as depths, each inside the next (S5-5).
  - **Part 2:**
    - `cylinder`, a home-made iterator: music on a drum instead of a book (S2-4);
    - `lines`, the staff that shows `map` raising every note by one (S4-1);
    - `dotGrid`, the blank card that `collect` punches (S4-2);
    - `shine`, the shoes that pass the filter (S4-6);
    - `evolve`, the loop giving way to the chain (S5-5);
    - `linearProgressivePixelate`, source code on its way down to machine instructions (S6-2).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `||`, `|x|`, `->`, `=>`, `::<>`, `&`, `?`, `_` and rustc's gutter in JetBrains Mono. Ligatures stay off, so that `||` reads as two separate pipes.

---

## 0. Production frame

| | Part 1 · *Carry It With You* | Part 2 · *Nothing Until You Ask* |
|---|---|---|
| **Target runtime** | ≈ 11 min: 8 sections, 28 beats, about 8,700 characters at the real eleven_v4 rate (about 14 characters a second), plus pauses and gaps | ≈ 11.5 min: 8 sections, 30 beats, about 8,900 characters |
| **Assumed audience** | Writes small Rust programs: functions, structs, `Option`, `Vec`, borrowing and ownership. Has seen a trait bound like `T: Display`. Has never written a closure, or has copied one. | Same, and has seen a closure. `\|x\| x + 1` gets a one-sentence recap. Needs no knowledge of the search program. |
| **Thesis** | A closure is a function without a name, written where you need it, that can use the variables around it. How it holds them, by borrowing, by borrowing to change, or by owning, follows from what its body does with them. That in turn decides how often it can be called, and the traits `FnOnce`, `FnMut` and `Fn` are how a function says which kind it needs. | An iterator is anything that can hand over the next item when asked. It does no work until asked. Adapters like `map` and `filter` wrap one iterator in another; a consumer like `for`, `sum` or `collect` does the asking. Items go through one at a time, and after optimisation it costs the same as the loop you'd have written. |
| **One-line answer** | A closure is a function that brings along what it needs. | Nothing runs until something asks for the next item. |

**Terminology** (say each once, where it first appears):
- **Part 1:** closure; scope; capture; parameter; infer; interface; immutable and mutable borrow; ownership, `move`; thread, main thread; trait bound; `FnOnce`, `FnMut`, `Fn`; `Copy` (shown, not explained).
- **Part 2:** iterator; `next`; `Item`; `Some`, `None`; consume; adapter; lazy; collection; closure (recap); slice; clone; release build; zero-cost abstraction.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`fn`, `let`, `mut`, `move`, `for`, `impl`, `where`) violet;
  - types, traits and variants (`Vec<_>`, `ShirtColor`, `FnOnce`, `Iterator`, `Some`, `None`) teal;
  - values and literals gold;
  - functions, methods and macros (`unwrap_or_else`, `map`, `collect`) blue;
  - attributes and lifetimes orange;
  - compiler errors red; warnings gold; successful runs green;
  - terminal panels on a darker ground (#101216).
  - **A closure's pipes** are bright text, never dim: they are the sign of a closure.
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding the command and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, underlines and labels;
  4. **the countdown ring;**
  5. Part 1: **the dive boat.** The boat's deck is a scope, and the trays on it are that scope's variables. The diver is a closure: someone who leaves with written instructions, to work somewhere else, later. An **air hose** from the boat means a borrow. A **tank** on the diver's back means ownership;
  6. Part 2: **the street organ.** A folding cardboard music book holds the items as punched rows. A key frame reads one row at a time: that's the iterator. The handle is whatever asks. Nothing moves and nothing sounds unless the handle turns.
- **Worlds** are used lightly. Wherever real code, real output or a count can act out the point, that carries the slide and the world stays away. Neither world is used by any earlier outline (grepped; Appendix F notes a near neighbour, a music box in *Logic Plus Control*).
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
Blank lines are restored where the PDF's typesetting dropped them; the error line numbers depend on them.

- **Part 1:**
  - **The shirt giveaway** (`shirts`): an `Inventory` with two blue shirts and one red. `giveaway` is one line, `user_preference.unwrap_or_else(|| self.most_stocked())`. Output:
    ```text
    The user with preference Some(Red) gets Red
    The user with preference None gets Blue
    ```
  - **A function that tries to see a local variable** (`shirts_fn`, *for example*):
    ```text
    error[E0434]: can't capture dynamic environment in a fn item
     --> src/main.rs:9:9
      |
    9 |         store.shirts[0].clone()
      |         ^^^^^
      |
      = help: use the `|| { ... }` closure form instead
    ```
  - **When the closure runs** (`shirts_called`, *for example*): a closure that prints `counting shirts...` and returns `"blue"`, given to `unwrap_or_else` on `Some("red")`, then on `None`:
    ```text
    Some: red
    counting shirts...
    None: blue
    ```
  - **Four ways to write "add one"** (`add_one`):
    ```rust
    fn  add_one_v1   (x: u32) -> u32 { x + 1 }
    let add_one_v2 = |x: u32| -> u32 { x + 1 };
    let add_one_v3 = |x|             { x + 1 };
    let add_one_v4 = |x|               x + 1  ;
    ```
  - **A closure with its types written out** (`annotated`): `expensive_closure`, `|num: u32| -> u32 { … }`, which prints `calculating slowly...` and sleeps two seconds.
  - **Never called** (`never_called`, *for example*): `let add_one_v4 = |x| x + 1;` alone gives `error[E0284]: type annotations needed`, and the help `|x: /* Type */|`.
  - **Two types** (`two_types`): `example_closure(String::from("hello"))`, then `example_closure(5)`:
    ```text
    error[E0308]: mismatched types
     --> src/main.rs:5:29
      |
    5 |     let n = example_closure(5);
      |             --------------- ^ expected `String`, found integer
      |             |
      |             arguments to this function are incorrect
      |
    note: expected because the closure was earlier called with an argument of type `String`
    ```
    *(output trimmed)*
  - **Three closures over `list = vec![1, 2, 3]`:**
    - `borrows`: prints the list before the definition, before the call, from the closure and after the call, four times `[1, 2, 3]`;
    - `borrows_mutably`: `|| list.push(7)`; afterwards `[1, 2, 3, 7]`;
    - `borrows_mutably_print`: the same with a `println!` between definition and call, E0502;
    - `closure_not_mut` (*for example*): the closure's own variable without `mut`, E0596.
  - **The thread** (`thread_move`, `thread_no_move`, `thread_use_after`): with `move` it prints `From thread: [1, 2, 3]`; without it E0373; using `list` afterwards E0382.
  - **Called twice** (*for example*): `once_twice`, whose body is `log.push(value)`, fails with E0382 and `this value implements `FnOnce`, which causes it to be moved when called`. `move_twice`, `move || println!("{list:?}")`, runs twice.
  - **All three kinds given to `unwrap_or_else`** (`any_kind`, *for example*): compiles, prints `4 1 red`. `vec_new`: `nothing.unwrap_or_else(Vec::new)` prints `[]`.
  - **Rectangles sorted by width** (`rect_sort`, `rect_move`, `rect_count`): widths 10, 3, 7 come out 3, 7, 10. Pushing a captured `String` fails with E0507. Counting works, and prints `sorted in 6 operations`.
  - **How often is the closure called?** (`sort_counts`, *for example*):

    | Items | `sort_by_key` | `sort_by_cached_key` |
    |---|---|---|
    | 3 | 6 | 3 |
    | 10 | 60 | 10 |
    | 100 | 1,446 | 100 |
    | 1,000 | 22,354 | 1,000 |

    These are for one fixed scramble and this version of the standard library (*yours will differ*).
- **Part 2:**
  - **Nothing happens** (`map_lazy`): `v1.iter().map(|x| x + 1);` warns:
    ```text
    warning: unused `Map` that must be used
     --> src/main.rs:4:5
      |
    4 |     v1.iter().map(|x| x + 1);
      |     ^^^^^^^^^^^^^^^^^^^^^^^^
      |
      = note: iterators are lazy and do nothing unless consumed
    ```
    *(output trimmed)*
  - **The `for` loop** (`iter_for`): `Got: 1`, `Got: 2`, `Got: 3`.
  - **Four sources, one loop** (`many_sources`, *for example*): `"hey".chars()`, `1..4`, a map, `"one\ntwo".lines()`. Output `h e y 1 2 3 a=1 b=2 one two`.
  - **`next` by hand** (`next_test`): `Some(&1)`, `Some(&2)`, `Some(&3)`, `None`. Without `mut` (`next_not_mut`, *for example*): ``error[E0596]: cannot borrow `v1_iter` as mutable, as it is not declared as mutable``.
  - **`Countdown`** (`own_iterator`, *for example*): a struct with one field, `left`, and a `next`. A `for` loop prints 3, 2, 1, and `Countdown { left: 3 }.sum()` gives 6.
  - **Three ways to walk a vector** (`three_iters`, *for example*): `iter` ⇒ `look at sol`, `look at fa`; `iter_mut` adds a `!` to each; `into_iter` ⇒ `own sol!`, `own fa!`. After `into_iter` the vector is gone (`into_iter_after`, E0382).
  - **`sum`** (`sum_test`): 6. `next` after `sum` (`sum_after`, *for example*): ``error[E0382]: borrow of moved value: `v1_iter` ``.
  - **`map` with a print in it** (`map_lazy_print`, *for example*):
    ```text
    map has been called
    adding one to 1
    adding one to 2
    adding one to 3
    [2, 3, 4]
    ```
  - **`collect` with no type** (`collect_no_type`, *for example*): `error[E0283]: type annotations needed`, with the help `let v2: Vec<_> = …`.
  - **The order of work** (`order`, *for example*), `map` times ten, then `filter` over ten, each printing: `map 1`, `filter 10`, `map 2`, `filter 20`, `map 3`, `filter 30`, `[20, 30]`. Ending in `.next()` instead (`order_first`): it stops after `filter 20`, with `Some(20)`.
  - **Shoes** (`shoes`): sizes 10, 13, 10; `filter(|s| s.size == shoe_size)` keeps the sneaker and the boot.
  - **The search program** (`grep_old`, `grep_new`), which takes a word and a file name and prints the lines containing the word. Both print the same two lines for `nobody`:
    ```text
    I'm nobody! Who are you?
    Are you nobody, too?
    ```
    - with no arguments, the old one says `not enough arguments`; the new one says `Didn't get a query string`, or `Didn't get a file path` if only that is missing;
    - without the clones (`grep_no_clone`, *for example*): ``error[E0508]: cannot move out of type `[String]`, a non-copy slice``;
    - passing `env::args()` to the old `build` (`grep_pass_args`): ``expected `&[String]`, found `Args` ``.
  - **`search` returning an iterator:** without `move` (`lazy_no_move`) E0373; with it (`lazy_move`) fine. With both searches returning iterators, the old `if … else …` in `run` fails (`grep_lazy_if`, `` `if` and `else` have incompatible types ``); a loop in each branch works (`grep_lazy`).
  - **Looking and printing** (`lazy_vs_eager`, *for example*), searching `to be / or not / to see` for `to`:
    ```text
    eager
      looking at "to be"
      looking at "or not"
      looking at "to see"
    to be
    to see
    lazy
      looking at "to be"
    to be
      looking at "or not"
      looking at "to see"
    to see
    ```
  - **Our timing** (`bench`): 100,000 lines made from a fixed word list, 89,931 of them containing `the`. Median of 201 runs each, on an Apple M4 Pro: **3.1 ms** for the loop, **3.2 ms** for the iterator version (four sessions, 3.09–3.11 and 3.15–3.17). Without optimisation: 18.9 and 20.3 ms.
  - **Machine code** (`asm`): sum of squares as an index loop and as `v.iter().map(|x| x * x).sum()`. Optimised, each is 60 instructions, the same ones; only register names, labels and the order of two set-up instructions differ.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S1.3, How many counts?** The closure prints `counting shirts...`. It's given to `unwrap_or_else` twice, once on `Some("red")` and once on `None`. How many times does it print? *(Once, for the `None`. On `Some` there's already a value, so the closure never runs.)*
  2. **S3.4, One more print.** `borrows_mutably` is defined, and called two lines later. What happens if you print the list between the two? *(It doesn't compile. The closure already holds the list for changing, until its last call.)*
  3. **S5.4, Owned, then called twice.** `let print_it = move || println!("{list:?}");` The closure owns the list. Can you call it twice? *(Yes. It owns the list, and printing doesn't give it away. `move` is about how a value gets in. What matters here is whether it goes out again.)*
- **Part 2:**
  1. **S3.2, Ask again.** `let total: i32 = v1_iter.sum();` and then `v1_iter.next()`. What does it give? *(It doesn't compile. `sum` took the iterator.)*
  2. **S4.4, In what order?** Three numbers, a `map` that prints and multiplies by ten, a `filter` that prints and keeps what's over ten. Are all the map lines printed first? *(No. map, filter, map, filter, map, filter: each number goes the whole way before the next one starts.)*
  3. **S5.7, What comes after the first look?** The search prints *looking at* for each line it examines. The version that returns a `Vec` looks three times, then prints its two results. What does the iterator version print after its first look? *(The first result. It looks, prints, and only then looks again.)*

---

# PART 1 · *Carry It With You* (~11 min)

## S0. Cold open (~0.5 min) *[pp. 231, 233]*

**S0.1: It can't see out**
- Here's a shop with some shirts in stock, and a small function, written right inside `main`, that should hand back the first one. It doesn't compile. A function only knows what you pass to it. It can't see the variables around it, even when they're one line above. The compiler suggests something that can: *use the closure form instead*.
- *On screen:* `shirts_fn`; the compiler message card, E0434 with its help line.

*Animation, slide S0-1*
- A dive boat rides at the top of the frame, its deck labelled `main`, with a tray marked `store` holding a blue shirt. The code card stands to the right.
- On "a function only knows", a steel drum labelled `fn first_shirt()` is lowered over the side on a line and sinks shut. Inside, dark: its one line reaches up for `store` and a short dashed rule stops dead at the drum's lid.
- On "the compiler suggests", the error card rises in and its `help` line alone stays bright. End state: the sealed drum, the tray above it, and `|| { ... }` lit in the help line.

**S0.2: Title**
- Title "Carry It With You"; subtitle "closures in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- A diver sits on the boat's rail, back to the water, with the title painted along the hull beneath.
- The diver rolls backward off the rail and is gone. The hull rocks once, and the painted title rocks with it, then both lie still. The subtitle is the waterline text.

## S1. A function you pass along (~1.8 min) *[pp. 231–233]*

**S1.1: A shirt for the winner**
- A company gives away a free shirt to someone on its mailing list. If the winner has told them a favourite colour, they get that colour. If not, they get whichever colour there's most of. So the favourite is an `Option`: some colour, or none. And somewhere there's a method, `most_stocked`, that counts the shirts.
- *On screen:* `user_preference: Option<ShirtColor>`; `fn most_stocked(&self) -> ShirtColor`; stock: blue, red, blue.

*Animation, slide S1-1*
- Three shirts hang on a rail, blue, red, blue, drawn properly: collar, sleeves, folds.
- Two winners' cards are dealt at the left: `Some(Red)` and `None`. On "they get that colour", the red shirt slides off the rail to the first card.
- On "whichever there's most of", the rail's shirts regroup by colour, two blue above one red, and a blue goes to the second card. End state: both cards with their shirts, the two signatures underneath.

**S1.2: Hand over the code**
- `Option` has a method for exactly this: `unwrap_or_else`. If there's a value inside, you get it. If there isn't, it runs some code you gave it, and you get what that returns. And this is the code we give it: two pipes, then a call to `most_stocked`. That's a closure: a function with no name, written right where it's needed. Its parameters go between the pipes. This one has none.
- *On screen:* `user_preference.unwrap_or_else(|| self.most_stocked())`.

*Animation, slide S1-2*
- The one line of code, large, centred. On "some code you gave it", `outline` (its only use) draws a bright edge round `|| self.most_stocked()` as one solid shape. It's lifted a little off the line: the argument is the code itself, not its result.
- On "parameters go between the pipes", the two pipes part to leave an empty slot, *for example* `x`, then close again.
- End state: the line with the closure outlined, and three small labels under it: *method*, *pipes*, *body*.

**S1.3: How many counts?** *(pause beat)*
- When does that code run? Let's make the closure print a line each time: *counting shirts*. Give it to `unwrap_or_else` once on `Some("red")`, and once on `None`. How many times does it print?
- 4 s.
- Once. For the first, there's already a red in there, so nobody needs the closure and it never runs. Writing a closure doesn't run it. You're handing over instructions, for later, or for never.
- *On screen:* `shirts_called`; after the ring, its output.

*Animation, slide S1-3*
- The code holds still with the ring.
- After the ring, the diver sits on the boat's rail, holding the closure's code as a written slate. At `Some("red")`, the value steps straight out of its `Some`, and the diver stays seated. At `None`, the diver goes in, `counting shirts...` prints, and the diver comes up holding `"blue"`.
- End state: two small pictures, one diver still dry and one back in the boat, beside the three lines of output.

**S1.4: It remembers `self`**
- Now look at what's inside: `self`. `unwrap_or_else` was written years ago, in the standard library. It's never heard of shirts. So how does the closure get at our stock? When we wrote it, it took hold of a reference to `self` and carried that along. That's called capturing. An ordinary function can't do it, and that's the real difference between the two.
- *On screen:* `unwrap_or_else` on one side, `Inventory` on the other; "a closure captures what it uses from around it".

*Animation, slide S1-4*
- The boat is above, its deck labelled `giveaway`, with a tray `self`. Below, on the sea bed, a plain workshop labelled `unwrap_or_else`, with no shirts anywhere in it.
- On "took hold of a reference", the diver clips an air hose to the tray `self` and goes down with it, the hose paying out behind. On "carried that along", the diver steps into the workshop, and the hose still runs all the way back up. The first use of the recurring hose: it means *borrowed*.
- End state: the workshop, the diver, one unbroken hose up to `self`.

## S2. Writing one (~1.6 min) *[pp. 233–234]*

**S2.1: From function to closure**
- The syntax is close to a function's. Here's a function that adds one. Here's the same thing as a closure: the round brackets become pipes, and we keep it in a variable. Now take away what's optional. The types can go. And if the body is a single expression, so can the braces. All four do the same thing, and you call them the same way, with the name and round brackets.
- *On screen:* the four `add_one` lines, in their columns.

*Animation, slide S2-1*
- `add_one_v1` is written out in four columns: name, parameter, return type, body. On each step a copy drops a row and the change happens in it: `( )` straighten up into `| |`; then `: u32` and `-> u32` lift out; then the braces open and leave.
- The remaining text never moves sideways, so the columns stay lined up and the gaps show what's gone.
- On "call them the same way", `(1)` is tried on each row and `2` appears at the end of all four. End state: four rows, four twos.

**S2.2: Why the types can go**
- Why does a function need its types written down, when a closure doesn't? Because a function is a promise to strangers. Other people call it from far away, so both sides need to agree exactly what goes in and what comes out. A closure is usually short and used right here, by you. The compiler can see both the closure and the call, so it works the types out. You can still write them if that makes it clearer.
- *On screen:* `expensive_closure` with its types, `|num: u32| -> u32`.

*Animation, slide S2-2*
- On the left, a function signature is cut into a brass plate on the outside of a door, with many callers' lines arriving from beyond the frame. On the right, a closure and its one call sit together on a single small card.
- On "the compiler can see both", a thin rule runs from the call's `5` back to the parameter, and `u32` is pencilled in over it, grey: worked out, not written.
- On "you can still write them", the pencilled types go solid, and the card becomes `expensive_closure`. End state: plate on the left, the annotated closure on the right.

**S2.3: One type, for good**
- What it works out, it keeps. This closure just returns whatever you give it. Call it with a `String`, and from then on it's a closure from `String` to `String`. Call it again with a 5, and you get an error: *expected `String`, found integer*. And the compiler says why: the closure was called earlier with a `String`.
- *On screen:* `two_types`, with the compiler message.

*Animation, slide S2-3*
- `|x| x` stands in the code with a blank metal tag hanging from each end, one for what goes in and one for what comes out. On "call it with a `String`", letter punches strike both tags at once, six blows, `S t r i n g`. The letters are cut in, not written.
- On "a 5", the `5` arrives at the first tag and hangs there against the stamped word. The punches come down once, and skid off the metal. The message comes up with its `^` under the `5`.
- End state: two stamped tags, `String` and `String`, and the error card.

**S2.4: Never called**
- So what if you never call it at all? Then there's nothing to work the types out from, and it doesn't compile: *type annotations needed*. It's the same with an empty vector, `Vec::new()`. Until something goes in, nobody knows what it's a vector of.
- *On screen:* `never_called`, with its error and help line; `let v = Vec::new();`.

*Animation, slide S2-4*
- The closure's line stands on the sea bed in still, dim water. `snowFall` (its only use) lets fine silt drift down and settle along the top edges of its letters. Nothing else happens: nobody comes.
- On "type annotations needed", the message card clears a space for itself, and a small blank appears after the `x`, as rustc writes it: `|x: /* Type */|`.
- On "an empty vector", `Vec::new()` is set beside it, with the same blank. End state: two lines, two blanks, the silt stopped.

## S3. Three ways to hold on (~1.6 min) *[pp. 234–235]*

**S3.1: As little as possible**
- A closure uses what's around it. How does it hold on to those things? The same three ways a function takes a parameter. It can borrow, just to read. It can borrow to make changes. Or it can take the value and own it. You don't have to say which. The compiler reads the body and picks the lightest one that works.
- *On screen:* three lines: `borrow to read &list`, `borrow to change &mut list`, `own it list`; the surrounding variables of a busy `main`, *illustration*.

*Animation, slide S3-1*
- A crowded deck seen from straight above: eight trays with names. The diver's lamp comes on over it. `radialProgressiveBlur` (its only use) keeps a small circle sharp round the one tray the closure's body mentions, `list`, and softens everything outside: the rest is never touched.
- On each of the three ways, the hold on `list` changes: a hose end clipped to its rim; a gloved hand in it; the tray lifted clean off the deck.
- On "the lightest one", the three shrink into a small scale from light to heavy, with the pointer resting at the first. End state: the scale and its three lines.

**S3.2: Just reading**
- This closure only prints the list, so it borrows it to read. Any number of readers can look at once, so `main` can go on using the list the whole time: before the closure, after it's defined, and after it's called. The same list, four times.
- *On screen:* `borrows`, with its output.

*Animation, slide S3-2*
- The program runs line by line beside its terminal. A thin blue bar grows down the gutter from the closure's definition to its call: the stretch where `list` is borrowed for reading.
- Each `println!` in `main` fires as the highlight passes it, including the one inside the bar's stretch, and its line prints without hindrance.
- On "four times", the four `[1, 2, 3]` line up in the terminal. End state: the bar, and the code all green beside it.

**S3.3: Making a change**
- Change the body so that it pushes a 7. Now reading isn't enough, so the closure borrows the list to change it. Call it, and afterwards the list has four numbers. The closure's variable needs `mut` too, because calling it changes something it holds.
- *On screen:* `let mut borrows_mutably = || list.push(7);`; output `[1, 2, 3, 7]`.

*Animation, slide S3-3*
- The tray `list` with `1 2 3` in it, at the waterline. The diver below reaches up and takes hold of the rim: the same blue bar grows in the gutter, but turns gold and thickens.
- On "call it", a `7` is passed up into the tray and drops into the fourth place. On "afterwards", the hand lets go, and the bar ends at the call.
- On "needs `mut` too", the second `mut`, in front of `borrows_mutably`, brightens. End state: four numbers, the gold bar from definition to call.

**S3.4: One more print** *(pause beat)*
- There's nothing between the definition and the call. Suppose we put a print there, so we can see the list before the closure changes it. What happens?
- 4 s.
- It doesn't compile. From the moment it's defined, the closure holds the list for changing, and while anyone holds it for changing, nobody else may even look. The hold ends after the closure's last call. Print before the closure, or after that call, and it's fine.
- *On screen:* `borrows_mutably_print`; then E0502 with its three labels.

*Animation, slide S3-4*
- The gap between the two lines opens and an empty `println!` line sits in it. Stillness and the ring.
- After the ring, the gold bar from the last slide runs down the gutter, straight through the new line, and the line turns red where they cross. The three labels of E0502 come in at the bar's start, its crossing and its end: `mutable borrow occurs here`, `immutable borrow occurs here`, `mutable borrow later used here`.
- On "after that call", the print slides down past the bar's end and turns green. End state: the bar with a print on either side of it, none inside.

## S4. Take it along (~1.0 min) *[pp. 235–236]*

**S4.1: The boat can leave**
- Sometimes borrowing isn't safe. Take a thread: a second line of work, running alongside the rest of the program. We start one and hand it a closure that prints the list. The compiler refuses: *closure may outlive the current function*. The thread might still be running after `main` is done and the list has been cleaned away. Then its reference would point at nothing.
- *On screen:* `thread_no_move`, with E0373's first line and label.

*Animation, slide S4-1*
- The diver works on the sea bed, air hose up to the boat, where `list` is on deck. On "after `main` is done", the boat's engine starts and it draws away to the left, out of the frame. The hose comes taut.
- The picture stops there: no accident is shown. The boat and hose ahead of this moment fade to a dotted outline, the place where the list would have been. `turbulentDisplace` (its only use) churns the water inside that outline for a second: a reference to a place with nothing in it.
- The compiler's line comes down in front and the boat is back where it started. End state: boat, hose, diver, and the message; nothing has sailed.

**S4.2: `move`**
- The fix is one word, `move`, in front of the pipes. It tells the closure to take ownership of whatever it uses, even when its body could manage with a borrow. The list now belongs to the closure, and goes wherever the closure goes.
- *On screen:* `thread::spawn(move || println!("From thread: {list:?}"))`; `From thread: [1, 2, 3]`.

*Animation, slide S4-2*
- `move` types in before `||`. On "take ownership", the tray `list` leaves the deck. Its contents are sealed into a tank on the diver's back, with `1 2 3` still readable through its gauge window. The hose is unclipped and coils back on board. The first use of the recurring tank: it means *owned*.
- On "wherever the closure goes", the diver swims off to the right, under a label *thread*, while the boat goes left. Nothing connects them.
- The thread's line prints. End state: diver with tank on one side, empty space on deck where the tray was.

**S4.3: And it's gone from here**
- There's a price. Once the list has moved into the closure, `main` can't use it any more. Print it afterwards and you get the usual error for a value that's been given away: *borrow of moved value*. If you both need it, clone it first, and move the copy.
- *On screen:* `thread_use_after`, E0382's labels; the help's two suggested lines.

*Animation, slide S4-3*
- The last line of `main` sends its highlight back up to `list`'s definition, and finds a pale rectangle on the deck: the clean patch where the tray stood. E0382's label `value moved into closure here` is set on it.
- On "clone it first", a second identical tray is made beside the first; one goes into the tank and one stays. The suggested line `let value = list.clone();` types in.
- End state: one tray on deck, one tank, and the print line green.

## S5. How many times? (~1.9 min) *[p. 236]*

**S5.1: What the body does with it**
- Getting a value in is one question. What the body then does with it is another. It might give the value away. It might change it. It might only look at it. Or it might have captured nothing at all. And that settles something important: how often you can call it.
- *On screen:* a small table with four rows: *gives it away*, *changes it*, *only looks*, *holds nothing*; a second column, *calls*, still empty.

*Animation, slide S5-1*
- A door with two sides is drawn down the centre: on the left, *how it got in*, the hose, the hand and the tank from before, small and dim. On the right, *what happens when it's called*, bright.
- On each of the four, a gold value `list` on the right acts it out in place: it leaves through the bottom of the frame; it gains a digit; a lens passes over it; there's only an empty bracket.
- On "how often", the second column is ruled in beside them with four blanks. End state: the table, half filled.

**S5.2: `FnOnce`**
- Say the body pushes a captured string into a log. The string is handed over, and then the closure doesn't have it. It can't do that twice. Try, and the compiler says: *this value implements `FnOnce`, which causes it to be moved when called*. `FnOnce` means: you can call me once. Every closure can do at least that.
- *On screen:* `once_twice`, the E0382 card trimmed to the two calls and the `FnOnce` note.

*Animation, slide S5-2*
- The diver holds a hand flare, the kind that burns once, with `value` written on its tube. On the first `put_away()`, it's lit, and `exposure` (its only use) lifts the whole water bright for half a second and lets it fall back.
- On "can't do that twice", the second `put_away()` pulls at a burnt, empty tube. Nothing lights. The note about `FnOnce` comes in beside it.
- On "every closure", the first column's other three rows each get a tick under *once*. End state: the spent flare, the code, `FnOnce: at least once`.

**S5.3: `FnMut` and `Fn`**
- If the body changes what it holds, but keeps it, you can call it again and again. That's `FnMut`, for mutate. If it doesn't even change anything, or it captured nothing, it's `Fn`: call it as often as you like, and nothing around it is different afterwards. You never write any of this on the closure. Rust gives it the traits its body earns.
- *On screen:* `|| count += 1` ⇒ `FnMut`; `|| println!("{name}")` ⇒ `Fn`; `|x| x + 1` ⇒ `Fn`.

*Animation, slide S5-3*
- Two closures run side by side as real code, each with a call button and a value beside it. The first is pressed four times, and its `count` goes 1, 2, 3, 4. The second is pressed four times, and `name` is the same each time, while the line prints.
- On "its body earns", the body of each is underlined (`+=`, then `println!`), and the trait's name is drawn out of that underline.
- End state: two closures, their traits, and the table from before with its blanks filled in: *once*, *many, one at a time*, *many*, *many*.

**S5.4: Owned, then called twice** *(pause beat)*
- Here's one that catches people. This closure has `move` in front, so it owns the list. Its body prints it. Can you call it twice?
- 4 s.
- Yes. It prints twice. `move` says how the list gets in: the closure owns it. But printing doesn't give it away, so it's still there the second time. Only a value going out limits you to one call.
- *On screen:* `move_twice`; after the ring `[1, 2, 3]` twice.

*Animation, slide S5-4*
- The closure's code and the two calls, still, with the ring.
- After the ring, the diver with the tank marked `list` is asked for a reading. The gauge window is turned to face us: `1 2 3`. It's turned away. On the second call it's turned again: `1 2 3`. The tank never leaves the diver's back.
- The two lines print in step. End state: the tank still on, two outputs, and the words *in* (crossed through) and *out* (lit) beside the pointer to *how many calls*.

**S5.5: Each one includes the next**
- The three stack up. A closure that's `Fn` can also be used where somebody needs `FnMut`, and where they need `FnOnce`. If you can call it any number of times, you can certainly call it once. So the one that promises least, `FnOnce`, takes in every closure there is.
- *On screen:* three nested regions: `FnOnce` (all closures), `FnMut`, `Fn`.

*Animation, slide S5-5*
- A cross-section of the sea, three depths drawn as nested basins. `linearGradientTint` (its only use) runs over it, pale at the top and deep blue at the bottom, so that the deeper you are the stricter the promise: `FnOnce` all the water, `FnMut` from the middle down, `Fn` at the bottom.
- The three closures from the last slides sink in as small lamps and stop at their own depth: `log.push(value)` near the surface, `count += 1` halfway, `println!` on the bottom.
- On "also be used where", the deepest lamp rises through the other two levels, and each level's name lights as it passes. It settles back. End state: three lamps, three depths.

## S6. Asking for one (~2.1 min) *[pp. 236–239]*

**S6.1: `unwrap_or_else` asks for little**
- Now you can read what a library function wants. Here's `unwrap_or_else` itself. `F` is the type of the closure, and the bound says `FnOnce`, no arguments, returns a `T`. Look at the body: on `Some`, it isn't called. On `None`, it's called once. Never more than once, so `FnOnce` is all it needs to ask for, and that means you can pass it any closure you like.
- *On screen:* the definition; `where F: FnOnce() -> T`.

*Animation, slide S6-1*
- The definition on a code card. On "look at the body", the `match` is traced twice: an arrow runs through `Some(x) => x` and a counter beside `f()` stays at `0`; a second runs through `None => f()` and the counter goes to `1`.
- On "never more than once", a bracket ties the counter's highest value, `1`, up to the word `Once` in the bound.
- On "any closure you like", the three lamps of the last slide drop one after another into the slot `f`, and each fits: the compiled `4 1 red` (*for example*). End state: the bound and the count, tied together.

**S6.2: A plain function will do**
- If you don't need to capture anything, you can pass an ordinary function by its name. `unwrap_or_else(Vec::new)`: if there's no vector, make an empty one. No pipes, and no round brackets after `new`, because we aren't calling it. We're handing it over.
- *On screen:* `unwrap_or_else(|| Vec::new())` ⇒ `unwrap_or_else(Vec::new)`; `[]`.

*Animation, slide S6-2*
- The longer form first. On "by its name", the two pipes fold flat and slip away to the left, the `()` after `new` slip away to the right, and `Vec::new` closes up into the gap they left.
- On "we aren't calling it", a ghost `()` hovers after the name for a moment and is waved off by a small strike.
- End state: the short form, and its output `[]`.

**S6.3: `sort_by_key` asks for more**
- Here are three rectangles, and we want them in order of width. `sort_by_key` takes a closure that looks at one item and returns the thing to sort by. Here, the width. It has to ask about every item, so it calls the closure many times, and its bound says `FnMut`. This closure captures nothing and changes nothing, so it's `Fn`, and that's more than enough.
- *On screen:* `list.sort_by_key(|r| r.width);`; widths 10, 3, 7 ⇒ 3, 7, 10.

*Animation, slide S6-3*
- The three rectangles are drawn to scale, on the same base line, in the order 10×1, 3×5, 7×12. On "returns the thing to sort by", a caliper opens across each one's width, and the number, 10, 3, 7, is read off above it. Heights are greyed out.
- On "in order", the rectangles trade places until the caliper readings climb: 3, 7, 10.
- On "its bound says", `K: Ord, F: FnMut(&T) -> K` comes in under the call. End state: sorted rectangles with their readings.

**S6.4: One string, many calls**
- Suppose you're curious how often it calls your closure. One clumsy idea is to push a string into a list each time. But that string is given away on the first call, so this closure is only `FnOnce`, and `sort_by_key` won't have it: *cannot move out of `value`, a captured variable in an `FnMut` closure*. The error points at the exact word that gives it away.
- *On screen:* `rect_move`'s closure; E0507, trimmed to its labels.

*Animation, slide S6-4*
- The closure's code is large, with the gold string `"closure called"` sitting in the socket of the name `value`, and `sort_operations` open beside it.
- On "given away on the first call", the sort calls once: the string slides out of the socket and down into the list. A second call follows along the same path, reaches the socket and finds it bare. The path stops there, and everything behind it in the queue of calls stops too. *(illustration: the program is never built)*
- The compiler card takes the scene, its `^^^^^` under `value`, label `` `value` is moved here``. End state: the card, with `FnMut` in its first line lit.

**S6.5: Count instead**
- Keep a number instead, and add one each time. The closure only changes the number, so it's `FnMut`, and it compiles. And the answer, for three items, is six. Not three. To put things in order, the sort compares them two at a time, and for each comparison it asks for both keys. With a thousand items, in one run of ours, it was over twenty-two thousand calls. If your key is slow to work out, there's `sort_by_cached_key`, which asks once for each item and remembers.
- *On screen:* `rect_count`; `sorted in 6 operations`; the table of counts, 3, 100 and 1,000 items, *yours will differ*.

*Animation, slide S6-5*
- The three rectangles again, with `num_sort_operations` beside them at `0`. Three comparisons happen in turn, each a bracket joining a pair, and at each end of the bracket a small `+1` goes to the counter: 2, 4, 6. *(Illustration of the pairs; the total is the program's.)*
- On "a thousand items", the rectangles recede and two bars are drawn to one scale: 22,354, which fills the width of the frame, and 1,000, under it.
- End state: the two bars with their method names.

## S7. The whole idea (~0.3 min) *[p. 239]*

**S7.1: What it carries**
- A closure is a function that brings along what it needs. It holds on as lightly as it can, unless you say `move`. And if it gives something away, you get one call. Otherwise, as many as you like.
- *On screen:* `||` · *borrow, change, or own* · `FnOnce` ⊃ `FnMut` ⊃ `Fn`.

*Animation, slide S7-1*
- The opening scene again, callbacks only. The boat, the tray `store`, and the sealed drum on the sea bed. The drum's lid opens and the diver swims out of it, hose in hand, up to the tray.
- On "unless you say `move`", the hose is exchanged for the tank. On "one call", the spent flare drops past; on "as many as you like", the diver's lamp blinks three times.
- End state: the diver level with the boat, both labelled, the three words of the summary.

---

# PART 2 · *Nothing Until You Ask* (~11.5 min)

## S0. Cold open (~0.5 min) *[p. 241]*

**S0.1: It did nothing**
- Three numbers in a vector, and one line that says: go through them, and add one to each. The line compiles. It runs. And it does nothing at all. Not one addition. The compiler even warns you: *iterators are lazy, and do nothing unless consumed*. That isn't a flaw. It's the whole idea.
- *On screen:* `v1.iter().map(|x| x + 1);`; the warning card.

*Animation, slide S0-1*
- A street organ stands side-on, its cardboard music book threaded and ready with three punched rows, `1`, `2`, `3`. The code line is lettered along its case.
- On "it runs", the highlight passes over the line and on. The organ doesn't stir: the handle hangs straight down, and a small counter beside `|x| x + 1` reads `called 0 times`. The stillness is held for a beat.
- On "warns you", the card comes in with its `note` line bright. End state: the silent organ, the zero, and the note.

**S0.2: Title**
- Title "Nothing Until You Ask"; subtitle "iterators in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- The folding music book opens out panel by panel across the frame, zigzag, like a paper fan laid flat. The title is punched through it as clean holes, and light shows through the letters once the last panel is down.
- The subtitle is printed on the book's edge. Nothing else moves.

## S1. Going through things (~1.1 min) *[pp. 239–240]*

**S1.1: The bookkeeping**
- Say you want to print every item in a list. By hand, you'd start a counter at zero, fetch the item at that position, add one to the counter, and stop when you reach the end. None of that is about printing, and every part of it is a chance to slip by one. An iterator does that part for you. It knows how to get the next item, and when there are no more.
- *On screen:* an index loop, *for example*: `let mut i = 0; while i < v1.len() { println!("Got: {}", v1[i]); i += 1; }`.

*Animation, slide S1-1*
- The loop on a code card. On each chore, its characters lift out of the card: `let mut i = 0`, `i < v1.len()`, `v1[i]`, `i += 1`. They hang in the air beside it, and what's left on the card is `println!("Got: …")` in a lot of space.
- On "does that part for you", the four pieces drop into one plain box, its lid closes, and it's labelled *iterator*.
- End state: the box on the left, the single print on the right, one arrow between them.

**S1.2: Ready, not running**
- You get one by calling `iter`. On its own, that line does nothing useful. The iterator is ready, and that's all. Give it to a `for` loop, and now something is asking: each time round, the loop asks for the next item, and prints it. Every `for` loop you've ever written did this quietly.
- *On screen:* `let v1_iter = v1.iter();` then the `for` loop; `Got: 1`, `Got: 2`, `Got: 3`.

*Animation, slide S1-2*
- Close on the organ's key frame, a row of small fingers with the book's first row just short of them. On `v1.iter()`, the frame clamps shut on the book. Nothing more.
- On "now something is asking", the handle turns, for the first time in the video. With each full turn one row passes under the fingers, and one line prints: 1, 2, 3. The handle stops when the loop ends.
- End state: the book through the frame, three lines in the terminal, the word `for` lettered on the handle.

**S1.3: Not only lists**
- And it isn't only lists. The characters of a string. A range of numbers. The pairs in a lookup table. The lines of a file. Some of these you couldn't reach by position at all. But each of them can give you the next one, so the same loop works for all of them.
- *On screen:* the four loops of `many_sources`, with `h e y`, `1 2 3`, `a=1 b=2`, `one two`.

*Animation, slide S1-3*
- The key frame stays fixed in the centre. Four very different things are threaded through it in turn, one on each phrase: a ribbon of letters; a tape measure from 1 to 3; a chain of paired tags; a till roll with two printed lines. Each hangs, folds and moves in its own way.
- Under the frame, what comes out is always the same shape: one item at a time, in a row.
- End state: the four outputs stacked, each beside a short piece of its source.

## S2. The one method (~1.6 min) *[pp. 240–241]*

**S2.1: `next`**
- What makes something an iterator is a trait, and it asks for very little. Say what type of item you give out. That's `Item`. And write one method, `next`, that hands over the next item. It returns an `Option`: `Some` item, or `None` when they've run out. Everything else comes for free, built on top of `next`.
- *On screen:* `trait Iterator { type Item; fn next(&mut self) -> Option<Self::Item>; }`.

*Animation, slide S2-1*
- The trait is laid out as a fitting sheet with two blanks to fill, `Item` and `next`, and below them a long fold of small grey names: `sum`, `map`, `filter`, `count`, `last`, `zip`, and on.
- On "`Item`", the first blank is filled with `&i32`. On "one method", the second with a small `next` drawn as a single finger of the key frame.
- On "for free", the fold below opens and all the grey names take colour at once, each with a hairline running up to that one finger. End state: two filled blanks, a page of methods hanging from one.

**S2.2: Four times**
- You can call it yourself. The first time, `Some` of 1. Then 2. Then 3. And the fourth time, `None`. That's how a `for` loop knows when to stop: it keeps calling `next` until it gets `None`.
- *On screen:* the four `assert_eq!` lines of `next_test`; `test iterator_demonstration ... ok`.

*Animation, slide S2-2*
- The four calls are on the code card. Each time one is spoken, a small paper slip slides out of the frame's right side, `Some(&1)`, `Some(&2)`, `Some(&3)`, and lands against its own line of the test, where it's matched and ticked.
- On "the fourth time", there's a pause of half a second, and the slip that comes out is blank card with `None` on it. It's still an answer, not a failure.
- End state: four slips against four lines, `ok` in the terminal.

**S2.3: It keeps its place**
- Notice the `mut`. The iterator has to remember how far it's got, so every call to `next` changes it. Leave `mut` out and the compiler objects. With a `for` loop you didn't need it, because the loop takes the iterator over completely, and keeps track of the place itself.
- *On screen:* `let mut v1_iter = v1.iter();`; E0596's first line.

*Animation, slide S2-3*
- The list `1 2 3` is drawn with a brass slider beneath it on a rail, the iterator's place. On "how far it's got", the slider clicks along one stop per call.
- On "leave `mut` out", the `mut` drops from the code, a pin goes through the slider, and the next click pushes against it without moving. The error's first line appears.
- On "takes the iterator over", the rail and slider are drawn inside the braces of a `for` loop, where the pin falls out and the slider runs to the end. End state: the code with `mut` back, and the loop with the rail inside it.

**S2.4: Make your own**
- Let's write one, to see how little it takes. A countdown. It holds one number. `next` gives you that number and takes one off, and when it reaches zero, `None`. That's all we write. And now it works in a `for` loop: 3, 2, 1. It even has `sum`, which we never wrote.
- *On screen:* `Countdown` and its `next`, *for example*; `3`, `2`, `1`, `total 6`.

*Animation, slide S2-4*
- There's no cardboard book here. `3 2 1` and a blank are printed on a flat strip, and `cylinder` (its only use) wraps the strip round a drum, with the figures curving away at the edges. The drum is lowered into the same key frame, and fits.
- As the handle turns, the drum rolls one figure to the front at a time: 3, 2, 1, then the blank. In the code, `self.left -= 1` lights on each turn.
- On "we never wrote", `total 6` prints, and `sum` is shown greyed beside the struct's short code, not in it. End state: the drum, the eleven lines, the outputs.

**S2.5: Look, change, or take**
- One more choice. `iter` gives you a reference to each item, to look at. That's why the test said *reference to 1*. `iter_mut` gives you references you can make changes through. And `into_iter` gives you the items themselves: they're yours now, and the vector is used up.
- *On screen:* `iter()` ⇒ `&T`, `iter_mut()` ⇒ `&mut T`, `into_iter()` ⇒ `T`; `look at sol`, `own sol!`.

*Animation, slide S2-5*
- A printed score on a stand, two words on it, `sol` and `fa`. On "`iter`", a sheet of tracing paper is laid over it and the words are traced: the score is untouched.
- On "`iter_mut`", a pencil adds a `!` to each, on the score itself. On "`into_iter`", the two pages are unclipped and handed out to the right, one by one, and the stand is left bare.
- End state: the three results in a row under their method names, the bare stand marked `words: moved`.

## S3. Using it up (~0.8 min) *[pp. 240–241]*

**S3.1: `sum`**
- Some methods do the asking themselves. `sum` calls `next` again and again, adding as it goes, until there's nothing left, then gives you the total: 6. Methods like this are said to consume the iterator. They use it up.
- *On screen:* `let total: i32 = v1_iter.sum();`; `assert_eq!(total, 6);`.

*Animation, slide S3-1*
- Three bars, one, two and three units tall, stand apart on the left, inside the iterator. On "again and again", each is asked out in turn and set on top of the last, so one column grows: 1, 3, 6, with the running total beside it.
- On "nothing left", a fourth request comes back `None`, and the column is bracketed: `6`. The place where the three bars stood is empty.
- End state: the column of six, the empty iterator, the line of code.

**S3.2: Ask again** *(pause beat)*
- After that `sum`, we call `next` on the same iterator. What does it give us?
- 4 s.
- Nothing, because it doesn't compile. You might have expected `None`. But `sum` didn't borrow the iterator, it took it. After that line, the variable is empty-handed: *borrow of moved value*. If you want the items again, go back to the vector and call `iter` again. The vector hasn't changed.
- *On screen:* `v1_iter.sum()` and then `v1_iter.next()`; then E0382, trimmed.

*Animation, slide S3-2*
- The two lines hold still under the ring.
- After the ring, the name `v1_iter` in the first line slides along the line and into the brackets of `sum( )`, which closes over it. In the second line the same name fades to a dotted outline, with the error's label under it: `value borrowed here after move`.
- On "call `iter` again", a fresh `v1.iter()` is drawn from the untouched vector. End state: two lines, one outline, one new iterator.

## S4. Changing it on the way (~2.4 min) *[pp. 241–243]*

**S4.1: `map`**
- Other methods don't use the iterator up. They give you a new one, built on the old, that does something extra to each item. These are called adapters. `map` takes a closure, a small nameless function. This one says: take x, give back x plus one. So the new iterator gives 2, 3, 4, *if* you ask it.
- *On screen:* `v1.iter().map(|x| x + 1)`.

*Animation, slide S4-1*
- `lines` (its only use) rules a staff across the frame, horizontal, evenly spaced. The three items sit on it as note heads at heights 1, 2 and 3.
- On "something extra", a sliding plate marked `|x| x + 1` is fitted over the staff, between the notes and the right-hand side. On "gives 2, 3, 4", three pale ghost notes appear beyond the plate, each exactly one line higher. They're hollow, because nothing has been played.
- End state: solid notes on the left, hollow ones on the right, the plate between, its counter at `0`.

**S4.2: `collect`**
- To get real values, something has to ask. `collect` asks for everything, and puts it into a collection, here a new vector. With a print inside the closure you can see it: *map has been called* comes first, before any of the adding. The adding only starts when `collect` does.
- *On screen:* `map_lazy_print` and its output, ending `[2, 3, 4]`.

*Animation, slide S4-2*
- A blank card feeds in at the organ's far end, under a row of punches. `dotGrid` (its only use) marks it all over with faint positions where a hole could go.
- The program's lines run. At `map has been called`, the handle is still down. On "only starts when `collect` does", it turns, and for each turn a note passes the plate, one line prints (`adding one to 1`), and one punch comes down: 2, 3, 4.
- End state: the new card, three holes in a field of dots, over the full output. The original book is whole.

**S4.3: Say what you're collecting into**
- `collect` can build many kinds of collection: a vector, a set, a lookup table, a string. So you have to say which. We write `Vec`, and an underscore, meaning *a vector of, well, you work it out*. Leave the type off altogether and the compiler asks for it: *type annotations needed*.
- *On screen:* `let v2: Vec<_> = …collect();`; E0283's first line and its help.

*Animation, slide S4-3*
- `.collect()` ends the code line with a short open pipe, and the items 2, 3, 4 are waiting in it. Below it, four containers are drawn in section, a ruled tray, a round tin, a labelled rack and a bottle: `Vec`, set, map, `String`. The pipe's mouth swings between them, undecided, while the compiler's line asks.
- On "we write `Vec`", `: Vec<_>` types in and the mouth locks over the tray. The three drop in, in order.
- On "you work it out", the `_` takes on a small grey `i32`. End state: the filled tray, the finished line.

**S4.4: In what order?** *(pause beat)*
- Adapters can be chained. This one multiplies each number by ten, then keeps only those over ten. Each step prints a line when it works. With 1, 2 and 3 going in, do you see all the map lines first, and then all the filter lines?
- 4 s.
- No. *Map 1, filter 10. Map 2, filter 20. Map 3, filter 30.* Each number goes all the way through before the next one starts. There's no list of results in the middle.
- *On screen:* `order`; after the ring, its seven lines.

*Animation, slide S4-4*
- The chain's code and the question, still, with the ring.
- After the ring, the output prints in step with the voice, and as each line lands it takes a colour by its number: the two lines of 1 slate, the two of 2 blue, the two of 3 teal. Three pairs, not two triples.
- On "no list in the middle", the space between `.map(…)` and `.filter(…)` in the code opens to show nothing in it, and closes. End state: the coloured pairs and `[20, 30]`.

**S4.5: And no more than you need**
- That's why laziness is useful. Suppose you only want the first match. Ask with `next`, and the work stops there: map 1, filter 10, map 2, filter 20, done. The 3 is never touched. In a list of a million, that's the difference between looking at two items and looking at them all.
- *On screen:* `order_first`; `Some(20)`.

*Animation, slide S4-5*
- A grid: three columns for the items 1, 2, 3, two rows for `map` and `filter`. A single bright point travels it downward: column 1, top to bottom, where 10 is turned away at the foot; column 2, top to bottom, where 20 gets through.
- On "done", the point stops and the result `Some(20)` is taken from the foot of column 2. Column 3 stays unlit.
- On "a list of a million", the columns shrink and multiply to the right past the frame's edge, all dark. End state: two lit columns, the rest dark.

**S4.6: Your size**
- `filter` keeps the items its closure says *true* to. Here's a shop's shoes, and we want the ones in a given size. Look at the closure: the shoe comes in between the pipes, but `shoe_size` doesn't. It's a variable of the function around it, and a closure is allowed to reach out and use it. An ordinary function couldn't. And we use `into_iter`, so we get the shoes themselves back, not references.
- *On screen:* `shoes.into_iter().filter(|s| s.size == shoe_size).collect()`; sneaker 10, sandal 13, boot 10.

*Animation, slide S4-6*
- Three shoes stand on a shelf, drawn with care: a sneaker, a sandal, a boot, each with its size on the sole. The line of code runs under the shelf.
- On "reach out and use it", a thin gold rule runs from `shoe_size` inside the closure out to `shoe_size` in the function's parameter list.
- On "in a given size", the comparison is shown for each, `10 == 10`, `13 == 10`, `10 == 10`. The sandal is set back into shadow, and `shine` (its only use) passes once across the sneaker and the boot. End state: two polished shoes, one in the shade, the line.

## S5. A program, rewritten (~3.2 min) *[pp. 243–246]*

**S5.1: Two copies**
- Let's use this on a real program. It's a small search tool: you give it a word and a file, and it prints every line with that word in it. It starts by reading its arguments, and the code has two calls to `clone` in it. Why? `build` was only lent the list of arguments, and you can't take a string out of something you've borrowed. So it copies both.
- *On screen:* the old `build`: `args: &[String]`, `args[1].clone()`, `args[2].clone()`; `nobody poem.txt`.

*Animation, slide S5-1*
- The command is typed and its two result lines print, so we've seen the program work.
- Then the arguments stand in a glass-fronted case: `minigrep`, `nobody`, `poem.txt`. `args[1]` and `args[2]` each reach up to the glass. On "can't take a string out", the hand stops at the pane, with ``cannot move out of type `[String]` `` (*for example*, with the clones removed).
- On "so it copies both", each word is written out again on a fresh slip outside the glass, letter by letter, while the original stays where it is. The slips go to `Config`. End state: originals in the case, two hand-copied slips in `Config`, both `clone()` calls gold.

**S5.2: It was an iterator all along**
- Now look at where the list came from. `env::args` gives you an iterator. The program was collecting it into a vector, only to lend that vector out. So don't. Pass the iterator straight in. `build` now says: give me anything that iterates over `String`s.
- *On screen:* `let args: Vec<String> = env::args().collect();` struck out; `Config::build(env::args())`; `mut args: impl Iterator<Item = String>`.

*Animation, slide S5-2*
- `env::args()` is a slot paying out a paper strip with the three arguments on it. In the old version the strip is wound up on a flat card marked `Vec`, and the card is held up for `build` to read from.
- On "so don't", the strip unwinds from the card, the card is dropped, and the strip's loose end is put straight into `build`'s hand. The two code lines close up into one in step: `Config::build(env::args())`.
- On "anything that iterates", the parameter's old type `&[String]` is struck through and `impl Iterator<Item = String>` is written above it, with `mut` in front of `args`.
- End state: one strip, running from slot to `build`, the new call and the new signature.

**S5.3: Ask for each in turn**
- Inside, we just ask. The first value is always the program's own name, so we call `next` and ignore what it gives. Then `next` for the word, and `next` for the file. If `next` says `None`, that argument is missing, and we return an error.
- *On screen:* the new body: `args.next();` then the two `match` blocks.

*Animation, slide S5-3*
- The same strip (a continuation), now inside `build`, feeding forward one word each time `next` is called. `minigrep` comes first and is torn off and let fall.
- On "for the word", `nobody` is torn off and goes into `query`, the real piece, not a copy. On "for the file", `poem.txt` into `file_path`.
- On "says `None`", the strip runs out early (*for example*, with only one argument given) and the `None` arm of the second `match` lights. End state: `Config` holding its two originals.

**S5.4: What that bought**
- The two clones are gone. The strings are moved, not copied. The length check is gone, and so are the index numbers, so there's nothing left to get wrong by one. And the messages are better: instead of *not enough arguments*, it can say exactly which one it didn't get.
- *On screen:* old and new messages: `not enough arguments` ⇒ `Didn't get a query string`, `Didn't get a file path`.

*Animation, slide S5-4*
- The old `build` on the left, the new on the right. On each item, its characters in the old code are lifted out and dropped: `.clone()` twice, `args.len() < 3`, `[1]`, `[2]`. The old card ends up full of holes.
- On "exactly which one", two terminals run the two programs with one argument missing, side by side, and the messages land together.
- End state: the two terminals; the new one names the missing piece.

**S5.5: The search itself**
- Now the search. The old version makes an empty vector, loops over the lines, tests each one, and pushes the matches. The new one says what it does: take the lines, keep those that contain the word, collect them. There's no vector to keep changing along the way, and that makes it easier to be sure it's right.
- *On screen:* `search` with the loop; `search` as `.lines().filter(|line| line.contains(query)).collect()`.

*Animation, slide S5-5*
- The loop version fills the card. The one phrase that matters, `line.contains(query)`, is lit in gold.
- On "the new one", `evolve` (its only use) sweeps from left to right and leaves the chain in the loop's place. The gold phrase sits at the same spot in both, so the eye holds on to it while everything round it goes.
- On "no vector", a small gold `mut` (the only one in the old version) is left behind at the edge and fades. End state: the three-line chain.

**S5.6: Don't even collect**
- You can go further. Drop the `collect`, and return the iterator itself. The return type becomes `impl Iterator` over string slices. Then the compiler stops you once: the closure only borrows `query`, and it's about to leave the function. So it has to take `query` along. Add `move`, and it compiles.
- *On screen:* `-> impl Iterator<Item = &'a str>`; E0373's first line; `.filter(move |line| line.contains(query))`.

*Animation, slide S5-6*
- `.collect()` is unhooked from the end of the chain. The chain, now open-ended, starts to slide out through the function's closing brace.
- On "stops you", it jerks to a halt: a short thread still ties the closure to `query` in the parameter list, and the error's first line stands across the way out.
- On "add `move`", the thread is wound in, `query` with it, and settles inside the closure's brackets. The chain slides out through the brace. End state: the chain outside the function, whole, `query` aboard.

**S5.7: What comes after the first look?** *(pause beat)*
- What does that change? Let's print a note every time the search looks at a line. Three lines, and two of them match. The vector version looks, looks, looks, then prints both results. What does the iterator version print after its first look?
- 4 s.
- The first result. It looks, finds one, prints it, and only then looks at the next line. On a huge file, you'd see matches appear as they're found, and not have to wait for the end.
- *On screen:* the output of `lazy_vs_eager`, in two columns.

*Animation, slide S5-7*
- The left terminal runs the vector version: three indented looks, then two results. The right one prints its first look and stops, with the ring.
- After the ring the right one goes on, look and result alternating. Each result is tied to the look above it by a short green bracket.
- On "a huge file", two rows of time are ruled underneath: in the first, all the results are bunched at the far right end; in the second they're spread along it. *(illustration)* End state: both terminals complete, over their two rows.

**S5.8: One loop each, and which style**
- One catch. The program has two searches, one that ignores capitals and one that doesn't, and it used to choose between them with an `if`, then loop over the result. That no longer compiles. Two functions that each return *some iterator* return two different types. The simple answer is a loop in each branch. And which style should you use? Most Rust programmers reach for the iterators. They take some getting used to, but the line that's left is the part that's particular to your problem.
- *On screen:* `` `if` and `else` have incompatible types``; the two branches, each with its `for` loop; then the chain.

*Animation, slide S5-8*
- Two spools in identical wrappers, both labelled `impl Iterator<Item = &str>`, are brought to one spindle. On "two different types", the wrappers are peeled a little: inside, one hub is square and the other round. The compiler's line appears.
- On "a loop in each branch", a second spindle is added, and each spool goes on its own.
- On "which style", the frame clears to the old loop and the chain, side by side, and everything in both fades except `line.contains(query)`: two shapes, one idea. End state: that phrase bright in both.

## S6. Does it cost anything? (~1.3 min) *[pp. 246–247]*

**S6.1: A race**
- All those closures and wrappers. Surely the plain loop is faster? We timed both searches on a hundred thousand lines of text. The loop took 3.1 thousandths of a second. The iterators took 3.2. Do it again and it's the same. That's one laptop and one text, so don't read anything into the gap. But the two are as good as level.
- *On screen:* `for loop 3.1 ms`, `iterators 3.2 ms`; "median of 201 runs, Apple M4 Pro, optimised build".

*Animation, slide S6-1*
- Two blank music rolls of equal length, side by side, unwind at the speeds measured, slowed about a thousand times so they can be seen, with one clock over both. They run neck and neck down the frame.
- The first reaches its end at `3.1`, the second a hair after at `3.2`. The clock shows both, and the small print under it says how it was measured.
- On "as good as level", a straightedge is laid across both ends: the gap is barely wider than its line. End state: the two rolls, the two times, the small print.

**S6.2: The same machine code**
- Here's why. Take a smaller job, the sum of the squares of some numbers. Written with an index, and written as a chain. Both go to the compiler, and what comes out is the same: sixty machine instructions each, the very same ones. It even works on several numbers at once, in both. The closure, the `map`, the calls to `next`: none of them are left.
- *On screen:* `sum_loop` and `sum_iter`, *for example*; the instruction `mla.4s`, four times; "60 = 60".

*Animation, slide S6-2*
- The two sources stand at the left edge, one above the other, sharp. `linearProgressivePixelate` (its only use) runs along each towards the right: the text breaks into coarser and coarser blocks as it goes down towards the machine, until you can't tell what it was.
- At the right edge, clear of the effect, the real instructions are printed sharp in two columns, the four `mla.4s` lines of the main loop lit. The columns slide together and match, row on row.
- End state: two different sources on the left, one column on the right, `60 instructions each`. Small print: *rustc 1.98.1, -O, ARM64; register names differ*.

**S6.3: Zero cost**
- People call this a zero-cost abstraction. It's an old idea from C++: what you don't use, you don't pay for, and what you do use, you couldn't write better by hand. It does depend on the optimiser. In an ordinary debug build, both of our searches took about six times as long. So measure with `--release`, and otherwise write whichever reads better.
- *On screen:* "what you don't use, you don't pay for"; "what you do use, you couldn't hand-code better"; debug 18.9 and 20.3 ms, release 3.1 and 3.2 ms.

*Animation, slide S6-3*
- The names `closure`, `map`, `filter` and `next` are put one by one on a postal scale, and its needle never leaves `0`. On the two halves of the saying, each is lettered on the scale's face.
- On "debug build", `--release` is taken off the command line beneath, and the needle swings over to *six times*. The two pairs of times stand beside it as four bars, the debug pair six times the length of the release pair.
- On "measure with `--release`", the flag goes back on and the needle drops to `0`. End state: the scale at zero, the four bars, the command line.

## S7. The whole idea (~0.4 min) *[p. 247]*

**S7.1: Turn the handle**
- An iterator knows one thing: how to hand you the next item. Adapters change the items on their way through. And nothing at all happens until something asks: a `for` loop, a `sum`, a `collect`. So go back to that first line, the one that did nothing. All it needed was someone to ask.
- *On screen:* source ⇒ adapters ⇒ consumer; `v1.iter().map(|x| x + 1)` then `.collect()`; `[2, 3, 4]`.

*Animation, slide S7-1*
- Back to the opening picture, the silent organ with its counter at `0`. The three parts are named as they're spoken: the book, the sliding plate, the handle. All callbacks.
- On "someone to ask", `.collect::<Vec<_>>()` types onto the end of the line, and the handle turns. Three rows pass, the counter goes 1, 2, 3, and 2, 3, 4 come out.
- The handle comes to rest. End state: the organ, the finished line, `[2, 3, 4]`.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **`sort_by_key` doesn't call its closure "once for each item in the slice"** (p. 238). The source's own counting program prints `sorted in 6 operations` for three rectangles, because the sort asks for both keys at every comparison. The counts in `sort_counts` bear it out: 60 calls for 10 items, 22,354 for 1,000. The method that does call once per item is `sort_by_cached_key`. The source's conclusion (it's called more than once, so the bound is `FnMut`) is right, and Part 1 S6.3 and S6.5 say it correctly.
2. **The lazy `search` needs two things the source doesn't mention** (p. 246). It says to drop `collect` and change the return type, and to update the tests.
   - The closure then borrows the parameter `query` and leaves the function, so it doesn't compile without `move` (E0373, `lazy_no_move`).
   - If the case-insensitive search is changed too, as it suggests, the `if … else …` in `run` fails with E0308, because the two functions' hidden types differ (`grep_lazy_if`). A loop in each branch fixes it (`grep_lazy`). S5.6 and S5.8 say both.
3. **E0308 for two types** (p. 234) now puts the suggestion in its own `help` block (`5.to_string()`), and adds a note that the closure was called earlier with a `String`. The note is quoted in S2.3.
4. **E0507** (p. 238) now labels the string's creation and the push (`` `value` is moved here``), and adds a help about `FnOnce` and a suggestion to clone. The line numbers, 15, 17 and 18, match the print.
5. **The `unused Map` warning** (p. 241) has a longer note, ``(part of `#[warn(unused)]`)``, and a `let _ =` suggestion. The line shown, *iterators are lazy and do nothing unless consumed*, is unchanged.
6. **Closures don't accept "any type"** (p. 234). "We can call the closure with any type, which we've done here with String the first time" means: the *first* call may use any type. S2.3 says it that way.
7. **"Methods that call `next` are called consuming adapters"** (p. 241). Adapters such as `map` also call `next` on the iterator inside them, later. Part 2 says *consume*, and keeps *adapter* for the ones that return a new iterator.
8. **`Didn't get a filepath`** (p. 245) is printed as `a file path` in S5.3 and S5.4, and in `check/`. Only the message's wording is ours.
9. **The benchmark** (p. 247) used the text of a novel and reported about 19.6 and 19.2 million nanoseconds, with the iterator ahead. Those figures belong to the authors and aren't shown. Ours use a generated text, and have the loop about 2 % ahead, four sessions out of four. Both agree on the point: the difference is too small to choose by.
10. **The saying about zero overhead** is Bjarne Stroustrup's, quoted in the source from a 2012 talk. It's paraphrased in S6.3 as "an old idea from C++", with nobody named.
11. **"The same assembly":** checked on one small function, not on the two searches. Optimised for ARM64, `sum_loop` and `sum_iter` have the same 60 instructions. `check.py` compares them ignoring registers, labels and order. The search versions weren't compared this way, and S6.2 says "take a smaller job".
12. **`Fn` closures called "concurrently"** (p. 236): `Fn` allows it, but calling from several threads also needs the closure to be shareable between threads. The word is left out.
13. **Added and compiled for the videos** (*for example*):
    - Part 1: `shirts_fn`, `shirts_called`, `never_called`, `closure_not_mut`, `once_twice`, `move_twice`, `kinds`, `any_kind`, `vec_new`, `sort_counts`.
    - Part 2: `index_loop`, `many_sources`, `next_not_mut`, `own_iterator`, `three_iters`, `into_iter_after`, `sum_after`, `map_lazy_print`, `collect_no_type`, `order`, `order_first`, `grep_no_clone`, `lazy_vs_eager`, `bench`, `asm`.
    - `thread_no_move` and the cases near it use the one-line closure from the source's example with no braces; the behaviour is the same.
14. **Warnings left out** on screen, labelled *build output trimmed*: ``field `height` is never read`` in the rectangle programs; unused variables in `iter_idle` and `shirts_fn`.
15. **`check/check.py`:** 52 cases, 52/52 match. Run with `python3 check/check.py`, or `--update` to re-record. `bench` prints its times to the terminal and never compares them; it checks only that both searches find the same lines. No `target/` folders are left in `check/`.

## Appendix B: Pronunciation (ElevenLabs)
- `||` "two pipes", or nothing: "the closure calls most stocked". `|x| x + 1` "x plus one"; as a reading, "take x, give back x plus one".
- `unwrap_or_else` "unwrap or else"; `most_stocked` "most stocked"; `sort_by_key` "sort by key"; `sort_by_cached_key` "sort by cached key".
- `FnOnce` "F-N once"; `FnMut` "F-N mute", as in *mutate*; `Fn` "F-N". Check all three: *FnMut* may come out as "fun mutt". The S5.3 line "That's FnMut, for mutate" helps.
- `iter` "itter"; `iter_mut` "itter mute"; `into_iter` "into itter". Check that `iter` isn't read "eye-ter".
- `env::args` "the env args function" (bare "env args" has been read as "env vars"); `Vec::new` "vec new"; `Vec` "vec"; `Vec<_>` "vec of underscore", or "Vec, and an underscore".
- `impl Iterator` inside a sentence, never at its start: "the return type becomes impl Iterator". A sentence that opens with "Impl" has been read as "impulse".
- `println!` "print line"; `u32` "U thirty-two"; `i32` "I thirty-two"; `Some(&1)` "Some of 1"; `&1` "reference to 1".
- `poem.txt` "poem dot text"; `--release` "dash dash release"; E0308 and the other codes are shown, not read.
- "consumed", "lazy", "adapter" are ordinary words. "3.1 thousandths of a second", not "3.1 M-S".

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit, copied from `products/too-much-in-main` (it has the lifetime and attribute colours and the newer compiler-message card).
- **New components:**
  - Part 1: the dive boat (side view, with a deck of named trays; top view for S3-1), the diver (one swimming pose, one seated), the hose (an `interpolatePath` between two anchors), the tank with a gauge window, the gutter bar that shows a borrow's extent;
  - Part 2: the street organ (side view), the key frame (close-up), the folding book with punched rows, the handle with a turn counter, the sliding plate, the item grid.
- **People:** the diver is a plain silhouette with a clear pose: mask, fins, hood. No face.
- **Effect notes:**
  - `radialProgressiveBlur` acts on the deck layer only; the three text lines sit above it. `exposure` and `turbulentDisplace` last under a second and end before text in their area has to be read.
  - `snowFall`'s flakes: about 60, small, slow, at low opacity, on a layer above the letters. The settled silt is an ordinary drawn layer that grows.
  - `outline` needs the closure's text as its own transparent layer.
  - `linearGradientTint` tints one still cross-section; the lamps are above it.
  - `lines` and `dotGrid` are generated patterns, so mask them to the staff area and the card.
  - `cylinder` wraps one flat strip image. Check that the front figure is readable at rest, at about 90 px.
  - `evolve` runs over a composite of both versions. Line the gold phrase up in the two layers first.
  - `linearProgressivePixelate`: keep the sources' first words sharp and the sharp instruction column outside its rectangle.
- **The borrow bar** (S3-2 to S3-4) must start and end on the exact lines rustc names: 5 to 8 in `borrows_mutably_print`.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand. The timings in S6 come from the header of section 0: if they're measured again, change them there first.

## Appendix D: Decisions and cuts
1. **Split in two.** Closures and iterators each fill about 11 minutes and stand alone. The search program and the cost question belong with iterators, because both are about them.
2. **The search program is recapped, not assumed.** Viewers of Part 2 see it run before its code is discussed. Only the two functions that change are shown.
3. **Functional programming** as a name for the style is left out. The source itself declines to discuss it.
4. **Associated types** are reduced to "say what type of item you give out".
5. **Added, because the material raises the question:** when the closure runs (Part 1 S1.3); `move` against `FnOnce` (S5.4); six calls for three items (S6.5); writing your own `next` (Part 2 S2.4); the order of work in a chain, and stopping early (S4.4, S4.5); why the lazy search needs `move` (S5.6).
6. **The source's hint about parallel searching** (p. 246: no shared vector to manage) is cut. It would need threads explained a second time.
7. **Loop unrolling and bounds checks** (p. 247) are covered by what the viewer can see: the same sixty instructions, working on several numbers at once.
8. **Cuts if long, in order:**
   - Part 1: S6.2; the second half of S2.2; S4.3's clone; S2.4 folded into S2.3.
   - Part 2: S1.3; S4.3; the second half of S5.4; S6.3's debug figures.

   Together they save about 1 minute per part. Neither part needs them at the measured length.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 231 | opening: functional style; closures and iterators introduced | 1·S1.2, 2·S1 (the style's name is cut: D.3) |
| pp. 231–233 | *Closures*; *Capturing the Environment*: the shirt giveaway; `unwrap_or_else`; capturing `self`; functions can't capture | 1·S0.1, 1·S1 |
| pp. 233–234 | *Inferring and Annotating Closure Types*: why functions need types; optional annotations; four forms; must be called; one concrete type | 1·S2 |
| pp. 234–235 | *Capturing References or Moving Ownership*: three ways; reading; changing; no print between | 1·S3 |
| pp. 235–236 | `move` and a new thread | 1·S4 |
| p. 236 | *Moving Captured Values Out of Closures*: what a body can do; `FnOnce`, `FnMut`, `Fn` | 1·S5 |
| pp. 236–237 | `unwrap_or_else`'s definition; function names in place of closures | 1·S6.1, 1·S6.2 |
| pp. 237–239 | `sort_by_key`; the closure that moves a value out; the counter | 1·S6.3–S6.5 |
| pp. 239–240 | *Processing a Series of Items with Iterators*: the pattern; laziness; `for`; index loops | 2·S1 |
| p. 240 | *The Iterator Trait and the next Method*: `Item`; `next`; `mut`; `iter`, `into_iter`, `iter_mut` | 2·S2 |
| pp. 240–241 | *Methods That Consume the Iterator*: `sum` | 2·S3 |
| pp. 241–242 | *Methods That Produce Other Iterators*: `map`; the warning; `collect`; chains | 2·S0.1, 2·S4.1–S4.5 |
| pp. 242–243 | *Closures That Capture Their Environment*: `filter` and the shoes | 2·S4.6 |
| pp. 243–244 | *Improving Our I/O Project*; *Removing a clone Using an Iterator* | 2·S5.1 |
| pp. 244–245 | *Using the Returned Iterator Directly* | 2·S5.2 |
| p. 245 | *Using Iterator Trait Methods* | 2·S5.3, 2·S5.4 |
| pp. 245–246 | *Clarifying Code with Iterator Adapters*; returning the iterator | 2·S5.5–S5.8 |
| p. 246 | *Choosing Between Loops and Iterators* | 2·S5.8 |
| pp. 246–247 | *Performance in Loops vs. Iterators* | 2·S6 |
| p. 247 | *Summary* | 1·S7, 2·S7 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: a sealed steel drum under the boat, reaching for `store`.
- S0-2: a diver rolling backward off the rail; the title on the hull.
- S1-1: shirts on a rail, regrouped by colour.
- S1-2: **`outline`** round the argument that is code; the pipes opening a slot.
- S1-3: a diver who stays on the rail, or goes in (pause).
- S1-4: the air hose (recurring) clipped to `self`.
- S2-1: four rows in fixed columns, the optional parts lifting out.
- S2-2: a brass plate on a door against types pencilled on a card.
- S2-3: two metal tags, stamped once.
- S2-4: **`snowFall`**, silt on a closure nobody calls.
- S3-1: **`radialProgressiveBlur`**, the lamp's circle on a crowded deck.
- S3-2: the borrow bar in the gutter.
- S3-3: a hand on the tray's rim; the bar in gold.
- S3-4: the bar crossing a print (pause; a continuation of the bar).
- S4-1: the boat leaving; **`turbulentDisplace`** where it was.
- S4-2: the tank (recurring) filled with `list`.
- S4-3: the clean patch where the tray stood.
- S5-1: a door with two sides, in and out.
- S5-2: a hand flare; **`exposure`**.
- S5-3: two live closures with call buttons.
- S5-4: the gauge window turned round twice (pause).
- S5-5: **`linearGradientTint`**, three depths, three lamps.
- S6-1: the `match` traced twice, a counter that never passes 1.
- S6-2: pipes and brackets slipping away.
- S6-3: calipers across three rectangles.
- S6-4: a string leaving its socket, and a second call that finds it bare.
- S6-5: `+1` from both ends of each comparison; two bars at one scale.
- S7-1: callbacks to the drum, the hose, the tank, the flare and the lamp.

**Part 2:**
- S0-1: the silent street organ, `called 0 times`.
- S0-2: the title punched through a folding cardboard book.
- S1-1: the loop's chores lifted out and boxed.
- S1-2: the handle's first turns.
- S1-3: a ribbon, a tape measure, a chain of tags and a till roll through one frame.
- S2-1: a page of methods hanging from one finger.
- S2-2: four paper slips.
- S2-3: a brass slider, pinned without `mut`.
- S2-4: **`cylinder`**, a drum in place of a book.
- S2-5: tracing paper, a pencil, and the pages handed out.
- S3-1: three bars stacked into six.
- S3-2: a name swallowed by `sum( )` (pause).
- S4-1: **`lines`**, a staff; hollow notes one line higher.
- S4-2: **`dotGrid`**, a blank card being punched.
- S4-3: a pipe swinging over four containers.
- S4-4: output lines coloured in pairs (pause).
- S4-5: a grid travelled by columns, then left dark.
- S4-6: three shoes; **`shine`**.
- S5-1: a glass-fronted case and two words copied by hand.
- S5-2: a paper strip unwound from its card and handed over directly.
- S5-3: a strip torn off piece by piece.
- S5-4: the old code left full of holes.
- S5-5: **`evolve`**, the loop giving way round one gold phrase.
- S5-6: a chain held at the brace by one thread.
- S5-7: two terminals, results bunched or spread (pause).
- S5-8: two spools with different hubs.
- S6-1: two rolls unwinding to the measured times.
- S6-2: **`linearProgressivePixelate`**, sources dissolving towards the machine.
- S6-3: a postal scale that reads 0, until `--release` comes off.
- S7-1: callbacks to the organ, the plate, the handle and the counter.

**Checked against earlier outlines:** *Logic Plus Control* has a music box with a pinned drum and a crank that turns by itself. The street organ here reads a cardboard book and never turns by itself, and the one drum (S2-4) is a strip wrapped for a single slide. *Fill In the Type* has notes on a stave (a song sung from memory); here the staff measures `x + 1`. *Why3 as a Library* and its neighbours have a diving bell and a gangplank; neither is used. The sealed drum, the hand flare, the diver's hose and tank, the street organ and the folding book appear in no earlier outline (grepped 2026-12-17).
