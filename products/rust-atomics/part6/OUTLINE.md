# Counted Out *(working title)*
### Building Arc in Rust three times: one counter, then weak pointers, then a version that makes nobody pay for what they don't use, with every memory ordering explained

*An outline for one video on Chapter 6, "Building Our Own 'Arc'", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 92–107 (printed pp. 91–106). Tags like *[p. 94]* are PDF pages, for the builder only. All three versions of the code were compiled and run as printed with rustc 1.98.1, edition 2024, with the source's tests and with stress tests of our own; every compiler message and output on screen comes from them (`../check/check.py`, cases `c6_*`, 9/9). Measurements and what each case shows are in `check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing", "figure" or a page number, names no people, no other tools and no publications, and promises no sequel. What an atomic is, what compare-and-exchange does, and what release and acquire mean are each recapped in a sentence where they're used. The undefined-behaviour interpreter the source recommends is described, not named.
- **Code and output are exact.** The three versions are shown as printed (they compile unchanged in edition 2024). Compiler messages are cropped to the lines discussed and labelled *output trimmed*. Some programs on screen are ours, not the source's, built on its code: the stress tests (S0.1, S2.5), the method call (S3.2), the cycle (S4.1), the counting allocator (S4.7), and the deliberately naive two-counter check of S5.2, which is labelled *not the real implementation*. Anything drawn that isn't real output is labelled *illustration*. Numbers that vary are labelled *measured on one ARM64 laptop*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S1.3, S4.5, S5.2), each with the 4-second countdown ring. During a countdown nothing moves but the ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. No device is used twice; the only repeats are the recurring elements below and two named callbacks (S5-9 to S5-2, S6-2 to S0-1).
- **Animation sources.** Nine slides adapt a scene or an untried idea from `JS_ANIMATION_CAPABILITIES.md`, rebuilt from this video's own material; the gallery ID or idea is named in each animation block, and each is used once. Six more use the libraries in new ways (*invented, Matter.js* and so on). The rest are SVG. three.js, D3, Matter.js, Rapier and Rough.js are **not** in the shared `node_modules` the Rust Atomics parts link to (`two-ways-to-write-a-seven/video/node_modules`): the storyboard stage needs its own `node_modules`, as Free to Be Wrong had, or the user's go-ahead to add them to the shared one. Physics is baked, randomness seeded, 3D rendered with `--gl=angle`; every number the narration states is computed or measured, never left to a simulation.
- **The world is an open field where kites are flown.** The kite in the air is the value. It stays up while anyone holds a line clipped to it, and each holder is one Arc: cloning is another flyer clipping on a line, and dropping is letting go. When the last holder lets go, the kite comes down and is packed away. The allocation is the ground stake with the brass bridle ring that every line runs through. Weak pointers are tags tied to the stake, not to the kite: they keep the stake in the ground but hold nothing up. Upgrading is walking to the stake: if the kite is still flying, you clip on a line; if it's down, you get nothing. When the last tag is untied too, the stake is pulled up. It is used lightly: where the code explains itself, the code carries the slide. No real people or places.
- **Heavy effects, each used once, for one meaning:**
  - `noiseDisplacement`: a read of memory that's already been freed (S2.4);
  - `outline`: what a weak pointer sees, the shape of the kite and nothing inside (S4.2);
  - `pixelDissolve`: the value dropped while its memory stays (S4.4);
  - `rings`: the memory itself freed, the stake pulled up (S4.7);
  - `radialWipe`: the second counter locked for a moment (S5.6).

---

## 0. Production frame

- **Target runtime:** about 15.5 min (12,800 characters of narration at about 14 a second, plus three pauses and the gaps). 7 sections, 31 beats. If it must split, the natural cut is after S3: "one counter, and why each ordering" stands alone; "weak pointers and the optimized version" then needs a one-minute recap of S2.
- **Audience:** has used `Arc` and `clone`; knows that an atomic variable can be changed by several threads at once, and has met compare-and-exchange. Has heard of release and acquire but may not be sure why a given operation needs one.
- **Thesis:** an Arc is just a pointer and a counter. The work is in deciding, operation by operation, what must happen before what: increments need nothing, the last decrement needs everything before it, and once two counters have to agree, even a tiny lock is a fair answer.
- **One-line answer:** count up relaxed, count down with release, and let only the last one acquire.

**Terminology** (say each once, where it first appears): shared ownership; reference counting; allocation; raw pointer; non-null pointer; `Send`, `Sync`; `Deref`; relaxed; release; acquire; fence; abort; overflow; stress test; undefined behaviour; data race; mutable reference; weak pointer; upgrade, downgrade; reference cycle; unsafe cell; manually drop; compare-and-exchange loop; spin, spin lock.

**Palette and roles** (the Rust series' kit): ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types and traits teal, values gold, functions blue, compiler errors red, successful runs green. **Threads:** main cream #f3efe6, thread A orange #e08a5b, thread B blue #6aa9ff, others slate #9aa3b5; the eight stress threads of S0.1 use these four and four more slates of different lightness. **Orderings, fixed for the whole video** (as in the series): relaxed slate #9aa3b5, release gold #ffbf5e, acquire green #5fd99a. **The field:** sky #1f2c3f fading to a pale horizon #4a6075, grass #2f4a2c; the kite crimson #c8414b with cream spars (no palette role, so it never reads as a thread or an ordering); lines pale linen #d8d2c4; the stake oiled wood #8a6a48 with a brass ring #c9a24a; tags manila #d9c79a on red string. The field appears only in the world slides; code cards keep the kit's ground.

**Recurring elements:**
1. the Rust code card;
2. the terminal card;
3. the compiler message card;
4. **thread lanes:** one horizontal track per thread, time running left to right;
5. **the kite field:** the kite in the air (the value); flyers' lines running down through the bridle ring on the ground stake (the allocation); tags tied to the stake (weak pointers); and on the stake's head **two dials**: *lines* (the Arc counter) and, from S4.3, *stake* (the second counter). Drawn flat in most slides, and in 3D in S0-1, S4-6, S5-2, S5-9 and S6-2, with the same proportions and colours;
6. the countdown ring.

### Pause beats (4 s each)
1. **S1.3:** an Arc is sent to another thread. What must the value inside allow, and why? *(Being shared, `Sync`: both threads can read it. Being sent, `Send`: the other thread may let go last and drop it there.)*
2. **S4.5:** weak pointers can't read the value. So why must `get_mut` refuse while one exists? *(A weak pointer can be upgraded to an Arc at any moment.)*
3. **S5.2:** Arcs and weak pointers are counted separately. `get_mut` reads the Arc counter, then the weak counter, and finds one Arc and no weak pointers. How can this looping thread still hold a pointer? *(It always holds one or the other: only a weak pointer when the first counter was read, only an Arc when the second was.)*

---

## S0. Cold open (~0.5 min)

**S0.1: Who lets go last** *[p. 92]*
> Eight threads share one value. Between them they make two million copies of a pointer to it, and throw every copy away. At the end, the value is dropped exactly once, and its memory freed exactly once, by whichever thread happens to let go last. I ran it a hundred times. Every one of the eight was last at least eight times, and none of them knew in advance.

- *On screen:* the terminal card with `c6_arc_basic`'s stress lines: `stress: 100 runs, 8 threads, 2,000,000 clones and drops per run` and `stress: every run allocated once, dropped the value once, freed once`. Then, at each thread's marker along the field's edge, how often that thread was last: 15, 8, 13, 13, 12, 15, 16, 8. *Measured on one ARM64 laptop, rustc 1.98.1.*

*Animation, slide S0-1 · Flyers across the field* *(three.js `MeshSurfaceSampler` scattering, untried in the gallery)*
- The field in 3D in a light wind, low camera: one kite high in the frame, and the stake in the middle of the grass with its brass ring. Eight markers along the field's edge, one per thread, in the thread colours.
- **One flyer for each live pointer.** Each flyer's spot is scattered over the grass by sampling the field mesh (wrapped in `withSeed`), and each holds a line up through the ring to the kite, in their thread's colour.
- As the threads start, flyers wink in and out across the grass: a copy made, a copy thrown away. Never more than seventeen stand at once, because each thread holds at most two copies at a time; a counter by the stake spins up to *2,000,000*.
- The threads finish one by one and their markers dim. The last flyer, in one thread's colour, lets go, and the kite drifts down onto the grass. Then a small tally lights at each marker: the measured counts.

**S0.2: Title**
> Something has to do the counting. Let's build it three times, each better than the last, and see why every ordering in it is there.

- *On screen:* "Counted Out"; subtitle "building Arc: shared ownership, weak pointers, and every ordering explained".

*Animation, slide S0-2 · The kite opens* *(invented, SVG)*
- A folded kite lies on the grass. A gust lifts it; its spars snap open one by one, and the title is printed across the sail as it spreads. It climbs to the top of the frame and steadies there. The subtitle is printed beneath in plain type.

## S1. One value, many owners (~2.5 min)

**S1.1: Not a box, not a reference** *[p. 92]*
> Arc gives you shared ownership. Arc new allocates memory, just like Box new. But cloning an Arc doesn't allocate again: the clone points at the same memory, and that memory is freed only when the last clone is gone. We can't build that on a box, because a box has exactly one owner. And we can't use a reference, because "until the last clone is dropped" isn't a lifetime the compiler can check. So we'll use a raw pointer, and keep track of ownership ourselves.

- *On screen:* `Arc::new(…)`, `.clone()`, and the last `drop`; three captions: *`Box`: one owner*; *`&T`: a lifetime*; *`Arc`: until the last clone is dropped*.

*Animation, slide S1-1 · Patches of the field* *(D03 Territory, D3)*
- The field seen from above. Each flyer is an owner, and their patch of grass is their Voronoi cell (`Delaunay` / `Voronoi`), recomputed for every arrangement.
- On "box", there is one flyer, and their patch covers everything, stake included. On "reference", a visitor's blanket appears inside that patch, tied to the flyer by a short cord: it must go before the flyer does.
- On "Arc", two more flyers walk on. The cells re-divide, and the stake stands exactly where three patches meet: on the corner of each, owned by none of them alone. Flyers leave and arrive; the cells redraw each time, and the stake's corner slides but always touches a patch.
- When the last flyer walks off, their cell sweeps over the whole field for a moment, and the kite comes down with it.

**S1.2: A pointer that's never null** *[pp. 92–93]*
> Inside, an Arc is a pointer to a shared block, which holds a counter and the data. The pointer type is non-null: a pointer that can never be null. That costs nothing, and it buys something. Since the all-zero value can't occur, an optional Arc can use it to mean None. On this laptop, both are eight bytes.

- *On screen:* `struct ArcData<T> { ref_count: AtomicUsize, data: T }` and `pub struct Arc<T> { ptr: NonNull<ArcData<T>> }`; terminal lines `size of Arc<u64>: 8 bytes`, `size of Option<Arc<u64>>: 8 bytes`.

*Animation, slide S1-2 · The spare pattern* *(invented, SVG)*
- Eight byte cells in a row under the `Arc` struct. Addresses flick through them in hex. One pattern, all zeros, tries to land and is stopped by a small stamp: *never*.
- On "optional Arc", a second row of eight cells slides in under `Option<Arc<u64>>`. The addresses flick through it the same way, and the all-zero pattern, unused until now, drops into place with the label *None*. One ruler under both rows reads *8 bytes*.

**S1.3: Send, Sync, and a pause** *[pp. 92–93]*
> With a raw pointer inside, the compiler assumes the worst: our Arc can't cross threads at all until we promise it can, with unsafe implementations of Send and Sync. So here's the question. An Arc is sent to another thread. What must the value inside allow, and why? {pause} Both things. It must be Sync, because two threads can now read the same value. And it must be Send, because the other thread might be the last to let go, and drop the value over there. The same goes for sharing an Arc, since a shared one can be cloned.

- *On screen:* `unsafe impl<T: Send + Sync> Send for Arc<T> {}` and the `Sync` line; the question. After the pause, the two E0277 cards from `c6_send_sync`, *output trimmed*: `` `Cell<i32>` cannot be shared between threads safely `` … ``note: required for `Arc<Cell<i32>>` to implement `Send` ``, with the `+ Sync` bound underlined; and `` `std::sync::MutexGuard<'_, i32>` cannot be sent between threads safely ``, with `Send` underlined.

*Animation, slide S1-3 · A line over the stream* *(invented, SVG)*
- Two banks of a narrow stream; the stream is the line between two thread lanes. A second line, clipped to the same kite, is handed across the water from hand to hand.
- **Countdown: the line is held out over the middle of the stream, and nothing moves.**
- On "Sync", flyers on both banks look up at the same kite, one line each. On "Send", the near bank lets go and walks off, and the far flyer is left holding the last line: the one who reels the kite in and packs it away. Each compiler card lands on its bank as its half is named.

**S1.4: Making one** *[p. 93]*
> To make one, we allocate the block with Box new, with the count at one. Box leak gives up the box's ownership, so nothing will free it behind our back, and non-null from turns what's left into our pointer. A small helper turns the pointer back into a reference to the block. Then Deref lets an Arc be used like a reference to the value. But there's no DerefMut. With shared ownership, nobody can change the value through an Arc whenever they like.

- *On screen:* the `new` listing; `fn data(&self) -> &ArcData<T> { unsafe { self.ptr.as_ref() } }`; `impl<T> Deref for Arc<T>`, and beside it *no `DerefMut`*.

*Animation, slide S1-4 · The padlock drops* *(invented, Matter.js)*
- The block starts as a kite bag, hasped shut with a padlock marked *Box*. On "Box leak", the padlock unhooks, falls, bounces twice on the grass and skids out of frame (a baked drop). The bag opens, the kite goes up, and its bridle ring drops over a single stake driven into the ground, marked *NonNull*.
- On "Deref", everyone on the field can look up at the kite. A winder beside the stake, painted *DerefMut*, stays latched throughout.

## S2. Counting up and down (~3.6 min)

**S2.1: Clone adds one** *[pp. 93–94]*
> Cloning adds one to the counter and copies the pointer. Relaxed ordering is enough for that. Nothing else has to happen before or after the increment. Whoever clones could already reach the value, through the Arc they were holding. Afterwards, there are simply two ways to reach it.

- *On screen:* the `Clone` listing, with `fetch_add(1, Relaxed)` in the relaxed colour (the `// TODO: Handle overflows.` line kept as printed).

*Animation, slide S2-1 · Clipped to a line in hand* *(invented, SVG)*
- A flyer holds a line up to the kite. A newcomer clips a new line onto that line, just above the flyer's hand, not onto the kite: the reach came from what the first flyer was already holding.
- The *lines* dial on the stake clicks from 1 to 2. Nothing else on screen moves, and no ordering line is drawn anywhere: the relaxed increment stands alone.

**S2.2: Can the counter overflow?** *[p. 94]*
> Can the counter overflow? Clone in a loop and forget every clone, and the count only goes up. So clone checks the old value, and if it's above half the largest u-size, it aborts the whole process. Why half, and not just below the top? Because an abort isn't instant: other threads can still be cloning for a moment. Half leaves far more room than there could ever be threads. On this laptop, a forgotten clone takes under two nanoseconds. Reaching half would take about five hundred years. A thirty-two-bit counter would get there in under four seconds.

- *On screen:* `if self.data().ref_count.fetch_add(1, Relaxed) > usize::MAX / 2 { std::process::abort(); }`. The terminal card from `c6_overflow_abort`, labelled *count set directly*: `count was half of usize::MAX: clone went through, value 5`, then a red badge *process aborted*. Then: *1.65 ns per forgotten clone; half of `usize::MAX` ≈ 480 years; half of a 32-bit counter ≈ 3.5 s* · *measured on one ARM64 laptop, the rest computed from it*.

*Animation, slide S2-2 · The sail under strain* *(Rapier tearing cloth, `tearStrain`; untried in the gallery)* · *illustration*
- The kite's sail is a cloth pinned to its spars, and its strain is the counter. Each forgotten clone clips one more line to the bridle, and each pulls a little harder; the sail bellies and its weave stretches, faster and faster. A spring gauge on the stake has a red mark at half the sail's breaking strain.
- On "aborts", the needle reaches the mark, and the whole frame stops dead and cuts to black for half a second: the process is gone.
- On "Why half", the scene comes back with the mark moved up to just below the breaking point. This time, when the needle reaches it, lines already on their way keep clipping on, other threads still mid-clone, and the sail tears (`tearStrain`): the count has wrapped. The mark slides back down to half, and the same late lines clip on with the sail far from tearing.

**S2.3: Drop: the last one frees** *[p. 94]*
> Dropping an Arc subtracts one. The thread that sees the count go from one to zero knows it dropped the last Arc. It owns the block now. So it turns the pointer back into a box with Box from raw, and drops that box, which drops the value and frees the memory.

- *On screen:* the `Drop` listing as printed first, with `fetch_sub(1, …)` and `// TODO: Memory ordering.`

*Animation, slide S2-3 · Brick by brick* *(Rapier voxel demolition, `setVoxel`; untried in the gallery)*
- The stake stands as a small voxel post holding the kite's ring, with a column of count bricks on its head, one brick per line.
- Each drop takes one brick out of the column (`setVoxel`), and the bricks above it settle down a step. On "from one to zero", the last brick goes, the post loses what was holding it together and comes down into rubble, the kite with it, and both are swept off the field: Box from raw, then drop.

**S2.4: Release, then one acquire** *[p. 94]*
> Which ordering does that subtraction need? Not relaxed. Every use of the value, through every former clone, must happen before the final drop. Otherwise one thread could still be reading as another frees the memory. So each decrement releases, and the last one acquires, which ties every earlier release to it. Acquire-release on every decrement would do, but only the last one needs the acquire. So: release on the subtraction, and an acquire fence only in the branch that frees.

- *On screen:* the finished `Drop`: `if self.data().ref_count.fetch_sub(1, Release) == 1 { fence(Acquire); … }`, release gold, acquire green. Three thread lanes: A reads the value, then drops its Arc; C does the same; B drops last and frees. *Illustration.*

*Animation, slide S2-4 · The read that warps* *(invented, SVG thread lanes, with `noiseDisplacement`)*
- First, everything relaxed. Thread A's read of the value sits late on its lane, and with nothing to order it, B's free lands underneath it. A's read is now drawn over freed memory, and the value in it ripples and warps under `noiseDisplacement` (its only use): whatever it reads isn't the value.
- Then the orderings are switched on. A gold release mark appears on A's and C's decrements, and a green fence on B's last one. Gold lines run from each release mark into the fence. A's read is now pinned before B's free, and the shimmer stops: the value is still and sharp.

**S2.5: Testing it** *[pp. 95–96]*
> To test it, put a value in the Arc that counts its own drops. Make two Arcs. Use one in another thread. When that thread is done, the count should still be zero, because the second Arc lives. Drop it, and the count should be one. It passes. A test like this can't prove the orderings right, though. Add a long stress test with many threads, and an interpreter that checks for undefined behaviour, data races included. Our stress test freed the memory exactly once every time.

- *On screen:* the test, cropped to `DetectDrop` and the asserts; terminal `test: passed`; then the stress lines from S0.1.

*Animation, slide S2-5 · The landing patch* *(invented, Matter.js sensor)*
- The kite flies low on two lines, one for each Arc, over a patch of grass that is a sensor (`isSensor`), with a wooden flip counter on a peg beside it.
- On "use one in another thread", one line is let go; the kite dips but stays up, and the counter beside the patch stays at *0*. On "drop it", the second line is let go, the kite falls onto the patch, and on the frame of the collision the counter's card flips once: *1*. It doesn't flip again.

## S3. Changing the value (~1.7 min)

**S3.1: Only when you're alone** *[pp. 96–97]*
> We can't hand out a mutable reference to the value unconditionally. But we can when the count is one. Then no other Arc exists. And since get mut takes a mutable reference to ours, nobody can be using this one either. One more thing: threads that dropped their clones a moment ago must be finished with the value. So it's a relaxed load, and if the count is one, an acquire fence, which pairs with their release decrements.

- *On screen:* the `get_mut` listing; terminal from `c6_arc_basic`: `get_mut with one Arc: Some, now [1, 2, 3, 4]`, `get_mut with two Arcs: None`, `get_mut after the clone is dropped: Some`.

*Animation, slide S3-1 · Frames that keep the bend* *(Rapier dented versus intact; untried in the gallery)*
- Two identical kites lie on the grass for repair, a thumb pressing each one's cross-spar. The left kite has one line clipped on: its frame is soft (a plastic soft body), and it keeps the bend where it was pressed: *Some*.
- The right kite has two lines: its frame is elastic, and it springs straight again without a mark: *None*.
- On "dropped their clones", the right kite's second line is unclipped, and the next press leaves a bend too.

**S3.2: Call it on Arc, not through it** *[pp. 96–97]*
> Notice how it's called: Arc get mut, with the Arc passed in, not with a dot. An Arc also behaves like its value, so with a dot, Rust looks for get mut on the value too. Here the value is a mutex, which has a get mut of its own. The dot finds that one, and fails. And when the mutable reference is gone, sharing the Arc again is ordered by whatever shares it: a mutex, a channel, or spawning a thread.

- *On screen:* `Arc::get_mut(&mut a)` and `a.get_mut()`; the E0596 card from `c6_method_call`: ``cannot borrow data in dereference of `Arc<std::sync::Mutex<i32>>` as mutable``, with its help line about `DerefMut`, *output trimmed*.

*Animation, slide S3-2 · Two signs* *(invented, SVG)*
- The path along the field's edge forks at two wooden signs. The one marked `Arc::get_mut(&mut a)` leads straight to the Arc's own kit box, and its lid opens.
- The one marked `a.get_mut()` leads through the Arc's gate, marked *Deref*, and on to a box marked *Mutex* with its own sign `get_mut`. The path ends at a second gate marked *DerefMut*, which isn't there to open; the compiler card lands across it.

## S4. Weak pointers (~4.7 min)

**S4.1: Cycles never let go** *[p. 97]*
> Reference counting suits trees. Each node holds Arcs to its children, so dropping a node drops every child nobody else is using. But give a child an Arc back to its parent, and the two hold each other up. Drop the last handle on the parent from outside, and nothing is freed. I tried it. With an Arc back to the parent, neither node was dropped. With a weak pointer back, both were.

- *On screen:* terminal from `c6_arc_weak`: `child holds an Arc to its parent: nodes dropped 0 of 2`, `child holds a Weak to its parent: nodes dropped 2 of 2`.

*Animation, slide S4-1 · Kites that fall* *(D3 pack circles that become Matter.js bodies and fall when a parent is removed; untried pair)*
- A tree drawn as nested circles (`pack`), each circle a kite seen from below: a large root kite holding two smaller kites inside its outline, each holding a smaller one. One line runs from the root down to a flyer.
- On "dropping a node", the flyer lets go and the root's outline is cut away; its children become Matter.js bodies and tumble onto the grass.
- The kites are set up again, and this time each child's line is tied back up to the root kite. The flyer lets go again, but the kites hold each other up: the whole cluster stays aloft where it was, turning slowly, held from the ground by nobody. On "weak pointer", the ties back up become tags (dotted), and everything falls.

**S4.2: A pointer that doesn't keep it alive** *[p. 97]*
> The fix is a weak pointer. It points at the same block, but it doesn't keep the value alive. When the last Arc goes, the value is dropped, weak pointers or not. So a weak pointer can't simply hand you the value. You upgrade it. You get back an Arc, or None if the value is gone. Give the children weak pointers to their parents, and the cycle is broken.

- *On screen:* `Weak<T>`; `fn upgrade(&self) -> Option<Arc<T>>`; *Some(Arc)* / *None*.

*Animation, slide S4-2 · Only the outline* *(invented, SVG, with `outline`)*
- A tag tied to the stake; its holder stands at the field's edge. Seen from the tag, the kite is only an outline in the sky: `outline` (its only use) traces its shape in thin crimson, with nothing inside.
- On "upgrade", the holder walks to the stake. The kite is flying; the outline fills with colour, and they clip on a line: *Some*.
- Second take: they reach the stake and the sky is empty, the kite already packed. The outline has nothing to fill and stays empty: *None*.

**S4.3: Two counters** *[pp. 97–98]*
> So the block needs two counters. One counts Arcs. When it reaches zero, the value is dropped. The other counts Arcs and weak pointers together. When that one reaches zero, the memory is freed. The value goes in an unsafe cell holding an option, so it can become None while weak pointers still hold the block. And since a weak pointer keeps the block alive, an Arc can simply contain one. It does everything a weak pointer does, and more.

- *On screen:* the two-counter `ArcData` with its doc comments; `pub struct Arc<T> { weak: Weak<T> }`, `pub struct Weak<T> { ptr: NonNull<ArcData<T>> }`; terminal `size of ArcData<u64> here: 32 bytes`.

*Animation, slide S4-3 · The block, shaken* *(D3 treemap built as Rapier blocks, then shaken; untried pair)*
- The block's layout as a treemap to scale: the Arc counter 8 bytes, the second counter 8, the data 16 (an optional 64-bit number), 32 in all. The rectangles rise from the ground into solid blocks, standing side by side.
- On "the value is dropped", the ground shakes once. The data block crumbles to rubble, but inside its own outline: its bytes are still there, holding None. The two counter blocks stand.
- On "the memory is freed", it shakes again, harder, and everything goes down.

**S4.4: Clone and drop, twice** *[pp. 98–99]*
> Cloning a weak pointer is our old clone, on the second counter. Cloning an Arc clones its weak pointer, then adds one to the Arc counter. Dropping a weak pointer is our old drop: the last one frees the block. Dropping an Arc subtracts from the Arc counter, and if it was the last, sets the value to None, which drops it. The second counter takes care of itself. After an Arc's own drop runs, its fields are dropped, and its one field is a weak pointer.

- *On screen:* the four `impl` blocks, cropped to their bodies, side by side; the line *first `Drop::drop` runs, then each field is dropped*.

*Animation, slide S4-4 · The kite comes down, the stake stays* *(invented, SVG, with `pixelDissolve`)*
- The field flat, with both dials on the stake at *1* and *2*: one flyer holding a line, and one tag tied to the stake. The flyer's line is also knotted at the stake where it passes the ring: the weak pointer inside the Arc.
- The flyer lets go. The *lines* dial turns to *0*, and the kite breaks into drifting squares under `pixelDissolve` (its only use) and is gone. The stake stays.
- A beat later the flyer's knot at the stake is untied and falls away, and the second dial turns from *2* to *1*.

**S4.5: Why get mut counts weak pointers** *[pp. 99–100]*
> Get mut changes a little. It now checks the second counter, the one that counts both. But weak pointers can't read the value, so why should they stop us? {pause} Because a weak pointer can be upgraded at any moment. Whoever holds one could have an Arc right after we decided we were alone. So get mut answers only when there's one Arc and no weak pointers at all. With one weak pointer about, it says None.

- *On screen:* `if arc.weak.data().alloc_ref_count.load(Relaxed) == 1 {`; the question. After the pause, terminal from `c6_arc_weak`: `get_mut with one Arc and no Weak: Some`, `get_mut with one Arc and one Weak: None`.

*Animation, slide S4-5 · The tag on the stake* *(invented, SVG)*
- The kite up, one flyer holding its only line. A tag is tied to the stake; its holder sits on the grass at the field's edge. A *Some* card is on its way across to the flyer.
- **Countdown: nothing moves.**
- On "upgraded", the tag's holder is at the stake in a single step and clips on a line, and the *Some* card turns over to read *None*.

**S4.6: Upgrade never starts from zero** *[pp. 100–101]*
> Upgrading adds one to the Arc counter, but only if it isn't zero. Once the value is gone, nothing may bring it back. A plain add can't check first, so this is a compare-and-exchange loop. Read the count. If it's zero, return None. Otherwise, try to swap in one more. If another thread changed it in between, try again with whatever it found. Relaxed is fine, as with clone. And downgrading is just cloning the weak pointer an Arc already holds.

- *On screen:* the `upgrade` listing; `pub fn downgrade(arc: &Self) -> Weak<T> { arc.weak.clone() }`.

*Animation, slide S4-6 · A clip at the ring* *(invented, three.js)*
- Close on the stake's brass ring in 3D, one line running through it, taut, up to the kite. A hand holds a clip at the ring: the loop has read *1*, and the code card lights `let mut n = …load(Relaxed);`.
- Across the field, the last flyer lets go. The line goes slack, the kite starts down, and the count is *0*. The hand's exchange fails (its line lights red), it reads again, finds *0*, and the hand withdraws: `return None`.
- Second take: the line is still taut when the clip closes on the ring. The exchange succeeds, a second line runs up to the kite, and the dial reads *2*.

**S4.7: Testing it** *[p. 101]*
> The test now makes two weak pointers. One is upgraded in another thread. The other is upgraded afterwards, and still works. Then the Arc is dropped: the value goes, and upgrading returns None. A counting allocator shows the rest of the story. The memory stays until the last weak pointer is dropped, and only then is it freed.

- *On screen:* terminal from `c6_arc_weak`: `test: passed`; then `one Arc, one Weak: value dropped: 0, allocation freed: 0`, `after the last Arc is dropped: value dropped: 1, allocation freed: 0`, `upgrade now: None`, `after the last Weak is dropped: value dropped: 1, allocation freed: 1`, each line appearing as it's described.

*Animation, slide S4-7 · The stake pulled up* *(invented, SVG, with `rings`)*
- The kite is already down and packed; the stake still stands, with one tag tied to it. Its holder unties it and walks off.
- On "only then", the stake is pulled up, and `rings` (its only use) spreads slow concentric ripples over the grass where it stood. They settle into flat, unbroken grass.

## S5. Paying only for what you use (~4.6 min)

**S5.1: Two counters, twice the work?** *[pp. 101–102]*
> That version works. But every clone and every drop now touches two counters, even in a program that never makes a weak pointer. Does it matter? In one thread on this laptop, hardly: about three and a half nanoseconds a clone and drop, either way. But give four threads one Arc to share, and the counters are fought over. Then it shows: about seventeen nanoseconds with one counter, and about twenty-nine with two.

- *On screen:* a small table, *nanoseconds per clone and drop, measured on one ARM64 laptop*: one thread 3.3 (one counter) and 3.5 (two counters); four threads sharing one Arc 16–19 and 28–31.

*Animation, slide S5-1 · Queueing at the ring* *(invented, D3)*
- Each clone and drop is a trip to the stake to clip a line on or off; each counter is a ring on the stake. One flyer alone walks up, clips on, and is back, and one ring or two makes no visible difference.
- Four flyers share one Arc. With one counter, they queue at one ring. With two counters, each flyer must queue at both rings in turn, and the queues lengthen. The walking and the queue lengths are scaled from the measured times (D3 scales); the two times build up at the side as bars.

**S5.2: Count them apart? A pause** *[p. 102]*
> Why not count Arcs and weak pointers separately? Because then get mut must check two counters, and it can't read both at the same moment. Here's a thread that loops: downgrade, drop the Arc, upgrade, drop the weak pointer, and round again. Get mut reads the Arc counter, then the weak counter, and finds one Arc and no weak pointers. How can this thread still hold a pointer? {pause} It always holds one or the other. When the first counter was read, it had only a weak pointer. By the time the second was read, it had only an Arc. I wrote that naive check and raced it against this loop. In nineteen runs out of twenty, it was fooled.

- *On screen:* the `annoying` function exactly as printed, with its two `println!` lines marked *no Arc* and *no Weak*; the question. After the pause: *a naive check, not the real implementation · fooled at least once in 19 of 20 runs (Arc counter read first) and 18 of 20 (the other order), 2,000,000 tries each · measured on one ARM64 laptop*.

*Animation, slide S5-2 · Two sweeps of the lamp* *(invented, three.js spot lights)*
- The field at dusk in 3D, the kite still up. A steward's lamp is a spot light. The looping flyer moves between the line holders (holding an Arc) and the stake (holding only a tag).
- The beam sweeps the line holders to count the Arcs. The looping flyer is at the stake, in the dark: one Arc.
- **Countdown: the beam is frozen on the line holders, and the flyer is frozen at the stake.**
- On "by the time", the beam swings to the stake, and the flyer has just slipped back among the line holders, outside the cone. No tags. Both counts are low, and the flyer was never lit.

**S5.3: All the Arcs as one weak pointer** *[p. 102]*
> The way out is subtler. Count all the Arcs together as a single weak pointer. The second counter then means: the weak pointers, plus one if there are any Arcs at all. It still can't reach zero while an Arc exists, but cloning an Arc no longer touches it. Only the very last Arc's drop does. And the value can be held in a manually drop instead of an option. Whether it's still there, the Arc counter already tells us. That makes the block eight bytes smaller here.

- *On screen:* the new `ArcData`: `/// Number of `Weak`s, plus one if there are any `Arc`s.` and `data: UnsafeCell<ManuallyDrop<T>>`; terminal `size of ArcData<u64> here: 32 bytes` (from before) beside `24 bytes`.

*Animation, slide S5-3 · Many strings, one loop* *(T14 Untangle, three.js)*
- Five flyers each hold two strings: a line up to the kite, counted by the *lines* dial, and a tag string down to the stake, counted by the second dial. Their ten strings cross near the stake into a knot.
- On "a single weak pointer", the knot opens (the tube is rebuilt each frame between the knot's curve and the loop's), and the five tag strings become one loop that circles all the flyers, with a single tag tied from the loop to the stake.
- A sixth flyer clips on and joins the loop; only the *lines* dial moves.

**S5.4: Arc and Weak, side by side** *[pp. 102–104]*
> So an Arc can't just contain a weak pointer any more. Both hold the same non-null pointer, side by side, and each gets its own little helper to reach the block. Weak pointers clone and drop exactly as before. Cloning an Arc now touches only the Arc counter: one atomic operation, as in our very first version. And reading the value is simpler too. There's no option to unwrap, just the value itself.

- *On screen:* `pub struct Arc<T> { ptr: NonNull<ArcData<T>> }` beside `pub struct Weak<T> { ptr: NonNull<ArcData<T>> }`; the new `Clone for Arc` (one `fetch_add`) and `Deref` (`unsafe { &*self.data().data.get() }`).

*Animation, slide S5-4 · The listing cut in two* *(a Rapier cloth carrying a code listing, cut between two parts; untried pair)*
- The previous version's two structs hang as one cloth printed with the code, `pub struct Arc<T> { weak: Weak<T> }` above `pub struct Weak<T> { ptr: NonNull<ArcData<T>> }`, pinned along its top edge.
- On "can't just contain", a blade cuts the cloth along the line between the two structs (`cutSoftBody`). The lower piece drops and hangs from new pins beside the upper one; the upper piece's `weak: Weak<T>` is stitched over with `ptr: NonNull<ArcData<T>>`. Two cloths now hang side by side.
- On "one atomic operation", the `Clone` code is printed along the left cloth's lower edge, and only its one `fetch_add` line is lit.

**S5.5: A weak pointer from nowhere** *[p. 104]*
> Dropping an Arc touches only the Arc counter too, unless it's the last one. The last one drops the value by hand. Then it makes a weak pointer on the spot, out of the same pointer, and drops it straight away. That's the weak pointer that stood for all the Arcs. If real weak pointers remain, the block stays. If not, that drop frees it. And upgrading no longer clones a weak pointer: if there's an Arc at all, the second counter already counts it.

- *On screen:* the new `Drop for Arc`, with `ManuallyDrop::drop(&mut *self.data().data.get());` and `drop(Weak { ptr: self.ptr });`; the `upgrade` loop's last line, `return Some(Arc { ptr: self.ptr });`.

*Animation, slide S5-5 · The loop becomes a tag* *(invented, SVG)*
- The field flat, with its two dials at *1* and *2*: one flyer holding a line, the loop of string from S5-3 round the flyers and tied to the stake, and one real tag tied to the stake.
- The last flyer lets go. The *lines* dial goes to *0*, and the kite comes down (a plain fade, no effect). Then the loop of string draws itself in, tighter and tighter, until it's a single tag in the flyer's hand, which they untie from the stake: the second dial goes from *2* to *1*. The real tag is still tied, and the stake stays.
- A replay without the real tag: the loop becomes a tag, it's untied, the dial reaches *0*, and the stake is pulled up at once.

**S5.6: Where it gets tricky** *[p. 105]*
> The last two methods are the tricky ones. A second counter of one can now stand for many Arcs, so get mut must check that both counters are one, and it can't read both at once. Read the Arc counter first, and it could miss an upgrade before it reads the other. Read the second counter first, and it could miss a downgrade. The way out is a tiny lock. Get mut swaps the second counter from one to the largest u-size, which means locked. Downgrade waits while it sees that. Get mut reads the Arc counter, then unlocks.

- *On screen:* *Arc counter first: misses an upgrade* / *second counter first: misses a downgrade*; then `compare_exchange(1, usize::MAX, Acquire, Relaxed)` and *`usize::MAX` = locked*.

*Animation, slide S5-6 · The dial locks* *(invented, SVG, with `radialWipe`)*
- The second counter's dial on the stake reads *1*. On "locked", a dark cover sweeps round the dial's face, clockwise, with `radialWipe` (its only use), hiding the number and showing *locked*.
- While it's covered, a flyer with a tag reaches for the stake and stops, hand in the air. The *lines* dial glows once: it's being read.
- The cover sweeps back the other way, and *1* is there again.

**S5.7: Every ordering has a partner** *[pp. 105–106]*
> Each ordering in get mut has a partner. Locking is an acquire, matching the release when a weak pointer is dropped. Without it, the load that follows could miss an Arc just upgraded from a weak pointer that's since been dropped. Unlocking is a release, matching downgrade's acquire. Without it, the load before it could see the effect of a drop that really comes after a later downgrade. And the acquire fence at the end matches the release decrements in Arc's drop, as before: every former clone is finished with the value.

- *On screen:* the optimized `get_mut` listing, comments included, orderings in their colours; on the right, three small cards: `Weak::drop` (`fetch_sub(1, Release)`), `downgrade` (`compare_exchange_weak(n, n + 1, Acquire, Relaxed)`), `Arc::drop` (`fetch_sub(1, Release)`).

*Animation, slide S5-7 · Arcs between partners* *(invented, D3 links)*
- The `get_mut` card on the left, the three partner cards on the right. As the narration names each pair, a curved link (`linkHorizontal`) draws from the ordering word in `get_mut` to its partner's, in the ordering's colour: acquire green to the release in `Weak::drop`, release gold to the acquire in `downgrade`, the fence's green to the release in `Arc::drop`.
- The relaxed load in the middle of `get_mut` is the only ordering left without a link, and it's dimmed slightly: it doesn't need one.

**S5.8: Downgrade waits its turn** *[p. 106]*
> Downgrade is a compare-and-exchange loop on the second counter. If it sees the locked value, it spins: it tells the processor it's waiting, reads again, and tries once the lock has gone. Its acquire pairs with get mut's release. And a successful downgrade locks get mut out, in effect, until that weak pointer is dropped again. It's a spin lock made of one special value, held for one load.

- *On screen:* the `downgrade` listing, with `if n == usize::MAX { std::hint::spin_loop(); … continue; }` highlighted, and `assert!(n < usize::MAX - 1);` shown as printed.

*Animation, slide S5-8 · A circle trodden in the grass* *(invented, SVG)*
- A flyer with a tag waits beside the covered dial. Each spin is a step, and the trodden grass forms a small tight circle that darkens as it's walked again and again.
- The cover lifts. The flyer steps out of the circle, ties the tag to the stake, and the dial clicks up by one.

**S5.9: Nearly the standard library's** *[pp. 106–107]*
> And that's it. The same tests pass. Raced against that looping thread, this get mut never once said yes while the loop held a pointer: zero times in two million tries, in each of ten runs. With four threads sharing one Arc, it's back to the cost of one counter. This version is nearly the same as the Arc in Rust's standard library. And if getting its orderings right felt hard, it is: most concurrent data structures are simpler than this one.

- *On screen:* terminal from `c6_arc_opt`: `test: passed`, `get_mut while another thread keeps downgrading and upgrading: Some 0 times`; the S5.1 table with two rows added: optimized 16–19, standard library 14–19 (four threads, ns per clone and drop, *measured on one ARM64 laptop*).

*Animation, slide S5-9 · The lamp again* *(callback to S5-2)*
- The same field at dusk in 3D, the same looping flyer. This time the steward first ropes off the stake (the lock), and only then sweeps the line holders. Wherever the flyer is caught (holding a line, or at the rope with a tag in hand, pacing because the stake is closed), the beam finds them in the light, and the answer is *None*. Three sweeps, three catches; then the rope comes down and the flyer ties the tag.

## S6. Close (~0.8 min)

**S6.1: What it took** *[p. 107]*
> So: an Arc is a pointer and a counter. Count up with relaxed. Count down with release, and let only the last one acquire. Abort long before the count could wrap. A weak pointer keeps the memory, not the value. Count all the Arcs as one weak pointer, and nobody pays for weak pointers they don't use. And when two counters must agree, a lock held for a single load can be enough.

- *On screen:* the six lines, one at a time.

*Animation, slide S6-1 · Windsocks* *(invented, SVG)*
- Six windsocks stand limp along the field's edge, each with one line of the summary printed along its side. As each line is spoken, its windsock fills with wind and lifts. When the sixth fills, all six stream the same way.

**S6.2: Counted out** *[p. 92]*
> Eight threads, two million copies, and the value goes exactly once.

- *On screen:* nothing but the field, then the end card.

*Animation, slide S6-2 · The last flyer* *(callback to S0-1)*
- The 3D field from the opening, the windsocks now streaming along its edge. Flyers wink in and out across the grass as pointers come and go, fewer and fewer, until one is left, in one thread's colour. They let go; the kite drifts down and is packed away, the stake is pulled up, and the field is empty. Fade to the end card.

---

## Appendix A: Checks and corrections

1. **`../check/check.py`:** all nine `c6_*` cases match (2026-12-17). The three versions are the source's code, assembled exactly as printed: `c6_arc_basic`, `c6_arc_weak`, `c6_arc_opt`. Each runs the source's test (called from `main` instead of `#[test]`), and a stress test of our own with a counting allocator.
2. **Edition 2024 changes nothing here.** Every listing compiles as printed with no warnings, and every test passes. The overflow check in `clone` is shown in its final form from S2.2 on; S2.1 shows the first form with `// TODO: Handle overflows.`, and S2.3 the `Drop` with `…` for its ordering, both as printed.
3. **Why the orderings are right** (reasoned, then confirmed only as far as tests can):
   - The relaxed increment: the cloning thread already has access through its own Arc, which was handed to it by something that synchronized (a spawn, a channel, a mutex). The increment publishes nothing new.
   - The release decrement with an acquire fence on the last: all decrements are read-modify-writes on one atomic, so each earlier release decrement heads a release sequence that the final `fetch_sub` reads from; the acquire fence after it synchronizes with every one of them. So every access through a former clone happens before the free. The same argument covers `get_mut`'s fence.
   - The optimized `get_mut` and `downgrade`: the pairs are as the source's comments say (S5.7). The race test (`c6_arc_opt`: 0 wrong answers in 10 runs of 2,000,000) is evidence, not proof: ARM64 with these orderings may simply never show a missing one.
4. **A gap in the overflow argument (found here; not narrated).** `clone` aborts when the old count is above half of `usize::MAX`, and the note on p. 94 explains why half: other threads may clone between the increment and the abort. But `Weak::upgrade` only asserts `n < usize::MAX` (and the p. 100 tip presents that as the safe check), and the optimized `downgrade` asserts `n < usize::MAX - 1`. So upgrades can carry the Arc counter past half without aborting, right up to `usize::MAX`, and then the next `clone`'s `fetch_add` wraps it to zero before `abort` runs; for that moment another thread can see zero. `c6_upgrade_limit` shows the steps by setting the count directly: upgrade at half plus one gives `Some`, at the top minus one gives `Some`, the count is `usize::MAX`, one more upgrade panics, and the next clone wraps and aborts. Reaching that state for real needs about 2⁶³ forgotten upgrades, about five centuries at this laptop's rate, so on 64-bit targets it's theoretical; with a 32-bit `usize` it would be seconds. The fix is to give `upgrade` and `downgrade` the same limit as `clone`. **Decision for the video:** the code on screen stays as printed, because it's what was compiled and tested, and the narration doesn't repeat the tip's claim. S4.6 doesn't mention the assert at all.
5. **Sizes** (S1.2, S4.3, S5.3) are real: `Arc<u64>` and `Option<Arc<u64>>` 8 bytes each; the two-counter `ArcData<u64>` 32 bytes (the `Option<u64>` takes 16); the optimized one 24.
6. **The cycle** (S4.1) is our own small program built on the two-counter version (the source describes trees and cycles but has no code for them): a parent holding its child in a `Mutex<Vec<Arc<Node>>>`, and the child holding the parent either as an `Arc` or as a `Weak`.
7. **The method-call example** (S3.2) is ours: an `Arc<Mutex<i32>>` makes the source's point about ambiguity concrete, and the E0596 message is real.
8. **The naive two-counter check** (S5.2) is ours and labelled so on screen. It counts Arcs and weak pointers separately, reads one counter then the other, frees nothing and writes nothing; it only counts wrong answers. The looping thread is the source's `annoying` function without its prints (the prints would slow it to a crawl).
9. **"Two atomic operations each" costs** what S5.1 says, and no more: in one thread the difference here is within noise (3.3 against 3.5 ns), because both counters share a cache line and this processor has single-instruction atomic adds. The doubling appears only when threads share an Arc. The source makes no timing claim; the narration's "does it matter?" is answered by the measurement.
10. **The overflow numbers** (S2.2): the rate is measured (1.64–1.69 ns per forgotten clone); "about five hundred years" (480–495 computed) and "under four seconds" for a 32-bit counter (3.5 s computed) follow from it. The abort itself is real (`c6_overflow_abort`, exit by signal 6), with the count set directly rather than reached.
11. **"Nearly identical to the standard library"** is the source's claim; the library's source wasn't on this machine. Only its speed was compared (S5.9).
12. **Not run:** the undefined-behaviour interpreter (it needs a nightly toolchain, and nothing was downloaded).
13. **The world was changed** from a campfire to a kite field (2026-12-17): a hut fire that the last person out must put out is the world of *The Last One Out*, the Rust book's `Rc` video, and too close. The kite field's rules are new; Appendix D lists the kite devices avoided.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 92 | what `Arc` is; why not `Box` or a reference; `NonNull`; `Option<Arc>` size | S1.1, S1.2 |
| 92–93 | `Send` and `Sync` for `Arc<T>` | S1.3 |
| 93 | `new`, `Box::leak`, the `data` helper, `Deref`, no `DerefMut` | S1.4 |
| 93–94 | `clone` with a relaxed increment | S2.1 |
| 94 | overflow, abort above half, why half | S2.2 |
| 94 | `drop`, `Box::from_raw`; release decrement and acquire fence | S2.3, S2.4 |
| 95–96 | testing; stress tests; the interpreter (unnamed) | S0.1, S2.5 |
| 96–97 | `get_mut`; `Arc::get_mut(&mut a)` form; ordering after the borrow ends | S3.1, S3.2 |
| 97 | trees, cycles, `Weak`, `upgrade` | S4.1, S4.2 |
| 97–98 | two counters, `UnsafeCell<Option<T>>`, `Arc` containing `Weak` | S4.3 |
| 98–99 | `Weak` clone and drop, `Arc` clone and drop; drop order | S4.4 |
| 99–100 | `get_mut` with weak pointers | S4.5 |
| 100–101 | `upgrade` loop, `downgrade` | S4.6 |
| 101 | the weak-pointer test | S4.7 |
| 101–102 | the cost of two counters; the `annoying` function | S5.1, S5.2 |
| 102 | all Arcs as one weak pointer; separate structs; `ManuallyDrop` | S5.3, S5.4 |
| 103–104 | `Deref` and clone for the optimized version | S5.4 |
| 104 | the last `Arc` drop and its made-up `Weak`; `upgrade` | S5.5 |
| 105–106 | the dilemma; locking with `usize::MAX`; `get_mut`'s orderings; `downgrade` | S5.6–S5.8 |
| 106–107 | same tests; close to the standard library; summary | S5.9, S6.1 |

*Dropped:* the cross-references to earlier material on interior mutability and ID allocation (recapped in a phrase instead); the interpreter's name and how it works inside (it's another tool); the p. 100 tip that the upgrade check can sit at `usize::MAX` (Appendix A.4); the optimized version's `new`, `Weak` clone and `Weak` drop listings, which repeat earlier ones and are named, not shown, in S5.4.

## Appendix C: Pronunciation
- `Arc` is the word "arc", never letters; check that v4 doesn't spell it. `Weak` "weak".
- `usize` "u-size"; `usize::MAX` "the largest u-size". `NonNull` "non-null". `get_mut` "get mut"; `DerefMut` "deref mut"; `Deref` "DEE-ref". `ManuallyDrop` "manually drop"; `UnsafeCell` "unsafe cell". `Box::leak` "box leak"; `Box::from_raw` "box from raw"; `fetch_add` and `fetch_sub` are never spoken.
- `Sync` "sink", `Send` "send": keep both mid-sentence and check the transcript for "sink" written as the word.
- The type parameter `T` is never spoken: "the value", "the value inside".
- "Mutex" MEW-tex.
- Numbers in words: "two million", "a hundred", "eight bytes", "five hundred years", "thirty-two-bit", "under four seconds", "three and a half nanoseconds", "sixteen", "twenty-nine", "nineteen runs out of twenty".

## Appendix D: Device ledger

S0-1 `MeshSurfaceSampler`, flyers scattered over the field, one per live pointer · S0-2 a folded kite opens with the title · S1-1 D03, patches of the field meeting at the stake · S1-2 the all-zero pattern handed to None · S1-3 a line handed over a stream · S1-4 Matter.js, the padlock drops off the kite bag · S2-1 a line clipped to a line in hand · S2-2 Rapier tearing cloth, the sail under strain and the gauge mark · S2-3 Rapier voxel demolition, the stake brick by brick · S2-4 `noiseDisplacement`, a freed read warping · S2-5 Matter.js sensor, the landing patch and its flip counter · S3-1 Rapier dented versus intact, kite frames that keep the bend · S3-2 two signs at a fork · S4-1 D3 pack circles as kites, falling as Matter.js bodies · S4-2 `outline`, the kite seen from a tag · S4-3 D3 treemap as Rapier blocks, shaken twice · S4-4 `pixelDissolve`, the kite goes and the stake stays · S4-5 a tag on the stake, its holder waiting · S4-6 three.js, a clip at the ring · S4-7 `rings`, the stake pulled up · S5-1 D3, queueing at the ring · S5-2 three.js spot lights, two sweeps of the lamp · S5-3 T14, many strings into one loop · S5-4 a Rapier cloth printed with code, cut between two structs · S5-5 the loop drawn into one tag · S5-6 `radialWipe`, the dial locks · S5-7 D3 links between ordering partners · S5-8 a circle trodden in the grass · S5-9 callback to S5-2 · S6-1 windsocks filling one by one · S6-2 callback to S0-1.

**From `JS_ANIMATION_CAPABILITIES.md`, each used once:** D03 Territory (S1-1); T14 Untangle (S5-3); untried: `MeshSurfaceSampler` scattering (S0-1), Rapier tearing cloth (S2-2), Rapier voxel demolition (S2-3), Rapier dented versus intact (S3-1), D3 pack circles that fall as Matter.js bodies (S4-1), a D3 treemap built as Rapier blocks and shaken (S4-3), a Rapier cloth carrying a code listing, cut between two parts (S5-4). **New uses of the libraries:** Matter.js drop (S1-4) and sensor (S2-5); three.js close-up (S4-6) and spot lights (S5-2); D3 scales (S5-1) and links (S5-7).

**Rejected because earlier outlines use them:** a campfire world (this outline's first draft): a hut fire that the last person out must put out, with a register by the door, is *The Last One Out*, which explains `Rc`; reference counting there and here would have shared one picture. For kites: a kite tail as a linked list (*why3-guide* part 7), so this kite has no tail; kites tethered in meadows whose strings snap at a boundary (*Pure and Total*), so no line here ever snaps; lines are only let go. Two fish tanks that never drain in a cycle (*Changed from the Inside*) → kites that hold each other up. Stepping stones across a stream (*Verified Rust* part 4) → a line handed over the water. A tent's guy line (*One Command Away* part 1) → D3 links for S5-7. Heat haze (*Plus One Proved*, *Not a Computer*) → S2-4's warp has no simile. Pennants (several outlines) → windsocks. Chalk marks (several) → painted labels. **Cousins elsewhere:** a torch beam moving up a climbing route (*Nobody Promised That*); here two lamp sweeps that miss a moving flyer. Voronoi cells in the machine-learning videos stand for nearest neighbours; here, for whose patch of field the stake is on.
