# One of These *(working title)*
### Enums and pattern matching in Rust, in two parts: types that are exactly one of a few things, `Option` in place of null, and `match`, `if let` and `let…else` to handle every case

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Enums and Pattern Matching": `material/The-Rust-PL.pdf`, PDF pp. 102–114. Builder tags like *[p. 104]* name the source pages, for the builder only. Every program and error on screen was compiled and run with rustc/cargo 1.98.1 (`check/run.sh` rebuilds all nine and diffs the outputs: 9/9 match).*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two parts, each standalone.**
  - **Part 1, *One of These*** (~10 min): defining enums, putting data in variants, methods on enums, and `Option<T>` as Rust's answer to null.
  - **Part 2, *Every Case Covered*** (~12 min): `match`, patterns that bind, exhaustiveness, catch-alls and `_`, `if let`, and `let…else`.

  Neither says "part 2 of", and neither refers to the other.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a section name. No forward references: the source's pointers to generics, modules and patterns later on are dropped, and each idea is explained on the spot as far as it's needed. Tony Hoare is credited as history.
- **Code, commands and compiler output are exact,** as rustc/cargo 1.98.1 prints them. Where today's compiler says more than the printed text, the extra is shown faded or cut with `…` (Appendix A). Anything drawn that isn't real output is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a part, across the two parts, or from earlier videos (grepped against every outline in `products/`; replacements in Appendix F). The exceptions are the named recurring elements and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `duotone`, the struct's two separate fields (S1-3);
    - `shrinkwrap`, four bytes packed into one variant (S1-5);
    - `mirror`, four structs against one enum (S2-2);
    - `shatter`, a null used as a value (S3-1);
    - `hue`, each concrete `T` making a different type (S3-3);
    - `magnify`, the compiler's caret on `x + y` (S3-4).
  - **Part 2:**
    - `glow`, the arm that matches (S1-2);
    - `speckle`, a dice roll landing (S5-1);
    - `irisWipe`, the compiler closing in on the missing case (S4-1);
    - `outline`, `_` matching without binding (S5-3);
    - `xyTranslate`, the happy path running straight down (S7-3);
    - `radialWipe`, the close (S8-1).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½; check `::`, `=>`, `←` and the box-drawing arrows of compiler messages in JetBrains Mono.

---

## 0. Production frame

| | Part 1 · *One of These* | Part 2 · *Every Case Covered* |
|---|---|---|
| **Target runtime** | ≈ 10 min: 5 sections, 17 beats, about 8,100 characters at the real eleven_v4 rate (about 13.5 characters a second) | ≈ 12 min: 9 sections, 20 beats, about 9,700 characters |
| **Assumed audience** | Has written a little Rust: variables, functions, structs with `impl`, `println!` with `{:?}`. | Same, plus what an enum is (recapped in 30 seconds). |
| **Thesis** | A struct says "this *and* that"; an enum says "exactly *one of* these". Each variant can carry its own data, of its own shape, and still be one type that functions and methods accept. The most useful enum is `Option<T>`. It takes the place of null, and because `Option<T>` and `T` are different types, the compiler won't let you use a maybe-value as if it were surely there. | `match` compares a value against patterns, in order, and runs the first arm that fits. Patterns can pull data out of variants. The compiler insists that every case is covered, so a forgotten `None` is a compile error, not a crash. `_` and named catch-alls cover the rest. `if let` handles one pattern when the rest don't matter, at the price of that check; `let…else` keeps the main path straight by returning early when the pattern doesn't fit. |
| **One-line answer** | One of a few things, each with its own data, and "maybe" spelled as a type. | Every case covered: by `match`, or deliberately set aside with `_`, `if let` or `let…else`. |

**Terminology** (say each once, where it first appears):
- **Part 1:** enum (enumeration), variant, namespaced with `::`, associated data, constructor function, `impl` on an enum, `Option<T>`, `Some`/`None`, null, prelude, generic type parameter (only as "the `T` stands for whatever type goes inside"), type annotation.
- **Part 2:** `match`, arm, pattern, `=>`, binding, exhaustive, catch-all, `_` placeholder, unit value `()`, `if let`, `else`, `let…else`, happy path, early return.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`enum`, `match`, `if`, `let`, `else`, `fn`, `impl`, `return`) violet;
  - types and variants (`IpAddr`, `Option<i32>`, `Some`, `Coin::Penny`) teal;
  - values and literals gold;
  - functions and macros blue;
  - compiler errors red, warnings gold, successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements** (the type badge, a small teal plate naming a value's type, is notation, not a device):
  1. **the Rust code card;**
  2. **the terminal card**, holding `cargo run` and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, caret and labels;
  4. **the countdown ring;**
  5. **in Part 2 only, the coin-sorting track**, the source's own image of `match`: a sloping track with one hole per arm, in order. It recurs in S0, S1, S2, S3 and S4, and is called back in S8.
- **Worlds:**
  - Part 1 draws its few metaphors from **a lost-property office**: found items, their labels, the shelf where a claimed item may or may not be.
  - Part 2 uses **the coin-sorting track**.

  Neither world is used by an earlier video (grepped).
- **Never more than about 4 lines of text** besides a code or terminal card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - `IpAddrKind { V4, V6 }` and `route`.
  - The struct version, `IpAddr { kind, address }`, with `127.0.0.1` and `::1`.
  - The data-carrying enums, `V4(String)` and then `V4(u8, u8, u8, u8)`. Printed with `{:?}`: `V4(127, 0, 0, 1) V6("::1")`.
  - The standard library's shape: `V4(Ipv4Addr)`, `V6(Ipv6Addr)`.
  - `Message { Quit, Move { x, y }, Write(String), ChangeColor(i32, i32, i32) }` and `m.call()`.
  - `Some(5)`, `Some('e')`, `None: Option<i32>`, printed `Some(5) Some('e') None`.
  - The rejected `x + y`. Its error, as printed today:
    ```text
    error[E0277]: cannot add `Option<i8>` to `i8`
     --> src/main.rs:5:17
      |
    5 |     let sum = x + y;
      |                 ^ no implementation for `i8 + Option<i8>`
      |
      = help: the trait `Add<Option<i8>>` is not implemented for `i8`
    ```
    Today's rustc then adds a "help: the following other types implement trait `Add<Rhs>`" section, about ten more lines, shown faded and cut.
- **Part 2:**
  - **`Coin` and `value_in_cents`.** Penny prints `Lucky penny!` and is worth 1, nickel 5, dime 10, quarter 25. `Quarter(UsState)` prints `State quarter from Alaska!`. One of each, as run: total 41.
  - **`plus_one`:** `Some(5)` gives `Some(6)`; `None` gives `None`.
  - **The missing arm**, as printed today:
    ```text
    error[E0004]: non-exhaustive patterns: `None` not covered
     --> src/main.rs:3:15
      |
    3 |         match x {
      |               ^ pattern `None` not covered
      |
    note: `Option<i32>` defined here
    …
      = note: the matched value is of type `Option<i32>`
    help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
      |
    4 ~             Some(i) => Some(i + 1),
    5 ~             None => todo!(),
      |
    ```
  - **The dice:**
    - `dice_roll = 9` with `other => move_player(other)` moves 9 spaces;
    - the catch-all put first draws `warning: unreachable pattern`, with `----- matches any value` and `^ no value can reach this`;
    - `_ => reroll()`;
    - `_ => ()`.
  - **`if let`:** `config_max = Some(3u8)` prints `The maximum is configured to be 3`. Counting non-quarters with `if let … else`, *for example* over penny, Alaska quarter, dime, nickel and Alabama quarter, gives 3.
  - **`let…else`:** `describe_state_quarter` gives:
    - `Some("Alabama is pretty old, for America!")` (Alabama admitted 1819);
    - `Some("Alaska is relatively new.")` (1959);
    - `None` for a dime.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S1.5, One struct for both?** Could a single struct hold a V4 address as four `u8`s and a V6 address as one `String`? *(No. A struct has one fixed set of fields. An enum's variants each carry their own data, and the result is still one type.)*
  2. **S3.3, What type?** What is the type of `Some('e')`, and why does `let absent_number = None;` need a type written on it? *(`Option<char>`. `None` alone says nothing about what a `Some` would hold, so Rust can't infer `T`; write `Option<i32>`.)*
  3. **S3.4, Will it add?** `x: i8 = 5` and `y: Option<i8> = Some(5)`. Does `x + y` compile? *(No. `Option<i8>` and `i8` are different types; rustc reports "cannot add `Option<i8>` to `i8`". You must get the `i8` out first.)*
- **Part 2:**
  1. **S3.2, Which arm?** `plus_one(None)`: which arm runs, and are the later arms looked at? *(The first, `None => None`. It returns `None`, and no other arm is compared.)*
  2. **S5.2, Catch-all first.** Move `other => move_player(other)` above the `3` and `7` arms. What happens? *(It compiles with warnings, "unreachable pattern": every roll falls into the first arm, so `3` and `7` can never run.)*
  3. **S7.3, Alaska.** `describe_state_quarter(Coin::Quarter(UsState::Alaska))` returns what? *(`Some("Alaska is relatively new.")`. Alaska didn't exist in 1900; it became a state in 1959.)*

---

# PART 1 · *One of These* (~10 min)

## S0. Cold open (~0.6 min) *[p. 102]*

**S0.1: Either, never both**
- An IP address is version four or version six: never both, and nothing else. A struct groups things that are all there at once. For "exactly one of these", Rust has another kind of type: the enum.
- *On screen:* the two address styles, `127.0.0.1` and `::1`, *for example*; the words "one of".

*Animation, slide S0-1*
- On "version four", `127.0.0.1` sets into a single address slot in gold; on "version six", `::1` arrives and pushes it out sideways. The slot never holds two.
- On "never both", the two addresses try to sit in the slot together and bounce apart.
- On "an enum", the slot gains a teal label above it, `IpAddrKind`, and the two addresses fan out beneath as its two choices. End state: one labelled slot, two named choices.

**S0.2: Title**
- Title "One of These"; subtitle "Enums, and `Option` in place of null".
- *On screen:* the title card.

*Animation, slide S0-2*
- A found-item label, the lost-property world's first and only appearance here, swings in on a string and reads **One of These**. The subtitle types beneath it.
- The label settles and the string goes still. Nothing else moves.

## S1. Defining an enum (~3.2 min) *[pp. 102–104]*

**S1.1: List the possibilities**
- `enum IpAddrKind { V4, V6 }` lists the possible kinds. Each one is a *variant*. `IpAddrKind` is now a type like any other.
- *On screen:* the code card with the enum.

*Animation, slide S1-1*
- The code card types `enum IpAddrKind {`; on "V4" and "V6" each variant line slides in from the left in teal.
- On "variant", a thin bracket draws down the right side of the two lines, labelled **exactly one**.
- On "a type like any other", the name `IpAddrKind` lifts out of the code and stamps a teal type badge in the corner, which stays for the scene.

**S1.2: Values, and one type for both**
- `let four = IpAddrKind::V4;` and `let six = IpAddrKind::V6;`: variants are namespaced under the enum's name, with `::`.
- Both values have the same type, so one function takes either: `fn route(ip_kind: IpAddrKind) {}`, called with `route(IpAddrKind::V4)` and `route(IpAddrKind::V6)`.
- *On screen:* the two `let` lines, then `route` and its two calls.

*Animation, slide S1-2*
- On "namespaced", the `::` in `IpAddrKind::V4` lights, and a short path draws from the enum's name down to the `V4` row of S1-1's card, still faded at the edge.
- On "one function", `route`'s parameter `ip_kind: IpAddrKind` appears as an opening shaped like the type badge. `V4` slides in and fits; `V6` follows and fits the same opening.
- End state: the two calls listed, each with a green tick at its end.

**S1.3: First try: a struct around it**
- To store the address itself, a struct could bundle a kind and a `String`: `IpAddr { kind: IpAddrKind, address: String }`. `home` is `V4` with `127.0.0.1`, and `loopback` is `V6` with `::1`.
- It works, but it's two things tied together: a kind field, and an address that doesn't know which kind it belongs to.
- *On screen:* the struct and its two instances.

*Animation, slide S1-3*
- The struct card builds; `home` and `loopback` fill in field by field.
- On "two things tied together", `duotone` maps the card to two tones (its only use in Part 1), one for the `kind` column and one for the `address` column. The two fields read as separate pieces sitting side by side.
- On "doesn't know which kind", a dotted line between `V6` and `"::1"` flickers and breaks. End state: two tones, the link broken.

**S1.4: Data inside the variant**
- Put the data in the variant instead: `enum IpAddr { V4(String), V6(String) }`, with `let home = IpAddr::V4(String::from("127.0.0.1"));`. No struct needed.
- Each variant's name is also a function that builds a value: `IpAddr::V4(…)` takes a `String` and returns an `IpAddr`. You get it automatically.
- *On screen:* the enum and the two constructions.

*Animation, slide S1-4*
- The struct of S1-3 dissolves; the string `"127.0.0.1"` drops straight into the `V4` row, which opens a pair of parentheses to receive it.
- On "a function", `IpAddr::V4` lifts off as a small blue function sign: `String → IpAddr`. The string goes in one side and a whole `IpAddr` value comes out the other.
- End state: two built values, `V4("127.0.0.1")` and `V6("::1")`.

**S1.5: Each variant its own shape (pause)**
- Variants can hold different amounts and types of data: `V4(u8, u8, u8, u8)` and `V6(String)`. `IpAddr::V4(127, 0, 0, 1)` prints as `V4(127, 0, 0, 1)`.
- **Pause:** could one struct hold V4 as four `u8`s and V6 as one `String`?
- *Pause, 4 s.* Answer: no. A struct has one fixed set of fields. An enum gives each variant its own, and it's still one type.
- *On screen:* the enum; the question; then the printed value in a terminal card.

*Animation, slide S1-5*
- On "four", four gold `u8` cells, 127, 0, 0 and 1, line up under `V4`. On "packed", `shrinkwrap` (its only use) pulls a skin tight around them into one variant-shaped parcel. `V6`'s single `String` sits beside it in a different shape.
- During the countdown, only the question and the ring.
- After the ring: a struct outline tries to fit both shapes into one set of fields and can't close. The terminal card prints `V4(127, 0, 0, 1) V6("::1")`.

**S1.6: The standard library's version**
- This is common enough that the standard library defines `IpAddr`, with the same two variants, holding the structs `Ipv4Addr` and `Ipv6Addr`. A variant can hold anything: strings, numbers, structs, even another enum.
- Defining our own `IpAddr` doesn't clash with it, because we never brought the standard library's into scope.
- *On screen:* `struct Ipv4Addr { --snip-- }`, `struct Ipv6Addr { --snip-- }`, `enum IpAddr { V4(Ipv4Addr), V6(Ipv6Addr) }`.

*Animation, slide S1-6*
- The two struct cards slide in folded in half, with `--snip--` on the fold, then slot into the `V4` and `V6` parentheses like inserts into a case.
- On "even another enum", a tiny teal enum card appears in a third, illustrative slot, tagged *for example*, and fades.
- On "doesn't clash", the two `IpAddr` names, ours and the standard library's, stand on two separate rows with a gap between them; neither moves.

## S2. Message: four shapes, one type (~1.8 min) *[pp. 104–105]*

**S2.1: Four variants, four shapes**
- `enum Message { Quit, Move { x: i32, y: i32 }, Write(String), ChangeColor(i32, i32, i32) }`:
  - `Quit` holds nothing;
  - `Move` has named fields, like a struct;
  - `Write` holds a `String`;
  - `ChangeColor` holds three `i32`s.
- *On screen:* the enum, with a small table of what each variant holds.

*Animation, slide S2-1*
- Each variant appears with a tiny picture of its data, drawn from its real shape:
  - `Quit`, an empty pair of brackets;
  - `Move`, a point plotted at `x, y`, *for example*;
  - `Write`, a line of text;
  - `ChangeColor`, three numbers that mix into a coloured dot, *for example*.
- The four sit in one teal frame labelled `Message`. Nothing else moves.

**S2.2: Four structs, or one enum**
- The same data could be four structs: `struct QuitMessage;` (unit), `struct MoveMessage { x, y }`, `struct WriteMessage(String);` and `struct ChangeColorMessage(i32, i32, i32);`. But then they are four types, and a function couldn't easily take any of them. The enum is one type.
- *On screen:* the four structs beside the enum.

*Animation, slide S2-2*
- On "four structs", `mirror` (its only use) reflects the enum's four rows across a vertical line into the four struct definitions, line for line.
- On "four types", each mirrored struct gets its own type badge, four teal badges. The enum side keeps one.
- On "a function couldn't", a parameter slot shaped like one badge tries each struct and rejects three; on the enum side, all four variants pass the single `Message` slot.

**S2.3: Methods on an enum**
- Like structs, enums can have methods. With `impl Message { fn call(&self) { … } }`, `let m = Message::Write(String::from("hello")); m.call();` runs `call` with `self` being that `Write("hello")` value.
- *On screen:* the `impl` block and the two lines.

*Animation, slide S2-3*
- `m.call()` types; on "`self`", an arrow from `&self` in the method's signature runs back to the value `Write("hello")` bound to `m`. The value's text glows faintly where the arrow lands.
- Run *for example*: the terminal card prints `called on Write("hello")`, from a `call` body that prints `self`. It's labelled *for example*, since the source's body is empty.

## S3. Option: something or nothing (~3.4 min) *[pp. 105–107]*

**S3.1: The billion-dollar mistake**
- Many languages have null, a value meaning "no value". Tony Hoare, who introduced null references, called it his "billion-dollar mistake" in 2009. It was "simply because it was so easy to implement", and it led to "innumerable errors, vulnerabilities, and system crashes".
- The trouble isn't the idea of absence. It's that null hides inside every type, so you can use it as if it were a real value.
- *On screen:* the short quotation, credited "Tony Hoare, 2009".

*Animation, slide S3-1*
- The quotation sets in three lines on a found-item card from the lost-property office (*illustration*), with Hoare's name and the year beneath it.
- On "as if it were a real value", a variable box marked `null` is handed to an addition as if it held a number. On "crashes", `shatter` (its only use) breaks the box apart.
- End state: the fragments settle and dim; the quotation stays.

**S3.2: Option<T>**
- Rust has no null. Instead, the standard library has an enum: `enum Option<T> { None, Some(T) }`. It's in the prelude, so `Some` and `None` work without `Option::`. `<T>` means `Some` can hold one value of any type.
- *On screen:* the definition of `Option<T>`.

*Animation, slide S3-2*
- The definition builds. On "None", a shelf space in the lost-property office appears, empty, with a found-item label reading `None`. On "Some", the same space holds an item with the label `Some(…)`.
- On "the prelude", the prefix `Option::` fades off both labels; `Some` and `None` stand alone.
- End state: two shelf spaces, one empty and one full, under one heading, `Option<T>`.

**S3.3: Different T, different type (pause)**
- `let some_number = Some(5);` is an `Option<i32>`. `let some_char = Some('e');` is an `Option<char>`, a different type. Rust infers both from what's inside.
- `let absent_number: Option<i32> = None;` needs its type written.
- **Pause:** the type of `Some('e')`, and why the annotation?
- *Pause, 4 s.* Answer: `Option<char>`. A bare `None` doesn't say what a `Some` would hold.
- *On screen:* the three lines; their printout `Some(5) Some('e') None`.

*Animation, slide S3-3*
- `Some(5)` appears with a teal type badge, `Option<i32>`. On "a different type", `Some('e')` arrives beside it and `hue` (its only use) turns its badge a different colour, `Option<char>`: same shape, different type.
- During the countdown, only the question and the ring.
- After the ring: a bare `None` appears with a badge reading `Option<?>`; the annotation `: Option<i32>` slides in and fills the `?`.

**S3.4: Option<i8> is not an i8 (pause)**
- `let x: i8 = 5; let y: Option<i8> = Some(5); let sum = x + y;`
- **Pause:** does it compile?
- *Pause, 4 s.* Answer: no, error E0277, "cannot add `Option<i8>` to `i8`". Today's compiler goes on to list which additions *do* exist.
- *On screen:* the code; after the ring, the compiler message card.

*Animation, slide S3-4*
- The three lines type. During the countdown, only the question and the ring.
- After the ring: the compiler card builds in rustc's layout. On "no implementation", `magnify` (its only use) sweeps a lens to the caret under `+` and the label `no implementation for `i8 + Option<i8>``.
- The card's further help section appears faded, collapsed to its first line and `…`, labelled *today's rustc adds this*.

**S3.5: Handle the "nothing" first**
- That's the point: an `Option<i8>` must be turned into an `i8` before you can do `i8` things with it. Wherever a type isn't `Option`, the value is surely there. Where it is `Option`, the compiler makes you handle "nothing" first.
- To use what's inside, you need code that runs for `Some` and other code for `None`.
- *On screen:* `i8` and `Option<i8>` side by side; the two cases.

*Animation, slide S3-5*
- Two lanes appear: on the left, plain `i8` values going straight into `+`; on the right, `Option<i8>` values stop where their lane divides.
- On "handle 'nothing' first", the division opens into two exits, `Some(n)`, out of which an `i8` walks on to the `+`, and `None`, which leads to its own small box of code.
- End state: the right lane with its two exits; nothing moving.

## S4. Close (~0.5 min) *[p. 114]*

**S4.1: One of these**
- An enum is exactly one of its variants, and each variant can carry its own data. `Option<T>` is the enum for "maybe", and because it's a different type from `T`, the compiler won't let a missing value slip through.
- End line: "One of a few things, each with its own data, and 'maybe' spelled as a type."
- *On screen:* the scene's three cards; the end line.

*Animation, slide S4-1*
- S1-5's packed `V4` parcel, S2-1's `Message` frame and S3-2's two shelf spaces return small, side by side, as callbacks.
- On "the compiler won't let", a thin green rule draws under all three. The end line sets beneath. Nothing else moves.

---

# PART 2 · *Every Case Covered* (~12 min)

## S0. Cold open (~0.7 min) *[pp. 107, 102]*

**S0.1: Coins down a track**
- A coin-sorting machine: coins slide down a track with holes of different sizes, and each falls through the first hole it fits. Rust's `match` works the same way: a value slides past a list of patterns and drops into the first that fits.
- Thirty seconds of background: an enum is a type whose value is exactly one of its variants, and `Option<T>` is the enum for "something, `Some`, or nothing, `None`".
- *On screen:* the coin-sorting track; a two-line enum recap.

*Animation, slide S0-1*
- The coin-sorting track draws in (*illustration*): a sloping rail with four holes of rising size, the video's recurring element.
- On "the first hole it fits", a single coin rolls down, passes a too-small hole, and drops through the next.
- On the recap, a two-line card sits beside the track: `enum Option<T> { None, Some(T) }`. The track stays.

**S0.2: Title**
- Title "Every Case Covered"; subtitle "`match`, `if let` and `let…else`".
- *On screen:* the title.

*Animation, slide S0-2*
- The title lettering lies along the track's rail; each word drops into place as if falling through a hole, left to right.
- End state: the title on the rail.

## S1. match (~2.2 min) *[pp. 107–108]*

**S1.1: Arms, patterns, code**
- `enum Coin { Penny, Nickel, Dime, Quarter }` and `fn value_in_cents(coin: Coin) -> u8 { match coin { Coin::Penny => 1, Coin::Nickel => 5, Coin::Dime => 10, Coin::Quarter => 25, } }`.
- `match` takes a value of any type, unlike `if`, which needs a `bool`. Then come the arms: each has a pattern, `=>`, and code, and arms are separated by commas.
- *On screen:* the code card.

*Animation, slide S1-1*
- The `match` types. On "arms", each arm becomes one hole of the track, labelled with its pattern; the `=> value` part hangs under its hole.
- On "any type", `if`'s condition slot shows `bool` only, beside `match`'s slot, which shows `Coin`.
- End state: four labelled holes, values under them.

**S1.2: First fit wins, and its value is the answer**
- `match` compares the value against each pattern in order. The first that fits runs, and its value becomes the value of the whole `match`.
- *On screen:* `value_in_cents(Coin::Dime)` flowing through.

*Animation, slide S1-2*
- A `Dime` rolls down the track: past `Penny`, past `Nickel`, and into `Dime`. On "the first that fits", `glow` (its only use) lights the `Coin::Dime => 10` arm.
- On "the value of the whole `match`", the `10` rises out of the arm and becomes the function's return value, beside the call.
- End state: the lit arm, `value_in_cents(Coin::Dime) = 10`.

**S1.3: More than one line**
- An arm can be a block in braces. Here the penny arm prints and still returns `1`:
  ```rust
  Coin::Penny => {
      println!("Lucky penny!");
      1
  }
  ```
  The block's last expression is its value.
- *On screen:* the arm; the terminal card printing `Lucky penny!`.

*Animation, slide S1-3*
- The penny arm opens downward into a block. On "prints", the terminal card types `Lucky penny!`. On "still returns", the `1` on the block's last line slides out of the bottom of the hole.
- End state: the block, the terminal line, and `1`.

## S2. Patterns that bind (~1.3 min) *[pp. 108–109]*

**S2.1: A quarter with a state on it**
- From 1999 to 2008, US quarters had a design for each of the 50 states. So `Quarter(UsState)` holds one, and the arm `Coin::Quarter(state) => { println!("State quarter from {state:?}!"); 25 }` binds `state` to it.
- `value_in_cents(Coin::Quarter(UsState::Alaska))` prints `State quarter from Alaska!`.
- *On screen:* `UsState` and the new arm; the terminal card. One of each coin, run *for example*, totals `41`.

*Animation, slide S2-1*
- A quarter rolls down the track with `Alaska` on its face. On "binds", as it drops into the `Quarter(state)` hole, the word `Alaska` lifts off its face and sits in the code as `state = UsState::Alaska`.
- On "prints", the terminal card types `State quarter from Alaska!`.
- End state: a sum line under the track, 1 + 5 + 10 + 25, coming to `total = 41` (*for example*, as run).

## S3. Matching Option (~1.4 min) *[pp. 109–110]*

**S3.1: plus_one**
- The same works for `Option`:
  ```rust
  fn plus_one(x: Option<i32>) -> Option<i32> {
      match x {
          None => None,
          Some(i) => Some(i + 1),
      }
  }
  ```
- `plus_one(Some(5))` doesn't fit `None`, so it fits `Some(i)` with `i = 5`, and gives back `Some(6)`.
- *On screen:* the function; the run printing `Some(6) None`.

*Animation, slide S3-1*
- The track now has two holes, `None` and `Some(i)`. `Some(5)` rolls past `None`; on "i = 5", it drops into `Some(i)` and its `5` lifts into the `i` of `i + 1`.
- On "gives back", `Some(6)` slides out beneath. The terminal card's first value prints, `Some(6)`.

**S3.2: Pause: which arm?**
- `plus_one(None)`: which arm runs, and are the later arms compared?
- *Pause, 4 s.* Answer: the first, `None => None`. It returns `None`, and no other arm is looked at.

*Animation, slide S3-2*
- During the countdown, only the question and the ring.
- After the ring: `None` rolls onto the track and drops into the first hole straight away. The `Some(i)` hole stays dark, with a faint "not compared" tag. The terminal card completes: `Some(6) None`.

## S4. Matches are exhaustive (~1.5 min) *[p. 110]*

**S4.1: The forgotten None**
- Leave out the `None` arm and it won't compile: `error[E0004]: non-exhaustive patterns: `None` not covered`. The compiler even says which pattern is missing.
- *On screen:* the code with one arm; the compiler message card, as printed today.

*Animation, slide S4-1*
- The track loses its `None` hole. A `None` rolls down, finds no hole, and reaches the end of the track.
- Before it can fall off, the compiler card builds over the track. On "which pattern is missing", `irisWipe` (its only use) closes in from the edges onto the caret and the label `pattern `None` not covered`.
- The note lines in between appear faded, as `…`.

**S4.2: The fix it suggests**
- The message suggests the fix, adding `None => todo!(),` after the `Some` arm. Matches in Rust are exhaustive: every possibility must be covered. With `Option`, that rules out the billion-dollar mistake of using a value that isn't there.
- *On screen:* the help lines `4 ~ … Some(i) => Some(i + 1),` and `5 ~ … None => todo!(),`.

*Animation, slide S4-2*
- The help lines type with their `~` markers. On "adding", the `None => todo!(),` line lifts out of the card and slots into the code; the track grows its missing hole.
- On "every possibility", the coin from S4-1 falls through the new hole. A green tick sits at the end of the track.

## S5. Catch-alls and _ (~2 min) *[pp. 110–111]*

**S5.1: Everything else, by name**
- A dice game: roll a 3 and get a fancy hat, roll a 7 and lose one, roll anything else and move that many spaces.
  ```rust
  match dice_roll {
      3 => add_fancy_hat(),
      7 => remove_fancy_hat(),
      other => move_player(other),
  }
  ```
- `other` matches everything not listed and binds it. So the `match` is exhaustive even though not every `u8` is written out. With `dice_roll = 9`: move 9 spaces.
- *On screen:* the code; a run printing `move 9 spaces`, from a `move_player` that prints, labelled *for example*.

*Animation, slide S5-1*
- A die rolls onto the screen and lands showing 9, with `speckle` (its only use) scattering a spray of dots as it settles.
- On "everything not listed", the track's last hole widens to the whole width of the rail and is labelled `other`. The 9 passes the `3` and `7` holes and drops into it, and `other = 9` appears in the code.
- The terminal card prints `move 9 spaces` (*for example*).

**S5.2: Pause: catch-all first**
- The catch-all has to come last, because arms are tried in order.
- **Pause:** move `other => move_player(other)` above the `3` and `7` arms. What happens?
- *Pause, 4 s.* Answer: it compiles with warnings, `warning: unreachable pattern`. Every roll falls into the first arm, so `3` and `7` can never run.
- *On screen:* the reordered `match`; after the ring, the warning card as printed today, with `----- matches any value` and `^ no value can reach this`.

*Animation, slide S5-2*
- The `other` arm slides from the bottom to the top. During the countdown, only the question and the ring.
- After the ring: the warning card builds in gold. On "no value can reach", the `3` and `7` holes grey out and close over.

**S5.3: _ and ()**
- If the value isn't needed, use `_`: it matches anything and binds nothing, so there's no unused-variable warning. New rule, roll again: `_ => reroll()`.
- New rule again, nothing happens: `_ => ()`, the unit value, meaning "run no code".
- *On screen:* the two versions of the last arm.

*Animation, slide S5-3*
- On "`_`", the last hole's label changes from `other` to `_`. `outline` (its only use) reduces the 9 that drops through to its bare outline: matched, but its value isn't kept.
- On "`reroll()`", the arm's code changes; on "`()`", it changes again to an empty pair of brackets, and the arm's hanging value slot stays empty.

## S6. if let (~1.8 min) *[pp. 111–112]*

**S6.1: One pattern, less noise**
- To act only on `Some`:
  ```rust
  let config_max = Some(3u8);
  match config_max {
      Some(max) => println!("The maximum is configured to be {max}"),
      _ => (),
  }
  ```
  The `_ => ()` is boilerplate.
- The same thing with `if let`:
  ```rust
  if let Some(max) = config_max {
      println!("The maximum is configured to be {max}");
  }
  ```
- Both print `The maximum is configured to be 3`.
- *On screen:* the two versions; the terminal card.

*Animation, slide S6-1*
- The `match` version is on screen. On "boilerplate", the `_ => ()` line greys.
- On "`if let`", the code refolds: `match config_max {` and `Some(max) =>` merge into `if let Some(max) = config_max {`, and the greyed line and a brace drop away. Line counts are shown at the corner, 4 and then 3.
- The terminal card prints the line once, in green.

**S6.2: What you give up**
- `if let` is less typing and less indentation, but it gives up `match`'s check that every case is handled. Choose case by case: conciseness, or the exhaustiveness check.
- *On screen:* a two-column comparison, `match` against `if let`.

*Animation, slide S6-2*
- Two columns: `match`, with a tick beside "every case checked", and `if let`, where that row is empty. On "conciseness", `if let`'s column is visibly shorter.
- Nothing else moves; the columns stay until the scene ends.

**S6.3: if let with else**
- An `else` plays the part of the `_` arm. To count non-quarters while announcing quarters:
  ```rust
  let mut count = 0;
  if let Coin::Quarter(state) = coin {
      println!("State quarter from {:?}!", state);
  } else {
      count += 1;
  }
  ```
- *On screen:* the code; *for example*, five coins run through it, printing two state lines and `non-quarters: 3`.

*Animation, slide S6-3*
- Five coins roll onto a split in the track: quarters left into the `if let` branch, everything else right into `else` (*for example*).
- On each `else` coin, a counter under the right branch steps 1, 2, 3. Each quarter prints its line in the terminal card.
- End state: two state lines, and `non-quarters: 3`.

## S7. let…else: stay on the happy path (~2 min) *[pp. 112–113]*

**S7.1: Work pushed into a branch**
- To comment on how old a state is, give `UsState` a method, `existed_in(&self, year: u16) -> bool`: Alabama from 1819, Alaska from 1959.
- One way puts all the work inside an `if let`, nested under it, with `None` at the very end.
- *On screen:* `existed_in`; the nested version of `describe_state_quarter`.

*Animation, slide S7-1*
- `existed_in` appears small at the top, with two year chips, 1819 and 1959.
- The nested function types. On "nested under it", the inner `if/else` block shifts right with each level, and a thin bracket on the left measures the nesting depth.
- On "at the very end", the lone `None` at the bottom is circled faintly.

**S7.2: Produce, or return early**
- Another way makes the `if let` produce `state`, or `return None` early:
  ```rust
  let state = if let Coin::Quarter(state) = coin {
      state
  } else {
      return None;
  };
  ```
  It works, but one branch produces a value and the other leaves the function entirely.
- *On screen:* the code.

*Animation, slide S7-2*
- The two branches of the `if let` appear as two short paths. On "produces a value", the left path ends in `state` flowing down into the next line. On "leaves the function", the right path curves off the edge of the card with `return None` on it.
- End state: the two paths, one continuing and one exiting.

**S7.3: let…else (pause)**
- `let…else` says it directly:
  ```rust
  let Coin::Quarter(state) = coin else {
      return None;
  };
  ```
  If the pattern matches, `state` is bound for the rest of the function. If not, the `else` must return. The main body stays on the happy path.
- **Pause:** `describe_state_quarter(Coin::Quarter(UsState::Alaska))`?
- *Pause, 4 s.* Answer: `Some("Alaska is relatively new.")`.
- *On screen:* the function; after the ring, the three runs: `Some("Alabama is pretty old, for America!")`, `Some("Alaska is relatively new.")` and `None`.

*Animation, slide S7-3*
- The `let…else` version types. On "the happy path", `xyTranslate` (its only use) scrolls the function's main body straight down past a fixed window, with no sideways shift. The `else { return None; }` stands to one side as a short exit.
- During the countdown, only the question and the ring.
- After the ring: the three calls run in the terminal card, one line each. Alaska's year chip, 1959, sits beside its line.

## S8. Close (~0.6 min) *[pp. 113–114]*

**S8.1: Every case covered**
- `match` checks every case, in order, and pulls data out of variants on the way. `_` and catch-alls cover the rest on purpose. `if let` handles one case when the others don't matter, and `let…else` keeps the main path straight.
- End line: "Every case covered: by match, or deliberately set aside."
- *On screen:* the four constructs as one row; the end line.

*Animation, slide S8-1*
- The coin-sorting track returns once more as a callback, every hole labelled. `radialWipe` (its only use) sweeps once around its centre, revealing the four constructs in a row: `match`, `_`, `if let`, `let…else`.
- The end line sets beneath. Nothing else moves.

---

## Storyboard notes, Part 1 · *One of These* (2026-12-11)

**The storyboard** is `part1/storyboard/index.html`.
- 17 scenes in 5 chapters, 103 stills.
- The stills are frames of the video itself: one per narration cue, plus each scene's end state. All were reviewed.
- Thumbnail: `part1/storyboard/thumbnail.png`.
- The Remotion project is `part1/video/`, built from the *Model, Test, Prove* kit, with the Rust series palette (the verified-rust kit's colour set `C`) and a quieter background.
- No audio yet, no MP4, nothing committed.

**Length.**
- The storyboard's script-based estimate is 9:04.
- The narration is 6,774 characters. At the real eleven_v4 rate of about 13.7 characters a second, that is about 8:15 of speech; with the three 4-second countdowns, the 0.65 s scene gaps and four chapter cards, it comes to about 9 minutes.
- The outline's target was about 10 minutes. Nothing was dropped and nothing padded.

**Shared series components.** This project published the Rust series' shared files to `scratchpad/rpl67/shared/`, with a README, and created `READY`.
- `rustkit.tsx`:
  - `paintRust`, Rust syntax colouring;
  - `RustCard`, with typing-in, per-line cues and line or column highlights;
  - `TerminalCard`, with a typed `$ cargo run` and cargo's status words in green;
  - `CompilerMessage`, rustc's layout and colours: level and code, `-->`, gutter, `^`/`-` underlines, `= help`/`= note`, and faded lines;
  - `rustGeom`, `termGeom` and `msgGeom`, which return `lineY`/`colX` for aiming overlays.
- `palette.ts`: the colour roles `R`.
- `kit.tsx` and `chrome.tsx`, already switched to the series palette.

**Narration.**
- It is written as data in `video/src/script/p1.mjs`, with `{cue}` marks and `<gap 4>` at the three pauses.
- The spoken forms (I-P adder, vee four, option of i eight, E zero two seven seven, colon colon one) are listed in `script.mjs`. `tools/meta.mjs` still holds *Model, Test, Prove*'s caption map; replace it with this video's before building captions.
- The outline's beats were filled out from the source pages, without adding points:
  - "enumeration" because you enumerate the possibilities;
  - the rectangle as the struct example;
  - each version-four number ranging 0 to 255;
  - the first-item-of-a-list example for `Option`;
  - null hiding inside every type.

**Values.** Every program output on screen is from `check/expected/` (rustc/cargo 1.98.1):
- `V4(127, 0, 0, 1) V6("::1")`;
- `called on Write("hello")`;
- `Some(5) Some('e') None`;
- the E0277 message, first seven lines exact, then today's first extra help line and `…`, faded.

Hoare's three quoted phrases match the source's quotation word for word.

**Heavy effects, each used once:**

| Scene | Effect | What it shows |
|---|---|---|
| S0103 | `duotone` | the struct's two fields: a neutral grey table split into teal kind and gold address |
| S0105 | `shrinkwrap` | four `u8`s packed into one variant |
| S0202 | `mirror` | the enum reflected into four structs |
| S0301 | `shatter` (glass) | a `null` used as a value breaking |
| S0303 | `hue` | `Option<char>`'s badge turning a different colour |
| S0304 | `magnify` | a small lens on the caret and "no implementation" |

The *for example* and *illustration* tags are applied as the outline lists.

**Changes from the per-slide animations:**
- **S0001:** a two-line caption pair is added: "struct: this and that, all at once", then "enum: exactly one of these".
- **S0103:** the field table starts neutral grey, so `duotone` visibly splits it into two tones. Duotone maps by luminance, so the table's colours wouldn't change otherwise. The kind/address link is drawn as a dotted line that flickers and parts.
- **S0105:** after the ring, the struct outline is an open dashed box in the right column, "one set of fields: can't fit both shapes". The terminal shows the run's first output line; the program prints three lines in all.
- **S0106:** the folded `--snip--` struct cards stay on the right, at full size; arrows run from the `V4`/`V6` rows to them, instead of the cards sliding into the parentheses, which made them too small to read. The extra variant `V9(AnotherEnum)` is invented and tagged *for example*.
- **S0201:**
  - `Move {x: i32, y: i32}` is written as the source prints it. `check/` and the outline use rustfmt spacing, `{ x: i32, y: i32 }`.
  - The point picture and the `94, 196, 182` colour dot are tagged *for example*.
- **S0202:**
  - The parameter is shown by labels ("one parameter type: which one?" / "…: `Message`, all four"), not by invented code.
  - A parameter of one struct type takes only that struct, so `QuitMessage` gets a tick and the other three a cross. On the enum side all four variants tick.
- **S0203:** the terminal output comes from a `call` body that prints `self`, tagged *for example*; the source's body is empty.
- **S0303:** before the ring, the third line shows as `let absent_number = None;`, with an `Option<?>` badge: the line that needs a type. That form wouldn't compile, and it is never presented as running code. After the ring the annotation is added, giving the real line and an `Option<i32>` badge.
- **Countdowns:** in all three, everything but the question card and the ring dims to 16%. The question card fades out after its ring, so the answer's visuals have the space.
- **S0401:** the callbacks are small redrawings of S0105's packed `V4`, S0201's `Message` frame and S0302's two shelf spaces.

**Pitfalls found:**
- `magnify` is a real lens. Larger than about one line, it crops the neighbouring lines into a jumble; 95 px at 140% keeps it to the caret line.
- `duotone` needs a luminance difference between what should become the two tones.
- A local `const H` shadows the kit's `H` headline component.
- The kit's old `thumb.tsx` imported the Aeneas `lean.tsx`, so the bundle fails until the thumbnail is replaced.

---

## Storyboard notes, Part 2 · *Every Case Covered* (2026-12-11)

**The storyboard.**
- `part2/storyboard/index.html`: 20 scenes in 9 chapters and 90 stills (one per narration cue, plus each scene's end state). The thumbnail is `storyboard/thumbnail.png`.
- The stills are frames of the video itself. The Remotion project is `part2/video/`, built from the *Model, Test, Prove* kit.
- The series look comes from Part 1's shared files, copied unchanged from `scratchpad/rpl67/shared/`: `kit.tsx` (the Rust palette), `chrome.tsx`, `palette.ts` and `rustkit.tsx` (`RustCard`, `TerminalCard`, `CompilerMessage`).
- Part 2's own pieces are in `src/track.tsx`: the coin-sorting `Track`, `Coin`, `Rolling` and `rollPos`, plus `Fx`, `Illus` and `Lab`.

**Length.**
- The storyboard's script-based estimate is 10:34.
- At the voice's real rate, about 13.7 characters a second, the 7,814 characters of narration take about 9:30. With the three 4-second countdowns, scene gaps and chapter cards, the video comes to about 10:10.
- That is under the outline's ~12 minutes. Every beat's points are said, and nothing is padded.

**Narration.**
- The narration is written as data in `video/src/script/p1.mjs` and `p2.mjs`, with `{cue}` marks and `<gap 4>` at the three pauses (S0302, S0502, S0703).
- Spoken forms (Appendix B) are written straight into the narration: "Coin Quarter of state", "Option of i thirty-two", "Some of five", "underscore", "unit", "to-do", "let else", "E zero zero zero four".
- `tools/meta.mjs` maps them back to code in the captions: `value_in_cents`, `plus_one`, `Option<i32>`, `Some(5)`, `E0004`, `todo!()`, `let…else` and the rest.

**How values are computed.**
- **`video/src/values.ts`** holds small models of the checked programs:
  - `value_in_cents` with its two block arms;
  - `plus_one`;
  - the dice `match`, in both arm orders;
  - the `if let … else` counter over the five example coins;
  - `existed_in` and `describe_state_quarter`.

  Its asserts compare each model with the outputs the real programs printed (`products/one-of-these/check/expected`, rustc/cargo 1.98.1), so the bundle won't load if a value drifts.
- **Code on screen** is in `video/src/code.ts`, character for character:
  - from `check/` (coins, `plus_one`, the non-exhaustive version, dice, catch-all first, `if let`, `let…else`);
  - from listings 6-3, 6-7 and 6-8, which I compiled and ran first in `scratchpad/rpl67/check/ch6p2` (output `10`, and the same three `describe_state_quarter` lines).
- **The two compiler messages** are today's rustc 1.98.1 text from `check/expected`. E0004's note lines are cut with `…`, as the outline says, and only the first of the two unreachable-pattern warnings is shown.

**Changes from the per-slide animations.**
- **The track, throughout.** After the cold open, holes are labelled with their arm's pattern rather than sized like real coins. In a real sorter a dime, the smallest US coin, would fall through the penny's hole; the labelled track keeps the outline's "passes Penny and Nickel, drops into Dime" true to `match`. Dropped coins sit in the hole's chute, and the arm's value hangs below it.
- **S0001:** the coin is 80 px across, passes the 62 px hole and drops through the 92 px one.
- **S0102:** the lit arm is drawn as a `Coin::Dime => 10` plate under the Dime hole, inside the `glow` wrapper; the code card's Dime line is highlighted at the same moment. The rising `10` lands beside a `value_in_cents(Coin::Dime) =` chip.
- **S0201:** the state-enum card is set small (18 px) so that it, the arm card and the output all fit beside the track. The sum line is `1 + 5 + 10 + 25 = 41`, tagged *one of each coin, as run*.
- **S0301:** the lifted `5` lands on the `i` of `i + 1` in the code card, so it reads `Some(5 + 1)` for a moment.
- **S0302 (pause):** the track and the answer appear only after the ring, which is why the scene has no headline: the question is the headline.
- **S0401:** `irisWipe` erases the *inside* of its polygon (the shader keeps pixels where the radius is greater than the boundary). So it is applied to a dark cover over the compiler card: the cover's hole shrinks from 1400 px to 270 px around the caret and its label, which closes the dark in from the edges, as the outline intends.
- **S0402:** the fixed code shows the new `None => todo!(),` line sliding out of the help text into its slot, and the track grows its `None` hole.
- **S0501:** "a die … lands showing 9" is shown as **two dice landing on 4 and 5**, since one six-sided die can't show 9 (tagged *for example*). `speckle` breaks the dust under them into dots as they settle.
- **S0502 (pause):** during the countdown the reordered `match` stays on screen as part of the question; the track and the warning appear after the ring.
- **S0503:** `outline` with `outlineOnly` fills the shape solid, so the coin is drawn in the ground colour and the effect draws a gold outline around it: the bare outline. Between "underscore" and "reroll", the arm reads `_ => …` (and the hole's value `…`), so the track never shows a pattern the code doesn't.
- **S0601:** both versions do print the line (the checked program prints it twice); the terminal shows it once, with the caption "both versions print the same line", as the outline asks.
- **S0603:** the five coins are spaced to arrive before "three", whatever the narration's timing.
- **S0703:** `xyTranslate` only redraws what is inside its canvas, so the canvas is the whole card (473 px), clipped by a 300 px window with `overflow: hidden`. The scroll runs from the `let…else` lines down to the main body, with no sideways shift.
- **S0801:** the track callback sits inside the `radialWipe` wrapper; the sweep erases it and reveals the four constructs behind it.

**Checked by frame:**
- **The three countdowns, mid-gap:** S0302 (frame 260), S0502 (407) and S0703 (925) show only the question, the reordered code in S0502, and the ring.
- **The six effects, mid-motion:** S0102 `glow`, S0401 `irisWipe`, S0501 `speckle`, S0503 `outline`, S0703 `xyTranslate` and S0801 `radialWipe`.

**Pitfalls found.**
- `irisWipe` erases inside its polygon (above). `outline({outlineOnly: true})` fills the alpha mask solid.
- `xyTranslate` reveals only content inside its own canvas: make the canvas as big as the content, and clip with a plain window around it.
- The shared kit throws on an unknown cue name, which catches typos at the first still.

---

## Video notes, Part 1 · *One of These* (2026-12-11)

**The video.**
- `part1/out/one-of-these-1.mp4`: **8:34** (513.5 s), 1080p30, 74.7 MB. Clyde on eleven_v4.
- Also in `out/`: `chapters.txt`, `one-of-these-1.srt` (169 cues) and `thumbnail.png`.
- The player page is `part1/deck/`:
  - `index.html`, retitled "One of These" from the *Logic Plus Control* page;
  - `video.mp4`, a hard link to the MP4;
  - `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.
- The storyboard was regenerated with the real timing, and reads 8:34.

**Chapters.**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:37 | Defining an enum |
| 3:58 | Message: four shapes, one type |
| 5:12 | Option: something or nothing |
| 8:08 | Close |

**Narration.**
- 6,795 characters were billed.
- The 17 scenes have 494.8 s of real narration, including the three 4-second countdowns (S0105, S0303, S0304).
- That is about **14.1 characters a second**, faster than the 13.7 assumed.

**Captions.** `tools/meta.mjs`'s caption map was replaced with this video's spoken-to-code forms:
- I-P adder kind → `IpAddrKind`, I-P adder → `IpAddr`, I-P vee four adder → `Ipv4Addr`, I-P vee six adder → `Ipv6Addr`;
- vee four/six → `V4`/`V6`;
- option of i eight → `Option<i8>`, option of i thirty-two → `Option<i32>`, option of char → `Option<char>`, option of T → `Option<T>`;
- u eight(s) → `u8`(s), i thirty-two(s) → `i32`(s);
- E zero two seven seven → `E0277`;
- colon colon one → `::1`;
- change color → `ChangeColor`, m dot call → `m.call()`, two fifty-five → `255`.

"one twenty-seven, zero, zero, one" is left as spoken, because it means `127.0.0.1` in S0103/S0104 but `V4(127, 0, 0, 1)` in S0105.

**STT check** (own cache file, `stt-cache-one-of-these-1.json`).
- 6 of 17 scenes were flagged (S0101, S0102, S0104, S0105, S0106, S0304; lowest similarity 0.80). All are the transcriber's spellings: `IpAddrKind`/`IPAddr` for the spoken forms, digits for numbers, `E0277`, and "Let 4 be…" for "let four be".
- Every risky term was said as intended:
  - enum, option, i eight, u eights, vee four/six;
  - the "colon colon" in "colon colon one";
  - null, Tony Hoare.
- In S0106 the transcriber once wrote "IP address" for "I-P adder", a plausible hearing of the same sound.
- No scene was regenerated.

**After voicing.** The stills were rerun with the real timing, and every scene's end state checked: nothing ends early or late, and nothing overlaps. No fixes were needed.

**MP4 check.** 26 frames were pulled from the rendered file:
- **all 17 scene ends:** correct;
- **the three countdowns, mid-ring:** each shows only the question card and the ring, with the rest dimmed;
- **one mid-effect frame per heavy effect:**

  | Effect | Scene | Seen |
  |---|---|---|
  | `duotone` | S0103 | teal kind against gold address |
  | `shrinkwrap` | S0105 | |
  | `mirror` | S0202 | the reflected enum |
  | `shatter` | S0301 | shards |
  | `hue` | S0303 | the `Option<char>` badge recoloured |
  | `magnify` | S0304 | a lens on `x + y` and the caret |

The MP4 rendered once, at `--concurrency=3`, with a private temp folder (`TMPDIR`, since deleted).

**Pitfalls.**
- `tools/meta.mjs` runs when it is imported; check its syntax with `node --check`.
- The ambiguous `127.0.0.1` spoken form needs to stay out of the caption map.

---

## Video notes, Part 2 · *Every Case Covered* (2026-12-11)

**The video.**
- `part2/out/one-of-these-2.mp4`, 9:46 (586 s), 1080p30, voiced by Clyde on eleven_v4.
- In `out/` beside it: `chapters.txt`, `one-of-these-2.srt` (194 cues) and `thumbnail.png`.
- The player page is `part2/deck/`: `index.html`, retitled "Every Case Covered", with `video.mp4` as a hard link to the MP4, `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.

**Chapters.**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:46 | match |
| 2:07 | Patterns that bind |
| 2:51 | Matching Option |
| 3:44 | Matches are exhaustive |
| 4:34 | Catch-alls and _ |
| 6:14 | if let |
| 7:38 | let…else |
| 9:20 | Close |

**Narration.**
- 9:20 including the three 4-second countdowns; about 7,838 characters billed.
- The real rate is about 14.4 characters a second (7,814 spoken characters in about 548 s of speech), faster than the 13.7 assumed. That is why the video is under the storyboard's ~10:10 estimate.

**STT check.**
- All 20 scenes were checked against their transcripts, with this video's own cache file (`scratchpad/stt-cache-one-of-these-2.json`). None was flagged; the lowest similarity was 0.937.
- I also read the transcripts of the scenes with risky words: `UsState` comes out as "US state", "if let", "let else", "underscore", "unit", "to-do", "Coin Quarter of state" and "Some of three" (transcribed "sum of 3", the same sound).
- Nothing was regenerated.

**Captions.** `tools/meta.mjs` maps the spoken forms back to code, so the captions read `value_in_cents`, `plus_one`, `Option<i32>`, `Some(5)`, `E0004`, `todo!()`, `Coin::Quarter(state)` and `let…else`.

**After voicing.** I restilled the storyboard with the real timing (it now reads 9:46) and checked all 20 end states. Nothing ends early or late, and the five coins in S0603 still arrive before "three". No fixes were needed.

**MP4 check.** I took 29 frames from the rendered file and looked at each:
- all 20 scene end frames;
- the three countdowns at mid-gap (S0302, S0502, S0703), each showing only the question, the reordered code in S0502, and the ring;
- one frame partway through each heavy effect: `glow`, `irisWipe`, `speckle`, `outline`, `xyTranslate` and `radialWipe`.

All were correct, and the video was rendered once.

**Pitfalls.**
- I rendered with a private `TMPDIR` (scratchpad `rpl67/tmp-p2`, removed afterwards), because other renders were running at the same time.
- In zsh, a file list held in a variable needs `${=VAR}` to split into arguments.

---

## Appendix A: Corrections and checks

`check/run.sh` rebuilds nine small cargo projects with rustc/cargo 1.98.1 and diffs their output against `check/expected/`: 9/9 match.
1. **The `Option<i8>` addition error (E0277).** The printed text matches today's first seven lines exactly, down to `src/main.rs:5:17`. Today's rustc then adds a `help: the following other types implement trait `Add<Rhs>`` section, with four `note:` lines pointing into `core`'s source, and `For more information …`. The video shows it faded and cut (Part 1 S3.4).
2. **The non-exhaustive error (E0004).** With `plus_one` nested in `main` as printed, today's message gives the same position, `src/main.rs:3:15`, and the same caret, label and help lines (`4 ~ … Some(i) => Some(i + 1),` and `5 ~ … None => todo!(),`). The source's `--snip--` stands for a `note: `Option<i32>` defined here` with two source paths, a `note: not covered`, and `= note: the matched value is of type `Option<i32>``; the video shows the last of these and cuts the rest with `…`. Today's rustc prints the help text on one line, where the source wraps it.
3. **Catch-all first.** The source says only that Rust warns. Today the warning is `warning: unreachable pattern`, twice: for `3` and for `7`. Each has `----- matches any value` under `other` and `^ no value can reach this` under the unreachable arm, and the note is ``#[warn(unreachable_patterns)]` (part of `#[warn(unused)]`) on by default`. The video shows the first.
4. **Values computed by running:**
   - `Lucky penny!`, `State quarter from Alaska!`, and `total = 41` for one of each coin;
   - `Some(6) None`;
   - `move 9 spaces`, from a `move_player` that prints (*for example*);
   - `The maximum is configured to be 3`, twice;
   - two state lines and `non-quarters: 3` (*for example*, five coins);
   - the three `describe_state_quarter` results;
   - `V4(127, 0, 0, 1) V6("::1")`, `Some(5) Some('e') None`, and `called on Write("hello")` (*for example*).
5. **Unused-code warnings** (`dead_code` for variant fields never read, and unused variables) appear when the source's fragments are compiled as whole programs. The video never shows them, because they're artefacts of making the fragments runnable.
6. **History:**
   - Alabama became a state in 1819 and Alaska in 1959, as `existed_in` encodes.
   - The 50 State Quarters were minted 1999–2008.
   - Hoare's talk "Null References: The Billion Dollar Mistake" was given in 2009.
7. **Source errors:** none found. One inconsistency is kept as printed: the `if let … else` example uses `{:?}` with `state` where the rest of the text uses `{state:?}`. Both are valid and print the same.

## Appendix B: Pronunciation (ElevenLabs)
- enum "EE-num"; `IpAddr` "I-P adder"; `IpAddrKind` "I-P adder kind"; V4 "vee four"; V6 "vee six"; `Ipv4Addr` "I-P vee four adder".
- `::` read as the next word ("IpAddrKind V4"), never "colon colon"; `=>` "goes to" only where it must be read at all.
- `Option<T>` "option of T"; `Option<i8>` "option of i eight"; `i32` "i thirty-two"; `u8` "u eight"; `u16` "u sixteen".
- `Some(5)` "some five"; `None` "none"; `match` "match"; `_` "underscore"; `()` "unit"; `todo!()` "to-do".
- `if let` "if let"; `let…else` "let else"; `existed_in` "existed in"; `value_in_cents` "value in cents"; `plus_one` "plus one"; `config_max` "config max".
- E0277 "error E zero two seven seven"; E0004 "E zero zero zero four".

## Appendix C: Build plan
- Two Remotion projects, `part1/video` and `part2/video`, built from the newest kit. They use the Rust series' shared palette and the four series cards: code, terminal, compiler message, countdown ring.
- Part 2's coin-sorting track is a component: a sloped rail, holes labelled from a `match`'s arms, and a coin sprite that rolls to the first fitting hole.
- All code and output come from `check/`, character for character; `check/run.sh` re-verifies them.
- Effects pitfalls to respect:
  - `outline` and `glow` act on what they wrap, so wrap only the hole or arm;
  - `xyTranslate` doesn't wrap, so make the scrolled body longer than the window;
  - `irisWipe` is a transition-style reveal, so keep it on the compiler card only.

## Appendix D: Decisions and cuts
1. **Two parts, split at `match`.** The first part is about building values (enums, data, `Option`); the second is about taking them apart (`match` and its shorthands). This matches the earlier chapters' 8–13-minute parts.
2. **The coin-sorting machine is the source's own image,** so it becomes Part 2's recurring element instead of an invented world.
3. **Forward references dropped:** generics, the later chapter on patterns, bringing types into scope, and the next chapter on modules.
4. **Cuts if long, in order:**
   - Part 1: S1.6's "even another enum"; S2.3's `call` printout.
   - Part 2: S6.2; S7.2.

   About 40 seconds each.

## Appendix E: Coverage of the source

| Source | Where |
|---|---|
| Defining an Enum, Enum Values, `route` (pp. 102–103) | 1·S0, 1·S1.1–S1.2 |
| Listing 6-1, data in variants, constructors (pp. 103–104) | 1·S1.3–S1.4 |
| Different data per variant; the standard library's `IpAddr` (p. 104) | 1·S1.5–S1.6 |
| Listing 6-2 `Message`, equivalent structs, methods (pp. 104–105) | 1·S2 |
| The Option enum, null, Hoare (pp. 105–106) | 1·S3.1–S3.2 |
| `Some`/`None` examples and the E0277 error (pp. 106–107) | 1·S3.3–S3.5 |
| `match`, coin sorter, Listing 6-3, block arms (pp. 107–108) | 2·S0, 2·S1 |
| Patterns That Bind, Listing 6-4 (pp. 108–109) | 2·S2 |
| The `Option<T>` Match Pattern, Listing 6-5 (pp. 109–110) | 2·S3 |
| Matches Are Exhaustive (p. 110) | 2·S4 |
| Catch-all Patterns and `_` (pp. 110–111) | 2·S5 |
| `if let`, Listing 6-6, `if let … else` (pp. 111–112) | 2·S6 |
| `let…else`, Listings 6-7 to 6-9 (pp. 112–113) | 2·S7 |
| Summary (p. 113) | 1·S4, 2·S8 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: a single address slot that takes one address at a time, the second pushing the first out.
- S0-2: a found-item label on a string.
- S1-1: an "exactly one" bracket down the variant rows; the name stamping a type badge.
- S1-2: the `::` path from the enum name to the variant row; a parameter opening shaped like the badge.
- S1-3: **`duotone`**, the struct's two fields as two tones; a broken link between kind and address.
- S1-4: the string dropping into the variant's parentheses; the variant name lifting off as a `String → IpAddr` function sign.
- S1-5: **`shrinkwrap`**, four bytes packed into one variant parcel; a struct outline unable to close around both shapes.
- S1-6: folded struct cards with `--snip--` on the fold, slotting into variants like case inserts.
- S2-1: each variant drawn with a tiny picture of its own data (empty brackets, a plotted point, a line of text, a mixed-colour dot).
- S2-2: **`mirror`**, the enum reflected into four structs; four badges against one; a one-badge parameter slot rejecting three.
- S2-3: an arrow from `&self` back to the bound value.
- S3-1: the Hoare quotation on a found-item card; **`shatter`**, a `null` box breaking as it's used.
- S3-2: two lost-property shelf spaces, one empty and labelled `None`, one holding an item labelled `Some`; the `Option::` prefix fading off.
- S3-3: **`hue`**, the type badge recolouring from `Option<i32>` to `Option<char>`; an `Option<?>` badge filled by the annotation.
- S3-4: **`magnify`**, a lens on the compiler's caret; today's extra help collapsed to `…`.
- S3-5: two lanes, plain `i8` straight to `+` and `Option<i8>`'s lane dividing into `Some` and `None` exits.
- S4-1: callbacks to S1-5, S2-1 and S3-2; a green rule.

**Part 2:**
- S0-1: the coin-sorting track (recurring), one coin falling through the first hole it fits.
- S0-2: title words dropping into place along the rail.
- S1-1: arms becoming labelled holes; `if`'s `bool`-only slot against `match`'s `Coin` slot.
- S1-2: **`glow`**, the matching arm lit; its value rising to become the return value.
- S1-3: the penny arm opening into a block; the block's last value sliding out.
- S2-1: the state name lifting off the quarter's face into the binding; a sum line to 41.
- S3-1: `Some(5)`'s 5 lifting into `i`; `Some(6)` sliding out.
- S3-2: `None` dropping into the first hole; the later hole tagged "not compared".
- S4-1: `None` reaching the end of a track with no hole for it; **`irisWipe`**, closing onto the compiler's caret.
- S4-2: the suggested arm lifting out of the help text into the code; the track growing its missing hole.
- S5-1: a die landing on 9 with **`speckle`**; the last hole widening to the rail's full width.
- S5-2: the catch-all sliding to the top; the later holes greying and closing.
- S5-3: **`outline`**, the matched value reduced to its outline by `_`; the arm's value slot left empty for `()`.
- S6-1: `match` refolding into `if let`, with a line counter going 4 then 3.
- S6-2: a two-column comparison with an empty "every case checked" row.
- S6-3: a split track sending quarters left and the rest right, with a counter under the right branch.
- S7-1: year chips; a bracket measuring the nesting depth.
- S7-2: two branch paths, one continuing into the next line and one curving off the card.
- S7-3: **`xyTranslate`**, the main body scrolling straight down past a fixed window; `else` as a short side exit.
- S8-1: a track callback; **`radialWipe`** revealing the four constructs.

**Replaced after grepping earlier outlines:**
- radio buttons, replaced by the one-at-a-time slot;
- a keyring, replaced by the `::` path;
- a paper clip, replaced by `duotone` and the broken link;
- dog-eared pages, replaced by folded cards with `--snip--`;
- colour swatches, replaced by the mixed-colour dot;
- a claim tag, replaced by found-item labels;
- an indicator lamp, replaced by a tick in an empty row;
- a trough, replaced by the full-width hole;
- an indentation ruler, replaced by a nesting bracket.
