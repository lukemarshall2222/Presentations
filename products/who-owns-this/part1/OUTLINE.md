# One Owner at a Time
### Rust's ownership rules from the ground up: the stack and the heap, the three rules, scope and `drop`, what a `String` is made of, a move, `clone` and `Copy`, and ownership through function calls
*An explainer for "What Is Ownership?" in* The Rust Programming Language, *3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 69–77, up to where "References and Borrowing" begins). Code, compiler messages and outputs are the old deck's, from rustc/cargo 1.98.1 (edition 2024) runs, with the measured run-time facts of the old outline (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 1 of three", no "as we saw". The screen never says "the book", "chapter", "appendix", "listing", "figure" or a section name; page tags like *[pp. 72–73]* are production notes only. The recorded voice refers only to "this" video (F02) and to "a moment" later in it (F15), never outside it (Appendix D).
- **No people.** The recorded voice names none; "a user", a restaurant "host" and a "waiter" (F04, F05, F08) are roles in its own pictures, and C++ is a language. Anything drawn is a carton, a label, a box, a key ring, a depot of lock-up units, a van or a diagram, never a figure.
- **Forward references are dropped** on screen. F23's closing word, "borrowing", names the next idea; the screen shows it only as the question the slide asks (*use a value without owning it?*), with no pointer onward.
- **Code is exact.** Every Rust snippet, terminal line and compiler message on screen is the one the old deck showed, from the real rustc/cargo 1.98.1 runs, with one label restored to the source's and the storyboard's full wording (S4-5, Appendix D). No output is invented. Version-dependent numbers do not appear. Anything drawn that is not real output is labelled: the cartons, depot, title deed, removal-box label, key ring, houses, van and forwarding labels (*illustration*), the depot address `0x6000…10` (*for example*), the `alloc`/`free` lines (*sketch*, not Rust), and the call frames `main` and `add_one` (*for example*).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (15.76 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "memory," (2.16 s)*). Nothing is scheduled past a scene's recorded end.
- **Two pause beats** (S4.3, F13, and S5.3, F19), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a value pushed onto the stack, five lock-up units allocated, the hatching lifting where a name is valid, a tally that balances at the closing brace, keys handed to a new owner while the old name goes dark, a drop pinned to the line where it happens, a box packed byte by byte for a clone, ownership walking through a call's doorway. None is decoration.
  - No device is used twice, in this video or in its two companions (*Borrow, Don't Take*, *A Window, Not a Copy*). The exceptions are the five recurring elements below and the callbacks named as callbacks (S4-2 and S4-3 recall S3-3's removal-box label; S5-3 recalls S4-5's error; S7-1 recalls S0-1, S4-4, S5-1 and S5-2).
  - The metaphor world of this video is **moving house**: a `String`'s stack entry is the label on a removal box (where it is, how much is packed, how much it holds), the heap is a depot of lock-up units, ownership is the title deed and the key ring, a move is the keys handed over once, a function call is a doorway into another house, returning a value is a forwarding label pasted on the box. Plain code motion (a line lighting, a closing brace dropping what it owns, a caret under an error) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a piano tuner's workshop, a classroom, canal locks, a bicycle-share scheme, a film editor's cutting room, a drawing office, a driving school) or of earlier videos; the narration's restaurant and stack of plates are left to the voice (Appendix D).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes on a shelf, claim tickets, plate dispenser, *VERIFIED* stamp or rows of status chips; no arrow reeling into its value; no stamp of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linearProgressivePixelate` (S1-3): a corridor of heap units growing coarser the farther it runs from the processor: following a pointer to far-off data is slow;
    - `lines` (S2-2): fine hatching over the code wherever `s` is not valid, lifting at the `let` and returning at the closing brace;
    - `duotone` (S3-3): the whole String reduced to two tones for a moment, gold for its three parts on the stack and blue for its bytes on the heap: one value, two places;
    - `colorCorrection` (S4-3): the heap cells' colours thrown off true after the double free: corrupted memory;
    - `tint` (S4-4): the moved-from `s1` washed a dark rose-grey as the keys leave it: no longer valid;
    - `regionBlur` (S4-5): the compiler's message blurred except the one labelled place being read, then the next.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Inside Rust code, symbols stay exactly as rustc prints them.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:42.6 of recorded speech (762.6 s over 24 frames, including the two 4 s pauses), about **12:58** with ~0.65 s per scene for tails and gaps. 8 sections, 24 slides. |
| **Assumed audience** | Has written code in another language and has seen `let`, `fn` and `println!`. No systems programming assumed: the stack, the heap and pointers are explained from scratch (S1). |
| **Thesis** | Every heap value has exactly one owner, and when the owner goes out of scope the value is dropped, at a place you can see. Assigning or passing a `String` moves it rather than copying its bytes, so it is freed exactly once; `clone` copies on purpose, and small stack-only types are `Copy`. One rule removes leaks, double frees and the garbage collector at once, all checked when compiling. |
| **One-line answer** | One owner at a time: a move hands the value on, the closing brace drops it, `clone` copies on purpose, and the compiler checks it all. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Stack** (push, pop, last in first out; sizes known when compiling) and **heap** (allocate, the allocator, a pointer).
- **Ownership**, **owner**, **scope**, **drop** (the function Rust calls at the closing brace), **RAII** (C++'s name for the pattern, named once).
- **`String`** (text on the heap; `String::from`, `push_str`), against a **string literal** (text in the program itself).
- A `String`'s three parts: **pointer**, **length** (`len`) and **capacity**.
- **Move**, **shallow copy** and **deep copy**, **`clone`**, the **`Copy`** trait, a **destructor**; error codes **E0382** and **E0184**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `::`, `->`, `&` and `{s}` look as typed. At most 14 lines in a code card (`takes_ownership`, S6.1).
- **Compiler messages in rustc's own layout**: the `error[E0382]` header, the line-number gutter, the source line, and the `--`/`^^` underlines with their labels; trimmed of trailing `For more information…` lines, as the old deck did.
- **Memory diagrams** are drawn the same way every time: stack entries in gold on the left, each a name over its rows (`ptr •`, `len 5`, `capacity 5`), and heap bytes as blue cells with their indices above them, joined by blue pointer arrows.
- **Captions are plain English,** at most ~3 lines beside a card.
- **Spoken forms:** s-one, s-two, s-three (`s1`, `s2`, `s3`), push stir (`push_str`), i-thirty-two (`i32`), u-thirty-two (`u32`), f-sixty-four (`f64`), R-A-I-I, C plus plus, calculate length, takes ownership, makes copy, some string, gives ownership, takes and gives back. The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit (`kit.tsx` `C`): near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust-book videos,** with the kit's hex values:
  - **keywords** violet #b39dff (`let`, `mut`, `fn`, `impl`, `struct`, and `&`);
  - **types** teal #5ec4b6 (`String`, `i32`, `usize`, `bool`, `Copy`, `Drop`);
  - **values and literals** gold #ffbf5e: numbers, and strings and chars too, as the old deck drew them (its one literal colour, `--a`);
  - **functions and macros** blue #6aa9ff (`println!`, `String::from`, `takes_ownership`);
  - **comments** dim #a3a9b6;
  - **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e; **success** green #5fd99a (compiles, ✓, the owner);
  - **code card** panel #1f232b with a Rust-orange edge #e08a5b; **terminal panels** a darker ground #111318 with slate #9aa3b5 chrome and title;
  - **memory**: the stack gold #ffbf5e, the heap and pointers blue #6aa9ff, references violet #b39dff, a moved-from name dimmed to slate #9aa3b5 with a red #ff6b6b edge.
  - The countdown ring is amber, the kit's #ffbf5e, and appears only in S4.3 and S5.3.
- **The moving-house pictures are drawn flat,** in thin outlines of the same palette: cartons as plain rectangles with a tape line, labels as white cards with three ruled fields, keys on a split ring, lock-up units as a grid of roller doors. No people, no company names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all Rust: a dark panel with an orange edge, highlighted token by token (roles above); lines can be lit with a soft bar, and a token can take a coloured mark. Every slide that shows Rust uses it.
2. **The terminal card.** A darker panel with three slate dots and a title (*output*, *cargo build*, or the old deck's *a type that prints when dropped*), printing commands and real output line by line.
3. **The compiler message card.** rustc's message laid out as rustc prints it: a red `error[E…]` header, a slate gutter of line numbers, the source lines, red underlines (`--`, `^^`) with their labels, and green `help:` lines. First in S4.5; also S5.4.
4. **The memory diagram.** Stack entries (gold) and heap bytes (blue cells with indices), joined by pointer arrows, as in the notation above. First drawn in S1.2; appears in S3.2–S3.3, S4.2–S4.4, S4.6 and S5.1.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S4.3 and S5.3. Nothing else is in the top-right while it is up.

### Running examples (all as the old deck showed them)
- **`String::from("hello")`**, and its picture: `ptr • · len 5 · capacity 5` on the stack, `h e l l o` at indices 0–4 on the heap (S3–S5).
- **`let s1 = String::from("hello"); let s2 = s1;`**, the move (S4).
- **`let x = 5; let y = x;`**, the copy (S4.1, S5.2).
- **`takes_ownership`, `makes_copy`, `gives_ownership`, `takes_and_gives_back`, `calculate_length`** (S6).

### Pause beats (4 s countdown ring)
1. **S4.3, what goes wrong?** `s1` and `s2` both point at the same heap bytes and both reach the same closing bracket. *If Rust did nothing special here, what would go wrong?* *(Both would be dropped, and both would free the same memory: a double free, one of the classic memory bugs, which can corrupt memory and open security holes.)*
2. **S5.3, which ones still work?** After `let b = a;` you use `a` again. For which type of `a` does that still compile: `i32`, `(f64, char)`, `String`, `(i32, String)`? *(The first two. An `i32` is `Copy`, and so is a tuple whose parts are all `Copy`. A `String` moves, and the tuple with a `String` inside moves too, because one part that isn't `Copy` is enough. The compiler gives the same error as before: borrow of moved value.)*

---

## S0. Cold open (~1.1 min) *[p. 69]*

**S0.1: Three ways to give memory back**
- Every program asks for memory while it runs and has to give it back. There are three ways.
- A garbage collector keeps looking, while the program runs, for memory nothing uses.
- By hand: ask, then free it yourself. Forget ⇒ leak; free too early ⇒ something is still using it; free twice ⇒ a double free.
- Rust's way: a small set of rules the compiler checks. Break one and the program doesn't compile; nothing extra runs at run time.

*Voiceover (recorded, F01, 41.36 s; cues s1 8.40 · s2 15.76 · s3 29.04):*
> Every program that runs asks for memory, and sooner or later it has to give it back. There are three ways to do that. {s1} Some languages have a garbage collector, which keeps looking, while your program runs, for memory that nothing uses any more. {s2} Others leave it to you. You ask for memory, and you free it yourself. Forget, and you leak. Free it too early, and something is still using it. Free it twice, and that's a bug too. {s3} Rust takes a third way. It follows a small set of rules, the compiler checks them, and if any rule is broken, the program doesn't compile. Nothing extra runs while your program does.

*Animation, slide S0-1 · Three ways to give memory back*
- On "asks" (1.60 s) a row of twelve slate memory blocks sets across the top and four of them light gold, in use; on "back." (5.36 s) one turns slate again. On "three" (6.60 s) three empty columns open under the row.
- s1 (8.40 s): on "garbage" (9.52 s) the left column fills, slate, headed *a garbage collector*. On "looking," (11.12 s) a slate scan line sweeps the memory row from left to right and dims one gold block that nothing points at; on "runs," (12.48 s) it starts a second pass, and it stops, parked at the left edge, on "more." (15.00 s), captioned *extra work while the program runs*.
- **The device: a hand-kept free list going wrong three ways.** s2 (15.76 s): on "ask" (17.88 s) the gold middle column, *by hand*, writes `p = alloc(64)`, and on "free" (19.20 s) `…use p…` and `free(p)` (*sketch*, not Rust). On "Forget," (20.72 s) the `free(p)` line is struck out and its block stays gold for good: *forget ⇒ leak*. On "early," (23.28 s) the line jumps above `…use p…` and the block turns slate while a dashed pointer still reaches it: *too early ⇒ still in use*. On "twice," (26.24 s) the line appears a second time, in red: *twice ⇒ double free*.
- s3 (29.04 s): on "third" (30.00 s) the green right column, *rules the compiler checks*, with three blank rule lines on "rules," (32.48 s); on "broken," (35.76 s) one line flashes red and a red bar *no build* drops across the column. On "Nothing" (38.48 s) the parked scan line of the left column switches off: *nothing extra at run time*. Nothing moves after "does." (40.72 s).

**S0.2: Title and road map**
- The title, *One Owner at a Time*: ownership, the rules Rust uses to manage memory without a garbage collector.
- Five stops: stack and heap; three rules; move; clone and `Copy`; functions.

*Voiceover (recorded, F02, 26.16 s; cues s1 8.16):*
> This is about ownership: the set of rules Rust uses to manage memory, and the reason it needs no garbage collector. {s1} First, where values live: the stack and the heap. Then the three rules. Then what happens when you assign a value to another variable, which is called a move. Then clone and Copy. And finally, what happens to values that go into and out of functions.

*Animation, slide S0-2 · Title and road map*
- On "ownership:" (0.80 s) the title *One Owner at a Time* sets large in the upper third; on "garbage" (6.56 s) a dim subtitle under it: *how Rust manages memory with no garbage collector*.
- **The device: a strip of packing tape unrolled across the screen, the stops written on it in marker as they are named** (*illustration*). s1 (8.16 s): the tape unrolls from the left edge under the title; on "stack" (10.56 s) the first stop is written on it in gold, *1 · stack and heap*.
- On "three" (12.88 s) green *2 · three rules*; on "move." (18.48 s) violet *3 · move*; on "clone" (19.92 s) teal *4 · clone and `Copy`*.
- On "functions." (25.28 s) blue *5 · functions*, and the tape is torn off just after it. Nothing moves after.

---

## S1. Stack and heap (~1.8 min) *[pp. 69–70]*

**S1.1: The stack**
- The first place values live: the stack. Last in, first out; adding is pushing, removing is popping.
- Everything on the stack has a size known when compiling: `i32` 4 bytes, `bool` 1 byte, `(i32, i32)` 8 bytes. Text someone types is not here.
- A function call pushes its arguments and local variables; returning pops them.

*Voiceover (recorded, F03, 34.88 s; cues s1 17.20 · s2 26.96):*
> Your program has two places to keep values while it runs. The first is the stack. Think of a stack of plates: you put new ones on top, and you take them off the top. Last in, first out. Adding is called pushing, and removing is called popping. {s1} Everything on the stack has a fixed size that's known when the program is compiled. Anything whose size isn't known, or might change, has to go somewhere else. {s2} When you call a function, its arguments and its local variables are pushed onto the stack. When it returns, they're popped off again.

*Animation, slide S1-1 · The stack*
- On "stack." (5.04 s) the heading *The stack*. **The device: flattened moving cartons stacked on a hand truck** (*illustration*), each carton a value: `x: i32 = 5` at the bottom, `y: i32 = 7` on it. On "top," (8.80 s) a third carton, `ok: bool = true`, drops onto the top; on "top." (10.24 s) it lifts a hand's width and settles back: only the top one comes off. On "Last" (10.96 s) the caption *last in, first out*; on "pushing," (14.00 s) a gold ↓ *push*, on "popping." (16.16 s) a dim ↑ *pop*.
- s1 (17.20 s): on "fixed" (18.64 s) each carton's edge takes its size: `4 bytes`, `4 bytes`, `1 byte`; on "compiled." (20.96 s) a card beside the stack: `i32` *4 bytes*, `bool` *1 byte*, `(i32, i32)` *8 bytes*.
- On "Anything" (22.08 s) a bulging carton marked `? bytes` is wheeled up; on "else." (26.08 s) it won't sit square on the stack and rolls off to the right, captioned in red *text someone types? not here*.
- s2 (26.96 s): the cartons clear; on "call" (27.36 s) a gold frame `main: x, y` (*for example*) sits on the stack. On "pushed" (30.88 s) a violet frame `add_one: n, sum` drops on top, *call ⇒ push*; on "popped" (33.84 s) it lifts away, *return ⇒ pop*.

**S1.2: The heap**
- The second place: the heap, less tidy. You ask for an amount of space.
- The allocator finds a free spot big enough, marks it in use and hands back a pointer, its address: allocating. (The voice's picture: a host finding a table that fits your group.)
- A pointer has a fixed size, so it can live on the stack; to reach the data, follow it.

*Voiceover (recorded, F04, 32.16 s; cues s1 7.92 · s2 24.64):*
> The second place is the heap, and it's less tidy. To put data there, you ask for a certain amount of space. {s1} The memory allocator finds a free spot that's big enough, marks it as in use, and hands you back a pointer: the address of that spot. That's called allocating. It's like arriving at a restaurant: you say how many you are, and the host finds a table that fits. {s2} A pointer always has the same size, so the pointer itself can live on the stack. When you want the data, you follow it.

*Animation, slide S1-2 · The heap*
- On "heap," (1.44 s) the heading *The heap*. **The device: a depot of lock-up units** (*illustration*): an 8 × 4 grid of roller doors on the right, some already padlocked, scattered unevenly, on "tidy." (3.04 s). On "ask" (5.64 s) a request slip sets at the left: *5 bytes, please*.
- s1 (7.92 s): on "finds" (9.04 s) a blue cursor runs along the rows and stops at five free units side by side; on "marks" (11.20 s) a padlock snaps onto each of the five; on "pointer:" (14.00 s) a key tag drops from the depot to the slip, reading `address 0x6000…10` (*for example*); on "allocating." (17.52 s) the caption *allocating: find room, mark it used, hand back its address*.
- On "restaurant:" (19.68 s) a faint line under the grid carries the voice's own picture, *like a host finding a table that fits your group*. Nothing else moves while it is spoken.
- s2 (24.64 s): on "pointer" (24.80 s) the key tag shrinks into a gold stack entry `p` with one row, `ptr •` (recurring 4); on "stack." (29.12 s) the label *a pointer has a fixed size, so it can live on the stack*; on "follow" (31.56 s) a blue arrow draws from `ptr` to the first of the five units.

**S1.3: Why the difference matters**
- Storing: pushing is quick, the spot is always the top; allocating means a search and bookkeeping.
- Reading: the heap means following a pointer, and processors work best on data close together.
- Ownership's job is managing heap data: who is using it, no needless copies, freeing what is no longer needed.

*Voiceover (recorded, F05, 38.24 s; cues s1 13.28 · s2 25.68):*
> The difference matters for speed. Pushing onto the stack is quick, because the spot is always the top. Allocating takes more work: the allocator has to search for space, and keep its books for next time. {s1} Reading is slower on the heap too, because you have to follow a pointer, and processors work best on data that sits close together, the way a waiter takes every order at one table before moving to the next. {s2} Keeping track of which code is using which heap data, not making needless copies of it, and freeing what's no longer needed: those are the problems ownership solves. Its main job is managing the heap.

*Animation, slide S1-3 · Why the difference matters*
- On "difference" (0.16 s) two columns set, gold *stack* and blue *heap*, and a row label *storing*. On "Pushing" (2.40 s) a gold value drops straight onto the top of the stack column: *push on top: no search*. On "Allocating" (6.72 s) a cursor hunts across a small grid of units in the heap column; on "books" (11.68 s) a ledger line writes itself under it: *allocate: search + bookkeeping*.
- **The device: a corridor of heap units that grows coarser the farther it runs.** s1 (13.28 s): the row label *reading*. On "follow" (16.28 s) the heap column becomes a corridor of units drawn in perspective, receding to the right from a small processor chip at its near end, and a blue pointer runs down it to a unit near the far end. On "processors" (17.96 s) `linearProgressivePixelate` coarsens the corridor progressively with distance from the chip, sharp near it and blocky far off, 17.96–22.40 s, easing out.
- On "close" (20.00 s) the three units nearest the chip are bracketed: *processors like data close together*; on "waiter" (21.64 s) a dim caption, the voice's picture, *every order at one table before the next*.
- s2 (25.68 s): a green banner rises under both columns, *ownership's job: managing heap data*. Its three items set as named: on "which" (27.60 s) *who is using it*, on "copies" (30.08 s) *no needless copies*, on "freeing" (31.12 s) *freed when no longer needed*. On "heap." (37.68 s) the word *heap* in the banner lights blue.

---

## S2. The rules (~0.7 min) *[pp. 70–71]*

**S2.1: The three rules**
- Each value in Rust has an owner: a variable responsible for it.
- There can only be one owner at a time.
- When the owner goes out of scope, the value is dropped, and what it holds on the heap is freed.

*Voiceover (recorded, F06, 19.04 s; cues s1 5.60 · s2 10.64 · s3 13.28):*
> Here are the rules. Keep them in mind, because everything else follows from them. {s1} Each value in Rust has an owner: a variable that's responsible for it. {s2} There can only be one owner at a time. {s3} And when the owner goes out of scope, the value is dropped, and anything it holds on the heap is freed.

*Animation, slide S2-1 · The three rules*
- On "rules." (0.48 s) a blank title deed sets in, centred (*illustration*: a single sheet with a ruled border, headed *The ownership rules*, three numbered clause lines empty and an owner line at its foot).
- **The device: the rules written as the clauses of a title deed.** s1 (5.60 s): on "value" (6.00 s) clause 1 writes itself in, *Each value has an owner.*; on "variable" (8.64 s) the deed's owner line fills with a gold `s`, beside a small blue box (*illustration*: the value).
- s2 (10.64 s): on "one" (11.60 s) clause 2, *There is one owner at a time.*; on "time." (12.72 s) a second name, `t`, slides toward the owner line and stops short of it, greyed: the line holds one name.
- s3 (13.28 s): on "owner" (13.84 s) clause 3, *When the owner goes out of scope, the value is dropped.*; on "dropped," (15.92 s) the `s` on the owner line is ruled through; on "freed." (18.48 s) the small blue box empties to slate.

**S2.2: Scope**
- Scope: the stretch of a program where a name is valid.
  ```rust
  {                  // s is not valid here
      let s = "hello"; // valid from here on
      // do stuff with s
  }                  // the scope is over
  ```
- `s` is valid from its `let` to the closing bracket. So far, like most languages; what's new is what Rust does at that closing bracket.

*Voiceover (recorded, F07, 24.16 s; cues s1 7.60 · s2 13.04):*
> Rule three talks about scope: the stretch of a program where a name is valid. Take a pair of curly brackets. {s1} The variable s comes into scope at its let, and it's valid from that point on. {s2} At the closing bracket, the scope ends, and s is no longer valid. So far, this is just like most languages. What's new is what Rust does at that closing bracket.

*Animation, slide S2-2 · Scope*
- On "scope:" (1.52 s) the heading *Scope*; on "Take" (5.44 s) the code card sets in with its four lines.
- **The device: hatching wherever `s` is not valid.** On "brackets." (6.56 s) `lines` lays fine diagonal hatching over the whole card, 6.56–8.80 s, then holds it as plain SVG: `s` is valid nowhere yet.
- s1 (7.60 s): on "let," (10.08 s) the hatching lifts from the `let` line down to the closing brace, and a green bar grows in the margin beside lines 2–3, *s is valid*; it reaches the brace on "on." (12.16 s).
- s2 (13.04 s): on "closing" (13.28 s) the closing brace takes a red underline; on "ends," (14.88 s) the hatching returns below the brace; on "valid." (16.80 s) a red label *s is gone*.
- On "languages." (19.80 s) a dim caption *like most languages, so far*; on "What's" (20.64 s) the closing brace glows gold, and it is still glowing on "closing" (23.04 s): *what Rust does here is new*.

---

## S3. The String type (~1.8 min) *[pp. 71–73]*

**S3.1: A string that can grow**
- A string literal, `let s = "hello";`, is written into the program itself: fast, but it can never change, and it must be known when compiling.
- For text learned while the program runs, Rust has `String`, its text on the heap, so it can grow:
  ```rust
  let mut s = String::from("hello");
  s.push_str(", world!");
  println!("{s}");
  ```
  ```console
  hello, world!
  ```

*Voiceover (recorded, F08, 34.24 s; cues s1 16.72 · s2 31.84):*
> To see ownership at work, we need a value that lives on the heap. A string literal, like hello in quotes, doesn't: its text is written into the program itself, so it's fast, but it can never change, and its contents have to be known when you compile. {s1} For text you only learn while the program runs, like something a user types, Rust has the String type. String from hello makes one. Because its text lives on the heap, it can grow: push stir appends more text to it. {s2} Printing it gives hello, world.

*Animation, slide S3-1 · A string that can grow*
- On "heap." (3.60 s) two empty cards open side by side, gold *string literal* and blue *String*. On "literal," (5.04 s) `let s = "hello";` sets in the left card.
- **The device: text set into the program, against text in a block that grows.** On "written" (9.04 s) the five letters of `"hello"` drop into a long grey strip at the foot of the left card, marked *the program itself*, and set flush with it, as if engraved; on "never" (12.48 s) a small padlock closes over them, *can't change*; on "compile." (15.72 s) the dim note *known when compiling*.
- s1 (16.72 s): on "types," (20.48 s) a caret blinks after an empty input line in the right card (*illustration*: text you only learn at run time); on "String" (23.44 s) `let mut s = String::from("hello");` sets in, with a blue heap row `h e l l o` under it (recurring 4).
- On "grow:" (28.44 s) `s.push_str(", world!");` sets; on "appends" (29.84 s) the heap row grows to the right, one new cell per character of `, world!`, the last landing by "it." (31.12 s).
- s2 (31.84 s): on "Printing" (31.84 s) `println!("{s}");` sets, and a terminal card (recurring 2), *output*, prints `hello, world!` on "hello," (32.88 s).

**S3.2: Freed at the closing brace**
- A `String` asks the allocator for memory while the program runs, and that memory must be given back. Asking is easy: `String::from` does it.
  ```rust
  {
      let s = String::from("hello"); // memory requested
      // do stuff with s
  }   // s goes out of scope
  ```
- Giving it back is the hard part: exactly one free for every allocation; not zero, not two, not too soon.
- Rust's answer: at the closing bracket, Rust calls `drop`, which returns the `String`'s memory. C++ calls this pattern RAII.

*Voiceover (recorded, F09, 36.40 s; cues s1 10.48 · s2 19.52):*
> A String needs memory from the allocator while the program runs, and that memory has to be given back. Asking is the easy part: String from does it for you. {s1} Giving it back is the hard part. Exactly one free for every allocation: not zero, not two, and not too soon. {s2} Rust's answer is that the memory goes back when the variable that owns it goes out of scope. At the closing bracket, Rust calls a special function named drop, and drop returns the String's memory. If you know C plus plus, it's the pattern called R-A-I-I.

*Animation, slide S3-2 · Freed at the closing brace*
- On "String" (0.16 s) the code card; on "allocator" (1.60 s) a blue heap row `h e l l o` sets at the right, *allocated by `String::from`*.
- **The device: a two-column tally that has to balance.** On "Asking" (6.40 s) a small ledger opens under the heap row, columns *allocations* and *frees*; on "String" (8.32 s) *allocations* reads `1` and *frees* `0`.
- s1 (10.48 s): on "Exactly" (12.96 s) the ledger's rule line, *must match*, lights. Three wrong answers flash red in the *frees* column and fade: on "zero," (16.16 s) a ghost `0` left at the end, on "two," (17.12 s) a ghost `2`, on "soon." (18.48 s) a ghost `1` pinned beside `// do stuff with s`, before the brace.
- s2 (19.52 s): on "closing" (25.12 s) the closing brace lights green; on "drop," (28.32 s) the label *`drop(s)` runs here* with an arrow to the brace; on "returns" (29.76 s) *frees* ticks to `1`, the ledger balances with a green ✓, and the heap row dims to slate: *memory returned*.
- On "C" (32.16 s) a dim caption *C++ calls this pattern RAII*.

**S3.3: What a String is made of**
- Three parts on the stack: a pointer to the text, a length, a capacity. 24 bytes on a 64-bit machine (measured).
- The pointer leads to the heap, where the bytes `h e l l o` live at positions 0–4.
- Length: bytes the text is using now (5). Capacity: bytes received from the allocator (here also 5). They can differ; for ownership, the pointer is what matters.

*Voiceover (recorded, F10, 35.68 s; cues s1 13.44 · s2 21.44):*
> So what is a String, exactly? It has three parts, and they sit on the stack: a pointer to the text, a length, and a capacity. On a sixty-four bit machine, that's twenty-four bytes. {s1} The pointer leads to the heap, where the bytes themselves live: h, e, l, l, o, at positions zero to four. {s2} The length is how many bytes the text is using right now: five. The capacity is how many bytes the String has received from the allocator: here, also five. They can differ, but for ownership it's the pointer that matters.

*Animation, slide S3-3 · What a String is made of*
- On "String," (1.28 s) a gold stack entry headed `s1` sets on the left. **The device: a removal box's label with three fields** (*illustration* of the stack entry): on "pointer" (6.24 s) *ptr •* (where the box is), on "length," (7.68 s) *len 5* (how much is packed), on "capacity." (8.56 s) *capacity 5* (how much it holds).
- On "twenty-four" (11.88 s) a bracket under the label, three 8-byte cells side by side: *24 bytes on a 64-bit machine* (measured).
- s1 (13.44 s): on "heap," (14.56 s) the blue heap row draws at the right with a blue arrow from *ptr*, and `duotone` maps the whole frame to two tones, gold for everything on the stack and blue for everything on the heap, 14.56–17.00 s, easing out: one `String`, two places. On "h," (17.12 s), "e," (17.68 s), "l," (18.24 s), "l," (18.56 s) and "o," (18.80 s) the bytes light in turn; on "four." (20.72 s) the indices `0` to `4` set above them.
- s2 (21.44 s): on "length" (21.60 s) *len* glows and a bracket spans the five cells in use; on "five." (24.96 s) a card *len: bytes the text uses now*. On "capacity" (25.92 s) *capacity* glows; on "received" (28.44 s) a card *capacity: bytes received from the allocator*; on "five." (31.04 s) a second bracket, *also 5*.
- On "pointer" (34.52 s) the *ptr* field alone stays lit and the other two dim.

---

## S4. Move (~2.7 min) *[pp. 73–75]*

**S4.1: Integers are copied**
- `let x = 5; let y = x;`: two variables, both 5, both on the stack.
- An integer has a fixed, known size, so copying one is trivial.

*Voiceover (recorded, F11, 19.52 s; cues s1 10.96):*
> Now, what happens when one variable is assigned to another? With integers, it's what you'd guess. Bind five to x, then copy the value in x into y. {s1} You get two variables, both five, and both on the stack. An integer has a fixed, known size, so copying one is trivial.

*Animation, slide S4-1 · Integers are copied*
- On "integers," (4.32 s) the code card, `let x = 5;` / `let y = x;`.
- On "Bind" (6.56 s) a gold stack box `x` sets; on "five" (6.96 s) a gold `5` drops into it.
- **The device: the value copied across, the original left where it was.** On "copy" (8.40 s) a twin of the `5` lifts out of `x`'s box, the first staying put, and slides into a new box `y`, landing on "y." (10.16 s).
- s1 (10.96 s): on "two" (11.44 s) the two boxes sit side by side, `x = 5` and `y = 5`; on "stack." (14.08 s) the label *both on the stack*; on "fixed," (16.08 s) a 4-byte bracket under each box; on "trivial." (18.76 s) a dim caption *4 bytes, copied*.

**S4.2: Assigning a String copies three parts**
- `let s1 = String::from("hello"); let s2 = s1;` looks the same, so you might expect the text to be copied.
- What happens: the three parts on the stack (pointer, length, capacity) are copied into `s2`; the bytes on the heap are not. Both pointers lead to the same five bytes.
- Copying the heap data too would make every assignment slower the longer the text.

*Voiceover (recorded, F12, 25.20 s; cues s1 6.40 · s2 14.64):*
> Now the same thing with a String. It looks just the same, so you might expect a copy of the text. {s1} Here's what actually happens. The three parts on the stack, the pointer, the length and the capacity, are copied into s-two. {s2} The bytes on the heap are not. Both pointers lead to the same five bytes. Copying the heap data as well would make every assignment slower the longer the text gets.

*Animation, slide S4-2 · Assigning a String copies three parts*
- On "String." (1.52 s) the code card and the memory diagram: `s1`'s label (callback S3-3's removal-box label) and the heap row `h e l l o`. On "copy" (4.88 s) a faint dashed second heap row flickers in below it, the copy you might expect, and fades on "text." (5.44 s).
- **The device: the label copied, the box not.** s1 (6.40 s): on "three" (8.52 s) `s1`'s label lifts and a duplicate peels away from it; its fields light as named, "pointer," (10.16 s), "length" (10.96 s), "capacity," (11.84 s); on "copied" (12.72 s) the duplicate drops into place below `s1`, and it is headed `s2` on "s-two." (13.52 s).
- s2 (14.64 s): on "not." (16.00 s) the dashed second heap row returns, struck through with a red ✗: *the bytes are not copied*. On "Both" (16.88 s) `s2`'s pointer arrow draws to the same row as `s1`'s; on "five" (18.64 s) the two arrowheads pulse together at the first cell.
- On "Copying" (19.92 s) a small plot (*illustration*): text length across, time to copy up; on "slower" (22.96 s) a line climbs from its corner, reaching the top on "gets." (24.72 s).

**S4.3: Your turn: what goes wrong?** *(pause beat)*
- `s1` and `s2` both reach the same closing bracket, and a variable's `String` is dropped when it goes out of scope.
- Question: if Rust did nothing special here, what would go wrong?
- Answer: both would be dropped and both would free the same memory: a double free, a classic memory bug that can corrupt memory and open security holes.

*Voiceover (recorded, F13, 26.59 s; cues s1 15.31; pause 11.31–15.31):*
> Both s-one and s-two reach the same closing bracket, and when a variable goes out of scope, its String is dropped. If Rust did nothing special here, what would go wrong? `<gap 4>` {s1} Both would be dropped, and both would free the same memory. That's called a double free. It's one of the classic memory bugs, and it can corrupt memory and open security holes.

*Animation, slide S4-3 · Your turn: what goes wrong?*
- On "Both" (0.00 s) the memory diagram from S4-2: `s1` and `s2`, both pointing at one `h e l l o`. On "closing" (2.80 s) a closing brace `}` sets under both entries. A gold question card at the right builds line by line: on "dropped." (7.04 s) *Both reach the closing brace.*, on "special" (9.04 s) *If Rust did nothing special,*, on "wrong?" (10.84 s) *what goes wrong?*.
- Pause, 11.31–15.31 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: two frees landing on one block.** s1 (15.31 s): on "dropped," (16.03 s) a red arrow labelled `free!` falls from `s1` onto the heap row; on "free" (17.47 s) a second, from `s2`, lands on the same cells; on "double" (19.95 s) the answer card replaces the question: *the same memory, freed twice: a double free*.
- On "corrupt" (23.71 s) `colorCorrection` throws the heap cells off true, lift and gain pushed until the letters run in wrong hues, 23.71–25.70 s: corrupted memory. On "holes." (26.11 s) a red outline closes round the row.

**S4.4: A move**
- After `let s2 = s1;`, Rust treats `s1` as no longer valid. At the closing bracket only `s2` is left to drop, so the memory is freed exactly once.
- Copying the pointer, length and capacity sounds like a shallow copy, but the first variable is invalidated too, so Rust calls it a move: `s1` was moved into `s2`.
- Rust never makes a deep copy on its own, so any automatic copying is cheap.

*Voiceover (recorded, F14, 35.60 s; cues s1 8.56 · s2 16.16):*
> So Rust does do something special. After s-two is set to s-one, Rust treats s-one as no longer valid. {s1} When the closing bracket comes, there's only one owner left, s-two, so the memory is freed exactly once. {s2} Copying the pointer, the length and the capacity might sound like a shallow copy. But because the first variable is invalidated too, Rust calls it a move: s-one was moved into s-two. That also means Rust never makes a deep copy on its own, so any copying it does automatically is cheap.

*Animation, slide S4-4 · A move*
- On "special." (1.76 s) the memory diagram from S4-2 again: `s1`, `s2`, one heap row. **The device: the keys handed over once.** On "After" (2.80 s) a key ring (*illustration*: the `String`'s keys) hangs from `s1`'s label; on "s-one," (4.52 s) it swings across to `s2`'s label and stays there.
- On "treats" (5.80 s) `tint` washes `s1`'s entry and its arrow a dark rose-grey, 5.80–8.40 s, after which the entry is held dimmed to slate with a red edge as plain DOM; on "valid." (7.80 s) the label *no longer valid*.
- s1 (8.56 s): on "closing" (8.80 s) a brace sets under the diagram; on "owner" (11.04 s) only `s2`, holding the keys, takes a green outline; on "freed" (14.00 s) one green arrow, `drop`, runs from `s2` to the heap row, and on "once." (15.20 s) the row dims: *freed once*.
- s2 (16.16 s): a violet card at the right. On "shallow" (19.96 s) it reads *copy the parts = a shallow copy?*; on "invalidated" (23.04 s) *+ stop using the old name* is added and *a shallow copy?* is struck through; on "move:" (25.28 s) *= a move* sets large in violet. On "deep" (31.12 s) a dim caption *Rust never deep-copies on its own*; on "cheap." (35.12 s) *so automatic copies are cheap*.

**S4.5: Using a moved value**
- Use `s1` after the move:
  ```rust
  let s1 = String::from("hello");
  let s2 = s1;

  println!("{s1}, world!");
  ```
- It doesn't compile (E0382), and the compiler points at three places: where `s1` was created, as a `String`, which doesn't implement `Copy`; where it was moved; where it was used afterwards.
  ```text
  error[E0382]: borrow of moved value: `s1`
  2 |     let s1 = String::from("hello");
    |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait
  3 |     let s2 = s1;
    |              -- value moved here
  5 |     println!("{s1}, world!");
    |                ^^ value borrowed here after move
  ```
- Today's compiler also suggests a way out, if two `String`s are really wanted: `help: consider cloning the value if the performance cost is acceptable`, with `let s2 = s1.clone();`.

*Voiceover (recorded, F15, 32.40 s; cues s1 3.52 · s2 22.32):*
> What if you try to use s-one after the move anyway? {s1} The program doesn't compile. Error E0382: borrow of moved value, s-one. The compiler points at three places: where s-one was created, as a String, which doesn't implement Copy; where the value was moved; and where you tried to use it afterwards. {s2} Today's compiler also suggests a way out: if you really do want two Strings, clone it, as long as the cost is acceptable. More on clone in a moment.

*Animation, slide S4-5 · Using a moved value*
- On "try" (0.52 s) the code card: the two lines from S4-2, a blank line and `println!("{s1}, world!");`; on "anyway?" (2.48 s) the `{s1}` in it takes a red underline.
- s1 (3.52 s): on "compile." (4.76 s) the compiler message card (recurring 3) slides up under the code; on "E0382:" (6.00 s) its red header line sets, `` error[E0382]: borrow of moved value: `s1` ``, and its body follows line by line, complete by "s-one." (9.64 s).
- **The device: the error read one labelled place at a time.** On "three" (11.92 s) `regionBlur` blurs the whole card except one clear window, 11.92–22.00 s; on "created," (14.16 s) the window sits on line 2 and its `--` label, on "moved;" (18.88 s) it slides to line 3, on "afterwards." (21.04 s) to line 5 and its `^^`; the blur lifts by 22.00 s.
- s2 (22.32 s): on "suggests" (23.76 s) the green help line sets at the top right, `help: consider cloning the value if the performance cost is acceptable`; on "clone" (27.84 s) `let s2 = s1.clone();` sets under it, its `.clone()` underlined green.

**S4.6: Assigning drops the old value**
- `s` owns `"hello"`, then is given a new `String`, `"ahoy"`:
  ```rust
  let mut s = String::from("hello");
  s = String::from("ahoy");

  println!("{s}, world!");
  ```
- Nothing refers to `"hello"` any more, so Rust drops it right there, at the assignment, not at the end of the scope. A type that prints when it's dropped confirms the order (measured):
  ```console
  before reassign
  drop hello
  after reassign
  ```
- The program prints `ahoy, world!`.

*Voiceover (recorded, F16, 24.72 s; cues s1 8.80 · s2 21.92):*
> The same rules cover giving a variable a brand new value. Here, s owns hello, and then it's given a new String, ahoy. {s1} Nothing refers to hello any more, so Rust drops it right there, at the assignment, and its memory is freed straight away, not at the end of the scope. A quick test with a type that prints when it's dropped confirms the order. {s2} The program prints ahoy, world.

*Animation, slide S4-6 · Assigning drops the old value*
- On "Here," (3.92 s) the code card; on "owns" (4.88 s) the stack entry `s` with its arrow to a blue heap row `h e l l o`. On "given" (6.60 s) a second row, `a h o y`, sets beside it; on "ahoy." (7.76 s) `s`'s arrow swings from `hello` to `ahoy`, and its label now reads `len 4 · capacity 4`.
- **The device: the drop pinned to the line where it happens.** s1 (8.80 s): on "hello" (9.76 s) the `hello` row stands alone, nothing pointing at it. On "drops" (11.44 s) a gold marker steps down the code card's gutter and stops at line 2; on "there," (12.36 s) the `hello` row dims to slate, and on "assignment," (13.24 s) a red tag, *dropped at the assignment*, pins it to line 2. On "scope." (17.16 s) the scope's end is marked faintly at the card's foot, with no tag on it.
- On "quick" (18.08 s) a terminal card opens, titled *a type that prints when dropped*; its lines print as named: on "prints" (19.36 s) `before reassign`, on "dropped" (20.08 s) `drop hello` in red, on "order." (21.20 s) `after reassign`. The gutter marker stays at line 2 beside the middle line.
- s2 (21.92 s): on "prints" (22.68 s) a second terminal, *output*, prints `ahoy, world!` on "ahoy," (23.12 s).

---

## S5. Clone and Copy (~2.3 min) *[pp. 75–76]*

**S5.1: clone: a real copy**
- For a deep copy with its own heap bytes, ask for it with `clone`:
  ```rust
  let s1 = String::from("hello");
  let s2 = s1.clone();

  println!("s1 = {s1}, s2 = {s2}");
  ```
  ```console
  s1 = hello, s2 = hello
  ```
- `s2` gets a new allocation with its own copy of `hello`; both stay valid.
- `clone` is a call you can see: some work is being done, and it might be expensive.

*Voiceover (recorded, F17, 26.40 s; cues s1 6.00 · s2 12.64):*
> If you do want a deep copy, with its own heap bytes, you ask for it with clone. {s1} Now s-two gets a new allocation, holding its own copy of hello, and both variables stay valid. {s2} So this prints s-one equals hello, s-two equals hello. And that's the point of making it a call you can see. When you read clone in code, you know that some work is being done, and that it might be expensive.

*Animation, slide S5-1 · clone: a real copy*
- On "deep" (0.96 s) the code card, and the memory diagram with `s1` and its heap row `h e l l o`; on "clone." (4.48 s) `.clone()` takes a gold underline.
- **The device: a second box packed byte by byte.** s1 (6.00 s): on "new" (7.20 s) an empty five-cell blue row opens below the first; on "allocation," (7.92 s) `s2`'s label sets with its own arrow into it. On "copy" (9.28 s) the bytes travel down from the first row one at a time, `h`, `e`, `l`, `l`, `o`, the last landing by "both" (10.72 s); on "valid." (12.00 s) both labels take green outlines.
- s2 (12.64 s): on "prints" (13.20 s) a terminal card, *output*, prints `s1 = hello, s2 = hello`, complete by "s-two" (15.60 s).
- On "see." (19.84 s) `.clone()` in the code glows; on "clone" (21.52 s) a dim note beside it, *work happens here*; on "expensive." (25.68 s) the note adds *and it may be costly*.

**S5.2: Copy: values that live on the stack**
- With integers, `let y = x;` left `x` usable, and there was no clone:
  ```rust
  let x = 5;
  let y = x;
  println!("x = {x}, y = {y}");
  ```
  ```console
  x = 5, y = 5
  ```
- Types with a known size that live entirely on the stack have no difference between deep and shallow. Rust marks them with the `Copy` trait: assigning copies, and the original stays valid.
- `Copy` types: all integer types (`u32`, `i64`), `bool`, floating-point types (`f64`), `char`, and tuples whose parts are all `Copy`: `(i32, i32)` is `Copy`; `(i32, String)` is not, so it moves.

*Voiceover (recorded, F18, 45.52 s; cues s1 8.32 · s2 26.00):*
> But wait. With integers, setting y to x left x perfectly usable, and there was no clone. Why? {s1} Types like integers have a known size and live entirely on the stack, so a copy is quick, and there's no difference between deep and shallow. Rust marks such types with a special trait called Copy. If a type is Copy, assigning it copies it, and the original stays valid. {s2} The Copy types include all the integer types, like u-thirty-two; bool; the floating-point types, like f-sixty-four; char; and tuples, as long as everything inside is Copy. A tuple of two i-thirty-twos is Copy. A tuple of an i-thirty-two and a String is not, so it moves.

*Animation, slide S5-2 · Copy: values that live on the stack*
- On "integers," (1.28 s) the code card; on "usable," (4.80 s) a terminal, *output*, prints `x = 5, y = 5`; on "clone." (6.24 s) a dim tag *no clone* beside line 2; on "Why?" (7.28 s) a gold `?` next to it.
- s1 (8.32 s): on "deep" (15.60 s) the words *deep* and *shallow* set one above the other, and on "shallow." (16.08 s) they slide together into one: *the same thing here*. On "trait" (19.20 s) a teal card `Copy`; on "assigning" (22.60 s) *assigning copies the value*; on "valid." (25.12 s) *and the original stays valid*.
- **The device: carried by hand, or packed and handed over** (*illustration*: two destinations at the foot of the screen, green *carried by hand: copied* and red *packed and handed over: moved*). s2 (26.00 s): type chips arrive as named and drop to the green side: on "u-thirty-two;" (29.04 s) `u32`, with `i64` beside it, on "bool;" (30.24 s) `bool`, on "f-sixty-four;" (32.64 s) `f64`, on "char;" (33.84 s) `char`.
- On "tuples," (34.72 s) a tuple chip opens its parts for inspection; on "i-thirty-twos" (39.12 s) `(i32, i32)` shows both parts green and drops to the green side. On "tuple" (41.44 s) `(i32, String)` opens, its `i32` green; on "String" (42.96 s) its `String` turns red; on "moves." (45.00 s) the whole chip drops to the red side: *one part is not `Copy`*.

**S5.3: Your turn: which ones still work?** *(pause beat)*
- After `let b = a;` you use `a` again. For which type of `a` does it still compile? `a: i32`, `a: (f64, char)`, `a: String`, `a: (i32, String)`.
- Answer: the first two. `i32` is `Copy`, and so is a tuple whose parts are all `Copy`. A `String` moves, and the tuple with a `String` inside moves too: one non-`Copy` part is enough. The error is the same as before, borrow of moved value.

*Voiceover (recorded, F19, 41.00 s; cues s1 22.60; pause 18.60–22.60):*
> Your turn. After b is set to a, you use a again. For which of these types of a does that still compile? An i-thirty-two. A tuple of an f-sixty-four and a char. A String. Or a tuple of an i-thirty-two and a String. `<gap 4>` {s1} The first two. An i-thirty-two is Copy, and so is a tuple whose parts are all Copy. A String moves. And the tuple with a String inside moves too, because one part that isn't Copy is enough. The compiler gives the same error as before: borrow of moved value.

*Animation, slide S5-3 · Your turn: which ones still work?*
- On "turn." (0.24 s) a gold question card; on "After" (1.20 s) `let b = a;   // then use a` sets in it; on "compile?" (7.92 s) *For which type of `a` does it still compile?*. The four rows set as named: on "i-thirty-two." (9.36 s) `a: i32`, on "tuple" (11.12 s) `a: (f64, char)`, on "String." (14.40 s) `a: String`, on "tuple" (15.92 s) `a: (i32, String)`.
- Pause, 18.60–22.60 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: after the assignment, each row's `a` keeps its value or is left empty.** s1 (22.60 s): beside each row a small pair of boxes, `a` → `b`. On "first" (22.92 s) rows 1 and 2 play: the value copies into `b` and `a` keeps its own, green ✓ on both by "two." (23.16 s); captions on "Copy," (25.40 s) *`Copy`* and on "parts" (27.64 s) *all parts are `Copy`*.
- On "String" (29.52 s) row 3 plays: the value goes to `b` and `a`'s box is left empty, red ✗, *moved*; on "tuple" (31.00 s) row 4 the same; on "one" (33.72 s) its `String` part is underlined, *one non-`Copy` part is enough*.
- On "same" (37.40 s) a small red label under the rows, *borrow of moved value*, the words of S4-5's error header (callback), set by "value." (40.12 s).

**S5.4: Copy and drop do not mix**
- A type that needs something done when it's dropped can't be `Copy`. A small type that asks for both:
  ```rust
  #[derive(Clone, Copy)]
  struct Handle(u32);

  impl Drop for Handle {
      fn drop(&mut self) {}
  }
  ```
  ```text
  error[E0184]: the trait `Copy` cannot be implemented for this type;
                  the type has a destructor
  2 | struct Handle(u32);
    |        ^^^^^^ `Copy` not allowed on types with destructors
  ```
- If copies were made freely, which one would run the clean-up, and how many times?

*Voiceover (recorded, F20, 26.32 s; cues s1 10.56):*
> One more rule about Copy. A type that needs something done when it's dropped, like freeing memory, can't be Copy. Here's a small type that asks for both. {s1} The compiler refuses, with error E0184: the trait Copy cannot be implemented for this type, because the type has a destructor. That makes sense. If copies were made freely, which one would run the clean-up, and how many times?

*Animation, slide S5-4 · Copy and drop do not mix*
- On "Copy." (1.20 s) the heading *Copy and drop do not mix*; on "small" (8.24 s) the code card; on "both." (9.68 s) `Copy` in line 1 and `impl Drop` in line 4 each take a gold underline.
- s1 (10.56 s): on "refuses," (11.32 s) the compiler message card opens under the code; on "E0184:" (12.88 s) its two-line header; on "destructor." (18.96 s) the `^^^^^^` under `Handle` and its label.
- **The device: copies that each carry the clean-up.** On "copies" (21.68 s) a `Handle` value at the right splits into three copies fanning out (*illustration*), each tagged `drop`; on "which" (23.40 s) all three tags turn to point at one block behind them; on "many" (25.28 s) three red arrows converge on it under a `?`.

---

## S6. Functions (~1.8 min) *[pp. 76–77]*

**S6.1: Passing a value moves it**
- Passing a value to a function moves or copies it, just like assigning:
  ```rust
  fn main() {
      let s = String::from("hello");
      takes_ownership(s);
      let x = 5;
      makes_copy(x);
  }

  fn takes_ownership(some_string: String) {
      println!("{some_string}");
  }

  fn makes_copy(some_integer: i32) {
      println!("{some_integer}");
  }
  ```
- `s` moves into `some_string` and is no longer valid in `main`; `x` is copied (`i32` is `Copy`).
- `some_string` is dropped at the end of `takes_ownership`, freeing the memory; at the end of `main`, `x` goes, and `s` was moved, so nothing happens.

*Voiceover (recorded, F21, 40.88 s; cues s1 6.40 · s2 19.12 · s3 26.80):*
> Passing a value to a function works just like assigning it: the value either moves or is copied. {s1} Here, s is passed to takes ownership. Its value moves into the parameter, some string, so s is no longer valid in main. Use it after the call, and the program won't compile. {s2} x is passed to makes copy, but an i-thirty-two is Copy, so x is copied, and you can keep using it. {s3} Now the drops. some string goes out of scope at the end of takes ownership, so that's where the String's memory is freed. At the end of main, x goes out of scope, and so does s, but s was moved, so nothing happens.

*Animation, slide S6-1 · Passing a value moves it*
- On "function" (1.28 s) the code card. **The device: each function drawn as its own house, the call a doorway between them** (*illustration*: a faint outline round each function's lines, and a door in `main`'s outline at each call).
- s1 (6.40 s): on "passed" (7.52 s) `takes_ownership(s);` lights violet; on "moves" (10.32 s) a gold token `s` walks out of `main`'s house through the door and into `takes_ownership`'s, settling in the parameter on "some" (11.76 s), where it now reads `some_string`. On "longer" (13.84 s) the `s` in `main` becomes a hollow outline; on "compile." (17.84 s) a red note beside it, *use `s` here: won't compile*.
- s2 (19.12 s): on "makes" (20.24 s) `makes_copy(x);` lights teal; on "copied," (24.52 s) a twin of `x`'s `5` walks through the door into `some_integer` while the original stays in `main`; on "using" (25.60 s) the note *`x` is copied: `i32` is `Copy`*.
- s3 (26.80 s): on "end" (30.32 s) the closing brace of `takes_ownership` lights green; on "freed." (33.60 s) that house empties, *`some_string` dropped: memory freed*. On "main," (35.12 s) `main`'s closing brace lights; on "x" (35.84 s) `x` fades; on "nothing" (39.92 s) the hollow `s` simply vanishes: *`s` was moved: nothing happens*.

**S6.2: Returning moves it out**
- Returning a value moves it too:
  ```rust
  fn main() {
      let s1 = gives_ownership();
      let s2 = String::from("hello");
      let s3 = takes_and_gives_back(s2);
  }

  fn gives_ownership() -> String {
      let some_string = String::from("yours");
      some_string
  }

  fn takes_and_gives_back(a_string: String) -> String {
      a_string
  }
  ```
- `"yours"` moves out of `gives_ownership` into `s1`; `s2` moves in as `a_string` and back out into `s3`.
- At the end of `main`, `s3` and `s1` are dropped and freed; `s2` was moved, so nothing happens to it. The pattern: assigning moves a value, and a value with heap data is dropped when its owner leaves scope, unless it was moved first.

*Voiceover (recorded, F22, 37.36 s; cues s1 10.80 · s2 19.20):*
> Returning a value moves it too. gives ownership makes a String, yours, and returns it, so ownership moves out of the function and into s-one. {s1} takes and gives back takes s-two, which moves in as a string, and then returns it, which moves it out again, into s-three. {s2} At the end of main, s-three and s-one are dropped and freed. s-two was moved, so nothing happens to it. The pattern is the same every time: assigning moves a value, and a value with heap data is dropped when its owner leaves scope, unless it was moved somewhere else first.

*Animation, slide S6-2 · Returning moves it out*
- On "Returning" (0.00 s) the code card. **The device: one box collecting forwarding labels** (*illustration*: a blue moving box for each `String`, address labels pasted on its side, each new one over the last). On "yours," (4.96 s) a box `"yours"` appears inside `gives_ownership`'s lines, labelled `some_string`; on "returns" (6.08 s) it slides out of the function; on "s-one." (9.52 s) a new label `s1` is pasted over the old one, which shows only as an edge.
- s1 (10.80 s): on "s-two," (12.64 s) a second box, `"hello"`, labelled `s2`; on "moves" (13.76 s) it slides into `takes_and_gives_back` and `a_string` is pasted over `s2`; on "returns" (15.60 s) it slides back out, and on "s-three." (17.92 s) `s3` goes on top. Its label edges now read `s2 · a_string · s3`.
- s2 (19.20 s): on "end" (19.52 s) `main`'s closing brace lights; on "s-three" (20.56 s) and "s-one" (21.44 s) the two boxes under those top labels close, and on "dropped" (22.24 s) each takes a green ✓, *dropped, freed*. On "s-two" (23.76 s) the buried `s2` label greys: *moved: nothing*.
- On "pattern" (27.36 s) a dim rule sets under the code in three parts, as named: on "assigning" (29.68 s) *assign ⇒ move*, on "dropped" (33.12 s) *out of scope ⇒ drop*, on "moved" (35.68 s) *unless moved first*.

**S6.3: Handing it back is tedious**
- A function that only needs to look at a value would have to give it back:
  ```rust
  fn main() {
      let s1 = String::from("hello");
      let (s2, len) = calculate_length(s1);
      println!("The length of '{s2}' is {len}.");
  }

  fn calculate_length(s: String) -> (String, usize) {
      let length = s.len();
      (s, length)
  }
  ```
- It works, but it is a lot of ceremony for something done all the time.
- The question this leaves: can a function use a value without owning it?

*Voiceover (recorded, F23, 28.88 s; cues s1 15.92):*
> So what if a function only needs to look at a value? Under these rules, it would have to give it back. Here, calculate length takes the String, measures it, and returns a tuple: the String itself, plus its length, so that main can carry on using it. {s1} It works. But it's a lot of ceremony for something you'd do all the time. Rust has a feature for exactly this: letting a function use a value without taking ownership of it. It's called borrowing.

*Animation, slide S6-3 · Handing it back is tedious*
- On "function" (0.80 s) the code card. **The device: a round trip just to look** (*illustration*: a small removal van). On "calculate" (7.16 s) the van loads `s1`'s box in `main` and drives to `calculate_length`; on "measures" (9.12 s) a tape measure along the box reads `5`.
- As the voice names the hand-back, its parts light red in the code: on "returns" (10.00 s) `(String, usize)`, on "String" (11.52 s) `(s, length)`; meanwhile on "tuple:" (10.56 s) the box and a gold `5` tag are loaded into the van together, and on "length," (12.96 s) it drives back to `main`, where on "main" (14.00 s) it unloads into `(s2, len)`, which lights red too.
- s1 (15.92 s): on "works." (16.08 s) a green ✓; on "ceremony" (18.00 s) the same trip repeats in a strip at the foot of the screen, two, three, four vans, one for every function that only looks, by "time." (19.92 s); a red note *returned only to give it back*.
- On "letting" (23.60 s) the strip of vans fades; on "without" (25.28 s) a green banner sets, *use a value without owning it?*; on "borrowing." (28.08 s) the word *borrowing* sets under it.

---

## S7. Outro (~0.5 min)

**S7.1: One owner**
- Every value has one owner; when the owner goes out of scope, the value is dropped and its memory freed: once, at a place you can see in the code.
- Assigning or passing a value moves it, and the old name can't be used any more. `clone` makes a real copy. Small stack-only values are `Copy`, so they are simply copied.
- One owner at a time, checked by the compiler, with nothing extra at run time.

*Voiceover (recorded, F24, 29.92 s; cues s1 12.00 · s2 24.16):*
> Here's the whole picture. Every value has one owner, and when the owner goes out of scope, the value is dropped and its memory is freed: once, and at a place you can see in the code. {s1} Assigning or passing a value moves it, and the old name can't be used any more. Call clone when you want a real copy. And small values that live on the stack are Copy, so they're simply copied. {s2} One owner at a time. The compiler checks it all, and nothing extra runs while your program does.

*Animation, slide S7-1 · One owner*
- On "picture." (0.72 s) a green card opens. Its lines set as named: on "owner," (3.20 s) *one owner*, on "dropped" (6.56 s) *dropped when it goes out of scope*, on "once," (9.04 s) *freed once, at a place you can see*; on "code." (11.04 s) a closing brace `}` glows gold at the card's edge.
- **The device: the summary as three things carried out of the old house** (callbacks). s1 (12.00 s): on "moves" (13.84 s) a violet chip *move*, with S4-4's key ring swinging from one name to another (callback): *assign or pass: the old name is done*. On "clone" (17.36 s) a gold chip *clone*, with S5-1's two packed rows (callback): *a real copy, on purpose*. On "Copy," (22.12 s) a teal chip *Copy*, with S5-2's *carried by hand* side (callback): *stack-only values are copied*.
- s2 (24.16 s): on "One" (24.16 s) the title *One Owner at a Time* sets large; on "checks" (26.44 s) a green ✓ *checked when compiling*; on "nothing" (27.44 s) S0-1's scan line appears faintly and switches off (callback): *nothing extra at run time*. Nothing moves after "does." (29.44 s).

---

## Appendix A: Facts and corrections

**Toolchain.** Every snippet on screen was compiled with rustc 1.98.1 (edition 2024) for the old deck, and every program that runs was run; compiler errors are the real ones, trimmed only of trailing `For more information…` lines (old outline, "Code checked"). Run-time facts were measured on a 64-bit Mac.

**Outputs and messages used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output or message |
|---|---|---|
| S3.1 | `String::from("hello")`, `push_str(", world!")`, `println!("{s}")` | `hello, world!` |
| S3.3 | `String::from("hello")` | length 5, capacity 5; a `String` is 24 bytes (measured) |
| S4.5 | `println!("{s1}, world!")` after `let s2 = s1;` | ``error[E0382]: borrow of moved value: `s1` ``, with the three labels and the `help: consider cloning the value…` line (below) |
| S4.6 | reassignment with a type that prints when dropped | `before reassign` / `drop hello` / `after reassign` (measured: the old value is dropped at the assignment) |
| S4.6 | `s = String::from("ahoy")` then `println!("{s}, world!")` | `ahoy, world!` |
| S5.1 | `let s2 = s1.clone();` then `println!("s1 = {s1}, s2 = {s2}")` | `s1 = hello, s2 = hello` |
| S5.2 | `let y = x;` then `println!("x = {x}, y = {y}")` | `x = 5, y = 5` |
| S5.2 | `(i32, String)` assigned, then used | E0382 on the tuple (checked) |
| S5.4 | `#[derive(Clone, Copy)]` on a type with `impl Drop` | ``error[E0184]: the trait `Copy` cannot be implemented for this type; the type has a destructor``, label `` `Copy` not allowed on types with destructors `` |

**Corrections from the old outline that bear on this video's screen:**
1. **E0382 has changed.** Today's compiler adds `help: consider cloning the value if the performance cost is acceptable` with `let s2 = s1.clone();`; the source's error omits it. S4.5 shows today's message, as the voice says ("Today's compiler also suggests…").
2. **"The invalidated reference."** The source calls `s1` a reference; it is a variable. The voice says "Rust treats s-one as no longer valid" (F14) and the screen says *no longer valid*.
3. **The figures are missing in the PDF** (broken images, alt text only). The `String` diagrams are redrawn from the alt text with capacity 5 for `"hello"`, checked against `s.capacity()`.
4. **Copy and Drop.** The source says `Copy` is refused on a type "or any of its parts" that implements `Drop`. Checked: deriving `Copy` on a type with its own `Drop` gives E0184, "the type has a destructor" (S5.4).

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the memory row, scan line and free list (S0-1, the `alloc`/`free` lines a *sketch*); the packing tape (S0-2); the cartons, hand truck and call frames (S1-1, frames *for example*); the depot, padlocks and address `0x6000…10` (S1-2, address *for example*); the corridor and processor chip (S1-3); the title deed (S2-1); the engraved strip and input caret (S3-1); the tally (S3-2); the removal-box label (S3-3, S4-2); the copy-time plot (S4-2); the key ring (S4-4, S7-1); the gutter marker (S4-6); the two destinations (S5-2, S7-1); the `a` → `b` boxes (S5-3); the fanned copies (S5-4); the houses and doorway (S6-1); the forwarding labels (S6-2); the van and tape measure (S6-3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) turned the code forms into words before recording; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `s1`, `s2`, `s3` | "s-one", "s-two", "s-three" | F12–F15, F17, F22 |
| `push_str` | "push stir" | F08 |
| `i32`, `i32s` | "i-thirty-two", "i-thirty-twos" | F18, F19, F21 |
| `u32` | "u-thirty-two" | F18 |
| `f64` | "f-sixty-four" | F18, F19 |
| RAII | "R-A-I-I" | F09 |
| C++ | "C plus plus" | F09 |
| E0382, E0184 | read as written | F15, F20 |
| `String::from` | "String from" | F08, F09 |
| `takes_ownership`, `makes_copy`, `some_string` | "takes ownership", "makes copy", "some string" | F21 |
| `gives_ownership`, `takes_and_gives_back` | "gives ownership", "takes and gives back" | F22 |
| `calculate_length` | "calculate length" | F23 |
| 64-bit, 24 bytes | "sixty-four bit", "twenty-four bytes" | F10 |

The script avoids "let s2" phrasing, which the voice merged into "let's" (old outline, build notes).

## Appendix C: Build plan

A Remotion project in `products/who-owns-this/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Use the palette above unchanged: it is the kit's `C`.
2. **Add the shared Rust kit, `src/rust.tsx`,** the same file in all ten Rust-book videos: a Rust tokeniser (keywords and `&` violet, types teal, literals gold, macros and functions blue, comments dim, lifetimes orange), `RustCard` (recurring 1: orange edge, lit lines, token marks, a gutter marker), `TermCard` (recurring 2: title chip, lines printed in turn), and `RustcMessage` (recurring 3: header, gutter, source lines, underlines with labels, `help:` lines). Write `motifs.tsx` for this video: `MemDiagram` (recurring 4: stack entries with rows, heap cells with indices, pointer arrows, the label look of S3-3), the moving-house props (cartons, depot grid, deed, key ring, houses, forwarding labels, van), and the countdown ring (the kit's `Ring`, recurring 5).
3. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F24`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'16.03s'`, the word's start as written in this outline); a helper `at('dropped,', 16.03)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F13 has one 4.0 s gap, 11.311–15.308 s; F19 has one, 18.599–22.596 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `linearProgressivePixelate` (S1-3, F05): on the corridor layer only, its gradient running from the processor chip (sharp) to the far end (coarse), 17.96–22.40 s, easing in and out over ~0.3 s;
   - `lines` (S2-2, F07): on the code card only, fine diagonal hatching, 6.56–8.80 s; afterwards plain SVG hatching holds and lifts as the slide says;
   - `duotone` (S3-3, F10): whole frame, dark tone the ground #16181d, the two light tones split by layer (stack layer to gold #ffbf5e, heap layer to blue #6aa9ff), 14.56–17.00 s; render the stack and heap on separate layers so each takes its own tone;
   - `colorCorrection` (S4-3, F13): on the heap row only, lift and gain pushed off neutral, 23.71–25.70 s (after the pause, never inside it);
   - `tint` (S4-4, F14): on `s1`'s entry and arrow only, toward a dark rose-grey, 5.80–8.40 s; afterwards plain DOM opacity and a red edge hold the dimmed state;
   - `regionBlur` (S4-5, F15): on the compiler message card only, the clear region keyed to the line being read (line 2 from 14.16 s, line 3 from 18.88 s, line 5 from 21.04 s), 11.92–22.00 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and output exactly as in Appendix A); then render to `out/one-owner-at-a-time.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:58.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (Remotion storyboard, 2026-12-11).** All 24 scenes in `video/src/scenes/s0–s7.tsx`, helpers in `video/src/motifs.tsx`; the shared kit files are unchanged. Deviations from the plan above:
- **Kit pieces.** Code cards are the shared `RustCard` with `border={C.orange}` (a `Code` wrapper in motifs.tsx); strings use the kit's soft gold `R.str`. Compiler messages use a local `RustcCard` (motifs.tsx) that colours lines with rustkit's `paintRustc` but gives each line its own cue (needed for S4-5's header-then-body and S5-4's header at "E0184:" and label at "destructor."). The memory diagram (`Entry`, `Heap`), key ring, brace and hatching are in motifs.tsx.
- **Effect parameters (each checked at the first, middle and last frame of its window):**
  - `linearProgressivePixelate` (F05): start `[0.16, 0.5]` (the chip) to end `[1, 0.5]`, start block 1, end block ramped 1 → 34 and back over 9 frames at each end of 17.96–22.40 s.
  - `lines` (F07): stripes `rgba(154,163,181,0.55)`, thickness 3, gap 11, angle 45°, offset scrolling, `maskToSourceAlpha`; alpha ramps in over 12 frames; plain SVG hatching holds from 8.80 s.
  - `duotone` (F10): two layers, stack (dark #16181d / light #ffbf5e) and heap (dark #16181d / light #6aa9ff), threshold 0.3, drawn as copies over the plain layers whose opacity ramps in over 6 frames and out over the last 16 frames of 14.56–17.00 s.
  - `colorCorrection` (F13): the effect has no lift/gain controls; "lift and gain" is carried by shadows +0.6, highlights −0.5, exposure +0.8, contrast ×2.2, saturation ×3.6, and temperature/tint oscillating within ±0.95, all scaled by an 8-frame envelope over 23.71–25.70 s.
  - `tint` (F14): colour #6b4652, amount 0 → 0.85 over 1 s within 5.80–8.40 s, on `s1`'s entry and arrow only; afterwards plain DOM (slate entry, red edge, slate arrow).
  - `regionBlur` (F15): in this version it blurs *inside* its rectangle, so two passes blur the bands above and below a clear window (radius 0 → 9 → 0, feather 8); a thin gold frame marks the window. The window starts on the header line at 11.92 s, then lines 2, 3, 5 with their labels at 14.16, 18.88, 21.04 s.
- **Layout.** S4-5: the `help:` line and `let s2 = s1.clone();` sit under the compiler message (bottom of the frame), not top right, so they stay at 28 px. S2-2: the code card ends at the closing brace, so the hatching "returns" over the brace line rather than below it. S5-4: the fanned copies point at a small block labelled *resource*.
- **Small added labels** (all words the narration says): *on the heap* (S3-1, S3-3), *a tally (illustration)* and a dashed *free here? too soon* tag beside `// do stuff with s` (S3-2), *the same closing brace* and *corrupted memory, security holes* (S4-3), *freed once* above the row (S4-4), *nothing points here* (S4-6), *a new allocation* / *both valid* (S5-1), *the line holds one name* (S2-1), *size known when compiling* as the S1-1 card's heading, *the pattern:* before S6-2's rule.

## Appendix D: Decisions

- **Title.** *One Owner at a Time*, the old deck's title, kept: the recorded voice says "One owner at a time" (F24). The old outline's alternatives (*Exactly One Owner*) are not used.
- **Recorded lines that break a rule:** none. F02's "This is about ownership" and F15's "More on clone in a moment" refer only to this video. The voice names no person and no source; "a user", the restaurant "host" and the "waiter" are roles in its own pictures. F23's last word, "borrowing", names the next idea but points nowhere outside the video, and the screen shows it only as the slide's question.
- **The C++ RAII aside stays** (old outline's open decision): it is recorded (F09), so S3-2 shows it as one dim caption.
- **The voice's pictures that are not drawn.** F03's stack of plates and F04/F05's restaurant are left to the voice: a plate dispenser was an earlier video's signature device, and a restaurant belongs to an earlier kitchen world. The screen draws the stack as cartons on a hand truck and the heap as a depot of lock-up units, and carries the restaurant only as a faint caption quoting the voice.
- **One label restored to rustc's full wording.** The old deck's S4.5 terminal shortened the first label to "which does not implement `Copy`" to fit its width; its own storyboard note, and the source's printed error, give rustc's full label, "which does not implement the `Copy` trait", which S4.5 shows. The old deck's `help:` line and `let s2 = s1.clone();` are shown as it showed them, without rustc's `++++++++` suggestion gutter.
- **On screen versus the old reveal.js deck:**
  - The old three columns (F01) keep their text; the by-hand column's three failures become a free list going wrong line by line, and the collector becomes a scan line.
  - The old five numbered circles (F02) become a strip of packing tape written on in marker.
  - The old gold plates (F03) become cartons on a hand truck; the old heap grid (F04) becomes a depot of lock-up units with padlocks; the old storing/reading table (F05) gains the receding corridor.
  - The old three rule cards (F06) become a title deed's clauses; the old green validity bar (F07) gains the hatching.
  - The old literal and String cards (F08) gain the engraved strip and the growing row; the old pill "one allocation, one free" (F09) becomes a tally that balances.
  - The old stack entry (F10) is drawn as a removal-box label; the old "moved" stamp (F14) is replaced by the key ring and the tint, since no stamp is used.
  - The old error terminal (F15) is read one place at a time; the old static drop-order terminal (F16) prints in step with a gutter marker.
  - The old Copy chips (F18) are sorted to two destinations; the old ✓/✗ rows (F19) play out with `a` → `b` boxes; the old E0184 slide (F20) gains the fanned copies.
  - The old line highlights (F21) gain the houses and doorway; the old pill chain (F22) becomes forwarding labels; the old red marks (F23) gain the van's round trip.
- **Colours.** The old deck drew types in #5fd3e0 and its ink as #ebe7e0; the Remotion kit's teal #5ec4b6 and text #f3efe6 are used instead, so every Rust-book video built on the kit matches. The other roles keep the old deck's hues.
- **Heavy effects.** All six were allotted to this video and each sits where its meaning is the slide's idea; none is used elsewhere in it, and none is shared with *Borrow, Don't Take* or *A Window, Not a Copy*.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 | 69 |
| F02 | S0.2 | 2 | — |
| F03 | S1.1 | 3 | 69–70 |
| F04 | S1.2 | 4 | 70 |
| F05 | S1.3 | 5 | 70 |
| F06 | S2.1 | 6 | 70 |
| F07 | S2.2 | 7 | 70–71 |
| F08 | S3.1 | 8 | 71–72 |
| F09 | S3.2 | 9 | 72 |
| F10 | S3.3 | 10 | 72–73 |
| F11 | S4.1 | 11 | 73 |
| F12 | S4.2 | 12 | 73 |
| F13 | S4.3 | 13 (pause) | 73 |
| F14 | S4.4 | 14 | 73–74 |
| F15 | S4.5 | 15 | 74 |
| F16 | S4.6 | 16 | 74–75 |
| F17 | S5.1 | 17 | 75 |
| F18 | S5.2 | 18 | 75–76 |
| F19 | S5.3 | 19 (pause) | 75–76 (extended) |
| F20 | S5.4 | 20 | 75 |
| F21 | S6.1 | 21 | 76 |
| F22 | S6.2 | 22 | 76–77 |
| F23 | S6.3 | 23 | 77 |
| F24 | S7.1 | 24 | — |

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the memory diagram, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a collector's scan line; a hand-kept free list going wrong three ways | — |
| S0-2 | packing tape unrolled, the stops written on in marker | — |
| S1-1 | flattened cartons on a hand truck; a bulging carton that won't sit square | — |
| S1-2 | a depot of lock-up units: five padlocked, a key tag for the address | — |
| S1-3 | a corridor of heap units growing coarser with distance from the processor | `linearProgressivePixelate` |
| S2-1 | the three rules as the clauses of a title deed, with one owner line | — |
| S2-2 | hatching over the code wherever `s` is not valid | `lines` |
| S3-1 | text engraved into the program, against a heap row that grows | — |
| S3-2 | an allocations / frees tally that balances at the closing brace | — |
| S3-3 | a removal box's three-field label; one String in two tones | `duotone` |
| S4-1 | a value copied across, the original left in place | — |
| S4-2 | the label copied, the box not (callback S3-3) | — |
| S4-3 | two frees landing on one block; its colours thrown off true (pause ring) | `colorCorrection` |
| S4-4 | the key ring handed over once; the old name tinted dark | `tint` |
| S4-5 | the error read one labelled place at a time | `regionBlur` |
| S4-6 | the drop pinned to the line where it happens, printed in step | — |
| S5-1 | a second box packed byte by byte | — |
| S5-2 | type chips sorted: carried by hand, or packed and handed over | — |
| S5-3 | `a` → `b` boxes: `a` keeps its value or is left empty (pause ring; callback S4-5) | — |
| S5-4 | three copies, each tagged `drop`, converging on one block | — |
| S6-1 | each function a house; ownership walking through the call's doorway | — |
| S6-2 | forwarding labels pasted one over another on a box | — |
| S6-3 | a van's round trip just to measure; the trip repeated for every look | — |
| S7-1 | the summary as three things carried out (callbacks S0-1, S4-4, S5-1, S5-2) | — |
