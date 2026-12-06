# Name the Parts *(series working title)*
### Structs in Rust, in two videos: *Name the Parts* (data) and *Print It, Then Teach It* (behaviour)

*An outline for presentations of Chapter 5, "Using Structs to Structure Related Data", of* The Rust Programming Language, *3rd edition (`material/The-Rust-PL.pdf`, PDF pages 88–101). The chapter splits cleanly in two: what a struct is and how its data behaves (definition, instances, field init shorthand, struct update syntax and its moves, tuple structs, unit-like structs, owned versus borrowed fields), then the rectangles program (from loose variables to a struct, `Debug` printing and `dbg!`, methods, receivers, automatic referencing, associated functions, multiple `impl` blocks).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style.

- **Standalone.** Neither video says "the book", "chapter", "section", "listing", "figure", "part N" or "video N", and neither points at the other. Each opens with its own cold open and closes on its own recap. Ideas the material leans on from earlier (moves, `Copy`, borrowing with `&`) are restated in a sentence where they are used.
- **Compiled, not copied.** Every program on screen was compiled with rustc 1.98.1 (edition 2024) in a scratch project. Every compiler error and every line of output shown is what that compiler printed, trimmed only of the `Compiling …` line and dead-code warnings. Where the printed text differs from today's compiler, the video shows today's.
- **Audience.** Someone who has written a little Rust (variables, functions, `String`, references, moves) and wants to model their own data. No object-oriented background assumed; one sentence compares to objects.
- **Mono rules carry over:** 1/2, never ½; ⇒, never ⟹.

---

## Part 1 · *Name the Parts* (8:38 voiced, 22 frames, 3 pause beats)

**Thesis.** A struct gives a group of values one name for the whole and one name per piece. Everything else follows from that: you build instances by naming fields in any order, read and write them with a dot, and the ordinary rules of moves and copies apply field by field.

| § | Beat | What's on screen |
|---|---|---|
| 0 | **Cold open: a tuple forgets.** `(true, "someusername123", "someone@example.com", 1)`: which one is the email? `.2`? The same data with names. | Tuple card, then the same card relabelled. |
| 0 | **Title.** Road map: define · build · copy and move · tuple structs · own your data. | |
| 1 | **Defining.** `struct User { active: bool, username: String, email: String, sign_in_count: u64 }`: the name, the fields, their types; a template for a type. | Rust panel with call-outs. |
| 1 | **An instance.** `let user1 = User { … }`: `key: value` pairs, in any order. | Two instances side by side, fields shuffled, same value. |
| 1 | **Dot notation.** Read `user1.email`; write it on a `let mut` instance. | |
| 1 | **All or nothing.** No per-field `mut`. Real error E0594 with its "consider changing this to be mutable" help. | Terminal. |
| 1 | **A builder function.** `build_user(email, username) -> User`, the instance as the last expression. | |
| 1 | **Field init shorthand.** `username: username` → `username`. | Strike-through animation. |
| 2 | **Copying most of another.** The long-hand `user2` that repeats `user1.active`, `user1.username`, `user1.sign_in_count`. | |
| 2 | **Struct update syntax.** `User { email: …, ..user1 }`; `..user1` last; explicit fields in any order. | |
| 2 | **It moves, field by field.** Diagram: `active` and `sign_in_count` copied (`Copy` types), `username` moved (a `String`), `email` new. | Field-to-field arrows. |
| 2 | **Pause 1.** After that update, which still compile: `user1.email`, `user1.username`, `user1.active`? *Answer:* email ✓ (never moved), username ✗ (real E0382 "borrow of moved value: `user1.username`"), active ✓ (copied). | |
| 2 | **When `user1` survives.** Give `user2` new `String`s for both; only `Copy` fields come from `user1`. | |
| 3 | **Tuple structs.** `struct Color(i32, i32, i32); struct Point(i32, i32, i32);` a name for the whole, none for the parts. | |
| 3 | **Pause 2.** `fn takes_color(c: Color)` called with `Point(0, 0, 0)`? *Answer:* no; real E0308 "expected `Color`, found `Point`". Each struct is its own type. | |
| 3 | **Using them.** `.0`, `.1`, `.2`; destructuring needs the name: `let Point(x, y, z) = origin;`. | |
| 3 | **Unit-like structs.** `struct AlwaysEqual;` `let subject = AlwaysEqual;`, like `()`; useful when a type needs behaviour but no data. | |
| 4 | **Owning the data.** Why `String` and not `&str`: each instance owns its data, valid as long as the instance. | |
| 4 | **Try `&str`.** Real E0106 "missing lifetime specifier" ×2, with the `struct User<'a>` / `&'a str` suggestion. Lifetimes are the promise that borrowed data outlives the struct; until then, use owned types. | Terminal, trimmed. |
| 4 | **Pause 3.** Which fields need a lifetime: `active: bool`, `name: String`, `tag: &str`, `count: u64`? *Answer:* only `tag`. | |
| 5 | **Three shapes.** Named-field struct, tuple struct, unit-like struct, side by side. | |
| 5 | **Close.** Data with names is half the story; a type can also carry what it can do. | |

## Part 2 · *Print It, Then Teach It* (11:34 voiced, 23 frames, 3 pause beats)

**Thesis.** Start with two loose numbers and end with a `Rectangle` that can print itself and answer questions about itself. Each step is the compiler or the reader asking for more meaning, and each answer is a small piece of syntax.

| § | Beat | What's on screen |
|---|---|---|
| 0 | **Cold open.** `area(width1, height1)` → `1500`: two numbers that belong together, and nothing says so. | |
| 0 | **Title.** Road map: a struct · printing it · methods · associated functions. | |
| 1 | **Loose variables.** The signature `fn area(width: u32, height: u32) -> u32` hides that they're one rectangle; `area(width1, height2)` compiles just the same. | |
| 1 | **A tuple.** `area(rect1)`, `dimensions.0 * dimensions.1`: one argument, but which index is the width? | |
| 1 | **A struct.** `struct Rectangle { width: u32, height: u32 }`, `fn area(rectangle: &Rectangle)`, `area(&rect1)`: borrowed, so `main` keeps `rect1`; reading fields through a borrow moves nothing. | |
| 2 | **`{}` fails.** Real E0277 "`Rectangle` doesn't implement `std::fmt::Display`", with today's help pointing at the struct and the note suggesting `{:?}`. Display is for users; Rust won't guess the layout. | Terminal. |
| 2 | **`{:?}` fails too.** Real E0277 "`Rectangle` doesn't implement `Debug`", with today's help "consider annotating `Rectangle` with `#[derive(Debug)]`". | Terminal. |
| 2 | **`#[derive(Debug)]`.** Output `rect1 is Rectangle { width: 30, height: 50 }`; with `{:#?}` one field per line. | |
| 2 | **`dbg!`.** Takes ownership, prints file:line:column, the expression and its value to stderr, hands the value back. Real output `[src/main.rs:10:16] 30 * scale = 60` and `[src/main.rs:14:5] &rect1 = Rectangle { … }`. | Two-stream terminal. |
| 2 | **Pause 1.** `dbg!(rect1);` without the `&`, then `rect1.width`: does it compile? *Answer:* no; real E0382, with "consider borrowing instead of transferring ownership: `dbg!(&rect1)`". | |
| 3 | **A method.** `impl Rectangle { fn area(&self) -> u32 { … } }`, `rect1.area()`. | |
| 3 | **`&self`.** Short for `self: &Self`; `Self` is the `impl`'s type. Three receivers: `&self` reads, `&mut self` changes, `self` consumes (rare: transforms). | |
| 3 | **Pause 2.** `fn double_width(???) { self.width *= 2; }`: which receiver? *Answer:* `&mut self` (real E0594 with `&self`: "`self` is a `&` reference, so it cannot be written to"), and the caller's binding must be `let mut` (real E0596 "cannot borrow `rect1` as mutable, as it is not declared as mutable"). | |
| 3 | **Why methods.** Organisation: what a `Rectangle` can do lives in one `impl`; no repeated type in every signature. | |
| 3 | **A method named like a field.** `fn width(&self) -> bool`; `rect1.width()` vs `rect1.width`. Getters: the usual reason, read-only access to a private field. | |
| 3 | **No `->` operator.** `p1.distance(&p2)` is `(&p1).distance(&p2)`; Rust adds `&`, `&mut` or `*` to match the receiver. | |
| 3 | **More parameters.** `can_hold(&self, other: &Rectangle) -> bool`; real output `true` / `false`. | The three rectangles drawn to scale from one corner. |
| 3 | **Pause 3.** `rect1.can_hold(&rect1)`? *Answer:* `false` (real output): the comparison is strict `>`. `>=` if touching edges should count. | |
| 4 | **Associated functions.** No `self`: `fn square(size: u32) -> Self { Self { width: size, height: size } }`, called `Rectangle::square(3)` → `Rectangle { width: 3, height: 3 }`. `String::from` is one too. `new` is a convention, not a keyword. | |
| 4 | **`::` versus `.`.** Type then `::` for associated functions; value then `.` for methods. | |
| 4 | **Several `impl` blocks.** Legal and equivalent to one. | |
| 5 | **The finished program.** Struct, derive, one `impl`, `main`. | |
| 5 | **Recap.** | |

---

## Checks and corrections (rustc 1.98.1, edition 2024)

1. **Debug output spacing.** The printed text shows `Rectangle {width: 30, height: 50}`; the compiler prints `Rectangle { width: 30, height: 50 }`, with spaces inside the braces. The video shows the real output.
2. **The missing-`Debug` help has changed.** The printed note "add `#[derive(Debug)]` to `Rectangle` or manually `impl Debug for Rectangle`" is now a suggestion: "help: consider annotating `Rectangle` with `#[derive(Debug)]`", shown as a one-line diff. The missing-`Display` error now also has a help pointing at the struct definition. The video shows today's text.
3. **Confirmed unchanged:** E0594 (assigning through `&self`, and to a field of a non-`mut` instance), E0596 (calling a `&mut self` method on a non-`mut` binding), E0308 (a `Point` where a `Color` is expected), E0106 lifetime messages and suggestions, `dbg!` positions `10:16` and `14:5` (with the listing's blank lines), `1500`, `true`/`false`, the E0382 partial-move error naming `user1.username`, and that `user1.email` and `user1.active` stay usable after the update.
4. **An extraction artefact, not an error:** one listing in the PDF text shows `height: 50` after the closing brace; the rendered page is fine.
5. **Worth saying aloud:** `can_hold` uses strict `>`, so a rectangle can't hold itself, or one of the same size. Not a mistake, but a choice the code makes silently; it becomes Part 2's third pause.

## Spoken forms

Pretested on eleven_v4 and read back with scribe_v2 before rendering. Notation is spelled out in the narration where it's spoken at all (`{:?}` → "colon question mark", `&self` → "ampersand self"); gen-narr maps the rest (see each part's `tools/gen-narr.mjs`).

## Open choices

- Titles. Alternatives: *Fields With Names* / *Structs, Named*; *A Rectangle That Knows Its Area* / *Methods Come Home*.
- Part 1 keeps the builder function and the field init shorthand as two frames (the shorthand frame strikes the repeated names in place).
- Part 2 shows the C and C++ comparison in two dim lines (`obj.f()` and `ptr->f()`) before the Rust equivalence, rather than a fuller pointer example.
- Part 1 runs shorter than first planned (8:38 against ≈ 12 min): the beats were all covered; nothing was cut.
