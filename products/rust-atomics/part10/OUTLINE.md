# Yours to Build *(working title)*
### Six ideas built from atomics and locks: the semaphore, read-copy-update, a lock-free linked list, queue-based locks, parking-lot locks and the sequence lock

*An outline for one video on Chapter 10, "Ideas and Inspiration", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 172–177 (printed pp. 171–176), including its six figures, read from the page images. Tags like *[p. 175]* are PDF pages, for the builder only. The source has no listings: it describes each idea in prose. The five programs here are examples written for this video, each labelled* example *on screen, and compiled and run with rustc 1.98.1, edition 2024 (`../check/check.py`, cases `c10_*`, 5/5 match). Measurements, and a model check of the sequence lock's orderings, are in `check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "figure" or a page number, names no people, publications, crates, browsers or particular operating systems, and promises no sequel. Mutexes, condition variables, compare-and-exchange, release and acquire, and parking are each recapped in a clause where they're used. The source's "further reading" lists are dropped (Appendix B).
- **Code and output are exact.** Every program on screen is one of the five `c10_*` cases, cropped to consecutive lines, with common indentation removed. Each carries a small tag, *example*, because the source has no code of its own. Terminal lines are real stdout. Numbers that vary are labelled *measured on one ARM64 laptop, rustc 1.98.1*. Anything drawn that isn't real output is labelled *illustration*.
- **The wait-and-wake functions** in `c10_semaphore_atomic` wrap this laptop's own wait-on-address calls (the module at the top of the file). The video never shows that module: it shows only the result, *4 bytes*, and the narration calls them "the system's own wait and wake".
- **Short gaps between scenes:** about 0.6 s, no end holds. **Two pause beats** (S1.3, S6.3), each with the 4-second countdown ring; three would not fit in seven minutes. During a countdown nothing moves but the ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. No device is used twice; the only repeats are the recurring elements below and one named callback (S7-2 to S0-1).
- **Animation sources.**
  - Three slides adapt a gallery scene from `JS_ANIMATION_CAPABILITIES.md`, each used once and for a meaning unlike its earlier uses: **T09 Dissolve** (S2-3), **M06 RoughTower** (S1-4), **M04 Tokens** (S3-2).
  - The rest are invented here, from the lido, with three.js (S0-2, S2-1, S6-4, S7-1), Matter.js (S1-1, S3-1), Rapier (S1-3, S6-2), D3 (S5-1), or plain SVG. Rough.js draws M06's tower (S1-4). Each animation block names its source.
  - three.js, D3, Matter.js, Rapier and Rough.js are in the shared `node_modules` (`products/two-ways-to-write-a-seven/video/node_modules`). 3D and physics scenes render with `--gl=angle`, bake their physics, seed their randomness and read the frame through `useS()`.
- **The world is an open-air lido,** used lightly: the code carries the slide where it explains itself. Each idea has one prop at the pool:
  - **the wristband basket** at the gate (the semaphore): take a band to swim, drop it back on the way out;
  - **the water slide** (the semaphore with a maximum of one): one rider at a time, a light at the top;
  - **the lane-plan board** on its stand by the pool (read-copy-update): hung from a single hook;
  - **the rubber rings** tied in a chain in the shallow end (the linked list);
  - **the high-board ladder** (the queue-based lock): divers queue on its rungs;
  - **the lockers and the waiting terrace** (the parking-lot lock);
  - **the pace clock** at the deep end, with **a number card** beside it (the sequence lock).
  - Swimmers are drawn only as small coloured caps with a body suggested by a stroke: cream for main, orange and blue for threads A and B, slate for the rest. No real lido is named.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:
  - `lines`: the lanes painted on the empty pool, one per idea (S0-2);
  - `wave`: a copy taken while the clock was being changed, seen through moving water (S6-3);
  - `linearGradientTint`: evening light crossing the lido as the tour ends (S7-1).

---

## 0. Production frame

- **Target runtime:** about 6.8 min (5,460 characters of narration at about 14 a second, plus two pauses and short gaps). 8 sections, 19 beats. It doesn't split.
- **Audience:** knows threads, atomics, mutexes and condition variables in Rust, and has met release and acquire. Wants to know what can be built from them beyond a mutex and a channel.
- **Thesis:** a handful of pieces (atomic integers and pointers, compare-and-exchange, memory orderings, and a way to put a thread to sleep and wake it) build a surprising range of tools. Each of the six ideas here reuses those pieces in a new shape, and each has one hard part worth knowing before you build it.
- **One-line answer:** six ideas, the same few pieces, and one hard part each.

**Terminology** (say each once, where it first appears): semaphore; signal, wait; permit; binary semaphore; indirection; read-copy-update (R-C-U); compare-and-exchange (recap); reclamation, as "freeing the old copy"; reference counting; hazard pointers (on screen only); quiescent state (on screen only); lock-free; linked list; head pointer; queue-based lock; spare bits of a pointer; parking (recap); parking lot; sequence lock; torn copy; release and acquire fences (recap); undefined behaviour.

**Palette and roles:** the Rust series' kit.
- **Base:** ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types teal, values gold, functions blue, errors red, successful runs green.
- **Threads:** main cream #f3efe6, A orange #e08a5b, B blue #6aa9ff, others slate #9aa3b5.
- **Orderings:** relaxed slate #9aa3b5, release gold #ffbf5e, acquire green #5fd99a, as in the rest of the series.
- **Lido:** pool water #2f8fa3 (deep) to #7cc6cf (shallow), pool tile white #e8eef0 with grout #b9c6ca, lane rope floats red #d9534f and white, poolside concrete #c9c2b4, painted iron #3f5a63.
- **Sequence-lock card:** even numbers on a white card, odd numbers on a coral card #ff8a7a.

**Recurring elements:**
1. the Rust code card (with its *example* tag), the terminal card and the countdown ring;
2. **the pace clock** (S0-1, S6, S7-2): a large white dial with a red sweep hand, the clock every swimmer can see. From S6.1 on, a **number card** hangs beside it: the sequence counter;
3. **the lido plan** (S0-2, S7-1): the pool seen from above at a slight angle, with each idea's prop in its place.

### Pause beats (4 s each)
1. **S1.3:** a semaphore with a maximum of one, started at one; every thread calls wait before its work and signal after. What have you built? *(A mutex: only one thread at a time between wait and signal. 4 threads × 100,000 increments: 400000.)*
2. **S6.3:** a reader loads the counter: seven. Copies the clock. Loads it again: seven. Can it keep its copy? *(No. Seven is odd: a write was under way the whole time. Only the same even number twice means the copy is whole.)*

---

## S0. Cold open (~0.4 min)

**S0.1: The clock that ran backwards** *[pp. 176–177; example `c10_seqlock`]*
> One thread keeps a clock: seconds in one atomic, milliseconds in another. Three threads read it as fast as they can. Every load is atomic, so nothing is undefined. Yet in every run, the clock went backwards about two thousand times. Add one counter beside it, and it never does.

- *On screen:* two small cards. Writer: `clock.write([t / 1000, t % 1000]); // seconds, milliseconds`. Readers: `let [secs, ms] = …; if now < last { backwards += 1; }` (both from `c10_seqlock`, *example*, trimmed).
  - Results, *measured on one ARM64 laptop, rustc 1.98.1*: *fields read directly: backwards 1,740 to 2,819 times per run (20 runs)*; *with the counter: 0 (20 runs)*.

*Animation, slide S0-1 · Notches in the rim* *(invented, SVG)*
- The pace clock, big, its red sweep hand turning. Three swimmers' caps (orange, blue, slate) bob at the deep end, looking up at it.
- Each time a reading goes backwards, the sweep hand flicks back a step and a small coral notch is cut into the white rim. The notches come faster and faster, all round the dial, and a tally under the clock climbs to *2,327*, one run's count (the range is on the results card). The notch positions are *illustration*; the count is measured.
- On "one counter", a second clock slides in beside the first with a white number card hanging next to it. Its hand sweeps the same three seconds. Its rim stays clean, and its tally stays at *0*.

**S0.2: Title**
> That counter is one of six ideas, to take and build on.

- *On screen:* "Yours to Build"; subtitle "six ideas made from atomics and locks".

*Animation, slide S0-2 · Six lanes* *(invented, three.js, with `lines`)*
- The lido plan's empty pool, seen from above at a slight angle, dry: white tiles, no water.
- `lines` (its only use) paints six dark lane lines along the floor, one after another, ruled straight down the pool.
- At the shallow end of each lane a small name appears in the tile: *semaphore*, *read-copy-update*, *linked list*, *queue lock*, *parking lot*, *sequence lock*. The title sits on the far wall.

## S1. The semaphore (~1.4 min)

**S1.1: A counter that blocks** *[pp. 172–173; Figure 10-1]*
> First, the semaphore: a counter with two operations. Signal adds one, up to some maximum. Wait takes one away. If the counter is already zero, wait blocks until a signal comes, so the count never goes below zero. Other synchronization tools can be built from it.

- *On screen:* *signal: add one, up to a maximum*; *wait: take one; at zero, block until a signal*. A number line, 0 1 2 3 …, with the region left of 0 shaded *blocked*, rebuilt from the source's figure.

*Animation, slide S1-1 · The wristband basket* *(invented, Matter.js)*
- A small wire basket at the lido gate holds three rubber wristbands, Matter.js bodies lying in a heap. A painted number on the basket reads *3*.
- Swimmers' caps arrive. Each one lifts a band out (wait), and the number drops: 2, 1, 0. The fourth cap stops at the gate and waits, still.
- A cap leaving the pool drops its band back into the basket (signal); the number goes to 1, and the waiting cap takes it at once: back to 0.
- On "up to some maximum", with the basket full again at 3, one more band is tossed in. It hits the heap, bounces over the rim and lands on the ground. The number stays at 3.

**S1.2: From a mutex and a condition variable** *[p. 172; example `c10_semaphore`]*
> The simplest version: a mutex around the count, and a condition variable to sleep on. Wait sleeps while the count is zero, then takes one. Signal adds one, up to the maximum, and wakes a waiter. Eight threads, three permits: never more than three inside. With the system's own wait and wake, it fits in one atomic integer: four bytes, not forty.

- *On screen:*
  - the code card, `c10_semaphore.rs` lines 17–29 (`wait` and `signal`), tagged *example*;
  - the terminal: `never more than three inside: true` (the most measured was 3, in all 20 runs);
  - sizes, *measured on one ARM64 laptop*: *this semaphore: 40 bytes*; *a single `AtomicU32` with the system's wait and wake (`c10_semaphore_atomic`): 4 bytes*.

*Animation, slide S1-2 · Counted in tiles* *(invented, SVG)*
- While the code is read, a small gold marker steps through it line by line: `lock`, the `while` loop (the marker dims, asleep, and the lock icon beside the card opens), `*count -= 1`; then `signal`'s three lines.
- On "four bytes, not forty", the card slides aside. Below it, white pool tiles are laid one per byte in a row of ten: forty tiles in four rows for the mutex version, labelled `Mutex<u32>` 16, `Condvar` 16, `max` and padding 8.
- Beside them, four tiles are laid for the atomic version, `AtomicU32`. The forty tiles stay; the four are the whole thing.

**S1.3: One permit, and a pause** *[p. 172; example `c10_semaphore`]*
> Give it a maximum of one, and start it at one. Every thread waits before its work and signals after. What have you built? {pause} A mutex: one thread at a time. Start it at zero instead, and it's a signal: one thread waits until another says go. That's one way to build parking and unparking.

- *On screen:* *maximum 1, start at 1: wait … work … signal*; the question, *what is it?*
  - Then the terminal (`c10_semaphore`): `as a lock: 400000` (four threads, 100,000 load-then-store increments each); `as a signal: woken`; `count after two signals: 1`.
  - Small note: *two signals don't add up past the maximum, just as two unparks don't stack*.

*Animation, slide S1-3 · The water slide* *(invented, Rapier)*
- A water slide seen side-on: a tower, and a curving tube down into the pool. A light at the top shows green: the counter at one.
- Three caps wait on the tower stairs. The first takes the green: the light goes red, and the rider slides down the tube, a capsule baked in Rapier along the tube's curve. Only when it splashes down does the light turn green again, and the next rider goes.
- **Countdown: the second rider at the top of the tube, the light red, the others on the stairs. Nothing moves.**
- On "a mutex", the word *mutex* appears on the tower.
- On "start it at zero", the scene resets: the light red, one rider waiting at the top, nobody on the slide. An attendant's cream cap at the bottom raises a flag (signal). The light turns green and the rider goes.

**S1.4: Not both ways round** *[p. 172, the note]*
> So a mutex can be built from a semaphore, and a semaphore from a mutex. Just don't do both at once. A mutex built on a semaphore that's built on a mutex pays twice for the same thing.

- *On screen:* *semaphore from a mutex: fine*; *mutex from a semaphore: fine*; *both at once: a mutex inside a mutex*.

*Animation, slide S1-4 · The lifeguard's tower* *(M06 RoughTower, Matter.js + Rough.js)*
- A tall lifeguard's chair is sketched in Rough.js, its body made of stacked sketched blocks labelled, from the bottom: `Mutex`, `Semaphore`, `Mutex`, `Semaphore`. A small sketched lifeguard sits at the top.
- A scribbled ball labelled `wait()` is thrown at the bottom block: one call has to pass through every layer. The tower sways, the top block slides, and the stack topples onto the poolside.
- The rubble settles. Only one `Mutex` block lands upright. Caption: *one is enough*.
- Earlier use of M06 was a borrowed checker's answers collapsing; here it is pointless layering.

## S2. Read, copy, update (~1.25 min)

**S2.1: Too big for one atomic** *[p. 173]*
> Second idea. Many threads read some data, and now and then one changes it. A single integer can just be an atomic. A struct with many fields can't: there's no atomic type for it. So add indirection: an atomic pointer to the struct. You can't change the struct atomically, but you can replace all of it at once.

- *On screen:* *one integer: an atomic*; *a struct with many fields: no atomic type*; *an `AtomicPtr` to it: replace it whole*.

*Animation, slide S2-1 · One hook* *(invented, three.js)*
- Beside the pool, a small sign shows the water temperature on one flip digit: *24*. It flips to *25* in a single move: one integer, one atomic.
- Next to it stands the lane-plan board: three lanes (*slow 4*, *medium 4*, *fast 4*), the session times, the water temperature. Too much to change in one move: a hand that starts repainting one line leaves the board half old, half new for a moment, and a swimmer's cap reads it then.
- The camera moves round the stand. The whole board hangs from one iron hook on a short arm, labelled `AtomicPtr<Plan>`. The board is lifted off whole and another is hung in its place: one move.

**S2.2: Read, copy, update** *[p. 173; Figure 10-2; example `c10_rcu`]*
> That's R-C-U: read, copy, update. Read the pointer. Copy the struct into a new allocation nobody else can see, and change it there. Then update the pointer with compare-and-exchange, which stores yours only if the old one is still there. If someone beat you to it, throw yours away and start again from theirs. Forty thousand changes from four threads: none lost.

- *On screen:*
  - the code card, `c10_rcu.rs` lines 11–25 (the `update` function, with its `// read`, `// copy` and `// update` comments), tagged *example*;
  - the terminal: `changes: 40000 (4 threads x 10000), none lost: true`; `torn plans seen by readers: 0`.
  - A small note, *measured*: *about 19,000 to 49,000 copies thrown away and redone per run*.

*Animation, slide S2-2 · Numbered boards* *(invented, SVG)*
- Each lane-plan board carries a number painted in its corner. The hook holds board *41*.
- An orange cap reads *41* (read), carries a fresh board into the office out of sight and copies it, then changes *fast 4* to *fast 5*: board *42* (copy). The code card's matching lines light as each step happens.
- Meanwhile a blue cap has hung its own board, *43*, made from *41*. At the stand, the orange cap checks: is the hook still holding *41*? It isn't. Board *42* goes in the skip, and the orange cap starts again from *43*, making *44*, which goes up (update).

**S2.3: The step with no letter** *[p. 173]*
> The interesting step has no letter: freeing the old copy. Threads that loaded the pointer before the swap may still be reading it, so you wait until they're done. Count references, as Arc does. Never free it. Collect garbage. Have each thread announce the pointers it's using. Or wait until every thread has passed a point where it can't hold any: that can be extremely cheap.

- *On screen:* *the old copy: who's still reading it?* Then five short lines as they are named: *count references (`Arc`)*; *leak it*; *garbage collection*; *each thread announces its pointers (hazard pointers)*; *wait until every thread has passed a safe point (quiescent states)*.
  - In `c10_rcu` the old copies are kept on a list and freed only after every thread has ended: *40,000 old copies freed at the end*.

*Animation, slide S2-3 · The last one out* *(T09 Dissolve, three.js)*
- The old board *41* leans against the fence, behind the stand. Four swimmers in the pool read it before the swap; a thin orange thread runs from each cap back to the board.
- On "wait until they're done", the swimmers reach the steps one by one and climb out, and each one's thread drops away as they leave the water.
- On "passed a point", the last swimmer climbs out. Only then does board *41* burn away along a noisy edge with gold sparks, until nothing is left.
- Earlier uses of T09: a rucksack's canvas dissolving to show its gear. Here: memory freed only when nobody can still be reading it.

## S3. A lock-free linked list (~0.75 min)

**S3.1: Add at the front** *[p. 174; Figure 10-3; example `c10_list`]*
> Third: give each element an atomic pointer to the next, and threads can change a list without copying it. To add at the front, point the new element at the first one, then swing the head to it with compare-and-exchange. To remove one, swing the pointer before it past it.

- *On screen:* the code card, `c10_list.rs` lines 17–27 (`push_front`), tagged *example*; the terminal: `pushed from four threads: 4000 elements`.

*Animation, slide S3-1 · The chain of rings* *(invented, Matter.js)*
- Seen from above, the shallow end. Three rubber rings float in a chain, each tied to the next by a short cord (Matter.js bodies and constraints, zero gravity, water drag). The first ring is tied to a cleat on the pool edge, labelled *head*.
- A new ring is pushed in. First its cord is tied to the current first ring, and nothing else changes. Then the cleat's cord is untied from the old first ring and tied to the new one in a single move, and the chain shuffles as it settles.
- On "remove one", the cord from ring one is retied past ring two to ring three. Ring two drifts away loose.

**S3.2: Trouble next door** *[p. 174; example `c10_list`]*
> With several writers, it gets hard. Remove an element while another thread inserts a new one right after it: both succeed, and the new one is lost. Remove two neighbours at once, and one comes back. The simple way out: writers share a mutex, and reading stays lock-free. And a removed element can still be in use, just as before.

- *On screen:* the terminal from `c10_list`'s replays, each step done by hand on one thread (tagged *two threads' steps, replayed in order*):
  - `remove B: true, insert X after B: true` / `list now: AC`;
  - `remove B: true, remove C: true` / `list now: ACD`.
  - Then: *writers: one mutex. readers: no lock.*

*Animation, slide S3-2 · Lost together* *(M04 Tokens, Matter.js + HTML)*
- The list as a line of real text tokens: `head → A → B → C`.
- An orange arrow from `A` swings over `B` to `C` (remove). At the same moment a blue `X` is threaded in after `B`: `B → X → C`. Both arrows lock in place with a small tick.
- Then `B` drops off the line under gravity, and since `X` hangs only from `B`, it falls with it, both tumbling off the bottom of the frame. The line left reads `head → A → C`, matching the terminal.
- The second replay is not animated; its terminal lines simply appear.
- Earlier use of M04: keywords falling when switched off. Here: an element inserted after one being removed, lost with it.

## S4. Queue-based locks (~0.6 min)

**S4.1: A lock that keeps its own queue** *[p. 175; Figure 10-4]*
> Fourth. Usually the operating system tracks the threads blocked on a lock. Instead, a mutex can keep its own queue: one atomic pointer to a list of waiters, each holding what's needed to wake its thread. An aligned pointer ends in zero bits, so two of them can hold the lock's state. The entries can even live on the waiting threads' own stacks. All it needs is parking: sleep and wake one thread.

- *On screen:* a diagram, tagged *illustration*, rebuilt from the source's figure: an `AtomicPtr` whose two lowest bits are labelled *locked* and *queue locked*, pointing to a list of entries, each `next` / `Thread`.
  - Variations, listed small: *a lock bit for the queue, or partly lock-free*; *links both ways*; *a pointer to the last entry, to append quickly*.

*Animation, slide S4-1 · The high-board ladder* *(invented, SVG)*
- The diving tower side-on. One diver stands on the high board: the lock is held. A small brass plate on the board's rail carries two lamps, *locked* (lit) and *queue locked*, and a pointer down to the ladder.
- Waiting divers stand on the ladder, each on a rung of their own, each with a hand on the shoulder of the one below: the list, and every entry on its own thread's rung, not in a separate store.
- The lifeguard's chair below holds an empty clipboard, labelled *operating system*: it isn't keeping the list.
- The diver dives. Just before, they tap the first diver on the ladder, who climbs up (unpark), and the plate's pointer moves down one rung.

## S5. Parking-lot locks (~0.5 min)

**S5.1: One table for every lock** *[pp. 175–176; Figure 10-5]*
> Fifth: move that queue out of the mutex, into one global table for every lock, mapping an address to the threads waiting there: a parking lot of parked threads. Each mutex shrinks to one byte, or two spare bits of a pointer, so every little thing can have a lock. And since the table works for any atomic, it gives you wait and wake where the system has none.

- *On screen:* a diagram, tagged *illustration*, rebuilt from the source's figure: the mutex as an `AtomicU8` with two bits labelled *locked* and *has queue*; `&Mutex` into a `HashMap` of queues of threads.
  - *mutex: 1 byte (or 2 spare bits of a pointer)*; *the queues: one global table*.

*Animation, slide S5-1 · The waiting terrace* *(invented, D3 `forceSimulation`)*
- A wall of small lockers. Each door has only two pin-sized lights: *locked* and *has queue*.
- Two caps want locker *213*, which is locked. They don't stand at the locker: they walk, as D3 force-simulated dots, to the terrace across the pool, to bench *5* (213 mod 8), and sit in a row labelled *213*. One more cap, waiting for locker *77*, sits on the same bench in its own row, *77* (77 mod 8 is 5 too).
- Locker 213's *has queue* light is on. When its owner unlocks it, the terrace attendant calls the first cap in row *213*, who walks back to the locker.
- On "every little thing", the view pulls back: hundreds of lockers, every one with its two pin lights, and still only the one terrace.

## S6. The sequence lock (~1.55 min)

**S6.1: Odd while writing** *[pp. 176–177; Figure 10-6]*
> Sixth, back to the clock: the sequence lock. Beside the data sits a counter, odd while the data is being written, even when it's ready. The writer bumps it to odd, writes, and bumps it to even again. A reader loads the counter, copies the data, and loads the counter again. The same even number twice: the copy is good. Anything else: try again.

- *On screen:* the struct, `c10_seqlock.rs` lines 5–8: `pub struct SeqLock { seq: AtomicU32, data: [AtomicU32; 2], }`, tagged *example*. The writer's and readers' steps, rebuilt from the source's figure: *writer: counter + 1 (odd), write, counter + 1 (even)*; *reader: counter, data, counter; retry if unequal or odd*.

*Animation, slide S6-1 · The number card* *(invented, SVG)*
- The pace clock, with its number card hanging beside it showing *6* on white.
- The writer, a cream cap, flips the card to *7*: it turns coral. The clock's hands move. The card flips to *8*, white again.
- An orange reader's cap looks: *8*, the clock, *8*. A green tick.
- A blue reader looks: *8*, the clock (just as the writer flips to *9* and starts moving the hands), *9*. A curved arrow sends it back to look again: *10*, the clock, *10*, a tick.

**S6.2: Atomic, field by field** *[p. 177; example `c10_seqlock`]*
> In Rust, for one writer. Reading plain data while another thread writes it is undefined behaviour, even if you throw the copy away. So every field is its own atomic, used relaxed. The ordering is on the counter, where release publishes and acquire receives, plus a release fence after the odd number and an acquire fence before the second load. Drop any one, and a torn copy can get through.

- *On screen:* two code cards stacked, tagged *example*:
  - writer (orange tab): `c10_seqlock.rs` lines 11–20 (`write`);
  - reader (blue tab): lines 22–32 (`read`).
  - `Release` and `fence(Release)` in gold, `Acquire` and `fence(Acquire)` in green. Each `AtomicU32` underlined, with the note *plain fields: undefined behaviour, even if the copy is thrown away*.
  - Note, from the model check (`check/MEASURED.md`): *without either fence, or with a relaxed counter, a torn copy can be accepted*.

*Animation, slide S6-2 · A lane rope between the fences* *(invented, Rapier)*
- Between the writer's `fence(Release)` line and the reader's `fence(Acquire)` line hangs a lane rope: a chain of red and white floats, Rapier bodies on spherical joints, sagging slack. Gold at the writer's end, green at the reader's.
- On "a release fence after the odd number", the reader's `let copy = …` line is shown reading one field that the writer wrote after its fence: the rope snaps taut through that line.
- The taut rope lifts the reader's `let after = …` line, and its value changes from *6* to *7*: if any part of the write was seen, the second load sees the counter move.
- On "drop any one", one end of the rope is unclipped; it falls slack into the gap, and the reader's `after` drops back to *6*, tagged *possible*.

**S6.3: Seven and seven, and a pause** *[pp. 176–177]*
> A reader loads the counter: seven. It copies the clock, and loads the counter again: seven. Can it keep its copy? {pause} No. Seven is odd: a write was under way the whole time. Only the same even number twice means the copy is whole.

- *On screen:* the reader's three steps in a row: *counter: 7*, *copy*, *counter: 7*. The question, *keep it?* Then the condition from the code: `before == after && before % 2 == 0`, with `before % 2 == 0` lit.

*Animation, slide S6-3 · Through moving water* *(invented, SVG, with `wave`)*
- Two small snapshots of the number card, both *7* on coral, either side of the reader's copy of the clock face. **Countdown: the three pictures still. Nothing moves.**
- On "No", the copy of the clock between them ripples under `wave` (its only use), as if seen through the water: a copy taken while the hands were moving. It doesn't settle.
- On "the same even number twice", the cards turn to *8* and *8*, white, and a fresh copy beside them is sharp and still.

**S6.4: Readers never block the writer** *[pp. 176–177]*
> Readers never block the writer: they never write anything, not even the counter. So the data can be shared with readers you don't trust, even other processes, through memory they can only read. That's how operating systems hand programs the time.

- *On screen:* *readers only read*; *the writer never waits for them*; *shareable read-only, even with other processes*; *kernels and embedded systems use it, for example to publish the time*.

*Animation, slide S6-4 · Through the railings* *(invented, three.js)*
- The camera starts inside the lido, at the pace clock. The writer's cream cap turns the hands; nobody is near it.
- On "readers you don't trust", the camera draws back through the lido's iron railings onto the pavement outside. Passers-by stop and read the same clock through the bars. They can see it; they can't reach it.
- The writer, inside, never looks round.

## S7. Close (~0.55 min)

**S7.1: Six ideas, the same few pieces** *(no source page; closing)*
> Six ideas: a counter that blocks, a pointer swapped whole, a list that grows at the front, a lock that queues its own waiters, one table of parked threads, and a counter that's odd while you write. The same few pieces every time: atomics, compare-and-exchange, orderings, and sleep and wake.

- *On screen:* the six names with one line each, as spoken. Below, the four pieces: *atomics*, *compare-and-exchange*, *memory orderings*, *sleep and wake*.

*Animation, slide S7-1 · Evening at the lido* *(invented, three.js, with `linearGradientTint`)*
- The lido plan from above, now full of water, each prop in its place: the basket at the gate, the slide, the board on its stand, the rings, the high board, the lockers and terrace, the pace clock.
- `linearGradientTint` (its only use) moves across the scene from the shallow end to the deep end: late, warm evening light. Each prop catches the light as its idea is named, and dims behind it.
- On "the same few pieces", the four pieces' names appear one at each corner of the pool, in the same evening light.

**S7.2: The clock, again** *(callback to S0-1)*
> And the clock? With the counter, it never ran backwards once. Build these, measure them, and when you understand one, explain it to someone else.

- *On screen:* *fields read directly: 1,740 to 2,819 times backwards per run*; *with the counter: 0, in 20 runs* (*measured on one ARM64 laptop*).

*Animation, slide S7-2 · Notches, again* *(callback to S0-1)*
- The two pace clocks from the opening, side by side: the first with its rim notched all round, the second clean, its number card beside it.
- The second clock's card flips through even numbers as its hand sweeps: *2*, *4*, *6* … Its tally stays at *0*.

**Storyboard notes (2026-12-18)** The storyboard (`video/`, 19 scenes, about 7:57 at the estimate) follows this outline slide for slide. The code crops are tighter than the line ranges above, so each card fits beside its animation: S2.2 uses `c10_rcu` 13–25, S3.1 uses `c10_list` 17–27, and S6.2 uses `c10_seqlock` 13–19 and 24–30. A few details were added. In S4.1 the clipboard starts by listing the waiters and empties on "own queue", and the *queue locked* lamp blinks while the queue is edited. In S5.1 a note gives *213 mod 8 = 5, 77 mod 8 = 5*. In S6.3 the good triple appears beside the bad one, where the countdown ring stood. S7.2 ends on the title, with *build them, measure them, explain them to someone else*. `linearGradientTint` wraps the three.js canvas directly. The narration is the outline's own; the one spoken form is "R, C, U". See `STORYBOARD_NOTES.md`.

---

## Appendix A: Checks and corrections

**What was compiled and run** (`../check/check.py`, all five `c10_*` cases match, 2026-12-18; details in `check/MEASURED.md`):
- **`c10_semaphore`:** the semaphore from `Mutex<u32>` and `Condvar` (shown in S1.2), used three ways: 3 permits for 8 threads (never more than 3 inside), maximum 1 starting at 1 as a lock (400000), maximum 1 starting at 0 as a signal (woken; two signals leave the count at 1).
- **`c10_semaphore_atomic`:** a semaphore as one `AtomicU32` (maximum as a const parameter), with this laptop's wait-on-address calls wrapped as `wait` and `wake_one` (the module from `scratchpad/ral/macwait.rs`, never shown). 4 bytes; same results. On Linux this would be the futex; that build was not done.
- **`c10_rcu`:** `update` (shown in S2.2) from four threads, 10,000 changes each, with three readers checking that the plan's three lanes always add up to 12. Old copies are kept and freed only after every thread has ended.
- **`c10_list`:** `push_front` (shown in S3.1) from four threads; then the two bad interleavings of S3.2, replayed step by step on one thread with real `compare_exchange` calls on real nodes. The replays show the effect of those steps; they are not a race caught in the act, and the terminal is tagged that way.
- **`c10_seqlock`:** the sequence lock (shown in S6.1 and S6.2) guarding a clock of seconds and milliseconds; one writer ticking 3,000,000 times, three readers. `read_counting` (the same as `read`, plus a retry counter) and `read_unchecked` (the fields without the counter) are in the file for measuring and are never shown.
- **Sizes:** a scratch `size_of` program gave 40 bytes for the mutex-based semaphore (`Mutex<u32>` 16, `Condvar` 16) on this laptop. Other platforms differ.
- **The sequence lock's orderings** were model-checked with `../check/model.py` (one write, one read; MEASURED.md): the example's orderings never accept a torn copy, and removing either fence, or relaxing the counter, lets one through.

**Corrections and additions to the source** (none of the source's text is wrong; these are gaps the video fills or claims it qualifies):
1. **The source gives no memory orderings for the sequence lock.** "If the two values from the counter are equal and even, there was no concurrent mutation" holds only with the right orderings: the model check shows that with relaxed operations a torn copy can be accepted. The video's example supplies the standard ones and says why (S6.2).
2. **The source's figures use shorthand code** (`ptr.load()`, `compare_exchange(old, new)` with no orderings, `Box::new(old.clone())`). It doesn't compile as written. The video redraws the figures without code, and shows compiled examples instead.
3. **"Only succeed if no other thread has replaced the data in the meantime"** (RCU's update): strictly, compare-and-exchange succeeds if the *pointer* is the same. If an old copy were freed and a new one allocated at the same address, it could succeed wrongly. That can't happen while old copies are kept until every reader is done, which is the reclamation problem again. Not spoken; noted here for the builder, in case a viewer asks.
4. **"Signal increments the counter up to a certain maximum"**: the source doesn't say what a signal at the maximum does. The example caps it (the extra signal is lost), which matches how parking behaves: two unparks don't stack. S1.3 says so on screen.
5. **Lone letters:** the source names list elements only in prose. The video's replays label elements A, B, C, D and X on screen only; the narration never says them.

**Edition 2024:** `c10_semaphore_atomic` declares its foreign functions in an `unsafe extern "C"` block, as edition 2024 requires. Nothing else in the examples depends on the edition.

**Claims kept without a local check:** that operating systems hand the time to programs through a read-only sequence lock (no kernel was inspected); that quiescent-state tracking can be extremely cheap; that queue-based and parking-lot locks are practical (neither was built here; S4 and S5 are diagrams, tagged *illustration*). The semaphore-as-park claim is shown only by the behaviour of `c10_semaphore` started at zero.

## Appendix B: Coverage

| PDF pages | Content | Beats |
|---|---|---|
| 172 | Introduction: ideas to build on | S0.2 (one line) |
| 172 | Semaphore: signal and wait; Figure 10-1 | S1.1 |
| 172 | Built from a mutex and a condition variable; as one atomic with futex-like operations | S1.2 (both built and run) |
| 172 | Binary semaphore as a mutex and as a signal; park and unpark | S1.3 |
| 172 | The note: don't build each from the other at once | S1.4 |
| 173 | RCU: the problem, indirection | S2.1 |
| 173 | Read, copy, update with compare-and-exchange; Figure 10-2 | S2.2 |
| 173 | Deallocation, and five ways to handle it | S2.3 |
| 174 | Lock-free linked list: insert and remove; Figure 10-3 | S3.1 |
| 174 | Concurrent neighbours; the mutex-for-writers tip; reclamation again | S3.2 |
| 175 | Queue-based locks; variations; parking; Figure 10-4 | S4.1 |
| 175–176 | Parking-lot locks; Figure 10-5; futex-like functionality anywhere | S5.1 |
| 176 | Sequence lock: odd and even; Figure 10-6 | S6.1 |
| 176–177 | Readers never block; shared memory between processes; timestamps | S6.4 |
| 177 | The memory model: atomics for every piece of the data | S6.2 |
| 177 | Teaching materials | S7.2 (one clause) |

**Dropped:**
- every "Further reading" list (articles, course notes, a blog post, a language proposal, crate documentation): the video names no publications or crates;
- every named product and project: the operating-system kernel whose data structures are RCU-based (said as "operating systems"), the operating system whose slim reader-writer locks are queue-based, the browser engine where parking-lot locks became known, and the crate it inspired;
- the operations' other names (*up*, *down*, *P*, *V*): lone letters, and not needed;
- the farewell, and most of "Teaching Materials". It isn't only a list of names: it encourages readers to write their own explanations of concurrency. That survives as the last clause of S7.2. Its list of formats, and its hope for the source itself, are dropped.

## Appendix C: Pronunciation

| Written | Say |
|---|---|
| R-C-U, RCU | "R, C, U" (letters), after "read, copy, update" has been said once |
| `Mutex<u32>` | "a mutex around the count" (never spoken as code) |
| `Condvar` | "condition variable" |
| `AtomicPtr` | "atomic pointer" |
| `AtomicU32` | "atomic integer" |
| `compare_exchange` | "compare-and-exchange" |
| `Arc` | "arc" |
| 1,740 to 2,819 | on screen only; spoken as "about two thousand" |
| 40,000 | "forty thousand" |
| 400000 | on screen only |
| "4 bytes, not 40" | "four bytes, not forty" |
| `fence(Release)`, `fence(Acquire)` | "a release fence", "an acquire fence" |
| 7, 8 on the number card | "seven", "eight" |
| lido | "LEE-doh" (on screen only; never spoken) |

- No variable letters are spoken. List elements are "an element", "a new one", "two neighbours"; the letters A–D and X are on screen only.
- "Lock-free" is said as one word, "lock free", with no pause.
- No `[whispers]`; no audio tags are needed.

## Appendix D: Device ledger

S0-1 notches cut in the pace clock's rim · S0-2 `lines` paints six lanes on the dry pool floor (three.js) · S1-1 the wristband basket, a band bouncing off when full (Matter.js) · S1-2 bytes counted in pool tiles · S1-3 the water slide and its light (Rapier) · S1-4 M06 the lifeguard's tower of alternating mutexes and semaphores · S2-1 a flip digit, then a whole board on one hook (three.js) · S2-2 numbered boards and the skip · S2-3 T09 the old board burns away after the last swimmer is out · S3-1 rubber rings tied in a chain, the cleat retied (Matter.js) · S3-2 M04 an inserted token falls with the removed one · S4-1 divers queued on the high-board ladder · S5-1 the waiting terrace, rows by locker on hashed benches (D3 force) · S6-1 the number card, odd on coral · S6-2 a lane rope between the two fences (Rapier) · S6-3 `wave`, a copy seen through moving water · S6-4 through the railings (three.js) · S7-1 `linearGradientTint`, evening across the lido (three.js) · S7-2 callback to S0-1.

**Gallery scenes used** (each once, from this part's pool):
- **T09 Dissolve:** an old copy freed only after every reader has left (S2-3). Earlier: a rucksack dissolving to show its gear.
- **M06 RoughTower:** a mutex on a semaphore on a mutex, all cost, toppling (S1-4). Earlier: a borrowed checker's answers collapsing.
- **M04 Tokens:** an element inserted after one being removed, lost with it (S3-2). Earlier: keywords falling when switched off.
- **Not used from the pool:** T05, T08, D04, D08, D11, P06.

**New uses of the libraries:** Matter.js for the basket (S1-1) and the chain of rings (S3-1); Rapier for the water slide (S1-3) and the lane rope (S6-2); D3 force for the walk to the terrace (S5-1); three.js for the lane lines (S0-2), the hook (S2-1), the railings (S6-4) and the evening view (S7-1).

**Rejected because earlier outlines use them:**
- a ski hill and chairlift (*Keep the Bytes Moving*) and a mountain hut (*More Than an Address*) as this video's world → a lido;
- bunting as the linked list (*Pure and Total*), and pennants (several) → rubber rings tied ring to ring;
- a turnstile for the semaphore (more than twenty outlines) and a key rack (rejected in *Share Without Racing*) → a basket of wristbands;
- a key on a hook for the binary semaphore (*Share Without Racing*'s padlock on a hook) → a water slide with a light;
- tracing paper for comparing two copies (*Two Letters Short*) → numbered boards;
- `pattern` tiling one small thing into a wall, for lockers "cheap enough for every little thing" (*A Number to Guess*, *Ask the Neighbours*, *Chip to Grip* part 3) → the pull-back in S5-1 has no effect, and `lines` paints the lanes instead;
- notches clustered at the seconds' rollover in S0-1: the measurement showed they aren't (MEASURED.md), so their positions are *illustration*.

**Cousins elsewhere:** a lane in a pool with a swimmer reaching buoys (*Why3* part 13), there proof goals per length; here the pool is the setting and no swimmer races. A clock that runs backwards appears nowhere earlier in this series; two clocks that disagree (*Spawn and Await*) are about time between machines, not a torn read.
