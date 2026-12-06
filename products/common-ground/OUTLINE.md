# Common Ground *(series working title)*
### Two videos on the everyday parts of Rust: names, values and types, then functions, expressions and control flow

*An outline for presenting Chapter 3, "Common Programming Concepts", of* The Rust Programming Language, *3rd edition (`material/The-Rust-PL.pdf`, PDF pages 46–68). It covers the whole chapter; the closing practice ideas become an outro suggestion.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style. The kit is the Rust kit from Plus One, Proved (Rust highlighter, terminal panels), with the Creusot colours removed.

- **Standalone.** Neither video says "the book", "chapter", "section", "listing", "part N" or "video N", and neither refers to the other by number. Each opens with its own cold open and closes with its own recap.
- **Real compiler output.** Every program and error on screen was compiled and run with rustc and cargo 1.98.1 (edition 2024). Error text is shown as that compiler prints it, trimmed to the lines that matter (the `For more information…` and `could not compile…` lines are dropped). Paths are shown as `src/main.rs`.
- **Audience.** Someone who has programmed in another language and has just installed Rust. No knowledge of ownership, traits or the standard library is assumed.
- **Mono rules:** write 1/2, never ½; ⇒, never ⟹.

---

## 0. Production frame

| | Part 1 · *Bound to a Name* | Part 2 · *The Last Line Returns* |
|---|---|---|
| **Source pages** | 46–56 (variables and mutability → invalid array element access) | 56–68 (functions → looping through a collection with for, summary) |
| **Target runtime** | ≈ 14 min, ≈ 22 frames | ≈ 14 min, ≈ 23 frames |
| **Thesis** | A name in Rust is bound once unless you say otherwise, and every value has one type the compiler knows; most mistakes about either are caught before the program runs. | Rust is built from expressions: a block has a value, a function returns its last expression, `if` picks a value, and `loop` can hand one back. |
| **Pause beats** | (1) a shadowing puzzle; (2) `200u8.wrapping_add(100)`; (3) the type of `([1, 2], 'x', true)` | (1) a block ending in `x + 1;`; (2) an `if … else if` with no final `else`; (3) `(2..5).rev()` |

---

## Part 1 · Bound to a Name

1. **Cold open: a mistake that never runs.** `let x = 5; … x = 6;` and the real E0384 error, *cannot assign twice to immutable variable*. The point: the compiler stops the change before the program exists.
2. **Title + road map:** names → numbers → groups.
3. **Immutable by default.** Read the error line by line: the first assignment, the second, and the `help` that adds `mut`. The bug it prevents: one part of the code assumes a value never changes and another part changes it, only sometimes.
4. **`mut`.** The same program with `let mut x`, printing 5 then 6. `mut` is also a signal to the next reader.
5. **Constants.** `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;` and four differences from `let`: never `mut`; the type must be written; allowed in any scope, including outside every function; only a constant expression. *Addition:* the real error for a runtime value, E0435 *attempt to use a non-constant value in a constant*. Naming: upper case with underscores. Why: one place to change, and the value's meaning is written down.
6. **Shadowing.** `let x = 5; let x = x + 1; { let x = x * 2; … } …` with a scope picture: 5 → 6 → 12 inside the braces → back to 6. Output from the real run.
7. **Pause 1.** `let x = 2; let x = x * 3; { let x = x + 1; } println!("{x}")`. Answer: 6 (the inner 7 ends with its block).
8. **Shadowing vs `mut`.** `let spaces = "   "; let spaces = spaces.len();` works: a new variable, a new type. With `mut`, the real E0308: *expected `&str`, found `usize`*.
9. **Statically typed, mostly inferred.** `"42".parse()` could be many types: the real E0284 *type annotations needed*, then `let guess: u32 = …`.
10. **Integer types.** i8 … i128, u8 … u128, isize/usize (the machine's word size: 64 bits on a 64-bit machine). Ranges −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1 and 0 … 2ⁿ − 1: i8 is −128 … 127, u8 is 0 … 255. Signed values are two's complement.
11. **Literals.** 98_222, 0xff = 255, 0o77 = 63, 0b1111_0000 = 240, b'A' = 65, 57u8. Defaults: i32; usize for indexing.
12. **Overflow.** u8 255 + 1 with a value known only at run time: a debug build panics with *attempt to add with overflow*; a release build wraps to 0. *Addition:* when the value is known at compile time, the build itself fails (*this arithmetic operation will overflow*, the `arithmetic_overflow` lint). Relying on wrapping is an error.
13. **Say what you mean.** 250u8 + 10 four ways (all run): `wrapping_add` → 4, `checked_add` → None, `overflowing_add` → (4, true), `saturating_add` → 255.
14. **Pause 2.** `200u8.wrapping_add(100)`. Answer: 44 (300 − 256).
15. **Floats and arithmetic.** f64 by default, f32 if asked; IEEE-754. Results from the real run: 15, 91.2, 120, 1.7608695652173911, −5 / 3 = −1 (division truncates toward zero), 43 % 5 = 3. *Addition:* −43 % 5 = −3, the remainder takes the sign of the left operand.
16. **bool and char.** `true`/`false`, one byte. `char`: single quotes, four bytes, one Unicode scalar value (U+0000–U+D7FF and U+E000–U+10FFFF), so 'z' and 'ℤ' and emoji are all chars, but a "character" a person sees may not be one char.
17. **Tuples.** `let tup: (i32, f64, u8) = (500, 6.4, 1);` destructuring `let (x, y, z) = tup;` and `tup.0`, `.1`, `.2`; fixed length; the empty tuple `()` is the unit value.
18. **Arrays.** `[1, 2, 3, 4, 5]`, the type `[i32; 5]`, `[3; 5]` = five threes; one element type, fixed length, on the stack. A vector can grow; when unsure, use a vector. Months of the year: an array.
19. **Out of bounds.** Index from user input: 3 prints 4; 10 panics, with the real message (now with a thread id): *thread 'main' (…) panicked at src/main.rs:13:19: index out of bounds: the len is 5 but the index is 10*. Rust checks and stops rather than reading memory it doesn't own. *Addition:* a constant index like `a[10]` fails at compile time instead (`unconditional_panic`).
20. **Pause 3.** The type of `([1, 2], 'x', true)`. Answer: `([i32; 2], char, bool)`, compiled to confirm.
21. **Recap.** Names: `let`, `mut`, `const`, shadowing. Numbers: one type each; overflow is caught or chosen. Groups: tuples and arrays, both fixed. Most mistakes stop at the compiler; the rest stop the program.

## Part 2 · The Last Line Returns

1. **Cold open: one semicolon.** `fn plus_one(x: i32) -> i32 { x + 1; }` and the real E0308: *expected `i32`, found `()` … implicitly returns `()` as its body has no tail or `return` expression*, *help: remove this semicolon*. Why should a semicolon matter?
2. **Title + road map:** functions → statements and expressions → return values → if → loops.
3. **Functions.** `fn`, snake_case, `another_function` defined after `main` and still callable: order in the file doesn't matter. Real output.
4. **Parameters.** `fn print_labeled_measurement(value: i32, unit_label: char)` called with (5, 'h') → *The measurement is: 5h*. Every parameter type must be written: in exchange, the compiler rarely needs annotations elsewhere and gives better errors. Parameter vs argument.
5. **Statements and expressions.** Statements act and give no value; expressions evaluate. `let y = 6;` is a statement; the `6` in it is an expression; so are `5 + 6`, a function call, a macro call, and a block.
6. **`let` has no value.** `let x = (let y = 6);` and the real error *expected expression, found `let` statement*. Unlike C or Ruby, `x = y = 6` doesn't work.
7. **Blocks are expressions.** `let y = { let x = 3; x + 1 };` → 4. The last line has no semicolon.
8. **Pause 1.** The same block with `x + 1;`. Answer: `y` is `()`, and the next line's `{y}` fails: E0277 *`()` doesn't implement `std::fmt::Display`*.
9. **Return values.** `fn five() -> i32 { 5 }`: the arrow gives the type; the last expression is the value; `return` exits early.
10. **The semicolon, explained.** Back to the cold open: `x + 1;` is a statement, the body's value is `()`, and the signature promised an `i32`.
11. **Comments.** `//` to the end of the line; one `//` per line; beside code or, more often, above it. Documentation comments exist too.
12. **`if`.** `if number < 5 { … } else { … }` with 3 and 7. The condition must be a `bool`: the real E0308 *expected `bool`, found integer*; write `number != 0`. No truthiness.
13. **`else if`.** 6 → *number is divisible by 3*: the first true arm runs, the rest are never checked. Many arms: a `match` reads better.
14. **`if` in a `let`.** `let number = if condition { 5 } else { 6 };`. Both arms must have one type: the real E0308 *`if` and `else` have incompatible types*.
15. **Pause 2.** `let n = if x > 0 { 1 } else if x < 0 { -1 };`. Answer: it doesn't compile, E0317 *`if` may be missing an `else` clause*: without `else` an `if` evaluates to `()`.
16. **`loop`.** Runs forever; Ctrl-C; `break` and `continue`.
17. **A value out of a loop.** `break counter * 2;` → *The result is 20*. `return` leaves the whole function.
18. **Loop labels.** `'counting_up` and the real printout, traced: the plain `break` leaves the inner loop; `break 'counting_up` leaves both. *End count = 2*.
19. **`while`.** 3!, 2!, 1!, LIFTOFF!!!: loop, if, else and break in one keyword.
20. **`while` over an array, then `for`.** Index from 0 while `index < 5`: works, but breaks if the array shrinks, and each access is bounds-checked. `for element in a` can't go out of range.
21. **Ranges.** `for number in (1..4).rev()`: 3, 2, 1; `1..4` stops before 4. Most counted loops in Rust are `for` loops.
22. **Pause 3.** `for n in (2..5).rev() { print!("{n} ") }`. Answer: 4 3 2.
23. **Recap and things to try.** Types at a function's edges; blocks have values; the last line returns; `if` is an expression; `loop`, `while`, `for`, and `for` most of all. Try: convert Fahrenheit to Celsius; compute the nth Fibonacci number; print a song with a repeating verse.

---

## Corrections and additions (checked with rustc 1.98.1)

1. **Panic messages carry a thread id now.** The text shows `thread 'main' panicked at src/main.rs:19:19:`; today's runtime prints `thread 'main' (20464585) panicked at …`. The videos show the id as `(…)`.
2. **Known values fail at compile time.** Overflow and out-of-bounds indexing panic at run time only when the value isn't known while compiling. `let x: u8 = 255; x + 1` and `a[10]` (even `let i = 3; a[i]` on a three-element array) are rejected by the deny-by-default lints `arithmetic_overflow` and `unconditional_panic`. The videos say so, and use a value read at run time for the panics.
3. **`for` and bounds checks.** The text says the `while` version is slow because the compiler adds a bounds check on every pass. The optimiser can remove such checks when it can prove the index is in range. The video says each access is *checked* and that `for` doesn't need the check, without promising a speed difference.
4. **Remainder sign.** Added: `-43 % 5` is −3; the remainder takes the sign of the dividend.
5. **Constant error.** Added: the real E0435 for a constant set from a runtime value.
6. **The missing `else`.** Added: E0317, as a pause beat.
7. **`()` can't be printed.** Added: E0277, as a pause beat.
8. The heart-eyed-cat emoji in the `char` example is lost in the PDF; the video uses a drawn emoji badge, not a mono glyph.

## Decisions taken in production

- Titles kept: *Bound to a Name* and *The Last Line Returns* (alternatives were *Let and Let Again* and *Everything Has a Value*).
- The overflow-at-compile-time aside stays, as a band on the overflow frame; the same goes for a constant out-of-bounds index.
- Comments keep a short frame of their own (Part 2, frame 11), which also mentions `///` doc comments.
- Spoken forms (tools/gen-narr.mjs): `usize` → "u-size", `isize` → "i-size", `i32s` → "i-thirty-twos", `u8s` → "u-eights". Other type names (i8, u8, i32, u32, f32, f64), `mut` ("mute"), `fn` ("F N") and `rev` read correctly on eleven_v4 as written.
