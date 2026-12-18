# Your Word for It *(working title)*
### Rust's advanced features, in four parts: unsafe code, traits beyond the basics, types and functions that live behind pointers, and code that writes code

*An outline for four videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Advanced Features": `material/The-Rust-PL.pdf`, PDF pp. 373–406. Builder tags like *[p. 376]* name the PDF pages, for the builder only. Every program and compiler message on screen was compiled, and run where it compiles, with rustc/cargo 1.98.1. `check/check.py` rebuilds all 107 cases in a scratch copy and diffs against `check/expected/`: 107/107 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Four videos, each standalone.**
  - ***Your Word for It*** (Part 1 here, ~14 min): why Rust has a second, unsafe language inside it; the five things it allows; raw pointers; unsafe functions and a safe function built on them; calling C, and being called from it; mutable globals; unsafe traits and unions; Miri; how to keep unsafe code small and honest.
  - ***Say Which One*** (Part 2 here, ~12 min): associated types; operators and default type parameters; three methods called `fly`, and how to say which one you mean; a trait that needs another trait; wrapping a type to get round the orphan rule.
  - ***Behind a Pointer*** (Part 3 here, ~11 min): newtypes that keep units apart; aliases that don't; the never type; types whose size isn't known until the program runs, and the `Sized` trait; functions passed as values; returning closures.
  - ***Code That Writes Code*** (Part 4 here, ~12 min): what a macro can do that a function can't; `macro_rules!` and a small `vec!`; a custom derive built from three crates; attribute-like and function-like macros.

  "Part 1" to "Part 4" are labels for the builder. No video says them or mentions another. Each recaps what it needs in a sentence: Part 2 recaps traits and `impl` blocks; Part 3 recaps the newtype, trait objects and closures; Part 4 recaps traits and `derive`.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a page. It names no people. It makes no forward references: the source's pointers to the Rustonomicon, the Reference and the Little Book of Rust Macros become one-line mentions at most (Appendix D).
- **Code and compiler messages are exact,** as rustc 1.98.1 prints them (Appendix A lists every difference from the print). A message is cropped to the lines being discussed and labelled *output trimmed*; unused-variable and dead-code warnings are always trimmed. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the four, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once in its part, for one meaning:**
  - **Part 1:** `shadowsHighlights`, the only places a memory bug can be (S2-3); `noise`, whatever is at an address nobody owns (S3-3); `lightning`, the read that kills the program (S4-6); `invert`, one line that flips its block's default (S5-2); `roughenEdges`, a union slot whose shape nobody knows (S7-2); `exposure`, Miri's flash on the step that breaks the rules (S8-1).
  - **Part 2:** `rings`, the search that finds the type's own method first (S3-2); `vibrance`, the one type parameter that differs from its default (S2-3); `pattern`, a frame tiled to fit its text (S4-2); `dropShadow`, a trait standing on another (S4-3); `flannel`, the wrapper round a vector (S5-2); `halftoneLinearGradient`, the wrapper that's gone by run time (S5-3).
  - **Part 3:** `contourLines`, two names on one hill (S1-4); `colorCorrection`, a long type made readable (S1-5); `cylinder`, output that never ends (S2-4); `liquidContours`, text whose length isn't known yet (S3-1); `evolve`, numbers turned into enum values by a variant's name (S4-3); `radialProgressivePixelate`, a type you may not look inside (S5-2).
  - **Part 4:** `linearProgressivePixelate`, a macro seeing shapes, not values (S2-1); `speckle`, a definition that's hard to read (S1-3); `wave`, one line written per match (S2-4); `burlap`, the coarse token stream before it has a shape (S4-5); `emboss`, a name cut into the template (S4-7); `linearGradientTint`, the range of items an attribute can sit on (S5-1).
- **JS devices** (from `JS_ANIMATION_CAPABILITIES.md`, each once, for one meaning, built from the video's own material):
  - **Part 1:** Rapier voxel demolition, untried (S2-2); Rapier cloth carrying code, cut, untried (S4-4); P02 wall, the `assert!` (S4-5); MeshSurfaceSampler, untried (S8-2).
  - **Part 2:** D09 bundle (S1-3); K04 boil (S3-1); CCDIK arm, untried (S3-6); T17 effect over 3D, with this part's `halftoneLinearGradient` (S5-3).
  - **Part 3:** T03 flythrough (S2-3); Rapier balloon, untried (S3-2); T12 toon (S4-2).
  - **Part 4:** three.js Flow along a curve, untried (S3-1); drei RenderTexture, untried (S4-4); shadows on flat slides, untried (S4-9).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `*const`, `&raw mut`, `::`, `->`, `<Dog as Animal>`, `?Sized`, `!`, `$( … ),*`, `#name`, `…` in the mangled name, and rustc's gutter in JetBrains Mono. Ligatures stay off.

---

## 0. Production frame

| | Part 1 · *Your Word for It* | Part 2 · *Say Which One* | Part 3 · *Behind a Pointer* | Part 4 · *Code That Writes Code* |
|---|---|---|---|---|
| **Target runtime** | ≈ 14 min: S0–S9, 30 beats | ≈ 12 min: S0–S6, 25 beats | ≈ 11 min: S0–S6, 23 beats | ≈ 12 min: S0–S6, 24 beats |
| **Assumed audience** | Writes Rust with references, slices, `Vec`, threads and traits; has met the borrow checker's refusals. Knows nothing of C. | Writes traits and `impl` blocks; has used iterators and `Display`. | Has met structs, enums, `match`, `&str`, generics, closures and `Box<dyn Trait>`. | Has called `println!` and `vec!` and written `#[derive(Debug)]`; knows traits. |
| **Thesis** | The compiler rejects what it can't prove, and the machine underneath checks nothing. `unsafe` lets you do five specific things it can't check, and nothing else changes. The job is to keep those places small, wrap them in functions that are safe for every input, and write down why each is fine. | When a trait gets more than a method or two, questions follow: what type does it produce, what does `+` add to, which of several same-named functions you mean, what a trait may rely on, and how to put someone else's trait on someone else's type. Each has a direct answer, and the last resort is always to say exactly which one. | A type can carry meaning (units), or only a second name. `!` has no values, so it fits anywhere. Some types have no fixed size, and live behind a pointer that carries their length. Functions are values too, and a closure that carries data is returned behind a pointer as well. | A macro runs while compiling, on code. A declarative macro matches the shape of what it's given and writes code for each match. A procedural macro is a Rust function from tokens to tokens, in its own crate. Both do what no function can: take any number of arguments, or write an `impl` for a type. |
| **One-line answer** | Unsafe adds five powers and a promise. | When names clash, say which one. | No fixed size? Put it behind a pointer. | Write the code that writes the code. |

**Terminology** (say each once, where it first appears):
- **Part 1:** static analysis, conservative; unsafe Rust; superpower; unsafe block; borrow checker; raw pointer, `*const T`, `*mut T`; raw borrow, `&raw const`, `&raw mut`; null; dereference; undefined behaviour; segmentation fault; data race; unsafe function, contract; safe abstraction; soundness; FFI; ABI; `extern`; name mangling; `no_mangle`; static variable; `'static`; constant; mutable static; SAFETY comment; lint; unsafe trait, `unsafe impl`; `Send`, `Sync`; union; Miri, nightly; dynamic and static tools.
- **Part 2:** associated type; placeholder; implementor; operator overloading, `std::ops`; default type parameter; `Rhs`; `Output`; newtype; inherent method; fully qualified syntax; associated function; receiver; supertrait; orphan rule; local; wrapper; `Deref`.
- **Part 3:** newtype; encapsulation; type alias, synonym; thunk; `io::Result`; never type, empty type, diverging function; coerce; dynamically sized type (DST), unsized; string slice, metadata; `Sized`, `?Sized`; function pointer, `fn`; closure traits `Fn`, `FnMut`, `FnOnce`; initializer function; `impl Trait`, opaque type; trait object.
- **Part 4:** macro; metaprogramming; expand; declarative macro, `macro_rules!`; `#[macro_export]`; macro variable, fragment `expr`, repetition; procedural macro; token, `TokenStream`; `proc-macro` crate type; custom derive; `syn`, `quote`; syntax tree, `DeriveInput`, `ident`; `quote!`, `#name`; `stringify!`; path dependency; attribute-like macro; function-like macro.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`unsafe`, `extern`, `static`, `union`, `trait`, `impl`, `fn`, `type`, `loop`, `macro_rules!`) violet;
  - types, traits and variants (`Point`, `Display`, `Iterator`, `TokenStream`, `Some`) teal;
  - values, literals and addresses gold;
  - functions, methods and macros (`split_at_mut`, `fly`, `hello_macro`) blue;
  - lifetimes and `#[attributes]` orange;
  - compiler errors red; successful runs green;
  - terminal panels on a darker ground (#101216).
- **Fixed colours in drawings:**
  - Part 1: safe code blue, the unsafe yard amber (the kit's gold at 60 %), the permit card cream with a red stripe;
  - Part 2: `Pilot` blue, `Wizard` violet, `Human` gold; `Dog` teal, `Animal` orange;
  - Part 3: `Millimeters` blue, `Meters` orange; `str` gold, its ticket teal;
  - Part 4: the input tokens slate, the generated code green, the macro's own code blue.
- **Recurring elements, all parts:** the Rust code card; the terminal card; the compiler message card, laid out as rustc prints it; the countdown ring.
- **Part 1's own recurring elements:**
  1. **the fence and its gate:** a chain-link fence across the frame with one narrow gate. The two gateposts are the braces of an `unsafe` block; whatever is drawn inside the fence is in the block. First drawn in S2-1;
  2. **the permit:** a cream permit-to-work card with a red stripe and a signature line, the picture of a promise the compiler can't check: a call to an unsafe function, a `SAFETY` comment, a `safe` mark, an `unsafe impl`. First drawn in S4-1.
- **Part 2's own recurring element: the order ticket,** a framer's job ticket with two boxes, *type* and *as trait*, the picture of a call path. When both boxes are filled, Rust knows which function is meant. First drawn in S3-1.
- **Part 3's own recurring element: the bolt ticket,** the paper tag pinned to a bolt of cloth with two lines, *where* and *how long*, the picture of a pointer that carries a length. First drawn in S3-2.
- **Part 4's own recurring element: the master plate,** an engraver's brass template that a pantograph arm traces to cut copies, the picture of a macro's definition. First drawn in S0-2.
- **Worlds** (light; code, terminals and compiler messages stay plain):
  - Part 1, **a power substation behind its fence**: the fence and gate, permits, an arc flash, an interconnector to a neighbouring grid.
  - Part 2, **a picture framer's workshop**: mounts, frames, a rule in millimetres and metres, job tickets, a workshop's three ways of hanging a picture.
  - Part 3, **a draper's shop**: bolts of cloth, their tickets, a cutting table, measuring in millimetres.
  - Part 4, **an engraver's shop**: master plates, a pantograph engraving machine, nameplates and trophies.

  No earlier outline uses any of the four (grepped for substation, framer, draper, engraver's shop).
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - **Raw pointers:** `let mut num = 5; let r1 = &raw const num; let r2 = &raw mut num;`; read inside `unsafe`: `r1 is: 5`, `r2 is: 5`. Read without the block: ``error[E0133]: dereference of raw pointer is unsafe and requires unsafe block``. Write `*r2 = 6` and read `*r1` (*for example*): `r1 is: 6`. The same with two references: ``error[E0502]: cannot borrow `num` as mutable because it is also borrowed as immutable``; inside an `unsafe` block, the same error, plus ``warning: unnecessary `unsafe` block`` (*for example*).
  - **An arbitrary address:** `let address = 0x012345usize; let r = address as *const i32;` compiles.
  - **`dangerous`:** called without a block, the E0133 message exactly as printed in the source. Inside an `unsafe fn`, a raw read without its own block: `warning[E0133]`, with ``note: an unsafe function restricts its caller, but its body is safe by default`` (*for example*).
  - **`split_at_mut`:** the standard one gives `[1, 2, 3]` and `[4, 5, 6]`. The safe attempt: E0499 (shown in S4-3). The unsafe version runs; writing through both halves (*for example*) prints `a = [10, 2, 3], b = [40, 5, 6]`, `v = [10, 2, 3, 40, 5, 6]`. Split at 7: ``panicked at src/main.rs:10:5:`` / ``assertion failed: mid <= len``. Without the `assert!` (*for example*, debug build): ``attempt to subtract with overflow``.
  - **Ten thousand items at `0x01234`** (*for example*: two `println!`s added): `made a slice of 10000 items`, then the process is killed, `Segmentation fault: 11`.
  - **`abs` from C:** `Absolute value of -3 according to C: 3`, with and without `safe`. Called with no block: E0133 for `abs`. `extern "C"` without `unsafe` (*for example*): `error: extern blocks must be unsafe`.
  - **`call_from_c`:** built as a static library and linked into a C `main` (*for example*): `Just called a Rust function from C!`; its symbol `_call_from_c`. An ordinary function's symbol: `__RNvCs…_9u_mangled11call_from_c` (the crate hash shortened to `…`). `#[no_mangle]` alone: `error: unsafe attribute used without unsafe`, with the suggestion `#[unsafe(no_mangle)]`.
  - **Statics:** `value is: Hello, world!`; `COUNTER: 3`. Without a block: ``error[E0133]: use of mutable static is unsafe and requires unsafe block``. `println!("COUNTER: {}", COUNTER)`: `error: creating a shared reference to mutable static`.
  - **Unsafe trait:** compiles; a plain `impl`: ``error[E0200]: the trait `Foo` requires an `unsafe impl` declaration``. A struct with a `*mut i32` sent to a thread (*for example*): ``error[E0277]: `*mut i32` cannot be sent between threads safely``; with `unsafe impl Send` it runs.
  - **Union** (*for example*): `IntOrFloat { f: 1.0 }` read as `u32`: `1.0 as bits: 0x3f800000`. Without a block: ``error[E0133]: access to union field is unsafe and requires unsafe block``.
- **Part 2:**
  - **`Counter`** (*for example*: the source snips the body; this one counts 1 to 5): `Some(1)`, `the rest add up to 14`. With a generic `Iterator<T>` implemented for `u32` and `String` (*for example*): ``error[E0283]: type annotations needed for `Option<_>` ``, ``note: multiple `impl`s satisfying `Counter: Iterator<_>` found``; annotated, `Some(1) Some("number 2")`. Two `impl Iterator for Counter`: ``error[E0119]: conflicting implementations of trait `Iterator` for type `Counter` ``. No `type Item`: ``error[E0046]: not all trait items implemented, missing: `Item` ``.
  - **`Point + Point`:** passes the source's `assert_eq!`; printed (*for example*) `Point { x: 3, y: 3 }`. Without `Add` (*for example*): ``error[E0369]: cannot add `Point` to `Point` ``.
  - **`Millimeters(500) + Meters(2)`** (*for example*): `2500 mm`. The other way round: ``error[E0369]: cannot add `Millimeters` to `Meters` ``.
  - **`fly`:** `This is your captain speaking.`, `Up!`, `*waving arms furiously*`; `person.fly()` alone: `*waving arms furiously*`. With no `fly` of `Human`'s own (*for example*): ``error[E0034]: multiple applicable items in scope``.
  - **`baby_name`:** `A baby dog is called a Spot`; `Animal::baby_name()`: E0790 exactly as printed; `<Dog as Animal>::baby_name()`: `A baby dog is called a puppy`.
  - **`OutlinePrint`:** the framed `(1, 3)`, 10 asterisks wide; `(-10, 250)`, 14 wide (*for example*). No `Display` on `Point`: ``error[E0277]: `Point` doesn't implement `std::fmt::Display` `` with ``required by this bound in `OutlinePrint` ``. No supertrait (*for example*): ``error[E0599]: the method `to_string` exists for reference `&Self`, but its trait bounds were not satisfied``.
  - **`Wrapper`:** `w = [hello, world]`. `Display` straight on `Vec<String>` (*for example*): ``error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate``. `w.len()`: ``error[E0599]: no method named `len` found for struct `Wrapper` ``; with `Deref`, `w = [hello, world], with 2 items, first hello`. Sizes: `Vec<String>: 24 bytes`, `Wrapper: 24 bytes`.
- **Part 3:**
  - **Units** (*for example*): `cut_to(Meters(2))`: ``expected `Millimeters`, found `Meters` ``; `cut_to(2)`: ``expected `Millimeters`, found integer`` with ``help: try wrapping the expression in `Millimeters` ``. `People` (*for example*): `2 people`.
  - **Aliases:** `x + y = 10`. `Miles` passed where `Kilometers` is wanted (*for example*): `driving 26 km`. `Thunk` (*for example*, bodies filled in): `hi`, `hello from a thunk`. `io::Result` (*for example*): `hello`, `Ok(())`.
  - **Never:** ``error[E0308]: `match` arms have incompatible types`` for `5` and `"hello"`. The guessing loop over `"ten"`, `"  7 "`, `"-3"`, `"42"` (*for example*): `guess: 7`, `guess: 42`. `fn bar() -> ! {}`: ``expected `!`, found `()` `` (*for example*). `unwrap` on `None`: ``called `Option::unwrap()` on a `None` value``.
  - **Sizes** (*for example*, this 64-bit machine): `s1 points at 12 bytes, s2 at 15 bytes`; `&str`, `Box<str>`, `Rc<str>`, `&dyn Fn()` 16 bytes; `usize` and `&i32` 8. `let s1: str = …`: E0308 and ``error[E0277]: the size for values of type `str` cannot be known at compilation time``. `generic("hello")` with `T` implicitly `Sized`: the same E0277, ``required by an implicit `Sized` bound in `generic` ``, ``help: consider relaxing the implicit `Sized` restriction``; with `?Sized`: `got one, 4 bytes`, `5 bytes`, `15 bytes`. `?Clone`: ``error: bound modifier `?` can only be applied to `Sized` ``. A bare trait as a type: ``error[E0782]: expected a type, found a trait``.
  - **Functions:** `The answer is: 12`. A capturing closure where `fn` is wanted (*for example*): ``expected fn pointer, found closure`` with ``note: closures can only be coerced to `fn` types if they do not capture any variables``. Generic `F: Fn(i32) -> i32` (*for example*): `12`, `30`. `map`: `["1", "2", "3"]` both ways; `i32::to_string` too; `String::to_string`: ``error[E0631]: type mismatch in function arguments``. `Status::Value` over `0..20`: `20 statuses, from Value(0) to Value(19)`.
  - **Closures:** `returns_closure()(5)` (*for example*): `6`. Both `impl Fn` in one `vec!`: ``expected opaque type, found a different opaque type``. Boxed: `6`, `128`.
- **Part 4:**
  - **`vec!`** (the source's simplified one, used as `m_vec::vec!`, *for example*): `[1, 2, 3]`, `[10, 20] ["one", "two", "three", "four", "five"] []`. Its expansion of `vec![1, 2, 3]` (checked with `-Zunpretty=expanded`; Appendix A). `vec![0; 3]` with it: ``error: no rules expected `;` ``, ``note: while trying to match `,` ``.
  - **Order** (*for example*): a macro used above its definition: ``error: cannot find macro `say_hi` in this scope``, ``note: a macro with the same name exists, but it appears later``; a function: `hi`.
  - **`stringify!`** (*for example*): `1 + 2`; `format!`: `3`.
  - **`HelloMacro`:** by hand and by derive: `Hello, Macro! My name is Pancakes!`; on a struct with fields and an enum (*for example*): `… Waffle!`, `… Topping!`. With `std::any::type_name` (*for example*): `Hello, Macro! My name is m_type_name::Pancakes!`. `DeriveInput` printed by the macro (*for example*, `syn` with `extra-traits`): today's form, Appendix A. On a function: ``error[E0774]: `derive` may only be applied to `struct`s, `enum`s and `union`s``. Without `use hello_macro::HelloMacro;`: ``error[E0404]: expected trait, found derive macro `HelloMacro` ``.
  - **`route` and `sql!`** (*for example*, a small proc-macro crate `web`): at compile time `attr: GET, "/"`, `item: fn index() { println!("the home page"); }`; at run time `the home page`, `SELECT * FROM posts WHERE id=1`. `sql!(SELEKT …)`: `error: a query must start with SELECT`.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.5, Two pointers, one number.** `r1` and `r2` both point at `num`. Inside `unsafe`, `*r2 = 6;`, then print `*r1`. What prints? *(`r1 is: 6`. They're the same place, and nothing stopped it.)*
  2. **S4.5, Split at seven.** Our `split_at_mut` on six numbers, at 7. What happens? *(It panics, `assertion failed: mid <= len`, before any pointer is made.)*
  3. **S8.3, Which need the block?** Make a raw pointer; read through it; call our `split_at_mut`; read `HELLO_WORLD`; add to `COUNTER`. Which need `unsafe`? *(The read through the pointer, and `COUNTER`.)*
- **Part 2:**
  1. **S1.3, Two iterators in one.** `Iterator<T>` implemented for `Counter` twice, for `u32` and for `String`. Does `let n = counter.next();` compile? *(No: type annotations needed. Two `impl`s fit.)*
  2. **S2.4, The other way round.** `Millimeters + Meters` is implemented. Does `Meters(2) + Millimeters(500)` compile? *(No: E0369. Only one order was written.)*
  3. **S4.4, How wide?** `outline_print` on `Point { x: -10, y: 250 }`. How many asterisks on the top line? *(14: the text `(-10, 250)` is 10 characters, plus 4.)*
- **Part 3:**
  1. **S1.4, Miles for kilometres.** `Kilometers` and `Miles` are both aliases of `i32`. Pass `Miles` to a function that takes `Kilometers`. Does it compile? *(Yes: `driving 26 km`. An alias is the same type.)*
  2. **S2.3, Which guesses?** The loop reads `"ten"`, `"  7 "`, `"-3"`, `"42"` as `u32`, with `continue` on an error. Which guesses print? *(7 and 42.)*
  3. **S4.2, A closure that remembers.** `do_twice` takes `fn(i32) -> i32`. Pass `|x| x + step`, where `step` is a local. Does it compile? *(No: a closure that captures can't become a function pointer.)*
- **Part 4:**
  1. **S1.4, Defined below.** A `macro_rules!` written below `main` and used inside it. Compile? And a function? *(The macro: no, ``cannot find macro``. The function: yes.)*
  2. **S2.5, A semicolon.** Our `vec!` with `vec![0; 3]`. What happens? *(``no rules expected `;` ``: its one pattern wants commas.)*
  3. **S4.8, Said, not added.** `println!("{}", stringify!(1 + 2));` What prints? *(`1 + 2`.)*

---

# PART 1 · *Your Word for It* (~14 min)

*Effects:* `shadowsHighlights` (S2-3), `noise` (S3-3), `lightning` (S4-6), `invert` (S5-2), `roughenEdges` (S7-2), `exposure` (S8-1). *JS devices:* untried: Rapier voxel demolition (S2-2); untried: Rapier cloth carrying code, cut (S4-4); P02 wall (S4-5); untried: MeshSurfaceSampler (S8-2). *World:* a power substation.

## S0. Cold open (~0.6 min) *[pp. 376–377]*

**S0.1: Two halves of one list**
- Here's a harmless-looking job. Six numbers in a vector, and you want two mutable views of it: the first three and the last three, so you can change both halves at once. They don't overlap. Write it the plain way, and the compiler refuses: you can't borrow the slice as mutable twice. It can't see that the halves are separate. So what do you do when you know something the compiler doesn't?
- *On screen:* the six numbers; two brackets, `[1, 2, 3]` and `[4, 5, 6]`; the E0499 headline, ``cannot borrow `*values` as mutable more than once at a time``.

*Animation, slide S0-1*
- Six gold numbers sit in a row of cells. On "the first three", a blue bracket closes round 1, 2, 3 from below. On "the last three", a second bracket starts to close round 4, 5, 6.
- On "the compiler refuses", the second bracket stops a finger's width short, held by a thin red line drawn under the whole row: to the compiler there is one row, not two halves. The headline types in beneath.
- End state: one bracket closed, one held open, the red line, the question.

**S0.2: Title**
- Title "Your Word for It"; subtitle "unsafe Rust: what it lets you do, and what it asks of you".
- *On screen:* the title card.

*Animation, slide S0-2*
- Night. A substation's yard of transformers and insulators stands behind a chain-link fence, lit from inside, the world's first appearance. One narrow gate in the fence is shut.
- The title is hung on the gate as its sign, and swings once on its wire and settles. Nothing else moves.

## S1. Why there's a way out (~0.9 min) *[pp. 373–374]*

**S1.1: Better to say no**
- Rust checks memory while it compiles: that every reference points at something real, and that nothing changes while it's being read. Checking a program without running it is called static analysis, and it's conservative: when it isn't sure, it says no. It's better to turn away some good programs than to let one bad one through. Our two halves are one of the good ones it turns away.
- *On screen:* "static analysis: judging code without running it"; "not sure ⇒ no".

*Animation, slide S1-1*
- A wide field of small program cards. A large soft region round most of them is labelled *correct*; a smaller, crisp region inside it is labelled *the compiler can show it's correct*.
- On "when it isn't sure, it says no", every card outside the crisp region greys out, including a band of cards that lie inside *correct*. On "Our two halves", one card in that grey band is lifted and turned to face us: the split code from S0-1.
- End state: two nested regions, a grey band between them, one card held up.

**S1.2: The machine doesn't check**
- There's a second reason. The machine underneath doesn't keep Rust's rules at all. Memory is numbered bytes. A device is an address you write to. And Rust is meant to work at that level too. So Rust has a second language inside it, unsafe Rust. It's ordinary Rust with a few extra powers. Using them says to the compiler: trust me, I know what I'm doing.
- *On screen:* "unsafe Rust: the same language, with extra powers"; "Trust me, I know what I'm doing."

*Animation, slide S1-2*
- A code card stands on a floor. On "The machine underneath", the floor turns to glass, and below it is a long strip of numbered bytes with nothing written on them but numbers.
- On "A device is an address", one byte in the strip changes on its own, twice, as a device writes it. No check mark, no label, anywhere in the strip.
- On "a second language inside it", the fence from S0-2 is drawn across the frame between the card and the strip. End state: safe code above, raw bytes below, the fence between.

## S2. Five powers (~1.2 min) *[p. 374]*

**S2.1: Five things, inside a block**
- To use them, you write the unsafe keyword and open a block. Inside it, you can do five things that safe Rust won't let you do. Follow a raw pointer. Call a function that's marked unsafe. Read or change a mutable global variable. Implement an unsafe trait. And read a field of a union. That's the whole list.
- *On screen:* `unsafe { … }`; five lines: "follow a raw pointer", "call an unsafe function", "read or change a mutable static", "implement an unsafe trait", "read a union's field".

*Animation, slide S2-1*
- The fence and its gate, the recurring picture, seen square on. On "the unsafe keyword and open a block", the word `unsafe {` is painted on the left gatepost and `}` on the right.
- On each of the five, one item is carried through the gate and hung on a rack inside the yard: a pointer arrow, a sealed function card, a globe with a crank, a trait card with a blank signature line, a two-faced slot. Each label is written as it's named.
- End state: five items on the rack, inside the fence.

**S2.2: Everything else stays on**
- Unsafe doesn't switch the checks off. The borrow checker still runs inside the block. Take a shared reference and a mutable one to the same number inside unsafe, and you get the same error you'd get anywhere, plus a warning that the block is unnecessary. Unsafe gives you those five actions, and the compiler doesn't check them for memory safety. Everything else, it checks as usual.
- *On screen:* the two borrows inside `unsafe { }` (*for example*); the E0502 headline and ``warning: unnecessary `unsafe` block``, *output trimmed*.

*Animation, slide S2-2*
- Rapier voxel demolition (untried): the compiler's checks as a wall of small voxel blocks, each with a faint stencilled word: *borrows*, *types*, *lifetimes*, *moves*, *bounds*, and so on, many of each.
- On "those five actions", exactly five voxels are removed, one after another with `setVoxel`, each leaving a clean square hole; nothing around them shifts. On "Everything else", a *borrows* voxel right beside one hole lights red as the E0502 headline types in: still there, still checking.
- End state: the wall standing, with five holes.

**S2.3: Small, so they're easy to find**
- So unsafe doesn't mean dangerous. It means you've taken on a check the compiler can't do. And since these five actions only happen inside marked blocks, any memory bug must come from one of them. Keep the blocks small, and when something goes wrong, there's very little to search.
- *On screen:* a long source file with two short `unsafe` blocks (*illustration*).

*Animation, slide S2-3*
- A long file, too small to read, in even dim light. Two short blocks in it have amber gateposts at their edges.
- On "any memory bug must come from one of them", `shadowsHighlights` (its only use) deepens the shadows over the whole file and lifts the highlights on the two short blocks alone, until they are the only readable lines.
- On "very little to search", a search cursor visits the two lit blocks and stops. End state: a dark file with two lit blocks.

## S3. Raw pointers (~2.2 min) *[pp. 374–376]*

**S3.1: A pointer with the promises taken out**
- The first power: following a raw pointer. A raw pointer is a pointer without the promises a reference makes. There are two kinds: star const T, which can't be used to change what it points at, and star mut T, which can. The star is part of the type's name. Unlike a reference, a raw pointer may share its target with other pointers, mutable ones included. It may point at memory that isn't valid, or be null. And unlike a box, it cleans nothing up.
- *On screen:* `*const T`, `*mut T`; four short lines: "may share its target", "may be invalid", "may be null", "cleans nothing up".

*Animation, slide S3-1*
- A reference drawn as a blue arrow with four paper tags tied along its shaft: *the only one that changes it*, *points at something real*, *never null*, *cleans up*. The last tag is drawn faint: a box's promise, not a reference's.
- On each of the four differences, one tag's string is snipped and the tag drops to the floor. The arrow turns amber as the last falls, and its label is rewritten `*const T`; a twin beside it reads `*mut T`.
- End state: two bare arrows, four tags on the floor.

**S3.2: Making one is safe**
- You can make raw pointers in ordinary safe code. Ampersand raw const borrows a variable as a star const pointer. Ampersand raw mut gives a star mut one. Both point at the same number, five. Notice there's no unsafe here. And because they come straight from a local variable, we know these two are valid. Their type just doesn't promise it.
- *On screen:*
  ```rust
  let mut num = 5;

  let r1 = &raw const num;
  let r2 = &raw mut num;
  ```

*Animation, slide S3-2*
- The variable is a cell holding gold `5`. On "Ampersand raw const", an amber arrow, `r1: *const i32`, is drawn from a new cell to it; on "Ampersand raw mut", a second, `r2: *mut i32`, lands on the same cell from the other side.
- On "no unsafe here", the fence is seen far behind, out of focus: these lines are outside it. End state: two arrows on one cell, the code card.

**S3.3: Any number at all**
- Here's one we can't be so sure of. Take a number, and cast it to a pointer with as. That compiles too. What's at that address? There might be data there, or nothing. The compiler might leave the access out entirely, or the program might stop with a segmentation fault. Using it is undefined behaviour: the language promises nothing about what happens.
- *On screen:*
  ```rust
  let address = 0x012345usize;
  let r = address as *const i32;
  ```
  "undefined behaviour: no promise about what happens".

*Animation, slide S3-3*
- A long strip of memory cells, addresses printed small beneath them. The number `0x012345` is typed, then bent into an arrow by the word `as`, and the arrow drops onto the strip at that address.
- On "There might be data there, or nothing", the cell under the arrow is filled with `noise` (its only use): grain that shifts every frame, never settling into a digit. The cells either side are plain.
- End state: an arrow into static.

**S3.4: Reading needs the block**
- Making a pointer does no harm. The risk is in using it. So following one, with a star in front, has to happen inside an unsafe block. Do that, and both pointers read five. Leave the block out, and the compiler stops you: dereference of raw pointer is unsafe and requires unsafe block.
- *On screen:* the code with the `unsafe` block and its two `println!`s; the output `r1 is: 5`, `r2 is: 5`; then the E0133 message without the block, *output trimmed*.

*Animation, slide S3-4*
- The two arrows wait outside the fence. On "inside an unsafe block", the gate opens; each arrow passes through, touches the cell inside the yard, and comes back out carrying a gold `5`, which drops onto the terminal as its line prints.
- On "Leave the block out", the gate is drawn as solid fence; the next arrow meets the wire and the E0133 message unrolls under it, caret under `*r1`.
- End state: the fence, two printed lines, the message.

**S3.5: Two pointers, one number** *(pause beat)*
- With references, a mutable one and a shared one to the same number at once wouldn't compile. With raw pointers, it does. So, inside an unsafe block: set star r2 to six, then print star r1. What does it print?
- 4 s.
- r1 is six. They're the same place, and nothing stopped us. That's the freedom, and the danger: do that from two threads, and you've got a data race.
- *On screen:* `*r2 = 6;` and `println!("r1 is: {}", *r1);`; then `r1 is: 6`; small, the E0502 headline for two references. *For example.*

*Animation, slide S3-5*
- The cell holding `5`, and the two arrows, `r1` from the left and `r2` from the right. Stillness; the question and the ring.
- On "r1 is six", `r2`'s arrowhead presses the cell and the `5` is overwritten with `6`; a moment later `r1`'s arrowhead lifts a `6` out. The output prints.
- On "two threads", a second, ghosted `r2` arrives at the same instant as the first, and both press at once; the digit blurs between values. End state: the cell, `r1 is: 6`.

## S4. Unsafe functions, and a safe one around them (~3.3 min) *[pp. 375–377]*

**S4.1: A function with a contract**
- The second power: calling an unsafe function. It looks like any other function, with unsafe in front. That word means it has requirements the compiler can't check, and the caller must meet them. Call it outside a block, and you're told: call to unsafe function is unsafe and requires unsafe block. Writing the block says: I've read the rules, and I'm keeping them. Inside an unsafe function, an unsafe action still needs its own block, and the compiler warns if it's missing.
- *On screen:* `unsafe fn dangerous() {}` and its call in a block; the E0133 message as rustc prints it; small, the warning's note ``an unsafe function restricts its caller, but its body is safe by default`` (*for example*, *output trimmed*).

*Animation, slide S4-1*
- The sealed function card from the rack, `dangerous`, waits inside the fence. A call arrives at the gate from outside; on "requires unsafe block", the gate stays shut and the message types in.
- On "I've read the rules", the permit's first appearance: a cream card with a red stripe is held up at the gate, a line of small print, *requirements: see the documentation*, and a signature is written across it. The permit is clipped to the gate, which opens.
- On "still needs its own block", the card's seal faces out, toward callers; inside it, a single line has a small fence of its own drawn round it. End state: the clipped permit, the open gate.

**S4.2: One slice, two halves**
- Now a function you'd actually need. The standard library has a method called split at mut. It takes one mutable slice and an index, and gives back two mutable slices: everything before the index, and everything from it on. Split six numbers at three, and you get one, two, three, and four, five, six, both changeable at once. Let's write our own.
- *On screen:* the call `r.split_at_mut(3)` and the two `assert_eq!`s; printed (*for example*), `a = [1, 2, 3], b = [4, 5, 6]`.

*Animation, slide S4-2*
- The six numbers again, as tiles on a draughtsman's rule. On "and an index", a small gold caret, `3`, slides along the rule's edge and stops between the third and fourth tiles.
- On "both changeable at once", the left three tiles lift a little and turn blue, the right three lift and turn teal: two separate pieces, each with its own handle.
- End state: two lifted pieces, the caret between them, the printed line.

**S4.3: The plain attempt**
- In safe Rust it looks like two lines. Check the index is in range, then return the part before the middle and the part after it. The compiler refuses: cannot borrow star values as mutable more than once at a time. All it sees is two mutable borrows of the same slice. That they don't overlap is something it can't work out. It even suggests using split at mut, which is what we're writing.
- *On screen:* the safe `split_at_mut`; the E0499 message with its three labels and the line ``= help: use `.split_at_mut(position)` to obtain two mutable non-overlapping sub-slices``.

*Animation, slide S4-3*
- The slice is now a single hanging sheet of cloth with the six numbers printed across it, pinned along its top edge. On "two mutable borrows", two labels, `&mut values[..mid]` and `&mut values[mid..]`, are pinned to its hem, and both pins go into the same single sheet.
- On "it can't work out", the message's second underline is drawn on the code card in time with a red seam that appears on the sheet's whole width: one sheet, borrowed twice.
- On "It even suggests", the help line types in, and its suggestion is underlined. End state: one sheet, two labels on it, the message.

**S4.4: Cut it yourself**
- So we use unsafe. Get the length. Get a raw pointer to the first element, with as mut ptr. Keep the check that the middle is in range. Then, in an unsafe block, make two slices from raw parts: one that starts at the pointer and is middle items long, and one that starts middle items further on and takes the rest. Both calls are unsafe: from raw parts mut trusts the pointer and the length, and add trusts that the new address is still inside.
- *On screen:* the unsafe `split_at_mut` in full; the lines `as_mut_ptr`, `assert!`, `from_raw_parts_mut(ptr, mid)` and `ptr.add(mid)` lit in turn.

*Animation, slide S4-4*
- Rapier cloth carrying code, cut (untried): the same sheet, the numbers printed on it as its texture. On "a raw pointer to the first element", a brass pin is pushed into the top-left corner, labelled `ptr`.
- On "middle items long", a blade is drawn down the cloth between 3 and 4 (`cutSoftBody` along the grid). The right half sags, then on "middle items further on" a second pin, `ptr.add(mid)`, catches its corner, so it hangs on its own. The halves swing apart and settle.
- End state: two sheets on two pins, labelled `a` and `b`. The physics is only for the look; the halves shown are the real output.

**S4.5: Split at seven** *(pause beat)*
- Its signature has no unsafe, and that's fine, because every pointer it makes comes from the slice it was given, and the check keeps the middle in range. That's a safe abstraction: unsafe inside, and no way to misuse it from outside. So here's the test. Call it on our six numbers, but split at seven. What happens?
- 4 s.
- It panics: assertion failed. A clean stop, before any pointer is made. Without that line, this debug build still stops, but only because a subtraction overflows. A release build skips that check, and the slices could run past the end. A safe function must be safe for every argument, not only the sensible ones. That property is called soundness.
- *On screen:* `split_at_mut(&mut v, 7)`; then ``panicked at src/main.rs:10:5:`` / ``assertion failed: mid <= len``; then, without the `assert!` (*for example*), ``attempt to subtract with overflow``.

*Animation, slide S4-5*
- P02 wall: the six tiles stand in a row on the ground, and at their end, where the vector stops, a striped wall stands labelled `assert!(mid <= len)`. A metal ball labelled `7` rests at the start of the row. Stillness; the question and the ring.
- On "It panics", the ball rolls along the row and strikes the wall, which holds; the ball drops dead at its foot as the panic message types in.
- On "Without that line", the wall is replaced by a low, thin course of bricks labelled *debug build only*; the ball strikes again and the course bursts outward (`setCcdEnabled` on the ball), and the ball rolls on into the dark past the end of the row. The physics is only for the look.
- End state: the rubble, the ball in the dark, the word *soundness*.

**S4.6: Ten thousand items nobody owns**
- Compare that with this. Take an arbitrary address, and ask from raw parts mut for ten thousand numbers there. We don't own that memory, and nothing says there are numbers in it, so making the slice is already undefined behaviour. On this machine, the slice is made without complaint, and its length prints. The moment we read the first item, the program is killed: segmentation fault.
- *On screen:* the code, with two added `println!`s (*for example*); the output `made a slice of 10000 items`, then the shell's `Segmentation fault: 11`.

*Animation, slide S4-6*
- In the dark past the yard, a long row of ghost cells is drawn outward from `0x01234`, ten thousand of them at a scale where they blur into a road; the first line prints, untroubled.
- On "read the first item", `lightning` (its only use): a bolt leaves the `values[0]` read in the code card and strikes the first ghost cell. The arc flash whitens the frame for two frames, and the terminal window goes dark except for the shell's last line.
- End state: a dark terminal, `Segmentation fault: 11`.

## S5. Other languages (~1.5 min) *[pp. 377–378]*

**S5.1: Calling C**
- Sometimes Rust has to call code in another language. The keyword extern sets that up: a foreign function interface, or F F I. Here we declare abs, from C's standard library. The quoted C names the application binary interface, the A B I: exactly how a call is made at the level of the machine. The block is marked unsafe, because Rust can't check C, so each call needs an unsafe block as well. It prints three. Leaving unsafe off the extern block is an error in itself.
- *On screen:* the `unsafe extern "C"` block and `main`; the output `Absolute value of -3 according to C: 3`; small, `error: extern blocks must be unsafe` (*for example*).

*Animation, slide S5-1*
- An interconnector: a high-voltage line leaves our yard over the fence and runs to a neighbouring yard labelled *C*, which has no fence of the same kind and no tags on its equipment. At the boundary a breaker plate reads `extern "C"`.
- On "exactly how a call is made", the line's two ends are shown to match: three conductors on each side, in the same order, labelled *arguments*, *return value*, *registers* (*illustration*).
- On "It prints three", a gold `-3` travels along the line to the far yard and a `3` comes back to the terminal. End state: the line, the breaker plate, the output.

**S5.2: Safe by your say-so**
- Some foreign functions are perfectly safe to call. abs takes any i32 and touches no memory. Inside an unsafe extern block, everything is unsafe by default, but you can mark one function with the safe keyword, and then calling it needs no block. But writing safe doesn't make it safe. It's a promise you make to Rust, and keeping it is your job.
- *On screen:* the block with `safe fn abs(input: i32) -> i32;`; `main` with no `unsafe`; the same output.

*Animation, slide S5-2*
- The extern block's card, every line in the yard's amber, the sign of *unsafe by default*. On "mark one function with the safe keyword", `invert` (its only use) flips that one line alone: its amber ground turns to the ordinary blue of safe code, the opposite of the block around it.
- On "a promise you make", a permit (recurring) is clipped to the flipped line, and the signature written across it is *yours*. End state: one blue line in an amber block, with a permit.

**S5.3: Calling Rust from C**
- It works the other way too. Put extern C in front of a Rust function, and C code can call it, once it's built as a library. Normally the compiler mangles names, adding information, so ours becomes a long string like this. C needs the plain name, so we switch that off with no mangle. That's unsafe in its own way, because two libraries could export the same name. So the attribute itself is written unsafe, no mangle. Linked into a small C program, it prints its line.
- *On screen:* `#[unsafe(no_mangle)] pub extern "C" fn call_from_c()`; the C `main`; the output `Just called a Rust function from C!`; an ordinary function's symbol, `__RNvCs…_9u_mangled11call_from_c`, against `_call_from_c`. Small: `#[no_mangle]` alone, ``error: unsafe attribute used without unsafe`` (*for example*).

*Animation, slide S5-3*
- A name tag reading `call_from_c` is fed through a stamping press and comes out longer: `__RNvCs…_9u_mangled11call_from_c`, the extra characters in slate around the name.
- On "switch that off", the attribute `#[unsafe(no_mangle)]` is set above the function, and the next tag comes out of the press unchanged, `_call_from_c`. On "two libraries could export the same name", a second identical plain tag slides in beside it from another crate's box, and the two overlap.
- On "it prints its line", a C program's card calls across and the green line prints. End state: the long tag, the plain tag, the output.

## S6. Globals (~1.5 min) *[pp. 378–380]*

**S6.1: A global, at one address**
- The third power is about global variables. In Rust they're called static variables. This one holds a string slice, hello world. A reference stored in a static must live as long as the program, and the compiler works that out for you. Reading an immutable static is safe. How is it different from a constant? A static has one fixed address, and every use reads that same place. A constant may be copied into each place it's used.
- *On screen:* the `HELLO_WORLD` program and `value is: Hello, world!`; "static: one fixed address"; "const: may be copied where it's used".

*Animation, slide S6-1*
- Three places in the code that use the value are drawn as three small sockets along the bottom. On "one fixed address", a single cell above, with its address in gold, sends a wire down to each of the three sockets: one source, three wires.
- On "A constant may be copied", the cell is relabelled `const`, and instead of wires, three copies of it are printed straight into the three sockets, and the cell above fades.
- End state: both versions side by side.

**S6.2: A global you can change**
- A static can also be mutable, and then reading or writing it is unsafe. Why? Any thread can reach a global, and two threads changing it at once is a data race. Here, COUNTER starts at zero, and add to count adds to it. It's single threaded, so it prints three. But add to count is marked unsafe, and above it is a comment starting with SAFETY, which tells callers the rule: only from one thread at a time. Writing that comment, on every unsafe function and every unsafe block, is the custom.
- *On screen:* the `COUNTER` program; output `COUNTER: 3`; small, ``error[E0133]: use of mutable static is unsafe and requires unsafe block`` (*for example*, *output trimmed*).

*Animation, slide S6-2*
- The doc comment above `add_to_count` lifts off the code card and becomes a permit (recurring), its red stripe at the top; its words are written onto the card as they're spoken: *only from one thread at a time*.
- The permit is clipped to the gate of a small fenced counter in the yard, `COUNTER`, showing `0`. On "it prints three", one thread figure passes the gate and the counter rolls to `3`.
- On "the custom", the comment inside `main`, `// SAFETY: …`, is shown to carry its own small permit. End state: two permits, the counter at 3.

**S6.3: Not even a reference**
- Printing COUNTER directly would quietly take a reference to it, and the compiler denies that: creating a shared reference to mutable static. So this program reads through a raw pointer, with ampersand raw const. Better still, where you can, use the thread-safe types, like a mutex, and let the compiler check for you.
- *On screen:* `println!("COUNTER: {}", COUNTER);` and its error, *output trimmed*; then `*(&raw const COUNTER)`.

*Animation, slide S6-3*
- The `println!` line, with a cutaway: the line's text slides apart and shows, in slate between the words, the `&COUNTER` it takes behind the scenes (*illustration*).
- On "the compiler denies that", that hidden `&` turns red and the error's caret lands under `COUNTER`. On "reads through a raw pointer", the hidden reference is swapped for `&raw const`, the line closes up, and `COUNTER: 3` prints.
- End state: the working line, the error beside it, dim.

## S7. Unsafe traits and unions (~1.0 min) *[p. 380]*

**S7.1: A promise in an impl**
- The fourth power: implementing an unsafe trait. A trait is unsafe when it comes with a rule the compiler can't check. You declare it with unsafe trait, and each implementation must say unsafe impl: I promise my type keeps the rule. Forget the word, and you're told the trait requires an unsafe impl declaration. Send and Sync are two such traits. A struct holding a raw pointer isn't Send, so it can't move to another thread. If you've checked that it's fine, unsafe impl Send is how you say so.
- *On screen:* `unsafe trait Foo` and `unsafe impl Foo for i32`; the E0200 headline (*for example*); ``error[E0277]: `*mut i32` cannot be sent between threads safely``, ``note: required because it appears within the type `Shared` ``, *output trimmed*; `unsafe impl Send for Shared {}` (*for example*); the program then runs: `null? false`.

*Animation, slide S7-1*
- A struct crate, `Shared`, waits at a loading bay marked `thread::spawn`. Its contents are seen through the slats: one amber arrow, `*mut i32`. On "isn't Send", the bay's barrier stays down and the E0277 headline types in.
- On "unsafe impl Send", a permit (recurring) is stapled to the crate's side, reading *checked: only one thread uses the pointer*, signed. The barrier lifts and the crate rolls through; `null? false` prints on the far side.
- End state: the crate across, its permit on its side.

**S7.2: One slot, two readings**
- The fifth: reading a field of a union. A union looks like a struct, but all its fields share the same memory, and only one of them is meant to be there at a time. They're mostly for talking to C. Rust can't know which field was written last, so reading any field is unsafe. Store one point oh as a float, read it back as a u32, and you get its raw bits as a number.
- *On screen:* `union IntOrFloat { i: u32, f: f32 }` and the read in a block; output `1.0 as bits: 0x3f800000`; small, ``error[E0133]: access to union field is unsafe and requires unsafe block``. *For example.*

*Animation, slide S7-2*
- One four-byte slot, with two outlines laid over it: `i: u32` in teal, `f: f32` in gold. On "only one of them is meant to be there", the gold outline fills as `1.0` is stored.
- On "Rust can't know which field was written last", the fill fades back to plain bits, and `roughenEdges` (its only use) makes the slot's border ragged: from outside, its shape isn't known.
- On "read it back as a u32", the teal outline is chosen, the border sharpens to it, and the four bytes are read out as `0x3f800000`. End state: a sharp teal slot, the hex value.

## S8. Checking your work (~1.4 min) *[pp. 380–382]*

**S8.1: Miri**
- So who checks the five powers? Mostly you, but there's help. Miri is an official Rust tool for finding undefined behaviour. The borrow checker is a static tool: it judges code without running it. Miri is dynamic: it runs your program, or your tests, and checks each step against the rules as it happens, for example, reading through a pointer that dangles. It needs a nightly build of Rust.
- *On screen:* "static: judged before it runs"; "dynamic: checked while it runs"; the commands `cargo +nightly miri run` and `cargo +nightly miri test`, labelled *not run here*.

*Animation, slide S8-1*
- Left: the borrow checker as a reading lamp over a still code card, steady light. Right: the same program as a moving marker running along a track of its steps.
- On "checks each step", each step the marker passes gets a small tick. On "reading through a pointer that dangles", the marker reaches an amber step and `exposure` (its only use) fires like a flash: the frame blows out white for an instant and settles back, leaving that step frozen and outlined in red (*illustration*).
- End state: a lamp on the left, a frozen run on the right with one red step.

**S8.2: Only what runs**
- Miri has a limit. It only sees code that actually runs. A mistake on a path your tests never take stays hidden. So if Miri finds a problem, there's a bug. If it finds nothing, that doesn't prove there isn't one. Use it together with good tests. Rust's official guide to unsafe code, the Rustonomicon, goes deeper.
- *On screen:* "finds a problem ⇒ there's a bug"; "finds nothing ⇒ not a proof".

*Animation, slide S8-2*
- MeshSurfaceSampler (untried, wrapped in `withSeed`): the program's possible runs drawn as one gently curved surface, *every run*. Test runs are scattered over it as points by the sampler, a few dozen, and each lights green as Miri checks it.
- On "a path your tests never take", a thin red crack is revealed in the surface, lying between the points; no point is on it, and it stays unlit while the camera drifts past.
- End state: a surface with green points and one unlit crack, the two lines.

**S8.3: Which need the block?** *(pause beat)*
- Time to check yourself. Five lines. Make a raw pointer to a variable. Read through that pointer. Call our split at mut. Read the static hello world. And add one to COUNTER, the mutable static. Which of them need an unsafe block?
- 4 s.
- Two. Reading through the pointer, and changing COUNTER. Making a pointer is safe. Our split at mut is a safe function, whatever it does inside. And an immutable static is safe to read.
- *On screen:* the five lines of code (*for example*); then two of them marked.

*Animation, slide S8-3*
- The five lines stand in a column outside the fence. Stillness; the question and the ring.
- On "Two", those two lines slide through the gate into the yard. On "Making a pointer is safe", "a safe function", "safe to read", each of the other three gets a small blue check and stays where it is.
- End state: two lines inside, three outside.

## S9. Close (~0.4 min) *[pp. 374, 382]*

**S9.1: Your word for it**
- Unsafe Rust isn't a switch that turns the checks off. It's five specific things the compiler can't verify, and a marked place where you say that you have. Keep those places small. Wrap them in functions that are safe for every argument. Write down, in a SAFETY comment, why each one is fine. When the compiler takes your word for it, make sure your word is good.
- *On screen:* "five powers · small blocks · safe wrappers · SAFETY comments".

*Animation, slide S9-1*
- The substation from the title (callback to S0-2), at dawn. The gate is shut; the permits from S4-1, S5-2, S6-2 and S7-1 hang in a row on the board beside it.
- On "Wrap them in functions", a cable leaves the yard under the fence and the town beyond lights up, street by street, none of it inside the fence. End state: the closed gate, the permits, a lit town, the four phrases.

---

# PART 2 · *Say Which One* (~12 min)

*Effects:* `vibrance` (S2-3), `rings` (S3-2), `pattern` (S4-2), `dropShadow` (S4-3), `flannel` (S5-2), `halftoneLinearGradient` (S5-3). *JS devices:* D09 bundle (S1-3); K04 boil (S3-1); untried: CCDIK arm (S3-6); T17 effect over 3D, with `halftoneLinearGradient` (S5-3). *World:* a picture framer's workshop.

## S0. Cold open (~0.6 min) *[pp. 385–386]*

**S0.1: Three ways to fly**
- Here's a person who can fly in three different ways. As a pilot. As a wizard. And on their own, by waving their arms very hard. In Rust that's one type with three methods, all called fly: two from traits, one of its own. Write person dot fly, and one of them runs. Which one? And how do you ask for the other two? That question, and a few others like it, come up once traits do more than the basics.
- *On screen:* `person.fly()`; three captions: "as a pilot", "as a wizard", "on their own".

*Animation, slide S0-1*
- One call, `person.fly()`, sits at the left. Three doors stand at the right, with a captain's cap over the first, a pointed hat over the second, and nothing over the third.
- On "one of them runs", a single line leaves the call and stops at a fork in front of the three doors, trembling between them. On "how do you ask for the other two", the two hatted doors stay shut.
- End state: one call, a fork, three doors.

**S0.2: Title**
- Title "Say Which One"; subtitle "traits beyond the basics".
- *On screen:* the title card.

*Animation, slide S0-2*
- A framer's workbench under a lamp: a mount board, a mitred corner, a rule in millimetres. The title is a print laid face down on the board.
- It's turned face up and slipped into an empty frame, which is squared with a soft click. Nothing else moves.

## S1. Associated types (~1.7 min) *[pp. 382–383]*

**S1.1: A placeholder in a trait**
- A quick reminder: a trait lists methods a type can have, and an impl block, short for implementation, fills them in for one type. A trait can also have an associated type: a placeholder for a type, which its methods can use in their signatures. Each implementation says what the placeholder really is. You've met one already. The Iterator trait has a type called Item, and its next method returns an option of Self Item: whatever this iterator hands out.
- *On screen:*
  ```rust
  pub trait Iterator {
      type Item;

      fn next(&mut self) -> Option<Self::Item>;
  }
  ```

*Animation, slide S1-1*
- The trait types on. `type Item;` is drawn as an empty, dashed slot in the line, the width of a type name.
- On "its methods can use", a thread runs from that slot to `Self::Item` inside `next`'s return type, and that spot takes on the same dashed outline: the same hole, seen from two places.
- End state: the trait with two linked empty slots.

**S1.2: Filling it in**
- Here's a counter that counts from one to five. Its implementation says type Item equals u32, and from then on, next returns an option of u32. Ask for the first one: Some of one. Add up the rest: fourteen. The associated type is now part of the deal: every implementation must name one. Leave it out, and the compiler says so: not all trait items implemented, missing Item.
- *On screen:* `impl Iterator for Counter { type Item = u32; fn next … }` (*for example*: the source leaves the body out); output `Some(1)`, `the rest add up to 14`; small, the E0046 headline.

*Animation, slide S1-2*
- The trait from S1-1 above, `impl Iterator for Counter` below. On "type Item equals u32", a teal `u32` tile drops into the dashed slot, and in the same instant the linked slot in `next` fills too.
- On "Some of one", "fourteen", the output prints; the numbers 2, 3, 4, 5 slide together into `14`.
- On "Leave it out", the tile is lifted back out, both slots go hollow, and the E0046 headline appears under the `impl` line. End state: the tile back in place, the output.

**S1.3: Two iterators in one** *(pause beat)*
- Why not make it a generic trait instead, Iterator of T? Then Counter could implement it twice: once for u32, and once for String. Here's that version, with both. Now the question. Does let n equal counter dot next compile?
- 4 s.
- No. Type annotations needed: two implementations fit, and the compiler can't tell which you mean. You'd have to say the type at every call. With an associated type, a type can implement the trait only once, so there's one answer, and you never have to say it. Write a second implementation, and it's an error: conflicting implementations.
- *On screen:* the generic trait and its two `impl`s (*for example*); `let n = counter.next();`; then the E0283 message, *output trimmed*; then the E0119 headline.

*Animation, slide S1-3*
- D09 bundle, built from the calls: a ring with eight `counter.next()` call sites spread round its left half, and the two implementations, `Iterator<u32>` and `Iterator<String>`, as two nodes on its right. Every call site is joined to both nodes by thin straight links, a criss-crossing tangle. Stillness; the question and the ring.
- On "two implementations fit", each call site's two links flicker alternately, unable to choose. On "With an associated type", the `String` node fades, the generic trait card is swapped for the one with `type Item`, and the links draw in (`curveBundle.beta` from 0 to 0.92) to one smooth cable into `impl Iterator for Counter`.
- End state: one cable, one implementation, the E0119 headline beside it.

## S2. Operators, and default type parameters (~2.4 min) *[pp. 383–385]*

**S2.1: Teaching plus**
- Rust won't let you invent new operators. But the ones it has, like plus, each come with a trait in the standard library, under std ops. Implement the trait for your type, and the operator works on it. That's called operator overloading. Here, Add for a Point: add the two points' x coordinates, and their y coordinates. One, zero plus two, three gives three, three. Without the implementation, the compiler says: cannot add Point to Point.
- *On screen:* `impl Add for Point` with `type Output = Point;` and `fn add`; the `assert_eq!`; printed (*for example*) `Point { x: 3, y: 3 }`; small, the E0369 headline (*for example*).

*Animation, slide S2-1*
- The expression `Point { x: 1, y: 0 } + Point { x: 2, y: 3 }` types in. On "each come with a trait", the `+` sign is lifted and turned over like a coin: on its back is written `Add::add`.
- On "Implement the trait", the `impl` card slides under the `+`, and the coin drops back into place on top of it. On "three, three", the two points' fields slide together pairwise, 1 with 2, 0 with 3, and the result prints.
- End state: the expression, the card beneath its plus, the output.

**S2.2: Inside Add**
- Here's how Add is defined. Two things are new. Output is an associated type: what the sum turns out to be. And Rhs, short for right-hand side, is a type parameter with a default: Rhs equals Self. If you don't say what goes on the right of the plus, it's the same type as on the left. That's why our Point implementation didn't mention it. This is called a default type parameter.
- *On screen:*
  ```rust
  trait Add<Rhs=Self> {
      type Output;

      fn add(self, rhs: Rhs) -> Self::Output;
  }
  ```

*Animation, slide S2-2*
- The definition types on. On "Output is an associated type", `type Output;` takes the same dashed outline as `Item` did, brief and small. On "Rhs equals Self", `=Self` is drawn as a tag hanging from `Rhs`, and a thin line from the tag runs to `rhs: Rhs` in the method.
- On "That's why our Point implementation didn't mention it", `impl Add for Point` slides in below; its missing angle brackets are shown as an empty pair, and the `Self` tag drops into them, reading `Point`.
- End state: the definition, its default tag, and the `impl` line with the default filled in.

**S2.3: Millimetres plus metres**
- Sometimes you want a different right-hand side. Two small structs: Millimeters, holding a number, and Meters, holding a number. Wrapping an existing type in a struct of one field like this is called the newtype pattern. Implement Add of Meters for Millimeters, and you can add metres to millimetres, with the conversion done for you. Five hundred millimetres plus two metres: two thousand five hundred millimetres.
- *On screen:* `struct Millimeters(u32); struct Meters(u32);`, `impl Add<Meters> for Millimeters`; `Millimeters(500) + Meters(2)` and `2500 mm` (*for example*).

*Animation, slide S2-3*
- A framer's steel rule lies along the bottom, marked in millimetres along one edge and metres along the other. The two structs sit above it in muted, drained colours, together with the `impl` line.
- On "Add of Meters", `vibrance` (its only use) rises on the one place where this `impl` differs from the default: the `Meters` inside the angle brackets comes up into full orange, while everything left at its default stays muted.
- On "two thousand five hundred", a 500 mm marker and a 2 m marker are laid end to end on the rule and their total, `2500 mm`, prints. End state: the rule with the total, one vivid type parameter.

**S2.4: The other way round** *(pause beat)*
- So millimetres plus metres works. What about metres plus millimetres? Does that compile?
- 4 s.
- No. Cannot add Millimeters to Meters. We wrote one implementation: Millimeters on the left, Meters on the right. The other order is a different implementation, and nobody wrote it. The compiler even notes that an implementation of Add of Millimeters might be missing for Meters.
- *On screen:* `let total = Meters(2) + Millimeters(500);`; then the E0369 message, *output trimmed*.

*Animation, slide S2-4*
- The line of code, with the two values as two blocks on either side of the `+`: an orange metre block on the left, a blue millimetre block on the right. Stillness; the question and the ring.
- On "We wrote one implementation", the `impl Add<Meters> for Millimeters` card is held up beside them, with a blue slot on its left and an orange slot on its right. It's offered to the blocks, and the colours don't line up; it's turned over and they still don't.
- End state: the mismatched card, the message.

**S2.5: What a default is for**
- Default type parameters are used in two ways. One is what Add does: the common case, two values of the same type, needs no extra words, and the rare case can still be customised. The other is growth. If you add a type parameter to a trait that's already in use, give it a default, and every existing implementation still compiles.
- *On screen:* "1: the usual case stays short"; "2: add a parameter without breaking anyone".

*Animation, slide S2-5*
- Two short scenes side by side. Left: a stack of `impl Add for …` cards, all written with no angle brackets, and one card with `<Meters>` sticking out of the stack a little: the rare case.
- Right: on "add a type parameter", a trait card gains `<T=…>`; below it, a row of older `impl` cards that were written before the change each get a green tick in turn, not one of them altered.
- End state: the two scenes, two lines.

## S3. Same name, different functions (~2.8 min) *[pp. 385–388]*

**S3.1: Three methods called fly**
- Nothing in Rust stops two traits from having a method with the same name, or one type from implementing both. Here, Pilot and Wizard each have a method called fly. Human implements them both. And Human also has a fly of its own, written in a plain impl block: a method that belongs to the type itself. Each does something different: the pilot says this is your captain speaking, the wizard says up, and the human waves their arms furiously.
- *On screen:* the two traits, `struct Human;`, the three `impl` blocks, each `fly` with its `println!`.

*Animation, slide S3-1*
- K04 boil: the human is a hand-drawn figure, sketched with Rough.js, whose lines quiver as the seed cycles every five frames. On "Pilot", a cap is sketched onto its head; on "Wizard", a pointed hat is sketched over that, then both are lifted off and hung on two pegs beside it.
- On "waves their arms furiously", the figure's two arms flap in wide arcs, the boiling line making them look frantic.
- The order ticket's first appearance, pinned to the bench: two boxes, *type* and *as trait*. *type* reads `Human`; *as trait* is empty. End state: the figure, two hats on pegs, the ticket.

**S3.2: The type's own comes first**
- Call person dot fly, and Rust picks the method that belongs to the type itself. It prints: waving arms furiously. If Human had no fly of its own, that call would be an error, multiple applicable items in scope, because both traits would fit and neither is closer.
- *On screen:* `let person = Human; person.fly();`; output `*waving arms furiously*`; small, the E0034 headline for the version with no `fly` of `Human`'s own (*for example*).

*Animation, slide S3-2*
- The three `impl` blocks are laid out on the bench at different distances from the call `person.fly()`: `impl Human` nearest, `impl Pilot for Human` and `impl Wizard for Human` further off, equally far.
- On "Rust picks", `rings` (its only use) spread outward from the call. The first ring reaches `impl Human` and stops; the line prints.
- On "If Human had no fly of its own", `impl Human` is lifted away and the rings run again; this time the next ring touches both trait blocks at the same instant, and the E0034 headline appears. End state: the two blocks touched together, the headline.

**S3.3: Naming the trait**
- To reach the other two, put the trait's name in front: Pilot, colon colon, fly, and pass a reference to the person. Wizard, colon colon, fly, the same. Run all three, and you get the captain, then up, then the arms. You could also write Human, colon colon, fly. That's the same as person dot fly, only longer. This works because fly takes self: the argument tells Rust which type, and the name tells it which trait.
- *On screen:* `Pilot::fly(&person); Wizard::fly(&person); person.fly();`; output: `This is your captain speaking.`, `Up!`, `*waving arms furiously*`.

*Animation, slide S3-3*
- The order ticket (recurring) is pinned over the first line. On "put the trait's name in front", `Pilot` is written in its *as trait* box; on "pass a reference to the person", the `&person` is followed down into its *type* box, which reads `Human`. Both boxes full, the captain's line prints.
- The same for `Wizard`: the cap on its peg is swapped for the hat, and `Up!` prints. On "the arms", the third line prints with the *as trait* box crossed through as not needed.
- End state: three lines of output, three tickets stacked, the last with one box.

**S3.4: No self to go by**
- Now a harder case. Associated functions that aren't methods have no self parameter. An animal shelter names every puppy Spot, so Dog has its own baby name function that returns Spot. Dog also implements an Animal trait, whose baby name says what any young dog is called: puppy. Call Dog, colon colon, baby name, and you get the shelter's answer: a baby dog is called a Spot. That's not what we wanted.
- *On screen:* `trait Animal { fn baby_name() -> String; }`, `impl Dog`, `impl Animal for Dog`; `Dog::baby_name()`; output `A baby dog is called a Spot`.

*Animation, slide S3-4*
- A shelter's kennel card hangs on the bench, with *Name: Spot* handwritten on it; beside it, a printed breed sheet headed `Animal`, with *young: puppy*.
- On "Call Dog, colon colon, baby name", a line from the call goes to the nearer of the two, the kennel card, and the output prints *Spot*. On "That's not what we wanted", the breed sheet's *puppy* is underlined.
- End state: the kennel card lit, the breed sheet waiting.

**S3.5: Which Animal?**
- So try the trick from before: Animal, colon colon, baby name. This time it doesn't compile: cannot call associated function on trait without specifying the corresponding impl type. With fly, the person we passed in told Rust the type. Here there's no argument at all, and other types could implement Animal too: a cat, a horse. Rust can't guess. The compiler even suggests the fix.
- *On screen:* `Animal::baby_name()`; the E0790 message, with its `help:` and the suggested line `<Dog as Animal>::baby_name()`.

*Animation, slide S3-5*
- The order ticket (recurring): *as trait* reads `Animal`, *type* is empty, and there's no argument line to follow into it.
- On "other types could implement Animal too", two more breed sheets, `Cat` and `Horse` (*illustration*), are pinned beside the dog's, each with its own *young:* line. A pointer from the call sweeps across the three and can't settle.
- On "suggests the fix", the help's `+++++++` marks type in under the suggested line, in green. End state: the ticket with one empty box, three sheets, the message.

**S3.6: Fully qualified**
- This is fully qualified syntax. In angle brackets, Dog as Animal: treat Dog as an Animal for this call. Then colon colon, baby name. Now it prints: a baby dog is called a puppy. In general, it's the type as the trait, then the function, then the arguments, starting with self if there is one. You could write every call this way. Normally Rust works most of it out for you, and you only spell it out when names clash and it can't.
- *On screen:* `<Dog as Animal>::baby_name()`; output `A baby dog is called a puppy`; the general form, `<Type as Trait>::function(receiver_if_method, next_arg, ...);`.

*Animation, slide S3-6*
- CCDIK arm (untried): a small jointed arm on the bench, the kind a framer uses to hold work, with its hand hovering over the three breed sheets. On "Dog as Animal", the order ticket's *type* box fills with `Dog`, and the arm's joints solve (`CCDIKSolver`) so the hand reaches straight to the dog's breed sheet and rests on *puppy*. The output prints.
- On "the type as the trait, then the function", the general form types in under it, and each of its parts lights as the arm's matching joint does: the type, the trait, the function.
- End state: the arm on the dog's sheet, the full ticket, the general form.

## S4. A trait that needs another (~1.9 min) *[pp. 388–389]*

**S4.1: Relying on Display**
- Sometimes one trait needs another. Say we want outline print: it prints a value inside a frame of asterisks. To do that, it needs the value as text, and the to string method comes with Display, the trait for printing a value for people to read. So we write OutlinePrint colon Display. That makes Display a supertrait of OutlinePrint: any type with OutlinePrint must have Display too, and in return, OutlinePrint's own code may use everything Display provides.
- *On screen:* `trait OutlinePrint: fmt::Display { fn outline_print(&self) { … } }` in full.

*Animation, slide S4-1*
- The trait card types on, with `: fmt::Display` written after its name in teal. On "OutlinePrint's own code may use", `self.to_string()` inside the body lights, and a thread runs from it up to `fmt::Display` in the header.
- On "any type with OutlinePrint must have Display too", a card labelled `Display` is set below the trait card, and the trait card sits on it like a picture on its easel.
- End state: OutlinePrint standing on Display.

**S4.2: The frame**
- Here's what it does. It turns the value into text, and measures it. Then it prints a row of asterisks four longer than the text, a row with a star at each end and spaces between, the text itself with a star and a space either side, another spacer, and the bottom row. For a point at one, three, that's ten asterisks wide. Leave out the colon Display, and the method to string can't be called on self: the compiler doesn't know it's printable.
- *On screen:* the framed `(1, 3)`, as printed; small, the E0599 headline for the version without the supertrait (*for example*).

*Animation, slide S4-2*
- The text `(1, 3)` lies on the mount board. On "four longer than the text", `pattern` (its only use) tiles a single asterisk along the top and bottom edges: the tile repeats until the row is exactly ten tiles long, and stops; it then tiles down the two sides.
- On "with a star and a space either side", one blank tile is left between the text and each side of the frame. The terminal prints the five rows in step.
- On "Leave out the colon Display", the text is lifted out of the frame, which collapses to nothing, and the E0599 headline appears. End state: the framed point and the headline.

**S4.3: Display first**
- Now put it on a Point that has no Display. The compiler refuses: Point doesn't implement Display, and it points at the supertrait: required by this bound in OutlinePrint. So we write Display for Point first: it prints the two coordinates in brackets, separated by a comma. With that in place, implementing OutlinePrint is one empty line, and outline print works.
- *On screen:* `impl OutlinePrint for Point {}`; the E0277 message, *output trimmed*; then `impl fmt::Display for Point` with its `write!`.

*Animation, slide S4-3*
- The OutlinePrint card hangs in the air above an empty space where `Display for Point` should be, and casts no shadow: there's nothing under it. The E0277 message types in.
- On "So we write Display for Point first", that card is set down beneath it, and `dropShadow` (its only use) gives the OutlinePrint card its shadow at last, falling on the Display card: it stands on something.
- On "one empty line", `impl OutlinePrint for Point {}` slides in and the framed `(1, 3)` prints again. End state: one card resting on the other, its shadow on it.

**S4.4: How wide?** *(pause beat)*
- One to work out. Call outline print on a point at minus ten, two hundred and fifty. How many asterisks are on the top line?
- 4 s.
- Fourteen. The text, bracket, minus ten, comma, space, two hundred and fifty, bracket, is ten characters long. Add four, for a star and a space on each side.
- *On screen:* `Point { x: -10, y: 250 }`; then the printed frame, 14 wide. *For example.*

*Animation, slide S4-4*
- The text `(-10, 250)` on the mount board, no frame yet. Stillness; the question and the ring.
- On "ten characters long", a hairline rule under the text ticks off its characters one by one, 1 to 10, each tick under one character, including the space. On "Add four", two ticks are added at each end, a star and a space on each side, in another colour: 14.
- The printed frame drops round it. End state: the frame, the count, `14`.

## S5. A wrapper of your own (~1.9 min) *[pp. 389–390]*

**S5.1: The orphan rule**
- Here's a limit you may have hit. You can implement a trait on a type only if the trait, or the type, or both, belong to your crate. That's the orphan rule, and it stops two crates from writing clashing implementations of the same pair. So you can't implement Display on a vector of strings: both come from the standard library. The compiler says: only traits defined in the current crate can be implemented for types defined outside of the crate. It also says what to do: define a new type.
- *On screen:* `impl fmt::Display for Vec<String>`; the E0117 message, *output trimmed*, with ``= note: define and implement a trait or new type instead``.

*Animation, slide S5-1*
- Two boxes on the bench, labelled `std`: one holds `Display`, the other `Vec<String>`. A third box, *your crate*, is empty.
- On "only if the trait, or the type, or both", a short line tries to join `Display` to `Vec<String>` across the bench; it would have to pass outside *your crate*, and it's cut with a single snip as the E0117 message types in.
- On "define a new type", an empty frame is set into *your crate*. End state: two `std` boxes, one cut line, an empty frame of your own.

**S5.2: A wrapper of your own**
- So we make one. Wrapper is a tuple struct with one field: the vector. It's ours, so we can implement Display on it, and the implementation uses self dot zero, the vector inside, to join the strings with commas between square brackets. Print a wrapper around hello and world, and you get exactly that. This is the newtype pattern again: one thin wrapper, so that a type is local to your crate.
- *On screen:* `struct Wrapper(Vec<String>);` and `impl fmt::Display for Wrapper`; output `w = [hello, world]`.

*Animation, slide S5-2*
- The vector `["hello", "world"]` lies on the bench. On "Wrapper is a tuple struct with one field", a mount board is cut to its size and slid round it, and `flannel` (its only use) gives the board a soft woven texture, a wrapping, while the strings show through its window.
- On "self dot zero", a small arrow reaches through the window to the vector. On "you get exactly that", the line prints.
- End state: the vector in its mount, the output.

**S5.3: Gone by run time**
- Wrapping costs nothing while the program runs. The wrapper exists for the compiler, and is gone from the program it builds. On this machine a vector of strings is twenty-four bytes, and so is a Wrapper. The name newtype comes from the Haskell language.
- *On screen:* `Vec<String>: 24 bytes`, `Wrapper: 24 bytes` (*for example*).

*Animation, slide S5-3*
- T17 effect over 3D: a three.js mount, a thick board with bevelled edges, round a flat panel showing the vector, slowly turning. Over the 3D canvas, `halftoneLinearGradient` (its only use) prints the mount in dots that run from solid on the left to nothing on the right.
- On "gone from the program it builds", the gradient's two stops slide right to left across the mount, so the dots thin out until only the vector's panel is left, unchanged. The two sizes print as the mount vanishes, both `24`.
- End state: the vector alone, two equal sizes.

**S5.4: None of the methods**
- The price is elsewhere. Wrapper is a new type, so it has none of the vector's methods. Ask it for its length, and there's no method named len for Wrapper. You can write the ones you want, each passing the call on to self dot zero. Or implement Deref, which lets a Wrapper be used wherever the vector's methods are wanted: then length, indexing, everything works. And if you want to limit what callers can do, leave Deref out, and offer only the methods you choose.
- *On screen:* `w.len()` and the E0599 headline, with its help line ``w.0.len()``, *output trimmed*; then `impl Deref for Wrapper` (*for example*) and `w = [hello, world], with 2 items, first hello`.

*Animation, slide S5-4*
- The mount from S5-2 (callback), the vector visible through its window. The vector's own methods hang on a rail inside the window, `len`, `push`, `iter`, and many more, out of reach.
- On "there's no method named len", a call to `len` touches the mount's face and finds nothing. On "implement Deref", the window is fitted with a hinged glass door, and the call reaches through to the rail. On "offer only the methods you choose", the door is shut again, and two chosen handles are mounted on the frame's outside.
- End state: the mount with two outside handles, the output.

## S6. Close (~0.5 min) *[pp. 382–390]*

**S6.1: Say which one**
- So: an associated type lets a trait say what its implementations produce, once per type. A default type parameter keeps the common case short. When two functions share a name, the type's own comes first, a trait's name picks a trait, and the type as the trait picks exactly one. A supertrait lets one trait build on another. And a thin wrapper gets you past the orphan rule. When Rust can't tell what you mean, say which one.
- *On screen:* the order ticket, with both boxes filled: `Dog`, `Animal`; "say which one".

*Animation, slide S6-1*
- The bench, tidied: the counter's slot filled, the rule with its total, the framed point, the vector in its mount, each lit in turn as it's named.
- On "say which one", the order ticket (recurring) is pinned to the front of the bench with both boxes filled, and the boiling figure from S3-1 (callback) puts on the cap and stops waving. End state: the bench, the full ticket.

---

# PART 3 · *Behind a Pointer* (~11 min)

*Effects:* `contourLines` (S1-4), `colorCorrection` (S1-5), `cylinder` (S2-4), `liquidContours` (S3-1), `evolve` (S4-3), `radialProgressivePixelate` (S5-2). *JS devices:* T03 flythrough (S2-3); untried: Rapier balloon (S3-2); T12 toon (S4-2). *World:* a draper's shop.

## S0. Cold open (~0.6 min) *[pp. 393–394]*

**S0.1: One ampersand**
- Try this: let s1, of type str, equal "Hello there!" The compiler refuses. The size for values of type str cannot be known at compilation time. But you've written ampersand str, with one ampersand in front, a hundred times, and it's always been fine. What does that one character change? That's one of several corners of Rust's types where a type means more, or less, than it seems.
- *On screen:* `let s1: str = "Hello there!";`; the E0277 headline; then `let s1: &str = "Hello there!";` with a green tick.

*Animation, slide S0-1*
- The line types on and the headline appears under it in red. On "with one ampersand in front", a single `&` is set into the type like a key into a lock, and the red line clears to a green tick.
- On "a type means more, or less, than it seems", the `&` is picked up again and turned in the light: plain, small, and the whole difference. End state: the corrected line.

**S0.2: Title**
- Title "Behind a Pointer"; subtitle "newtypes, aliases, the never type, unsized types, and functions as values".
- *On screen:* the title card.

*Animation, slide S0-2*
- A draper's shop at opening time: bolts of cloth on a long shelf, each with a paper ticket pinned to its end. The title is printed on the ticket of the bolt nearest us.
- The bolt is drawn a hand's width out of the shelf so the ticket can be read. Nothing else moves.

## S1. A new type, or a new name (~2.4 min) *[pp. 390–392]*

**S1.1: Units in the type**
- A newtype is a struct with one field that wraps an existing type: Millimeters around a number, Meters around another. The point is that they're different types. Write a function that takes Millimeters, and you can't hand it Meters by mistake: expected Millimeters, found Meters. You can't hand it a plain number either. The unit is part of the type, and the compiler checks it everywhere.
- *On screen:* `fn cut_to(length: Millimeters)`; `cut_to(Meters(2))` and the E0308 message, *output trimmed*; `cut_to(2)` and its `help: try wrapping the expression in `Millimeters``. *For example.*

*Animation, slide S1-1*
- A cutting table with a slot along its edge cut to one shape, a blue millimetre ticket. On "Millimeters", a blue ticket marked `1500` drops into the slot, and a cut is made at 1500 mm.
- On "found Meters", an orange ticket marked `2` is offered; its shape doesn't fit the slot and it's turned away, the message appearing beside it. On "a plain number", a bare `2` with no ticket at all is offered and falls through, and the help line suggests the wrapping.
- End state: one cut, two refusals.

**S1.2: Hiding the insides**
- A newtype can also hide how something works. Say People wraps a hash map from numbers to names. Its public methods let you add a name and count them. Nobody using it knows that each name gets a number inside, so that can change later without breaking anyone. Add two people, and it says two people.
- *On screen:* `pub struct People { names: HashMap<i32, String>, next_id: i32 }`, `add`, `count`; output `2 people`. *For example.*

*Animation, slide S1-2*
- A shop's customer book, closed: on its cover, only two openings, *add a name* and *how many?*. On "each name gets a number inside", the cover turns transparent for a moment: inside, `1 → Ada`, `2 → Grace` (*illustration*). Then it turns solid again.
- On "two people", a name is posted through the first opening, then another, and the second opening shows `2`. End state: a closed book, two openings.

**S1.3: Another name for the same type**
- A type alias is something else. Type Kilometers equals i32 gives i32 a second name, nothing more. It isn't a new type. So you can add a Kilometers to an i32, five and five, and get ten, and pass either to anything that takes the other.
- *On screen:*
  ```rust
  type Kilometers = i32;

  let x: i32 = 5;
  let y: Kilometers = 5;

  println!("x + y = {}", x + y);
  ```
  output `x + y = 10`.

*Animation, slide S1-3*
- Two tickets, `i32` and `Kilometers`, are pinned one above the other to the same bolt of cloth, not to two bolts. On "five and five", a length of 5 is drawn off under each ticket, from the same bolt, and the two lengths are laid end to end: 10.
- End state: one bolt with two tickets, the output.

**S1.4: Miles for kilometres** *(pause beat)*
- So here's a function that takes Kilometers. And here's a second alias, Miles, also i32. Pass it a distance in Miles. Does that compile?
- 4 s.
- Yes, and it runs: driving twenty-six kilometres. Both names mean i32, so the compiler sees no difference, and catches no mistake. That's the trade. A newtype keeps values apart. An alias only renames.
- *On screen:* `type Miles = i32;`, `fn drive(distance: Kilometers)`, `drive(home)`; then the output `driving 26 km`. *For example.*

*Animation, slide S1-4*
- A survey map of a single hill, drawn with `contourLines` (its only use): its own rings of level lines fill the frame. Stillness; the question and the ring.
- On "Both names mean i32", three flags are planted on the same summit, labelled `i32`, `Kilometers` and `Miles`: three names, one hill. The contour lines don't change by one line.
- On "A newtype keeps values apart", a second hill is sketched beside it with its own flag, `Millimeters`. End state: three flags on one summit, one on another.

**S1.5: A name for a long type**
- What aliases are good for is cutting repetition. Box of dyn Fn, plus Send, plus tick static, is a long type to repeat in every signature, and easy to get wrong. Give it a short name: Thunk, a word for code that's stored to run later. Every place that used the long type now reads Thunk, and means exactly the same.
- *On screen:* the three uses of `Box<dyn Fn() + Send + 'static>`; then `type Thunk = Box<dyn Fn() + Send + 'static>;` and the same three uses with `Thunk`; output `hi`, `hello from a thunk` (*for example*: the source leaves the bodies out).

*Animation, slide S1-5*
- Three signatures, each carrying the long type, are shown in a dull, low-contrast grade, hard on the eye. On "Give it a short name", the alias line is written above them.
- On "now reads Thunk", each long type collapses to the one word, left to right, and `colorCorrection` (its only use) brings the three lines up together from the dull grade to clean contrast and full colour.
- End state: the alias and three short, clear signatures.

**S1.6: One error type, filled in**
- The standard library does the same with Result. Many functions in its i o module return a Result whose error is always an i o Error. So the module defines its own Result of T, with the error type filled in. You write i o Result of unit, and it's still an ordinary Result: the same methods, and the question mark operator works on it as before.
- *On screen:* `type Result<T> = std::result::Result<T, std::io::Error>;`; the `Write` trait's four methods before and after; `io::Result<()>` passed to a plain `Result<(), io::Error>`, printing `Ok(())` (*for example*).

*Animation, slide S1-6*
- The four method signatures of `Write`, each ending in `Result<…, Error>`. On "with the error type filled in", the four `Error`s lift out together into one alias card above, and each signature closes up to `Result<…>`.
- On "it's still an ordinary Result", a value from one function slides into a variable typed with the long form, and fits. End state: the alias, four short signatures.

## S2. The never type (~2.2 min) *[pp. 392–393]*

**S2.1: A type with no values**
- Rust has a type written as an exclamation mark, called the never type. In type theory it's the empty type, because it has no values at all. It goes where a return type goes, for a function that never returns: bar, returning never. Since you can't make a value of it, a function like that can't finish normally. Give bar an empty body, and it's an error: expected never, found unit.
- *On screen:* `fn bar() -> ! { … }`; with an empty body (*for example*), the E0308 message: ``expected `!`, found `()` ``.

*Animation, slide S2-1*
- A row of shelves, one per type, each with a few sample values on it: `bool` with two, `u8` with its long row, `()` with one. The last shelf is labelled `!` and is bare.
- On "can't finish normally", a function card `bar` is drawn with its return arrow running toward the `!` shelf; with the empty body, the arrow arrives carrying `()`, finds no matching value to set down, and turns red with the message.
- End state: the shelves, the empty one, the message.

**S2.2: Every arm, one type**
- What good is it? Here's a rule: every arm of a match must produce the same type. One arm giving five and another giving hello is an error: match arms have incompatible types. But a common way to read a number in a loop has an arm that ends in continue. One arm gives a u32, the other gives continue. And that compiles. So what type is continue?
- *On screen:* the `match` with `5` and `"hello"`, and the E0308 message; then
  ```rust
  let guess: u32 = match guess.trim().parse() {
      Ok(num) => num,
      Err(_) => continue,
  };
  ```

*Animation, slide S2-2*
- The first `match` as two arms feeding one funnel into `let guess`. The funnel is shaped like an integer; the `5` slides in, the `"hello"` jams at the mouth, and the message's labels appear on the two arms.
- On "an arm that ends in continue", the second `match` replaces it: `num` slides into the funnel; the `continue` arm is drawn with a question mark where its value should be. End state: the two matches, one question.

**S2.3: Which guesses?** *(pause beat)*
- The answer is: continue has the never type. It doesn't produce a value. It jumps back to the top of the loop. Here's that loop, reading four bits of text, ten in words, seven with spaces round it, minus three, and forty-two, turning each into a u32, and printing it. Which guesses get printed?
- 4 s.
- Seven, and forty-two. The word ten isn't a number. The spaces round seven are trimmed. And minus three isn't a u32, which can't be negative. For the two failures, continue skips the rest of the loop, so guess is never assigned. That's why the match can be a u32: a never value can take the place of any type, because it never actually arrives.
- *On screen:* the loop over `["ten", "  7 ", "-3", "42"]` (*for example*); then `guess: 7`, `guess: 42`.

*Animation, slide S2-3*
- T03 flythrough, built from the loop: a teal pipe runs through four gates, *top of loop*, *turn into u32*, *match*, *let guess*, then on to *print*. At *match* the pipe forks: the `Ok` branch runs on to *let guess*; the `Err` branch, marked `continue`, curves up and back to *top of loop*. The camera waits at the first gate with the four inputs queued as small packets. Stillness; the question and the ring.
- On "Seven, and forty-two", the camera rides with each packet in turn: `ten` takes the `Err` branch and loops back; `7` goes through to *print*; `-3` loops back; `42` goes through. Each print lands on the terminal as its packet arrives.
- On "guess is never assigned", the camera holds on the `Err` branch: it never reaches the *let guess* gate. End state: two printed lines, the looping branch lit.

**S2.4: Panics and endless loops**
- Two more things have the never type. A panic: unwrap is a match whose None arm calls panic, so its type comes from the Some arm alone. The program stops there, with called Option unwrap on a None value. And a loop with no break. Print forever, then loop printing and ever. It never ends, so its type is never. Add a break, and it ends, and then it has the type of the value it breaks with.
- *On screen:* `unwrap`'s `match` with its `panic!` arm; output `4`, then the panic message (*for example*); `print!("forever "); loop { print!("and ever "); }`.

*Animation, slide S2-4*
- The `unwrap` match: the `Some(val)` arm's arrow continues on; the `None` arm's arrow ends at a short red bar, `panic!`, with nothing beyond it. The two outputs print.
- On "a loop with no break", the words `forever and ever and ever …` are printed round a drum, and `cylinder` (its only use) turns the drum steadily, so the phrase keeps coming round with no last word.
- On "Add a break", the drum stops and a value drops out of its side. End state: the still drum, its value.

## S3. Types with no fixed size (~2.2 min) *[pp. 393–394]*

**S3.1: A type with no size**
- Back to the opening. Rust has to know how much memory a value of each type takes, and every value of a type must take the same amount. Most types have a fixed size. A str doesn't: it's text, and text can be any length. If you're storing what a user typed, you won't know how long it is until the program runs. "Hello there!" needs twelve bytes, "How's it going?" fifteen. So you can't have a variable of type str. That's a dynamically sized type, or an unsized type.
- *On screen:* `let s1: str = "Hello there!"; let s2: str = "How's it going?";`; the E0277 message, *output trimmed*; "12 bytes", "15 bytes".

*Animation, slide S3-1*
- A row of identical memory cells, one per variable, all the same width. On "what a user typed", text is poured as a liquid into a measuring vessel, and `liquidContours` (its only use) fills it with moving bands: its level keeps changing as it's poured.
- On "twelve bytes", "fifteen", the vessel settles at 12, then a second at 15. Each is offered to a cell, and neither width matches the cell's.
- End state: two vessels of different levels beside a row of equal cells, the message.

**S3.2: Behind a pointer**
- So we use a string slice instead: ampersand str. A slice is two values: the address where the text starts, and its length. Both have fixed sizes, so an ampersand str is always sixteen bytes on this machine, twice the size of a usize, however long the text. That's the golden rule: a value of a dynamically sized type always lives behind some kind of pointer, carrying a little extra information, its size. A box of str, or an Rc of str, works the same way.
- *On screen:* `&str: 16 bytes`, `usize: 8 bytes`, `&i32: 8 bytes`, `Box<str>: 16 bytes`, `Rc<str>: 16 bytes`; `s1 points at 12 bytes, s2 at 15 bytes`. *For example; on a 64-bit machine.*

*Animation, slide S3-2*
- Rapier balloon (untried): each text is a balloon in a clear box, held by a string that runs out of the box to a fixed paper tag: the bolt ticket's first appearance, with two lines, *where* and *how long*. On "however long the text", one balloon swells (`setVolumeFactor`) from 12 to 15 to much larger, pressing on its box's walls, while its tag at the end of the string doesn't change size.
- On "sixteen bytes", the tag is measured: two equal halves, 8 and 8, *where* and *how long*. On "A box of str, or an Rc of str", two other tags of the same size are clipped beside it.
- End state: a large balloon, three equal tags. The physics is only for the look; the sizes are the program's.

**S3.3: Traits too**
- You've met another kind of dynamically sized type: a trait object, dyn Trait, a value of some type that has the trait, without saying which. It, too, has to go behind a pointer: an ampersand dyn Display, or a box. On this machine that's also sixteen bytes: an address, and a pointer to the type's methods. Today you must write dyn. A bare trait name where a type should go is an error: expected a type, found a trait.
- *On screen:* `fn show(item: &dyn Display)`; `&dyn Display: 16 bytes`; small, `fn show(item: &Display)` and the E0782 headline. *For example.*

*Animation, slide S3-3*
- The bolt ticket (recurring) is turned over: its back has the same two halves, but the second line reads *its methods* instead of *how long*. Two values, a `5` and a `"five"`, are hung from two such tickets, and both print through `show`.
- On "A bare trait name", the word `dyn` is rubbed out of the signature, and the ticket falls away from the value; the E0782 headline types in. End state: the ticket's two backs, the message.

**S3.4: Sized, unless you say otherwise**
- To keep track, Rust has a trait called Sized, which every type of known size has automatically. And every generic type parameter quietly gets a Sized bound. So our generic function, which takes a reference to some T, refuses "hello": T would be str, and str isn't Sized. The compiler suggests the fix. Write question mark Sized: T may or may not be sized. Since T might have no fixed size, you can only take it behind a pointer, here a reference. Now it takes a number, and text of any length. That question mark form exists only for Sized.
- *On screen:* `fn generic<T>(t: &T)`, `generic("hello")`; the E0277 message with ``required by an implicit `Sized` bound in `generic` `` and its `help:`, *output trimmed*; `fn generic<T: ?Sized>(t: &T)`; output `got one, 4 bytes`, `got one, 5 bytes`, `got one, 15 bytes`; small, ``bound modifier `?` can only be applied to `Sized` ``. *For example.*

*Animation, slide S3-4*
- The signature `fn generic<T>(t: &T)` with an invisible bound beside `T`. On "quietly gets a Sized bound", `: Sized` fades in after `T` in slate, as the compiler reads it.
- On "which takes a reference to some T, refuses", the text `"hello"` comes to `T` and the slate bound turns red as the message types in. On "question mark Sized", the bound is overwritten with `?Sized` in teal, and the text, then a number, then a longer text pass through, their sizes printing.
- End state: the relaxed signature, three output lines.

## S4. Functions as values (~1.8 min) *[pp. 394–396]*

**S4.1: Passing a function**
- You can pass closures to functions, and you can pass ordinary functions too. A function name turns into a function pointer, whose type is written f n in lower case, not to be confused with the closure trait Fn with a capital F. do twice takes a function from i32 to i32, and a number, calls the function twice, and adds the results. Pass it add one and five: six plus six. The answer is twelve.
- *On screen:* `add_one`, `do_twice(f: fn(i32) -> i32, arg: i32) -> i32`, `main`; output `The answer is: 12`.

*Animation, slide S4-1*
- `add_one` is a card with its body on it. On "turns into a function pointer", a small slip is torn from its corner, an address of the card, labelled `fn(i32) -> i32`; the card itself stays where it is.
- On "calls the function twice", the slip goes into `do_twice`, which follows it back to the card twice, `5` going in each time and `6` coming out; the two sixes add to `12` as it prints.
- End state: the card, the slip, the output.

**S4.2: A closure that remembers** *(pause beat)*
- Now pass do twice a closure instead: x plus step, where step is a local variable, ten. do twice still takes the function pointer type. Does it compile?
- 4 s.
- No: expected fn pointer, found closure. A closure can become a function pointer only if it captures nothing. This one carries step with it, and a function pointer has no room for that. The usual answer is to write do twice with a generic type that has a closure trait, Fn. Function pointers have all three closure traits, so that version takes add one and the closure: twelve, and thirty. Keep the plain function pointer type for things like C code, which has no closures.
- *On screen:* `do_twice(|x| x + step, 5)` and the E0308 message with its note, *output trimmed*; then `fn do_twice<F: Fn(i32) -> i32>(f: F, arg: i32) -> i32` and the output `12`, `30`. *For example.*

*Animation, slide S4-2*
- T12 toon, on the shop's paper ground: two comic objects with ink outlines: a plain luggage tag, `add_one`'s pointer, and the closure as the same tag with a small bundle tied on by string, the bundle marked `step = 10`. Beside them, a slot in a counter labelled `fn(i32) -> i32`, cut to the plain tag's shape. Stillness; the question and the ring.
- On "No", the closure tag is pushed at the slot: the tag goes in, the bundle catches on the slot's edge, and it stops. The message's note appears: ``closures can only be coerced to `fn` types if they do not capture any variables``.
- On "a generic type that has a closure trait", the slot is replaced by an open tray labelled `F: Fn(i32) -> i32`; both tags, bundle and all, drop into it, and `12` and `30` print. End state: the tray with two tags.

**S4.3: A name instead of a closure**
- Where a closure is expected, you can often name a function. Turning numbers into strings with map, you can write a closure that calls to string. Or you can name the function itself. Many types have a to string, so we name it through its trait: ToString, colon colon, to string. Either way, one, two, three as text. And each variant of an enum is a function too: Status Value, mapped over nought to nineteen, makes twenty statuses. Use whichever style reads more clearly.
- *On screen:* `.map(|i| i.to_string())` and `.map(ToString::to_string)`, both printing `["1", "2", "3"]`; `(0u32..20).map(Status::Value).collect()`; output `20 statuses, from Value(0) to Value(19)` (*for example*: printed with `Debug`).

*Animation, slide S4-3*
- The two `map` lines, one above the other; the numbers 1, 2, 3 pass through each and come out with quotation marks: the same result, two spellings.
- On "each variant of an enum is a function too", a column of twenty numbers, `0` to `19`, stands under the word `Status::Value`. `evolve` (its only use) sweeps down the column from top to bottom, and as it passes each number, that number becomes `Value(n)`.
- End state: twenty values, the count.

## S5. Returning closures (~1.2 min) *[pp. 396–397]*

**S5.1: Returning a closure**
- Returning a closure is trickier. Each closure has its own type, and it's not one you can write down. So you return impl Fn of i32 to i32: some type that works as a closure from i32 to i32, without naming it. Call it with five, and you get six. A function pointer as the return type works only for a closure that captures nothing. One that captures init is refused, the same way as before.
- *On screen:* `fn returns_closure() -> impl Fn(i32) -> i32 { |x| x + 1 }`; output `6` (*for example*); small, `returns_initialized_closure` returning `fn(i32) -> i32` and its E0308 headline (*for example*).

*Animation, slide S5-1*
- A closure is drawn as a parcel coming off the cutting table, wrapped in brown paper with no label on it at all. On "you return impl Fn", a printed band is wrapped round the parcel reading only `impl Fn(i32) -> i32`, the one thing promised about it.
- On "you get six", the parcel takes a `5` and gives out a `6`. On "captures init", a second parcel with a bundle tied on (callback to S4-2) is offered to a `fn(i32) -> i32` slot and stops. End state: a banded parcel, the refusal small beside it.

**S5.2: Each closure its own type**
- Now put two of them in one vector. returns closure and returns initialized closure both return impl Fn of i32 to i32. Same signature. But it doesn't compile: expected opaque type, found a different opaque type. An opaque type is one whose details you can't see, and Rust makes a separate one for each function that returns impl Trait. They look alike from outside. They aren't the same type.
- *On screen:* `let handlers = vec![returns_closure(), returns_initialized_closure(123)];` and the E0308 message, *output trimmed*.

*Animation, slide S5-2*
- Two banded parcels (from S5-1) side by side, each with the same band, `impl Fn(i32) -> i32`. Inside each, faintly, is its real contents: a `|x| x + 1`, and a `move |x| x + init` with `123`.
- On "An opaque type is one whose details you can't see", `radialProgressivePixelate` (its only use) closes over each parcel from the rim inward, until all that can be read is the band in the middle. The two pixel patterns underneath are different.
- On "They aren't the same type", the vector's two slots are drawn as moulds of the first parcel's exact shape; the second parcel doesn't fit. End state: two pixelated parcels, one in the vector, the message.

**S5.3: Behind a pointer again**
- The fix is one you've seen. Return a box of dyn Fn of i32 to i32: a trait object. Every closure in a box like that has the same type, a pointer to some closure from i32 to i32, so they can share a vector. Call each with five: six, and one hundred and twenty-eight.
- *On screen:* both functions returning `Box<dyn Fn(i32) -> i32>`; output `6`, `128`.

*Animation, slide S5-3*
- Each parcel is set into a box of the same size, and each box gets a bolt ticket (callback to S3-3): *where*, and *its methods*. Now the two boxes are identical from outside, and both slide into the vector's two equal slots.
- On "Call each with five", a `5` goes into each box in turn; `6` and `128` print. End state: two equal boxes in a vector, the output.

## S6. Close (~0.5 min) *[pp. 390–397]*

**S6.1: Behind a pointer**
- So: a newtype gives a value its own type, and the compiler keeps it apart. An alias gives a type a second name, and keeps nothing apart. The never type has no values, so it fits anywhere. Types with no fixed size, text and trait objects, live behind a pointer that carries what's missing. And functions are values too: a plain one as a pointer, a closure that carries data as a trait object, behind a pointer again.
- *On screen:* five short lines: "newtype: a new type"; "alias: a new name"; "!: no values, fits anywhere"; "no fixed size: behind a pointer"; "functions: values too".

*Animation, slide S6-1*
- The draper's shelf from the title (callback to S0-2), closing time. Each line is spoken over one object, lit in turn: the cutting table's slot, the hill with three flags, the bare shelf of `!`, the balloon on its ticket, the two boxed parcels.
- The shop's lights go down until only the tickets catch the light. End state: the five lines.

---

# PART 4 · *Code That Writes Code* (~12 min)

*Effects:* `speckle` (S1-3), `linearProgressivePixelate` (S2-1), `wave` (S2-4), `burlap` (S4-5), `emboss` (S4-7), `linearGradientTint` (S5-1). *JS devices:* untried: three.js Flow along a curve (S3-1); untried: drei RenderTexture (S4-4); untried: shadows on flat slides (S4-9). *World:* an engraver's shop.

## S0. Cold open (~0.6 min) *[pp. 397–398]*

**S0.1: One argument, or two**
- println takes one argument here, and two there. vec takes three numbers, or five strings, or nothing at all. And derive Debug writes a whole impl block for your struct. No function could do any of that. A function's signature fixes how many arguments it takes, and their types. And a function runs when the program runs, too late to add an impl. These are macros. They're code that writes code, and they run while your program compiles.
- *On screen:* `println!("hello")`, `println!("hello {}", name)`; `vec![1, 2, 3]`, `vec!["one", …, "five"]`, `vec![]`; `#[derive(Debug)]`.

*Animation, slide S0-1*
- The calls type on in a column, each with its argument count beside it in gold: 1, 2, 3, 5, 0. A function signature, `fn f(a: i32, b: i32)`, is drawn at the right as a frame with exactly two sockets.
- On "No function could do any of that", each call is offered to the frame in turn and only the one with two arguments fits; the derive line has no arguments to offer at all.
- End state: the column of calls, the frame with two sockets.

**S0.2: Title**
- Title "Code That Writes Code"; subtitle "macros in Rust: by example, and by program".
- *On screen:* the title card.

*Animation, slide S0-2*
- An engraver's bench: a brass master plate with raised lettering is clamped on the left, the master plate's first appearance; on the right, a blank nameplate. A pantograph arm joins them.
- The stylus traces the master's letters and the cutter on the far arm cuts the same letters into the blank: the title. Nothing else moves.

## S1. Macros and functions (~1.8 min) *[pp. 397–398]*

**S1.1: Code that writes code**
- Writing code that writes code is called metaprogramming. Rust has two families of macros. Declarative macros are written with macro rules. Procedural macros come in three kinds: custom derive, which adds code through the derive attribute on structs, enums and unions; attribute-like, which make new attributes for any item; and function-like, which look like function calls but work on the code you give them. Every macro expands: the call is replaced by more code than you wrote.
- *On screen:* a two-branch tree: "declarative: `macro_rules!`"; "procedural: custom `#[derive]` · attribute-like · function-like".

*Animation, slide S1-1*
- The master plate (recurring) is turned on its clamp and its back shows four small engraved names, the four kinds, which are lifted out into a tree as they're spoken: one branch alone, one branch with three twigs.
- On "the call is replaced", a one-line call `vec![1, 2, 3]` sits on a line of code; it opens like a fold-out card into five lines (*illustration*, the real expansion comes in S2-4), and the code below it moves down to make room.
- End state: the tree, the opened call.

**S1.2: What a function can't do**
- Functions can save you writing code too, but macros can do two things functions can't. A macro can take any number of arguments. And it's expanded before the compiler works out what the code means, so a macro can do things like implement a trait for a type. A function can't: it's called while the program runs, and by then every trait must already be implemented.
- *On screen:* "any number of arguments"; "runs before the code's meaning is worked out ⇒ can write an `impl`".

*Animation, slide S1-2*
- A timeline along the bottom: *your source*, *macros expand*, *types and traits checked*, *program built*, *program runs*. A macro's marker sits on the second mark, a function's marker on the last.
- On "implement a trait", an `impl` block is handed from the macro's marker forward to *types and traits checked*, arriving in time. On "A function can't", the function's marker reaches back with an `impl` block from *program runs*, and the block hits the end of the timeline's past: too late.
- End state: the timeline, the `impl` delivered by the macro, the function's attempt stopped.

**S1.3: What it costs**
- The price is that macro definitions are harder to write, read and maintain. You're writing Rust code that writes Rust code, so there's always a level of indirection between what you see and what runs.
- *On screen:* the `vec!` definition's pattern line, `( $( $x:expr ),* ) => {`, against a function signature.

*Animation, slide S1-3*
- A plain function signature, clean, on the left. On the right, the pattern line of a macro, at the same size. On "harder to write, read and maintain", `speckle` (its only use) scatters fine specks over the right-hand line until its dollar signs, brackets and stars read like grit in the type; the left stays clean.
- On "a level of indirection", the specks clear, and a thin line runs from the pattern line to a second card behind it, *the code it writes*. End state: two cards, one with a card behind it.

**S1.4: Defined below** *(pause beat)*
- One more difference. Here's a small macro, say hi, defined below main and used inside it. And here's a function, say hi, written the same way, below main. Which of the two compiles?
- 4 s.
- Only the function. Functions can be defined anywhere and called from anywhere. A macro must be defined, or brought into scope, before it's used in a file. The compiler even tells you: a macro with the same name exists, but it appears later.
- *On screen:* the two programs side by side (*for example*); then `hi` under the function, and the error under the macro, *output trimmed*.

*Animation, slide S1-4*
- The two programs as two tall cards, each with `main` at the top and the definition at the bottom. Stillness; the question and the ring.
- On "Only the function", a reading line moves down each card from the top. On the function's card, when it reaches the call it jumps ahead to the definition and back, and `hi` prints. On the macro's card, it reaches the call and stops: the definition below is still unread. The note's text appears at that point.
- End state: one green output, one error.

## S2. Macros by example (~2.5 min) *[pp. 398–399]*

**S2.1: A match on code**
- The most common kind is the declarative macro, written with macro rules. It works like a match expression. A match compares a value with patterns and runs the code of the arm that fits. A declarative macro compares the code you passed it with patterns, and the code of the matching arm replaces the call. The patterns look at the structure of the code, not at values, and it all happens while compiling.
- *On screen:* a `match` with two arms beside a `macro_rules!` with two arms (*illustration*).

*Animation, slide S2-1*
- `vec![1, 2, 3]` sits over the macro's arm. On "the structure of the code, not at values", `linearProgressivePixelate` (its only use) sweeps left to right across the call's arguments: the numbers 1, 2, 3 break into coarse blocks, while the commas and brackets between them stay sharp.
- Beneath, the shape that's left is spelled out as the macro sees it: *expression, comma, expression, comma, expression*. End state: a pixelated call, its shape in words.

**S2.2: A small vec**
- Here's a slightly simplified definition of vec. The macro export attribute means the macro is available to any code that brings this crate into scope. Then macro rules, and the name, vec, without the exclamation mark. Inside the braces there's one arm: a pattern, an arrow, and the code to write. With one arm, there's only one way to call it. Anything else is an error. The real vec also reserves the right amount of memory up front, which is left out here.
- *On screen:*
  ```rust
  #[macro_export]
  macro_rules! vec {
      ( $( $x:expr ),* ) => {
          {
              let mut temp_vec = Vec::new();
              $(
                  temp_vec.push($x);
              )*
              temp_vec
          }
      };
  }
  ```

*Animation, slide S2-2*
- The master plate (recurring) is set on the bench and the definition is engraved on it, line by line, as it's spoken. On "one arm", the arm's three parts are lit in turn: the pattern, the arrow, the code to write.
- On "Anything else is an error", a stylus is drawn across the plate along a path that doesn't match the one arm, and slips off. End state: the engraved plate.

**S2.3: Reading the pattern**
- Now the pattern. The outer brackets hold the whole pattern. A dollar sign declares a macro variable. Dollar, brackets, means: capture whatever matches inside, as many times as it repeats. Inside, dollar x, colon, expr, matches any Rust expression and calls it dollar x. The comma after the brackets means a comma must come between repeats. And the star means zero or more of them. So for vec of one, two, three, dollar x matches three times: one, two, and three.
- *On screen:* `( $( $x:expr ),* )`, each part lit in turn; under it, `vec![1, 2, 3]` with `$x` = `1`, `2`, `3`.

*Animation, slide S2-3*
- The pattern is set very large. On each part, it lights while the matching part of `vec![1, 2, 3]` below lights in the same colour: `$x:expr` with `1`; `,` with the comma; `*` with a counter that steps 1, 2, 3.
- On "matches three times", three small gold tags, `$x = 1`, `$x = 2`, `$x = 3`, hang from the pattern. End state: the pattern, three tags.

**S2.4: Writing the output**
- And the code to write. temp vec push dollar x sits inside dollar, brackets, star, so it's written once for every match, with dollar x replaced each time. For vec of one, two, three, that's a block that makes an empty vector, pushes one, pushes two, pushes three, and gives back the vector. It prints one, two, three. The same macro takes two numbers, or five strings, or none.
- *On screen:* the expansion as rustc prints it (`let v: Vec<u32> = { let mut temp_vec = Vec::new(); temp_vec.push(1); … temp_vec };`); output `[1, 2, 3]` and `[10, 20] ["one", "two", "three", "four", "five"] []`.

*Animation, slide S2-4*
- The three tags from S2-3 stand in a row. On "written once for every match", `wave` (its only use) sends a single slow wave along the row of tags; as its crest passes each tag, one line `temp_vec.push(…);` is written below with that tag's value in it.
- On "gives back the vector", the block closes round the three lines, and the output prints. On "or none", the row of tags is emptied and the wave passes over nothing: no lines. End state: the expansion, the outputs.

**S2.5: A semicolon** *(pause beat)*
- The real vec also has a form with a semicolon: vec of zero, semicolon, three, makes three zeros. Call our simplified vec that way. What happens?
- 4 s.
- It doesn't compile: no rules expected semicolon. Our only pattern wants commas between expressions, and the compiler says so: while trying to match comma.
- *On screen:* `m_vec::vec![0; 3]`; then the error with its caret and `note: while trying to match `,``. *For example.*

*Animation, slide S2-5*
- The call `vec![0; 3]` and the engraved pattern above it. Stillness; the question and the ring.
- On "no rules expected semicolon", the pattern's stylus (callback to S2-2) traces `0`, matched as an expression, then reaches the `;` where it needs a `,`, and lifts off. The caret appears under the semicolon.
- End state: the stalled trace, the message.

## S3. Macros by program (~0.6 min) *[pp. 399–400]*

**S3.1: Tokens in, tokens out**
- The second family is procedural macros. They act more like functions. Instead of matching patterns, a procedural macro takes code as input, works on it in ordinary Rust, and returns code. Its definition is a function that takes a TokenStream and returns a TokenStream, with an attribute saying which kind of macro it is. A token stream is the code as a sequence of tokens: names, symbols, literals. Procedural macros must live in a crate of their own, of a special type.
- *On screen:*
  ```rust
  use proc_macro::TokenStream;

  #[some_attribute]
  pub fn some_name(input: TokenStream) -> TokenStream {
  }
  ```

*Animation, slide S3-1*
- three.js Flow along a curve (untried): the tokens of `struct Pancakes;` ride along a curved track, `struct`, `Pancakes`, `;`, bent to the curve as they go (`Flow`), into the function card from the left.
- On "returns code", a longer line of tokens leaves the function card on the right along the continuing curve: `impl`, `HelloMacro`, `for`, `Pancakes`, `{`, … , in the generated code's green.
- End state: tokens in, tokens out, the signature card in the middle.

## S4. A custom derive (~4.7 min) *[pp. 400–404]*

**S4.1: What we want**
- Let's build a custom derive. A crate called hello macro has a trait, HelloMacro, with one function, hello macro. We want users to write derive HelloMacro on a type, Pancakes, and then call Pancakes colon colon hello macro, which prints: Hello, Macro! My name is Pancakes!
- *On screen:* `pub trait HelloMacro { fn hello_macro(); }`; the user's `main.rs` with `#[derive(HelloMacro)] struct Pancakes;`; output `Hello, Macro! My name is Pancakes!`.

*Animation, slide S4-1*
- A blank nameplate on the bench, with the words *Hello, Macro! My name is* already cut and a gap after them. On "derive HelloMacro on a type", the attribute is hung on `struct Pancakes;` like an order tag.
- On "which prints", the gap on the nameplate is cut with `Pancakes!`, and the output prints. End state: the plate, the tagged struct, the line.

**S4.2: By hand**
- Users could write it by hand: an impl block for each type, printing its own name. That works, but it's a block per type, and we'd rather spare them. Could the trait print the name itself, in a default method? Rust has no reflection: a program can't look a type up by name while it runs. There is a function, type name, but it gives the full path, with the crate's name in front, in a form that isn't promised to stay the same. A macro sees the name exactly as written, while compiling.
- *On screen:* the hand-written `impl HelloMacro for Pancakes`, and its output; then the default method with `std::any::type_name::<Self>()` and its output, `Hello, Macro! My name is m_type_name::Pancakes!` (*for example*).

*Animation, slide S4-2*
- Three structs, `Pancakes`, `Waffle`, `Crepe` (*illustration*), each with its own hand-written `impl` card stacked under it. On "a block per type", the cards multiply down the frame.
- On "the full path", the nameplate from S4-1 (callback) is cut from the `type_name` version: the gap fills with `m_type_name::Pancakes!`, longer than the space, and its first part spills over the edge.
- End state: the overflowing plate, the stack of cards.

**S4.3: Two crates**
- The macro needs its own crate. The custom is that for a crate called foo, the derive crate is foo derive, so ours is hello macro derive, kept inside hello macro's folder, since the two change together. Its Cargo dot toml says proc macro equals true, and lists two crates from crates dot io: syn and quote. They're published separately, and users add both as dependencies. That way, people who don't want the derive can still use the trait.
- *On screen:* the folder tree `hello_macro/` with `hello_macro_derive/` inside it; `hello_macro_derive/Cargo.toml`:
  ```toml
  [lib]
  proc-macro = true

  [dependencies]
  syn = "2.0"
  quote = "1.0"
  ```

*Animation, slide S4-3*
- Two drawers in the engraver's cabinet, `hello_macro` above and `hello_macro_derive` nested inside its front, labelled as they're named. On "proc macro equals true", the inner drawer's label gets a red stripe: a special kind of crate.
- On "syn and quote", two small boxes, delivered from outside, are set into the inner drawer. On "users add both", a user's crate, `pancakes`, draws two strings, one to each drawer. End state: the cabinet, two strings to it.

**S4.4: The outer function**
- Here's the function the compiler calls whenever someone writes derive HelloMacro. The attribute proc macro derive, with the name HelloMacro, connects the two. It gets the type's code as a token stream. Its first line hands the tokens to syn, which turns them into a syntax tree: a structure we can work with. Then it calls a second function to build the impl. proc macro, which comes with Rust, is the compiler's interface for reading and changing code. syn reads Rust code into structures, and quote turns structures back into code. This outer function looks the same in almost every procedural macro.
- *On screen:* `hello_macro_derive` as written, with its two comments; "proc_macro: the compiler's interface"; "syn: code ⇒ structures"; "quote: structures ⇒ code".

*Animation, slide S4-4*
- drei RenderTexture (untried): the scene is the compiler at work on the user's crate, `pancakes`, as a machine with a long bed. On "the function the compiler calls", the camera finds a small screen set into the machine's side; on it plays a second scene, rendered as a texture: our `hello_macro_derive` function running, tokens going in at its left.
- On "hands the tokens to syn", "turns structures back into code", on that inner screen the tokens are passed to a box labelled `syn` and a tree comes out, then the tree to `quote` and code comes out. The outer machine waits, its bed paused at `#[derive(HelloMacro)]`.
- End state: a program running inside the compiler, seen on its screen.

**S4.5: What syn gives back**
- What does syn hand back? A DeriveInput: a structure that describes the item the derive was written on. For struct Pancakes, with a semicolon, its ident, meaning its name, is Pancakes. Its data is a struct, and its fields are a unit: none at all. There's much more in it, for every kind of item. All we need is the name.
- *On screen:* the `DeriveInput` printed by the macro (*for example*; trimmed to `ident` and `data`, today's form): `ident: Ident { ident: "Pancakes", span: #0 bytes(95..103) }`, `data: Data::Struct { struct_token: Struct, fields: Fields::Unit, semi_token: Some(Semi) }`.

*Animation, slide S4-5*
- The tokens of `struct Pancakes;` lie in a short row on the bench. `burlap` (its only use) gives the row a coarse, undyed weave: raw stock, with no shape yet.
- On "a structure that describes the item", the burlap is drawn back like a dust sheet, and in its place stands a small tree: `DeriveInput` at the top, `ident` and `data` under it, `Unit` under `data`. On "All we need is the name", the `ident` branch is lit gold and the rest dims.
- End state: the tree, one branch lit.

**S4.6: Why unwrap**
- You'll notice unwrap on that first line. If syn can't make sense of the input, the macro panics. That's deliberate: a derive function must return a token stream, not a result, so it has no other way to report a failure. Here unwrap keeps the example short. In real code, use expect, or panic with a message, so the user learns what went wrong.
- *On screen:* the line `let ast = syn::parse(input).unwrap();`; `-> TokenStream`, not `-> Result<…>`.

*Animation, slide S4-6*
- The signature's return type is shown as a single chute, shaped `TokenStream`; there's no second chute for an error. On "it has no other way", a red error card arrives at the chute, doesn't fit, and the only exit for it is a trapdoor marked `panic`.
- On "use expect", the trapdoor gets a label written on it: a message the user will read. End state: one chute, one labelled trapdoor.

**S4.7: Writing the impl**
- Now the inner function. It takes the name from ast dot ident. Then quote, which lets us write the Rust code we want to produce, as a template. Wherever we write hash name, quote puts in the value of the variable name. So this writes an impl of HelloMacro for whatever type we were given, whose function prints hello, macro, my name is, and the name. Last, into turns quote's result into the token stream the compiler expects. quote can repeat parts of a template too, the way macro rules does.
- *On screen:* `impl_hello_macro` as written, with `#name` lit in its two places.

*Animation, slide S4-7*
- The `quote!` block is a master plate (recurring) with two blank cartouches where `#name` is. On "puts in the value of the variable name", the word `Pancakes` is cut into both cartouches, and `emboss` (its only use) raises it: the filled-in name stands up from the plate in relief, catching the light, while the rest of the template stays flat.
- On "into turns quote's result into the token stream", the plate is pressed onto a strip of tokens and lifts off, leaving the green code. End state: the embossed plate, the token strip.

**S4.8: Said, not added** *(pause beat)*
- The template uses stringify, a macro built into Rust. It turns a piece of code into a string literal, while compiling. So: println of stringify of one plus two. What does it print?
- 4 s.
- One plus two, as written. stringify doesn't evaluate anything; format would give three. That's why it's used here: the name comes out exactly as it was written in the code, and it costs no allocation at run time.
- *On screen:* `println!("{}", stringify!(1 + 2));`; then `1 + 2`; then `format!("{}", 1 + 2)` and `3`. *For example.*

*Animation, slide S4-8*
- The expression `1 + 2` on a slip of paper. Stillness; the question and the ring.
- On "One plus two, as written", quotation marks are drawn round the slip as it is, and it prints unchanged. On "format would give three", a second copy of the slip is fed to a small adding wheel, which turns once and gives out `3`.
- End state: `1 + 2` and `3`, side by side.

**S4.9: Using it**
- Last, a program to use it. pancakes, a new binary crate, lists hello macro and hello macro derive as dependencies by path, since they're not published. Run it, and it prints: Hello, Macro! My name is Pancakes! The impl was never written in pancakes, but it's compiled there. That's why pancakes must bring the trait into scope too: leave out that use line, and the generated impl can't find HelloMacro. And because it works from the syntax tree, the same derive works on a struct with fields, or an enum.
- *On screen:* `pancakes/Cargo.toml` with the two path dependencies; output `Hello, Macro! My name is Pancakes!`; small, without `use hello_macro::HelloMacro;`, ``error[E0404]: expected trait, found derive macro `HelloMacro` `` (*for example*, *output trimmed*); `Waffle` and `Topping` lines (*for example*).

*Animation, slide S4-9*
- Shadows on flat slides (untried): the user's `main.rs` is an ordinary flat code card. Above it, a 3D block of the generated `impl HelloMacro for Pancakes` hangs in the air, not part of the card, and casts its shadow (`ShadowMaterial`) onto the card's blank lines below `struct Pancakes;`: the code is there, though nobody typed it.
- On "it prints", the output line prints. On "leave out that use line", the `use` line is lifted off the card, and the block's shadow turns red at the word `HelloMacro`, where the message's caret lands.
- On "an enum", two more blocks hang over `Waffle` and `Topping`, casting their shadows, and their lines print. End state: three blocks, three shadows, three outputs.

## S5. Two more kinds (~1.1 min) *[p. 404]*

**S5.1: Attribute-like**
- Attribute-like macros let you make new attributes. A web framework might give you route: route, get, slash, on a function called index. The definition takes two token streams: the first is what's inside the attribute, get and slash; the second is the item it's attached to, here the whole function. And a derive works only on structs, enums and unions, while an attribute can go on other items too, like functions. Put a derive on a function, and the compiler refuses.
- *On screen:* `#[route(GET, "/")] fn index() {`; `#[proc_macro_attribute] pub fn route(attr: TokenStream, item: TokenStream) -> TokenStream {`; a toy `route` that prints its inputs (*for example*): `attr: GET, "/"`, `item: fn index() { println!("the home page"); }`; small, the E0774 headline for `#[derive(Debug)]` on a function.

*Animation, slide S5-1*
- The attribute line above the function, two brackets drawn round its two parts as they're named: `GET, "/"` in one colour, the whole `fn index` in another. The two printed lines appear under the matching brackets.
- On "a derive works only on structs, enums and unions", a strip of item kinds runs along the bottom: `struct`, `enum`, `union`, `fn`, `mod`, `impl`, `trait`. `linearGradientTint` (its only use) washes a teal tint over the first three for derive; on "an attribute can go on other items too", the tint's end stop slides to the right until the whole strip is tinted.
- End state: the attribute and its two parts, a fully tinted strip, the small error.

**S5.2: Function-like**
- Function-like macros look like function calls, and like macro rules macros, they can take any number of arguments. But where macro rules can only match patterns, these work on the token stream with ordinary Rust. An S Q L macro, for example, could check a query while your program compiles, which is far more than a pattern can do. Its definition takes one token stream: what's inside the brackets. Our small one checks only that the query starts with SELECT, and stops the build if it doesn't.
- *On screen:* `let sql = sql!(SELECT * FROM posts WHERE id=1);`; `#[proc_macro] pub fn sql(input: TokenStream) -> TokenStream {`; a toy `sql!` (*for example*): output `SELECT * FROM posts WHERE id=1`; with `SELEKT`, `error: a query must start with SELECT`.

*Animation, slide S5-2*
- The `sql!` call types in; the tokens inside its brackets are lifted into the definition card as one stream. On "check a query while your program compiles", the first token is held up against the word `SELECT` engraved on a small gauge.
- It fits, and the query prints. Then the call is retyped with `SELEKT`; the token is held up to the gauge, doesn't fit, and the build's progress line stops at that line with the message.
- End state: the gauge, the message.

## S6. Close (~0.5 min) *[pp. 397–405]*

**S6.1: Write the code that writes the code**
- So: a macro runs while compiling, on code, and replaces its call with more code. A declarative macro matches the shape of what you pass it, and writes code for each match. A procedural macro is a Rust function from tokens to tokens, in a crate of its own: a derive, an attribute, or a call. They're harder to read than functions, so reach for one when a function can't do the job: a varying number of arguments, or an impl for every type that asks.
- *On screen:* "declarative: match the shape, write per match"; "procedural: tokens in, tokens out"; "when a function can't do it".

*Animation, slide S6-1*
- The engraver's bench from the title (callback to S0-2). The pantograph traces the master plate once more, and on the far side, instead of one nameplate, a row of blanks is cut at once, each with a different name: `Pancakes`, `Waffle`, `Topping`.
- End state: the master plate, the row of plates, the three lines.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **Messages that differ from the print** (on screen, today's version is used):
   - E0499 for the safe `split_at_mut` (p. 377) now ends with ``= help: use `.split_at_mut(position)` to obtain two mutable non-overlapping sub-slices`` (`u_split_safe`). 1·S4.3 mentions it.
   - E0277 for `impl OutlinePrint for Point {}` (p. 390): the label is now `unsatisfied trait bound`, not `` `Point` cannot be formatted with the default formatter``; the `help:` points at `struct Point`; the note about `{:?}` is gone (`t_outline_no_display`).
   - Without the supertrait (p. 389, described, not printed): the source says "no method named `to_string` was found for the type `&Self`". Today: ``error[E0599]: the method `to_string` exists for reference `&Self`, but its trait bounds were not satisfied``, with a suggestion to add a supertrait `ToString` (`t_outline_no_supertrait`).
   - E0308 for two `impl Fn` in one `vec!` (p. 398): the two `= note:` lines no longer end in `(opaque type at <src/main.rs:13:25>)`; line numbers are those of the case, whose source has no blank line between functions (`y_handlers_impl`).
   - `DeriveInput` (p. 403): `syn` 2.0.119's `Debug` prints `data: Data::Struct { … fields: Fields::Unit, … }` and adds `attrs`, `vis: Visibility::Inherited` and `generics`; the print has `data: Struct(DataStruct { … fields: Unit, … })`. The span `#0 bytes(95..103)` is the same (`m_derive_input`, *for example*: the macro prints `ast` with `syn`'s `extra-traits` feature).
   - Unchanged from the print: E0133 for `dangerous` (`u_dangerous_no_block`), E0790 for `Animal::baby_name()` (`t_baby_name_trait`).
2. **Listing 20-30's caption is wrong** (p. 396): it says "Using the `String::to_string` function", but the code uses `ToString::to_string`. `String::to_string` doesn't compile there: ``error[E0631]: type mismatch in function arguments`` (`y_map_string_to_string`).
3. **"We must use the fully qualified syntax"** (p. 396) is overstated. `ToString::to_string` names the trait's function by path; it isn't the `<Type as Trait>::` form. `i32::to_string` works as well (`y_map_i32_to_string`); only a bare `to_string` fails (``cannot find value `to_string` in this scope``, `y_map_bare_to_string`). 3·S4.3 says "we name it through its trait".
4. **"The pattern pieces in Listing 20-29"** (p. 400) should be Listing 20-35.
5. **"Rust doesn't have reflection capabilities, so it can't look up the type's name at runtime"** (p. 402) needs a qualification: a default method using `std::any::type_name::<Self>()` prints `Hello, Macro! My name is m_type_name::Pancakes!` (`m_type_name`). The standard library documents that string as a diagnostic whose exact form isn't guaranteed, and it includes the path. 4·S4.2 says this; it's still a good reason for the macro.
6. **"Every trait is a dynamically sized type we can refer to by using the name of the trait"** (p. 395): since edition 2021 a bare trait name in type position is an error, ``error[E0782]: expected a type, found a trait`` (`y_bare_trait`); you write `dyn Trait`. 3·S3.3 says so.
7. **"`derive` only works for structs and enums"** (p. 404): today's message says ``may only be applied to `struct`s, `enum`s and `union`s`` (`m_derive_on_fn_std`). 4·S5.1 says all three.
8. **"Static variables can only store references with the `'static` lifetime"** (p. 380) reads as if statics could only hold references. A static can hold any value of a suitable type, `static TABLE: [u32; 4]` included (`u_static_table`); any reference it holds must be `'static`. 1·S6.1 says it that way.
9. **Undefined behaviour, checked only where safe to check:**
   - Listing 20-7 (p. 377) with two `println!`s added: the slice is made and its length prints; reading `values[0]` kills the process with SIGSEGV on this Mac (`u_arbitrary_slice`; the case's shell prints `Segmentation fault: 11`, zsh prints `zsh: segmentation fault`). The source says it "would likely crash when the slice is used". 1·S4.6 calls making the slice undefined behaviour, as the source's own Miri report places the error at `from_raw_parts_mut`.
   - `split_at_mut` at 7 with the `assert!` panics (`u_split_unsafe_past_end`). Without it, in a debug build, `len - mid` overflows and panics first (`u_split_no_assert`). The release build, where integer overflow isn't checked, was not run: that's undefined behaviour. 1·S4.5 says "could run past the end".
   - Listing 20-2's pointer is never read.
10. **Miri was not run.** It needs a nightly toolchain, which wasn't installed. Nothing from the source's Miri output (pp. 381–382) is shown; 1·S8.1 shows the two commands as text, labelled *not run here*, and describes Miri only as the source does.
11. **Calling Rust from C** (p. 378) is shown in the source without a C side. The case builds the library as a static library, links it into a five-line C `main` with `cc`, runs it, and confirms the exported symbol `_call_from_c` (`u_call_from_c`). The mangled name in 1·S5.3 is from an ordinary function in a binary (`u_mangled`): this compiler uses the v0 scheme (`_R…`) by default; the crate hash is shown as `…`.
12. **Edition 2024 rules the source states, confirmed:** `extern` without `unsafe` is `error: extern blocks must be unsafe` (`u_extern_not_unsafe`); `#[no_mangle]` without `unsafe(…)` is `error: unsafe attribute used without unsafe` (`u_no_mangle_plain`); a reference to a `static mut` is denied by `static_mut_refs` (`u_static_counter_ref`); an unsafe operation in an `unsafe fn` without its own block is a warning (`u_unsafe_fn_body`).
13. **Cross-references to pages** in the source ("page 497", "page 488", "page 509", "page 428", "page 431", and "Send and Sync … on page 381") don't match this PDF's pages. None is used.
14. **Crates:** `syn = "2.0"` resolves to 2.0.119, `quote = "1.0"` to 1.0.47, `proc-macro2` to 1.0.107 (each case keeps its `Cargo.lock`). A `syn` 3.x exists; the source's requirement keeps 2.x, and the code works as printed.
15. **The `vec!` expansion** on p. 400 was checked with `RUSTC_BOOTSTRAP=1 rustc -Zunpretty=expanded` on the stable compiler (nothing installed; `m_vec_expand`). It matches, apart from layout. The listing's `vec!` is used as `m_vec::vec!` from a binary, so that it doesn't collide with the standard one.
16. **Without `use hello_macro::HelloMacro;`** in `pancakes`, the error is ``error[E0404]: expected trait, found derive macro `HelloMacro` `` (`m_hello_no_trait_in_scope`): the generated `impl` names the trait, and only the derive macro of that name is in scope. 4·S4.9 shows the headline only.
17. **Not measured:** the claim that a newtype has no run-time cost (only the sizes were compared, `t_wrapper_size`); "they compile to the same code" for closures and named functions (p. 396), which no beat repeats.
18. **Added and compiled for the videos** (*for example*): every case named so in section 0, among them `Counter`'s body, the generic `Iterator<T>`, `Meters + Millimeters`, the `fly` without an inherent method, the orphan error, `Deref` on `Wrapper`, the units function, `People`, `Miles`, the bodies of the `Thunk` functions, the `io::Result` program, the guessing loop's inputs, the sizes, `?Clone`, the generic `do_twice`, `Status`'s `Debug`, the macro-order pair, `stringify!`, `Waffle` and `Topping`, `route` and `sql!`.
    - Not compiled, tagged *illustration*: the five items on the rack in 1·S2-1, the long file in 1·S2-3, the conductors in 1·S5-1, the hidden `&COUNTER` in 1·S6-3, the `Cat` and `Horse` sheets, `1 → Ada`, `Crepe`, the `match`/`macro_rules!` pair in 4·S2-1.
19. **`check/check.py`:** 107 cases, each copied to a scratch folder and run there (`cargo run -q`, or the case's `cmd`), 107/107 match. `python3 check/check.py`, or `--update` to re-record. Normalised: scratch path, thread id, the shell's pid, cargo's progress lines, `rustc`'s long-type file hash. Line numbers on screen are those of the cases.

## Appendix B: Pronunciation (ElevenLabs)
- **Part 1:** `unsafe` "unsafe" (one word); `*const T` "star const T", `*mut T` "star mut T"; `&raw const` "ampersand raw const"; `*r1` "star r one"; `split_at_mut` "split at mut"; `as_mut_ptr` "as mut ptr" (say "pointer" if "ptr" is read as letters); `from_raw_parts_mut` "from raw parts mut"; `ptr.add` "add"; `extern "C"` "extern C"; FFI "F F I"; ABI "A B I"; `abs` "abs" (as in *absolute*); `no_mangle` "no mangle"; `COUNTER` "counter"; `SAFETY` "safety"; `Send`, `Sync`; Miri "MEER-ee"; Rustonomicon "rust-ON-omicon"; `0x012345` is shown, never read.
- **Part 2:** `Self::Item` "self item"; `Rhs` "R H S", always with "right-hand side" first; `std::ops` "standard ops"; `Pilot::fly` "Pilot, colon colon, fly"; `<Dog as Animal>` "Dog as Animal"; `baby_name` "baby name"; `OutlinePrint` "outline print"; `to_string` "to string"; `self.0` "self dot zero"; `Deref` "deref"; Haskell "HASS-kel".
- **All parts:** `i32` "i thirty-two", `u32` "u thirty-two" (Part 3 says `i32` 17 times); `Self` "self".
- **Part 3:** `str` is written "str" in the narration 11 times; if the voice reads it as "stir" or "S T R" inconsistently, respell it "stur" in the TTS text only, never on screen; `&str` "ampersand str"; `!` "the never type", or "exclamation mark" when naming the symbol; `?Sized` "question mark Sized"; `fn` "f n in lower case"; `Fn` "Fn with a capital F", later "the Fn trait" spoken "F N"; `io` "i o"; `Thunk` "thunk"; `usize` "u size"; `Rc` "R C"; `0u32..20` "nought to nineteen".
- **Part 4:** `macro_rules!` "macro rules"; `$x:expr` "dollar x, colon, expr"; `#[macro_export]` "macro export"; `TokenStream` "token stream"; `proc_macro` "proc macro" (rhymes with *rock*); `syn` "sin"; `quote!` "quote"; `#name` "hash name"; `stringify!` "stringify"; `DeriveInput` "derive input"; `ident` "ident" (EYE-dent); `crates.io` "crates dot io"; `Cargo.toml` "Cargo dot toml"; SQL "S Q L"; `SELEKT` is shown, never read.
- Compiler codes (E0133 and the rest) are shown, not read. No sentence starts with "Impl"; the word "parse" is never spoken (the narration says "turn into", "read", "make sense of").
- **Listen for:** "dyn" (Part 3, five times), "str" (3·S0.1, S3.1–S3.4), "num" (never spoken; check the code isn't read aloud), "Rhs", "fn" in 3·S4.1, "ptr", "Miri", "ident", the lone letters in "star r one" and "dollar x".

## Appendix C: Build plan
- **Projects:** four Remotion projects, `part1/video` to `part4/video`, from the Rust series kit. Copy it from `too-much-in-main` (its `rustkit.tsx` and `palette.ts` have the orange lifetimes and attributes, multi-line spans and `+++` suggestions), as the ch. 13–18 videos did.
- **3D and physics:** these four use three.js, Rapier and Rough.js (`JS_ANIMATION_CAPABILITIES.md` §2). Give each project its own `node_modules`, or ask before adding to a shared one; add `--gl=angle` to the render script and to the stills tools. Bake every simulation; seed all randomness; nothing moves in a countdown.
- **New components:**
  - Part 1: the fence with a gate whose posts take text; the permit card (cream, red stripe, signature line); the voxel wall (`setVoxel`) with stencilled words; the cloth with the six numbers as its texture, pinned twice after the cut; the P02 wall and ball, twice; the memory strip with addresses; the substation yard (a still illustration, used in S0-2, S1-2, S9-1).
  - Part 2: the order ticket; the K04 boiling figure with two hats; the D09 ring of call sites; the framer's rule in mm and m; the CCDIK arm (`CCDIKSolver`) over three breed sheets; the mount (3D for S5-3, flat elsewhere).
  - Part 3: the bolt ticket, front (*where*, *how long*) and back (*where*, *its methods*); the Rapier balloon in its box; the T03 pipe with a looping branch, and packets; the T12 toon tags and slot on paper ground; the banded parcel.
  - Part 4: the master plate and pantograph; the Flow track of tokens; the RenderTexture compiler machine with its inner screen; the shadow-casting `impl` blocks over a flat code card; the engraver's gauge.
- **JS device notes:**
  - Rapier voxel demolition (1·S2-2): remove exactly five voxels; the rest must not move. Check the last frame shows five holes.
  - Rapier cloth carrying code (1·S4-4): the cut follows the grid, so use a grid whose column boundary falls between the 3 and the 4. About 30×20 is enough.
  - P02 (1·S4-5): two bakes, a wall that holds and a thin course that breaks; `setCcdEnabled` on the ball.
  - MeshSurfaceSampler (1·S8-2): wrap it in `withSeed`; place the crack by hand where no sample falls, and check that in the final frame.
  - D09 (2·S1-3): eight call sites, two targets; animate `beta` only after the countdown.
  - K04 (2·S3-1): seed cycles every 5 frames, only while the figure is on screen; it stops boiling in S6-1's callback.
  - CCDIK (2·S3-6): three to four joints; the target is the breed sheet's *puppy* line.
  - T17 (2·S5-3): `HtmlInCanvas` round the 3D canvas with `halftoneLinearGradient`; slide both stops, keep the vector's panel outside the effect so it stays clean.
  - T03 (3·S2-3): one camera path per packet, four in sequence; label each gate in HTML via `project`.
  - Rapier balloon (3·S3-2): `setVolumeFactor` from 1 up to the box's walls; the tag stays a fixed HTML element at the end of a rope.
  - T12 (3·S4-2): paper ground, 3-step gradient, `<Outlines>` about 7 px.
  - Flow (4·S3-1): `Flow` from `CurveModifier`, one mesh per token; text drawn with `textTexture` after fonts load.
  - RenderTexture (4·S4-4): the inner scene renders from the same `useS()` frame; keep its text large enough to read at the screen's size (≥ 26 px after projection).
  - Shadows on flat slides (4·S4-9): `ShadowMaterial` plane under the 3D blocks, laid exactly over the HTML card; the code card itself stays HTML.
- **Effect notes:**
  - `shadowsHighlights` (1·S2-3): negative `shadows`, positive `highlights`, on the file only; the two blocks must be the brightest thing in frame.
  - `noise` (1·S3-3): on one cell, with a new `seed` per frame.
  - `lightning` (1·S4-6): set its start at the code card's `values[0]` and its end at the first ghost cell; one strike.
  - `invert` (1·S5-2): on the one line's raster only.
  - `roughenEdges` (1·S7-2): on the slot's border layer; `amount` back to 0 when the teal outline is chosen.
  - `exposure` (1·S8-1): a quick rise of about 3 stops and back, over four frames.
  - `rings` (2·S3-2): centre on the call; stop drawing new rings after the first contact.
  - `vibrance` (2·S2-3): at most 0.6; start the whole card desaturated so that the rise reads.
  - `pattern` (2·S4-2): tile one asterisk; compute the row length from the text, never guess.
  - `dropShadow` (2·S4-3): only once the Display card is in place; before that, no shadow at all.
  - `flannel` (2·S5-2): low `amount`, so the strings stay readable through the window.
  - `halftoneLinearGradient` (2·S5-3): see T17 above.
  - `contourLines` (3·S1-4): it draws its own terrain; frame one hill-like area of it and plant the flags there; don't claim the contours mean anything.
  - `colorCorrection` (3·S1-5): no lift or gain; raise `exposure`, `contrast` and `saturation` together.
  - `cylinder` (3·S2-4): wrap one rasterised strip of the phrase; turn slowly enough to read.
  - `liquidContours` (3·S3-1): inside the vessel's shape only.
  - `evolve` (3·S4-3): direction top to bottom; the `Value(n)` layer revealed over the numbers layer.
  - `radialProgressivePixelate` (3·S5-2): centred on each parcel's band; the band stays legible.
  - `speckle` (4·S1-3): on the right-hand card only.
  - `linearProgressivePixelate` (4·S2-1): on the numbers' layer only, so the punctuation stays sharp.
  - `wave` (4·S2-4): it ripples pixels; use one slow wave along the row of tags.
  - `burlap` (4·S4-5): over the token row only, before it's drawn back.
  - `emboss` (4·S4-7): only on the two filled cartouches.
  - `linearGradientTint` (4·S5-1): animate the end stop from the third item to the last.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.
- **JS device ledger rows,** ready to paste into `JS_ANIMATION_CAPABILITIES.md` §11:

| Video | Devices | What they stood for |
|---|---|---|
| Your Word for It (Rust book ch. 20 part 1: unsafe Rust, power substation), outline 2026-12-17 | Rapier voxel demolition (untried); Rapier cloth carrying code, cut (untried); P02; MeshSurfaceSampler (untried) | voxel demolition: `unsafe` removes exactly five checks from the compiler's wall and the rest stands (the borrow checker still runs); cloth: `split_at_mut` cuts one slice into two halves, each pinned by its own raw pointer; P02: the `assert!` as a wall that stops `mid = 7`, and a thin debug-only course that doesn't; MeshSurfaceSampler: Miri checks only the runs your tests sample, and a crack between samples stays unlit |
| Say Which One (Rust book ch. 20 part 2: advanced traits, framer's workshop), outline 2026-12-17 | D09; K04; CCDIK arm (untried); T17 with `halftoneLinearGradient` | D09: calls to a generic `Iterator<T>` tangled between two impls, bundled into one cable by an associated type; K04: the hand-drawn `Human` waving its arms, its own `fly`; CCDIK: `<Dog as Animal>` gives the arm its target, the right `baby_name`; T17: the newtype wrapper dotted away to nothing, gone by run time |
| Behind a Pointer (Rust book ch. 20 part 3: advanced types and functions, draper's shop), outline 2026-12-17 | T03; Rapier balloon (untried); T12 | T03: guesses flying through a loop's pipe, `continue`'s branch curving back so `guess` is never assigned; balloon: a `str` swelling to any size while its `&str` tag stays 16 bytes; T12: a toon tag with a captured bundle that won't pass a `fn` slot |
| Code That Writes Code (Rust book ch. 20 part 4: macros, engraver's shop), outline 2026-12-17 | three.js Flow along a curve (untried); drei RenderTexture (untried); shadows on flat slides (untried) | Flow: a `TokenStream` riding into a procedural macro and a longer one out; RenderTexture: the macro running as a program inside the compiler, seen on its screen; shadows: the derived `impl` hanging over the user's file, present though never typed |

- **Heavy-effect ledger rows** for `REMOTION_GUIDE.md` §11 (*planned*): Your Word for It: `exposure`, `invert`, `lightning`, `noise`, `roughenEdges`, `shadowsHighlights`. Say Which One: `dropShadow`, `flannel`, `halftoneLinearGradient`, `pattern`, `rings`, `vibrance`. Behind a Pointer: `colorCorrection`, `contourLines`, `cylinder`, `evolve`, `liquidContours`, `radialProgressivePixelate`. Code That Writes Code: `burlap`, `emboss`, `linearGradientTint`, `linearProgressivePixelate`, `speckle`, `wave`.

## Appendix D: Decisions and cuts
1. **The proposed split is kept: four parts.** Unsafe Rust (pp. 373–382) is one story; advanced traits (pp. 382–390) another; advanced types and advanced functions (pp. 390–397) share one idea, what a type does and doesn't promise, and the closure section ends where the types section began, behind a pointer; macros (pp. 397–405) are one. Each part is within 9–14 minutes as measured.
2. **Part 1 opens on `split_at_mut`,** the source's own example of a good program the compiler refuses, so that the reason for unsafe comes before its rules. The source opens on the definition.
3. **Miri gets two beats and no run** (Appendix A.10). Its value and its limit ("if Miri doesn't catch a bug, that doesn't mean there isn't one") are the source's.
4. **Soundness** is named once (1·S4.5), on the source's own example; the source uses the word only in passing in its Miri section.
5. **The `split_at_mut` pause** (1·S4.5) and the no-`assert!` follow-up are additions: they show what "safe abstraction" means for every input. The release-build consequence is stated, not run.
6. **`Send` with a raw pointer** (1·S7.1) is an added example; the source names `Send` and `Sync` without code.
7. **Unions** keep one beat, with an added example; the source points to the Reference.
8. **The newtype is introduced twice in the source** (p. 384 and p. 389, then p. 390 for safety). Part 2 introduces it in S2.3 and returns in S5; Part 3 recaps it in one line, since it must stand alone.
9. **`OutlinePrint`'s second pause** (2·S4.4) uses an added point whose frame is computed by the real program.
10. **The never type's beats** use a loop over four fixed strings instead of the guessing game's keyboard input, so the outcome can be shown and checked.
11. **`type_name`** (4·S4.2) is added so as not to repeat an overstatement (Appendix A.5).
12. **Attribute-like and function-like macros** get a small working crate each (`route`, `sql!`), because the source gives only signatures. They're labelled *for example*.
13. **Cut, as small asides:** the history of `&raw` versus `as` casts; the Reference's list of ABIs; the remark that a nightly toolchain doesn't change your project's own; "thunk" etymology kept to five words; the remark that distinct `async` blocks also get distinct types (p. 398), which would need async; the Little Book of Rust Macros and the `quote` docs; the remark that the proc-macro crate restriction "might be lifted"; the re-exporting alternative for `hello_macro` (kept as one clause).
14. **Cuts if long, in order:**
    - Part 1: S6.3 (fold its one point into S6.2); the second half of S4.1; S5.3's two-libraries sentence; S2.3.
    - Part 2: S2.5; S1.2's error; S5.4's last sentence; S3.2's E0034.
    - Part 3: S1.2; S1.6; S3.3's E0782; S2.4's loop.
    - Part 4: S4.6; S1.3; the enum in S4.9; S4.2's `type_name`.

    Each list saves about 1.5 minutes.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 373 | chapter opening; the list of topics | 1·S0, 2·S0, 3·S0, 4·S0 |
| pp. 373–374 | *Unsafe Rust*: conservative analysis; "trust me"; hardware is unsafe; systems programming | 1·S0.1, 1·S1 |
| p. 374 | *Performing Unsafe Superpowers*: the five; borrow checker still on; not necessarily dangerous; keep blocks small; safe abstractions | 1·S2, 1·S4.5, 1·S9.1 |
| pp. 374–376 | *Dereferencing a Raw Pointer*: `*const`/`*mut`; four differences; `&raw`; arbitrary address; dereference in `unsafe`; aliasing and data races; uses | 1·S3 |
| p. 376 | *Calling an Unsafe Function or Method*: `dangerous`; E0133; contract; unsafe blocks inside unsafe fns | 1·S4.1 |
| pp. 376–377 | *Creating a Safe Abstraction over Unsafe Code*: `split_at_mut`; E0499; the unsafe version; why it's valid; not marked unsafe; Listing 20-7 | 1·S4.2–S4.6 |
| pp. 377–378 | *Using extern Functions to Call External Code*: FFI; `abs`; ABI; `unsafe extern`; `safe` | 1·S5.1, 1·S5.2 |
| p. 378 | *Calling Rust Functions from Other Languages*: `extern "C" fn`; mangling; `#[unsafe(no_mangle)]` | 1·S5.3 |
| pp. 378–380 | *Accessing or Modifying a Mutable Static Variable*: `static`; `'static`; static vs const; `static mut`; SAFETY comments; `static_mut_refs`; prefer thread-safe types | 1·S6 |
| p. 380 | *Implementing an Unsafe Trait*: `unsafe trait`, `unsafe impl`; `Send`, `Sync` | 1·S7.1 |
| p. 380 | *Accessing Fields of a Union* | 1·S7.2 |
| pp. 380–382 | *Using Miri to Check Unsafe Code*: dynamic vs static; nightly; what it catches and doesn't | 1·S8.1, 1·S8.2 |
| p. 382 | *Using Unsafe Code Correctly*; the Rustonomicon | 1·S8.2, 1·S9.1 |
| pp. 382–383 | *Defining Traits with Associated Types*: `Iterator`; `Counter`; vs generics; part of the contract | 2·S1 |
| pp. 383–385 | *Using Default Generic Parameters and Operator Overloading*: `Add` for `Point`; `Rhs=Self`; `Millimeters + Meters`; the two uses | 2·S2 |
| pp. 385–388 | *Disambiguating Between Identically Named Methods*: `Pilot`, `Wizard`, `Human`; the inherent method first; `Trait::method(&x)`; `baby_name`; E0790; fully qualified syntax and its general form | 2·S0.1, 2·S3 |
| pp. 388–389 | *Using Supertraits*: `OutlinePrint: Display`; the frame; the error; `Display` for `Point` | 2·S4 |
| pp. 389–390 | *Implementing External Traits with the Newtype Pattern*: orphan rule; `Wrapper`; no cost; no methods; `Deref` | 2·S5 |
| p. 390 | *Advanced Types* opening | 3·S0.1 |
| p. 390 | *Type Safety and Abstraction with the Newtype Pattern*: units; `People` | 3·S1.1, 3·S1.2 |
| pp. 390–392 | *Type Synonyms and Type Aliases*: `Kilometers`; no type checking; `Thunk`; `io::Result` | 3·S1.3–S1.6 |
| pp. 392–393 | *The Never Type That Never Returns*: `!`; diverging functions; `continue`; coercion; `panic!`; `loop` | 3·S2 |
| pp. 393–394 | *Dynamically Sized Types and the Sized Trait*: `str`; `&str` as address and length; golden rule; trait objects; `Sized`; implicit bound; `?Sized` | 3·S0.1, 3·S3 |
| pp. 394–396 | *Function Pointers*: `fn`; `do_twice`; vs `Fn`; all three closure traits; C; `map` with a named function; enum initializers | 3·S4 |
| pp. 396–397 | *Returning Closures*: `impl Fn`; distinct opaque types; `Box<dyn Fn>` | 3·S5 |
| pp. 397–398 | *Macros*: the four kinds; *The Difference Between Macros and Functions* | 4·S0.1, 4·S1 |
| pp. 398–399 | *Declarative Macros for General Metaprogramming*: like `match`; `vec!`; `#[macro_export]`; the pattern; the expansion | 4·S2 |
| pp. 399–400 | *Procedural Macros for Generating Code from Attributes*: `TokenStream` in and out; own crate | 4·S3.1 |
| pp. 400–404 | *Custom derive Macros*: `HelloMacro`; manual impl; no reflection; crate layout; `syn`, `quote`; `DeriveInput`; `unwrap`; `quote!` and `#name`; `stringify!`; path dependencies | 4·S4 |
| p. 404 | *Attribute-Like Macros* | 4·S5.1 |
| p. 404 | *Function-Like Macros* | 4·S5.2 |
| pp. 404–405 | *Summary* | 1·S9, 2·S6, 3·S6, 4·S6 |

**Left out:** the Reference's URLs (ABIs, unions, macro patterns), the `syn` and `quote` documentation links, "The Little Book of Rust Macros", and the source's suggestion to run Miri on every example (Appendix D.13).

## Appendix F: Device ledger

**Part 1:**
- S0-1: a bracket held open by one line under the whole row.
- S0-2: a substation behind its fence; the title as the gate's sign.
- S1-1: nested regions, *correct* and *provably correct*, and the grey band between.
- S1-2: a floor turned to glass over numbered bytes; the fence drawn between.
- S2-1: the fence and gate (recurring) introduced; five tools hung inside.
- S2-2: **Rapier voxel demolition**, five voxels out of the wall of checks.
- S2-3: **`shadowsHighlights`**, two blocks the only lit lines.
- S3-1: tags of promise snipped from a reference.
- S3-2: two arrows on one cell, the fence out of focus.
- S3-3: **`noise`** in the cell at an arbitrary address.
- S3-4: reads passing through the gate, or meeting the wire.
- S3-5: one cell pressed by one arrow, read by the other (pause).
- S4-1: the permit (recurring) introduced; a seal facing outward.
- S4-2: a caret sliding along a rule; two lifted pieces.
- S4-3: one sheet with two labels pinned to it.
- S4-4: **Rapier cloth carrying code, cut**, two pins.
- S4-5: **P02 wall**, the `assert!` that holds and a course that doesn't (pause).
- S4-6: **`lightning`** from the read to the first ghost cell.
- S5-1: an interconnector to a neighbouring yard; matched conductors.
- S5-2: **`invert`** on the one `safe` line.
- S5-3: a name tag through a stamping press, and two plain tags colliding.
- S6-1: one cell wired to three sockets, against three printed copies.
- S6-2: a doc comment lifted into a permit; a counter behind a small gate.
- S6-3: a line slid apart to show the reference it hides.
- S7-1: a crate at a loading bay; a permit stapled on.
- S7-2: **`roughenEdges`** on a slot with two outlines.
- S8-1: **`exposure`**, a flash on the step that breaks the rules.
- S8-2: **MeshSurfaceSampler**, sampled runs and an unlit crack.
- S8-3: lines moving through the gate (pause).
- S9-1: the substation at dawn (callback to S0-2); a town lit from outside the fence.

**Part 2:**
- S0-1: one call at a fork before three doors.
- S0-2: a print slipped into a frame.
- S1-1: a dashed slot linked to its use.
- S1-2: one tile filling two linked slots.
- S1-3: **D09 bundle**, call sites tangled between two impls, then one cable (pause).
- S2-1: the `+` turned over like a coin, `Add::add` on its back.
- S2-2: a default hanging as a tag and dropping into empty brackets.
- S2-3: **`vibrance`** on the one non-default parameter; a steel rule in mm and m.
- S2-4: a two-coloured card that fits neither way (pause).
- S2-5: a card sticking out of a stack; old impls ticked unaltered.
- S3-1: **K04 boil**, a hand-drawn figure, two hats on pegs; the order ticket (recurring) introduced.
- S3-2: **`rings`** from the call, reaching the type's own block first.
- S3-3: tickets filled from the trait name and the argument.
- S3-4: a kennel card against a breed sheet.
- S3-5: a ticket with an empty *type* box; three breed sheets.
- S3-6: **CCDIK arm** reaching the dog's sheet.
- S4-1: one trait card standing on another like an easel.
- S4-2: **`pattern`**, asterisks tiled to the text's length.
- S4-3: **`dropShadow`**, a shadow that appears when there's something underneath.
- S4-4: a hairline counting characters (pause).
- S5-1: a line cut where it leaves your crate.
- S5-2: **`flannel`** on a mount cut round a vector.
- S5-3: **T17**, **`halftoneLinearGradient`** over a 3D mount, dotted away.
- S5-4: a window with a rail of methods out of reach; a hinged door; two outside handles.
- S6-1: the bench lit piece by piece; the boiling figure puts on the cap (callback to S3-1).

**Part 3:**
- S0-1: an ampersand set like a key into the type.
- S0-2: a bolt drawn from the shelf to show its ticket.
- S1-1: a slot cut to one ticket's shape.
- S1-2: a book with two openings and hidden numbers.
- S1-3: two tickets pinned to one bolt.
- S1-4: **`contourLines`**, three flags on one summit (pause).
- S1-5: **`colorCorrection`** as the long type collapses to `Thunk`.
- S1-6: four `Error`s lifted into one alias.
- S2-1: shelves of values, one bare.
- S2-2: arms feeding a funnel; a question mark on `continue`.
- S2-3: **T03 flythrough**, packets through a loop's pipe, one branch curving back (pause).
- S2-4: **`cylinder`**, "and ever" on a turning drum.
- S3-1: **`liquidContours`**, text poured to a level not known in advance.
- S3-2: **Rapier balloon** on the bolt ticket (recurring, introduced).
- S3-3: the ticket's back, *its methods*.
- S3-4: a hidden bound fading in, then relaxed.
- S4-1: a slip torn from a function card.
- S4-2: **T12 toon**, a tag with a bundle that catches on a slot (pause).
- S4-3: **`evolve`** down a column of numbers into `Value(n)`.
- S5-1: an unlabelled parcel with one printed band.
- S5-2: **`radialProgressivePixelate`** over two banded parcels.
- S5-3: parcels boxed with bolt tickets (callback to S3-3).
- S6-1: the shop at closing (callback to S0-2).

**Part 4:**
- S0-1: calls offered to a two-socket frame.
- S0-2: a pantograph copying the master plate (recurring, introduced).
- S1-1: the plate's back; a call folding out into lines.
- S1-2: a timeline with an `impl` delivered in time, and one too late.
- S1-3: **`speckle`** on a macro's pattern line.
- S1-4: a reading line moving down two cards (pause).
- S2-1: **`linearProgressivePixelate`** over the values, the punctuation sharp.
- S2-2: the definition engraved on the plate; a stylus that slips off.
- S2-3: a pattern lit part by part with its match; three tags.
- S2-4: **`wave`** along the tags, one line per crest.
- S2-5: the stylus stalls at a semicolon (pause; callback to S2-2).
- S3-1: **three.js Flow**, tokens riding a curve in and out.
- S4-1: a nameplate with a gap for the name.
- S4-2: a stack of hand-written impls; a plate that overflows.
- S4-3: a cabinet with a nested drawer and two strings to it.
- S4-4: **drei RenderTexture**, a program running inside the compiler's machine.
- S4-5: **`burlap`** drawn back off a token row to show a tree.
- S4-6: one chute and a labelled trapdoor.
- S4-7: **`emboss`** on the name cut into the template.
- S4-8: quotation marks round a slip, against an adding wheel (pause).
- S4-9: **shadows on flat slides**, generated impls casting shadows on the user's file.
- S5-1: **`linearGradientTint`** across a strip of item kinds.
- S5-2: a token held to a gauge.
- S6-1: the pantograph cutting a row of plates (callback to S0-2).

Grepped (`products/*/OUTLINE.md`, `products/*/part*/OUTLINE.md`) for substation, fence, permit, voxel, balloon, cloth, flythrough, toon, boil, bundle, framer, draper, engraver, pantograph, nameplate, trophy: no earlier Rust video uses any of these devices. Earlier signature devices avoided: the music stands and two-ribbon folder (ch. 18), the mesh cage and rule cards, the conveyor, the staircase, shelf of lidded boxes, claim tickets, plate dispenser, *VERIFIED* stamp. `burlap` was used once before as a sack (*Pressed for Good*); here it's a weave drawn back like a dust sheet.
