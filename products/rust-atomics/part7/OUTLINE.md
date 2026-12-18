# Two Letters Short *(working title)*
### Atomics on a real processor: the instructions they become, the caches they live in, and the reordering they forbid

*An outline for one video on Chapter 7, "Understanding the Processor", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 108–134 (printed pp. 107–133), including Figure 7-1, read from the page image. Tags like *[p. 113]* are PDF pages, for the builder only. Every listing was compiled with rustc 1.98.1, edition 2024 (`../check/check.py`, cases `c7_*`). The assembly comes from three builds of `c7_ops.in`:*
- *x86-64, Intel syntax (`c7_asm_x86`);*
- *the first version of ARM64 (`c7_asm_armv8`, `-C target-cpu=generic`);*
- *the ARM64 of the laptop the examples ran on (`c7_asm_m4`).*

*Timings and counts were measured on that laptop (an Apple M4 Pro) and are in `check/MEASURED.md`, with the script that reruns them (`check/measure.py`).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "figure" or a page number, names no people, publications or tools, and promises no sequel. What a spin lock, a memory ordering and compare-and-exchange are is recapped in a sentence where each is used. It names processor families (x86-64, ARM64), never companies or products: the laptop is only ever "this laptop" (an Apple M4 Pro, for the builder).
- **The assembly is real.**
  - Every instruction on screen is rustc 1.98.1's output for the target named on its card. Tabs are turned into single spaces.
  - Function names are as compiled. ARM64 listings carry the leading underscore macOS adds (`_add_ten`).
  - Labels are rustc's (`LBB2_1`, `.LBB17_1`), not the tidier `.L1` of hand-written examples.
  - Where today's compiler differs from what is usually shown, the video shows today's and says so (Appendix A).
- **Measurements are labelled.**
  - Timings and counts carry *measured on one ARM64 laptop, rustc 1.98.1*.
  - Nothing was run on x86-64. Every x86-64 claim comes from the compiled assembly or from the processor's ordering rules, and is labelled *x86-64: compiled, not run*.
  - Anything drawn that isn't real output is labelled *illustration*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S4.3, S5.8, S8.3), each with the 4-second countdown ring. During a countdown nothing moves but the ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. No device is used twice; the only repeats are the recurring elements below and one named callback (S9-2 to S0-1).
- **Animation sources.**
  - Twelve slides adapt a scene or an untried idea from `JS_ANIMATION_CAPABILITIES.md` (three.js, D3, Rapier, Rough.js), rebuilt from this video's own material. Each animation block names its source, and each gallery ID is used once.
  - The rest are invented here and say so.
  - three.js, D3, Matter.js, Rapier and Rough.js are **not** in the shared `node_modules` that the Rust Atomics parts link to. The storyboard stage needs this part's own `node_modules`, as Free to Be Wrong had, or the user's go-ahead to add them to the shared one.
- **The world is a chess club,** used lightly. Where the code or the assembly explains itself, it carries the slide.
  - A cache line is **a board**: 64 squares, one byte each. A `u64` fills a rank of eight squares; an `i32` fills half a rank.
  - This laptop's lines are 128 bytes, so here a line is **a folding board**: two boards hinged together, which always travel as one.
  - Each core is **a table** with its own copies of the boards it is using. Main memory is the cabinet of **master boards in the back room**.
  - A copy's coherence state is **a token** beside it: M, E, S or I.
  - No players are drawn, and no real club, player or game is named. Moves happen by themselves, or are shown as pieces sliding.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:
  - `shadowsHighlights`: the hidden copies coming out of the dark; *cache* comes from the French for "hidden" (S5.1);
  - `saturation`: a copy that has just become invalid, draining of colour (S5.4);
  - `zoomBlur`: a billion loads that finish suspiciously fast (S5.5);
  - `zigzag`: instructions finishing out of order (S6.3);
  - `shine`: the two letters that separate the wrong loop from the right one (S8.3).

---

## 0. Production frame

- **Target runtime:** about 20.5 min (16,900 characters of narration at about 14 a second, plus three pauses and short gaps). 10 sections, 39 beats. If it must split, the natural cut is after S4. "The instructions" (S0–S4, about 8 min) and "Caches, reordering and the experiment" (S5–S9, about 13 min) each stand alone, given a one-line recap of what `lock` and load-exclusive/store-exclusive mean.
- **Audience:** has used atomics and memory orderings in Rust, and knows the rules from the outside. Wonders what the processor actually does with them, and why the same code behaves differently on different machines.
- **Thesis:** to the processor, an atomic operation is a handful of ordinary instructions, sometimes exactly the same ones as plain code. What costs time is cores fighting over cache lines. What breaks programs is the processor reordering work behind each thread's back. Orderings are how you tell it when it mustn't. x86-64 forbids most reordering anyway, so it hides ordering bugs that ARM64 shows.
- **One-line answer:** the processor keeps copies and runs ahead, and the ordering you write is the only thing that tells it when not to.

**Terminology** (say each once, where it first appears): instruction; assembly; register; complex and reduced instruction sets; `lock` prefix; exchange-and-add; compare-and-exchange instruction; load-linked and store-conditional (on ARM64, load exclusive and store exclusive); cache; cache line; cache miss; first-, second- and third-level cache; cache coherence protocol; write-through; M-E-S-I (modified, exclusive, shared, invalid); false sharing; store buffer; invalidation queue; pipelining; other-multi-copy atomic; strongly and weakly ordered; store-release, load-acquire; memory fence, data memory barrier.

**Palette and roles:** the Rust series' kit.
- **Base:** ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types teal, values gold, functions blue, errors red, successful runs green.
- **Threads:** main cream #f3efe6, A orange #e08a5b, B blue #6aa9ff, others slate #9aa3b5.
- **Orderings:** the same as in the memory-ordering video. Relaxed slate #9aa3b5, release gold #ffbf5e, acquire green #5fd99a, sequentially consistent violet #b39dff.
- **Architecture tabs:**
  - *x86-64*: magenta #d16ba5.
  - *ARM64, first version*: cyan #56c2e6.
  - *ARM64, this laptop*: cyan with a small cream *this laptop* badge.
- **Coherence tokens:**
  - M coral #ff8a7a;
  - E teal #4fd1c5;
  - S sand #d8c49a;
  - I a hollow slate ring.
- **Club:** walnut and maple boards (#6b4a2f / #d9b98a), brass fittings.

**Recurring elements:**
1. the Rust code card, the terminal card and the countdown ring;
2. **assembly cards:** one per architecture, with its coloured tab. Instructions in mono, at least 28 px. When two cards are compared, the lines that differ are underlined;
3. **the board:** one cache line drawn as a chessboard, 64 squares. Byte offsets appear on the squares only when the narration counts bytes. On this laptop, two boards are hinged into one folding board;
4. **the tables and the back room:** each core a table with copies of boards; main memory the cabinet of master boards. A coherence token stands beside each copy from S5.4 on;
5. **thread lanes** (S8 only): one horizontal track per thread.

### Pause beats (4 s each)
1. **S4.3:** on the first ARM64, compare-and-exchange is load exclusive, compare, store exclusive, and the store can refuse even when nothing changed. Which Rust method is allowed to fail like that, `compare_exchange` or `compare_exchange_weak`? *(`compare_exchange_weak`. That is why it exists. The strong one adds a branch back to retry.)*
2. **S5.8:** three atomics side by side, each now padded into a struct aligned to 64 bytes. On this laptop the reader still takes 330 ms, not 270. Why? *(Lines here are 128 bytes. Spaced 64 apart, the middle atomic always shares a line with one neighbour. Aligning to 128 fixes it: 266 ms.)*
3. **S8.3:** the lock loop, wrong (all `Relaxed`) and right (`Acquire` swap, `Release` store), as this laptop runs it. How many letters differ? *(Two: `swpb` becomes `swpab`, and `strb` becomes `stlrb`.)*

---

## S0. Cold open (~0.6 min)

**S0.1: Four million, nearly** *[pp. 129–131]*
> Four threads share a counter. Each one takes a small lock, adds one, and lets go, a million times over. So the answer is four million. On this laptop, nineteen runs out of twenty came up short. Never by much: twenty-four here, two hundred and thirty-three there. On most desktop processors, this program can't go wrong at all: there, the buggy loop turns into exactly the same instructions as a correct one. To see why, we have to go below the code.

- *On screen:* the terminal card with the twenty results of `c7_lock_relaxed` in the order measured: 3999767, 3999933, 3999917, 3999869, 3999831, 3999939, 3999865, 3999897, 3999865, 3999872, 4000000, 3999842, 3999976, 3999869, 3999903, 3999897, 3999951, 3999976, 3999851, 3999931.
  - Label: *measured on one ARM64 laptop, rustc 1.98.1*.
  - A small note: *x86-64: compiled, not run*.

*Animation, slide S0-1 · The crosstable* *(invented, SVG)*
- A tournament crosstable, the grid a club pins up after an event, with twenty rows headed *run 1* to *run 20* and one column, *final count*.
- The cells fill top to bottom in the order the runs were made, each count typing in at full precision.
- As each short count lands, a small coral figure appears beside it with its shortfall: −233, −67, −83 … The one exact run, row 11, gets no mark, only a cream underline.
- On "same instructions", a second, empty column headed *x86-64* slides in beside it, hatched grey, tagged *compiled, not run*. It stays empty.

**S0.2: Title**
> So let's look at what the processor actually does.

- *On screen:* "Two Letters Short"; subtitle "atomics on a real processor: instructions, caches and reordering".

*Animation, slide S0-2 · Out of order, in order* *(invented, SVG)*
- An empty board. The title's letters arrive as tiles, one per square, along the first two ranks and part of a third.
- They arrive in a scrambled order: a T on the third square, then an S, then the first W. Each tile drops straight onto its own square.
- When the last one lands, the title reads correctly. The order of arrival never mattered to the result, which is the whole video in one image.

## S1. Reading the machine's own words (~1.6 min)

**S1.1: Two families** *[p. 108]*
> We'll look at two kinds of processor. One is x86-64, the family in most desktops, laptops and servers. The other is ARM64, in nearly every phone, and in more and more laptops, including the one these examples ran on. They handle atomics in very different ways. Seeing both gives you a picture that carries over to most other processors.

- *On screen:* two tabs:
  - **x86-64**: *most desktops, laptops and servers*;
  - **ARM64**: *phones, embedded systems, newer laptops (including this one)*.

*Animation, slide S1-1 · Two sets, one game* *(invented, three.js `LatheGeometry`)*
- Two chessboards side by side, under the two tabs. On the left, a heavy, ornate set: tall pieces with many collars, turned from a lathe profile. On the right, a slim modern set: smooth, minimal shapes from simpler profiles.
- The same three moves are played on both boards at the same moment, each labelled with the same line of notation underneath.
- The pieces that move look nothing alike: same game, different pieces. That is the same Rust becoming different instructions.

**S1.2: Asking for the assembly** *[pp. 108–110]*
> A compiler turns Rust into machine instructions for one particular processor. Assembly is those instructions written as text, one per line: a short name, then what it works on. Most of them work on registers, a handful of tiny storage slots inside the processor itself. You can ask the compiler for it directly: optimise, emit assembly, and name the target. Every piece of assembly in this video was made exactly that way.

- *On screen:* the command, trimmed: `rustc -O --emit asm --target x86_64-unknown-linux-gnu` (labelled *command trimmed*); the terms *instruction*, *register*.

*Animation, slide S1-2 · Under the lens* *(Fisheye magnifier, drei, untried)*
- A Rust code card stands in a softly lit 3D space, showing `pub fn add_ten(num: &mut i32) { *num += 10; }`.
- A round glass lens drifts in from the left and stops over `*num += 10;`. Under the lens the line bulges, and inside the bulge it is no longer Rust but three short lines of mono: the instructions.
- The lens moves on and the Rust returns, unchanged.

**S1.3: Three instructions, or one** *[pp. 110–111]*
> Here's a function that adds ten to an integer through a mutable reference. On ARM64, it's three instructions: load the value into a register, add ten, store it back. On x86-64, it's one: an add, with the memory address written right into it. That's the old split between complex and reduced instruction sets. x86 has many variants of each instruction, some working on memory directly. ARM's mostly work on registers only, with separate loads and stores. For atomics, that difference matters a lot.

- *On screen:*
  - Rust: `pub fn add_ten(num: &mut i32) { *num += 10; }`;
  - **ARM64, first version:** `ldr w8, [x0]` / `add w8, w8, #10` / `str w8, [x0]` / `ret`;
  - **x86-64:** `add dword ptr [rdi], 10` / `ret`.
  - Labels *reduced instruction set (RISC)*, *complex instruction set (CISC)*.

*Animation, slide S1-3 · Focus pull* *(T07 FocusPull, three.js)*
- Three cards stand in depth: the Rust card in front, the ARM64 card behind it, the x86-64 card at the back.
- The focus pulls from the Rust to the ARM64 card, whose three lines sharpen one by one with the words *load*, *add* and *store*.
- It then pulls to the x86-64 card, where the same three words stack onto its single line.

## S2. Load and store (~1 min)

**S2.1: Already all-or-nothing** *[pp. 111–112]*
> Start with the simplest atomic operations. A plain store of zero, through a mutable reference, is one instruction on each processor. Now a relaxed store to an atomic integer. The instructions are identical. Loads? Identical again. An ordinary load or store of this size was already all-or-nothing. On these two processors, a relaxed atomic load or store costs nothing extra at all.

- *On screen:* a two-by-two grid:
  - **store:** `*x = 0` against `x.store(0, Relaxed)`. x86-64 `mov dword ptr [rdi], 0` for both; ARM64 `str wzr, [x0]` for both.
  - **load:** `*x` against `x.load(Relaxed)`. x86-64 `mov eax, dword ptr [rdi]` for both; ARM64 `ldr w0, [x0]` for both.

*Animation, slide S2-1 · Spot the difference* *(invented, SVG)*
- A "spot the difference" puzzle: the plain listing on the left, the atomic one on the right, with a counter at the top reading *differences found: 0*.
- A searching ring hovers over each line in turn, finds nothing, and moves on.
- At the end the right-hand card slides over the left one as if on tracing paper, and every character lies exactly on its twin. The counter stays at 0.

**S2.2: Still not the same to the compiler** *[p. 112]*
> So why not just use plain references? Because the compiler sees a difference. A mutable reference promises that no other thread is looking, so the compiler may do the store any way it likes. It could, quite legally, write a thirty-two-bit number as two sixteen-bit halves. Nobody could see the gap between them. With an atomic, other threads can look, so each store has to stay whole.

- *On screen:* *`&mut i32`: no other thread can look*; *`&AtomicI32`: others can, so it stays one operation*. The split store is a diagram, tagged *illustration*; no made-up instructions.

*Animation, slide S2-2 · Two halves, one gap* *(invented, Matter.js)*
- Half a rank of four squares, a 32-bit integer, on a board. For `&mut i32`, two two-square tiles fall into it one after the other, each with a small bounce. Between the two landings, the half-filled rank is visible for a moment.
- A screen slides across the rank labelled *no other thread can look*, so the gap is never seen.
- For `&AtomicI32` the screen is gone, and a single four-square tile drops in at once and settles.

## S3. Read-modify-write on x86-64 (~1.7 min)

**S3.1: The lock prefix** *[pp. 112–114]*
> Adding is where the two part ways. The x86 add looks like a single instruction, but inside, the processor splits it into steps: load, add, store. On one core that's fine. With several cores running at once, another can get in between. So x86 has a prefix, lock, that makes the instruction atomic. Early processors did that by stopping every other core from touching memory at all. Newer ones only hold the bit of memory involved, and let everything else carry on. A relaxed fetch add of ten is exactly that: lock add.

- *On screen:* `x.fetch_add(10, Relaxed);` → x86-64 `lock add dword ptr [rdi], 10` / `ret`; *the only difference from the plain add: `lock`*.

*Animation, slide S3-1 · Freeze, then clamp* *(invented, Rapier + three.js)*
- Four tables seen at an angle, each with a board and a few pieces sliding between squares, baked as a Rapier simulation with low friction.
- On "every other core", the simulation freezes everywhere: every sliding piece stops in mid-glide while one table's piece completes its move. Then they all resume.
- On "newer ones", it runs again. This time a brass clamp swings down across one table's board only, holding its two squares still while its move completes. Pieces on the other three tables keep sliding throughout.

**S3.2: Getting the old value back** *[p. 114]*
> Lock add doesn't give back the old value. If you use what fetch add returns, the compiler picks a different instruction, exchange-and-add, which leaves the old value in a register. Swap has one too: exchange, which is always locked, prefix or not. For a single bit there are bit-test instructions: fetch or with one becomes a locked bit-test-and-set. But there's no exchange version of and, or, or xor, and nothing at all for fetch max.

- *On screen:* x86-64:
  - `x.fetch_add(10, Relaxed)` returned: `mov eax, 10` / `lock xadd dword ptr [rdi], eax`;
  - `x.swap(1, Relaxed)`: `mov eax, 1` / `xchg dword ptr [rdi], eax`;
  - `x.fetch_or(1, Relaxed) & 1 == 1`: `lock bts dword ptr [rdi], 0` / `setb al`.

*Animation, slide S3-2 · The captured piece* *(invented, SVG)*
- Captures, the chess way. A square holds a piece. For `lock add`, a new piece lands on the square and the old one is swept off the board's edge and is gone.
- For `lock xadd`, the same happens, but the captured piece is set down in a small tray beside the board labelled `eax`: the old value, kept. The same for `xchg`.
- For `lock bts`, only one square's colour flips. Its old shade is noted on a tiny tile labelled `al`.
- On "nothing at all", a row of empty trays is labelled `and`, `or`, `xor` and `max`: there are no such captures.

**S3.3: Everything else: a loop** *[pp. 114–115]*
> For those, the compiler builds a loop around x86's compare-and-exchange instruction. Here's fetch or with ten, keeping the old value. Load the current value. Compute the new one. Then compare-and-exchange: if nobody changed it, store; if somebody did, jump back and try again. Write that same loop yourself in Rust, and you get exactly the same instructions. And on x86, weak and strong compare-and-exchange are one and the same instruction: lock compare-exchange.

- *On screen:*
  - `x.fetch_or(10, Relaxed)` → `mov eax, dword ptr [rdi]` / `.LBB23_1:` / `mov ecx, eax` / `or ecx, 10` / `lock cmpxchg dword ptr [rdi], ecx` / `jne .LBB23_1` / `ret`.
  - The hand-written loop (`or_by_hand` in `c7_ops.in`) gives the same seven lines; only the label differs (`.LBB22_1`).
  - Both compare-and-exchange methods: `mov ecx, 6` / `mov eax, 5` / `lock cmpxchg dword ptr [rdi], ecx`.

*Animation, slide S3-3 · Takeback* *(invented, SVG)*
- The loop played as a move on one square. The current piece is read: *load*. A new piece is prepared beside the board: *or 10*. The move is tried: *cmpxchg*.
- On the first try, another core's piece lands on the square first, so the move is taken back and the prepared piece returns to the edge: *jne*, back to the top. The second try goes through.
- The hand-written Rust loop then slides in beside the listing, and its four steps draw arrows to the same four instructions, one to one.

## S4. ARM64: store only if nobody wrote (~2.9 min)

**S4.1: Load-linked, store-conditional** *[pp. 115–116]*
> ARM takes another route. Instead of a compare-and-exchange instruction, it has a pair: load-linked, and store-conditional. The load reads a value and starts watching that address. The store writes only if nobody else has written there since; if it refuses, you start again. Two things make that cheap to build. A core watches only one address at a time. And the store is allowed to refuse for no good reason. So a processor may watch a whole block of memory, or, if it has only one core, just notice whether it was interrupted. Rougher watching means more wasted retries, but simpler hardware.

- *On screen:* *load-linked: load, and start watching*; *store-conditional: store only if nobody wrote there since*; *it may also refuse for no reason*.

*Animation, slide S4-1 · A sketched watcher* *(Rough.js sketched 3D object, untried)*
- A board drawn in pencil, in 3D: a box's edges are projected to the screen and drawn with Rough.js, because this is a thought experiment.
- A pencilled circle marks one watched square. As the narration widens the idea, the pencil circle grows: to a rank, to the whole board, then to the outline of the entire sketched processor, a single core with one pencilled door marked *interrupt*.
- Beside it a pencilled tally of *refused stores* grows faster with each widening. It is tagged *illustration*: rougher watching, more refusals.

**S4.2: Load exclusive, store exclusive** *[pp. 116–117]*
> On ARM64 the pair is called load exclusive and store exclusive. Here's a relaxed fetch add of ten for the first version of ARM64. Load exclusive. Add ten. Store exclusive, which writes a status: zero if it worked, one if it didn't. Then: if the status isn't zero, branch back to the start. Afterwards the old value is still in its register, so no special instruction is needed to return it. The pattern works for any operation you can fit in between, even fetch max. Just keep it short, or the loop may never get through.

- *On screen:* ARM64, first version:
  - `x.fetch_add(10, Relaxed);` → `LBB2_1:` / `ldxr w8, [x0]` / `add w8, w8, #10` / `stxr w9, w8, [x0]` / `cbnz w9, LBB2_1` / `ret`;
  - `x.fetch_max(10, Relaxed)` → `mov w9, #10` / `LBB21_1:` / `ldxr w8, [x0]` / `cmp w8, #10` / `csel w10, w8, w9, gt` / `stxr w11, w10, [x0]` / `cbnz w11, LBB21_1` / `mov w0, w8` / `ret`.

*Animation, slide S4-2 · The watch window* *(invented, SVG)*
- A bracket joins `ldxr` to `stxr` down the left margin: the window during which the address is watched.
- Along a time strip beside it, small slate ticks mark another core's writes, at seeded random times. A tick that lands inside the window lights the `cbnz` back-arrow, and the window starts again. A tick outside it does nothing.
- On "fetch max", two more instructions slide in between, and the window stretches. On "never get through", the window has grown so long that every pass catches a tick. It is tagged *illustration*.

**S4.3: Why weak exists, and a pause** *[pp. 116–118]*
> Compare-and-exchange fits the same pattern. Load exclusive, compare, and if it's not the value you expected, stop watching and give up. Otherwise, store exclusive. But that store can refuse even when nothing changed. Rust has two compare-and-exchange methods. Which one is allowed to fail like that? {pause} The weak one. That's exactly why it exists: it can compile to just this. The strong one must never fail without a reason, so it adds a branch back to try again whenever the store refuses.

- *On screen:* the question, *`compare_exchange` or `compare_exchange_weak`?* Then the two listings, ARM64, first version:
  - **weak** (`compare_exchange_weak(5, 6, Relaxed, Relaxed)`): `ldxr w8, [x0]` / `cmp w8, #5` / `b.ne LBB12_2` / `mov w8, #6` / `stxr wzr, w8, [x0]` / `ret` / `LBB12_2:` / `clrex` / `ret`;
  - **strong**: `mov w8, #6` / `LBB11_1:` / `ldxr w9, [x0]` / `cmp w9, #5` / `b.ne LBB11_4` / `stxr w9, w8, [x0]` / `cbnz w9, LBB11_1` / `ret` / `LBB11_4:` / `clrex` / `ret`.
  - Their one difference, `cbnz w9, LBB11_1`, is underlined.

*Animation, slide S4-3 · The marker that falls* *(invented, Matter.js)*
- A small brass marker stands upright on the corner of the watched square: *watching*.
- The table gives a slight jolt, an unrelated bump with no piece moving, and the marker tips over. The store refuses.
- **Countdown: the marker lies on its side, still. Nothing moves.**
- On "the weak one", the weak listing gets a slate tag, *may fail for no reason*.
- On "adds a branch", the strong listing's `cbnz` line draws a curved arrow back to its top. Along that arrow the marker is set upright again, and the second try goes through.

**S4.4: Newer ARM: one instruction again** *[pp. 117, 130]*
> Later versions of ARM64 added single instructions for the common atomic operations, and this laptop has them. Fetch add becomes load-add. Fetch or becomes load-set. Fetch max has its own instruction too, which x86 doesn't. And compare-and-exchange becomes one compare-and-swap. With that, weak and strong are identical again, just as on x86.

- *On screen:* ARM64, this laptop:
  - fetch add: `mov w8, #10` / `ldadd w8, w8, [x0]`;
  - fetch or: `ldset w8, w0, [x0]`;
  - fetch max: `ldsmax w8, w0, [x0]`;
  - both compare-and-exchange methods: `mov w8, #6` / `mov w9, #5` / `cas w9, w8, [x0]`.

*Animation, slide S4-4 · The ring closes* *(invented, three.js)*
- The four instructions of the load-exclusive loop stand as four slabs in a ring, joined by the back-arrow: a loop you can walk round.
- The ring contracts. The slabs slide inward and merge into one slab engraved `ldadd`, and the arrow has nowhere left to go and fades.
- The same happens, quicker, for `ldset` and `ldsmax`. For compare-and-exchange, the weak and strong rings both close into the same single `cas` slab.

**S4.5: Don't write the loop yourself** *[pp. 117–118]*
> One thing still differs from x86. A compare-and-exchange loop written by hand in Rust doesn't become the neat loop the compiler makes for fetch or. For the first ARM64, the method is seven instructions. The hand-written loop is sixteen, with a loop inside a loop. Today's compiler still does it that way. So when there's a method for what you need, use it, rather than writing the loop yourself.

- *On screen:* ARM64, first version, side by side:
  - `_or_relaxed_old`, 7 instructions: `mov w9, #10` / `LBB23_1:` / `ldxr w8, [x0]` / `orr w10, w8, w9` / `stxr w11, w10, [x0]` / `cbnz w11, LBB23_1` / `mov w0, w8` / `ret`;
  - `_or_by_hand`, 16 instructions, labels `LBB22_1`, `LBB22_2`, `LBB22_5`, `LBB22_6`.
  - Label *rustc 1.98.1*.

*Animation, slide S4-5 · Nesting, as a flame graph* *(D3 flame graph from `partition`, untried)*
- Two flame graphs side by side, built with `d3.partition` from each listing's control structure: function, then loop, then instructions. Each instruction is one unit wide.
- `fetch_or`: a bar for the function, carrying one cell before the loop, a loop bar with its four instructions, and two cells after: seven in all.
- The hand-written loop: a function bar carrying two cells before, an outer loop bar of twelve, and two cells after. Inside the outer loop's bar sits an inner loop bar of five, outlined: *a loop inside a loop*. Sixteen cells in all.
- The bars grow upward level by level as the narration reaches each.

## S5. Caching (~5.2 min)

**S5.1: Copies, kept hidden** *[p. 119]*
> Now, memory. Reaching main memory is slow. On this laptop, a load that has to go all the way out took more than a hundred nanoseconds; one from the nearest cache took about one. So the processor keeps copies close by, in caches. It never talks to memory directly: every read and write goes through its cache. And it doesn't fetch single bytes, but whole blocks, called cache lines. On most processors that's sixty-four bytes. On this laptop, it's a hundred and twenty-eight. The name, by the way, is French for "hidden". You're not meant to see it.

- *On screen:*
  - measured: *main memory: about 112–132 ns per load; nearest cache: about 1 ns*;
  - *cache line: 64 bytes on most processors; 128 on this laptop* (`sysctl hw.cachelinesize`: 128).
  - The board's first appearance: 64 squares numbered 0–63; then the folding board, 0–127.

*Animation, slide S5-1 · Out of the shadows* *(T17 HalftoneOver3D: a Remotion effect over a 3D canvas, here `shadowsHighlights`)*
- A table in a dark 3D room, one board on it. The cabinet of master boards stands in the far back room, small with distance.
- A piece glides to the back room and returns; the path is long, and *112 ns* is written along it. The next read is from right beside the table: *1 ns*.
- On "hidden", `shadowsHighlights` lifts the shadows, and a shelf under the table appears, stacked with copies of boards. They were there all along.
- On "a hundred and twenty-eight", the board on the table unfolds a second board on a brass hinge, and the squares number to 127.

**S5.2: Levels, and more than one core** *[pp. 119–120]*
> There are usually several levels: a small, fast first level, a larger, slower second, sometimes a third. On this laptop, each fast core has its own hundred and twenty-eight kilobytes of first-level cache, and a group of cores shares sixteen megabytes at the second level. More than one core is where it gets interesting. Each keeps its own copies. If one changes its copy and tells nobody, the others go on reading old data, or make changes that clash. So caches follow rules for staying in step: a cache coherence protocol.

- *On screen:* *L1: 128 KiB per performance core; L2: 16 MiB shared* (`sysctl`). Measured, one dependent load: *32 KiB: 1.0–1.1 ns*, *256 KiB: 4.4–4.7 ns*, *4 MiB: 9.5–10.5 ns*, *64 MiB: 112–114 ns* (`c7_latency`).

*Animation, slide S5-2 · The club, drawn by hand* *(Rough.js hand-drawn map, untried)*
- A floor plan of the club drawn with Rough.js, hachured by room. Four tables each have a drawer (*L1*). The tables in one room share a cabinet (*L2*). Down a long corridor is the back room (*memory*).
- Paths from one table to each store are inked with their measured times, and their lengths are drawn on a log scale of time.
- On "tells nobody", two tables each take a copy of board 7, and one table pencils a change onto its copy. The other copy is marked with a pencilled question mark: which is right?

**S5.3: Write-through** *[p. 120]*
> The simplest protocol is write-through. Writes aren't kept in the cache at all: they go straight on to the next level, over a channel every cache listens to. When a cache hears a write to a line it holds, it updates its copy or drops it. Simple, and always consistent. But it throws away everything caching could do for writes.

- *On screen:* *write-through: every write goes through, and every cache listens*.

*Animation, slide S5-3 · Every write, everywhere* *(T02 Instances wave, three.js `InstancedMesh`)*
- The club floor from high above, as a field of 10,000 small squares: the squares of many boards on many tables, dark walnut.
- One table writes. A golden wave spreads from it across the entire field, each square lifting as the wave passes: everyone hears. Where the wave crosses a copy of the written board, that copy flashes and updates.
- A second write starts a second full wave, then a third. Every single write costs the whole room.

**S5.4: M-E-S-I** *[p. 120]*
> Most processors use something smarter, built on a protocol called M-E-S-I, after its four states. Modified: changed here, not yet written back. Exclusive: unchanged, and nobody else has it. Shared: unchanged, and others may have it too. Invalid: empty, or thrown away. On a miss, a cache asks the others first. If nobody has the line, it comes from the next level, as exclusive, so it can be changed later without telling anyone. If others have it, they share. And to write a shared line, a cache first tells all the others to drop theirs. Real processors use many variations of this.

- *On screen:* the four tokens with their meanings: *M modified: changed here, not written back*; *E exclusive: unchanged, only here*; *S shared: unchanged, maybe elsewhere*; *I invalid: empty or dropped*.

*Animation, slide S5-4 · From the table to the blueprint* *(clean 3D scene that turns into a Rough.js blueprint, untried; with `saturation`)*
- Three tables in clean 3D. Table A fetches board 7: its token reads **E**. Table B asks for it, and both tokens turn **S**.
- Table A wants to write. B's copy drains of colour under `saturation`, down to grey, and its token becomes a hollow **I** ring. A's token turns **M** as its piece moves.
- On "many variations", the camera tilts to look straight down, and the scene flattens into a Rough.js blueprint: four pencilled states with arrows labelled *read, nobody has it*, *another reads*, *write*.
- Two extra states are sketched in fainter pencil at the side, tagged *variants*.

**S5.5: Timing a billion loads** *[pp. 120–121]*
> Can we see any of this from Rust? One atomic load takes well under a nanosecond, so time a billion of them. With optimisation on, the whole loop takes forty-two nanoseconds. The compiler noticed nobody uses the values, and deleted the loop. The fix is black box, from the standard library's hint module: the compiler has to assume it could do anything. Pass it a reference to the atomic first, then pass it each loaded value. Now a billion loads take about two hundred and seventy milliseconds.

- *On screen:*
  - `c7_time_noblackbox`, with the terminal `42ns`;
  - the real assembly of its `main`: a call to `Instant::now`, then straight to `elapsed`, nothing in between (trimmed);
  - then `c7_time_alone` with its two `// New!` lines, and the terminal `273.229625ms`.
  - Label *measured: ten runs, 261–284 ms*.

*Animation, slide S5-5 · Too fast to be true* *(invented, SVG, with `zoomBlur`)*
- A counter set to count to 1,000,000,000.
- On "forty-two nanoseconds", the whole loop streaks past under `zoomBlur` and is gone in a single frame: suspiciously fast. The counter never got to show a digit.
- The `main` assembly slides up beneath it, and the empty space between `now` and `elapsed` is ringed.
- On "black box", a small black cube wraps the load in the code. The counter now runs to a billion at a believable pace, landing on *273 ms*.

**S5.6: A reader, and a writer** *[pp. 121–122]*
> Now add a background thread that uses the same atomic, while we keep timing only the main thread's loads. If the background thread only loads, nothing changes: about two hundred and seventy. Both cores keep a shared copy. If it stores instead, the same billion loads take about four hundred and forty. Every store needs the line for itself, which takes it away from the reader, again and again.

- *On screen:* the `c7_time_bg_store` listing, its background loop with `A.store(0, Relaxed); // New!`. Results, the median of ten runs each: *alone 274 ms; background loading 273 ms; background storing 441 ms*. Labelled as measured.

*Animation, slide S5-6 · Swept off* *(invented, Rapier)*
- Two tables, one copy of the same board on each. On the reader's, an orange glint flickers across its pieces as each load reads them.
- With a background reader, both copies stand undisturbed, both tokens **S**, and the glints never pause.
- With a background writer, each store sweeps the reader's copy: its pieces topple and scatter across the table, baked in Rapier. The pieces must be set back up before the glints can resume.
- This repeats in a rhythm, and the reader's time bar stretches from 274 to 441.

**S5.7: A compare that always fails** *[p. 122]*
> What if the background thread does compare-and-exchange instead, one that always fails, because the value is never ten? It never writes anything. But on most processors, compare-and-exchange claims the line for itself even when it fails, so you'd expect the same slowdown. On this laptop, there was none: two hundred and seventy-eight. A swap, which always writes, was as slow as a store. Either way, the advice stands: in a spin loop, check with a plain load before you try to swap.

- *On screen:*
  - `black_box(A.compare_exchange(10, 20, Relaxed, Relaxed).is_ok());`: *278 ms*;
  - `black_box(A.swap(0, Relaxed));`: *446 ms* (`c7_time_bg_swap`, the same program with a swap).
  - Note: *on many processors, the failing compare-and-exchange is slow too; on this laptop it wasn't*.

*Animation, slide S5-7 · Touch-move* *(invented, three.js)*
- A small brass plaque on the table reads *touch-move*: the club rule that a piece you touch, you must move.
- On "most processors", a compare-and-exchange is shown as touch-move: the board slides over to the comparing table, the token **E** goes with it, and nothing on it moves. It slides back, and the reader had to wait.
- On "this laptop", the plaque turns over to read *look, don't touch*. The comparing table now reads the board in place through a pane of glass, and the board stays put.
- For the swap, the board slides over again, and this time a piece moves.

**S5.8: False sharing, and a pause** *[pp. 122–123]*
> Caches work in lines, not variables. So take three atomics side by side. The main thread loads only the middle one; the background thread stores only to the other two. Different variables, and still about four hundred and fifty: they share a line. That's called false sharing. The fix is to space them out: wrap each in a struct aligned to sixty-four bytes. On this laptop, that gives three hundred and thirty. Better, but not two seventy. Why not? {pause} Because the lines here are a hundred and twenty-eight bytes. Sixty-four apart, the middle one still shares a line with a neighbour. Align to a hundred and twenty-eight, and it's back to two sixty-six.

- *On screen:*
  - the `c7_time_neighbours` array, then `c7_time_align64`: `#[repr(align(64))] // This struct must be 64-byte aligned.` / `struct Aligned(AtomicU64);`;
  - results, the median of ten runs each: *side by side 450 ms; aligned to 64: 330 ms (304–394); aligned to 128: 266 ms*;
  - the question, *why still 330?*

*Animation, slide S5-8 · The folding board* *(invented, three.js)*
- Unpadded: one folding board with three ranks filled, orange, cream and orange, side by side on its first half. The background table keeps pulling the whole folding board across, and the cream rank goes with it.
- Aligned to 64: each atomic now has a whole 64-square board to itself, and the three boards sit in a row. But boards are hinged in pairs, and the brass hinges fall where they must: the first board is paired with the one before it, and the second with the third. The middle board is hinged to an orange one.
- **Countdown: three boards in a row, hinges visible, nothing moving.**
- On "a neighbour", the hinge between the middle and third boards glows.
- On "a hundred and twenty-eight", each atomic gets a folding board of its own. The orange boards are pulled away, and the cream one stays put.

**S5.9: Keep together what goes together** *[p. 123]*
> So don't pack unrelated atomics tightly: a dense array of small locks can be slower than one spaced out. But it cuts both ways. A spin lock that keeps its data right next to its flag usually gets both in one line. Whoever takes the lock gets the data in the same move.

- *On screen:* a diagram, tagged *illustration*: one board, its first square the lock flag and the following squares the protected value.

*Animation, slide S5-9 · Castling* *(invented, SVG)*
- The one move in chess where two pieces move at once. A king and a rook stand on one board, labelled *lock flag* and *data*.
- When one table claims the board, castling happens: both pieces move together in a single move, and arrive together.

## S6. Reordering (~1.8 min)

**S6.1: The store buffer** *[pp. 123–124]*
> Coherent caches change how long things take, never what a program sees. But processors have other tricks that can. The first is a store buffer. A write goes into a small queue inside the core, and the core carries straight on, while the write makes its way into the cache in the background. The core checks its own queue when it reads, so its own thread never notices. For a moment, though, the other cores can't see the write.

- *On screen:* *store buffer: writes wait here; this core sees them, other cores don't yet*.

*Animation, slide S6-1 · The pocket set* *(invented, SVG)*
- Beside the table board stands a small pocket chess set: the store buffer.
- The core's moves land on the pocket set first, at once, and the core moves on. A moment later each move is copied onto the table board, which other tables can see.
- When the core looks up a square, it checks its pocket set first. Another table, looking at the table board in the gap, sees the old position.

**S6.2: The invalidation queue** *[p. 124]*
> The second is the invalidation queue. A request to drop a line doesn't have to be handled the moment it arrives. It can wait in a queue, and for a moment, the cache keeps serving a copy that's already out of date. A thread on its own never notices. Other cores' writes just seem to arrive a little late.

- *On screen:* *invalidation queue: "drop this line" can wait a moment*.

*Animation, slide S6-2 · Notes, face down* *(invented, SVG)*
- Small notes slide onto the table, face down, one on top of another. Each reads *drop board 7* underneath.
- Meanwhile the table keeps reading its copy of board 7, with its token still **S**.
- Then the top note flips over. The copy is cleared and its token turns **I**. Its last few reads are tinted slate: they were already late.

**S6.3: Pipelining** *[p. 124]*
> The third is pipelining. A core starts the next instruction before the last one has finished, often many at once. And if an instruction doesn't depend on the ones before it, it can even finish first. Adding to a register is quick; a load from memory may not be. So memory operations can complete out of order.

- *On screen:* a short instruction list (a load, then two independent adds, then a store), tagged *illustration*, with *started* and *finished* columns.

*Animation, slide S6-3 · Grooves of different lengths* *(invented, three.js, with `zigzag`)*
- Four pieces, one per instruction, stand at the top of four parallel grooves cut into a board. They are released one after another, in program order.
- The load's groove is long, because it waits for memory; the adds' grooves are short. So the adds arrive at the bottom before the load does.
- On "out of order", the *finished* column re-sorts under a brief `zigzag` that shakes it into its new order.

**S6.4: Invisible from inside** *[pp. 124–125]*
> All three share one property: a single thread can't tell. It sees its own operations in order, every time; only the timing changes. Other threads, though, can see them out of order. Processors that allow this also have special instructions to stop it: to drain the store buffer, say, or to wait for earlier instructions to finish. Which ones exist, and what they forbid, depends on the processor.

- *On screen:* *from inside: always in order*; *from outside: maybe not*.

*Animation, slide S6-4 · Two views* *(RenderTexture: a picture in the picture, drei, untried)*
- The main view is from table B, watching table A's board: A's three moves arrive in the order 2, 1, 3.
- In the corner, a framed screen shows a live render of the same 3D scene from table A's own seat: there, the same moves land 1, 2, 3.
- On "special instructions", a thin brass bar is laid across A's board edge, and in both views the moves now arrive 1, 2, 3.

## S7. Memory ordering, on real processors (~3.6 min)

**S7.1: What each ordering forbids** *[pp. 125–126]*
> This is where memory orderings meet the hardware. Relaxed allows any reordering. Sequentially consistent allows none. An acquire operation must not be reordered with anything after it, and a release must not be reordered with anything before it. Otherwise, data protected by a lock could be touched before the lock is taken, or after it's given back. On x86-64 and ARM64, that's the whole story, because both are other-multi-copy atomic: once a write is visible to any other core, it's visible to all of them. Some processors, graphics cards for instance, don't even promise that.

- *On screen:*
  - *acquire: nothing after it may move before it*; *release: nothing before it may move after it*;
  - *other-multi-copy atomic: a write reaches every other core at once*.

*Animation, slide S7-1 · Moves by post* *(D07 Globe, D3 orthographic projection)*
- A turning wireframe globe with four cities marked as correspondence-chess players: games played by sending moves.
- One city sends two moves. On a processor that isn't other-multi-copy atomic, the arcs of the two moves reach the second city in one order and the third in the other, and the two arrival lists disagree. This part is tagged *illustration*.
- On "x86-64 and ARM64", the globe turns again. Each move's arcs now land in all the other cities at the same instant, and the arrival lists match.

**S7.2: x86-64: strongly ordered** *[pp. 126–127]*
> x86-64 is strongly ordered. A load is never moved after a later memory operation, and a store is never moved before an earlier one. The one reordering it allows is a store being delayed past a later load. That already covers everything acquire and release ask for. So on x86-64, they come free: a release store, an acquire load, an acquire-release fetch add are exactly the same instructions as relaxed. Or, if you prefer: relaxed operations there cost as much as acquire and release.

- *On screen:* x86-64:
  - `x.store(0, Release)` → `mov dword ptr [rdi], 0`;
  - `x.load(Acquire)` → `mov eax, dword ptr [rdi]`;
  - `x.fetch_add(10, AcqRel)` → `lock add dword ptr [rdi], 10`.
  - Each sits beside its Relaxed twin, identical.

*Animation, slide S7-2 · The reorder grid* *(invented, SVG)*
- A two-by-two grid: *first operation* (load, store) down the side, *second operation* (load, store) across the top. Each cell asks *may these two swap?*
- For x86-64, three cells are bolted shut with brass bolts. One cell, *store then load*, has a small swinging gate.
- Acquire's requirement is laid over the grid as a green shape, and release's as a gold one. Both fall entirely on bolted cells, so they cost nothing extra.

**S7.3: The exception: sequentially consistent stores** *[pp. 127–128]*
> Sequentially consistent is different, but only for stores. A sequentially consistent store becomes an exchange: zero a register, then swap it into memory. A plain move could slip past a later load, and that would break the one order every thread must agree on. An exchange also loads, so it can't. The sequentially consistent load is still a plain move. That's enough, because every sequentially consistent store was already an exchange.

- *On screen:* x86-64:
  - `x.store(0, SeqCst)` → `xor eax, eax` / `xchg dword ptr [rdi], eax`;
  - `x.load(SeqCst)` → `mov eax, dword ptr [rdi]`;
  - `x.fetch_add(10, SeqCst)` → `lock add dword ptr [rdi], 10`.

*Animation, slide S7-3 · Pinned* *(invented, SVG)*
- A rank of the board is laid out as a timeline: a store piece, then a load piece.
- A plain `mov` store slides along the rank, past the load: the one swap the gate allows.
- Then the store becomes `xchg`, drawn as a piece with a second face, *also a load*. A violet line runs from it through the load to the end of the rank, the way a piece is pinned to its king in chess. It can no longer slide.

**S7.4: ARM64: weakly ordered** *[pp. 128–129]*
> ARM64 is weakly ordered: any memory operation may be reordered with any other. So acquire and release cost something there. A release store becomes store-release. An acquire load becomes load-acquire. In a fetch add, the exclusive load and store take their acquire and release forms. And these special instructions are never reordered with each other. So on ARM64, sequentially consistent costs nothing more than acquire and release: the same instructions. Relaxed, though, is genuinely cheaper.

- *On screen:* ARM64, first version, each next to its Relaxed form:
  - `x.store(0, Release)` → `stlr wzr, [x0]`;
  - `x.load(Acquire)` → `ldar w0, [x0]`;
  - `x.fetch_add(10, AcqRel)` → `ldaxr w8, [x0]` / `add w8, w8, #10` / `stlxr w9, w8, [x0]` / `cbnz w9, LBB0_1`.
  - Then the SeqCst forms: `stlr wzr, [x0]`; `ldar w0, [x0]`; the same four lines.

*Animation, slide S7-4 · Through the checkerboard* *(3D-to-3D transition with `RenderTransitionPass`, untried)*
- An x86-64 room in 3D: four pieces crossing a board in a strict column, each starting only after the one ahead has reached its square.
- On "weakly ordered", the scene wipes to the ARM64 room through a black-and-white checkerboard pattern, square by square.
- In the ARM64 room the same four pieces cross in whatever order suits them. Then two of them gain coloured bases, gold for *store-release* and green for *load-acquire*. Those two never overtake each other, nor do the pieces they guard.

**S7.5: Newer ARM, and this laptop's twist** *[p. 130]*
> The newer single instructions come in four flavours each: plain, acquire, release, and both. Load-add becomes load-add-acquire, load-add-release, and load-add-acquire-release; compare-and-swap, the same. And this laptop has one more twist. Its acquire load is a newer, slightly weaker instruction, which may let an earlier release store slip past it. Acquire allows that, sequentially consistent doesn't. So here, the two loads finally differ.

- *On screen:* ARM64, this laptop:
  - `ldadd`, `ldadda`, `ldaddl`, `ldaddal`;
  - `cas`, `casa`, `casl`, `casal`;
  - `swp`, `swpa`, `swpl`, `swpal`;
  - `x.load(Acquire)` → `ldapr w0, [x0]`; `x.load(SeqCst)` → `ldar w0, [x0]`.

*Animation, slide S7-5 · Suffix tiles* *(invented, SVG)*
- The base word `ldadd` sits in a row of letter tiles. Suffix tiles slide in from the right: `a` in green, `l` in gold, `al` in both. Each new word is set below the last.
- The same tiles are reused for `cas` and `swp`.
- On "one more twist", the two load words for this laptop stand side by side, `ldapr` and `ldar`. A thin gold arrow (an earlier `stlr`) slides past `ldapr` and is stopped dead by `ldar`.

**S7.6: Fences** *[pp. 131–132]*
> Last, fences. On x86-64, acquire and release fences compile to nothing at all: the processor never does the reordering they forbid. A sequentially consistent fence used to be a dedicated memory-fence instruction. Today's compiler emits a locked or, of zero, into a spot on the stack. It changes nothing, but nothing can be reordered across a locked instruction. On ARM64, an acquire fence is a data memory barrier for loads; release, acquire-release and sequentially consistent all get the full barrier.

- *On screen:*
  - x86-64: `fence(Acquire)`, `fence(Release)` and `fence(AcqRel)` → `ret` only; `fence(SeqCst)` → `lock or dword ptr [rsp - 64], 0` / `ret`, with the note *older compilers: `mfence`*;
  - ARM64: `dmb ishld` for Acquire; `dmb ish` for the other three.

*Animation, slide S7-6 · J'adoube* *(invented, SVG)*
- In chess, a player may touch a piece just to straighten it, with the words *j'adoube*: "I adjust". It doesn't count as a move.
- For the three x86-64 fences that compile to nothing, the board simply stays as it is: three empty squares labelled `ret`.
- For the sequentially consistent fence, one piece is lifted and set back down on its own square: `lock or …, 0`, a touch that changes nothing. While it is in the air, a violet line crosses the whole move list, and nothing passes it.
- The ARM64 barriers appear as lines across the move list: a dashed one for loads only (`dmb ishld`) and solid ones for the rest.

## S8. The experiment (~1.5 min)

**S8.1: A lock with the wrong orderings** *[pp. 129–131]*
> Back to the bug from the start. A spin lock guards a counter. The lock is a flag that's true while some thread holds it. Taking it should be acquire, and letting go should be release. Here, both are relaxed. In their place stand compiler fences: they stop the compiler from reordering, but tell the processor nothing. In the machine code, all that's left of them is a comment. Four threads each lock, add one with a plain load and store, and unlock, a million times. If the lock works, that's four million.

- *On screen:* the `c7_lock_relaxed` listing: `while locked.swap(true, Relaxed) {}`, `compiler_fence(Acquire);`, the load and store, `compiler_fence(Release);` and `locked.store(false, Relaxed);`. The program's own comments read *using the wrong memory ordering*. Beside it, this laptop's assembly of the loop, where each compiler fence is only a comment line, `;MEMBARRIER`.

*Animation, slide S8-1 · A fence with a gap* *(invented, SVG, on the thread lanes)*
- The thread lanes appear: four tracks, A, B and two slate, each a row of lock, add and unlock cycles.
- Over the `compiler_fence` lines, a short picket fence rises across each lane.
- A grey token labelled *compiler* walks up to the fence and stops. A teal token labelled *processor* walks straight through between the pickets, as if they weren't there.

**S8.2: Twenty runs each** *[pp. 130–131]*
> On x86-64, this can't go wrong: the wrong loop and the right one compile to the very same instructions, so it prints four million every time. On this laptop, twenty runs, and nineteen of them came up short, by between twenty-four and two hundred and thirty-three. Tiny: never more than six thousandths of a percent. With acquire and release, twenty runs, four million every time. A mistake like this can hide for years on a strongly ordered machine.

- *On screen:*
  - *x86-64: both loops compile to identical instructions (`xchg byte ptr [rdi], cl` … `mov byte ptr [rdi], 0`); compiled, not run*;
  - the terminal with the twenty `Relaxed` results; then the twenty `4000000` results of `c7_lock_acqrel`.

*Animation, slide S8-2 · Two walls* *(P02 Wall, Rapier)*
- Two brick walls side by side, labelled *Relaxed* and *Acquire / Release*. A heavy ball, *four threads, a million each*, swings into each wall.
- Against the *Relaxed* wall, a scatter of chips flies off on impact. Each chip carries one shortfall from the runs (−233, −67, −83 …): nineteen chips, one per short run.
- Against the *Acquire / Release* wall, the ball strikes and rebounds, and nothing comes off.
- The walls are tagged *illustration*; the exact counts are on the terminal.

**S8.3: Two letters, and a pause** *[measured on this laptop]*
> Here's the heart of that loop, wrong and right, as this laptop runs it. Leave aside the two comment lines. How many letters in the instructions are different? {pause} Two. Swap becomes swap-acquire, and the store becomes store-release: one letter "a", one letter "l". That's all the processor needed to be told.

- *On screen:* two ARM64 cards, this laptop, from `c7_lock_relaxed` and `c7_lock_acqrel`:
  - wrong: `swpb w9, w11, [x0]` / `cbnz w11, LBB13_1` / `add w8, w8, #1` / `;MEMBARRIER` / `ldr x11, [x1]` / `add x11, x11, #1` / `str x11, [x1]` / `;MEMBARRIER` / `strb wzr, [x0]`. The two comment lines are dimmed.
  - right: `swpab w9, w11, [x0]` / `cbnz w11, LBB13_1` / `add w8, w8, #1` / `ldr x11, [x1]` / `add x11, x11, #1` / `str x11, [x1]` / `stlrb wzr, [x0]`.
  - Then *`Acquire` → a*, *`Release` → l*.

*Animation, slide S8-3 · Two letters* *(invented, SVG, with `shine`)*
- The two cards side by side, instruction lines aligned, the wrong card's two `;MEMBARRIER` comments dimmed to slate. **Countdown: the cards are still; nothing marked.**
- On "Two", the `a` in `swpab` and the `l` in `stlrb` catch the light under `shine`, the only movement on screen.
- Up in the Rust card, `Acquire` lights green and `Release` lights gold, joined by thin lines to their letters.

## S9. Close (~0.8 min)

**S9.1: Everything on one card** *[pp. 133–134]*
> Here it is on one card. Relaxed loads and stores are plain loads and stores. Read-modify-write operations have their own instructions on x86, and on newer ARM. Anything else on x86 is a compare-and-exchange loop; on the first ARM64, everything is a load-exclusive, store-exclusive loop. x86 gives you acquire and release for free, and charges only for sequentially consistent stores and fences. ARM charges for acquire and release, and then gives you sequentially consistent for nothing.

- *On screen:* the summary table, rebuilt from this video's own compiler output, not redrawn from any other source.
  - **Rows:** load, store, swap, fetch-and-modify, compare-and-exchange, fence.
  - **Columns:** Relaxed, Acquire, Release, AcqRel, SeqCst.
  - **Three sub-rows each:** x86-64; ARM64, first version; ARM64, this laptop.
  - Every cell is an instruction name taken from `c7_asm_x86`, `c7_asm_armv8` or `c7_asm_m4`.

*Animation, slide S9-1 · The cards come home* *(invented, SVG)*
- The assembly cards from earlier in the video fly back in one at a time, each shrinking into its cell of the table as the narration reaches its row: the `mov` cards, the `lock` cards, the `ldxr` loops, the `xchg`, the fences.
- Each cell keeps its card's coloured tab as a thin left border, so the three architectures read as three stripes.

**S9.2: Where to look** *(no source page; closing)*
> Most of the time, you can forget all of this, and pick orderings by the rules, not by the machine you happen to test on. But when something is slow, or works on one machine and not another, now you know where to look.

- *On screen:* *pick orderings by the rules, not by the machine*.

*Animation, slide S9-2 · The crosstable, again* *(callback to S0-1)*
- The crosstable from the opening returns with its nineteen coral shortfalls.
- A second column fills beside it, headed *Acquire / Release*: twenty cells of 4000000, typed in order, with no marks at all.

**Storyboard notes (2026-12-17)** The storyboard (`video/`, 39 scenes, about 23:49 at the estimate) follows this outline slide for slide. Three untried devices were swapped for close stand-ins. drei's Fisheye (S1.2) became a lens shader on a plane, which magnifies the assembly under a brass ring. RenderTexture (S6.4) became a second canvas in a framed inset. RenderTransitionPass (S7.4) became two canvases revealed square by square through a CSS clip path. `zigzag` draws stripes, so in S6.3 it stripes the re-sorting *finished* column for one second instead of shaking it. The narration is the outline's own, with spoken forms such as "x eighty-six" and "arm sixty-four". See `STORYBOARD_NOTES.md`.

---

## Appendix A: Checks and corrections

**What was compiled and run** (`../check/check.py`; all 17 `c7_*` cases match, 2026-12-17):
- **The assembly:**
  - `c7_asm_x86`, `c7_asm_armv8` and `c7_asm_m4` compile the same 34 functions (`c7_ops.in`) for x86-64 (Intel syntax), the first ARM64 (`-C target-cpu=generic`) and this laptop's ARM64.
  - Every instruction quoted above is copied from their expected output.
- **Ten on-screen programs,** compiled by check.py (`// check: asm`, because their output varies) and run by `../part7/check/measure.py`:
  - `c7_time_noblackbox`, `c7_time_alone`, `c7_time_bg_load`, `c7_time_bg_store`, `c7_time_bg_cas`, `c7_time_bg_swap`, `c7_time_neighbours`, `c7_time_align64`, `c7_time_align128`;
  - `c7_lock_relaxed` and `c7_lock_acqrel`.
- **`c7_lock_relaxed_x86` and `c7_lock_acqrel_x86`:** the same two lock programs compiled for x86-64 (`include!`). Their loops are identical, instruction for instruction.
- **`c7_latency`:** dependent-load latency by array size.
- **Results:** `check/MEASURED.md`.

**Where today's compiler or this laptop differs from what the source shows** (the video follows the measured and compiled results):
1. **x86-64 `fence(SeqCst)`** is `lock or dword ptr [rsp - 64], 0`, not `mfence`. S7.6 shows today's form and mentions `mfence` as what older compilers emitted.
2. **ARM64 acquire load on this laptop** is `ldapr` (load-acquire, processor consistent, a later ARM feature), not `ldar`. `SeqCst` stays `ldar`. So on this laptop, acquire and sequentially consistent *loads* differ. The source's "on ARM64 SeqCst costs the same as acquire and release" holds for the first ARMv8, which the video shows first (S7.4), and S7.5 adds the twist.
3. **A failing `compare_exchange` in the background did not slow the reader here** (278 ms against 274 alone; ten runs each). The background loop's `cas` instruction was checked in the assembly. An ARMv8.0 build (`ldxr`/`clrex`) didn't slow it either.
   - The source says the slowdown happens "on most processor architectures", so S5.7 says exactly that, and that this laptop is an exception.
   - The advice to load before swapping still holds: a background `swap` was as slow as a store (446 ms).
4. **`align(64)` is not enough here,** because this laptop's lines are 128 bytes. The source's tip ("you might need 128-byte alignment") is borne out and becomes the S5.8 pause.
5. **The `Relaxed` lock loses far fewer increments** here than the source's earlier Apple ARM64 run (0.4%): at most 233 of 4,000,000 (0.006%), with 19 of 20 runs short. The video quotes this laptop's numbers.
6. **The timings are this laptop's** (274 / 441 ms), not the source's x86-64 figures (300 ms / 3 s).
7. **Register numbers and labels differ in places from the usual textbook listings.**
   - ARMv8 `fetch_add` with the result unused: `add w8, w8, #10` / `stxr w9, w8, [x0]`.
   - `compare_exchange_weak` with its result unused: `stxr wzr, …`. The status is discarded into the zero register.
   - `.L1` labels are rustc's `LBB…`.
   - Only real output is shown.
8. **The hand-written compare-and-exchange loop still doesn't match `fetch_or`** on ARM64 at rustc 1.98.1, which confirms the source's note for 1.66. It's 16 instructions against 7 on the first ARM64, and a `cas` loop against one `ldset` on this laptop.
9. **The targets:**
   - The source used the `*-linux-musl` targets, which aren't installed here; x86-64 used `x86_64-unknown-linux-gnu`.
   - ARM64 used this Mac's target, with `-C target-cpu=generic` standing in for "the first version of ARMv8".
   - Not checked: the default code for the Linux ARM64 targets today, which may call out to helper functions for atomics. The video never claims what those targets emit.
10. **Typos in the source,** not shown: "ldxar" and "stxlr" (should be `ldaxr`, `stlxr`), "it's be possible", "protcol", and "#[repr(align(64)]".
11. **The source's made-up assembly example** (`ldr x, 1234` …) is replaced by the real `add_ten` (S1.3), so nothing invented needs an *illustration* tag there.

**Claims kept without a local check** (labelled on screen): everything about x86-64 *behaviour*: strongly ordered, which reordering it allows, `lock` stopping the world on early processors. Only its assembly was checked. The same goes for graphics cards not being other-multi-copy atomic, and for MESI and write-through as described. No hardware protocol is observable directly; the timings in S5.6–S5.8 are consistent with it.

## Appendix B: Coverage

| PDF pages | Content | Beats |
|---|---|---|
| 108 | Two architectures | S1.1 |
| 109–110 | Assembly, registers, labels, how to get assembly | S1.2 (the made-up example and the tool survey dropped) |
| 110–111 | `add_ten`, RISC and CISC | S1.3 |
| 111–112 | Load and store; relaxed = plain | S2.1, S2.2 |
| 112–114 | `lock`, `xadd`, `xchg`, `bts`/`btr`/`btc` | S3.1, S3.2 |
| 114–115 | `cmpxchg` loop, hand-written equivalence, weak = strong on x86 | S3.3 |
| 115–116 | LL/SC, false negatives, granularity | S4.1 |
| 116–117 | `ldxr`/`stxr`, any operation, keep loops short | S4.2 |
| 117 | ARMv8.1 atomics | S4.4 |
| 117–118 | Compare-and-exchange on ARM, why weak exists | S4.3 |
| 118 | Hand-written loops don't optimise to LL/SC | S4.5 |
| 119 | Caching, cache lines | S5.1 |
| 119–120 | Levels, coherence | S5.2 |
| 120 | Write-through; MESI, MOESI, MESIF | S5.3, S5.4 (variants shown as "variants", not named) |
| 120–121 | Benchmarking, `black_box` | S5.5 |
| 121–122 | Background load / store | S5.6 |
| 122 | Failing compare-and-exchange | S5.7 |
| 122–123 | False sharing, `align(64)`, 128-byte tip | S5.8 |
| 123 | Related data together | S5.9 |
| 123–124 | Store buffers, invalidation queues, pipelining | S6.1–S6.4 |
| 125 | Orderings as forbidden reorderings; other-multi-copy atomicity | S7.1 |
| 125–127 | x86-64 strongly ordered; SeqCst store as `xchg` | S7.2, S7.3 |
| 127–129 | ARM64 weakly ordered; `stlr`, `ldar`, `ldaxr`, `stlxr` | S7.4 |
| 129 | ARMv8.1 `-a`/`-l`/`-al` variants | S7.5 |
| 129–131 | The `Relaxed` lock experiment | S0.1, S8.1–S8.3 |
| 131–132 | Fences | S7.6 |
| 132–134 | Summary; Figure 7-1 | S9.1 (rebuilt from this video's own output) |

**Dropped:**
- the architecture history (AMD64, IA-64 and so on), and the named tools and website for viewing assembly. Standalone videos name no tools;
- the made-up assembly example;
- the MOESI and MESIF names. Their existence is kept as "variations";
- the mention of speculative-execution security bugs (one clause in the source; it would need explaining);
- the source's other test devices (an Android phone and a single-board computer). The video says only "on most desktop processors" for x86-64, and shows this laptop's results.

## Appendix C: Pronunciation

| Written | Say |
|---|---|
| x86-64 | "x eighty-six sixty-four" |
| x86 | "x eighty-six" |
| ARM64 | "arm sixty-four" |
| M-E-S-I | "M, E, S, I" (letters); never "messy" |
| RISC, CISC | "risk", "sisk" (on screen only; the voice says "reduced" and "complex" instruction sets) |
| `ldxr`, `stxr` | "load exclusive", "store exclusive" (never spelled out letter by letter) |
| `stlr`, `ldar` | "store-release", "load-acquire" |
| `xadd`, `xchg`, `cmpxchg` | "exchange-and-add", "exchange", "compare-exchange" |
| `ldadd`, `ldset`, `cas` | "load-add", "load-set", "compare-and-swap" |
| `dmb ish` | "data memory barrier" |
| `mfence` | "memory-fence instruction" |
| `black_box` | "black box" |
| `SeqCst` | "sequentially consistent" |
| `AcqRel` | "acquire-release" |
| 4,000,000 | "four million" |
| 0.006% | "six thousandths of a percent" |
| 112 ns | "more than a hundred nanoseconds" |
| `#[repr(align(64))]` | "a struct aligned to sixty-four bytes" |
| "j'adoube" | on screen only; not spoken |
- No register names (`w8`, `x0`, `rdi`, `eax`) are spoken. No lone letters are spoken except "a" and "l" in S8.3, which are written in the script as *one letter "a", one letter "l"* in quotation marks. Check them at the voice pass: v4 may read a lone "a" as the article.

## Appendix D: Device ledger

S0-1 the crosstable · S0-2 letter tiles landing out of order · S1-1 two chess sets on the lathe, one game · S1-2 Fisheye lens over a Rust line · S1-3 T07 focus pull through three cards · S2-1 spot the difference, zero found · S2-2 two half-tiles behind a screen (Matter.js) · S3-1 the room frozen, then a brass clamp on one board (Rapier) · S3-2 captured pieces in a tray · S3-3 a takeback · S4-1 Rough.js sketched 3D watcher, widening · S4-2 the watch window and stray ticks · S4-3 a brass marker that falls (Matter.js) · S4-4 a ring of slabs closing into one (three.js) · S4-5 D3 flame graph of loop nesting · S5-1 T17-style `shadowsHighlights` over a 3D room · S5-2 Rough.js hand-drawn club map · S5-3 T02 wave over 10,000 squares · S5-4 clean 3D tokens to a Rough.js blueprint, `saturation` · S5-5 `zoomBlur` on a vanished loop · S5-6 pieces swept off a copy (Rapier) · S5-7 touch-move · S5-8 the folding board and its hinges · S5-9 castling · S6-1 the pocket set · S6-2 notes face down · S6-3 grooves of different lengths, `zigzag` · S6-4 RenderTexture: two views · S7-1 D07 globe of moves by post · S7-2 the reorder grid with bolts and a gate · S7-3 the pin · S7-4 RenderTransitionPass through a checkerboard · S7-5 suffix tiles · S7-6 j'adoube · S8-1 a picket fence the processor walks through · S8-2 P02 two walls · S8-3 `shine` on two letters · S9-1 the cards come home · S9-2 callback to the crosstable.

**Gallery scenes and untried ideas used** (each once):
- **T02** (instances wave): write-through, where every write reaches every cache (S5-3).
- **T07** (focus pull): one Rust line, three ARM64 instructions, one x86-64 instruction (S1-3).
- **T17-style effect over 3D, with `shadowsHighlights`:** the hidden cache (S5-1).
- **D07** (globe): other-multi-copy atomicity, as correspondence moves (S7-1).
- **P02** (wall): the `Relaxed` lock chips, the `Acquire`/`Release` one holds (S8-2).
- **Untried ideas:**
  - drei Fisheye: looking under a line of Rust (S1-2);
  - drei RenderTexture: a thread's own view against another's (S6-4);
  - RenderTransitionPass: x86-64 to ARM64 through a checkerboard (S7-4);
  - D3 flame graph: a loop inside a loop (S4-5);
  - Rough.js sketched 3D object: hypothetical, coarser watching (S4-1);
  - clean 3D to Rough.js blueprint: MESI as a state machine (S5-4);
  - Rough.js hand-drawn map: the cache hierarchy with measured times (S5-2).
- **Not used:** D12 City (it would put flat information in 3D) and D3 contours.

**Rejected because earlier outlines use them:**
- a tug of war over the shared line (several videos) → pieces swept off a copy;
- a letter slot for the store buffer (*What Runs Next*, *While You Wait*, *RTIC guide* part 5) → the pocket set;
- a desk spike for queued invalidations (several) → notes face down;
- a Gantt chart for pipelining (several) → grooves of different lengths;
- a concertina for the loop collapsing (several) → a ring closing;
- a sealed envelope for the store buffer (an adjourned game's sealed move: *All or Nothing* lists a sealed envelope among earlier devices);
- a cloche over the locked board (*A Place for Everything*, Why3 parts 6 and 17) → a brass clamp;
- chess clocks and score sheets as timers and buffers (*While You Wait*).

**A cousin elsewhere:**
- *While You Wait* part 1 uses a chess simultaneous exhibition for async Rust: a hall seen from above, one walking player, flags, a wall board, a chess clock and score sheets.
- This video's chess props are different and mean different things: boards as 64-byte lines, copies on tables, coherence tokens, a folding board for a 128-byte line, and chess rules as devices (capture, takeback, touch-move, castling, the pin, j'adoube).
- There is no hall from above, no walking figure, no flags, no wall board, no chess clocks and no score sheets.
