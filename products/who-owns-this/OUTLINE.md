# Who Owns This? *(series working title)*
### A three-part series on Rust ownership: *One Owner at a Time*, *Borrow, Don't Take* and *A Window, Not a Copy*

*An outline for presenting Chapter 4, "Understanding Ownership", of* The Rust Programming Language, *3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 69–87). It covers "What Is Ownership?", "References and Borrowing" and "The Slice Type". The PDF's figures 4-1 to 4-7 are broken image links with alt text only, so every diagram here is drawn from the alt text and the prose.*

**Format.** The format matches the earlier explainers: animated reveal.js decks with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style.

**Standalone.** No video mentions a book, chapter, section, figure, listing or exercise, or another video by number. Each opens on its own question, recaps what it needs, and closes on its own takeaway.

**Code checked.** Every snippet on screen was compiled with rustc 1.98.1 (edition 2024) in the scratchpad, and every program that runs was run. Compiler errors on screen are the real ones from that compiler, trimmed only of trailing `For more information…` lines. Run-time facts on screen were measured on a 64-bit Mac:
- `String::from("hello")` has length 5 and capacity 5;
- a `String` is 24 bytes;
- a `&str` and a `&[i32]` are 16 bytes each;
- a `&String` is 8 bytes;
- `world` = `&h[6..11]` points 6 bytes past `h`'s buffer;
- reassignment drops the old value at the assignment itself, not at the end of scope.

**Mono rules carry over:** write 1/2, never ½, and use ⇒, never ⟹.

---

## 0. Production frame

| | Part 1 · *One Owner at a Time* | Part 2 · *Borrow, Don't Take* | Part 3 · *A Window, Not a Copy* |
|---|---|---|---|
| **Covers** | Ownership, the stack and the heap, the three rules, scope, `String`, move, assignment and drop, clone, `Copy`, ownership through function calls | References, borrowing, immutable by default, `&mut`, the one-writer rule and data races, the reader/writer rule, a reference lasting until its last use, dangling references, the two rules of references | The first-word problem, an index going stale, string slices, range shorthand, UTF-8 boundaries, `&str` returns, the compiler catching the stale bug, literals as slices, `&str` parameters, array slices |
| **Target runtime** | ≈ 15 min, ≈ 24 frames | ≈ 12 min, ≈ 17 frames | ≈ 11 min, ≈ 16 frames |
| **Audience** | Has written code in another language; has seen `let`, `fn` and `println!`. No systems programming assumed. | Same audience; recaps move in one frame. | Same audience; recaps borrowing rules in one frame. |
| **Thesis** | Every heap value has exactly one owner; when the owner goes, the value goes. That one rule removes leaks, double frees and garbage collection at once. | You can use a value without owning it. The compiler lets many read, or one write, never both, and never longer than the owner lives. | A slice is a borrowed view into part of a value. Tying the view to the data turns a silent bug into a compile error. |
| **Pause beats** | 2, each 4 s | 2, each 4 s | 2, each 4 s |

**Colour language** (all parts):
- lilac: keywords;
- teal: types;
- gold: literals and the stack;
- blue: the heap and pointers;
- green: valid, compiles, the owner;
- rose: errors, freed memory, moved-from variables (also greyed);
- slate: terminals.

---

## Part 1 · One Owner at a Time

1. **Cold open: three ways to give memory back.**
   - A garbage collector sweeps at run time.
   - With manual `free`, forgetting leaks, freeing too early leaves a dangling value, and freeing twice is a double free.
   - In Rust, the compiler checks a set of rules and there is no run-time cost.
2. **Title and road map:** stack and heap → three rules → move → clone and `Copy` → functions.
3. **The stack.**
   - Plates: last in, first out.
   - Every value has a fixed size known at compile time.
   - A function call pushes its arguments and locals; returning pops them.
4. **The heap.**
   - You request space; the allocator finds a spot and hands back a pointer.
   - The pointer has a fixed size, so it lives on the stack.
   - Analogy: a restaurant host seating a group.
5. **Why the difference matters.**
   - Pushing is fast. Allocating means searching and bookkeeping.
   - Reading means following a pointer, and processors prefer nearby data.
   - Ownership's job is to manage heap data: who uses it, without duplicates, and freeing it.
6. **The three rules** (one card, revealed line by line):
   - every value has an owner;
   - there is one owner at a time;
   - when the owner goes out of scope, the value is dropped.
7. **Scope:** `let s = "hello"` inside braces. A bar shows it valid from the `let` to the closing brace.
8. **A string you can grow.**
   - A literal is baked into the program and immutable.
   - `String::from("hello")`, then `push_str(", world!")` prints `hello, world!` (run).
9. **Returned at the closing brace.**
   - When the owner leaves scope, Rust calls `drop` there, and the String's memory goes back.
   - One allocation, one free, every time. C++ calls the same pattern RAII.
10. **What a String is.**
    - Three words on the stack: ptr, len 5, capacity 5, pointing to five bytes on the heap.
    - Length is bytes in use; capacity is bytes received.
    - 24 bytes on a 64-bit machine (measured).
11. **Integers copy:** `let x = 5; let y = x;` gives two independent 5s on the stack.
12. **`let s2 = s1;` copies the three words, not the bytes.** Two stack entries point to one heap block.
13. **Pause:** "Both s1 and s2 reach the closing brace. If Rust did nothing special, what goes wrong?" Answer: both drop and free the same memory, a double free.
14. **Move.**
    - Rust treats `s1` as gone after `let s2 = s1;` (greyed), so only `s2` frees.
    - This is not a shallow copy but a move.
    - Rust never deep-copies on its own, so any automatic copy is cheap.
15. **The real error.** E0382 "borrow of moved value: `s1`", with today's extra hint to consider `s1.clone()`.
16. **Assigning a new value drops the old one.** `s = String::from("ahoy")` frees "hello" immediately, as the drop order shows (measured).
17. **`clone`: a deliberate deep copy.**
    - Two heap blocks.
    - A `.clone()` in code means possibly costly work is happening.
18. **`Copy`.**
    - Stack-only types are copied, not moved: integers, bool, floats, char, and tuples of `Copy` types.
    - `(i32, String)` is moved; checked, E0382 on the tuple.
19. **Pause:** "After `let b = a;`, which of these can you still use: `a: i32`, `a: (f64, char)`, `a: String`, `a: (i32, String)`?" Answer: the first two.
20. **Copy and drop don't mix.** A type with a destructor can't be `Copy`: E0184 "the type has a destructor" (real).
21. **Passing to a function moves or copies.** `takes_ownership(s)` moves `s` in, and it is dropped at that function's end. `makes_copy(x)` copies.
22. **Returning moves out.** `gives_ownership`, then `takes_and_gives_back`: ownership travels s2 → a_string → s3.
23. **Handing it back is tedious.**
    - `calculate_length` returns `(String, usize)` just to give the String back.
    - The fix is to use a value without taking it, by borrowing it.
24. **Outro:** the three rules, move, clone and `Copy` on one card.

## Part 2 · Borrow, Don't Take

1. **Cold open:** "Must you hand it back every time?" The tuple version beside the `&s1` version.
2. **Title and road map:** references → read-only by default → `&mut` → one writer or many readers → dangling.
3. **A reference.**
   - `calculate_length(&s1)` and `s: &String`.
   - Diagram: `s` points to `s1`'s three words, which point to the heap.
   - A reference is 8 bytes, a single address (measured).
4. **Borrowing.**
   - The reference doesn't own, so nothing is dropped when `s` leaves scope.
   - Creating a reference is called borrowing.
5. **Try to change it.** `change(&s)` calling `push_str` gives E0596. Today's wording: "`some_string` is a `&` reference, so it cannot be borrowed as mutable", with the hint `&mut String`.
6. **`&mut`.** `let mut s`, `change(&mut s)`, `some_string: &mut String`.
7. **One writer at a time.** Two `&mut s` give E0499 (real).
8. **Why: data races.**
   - A race needs three things together: two pointers at once, at least one writing, and no synchronisation.
   - Rust refuses to compile one.
9. **Pause:** "Does this compile?" `{ let r1 = &mut s; } let r2 = &mut s;`. Answer: yes, `r1` ends at its closing brace.
10. **Readers and a writer.** `&s`, `&s`, then `&mut s`, all used in one `println!`, gives E0502 (real).
11. **Many readers, or one writer.** Readers can't disturb each other; a writer could change the value under them.
12. **A reference lasts until its last use.**
    - With `r1` and `r2` printed before `r3`, the code compiles.
    - Bars show the spans ending at the last use.
13. **Pause:** `let r1 = &s; let r3 = &mut s; r3.push('!'); println!("{r1}");`. Does it compile? Answer: no. `r1` is still used after `r3` is created: E0502 (checked).
14. **Dangling.**
    - `dangle()` returns `&s` for a local `s`.
    - Diagram: the String is dropped at the brace, and the reference points at freed memory.
15. **The error.**
    - E0106 "missing lifetime specifier", whose key line is "there is no value for it to be borrowed from".
    - The fix is to return the `String` itself.
16. **The two rules of references:**
    - one `&mut` or any number of `&`, never both at once;
    - a reference must always be valid.
17. **Outro.** The borrow checker finds these at compile time. Tease: what about a reference to just part of a value?

## Part 3 · A Window, Not a Copy

1. **Cold open:** return the first word of "hello world", or the whole string if there's no space.
2. **Title and road map:** an index → it goes stale → slices → caught → `&str` everywhere.
3. **First try: return an index.** `as_bytes`, `iter().enumerate()`, `&item`, `b' '`, `s.len()`.
4. **Walking the bytes.** The bytes of "hello world" with indices 0–10; the loop stops at 5.
5. **The index goes stale.**
   - `s.clear()` and `word` is still 5. It compiles without complaint.
   - `second_word` would need two loose numbers.
6. **Pause:** "`word` is 5 and `s` is now empty. What does `&s[0..word]` do?" Answer: it compiles, then panics at run time: "end byte index 5 is out of bounds for string of length 0" (run).
7. **String slices.**
   - `&s[0..5]` and `&s[6..11]`; the end is exclusive.
   - Diagram: the slice is a pointer to byte 6 plus a length of 5 (measured: 6 bytes past the start).
8. **Shorthand:** `[..2]`, `[3..]`, `[..]`.
9. **UTF-8 boundaries.**
   - Slicing "héllo" at `[0..2]` panics: "end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)" (run).
   - The rest of the video sticks to ASCII.
10. **`first_word` returns `&str`.**
11. **The stale bug, now a compile error.**
    - E0502 at `s.clear()` (real).
    - `clear` needs `&mut`, while `word` is still being read.
12. **Pause:** "Move the `println!` above `s.clear()`. Does it compile?" Answer: yes, `word`'s last use comes first (checked).
13. **Literals are slices.** `let s = "Hello, world!";` has type `&str`, pointing into the program itself, which is why literals are immutable.
14. **`&str` parameters.** `fn first_word(s: &str)` accepts:
    - slices of a String;
    - `&my_string` (via deref coercion);
    - slices of literals;
    - literals themselves (all run).
15. **Other slices.**
    - `&a[1..3]` is `&[i32]`, and `assert_eq!(slice, &[2, 3])` holds.
    - Every slice is a pointer plus a length: 16 bytes (measured).
16. **Outro.** Ownership, borrowing and slices together give memory safety at compile time, with no collector and no hand-written frees.

---

## Corrections and differences from the source

1. **E0382 has changed.** Today's compiler adds "help: consider cloning the value if the performance cost is acceptable" with `let s2 = s1.clone();`. The source's error omits it. The video shows today's message.
2. **E0596's label has changed.** The source has "so the data it refers to cannot be borrowed as mutable"; rustc 1.98.1 says "so it cannot be borrowed as mutable". The video shows today's.
3. **"Prevents you from using the invalidated reference."** `s1` is a variable, not a reference, so the narration says "the moved-from variable".
4. **Text extraction nests functions inside `main`** in the `calculate_length` and `change` listings. The rendered page shows them after `main`, and the video shows them there.
5. **The figures are missing in the PDF** (broken images, alt text only). Diagrams are redrawn from the alt text, with capacity 5 for "hello" as the alt text says, checked against `s.capacity()`.
6. **Copy and Drop.** The source says Rust won't allow `Copy` on a type "or any of its parts" that implements `Drop`. Checked: deriving `Copy` on a type with its own `Drop` gives E0184 ("the type has a destructor").

## Open decisions

- The series and part titles. Alternatives: *Exactly One Owner*, *Lend It, Don't Give It*, *Part of a String*.
- Whether Part 1's C++ RAII aside stays.
- Whether Part 2 shows the data-race frame as a diagram or only the three-condition card.

## Build notes (2026-12-06)

- **As built:**
  - Part 1 has 24 frames and runs 12:55.
  - Part 2 has 17 frames and runs 8:35.
  - Part 3 has 16 frames and runs 8:17.
  - Every part has 2 pause beats of 4 s each.
  - Parts 2 and 3 came out shorter than targeted, at 8:35 and 8:17.
  - Every beat above is covered; no beat was padded out.
- **Spoken forms** (tools/gen-narr.mjs):

  | Written | Spoken |
  |---|---|
  | `&mut` | "ampersand mut" |
  | `&str` | "ampersand stir" |
  | `str` | "stir" |
  | `push_str` | "push stir" |
  | `usize` | "u-size" |
  | `i32` | "i-thirty-two" |
  | `u32` | "u-thirty-two" |
  | `f64` | "f-sixty-four" |
  | `s1`, `r3` and similar | "s-one", "r-three" (`{sN}` cues excluded) |
  | RAII | "R-A-I-I" |
  | C++ | "C plus plus" |
  | E0499 | "E zero four nine nine" |

  Other error codes are written plainly (E0382, E0502…) and read correctly.
- **Narration choices:**
  - The narration avoids "let s2" phrasing, which the voice merged into "let's".
  - Code names are spoken as words: "calculate length", "some string".
- **Labels:** Part 1's assignment-drop terminal is labelled "a type that prints when dropped". Its output lines are the measured ones: before reassign / drop hello / after reassign.
