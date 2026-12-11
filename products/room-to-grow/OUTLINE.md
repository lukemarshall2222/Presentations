# Room to Grow *(working title)*
### Rust's three common collections, in two parts: vectors and growable strings, then why a string has no index, and hash maps that look things up by key

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Common Collections": `material/The-Rust-PL.pdf`, PDF pp. 132–145. Builder tags like *[p. 133]* name the source pages, for the builder only. Every program, panic and error on screen was compiled and run with rustc/cargo 1.98.1. `check/check.py` rebuilds all 43 small cargo projects in `check/cases/` and diffs them against `check/expected/`: 43/43 match. It normalises only what changes run to run: the panic's thread number, and a hash map's printing order.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two parts, each standalone.**
  - **Part 1, *Room to Grow*** (~11 min): vectors (making, reading, iterating, mixing types with an enum, dropping), then `String` as a growable collection (making one, `push_str`, `push`, `+` and `format!`).
  - **Part 2, *Not by Index*** (~11.5 min): why `s[0]` doesn't compile (bytes, chars and letters), slicing and iterating strings, then hash maps (inserting, reading, ownership, three ways to update, hashing).

  Neither says "part 2 of", and neither refers to the other.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a section name. No forward references: the source's pointers to generics, deref coercion, trait objects, lifetimes and traits are dropped, and each idea is explained on the spot as far as it's needed. Where today's compiler itself prints "see chapter 8 in The Book", that line is cut from the card (Appendix A).
- **Code, commands, panics and compiler output are exact,** as rustc/cargo 1.98.1 prints them. Where today's output differs from the printed text, the screen shows today's (Appendix A). A panic's thread number changes every run; the screen shows one real run's number, tagged *differs every run*. A hash map's printing order changes too; the screen shows real runs, tagged *order varies*. Anything drawn that isn't real output is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a part, across the two parts, or from earlier videos (grepped against every outline in `products/` and the Rust series' shared ledger; replacements in Appendix F). The exceptions are the named recurring elements and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `pattern`, values of one type repeating side by side (S0-1);
    - `dotGrid`, the heap where a vector's values sit (S1-1);
    - `regionBlur`, the old buffer after the vector has moved (S2-4);
    - `cylinder`, a `for` loop turning the vector past the reader (S3-1);
    - `scale`, every enum value taking the same room (S4-1);
    - `shine`, the readable `format!` version (S6-3).
  - **Part 2:**
    - `radialProgressivePixelate`, a letter dissolving into its bytes (S2-3);
    - `saturation`, the marks that aren't letters on their own (S3-1);
    - `linearGradient`, the cost of walking further into a string (S3-2);
    - `curves`, an overwritten score fading to black (S7-1);
    - `snowFall`, words settling onto their counts (S7-3);
    - `liquidContours`, a hash function mixing its key (S7-4).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½; check `::`, `&`, `[..]`, `←`, the box-drawing arrows of compiler messages, and the Cyrillic, Devanagari, Arabic, Hebrew, Japanese, Korean and Chinese glyphs in JetBrains Mono, with a fallback font for scripts it lacks.

---

## 0. Production frame

| | Part 1 · *Room to Grow* | Part 2 · *Not by Index* |
|---|---|---|
| **Target runtime** | ≈ 11 min: 8 sections, 18 beats, about 8,800 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 11.5 min: 9 sections, 19 beats, about 9,200 characters |
| **Assumed audience** | Has written a little Rust: `let`, `mut`, functions, structs and enums, `match` on `Option`, references and the borrowing rule "many readers or one writer". | Same. A string is a sequence of characters, as far as they know. |
| **Thesis** | Collections keep their data on the heap, so they can grow while the program runs. A vector is a row of values of one type, side by side; you read it by position, safely with `get` or bluntly with `[]`. Because growing may move the whole row, Rust won't let you hold a reference into it while you push. `String` is a vector of bytes that promises to hold valid UTF-8. It grows with `push_str` and `push`, and joins with `+`, which takes over its left side, or with `format!`, which borrows everything. | A Rust string is bytes underneath, and a letter may take one byte or several, so "the character at position 0" has no single honest answer. Rust refuses `s[0]` instead of guessing. You choose: bytes, chars, or a slice by byte range, which panics if it cuts a character in half. When you want to look something up by a key rather than a position, use a hash map: it owns what you put in, overwrites, inserts only if absent, or updates in place through `entry`, and hashes its keys with a function chosen for safety over speed. |
| **One-line answer** | A vector grows, so hold no reference while it does; a `String` is a vector of bytes that grows the same way. | Bytes, not letters: slice by range or iterate. Look up by key: a hash map. |

**Terminology** (say each once, where it first appears):
- **Part 1:** collection, heap, `Vec<T>` (vector), type annotation, `vec!` macro, `push`, index (zero-based), `get`, `Option<&T>`, panic, borrow (immutable/mutable), capacity, iterate, dereference `*`, `pop`, drop, `str`/`&str` (string slice), `String`, UTF-8, `push_str`, `push`, `+`, `format!`.
- **Part 2:** UTF-8, byte, `char` (Unicode scalar value), grapheme cluster ("what a reader calls a letter"), constant time, slice by range, char boundary, `chars()`, `bytes()`, `HashMap<K, V>`, key, value, prelude, `get`, `copied`, `unwrap_or`, ownership moving into the map, overwrite, `entry`, `or_insert`, mutable reference, hashing function, SipHash, denial-of-service.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`let`, `mut`, `for`, `in`, `match`, `enum`, `fn`, `use`) violet;
  - types (`Vec<i32>`, `String`, `&str`, `Option<&i32>`, `HashMap`) teal;
  - values and literals gold;
  - functions, methods and macros (`push`, `get`, `vec!`, `format!`, `entry`) blue;
  - compiler errors and panics red, warnings gold, successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding `cargo run` and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, carets and labels;
  4. **the countdown ring;**
  5. **the seed tray** (this series' own; both parts): a buffer drawn as a seed tray of numbered cells.
     - In Part 1 it is a vector's buffer: filled cells are its length, the whole tray its capacity, and growing past capacity means *potting on* into a bigger tray.
     - In Part 2 it holds a `String`'s bytes, one byte per cell.

     It recurs through Part 1 S1–S4 and S5.1, and Part 2 S2–S4.
  6. **the standings board** (Part 2 only, S5–S8): a tournament board of team names and points, the source's own example for a hash map.
- **Worlds:**
  - Part 1 draws its few metaphors from **a greenhouse**: seed trays, potting on, a watering can.
  - Part 2's hash maps use **the standings board**.

  Neither world is used by an earlier video (grepped).
- **Never more than about 4 lines of text** besides a code or terminal card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - **Making vectors.**
    - `let v: Vec<i32> = Vec::new();` has length 0 and capacity 0.
    - `vec![1, 2, 3]` prints `[1, 2, 3]`.
    - Four pushes give `[5, 6, 7, 8]`.
  - **Reading.**
    - `&v[2]` and `v.get(2)` on `vec![1, 2, 3, 4, 5]` both print `The third element is 3`.
    - `&v[100]` panics:
      ```text
      thread 'main' (45050639) panicked at src/main.rs:4:28:
      index out of bounds: the len is 5 but the index is 100
      note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
      ```
      The thread number is tagged *differs every run*.
    - `v.get(100)` is `None`.
  - **The borrow and the push** (identical to the printed text):
    ```text
    error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable
     --> src/main.rs:6:5
      |
    4 |     let first = &v[0];
      |                  - immutable borrow occurs here
    5 |
    6 |     v.push(6);
      |     ^^^^^^^^^ mutable borrow occurs here
    7 |
    8 |     println!("The first element is: {first}");
      |                                      ----- immutable borrow later used here
    ```
    Capacity, measured: `vec![1, 2, 3, 4, 5]` has `len 5 cap 5`; after `push(6)`, `len 6 cap 10`.
  - **Iterating.** `100 32 57` prints; `+= 50` gives `[150, 82, 107]` (*for example*, printed with `{:?}`). Pushing inside the loop is refused:
    ```text
    error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable
     --> src/main.rs:4:9
      |
    3 |     for i in &v {
      |              --
      |              |
      |              immutable borrow occurs here
      |              immutable borrow later used here
    4 |         v.push(*i);
      |         ^^^^^^^^^^ mutable borrow occurs here
    ```
  - **The enum row.** `SpreadsheetCell { Int(i32), Float(f64), Text(String) }`, with `[Int(3), Text("blue"), Float(10.12)]`. Sizes on this 64-bit machine: `i32` 4, `f64` 8, `String` 24, and `SpreadsheetCell` 24 bytes. Every cell is the same size.
  - **`pop` and drop.** `pop` on `[1, 2, 3]` gives `Some(3)`, leaving `[1, 2]` (*for example*); the vector is freed at the closing brace.
  - **Strings.**
    - `to_string` and `String::from` give `initial contents`.
    - `push_str` gives `foobar`, and `s2 is bar` afterwards.
    - `push('l')` gives `lol`.
    - `s1 + &s2` gives `Hello, world!`. Using `s1` afterwards:
      ```text
      error[E0382]: borrow of moved value: `s1`
       --> src/main.rs:5:16
        |
      2 |     let s1 = String::from("Hello, ");
        |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait
      3 |     let s2 = String::from("world!");
      4 |     let s3 = s1 + &s2;
        |              -- value moved here
      5 |     println!("{s1}");
        |                ^^ value borrowed here after move
        |
      help: consider cloning the value if the performance cost is acceptable
        |
      4 |     let s3 = s1.clone() + &s2;
        |                ++++++++
      ```
    - Adding two `String`s, `s1 + s2`:
      ```text
      error[E0308]: mismatched types
       --> src/main.rs:4:19
        |
      4 |     let s3 = s1 + s2;
        |                   ^^ expected `&str`, found `String`
        |
      help: consider borrowing here
        |
      4 |     let s3 = s1 + &s2;
        |                   +
      ```
    - `tic-tac-toe`, by `+` and by `format!`; after `format!`, `s1 s2 s3` still print `tic tac toe` (*for example*).
- **Part 2:**
  - **Indexing a `String`**, as printed today, first five lines:
    ```text
    error[E0277]: the type `str` cannot be indexed by `{integer}`
     --> src/main.rs:3:16
      |
    3 |     let h = s1[0];
      |                ^ string indices are ranges of `usize`
    ```
    Today's rustc then adds a `help`, a `note` with a link to an online page, and source paths. They are cut with `…`, because one of them names its source as a chapter of a book (Appendix A).
  - **Lengths in bytes.**
    - `"Hola"`: 4 bytes, `[72, 111, 108, 97]`.
    - `"Здравствуйте"`: 24 bytes and 12 chars. Its letters start at bytes 0, 2, 4 … 22. The first two bytes are `[208, 151]`.
    - `"hi"`'s first byte is 104.
    - All eleven greetings, measured in bytes and chars:
      - السلام عليكم 23 / 12
      - Dobrý den 10 / 9
      - Hello 5 / 5
      - שלום 8 / 4
      - नमस्ते 18 / 6
      - こんにちは 15 / 5
      - 안녕하세요 15 / 5
      - 你好 6 / 2
      - Olá 4 / 3
      - Здравствуйте 24 / 12
      - Hola 4 / 4
  - **नमस्ते three ways:**
    - **18 bytes:** `[224, 164, 168, 224, 164, 174, 224, 164, 184, 224, 165, 141, 224, 164, 164, 224, 165, 135]`;
    - **6 chars:** न म स ् त े, of which the fourth and sixth are combining marks;
    - **letters:** 3 under today's Unicode rules (न, म, स्ते). Older rules split the last into स् and ते, making 4 (Appendix A.6).
  - **Slicing.** `&hello[0..4]` is `Зд`. `&hello[0..1]` panics:
    ```text
    thread 'main' (45049946) panicked at src/main.rs:3:19:
    end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
    ```
  - **Iterating.** `"Зд".chars()` prints `З` and `д`; `.bytes()` prints `208 151 208 180`.
  - **Hash maps.**
    - Blue 10 and Yellow 50, with `scores.len()` 2.
    - `get(&"Blue")…unwrap_or(0)` gives `10`, and a missing `"Red"` gives `0` (*for example*).
    - The `for` loop over `&scores` printed `Blue: 10`, `Yellow: 50` in four of five runs and the other order in one (*order varies*).
    - After `insert(field_name, field_value)`, using `field_name`:
      ```text
      error[E0382]: borrow of moved value: `field_name`
        --> src/main.rs:11:16
         |
       4 |     let field_name = String::from("Favorite color");
         |         ---------- move occurs because `field_name` has type `String`, which does not implement the `Copy` trait
      ...
       8 |     map.insert(field_name, field_value);
         |                ---------- value moved here
      ...
      11 |     println!("{field_name}");
         |                ^^^^^^^^^^ value borrowed here after move
         |
      help: consider cloning the value if the performance cost is acceptable
         |
       8 |     map.insert(field_name.clone(), field_value);
         |                          ++++++++
      ```
    - Updating:
      - overwrite gives `{"Blue": 25}`;
      - `entry`/`or_insert` gives `{"Blue": 10, "Yellow": 50}` or `{"Yellow": 50, "Blue": 10}` (*order varies*);
      - word count of `"hello world wonderful world"` gives `world` 2, `hello` 1, `wonderful` 1, in whatever order a run prints them.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S2.2, Past the end.** A vector holds five values. What happens with `&v[100]`, and with `v.get(100)`? *(`&v[100]` panics: "index out of bounds: the len is 5 but the index is 100". `v.get(100)` returns `None`, and the program carries on.)*
  2. **S2.3, Will it compile?** `let first = &v[0];`, then `v.push(6);`, then print `first`. *(No. E0502: "cannot borrow `v` as mutable because it is also borrowed as immutable". `first` is still in use after the push.)*
  3. **S6.2, Who's left?** After `let s3 = s1 + &s2;`, can you still use `s1`? And `s2`? *(Not `s1`: it was moved into the addition, and using it is E0382, "borrow of moved value". `s2` was only borrowed, so it's still fine.)*
- **Part 2:**
  1. **S2.2, How long?** `"Здравствуйте"` has twelve letters. What does `.len()` say? *(24. `len` counts bytes, and each of these letters takes two bytes in UTF-8.)*
  2. **S4.2, Half a letter.** `&hello[0..1]` on `"Здравствуйте"`. What happens? *(It panics: "end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)". A slice must not cut a letter in half.)*
  3. **S7.2, Only if absent.** Start with Blue 10. Run `entry("Yellow").or_insert(50)` and `entry("Blue").or_insert(50)`. What's in the map? *(Yellow 50 and Blue 10. Yellow was absent, so 50 went in; Blue was there, so it kept its 10. The printing order varies.)*

---

# PART 1 · *Room to Grow* (~11 min)

## S0. Cold open (~0.6 min) *[p. 132]*

**S0.1: A list you can't count in advance**
- Arrays and tuples have a fixed size, known when the program is compiled. Often you don't know how many values there will be: the lines of a file, the items in a basket. Rust's standard library has *collections* for that. Their data lives on the heap, so they can grow and shrink while the program runs.
- The three you'll use most: the **vector**, a list of values of one type; the **string**, a collection of characters; and the **hash map**, which pairs keys with values.
- *On screen:* three labels, vector, string and hash map, each with a one-line description.

*Animation, slide S0-1*
- On "a fixed size", a row of three cells sets in with a hard edge on both ends, labelled *array*.
- On "values of one type", the background fills with `pattern` (its only use): rows of identical gold `i32` chips, the same shape repeated side by side. The word **vector** sits over it.
- On "string" and "hash map", two more labels join beneath: a line of letter cells, and a pair of chips joined by an arrow, `key → value`. The pattern fades to a faint texture. End state: three labels, nothing moving.

**S0.2: Title**
- Title "Room to Grow"; subtitle "Vectors, and strings that grow".
- *On screen:* the title card.

*Animation, slide S0-2*
- An empty seed tray (*illustration*), the series' recurring element, slides in under the title. Its cells are dim.
- On "grow", one seedling (*illustration*) rises from the first cell. Nothing else moves.

## S1. Making a vector (~1.4 min) *[pp. 132–133]*

**S1.1: An empty vector, and its type**
- `let v: Vec<i32> = Vec::new();` makes an empty vector. With nothing in it, Rust can't tell what it will hold, so you write the type: `Vec<i32>`, a vector of `i32`. The angle brackets name the element type; a vector can hold any one type.
- *On screen:* the code card; a terminal card with `0 []` (*for example*, its length and contents).

*Animation, slide S1-1*
- On "the heap", `dotGrid` (its only use) lays a field of dots across the lower half: memory where values can go. An empty seed tray appears on it, zero cells long, labelled `len 0, cap 0`.
- On "you write the type", the `<i32>` in the code lifts and drops into the tray's label slot, which reads `Vec<⋯>` until it fills.
- End state: the empty, typed tray on the dot field.

**S1.2: With values, and growing**
- More often you start with values: `let v = vec![1, 2, 3];`. The `vec!` macro builds the vector, and Rust infers `Vec<i32>` from the numbers.
- To add values later the vector must be `mut`: `v.push(5)`, `push(6)`, `push(7)`, `push(8)` gives `[5, 6, 7, 8]`.
- *On screen:* both code fragments; the terminal shows `[1, 2, 3]` then `[5, 6, 7, 8]`.

*Animation, slide S1-2*
- On "`vec!`", three gold values drop into a three-cell tray at once, and its label reads `Vec<i32>` without being written.
- On "push", a second tray appears. Each `push` lands one value in the next free cell, and a small `len` tick steps right under the tray: 1, 2, 3, 4.
- End state: `[5, 6, 7, 8]` in the tray; the terminal card shows the two printouts.

## S2. Reading elements (~2.6 min) *[pp. 133–134]*

**S2.1: Index, or get**
- Two ways to read the third element of `vec![1, 2, 3, 4, 5]`:
  - `&v[2]` gives an `&i32` directly. Indexing starts at zero, so index 2 is the third.
  - `v.get(2)` gives an `Option<&i32>`, which you handle with `match`: `Some(third)` or `None`.
- Both print `The third element is 3`.
- *On screen:* the program; its output, two identical lines.

*Animation, slide S2-1*
- Tick marks numbered **0 1 2 3 4** draw under the tray's five cells. On "starts at zero", the first tick flashes.
- On "`&v[2]`", a thin teal arrow reaches straight into cell 2 and the value 3 lights.
- On "`get`", the same cell's value comes back inside a two-slot card, `Some( ) | None`, with its `Some` slot lit around the 3. End state: two routes to the same 3, one bare and one wrapped.

**S2.2: Past the end (pause)**
- **Pause:** five values. What do `&v[100]` and `v.get(100)` do?
- *Pause, 4 s.* Answer: `&v[100]` panics, "index out of bounds: the len is 5 but the index is 100", and the program stops. `v.get(100)` returns `None`, and the program decides what to do. Use `[]` when an out-of-range index is a bug; use `get` when it may happen, for example from user input, and you'd rather tell the user than crash.
- *On screen:* the two lines; the question; after the ring, the terminal card with the panic, and `None`.

*Animation, slide S2-2*
- The two lines type. During the countdown, only the question and the ring.
- After the ring: the tray's `len 5` tick stands at its end. For `&v[100]`, a small bounds-check chip sets beside it reading `100 < 5?`; it flips to **false** in red, and the terminal card prints the panic, its thread number tagged *differs every run*.
- For `v.get(100)`, the same chip flips false, but this time it hands back the two-slot card with `None` lit, and the program carries on. End state: one check, two answers: a red panic on the left, a calm `None` on the right.

**S2.3: Hold a reference, then push (pause)**
- `let first = &v[0];`, then `v.push(6);`, then print `first`.
- **Pause:** does it compile?
- *Pause, 4 s.* Answer: no, error E0502, "cannot borrow `v` as mutable because it is also borrowed as immutable". The reference `first` is still in use after the push.
- *On screen:* the code; after the ring, the compiler message card.

*Animation, slide S2-3*
- The code types. During the countdown, only the question and the ring.
- After the ring: the compiler card builds. On "immutable borrow occurs here", a teal bar starts at line 4 and runs down the gutter; on "later used here", it reaches line 8.
- On "mutable borrow", the push on line 6 lands inside the bar's span and its caret line turns red. End state: one bar from line 4 to 8, the push caught inside it.

**S2.4: Why a push cares about the first element**
- A reference to the *first* element, refused by a push at the *end*? Because a vector keeps its values side by side. When there's no room left, a push allocates a bigger block, copies the values across, and frees the old block. Any reference into the old block would then point at freed memory. The borrowing rule prevents exactly that.
- Measured: `vec![1, 2, 3, 4, 5]` has capacity 5; after `push(6)` the capacity is 10.
- *On screen:* the tray at `len 5, cap 5`; then a 10-cell tray at `len 6, cap 10`.

*Animation, slide S2-4*
- The five-cell tray sits full, labelled `len 5, cap 5`; `first`'s arrow points into its first cell.
- On "a bigger block", a ten-cell tray slides in beside it. The values are *potted on*: they lift across one by one, and the 6 lands in the sixth cell (`len 6, cap 10`).
- On "frees the old block", `regionBlur` (its only use) blurs the old tray's region to an unreadable smear. `first`'s arrow is still pointing into the blur, so it turns red and breaks.

## S3. Walking a vector (~1.3 min) *[p. 134]*

**S3.1: For each, and for each to change**
- `for i in &v { println!("{i}"); }` prints `100`, `32`, `57`: an immutable reference to each element in turn.
- `for i in &mut v { *i += 50; }` changes them in place. `*` follows the reference to the value. Afterwards the vector is `[150, 82, 107]`.
- *On screen:* both loops; the terminal with `100 32 57`, then `[150, 82, 107]` (*for example*).

*Animation, slide S3-1*
- On "in turn", `cylinder` (its only use) wraps the three-cell tray around a slowly turning cylinder. Each value rotates to the front and is printed: 100, 32, 57.
- On "`&mut v`", the cylinder turns once more. As each value passes the front, a `*` steps through its reference into the cell and the number counts up by 50: 150, 82, 107.
- End state: the tray unrolled flat, holding `[150, 82, 107]`.

**S3.2: No pushing while you walk**
- While the loop holds a reference to the vector, nothing can push to it or remove from it. `v.push(*i)` inside the loop is the same error as before, E0502, and this time both labels point at `&v` in the loop's header.
- *On screen:* the loop with the push; the compiler message card.

*Animation, slide S3-2*
- A thin teal band runs along the top of the whole tray: the loop's borrow, for as long as the loop runs.
- On "`v.push`", a gold value tries to drop into a new cell and bounces off the band.
- The compiler card prints; its two stacked labels under `&v` light together. End state: the band still in place, the card beside it.

## S4. Many kinds in one vector (~1.4 min) *[pp. 134–135]*

**S4.1: An enum makes one type**
- A vector holds one type. To keep a spreadsheet row of integers, floats and text together, define an enum whose variants hold each kind: `SpreadsheetCell { Int(i32), Float(f64), Text(String) }`. A `Vec<SpreadsheetCell>` can then hold `Int(3)`, `Text("blue")` and `Float(10.12)`.
- Rust needs to know the size of every element at compile time. Each enum value takes the same room, 24 bytes on this 64-bit machine, though an `i32` alone is 4 and an `f64` is 8. A `match` on the enum then has to handle every kind.
- *On screen:* the enum and the row; the printout `[Int(3), Text("blue"), Float(10.12)]`; the four measured sizes.

*Animation, slide S4-1*
- Three values arrive in their natural sizes, side by side: a narrow 4-byte `i32`, an 8-byte `f64` and a 24-byte `String`, each with its width labelled.
- On "the same room", `scale` (its only use) stretches the two smaller ones to the `String`'s width. The three become equal cells, each labelled `SpreadsheetCell · 24`, and slot into a three-cell tray.
- End state: one tray, three equal cells, three variant names.

**S4.2: pop, and the end of the scope**
- `pop` removes and returns the last element: on `[1, 2, 3]` it gives `Some(3)` and leaves `[1, 2]` (*for example*).
- A vector is freed when it goes out of scope, and every element goes with it. The borrow checker makes sure no reference into it outlives it.
- *On screen:* the `pop` line and its output; the scope block with its comment, `// <- v goes out of scope and is freed here`.

*Animation, slide S4-2*
- On "`pop`", the tray's last value lifts out wrapped as `Some(3)`, and the tray's `len` tick steps back to 2.
- On "out of scope", the closing brace `}` slides down the code card. As it passes the tray, every cell and the tray itself clear together, top to bottom. End state: the code card, its comment lit, an empty space on the dot field.

## S5. A string is a collection too (~1.4 min) *[pp. 135–137]*

**S5.1: Two string types**
- The core language has one string type, `str`, usually seen borrowed as `&str`: a string slice, a view of UTF-8 text stored somewhere else. String literals are slices into the program's binary.
- `String` comes from the standard library: growable, mutable, owned, UTF-8. Underneath it's a vector of bytes, `Vec<u8>`, with the promise that the bytes are valid UTF-8.
- *On screen:* `&str` and `String` side by side, each with its four words: borrowed/owned, fixed/growable.

*Animation, slide S5-1*
- On "a view", a `&str` card shows a window frame over a line of text printed in a grey strip labelled *in the program* (*illustration*).
- On "underneath", the `String` card's lid lifts (*illustration*) to show a seed tray of byte cells inside, labelled `Vec<u8>`.
- End state: the window and the opened `String`, side by side.

**S5.2: Making a String**
- `String::new()` makes an empty one. `"initial contents".to_string()` and `String::from("initial contents")` both make one from a literal. They do the same thing; which you use is style.
- Because strings are UTF-8, any language fits: السلام عليكم, Dobrý den, Hello, שלום, नमस्ते, こんにちは, 안녕하세요, 你好, Olá, Здравствуйте, Hola.
- *On screen:* the three ways; the eleven greetings.

*Animation, slide S5-2*
- Three arrows, from `String::new()`, `.to_string()` and `String::from(…)`, converge on one result card reading `initial contents`. The first arrow arrives empty, then the other two arrive together.
- On "any language", the eleven `String::from(…)` lines set one by one. The Arabic and Hebrew lines are set from the right, as they are read. End state: eleven lines; nothing moves.

## S6. Growing a String (~2 min) *[pp. 137–139]*

**S6.1: push_str and push**
- `s.push_str("bar")` turns `foo` into `foobar`. `push_str` takes a string slice, so it doesn't take ownership: with `let s2 = "bar"; s1.push_str(s2);`, `s2` is still usable afterwards and prints `s2 is bar`.
- `push` adds one character: `"lo"` plus `'l'` is `lol`.
- *On screen:* the code; the terminal with `foobar`, `s2 is bar`, `lol`.

*Animation, slide S6-1*
- On "`push_str`", the letters `b a r` are copied from `s2` into `s1`'s next free cells. A faint trail shows each copy, and `s2` stays where it was, unchanged.
- On "still usable", `s2` gets a green tick and its printout appears.
- On "one character", a single `'l'` cell slides onto the end of `lo`. End state: `foobar`, `s2` intact, `lol`.

**S6.2: The + operator (pause)**
- `let s3 = s1 + &s2;` makes `Hello, world!`. `+` calls a method shaped like `fn add(self, s: &str) -> String`:
  - it takes `self`, so `s1` is moved in;
  - it borrows the second string as `&str`. `&s2` is a `&String`, and Rust converts it to a `&str` automatically.
- Two `String`s won't add: `s1 + s2` is E0308, "expected `&str`, found `String`", and rustc suggests `&s2`.
- It isn't copying both: it appends to `s1`'s buffer and hands that buffer back as `s3`.
- **Pause:** after the `+`, can you use `s1`? `s2`?
- *Pause, 4 s.* Answer: not `s1`. Using it is E0382, "borrow of moved value: `s1`". `s2` is fine.
- *On screen:* the line and the `add` signature; the E0308 card; the question; after the ring, the E0382 card.

*Animation, slide S6-2*
- On "`self`", `s1`'s seed tray slides into the `add` signature's `self` slot. Its name label fades to an outline: moved.
- On "borrows", `&s2` passes a small converter marked `&String → &str` and fits the `s: &str` slot. The E0308 card shows briefly with its caret under the bare `s2`.
- On "appends to `s1`'s buffer", `world!` is copied onto the end of the same tray, which comes out labelled `s3`. During the countdown, only the question and the ring.
- After the ring: the E0382 card prints with its three labels, and `s2` keeps a green tick.

**S6.3: Many pieces: + or format!**
- Joining `tic`, `tac` and `toe` with dashes by `+` gives `s1 + "-" + &s2 + "-" + &s3`. That's correct, but full of `+`, `"` and `&`.
- `format!("{s1}-{s2}-{s3}")` gives the same `tic-tac-toe` and reads at a glance. It works like `println!` but returns a `String`, and it only borrows, so `s1`, `s2` and `s3` are all still usable.
- *On screen:* the two versions; the terminal, `tic-tac-toe` and then `tic-tac-toe tic tac toe` (*for example*).

*Animation, slide S6-3*
- The `+` line types. On "full of", every `+`, `"` and `&` in it flickers orange: ten pieces of punctuation, counted in the corner.
- On "`format!`", the second line types beneath, and `shine` (its only use) sweeps once across it.
- On "all still usable", `s1`, `s2` and `s3` each get a green tick as the terminal prints. End state: two lines, one quiet.

## S7. Close (~0.5 min) *[pp. 135, 144]*

**S7.1: Room to grow**
- A vector is a row of one type that can grow. Read it with `[]` when a bad index is a bug, and with `get` when it may happen. Hold no reference into it while it grows, because growing can move it. A `String` is a vector of bytes that grows the same way, with `push_str`, `push`, `+` and `format!`.
- End line: "A vector grows, so hold no reference while it does; a `String` is a vector of bytes that grows the same way."
- *On screen:* the summary; the end line.

*Animation, slide S7-1*
- Callback to S2-4: the ten-cell tray returns, now with a seedling (*illustration*) in each of its six filled cells and four empty cells waiting.
- On "a `String`", a second tray of byte cells slides in beside it reading `foobar`.
- A watering can (*illustration*) tips once over both and leaves. The end line sets beneath. Nothing else moves.

---

# PART 2 · *Not by Index* (~11.5 min)

## S0. Cold open (~0.6 min) *[pp. 138–139]*

**S0.1: The first letter, please**
- In many languages, `s[0]` gives you the first character of a string. In Rust, `let h = s1[0];` doesn't compile. That isn't an oversight. Rust refuses because "the character at position zero" has no single honest answer, and this video is about why, and what to do instead.
- *On screen:* `let s1 = String::from("hi");` and `let h = s1[0];`.

*Animation, slide S0-1*
- On "in many languages", a generic prompt (*illustration*) shows `s[0]` returning `'h'` at once.
- On "in Rust", the same index, `[0]`, slides onto `s1` in a Rust code card and a red rule draws through the line.
- On "no single honest answer", three small question marks rise from the `0`: byte? char? letter? They hang there. End state: the struck line and three questions.

**S0.2: Title**
- Title "Not by Index"; subtitle "Strings as bytes, and hash maps by key".
- *On screen:* the title card.

*Animation, slide S0-2*
- The title's letters sit each in a cell of a seed tray, the recurring element. A small `[0]` bracket slides along under them and falls away.
- The subtitle sets below. Nothing else moves.

## S1. The refusal (~0.9 min) *[p. 139]*

**S1.1: What the compiler says**
- The error is E0277, "the type `str` cannot be indexed by `{integer}`". Under the `0`, its label: "string indices are ranges of `usize`". You can index a string with a range, not a single number.
- *On screen:* the compiler message card, its first five lines, then `…`.

*Animation, slide S1-1*
- The compiler card builds in rustc's layout.
- On "ranges", the caret under `0` widens into a bracket labelled `a..b`, and the label text brightens. The card's remaining help lines collapse into `…`, tagged *today's rustc adds more*.
- End state: the card with its widened caret.

## S2. Bytes underneath (~2.2 min) *[p. 140]*

**S2.1: A String is a vector of bytes**
- `"Hola"` is 4 bytes long, `[72, 111, 108, 97]`: one byte per letter, because these letters each fit in one byte of UTF-8. `.len()` counts bytes.
- *On screen:* the literal; its four bytes; `len` 4.

*Animation, slide S2-1*
- A seed tray of four cells appears under the word. On "one byte per letter", each letter drops into its own cell and turns into its number: 72, 111, 108, 97.
- A `len 4` tick sets at the tray's end. End state: letters above, numbers in the cells, one to one.

**S2.2: Twelve letters, how many bytes? (pause)**
- `"Здравствуйте"` starts with the Cyrillic capital *Ze*, not the digit 3. It has twelve letters.
- **Pause:** what does `.len()` say?
- *Pause, 4 s.* Answer: 24. Each of these letters takes two bytes in UTF-8, so a byte index doesn't line up with a letter.
- *On screen:* the word; the question; after the ring, 24 cells under 12 letters.

*Animation, slide S2-2*
- The word sets in gold; on "not the digit 3", its first letter enlarges briefly beside a dim `3` for comparison.
- During the countdown, only the question and the ring.
- After the ring: a 24-cell tray draws under the word, and each letter's bracket spans two cells. The letters' start positions, 0, 2, 4 … 22, label the brackets. End state: 12 brackets over 24 cells.

**S2.3: What would s[0] be?**
- If `&hello[0]` compiled, what would it return? The first byte of `З` is 208, and the second is 151. 208 on its own isn't a letter. Even for plain Latin text, `"hi"[0]` would give the byte 104, not `h`.
- Rather than hand back a number that looks like a letter and isn't, Rust refuses to compile the code, so the mistake shows up immediately.
- *On screen:* `З` with its two bytes; `"hi"` with its 104.

*Animation, slide S2-3*
- The camera pushes in on `З` in its two-cell bracket. On "208", `radialProgressivePixelate` (its only use) dissolves the letter from its centre outward into two blocks, reading 208 and 151.
- On "104, not `h`", the `h` of `"hi"` does the same, in one step, into the single block 104.
- End state: two letters gone to numbers; a line beneath, "refused at compile time".

## S3. Three ways to look (~1.8 min) *[pp. 140–141]*

**S3.1: Bytes, chars, letters**
- Rust can see the Hindi word नमस्ते three ways:
  - as **bytes**: 18 of them;
  - as **chars**, Unicode scalar values: six, न म स ् त े, but the fourth and sixth are marks that combine with the letter before them and mean nothing alone;
  - as **grapheme clusters**, what a reader would call its letters: three under today's Unicode rules, न, म and स्ते. Older tools split the last into स् and ते.
- Rust gives you the bytes and the chars; the program chooses.
- *On screen:* the three rows, aligned under the word.

*Animation, slide S3-1*
- Three rows build under the word: 18 byte cells, then 6 char cells bracketed over them, then 3 letter brackets over those.
- On "mean nothing alone", `saturation` (its only use) drains the two combining marks to grey; the other four chars keep their colour.
- On "older tools", a dashed bracket splits the last letter into two, tagged *older rules: 4*. End state: three aligned rows.

**S3.2: And it can't be constant time**
- Indexing is expected to be instant, the same cost whatever the position. A string can't promise that: to find the sixth letter, Rust would have to walk from the start, counting how many bytes each letter takes.
- *On screen:* `Здравствуйте`'s byte tray, with a walk to its sixth letter at byte 10.

*Animation, slide S3-2*
- `linearGradient` (its only use) lays a gradient along the 24-cell tray, cool at the start and warm at the end: the cost of looking further along.
- On "walk from the start", a marker hops letter by letter, 0, 2, 4, 6, 8, and stops at byte 10, the sixth letter's start. A step counter beside it reads 5.
- End state: the marker on the warm side, the counter at 5.

## S4. Slicing and iterating (~2 min) *[pp. 141–142]*

**S4.1: Slice by a range of bytes**
- If you really want a piece by position, give a byte range: `let s = &hello[0..4];` is the first four bytes, which here is `Зд`.
- *On screen:* the line; the result `Зд`.

*Animation, slide S4-1*
- A bracket opens over the tray from 0 to 4. It covers exactly two letters' brackets, and the two letters lift out together as `Зд`.
- End state: `Зд` above the tray, the bracket still in place.

**S4.2: Half a letter (pause)**
- **Pause:** what does `&hello[0..1]` do?
- *Pause, 4 s.* Answer: it panics at run time. "end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)". Ranges are powerful, and they can crash a program.
- *On screen:* the line; the question; after the ring, the terminal card with the panic.

*Animation, slide S4-2*
- During the countdown, only the question and the ring.
- After the ring: the bracket's right end drops at byte 1, between `З`'s two cells. A hairline cut runs down through the letter's bracket, and the cut turns red.
- The terminal card prints the panic, its thread number tagged *differs every run*. End state: the cut letter, the red panic.

**S4.3: Say which you mean**
- The safe way is to say what you want:
  - `.chars()` gives the chars, so `"Зд".chars()` prints `З` and `д`;
  - `.bytes()` gives the raw bytes, `208 151 208 180`.
- Grapheme clusters aren't in the standard library; crates on crates.io provide them. And for everyday work there are methods like `contains` and `replace`.
- *On screen:* both loops and their output.

*Animation, slide S4-3*
- `"Зд"` is poured (*illustration*) into a colander: on "`chars`", the two letters stay in the bowl whole and print, `З`, `д`.
- On "`bytes`", the same word is poured again and its four bytes drop through the holes into a row: 208, 151, 208, 180.
- End state: two letters above, four numbers below.

## S5. Hash maps (~1.8 min) *[pp. 142–143]*

**S5.1: Look up by key**
- When you want to find a value by a key, not by a position, use a hash map. `HashMap<K, V>` maps keys of type `K` to values of type `V`. Other languages call it a hash, a dictionary or an associative array.
- In a game, each team's name could be the key, and its score the value. `use std::collections::HashMap;` is needed, because the hash map isn't brought in automatically, and there's no macro to build one. Then `scores.insert(String::from("Blue"), 10);` and `Yellow`, `50`.
- Like a vector, it keeps its data on the heap, and all keys have one type, all values another.
- *On screen:* the code; the standings board with two rows.

*Animation, slide S5-1*
- The standings board, this part's recurring element, sets in: a dark board with **TEAM** and **POINTS** columns, empty (*illustration*).
- On "`use`", `HashMap` slides into scope from a shelf labelled `std::collections`.
- On "insert", `Blue 10` and `Yellow 50` each flip onto the board as a row. End state: two rows; the code card beside the board.

**S5.2: Get, and walk it**
- `scores.get(&team_name)` returns an `Option<&i32>`: `Some` if the key is there. `.copied()` turns it into an `Option<i32>`, and `.unwrap_or(0)` gives 0 when the key is missing. For Blue the score is `10`; for a team that isn't there, *for example* Red, it's `0`.
- A `for (key, value) in &scores` loop visits every pair, in an arbitrary order: in five runs, four printed Blue first and one printed Yellow first.
- *On screen:* the lookup and its result; two terminal cards from different runs.

*Animation, slide S5-2*
- On "`get`", the name `Blue` runs down the board's TEAM column and stops at its row; `10` comes back in a `Some` card. On "missing", `Red` runs to the bottom, finds nothing, and the result reads `0`.
- On "arbitrary order", two terminal cards set side by side, `Blue: 10 / Yellow: 50` and `Yellow: 50 / Blue: 10`, tagged *order varies*.
- End state: the board unchanged; two runs, two orders.

## S6. Who owns what's inside (~0.9 min) *[p. 143]*

**S6.1: Values move in**
- A value whose type is `Copy`, like an `i32`, is copied into the map. An owned value like a `String` is *moved*: after `map.insert(field_name, field_value)`, the map owns both. Using `field_name` afterwards is E0382, "borrow of moved value".
- If you insert references instead, the values they point to must stay valid for as long as the map does.
- *On screen:* the code; the compiler message card.

*Animation, slide S6-1*
- `field_name` and `field_value` stand as two cards on the left. On "moved", both slide across onto a new row of the board, and the spaces they left on the left stay empty, outlined.
- On "E0382", the compiler card prints. Its caret points at the empty outline where `field_name` was.

## S7. Updating (~2.6 min) *[pp. 143–144]*

**S7.1: Overwrite**
- Each key holds one value at a time. Insert the same key twice and the second value replaces the first: `Blue 10`, then `Blue 25`, prints `{"Blue": 25}`.
- *On screen:* the code; the output.

*Animation, slide S7-1*
- The board shows `Blue 10`. On "replaces", `curves` (its only use) pulls the old value's tone curve down until `10` fades to black, and `25` flips into the same cell.
- End state: one row, `Blue 25`; the terminal prints `{"Blue": 25}`.

**S7.2: Insert only if absent (pause)**
- `entry(key)` asks about a key that may or may not be there, and returns an `Entry`. `.or_insert(value)` puts the value in only if the key was absent, and either way returns a mutable reference to the value now in the map.
- **Pause:** start with Blue 10. Then `entry("Yellow").or_insert(50)` and `entry("Blue").or_insert(50)`. What's in the map?
- *Pause, 4 s.* Answer: Yellow 50 and Blue 10. Yellow was missing, so it went in; Blue was present, so it kept its 10. The order of the printout varies.
- *On screen:* the code; the question; after the ring, the output.

*Animation, slide S7-2*
- The board shows `Blue 10`. During the countdown, only the question and the ring.
- After the ring: on "Yellow", the board looks for a Yellow row, finds none, and a new row `Yellow 50` flips in. On "Blue", the board finds the Blue row; the offered 50 hovers beside it and fades.
- The terminal prints `{"Blue": 10, "Yellow": 50}`, tagged *order varies*.

**S7.3: Update from the old value**
- Count words: for each word of `"hello world wonderful world"`, `map.entry(word).or_insert(0)` gives a mutable reference to its count, starting at 0, and `*count += 1` adds one. The result: `world` 2, `hello` 1, `wonderful` 1.
- *On screen:* the loop; the output.

*Animation, slide S7-3*
- The four words lift out of the text. On "for each word", `snowFall` (its only use) lets them drift down like flakes onto a row of counters.
- Each landing makes its counter tick: `hello` 1, `world` 1, `wonderful` 1, then the second `world` lands and its counter ticks to 2.
- End state: three counters; the terminal prints one run's map, tagged *order varies*.

**S7.4: The hash function**
- To place a key, a hash map runs it through a hashing function. Rust's default, SipHash, resists denial-of-service attacks that feed a table keys chosen to collide. It isn't the fastest, and that's a deliberate trade. If profiling says it's too slow, you can plug in a different hasher; crates on crates.io provide many.
- *On screen:* a key going into a function box and coming out as a number; "SipHash · safe first".

*Animation, slide S7-4*
- The key `"Blue"` enters a function box. Inside, `liquidContours` (its only use) runs as slow mixing bands: the hash at work.
- A number comes out and drops into one of a row of buckets (*illustration*).
- On "a different hasher", the box's label swaps briefly to `faster hasher` and back to `SipHash`.

## S8. Close (~0.6 min) *[pp. 141–142, 144–145]*

**S8.1: Not by index**
- A string's bytes aren't its letters, so Rust won't index it. Slice by byte range, or ask for `chars` or `bytes`. A hash map finds values by key: it owns what you insert, and `insert` overwrites while `entry` inserts only if absent.
- Things to try next: the median and mode of a list of numbers; Pig Latin, minding UTF-8; a small text interface that files employees into departments.
- End line: "Bytes, not letters: slice by range or iterate. Look up by key: a hash map."
- *On screen:* the summary; the three exercises as one line each; the end line.

*Animation, slide S8-1*
- Callbacks: the byte tray with `Зд`'s brackets (S4-1) and the standings board (S5-1) return small, side by side.
- On "things to try", three short lines set beneath, one per exercise.
- The end line sets last. Nothing moves.

---

## Appendix A: Corrections and checks

`check/check.py` rebuilds 43 small cargo projects (`check/cases/`) with rustc/cargo 1.98.1 and diffs them against `check/expected/`: 43/43 match. The comparison normalises the panic thread number and hash-map print order.
1. **The vector borrow error (E0502)** is identical to the printed text, line for line.
2. **Out-of-bounds indexing.**
   - The source describes the panic without printing it. Today's message is shown: `index out of bounds: the len is 5 but the index is 100`.
   - Like every panic today, its first line carries a thread number, `thread 'main' (45050639) panicked at …`. The number differs every run; the screen shows one real run's, tagged.
3. **String indexing (E0277).** The first five lines match the printed text exactly. Today's rustc adds:
   - `= help: the trait `SliceIndex<str>` is not implemented for `{integer}``;
   - `= note: you can use `.chars().nth()` or `.bytes().nth()``;
   - a note reading "for more information, see chapter 8 in The Book: <https://doc.rust-lang.org/book/ch08-02-strings.html#indexing-into-strings>";
   - two `help` paths into `core`'s source.

   The video cuts all of these with `…`. The third would name the source on screen, which the video never does, and the others are noise at this point.
4. **The slicing panic.**
   - The printed text reads: `byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2) of `Здравствуйте``.
   - Today's reads: `end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)`.
   - The location is `src/main.rs:3:19` in the program as shown, which has two lines in `main`; the source's line 4 assumed one more line.
   - The video shows today's message.
5. **Hash-map order.** Five runs of the iteration example printed Blue first four times and Yellow first once. `entry`'s and the word count's printouts also changed order between runs. The source prints `Yellow: 50, Blue: 10`, `{"Yellow": 50, "Blue": 10}` and `{"world": 2, "hello": 1, "wonderful": 1}`, each one possible run. The video shows real runs, tagged *order varies*.
6. **Grapheme clusters of नमस्ते.**
   - The source says four letters: न म स् ते.
   - Under Unicode 15.1 and later, the extended grapheme cluster rules join a consonant, virama and consonant into one cluster (rule GB9c). A current segmenter, Python's `regex` `\X`, gives three: न म स्ते.
   - The video shows three as today's answer, with the older split of 4 tagged. The bytes (18) and chars (6) match the source exactly; today `{:?}` prints the two combining marks as `'\u{94d}'` and `'\u{947}'`, which the source draws as ◌् and ◌े.
7. **Text-layer artefacts, not source errors.** The PDF's text layer reverses السلام عليكم and doubles a vowel sign in नमस्ते. The page images print both correctly, and the video uses the page images' text.
8. **Values computed by running:**
   - capacity `5 → 10` on a push past `len 5` (Part 1 S2.4);
   - sizes `i32` 4, `f64` 8, `String` 24 and `SpreadsheetCell` 24, on this 64-bit machine (S4.1);
   - `Some(3) [1, 2]` from `pop` (*for example*);
   - the eleven greetings' byte and char counts;
   - `"Hola"`'s bytes `[72, 111, 108, 97]`;
   - `"Здравствуйте"`'s char starts `0, 2 … 22`, with the sixth letter at byte 10;
   - `"hi"`'s first byte, 104;
   - Red's `0` (*for example*);
   - `tic tac toe` still printable after `format!` (*for example*).
9. **Errors captured that the source only describes:**
   - E0502 for a push inside the `for` loop;
   - E0382 for `s1` after `+`, and for `field_name` after `insert`;
   - E0308 for `s1 + s2`.
10. **Unused-code warnings.** Warnings for unused variables and unread enum fields appear when the source's fragments are compiled as whole programs. The video never shows them.
11. **Source errors:** none found beyond A.6, which is a change in Unicode, not a mistake.

## Appendix B: Pronunciation (ElevenLabs)
- `Vec<T>` "vec of T"; `Vec<i32>` "vec of i thirty-two"; `vec!` "the vec macro"; `Vec::new` "Vec new"; `i32` "i thirty-two"; `u8` "u eight"; `usize` "u-size".
- `&v[2]` "a reference to v at two"; `v.get(2)` "v dot get two"; `Option<&i32>` "option of a reference to i thirty-two".
- `push`, `pop`, `push_str` "push str"; `to_string` "to string"; `String::from` "String from"; `format!` "the format macro"; `println!` "print line".
- `&str` "ampersand str" or "string slice"; `self`; `fn add(self, s: &str) -> String` read as "add takes self and a string slice and returns a String".
- E0502 "E zero five zero two"; E0382 "E zero three eight two"; E0308 "E zero three zero eight"; E0277 "E zero two seven seven".
- Здравствуйте "zdrah-STVOO-eetyeh"; З "Ze"; Зд "Ze, De"; नमस्ते "namaste"; السلام عليكم "as-salaamu alaykum"; שלום "shalom"; こんにちは "konnichiwa"; 안녕하세요 "annyeonghaseyo"; 你好 "nǐ hǎo"; Dobrý den "dobree den"; Olá "oh-LAH"; Hola "OH-la". In narration, name a word by its language where reading it aloud would trip the voice.
- `HashMap` "hash map"; `HashMap<K, V>` "hash map of K to V"; `std::collections` "standard collections"; `entry` "entry"; `or_insert` "or insert"; `copied` "copied"; `unwrap_or` "unwrap or"; `split_whitespace` "split whitespace"; SipHash "sip hash".
- `*count += 1` "count, dereferenced, plus-equals one".

## Appendix C: Build plan
- Two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit (`scratchpad/rpl67/shared/`: `rustkit.tsx` for the code, terminal and compiler message cards; `palette.ts`, `kit.tsx`, `chrome.tsx`).
- **The seed tray**, a series component shared by both parts: cells with values, `len` and `cap` ticks, index ticks, brackets spanning cells, potting-on into a bigger tray, and per-cell highlight.
- **The standings board** (Part 2): rows that flip in, a key that runs down the TEAM column, and a cell whose value can be replaced.
- All code and output come from `check/`, character for character; `check/check.py` re-verifies them.
- Fonts: confirm JetBrains Mono's fallback for Devanagari, Arabic (right-to-left), Hebrew, Japanese, Korean and Chinese; set the right-to-left lines with `direction: rtl`.
- Effects pitfalls to respect:
  - `cylinder` needs the tray drawn wide enough to wrap;
  - `scale` stretches pixels, so draw the cell labels after the effect;
  - `regionBlur` covers only the old tray's region;
  - `snowFall` and `liquidContours` generate their own texture, so put the words and the key on top;
  - `curves` acts on the cell's pixels only, so wrap just the value.

## Appendix D: Decisions and cuts
1. **Two parts, split after string concatenation** (p. 139). Part 1 is about collections that grow (vectors, and `String` as one); Part 2 is about looking things up (why strings can't be indexed, and hash maps, which look up by key). Each runs about 11 minutes, like the earlier chapters' parts.
2. **The seed tray** is the series' recurring element, because a vector's buffer, its capacity and potting-on when it's full are the content itself made visible.
3. **The standings board** is the source's own example for hash maps (team scores).
4. **Forward references dropped:** generics, deref coercion (described as "Rust converts it to a `&str` automatically"), trait objects, the `Display` trait, lifetimes, traits and `BuildHasher`.
5. **The source's closing exercises** become one line in Part 2's close.
6. **Cuts if long, in order:**
   - Part 1: S4.2's `pop`; S5.2's greetings list; S3.2.
   - Part 2: S7.4; S4.3's last sentence; S3.2.

   About 40 seconds each.

## Appendix E: Coverage of the source

| Source | Where |
|---|---|
| Common Collections, intro (p. 132) | 1·S0 |
| Creating a New Vector, Listings 8-1, 8-2 (pp. 132–133) | 1·S1.1, S1.2 |
| Updating a Vector, Listing 8-3 (p. 133) | 1·S1.2 |
| Reading Elements, Listings 8-4, 8-5 (pp. 133–134) | 1·S2.1, S2.2 |
| Listing 8-6 and the E0502 error, why (pp. 134–135) | 1·S2.3, S2.4 |
| Iterating, Listings 8-7, 8-8 (p. 134) | 1·S3 |
| Using an Enum, Listing 8-9 (pp. 134–135) | 1·S4.1 |
| `pop`; Dropping a Vector, Listing 8-10 (p. 135) | 1·S4.2 |
| Storing UTF-8 Text, Defining Strings (pp. 135–136) | 1·S5.1 |
| Creating a New String, Listings 8-11 to 8-14 (pp. 136–137) | 1·S5.2 |
| `push_str` and `push`, Listings 8-15 to 8-17 (p. 137) | 1·S6.1 |
| `+` and `format!`, Listing 8-18 (pp. 137–138) | 1·S6.2, S6.3 |
| Indexing into Strings, Listing 8-19 (p. 138) | 2·S0, S1 |
| Internal Representation (p. 139) | 2·S2 |
| Bytes, Scalar Values, Grapheme Clusters; constant time (pp. 139–140) | 2·S3 |
| Slicing Strings (p. 140) | 2·S4.1, S4.2 |
| Iterating Over Strings; complexities (pp. 140–141) | 2·S4.3 |
| Hash Maps, Creating, Listing 8-20 (p. 141) | 2·S5.1 |
| Accessing Values, Listing 8-21; iteration (p. 142) | 2·S5.2 |
| Ownership, Listing 8-22 (p. 142) | 2·S6 |
| Overwriting, `entry`, update from old, Listings 8-23 to 8-25 (pp. 143–144) | 2·S7.1–S7.3 |
| Hashing Functions (p. 144) | 2·S7.4 |
| Summary and exercises (p. 144) | 1·S7, 2·S8 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: **`pattern`**, identical `i32` chips repeating behind "vector"; a hard-edged three-cell array.
- S0-2: an empty seed tray (series recurring element) with one seedling rising.
- S1-1: **`dotGrid`**, the heap as a dot field; the type slot `Vec<⋯>` filled by `<i32>`.
- S1-2: values landing cell by cell with a `len` tick stepping right.
- S2-1: zero-based index ticks; a bare arrow against a two-slot `Some | None` card.
- S2-2: a bounds-check chip `100 < 5?` flipping false: a panic for `[]`, `None` for `get` (pause).
- S2-3: a borrow-span bar in the compiler card's gutter, the push caught inside it (pause).
- S2-4: potting on into a bigger tray; **`regionBlur`** on the freed tray; the stale arrow breaking.
- S3-1: **`cylinder`**, the tray wrapped round a turning cylinder; `*` stepping into each cell and counting up by 50.
- S3-2: the loop's borrow as a band along the tray's top; a push bouncing off it.
- S4-1: **`scale`**, three variants stretched to one 24-byte cell width.
- S4-2: `pop` lifting the last cell out as `Some(3)`; the closing brace clearing the tray as it passes.
- S5-1: a window frame over literal text; the `String` card's lid lifting on a byte tray.
- S5-2: three constructor arrows converging on one result; right-to-left lines set from the right.
- S6-1: copied letters with a faint copy trail, the source string unmoved.
- S6-2: `s1` sliding into the `self` slot, its label fading to an outline; a `&String → &str` converter; the same tray extended as `s3` (pause).
- S6-3: punctuation flickering and counted; **`shine`** across the `format!` line.
- S7-1: callback to the potted-on tray with seedlings; a watering can tipping once.

**Part 2:**
- S0-1: a generic prompt returning `'h'` against a struck Rust line; three question marks rising from `0`.
- S0-2: title letters in tray cells; a `[0]` bracket sliding off.
- S1-1: the caret widening into an `a..b` range bracket.
- S2-1: letters dropping into byte cells and turning into their numbers.
- S2-2: a two-cell bracket per letter over a 24-cell tray; `З` set beside a dim `3` (pause).
- S2-3: **`radialProgressivePixelate`**, a letter dissolving into its byte blocks.
- S3-1: three aligned rows (bytes, chars, letters); **`saturation`** draining the combining marks.
- S3-2: **`linearGradient`**, cost along the tray; a marker hopping to the sixth letter with a step counter.
- S4-1: a range bracket lifting two whole letters out.
- S4-2: a hairline cut landing inside a letter's bracket (pause).
- S4-3: a colander keeping whole chars and letting bytes through.
- S5-1: the standings board (recurring element) with rows flipping in; `HashMap` slid in from a `std::collections` shelf.
- S5-2: a key running down the TEAM column; two run cards in swapped order.
- S6-1: two cards sliding onto the board, leaving outlined gaps the caret points at.
- S7-1: **`curves`**, an overwritten score tone-curved to black.
- S7-2: an offered value hovering beside a present key and fading (pause).
- S7-3: **`snowFall`**, words drifting down onto counters that tick.
- S7-4: **`liquidContours`** mixing inside the hash-function box; a number dropping into a bucket.
- S8-1: callbacks to the byte tray and the standings board; three exercise lines.

**Replaced after grepping earlier outlines and the shared ledger:**
- memory strip and byte strip (seven earlier outlines), replaced by the seed tray;
- a cloakroom, coat hooks and coat pegs (a dry cleaner's counter, coat hooks and pegs are taken), replaced by the standings board;
- a drum and a reading head, replaced by `cylinder` with the tray wrapped round it;
- a squiggly underline, replaced by a struck line;
- a velvet rope, replaced by the borrow band;
- a seed packet, replaced by `pattern` behind the labels;
- a ruler and a tape measure, replaced by aligned bracket rows;
- a tally, replaced by counters;
- a stamp, replaced by an outline fading;
- scissors, replaced by a hairline cut;
- a sieve, replaced by a colander;
- a scoreboard, replaced by the standings board;
- "transplant", replaced by potting on;
- an index arrow trailing past the end (taken by the error-handling outline in the shared ledger), and a buzzer (near its siren), replaced by the bounds-check chip.
