# Each in Its Own Way *(working title)*
### Object-oriented ideas in Rust, in two parts: how one list can hold many kinds of thing, and two ways to make a value's behaviour depend on its state

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Object-Oriented Programming Features": `material/The-Rust-PL.pdf`, PDF pp. 338–354. Builder tags like *[p. 339]* name the source pages, for the builder only. Every program and compiler message on screen was compiled, and run where it compiles, with rustc/cargo 1.98.1. `check/check.py` rebuilds all 42 cases in a scratch copy and diffs against `check/expected/`: 42/42 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Each in Its Own Way*** (Part 1 here, ~14 min): what people mean by "object-oriented" and which parts Rust has; hiding the insides of a type; why there's no inheritance, and what does its two jobs; trait objects, `Box<dyn Draw>`, and a screen that draws things nobody had written yet; what a call through a trait object does, and what it costs.
  - ***Not Until It's Ready*** (Part 2 here, ~13.5 min): a blog post that mustn't show its text before it's approved, built twice. First the state pattern, with a private state object that has its own rules. Then each state as its own type, so that a wrong step doesn't compile. Then the two compared on the same changes.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other. Part 2 recaps trait objects in one sentence.
- **It never points at its source.** Not "the book", "chapter", "listing", or a page. It names no people. It makes no forward references: the source's pointers to dynamically sized types, macros and the reference manual are dropped or answered on the spot.
- **Code and compiler messages are exact,** as rustc 1.98.1 prints them (Appendix A lists every difference from the printed text). A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `sphere`, one word with a different definition on every side (S1-1);
    - `filmBurn`, the one feature Rust leaves out, burnt through (S3-1);
    - `pixelate`, a value whose type has been forgotten, all but one ability (S4-4);
    - `vibrance`, one row with many kinds in it (S5-3);
    - `zigzag`, the bellows between a call and its code, squeezed shut (S6-2);
    - `lightning`, the jump from the call to the right method while the program runs (S6-3).
  - **Part 2:**
    - `tvSignalOff`, a channel with no programme yet (S2-3);
    - `colorCorrection`, the same text, dull until its state lets it show (S2-8);
    - `flannel`, two methods cut from the same cloth (S3-4);
    - `whiteNoise`, words that nobody reviewed (S3-5);
    - `shatter`, the old value that can't be used again (S4-4);
    - `radialProgressivePixelate`, a step that looks the same from outside (S5-2).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `::`, `->`, `&'a`, `<dyn …>`, `?` and rustc's gutter in JetBrains Mono. Ligatures stay off.

---

## 0. Production frame

| | Part 1 · *Each in Its Own Way* | Part 2 · *Not Until It's Ready* |
|---|---|---|
| **Target runtime** | ≈ 14 min: 9 parts of the argument (S0–S8), 30 beats, about 11,300 characters at the real eleven_v4 rate (about 14 a second) | ≈ 13.5 min: S0–S6, 31 beats, about 10,800 characters |
| **Assumed audience** | Writes simple Rust: structs, `impl`, traits, generics, `Vec`, `Box`. May have used an object-oriented language; doesn't need to have. | Same, and has met `Option`, ownership, and a method that takes `self`. `Box<dyn State>` gets a one-sentence recap. |
| **Thesis** | Rust keeps the useful parts of object orientation and takes them apart. Data goes in structs and enums, behaviour in `impl` blocks, privacy is the default, and there's no inheritance. When one list has to hold many kinds of thing, you name what they can all do in a trait, and store `Box<dyn Trait>`: a pointer to the value, and a pointer to that type's own methods. The compiler still checks every value. The price is a small lookup at each call. | When what a value does depends on its state, you can keep the state inside, as an object with its own rules: callers never see it, and nothing happens if they call things in the wrong order. Or you can make each state a type: a step consumes one type and returns the next, and a call in the wrong order doesn't compile. The first hides the steps; the second makes the compiler enforce them. |
| **One-line answer** | Ask for what it can do, not for what it is. | Hide the state, or make the state a type. |

**Terminology** (say each once, where it first appears):
- **Part 1:** object; method; encapsulation; public interface; private; inheritance; parent and child type; default method, override; polymorphism; trait bound; library, crate; trait object; `dyn`; duck typing; static dispatch, monomorphization; dynamic dispatch; method table (vtable); inlining; dyn compatible.
- **Part 2:** workflow; draft, review, published; state pattern; state object; transition; placeholder; `take`; consume; delegate; `as_ref`; lifetime; enum, `match`; coupled; default method; shadowing.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`pub`, `struct`, `impl`, `trait`, `dyn`, `for`) violet;
  - types, traits and variants (`Button`, `Draw`, `Box`, `Option`, `Some`) teal;
  - values and literals gold;
  - functions and methods (`draw`, `approve`, `take`) blue;
  - lifetimes (`'a`) orange;
  - compiler errors red; successful runs green;
  - terminal panels on a darker ground (#101216).
- **Type colours, fixed for Part 1's drawings:** `Button` blue, `TextField` gold, `SelectBox` orange. On code cards every type stays teal.
- **State colours, fixed for Part 2's drawings:** draft gold, review violet, published green.
- **Recurring elements, both parts:** the Rust code card; the terminal card; the compiler message card, laid out as rustc prints it; the countdown ring.
- **Part 1's own recurring elements:**
  1. **the platform:** a row of music stands on a low stage, one stand for each element of the `components` list;
  2. **the folder:** a slim folder with two ribbons hanging from its spine, the picture of a `Box<dyn Draw>`. The gold ribbon goes to the value, the violet one to its type's methods. It first appears in S4-3 with its ribbons plain; S6-1 says what they're tied to.
- **Part 2's own recurring elements:**
  1. **the mesh cage:** a tall cage with one slot on its front frame, the picture of a `Post` in the first design. Whatever is in it, the outside never changes: the same three brass levers, `add_text`, `request_review`, `approve`, and one small window, `content`;
  2. **the rule card:** the state object. A card that fits the slot, with the state's name and its rules on it.
- **Worlds:**
  - Part 1 draws its few metaphors from **an orchestra**: a timpani and its gauge, the stands, the conductor's beat, a folder of parts, a blind audition.
  - Part 2 uses **a butterfly house**: the caterpillar that feeds, the chrysalis that hangs closed, the butterfly that visitors come to see.

  Code, terminals and compiler messages stay plain. No earlier outline uses either world; *Typed and Sewn* has a caterpillar for a list, so Part 2's is never drawn as a row of cells.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - **`AveragedCollection`:** private `list` and `average`; public `add`, `remove`, `average`; private `update_average`. A small public `new` is added (*for example*), because without one nobody outside could make a value (Appendix A). Adding 10, 20, 60 and asking for the average prints `30`; after one `remove`, `15`.
    - With `list` public, and `scores.list.push(90)` after `add(10)`, `average()` still prints `10` (*for example*). With it private: ``error[E0616]: field `list` of struct `AveragedCollection` is private``.
    - New insides (*for example*): a running `total` in place of the stored average. `main` isn't touched, and prints `30` and `15`.
    - With `list` public and changed to a `HashSet` (*for example*): ``error[E0599]: no method named `push` found for struct `HashSet<T, S, A>` in the current scope``.
  - **`Summary`** with a default `summarize` (*for example*): `Article` takes the default, `(Read more...)`; `Post` overrides it, `a post by ferris`.
  - **The `gui` library,** and an `app` that uses it. The bodies of `draw` print a line each (*for example*; the source leaves them empty):
    ```rust
    pub trait Draw {
        fn draw(&self);
    }

    pub struct Screen {
        pub components: Vec<Box<dyn Draw>>,
    }

    impl Screen {
        pub fn run(&self) {
            for component in self.components.iter() {
                component.draw();
            }
        }
    }
    ```
    `main` holds a `SelectBox`, which belongs to `app`, and a `Button`, and prints:
    ```text
    ( Yes | Maybe | No )
    [ OK ]
    ```
    - A `String` in the list:
      ```text
      error[E0277]: the trait bound `String: Draw` is not satisfied
        --> app/src/main.rs:5:26
         |
       5 |         components: vec![Box::new(String::from("Hi"))],
         |                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ the trait `Draw` is not implemented for `String`
      ```
    - The generic `Screen<T: Draw>` with a select box and a button in one list:
      ```text
      error[E0308]: mismatched types
        --> app/src/main.rs:28:31
         |
      28 |         components: vec![ask, ok],
         |                               ^^ expected `SelectBox`, found `Button`
      ```
    - `Vec<dyn Draw>` with no pointer (*for example*): ``error[E0277]: the size for values of type `(dyn Draw + 'static)` cannot be known at compilation time``.
    - Sizes on this 64-bit machine (*for example*): `Button` 32 bytes, `Dot` (one `u32`) 4, `Box<Button>` 8, `Box<dyn Draw>` 16.
    - `component.label` through a `Box<dyn Draw>` (*for example*): ``error[E0609]: no field `label` on type `Box<dyn Draw>` ``.
    - `fn duplicate(&self) -> Self;` added to `Draw` (*for example*): ``error[E0038]: the trait `Draw` is not dyn compatible``, ``...because method `duplicate` references the `Self` type in its return type``.
- **Part 2:**
  - **The goal,** with the same `main` throughout the first design:
    ```rust
    let mut post = Post::new();

    post.add_text("I ate a salad for lunch today");
    assert_eq!("", post.content());

    post.request_review();
    assert_eq!("", post.content());

    post.approve();
    assert_eq!("I ate a salad for lunch today", post.content());
    ```
  - **The state pattern,** finished, runs it without a word. Printing `content()` in place of each assertion (*for example*) gives `""`, `""`, `"I ate a salad for lunch today"`. Around it:
    - `content` as a placeholder that always returns `""`: the last assertion fails, with the real text on the left and `""` on the right;
    - a plain `Box<dyn State>` with no `Option` (*for example*): ``error[E0507]: cannot move out of `self.state` which is behind a mutable reference``;
    - no `as_ref` (*for example*): E0507 again, ``behind a shared reference``;
    - no `'a` on `content` (*for example*): `error: lifetime may not live long enough`;
    - `approve` before any review (*for example*): `content()` is still `""`;
    - `approve` written once in the trait, returning `self`: ``error[E0277]: the size for values of type `Self` cannot be known at compilation time``;
    - `add_text` after `approve` (*for example*): prints `I ate a salad for lunch today, and then a whole cake`;
    - the same design with an enum and `match` (*for example*): passes the same `main`.
  - **States as types:** `DraftPost`, `PendingReviewPost`, `Post`.
    - `post.content()` on a draft:
      ```text
      error[E0599]: no method named `content` found for struct `DraftPost` in the current scope
       --> src/main.rs:6:25
        |
      6 |     assert_eq!("", post.content());
        |                         ^^^^^^^ private field, not a method
      ```
    - the old draft used after `request_review` (*for example*): ``error[E0382]: borrow of moved value: `post` ``;
    - `request_review()` with its result thrown away, then `approve()` (*for example*): ``no method named `approve` found for struct `DraftPost` ``;
    - `Post { content: … }` written by hand (*for example*): E0451, ``field `content` of struct `Post` is private``;
    - `add_text` on a published post (*for example*): ``no method named `add_text` found for struct `Post` ``;
    - a draft and a post under review in one `vec!` (*for example*): E0308, ``expected `DraftPost`, found `PendingReviewPost` ``.
  - **Two changes, made in both designs** (*for example*; the source sets them as exercises): a `reject` that sends a post back to draft, and two approvals before publishing. All four versions compile and run.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S2.4, Someone reaches in.** The `list` field is public. The collection holds 10. Code outside pushes 90 straight onto the list. What does `average()` say? *(10. The stored average was never updated.)*
  2. **S5.4, One type parameter.** The screen is written as `Screen<T: Draw>`, with a `Vec<T>`. Does a list with a select box and a button compile? *(No. The select box settles what `T` is, and a button isn't one.)*
  3. **S7.1, The button's label.** A `Box<dyn Draw>` was made from a `Button`, and `Button` has a public field, `label`. Can you read `component.label`? *(No. All the type promises is `draw`.)*
- **Part 2:**
  1. **S2.7, Skipping the review.** A new post, some text, and straight to `approve()`. What does `content()` return? *(An empty string. `Draft`'s rule for `approve` is to return itself.)*
  2. **S3.5, One more sentence.** The post is published. Now somebody calls `add_text(", and then a whole cake")`. What does `content()` show? *(All of it. `add_text` never asks the state, so the new words go out unreviewed.)*
  3. **S4.4, The old draft.** `let review = post.request_review();`, and then `post.add_text(…)`. Does it compile? *(No. `request_review` took the draft. There's no draft left to write in.)*

---

# PART 1 · *Each in Its Own Way* (~14 min)

## S0. Cold open (~0.6 min) *[p. 341]*

**S0.1: A list of things that don't exist yet**
- You're writing a library that draws windows. A window has a button in it, and a text field, and to show the window you go down the list and tell each one to draw itself. Then you publish the library. A week later somebody else needs a drop-down box, so they write one. It has to go in your list. Your code, already finished, has to draw something you never knew about. How do you write that list?
- *On screen:* a window with a button and a text field; a list with two filled places and one empty.

*Animation, slide S0-1*
- A plain application window (*illustration*) stands beside an upright list of slots. On "a button", "a text field", each control in the window sends a thin line to its own slot, and the slot takes the control's colour. On "tell each one to draw itself", the window goes blank, a marker runs down the list, and each control redraws in its own manner as the marker passes: the button's border snaps round it, the text field draws its line and blinks a cursor.
- On "publish", the list is closed under a thin pane of glass, stamped with nothing, simply finished. On "a drop-down box", an orange control slides in from the far right, outside the glass, and stops against it.
- End state: a finished list with one empty slot, and a newcomer outside.

**S0.2: Title**
- Title "Each in Its Own Way"; subtitle "what Rust does with object-oriented ideas".
- *On screen:* the title card.

*Animation, slide S0-2*
- Darkness, then a conductor's desk lamp comes on at the bottom of the frame and lights a row of empty music stands from below, left to right: the platform's first appearance.
- The title is set on the front edge of the stage, where the light falls last. Nothing else moves.

## S1. Is Rust object-oriented? (~0.9 min) *[pp. 338–339]*

**S1.1: It depends who you ask**
- Is Rust an object-oriented language? People have been arguing about what that phrase means since the nineteen sixties, and by some of the definitions the answer is yes, and by others it's no. So let's not argue about the label. Three ideas come up again and again: objects, encapsulation, and inheritance. Take them one at a time, and see what Rust does with each.
- *On screen:* "object-oriented"; then the three words in a column.

*Animation, slide S1-1*
- `sphere` (its only use): the phrase *object-oriented* is printed all round a globe, and between its repeats run short definitions (*illustration*): "messages between objects", "data plus methods", "classes and subclasses", "hidden insides". The globe makes one slow turn, so that each "yes" and "no" in the narration meets a different definition at the front.
- On "Three ideas", the globe flattens back to a sheet and the sheet thins to three lines, which move to a column on the left: **objects**, **encapsulation**, **inheritance**. Each has an empty box beside it.
- End state: three words, three empty boxes.

**S1.2: Objects**
- One well-known definition says: an object packages data together with the procedures that work on that data. Those procedures are its methods. By that definition, Rust has objects. A struct or an enum holds the data. An `impl` block gives it methods. You write the two separately, and nobody calls a struct an object. But you get the same thing: data that comes with its own operations. So, the first one, yes.
- *On screen:* `struct Button { … }` and `impl Button { … }`; the first box filled, *yes*.

*Animation, slide S1-2*
- Two cards, the struct with its fields and the `impl` block with one method, `fn click(&self)` (*illustration*), hang apart. On "packages", their facing edges are shown to be the two halves of one clasp, and they close. On "You write the two separately", they part again by a finger's width, and the thin line of the clasp stays visible between them.
- A value, `Button`, is drawn beneath, and its method is called on it: `ok.click()`. The dot between them lights, the same join in one character.
- End state: the pair of cards; in the column, *objects: yes*.

## S2. Hiding the insides (~2.3 min) *[pp. 339–340]*

**S2.1: What encapsulation is for**
- Encapsulation means that code using a value can't reach into its insides. It goes through the public interface: the functions you chose to offer. That does two jobs. The value can keep its own parts in step, because nobody else is moving them. And you can change the insides later, without breaking anyone's code. In Rust everything is private until you write `pub`.
- *On screen:* "keeps its parts in step"; "lets you change the insides"; `pub`.

*Animation, slide S2-1*
- A timpani, the big kettle drum, in side view: copper bowl, skin, tuning rods round the rim, a foot pedal, and a pitch gauge with a pointer. On "can't reach into its insides", the rods and the linkage in the bowl are seen through the copper as a faint cutaway, then the copper turns solid over them.
- On "keep its own parts in step", a foot presses the pedal once. Skin and pointer move together, by the same amount. On "change the insides", the linkage in the bowl is swapped behind the solid copper, seen only as a shifting glow at the seams, and the next press of the pedal gives the very same movement.
- End state: the drum; only its pedal and its gauge are lit.

**S2.2: A list that knows its average**
- Here's a small example. `AveragedCollection` holds a list of numbers, and also their average, so that nobody has to work it out again each time they ask. The struct is public. Its two fields aren't. And there's a good reason: those two fields have to agree. Whenever the list changes, the average has to change with it.
- *On screen:* the struct.
  ```rust
  pub struct AveragedCollection {
      list: Vec<i32>,
      average: f64,
  }
  ```

*Animation, slide S2-2*
- The struct types on. Below it, its value: the numbers `10` and `20` as bars standing on a floor, and a level line at their average height, 15.
- On "have to agree", `60` is set down as a third bar, and for a moment the level line stays at 15, plainly wrong. On "has to change with it", the line rises to 30.
- End state: three bars, the line at 30, and the two private fields lit in the code.

**S2.3: Three ways in**
- So we offer three methods: `add`, `remove`, and `average`. `add` pushes a number, then calls `update_average`. `remove` takes the last one off, then calls `update_average` too. That helper has no `pub`: it's nobody's business but ours. And `average` lets you read the number, without letting you set it. Add 10, 20 and 60, and the average is 30. Remove one, and it's 15.
- *On screen:* the four method signatures, `add`'s body in full; the program's output, `30` and `15`.

*Animation, slide S2-3*
- The `impl` block as a plan: three openings in its outer edge, one for each public method, and `update_average` standing inside with no opening of its own.
- On "`add` pushes", a call enters by the first opening, touches the list, turns inward through `update_average`, and leaves; its path stays drawn. On "`remove`", a second path comes in by the second opening, and joins the first one at `update_average`. On "read the number", the third path goes in and straight back out, and passes nothing but the average.
- `30` and `15` print on the terminal as they're spoken. End state: three paths, two of which share one point.

**S2.4: Someone reaches in** *(pause beat)*
- Suppose the list had been public. The collection holds a single 10. Some other code pushes 90 straight onto the list. Now ask for the average. What does it say?
- 4 s.
- It says 10. The real average is 50, but nothing told the stored one to change. With the field private, the mistake isn't possible. The compiler answers: *field list is private*.
- *On screen:* `scores.list.push(90);`, `scores.average()`; then `10`; then the E0616 line. *For example.*

*Animation, slide S2-4*
- The drum again (callback to S2-1), with its gauge at 10. A hand with a key turns one tuning rod directly. Then everything holds still: the question and the ring.
- On "It says 10", the skin is struck and its true pitch is written over it as `50`; the gauge's pointer hasn't moved from `10`.
- On "With the field private", the copper rim slides over the rods, the key finds nothing to turn, and the compiler's line types in under it. End state: the closed drum, and E0616.

**S2.5: Changing the insides**
- Here's the second job. Say you'd rather keep a running total, and divide when you're asked. Every line inside changes. The three public signatures don't. So the program that uses it compiles as it is, and prints the same answers. Had the list been public, its type would have been part of the deal. Swap the vector for a hash set, and other people's calls to `push` stop compiling, because a hash set doesn't have one. So: encapsulation, yes. Rust has that too.
- *On screen:* the struct before and after, `average: f64` ⇒ `total: i32` (*for example*); `main`, unchanged; then ``no method named `push` found for struct `HashSet<T, S, A>` ``.

*Animation, slide S2-5*
- A split card: `main` on the left, the type on the right, with the three public signatures down the seam between them. On "Every line inside changes", the right side's lines are replaced one by one, top to bottom, behind the signatures, which don't move. The left side never flickers. `30` and `15` print again.
- On "Had the list been public", `list: Vec<i32>` joins the seam as a fourth line. On "a hash set", it changes to `HashSet<i32>`, and the thread from it to a `push(90)` on the left pulls tight and snaps off at `push`, with the compiler's line beneath.
- End state: the seam with three lines, the fourth struck through; in the column, *encapsulation: yes*.

## S3. No inheritance (~2.0 min) *[pp. 340–341]*

**S3.1: The one that's missing**
- Inheritance means that one type can be declared as a child of another, and gets the parent's data and the parent's methods without writing them again. Rust doesn't have it. There's no way to write a struct that inherits another struct's fields and methods, short of writing a macro to copy them in. So the third box is a no. But people reach for inheritance for two reasons, and Rust has something for each.
- *On screen:* a parent type with two children (*illustration*); the third box, *no*; then "1: reuse code", "2: use one type in another's place".

*Animation, slide S3-1*
- A family tree of types fills the frame: `Component` above, `Button` and `Image` below, with the parent's fields and methods flowing down the branches into both children.
- On "Rust doesn't have it", `filmBurn` (its only use) opens at the fork of the branches and eats outward until the whole tree is gone. The dark ground is left, and the word *no* in the third box.
- On "two reasons", two short lines of text are written on the cleared ground, the second further right. End state: the column with yes, yes, no; the two reasons.

**S3.2: Reason one: reuse**
- The first reason is to write some code once and have several types use it. A trait can do some of that, with a default method: the trait supplies a body, and every type with the trait gets it for free. `Article` writes nothing, and can already summarize itself: *read more*. `Post` would rather do it differently, so it writes its own version, and that one wins. That's close to a child class inheriting a method, or overriding it. The limit is that only methods come this way, not fields.
- *On screen:* the trait with a default body; `impl Summary for Article {}`; `Post`'s own `summarize`; the output `(Read more...)`, `a post by ferris`. *For example.*

*Animation, slide S3-2*
- Two stands on the platform. A printed page, the default `summarize`, stands behind them both on a tall shared rack, large enough to read past either stand.
- On "writes nothing", `Article`'s stand is bare, and looking at it you read the page behind: `(Read more...)`. On "writes its own version", a handwritten page is set on `Post`'s stand and covers the shared page exactly. `a post by ferris`.
- On "not fields", a drum is offered to the shared rack and has nowhere to sit. End state: one stand showing the page behind it, one showing its own.

**S3.3: Reason two: one in place of another**
- The second reason is to use a child wherever a parent is expected. That's called polymorphism: code that can work with values of more than one type. Many people think it means inheritance, but inheritance is only one way to get it. One way Rust does it is with generics: write the code once for any type `T`, and add a bound that says what `T` must be able to do.
- *On screen:* "polymorphism: code that works with several types"; "bounded parametric polymorphism", small, as the long name for the generic kind; `fn show<T: Draw>(item: &T)` (*illustration*).

*Animation, slide S3-3*
- The function signature stands large, with the `T` as a round opening in the line. On "more than one type", `Button`, `TextField` and `SelectBox` come up in turn and each fits the opening; each time, every `T` in the line takes its colour.
- On "a bound", the rim of the opening gains one notch, labelled `: Draw`. The types that fit are seen to have a matching tooth. A `String` is turned in the opening once, has no tooth, and is set aside.
- End state: the signature with its notched opening, and three types that fit.

**S3.4: Why leave it out?**
- Why not just have inheritance as well? Because a child gets everything from its parent, whether or not it makes sense. The design becomes hard to bend. You can find yourself calling a method that means nothing for that child, or that fails. And some languages allow only one parent, which ties you down further. Rust asks for less: not *what are you descended from*, but *what can you do*.
- *On screen:* "everything, whether it fits or not"; "what can you do?"

*Animation, slide S3-4*
- A violinist's part is copied out whole and put in front of a flautist, *illustration*. On "everything from its parent", a light reads along the lines of the part; the flute follows with a bobbing line of notes above it.
- On "means nothing for that child", the light reaches the marking *pizz.*, pluck the string, with a small drawing of a plucking finger beside it. The line of notes stops dead. There's no string on a flute.
- On "Rust asks for less", the long part is lifted away, and a card with one line is left on the stand: *can you play this tune?* End state: the card, and the flute's line running on.

## S4. Trait objects (~2.4 min) *[pp. 341–343]*

**S4.1: If you know them all, use an enum**
- Back to the window, with its list of controls. A vector holds values of one type. If you know every kind of control in advance, that's easy to get round: write an enum with one variant for each, and make a vector of that. For a fixed set it's a perfectly good answer. But a library's author can't know them all. Someone will want an image. Someone else, a drop-down. And nobody outside can add a variant to your enum.
- *On screen:* `enum Control { Button(Button), TextField(TextField) }` (*illustration*); `Vec<Control>`.

*Animation, slide S4-1*
- The enum is a printed programme for the evening, lying open: two lines in ink, `Button` and `TextField`. Beside it on the platform, two lit stands.
- On "a perfectly good answer", the two players take their places, each ticked on the programme. On "can't know them all", an orange player walks on from the wings, looks for a line, and the programme's ink edge closes the list right under the second name.
- End state: a full programme, and the newcomer standing.

**S4.2: One thing in common**
- What do we actually know about these controls? Only one thing: each can be told to draw. In a language with classes, you'd write a parent class with a `draw` method, and everything would descend from it. In Rust you write that one thing down, as a trait. `Draw`, with one method, `draw`. It says nothing about width, or labels, or what drawing means.
- *On screen:*
  ```rust
  pub trait Draw {
      fn draw(&self);
  }
  ```

*Animation, slide S4-2*
- Three controls' struct cards stand in a row, full of fields: `label`, `placeholder`, `options`. On "Only one thing", the cards slide over one another until they overlap completely. The fields that differ blur into a grey weave, and the single line they all share, `draw`, is left crisp in the overlap.
- On "you write that one thing down", that line lifts out of the overlap and settles into the trait's code as it types on round it.
- End state: the trait, alone.

**S4.3: `Box<dyn Draw>`**
- Now the list. Its elements have the type `Box<dyn Draw>`. Read it from the right. `Draw`: the trait. `dyn`, short for dynamic: some type that has this trait, and we won't know which one until the program runs. `Box`: a pointer to a value on the heap. Put together: a pointer to something, of any type at all, that can draw. That's a trait object. And you always need some kind of pointer in front, a `Box`, or an ordinary reference.
- *On screen:*
  ```rust
  pub struct Screen {
      pub components: Vec<Box<dyn Draw>>,
  }
  ```

*Animation, slide S4-3*
- `Box<dyn Draw>` is set very large. On "Draw", "dyn", "Box", one word at a time lights while the other two wait, right to left, and its meaning is written under it: *can draw*; *some type, not known yet*; *a pointer to it*.
- On "Put together", the three words draw in to the spine of a slim folder with two ribbons, the folder's first appearance, and it's laid on a music stand.
- On "you always need some kind of pointer", the label on the spine changes once, `Box<dyn Draw>` ⇒ `&dyn Draw`, and back. End state: the struct's code, and one stand with a folder on it.

**S4.4: The loop**
- And here's how the screen draws itself. Go through the components, and call `draw` on each. Look at what this loop doesn't do. It doesn't ask what kind of component it has. It has no `if`, no `match`, no list of known types. All it knows is that there's something there, and that it can be told to draw.
- *On screen:* `impl Screen`, the `run` method.

*Animation, slide S4-4*
- The view is the loop's own: three components on the platform, seen through `pixelate` (its only use). They're coarse blocks of colour, with no outline that gives away a kind. Beside each, in clean type, the one line that's known: `draw()`.
- On "call `draw` on each", a single downbeat travels along the row, and each block pulses once as it passes. On "doesn't ask", the code's loop body lights: one line long.
- The blocks never resolve. End state: three unknowns, three readable `draw()`s.

**S4.5: Why a pointer?**
- Why does it need the box? Because the things behind it aren't the same size. On this machine, a button takes 32 bytes, and a dot, with nothing but a radius, takes 4. A vector lays its elements side by side, so each place must be the same size, and the compiler has to know that size. Leave out the `Box`, and it says just that: *the size cannot be known at compilation time*. A box is the same size whatever it points to. For a trait object, that's 16 bytes.
- *On screen:* `Button` 32 bytes, `Dot` 4 bytes; the E0277 line for `Vec<dyn Draw>`; `Box<dyn Draw>` 16 bytes. *For example*; *on a 64-bit machine*.

*Animation, slide S4-5*
- A shelf ruled into equal places, the vector's memory, drawn to scale at 4 bytes a division. A 32-byte block is set down, then a 4-byte one straight after it. The question *where does the next one start?* appears as a ruler that tries 32 and lands in the middle of nothing.
- On "Leave out the `Box`", the ruler folds away and the compiler's line stands in its place.
- On "A box is the same size", both blocks lift off the shelf to a floor below, each to wherever there's room, and two equal 16-byte folders take their places on the shelf, one ribbon each running down to its block. End state: an even shelf above, an uneven floor below.

## S5. Filling the list (~2.4 min) *[pp. 343–345]*

**S5.1: Types that can draw**
- The library brings a `Button`, with a width, a height and a label, and says how a button draws. And somewhere else, in a program that uses the library, somebody writes a `SelectBox`, with a list of options, and says how that draws. Same trait, different fields, different code. Neither knows about the other. Each is free to have methods of its own as well: a button can be clicked, and a text field can't.
- *On screen:* two code cards: `impl Draw for Button` under `gui/src/lib.rs`, `impl Draw for SelectBox` under `app/src/main.rs`.

*Animation, slide S5-1*
- Two lit music desks, far apart with a dark gap between them, labelled with the two file names. A pen at each writes out its part at the same moment, in step line for line: `impl Draw for …`, `fn draw(&self)`. Then the two pens go different ways, with `[ OK ]` at one desk and `( Yes | Maybe | No )` at the other.
- On "methods of its own", an extra sheet, `fn click`, is clipped to the button's desk and nothing is clipped to the other.
- End state: two parts with the same heading and different music.

**S5.2: Putting it together**
- Now the program builds a screen. One select box, one button, each in a `Box`, both in the same vector. Call `run`, and the select box draws as a select box, and the button draws as a button. Look at the order things happened in. The loop was written first. The library was finished, and published. `SelectBox` came afterwards, and the old loop drew it on the first try.
- *On screen:* `main`, with the two `Box::new(…)`; the output. The bodies of `draw` that print are *for example*.

*Animation, slide S5-2*
- The window from the opening returns (callback to S0-1): the finished list under its glass, the orange control waiting outside. On "each in a `Box`", the control is slipped into a folder, and a folder passes the edge of the glass that a bare control couldn't.
- On "Call `run`", the marker runs down the list, and the two output lines print in step with it, each control redrawing in the window.
- On "the order things happened in", three date tags are pinned under the parts (*illustration*): *loop: Monday*, *library: Friday*, *SelectBox: a week later*. End state: the filled list, and the three tags.

**S5.3: All one kind, or mixed**
- Couldn't we use a generic screen instead? `Screen`, for any type `T` that can draw, with a vector of `T`. That compiles, and it works. A list of two buttons is fine. But think about what that `T` can be.
- *On screen:* `pub struct Screen<T: Draw> { pub components: Vec<T>, }`; two buttons, `[ OK ]`, `[ Cancel ]`.

*Animation, slide S5-3*
- Two platforms, one above the other, both in almost grey light: `Vec<T>` above, `Vec<Box<dyn Draw>>` below. Upper: two blue buttons sit down, and the remaining stands all take a blue edge. Lower: a blue, an orange and a gold player sit down side by side.
- On "what that `T` can be", `vibrance` (its only use) rises over both. The upper row deepens into one blue. The lower comes up in three colours.
- The lower platform then dims, ready for the question. End state: the upper platform, with one stand free.

**S5.4: One type parameter** *(pause beat)*
- So here's the question. With the generic screen, put a select box and a button in the same list. Does it compile?
- 4 s.
- No. *Expected SelectBox, found Button.* `T` stands for one type at a time. The first element settled it, and every other element has to match. If your list really is all one kind, that's the better choice: the compiler builds a version just for that type. For a mixed list, you need the trait object.
- *On screen:* `components: vec![ask, ok],`; then the E0308 message. *For example.*

*Animation, slide S5-4*
- The code line stands alone with the question. Stillness; only the ring.
- On "Expected", the message card opens under it, with its caret under `ok`. On "`T` stands for one type", the `T` in `Screen<T>` is overwritten with `SelectBox`, and the same word spreads at once to every `T` in the definition, turning `Vec<T>` into `Vec<SelectBox>`. The button's blue stands against an orange row.
- End state: the rewritten definition and the message, saying the same thing.

**S5.5: Only what it can do**
- There's an old saying: if it walks like a duck and quacks like a duck, it must be a duck. Some languages work that way. They call the method, and hope it's there. This has the same freedom. The loop cares only about what a value can do, not what it is. But the hoping is gone. Try to put a `String` on the screen, and the program doesn't compile: *the trait `Draw` is not implemented for `String`*. Either you passed the wrong thing, or you should teach strings to draw. And you find out before the program ever runs.
- *On screen:* `vec![Box::new(String::from("Hi"))]`; the E0277 message, *output trimmed*.

*Animation, slide S5-5*
- A blind audition: a tall screen across the stage, one chair behind it, the listeners' table in front. On "quacks like a duck", a line of music comes over the top of the screen, and the listeners' card reads *draw: yes*. Who's playing is never shown, only a shadow of no particular shape.
- On "Try to put a `String`", the next chair is taken. Nothing comes over the screen: a flat line. The compiler's message unrolls on the listeners' table, its caret line under `Box::new(String::from("Hi"))`.
- On "before the program ever runs", the hall behind the listeners is lit for a moment: empty seats, doors not yet open. End state: the flat line and the message.

## S6. What the call does (~1.5 min) *[pp. 341, 345]*

**S6.1: Two pointers**
- So how does the loop find the right `draw`? A trait object is two pointers. One goes to the value: this button, with this label. The other goes to a table that the compiler made for the type: for `Button`, where's its `draw`? That's why it took 16 bytes, where a box of a plain, known button takes 8. The type has been forgotten, but not the way back to its methods.
- *On screen:* the folder opened out: *value* ⇒ `Button { label: "OK", … }`; *table* ⇒ `draw` ⇒ `Button`'s code; `Box<Button>` 8 bytes, `Box<dyn Draw>` 16 bytes.

*Animation, slide S6-1*
- The folder is turned round to face us and opened flat. On "One goes to the value", the gold ribbon is followed by the camera, down and to the left, to the button's fields. On "The other", the camera comes back up to the spine and goes down the violet ribbon to a small ruled table with one row, `draw`, and from that row to the first line of `Button`'s code.
- On "16 bytes", the camera has drawn back, and the two ribbons are measured: 8 and 8.
- End state: the whole picture, one folder with two ends. A small *simplified* label: the real table has a few more entries, such as the type's size.

**S6.2: Settled in advance**
- Compare that with an ordinary generic function. There, the compiler sees which types you use, and writes a separate copy for each. In each copy it knows exactly which `draw` is meant. That's static dispatch: the choice is made while compiling. And because it knows, it can go further, and put the method's code right where the call was. That's called inlining, and it opens the way to more optimization.
- *On screen:* `show::<Button>` and `show::<SelectBox>` (*illustration*); "static dispatch: chosen while compiling".

*Animation, slide S6-2*
- The generic function's card is dealt out into two cards, each with its own type written in, and from each a fixed straight line runs to its own `draw`.
- On "right where the call was", the gap between one call and its `draw` body is filled with the bellows of an accordion, `zigzag` (its only use): a band of folds that closes as the two ends come together, until the body sits inside the caller and the bellows is gone.
- End state: one card with the method's lines in place of the call, the other still with its straight line.

**S6.3: Settled on the way**
- With a trait object, the compiler can't do that. The call in the loop is a single piece of code, and it has to serve every type, including the ones nobody has written yet. So it's compiled to a small detour: follow the pointer to the table, find `draw`, go there. That's dynamic dispatch: the choice is made while the program runs. It costs a little on each call, and the method usually can't be inlined. What you get for it is the open list.
- *On screen:* `component.draw()`; "look in the table ⇒ find `draw` ⇒ go"; "dynamic dispatch: chosen while running".

*Animation, slide S6-3*
- The platform at night, three stands with folders. `component.draw()` is written once, at the conductor's desk, and stays there.
- On "follow the pointer to the table", `lightning` (its only use): a thin bolt leaves the desk, strikes the first folder's table, and jumps from there to that type's `draw`, whose stand lights. The loop's marker moves on, and the same call sends a second bolt, by way of another table, to another place. Then the third.
- On "It costs a little", the three paths remain as dim bent lines, with one straight, shorter line beside them for comparison, labelled *static*. End state: one call, three destinations, every path with a corner in it.

## S7. What you give up (~1.2 min) *[pp. 341, 345]*

**S7.1: The button's label** *(pause beat)*
- One more question. We make a button, with a public field, `label`. We put it in a `Box<dyn Draw>`, and call it `component`. Can we print `component.label`?
- 4 s.
- No. *No field label on type Box dyn Draw.* There's a button in there, and we know it, but the type only promises `draw`. Everything else is out of reach. This is where a trait object differs from an object in other languages. You can't add data to it. It exists for one purpose: to let different types share one ability.
- *On screen:* the three lines of code; then the E0609 message. *For example.*

*Animation, slide S7-1*
- The folder lies closed on its stand, and beside it the last line of code with `component.label`. Stillness; the question and the ring.
- On "No", the folder's cover is seen to have one window cut in it, the width of one word, showing `draw`. The button's other lines, `width`, `height`, `label`, are printed behind the solid part of the cover, and show for a second as faint pressure marks, as writing does on the sheet beneath.
- On "You can't add data", a slip marked `colour: u32` (*illustration*) is offered to the cover and finds no pocket. End state: the cover with its one window, and the message.

**S7.2: Not every trait will do**
- And not every trait can be used this way. Suppose `Draw` also had a method that returns a copy of the component: it returns `Self`, the component's own type. Through a trait object nobody knows what that type is, or how much room the result needs. So the compiler says: *`Draw` is not dyn compatible*. There are a few rules like this one. You don't have to learn them by heart, because the message names the method that broke the rule.
- *On screen:* `fn duplicate(&self) -> Self;`; the two key lines of E0038. *For example*; *output trimmed*.

*Animation, slide S7-2*
- The method table from S6-1 (callback), one row long. A second row is added, `duplicate`, and its arrow goes not to code but to a tray where the result should be put down. The tray's sides slide in and out, 4 bytes wide, then 32, then 24, and can't settle.
- On "not dyn compatible", the tray stops, half open, and the row is struck out in red as the message types in. On "names the method", a thin rule joins the word `duplicate` in the message to the line in the trait.
- End state: the trait with one line marked, and the message.

## S8. Close (~0.7 min) *[pp. 341–345, 354]*

**S8.1: Which one?**
- So you have three ways to keep several kinds of thing. If you know them all, use an enum. If each list holds just one kind, use a generic, and the compiler settles every call in advance. If they're mixed, and other people may add their own, use a trait object, and pay a small lookup for it.
- *On screen:* a three-row table: "a fixed set ⇒ `enum`"; "one kind per list ⇒ `<T: Draw>`"; "mixed, and open ⇒ `Box<dyn Draw>`".

*Animation, slide S8-1*
- The three rows are three platforms seen from above, drawn small at the left of each line. First: two seats with names on them, and a rail round the edge. Second: a long row of the same seat. Third: seats of every shape, and one side of the platform with no rail at all.
- Each is drawn on its sentence. On "other people may add their own", a fresh seat is set at the open side of the third. End state: the three plans, each with its line.

**S8.2: Each in its own way**
- Is Rust object-oriented? It has data with methods. It has private insides. It has no inheritance, and in its place it asks a smaller question. Not *what are you?*, but *what can you do?* Name that in a trait, and one line of code can speak to things that haven't been written yet. Each answers in its own way.
- *On screen:* the column, yes, yes, no; `component.draw();`.

*Animation, slide S8-2*
- The column from the start (callback to S1-1), its three boxes filled. It moves aside, and the full platform comes up from the dark.
- On "one line of code", the conductor's hand gives a single downbeat over `component.draw();`. On "in its own way", each stand answers with its own mark in its own colour, at the same instant: a border, a cursor line, a row of options. At the end of the row, an empty stand's lamp comes on.
- End state: the platform lit, one place still open.

---

# PART 2 · *Not Until It's Ready* (~13.5 min)

## S0. Cold open (~0.6 min) *[pp. 345–346]*

**S0.1: The half-written post**
- You're writing a post for a blog. It's half finished, with a joke in it you'll probably take out. The one thing that must never happen is that a reader sees it now. First it has to be reviewed. Then somebody has to approve it. Only then may it show. Every program has things like this, whose behaviour depends on how far along they are. How do you write the code so that the wrong step can't happen?
- *On screen:* the text "I ate a salad for lunch today"; "draft ⇒ review ⇒ published".

*Animation, slide S0-1*
- A leaf with a caterpillar on it, close up, and the line of text written along the leaf's edge as it's eaten: the butterfly house's first appearance. On "a reader", a visitor's shape stops outside a pane of glass; the glass on this side is painted over, and all that's seen from there is blank paint.
- On "reviewed", "approve", "show", the picture moves one window to the right each time: the caterpillar's leaf, a closed chrysalis, an open butterfly in the light. Only the third window's glass is clear.
- End state: three windows, one clear.

**S0.2: Title**
- Title "Not Until It's Ready"; subtitle "two ways to write a value that changes its behaviour".
- *On screen:* the title card.

*Animation, slide S0-2*
- A hanging chrysalis, lit from behind. The title is seen as a dark shape folded inside it, unreadable.
- The light swells and the folds open outward, flat, into the title, like wings pumping up: slow, from the middle to the tips. The subtitle fades in below. Nothing else moves.

## S1. The job (~1.3 min) *[pp. 345–346]*

**S1.1: Four rules**
- Here are the rules. A post starts as an empty draft. When the draft is done, you ask for a review. When it's approved, it gets published. And only a published post gives out its text. Anything else does nothing. Approve a draft that nobody has reviewed, and it simply stays a draft.
- *On screen:* the four rules, one line each.

*Animation, slide S1-1*
- The rules aren't listed but walked: a garden path drawn from above with three paved circles, **draft**, **review**, **published**. Each rule draws the next stretch of path as it's spoken, with `request_review` and `approve` written along the two stretches.
- On "Anything else does nothing", a short side path leaves *draft* with `approve` on it, curves round, and comes back into *draft*.
- End state: the three circles, two stretches forward, one loop.

**S1.2: What we want to write**
- And this is the code we'd like to be able to write. Make a post, and add some text. Its content is an empty string. Request a review: still empty. Approve it, and there's the text. Notice what isn't here. There's nothing called a state. Whoever uses the post just calls its methods, and can't take the steps in the wrong order, because the post looks after its own progress.
- *On screen:* `main`, in full.

*Animation, slide S1-2*
- The program types on in three pairs. Beside it, the mesh cage's first appearance: a tall cage with three brass levers on its frame and one small window.
- Each call pulls its lever as it's spoken. After each, the window is checked: `""`, `""`, and then the sentence. On "nothing called a state", the code is searched by a narrow band of light, top to bottom, and the band comes out at the end with nothing in it.
- End state: the code, and the cage, seen only from outside.

**S1.3: The state pattern**
- There's a well-known design for this, called the state pattern. The post holds a second object inside, its state: draft, in review, or published. Each state has its own rules: what to show, and what comes next. The post knows none of them. It just asks whichever state it has. So if the rules change, you change one state, or add one, and leave the post alone, and the code that uses it.
- *On screen:* "the post asks; the state decides".

*Animation, slide S1-3*
- The slot on the front of the cage is shown, and the first rule card slides into it: **Draft**, two lines of small print, gold. This is the recurring picture of a state object.
- On "what comes next", two more cards, violet and green, stand ready behind the cage. On "It just asks", a lever is pulled: its rod runs not to the cage but to the card in the slot, and the card's line answers.
- On "you change one state", one card is taken away, and returns with a line reworded. The cage hasn't moved. End state: the cage, its card, two in reserve.

## S2. Building it (~4.2 min) *[pp. 346–351]*

**S2.1: A post starts as a draft**
- Let's build it. `State` is a trait: what every state must be able to do. `Draft` is an empty struct with that trait. And the post has two private fields: its text, and its state, a `Box<dyn State>`. That means a box holding some type that has the `State` trait, and which one can change while the program runs. The `Option` around it will make sense in a minute. `Post::new` always starts with `Draft`, and since the field is private, there's no way to make a post that starts anywhere else.
- *On screen:* the structs, `Post::new`, the empty trait.

*Animation, slide S2-1*
- The code in three cards: the trait at the top, `Draft` under it, `Post` at the right. On "some type that has the `State` trait", the words `dyn State` in the `state` field stand open like an empty label holder, and `Draft` is slid into the holder from its own card.
- On "always starts with `Draft`", the line `state: Some(Box::new(Draft {}))` lights, and the cage beside it receives its gold card. On "there's no way", a green card, **Published**, is held to the slot from outside, and the slot's cover is shut.
- End state: the code, and a cage with a gold card.

**S2.2: Adding text**
- Adding text is the easy one. `add_text` pushes the new words onto the content. It doesn't look at the state at all. Remember that; it'll matter.
- *On screen:*
  ```rust
  pub fn add_text(&mut self, text: &str) {
      self.content.push_str(text);
  }
  ```

*Animation, slide S2-2*
- The caterpillar eats along a leaf, and the words vanish from the leaf's edge as they reappear, in order, inside the cage, in the `content` field: "I ate a salad for lunch today".
- On "doesn't look at the state", the lever's rod is followed. It goes straight to the content, and passes beside the gold card without touching it. The gap between rod and card is left lit for a second.
- End state: the filled content, the untouched card.

**S2.3: A placeholder**
- Next, `content`, which hands the text to a reader. For now, every post is a draft, and a draft shows nothing. So let's write the simplest thing that's right so far: always return an empty string. It's a placeholder. The program's first check passes now. The second one will too, once there's a review to ask for. The third can't, until we come back and change this.
- *On screen:* `pub fn content(&self) -> &str { "" }`; the failed assertion (run with the rest of the design in place), with `left: "I ate a salad for lunch today"`, `right: ""`.

*Animation, slide S2-3*
- The window in the cage is a small screen. On "a placeholder", `tvSignalOff` (its only use) puts the old test card's colour bars on it: a channel with no programme yet. It isn't broken, just nothing to show.
- The three checks of `main` are a short column beside it. On "first check", "The second one", two ticks. On "The third can't", the third gets a cross, and the two lines of the real message, left and right.
- End state: colour bars, two ticks, one cross.

**S2.4: Asking the state to move on**
- Now the first step, `request_review`. The post takes out its current state, calls that state's own `request_review`, and puts back whatever comes out. Each state decides. `Draft` returns a new state, `PendingReview`. And `PendingReview`, asked again, returns itself, because it's already waiting. The method on the post is the same in every case.
- *On screen:* `Post::request_review`; the two one-line answers, `Box::new(PendingReview {})` and `self`.

*Animation, slide S2-4*
- The lever `request_review` is pulled. The gold card leaves the slot, and its own line for `request_review` is read out: it says *give them this one*. A violet card comes out from behind it and goes into the slot. The gold card is gone.
- The same lever is pulled again. The violet card comes out, its line reads *no change*, and the same card goes back in.
- On "the same in every case", the lever's two movements are replayed as two identical curves, one above the other. End state: the violet card in the slot, the two answers side by side in code.

**S2.5: A method that uses up its box**
- Look at how a state's method is written. Not `&self`, but `self: Box<Self>`. It can be called only on a boxed state, and it takes ownership of the box. So the old state goes in, a new one comes out, and the old one can't be used by anybody afterwards. A post can't be a draft and in review at the same time.
- *On screen:* `fn request_review(self: Box<Self>) -> Box<dyn State>;`.

*Animation, slide S2-5*
- The signature is set large, with a doorway at each end: `self: Box<Self>` on the left, `-> Box<dyn State>` on the right. On "the old state goes in", a gold box goes in at the left, and its name in the caller's code, `s`, turns hollow at that moment.
- On "a new one comes out", a violet box leaves by the right. At no frame are both visible.
- On "at the same time", the slot of the cage flashes two outlines at once, and they can't both fit; only one stays. End state: the signature, the hollow `s`, the violet box.

**S2.6: Why the `Option`**
- And this is where the `Option` comes in. Say the field were a plain box. To hand the state over, we'd have to move it out of the post, and that would leave the field empty for a moment. Rust doesn't allow an empty field: *cannot move out of self dot state*. With an `Option`, there's an honest way to say *nothing here just now*. `take` pulls the state out and leaves `None` behind. A moment later we put the new one in.
- *On screen:* the plain version with its E0507 line, *for example*; then `if let Some(s) = self.state.take() { self.state = Some(s.request_review()) }`.

*Animation, slide S2-6*
- One struct drawn as a row of two compartments, `state` and `content`, with no lids. On "a plain box", a hand lifts the box out of `state`, and the compartment's bare floor shows as a hole right through the row. The compiler's line stops the hand, and the box goes back.
- On "With an `Option`", a small hinged flag, `None`, is fitted in the compartment. On "`take`", the box lifts out, and the flag springs up in its place: the compartment is never bare. On "we put the new one in", the violet box pushes the flag flat again.
- End state: the code, with `take()` lit, and the row complete.

**S2.7: Skipping the review** *(pause beat)*
- `approve` works the same way. `PendingReview` answers with `Published`. `Draft` and `Published` answer with themselves. So: make a post, add some text, and call `approve` straight away, with no review. What does `content` give you, once it's finished?
- 4 s.
- An empty string. The draft's answer to *approve* is *no, I'm still a draft*. No error, no panic. Nothing happened, which is exactly what we asked for.
- *On screen:* the three calls; then `""`. *For example.*

*Animation, slide S2-7*
- A grid of answers fills while the first sentences are spoken: three rows, `Draft`, `PendingReview`, `Published`; two columns, `request_review`, `approve`. Each cell shows the colour of the state it returns: violet, gold; violet, green; green, green.
- The question replaces it. Stillness; the ring.
- On "An empty string", the grid is back, and a finger of light goes along the row `Draft` to the column `approve`, and rests on gold: the same colour as the row's own name. End state: the grid with one cell ringed, and `""`.

**S2.8: Letting the state decide what shows**
- Now we can finish `content`. Instead of answering for itself, the post asks its state. It passes itself along, so that the state can get at the text. In the trait, the default answer is an empty string, so `Draft` and `PendingReview` don't have to write a thing. `Published` overrides it, and returns the post's content. That's all three checks. The program runs.
- *On screen:* `self.state.as_ref().unwrap().content(self)`; the default body, `""`; `Published`'s `&post.content`.

*Animation, slide S2-8*
- The sentence lies in the cage, and the window over it is glass now. With the gold card in the slot, and then the violet one, the window is dark: `""`.
- On "`Published` overrides it", the green card goes in, and `colorCorrection` (its only use) brings the picture in the window up from a flat, dark grey to full, warm colour: the same text, which was there all along, with the butterfly opening behind it.
- The three checks tick. End state: the lit window, the green card, three ticks.

**S2.9: Two small words**
- That line had two more things in it. `as_ref` borrows the state without taking it, because we only want to ask it something. Leave it out, and the compiler stops you: you'd be moving the state out of a post you only borrowed. And `unwrap` would panic on a `None`. But our own methods always put a state back before they finish, so there always is one. We know that, though the compiler can't.
- *On screen:* the line again, with `as_ref()` and `unwrap()` lit in turn; the E0507 line, *for example*.

*Animation, slide S2-9*
- The line of code is laid out as four steps, and what there is after each step is written under it: `Option<Box<dyn State>>`, `Option<&Box<dyn State>>`, `&Box<dyn State>`, `&str`.
- On "borrows", the `&` drops into the second type, the only character that changed, and the rule card in the slot is seen to stay where it is. On "Leave it out", the `&` is plucked away and the card starts to lift; the compiler's line pushes it down again.
- On "always put a state back", the flag from S2-6 (callback) lies flat under the box. End state: the four types in a row.

**S2.10: Whose text is it?**
- One last detail. The state's `content` takes two references, itself and the post, and returns a third. Which of the two is the answer borrowed from? If we don't say, the compiler assumes it's the state. But the text belongs to the post. So the tick-`a` says: what comes back lives as long as the post does.
- *On screen:* `fn content<'a>(&self, post: &'a Post) -> &'a str`; without it, `error: lifetime may not live long enough`, *for example*.

*Animation, slide S2-10*
- Three references as three threads: from `&self`, from `post`, and the returned `&str` hanging loose. On "the compiler assumes", the loose thread is tied by a dotted knot to `&self`, and it turns red.
- On "the text belongs to the post", the knot is undone, and the thread is tied to `post`. As it pulls tight, `'a` appears on both ends, in orange.
- End state: the signature, its two `'a`s joined by one thread.

## S3. Was it worth it? (~2.2 min) *[pp. 351–352]*

**S3.1: One place to look**
- What have we got? If you want to know how a published post behaves, there's one place to look: the code for `Published`. The post's own methods don't know the rules at all. Want a new state? Write one new struct, with its answers.
- *On screen:* `impl State for Published { … }` in full.

*Animation, slide S3-1*
- The whole source file stands at a distance, as lines too small to read, *illustration*. On "there's one place to look", the lines about publishing light up green. They're all together, one solid block.
- The camera goes in until the block is readable: `impl State for Published`. On "Want a new state?", an outline the same shape opens beneath it, and the rest of the file doesn't move.
- End state: the readable block, an empty outline under it.

**S3.2: Or an enum**
- You could use an enum instead, with three variants, and a `match` in each method. That works too, it's shorter here, and it passes the same checks. The difference is where the rules go. Now each method has a line for each state, so the rules for *published* are spread over all the methods. Which is nicer is partly taste. Try both.
- *On screen:* the enum version's three `match`es (*for example*).

*Animation, slide S3-2*
- The answer grid from S2-7 (callback), now with a third column, `content`. Cut along its rows, it comes apart into three strips, one for each state: the state pattern. They close up again.
- On "a `match` in each method", it's cut the other way, along the columns, into three strips, one for each method: the enum. On "spread over all the methods", the green cells, side by side before, now lie one in each strip.
- End state: the same nine cells, two ways of cutting, labelled *trait objects* and *enum*.

**S3.3: The states know each other**
- The state pattern has its costs. The first: the states know about each other. Say you want a new one, *scheduled*, between review and published. Writing it is easy. But `PendingReview` is the one that says what comes after it, so you have to go in and change that too.
- *On screen:* `PendingReview ⇒ Published`; then `PendingReview ⇒ Scheduled ⇒ Published` (*illustration*).

*Animation, slide S3-3*
- The violet and the green card hang one below the other on a line, *illustration*. Close up, the green card's name is written on the violet one, in its line for `approve`.
- On "a new one", a blank card marked `Scheduled` is brought up between them, and there's room. But the violet card's line still says `Published`, and an arrow from it goes straight past the newcomer.
- On "change that too", the word on the violet card is rubbed out and rewritten. The arrow bends in to the middle card. End state: three cards, one of them corrected.

**S3.4: The same lines again**
- The second cost is repetition. Most answers are simply *return myself*. Could the trait supply that as a default? No: it doesn't compile. In the trait, nobody knows what type `self` will turn out to be, or its size, and Rust needs that to turn it into a `Box<dyn State>`. On the post, too, `request_review` and `approve` are the same method with one word changed. With many more like them, you'd have a macro write them for you: a piece of code that writes code.
- *On screen:* `fn approve(self: Box<Self>) -> Box<dyn State> { self }` in the trait, with ``the size for values of type `Self` cannot be known at compilation time``; then the two methods of `Post`.

*Animation, slide S3-4*
- Four identical lines, `self`, taken from three states, are gathered into one and lifted to the trait. It's set in place, the compiler's line appears against it, and the four drop back to where they were.
- On "the same method with one word changed", the post's two methods stand side by side, and `flannel` (its only use) lays one plaid across both cards. The stripes run from one into the other without a break: the same cloth. Only the words `request_review` and `approve` are cut out of it, plain.
- End state: two cards of one cloth. The plaid then fades so that the code can be read.

**S3.5: One more sentence** *(pause beat)*
- And here's one to think about. The post has been reviewed, and approved. It's published. Now somebody calls `add_text` again: *and then a whole cake*. What do readers see?
- 4 s.
- All of it, cake included. Nobody reviewed those words. `add_text` never asks the state, so it doesn't know that the time for writing is over. To fix it, let the state decide that as well: a draft accepts new text, and the others don't. But you had to notice. Nothing in the program told you.
- *On screen:* `post.add_text(", and then a whole cake");`; then the real output, `I ate a salad for lunch today, and then a whole cake`. *For example.*

*Animation, slide S3-5*
- The lit window, the butterfly, the green card. The `add_text` lever is seen to be still there, and a hand rests on it. Stillness; the question and the ring.
- On "cake included", the new words run into the window after the old ones, and on them alone `whiteNoise` (its only use) crackles for half a second: a signal nobody checked. It clears, and they're as readable as the rest.
- On "let the state decide", the lever's rod is bent so that it passes through the card (callback to S2-2), and with the green card in, it no longer moves. End state: the whole sentence, its last five words underlined in red.

## S4. States as types (~2.6 min) *[pp. 352–354]*

**S4.1: What if a draft had no content?**
- So far, a draft answers the question *what's your content* with an empty string. Let's think again. What if a draft couldn't be asked? Make them two different types. `Post` is a published post, and it has a `content` method. `DraftPost` is a draft. It has `add_text`, and no `content`. There's no state field left. The type is the state. And `Post::new` gives you a `DraftPost`.
- *On screen:* the two structs and their methods, side by side.

*Animation, slide S4-1*
- The cage, its slot and its card (recurring) are lifted away, all together. Nothing's left on the ground but two creatures at their real size: a caterpillar on a leaf, a butterfly on a flower.
- Under each, the methods it has, as its own body parts: `add_text` by the caterpillar's jaws, `content` by the butterfly's open wings. On "no `content`", the caterpillar's back is looked over: no wings there at all.
- On "`Post::new`", an egg on the leaf opens, and what comes out is the caterpillar. End state: two creatures, and their two code cards.

**S4.2: The compiler says no**
- Now forget, and ask a draft for its content. It isn't an empty string any more, and it isn't a silent mistake. It's an error: *no method named content found for struct DraftPost*. The program that shows an unfinished post to the world can't be built.
- *On screen:* the E0599 message for `post.content()`. Its label reads *private field, not a method*, because the draft does have a field of that name.

*Animation, slide S4-2*
- `post.content()` is typed at the end of `main`. The word `content` is checked against the caterpillar's short list of methods, held up as a two-line card: `add_text`, `request_review`. It isn't on it.
- On "It's an error", the message types in, caret under `content`. On "can't be built", the progress line of a build, running along the foot of the frame, stops at the program's name and goes no further; past it, the visitors' side stays empty.
- End state: the message, the stopped line.

**S4.3: Each step makes the next thing**
- How does a draft become a post? By a method that uses it up. `request_review` takes the draft by value and returns a third type, `PendingReviewPost`, with the same text inside. That one has exactly one method, `approve`, and it returns a `Post`. So there's a single way to get a published post: from one that was reviewed. And a single way to get one that's in review: from a draft. The workflow is written in the types.
- *On screen:*
  ```rust
  pub fn request_review(self) -> PendingReviewPost {
      PendingReviewPost {
          content: self.content,
      }
  }
  ```
  and `pub fn approve(self) -> Post`.

*Animation, slide S4-3*
- Metamorphosis, in one continuous movement along a twig. On "takes the draft by value", the caterpillar hangs and its outline draws in to a chrysalis: not a second thing beside the first, but the first one changed. The text inside it, a faint gold line, stays where it is the whole time.
- On "`approve`", the chrysalis darkens, opens, and the butterfly climbs out. The gold line is now the pattern on its wings, and can be read.
- On "a single way", the twig is seen to have no other branch: each signature's return type is the next one's `self`, joined end to end. End state: the twig, the three type names under it in gold, violet and green.

**S4.4: The old draft** *(pause beat)*
- Ask for a review, and keep the result in a new variable, `review`. Then go back to the old one, `post`, and slip in another sentence. Does it compile?
- 4 s.
- No: *borrow of moved value, post*. `request_review` took the draft. There isn't an old draft any more to write in, so nobody can change the text while it's being read. That's ownership, doing a job it wasn't asked to do.
- *On screen:* `let review = post.request_review();` and `post.add_text(…);`; then the E0382 message, *output trimmed*. *For example.*

*Animation, slide S4-4*
- The two lines of code, and above them a chrysalis labelled `review`, and an empty caterpillar skin, still clinging to the leaf, labelled `post`. Stillness; the question and the ring.
- On "No", the `add_text` line reaches for the skin, and at the first touch `shatter` (its only use) breaks it into flakes that drop out of frame: there was nothing in it. The chrysalis isn't disturbed.
- The message comes up with its two marks, *moved due to this method call* and *value borrowed here after move*. End state: one chrysalis, one bare leaf, the message.

**S4.5: What changes for the caller**
- The program that uses it has to change a little. Each step returns a new value, so you have to keep it: `let post = post dot request_review`. That's shadowing: a new variable with the same name. Forget the `let post`, and the next line won't compile, because `post` is still the name of a draft, and a draft has no `approve`. The two checks for an empty string are gone as well. You can't write them, and you don't need to.
- *On screen:* the new `main`; ``no method named `approve` found for struct `DraftPost` ``, *for example*.

*Animation, slide S4-5*
- The old `main` on the left turns into the new one line by line. The two `assert_eq!("", …)` lines are lifted out and the rest closes up. `let post =` is written in front of two calls.
- The name `post` stands in the margin at each step as a plant label stuck in the soil, and what it names changes: gold, violet, green. On "Forget", the second `let post =` is rubbed out, the label stays gold, and the next line's `approve` goes red.
- `let post =` is put back. End state: the new `main`, five lines and one assertion.

**S4.6: No way round**
- Could you cheat, and write a `Post` by hand? No. Its content field is private, so only this library can make one. And the cake? A published `Post` has no `add_text`, so that hole closed by itself. We didn't write a rule for it. We only didn't write the method.
- *On screen:* ``field `content` of struct `Post` is private``; ``no method named `add_text` found for struct `Post` ``. *For example.*

*Animation, slide S4-6*
- A paper butterfly, cut out and coloured, with the hand-written code `Post { content: … }` along its edge, is held to the flower. The compiler's line comes down on it and it folds flat.
- On "the cake", a piece of leaf is offered to the real butterfly. A close view of its head: a coiled tongue, no jaws. The leaf falls past it.
- End state: the butterfly on the flower, the two messages, small, to the right.

## S5. The same change, twice (~1.9 min) *[pp. 351–354]*

**S5.1: Sending it back**
- To compare the two, make the same change to both. First: let a reviewer reject a post, and send it back to draft. In the state pattern, that's a new method on the post, a new line in the trait, and an answer from each of the three states. Five places, none of them hard. With types, it's one method, on `PendingReviewPost`, that returns a `DraftPost`. And since it's a draft, you can write in it again.
- *On screen:* the five additions, small, against `pub fn reject(self) -> DraftPost`. *For example.*

*Animation, slide S5-1*
- Two plans of the code as garden beds: on the left one wide bed with rows for `Post`, `State`, `Draft`, `PendingReview`, `Published`; on the right three small beds, `DraftPost`, `PendingReviewPost`, `Post`.
- On "a new method on the post", "a new line", "an answer from each", five markers are pushed into the left, one at each spoken place. On "one method", one marker goes into the right.
- On "you can write in it again", an arrow grows from that marker back to the first bed, where `add_text` is. End state: five markers and one.

**S5.2: Two approvals**
- Second: ask for two approvals before publishing. In the state pattern, `PendingReview` keeps a count, and nobody outside can tell. Code that calls `approve` once still compiles, and quietly shows nothing. With types, you'd add a type, approved once, with its own `approve`. And now every program that approves only once stops compiling, until somebody adds the second approval.
- *On screen:* `approvals: u32` inside `PendingReview`; `ApprovedOncePost`, and ``no method named `content` found for struct `ApprovedOncePost` ``. *For example.*

*Animation, slide S5-2*
- Left: the cage's window with a violet card behind it, and on the card a small count, `0`, then `1`. On "nobody outside can tell", `radialProgressivePixelate` (its only use) closes over the window from its rim inward, so that before the first approval and after it the outside sees the same few blocks. The count ticks on, behind.
- Right: the twig from S4-3 (callback) is cut between chrysalis and butterfly, and a fourth form is grafted in, labelled `ApprovedOncePost`. On "stops compiling", a path through the twig that used two joints now ends at the new one, in red, with the compiler's line.
- End state: an unchanged outside on the left, a visible new step on the right.

**S5.3: What the types cost**
- The types have their price too. The steps are no longer hidden: the code outside has to know them, and hold a different type at each one. And three types can't share a plain list. If you have a pile of posts at every stage, read from a database, say, then which stage each is in is something you only learn while the program runs. For that, you want the state inside the value.
- *On screen:* `vec![post, review]`, with ``expected `DraftPost`, found `PendingReviewPost` ``. *For example.*

*Animation, slide S5-3*
- A display case with a row of identical mounts, shaped for a caterpillar. `post` is set in the first. The chrysalis, `review`, is brought to the second, turned once, and doesn't sit; the compiler's line appears under that mount.
- On "a pile of posts", closed envelopes drop on the table, with no telling what's in them. On "the state inside the value", a row of cages, all alike (recurring), takes the case's place, each with a card of its own colour in its slot.
- End state: five cages in a row, gold, violet, green, gold, green.

**S5.4: Which to choose**
- So, if the stage is only known while the program runs, or callers shouldn't have to care, keep the state inside. If the steps always come in the same order in your code, and a wrong step would be a real mistake, make them types, and let the compiler watch the door. The first is a classic of object-oriented design. The second works because of something those languages mostly don't have: a method that can use up the value it's called on.
- *On screen:* a two-column table: "state inside: hidden; a wrong step does nothing; can be stored together" / "state as type: visible; a wrong step doesn't compile; each its own type".

*Animation, slide S5-4*
- Cage and twig stand side by side, the two designs, each with its three lines of the table written under it as they're spoken.
- On "a wrong step", the same wrong call, `approve` on a draft, is tried on both: the cage's lever moves and nothing follows; at the twig, the word `approve` has no joint to hold to and drops off.
- On "use up the value", the caterpillar on the twig becomes the chrysalis once more, a single slow change. End state: the two pictures, six short lines.

## S6. Close (~0.5 min) *[p. 354]*

**S6.1: Not until it's ready**
- One post, and one rule: not until it's ready. You can give the post a state that knows the rules, and whatever anyone calls, the wrong step does nothing. Or you can give each stage its own type, and the wrong step isn't there to call. Object-oriented patterns work in Rust. They just aren't always the best that Rust can do. When something in your program must never happen, ask first whether you can make it impossible to write.
- *On screen:* the line "Make it impossible to write."

*Animation, slide S6-1*
- The three windows from the opening (callback to S0-1), in the evening. On "does nothing", a hand tries the first window's catch, and it turns without opening. On "isn't there to call", the catch itself is gone: smooth frame.
- On "ready", the third window is opened from inside. The butterfly comes through it, crosses the frame once toward us, and the sentence "I ate a salad for lunch today" can be read on its wings as it passes.
- End state: two closed windows, one open, the closing line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **`AveragedCollection` can't be made by anyone outside.** As printed, it has private fields and no public function that returns one, so `AveragedCollection { list: vec![], average: 0.0 }` in another crate is E0451 (`avg_literal`). The videos add a small `new` (*for example*); it's never discussed.
2. **The average of nothing is `NaN`.** After `remove` takes out the last item, `update_average` divides 0 by 0 and stores `NaN` (`avg_empty`). The source doesn't mention it. It's left out of the narration because it isn't what the example is for; don't show an empty collection on screen.
3. **A `HashSet` isn't a drop-in change.** The source offers it as an inside change that callers wouldn't notice. The signatures could stay the same, but a set drops duplicates and has no last item: `[10, 10, 40]` averages 20 as a vector and 25 as a set (`avg_set_dupes`). So 1·S2.5 uses a running total as the change nobody notices (`avg_total`), and the hash set only for the source's second point, that a public `list` ties callers to its methods (`avg_public_set`).
4. **A slip on p. 343:** with trait objects, "one Screen instance can hold a `Vec<T>` that contains a `Box<Button>` as well as a `Box<TextField>`". The field is `Vec<Box<dyn Draw>>`; there's no `T`.
5. **Published posts can still be written to.** In the first design `add_text` never looks at the state, so text added after approval is shown without review (`blog_late_text`). The source says users can't publish a post before it's reviewed, which is true of the post but not of every word in it. Its third exercise (text only while in draft) closes the hole, and so does the second design, without a rule. 2·S3.5 makes this a pause beat, and 2·S4.6 answers it.
6. **Why a default `approve` in the trait fails.** The source says the trait doesn't know the concrete `self`, "so the return type isn't known at compile time". The return type is known: it's `Box<dyn State>`. What can't be done is the conversion to it: E0277, ``the size for values of type `Self` cannot be known at compilation time``, ``required for the cast from `Box<Self>` to `Box<(dyn State + 'static)>` ``. 2·S3.4 says it this way. Following the compiler's suggestion, `where Self: Sized`, doesn't help: the method then ``cannot be invoked on a trait object`` (`blog_default_sized`).
7. **Messages that differ from the print:**
   - the `String` error now points to the `impl` in `gui/src/lib.rs` under ``help: the trait `Draw` is implemented for `Button` ``, where the print has a single `= help:` line;
   - the error for a draft's `content()` isn't printed in the source. Today's label is `private field, not a method`, because `DraftPost` has a private field with that name.
8. **A warning the source doesn't mention:** ``unused variable: `post` ``, for the default `content` in `State`. It's harmless; build output is shown without it and labelled *output trimmed*.
9. **`Post::new()` returning a `DraftPost`** is as the source has it. It compiles without a warning from rustc; Clippy's `new_ret_no_self` lint is meant for this shape (not run here). No change on screen.
10. **Claims checked rather than taken on trust:**
    - a `Box<dyn Draw>` is 16 bytes and a `Box<Button>` 8 on this 64-bit machine;
    - `Vec<dyn Draw>` doesn't compile; a trait with a method returning `Self` isn't dyn compatible;
    - a generic `Screen<T>` takes two buttons and refuses a select box with a button;
    - a plain `Box<dyn State>` can't be moved out through `&mut self` (E0507), and `content` without `as_ref` can't either;
    - `content` without `'a` fails, because the returned reference is taken to come from `&self`;
    - `approve` on a draft changes nothing; asking again for a review changes nothing;
    - with types: using the old draft, forging a `Post`, skipping a step, and writing to a published post all fail to compile.
    - Not measured: the run-time cost of dynamic dispatch. The narration says only "a little on each call" and "usually can't be inlined".
11. **Added and compiled for the videos** (*for example*): the printing bodies of `draw`; everything named so in section 0; `reject` and two approvals in both designs; text only in draft (`blog_draft_text`); the enum version (`blog_enum`).
    - Not compiled, tagged *illustration*: `enum Control`, `fn click`, the signature `fn show<T: Draw>`, `Scheduled`, `colour: u32`.
12. **`check/check.py`:** 42 cases, each copied to a scratch folder and run there, 42/42 match. `python3 check/check.py`, or `--update` to re-record. Line numbers on screen are those of the cases.

## Appendix B: Pronunciation (ElevenLabs)
- `dyn` "dine" (as in *dynamic*, short for it); `Box<dyn Draw>` "Box dine Draw"; `&dyn Draw` "a reference to dine Draw"; "dyn compatible" "dine compatible". **Listen to a test of "dine" first;** if it reads as a meal, write "dyn" as "dynn" and test again.
- `impl` "impl", never at the start of a sentence (it becomes "impulse"): "writing impl …", "an impl block".
- `Vec<T>` "a vector of T"; `Screen<T: Draw>` "Screen, for any T that can draw"; `T` "tee".
- `AveragedCollection` "averaged collection"; `update_average` "update average"; `SelectBox` "select box"; `TextField` "text field"; `HashSet` "hash set".
- `request_review` "request review"; `add_text` "add text"; `PendingReview` "pending review"; `PendingReviewPost` "pending review post"; `DraftPost` "draft post"; `ApprovedOncePost` "approved once".
- `Option` "option"; `None` "none"; `take` "take"; `as_ref` "as ref"; `unwrap` "unwrap".
- `self: Box<Self>` "self, of type Box of Self"; `&self` "a reference to self"; `'a` "tick A".
- `Post::new` "Post new"; `let post =` "let post equals"; `component.label` "component dot label".
- Compiler codes (E0277 and the rest) are shown, not read.
- "read more" for `(Read more...)`, without the brackets.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit. Copy it from `fill-in-the-type`, not from an older one: its `rustkit.tsx` and `palette.ts` have the orange lifetimes and the better compiler message card.
- **New components:**
  - Part 1: the platform and its stands; the folder with two ribbons (closed, open, with its one-word window); the timpani (solid, cutaway, with gauge and key); the audition screen; a player as a simple seated silhouette with a colour and an instrument shape, never a face.
  - Part 2: the mesh cage with three levers, a slot and a window; the rule card in three colours; the twig with caterpillar, chrysalis and butterfly as **one path-driven shape**, because S4-3 changes one into the next; the answer grid, which must cut along rows and along columns.
- **Draw the creatures well.** They carry Part 2. The caterpillar needs a head, jaws, legs and a feeding movement; the butterfly needs wings that open on a hinge. Draw them once, large, and check them with nothing else in the frame.
- **Effect notes:**
  - `sphere` wraps one wide rasterised strip of text. Keep the text in the middle third of the strip, where it's least bent, and turn slowly enough to read the side that faces us.
  - `filmBurn` goes to transparent at `progress` 1, so the dark ground must be behind the tree.
  - `pixelate` covers the three components only. The `draw()` labels are a separate layer over it.
  - `vibrance` about 0.5 at most: at 1 it turns blues pure blue. Start from drained colours.
  - `zigzag` draws its own pattern of bands. Use it on one small rectangle between the two cards, and close it by lowering `thickness` with the rectangle's height.
  - `lightning` draws its own bolt. Set its ends to the folder's table and the stand's lamp, and re-strike once for each component.
  - `tvSignalOff` only blends to colour bars, which is exactly what S2-3 wants.
  - `colorCorrection` has no lift or gain: raise `exposure`, `contrast` and `saturation` together.
  - `flannel` must stay at an `amount` the code can be read through, and the two cards must be one raster, so that the plaid runs on from one to the other.
  - `whiteNoise` on the five new words only, for half a second.
  - `shatter` on the empty skin, on a transparent ground.
  - `radialProgressivePixelate` centred on the window, its clear centre closing to nothing.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.

## Appendix D: Decisions and cuts
1. **Split in two.** What Rust has of object orientation, and trait objects, is one story. The state pattern built twice is another, and is the longer read in the source (pp. 345–354). Each stands alone.
2. **Names and dates:** the people and the book behind the definitions aren't named. "Since the nineteen sixties" stays, because it explains why there's no agreement.
3. **Duck typing** is kept, in two sentences, because the source uses it to say what a trait object adds: the same freedom, checked in advance.
4. **The two pointers come late** in Part 1 (S6.1), after the list works. The source gives them in the definition. The folder's two ribbons are on screen from S4-3, so nothing has to be redrawn.
5. **"Trait objects must use a pointer":** the source postpones the reason. 1·S4.5 gives it, with real sizes.
6. **Dyn compatibility** is one sentence and a link in the source. 1·S7.2 gives it a single example, the same rule that returns in the state pattern.
7. **The exercises** (reject; two approvals; text only in draft) are worked, not set. They're the fairest way to compare the two designs, which the source asks the reader to do alone.
8. **When types don't fit** (2·S5.3) isn't in the source, which says only that the transitions are no longer hidden. Without it the second design would look free.
9. **The enum** gets one beat, with the source's argument against it put as a trade: rules by state, or rules by method.
10. **Cuts if long, in order:**
    - Part 1: the second half of S2.5 (the hash set); S7.2; S3.3 folded into S3.2; the saying in S5.5.
    - Part 2: S2.10; S2.9's second half; S3.3; S5.2.

    Each list saves about 1.5 minutes.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 338 | opening: competing definitions | 1·S1.1 |
| pp. 338–339 | *Objects Contain Data and Behavior* | 1·S1.2 |
| pp. 339–340 | *Encapsulation That Hides Implementation Details*: `AveragedCollection`; private helper; staying in step; changing the insides; `pub` as the choice | 1·S2 |
| p. 340 | *Inheritance as a Type System and as Code Sharing*: none in Rust; macro; reuse by default methods; overriding | 1·S3.1, 1·S3.2 |
| p. 340 | *Polymorphism* box: more general than inheritance; generics and bounds | 1·S3.3 |
| p. 341 | why Rust leaves inheritance out | 1·S3.4 |
| p. 341 | *Using Trait Objects to Abstract Over Shared Behavior*: enum for a fixed set; a library that others extend; the parent class in other languages | 1·S0.1, 1·S4.1, 1·S4.2 |
| pp. 341–342 | *Defining a Trait for Common Behavior*: `Draw`; what a trait object is; `dyn` and a pointer; no data can be added; `Screen`; `run` | 1·S4.2–S4.5, 1·S6.1, 1·S7.1 |
| pp. 342–343 | the generic `Screen<T>`: one type at a time; when it's preferable | 1·S5.3, 1·S5.4 |
| pp. 343–344 | *Implementing the Trait*: `Button`, `SelectBox` in another crate, `main` | 1·S5.1, 1·S5.2 |
| pp. 344–345 | duck typing; the `String` error and its two remedies | 1·S5.5 |
| p. 345 | *Performing Dynamic Dispatch*: static, dynamic, cost, inlining, dyn compatibility, the trade | 1·S6, 1·S7.2, 1·S8.1 |
| pp. 345–346 | *Implementing an Object-Oriented Design Pattern*: the state pattern; its advantage; the workflow; other changes have no effect | 2·S0.1, 2·S1 |
| p. 346 | *Attempting Traditional Object-Oriented Style*: the goal in `main` | 2·S1.2 |
| pp. 346–347 | *Defining `Post` and Creating a New Instance* | 2·S2.1 |
| p. 347 | *Storing the Text of the Post Content* | 2·S2.2 |
| pp. 347–348 | *Ensuring That the Content of a Draft Post Is Empty* | 2·S2.3 |
| pp. 348–349 | *Requesting a Review, Which Changes the Post's State*: `self: Box<Self>`; `Option` and `take`; each state decides | 2·S2.4–S2.6 |
| pp. 349–351 | *Adding `approve` to Change `content`'s Behavior*: delegation; `as_ref`; `unwrap`; default method; lifetimes | 2·S2.7–S2.10 |
| p. 351 | *Why Not an Enum?* box | 2·S3.2 |
| pp. 351–352 | *Evaluating the State Pattern*: one place per state; the three exercises; coupling; duplication; default methods that can't be; macros | 2·S3, 2·S5.1, 2·S5.2 |
| pp. 352–354 | *Encoding States and Behavior as Types*: `DraftPost`; no `content`; consuming transitions; shadowing in `main`; no longer fully hidden; invalid states impossible | 2·S4, 2·S5.3 |
| p. 354 | *Summary* | 1·S8, 2·S5.4, 2·S6 |

**Left out:** deref coercion in `state.as_ref().unwrap().content(self)` (p. 350), shown only as the types in 2·S2-9; the source's remark that `content` on `State` blurs who is responsible for what (p. 351), which would need a beat of its own; the reference manual's address.

## Appendix F: Device ledger

**Part 1:**
- S0-1: a finished list under glass, and a newcomer outside it.
- S0-2: a desk lamp lighting empty stands; the title on the stage's edge.
- S1-1: **`sphere`**, one phrase with a different definition on each side; three words with empty boxes (callback in S8-2).
- S1-2: a clasp between data and methods.
- S2-1: a timpani: pedal, skin and gauge that move together.
- S2-2: bars on a floor and their average as a level line.
- S2-3: the `impl` block as a plan, three ways in, two paths meeting.
- S2-4: a tuning rod turned by hand behind the gauge's back (pause; callback to the drum).
- S2-5: signatures as a seam; one side rewritten; a thread that snaps.
- S3-1: **`filmBurn`** through a family tree.
- S3-2: a shared page read past a bare stand, or covered by one's own.
- S3-3: a notched opening for `T`.
- S3-4: a violin part on a flautist's stand, stopping at *pizz.*
- S4-1: a printed programme with no line for the newcomer.
- S4-2: cards overlaid until only the shared line is sharp.
- S4-3: a type read from right to left; the folder with two ribbons (recurring) introduced.
- S4-4: **`pixelate`**, types forgotten; a single downbeat.
- S4-5: an even shelf over an uneven floor, to scale.
- S5-1: two pens in step, then apart.
- S5-2: a control carried past the glass in a folder; three dates (callback to S0-1).
- S5-3: **`vibrance`** on a row of one kind and a row of many.
- S5-4: `T` overwritten throughout the definition (pause).
- S5-5: a blind audition.
- S6-1: the folder opened; the camera down each ribbon.
- S6-2: **`zigzag`**, bellows closing between call and body.
- S6-3: **`lightning`** from one call, by way of each table.
- S7-1: a cover with a one-word window; pressure marks (pause).
- S7-2: a result tray that can't settle on a width.
- S8-1: three seating plans, one with an open side.
- S8-2: one downbeat, every stand answering; callback to the column.

**Part 2:**
- S0-1: three windows, only the last one clear.
- S0-2: the title unfolding from a chrysalis.
- S1-1: a garden path that's laid as the rules are said, with a loop back.
- S1-2: the mesh cage (recurring) seen from outside; a band of light that finds no state.
- S1-3: rule cards (recurring) and a slot.
- S2-1: an empty label holder for `dyn State`; a slot that's shut to other cards.
- S2-2: words eaten off a leaf; a rod that passes the card by.
- S2-3: **`tvSignalOff`**, the test card.
- S2-4: the card that answers with the next card.
- S2-5: a signature with two doorways.
- S2-6: a compartment that's never bare, with a spring flag `None`.
- S2-7: the grid of answers (pause).
- S2-8: **`colorCorrection`**, the window coming up to full colour.
- S2-9: the type after each step, and one `&`.
- S2-10: a loose thread tied to the right owner.
- S3-1: a whole file from far off, one block lit.
- S3-2: one grid, cut along rows or along columns (callback to S2-7).
- S3-3: a successor's name written on the card before it.
- S3-4: **`flannel`**, two methods of one cloth.
- S3-5: **`whiteNoise`** on unreviewed words (pause); the rod bent through the card.
- S4-1: the cage taken away; methods as body parts.
- S4-2: a build line that stops at the program's name.
- S4-3: one continuous metamorphosis, with the text inside.
- S4-4: **`shatter`**, the empty skin (pause).
- S4-5: a plant label whose plant changes.
- S4-6: a paper butterfly; a mouth with no jaws.
- S5-1: five markers in one bed, one in another.
- S5-2: **`radialProgressivePixelate`** over the window; a fourth form grafted on the twig.
- S5-3: a display case with mounts of one shape; a row of cages.
- S5-4: the same wrong call tried on both.
- S6-1: a catch that won't open and a catch that isn't there; the third window (callback to S0-1).
