# Fill In the Type *(working title)*
### Generics, traits and lifetimes in Rust, in three parts: writing code once for many types, saying what a type must be able to do, and telling the compiler how long a borrow lasts

*An outline for three videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Generic Types, Traits, and Lifetimes": `material/The-Rust-PL.pdf`, PDF pp. 161–186. Builder tags like *[p. 165]* name the source pages, for the builder only. Every program and compiler message on screen was compiled, and run where it compiles, with rustc/cargo 1.98.1. `check/check.py` rebuilds all 60 cases in a scratch copy and diffs them against `check/expected/`: 60/60 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Three parts, each standalone.**
  - **Part 1, *Fill In the Type*** (~10.5 min): from duplicated code to a function, and from duplicated functions to one generic function; why `>` needs a promise about the type; generic structs, enums and methods; a method for one concrete type; a method with its own type parameters; what the compiler does with it all, and why it costs nothing at run time.
  - **Part 2, *Can It Do That?*** (~12 min): defining a trait and implementing it; bringing it into scope; the orphan rule; default implementations; traits as parameters, trait bounds, `+` and `where`; returning `impl Trait` and its limit; methods that exist only for some types; blanket implementations; checks at compile time.
  - **Part 3, *Long Enough to Borrow*** (~14 min): dangling references and the borrow checker; a function that returns a borrow, and the annotation it needs; what an annotation says and doesn't do; the smaller of two lifetimes; structs that hold references; the three elision rules; methods; `'static`; and type, bound and lifetime in one signature.

  None says "part 2 of", and none refers to another. Each recaps in a sentence or two what it needs: Part 2 explains `<T>` when it first uses it, Part 3 does the same for `T: Display`.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a section name. No forward references: the source's pointers to trait objects, closures and iterators, the appendix on derivable traits and the Rust Reference are dropped. Where a compiler message mentions one of them (`Box<dyn Summary>`, `#[derive(PartialOrd)]`), that line is faded or cropped and labelled *output trimmed*.
- **Code, commands and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A). Two kinds of difference from the printed text are shown as today's:
  - underlines under a captured name in `{r}` and `{result}`, which now cover only the name;
  - warnings the print leaves out.

  Anything drawn that isn't real output is tagged *illustration*, and code invented for the video is tagged *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a part or across the three parts. Each signature device was grepped against every outline in `products/`; replacements are in Appendix F. The exceptions are the named recurring cards and callbacks named as such.
- **Heavy effects, each used once in its part, for one meaning:**
  - **Part 1:**
    - `tile`, one program copied again and again (S1-2);
    - `outline`, the only words that differ between two functions (S2-1);
    - `shatter`, `>` breaking on a type nobody promised could be compared (S2-3);
    - `skew`, a value that doesn't sit square in its field (S3-2);
    - `linearGradient`, one point made from halves of two others (S5-3);
    - `pixelDissolve`, the generic definition resolving into the specific ones (S6-1).
  - **Part 2:**
    - `colorKey`, a method that was there all along, hidden until its trait is in scope (S2-3);
    - `chromaticAberration`, two implementations printed over each other (S2-5);
    - `halftone`, the stand-in text of a default (S3-1);
    - `pageTurn`, an override that only leads back to itself (S3-3);
    - `dropShadow`, a returned value known only by what it can do (S5-1);
    - `radialWipe`, one blanket implementation reaching every type that qualifies (S6-2).
  - **Part 3:**
    - `noise`, memory whose owner has gone (S1-2);
    - `linearProgressiveBlur`, a returned reference whose source nobody can name (S2-2);
    - `exposure`, the stretch where both borrows are valid (S4-1);
    - `tvSignalOff`, `string2` going off the air at its closing brace (S4-2);
    - `vignette`, how little of the program the check looks at (S4-3);
    - `waves`, the carrier that runs from start-up to shutdown, `'static` (S9-1).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `<T>`, `<'a>`, `'a`, `&'a mut`, `->`, `::` and rustc's gutter (`++++`, `^^^`, `---`) in JetBrains Mono. The lifetime apostrophe is always the straight `'`, never a curly quote.

---

## 0. Production frame

| | Part 1 · *Fill In the Type* | Part 2 · *Can It Do That?* | Part 3 · *Long Enough to Borrow* |
|---|---|---|---|
| **Target runtime** | ≈ 10.5 min: 8 sections, 21 beats, about 8,100 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 12 min: 8 sections, 23 beats, about 9,300 characters | ≈ 14 min: 12 sections, 26 beats, about 11,300 characters (Appendix D has the cuts to 13) |
| **Assumed audience** | Has written a little Rust: functions, structs, enums, `Vec`, references. Has used `Option<T>` without asking what the `T` is. | Same: has written a struct with methods. `<T>` is explained when it comes up. | Has borrowed with `&` and met "does not live long enough" at least once. Knows `&str` and `String`. |
| **Thesis** | Two functions with the same body and different types are duplicated code. A type parameter removes it: declare `T` in angle brackets, use it where a type would go, and each caller fills it in. The compiler holds you to every type `T` could be, so if the body compares values, the signature must say that `T` can be compared. Structs, enums and methods take type parameters the same way. At compile time Rust writes out one copy for each concrete type used, so generic code runs as fast as code written by hand. | A trait names behaviour: a set of methods a type promises to have. A type implements it, or keeps the trait's default. A function can then ask for "anything that can be summarized" and the compiler checks every caller, before the program runs. You may implement a trait for a type only if one of the two is yours, so there's never a second implementation to choose between. | Every reference has a lifetime, the stretch of code where it's valid, and the borrow checker rejects a reference that outlives its data. Usually Rust works lifetimes out. When a function returns a reference that could come from either of two arguments, you must say how they're related. The annotation changes nothing about how long anything lives. It's a statement in the signature, and both the function and its callers are held to it. |
| **One-line answer** | Write it once with a `T`, say what `T` must be able to do, and the compiler writes the rest. | A trait is a promise about behaviour, checked before your program runs. | A lifetime annotation doesn't make a borrow last longer. It says which borrow it depends on. |

**Terminology** (say each once, where it first appears):
- **Part 1:** generic; type parameter, `T`, UpperCamelCase; slice; "generic over some type `T`"; trait (as "something a type can do"), `std::cmp::PartialOrd`; concrete type; `Point<T>`, `Point<T, U>`; `Option<T>`, `Result<T, E>`; `impl<T>`; monomorphization.
- **Part 2:** behaviour; trait; implement; `impl … for …`; crate, library crate; in scope; coherence, orphan rule; default implementation, override; `impl Trait`; type parameter (as "a type the caller fills in"); trait bound; syntax sugar; `where` clause; return position; `Self`; blanket implementation; `ToString`, `Display`.
- **Part 3:** lifetime; dangling reference; scope; borrow checker; subject of a reference; lifetime parameter, `'a`; annotation; contract; owned value; lifetime elision; input and output lifetimes; `'static`.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`fn`, `let`, `struct`, `enum`, `impl`, `trait`, `for`, `where`, `pub`, `use`) violet;
  - types, traits and type parameters (`i32`, `Point<T>`, `Summary`, `T`) teal;
  - values and literals gold;
  - functions and macros (`largest`, `summarize`, `println!`) blue;
  - **lifetimes (`'a`, `'b`, `'static`) orange**, in Part 3 only. A second lifetime in the same picture is slate;
  - compiler errors red, warnings gold, successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding `cargo run` and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, underlines and labels;
  4. **the countdown ring.**

  The series' green and red lights for a `Result` aren't used: `Result` appears once, as a definition.
- **Worlds:**
  - Part 1 draws its few metaphors from **a vineyard**: rows, rootstock, pickers, the press, the vat, the cellar book, an appellation's boundary.
  - Part 2 uses **a newsroom**: the press conference, the assignment board, bylines and datelines, a telegram, the jump line, the corrections column.
  - Part 3 uses **a radio station**: the on-air sign, reception, the programme schedule, phone-in callers, the studio glass, a sign-off, the interval signal.

  No earlier outline uses any of the three (grepped), and none is one of the other Rust videos' worlds.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled, and run where they compile, with rustc/cargo 1.98.1; `check/`)
Blank lines are restored where the PDF's typesetting dropped them; the line numbers in the messages depend on them.

- **Part 1:**
  - **The largest number:** on `[34, 50, 25, 100, 65]` prints `The largest number is 100`; on `[102, 34, 6000, 89, 54, 2, 43, 8]`, 6000. The duplicated and extracted versions both print 100 then 6000.
  - **`largest_i32` / `largest_char`,** and the generic `largest`: `The largest number is 100`, `The largest char is y`.
  - **The generic `largest` with no bound:**
    ```text
    error[E0369]: binary operation `>` cannot be applied to type `&T`
     --> src/main.rs:5:17
      |
    5 |         if item > largest {
      |            ---- ^ ------- &T
      |            |
      |            &T
      |
    help: consider restricting type parameter `T` with trait `PartialOrd`
      |
    1 | fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {
      |             ++++++++++++++++++++++
    ```
  - **A type that can't be ordered** (*for example*, `struct Barrel;`): `` error[E0277]: can't compare `Barrel` with `Barrel` ``, with `` the trait `PartialOrd` is not implemented for `Barrel` ``.
  - **`Point { x: 5, y: 4.0 }` with one `T`:**
    ```text
    error[E0308]: mismatched types
     --> src/main.rs:7:38
      |
    7 |     let wont_work = Point { x: 5, y: 4.0 };
      |                                      ^^^ expected integer, found floating-point number
    ```
  - **`p.x()`** prints `p.x = 5`. Without `<T>` after `impl`: `` error[E0425]: cannot find type `T` in this scope ``, with the help `impl<T> Point<T>`.
  - **`distance_from_origin`** on `Point { x: 3.0, y: 4.0 }` (*for example*) prints `5`. On `Point { x: 3, y: 4 }`: `` error[E0599]: no method named `distance_from_origin` found for struct `Point<{integer}>` in the current scope ``, with `` = note: the method was found for `Point<f32>` ``.
  - **`mixup`** prints `p3.x = 5, p3.y = c`.
  - **Copies in the binary** (*for example*): `largest` called on two `i32` slices and one `char` slice leaves **2** compiled copies of `largest` in the unoptimised binary, counted with `nm`.
- **Part 2:** (the library crate is `aggregator`)
  - **`Summary`** on both types:
    - `1 new post: horse_ebooks: unfortunately, as you probably already know, people`;
    - `Penguins win the Stanley Cup Championship!, by Iceburgh (Pittsburgh, PA, USA)`.
  - **No method body:** `` error[E0046]: not all trait items implemented, missing: `summarize` ``.
  - **Trait not imported:** `` error[E0599]: no method named `summarize` found for struct `SocialPost` in the current scope ``, with `= help: items from traits can only be used if the trait is in scope` and the suggestion `use aggregator::Summary;`.
  - **`Display` for `Vec<T>`:** `error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate`. `Display` for `SocialPost` and `Summary` for `Vec<T>` both compile; `vec![1, 2, 3].summarize()` prints `3 items` (*for example*).
  - **Defaults:** `New article available! (Read more...)`; `1 new post: (Read more from @horse_ebooks...)`.
  - **An override that calls `self.summarize()`** (*for example*): `warning: function cannot return without recursing`. Built, never run.
  - **`notify`:** `Breaking news! horse_ebooks: unfortunately, as you probably already know, people`. With a `String`: `` error[E0277]: the trait bound `String: Summary` is not satisfied ``.
  - **Two parameters of one `T`,** given an article and a post: `error[E0308]: mismatched types`, ``expected `&NewsArticle`, found `&SocialPost` ``.
  - **`returns_summarizable().username`** (*for example*): `` error[E0609]: no field `username` on type `impl Summary` ``.
  - **Either an article or a post, as `impl Summary`:** ``error[E0308]: `if` and `else` have incompatible types``, ``expected `NewsArticle`, found `SocialPost` ``.
  - **`Pair`:** `Pair::new(3, 8).cmp_display()` prints `The largest member is y = 8`. On a pair of `Photo`s (*for example*): `` error[E0599]: the method `cmp_display` exists for struct `Pair<Photo>`, but its trait bounds were not satisfied ``.
  - **`3.to_string()`** gives `"3"`.
- **Part 3:**
  - **The dangling reference:**
    ```text
    error[E0597]: `x` does not live long enough
     --> src/main.rs:6:13
      |
    5 |         let x = 5;
      |             - binding `x` declared here
    6 |         r = &x;
      |             ^^ borrowed value does not live long enough
    7 |     }
      |     - `x` dropped here while still borrowed
    8 |
    9 |     println!("r: {r}");
      |                   - borrow later used here
    ```
    With `x` declared outside, it prints `r: 5`. With `r` never assigned (*for example*): `` error[E0381]: used binding `r` isn't initialized ``.
  - **`longest` with no annotations:**
    ```text
    error[E0106]: missing lifetime specifier
     --> src/main.rs:9:33
      |
    9 | fn longest(x: &str, y: &str) -> &str {
      |               ----     ----     ^ expected named lifetime parameter
      |
      = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `x` or `y`
    help: consider introducing a named lifetime parameter
      |
    9 | fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
      |           ++++     ++          ++          ++
    ```
  - **With them:** `The longest string is abcd`; with nested scopes, `The longest string is long string is long`.
  - **`result` used after the inner scope:**
    ```text
    error[E0597]: `string2` does not live long enough
     --> src/main.rs:6:44
      |
    5 |         let string2 = String::from("xyz");
      |             ------- binding `string2` declared here
    6 |         result = longest(string1.as_str(), string2.as_str());
      |                                            ^^^^^^^ borrowed value does not live long enough
    7 |     }
      |     - `string2` dropped here while still borrowed
    8 |     println!("The longest string is {result}");
      |                                      ------ borrow later used here
    ```
  - **Always returning `x`, with `y` unannotated:** the same `main` compiles and prints `The longest string is long string is long`.
  - **Returning a reference to a local:** `` error[E0515]: cannot return value referencing local variable `result` ``. Returning the `String` itself prints `The longest string is really long string`.
  - **`ImportantExcerpt`:** `part` is `Call me Ishmael`. Without `<'a>`: E0106. With `novel` dropped first (*for example*): ``error[E0597]: `novel` does not live long enough``.
  - **`first_word`,** with and without written lifetimes: `hello` from `"hello world"`.
  - **`longest` after rule one,** `<'a, 'b>`: still E0106, `this function's return type contains a borrowed value with an elided lifetime, but the lifetime cannot be derived from the arguments`.
  - **Methods:** `level()` gives `3`; `announce_and_return_part` prints `Attention please: a reading` (*for example*), and the returned part, `Call me Ishmael`, is still usable after the announcement has been dropped. `impl ImportantExcerpt` with no lifetime: `error[E0726]: implicit elided lifetime not allowed here`.
  - **`'static`:** `I have a static lifetime.`. A function that returns a reference to its own `String`, with no arguments (*for example*), draws the `'static` suggestion and, under it, `help: instead, you are more likely to want to return an owned value`.
  - **All three:** `Announcement! 3`, `The longest string is abcd` (*for example*, called with `"abcd"`, `"xyz"` and `3`).

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.2, Five and four point zero.** `Point` has one type parameter, and both fields have type `T`. Does `Point { x: 5, y: 4.0 }` compile? *(No. The `5` decides that `T` is an integer, so `y` must be one too: E0308, "expected integer, found floating-point number".)*
  2. **S5.3, Mix them up.** `p1` is `(5, 10.4)`, `p2` is `("Hello", 'c')`. What is `p1.mixup(p2)`, and what is its type? *(`x` is 5 and `y` is `'c'`: a `Point<i32, char>`, the first type from `p1` and the second from `p2`.)*
  3. **S6.2, How many copies?** `largest` is called with two lists of `i32` and one list of `char`. How many versions of `largest` does the compiler write? *(Two: one for each type, not one for each call.)*
- **Part 2:**
  1. **S2.4, One is refused.** Inside `aggregator` you write three implementations: `Display` for `SocialPost`, `Summary` for `Vec<T>`, `Display` for `Vec<T>`. Which won't compile? *(The third. Neither the trait nor the type is defined in your crate.)*
  2. **S3.2, Only the author.** `summarize` has a default that calls `summarize_author`. `SocialPost` implements only `summarize_author`. What does `post.summarize()` give? *(`(Read more from @horse_ebooks...)`. The default runs, and calls the method you wrote.)*
  3. **S4.3, One of each.** `notify<T: Summary>(item1: &T, item2: &T)` is called with an article and a post. Both implement `Summary`. Does it compile? *(No. Both arguments share one `T`, so they must be the same type: E0308.)*
- **Part 3:**
  1. **S4.2, One line lower.** The `println!` moves below the inner scope. `string1`, the longer one, is still alive. Does it compile? *(No: E0597, `string2` does not live long enough. The signature says the result is valid only as long as both are.)*
  2. **S5.1, Always the first.** The function now always returns `x`, and only `x` and the return type carry `'a`. The same `main` runs `println!` after `string2` is gone. Does it compile now? *(Yes. The result depends only on `string1`.)*
  3. **S8.2, Whose lifetime?** `fn announce_and_return_part(&self, announcement: &str) -> &str`. Nothing is annotated. Which borrow does the result depend on? *(`self`'s. When one parameter is `&self`, its lifetime goes to the output.)*

---

# PART 1 · *Fill In the Type* (~10.5 min)

## S0. Cold open (~0.5 min) *[p. 161]*

**S0.1: The same function, twice**
- Here are two functions. One finds the largest number in a list of integers. The other finds the largest character in a list of characters. Line for line, the bodies are the same. Only the types differ. Surely you shouldn't have to write it twice.
- *On screen:* two code cards side by side, `largest_i32` and `largest_char`.

*Animation, slide S0-1*
- A vine row grows upward along the edge of each code card, the vineyard's first appearance: one with pale grapes, one with dark. On "line for line", the two rows put out the same leaf at the same height, one per body line.
- On "only the types differ", the rows stop growing and the only difference left is the colour of the grapes. End state: two identical vines, two colours, two cards.

**S0.2: Title**
- Title "Fill In the Type"; subtitle "generic functions, structs, enums and methods, and what they cost".
- *On screen:* the title card.

*Animation, slide S0-2*
- A single tendril grows in from the left edge and curls once around the first letter as the title fades in, then stops.
- The subtitle types in under the title. Nothing else moves.

## S1. The same code twice (~1.2 min) *[pp. 161–163]*

**S1.1: The largest number**
- Start without generics.
  ```rust
  fn main() {
      let number_list = vec![34, 50, 25, 100, 65];

      let mut largest = &number_list[0];

      for number in &number_list {
          if number > largest {
              largest = number;
          }
      }

      println!("The largest number is {largest}");
  }
  ```
  `largest` starts as a reference to the first number. Go through the list. If a number is greater, point at that one instead; if it isn't, leave things alone. At the end, `largest` refers to 100.
- *On screen:* the code card; the five numbers; the output line.

*Animation, slide S1-1*
- A refractometer, the tube growers hold to the light to read how ripe a grape is, fills the right half: a round view with a 0–100 scale and one shadow line. The shadow line is `largest`.
- On "the first number", the line sits at 34. On "if a number is greater", 50 goes under the lens and the line rises to 50. On "leave things alone", 25 goes under and the line stays. Then 100 lifts it, and 65 doesn't.
- On "refers to 100", the terminal card prints `The largest number is 100`. End state: the line at 100.

**S1.2: A second list**
- Now there are two lists. You could copy the code and change the numbers. It works: it prints 100, then 6000. But copying is tedious and easy to get wrong, and when you want to change the logic, you have to remember every place you pasted it.
- *On screen:* the program, then the program twice; the output, `100` and `6000`.

*Animation, slide S1-2*
- On "copy the code", `tile` repeats the loop across the frame, two copies, then four, then eight (its only use): the same card again and again, *illustration* after the second.
- On "every place you pasted it", an edit mark appears on one line of one copy, then has to be drawn on each of the others in turn; one copy in the corner is missed and stays unmarked.
- End state: the tiled copies shrunk back to two, with the output beneath.

**S1.3: Pull out a function**
- The cure is a function:
  ```rust
  fn largest(list: &[i32]) -> &i32 {
      let mut largest = &list[0];

      for item in list {
          if item > largest {
              largest = item;
          }
      }

      largest
  }
  ```
  Three steps. Find the duplicated code. Move it into a function body, and put what goes in and what comes out in the signature. Then replace each copy with a call. `list` stands for any slice of `i32` values. The body no longer knows which list it has.
- *On screen:* the function; two calls; the three steps, numbered.

*Animation, slide S1-3*
- On "move it into a function body", the two loops slide together and drop into one basket press, labelled `largest`.
- On "replace each copy with a call", two baskets, `[34, 50, 25, 100, 65]` and `[102, 34, 6000, …]`, tip into the press one after the other; from the spout, one drop for each: `100`, `6000`.
- On "no longer knows which list", the press is blank on the outside except for `&[i32]` over the hopper. End state: the press, three numbered steps, two drops.

## S2. One function, any type (~2.3 min) *[pp. 163–165]*

**S2.1: Only the types differ**
- Back to the two functions. `largest_i32` takes a slice of `i32`. `largest_char` takes a slice of `char`. This time it isn't the values that vary, it's the types. The same three steps still work: find the duplicate, extract it, and make what varies a parameter.
- *On screen:* the two functions; three pairs of differing words.

*Animation, slide S2-1*
- The two cards slide over each other until every matching line coincides. On "it's the types", `outline` draws a bright edge around the only words that don't match: the names, `i32` / `char` in the parameter, `i32` / `char` in the return type (its only use).
- On "make what varies a parameter", the outlined type words lift clear, leaving gaps in the signature. End state: one merged body, gaps in the signature.

**S2.2: Name the type**
- A value parameter needs a name, and so does a type parameter. Any name will do. By convention it's short, and starts with a capital, and nearly everyone picks `T`, for type.
- You have to declare a name before you use it. A type parameter is declared in angle brackets, between the function's name and its parameter list.
  ```rust
  fn largest<T>(list: &[T]) -> &T {
  ```
  Read it aloud: the function `largest` is generic over some type `T`. It takes a slice of values of type `T`, and returns a reference to a value of that same type.
- *On screen:* the signature; the sentence under it.

*Animation, slide S2-2*
- On "declare a name", a rosebush is planted at the head of the signature, as growers plant one at the end of a vine row: it holds the declaring `<T>`. On "before you use it", the two later `T`s come into leaf along the row, in order, `&[T]` then `&T`.
- On "read it aloud", the sentence types in beneath, and each phrase lights the part of the signature it describes. End state: the rose, the row and the sentence.

**S2.3: You can't compare just anything**
- It doesn't compile.
  ```text
  error[E0369]: binary operation `>` cannot be applied to type `&T`
   --> src/main.rs:5:17
    |
  5 |         if item > largest {
    |            ---- ^ ------- &T
    |            |
    |            &T
  ```
  `T` could be any type at all, and the body uses `>`. Not every type can be put in order. Rust checks the function once, for every type `T` could ever be, and for some of them this line makes no sense.
- *On screen:* the compiler message card.

*Animation, slide S2-3*
- The compiler card types in. The `>` from line 5 is drawn large above it, as clear glass, with a plain `T` on either side.
- On "any type at all", the two `T`s darken into closed, unlabelled boxes. On "not every type can be put in order", `shatter` breaks the glass `>` between them (its only use).
- End state: two closed boxes, nothing between them, and the `^` in the message glowing.

**S2.4: Say what `T` must do**
- The compiler's own help has the answer: restrict `T` with `PartialOrd`. That's a trait, a name for something a type can do. This one means its values can be put in order.
  ```rust
  fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {
  ```
  Now `T` is any type that can be ordered. `i32` can, and so can `char`, because the standard library says so. One function prints 100, and then `y`.
- And if you pass a type that can't be ordered, the error is at your call, not inside the function. `Barrel` has no order, so Rust says it can't compare `Barrel` with `Barrel`.
- *On screen:* the fixed signature; the output; one line of E0277, `` can't compare `Barrel` with `Barrel` ``, *for example*, *output trimmed*.

*Animation, slide S2-4*
- On "restrict `T`", a bird net is drawn over the row from S2-2, labelled `PartialOrd`; the signature gains `: std::cmp::PartialOrd`.
- On "`i32` can", a small `i32` passes through the mesh to the vines; on "so can `char`", a `char` follows. The terminal prints `The largest number is 100`, `The largest char is y`.
- On "`Barrel` has no order", a barrel lands on the net and stays on top of it; the red line types in beside it. End state: the net, two types under it, one on it.

## S3. Generic structs (~1.5 min) *[pp. 165–166]*

**S3.1: `Point<T>`**
- Structs take type parameters too.
  ```rust
  struct Point<T> {
      x: T,
      y: T,
  }

  fn main() {
      let integer = Point { x: 5, y: 10 };
      let float = Point { x: 1.0, y: 4.0 };
  }
  ```
  The same two moves: declare `T` after the name, then use it where a type would go. One definition gives a point of integers and a point of floats. There's one `T` here, so `x` and `y` have the same type, whatever it is.
- *On screen:* the struct; the two points.

*Animation, slide S3-1*
- A bottle carrier with two round sockets, `x` and `y`, stands beside the code. One collar runs through both, labelled `T`, so the sockets widen and narrow together.
- On "a point of integers", the collar turns to `integer` and both sockets take its size; bottles `5` and `10` drop in. On "a point of floats", the collar turns to `float`, both sockets change at once, and `1.0` and `4.0` drop in.
- On "the same type", the collar glows through both sockets. End state: the carrier and its single collar.

**S3.2: Five and four point zero (pause)**
- What if the two values differ?
  ```rust
  let wont_work = Point { x: 5, y: 4.0 };
  ```
- **Pause:** one `T`, and both fields have that type. Does this compile?
- *Pause, 4 s.* Answer: no. The `5` goes in first, and from then on `T` is an integer. So `y` has to be one too, and 4.0 isn't: "expected integer, found floating-point number".
- *On screen:* the line; the question; then the E0308 card.

*Animation, slide S3-2*
- The line types in above an empty `Point`, drawn as a frame with two square windows. During the countdown only the question, the line, the frame and the ring show.
- After the ring, on "the `5` goes in first", a `5` tile seats square in the `x` window and both windows label themselves `integer`. On "4.0 isn't", the `4.0` tile arrives under `skew`, leaning, and can't seat in the `y` window (its only use).
- The compiler card types in with its `^^^` under `4.0`. End state: one tile seated, one leaning, the message.

**S3.3: Two parameters**
- If the fields should be free to differ, use two type parameters.
  ```rust
  struct Point<T, U> {
      x: T,
      y: U,
  }
  ```
  Now all three work: two integers, two floats, or one of each. Nothing says `T` and `U` must be different, only that they may be. You can have as many as you like, but after a few the code gets hard to read. If you need a lot of them, that's often a sign to break the code into smaller pieces.
- *On screen:* the struct; the three points, all ticked; a signature with eight letters, *illustration*.

*Animation, slide S3-3*
- Two picking crews, one in teal shirts for `T`, one in slate for `U`, each work their own row: `x: T` and `y: U`. On "two integers", both crews bring in the same grapes; on "two floats", both change to the other kind; on "one of each", they bring in different ones.
- On "as many as you like", more crews crowd in, `V`, `W`, `K`, `A`, `B`, `C`, until nobody can move between the rows. On "smaller pieces", the crowd splits into separate plots.
- End state: two crews, two rows, three ticked points.

## S4. Generic enums (~0.8 min) *[pp. 166–167]*

**S4.1: You've been using one**
- You've used a generic enum already.
  ```rust
  enum Option<T> {
      Some(T),
      None,
  }
  ```
  `Some` holds one value of type `T`. `None` holds nothing. "There may be a value here" is an idea that doesn't depend on what the value is, so it's written once, for every type.
- *On screen:* the enum.

*Animation, slide S4-1*
- A demijohn, the big glass jar in a cellar, stands beside the enum, with `T` on its neck label. On "`Some` holds one value", it fills. On "`None` holds nothing", it's the same jar, clear to the bottom.
- On "doesn't depend on what the value is", the filling changes three times, `i32`, `char`, `String`, and the jar doesn't. End state: the jar, half in view full, half empty, beside its two variants.

**S4.2: Two types in one enum**
- `Result` has two.
  ```rust
  enum Result<T, E> {
      Ok(T),
      Err(E),
  }
  ```
  `T` is the type of the value if it worked, `E` the type of the error if it didn't. Open a file, and `T` is `File` and `E` is `io::Error`. So when you see several structs or enums that differ only in the types they hold, that's the same duplication again, and the same cure.
- *On screen:* the enum; `File::open`'s return type, `Result<File, io::Error>`.

*Animation, slide S4-2*
- A fermenting vat with one lid and two taps. On "if it worked", the left tap runs clear wine into a glass labelled `Ok(T)`. On "if it didn't", the right tap runs vinegar into a glass labelled `Err(E)`.
- On "open a file", the two labels fill in: `T = File`, `E = io::Error`. End state: the vat and its two labelled taps.

## S5. Generic methods (~1.9 min) *[pp. 167–168]*

**S5.1: `impl<T>`**
- Methods work on generic types too.
  ```rust
  impl<T> Point<T> {
      fn x(&self) -> &T {
          &self.x
      }
  }
  ```
  Look at the `T` after `impl`. It declares the name, so that the `T` in `Point<T>` is understood as a type parameter and not as some real type called `T`. Leave it out, and the compiler says: cannot find type `T` in this scope. With it, every `Point` has this method, whatever its type.
- *On screen:* the code; `p.x = 5`; the E0425 line and its help, `impl<T> Point<T>`.

*Animation, slide S5-1*
- On "declares the name", the `<T>` after `impl` sets into the ground as rootstock. From it, two shoots grow along the code to the `T` in `Point<T>` and the `T` in `&T`.
- On "leave it out", the rootstock lifts out; both shoots wilt to red and the E0425 line types in. On "with it", it goes back and they recover. The terminal prints `p.x = 5`.
- End state: rootstock, two live shoots, one line of output.

**S5.2: Only for `f32`**
- You can also write a method for one concrete type.
  ```rust
  impl Point<f32> {
      fn distance_from_origin(&self) -> f32 {
          (self.x.powi(2) + self.y.powi(2)).sqrt()
      }
  }
  ```
  Nothing is declared after `impl`, because `f32` is a real type. It measures the distance from zero, zero, and it needs `powi` and `sqrt`, which floats have and integers don't. The point three, four is five away. A `Point` of integers simply doesn't have this method.
- *On screen:* the code; `5`; the E0599 line and its note, `` the method was found for `Point<f32>` ``.

*Animation, slide S5-2*
- A hillside map, with one appellation's boundary drawn on it, labelled `f32`. Several plots, `Point<f32>`, `Point<{integer}>`, `Point<char>`, lie inside and outside.
- On "one concrete type", the boundary line inks in around `Point<f32>` only. On "five away", a line runs from a corner stake at 0, 0 to the plot's point at 3, 4, and reads `5`.
- On "doesn't have this method", the same label is held out to the integer plot, outside the line, and the E0599 line types in. End state: one plot inside, the note beneath.

**S5.3: Mix them up (pause)**
- A method can have type parameters of its own.
  ```rust
  impl<X1, Y1> Point<X1, Y1> {
      fn mixup<X2, Y2>(self, other: Point<X2, Y2>) -> Point<X1, Y2> {
          Point {
              x: self.x,
              y: other.y,
          }
      }
  }
  ```
  `X1` and `Y1` belong to the struct, so they're declared after `impl`. `X2` and `Y2` matter only to this method, so they're declared after its name. Here `p1` is five and ten point four, and `p2` is the text "Hello" and the character c.
- **Pause:** what is `p1.mixup(p2)`, and what type does it have?
- *Pause, 4 s.* Answer: `x` comes from `p1`, so it's 5, an integer. `y` comes from `p2`, so it's the character c. It prints `p3.x = 5, p3.y = c`.
- *On screen:* the code, with its two declarations lit; `p1` and `p2`; the question; then `p3`.

*Animation, slide S5-3*
- Two wine cases stand apart, each holding two bottles: `p1` with `5` and `10.4`, gold; `p2` with `"Hello"` and `'c'`, teal. On "belong to the struct" and "only to this method", each declaration lights in its case's colour.
- During the countdown only the question, the code, the two cases and the ring show.
- After the ring, on "from `p1`", the `5` moves to a new case; on "from `p2`", the `c` joins it. The new case's card takes a `linearGradient` from gold to teal, half from each (its only use). The terminal prints the line.
- End state: the new case, `Point<i32, char>`.

## S6. What it costs (~1.6 min) *[pp. 168–169]*

**S6.1: The compiler fills it in**
- So does all this slow your program down? No. Rust turns generic code into specific code when it compiles. The word for it is monomorphization. It's the reverse of what we did: it looks at every place the generic code is used, and writes out a version for each concrete type.
- With `Some(5)` and `Some(5.0)`, it finds two kinds of `Option`, `i32` and `f64`. You can think of the result like this:
  ```rust
  enum Option_i32 {
      Some(i32),
      None,
  }

  enum Option_f64 {
      Some(f64),
      None,
  }
  ```
  The real names are the compiler's own.
- *On screen:* `Option<T>`; the two uses; then the two specific enums, tagged *illustration of the result*.

*Animation, slide S6-1*
- `Option<T>` sits in the middle with the two `let` lines under it. On "every place the generic code is used", a light runs down the two lines and lifts out `i32` and `f64`.
- On "writes out a version", `pixelDissolve` takes the generic card apart, and its squares settle as two cards, `Option_i32` on the left and `Option_f64` on the right (its only use).
- End state: two concrete cards, and no `T` anywhere in the frame.

**S6.2: How many copies? (pause)**
- Back to `largest`, with the `PartialOrd` bound. The program calls it three times:
  ```rust
  println!("{}", largest(&[34, 50, 25, 100, 65]));
  println!("{}", largest(&[102, 34, 6000, 89, 54, 2, 43, 8]));
  println!("{}", largest(&['y', 'm', 'a', 'q']));
  ```
- **Pause:** how many versions of `largest` does the compiler write?
- *Pause, 4 s.* Answer: two. One for `i32`, and one for `char`. The first two calls share one, because it's written once for each type, not once for each call. Look inside the compiled program, and there are exactly two.
- *On screen:* the three calls, *for example*; the question; then `2 compiled copies`, counted in the compiled program and labelled *debug build*.

*Animation, slide S6-2*
- The cellar book lies open with empty lines, the three calls above it. During the countdown only the question, the calls, the closed pen and the ring show.
- After the ring, on "one for `i32`", the first call writes a line, `largest, i32`. On "share one", the second call finds that line already there and adds only a tick beside it. On "one for `char`", the third writes a second line.
- On "exactly two", the count `2` is written at the foot of the page. End state: two lines, three ticks.

**S6.3: No slower**
- When the program runs, there's no generic code left in it, and nothing to look up or decide. It runs as if you'd written each version by hand.
- *On screen:* two labels, "generic" and "written by hand".

*Animation, slide S6-3*
- Two bottles on the bottling line, *illustration*, labelled "written by hand" and "generic". On "when the program runs", both fill at once from the same pipe.
- On "by hand", the two levels reach the mark in the same frame, and a thin line joins them, perfectly flat. End state: two full bottles, one level.

## S7. Close (~0.5 min)

**S7.1: Write it once**
- Two functions with one body are duplicated code. Declare a type parameter, use it, and say what it must be able to do. Structs, enums and methods work the same way. Then the compiler writes a version for each type, so you don't have to, and it costs you nothing when the program runs.
- End line: **"Write it once with a `T`. The compiler fills in the type."**
- *On screen:* `fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T`; the end line.

*Animation, slide S7-1*
- Callbacks, in order, one at a time. On "duplicated code", the two vine rows from S0-1 stand side by side, pale and dark. On "declare a type parameter", they become one row with the S2-2 rosebush at its head; on "what it must be able to do", the S2-4 net settles over it.
- On "a version for each type", the single row bears both pale grapes and dark. The end line fades in beneath, and the tendril from S0-2 curls once around its first letter. End state: one vine, two colours, the line.

---

# PART 2 · *Can It Do That?* (~12 min)

## S0. Cold open (~0.7 min) *[pp. 168–170]*

**S0.1: One line each**
- You're writing a program that gathers news. Some of it is articles, with a headline, an author and a place. Some of it is short posts, with a username. They have different fields and different sizes. But from every one of them you want the same thing: a one-line summary. How do you say that in code, once?
- *On screen:* an article and a post, as two small cards with their field names.

*Animation, slide S0-1*
- A broadsheet article and a small phone-sized post land on a desk, the newsroom's first appearance. Their fields sit on them: `headline`, `author`, `location`; `username`, `content`.
- On "the same thing", one empty late-news box, the single-line box kept open on a front page, appears between them, and a thin line runs from each card to it. End state: two unlike cards, one empty line.

**S0.2: Title**
- Title "Can It Do That?"; subtitle "traits: naming behaviour, asking for it, and checking it before the program runs".
- *On screen:* the title card.

*Animation, slide S0-2*
- A rotary press cylinder rolls once across the frame, left to right, and leaves the title printed behind it. It rolls out of frame.
- The subtitle types in under the title. Nothing else moves.

## S1. Defining a trait (~1.2 min) *[pp. 169–170]*

**S1.1: What a type can do**
- What a type can do is the set of methods you can call on it. If you can call the same methods on several types, they share that behaviour. A trait gives the shared behaviour a name: it groups the method signatures that some purpose needs. If you know interfaces from another language, traits are similar, with some differences.
- *On screen:* "behaviour = the methods you can call"; "trait = a named set of them".

*Animation, slide S1-1*
- A press conference: an article, a post and a plain number `42` sit behind a table, *illustration*. On "you can call the same methods", a question card is held up, `summarize?`. The article and the post each raise a hand; the number doesn't.
- On "gives the shared behaviour a name", the two raised hands are joined by one bracket, labelled `Summary`. End state: the bracket over two of the three.

**S1.2: `Summary`**
- We'll put it in a library crate called `aggregator`.
  ```rust
  pub trait Summary {
      fn summarize(&self) -> String;
  }
  ```
  `trait`, then a name, then the method signatures. Where the body would go there's only a semicolon: each type supplies its own. The compiler will make sure that any type with this trait has a `summarize` with exactly this signature. `pub` lets other crates use the trait. A trait can have several methods, one signature to a line.
- *On screen:* the code card.

*Animation, slide S1-2*
- The newsroom's assignment board: the trait's name is its heading, and the signature is one assignment, written on the first row.
- On "only a semicolon", the `;` lights at the end of the row, and the "filed by" column beside it stays empty. On "exactly this signature", the row's outline goes solid. On "several methods", two more rows, `fn …;`, appear faintly beneath, *illustration*.
- End state: one assignment, nobody's name against it.

## S2. Implementing it (~2.8 min) *[pp. 170–171]*

**S2.1: `impl … for …`**
- Now each type supplies its own body.
  ```rust
  impl Summary for NewsArticle {
      fn summarize(&self) -> String {
          format!("{}, by {} ({})", self.headline, self.author, self.location)
      }
  }
  ```
  It's like an ordinary `impl`, with the trait's name and `for` added. An article's summary is headline, author, place. A post's is the username, then the whole text, which is short already:
  ```rust
  impl Summary for SocialPost {
      fn summarize(&self) -> String {
          format!("{}: {}", self.username, self.content)
      }
  }
  ```
- *On screen:* the two `impl`s; the two structs' fields, small.

*Animation, slide S2-1*
- The first `impl` line sets itself as a newspaper byline: **Summary**, and under it, smaller, *for NewsArticle*. On "the trait's name and `for`", those words light in it.
- On "headline, author, place", the three fields lift off the article and land in the three `{}` of the format string, in that order.
- On "a post's", a second byline, **Summary** *for SocialPost*, sets below, and two fields land in its two slots. End state: two bylines, two filled format strings.

**S2.2: Leave it out, and it won't build**
- Write the `impl` but forget the method, and the crate doesn't compile: "not all trait items implemented, missing: `summarize`". A type can't claim a trait and leave part of it out.
- *On screen:* `impl Summary for SocialPost {}`; the E0046 card, *for example*.

*Animation, slide S2-2*
- The flatplan of tomorrow's paper, every page a small rectangle, with one page marked `SocialPost`. On "forget the method", that page shows a box marked `summarize` with nothing in it.
- On "doesn't compile", the whole plan goes red at the edges and stops, and the E0046 card types in with its `^^^` under the `impl` line. End state: one empty box, the message.

**S2.3: Bring the trait with you**
- Another crate uses the library. It brings in `SocialPost`, makes a post, and calls `summarize`. And the method can't be found, even though it's there. To call a trait's methods, you need the trait in scope as well as the type. The compiler even tells you which `use` to add.
  ```rust
  use aggregator::{SocialPost, Summary};
  ```
  Now it's called like any other method, and it prints "1 new post", the username and the text.
- *On screen:* the `use` line, first without `Summary`, then with it; `post.summarize()`; the output; the E0599 help: "items from traits can only be used if the trait is in scope".

*Animation, slide S2-3*
- A weather presenter stands before a plain green wall, *illustration*; the presenter is the `SocialPost`. The `use` line has only `SocialPost` in it. On "can't be found", the E0599 help types in.
- On "you need the trait in scope", `Summary` is added to the `use` line, and `colorKey` takes out the green: the `impl Summary for SocialPost` card was behind the presenter the whole time (its only use).
- On "prints", the terminal card shows `1 new post: horse_ebooks: unfortunately, as you probably already know, people`. End state: presenter, method, output.

**S2.4: One is refused (pause)**
- Other crates can implement `Summary` for types of their own. But there's a limit on who may implement what.
- **Pause:** inside `aggregator`, you write three implementations: `Display` for `SocialPost`. `Summary` for `Vec<T>`. `Display` for `Vec<T>`. One won't compile. Which?
- *Pause, 4 s.* Answer: the third. You can implement a trait for a type only if the trait, or the type, or both, belong to your own crate. `SocialPost` is yours. `Summary` is yours. But `Display` and `Vec` both come from the standard library.
- *On screen:* three `impl` lines; the question; then E0117, "only traits defined in the current crate can be implemented for types defined outside of the crate".

*Animation, slide S2-4*
- The three `impl` lines are set as news items. During the countdown only the question, the lines and the ring show.
- After the ring, a dateline types in over each trait and each type, saying where it's from: **AGGREGATOR —** or **STD —**. On "`SocialPost` is yours", line one shows one AGGREGATOR; on "`Summary` is yours", line two shows one.
- On "both come from the standard library", line three shows STD twice, goes red, and the message types in under it. End state: three items, the last with no local dateline.

**S2.5: Why the rule exists**
- This is called the orphan rule: the implementation's parent isn't there. It's part of a property called coherence. Without it, two crates could each implement `Display` for `Vec<T>`, in different ways, and your program might use both crates. Then Rust wouldn't know which one to use. With the rule, other people's code can't break yours, and yours can't break theirs.
- *On screen:* "orphan rule: the trait or the type must be yours"; "coherence: never two to choose between".

*Animation, slide S2-5*
- Two rival editions, from crate A and crate B, slide in from left and right, each with its own `impl Display for Vec<T>`, printing the same vector in two different ways: `1, 2, 3` and `[1 2 3]`, *illustration*.
- On "wouldn't know which", they're laid exactly over each other and `chromaticAberration` pulls the two texts apart in colour, unreadable (its only use).
- On "with the rule", both editions slide back out and one clean line is left. End state: one line of type.

## S3. Default implementations (~1.6 min) *[pp. 171–173]*

**S3.1: A body in the trait**
- A trait can supply a body itself.
  ```rust
  pub trait Summary {
      fn summarize(&self) -> String {
          String::from("(Read more...)")
      }
  }
  ```
  That's the default. A type that's happy with it writes an empty block, `impl Summary for NewsArticle {}`, and its summary is "Read more". `SocialPost` already has its own version, and it needs no change at all: overriding a default is written exactly like implementing a method that has none.
- *On screen:* the trait; the empty `impl`; `New article available! (Read more...)`.

*Animation, slide S3-1*
- Two pages stand side by side, the article and the post. On "the default", the summary line on both prints as `halftone`, coarse dots reading `(Read more...)`: the stand-in (its only use).
- On "an empty block", the article's `impl … {}` closes over nothing, and its dots stay. The terminal prints the line.
- On "its own version", the post's line prints over the dots in solid ink: `horse_ebooks: …`. End state: one line in dots, one in solid ink.

**S3.2: Only the author (pause)**
- A default can call other methods in the same trait, even ones with no default.
  ```rust
  pub trait Summary {
      fn summarize_author(&self) -> String;

      fn summarize(&self) -> String {
          format!("(Read more from {}...)", self.summarize_author())
      }
  }
  ```
  `SocialPost` implements one method, `summarize_author`, which returns an "at" sign and the username.
- **Pause:** it doesn't implement `summarize`. What does `post.summarize()` give?
- *Pause, 4 s.* Answer: "Read more from at horse ebooks". The default runs, and asks your method for the author. The trait gives you a lot, and you write one small part.
- *On screen:* the trait; the one-method `impl`; the question; then `1 new post: (Read more from @horse_ebooks...)`.

*Animation, slide S3-2*
- The default's line is set with a gap, `(Read more from ____...)`. During the countdown only the question, the code, the gap and the ring show.
- After the ring, on "asks your method", a telegram goes from the trait to `SocialPost`: AUTHOR? On "for the author", the reply comes back, `@horse_ebooks`, and fills the gap. The terminal prints the line.
- End state: the filled line, the two telegrams crossed beside it.

**S3.3: No way back to the default**
- One thing you can't do: from inside an override, call the default you've replaced. There's no syntax for it. Call `self.summarize()` in there, and you've called yourself. Rust even warns you: "function cannot return without recursing".
- *On screen:* the override, *for example*; the warning line.

*Animation, slide S3-3*
- The override is a newspaper story that ends, as they do, with a jump line: *continued on page 3*. On "call the default", the reader follows it and `pageTurn` turns the page (its only use).
- On "called yourself", page 3 is the same story, with the same last line: *continued on page 3*. The gold warning types in under it.
- End state: the story, its jump line, the warning.

## S4. Asking for a trait (~2.5 min) *[pp. 173–174]*

**S4.1: Anything that can be summarized**
- Now the useful part. A function can ask for a trait instead of a type.
  ```rust
  pub fn notify(item: &impl Summary) {
      println!("Breaking news! {}", item.summarize());
  }
  ```
  `item` can be any type that implements `Summary`. Inside, you can call the methods that trait has. An article works, and so does a post. A `String` doesn't: it doesn't implement `Summary`, so the call won't compile.
- *On screen:* the function; `Breaking news! horse_ebooks: …`; the E0277 line, `` the trait bound `String: Summary` is not satisfied ``.

*Animation, slide S4-1*
- `notify`'s door has one reader beside it, marked `Summary`. An article and a post each walk up with a press pass that says `Summary`; on "an article works" and "so does a post", each pass reads green and the terminal prints their line.
- On "a `String` doesn't", the `String` pats its pockets, and the E0277 line types in beside the door. End state: two inside, one outside, no guard anywhere.

**S4.2: The longer form**
- `impl Summary` in a parameter is short for this:
  ```rust
  pub fn notify<T: Summary>(item: &T) {
      println!("Breaking news! {}", item.summarize());
  }
  ```
  `T` is a type the caller fills in. The colon and the trait after it are the trait bound: whatever `T` turns out to be, it must implement `Summary`. The two forms mean the same. The short one is easier to read. The long one can say more.
- *On screen:* the two signatures, one above the other.

*Animation, slide S4-2*
- The short form is set as a headline, clipped and large: `item: &impl Summary`. On "short for this", it unfolds into the full sentence beneath, as a headline does into its story: "for some type `T` that implements `Summary`, `item` is a `&T`".
- On "the trait bound", `T: Summary` is ringed in teal. On "mean the same", the two lines pulse together once. End state: headline and sentence, one meaning.

**S4.3: One of each (pause)**
- What it can say is this. Two parameters, each `&impl Summary`, can be two different types, as long as both implement it. With one `T`,
  ```rust
  pub fn notify<T: Summary>(item1: &T, item2: &T) {
  ```
  both use the same `T`.
- **Pause:** you pass an article and a post. Both implement `Summary`. Does it compile?
- *Pause, 4 s.* Answer: no. The article makes `T` a `NewsArticle`, so the second argument has to be one too. "Expected a reference to a NewsArticle, found a reference to a SocialPost." Use this form when you want to force the two to match, and `impl Summary` twice when you don't.
- *On screen:* the two signatures; the question; then the E0308 lines.

*Animation, slide S4-3*
- The centre spread of a paper, lying open: the left page is `item1`, the right `item2`, and both are one sheet of paper, labelled `T` across the fold. During the countdown only the question, the spread, the signature and the ring show.
- After the ring, on "makes `T` a `NewsArticle`", the left page prints as an article, and, being one sheet, the right page's label becomes `NewsArticle` too. On "found a reference to a SocialPost", a post is held against the right page and the red line types in.
- On "when you don't", the sheet parts along the fold into two loose pages, an article and a post. End state: two separate sheets.

**S4.4: Both, please**
- Ask for more than one trait with a plus.
  ```rust
  pub fn notify(item: &(impl Summary + Display)) {
  ```
  or, in the long form, `<T: Summary + Display>`. Now the body can call `summarize`, and can also print `item` with a pair of braces, because that's what `Display` is for.
- *On screen:* the two signatures; one line of body, `println!("{item}: {}", item.summarize())`, *for example*.

*Animation, slide S4-4*
- A wirephoto: half words, half picture. On "with a plus", the `+` joins two feeds, `Summary` carrying the words and `Display` the picture, *illustration*.
- On "call `summarize`", the words half fills; on "print `item`", the picture half fills with `{item}`. Until both have arrived the frame's border stays dashed. End state: one complete item, the `+` at its join.

**S4.5: `where`**
- Several parameters with several bounds crowd the signature:
  ```rust
  fn some_function<T: Display + Clone, U: Clone + Debug>(t: &T, u: &U) -> i32 {
  ```
  The bounds can move below it, into a `where` clause.
  ```rust
  fn some_function<T, U>(t: &T, u: &U) -> i32
  where
      T: Display + Clone,
      U: Clone + Debug,
  {
  ```
  Same meaning. But the name, the parameters and the return type are together again, where you can read them.
- *On screen:* the first signature, then the second.

*Animation, slide S4-5*
- The long signature runs across the page as one overfull headline. On "move below it", the bounds drop out of the angle brackets and settle beneath as a standfirst, the paragraph of detail under a headline.
- The headline closes up: `some_function<T, U>(t: &T, u: &U) -> i32`. On "together again", the name, the parameters and the return type light in turn, all on one line. End state: headline above, standfirst below.

## S5. Returning a trait (~1.1 min) *[pp. 174–175]*

**S5.1: Something that can be summarized**
- `impl Trait` works for the return type too.
  ```rust
  fn returns_summarizable() -> impl Summary {
  ```
  The body returns a `SocialPost`. The signature says only: something that implements `Summary`. The caller can call `summarize`, and nothing that belongs only to a `SocialPost`. Ask it for `username`, and there's no such field. It's handy when the real type is long to write, or when you'd rather not promise it.
- *On screen:* the function; the output of `summarize`; the E0609 line, `` no field `username` on type `impl Summary` ``, *for example*.

*Animation, slide S5-1*
- An anonymous source gives an interview from behind a screen. Only a `dropShadow` falls on the front of it, with no features, and a caption: `impl Summary` (its only use).
- On "call `summarize`", the shadow answers with its line, `horse_ebooks: …`. On "ask it for `username`", a question card goes up and nothing answers; the E0609 line types in.
- End state: a shadow, one answer, one unanswered question.

**S5.2: One type behind it**
- There's one limit. Behind `impl Summary` there must be one single type. A function that returns an article in one branch and a post in the other doesn't compile, though both implement the trait: "`if` and `else` have incompatible types". The caller needn't know which type it is. The compiler has to.
- *On screen:* the shape of the function, `if switch { NewsArticle { … } } else { SocialPost { … } }`; the E0308 line, *output trimmed*.

*Animation, slide S5-2*
- A column signed `impl Summary`, written by a ghostwriter whose name only the editor, the compiler, keeps in a drawer. On "one single type", the drawer's card reads `SocialPost`.
- On "an article in one branch and a post in the other", two writers reach for the same signature, and the card in the drawer can't hold two names. The E0308 line types in across it.
- On "the compiler has to", the drawer lights. End state: one signature, two writers, the message.

## S6. Methods that depend on the type (~1.6 min) *[pp. 175–176]*

**S6.1: A method only for some types**
- A bound on an `impl` block decides which types get its methods.
  ```rust
  impl<T> Pair<T> {
      fn new(x: T, y: T) -> Self {
          Self { x, y }
      }
  }

  impl<T: Display + PartialOrd> Pair<T> {
      fn cmp_display(&self) {
          if self.x >= self.y {
              println!("The largest member is x = {}", self.x);
          } else {
              println!("The largest member is y = {}", self.y);
          }
      }
  }
  ```
  Every `Pair` has `new`. `Self` there is just the type of the block, `Pair<T>`. But only a pair whose type can be compared and printed has `cmp_display`. For three and eight: the largest member is y, 8. For a pair of photos, which can do neither, the method isn't there.
- *On screen:* the two `impl` blocks; the output; the E0599 line with `Photo`, *for example*.

*Animation, slide S6-1*
- Two newspapers on a counter, `Pair<i32>` and `Pair<Photo>`. On "every `Pair` has `new`", a front page marked `new` is on both.
- On "compared and printed", a weekend supplement marked `cmp_display` slides into the fold of `Pair<i32>`. The terminal prints `The largest member is y = 8`. On "which can do neither", the supplement reaches `Pair<Photo>` and stops outside it, and the E0599 line types in.
- End state: one paper with its supplement, one without.

**S6.2: One implementation for everyone**
- You can also implement a trait for every type that has another trait. The standard library does it all the time. Roughly:
  ```rust
  impl<T: Display> ToString for T {
      // ...
  }
  ```
  Any type with `Display` gets `to_string`, without writing it. That's a blanket implementation. It's why `3.to_string()` gives you the text "3". In the documentation, look for a trait's blanket implementations under "Implementors".
- *On screen:* the `impl`, tagged *simplified*; `let s = 3.to_string();`, `"3"`.

*Animation, slide S6-2*
- A ring of types around the `impl` line: `i32`, `char`, `bool`, `String`, `SocialPost`, and `Photo`. Each with `Display` carries a small mark.
- On "every type that has another trait", `radialWipe` sweeps once round the ring from the line at its centre (its only use): each marked type lights and gains `.to_string()`. It passes `Photo` and leaves it dark.
- On "gives you the text", the terminal shows `"3"`. End state: a lit ring with one dark place.

**S6.3: Before it runs**
- In some languages, you find out that a value can't do something when you call the method, while the program runs. Rust finds out when you compile. You have to fix it before the program can run at all. And since it's already been checked, there's nothing to check again at run time, so you get the flexibility without paying for it.
- *On screen:* two timelines, "checked while running" and "checked while compiling".

*Animation, slide S6-3*
- Two newspapers, *illustration*. On "while the program runs", the first is out on the street, and the next day's carries a corrections column: *we regret that* `x.summarize()` *…*.
- On "when you compile", the second is still a proof on the sub-editor's desk; the same mistake is marked there in red, put right, and the presses start.
- On "nothing to check again", the second paper's corrections column is empty. End state: one correction, one blank column.

## S7. Close (~0.4 min)

**S7.1: A promise, checked**
- A trait names something a type can do. Types implement it, or keep its defaults. Functions ask for it, and don't care who answers. And the compiler checks every promise before your program runs.
- End line: **"Don't ask what it is. Ask what it can do."**
- *On screen:* `pub fn notify(item: &impl Summary)`; the end line.

*Animation, slide S7-1*
- Callbacks, in order, one at a time. On "something a type can do", the S1-1 question card goes up, `summarize?`, and two hands with it. On "keep its defaults", one answers in the S3-1 halftone dots, the other in solid ink.
- On "don't care who answers", both lines land in the S0-1 late-news box, one after the other. On "before your program runs", the S0-2 cylinder rolls across and prints the end line behind it. End state: the end line alone.

---

# PART 3 · *Long Enough to Borrow* (~14 min)

## S0. Cold open (~0.5 min) *[p. 176]*

**S0.1: Pointing at something that's gone**
- A reference doesn't hold a value. It says where to find one. That's fine, as long as the value is still there when you go and look. If it's gone, you're reading something else. Rust won't let that happen, and sometimes it needs your help to be sure.
- *On screen:* a reference, `&x`, and a value, joined by an arrow.

*Animation, slide S0-1*
- A corridor in a radio station, this part's first appearance. A note on the office door reads *guest is in Studio 2*, with an arrow: the reference. On "as long as the value is still there", the Studio 2 door is open and the guest's chair is taken.
- On "if it's gone", the studio light goes out and the guest has left; the note still points there. On "won't let that happen", the note itself fades. End state: an empty studio, no note.

**S0.2: Title**
- Title "Long Enough to Borrow"; subtitle "lifetimes: what `'a` says, and what it doesn't".
- *On screen:* the title card.

*Animation, slide S0-2*
- An on-air sign hangs dark over the frame. It warms up to red, and by its light the title appears. The sign holds steady.
- The subtitle types in under the title. Nothing else moves.

## S1. References that outlive their data (~2.1 min) *[pp. 176–178]*

**S1.1: Every reference has a lifetime**
- Every reference in Rust has a lifetime: the stretch of the program where it's valid. Most of the time you never write it. Rust works it out, the way it works out most types. You write a type when there's more than one it could be. You write a lifetime when references could be related in more than one way.
- Most languages have nothing like this, so it's normal if it looks strange.
- *On screen:* "lifetime = where a reference is valid"; "usually worked out for you".

*Animation, slide S1-1*
- A small code card with a reception meter running beside it, like a portable radio carried down the lines. On "the stretch of the program", the meter rises where a reference is created, stays full, and falls where its data ends; the lines beside it are tinted orange for as long as it reads full.
- On "never write it", a faint `'a` beside the tinted stretch fades away and the meter carries on unchanged. End state: the tinted stretch, no label.

**S1.2: A dangling reference**
- The main job of lifetimes is to stop dangling references: ones that point at data that's gone.
  ```rust
  fn main() {
      let r;

      {
          let x = 5;
          r = &x;
      }

      println!("r: {r}");
  }
  ```
  `x` lives in the inner braces. When they close, `x` is gone, and `r` still refers to it. If this ran, `r` would be reading memory that had been given back. It doesn't run. "`x` does not live long enough", and the message shows you where: borrowed here, dropped here, still used here.
- *On screen:* the code card; the E0597 card.

*Animation, slide S1-2*
- Beside the code, a cell holds `5`, tuned in clearly to `r`. On "when they close", the closing brace lights and the cell's contents turn to `noise`, the sound of a station that isn't there, drawn (its only use).
- On "`r` still refers to it", `r`'s line stays joined to the noise. Then the compiler card types in; on "borrowed here", "dropped here" and "still used here", its three labels light, lines 6, 7 and 9.
- End state: the noise beside the three lit labels.

**S1.3: Is `r` a null?**
- You may have noticed `let r;`, with no value. Isn't that a null? No. The name exists, but until it has a value, you can't use it. Try, and the compiler stops you: "used binding `r` isn't initialized". Rust has no null to find out about later.
- *On screen:* `let r;`; the E0381 line, *for example*.

*Animation, slide S1-3*
- A page from the programme listings, with one slot printed *to be announced*, labelled `r`. On "you can't use it", a listener tries to tune to the slot and it stays greyed; the E0381 line types in.
- On "until it has a value", a programme name is printed in the slot and it goes live. End state: the filled slot, with the message faded.

**S1.4: Comparing the two**
- The part of the compiler that does this is the borrow checker. It compares scopes. Call the lifetime of `r` tick a, and the lifetime of `x` tick b. Tick b, the data, is shorter than tick a, the reference. So: rejected.
- Put `x` outside, and it turns round. Now the data lasts longer than the reference, and `r` is always valid. It prints `r: 5`.
  ```rust
  fn main() {
      let x = 5;

      let r = &x;

      println!("r: {r}");
  }
  ```
- *On screen:* the first program with `'a` and `'b` drawn beside it; then the second; `r: 5`.

*Animation, slide S1-4*
- The programme schedule, drawn as two printed strips down the side of the code: an orange strip, `'a`, from `let r;` to the last brace, and a slate one, `'b`, only inside the inner braces.
- On "shorter than tick a", the part of `'a` past the end of `'b` is hatched red: a programme with nothing to broadcast. On "put `x` outside", the code rearranges and the strips redraw: `'b` now runs the whole way and `'a` sits inside it. The hatching is gone.
- The terminal prints `r: 5`. End state: the second program, short strip inside long.

## S2. A function that returns a borrow (~1.1 min) *[pp. 178–179]*

**S2.1: The longer of two**
- Now a function that takes two pieces of text and returns the longer. It takes string slices, so it only borrows them. And it returns one.
  ```rust
  fn longest(x: &str, y: &str) -> &str {
      if x.len() > y.len() { x } else { y }
  }
  ```
  It looks fine, but it doesn't compile. "Missing lifetime specifier." The help says it plainly: this function's return type contains a borrowed value, but the signature doesn't say whether it's borrowed from `x` or `y`.
- *On screen:* the code; the E0106 card, up to its `= help` line.

*Animation, slide S2-1*
- A phone-in programme: two callers on hold, `x` and `y`, each with a bar for how long they have to talk. On "returns the longer", the longer one's line lights to go through.
- On "doesn't compile", the E0106 card types in, and its `^` sits under a return slot with no name on it. On "from `x` or `y`", both callers' lights blink, one then the other. End state: two callers, an unlabelled slot.

**S2.2: Nobody can tell**
- Can you tell which it is? Neither can we. The `if` returns `x`, and the `else` returns `y`, and which one runs depends on the call. We also don't know how long the arguments will live. So we can't compare scopes, as we did before. Neither can the borrow checker. It needs to be told how the return value is related to the two parameters.
- *On screen:* the two branches; an arrow from the return type back towards the parameters.

*Animation, slide S2-2*
- An arrow runs back from `-> &str` towards the two parameters, sharp where it starts. On "neither can we", `linearProgressiveBlur` softens it more and more along its length, so that where it ends, between `x` and `y`, nobody can say which it meets (its only use).
- On "needs to be told", the blurred end pulses once and waits. End state: an arrow with no visible end.

## S3. Lifetime annotations (~1.7 min) *[pp. 179–180]*

**S3.1: A description, not a change**
- That's what an annotation is for. It looks like this: an apostrophe and a short, lowercase name. Almost everyone starts with tick a. It goes after the ampersand.
  ```rust
  &i32        // a reference
  &'a i32     // a reference with an explicit lifetime
  &'a mut i32 // a mutable reference with an explicit lifetime
  ```
  An annotation doesn't make anything live longer, or less long. It describes how the lifetimes of several references are related. So one on its own says very little.
- *On screen:* the three lines.

*Animation, slide S3-1*
- A record and its sleeve. On "after the ampersand", the three types print on the sleeve, and `'a` is written in by hand after each `&` in orange.
- On "doesn't make anything live longer", the record slides out of the sleeve beside its running time, and the time is the same before and after the writing. On "one on its own", a lone sleeve with `'a` on it stands by itself; a second sleeve with the same `'a` slides in beside it, and a thin line joins the two marks.
- End state: two sleeves, one shared mark.

**S3.2: The same `'a` on all three**
- Here's the function again.
  ```rust
  fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
      if x.len() > y.len() { x } else { y }
  }
  ```
  Declare tick a in the angle brackets, just as you would a type parameter. Then use it on both parameters, and on the return. It says: there's some stretch, tick a. Both arguments are valid for at least that long. And so is what comes back. It compiles, and prints: the longest string is abcd.
- *On screen:* the code; the output.

*Animation, slide S3-2*
- One frequency scale, the printed band of an old wireless set, lies under the signature. On "declare tick a", a mark `'a` is set on it. On "both parameters", `x` and `y` tune to the mark and their `&'a`s light; on "on the return", the return type does too.
- On "some stretch", the mark widens into a short orange band. The terminal prints `The longest string is abcd`. End state: three lights on one mark.

**S3.3: It's in the contract**
- Notice where the annotations are: in the signature, and nowhere in the body. The signature is the function's contract. The function has to keep it, and so does everyone who calls. The compiler checks each side on its own, against the contract, so when something's wrong it can point at the place that broke it, and not at something many lines away.
- `longest` doesn't need to know how long its arguments live. Only that some stretch fits.
- *On screen:* the signature in the middle; "body" on one side, "caller" on the other.

*Animation, slide S3-3*
- The studio glass between a studio and its control room. The signature is written on the glass, readable from both sides. The body is in the studio; a caller is in the control room.
- On "keep it", the studio side checks the body against the glass and shows a green light; on "everyone who calls", the control-room side checks its call against the same words. On "the place that broke it", one call fails and only its side turns red, with the arrow right at it.
- End state: the glass with its signature, one red mark on one side.

## S4. The shorter of the two (~1.5 min) *[pp. 180–181]*

**S4.1: Where both are valid**
- When you call `longest`, what is tick a? It's the part where both arguments are valid: the smaller of the two lifetimes. So the result is good for that long.
  ```rust
  let string1 = String::from("long string is long");

  {
      let string2 = String::from("xyz");
      let result = longest(string1.as_str(), string2.as_str());
      println!("The longest string is {result}");
  }
  ```
  `string1` lives to the outer brace, `string2` to the inner one, and `result` is used inside it. That's fine, and it compiles.
- *On screen:* the code; the output, `The longest string is long string is long`.

*Animation, slide S4-1*
- Two stations share a joint broadcast. Two bands run down beside the code, one per string, at low light: `string1` the full length, `string2` only through the inner braces.
- On "where both arguments are valid", `exposure` brightens the stretch where the bands overlap, and only that (its only use). A label sets on it: `'a`. On "used inside it", `result`'s line falls within the bright stretch and the terminal prints.
- End state: the bright overlap with `result` in it.

**S4.2: One line lower (pause)**
- Now declare `result` outside, and move the `println!` below the inner scope.
  ```rust
  let string1 = String::from("long string is long");
  let result;
  {
      let string2 = String::from("xyz");
      result = longest(string1.as_str(), string2.as_str());
  }
  println!("The longest string is {result}");
  ```
- **Pause:** `string1` is the longer one, and it's still alive. Does this compile?
- *Pause, 4 s.* Answer: no. "`string2` does not live long enough." The result is good only where both are, and `string2` ended at the brace.
- *On screen:* the code; the question; then the E0597 card.

*Animation, slide S4-2*
- The `println!` line slides down, out of the inner braces. During the countdown only the question, the code and the ring show.
- After the ring, on "ended at the brace", `string2`'s panel goes off the air: `tvSignalOff` blends it into colour bars, and it stays there (its only use). Below it, `result`'s line reaches up for both strings and finds one.
- The compiler card types in: `string2` borrowed on line 6, dropped on line 7, still used on line 8. End state: colour bars, one live string, the message.

**S4.3: You can see it. The compiler can't.**
- But look: `string1` is longer, so `result` must refer to `string1`, and that's still there. A person can see this code is safe. The compiler doesn't look at which string is longer. It looks at the signature, and the signature says the result is valid only as long as both are. So it's refused, as something that might be wrong.
- *On screen:* the program; then only the signature.

*Animation, slide S4-3*
- The whole program is in view, and on "a person can see", the two string lengths, 19 and 3, light beside their lines.
- On "doesn't look at which string is longer", `vignette` darkens everything except the signature of `longest` in the middle: what the check goes by (its only use). The lengths go dark with the rest.
- On "only as long as both are", the three `'a`s light. End state: a bright signature in a dark program.

## S5. What's related to what (~1.3 min) *[pp. 181–182]*

**S5.1: Always the first (pause)**
- The annotations depend on what the function does. Suppose it always returns its first argument.
  ```rust
  fn longest<'a>(x: &'a str, y: &str) -> &'a str {
      x
  }
  ```
  What comes back has nothing to do with `y`, so `y` needs no annotation.
- **Pause:** the same `main` as before, with its `println!` after `string2` is gone. Does it compile now?
- *Pause, 4 s.* Answer: yes. The result depends on `string1` only, and `string1` is still there. The calling code is the same. The contract is different.
- *On screen:* the function; the question; then the output, `The longest string is long string is long`.

*Animation, slide S5-1*
- A desk with two sources, `x` and `y`, and one output. On "always returns its first argument", `x` is sent to the output. On "nothing to do with `y`", `y` goes only to the headphones lying on the desk: heard, and not broadcast.
- During the countdown only the question, the function and the ring show.
- After the ring, `string2`'s light goes out, the headphones fall silent, and on "still there", the output plays on. The terminal prints the line. End state: one live source, the output lit.

**S5.2: Made in here**
- If the returned reference doesn't come from a parameter, then it usually points at something made inside the function. And that's gone as soon as the function ends.
  ```rust
  fn longest<'a>(x: &str, y: &str) -> &'a str {
      let result = String::from("really long string");
      result.as_str()
  }
  ```
  "Cannot return value referencing local variable `result`." No annotation can fix this, because annotations don't change how long anything lives. The fix is to return the `String` itself, and let the caller own it.
- *On screen:* the code; the E0515 card, *output trimmed*; then `-> String`, `result`, *for example*.

*Animation, slide S5-2*
- An outside broadcast van is parked at an event, with `result` recorded aboard. The function returns a slip with the van's parking place on it. On "as soon as the function ends", the van packs up and drives off; the slip points at an empty space, and the E0515 card types in.
- On "no annotation can fix this", `'a` is written on the slip and nothing changes. On "return the `String` itself", the recording is handed over at the van's door instead, before it leaves.
- End state: the recording in the caller's hands, the van gone.

## S6. Structs that hold references (~0.7 min) *[pp. 182–183]*

**S6.1: An excerpt**
- A struct can hold a reference too. Then every reference in it needs a lifetime.
  ```rust
  struct ImportantExcerpt<'a> {
      part: &'a str,
  }
  ```
  Declare it after the name, use it on the field. It means: an `ImportantExcerpt` can't outlive the text that its `part` refers to. Here the text is a novel, "Call me Ishmael. Some years ago...", and `part` is its first sentence. The novel lasts longer than the excerpt, so all is well. Drop the novel first, and it's "`novel` does not live long enough".
- *On screen:* the struct; the three lines of `main` that build it; the E0597 line, *for example*.

*Animation, slide S6-1*
- `novel` runs across the frame as one long recording. On "its first sentence", an in marker and an out marker close around `Call me Ishmael`, and the struct's card attaches to the pair: it holds the two markers, not a copy.
- On "lasts longer than the excerpt", the card is put away while the recording still runs. On "drop the novel first", the recording is pulled out from under the markers, and they're left holding nothing; the red line types in.
- End state: two markers closed on empty space, the message.

## S7. When you don't have to write them (~2.3 min) *[pp. 183–184]*

**S7.1: Where the rules came from**
- This compiles, with a reference in and a reference out, and no annotation at all:
  ```rust
  fn first_word(s: &str) -> &str {
  ```
  Before Rust 1.0, it wouldn't have. You'd have written tick a on both. Everyone kept writing the same annotations in the same situations, so the patterns were built into the compiler. They're called the lifetime elision rules. They aren't rules for you to follow. They're cases the compiler checks for, and if your code fits one, you can leave the lifetimes out. More may be added one day.
- *On screen:* the signature, with and without lifetimes; "elision = leaving out".

*Animation, slide S7-1*
- A jingle: the three marks `<'a>`, `&'a`, `&'a` are drawn as three notes on a stave. On "kept writing the same annotations", one signature after another passes and the same three notes are written above each, *illustration*.
- On "built into the compiler", the notes move off the signatures and onto a button on the compiler's own panel. On "leave the lifetimes out", the next signature passes with nothing written, and the button lights by itself.
- End state: `fn first_word(s: &str) -> &str`, clean, the button lit.

**S7.2: Three rules**
- Lifetimes on parameters are called input lifetimes. On the return value, output lifetimes.
- Rule one: every parameter that's a reference gets its own lifetime. Rule two: if there's exactly one input lifetime, it goes to every output. Rule three: if one of the inputs is `&self` or `&mut self`, the lifetime of `self` goes to every output.
- If some output still has no lifetime after all three, the compiler doesn't guess. It stops, and asks you.
- *On screen:* the three rules, one line each.

*Animation, slide S7-2*
- A wireless set with a wave-band switch of three positions, 1, 2 and 3. On each "rule", the switch clicks round to its number and the rule's line lights on the band: one parameter, one `'a`; one in, all out; `self` ⇒ out.
- On "doesn't guess", the switch comes to the end of its travel past 3, where there's only a red lamp, *ask*. End state: the three lines lit, the lamp beyond them.

**S7.3: `first_word`, worked through**
- Be the compiler. You have `first_word`, a slice in and a slice out. Rule one: one parameter, so it gets tick a. Rule two: there's exactly one input, so the output gets tick a as well. Every reference has a lifetime. Done.
  ```rust
  fn first_word(s: &str) -> &str {
  fn first_word<'a>(s: &'a str) -> &str {
  fn first_word<'a>(s: &'a str) -> &'a str {
  ```
- *On screen:* the three stages of the signature, one under another.

*Animation, slide S7-3*
- A repeater station stands in the middle of the signature: it takes in a signal and sends the same one on. On "rule one", `'a` lights on `s` and travels to the repeater. On "rule two", with only one signal coming in, the repeater sends `'a` on to the output.
- Each stage of the signature types in on its rule. On "done", both `'a`s hold steady. End state: the third line, with the repeater between its two references.

**S7.4: `longest`, worked through**
- Now `longest`, with no annotations. Rule one: two parameters, so two lifetimes, tick a and tick b. Rule two needs exactly one input. There are two. Rule three needs a `self`. This is a function, not a method. That's all three, and the output still has none. So that's where the error came from.
  ```rust
  fn longest<'a, 'b>(x: &'a str, y: &'b str) -> &str {
  ```
- *On screen:* the signature after rule one; rules two and three struck; `missing lifetime specifier`.

*Animation, slide S7-4*
- The signature with its return slot drawn as a small screen. On "tick a and tick b", the two parameters take their colours, orange and slate. The slot stays dark.
- On "there are two" and "not a method", rules two and three each go dim. On "still has none", the slot puts up the interval signal, the card a station shows when it has no programme to send, and the E0106 line types in beneath.
- End state: two coloured inputs, the interval card, the error line.

## S8. Lifetimes in methods (~1.1 min) *[pp. 184–185]*

**S8.1: Part of the type's name**
- Methods on a struct with a lifetime look like this.
  ```rust
  impl<'a> ImportantExcerpt<'a> {
      fn level(&self) -> i32 {
          3
      }
  }
  ```
  Declare tick a after `impl`, and use it after the struct's name, because the lifetime is part of the type. `level` returns a number, not a reference. So nothing else needs writing: rule one takes care of `&self`.
- *On screen:* the code; `3`; the E0726 line for `impl ImportantExcerpt`, *for example*.

*Animation, slide S8-1*
- A car radio's display scrolls the station's name: `ImportantExcerpt<'a>`. On "part of the type", the `<'a>` is cut from the end, the display goes red, and the E0726 line types in; then it comes back and the display clears.
- On "a number, not a reference", the display shows `3`, with no orange in it. End state: the full name, and `3`.

**S8.2: Whose lifetime? (pause)**
- One more method.
  ```rust
  fn announce_and_return_part(&self, announcement: &str) -> &str {
      println!("Attention please: {announcement}");
      self.part
  }
  ```
  Two references in, one out, and nothing annotated.
- **Pause:** it compiles. Whose lifetime does the result get?
- *Pause, 4 s.* Answer: `self`'s. Rule one gives each input its own. Rule two doesn't fit, but rule three does: there's a `&self`, so its lifetime goes to the output. So you can keep the part after the announcement is over.
- *On screen:* the method; the question; then the output, `Attention please: a reading` and `Call me Ishmael`.

*Animation, slide S8-2*
- Two level bars, `self` and `announcement`, beside the method. During the countdown only the question, the method and the ring show.
- After the ring, the announcer comes on: `self`'s bar ducks under the voice, as music does, and the terminal prints `Attention please: a reading`. On "its lifetime goes to the output", the output joins to `self`'s bar.
- On "after the announcement is over", the voice's bar drops to nothing and stays there, `self`'s swells back to full, and the terminal prints `Call me Ishmael`. End state: one bar at full, one at zero.

## S9. `'static` (~0.7 min) *[p. 185]*

**S9.1: The whole program**
- One lifetime has a name of its own: tick static. It means the reference can live for the whole run of the program. Every string literal has it, because its text is stored in the program itself.
  ```rust
  let s: &'static str = "I have a static lifetime.";
  ```
  Sometimes an error message suggests `'static`. Think before you take it. Does this reference really last for the whole program, and do you want it to? Usually the real problem is a dangling reference, or lifetimes that don't match. Fix that instead.
- *On screen:* the line; the compiler's two suggestions on a function that returns a reference to its own `String`, *for example*: `` consider using the `'static` lifetime `` and `instead, you are more likely to want to return an owned value`.

*Animation, slide S9-1*
- On "the whole run of the program", `waves` draws the station's carrier, even stripes from one edge of the frame to the other, under a bar marked *start* and *end* (its only use). Shorter programmes, `'a` and `'b`, come and go above it; it doesn't change.
- On "stored in the program itself", the sentence settles on the carrier. On "think before you take it", the compiler's two suggestions type in; the first dims, and the second lights on "fix that instead".
- End state: the unbroken carrier, the second suggestion lit.

## S10. All three at once (~0.5 min) *[pp. 185–186]*

**S10.1: Type, bound and lifetime**
- Here's everything in one signature.
  ```rust
  fn longest_with_an_announcement<'a, T>(
      x: &'a str,
      y: &'a str,
      ann: T,
  ) -> &'a str
  where
      T: Display,
  {
      println!("Announcement! {ann}");
      if x.len() > y.len() { x } else { y }
  }
  ```
  A lifetime, tick a. A type parameter, `T`, which the caller fills in. And a promise about it: `T` can be printed. Lifetimes are a kind of generic, so tick a and `T` are declared in the same list. Call it with a 3, and it prints the 3, then gives back the longer string.
- *On screen:* the code; `Announcement! 3`, `The longest string is abcd`, *for example*.

*Animation, slide S10-1*
- A three-band equalizer under the signature, all bands down. On "a lifetime", the first slides up, marked `'a`, and every `'a` lights orange. On "a type parameter", the second, marked `T`, and each `T` lights teal. On "a promise about it", the third, marked `Display`, and the `where` line and `{ann}` light.
- On "the same list", `<'a, T>` glows as one. The terminal prints its two lines. End state: three bands up, the whole signature lit.

## S11. Close (~0.7 min)

**S11.1: Say how it's related**
- Every reference is valid for some stretch, and never longer than its data. Usually Rust can see that for itself. When it can't, you say which borrow the result depends on. Saying so doesn't make anything last longer. It lets the compiler check, before the program runs, that nothing points at something that's gone.
- End line: **"`'a` doesn't make it last. It says what it depends on."**
- *On screen:* `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`; the end line.

*Animation, slide S11-1*
- Callbacks, in order, one at a time. On "some stretch", the two S1-4 strips, short inside long. On "which borrow the result depends on", the arrow from S2-2, sharp now from end to end, meeting the S3-2 mark `'a`.
- On "points at something that's gone", the S0-1 corridor: the note on the door, and the guest still in the studio. The end line fades in, and the S0-2 on-air sign above it goes quietly dark. End state: the end line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **The compiler's messages haven't changed in substance.** E0369, E0308 (`wont_work`), E0597 (twice), E0106 and E0515 match the printed ones in code, text, lines and columns, except as listed in A.2 to A.4.
2. **Underlines under captured names are narrower.** For `{r}` and `{result}` in a `println!`, the print underlines the braces too (`---`, `--------`). Today the underline covers only the name: one character under `r`, six under `result`.
3. **What the print leaves out of its messages:**
   - the `string2` error is printed with no location line; today's has ` --> src/main.rs:6:44`;
   - every message today ends with `` For more information about this error, try `rustc --explain E….` `` and a "could not compile" line. Both are trimmed on screen.
4. **Warnings the print omits.** Shown faded, or trimmed with a label:
   - `p.x()`: `` field `y` is never read ``;
   - `longest` returning only `x`: `` unused variable: `y` ``;
   - the local-reference version: unused `x` and `y`, after the E0515 error;
   - the hand-written `Option_i32` and `Option_f64`: eight, two of them for the names' style, which is why the card is tagged *illustration of the result*.
5. **Claims the source states without output, all compiled:** a missing method (E0046), a missing `use` (E0599), `Display` for `Vec<T>` (E0117), an override that calls itself (a warning), `notify` with a `String` (E0277), two parameters of one `T` (E0308), either type behind `impl Summary` (E0308), integers without `distance_from_origin` (E0599), `impl` without `<T>` (E0425), an uninitialised `r` (E0381), the owned return, and `longest` after rule one (still E0106, with a different `= help` line).
6. **Added and compiled for the video** (*for example*): `Barrel`, `Photo`, the point 3.0, 4.0, the three calls counted in the binary, `Summary` for `Vec<T>` printing `3 items`, `Display` for `SocialPost`, `.username` on `impl Summary`, `first_param_outer` (S5.1's pause), `novel` dropped first, the announcement "a reading", the arguments to `longest_with_an_announcement`, and `make_text` with its `'static` suggestion.
7. **Copies of `largest`.** The count of 2 comes from `nm` on the unoptimised binary. An optimised build may inline them, so the video says "look inside the compiled program" only of that build; the label reads *debug build*.
8. **Source slips and loose wording:**
   - **Blank lines are missing from the printed listings,** so positions such as `5:17`, `6:13`, `7:38`, `9:33` and `11:5` match only once they're restored. They are restored on screen.
   - **Struct literals are set without inner spaces,** `Point {x: 5, y: 4.0}`, and the printed E0308 mixes the two styles in one line, with its `^^^` one column to the left of today's. The video uses rustfmt's `Point { x: 5, y: 4.0 }`.
   - **"News Article"** is set as two words in one place (p. 172). The type is `NewsArticle`.
   - **"The same as the smaller."** The text gives two descriptions of the returned lifetime (p. 180): "at least as long as `'a`", and "the same as the smaller of the lifetimes". The listing's caption also says that all the references "must have the same lifetime". The signature only says the first. The second is what callers can rely on, since `'a` is the overlap. The video says "for at least that long", then "the part where both are valid", and never "must be the same".
   - **A returned reference that isn't from a parameter "must refer to a value created within this function"** (p. 182). There's an exception: a string literal. `fn longest<'a>(_x: &str, _y: &str) -> &'a str { "really long string" }` compiles and runs (`literal_return`). So S5.2 says "usually".
   - **Lifetime names "always need to be declared after the `impl` keyword"** (p. 185). Today `impl ImportantExcerpt<'_>`, with nothing declared, also compiles (`impl_anon_lifetime`), and it's what E0726's help suggests. What's required is that the lifetime isn't left out. The video teaches the declared form, says the lifetime "is part of the type", and trims that help line.
   - **`'static` in error messages.** Today's compiler, on a function that returns a reference to its own `String`, says the `'static` suggestion "is uncommon" and offers an owned return instead: the source's own advice. Shown in S9.1.
9. **Laid out on fewer lines for the screen,** same tokens: `mixup`'s signature, the `NewsArticle` `format!` call, and the default `format!` in S3.2.
10. **`check/check.py`:** 60 cases, each built or run in a scratch copy. Outputs are normalised for the scratch path, build times and the `/rustc/` hash: 60/60 match. Run with `python3 check/check.py`, or `--update` to re-record.

## Appendix B: Pronunciation (ElevenLabs)
- `T`, `U`, `X1` "T", "U", "X one"; `Point<T>` "point of T"; `Point<T, U>` "point of T, U"; `Vec<T>` "vec of T"; `Result<T, E>` "result of T, E"; `impl<T>` "impl T".
- `impl` "imple" (first syllable of "implement"); `PartialOrd` "partial ord"; `i32` "I thirty-two"; `f32` "F thirty-two"; `char` "char", as in "charcoal"; `sqrt` "square root"; `powi` "pow-I".
- "Monomorphization" mon-oh-mor-fih-ZAY-shun. Say it once, slowly.
- `Summary` the trait and "summary" the word sound alike: say "the Summary trait" at first use. `summarize_author` "summarize author"; `@horse_ebooks` "at horse ebooks"; `cmp_display` "compare display"; `to_string` "to string".
- `'a` "tick a"; `'b` "tick b"; `'static` "tick static"; `&'a str` "a reference, tick a, to a str"; `&str` "ref stir"; `<'a, T>` "tick a, and T".
- "Elision" eh-LIZH-un; "Ishmael" ISH-may-el; "Iceburgh" isn't spoken.
- Error codes aren't spoken. They are read from the card.

## Appendix C: Build plan
- **Projects:** three Remotion projects, `part1/video`, `part2/video` and `part3/video`, from the Rust series kit: palette, code card, terminal card, compiler message card, countdown ring. Add the orange lifetime role to the Rust tokenizer, so that `'a` is never coloured as an unclosed character.
- **New components:**
  - Part 1: the vine row, the refractometer view, the coupled bottle carrier, rootstock and shoots, the appellation map;
  - Part 2: the byline, datelines, the one-sheet centre spread, the jump-line story, the press cylinder;
  - Part 3: the reception meter, the programme strips beside code (used in S1-4, S4-1 and S11-1), the studio glass, the band switch, the interval card.
- **Effect notes:**
  - `colorKey` takes pure blue out at once, even at similarity 0. Use green for the wall, with no green in the code card behind it, and animate the similarity.
  - `chromaticAberration` keeps the source's transparency, so put a dark backing under the two editions.
  - `tvSignalOff` blends into colour bars; it doesn't collapse to a line.
  - `waves` draws stripes; it can't ripple what's there. The carrier is meant to be stripes.
  - `linearGradient` generates a gradient. Mask it to the `p3` card.
  - `dropShadow` needs the figure itself left out, so that only the shadow shows. Check it in a still.
  - An effect wrapper fails if its element leaves the viewport. Keep the turning page and the tiles inside the frame.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.

## Appendix D: Decisions and cuts
1. **Split in three,** along the source's three ideas. Each runs 10 to 14 minutes and stands alone.
2. **Traits appear in Part 1 only as "a name for something a type can do",** enough for the `PartialOrd` fix. Generics appear in Part 2 as "a type the caller fills in", and `T: Display` in Part 3 as "a promise: `T` can be printed".
3. **Closures and iterators as the reason for returning `impl Trait`** are a forward reference. S5.1 keeps the reason without naming them: "when the real type is long to write".
4. **Returning either of two types** is shown failing, with no hint at the cure. The compiler's `Box<dyn Summary>` help is trimmed.
5. **Lifetimes are spoken as "tick a",** the usual spoken form, introduced in S1.4 with the strips on screen.
6. **Not carried over:** the source's invitation to try more experiments, its roadmaps and its pointers to later material.
7. **Cuts if long, in order:**
   - Part 1: S6.3, since the line can join S6.1; the "too many parameters" half of S3.3.
   - Part 2: S3.3, no way back to the default; the documentation sentence in S6.2.
   - Part 3: the history in S7.1, kept to one sentence; S10.1's recap sentences; S1.3, a short note.

   Part 3's three save about 1 minute and bring it to 13.

## Appendix E: Coverage of the source

| Source pages | Topic | Where |
|---|---|---|
| p. 161 | what generics, traits and lifetimes are for | 1·S0, 2·S0, 3·S0, 3·S1.1 |
| pp. 161–163 | **Removing Duplication by Extracting a Function:** one list, two lists, the function, the three steps | 1·S1 |
| p. 163 | **Generic Data Types** | 1·S2–S6 |
| pp. 163–165 | **In Function Definitions:** `largest_i32` and `largest_char`; naming `T`; `<T>`; E0369; `PartialOrd` | 1·S0.1, 1·S2 |
| pp. 165–166 | **In Struct Definitions:** `Point<T>`; E0308; `Point<T, U>`; too many parameters | 1·S3 |
| pp. 166–167 | **In Enum Definitions:** `Option<T>`; `Result<T, E>`; when to recognise it | 1·S4 |
| pp. 167–168 | **In Method Definitions:** `impl<T>`; `Point<f32>`; `mixup` | 1·S5 |
| pp. 168–169 | **Performance of Code Using Generics:** monomorphization; no run-time cost | 1·S6 |
| p. 169 | **Defining Shared Behavior with Traits** | 2·S1.1 |
| p. 169 | NOTE: traits and interfaces | 2·S1.1 |
| pp. 169–170 | **Defining a Trait:** `Summary`, `pub`, semicolon, exact signature, several methods | 2·S1 |
| pp. 170–171 | **Implementing a Trait on a Type:** `impl … for …`; using it from another crate; trait in scope; orphan rule, coherence | 2·S2 |
| pp. 171–173 | **Using Default Implementations:** default body; empty `impl`; overriding; calling other methods; no call from an override | 2·S3 |
| p. 173 | **Using Traits as Parameters:** `impl Summary` | 2·S4.1 |
| pp. 173–174 | **Trait Bound Syntax:** longer form; two parameters, same type or not | 2·S4.2, 2·S4.3 |
| p. 174 | **Multiple Trait Bounds with the `+` Syntax** | 2·S4.4 |
| p. 174 | **Clearer Trait Bounds with `where` Clauses** | 2·S4.5 |
| pp. 174–175 | **Returning Types That Implement Traits:** `returns_summarizable`; one type only | 2·S5 |
| pp. 175–176 | **Using Trait Bounds to Conditionally Implement Methods:** `Pair<T>`; `Self`; blanket implementations; compile time or run time | 2·S6 |
| p. 176 | **Validating References with Lifetimes** | 3·S1.1 |
| pp. 176–177 | **Dangling References:** E0597 | 3·S0.1, 3·S1.2 |
| p. 177 | NOTE: a variable with no value isn't a null | 3·S1.3 |
| pp. 177–178 | **The Borrow Checker:** `'a` and `'b`; the valid version | 3·S1.4 |
| pp. 178–179 | **Generic Lifetimes in Functions:** `longest`; E0106; why nobody can tell | 3·S2 |
| p. 179 | **Lifetime Annotation Syntax** | 3·S3.1 |
| pp. 179–181 | **In Function Signatures:** `longest<'a>`; contract; the smaller lifetime; two `main`s; E0597 on `string2` | 3·S3.2, 3·S3.3, 3·S4 |
| pp. 181–182 | **Relationships:** `y` unannotated; E0515; returning owned | 3·S5 |
| pp. 182–183 | **In Struct Definitions:** `ImportantExcerpt` | 3·S6 |
| pp. 183–184 | **Lifetime Elision:** history; input and output; three rules; `first_word` and `longest` | 3·S7 |
| pp. 184–185 | **In Method Definitions:** `level`; `announce_and_return_part` | 3·S8 |
| p. 185 | **The Static Lifetime** | 3·S9 |
| pp. 185–186 | **Generic Type Parameters, Trait Bounds, and Lifetimes** | 3·S10 |
| p. 186 | **Summary** | 1·S7, 2·S7, 3·S11 |

## Appendix F: Device ledger

**Part 1** (vineyard):
- S0-1: two vine rows growing beside two code bodies, pale grapes and dark.
- S0-2: a tendril curling round the title's first letter.
- S1-1: a refractometer whose shadow line is `largest`.
- S1-2: **`tile`**, the copied program; an edit missed on one copy.
- S1-3: the basket press, two baskets in, one drop each.
- S2-1: **`outline`** round the only differing words.
- S2-2: a rosebush at the head of the row, for the declared `T`.
- S2-3: **`shatter`**, the glass `>`.
- S2-4: a bird net as the bound; the barrel left on top.
- S3-1: a bottle carrier whose two sockets share one collar.
- S3-2: **`skew`**, 4.0 not seating square (pause).
- S3-3: two picking crews, then too many.
- S4-1: a demijohn, full or empty.
- S4-2: a vat with two taps, wine and vinegar.
- S5-1: rootstock after `impl`, two shoots.
- S5-2: an appellation's boundary round `Point<f32>`.
- S5-3: two wine cases; **`linearGradient`** on `p3` (pause).
- S6-1: **`pixelDissolve`**, `Option<T>` into two enums.
- S6-2: the cellar book, two lines and three ticks (pause).
- S6-3: two bottles filling to one level.
- S7-1: callbacks to the rows, the rosebush, the net and the tendril.

**Part 2** (newsroom):
- S0-1: an article and a post, one late-news box.
- S0-2: a rotary press cylinder printing the title.
- S1-1: a press conference; who raises a hand to `summarize?`.
- S1-2: an assignment on the board with nobody's name against it.
- S2-1: the `impl` line as a byline; fields landing in the format string.
- S2-2: a flatplan with one empty box.
- S2-3: **`colorKey`**, the weather presenter's green wall.
- S2-4: datelines typed over each trait and type (pause).
- S2-5: **`chromaticAberration`**, two rival editions printed over each other.
- S3-1: **`halftone`**, the default's stand-in text.
- S3-2: a telegram to `summarize_author` and its reply (pause).
- S3-3: a jump line; **`pageTurn`** to the same page.
- S4-1: press passes marked `Summary`.
- S4-2: a headline unfolding into its full sentence.
- S4-3: a centre spread that is one sheet (pause).
- S4-4: a wirephoto, words and picture.
- S4-5: bounds dropping into a standfirst.
- S5-1: **`dropShadow`**, the anonymous source.
- S5-2: a ghostwriter's signature that can't hide two.
- S6-1: a weekend supplement, in one paper only.
- S6-2: **`radialWipe`** round a ring of types.
- S6-3: the corrections column against the marked proof.
- S7-1: callbacks to the question card, the halftone, the late-news box and the cylinder.

**Part 3** (radio station):
- S0-1: a note on the door pointing at an empty studio.
- S0-2: the on-air sign lighting the title.
- S1-1: a reception meter carried down the code.
- S1-2: **`noise`** where `x` was.
- S1-3: a listings slot *to be announced*.
- S1-4: `'a` and `'b` as programme strips; the part with nothing to broadcast hatched.
- S2-1: phone-in callers `x` and `y`; an unlabelled slot.
- S2-2: **`linearProgressiveBlur`** along the arrow from the return.
- S3-1: `'a` handwritten on a record sleeve; the running time unchanged.
- S3-2: one mark on a frequency scale, three lights.
- S3-3: the contract on the studio glass.
- S4-1: a joint broadcast; **`exposure`** on the overlap.
- S4-2: **`tvSignalOff`**, `string2` off the air (pause).
- S4-3: **`vignette`**, only the signature in view.
- S5-1: `y` sent only to the headphones (pause).
- S5-2: the outside broadcast van driving off.
- S6-1: in and out markers on a long recording.
- S7-1: a three-note jingle that becomes a button.
- S7-2: a three-position wave-band switch.
- S7-3: a repeater station passing `'a` on.
- S7-4: the interval signal in the return slot.
- S8-1: a car radio's scrolling station name.
- S8-2: the programme ducking under the announcer (pause).
- S9-1: **`waves`**, the carrier.
- S10-1: an equalizer with three bands.
- S11-1: callbacks to the strips, the arrow, the `'a` mark, the corridor and the on-air sign.

**First choices replaced** because earlier outlines use them:
- grafting, for adding methods to a type, now rootstock and shoots;
- irrigation lines for `T` and `U`, now picking crews;
- a sorting table for `PartialOrd`, now a bird net;
- a chalked slate for the type parameter's name, now the rosebush;
- a placard or ticker for the one-line summary, now the late-news box;
- a teleprinter, now the telegram;
- an inserted footnote for `where`, now the standfirst;
- a pen name for `impl Summary`, now the ghostwriter;
- a turnstile or doorkeeper for a bound, now press passes and a reader;
- a spiked story for the refused `impl`, now the missing dateline;
- strips of masking tape for `'a`, now the record sleeve;
- patch cables and a tuning dial for a shared lifetime, now one mark on a frequency scale;
- an empty reserved chair for `let r;`, now the *to be announced* slot;
- a wiped tape for a local value, now the outside broadcast van;
- pencil cue marks for the excerpt, now in and out markers;
- preset buttons for the three rules, now the band switch;
- an echo for rule two, now the repeater;
- a seek sweep that finds nothing, now the interval signal.

**Where a device has a cousin elsewhere:** *Crash and Burn* uses `tvSignalOff` for an abort, `pixelDissolve` for `?` and `chromaticAberration` for error conversion; the meanings here are different, and each effect is new to its own part. The sign over a parameter in *Pass It Up* also says what a type lets in; here the bound is a net, then a press pass.
