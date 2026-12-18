# All or Nothing *(working title)*
### Atomic operations in Rust: load and store, fetch and modify, and the one operation that can build all the others

*An outline for one video on Chapter 2, "Atomics", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 35–46 (printed pp. 34–45). Tags like *[p. 36]* are PDF pages, for the builder only. Every program was compiled and run with rustc 1.98.1, edition 2024: `../check/check.py`, cases `c2_*`. Measurements are in `../check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing" or a page number, names no people, and promises no sequel. What it needs from threads (`spawn`, scoped threads, `park`) is recapped in a sentence where it's used.
- **Memory ordering is held to one slide** (S1.3). The video uses `Relaxed` throughout and says exactly when that's enough: when one variable is all that matters.
- **Code and output are exact.** Anything drawn that isn't real output is labelled *illustration*. Numbers that vary from run to run are labelled *measured on one ARM64 laptop*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.5, S3.5, S4.6), each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time. During a countdown nothing moves but the ring. No device is used twice, except the recurring elements and named callbacks.
- **The world is an auction room.** An atomic variable is the price board at the front. A thread is a bidder, a porter or a clerk. Compare-and-exchange is how people really bid: "if it's still at forty, I'll make it forty-five". It is used lightly; where the code explains itself, the code carries the slide.
- **Heavy effects, each used once, for one meaning:**
  - `tear`: an update pulled apart between its read and its write (S0.1);
  - `halftoneLinearGradient`: progress, filling item by item (S2.3);
  - `uvTranslate`: a counter wrapping round, off the top and in at the bottom (S3.5);
  - `shrinkwrap`: look, compare and replace sealed into one operation (S4.1);
  - `hue`: a value that changed and changed back (S4.3);
  - `whiteNoise`: a random key being drawn (S4.6).

- **Storyboard built 2026-12-17:** 24 scenes, 182 stills, about 12:35. Where the storyboard differs from this outline, see `STORYBOARD_NOTES.md`.

---

## 0. Production frame

- **Target runtime:** about 11 min (8,900 characters of narration at about 14 a second). 6 sections, 24 beats.
- **Audience:** has spawned threads in Rust and used a `Mutex`. Has seen `AtomicUsize` in someone's code and wondered why it isn't just a `usize`.
- **Thesis:** an atomic operation either has happened completely or hasn't happened yet. That's enough to let threads share a small value without a lock. Load and store carry simple messages. Fetch-and-modify lets many threads update one value. Compare-and-exchange lets you make any change you like, but only if nobody got there first.
- **One-line answer:** either it's happened or it hasn't, and nobody can get in between.

**Terminology** (say each once, where it first appears): atomic, indivisible; `std::sync::atomic`; memory ordering, `Relaxed`; load, store; stop flag; lazy initialization; race, data race; fetch-and-modify; swap; wrap around; compare-and-exchange; ABA problem; spurious failure, weak; `OnceLock`.

**Palette and roles:** the Rust series' kit: keywords violet, types teal, values gold, functions blue, errors red, success green. Threads: main cream, A orange, B blue, others slate. The price board is warm brass #d9b25f on dark green #1d2b25.

**Recurring elements:**
1. the Rust code card;
2. the terminal card;
3. **the board:** one large number in a brass frame, labelled with the atomic's name. Its value is always what memory holds;
4. thread lanes;
5. the countdown ring.

### Pause beats (4 s each)
1. **S2.5:** two threads call `get_x()` at the same moment, and nothing is stored yet. How many times is x calculated? *(Twice. It's a race, but a harmless one: both get the same answer.)*
2. **S3.5:** IDs are limited to 1,000 by an `assert` after the `fetch_add`. A thousand calls succeed and two more panic. What does the counter say? *(1,002. The add had already happened each time.)*
3. **S4.6:** two threads each generate a random key, and one of them stores its key first. Which key does the other return? *(The one that's stored. It throws its own away.)*

---

## S0. Cold open (~0.5 min)

**S0.1: A million, minus most of it** *[pp. 35, 39–40]*
> Four threads share one counter. Each adds one to it, a quarter of a million times. That should make a million. I ran it, and got three hundred and eighteen thousand. No crash, no warning. Two thirds of the work just vanished. Each thread reads the number, adds one, and writes it back. In between, another thread did the same.

- *On screen:* `let n = counter.load(Relaxed);` `counter.store(n + 1, Relaxed);` and the result `318508`. Label: *measured on one ARM64 laptop; other runs gave 297,987 to 426,228*.

*Animation, slide S0-1:* The two lines of code are printed on one paper ticket, *read* on the left and *write* on the right. The ticket is pulled apart with `tear`, right down the middle, and three other threads' tickets slide through the gap. When the last *write* lands, it puts back a number from long ago, and the board drops from 41 to 12 (*illustration*). The real total then counts up beside an outline of 1,000,000 and stops less than a third of the way.

**S0.2: Title**
> What's missing is an operation that can't be interrupted.

- *On screen:* "All or Nothing"; subtitle "atomic operations in Rust".

*Animation, slide S0-2:* An auctioneer's gavel falls once. On contact, and not a frame before, the whole title is simply there.

## S1. What "atomic" means (~1.4 min)

**S1.1: Indivisible** *[p. 35]*
> Atomic comes from a Greek word for something that can't be cut. An atomic operation has either finished completely, or hasn't happened yet. Nobody can see it half done. So two threads can work on the same variable at once, and each operation lands wholly before or wholly after the other. Everything else threads use, locks included, is built from these.

- *On screen:* ἄτομος, *cannot be cut*; *done* | *not yet*.

*Animation, slide S1-1:* A lot card reads *unsold* on one side and *sold* on the other. A slow-motion knife edge, marked *look now*, probes it again and again at smaller and smaller intervals. Every time the card shows one full face or the other, never its edge. Two such cards, A and B, then try to fall at the same instant, and they always land one on top of the other.

**S1.2: The types** *[p. 35]*
> In Rust these are types: atomic bool, atomic I thirty-two, atomic usize, and so on. Which ones you get depends on the processor, but nearly every platform has them up to the size of a pointer. They can be changed through a shared reference, so many threads can hold one at once. And they all offer the same three kinds of operation: load and store, fetch and modify, and compare and exchange.

- *On screen:* `std::sync::atomic`: `AtomicBool`, `AtomicI32`, `AtomicU64`, `AtomicUsize`, `AtomicPtr<T>`; three family names.

*Animation, slide S1-2:* The sale catalogue opens on the lectern. Each type is an entry with a little drawing of its width in bytes, from 1 up to 8. A ruler marked *pointer size* lies across the page at 8, and everything under it is in stock. The page's three coloured ribbons, one per family, drape down out of the catalogue and stay at the edge of the frame as the video's map.

**S1.3: One word we'll keep using** *[p. 35]*
> Every atomic operation takes one more argument: its memory ordering. We'll use the simplest, relaxed. Relaxed keeps each single variable consistent. It promises nothing about two variables together. If one thread writes to this one and then that one, another thread might see the changes the other way round. So everything here is built so that only one variable matters. When that stops being true, relaxed stops being enough.

- *On screen:* `Ordering::Relaxed`: *one variable: consistent* / *two variables: no promise*.

*Animation, slide S1-3:* Two lots are sold, first *A*, then *B*. Two clerks at opposite ends of the room each write up the sales on their own slate. The left slate reads A then B, the right one B then A. Neither clerk has made a mistake, and both slates are right about each lot's own price. The second line of the caption underlines itself as the slates turn to face us.

## S2. Load and store (~2.4 min)

**S2.1: Read it, replace it** *[pp. 35–36]*
> Load reads the value. Store replaces it. Both are atomic. Notice that store takes a shared reference, though it changes the value. An ordinary integer would never let you do that.

- *On screen:* the two signatures, `&self` underlined in `store`.

*Animation, slide S2-1:* The board's first appearance. `load`: a bidder at the back raises opera glasses, and a copy of the number appears in the lens; the board is untouched. `store`: an attendant swaps the number on the board whole. Four onlookers keep their places in front of it throughout, each with an `&` badge.

**S2.2: A stop flag** *[p. 36]*
> Here's the classic use. A background thread works in a loop. Before each round, it checks a flag. The main thread listens for commands. Type stop, and main sets the flag to true, then waits for the worker to finish its round. It works well as long as the flag is checked often. If one round takes a minute, stopping can take a minute too.

- *On screen:* the stop-flag listing, trimmed to `while !STOP.load(Relaxed) { some_work(); }`, the `match`, and `STOP.store(true, Relaxed);`. Terminal: `unknown command: "hlep"`, `commands: help, stop`.

*Animation, slide S2-2:* A porter carries pictures from the store to the stage, over and over, glancing at a small lamp over the door at the start of each trip. Main types `stop`, and the lamp turns red while the porter is halfway across the floor. The trip is finished, the porter looks up, sees red, and sets the trolley down. The gap between lamp and trolley is bracketed *up to one round*.

**S2.3: How far along are we?** *[pp. 36–37]*
> Or use a number. A background thread works through a hundred items, and stores how many it has done. Once a second, main loads that number and prints it. When it reaches a hundred, main stops. One thread writes, one reads, and no lock in sight.

- *On screen:* the progress listing; terminal lines of the form `Working.. {n}/100 done` (record a real run at build time).

*Animation, slide S2-3:* A poster of the day's sale, blank at first, prints itself from left to right as a `halftoneLinearGradient`: the dots swell as `num_done` climbs. Once a second a camera flash marks the edge where main looked, and the terminal prints that number. The print moves smoothly; the flashes don't. That's the difference between the value and the report.

**S2.4: Don't sleep through the end** *[pp. 37–38]*
> There's a small flaw. If the last item finishes just after main looks, main sleeps on, for up to a second. In my test it noticed three hundred and forty-two milliseconds late. So let the worker wake it. Main parks with a time limit instead of sleeping, and the worker unparks it after every item. Now it notices at once. And if nothing happens for a second, main still wakes and prints, so you know the program is alive.

- *On screen:* `thread::park_timeout(Duration::from_secs(1));` and `main_thread.unpark();` replacing the sleep. Measured: *342 ms late* → *0 ms*. Small: *it now prints after every item, too*.

*Animation, slide S2-4:* Two lanes end side by side. In the first, *last item done* and *main notices* are two pins with a strip of red carpet unrolled between them, 342 ms long, and nobody walking on it. In the second, the worker reaches across and taps main on the shoulder, and the carpet rolls itself up to nothing: 0 ms.

**S2.5: Work it out once, and a pause** *[p. 38]*
> Some values never change while a program runs, but take a while to work out. So work it out the first time it's needed, and remember it. Zero means "not known yet". Now, two threads call this at the same moment, and nothing is stored. How many times is x calculated? {pause} Twice. Both see zero, both do the work, and one overwrites the other. That's a race. It's not a data race, which would be undefined behaviour and can't happen in safe Rust. And here it does no harm, because both got the same answer.

- *On screen:* the `get_x` listing. Real run: `calculated 2 times`, with a later call adding none.

*Animation, slide S2-5:* A painting on an easel with a blank valuation card. Two valuers arrive together, each sees the blank card and opens a notebook. **Countdown: both notebooks open, both pens still.** Both write `400`. One pins a card up; the other pins an identical card over it, and the edges line up exactly. A third person walks in, reads the card, and walks out again.

**S2.6: When twice is too expensive** *[p. 38]*
> If the calculation takes a long time, doing it twice is a waste. Better to let one thread work while the others wait. You could build that from a condition variable, but you don't have to. The standard library has it: Once, and OnceLock.

- *On screen:* `static X: OnceLock<u64> = OnceLock::new();` `*X.get_or_init(calculate_x)` (tagged *for example*).

*Animation, slide S2-6:* The same easel behind a rope. One valuer goes in under the rope, and a line of four chairs fills with the people who came after. The card is pinned up once, the rope drops, and all four rise together.

## S3. Fetch and modify (~3.2 min)

**S3.1: Change it, and get the old one back** *[p. 39]*
> Back to our missing two thirds. What we need is to read and change the value in one go. That's fetch add. It adds to the atomic, and returns the value from before. A hundred, plus twenty-three: the atomic now says one twenty-three, but you get a hundred back. There's a small family of these: subtract; and, or, not-and and exclusive or, on bits; maximum and minimum. The one that just replaces the value is called swap. If you don't need the old value, ignore it.

- *On screen:* `let b = a.fetch_add(23, Relaxed);` `b` = 100, `a` = 123; the list `fetch_sub`, `fetch_or`, `fetch_and`, `fetch_nand`, `fetch_xor`, `fetch_max`, `fetch_min`, `swap`.

*Animation, slide S3-1:* The auctioneer's two hands: as the right hand sets the board to 123, the left hands down a slip with the 100 that was there. Both move on the same frame. The family then fans out as a hand of bidding cards, one operation on each; three are played on the board (`or` on `1100` gives `1110`, `max` of 40 and 45 gives 45, `swap` gives whatever you brought), each handing down its slip.

**S3.2: Four threads, one counter** *[pp. 39–40]*
> So split our hundred items over four threads. Store won't do any more, because each thread would wipe out the others' count. Fetch add does. We don't know what order the threads will finish in, and we don't need to. Each add is whole, so the total is right. One Rust detail: each closure is a move closure, because it needs its own copy of t. So num done is made a reference first. The reference is copied, and the counter is shared.

- *On screen:* the four-thread listing: `let num_done = &AtomicUsize::new(0);`, `s.spawn(move || {`, `num_done.fetch_add(1, Relaxed);`.

*Animation, slide S3-2:* Four porters arrive at one desk from four directions, each dropping a brass token into the same glass column. Tokens never overlap: two that arrive together click in one above the other. The column's scale reaches exactly 100. On "its own copy of t", each porter's apron gets its own number, 0 to 3, while a single brass plate, `num_done`, is seen at the end of all four threads' arms.

**S3.3: Three numbers are not one** *[pp. 40–41]*
> Now add statistics. Fetch add for the total time, fetch max for the longest. Each one is right on its own. But main reads three separate variables. It might catch the count after it changed and the total before. Then the average is briefly a little wrong, and with relaxed ordering it can be off in either direction. For a progress line, who cares? If you do care, put all three in a mutex, and the three updates become one.

- *On screen:* `num_done.fetch_add(1, Relaxed); total_time.fetch_add(time_taken, Relaxed); max_time.fetch_max(time_taken, Relaxed);` Real line: `Working.. 60/100 done, 26.427016ms average, 31.138ms peak`.

*Animation, slide S3-3:* A press photographer points at three boards: *done*, *total*, *longest*. The attendant changes them one by one, left to right. The shutter fires between the first and second. The photograph develops in the corner showing a new count with an old total, and the average printed under it is too low. Then the three boards are mounted in one frame on a hinge, and they can only be turned together.

**S3.4: A number nobody else has** *[p. 42]*
> Sometimes the old value is the whole point. You want a different ID every time, whoever asks. Keep the next number in a static, and fetch add one. The first caller gets zero, the second gets one. No two callers can ever get the same number, until you run out of them.

- *On screen:* the three-line `allocate_new_id` listing.

*Animation, slide S3-4:* The registration desk hands out bidding paddles. The numbers are painted as they're handed over, 0, 1, 2, 3, with two people reaching at once and leaving with 4 and 5. The desk's own board shows the next number, always one ahead of the last paddle in the room.

**S3.5: Running out, and a pause** *[pp. 39, 42]*
> A thirty-two bit counter has about four billion values. Atomic addition doesn't complain at the end. It wraps round to zero, silently, even where ordinary addition would panic. And a modern computer can get through four billion in seconds. So let's add a limit. After a thousand, panic. A thousand calls succeed. Two more panic. What does the counter say? {pause} A thousand and two. The assert comes after the add. The counter keeps climbing with every panic, and about four billion panics later, it hands out zero again.

- *On screen:* the listing marked *This version is problematic*, `let id = NEXT_ID.fetch_add(1, Relaxed); assert!(id < 1000, "too many IDs!");`. Real results: `4294967295 then 0`; `after 1000 ids and 2 panics the counter is 1002`.

*Animation, slide S3-5:* The board's number strip scrolls up with `uvTranslate`: 4294967294, 4294967295, and as that leaves at the top, 0 comes in at the bottom of the same strip, with no seam. Then the limited version: 999, 1000. **Countdown: the board is covered with a cloth.** The cloth comes off at 1002, and each refused caller is still walking away with a red slip.

**S3.6: Three ways out** *[pp. 42–43]*
> There are three usual fixes. One: abort the whole process, so nothing is left to keep counting. The standard library does this if you somehow clone an Arc too many times. Two: take the one off again before you panic. The counter can go over for a moment, but only by as many threads as you have. Scoped threads count themselves that way. Three, the only fully correct one: don't add in the first place, if it would go too far. For that, we need a new operation.

- *On screen:* `std::process::abort()`; `NEXT_ID.fetch_sub(1, Relaxed); panic!(…)`; *check first, then add*.

*Animation, slide S3-6:* Three small scenes at the same desk, one after another. A steel shutter drops and the room goes silent: *abort*. A refused caller hands the paddle back, and the board ticks from 1001 to 1000: *subtract*. Last, a *house full* sign is turned round before anyone reaches the desk, and the board never moves from 1000. Only this third picture stays, waiting for its mechanism.

## S4. Compare and exchange (~3.1 min)

**S4.1: If it's still forty** *[p. 43]*
> Think of a bid. "If it's still at forty, I'll make it forty-five." That's compare and exchange. You say what you expect to find, and what to put there instead. If the value is what you expected, it's replaced, and you get Ok. If not, nothing changes, and you get an error holding the value that's really there. The look, the comparison and the change are a single operation. Nobody can bid in between.

- *On screen:* the signature, with `expected` and `new` lit; `Ok(7)`, `Err(8)` from the real run. Small: *two orderings, one for success and one for failure*.

*Animation, slide S4-1:* Three loose cards, *look*, *same?*, *replace*, lie side by side with gaps between them, and a rival bid tries the gap each time. `shrinkwrap` draws tight round all three, and the next rival slides off the film. The sealed block is then played twice on the board: 40 expected and 40 there, so 45 goes up; 40 expected and 50 there, so nothing moves and a slip comes back reading `Err(50)` (*illustration*).

**S4.2: The loop that can do anything** *[p. 44]*
> Now you can make any change at all. Load the value. Work out what it should become, and take your time. Then compare and exchange. If nobody has touched it, you're done. If somebody has, you're told the new value, so work it out again from there. Every other atomic operation could be written this way. With four threads fighting over one counter, four hundred thousand increments took about forty thousand retries, and the total was exact.

- *On screen:* the `increment` listing. Measured: total `400000`, retries 37,421 to 43,612 over four runs.

*Animation, slide S4-2:* A telephone bidder works from a desk at the side. They hear a price, do the sum on a notepad, and call back: "if it's still 12, make it 13". Twice the line answers with a new number, which drops onto the notepad in place of the old one, and the sum is done again. The third call lands. The path on screen is the loop itself, drawn along the code's own lines from `Err(v) => current = v` back up to `let new`.

**S4.3: Changed, and changed back** *[p. 44]*
> One thing it can't see. Suppose the value goes from A to B, and back to A, while you were thinking. Compare and exchange finds A, as expected, and succeeds. For a counter, that's fine. For some algorithms, often with pointers, it isn't. It's called the ABA problem.

- *On screen:* `A → B → A`; the real result `A to B to A: Ok(8)`.

*Animation, slide S4-3:* A painting on the stage slowly shifts through `hue`, from its own colours to another scheme and all the way back. The telephone bidder was looking down at the notepad the whole time, looks up, and nods: same as before. For a moment a small frame in the corner of the screen replays the middle state, for us only.

**S4.4: The weak version** *[p. 44]*
> There's a second form, called weak. It's allowed to fail now and then for no reason, even when the value matched. Why would you want that? Here's the machine code for a basic ARM processor. The strong one has to contain a loop of its own, in case the store doesn't go through. The weak one just reports failure. If you're already in a loop, as we were, one loop is enough: use weak. If you aren't, use the strong one.

- *On screen:* two real listings side by side, from `c2_cas_asm` built with `target-cpu=generic`: `ldxr … stxr … cbnz w9, LBB0_1` against `ldxr … stxr … cbnz w9, LBB1_4`. Small: *newer ARM chips have a single `cas` instruction, and there both compile to the same code*.

*Animation, slide S4-4:* The two listings type out together and match line for line, until the branch after `stxr`. On the left, the arrow from `cbnz` curls back up to the top of the function. On the right, the same arrow goes down and out of the door. The left card is then placed inside the outline of S4.2's loop (callback), and for a moment you see a loop within a loop.

**S4.5: IDs, done properly** *[p. 45]*
> Back to our IDs. Load the next one. Check the limit first. Only then, compare and exchange. Now the counter can't go past a thousand, however many threads ask and however often they panic. So you could raise the limit to the very last number and still be safe. This load, compute, retry pattern is so common that there's a method for it, fetch update. The newest compilers call it try update.

- *On screen:* the `compare_exchange_weak` version of `allocate_new_id`; then the one-liner `NEXT_ID.fetch_update(Relaxed, Relaxed, |n| n.checked_add(1)).expect("too many IDs!")`. Real result: `after 1000 ids and 2 panics the counter is 1000`.

*Animation, slide S4-5:* S3.6's *house full* sign (callback) now gets its mechanism. A counting gate stands *in front of* the desk, and each caller's number is tried against the 1,000 mark like a height bar at a fairground ride. 999 passes under it. 1000 is stopped with the paddle still on the rack. The board reads 1000 and stays there while a crowd builds up.

**S4.6: One key for everyone, and a pause** *[pp. 45–46]*
> Last one. A program needs a random key, made once, the first time it's needed. If two threads arrive together, they'll make two different keys. We can't just store, or one thread might already be using a key that's about to be overwritten. So store it only if the slot is still zero. Two threads each make a key, and one gets in first. Which key does the other return? {pause} The stored one. Its exchange fails, the error holds the winning key, and its own is thrown away. Everyone has the same key. There's no loop here, so we use the strong version: a failure for no reason would hand back a zero.

- *On screen:* the `get_key` listing, with `Ok(_) => new_key, Err(k) => k`. Real results: with `store`, `[1111, 2222, 2222]`; with `compare_exchange`, `[1111, 1111, 1111]` (*the keys are made-up numbers*).

*Animation, slide S4-6:* Two key blanks fizz with `whiteNoise`, and each settles into a different pattern of teeth. Both travel towards one lock. **Countdown: both keys in mid-air.** The first slides in and turns. The second arrives, finds the lock filled, and drops into a tray marked *discard*, while a copy of the first key comes back along its lane.

## S5. Recap (~0.5 min)

**S5.1: Which one do you need?** *[p. 46]*
> So which one do you need? To pass on a simple message, load and store. To let many threads update one value, fetch and modify. To make a change that depends on what's there, compare and exchange. And if two values have to change together, that's no longer a job for one atomic. Use a lock. Our million, by the way, with one line changed: a million.

- *On screen:* three rows: *a message* `load` / `store`; *many writers* `fetch_add`, `fetch_max`, `swap`; *only if* `compare_exchange`; under a rule, *two values together* `Mutex`. Then `fetch_add: 1000000`.

*Animation, slide S5-1* (callbacks): The catalogue's three ribbons (S1.2) are still at the edge of the frame; each one unrolls into its row. Then S0.1's outline of 1,000,000 returns, the torn ticket is whole again, and the fill rises to the top of the outline and stops exactly on it. The gavel falls.

---

**Video (2026-12-17).** `out/rust-atomics-part2.mp4`, 10:48, 1920×1080 at 30 fps, 6 chapters, 24 scenes. It was voiced by Clyde on eleven_v4 (about 8,900 characters). S2.5 asks how many times "the value" is calculated, not "x", so no lone letter is spoken. Both cold-open scenes, S2.6, S3.1, S4.2, S4.4 and S4.5 end on a reveal and hold 0.5 s longer. The three countdowns are silent, and only the ring moves during them. The transcript check found only spelling differences. It plays from `deck/`.

## Appendix A: Checks and corrections

1. **`../check/check.py`:** all `c2_*` cases match their recorded results.
2. **The cold open** (`c2_load_store_lost`) isn't in the source. It shows, with the source's own operations, why `store` can't count for several threads (p. 40). It uses atomics, so it is a race and not a data race: no undefined behaviour.
3. **`fetch_update`** (p. 45) compiles without a warning on 1.98.1. On 1.100.1 it's deprecated: "renamed to `try_update` for consistency". S4.5 says so. `try_update` already works on 1.98.1.
4. **"There is no generic `Atomic<T>`"** (p. 24, Chapter 1) is still true on stable: it exists, but only as an unstable feature (E0658 on both compilers). Not narrated.
5. **The unpark version's output** (p. 38): waking main after every item also prints after every item: 100 lines instead of 3 in the test. The source doesn't mention it; S2.4 does, on screen.
6. **The average** (p. 41). The source gives two causes: the main thread reading between the two updates (too low), and `Relaxed` allowing the opposite (too high). The listing also loads `total_time` *before* `num_done`, so an item that finishes between those two loads gives a low average as well. S3.3 says "off in either direction" and shows the low case.
7. **`get_key`** treats 0 as "not set", so a random key of 0 would be made again. The odds are 1 in 2^64. Not narrated.
8. **The weak version** differs only on processors without a compare-and-swap instruction. On an Apple chip both forms compile to the same `cas`, which is why S4.4 shows `target-cpu=generic` and says so.
9. **Numbers spoken in the narration** are from one recorded run of each test; the ranges over four runs are on screen and in `MEASURED.md`.
10. **The Arc overflow time** (p. 42), hundreds of years on 64 bits, checks out at one clone per nanosecond: 2^63 ns is 292 years. Not narrated.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 35 | what *atomic* means; building block of other primitives | S1.1 |
| 35 | the atomic types, platforms, shared references, three families | S1.2 |
| 35 | memory ordering, `Relaxed`, two variables | S1.3 |
| 35–36 | `load`, `store` | S2.1 |
| 36 | stop flag and its limit | S2.2 |
| 36–38 | progress reporting; synchronisation with `park_timeout` | S2.3, S2.4 |
| 38 | lazy initialization; race against data race; `Once`, `OnceLock` | S2.5, S2.6 |
| 39 | fetch-and-modify family; returns the old value; wrapping | S3.1, S3.5 |
| 39–40 | progress from several threads; `move` and the reference | S3.2 |
| 40–41 | statistics; inconsistent readings; the mutex alternative | S3.3 |
| 42–43 | ID allocation; overflow; the broken assert; abort; subtract | S3.4–S3.6 |
| 43–44 | `compare_exchange`; its meaning; the increment loop | S4.1, S4.2 |
| 44 | ABA; `compare_exchange_weak` | S4.3, S4.4 |
| 45 | IDs without overflow; `fetch_update` | S4.5 |
| 45–46 | one-time initialization of a random key; why not weak | S4.6 |
| 46 | summary | S5.1 |

*Dropped:* the examples of slow constants (the operating system's version, the 400th digit of tau), and the discussion of how likely an ID overflow is in practice, beyond "in seconds".

## Appendix C: Pronunciation
- `AtomicBool` "atomic bool"; `AtomicI32` "atomic I thirty-two"; `AtomicUsize` "atomic you-size"; `fetch_nand` is spoken "not-and"; `OnceLock` "once lock".
- `compare_exchange` "compare and exchange"; `compare_exchange_weak` "the weak version"; `NEXT_ID` "next ID"; `num_done` "num done"; `t` "tee".
- "ABA" "A B A", with clear gaps. `Err(v)` "an error holding the value".
- Large numbers are written out in words in the narration file.

## Appendix D: Device ledger

S0-1 `tear`, a ticket split between read and write · S0-2 the gavel · S1-1 a lot card probed by a knife edge · S1-2 the catalogue and its three ribbons · S1-3 two clerks' slates · S2-1 opera glasses and a swapped number · S2-2 the porter and the lamp · S2-3 `halftoneLinearGradient`, with camera flashes · S2-4 a red carpet rolling up · S2-5 two valuers, two identical cards · S2-6 a rope and four chairs · S3-1 two hands, one slip, and a fan of cards · S3-2 tokens in a glass column · S3-3 the press photograph · S3-4 bidding paddles · S3-5 `uvTranslate`, and a cloth over the board · S3-6 shutter, return, *house full* · S4-1 `shrinkwrap` · S4-2 the telephone bidder · S4-3 `hue` · S4-4 one arrow back, one arrow out · S4-5 a height bar · S4-6 `whiteNoise`, and two keys · S5-1 callbacks.

**Rejected because earlier outlines use them:** an odometer for wrapping, a ticket dispenser for IDs, a sealed envelope for one-time initialization, a tally clicker for `fetch_add`, a split-flap board for `store`, a tape measure for the delay, rubber stamps for the family of operations. **Cousins elsewhere:** key blanks (*Three Ways to Trust Code*'s locksmith), a height bar (*The Last Value Written*); different meanings here.
