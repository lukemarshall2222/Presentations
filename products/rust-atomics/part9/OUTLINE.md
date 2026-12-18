# Someone Is Waiting *(working title)*
### Building a mutex, a condition variable and a reader-writer lock in Rust, and making each one cheaper by noticing who is asleep

*An outline for one video on Chapter 9, "Building Our Own Locks", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 148–171 (printed pp. 147–170), including Figures 9-1 and 9-2, read from the page images. Tags like *[p. 150]* are PDF pages, for the builder only. Every listing was compiled, and every lock run, with rustc 1.98.1, edition 2024 (`../check/check.py`, cases `c9_*`: 20/20 match). The source's wait and wake functions come from a third-party package; here a small module wrapping macOS's own wait-on-address and wake-by-address calls, with the same signatures, is pasted into each case, so every lock really runs on this laptop. Timings, counts and the script that reruns them are in `check/MEASURED.md` and `check/measure.py`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing", "figure" or a page number, names no people, publications, packages or tools, and promises no sequel. A spin lock, a guard, compare-and-exchange, release and acquire, and happens-before are each recapped in one sentence where used. The laptop is only ever "this laptop" (an Apple M4 Pro, for the builder).
- **The wait and wake functions are introduced as what they are:** "three small functions that wrap the operating system's wait and wake" (S1.1, a short card). The module that defines them (`mod wait_wake` at the top of every case) is cropped out of every listing; the package the source uses is never named.
- **Code is exact.**
  - Every listing is cropped consecutive lines of a `c9_*` case. The listings use `MutexGuard<'_, T>`, `ReadGuard<'_, T>` and `WriteGuard<'_, T>` where the source writes `MutexGuard<T>`: rustc 1.98.1 warns about the printed form (Appendix A.3).
  - Code is at least 26 px. Long methods (`RwLock::write` in S7.9, 30 lines) are split across two cards, never shrunk.
- **Measurements are this laptop's.** Every timing and count carries *measured on one ARM64 laptop, rustc 1.98.1*. None of the source's own figures (from other machines) is shown or spoken. Anything drawn that isn't real output is labelled *illustration*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S3.4, S6.3, S7.8), each with the 4-second countdown ring. During a countdown nothing moves but the ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. No device is used twice; the only repeats are the recurring elements below and one named callback (S8-1 to S0-1 and S3-2).
- **Animation sources.**
  - Three slides adapt a gallery scene from `JS_ANIMATION_CAPABILITIES.md`, each once, with a meaning unlike its earlier uses: T04 Glass (S2-4), M03 Snap (S3-4), D06 Race (S4-4).
  - Every other slide is invented here, built with three.js, D3, Matter.js, Rapier, Rough.js or plain SVG, and says which.
  - three.js, R3F, drei, postprocessing, `@remotion/three`, D3, Matter.js, Rapier and Rough.js are installed in the shared `node_modules` the Rust Atomics parts link to.
- **The world is an indoor ice rink through one evening,** used lightly. Where the code or a count explains itself, it carries the slide.
  - A **skater** is a thread, drawn from above as a coloured disc with a short blade line, in the thread colours. No faces, no real rink, club or skater is named.
  - **The competition ice** is the mutex: one skater at a time. **The gate** in the boards is where a skater locks and unlocks.
  - **The dressing room** is sleep. A skater who goes there is out of the way and costs nothing, but getting back out takes time.
  - **The PA booth** is the operating system. Every call to wait or wake lights its microphone and adds one to the booth's **call tally**. It has no announcer drawn: it's a booth, not a person.
  - **Loops traced at the gate** are spinning.
  - **The public session** is read-locking: many skaters on the ice at once. **The ice resurfacer** is the writer: it needs the ice empty.
  - **Skate guards left on the gate ledge** mean *someone is waiting*: the mutex's state 2, and later the reader-writer lock's odd bit.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:
  - `flannel`: asleep in the warm dressing room, out of the way (S1-1);
  - `blur`: the zero that no longer says whether anyone is waiting (S3-3);
  - `scale`: seventy times, made visible (S3-6);
  - `liquidContours`: a reader count that never sits still (S7-5);
  - `tint`: an odd state, the whole lock in the colour of a waiting writer (S7-8).

---

## 0. Production frame

- **Target runtime:** about 20 min (about 16,100 characters of narration at about 14 a second, plus three pauses and short gaps). 9 sections, 40 beats. If it must split, the natural cut is after S4: "A mutex that sleeps" (S0–S4, about 9 min) and "Condition variables and reader-writer locks" (S5–S8, about 11 min), given a one-line recap of wait, wake and the three-state mutex.
- **Audience:** has used `Mutex`, `Condvar` and `RwLock` from the standard library, knows what an atomic and a memory ordering are, and wants to see how such locks are built and what makes one fast.
- **Thesis:** a lock that sleeps needs the operating system, and asking it is the slow part. Every lock here starts simple and correct; every improvement comes from one idea: keep a note of whether someone is waiting, so you only call when someone will answer. Spinning first is a gamble that depends on the machine.
- **One-line answer:** only wake someone if someone is waiting.

**Terminology** (say each once, where it first appears): wait, wake one, wake all; spurious wake-up; system call; kernel; mutex state (unlocked, locked, locked with waiters); contended, uncontended; spin loop hint; cache line (in passing); condition variable, notify one, notify all; lost signal; overflow; thundering herd; requeue; reader-writer lock, read lock, write lock; writer starvation.

**Palette and roles:** the Rust series' kit.
- **Base:** ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types teal, values gold, functions blue, errors red, successful runs green.
- **Threads:** main cream #f3efe6, A orange #e08a5b, B blue #6aa9ff, others slate #9aa3b5.
- **Orderings,** as in the memory-ordering video: relaxed slate #9aa3b5, release gold #ffbf5e, acquire green #5fd99a. (No sequentially consistent operation appears in this video.)
- **Rink:** ice #d9e8f1 at low opacity on the dark ground, with faint blade scratches; boards #3a4250 with a pale top rail; the resurfacer teal #4fd1c5.
- **Waiting:** rose #f28cb1, for everything that records *someone is waiting*: the skate guards, the state 2, the count of waiters, the odd bit, the writers' counter.
- **System calls:** the PA booth's microphone lamp and call tally in coral #ff8a7a.

**Recurring elements:**
1. the Rust code card, the terminal card, the compiler message card and the countdown ring;
2. **the scoreboard:** each atomic variable is a panel on the rink's scoreboard, its value in pale LED digits on black (`state`, then `counter`, `num_waiters`, `writer_wake_counter`). When a value changes, its digits change; nothing else on the scoreboard moves;
3. **the rink plan:** the ice from above, with the gate, the dressing-room door and the PA booth;
4. **the PA booth and its call tally:** every wait or wake call lights the microphone lamp and adds one to the tally;
5. **thread lanes:** one horizontal track per thread, for the happens-before charts (S3.5, S5.4) and races (S6.2).

### Pause beats (4 s each)
1. **S3.4:** a thread wakes up in the three-state mutex and finds it unlocked. Why can't it take the lock by setting the state to one? *(It can't know whether others are still asleep. With a one, its unlock would skip the wake-up and they'd sleep forever. So after waiting it always sets two.)*
2. **S6.3:** a condition variable that counts how many threads may wake. One thread waits; another calls notify one; before the first wakes, a third thread calls wait. What happens? *(The newcomer takes the permission and returns at once; the first wakes, finds none, and sleeps again.)*
3. **S7.8:** the reader-writer lock's state is twice the readers, plus one if a writer waits. The state is seven. How many readers, and can another join? *(Three readers, and no: seven is odd, so a writer is waiting.)*

---

## S0. Cold open (~0.6 min)

**S0.1: Calling nobody** *[pp. 154–155]*
> One thread locks a mutex and unlocks it again, five million times. Nobody else is around. It takes about six hundred milliseconds. Add one small piece of bookkeeping, and the same loop takes about eight. Seventy times faster. The slow version asked the operating system, five million times, to wake up a thread that wasn't there. The fast one remembered that nobody was waiting.

- *On screen:*
  - two terminal cards, from `c9_bench1_basic` and `c9_bench1_3state`: `locked 5000000 times in 605.90175ms` and `locked 5000000 times in 8.466542ms`;
  - label *measured on one ARM64 laptop, rustc 1.98.1; ten runs each: 601–635 ms and 8.2–16.6 ms*.

*Animation, slide S0-1 · Calls to an empty room* *(invented, SVG)*
- The rink plan's first appearance: empty ice, the gate, the dressing-room door standing open on an empty room, and the PA booth.
- One orange skater crosses the gate onto the ice and back, so fast it is a flickering arc. Each time it leaves, the PA booth's lamp flashes coral and its call tally climbs, until on "five million times" it reads 5,000,000 beside a clock stopped at 606 ms. The dressing room stays empty the whole time.
- On "remembered", the run repeats beside it. The tally never moves from 0, and the clock stops at 8.4 ms.

**S0.2: Title**
> So let's build our own locks, and teach each one to notice when someone is waiting.

- *On screen:* "Someone Is Waiting"; subtitle "building a mutex, a condition variable and a reader-writer lock in Rust".

*Animation, slide S0-2 · Cut into the ice* *(invented, SVG)*
- A fresh, unmarked sheet of ice fills the frame. A blade path writes the title as one continuous cursive cut, the line drawn on along its length, with a faint spray of ice at the moving tip.
- The subtitle settles below in plain type. One pair of rose skate guards is set down on the ledge at the frame's edge, and stays.

## S1. Wait and wake (~1 min)

**S1.1: Sleep, don't spin** *[p. 148]*
> A spin lock waits by asking again and again, and burns a whole processor core doing it. A real lock should put a waiting thread to sleep. Only the operating system can do that, so we need its help, and it comes as three small functions. The first is wait. It takes an atomic thirty-two-bit integer and a value. It goes to sleep only if the atomic still holds that value. If it doesn't, wait returns at once.

- *On screen:* a short card, *three small functions that wrap the operating system's wait and wake*, with their signatures as used: `wait(&AtomicU32, u32)`, `wake_one(&AtomicU32)`, `wake_all(&AtomicU32)`. Under `wait`: *sleeps only if the value is still what you expected*.

*Animation, slide S1-1 · Into the warm* *(invented, SVG, with `flannel`)*
- A blue skater stops at the gate and looks up at the scoreboard's `state` panel. It reads 1, the number the skater expected, so the skater turns and glides through the dressing-room door.
- Inside, the room takes on the soft weave of `flannel`, and the skater's disc dims and settles on a bench: asleep, out of the cold, costing nothing.
- On "if it doesn't", a second try: the panel flips to 0 just as another skater reaches the gate. That skater never leaves the rink side.

**S1.2: Wake one, wake all** *[p. 148]*
> The other two wake threads that are asleep on the same atomic. Wake one wakes a single thread. Wake all wakes every one of them. You call them just after changing the value. Wait can also return by itself, with nobody waking it, so whoever calls it has to check the value again afterwards, and maybe wait again. These three are all we'll use. They only work on thirty-two-bit atomics, the one size every major operating system supports.

- *On screen:* *wake one: one sleeper*; *wake all: every sleeper*; *wait may return for no reason: check again*; *32-bit atomics only*.

*Animation, slide S1-2 · Benches* *(invented, Matter.js)*
- The dressing room in side view: three benches, five sleeping skaters drawn as soft-bodied discs resting on them (baked, seeded).
- On "wake one", the PA booth's lamp flashes and a single disc is lifted off its bench by an upward impulse and rolls towards the door.
- On "every one", the lamp flashes again and all the remaining discs spring up together and jostle in the doorway.
- On "by itself", the scene resets to sleepers. One disc twitches with no lamp lit, rolls a little way, checks the scoreboard through the door, and rolls back onto its bench.

## S2. A mutex that sleeps (~2.1 min)

**S2.1: Same shape as a spin lock** *[pp. 148–150]*
> First, a mutex. It starts out just like a spin lock: a state, and the value it protects, inside an unsafe cell. But the state is now an atomic thirty-two-bit integer, not a boolean, so we can wait on it. Zero means unlocked, one means locked. We promise it's safe to share between threads, as long as the value can be sent between threads. And lock hands back a guard, which gives access to the value and unlocks the mutex when it's dropped.

- *On screen:* `c9_mutex_basic`, cropped: `pub struct Mutex<T> {` … `}` with its doc comments `/// 0: unlocked` and `/// 1: locked`; `unsafe impl<T> Sync for Mutex<T> where T: Send {}`; `pub struct MutexGuard<'a, T> { mutex: &'a Mutex<T>, }`. The `Deref` and `DerefMut` impls appear small and dimmed beside it, labelled *as for the spin lock*.

*Animation, slide S2-1 · One lamp becomes thirty-two* *(invented, three.js)*
- A single round lamp, the spin lock's `bool`, hangs over the gate: lit for locked, dark for unlocked.
- On "thirty-two-bit", the lamp splits along its rim into thirty-two small square lamps in a row, a 32-bit word, which then fold up into the scoreboard's first panel, `state`, showing `0`.
- On "Zero" and "one", the panel shows each in turn; the thirty-two little squares show the same value in binary along its lower edge for a moment, then fade.

**S2.2: Lock: swap, or sleep** *[p. 150]*
> To lock it, swap in a one, with acquire ordering. If the old value was zero, it was unlocked, and now it's ours. If it was already one, call wait, with one as the expected value. Wait checks the state again itself, at the very moment it goes to sleep. If the lock was released in between, the state isn't one any more, and wait returns straight away. So a wake-up can't slip through that gap.

- *On screen:* `c9_mutex_basic`, the `lock` method:
  ```rust
  pub fn lock(&self) -> MutexGuard<'_, T> {
      // Set the state to 1: locked.
      while self.state.swap(1, Acquire) == 1 {
          // If it was already locked..
          // .. wait, unless the state is no longer 1.
          wait(&self.state, 1);
      }
      MutexGuard { mutex: self }
  }
  ```

*Animation, slide S2-2 · A door that reads the board* *(invented, SVG)*
- The dressing-room door is drawn with a small window that looks straight at the `state` panel.
- A skater swaps in a one, sees a one come back, and walks to the door. As the door swings shut behind it, the window checks the panel: 1, so it latches.
- Replay with a gap: while the skater is still walking, the panel flips to 0. This time the door, glancing through its window as it closes, bounces back open, and the skater turns round without ever sitting down.

**S2.3: Unlock: store zero, wake one** *[pp. 150–151]*
> Unlocking stores a zero, with release ordering, and then calls wake one. Without that call, a sleeping thread would never hear that the lock is free. Why only one? Because only one thread can take the lock. That one will wake the next when it unlocks, and so on. Waking all of them would only disappoint the rest. And the thread that's woken isn't promised the lock. Another one might grab it first.

- *On screen:* `c9_mutex_basic`, `impl<T> Drop for MutexGuard<'_, T>`, with its comments `// Set the state back to 0: unlocked.` and `// Wake up one of the waiting threads, if any.`

*Animation, slide S2-3 · A tap on one shoulder* *(invented, SVG)*
- Four sleepers on the benches in a row, each with a small shoulder dot.
- The skater on the ice leaves through the gate, the panel goes to 0, and the PA lamp lights once: a single tap lands on the first sleeper's shoulder dot. That one rises, goes out, takes the ice, and on leaving taps the next shoulder. The taps pass down the row, one per unlock.
- On "grab it first", the last tap lands, but a slate skater who was never asleep is already at the gate and steps onto the ice. The woken skater arrives to find the panel at 1 and turns back towards the bench.

**S2.4: Correct without them** *[p. 151]*
> Here's a useful way to look at it. Delete the calls to wait and wake, and what's left is exactly our spin lock: still correct, just wasteful. Wait can return for no reason, so the code never relies on it. The state does all the real work. Wait and wake don't make the lock safe. They're an optimization, a very important one, so that waiting threads don't burn the processor.

- *On screen:* the `lock` loop and the `drop` body side by side, the `wait(...)` and `wake_one(...)` lines struck through in slate; beside them, the spin lock's own loop, three lines from the series' spin-lock case `c4_minimal` (lines 16–18): `while self.locked.swap(true, Acquire) {` / `std::hint::spin_loop();` / `}`, labelled *the spin lock, for comparison*.

*Animation, slide S2-4 · Clear ice* *(T04 Glass, three.js)*
- A block of rink ice stands on the boards' rail, frosted white, with something dark and indistinct inside. Behind it, the boards' stripes are blurred.
- On "Delete the calls", the frost clears (`roughness` from 0.55 to 0.03, `transmission` on), and the stripes behind it bend sharply through the block.
- Inside, plainly visible now, is the spin lock's single lamp from S2-1, still working: lit, dark, lit. Two frost-white tags that had been stuck to the outside, *wait* and *wake*, peel away and drift off. The block still holds.

## S3. Only call if someone is waiting (~3.2 min)

**S3.1: The expensive part** *[p. 151]*
> But it's an expensive optimization. Wait and wake can be system calls: calls into the operating system's kernel, which are slow next to an atomic operation. Locking already avoids that. When the mutex is free, the swap succeeds and wait is never called. Unlocking doesn't. It calls wake one every time, even with nobody asleep. On this laptop, one thread locking and unlocking five million times made five million calls to wake, and not a single call to wait.

- *On screen:* from `c9_count_calls` (the same mutex with a counter in each function; identical in five runs): *two states, one thread, 5,000,000 locks: 0 wait calls, 5,000,000 wake calls*. Label *measured on one ARM64 laptop*.

*Animation, slide S3-1 · Two distances* *(invented, D3)*
- A long horizontal axis across the rink plan, D3 `scaleLog` from 1 ns to 1 µs, drawn as the length of the rink's straight.
- One small orange step marks *a lock and an unlock, nobody waiting: about 1.7 ns*. A long coral walk, from the gate all the way round to the PA booth and back, marks *one call to wake, nobody there: about 120 ns* (both from MEASURED.md: 8.4 ms and 606 ms over 5,000,000).
- On "five million calls", the coral walk repeats, faster and faster, and the booth's tally runs up to 5,000,000 while its *wait* tally stays at 0.

**S3.2: A third state** *[pp. 151–152]*
> To skip that call, the mutex has to know whether anyone is waiting. So split locked in two. Zero: unlocked. One: locked, nobody waiting. Two: locked, and threads are waiting. To lock, first try compare-and-exchange, which changes the value only if it's still what you expect: from zero to one. If that works, the lock was free, and nobody can be waiting. If not, swap in a two, and wait while the old value isn't zero. Getting a zero back from that swap means you've just taken the lock.

- *On screen:* `c9_mutex_3state`: the struct's doc comment, `/// 0: unlocked` / `/// 1: locked, no other threads waiting` / `/// 2: locked, other threads waiting`; then the `lock` method:
  ```rust
  pub fn lock(&self) -> MutexGuard<'_, T> {
      if self.state.compare_exchange(0, 1, Acquire, Relaxed).is_err() {
          while self.state.swap(2, Acquire) != 0 {
              wait(&self.state, 2);
          }
      }
      MutexGuard { mutex: self }
  }
  ```

*Animation, slide S3-2 · Guards on the ledge* *(invented, Matter.js)*
- The gate in side view, with its ledge. The `state` panel shows 1: an orange skater is on the ice.
- A blue skater arrives, finds the gate shut, and before heading to the dressing room unclips its rose skate guards and drops them on the ledge. They fall, tumble and settle (Matter.js, baked, seeded). At the moment they land, the panel turns to 2, in rose.
- When the ledge is bare, the panel reads 1; with guards on it, 2. On "taken the lock", the blue skater comes back, the orange one has gone, and its swap brings back a zero: it steps on and leaves its guards on the ledge, and the panel reads 2.

**S3.3: Unlock: look at what you replaced** *[p. 152]*
> Unlocking now swaps in a zero and looks at what it replaced. Only if that was a two does it call wake one. But notice what the zero has just thrown away. Once the state is zero, it no longer says whether anyone is still asleep.

- *On screen:* `c9_mutex_3state`, `impl<T> Drop for MutexGuard<'_, T>`: `if self.mutex.state.swap(0, Release) == 2 { wake_one(&self.mutex.state); }`.

*Animation, slide S3-3 · Out of focus* *(invented, SVG, with `blur`)*
- The panel shows 1, the ledge bare. The skater leaves: swap, a 1 comes back, the panel turns 0, and the PA booth stays dark.
- The panel shows 2, guards on the ledge. The skater leaves: a 2 comes back in the skater's hand, and the booth lamp lights once.
- On "thrown away", the panel reads 0, and the guards still lying on the ledge go soft and then unreadable under `blur`: there may still be sleepers, but nothing on the scoreboard says so any more.

**S3.4: Two, not one, and a pause** *[p. 152]*
> That leads to a puzzle. A thread wakes up and finds the lock free. Why can't it take it by setting a one, the way the compare-and-exchange at the top does? {pause} Because it doesn't know who else is still asleep. If it writes a one, its own unlock will skip the wake-up, and the others sleep forever. So after waiting, it always sets two. That's also why the compare-and-exchange sits outside the loop.

- *On screen:* the question, *woken, lock free: why not set 1?*; after the answer, the swap line `while self.state.swap(2, Acquire) != 0 {` underlined in rose.

*Animation, slide S3-4 · The plank that says one* *(M03 Snap, Matter.js)*
- A plank bridge spans the dressing room, every plank a moment where the state said 2. Three sleeping skaters rest on it as boxes.
- **Countdown: the bridge and its three sleepers, still.**
- On "writes a one", the newest plank is relabelled 1 and its link to the next lets go, in the middle. The bridge sags and the three sleepers slide off into a dark gap below, labelled *never woken*.
- On "always sets two", the scene rewinds: the plank is relabelled 2, the link holds, and the bridge carries all three.

**S3.5: Where the order comes from** *[pp. 152–153]*
> So a thread that had to wait wakes someone when it unlocks, needed or not. With four threads fighting over it, there were about two and a half wakes for every wait. That's fine. The case that matters most is no contention, and there, neither function is called. And look at what puts the two threads in order. The unlocking swap is release, the locking swap is acquire, and seeing the zero connects them. The wake and the wait connect nothing. They only save time.

- *On screen:*
  - Figure 9-1, redrawn on the thread lanes: thread A *compare-exchange 0 → 1 (acquire)*, *access data*, *swap 2 → 0 (release)*, *wake_one*; thread B *compare-exchange sees 1*, *swap 1 → 2 (acquire)*, *wait*, *swap 0 → 2 (acquire)*, *access data*, *swap 2 → 0 (release)*, *wake_one*; one solid arrow from A's release swap to B's acquire swap.
  - *four threads, 5,000,000 locks each: 76,929–110,888 waits, 196,916–273,354 wakes* (`c9_count_calls`, five runs).

*Animation, slide S3-5 · Sticky notes* *(invented, SVG)*
- The two lanes are drawn box by box. The *wait* and *wake_one* boxes are pale yellow paper notes, pinned on top of the chart rather than part of it.
- A thin dashed thread runs from A's *wake_one* note to B's *wait* note.
- On "connect nothing", both notes lift off the chart and float away with their dashed thread. What's left is the gold-to-green arrow from *swap 2 → 0 (release)* to *swap 0 → 2 (acquire)*, still holding the two lanes in order.

**S3.6: Seventy times** *[pp. 154–155]*
> Now measure it. The benchmark locks and unlocks five million times on one thread. Black box makes the compiler assume something else might use the mutex, so it can't delete the loop. Two states: about six hundred milliseconds. Three states: about eight. Each needless wake cost about a hundred and twenty nanoseconds. That part depends on the operating system. Some wake functions keep their own records and skip the kernel when nobody's waiting. There, the third state saves much less.

- *On screen:*
  - `c9_bench1_basic`'s `main`, exactly as compiled: `let m = Mutex::new(0);` / `std::hint::black_box(&m);` / the timed `for _ in 0..5_000_000 { *m.lock() += 1; }` / `println!("locked {} times in {:?}", *m.lock(), duration);`.
  - Results, ten runs each: *two states 601–635 ms (median 606)*; *three states 8.2–16.6 ms (median 8.4)*.
  - Small: *some operating systems' wake functions skip the kernel when nobody waits; there the difference is small (not measured here)*.

*Animation, slide S3-6 · Blown up to size* *(invented, SVG, with `scale`)*
- Two horizontal bars on one linear axis: *two states*, 606 ms, across most of the frame; *three states*, 8.4 ms, a sliver at the left edge.
- On "about eight", the sliver's own frame is lifted out and enlarged with `scale` by exactly 606 / 8.4 ≈ 72 times, until it is as long as the first bar. Its axis ticks, enlarged with it, now read 0–8 ms where the other's read 0–600 ms.
- On "much less", a third bar is sketched beside them in dashed slate, nearly as short as the second, tagged *illustration: a wake that skips the kernel*.

## S4. Spin a little first (~2.2 min)

**S4.1: A short wait is cheaper spun** *[pp. 153–154]*
> Can we do better when threads do compete? Going to sleep and waking up again takes time. If the lock is about to come free, spinning is cheaper. That happens when the thread holding it is running on another core, and holds it only briefly, which is very common. So spin for a short while, and only then sleep. The fast path stays exactly as it was, one compare-and-exchange. If that fails, a separate function, lock contended, takes over.

- *On screen:* `c9_mutex_spin`'s `lock`, with its comment `// The lock was already locked. :(` and the call `lock_contended(&self.state);`.

*Animation, slide S4-1 · Loops at the gate* *(invented, three.js)*
- The gate in 3D, seen from low over the ice. A blue skater arrives while the gate is shut and, instead of leaving, skates small tight loops beside it. Each loop is cut into the ice as a fine groove, and a counter beside it ticks *1, 2, 3 …*.
- First run: on loop 23 the gate opens and the skater goes straight through, never having left the rink side.
- Second run: the count reaches 100, the loops stop, and the skater heads for the dressing room. The hundred grooves stay in the ice, overlapping into a bright ring.

**S4.2: Look, don't grab** *[pp. 154–155]*
> Inside, it spins up to a hundred times, with the spin loop hint, but only while the state is one. If it's two, others have already given up spinning, so this thread probably should too. It spins on a plain load, not compare-and-exchange, which asks for exclusive use of the cache line every time. Then one last try, from zero to one, and if that fails, the same loop of swapping in two and waiting. A hundred is a guess. The standard library's own mutex on Linux still uses it.

- *On screen:*
  - `c9_mutex_spin`, `fn lock_contended(state: &AtomicU32) { … }`, all 16 lines.
  - Small: *`#[cold]` on `lock_contended` tells the compiler it's the rare path; `#[inline]` may help small methods* (not used in the listings).
  - Small: *the standard library's Linux mutex, rustc 1.98.1: 100 spins (checked in its machine code)*.

*Animation, slide S4-2 · Look, don't rattle* *(invented, SVG)*
- Three skaters wait at three points along the boards, all watching the `state` panel. One just looks: the panel stays crisp for everyone.
- Then one of them rattles the gate instead, compare-and-exchange: each rattle snatches the panel towards that skater, and the other two lose sight of it, their sight lines breaking, until it swings back. Every rattle repeats it.
- On "If it's two", rose guards are already on the ledge when a new skater arrives. It skips the loops entirely and heads straight for the dressing room.

**S4.3: Four threads** *[p. 155]*
> Does it help? Test it with four threads, each locking five million times: an extreme case, where the lock is held for almost no time at all. The two-state mutex needs between four and five seconds. Three states: about a hundred and forty milliseconds. And with spinning, about a hundred and sixty. Slower. I ran them in twelve alternating pairs, and spinning lost every time.

- *On screen:*
  - `c9_bench4_basic`'s `main`, cropped to the `thread::scope` block.
  - Results: *two states, ten runs: 4.23–5.10 s*; then the twelve pairs from MEASURED.md, three states 122–150 ms and spinning 150–168 ms.
  - Label *measured on one ARM64 laptop; every run counted all 20,000,000*.

*Animation, slide S4-3 · Twelve pairs* *(invented, D3)*
- A D3 dot plot with twelve rows, one per pair, and a linear time axis from 100 to 180 ms.
- Row by row, a cream dot lands for *three states* and an orange dot for *spinning*, joined by a thin line. In every row the orange dot lands to the right.
- On "lost every time", the twelve joining lines all light at once, every one pointing the same way. The two-state result appears off the axis to the right as an arrow labelled *4.2–5.1 s*.

**S4.4: No right number** *[pp. 154–155]*
> So try other limits: no spinning, ten, a hundred, a thousand, ten thousand. Run after run, the order changes. Not spinning at all usually comes first, and on average, the most spinning burned the most processor time. On another machine, or with another program, spinning can win. Whether it helps depends on the hardware, the operating system and the workload. There's no single right number. Measure it, where it runs.

- *On screen:* `c9_spin_sweep`'s five runs (wall time, ms): spin limit 0 / 10 / 100 / 1,000 / 10,000: 124.7 / 138.6 / 148.3 / 142.5 / 192.4; 125.8 / 130.3 / 125.1 / 155.5 / 164.4; 111.8 / 151.5 / 153.4 / 156.7 / 140.7; 105.4 / 137.9 / 159.7 / 137.6 / 160.2; 134.8 / 138.4 / 153.2 / 176.0 / 167.3. CPU time, averaged over the five runs: *0: 275 ms; 10: 299; 100: 342; 1,000: 353; 10,000: 404*. Label *measured on one ARM64 laptop*.

*Animation, slide S4-4 · The order keeps changing* *(D06 Race, D3)*
- Five horizontal bars, one per spin limit, sorted fastest at the top. Each run of the sweep is one stage of the race: the bars grow to that run's times and re-rank, averaging ranks over 13 frames as in the gallery scene.
- Across the five runs, *0* holds the top four times and drops to second once; *100* climbs from fourth to first and falls back; *10,000* is last three times. The middle three swap places at every stage.
- After the last run, a thin strip under each bar fills with its CPU time averaged over the five runs: about 275 ms for *0*, rising to about 405 ms for *10,000*.

## S5. A condition variable (~2.9 min)

**S5.1: Wait until it's true** *[p. 156]*
> Next, a condition variable. It's used with a mutex, to wait until the protected data is what you need. Its wait method unlocks the mutex, sleeps until it's signalled, and locks the mutex again. Notify one signals one waiting thread. Notify all signals all of them. And it may wake up for no reason. The hard part is not missing a signal that arrives just after you unlock, but before you're asleep.

- *On screen:* *`wait(guard)`: unlock, sleep until signalled, lock again*; *`notify_one`, `notify_all`*; *a signal in the gap must not be lost*.

*Animation, slide S5-1 · Sketch of a missed call* *(invented, Rough.js)*
- A hand-drawn version of the scene, because this is the version that doesn't work. A skater holds the gate key, checks a board reading *ice: not ready*, hands the key back, and walks the corridor towards the dressing room.
- Halfway along the corridor, the PA lamp is sketched flashing: *ice ready!* The skater is in the corridor, neither at the gate nor asleep, and the call passes by unheard.
- The skater sits down in the dressing room and sleeps on, under a pencilled *lost*. The sketch is tagged *illustration*.

**S5.2: A number that changes** *[p. 156]*
> Our wait function avoids that by checking a value. So give the condition variable a value to check: a counter that every notification changes. Notify one adds one to the counter, then wakes one thread. Notify all adds one, then wakes them all. Relaxed ordering, for now. We'll come back to that.

- *On screen:* `c9_condvar`: `pub struct Condvar { counter: AtomicU32, }`, `Condvar::new`, `notify_one` and `notify_all`.

*Animation, slide S5-2 · The call number* *(invented, three.js)*
- A second panel lights on the scoreboard beside `state`: `counter`, reading 41.
- On "every notification", each flash of the PA lamp adds one: 42, 43. On "wakes one", one sleeper's disc lifts; on "wakes them all", every disc lifts.
- The new panel is shown at an angle in 3D for a moment, so its back can be seen: it is wired to the PA booth, not to the gate.

**S5.3: Read, unlock, wait, lock** *[p. 157]*
> Waiting takes the mutex guard, as proof that the mutex is locked, and gives one back. First, read the counter. Then unlock, by dropping the guard, but keep a reference to the mutex. Then wait, but only if the counter still holds the value we read. If any notification came in since, it has changed, and we don't sleep. Afterwards, lock the mutex again, and return the new guard.

- *On screen:* `c9_condvar`, `pub fn wait<'a, T>(&self, guard: MutexGuard<'a, T>) -> MutexGuard<'a, T> { … }`, all 13 lines, with its comments. Small: *`guard.mutex` is a private field: define this in the same module, or make the field `pub(crate)`*.

*Animation, slide S5-3 · The number goes with you* *(invented, SVG)*
- The gate scene again, in clean lines this time, the counterpart of S5-1's sketch. The skater reads `counter: 42` and holds up a small card with *42* on it before handing back the key.
- In the corridor, the PA lamp flashes, and the panel turns to 43.
- At the dressing-room door, the skater compares the card with the panel: 42 against 43. Different, so the skater turns straight back to the gate to lock the mutex again. The card is dropped. Nothing was missed.

**S5.4: Why relaxed is enough** *[pp. 157–158]*
> Is relaxed enough? While we hold the mutex, nobody can change the data, so earlier notifications don't matter. What matters is a thread that locks the mutex after we unlock it, changes the data, and notifies. Our unlock happens before its lock. So our read of the counter, before the unlock, can't see its increment, after the lock. And then wait sees either the old value and sleeps until it's woken, or the new one, and doesn't sleep. Either way works.

- *On screen:* Figure 9-2, redrawn on the thread lanes: thread A *lock*, *check data*, *load 0 from counter*, *unlock*, *wait()*, *lock*, *check data*, *unlock*; thread B *lock*, *modify data*, *unlock*, *increment counter 0 → 1*, *wake_one()*; arrows from A's *unlock* to B's *lock*, and from B's *unlock* to A's second *lock*.

*Animation, slide S5-4 · Two endings* *(invented, SVG)*
- The chart draws itself down to A's *wait()*. There the lane forks into two panels side by side.
- Left: *wait sees 0*: a sleeper disc, and B's *wake_one* draws a line across that lifts it.
- Right: *wait sees 1*: no sleep, and A's lane runs straight on to *lock*.
- Both panels end at the same *check data* box, which ticks green in both. Above the fork, the arrow from A's *unlock* to B's *lock* glows: the one guarantee that keeps the first load from seeing the 1.

**S5.5: Exactly round** *[pp. 157–160]*
> What if the counter overflows? After about four billion notifications, it's back where it started. So if exactly that many arrive between reading the counter and calling wait, the thread will sleep when it shouldn't. A thread held up for that long means the program is already badly stuck. And where wait accepts a timeout, a few seconds is enough to remove even that risk.

- *On screen:* *2³² = 4,294,967,296 notifications, exactly, between the load and the wait*; *with a timeout of a few seconds: no risk at all*.

*Animation, slide S5-5 · Once round the dial* *(invented, three.js)*
- The `counter` panel's digits roll into a ring: a large dial in 3D, numbered 0 to 4,294,967,295 at sparse intervals, with the reading 42 under a fixed marker.
- The waiting skater's card reads 42. Between the card being written and the skater reaching the door, the dial spins once, all the way round, blurring with speed, and stops exactly on 42 again.
- The door compares: 42 and 42. It latches. A small stopwatch beside it, labelled *timeout*, then reaches its few seconds and opens the door anyway.

**S5.6: Asleep for a second** *[p. 159]*
> Here's the test. One thread waits until the value is at least a hundred. Another sleeps for a second, sets it to a hundred and twenty-three, and notifies. The test counts how often wait returns. Fewer than ten passes, since a few unprompted wake-ups are allowed. A condition variable that never really slept would still give the right answer, by spinning. Here, the test passed every time, and wait returned exactly once. It slept through the whole second.

- *On screen:* `c9_condvar_test`, the `#[test] fn test_condvar()` listing, its `assert!(wakeups < 10);` and comment. Terminal: `test test_condvar ... ok`. Label *ten runs: passed every time; wake-ups: 1 in every run*.

*Animation, slide S5-6 · One bump in a flat line* *(invented, D3)*
- A D3 time axis from 0 to 1.2 s. The main thread's activity is drawn as a line: high while it locks and checks, then flat along zero.
- At 1 s the other thread's write lands, and the line makes exactly one bump: one return from wait. The tally above it reads *wake-ups: 1*, far under a faint ceiling line at 10.
- Under it, a ghosted line labelled *illustration: a condition variable that never sleeps* is a solid comb of bumps across the whole second, its tally spinning past 10.

## S6. A cheaper condition variable (~2.8 min)

**S6.1: Count the waiters** *[pp. 159–161]*
> The same trick makes it cheaper. Waiting can't be avoided: if you're calling wait, you need to sleep. But notifying nobody can. Add a count of waiting threads. Wait adds one before it reads the counter, and takes one away when it wakes. Notify does nothing if the count is zero. It's a u-size, so it can't overflow. And relaxed is still enough, because the waiter adds one while it still holds the mutex.

- *On screen:* `c9_condvar2`, the struct with `num_waiters: AtomicUsize, // New!`, `notify_one` with `if self.num_waiters.load(Relaxed) > 0 { // New!`, and the two `// New!` lines in `wait`. Small: *a u-size can count every byte in memory, so it can count every thread*.

*Animation, slide S6-1 · A count at the door* *(invented, SVG)*
- A third panel lights on the scoreboard, in rose: `num_waiters`, reading 0. It is mounted over the dressing-room door.
- A skater walks in: before reaching the door it reads 1. The skater wakes and walks out: back to 0.
- On "does nothing", a notification comes while the panel reads 0: the PA lamp stays dark and the call tally doesn't move. With the panel at 2, the lamp lights and the tally adds one.

**S6.2: Two for one** *[p. 161]*
> Another cost is waking more threads than needed, since every woken thread fights for the mutex. Look at this race. A thread in wait has read the counter and unlocked, but it isn't asleep yet. Unlocking lets a notifying thread in, which changes the counter and calls wake one. The first thread now won't go to sleep, because the counter changed. And wake one still wakes another thread. One notification, two threads awake.

- *On screen:* three thread lanes: A *read counter*, *unlock*, … *wait: counter changed, returns*; B *lock*, *change data*, *unlock*, *counter + 1*, *wake_one*; C *asleep* … *woken*. Label *illustration*.

*Animation, slide S6-2 · Two at the gate* *(invented, Matter.js)*
- Side view of a narrow gate. A orange skater-disc is still rolling along the corridor, not yet asleep. Disc C, blue, is asleep on a bench.
- The PA lamp flashes once. A's disc, seeing the new number, reverses towards the gate; C's disc is lifted off its bench and rolls towards it too.
- Both arrive at the narrow gate in the same moment and collide (Matter.js, baked). One squeezes through; the other bounces off and rolls slowly back the way it came, *wasted*.

**S6.3: Allowed to wake, and a pause** *[pp. 161–162]*
> One fix is to count how many threads are allowed to wake. Notify one adds one. Wait takes one away, and if there's none to take, it goes back to sleep. Now: one thread is waiting. Another calls notify one. Before the first can wake, a third thread calls wait. What happens? {pause} The newcomer finds a permission waiting, takes it, and returns at once. The first thread wakes, finds nothing, and goes back to sleep. Make that a habit, and some threads never get through. Whether that matters depends on how the condition variable is used.

- *On screen:* *allowed to wake: notify +1, wait −1 (or sleep again)*, tagged *a design described, not built*. The question card. After the answer: *a notification can be taken by a thread that started waiting later, even by the notifier itself*.

*Animation, slide S6-3 · The permission on the hook* *(invented, Rough.js)*
- Drawn with Rough.js, because this design was only described, never built: one pencilled hook by the dressing-room door, and a pencilled sleeper inside.
- The notifier hangs one pencilled permission tag on the hook.
- **Countdown: the tag on the hook, the sleeper in the room, a newcomer at the corridor's start. Nothing moves.**
- On "takes it", the newcomer lifts the tag off the hook on the way past and turns straight back. The sleeper stirs, reaches for the empty hook, and lies down again. A small pencilled *again?* appears over the sleeper on "never get through".

**S6.4: The thundering herd** *[p. 163]*
> Notify all has its own problem. Every thread wakes, and every one of them rushes to lock the same mutex. One wins. The rest go back to sleep. That's called the thundering herd. On this laptop, eight threads woken this way: in ninety-one trials out of a hundred, seven of them went straight back to sleep. There's an argument that waking everyone is a mistake to begin with, and not worth optimizing for.

- *On screen:* from `c9_herd`: *8 threads woken by one notify_all, each then holding the mutex for 200 µs; going back to sleep on the mutex: 7 in 91 of 100 trials (6 in 6, 5 in 1, 3 in 2)*. Label *measured on one ARM64 laptop*.

*Animation, slide S6-4 · Eight at one gate* *(invented, Rapier + three.js)*
- The dressing room and the gate in 3D, from above at an angle. Eight capsule-shaped skaters lie on the benches.
- On "every thread wakes", the PA lamp flashes once and all eight are released together towards the single gate, baked in Rapier with low friction on the ice. They pile into the gate's mouth, shouldering and sliding.
- One gets through. The other seven are slowly pushed back by a kinematic sweep and come to rest on the benches again, each landing with a small rose flash. A tally above reads *back to sleep: 7*, the count taken from the measurement, not from the physics.

**S6.5: Moved while asleep** *[p. 163]*
> To optimize it anyway, some operating systems can requeue. Instead of waking everyone, wake one, and move the rest from waiting on the counter to waiting on the mutex's state, without waking them. They don't even notice. But that has pitfalls. The moved threads must later lock the mutex to the state that says someone is waiting, so the ordinary lock method won't do. And the condition variable has to remember its mutex. That's one reason condition variables usually refuse to be used with two different mutexes.

- *On screen:* *requeue: move sleepers from the condition variable's counter to the mutex's state, without waking them* (*not available through our three functions; not run here*); *the moved threads must lock to state 2*; *so: one condition variable, one mutex*.

*Animation, slide S6-5 · Cards moved between hooks* *(invented, three.js)*
- On the dressing-room wall hang two rows of hooks, one under the `counter` panel and one under the `state` panel. Each sleeper's name card hangs on the counter's row, joined to the sleeper by a fine thread.
- On "requeue", one card is lifted and its skater wakes. The other cards are slid, one by one, along a rail to the state's row. Their threads follow, and the sleepers below don't stir.
- On "remember its mutex", the rail is shown fixed to one particular `state` panel. A second mutex's panel, further along the wall, has no rail reaching it.

## S7. A reader-writer lock (~4.9 min)

**S7.1: Many readers, or one writer** *[pp. 163–164]*
> Last, a reader-writer lock. Write-locking works like a mutex: one at a time. Read-locking lets any number of readers share it. It's the same rule as Rust's references: one mutable reference, or any number of shared ones. So the state now counts the readers. Zero means unlocked. And the largest u-thirty-two, a value no reader count will reach, means write-locked.

- *On screen:* `c9_rwlock1`: `pub struct RwLock<T> { /// The number of readers, or u32::MAX if write-locked. state: AtomicU32, value: UnsafeCell<T>, }`. Small: *`&mut T` ↔ write lock; `&T` ↔ read lock*.

*Animation, slide S7-1 · The public session* *(invented, three.js)*
- The whole rink in 3D, the lights up for a public session. Skaters in several colours come onto the ice one after another, and the `state` panel counts them: 1, 2, 3 … 7.
- In the corner, the teal resurfacer waits with its engine off.
- Session over: the skaters file off and the panel counts down to 0. On "write-locked", the resurfacer rolls out onto the empty ice, and the panel shows `4294967295`, in teal.

**S7.2: Shared means Sync** *[pp. 164–165]*
> Since several readers can use the value at once, it must be Sync as well as Send. Leave that out, and you could share something like a cell between threads. With it, the compiler refuses. And there are two kinds of guard. The write guard gives a mutable reference. The read guard gives only a shared one, so it implements deref, but not deref mut.

- *On screen:*
  - `unsafe impl<T> Sync for RwLock<T> where T: Send + Sync {}`;
  - the compiler message card from `c9_rwlock_sync`, trimmed: ``error[E0277]: `Cell<i32>` cannot be shared between threads safely`` and the note ``required for `RwLock<Cell<i32>>` to implement `Sync` ``;
  - `ReadGuard` with `impl<T> Deref for ReadGuard<'_, T>`; `WriteGuard` with both `Deref` and `DerefMut`.

*Animation, slide S7-2 · Two skates* *(invented, SVG)*
- The two guards are drawn as two skate boots on the bench. The write guard's boot has a scraper clipped to it: it can change the ice. The read guard's boot has nothing clipped on: it can only skate.
- A `Cell` is offered to two read-guard boots at once. The compiler message card slides up between them, and the cell is turned away.

**S7.3: Locking** *[p. 165]*
> To read-lock, use a compare-and-exchange loop to add one to the count, unless it's write-locked. Then, wait. A check panics if the count would reach the write-locked value: too many readers. To write-lock, change zero to the largest value. If the lock is taken, wait. But wait needs the exact value it expects, and the reader count could be anything. So pass it the value that compare-and-exchange just saw.

- *On screen:* `c9_rwlock1`, `read` (18 lines) and `write` (9 lines), with `assert!(s != u32::MAX - 1, "too many readers");` and `wait(&self.state, s);` lit.

*Animation, slide S7-3 · The number on the slip* *(invented, SVG)*
- The resurfacer's driver, shown only as the teal vehicle with its cab light, reads the `state` panel: 3.
- A slip prints from the cab with *3* on it, and the resurfacer waits with that slip clipped to its windscreen. When the panel changes to 4, the slip no longer matches, and the cab light flicks on: the wait has returned.
- Beside it, a reader at the gate tries to add one while the panel shows the teal `4294967295`, and turns away to wait.

**S7.4: Unlocking** *[pp. 165–166]*
> A reader unlocks by taking one away. The last reader out, the one that takes it from one to zero, wakes a writer. Readers never wait on a read-locked lock, so waking one thread is enough. A writer unlocks by storing a zero. It doesn't know who's waiting, more writers or readers, so it wakes them all. And that's a reader-writer lock that works.

- *On screen:* `c9_rwlock1`: `impl<T> Drop for ReadGuard<'_, T>` with `if self.rwlock.state.fetch_sub(1, Release) == 1 {` and `// Wake up a waiting writer, if any.`; `impl<T> Drop for WriteGuard<'_, T>` with `// Wake up all waiting readers and writers.`

*Animation, slide S7-4 · The last one out* *(invented, SVG)*
- Three skaters leave the ice one by one; the panel counts 3, 2, 1. The third skater takes it to 0, and only that one's exit lights the PA lamp, with one line drawn to the resurfacer.
- The resurfacer finishes its pass and leaves, storing 0. This time the lamp throws lines to every waiting figure at once: two other resurfacers and a row of skaters.

**S7.5: A number that never sits still** *[pp. 166–167]*
> Now, the fixes. With many readers coming and going, the count keeps changing. A writer sees two, and by the time it calls wait, it's three. Wait returns at once, and the writer goes round again, looping instead of sleeping. So writers get a counter of their own, changed only when a writer should wake: when the last reader leaves, or a writer unlocks. A writer reads it, checks the lock is still held, and then waits on that. On this laptop, the waste was small, because wait itself is quick here.

- *On screen:* `c9_rwlock2`: the struct with `writer_wake_counter: AtomicU32, // New!`, and the new `write`, its comment `// Wait if the RwLock is still locked, but only if` / `// there have been no wake signals since we checked.` Small: *busy-looping writer, measured: 31–2,245 needless wait calls in up to 2 s (version 1), 34–2,157 (version 2): small and noisy here*.

*Animation, slide S7-5 · Never the same twice* *(invented, SVG, with `liquidContours`)*
- The `state` panel's digits churn: 2, 3, 2, 4, 3, 5 … and the panel's surface runs like water under `liquidContours`, its value never still long enough to read.
- The resurfacer's slip reads 2; the panel is already 3; the cab light flicks on, the slip is reprinted, and it's already wrong again. The loop repeats, fast.
- On "a counter of their own", a new rose panel, `writer_wake_counter`, lights beside it: solid, unchanging, unaffected by the churn. The resurfacer clips that number instead, and its cab light goes dark and stays dark.

**S7.6: The writers' counter** *[p. 167]*
> The last reader adds one to that counter with release ordering, just after leaving, and the writer reads it with acquire. So if a writer sees the new count, it also sees the reader gone, and it can't miss the wake-up. A writer unlocking still can't tell who's waiting. So it bumps the counter and wakes one writer, and wakes all the readers too.

- *On screen:* `c9_rwlock2`: `ReadGuard`'s `drop` with `writer_wake_counter.fetch_add(1, Release); // New!` and `wake_one(&self.rwlock.writer_wake_counter); // Changed!`; `WriteGuard`'s `drop`, four lines, two of them `// New!`.

*Animation, slide S7-6 · Stamped on the way out* *(invented, SVG)*
- The last reader leaves; the `state` panel turns 0. Only after that, in gold, the reader presses the writers' counter: 7 becomes 8, and a small snapshot of the scoreboard with its 0 is stamped onto the new number.
- The resurfacer reads the 8, in green, and the snapshot unfolds in its cab: the empty ice. It cannot see the 8 without also seeing the 0.
- For the writer unlocking: two buttons pressed one after the other, a rose one (one writer) and the PA lamp (every reader).

**S7.7: Never empty** *[pp. 167–169]*
> A common case is many readers and one rare writer, say a thread that refreshes the data now and then. But if readers keep coming, someone always holds a read lock, and the writer never gets in. That's writer starvation. Here, eight threads read over and over, each holding the lock for twenty microseconds. A writer tried to get in. It waited for the whole two seconds of the test, every time, in both versions so far.

- *On screen:* *eight readers, 20 µs each, back to back; the writer tries after 0.1 s; the test stops the readers after 2 s*. Results (`c9_rwlock_measure`, ten trials each): *version 1: 2.000–2.010 s; version 2: 2.000–2.004 s: the writer got in only when the readers stopped*. Label *measured on one ARM64 laptop*.

*Animation, slide S7-7 · No gap in the session* *(invented, D3)*
- A D3 timeline, 0 to 2.1 s, with eight thin reader lanes. Read locks are drawn as short bars, overlapping so that at every instant at least one is held. A strip along the bottom shows the reader count, never once touching zero.
- At 0.1 s, the resurfacer's teal marker arrives at the left edge and stops: *waiting*. It stays there as the bars stream past.
- At 2 s the readers stop, the count strip falls to 0, and only then does the teal bar run across, labelled *waited 2.00 s*.

**S7.8: Odd and even, and a pause** *[p. 168]*
> The fix is to stop new readers as soon as a writer is waiting. That needs one more bit of state. So the state becomes twice the number of readers, plus one if a writer is waiting. Write-locked is still the largest u-thirty-two, which is an odd number. So readers may join only when the state is even. Suppose the state is seven. How many readers hold the lock, and can another join? {pause} Three readers, and no. Seven is three times two, plus one: a writer is waiting.

- *On screen:* `c9_rwlock3`'s doc comment: `/// The number of read locks times two, plus one if there's a writer waiting.` / `/// u32::MAX if write locked.` / `///` / `/// This means that readers may acquire the lock when` / `/// the state is even, but need to block when odd.` The question *state = 7: how many readers? can another join?*; after the answer *7 = 3 × 2 + 1*.

*Animation, slide S7-8 · Odd* *(invented, SVG, with `tint`)*
- The `state` panel shows 6: three skaters on the ice, the gate open.
- On "plus one", a resurfacer pulls up and the panel ticks to 7. The whole rink takes on the resurfacer's teal under `tint`, while rose guards are set on the gate ledge.
- **Countdown: the panel reads 7, three skaters still on the ice, a fourth at the gate. Nothing moves.**
- On "Three readers, and no", the fourth skater turns away from the gate. The panel shows *7 = 3 × 2 + 1* beneath it.

**S7.9: The writer's turn** *[pp. 168–169]*
> Read-locking now checks for even or odd, and adds two. Write-locking changes more. If the state is zero or one, take the lock. Otherwise, make the state odd, so no new readers get in. Then wait on the writers' counter, as long as the lock is still held. A reader unlocking takes away two. If that takes it from three to one, it was the last reader and a writer is waiting, so wake it. Same test as before: the writer got in after fifteen to forty-four microseconds.

- *On screen:*
  - `c9_rwlock3`'s `write` (30 lines), on two cards: its lines 1–21 (*try to lock if unlocked*; *block new readers*) and 22–30 (*wait, if it's still locked*);
  - `ReadGuard`'s `drop`, with `if self.rwlock.state.fetch_sub(2, Release) == 3 {` and its three comment lines.
  - Result, ten trials: *version 3: the writer got in after 14.6–43.9 µs* (against 2 s).

*Animation, slide S7-9 · The gate closes behind them* *(invented, Matter.js)*
- The rink in side view along the gate. A queue of reader discs keeps rolling in through the gate onto the ice.
- On "make the state odd", a barrier drops across the gate. The next readers bump against it and roll back into a small heap (baked, seeded). Those already on the ice carry on and leave one by one: the panel counts 7, 5, 3.
- On "three to one", the last reader's exit lights the rose writers' counter, and the resurfacer rolls on. A stopwatch beside it stops at *15–44 µs*, shown next to S7-7's *2.00 s* bar shrunk to fit.

**S7.10: Room to improve** *[pp. 169–170]*
> Write-unlocking hasn't changed: it still calls wake twice, every time. For a lock that's mostly read, that's fine. A general-purpose one should make writing nearly as cheap as our three-state mutex, and there's room to get there.

- *On screen:* `c9_rwlock3`, `WriteGuard`'s `drop`, its two wake lines lit coral. *For mostly-reading programs: fine. For general use: room to improve.*

*Animation, slide S7-10 · Two calls per pass* *(invented, SVG)*
- The resurfacer finishes a pass and leaves. The PA booth's tally adds two: one rose, one coral.
- It goes out again, and again: each pass adds two, regardless of whether anyone is waiting, and the tally's column grows in pairs.
- Beside it, S0-1's tally for the three-state mutex sits still at 0. A dashed line joins the two: *the gap to close*.

## S8. Close (~0.6 min)

**S8.1: One idea, three times** *[p. 171]*
> Look at what we did. Each lock started simple and correct, with the operating system doing the waiting. Then every improvement came from the same idea: keep track of whether someone is waiting. The mutex got a third state. The condition variable counted its waiters. The reader-writer lock gave writers their own counter, and an odd bit to hold readers back. And spinning first? It depends. Measure it, on your own machine. Only wake someone if someone is waiting.

- *On screen:* three columns, each with its rose marker: **Mutex**: `state` 0 / 1 / **2**; **Condvar**: `counter`, **`num_waiters`**; **RwLock**: **`writer_wake_counter`**, `state` = readers × 2 + **1**. Under them: *spinning: it depends*.

*Animation, slide S8-1 · The tally, again* *(callbacks to S0-1 and S3-2)*
- S0-1's empty rink, with its first tally at 5,000,000 and its second at 0.
- The three rose markers from the video arrive one at a time, each landing on the gate ledge beside S3-2's skate guards: the 2, the count of waiters, the odd bit.
- The last frame: a single skater leaves the ice, glances at the bare ledge, and walks past the PA booth without lighting it. The tally stays at 0.

**Storyboard notes (2026-12-18)**

Storyboarded as one video of 40 scenes, about 22:27 (`storyboard/index.html`, notes in `STORYBOARD_NOTES.md`). The narration is unchanged; only cue markers and a few half-second holds were added. Heavy effects: `flannel` in S0101, `blur` in S0303, `scale` in S0306, `liquidContours` in S0705, `tint` in S0708. Main changes from the animations above: S0502's camera swings behind the scoreboard instead of the panel turning; S0504's lanes run left to right with the fork into two panels below; S0602's gate is seen from above; S0604's seven are swept back to the benches by keyframes after the Rapier bake; S0709's barrier scene is a box beside the 21-line card. If the video must be split, cut after S0404 (at 9:57).

---

## Appendix A: Checks and corrections

**What was compiled and run** (`../check/check.py`, all 20 `c9_*` cases match, 2026-12-18):
- **Locks that run, with fixed output:**
  - `c9_mutex_basic`, `c9_mutex_3state`, `c9_mutex_spin`: four threads, a million increments each, print `4000000` (also 20 further runs each).
  - `c9_condvar`, `c9_condvar2`: the source's test as a program (`value 123 seen; fewer than 10 wake-ups`), then 100,000 items through a queue to four consumers (`sum of items taken: 5000050000`).
  - `c9_rwlock1`, `c9_rwlock2`, `c9_rwlock3`: one writer, four readers; `torn snapshots seen by readers: 0`.
  - `c9_rwlock_sync`: the `E0277` error shown in S7.2.
- **Compiled only by check.py, run by `check/measure.py`:** the six benchmark programs `c9_bench1_*` and `c9_bench4_*`, exactly as on screen; `c9_condvar_test`, the source's `#[test]`, built with `--test`; and four measurement-only programs, never shown as code: `c9_count_calls`, `c9_spin_sweep`, `c9_herd`, `c9_rwlock_measure`.
- **Results:** `check/MEASURED.md`.

**Corrections and differences** (the video follows the compiled and measured results):
1. **The wait and wake functions.** The source uses a third-party package. Every case here uses instead a small module over macOS's `os_sync_wait_on_address` and `os_sync_wake_by_address_any` / `_all`, with the source's signatures. It's cropped from every listing, and the video calls the three functions "three small functions that wrap the operating system's wait and wake".
2. **The benchmarks are this laptop's.** The source's figures came from two Linux machines and a Mac; none is shown.
   - Here, with wake going straight to the kernel, the two-state mutex took about 606 ms and the three-state about 8.4 ms (one thread). That is like the source's Linux results, not its Mac result ("about 50 ms for both"). The source's Mac path went through a C++ library whose wake function keeps its own records and skips the kernel when nobody waits.
   - S3.6 states the general point, that some wake functions skip the kernel by themselves, without naming the platforms or measuring it.
3. **`-> MutexGuard<T>` now draws a warning.** As printed, it compiles with rustc 1.98.1 but warns `hiding a lifetime that's elided elsewhere is confusing` (`mismatched_lifetime_syntaxes`, on by default) and suggests `MutexGuard<'_, T>`. All listings use `'_`, as the spin-lock video does. The same holds for `ReadGuard<'_, T>` and `WriteGuard<'_, T>`.
4. **Spinning was slower here.** Twelve interleaved pairs: three states 122–150 ms, spinning 150–168 ms, spinning slower in all twelve. The spin-limit sweep found no spinning fastest in four runs out of five. The source reports one machine where spinning helped and one where it hurt; S4.3–S4.4 say "it depends" with this laptop's numbers.
5. **"A spin duration of a hundred cycles"** (source's note, p. 155): the loop runs up to a hundred *iterations*, each with a spin-loop hint, not a hundred processor cycles. The video says "a hundred times".
6. **The standard library's spin count**, which the source gives for Rust 1.66, was checked for rustc 1.98.1: its Linux `futex::Mutex::lock_contended` still spins 100 times (disassembled from the installed x86-64 Linux standard library; MEASURED.md).
7. **A wrong method name in the source** (p. 158, describing Figure 9-2): "calls `Condvar::wake_one()`" should be `Condvar::notify_one()`; there is no `wake_one` method. The video's chart says *wake_one()* only for the function call inside `notify_one`, as the figure does.
8. **Typos in the source, not shown:** "libary", "succesfully", "unsuccesful", "contrtast", "aproach", "thead" (Figure 9-2's caption), and "if we'd only be targeting only".
9. **Busy-looping writers barely showed here.** Counted while a writer was kept out: 31–2,245 needless wait calls in up to 2 s with the first reader-writer lock, 34–2,157 with the second. The source says the problem is worst where wait is a slow system call; here it's quick. S7.5 explains the mechanism and states only that the waste was small here.
10. **Writer starvation and the thundering herd were measured with programs that aren't the source's** (`c9_rwlock_measure`, `c9_herd`). Their designs are in MEASURED.md, and S6.4 and S7.7 state them on screen.
11. **The "allowed to wake" design** (S6.3) wasn't built. The pause rests on the source's reasoning and is tagged *a design described, not built*.
12. **Requeueing** (S6.5) can't be done through the three functions and wasn't run. It is labelled *not run here*.

**Claims kept without a local check:** that requeue operations exist on some operating systems; that some wake functions skip the kernel when nobody waits (S3.6); the source's statement that a long stress test on a weakly ordered processor raises confidence. The locks here did run repeatedly on ARM64, which is weakly ordered, and every run was correct; that is evidence, not proof.

## Appendix B: Coverage

| PDF pages | Content | Beats |
|---|---|---|
| 148 | Why the operating system is needed; the three functions; spurious returns; 32-bit only | S1.1, S1.2 |
| 148–149 | How to add the package (dropped: names a package) | — |
| 149–150 | Mutex type, `Sync`, guard, `Deref`, `new` | S2.1 |
| 150 | `lock`: swap and wait; no missed wake-up | S2.2 |
| 150–151 | Unlock with `wake_one`; why one; no guarantee | S2.3 |
| 151 | Wait and wake never matter for safety | S2.4 |
| 151 | Lock API helper package (dropped: names a package) | — |
| 151–152 | Avoiding system calls; three states; `lock` and `drop` | S3.1–S3.4 |
| 152–153 | Unneeded wakes after waiting; Figure 9-1 | S3.5 |
| 153–155 | Spinning first; `lock_contended`; load rather than compare-and-exchange; 100 as a guess; `#[cold]`, `#[inline]` | S4.1, S4.2 |
| 154–155 | Benchmark 1, `black_box`; platform differences | S0.1, S3.6 |
| 155 | Benchmark 2; "it depends" | S4.3, S4.4 |
| 156 | Condition variable recap; lost signals; the counter; notify | S5.1, S5.2 |
| 157 | `Condvar::wait`; the private field | S5.3 |
| 157–158 | Memory ordering; Figure 9-2 | S5.4 |
| 157–159 | Counter overflow; timeouts | S5.5 |
| 159 | The test | S5.6 |
| 159–161 | Avoiding system calls: `num_waiters`; ordering | S6.1 |
| 161 | Spurious wake-ups from `notify_one` | S6.2 |
| 161–162 | Counting allowed wake-ups; stolen notifications | S6.3 |
| 162 | A C library's history and its two-group design (dropped: names a library and its versions) | — |
| 163 | Thundering herd; requeueing; one mutex per condition variable | S6.4, S6.5 |
| 163–166 | Reader-writer lock: state, `Sync`, guards, `read`, `write`, unlock | S7.1–S7.4 |
| 166–167 | Busy-looping writers; `writer_wake_counter`; ordering; the wake-count tip | S7.5, S7.6 |
| 167–169 | Writer starvation; odd/even state; new `read`, `write`, unlock | S7.7–S7.9 |
| 169–170 | Further optimization left open | S7.10 |
| 170–171 | Summary | S8.1 |

**Dropped:** the package names and installation; the lock API helper package; the C library's history (named, with a version and year); the tip that some wake operations return how many threads they woke (one sentence in the source; it would need a platform to show); the per-platform history of wait and wake support (it names operating systems and years for a point the video makes in one sentence).

## Appendix C: Pronunciation

| Written | Say |
|---|---|
| `AtomicU32` | "an atomic thirty-two-bit integer" |
| `u32::MAX` | "the largest u-thirty-two" |
| `usize`, `AtomicUsize` | "a u-size" |
| `wait`, `wake_one`, `wake_all` | "wait", "wake one", "wake all" |
| `notify_one`, `notify_all` | "notify one", "notify all" |
| `lock_contended` | "lock contended" |
| `std::hint::spin_loop` | "the spin loop hint" |
| `black_box` | "black box" |
| `num_waiters` | "a count of waiting threads" |
| `writer_wake_counter` | "the writers' counter" |
| `Condvar` | "condition variable" |
| `RwLock` | "reader-writer lock" |
| `UnsafeCell` | "an unsafe cell" |
| `Deref`, `DerefMut` | "deref", "deref mut" |
| `Sync`, `Send` | "Sync", "Send" |
| `#[cold]`, `#[inline]` | on screen only |
| syscall | "system call" |
| 4,294,967,296 | on screen only; the voice says "about four billion" |
| 606 ms, 8.4 ms | "about six hundred milliseconds", "about eight" |
| 120 ns | "about a hundred and twenty nanoseconds" |
| 15–44 µs | "fifteen to forty-four microseconds" |
| `E0277` | not spoken |
- No lone letters are spoken. "T" and "the value" are never read from code; the narration says "the value".
- "Requeue" is "ree-queue". Check "deref" in the voice: if it's unclear, say "dereference".

## Appendix D: Device ledger

S0-1 calls to an empty room, the PA tally · S0-2 the title cut into fresh ice · S1-1 into the warm dressing room, `flannel` · S1-2 sleepers lifted off benches (Matter.js) · S2-1 one lamp splits into thirty-two (three.js) · S2-2 a door that reads the board as it closes · S2-3 a tap on one shoulder, passed down the row · S2-4 T04, the ice block clears to show the spin lock inside · S3-1 two distances on a log axis (D3) · S3-2 skate guards dropped on the ledge (Matter.js) · S3-3 `blur` on guards the zero no longer reports · S3-4 M03, the plank that says one · S3-5 sticky notes lifted off the chart · S3-6 `scale`, the short bar blown up 72 times · S4-1 loops grooved at the gate (three.js) · S4-2 look, don't rattle · S4-3 twelve pairs as a dot plot (D3) · S4-4 D06, the spin limits re-rank run by run · S5-1 a sketched missed call (Rough.js) · S5-2 the call-number panel wired to the booth (three.js) · S5-3 the number carried on a card · S5-4 a chart that forks into two endings · S5-5 the counter dial spun once round (three.js) · S5-6 one bump in a flat line (D3) · S6-1 a count over the dressing-room door · S6-2 two at a narrow gate (Matter.js) · S6-3 a pencilled permission taken from a hook (Rough.js) · S6-4 eight at one gate (Rapier) · S6-5 name cards slid between hooks (three.js) · S7-1 the public session and the resurfacer (three.js) · S7-2 two skate boots, one with a scraper · S7-3 the number on the windscreen slip · S7-4 the last one out · S7-5 `liquidContours`, a count that never sits still · S7-6 a snapshot stamped on the counter · S7-7 a session with no gap (D3) · S7-8 `tint`, the rink in the waiting writer's colour · S7-9 a barrier across the gate (Matter.js) · S7-10 two calls per pass · S8-1 callback to the tally and the ledge.

**Gallery scenes used** (each once, from this part's pool, each with a new meaning):
- **T04 Glass:** wait and wake are only an optimization; clear the frost, and the spin lock is inside (S2-4). Earlier use: an author's intent kept hidden.
- **M03 Snap:** a woken thread that sets one instead of two drops the other sleepers (S3-4). Earlier use: the weakest link in security.
- **D06 Race:** the best spin limit changes from run to run (S4-4). Earlier use: bounding candidates by bits.
- **Not used:** T10, T11, M02, P01, P05 from the pool, and the untried Rapier PID-control idea. The measured spin sweep showed no "right" setting to tune towards: no spinning was fastest in four runs of five. A too-low / too-high / just-right picture would have told a story the numbers don't.

**Rejected because earlier outlines use them:**
- a swimming pool, then a public baths, as the world (the lido is part 10's world in this batch) → an ice rink;
- a three-sided rotating sign for the three states (a trivision billboard in *Pause and Backtrack*) and a split-flap board (several) → plain LED scoreboard panels, with skate guards on the ledge for *someone is waiting*;
- a spinning top or a spinning coin for "spin, then sleep" (*Spinning in Place*, *Two Thirds Sure*) → loops grooved into the ice and counted;
- a relay baton for handing on the lock (*Send It Once*'s rejects) → a tap on one shoulder;
- a patch bay for moving waiters (*Spinning in Place*'s rejects) → name cards slid along a rail between hooks;
- a ticket stub for the remembered counter value (*Model-Checked Rust* part 5) → a card held up;
- chalk marks (several) → scoreboard digits;
- M05's gate letting balls through in turns, for the thundering herd → a Rapier crowd at one gate, with the count taken from the measurement.

**Cousins elsewhere:**
- *While You Wait* part 1 uses a theatre's stage manager and call boy as an async runtime and its waker. Here the thing that wakes is a PA booth with a tally of calls, never a person, and the point is what each call costs.
- *Asleep Until the Bell* uses T10 bloom for a sleep ladder. Here sleep is a dressing room under `flannel`, and T10 isn't used.
