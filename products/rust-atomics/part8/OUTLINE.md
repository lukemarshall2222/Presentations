# Sleep on It *(working title)*
### Operating system primitives: how a thread asks the kernel to put it to sleep, what POSIX, Linux, macOS and Windows offer for it, and which of it fits Rust

*An outline for one video on Chapter 8, "Operating System Primitives", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 135–147 (printed pp. 134–146). The chapter has no figures; the numbered markers of the futex example (p. 140) were read from the page image. Tags like *[p. 140]* are PDF pages, for the builder only. Every program was compiled with rustc 1.98.1, edition 2024 (`../check/check.py`, cases `c8_*`, 13/13 match). The Linux code was compiled for Linux x86-64 and not run; everything else ran on this Mac. Measurements and notes are in `check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing" or a page number, names no people, publications or third-party libraries, and promises no sequel. Threads, atomics, mutexes, reader-writer locks, condition variables, guards and parking are each recapped in a sentence where used. Operating systems, POSIX, and the C library are named, because they are the subject. Companies are not.
- **Code and output are exact.**
  - Every program, run and measurement on screen comes from a `c8_*` case, cropped to consecutive lines.
  - **Linux code** (the futex functions) was compiled for `x86_64-unknown-linux-gnu` and not run: there is no Linux machine here. Its cards carry *compiled for Linux x86-64, not run*. They keep the `libc::` paths of the usual bindings. The case declares a small stand-in `mod libc` (the syscall function and four constants from the Linux headers), which is cropped. So the code on screen is exactly what was compiled, minus that module.
  - **On this Mac,** the same usage example runs on three small functions that wrap macOS's own wait and wake on an address (macOS 14.4 and later), with the same signatures. On screen they are a short card, *three small functions that wrap the operating system's wait and wake*; the module is cropped from listings. The source's third-party crate is never named.
  - **pthread code** on this Mac uses a stand-in `mod libc` with the macOS sizes and constants (from the SDK headers), cropped the same way.
  - **Windows** was neither compiled nor run. Every Windows card carries *Windows: not run here*.
  - Numbers that vary carry *measured on one ARM64 laptop* (Apple M4 Pro, 14 cores, macOS 27). Anything drawn that isn't real output is labelled *illustration*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.1, S3.4, S5.1), each with the 4-second countdown ring. During a countdown nothing moves but the ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. No device is used twice. The only repeats are the recurring elements below and one named callback (S7-1 to S0-1).
- **Animation sources.**
  - Three slides adapt gallery scenes from `JS_ANIMATION_CAPABILITIES.md`, from this part's pool, each with a meaning unlike its earlier use: T15 Portal (S1-2), D02 Separate (S4-2), T13 TwoShadows (S6-4).
  - One slide uses the never-used idea reserved for this part: a Rapier vehicle on a height field (S1-3).
  - The rest are invented here from the chapter and this world. Each block header names its source.
  - three.js, D3, Matter.js, Rapier and Rough.js are all in the shared `node_modules` (`two-ways-to-write-a-seven/video/node_modules`). 3D scenes render with `--gl=angle`; physics is baked; randomness is seeded; scenes read `useS()`.
- **The world is a monastery through one night,** used lightly. Where the code or a measurement explains itself, it carries the slide.
  - **Cells** along the cloister, numbered: memory addresses. On each cell door hangs **a slate**, chalked with a number: the 32-bit atomic.
  - **A candle** in a cell is a thread. Lit, it is running; out, it is asleep. Candles keep the thread colours: main cream, the spawned thread orange, others slate.
  - **The inner office** is the kernel. On its desk lies **the waking roll**, a ledger with one row per cell number, listing who sleeps there. Nobody is drawn at the desk; rows fill and are struck through by themselves.
  - **The gatehouse** at the outer wall is the system's libraries. Requests are slips passed through its window.
  - **The scriptorium** has fourteen desks: this laptop's fourteen cores. A candle on a desk is a thread getting processor time.
  - No people, no lanterns and no bells are drawn. Everything from the monastery is *illustration*.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:
  - `contrast`: the scheduler leaving a sleeping thread in the dark, while the running ones get the light (S1.1);
  - `lightLeak`: a wait that ends with nobody having woken it (S4.1);
  - `colorCorrection`: a low-priority thread borrowing a waiter's priority while it holds the lock (S4.5);
  - `bevelAlpha`: Windows' heavyweight kernel objects, which stand up like engraved plates (S6.1).

---

## 0. Production frame

- **Target runtime:** about 12.8 min (about 10,300 characters of narration at about 14 a second, plus three pauses and short gaps). 8 sections, 28 beats. If it must split, the natural cut is after S2: "asking the kernel, and the pthread primitives" (about 5 min) and "futexes, macOS and Windows" (about 7.5 min) each stand alone with a one-sentence recap of what a system call is.
- **Audience:** has used `Mutex`, `Condvar` and `thread::park` in Rust, and knows an atomic integer and a spin loop. Has never looked at what the operating system offers underneath them.
- **Thesis:** a thread can only really sleep if the kernel puts it to sleep. Every system offers that through its libraries, in different shapes. The C-style lock types are awkward in Rust: they can't be moved, and they misbehave when locked twice or dropped while locked. The futex is a better building block: sleep on an address, but only while it still holds the value you expect, so you keep the state yourself and call the kernel only to block. Windows and newer macOS have the same idea.
- **One-line answer:** keep the state yourself, and only ask the kernel to put you to sleep.

**Terminology** (say each once, where it first appears): kernel; scheduler; system call (syscall); the C library; POSIX; pthreads; mutex attributes (recursive, error-check, normal); reader-writer lock; condition variable; monotonic and wall-clock time; interior mutability, unsafe cell; move; allocation, box; forget, leak; futex; wait, wake; expected value; spurious wake-up ("ends for no reason"); bitset; requeue; wake op; private flag; priority inversion, priority inheritance; robust mutex; fair and unfair locks; handle; critical section; slim reader-writer lock; wait on an address.

**Palette and roles:** the Rust series' kit.
- **Base:** ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types teal, values gold, functions blue, errors red, successful runs green.
- **Threads:** main cream #f3efe6, the spawned thread orange #e08a5b, B blue #6aa9ff, others slate #9aa3b5.
- **System tabs:** *Linux* #7fbf7f, *macOS* #c9c9d6, *Windows* #6fa8dc, each a small tab on its cards. Measured cards add a cream *this laptop* badge.
- **Monastery:** night stone #2b2d35 with mortar #3e414b; slate #4a5560 with chalk #ece6d6; candle flame #f6d28b with a warm halo; the roll's vellum #d9c9a3 with ink #2b2118; gatehouse oak #5a4632.
- **Priority** (S4.5 only): high gold #ffcf6b, low dull blue-grey #7d8799.

**Recurring elements:**
1. the Rust code card, the terminal card and the countdown ring;
2. **the C card:** a C function or type name in mono on a dark panel, with its system tab (`pthread_mutex_lock`, `os_unfair_lock`, `WaitOnAddress`);
3. **the cloister:** numbered cells, each with a slate on its door and, inside, a candle or none;
4. **the waking roll:** the kernel's ledger, one row per cell number. A thread put to sleep appears on its row; a wake strikes it through, and that cell's candle relights. The slate is never touched by the roll;
5. **thread lanes** (S3.2, S3.4 only): one horizontal track per thread, time running left to right.

### Pause beats (4 s each)
1. **S2.1:** a thread that holds a pthread mutex locks it again. The mutex can be set to error-check, normal or recursive. On this laptop, which one never comes back? *(Normal: the second lock waits forever for itself. The default behaved the same. Error-check returned a deadlock error; recursive succeeded, and then needed two unlocks.)*
2. **S3.4:** in the futex example, the spawned thread's store lands right after main's check, but before main's wait. Does main sleep forever? *(No. The wait sees 1, not the expected 0, and returns at once.)*
3. **S5.1:** eight threads take one lock 400,000 times in all: a fair lock, which serves them in order of arrival, and an unfair one. Which finishes first, and by how much? *(Unfair, by hundreds of times: about 6 ms against about 3 s, measured on this laptop. The fair lock changed hands on nearly every acquisition.)*

---

## S0. Cold open (~0.6 min)

**S0.1: One second of waiting** *[p. 135; measured]*
> One thread waits one second for another. First it waits by checking, over and over. On this laptop, that used almost the whole second of processor time. Then it waits by going to sleep, and being woken when something changes. That used a few millionths of a second. Only the operating system can put a thread to sleep and wake it. So how do you ask?

- *On screen:* two columns, *spinning* and *sleeping*, each with its loop: `while a.load(Relaxed) == 0 { std::hint::spin_loop(); }` and `while a.load(Relaxed) == 0 { wait(&a, 0); }` (from `c8_spin_vs_sleep`). Under each, processor time used during a one-second wait: *0.82–1.00 s* and *3–8 µs* (eleven runs).
  - Label: *measured on one ARM64 laptop*.

*Animation, slide S0-1 · Two candles* *(invented, three.js)*
- Two cells side by side at night, doors open, each slate chalked `0`. In each, one cream candle: the waiting thread.
- On "checking, over and over", the left candle burns, and over the one second it visibly shortens. Its height loss is drawn to scale from the measured processor time: nearly a full one-second band marked on the candle. Wax runs down its side.
- On "going to sleep", the right candle's flame is pinched out at once. Its band shows a hairline, labelled *3–8 µs*.
- At the end, both slates are rechalked `1`. The right candle relights by itself, the same height it started.

**S0.2: Title**
> Let's see what each operating system offers, and how much of it fits Rust.

- *On screen:* "Sleep on It"; subtitle "operating system primitives in Rust".

*Animation, slide S0-2 · Chalked on the door* *(invented, SVG)*
- One cell door fills the frame. The title is chalked onto its slate stroke by stroke, the subtitle smaller beneath it.
- As the last letter lands, the strip of candlelight under the door goes out.

## S1. Asking the kernel (~2.1 min)

**S1.1: Who runs, and who doesn't** *[p. 135]*
> The part of the system that matters here is the kernel, and inside it, the scheduler. It decides which thread runs, on which core, and for how long. This laptop has fourteen cores, and far more threads than that. While a thread is waiting, the scheduler can stop giving it any time at all. But first, the thread has to tell the kernel it's waiting.

- *On screen:* *kernel → scheduler: which thread, which core, how long*. Small: *this laptop: 14 cores* (`sysctl hw.ncpu`).

*Animation, slide S1-1 · Fourteen desks* *(invented, three.js, with `contrast`)*
- The scriptorium from above: fourteen desks in two rows, and, around the walls, about forty cells with candles in them.
- Candles move to desks and back in turns, a short slice each, so every desk is always lit and the candles take turns.
- On "stop giving it any time", six candles go out in their cells. Under `contrast`, those dark cells sink darker while the lit desks brighten. Their turns at the desks are simply skipped, and the other candles fill the gaps.

**S1.2: Through a library** *[p. 135]*
> Programs rarely talk to the kernel directly. In Rust, you call File open. The standard library calls the C library, which calls open, and that makes a system call, or syscall: a call into the kernel, usually through one special processor instruction. On some processors, it's literally called syscall.

- *On screen:* a chain of four cards: `File::open(…)` (Rust) → `open(…)` (the C library, `libc`) → `syscall` (the instruction) → *kernel*.

*Animation, slide S1-2 · Through the gatehouse door* *(T15 Portal, three.js `MeshPortalMaterial`)*
- The gatehouse door in its stone frame. Through it, as through a window into another scene, the inner office: the desk and the waking roll, in warmer light.
- The Rust card's slip passes through the gatehouse window and is rewritten on the way: `File::open` becomes `open`.
- On "syscall", the camera follows the slip through the door, into the office, and cuts. The door is the one step from a program into the kernel's own room.

**S1.3: Which roads are open** *[p. 135]*
> Whether you may skip the libraries depends on the system. Linux promises its system calls won't change, so a program may make them directly. It's not the usual route, but it's allowed. Mac O S makes no such promise: its kernel interface can change with each version, and only the libraries that ship with it are stable. Windows is the same.

- *On screen:* three tabs: **Linux** *system calls: stable; direct calls allowed*; **macOS** *only the system's libraries are stable*; **Windows** *only the system's libraries are stable*.

*Animation, slide S1-3 · Three roads up the hill* *(Rapier vehicle on a height field, the idea reserved for this part)*
- The monastery on a hilltop, its gatehouse at the top of the slope. The hillside is a Rapier height field; a supply cart is a Rapier vehicle (four wheels on suspension).
- **Linux:** a straight track runs up the bare slope to a side door, and a sign says *won't change*. Three versions pass (*v1, v2, v3* in the corner), and the ground along the track stays exactly the same each time. The cart climbs it directly every time.
- **macOS, then Windows:** the hillside is regenerated for each version, with new bumps and ruts from a new seed. A cart that takes the direct line up the slope reaches the gate on *v1*, slews sideways on *v2*, and tips over on *v3*. A second cart on the paved road, which is rebuilt to the same profile each version, arrives every time.
- Which carts arrive is computed and checked on the baked frames, not left to chance.

**S1.4: POSIX and pthreads** *[pp. 135–136]*
> On Unix systems, the C library is the standard way in, and a standard called POSIX adds to it. For threads, that's pthreads: threads, mutexes, reader-writer locks and condition variables. Some systems make a system call for every lock and unlock. Others do most of the work in the library, and only call the kernel to sleep or wake. That's usually faster.

- *On screen:* the C cards `pthread_create`, `pthread_join`, `pthread_mutex_t`, `pthread_rwlock_t`, `pthread_cond_t`; small: *also barriers, spin locks and one-time initialization (not covered)*.

*Animation, slide S1-4 · Answered at the window* *(invented, SVG)*
- The gatehouse window, with a queue of request slips: `pthread_mutex_lock`, `pthread_mutex_unlock`, `pthread_mutex_lock` …
- Most slips are answered at the window at once, with a small green tick: the library handled it.
- Now and then a slip reads *must wait*. That one is carried through a back door, along a corridor, to the inner office, and a counter reads *to the kernel: 2 of 14*.

## S2. The pthread locks, from Rust (~3.1 min)

**S2.1: Locked twice, and a pause** *[p. 136]*
> A P-thread mutex has attributes, and one decides what happens if the thread holding it locks it again. By default, that's undefined behaviour. You can ask for an error, a deadlock, or a second lock that simply succeeds. Which of those never comes back? {pause} The normal kind: the second lock waits forever, for itself. On this laptop, the default did the same. Error-check returned an error. Recursive said yes, and then needed two unlocks.

- *On screen:* the C cards `pthread_mutex_init`, `pthread_mutex_destroy`, `pthread_mutexattr_t`; `pthread_mutex_lock`, `pthread_mutex_trylock`, `pthread_mutex_unlock`, `pthread_mutex_timedlock` *(not on macOS)*; `PTHREAD_MUTEX_INITIALIZER` *(default settings only)*.
  - Then the four kinds, with this laptop's results from `c8_pthread_kinds`:
    - `PTHREAD_MUTEX_DEFAULT`: *undefined behaviour* (here, the same as normal);
    - `PTHREAD_MUTEX_ERRORCHECK`: `second lock 11 (EDEADLK)`;
    - `PTHREAD_MUTEX_NORMAL`: *second lock returned within 0.5 s: false*;
    - `PTHREAD_MUTEX_RECURSIVE`: `first lock 0, second lock 0; unlock 0, unlock 0, third unlock 1 (EPERM)`.

*Animation, slide S2-1 · A second peg in the same door* *(invented, Matter.js)*
- Three cell doors in a row, labelled *error-check*, *normal* and *recursive*. Each already has one wooden peg in its latch: the lock is held. A cream candle stands inside each.
- **Countdown: a second peg hangs above each latch, still. Nothing else moves.**
- Then the pegs drop, as Matter.js bodies down short chutes.
  - **Error-check:** the peg strikes the latch and bounces back out, with a red tag reading `EDEADLK`.
  - **Normal:** the peg wedges across the latch and jams there; the candle inside gutters and goes out, and stays out.
  - **Recursive:** the peg slides onto a second hook beside the first. Two pegs, and a chalk mark *2*. Later, two pegs come out one at a time; a third pull finds nothing.
- Last, a fourth door labelled *default* slides in and settles in front of *normal*, tagged *this laptop*.

**S2.2: Readers first** *[pp. 136–137]*
> The reader-writer lock has fewer options. The rules say a thread that already reads may read again, even with a writer waiting. That rules out putting writers first, so most versions favour readers. Not this laptop's: the second read waited behind the writer, and never got in. The condition variable works with a P-thread mutex, and its timed wait uses wall-clock time unless you ask for a steady clock.

- *On screen:* `pthread_rwlock_rdlock`, `pthread_rwlock_wrlock`, one `pthread_rwlock_unlock`.
  - This laptop (`c8_rwlock_twice`): *write lock, then write lock again: returned 11* (an error, not a deadlock); *read lock, a writer queues, then read lock again (same thread): still waiting 0.5 s later*.
  - Then `pthread_cond_t`: `pthread_cond_timedwait`, `pthread_cond_signal`, `pthread_cond_broadcast`; *default clock: real time (like `SystemTime`); can be set to monotonic (like `Instant`)*.

*Animation, slide S2-2 · The reading room never empties* *(invented, D3 area)*
- A D3 area chart along a time axis: *readers inside*, in blue, rising and falling but never reaching the zero line, because readers keep arriving and a reader inside keeps re-entering. A writer's orange wait bar grows along the zero line, waiting for an empty room. Tagged *illustration: readers first*.
- On "not this laptop's", the chart is redrawn as this laptop behaves: the moment the writer queues, the blue area stops admitting anyone. The one reader inside asks again, and its new entry is drawn as a blue notch queued *behind* the orange bar. Neither moves again: the notch and the bar stay frozen, with the real result beside them.

**S2.3: Shared, and moved** *[p. 137]*
> Can Rust just wrap these? Locking changes the mutex, through a shared reference, so it needs an unsafe cell. That part is easy. Moving is not. In Rust, anything you own can move. In C, a value may depend on staying at one address. It may point into itself, or be registered by its address somewhere else. The P-thread types don't promise they can move. And even a plain new function moves what it returns.

- *On screen:* `pub struct Mutex { m: libc::pthread_mutex_t, }`, then `pub struct Mutex { m: UnsafeCell<libc::pthread_mutex_t>, }` (both compiled in `c8_pthread_structs`, with the stand-in `libc` of `c8_pthread.in`; 64 bytes each); *Rust: anything you own can move* / *C: a value may depend on its address*.

*Animation, slide S2-3 · The cloister clock, carried* *(invented, Rapier + three.js)*
- A small pendulum clock hangs on the wall of cell 12, ticking steadily: a Rapier pendulum on a hinge, swinging in a clean arc. Its dial is the mutex's state.
- On "moving", the clock is lifted off its hook and carried along the cloister to cell 15. The carrying motion drives the hinge, and the pendulum swings wildly, strikes the case, and the hands jump.
- Hung again at cell 15, it ticks, but the dial is wrong, and it reads *undefined behaviour*.
- A faint note on the roll (the system's own record) still lists the clock at *cell 12*.

**S2.4: Leave it in one place** *[pp. 137–138; measured]*
> The fix is a box. The P-thread mutex gets its own allocation and stays put, and only a pointer moves. Rust's own mutex did this on every Unix until twenty twenty-two. Here, sixty-four bytes stay where they are, and eight move. But every mutex now costs an allocation, and new can't be const, so no static mutex. And with only the default settings, locking twice is undefined behaviour, so lock itself would have to be unsafe.

- *On screen:* `pub struct Mutex { m: Box<UnsafeCell<libc::pthread_mutex_t>>, }`. The terminal from `c8_pthread_box`: `size of pthread_mutex_t: 64 bytes` / `size of our Mutex (just the Box): 8 bytes` / `Mutex moved: true` / `pthread_mutex_t moved: false` / `count: 400000`.

*Animation, slide S2-4 · The winding key* *(invented, Rapier)*
- The same clock now hangs in the gatehouse, on one hook that is never moved: the allocation. Its pendulum swings steadily throughout.
- The program holds only the clock's winding key, a small brass key stamped with the hook's number: the pointer.
- On "only a pointer moves", the key is tossed from one tray to another and on into a third (`make()` returns it, then it goes into a `Vec`), tumbling as a Rapier body. The clock never stirs.
- On "costs an allocation", a second and a third hook are drilled into the gatehouse wall for two more mutexes. On "no static", a hook marked `static` stays bare.

**S2.5: Dropped while locked** *[p. 138; measured]*
> One more trap. Rust lets you forget a guard without dropping it. That's safe: the guard can never be used again. So this mutex is dropped while it's still locked. Destroying a locked P-thread mutex isn't guaranteed to work, and may be undefined behaviour. On this laptop, it refused, with "busy". These types are fine for C. They just don't fit Rust.

- *On screen:* the source's three lines, run with the boxed wrapper (`c8_pthread_forget`; `Mutex::new(..)` written as `Mutex::new()`): `let m = Mutex::new();` / `let guard = m.lock(); // Lock it ..` / `std::mem::forget(guard); // .. but don't unlock it.`. Terminal: `pthread_mutex_destroy returned 16 (EBUSY: still locked)`; the wrapper's `Drop` prints this. Small: *this laptop; elsewhere, not guaranteed*.

*Animation, slide S2-5 · The pin in the floor* *(invented, SVG)*
- The clock's case has a latch, held shut by a brass pin: the guard. The guard's job, when it's dropped, is to draw the pin and open the latch.
- On "forget", the pin slips out of reach between two floorboards, and the boards close over it. The latch stays shut.
- At the closing brace, the clock is taken down to be destroyed with its latch still shut. The terminal line appears, and a small red stamp reads *still locked*.

## S3. The futex (~3.1 min)

**S3.1: One system call, many tools** *[pp. 138–139]*
> Linux takes a different route. Its P-thread locks are all built on one system call: the futex, short for fast user-space mutex. It works on a thirty-two-bit atomic integer. Wait puts the thread to sleep. Wake, on the same atomic, wakes it. The atomic itself holds nothing new. The kernel keeps its own list of which threads wait at which address.

- *On screen:* *futex: Linux, since 2003*; `wait(&a, expected)`, `wake(&a, n)`; *the kernel remembers who waits on which address*.

*Animation, slide S3-1 · The waking roll* *(invented, SVG)*
- The waking roll's first appearance: a ledger open on the inner office's desk, one row per cell number. Beside it, the cloister, with cell 7's slate chalked `0`.
- On "wait", cell 7's candle goes out, and a small cream card with its name appears on row 7 of the roll. The slate is not touched.
- On "wake", row 7's card is struck through, and the candle in cell 7 relights.
- On "the atomic itself holds nothing new", a ring is drawn round the slate: it still reads `0`.

**S3.2: Only if it's still what you expect** *[p. 139; measured]*
> But there's a race. You check the atomic, see you must wait, and go to sleep. If the wake comes in between, it's lost. I tried it with the check and the sleep as two steps: about one round in a hundred slept through its wake. So the futex wait takes the value you expect, and if the atomic holds anything else, it doesn't sleep. The check and the sleep happen as one step. Change the value before you wake, and nothing is lost. With that, every round finished.

- *On screen:* two rows (`c8_lost_wakeup`, *not the source's code*): *check, then sleep, as two steps: 170–311 of 20,000 rounds slept through their wake-up* (ten runs); *the futex way: all 20,000 rounds finished, every run*. Label: *measured on one ARM64 laptop*.

*Animation, slide S3-2 · Between a glance and sleep* *(invented, SVG, on the thread lanes)*
- The thread lanes appear: main (cream) and the spawned thread (orange).
- **Two steps:** main glances at the slate (`0`), then, a short gap later, its card is written onto the roll. In that gap the orange lane chalks `1` and sends a wake. The wake arrives at an empty row 7, finds no card, and fades. Main's card then appears, and stays. The tally beside the lane counts *slept through* up to the measured range.
- **One step:** main's glance and its card are drawn as a single box at the desk. The orange store and wake can land only before it (then the glance reads `1`, and no card is written) or after it (then the wake finds the card). The tally reads *every round finished*.

**S3.3: Two small functions** *[p. 139]*
> In Rust, each operation becomes a small function. Wait gives the futex system call the atomic's address, the wait operation, the value we expect, and no time limit. Wake one gives the address, the wake operation, and how many to wake: one.

- *On screen:* `c8_futex_linux`'s `wait` and `wake_one`, exactly as compiled, each with its comments (`// The futex syscall.`, `// The atomic to operate on.` …), and above them `#[cfg(not(target_os = "linux"))]` / `compile_error!("Linux only. Sorry!");`. Tab *Linux*; label *compiled for Linux x86-64, not run*. Small: *`libc::` as in the usual bindings*.

*Animation, slide S3-3 · Four boxes on a slip* *(invented, SVG)*
- A request slip with four boxes, filled in as each argument line of `wait` lights up: *which call: futex*, *which slate: the atomic's address*, *what: wait*, *if it still reads: 0*. A fifth box, *time limit*, is struck through: *none*.
- The slip for `wake_one` reuses the same form: *what: wake*, *how many: 1*.
- Because this is Linux, the slip doesn't go through the gatehouse window. It goes up the straight track from S1-3, drawn small.

**S3.4: One thread waits for another, and a pause** *[p. 140; measured]*
> Now use them. The atomic starts at zero. A spawned thread waits three seconds, stores one, and wakes. Main loops while the atomic is zero, and waits. Now, say the store lands right after main's check, but before its wait. Does main sleep forever? {pause} No. The wait sees one, not the zero it expected, and returns at once. On this laptop, with three small functions around the system's own wait and wake, it printed "Waiting", and three seconds later, "Done".

- *On screen:* the `main` of `c8_futex_wait` (the source's program; `wait` and `wake_one` come from a card, *three small functions that wrap the operating system's wait and wake*), with the source's markers ① `a.store(1, Relaxed);`, ② `wake_one(&a);`, ③ `while a.load(Relaxed) == 0 {`, ④ `wait(&a, 0);`. Terminal: `Waiting...`, then `Done!`.

*Animation, slide S3-4 · Four numbered moments* *(invented, SVG, on the thread lanes)*
- The two lanes, with ①② on the orange lane and ③④ on the cream one, at their places in time.
- **Countdown: ① hangs between ③ and ④, not yet dropped. Nothing moves.**
- On "No", ① drops into the gap. At ④ the cream lane's wait reads the slate, `1`, which isn't `0`. The candle never goes out, and the lane runs straight on to `Done!`.
- On "three seconds later", the terminal prints `Waiting...`, and a seconds counter runs 0 → 3 before `Done!` appears. The counter is the real elapsed time.

**S3.5: Call the kernel only when you must** *[p. 140; measured]*
> Notice that if the atomic is already one, main never calls wait at all. The waker could skip its call too, if the sleeper first marked the atomic to say it's asleep. On this laptop, an atomic load took about a third of a nanosecond. A wake call, with nobody to wake, took over a hundred. Keep the state yourself, and call the kernel only to sleep. That's what makes futex-based locks fast. Rust's own thread parking on Linux works this way.

- *On screen:* from `c8_futex_cost`, eight runs: *relaxed load 0.34–0.41 ns*; *function call 0.76–0.83 ns*; *`wake_one`, nobody waiting: 106–142 ns*; *`wait`, value already different: 143–211 ns*; *from wake to the sleeper running again: median 7–14 µs*. Label: *measured on one ARM64 laptop*.
  - Small: *thread parking on Linux: one atomic per thread, three states: 0 idle, 1 unparked first, −1 parked*.

*Animation, slide S3-5 · A glance, or a walk* *(invented, SVG)*
- Along the bottom, the cloister drawn as a ruler of time. A glance at a slate is one small dot at the left: *0.35 ns*.
- A wake call is a walk from the cell to the inner office and back, drawn to the same scale: a line about three hundred dots long running the length of the cloister.
- Then the slate gets a third value. The waker reads it: `-1`, *asleep*, so it takes the walk. On the next round it reads `0`, *awake*, so it chalks `1` and doesn't walk at all.

## S4. The other futex operations (~2.6 min)

**S4.1: Time limits, counts, and waking for no reason** *[p. 141]*
> The futex has more operations, each with optional flags. Wait can take a time limit, on a steady clock unless you ask for wall-clock time. And it may return with no wake at all, which is why it sits in a loop. Wake takes how many threads to wake: usually one, or the largest thirty-two-bit integer, for all. It returns how many it woke.

- *On screen:* `FUTEX_WAIT` *(expected value, time limit)*; `FUTEX_WAKE` *(how many: 1, or `i32::MAX` for all; returns the number woken)*; flags `FUTEX_PRIVATE_FLAG`, `FUTEX_CLOCK_REALTIME`.

*Animation, slide S4-1 · A light under the door* *(invented, SVG, with `lightLeak`)*
- A dark cell, slate `0`, its candle out, its card on the roll's row.
- On "no wake at all", `lightLeak` flares along the door's edge and fades, though nobody came and the roll's row is not struck.
- The candle relights, the slate is read (`0`), and the candle goes out again. A small loop arrow draws itself round the three steps: *the `while` loop*.

**S4.2: Wake only some** *[pp. 141–142; c8_futex_bits]*
> With the bitset versions, each waiter also gives thirty-two bits, and a wake only reaches waiters with a bit in common. Zero one zero one reaches one one zero zero, but not zero zero one zero. That could wake a writer without waking readers. But two separate atomics are often better: the kernel keeps one list per address. And a bitset wait with all bits set is just a wait with a deadline at a fixed time.

- *On screen:* `FUTEX_WAIT_BITSET`, `FUTEX_WAKE_BITSET`; the terminal from `c8_futex_bits`: `wake 0b0101, wait 0b1100: in common 0b0100, woken: true` / `wake 0b0101, wait 0b0010: in common 0b0000, woken: false`. Small: *a plain `FUTEX_WAKE` reaches every waiter*; *bitset `u32::MAX`: a wait with an absolute deadline*.

*Animation, slide S4-2 · The crowd that parts* *(D02 Separate, D3 force simulation)*
- Twenty-four unlit candles in a loose crowd, each with a four-bit tag chalked at its base (`0b1100`, `0b0010`, `0b1111` …), seeded.
- A wake with `0b0101` is chalked above them. On "a bit in common", the force target changes: candles whose tag shares a bit with it relight and drift right; the rest stay unlit and drift left. Which side each goes is computed from the AND, not from the physics.
- On "two separate atomics", the crowd is redrawn as two rows on the waking roll, already apart, with no tags needed.

**S4.3: Move them, don't wake them** *[p. 142]*
> Requeue wakes some waiters, and moves the rest to wait on another atomic, without waking them. That suits a condition variable's notify all. Waking every thread would send them all to fight over the mutex, and all but one would sleep again. Instead, wake one, and move the rest straight onto the mutex. Compare and requeue does the same, if the first atomic still holds the expected value.

- *On screen:* `FUTEX_REQUEUE` *(wake n, move m to a second atomic)*; `FUTEX_CMP_REQUEUE` *(the same, only if the first still holds the expected value; returns woken + moved)*; *`i32::MAX`: move all*.

*Animation, slide S4-3 · One doorway, eight candles* *(invented, Matter.js)*
- **Waking all:** eight candles on the condition variable's page of the roll relight together and tumble, as Matter.js bodies, toward the one narrow doorway of the scriptorium: the mutex. One gets through; seven pile up against the frame, and one by one go out again.
- **Requeue:** the scene resets. One candle relights and walks through the doorway. The other seven stay unlit, and their cards slide in a line off the condition variable's page and onto the mutex's page of the roll. Nothing tumbles.
- The counts (1 through, 7 back to sleep; 1 woken, 7 moved) are set, not left to the physics.

**S4.4: A machine for one job, and the rest** *[pp. 142–143; c8_futex_bits]*
> Wake op is the oddest. In one step, it changes a second atomic, wakes threads on the first, and if the second's old value passes a test, wakes threads there too. It was designed for one case in one C library, which no longer uses it. A private flag says the atomic isn't shared with other processes, which saves the kernel work. And newer Linux can wait on several atomics at once.

- *On screen:* the equivalent code, as printed, compiled with stand-ins in `c8_futex_bits`: `let old = atomic2.fetch_update(Relaxed, Relaxed, some_operation);` / `wake(atomic1, N);` / `if some_condition(old) {` / `wake(atomic2, M);` / `}`; tagged *behaves as one atomic step*. Small: *operations: set, add, or, and-not, xor; tests: ==, !=, <, <=, >, >=*.
  - Then: *NetBSD: all of these; OpenBSD: wait, wake, requeue; FreeBSD: its own similar call*; *Linux 5.16 (2022): `futex_waitv`, wait on several at once*.

*Animation, slide S4-4 · A machine for one job* *(invented, Matter.js)*
- A small marble machine on the office desk. One marble is released.
- It tips a counter on slate two, which turns over to the next number (*change the second atomic*). It rolls on and taps row one of the roll, and a card there is struck (*wake on the first*). It drops into a cup that weighs slate two's old value; the cup tips, and the marble rolls on to tap row two (*wake on the second*).
- On "one C library", a paper tag on the machine reads *built for one caller*. On "no longer uses it", the tag turns over: *unused*. The machine is left on the desk, still.

**S4.5: Borrowed priority** *[p. 144; c8_futex_bits]*
> A high-priority thread waiting for a lock held by a low-priority one is stuck at the low priority: priority inversion. The fix is inheritance: the holder borrows the waiter's priority until it unlocks. For that, the kernel must read the atomic itself, so its bits are fixed. The top bit says threads are waiting. The low thirty bits name the thread that holds it. If that thread dies holding the lock, and others wait, the kernel sets the second bit.

- *On screen:* the 32-bit word from `c8_futex_bits`: `locked by thread 4242, with waiters: 0x80001092 = 10000000000000000001000010010010`, with bit 31 *waiters*, bit 30 *owner died*, bits 0–29 *thread id* labelled. Small: `FUTEX_LOCK_PI`, `FUTEX_UNLOCK_PI`, `FUTEX_TRYLOCK_PI`, `FUTEX_CMP_REQUEUE_PI`, `FUTEX_WAIT_REQUEUE_PI`; *a robust mutex: one that survives its owner dying*.

*Animation, slide S4-5 · Borrowed colour* *(invented, three.js, with `colorCorrection`)*
- In the scriptorium, one desk lamp: the lock. A low-priority candle, its flame dull blue-grey, holds it. A high-priority candle with a bright gold flame waits beside the desk, unlit.
- On "inversion", other middling candles take the desks around, and the low one gets few turns. The gold one waits on.
- On "inheritance", `colorCorrection` shifts the holder's flame to the waiter's gold, and it gets its turns at once. It hands the lamp over, and its flame shifts back to blue-grey.
- On "its bits are fixed", the slate beside the lamp shows the 32-bit word, and the three fields light one by one.

## S5. macOS (~1.2 min)

**S5.1: Fair, or fast, and a pause** *[p. 144; measured]*
> Mac O S has a full set of P-thread locks. A fair lock serves threads in order of arrival, like a queue. An unfair one lets whoever is ready take it. Eight threads, four hundred thousand locks. Which finishes first, and by how much? {pause} Unfair, by hundreds of times: about six thousandths of a second, against about three seconds. The fair lock changed hands nearly every time. Mac O S locks are often said to be fair by default. On this laptop, the default behaved like the unfair one.

- *On screen:* from `c8_unfair`, eight threads × 50,000 lock/unlock pairs, ten rounds: *default pthread mutex: 4.1–7.3 ms, changed hands on 0.1–1.1% of acquisitions*; *fair (the fair-share policy, asked for): 2.1–4.2 s, changed hands on 92–99.9%*. Label: *measured on one ARM64 laptop, macOS 27*.

*Animation, slide S5-1 · Who held it next* *(invented, D3)*
- Two strips of 120 small cells each, one per acquisition, coloured by which of the eight threads took the lock (a D3 ordinal scale over the series' colours plus four extra slate tints). Both come from one real run of `c8_unfair`, from its 10,000th acquisition on.
- **Countdown: the two strips' labels read *fair* and *unfair*; their cells are still grey.**
- On "Unfair", the cells fill in. The unfair strip is a few long runs of one colour. The fair strip is a strict rotation of all eight, `0521643705216437…`, like a turning wheel.
- Under them, two time bars grow on a log axis to *about 6 ms* and *about 3 s*.

**S5.2: Four bytes** *[pp. 144–145; c8_unfair]*
> Mac O S also has its own lighter lock, the O S unfair lock: thirty-two bits, set up from a constant, and never destroyed. Lock, try-lock, unlock. But there's no condition variable to go with it, and no reader-writer version. Newer versions of mac O S also added waiting and waking on an address, much like the futex. That's what this video's examples ran on.

- *On screen:* the C cards `os_unfair_lock`, `OS_UNFAIR_LOCK_INIT`, `os_unfair_lock_lock`, `os_unfair_lock_trylock`, `os_unfair_lock_unlock`. Terminal from `c8_unfair`: `size of os_unfair_lock: 4 bytes`; `os_unfair_lock: trylock true, trylock again false`; and from `c8_pthread_box`, `size of pthread_mutex_t: 64 bytes`. Small: *since macOS 10.12*; *wait and wake on an address: since macOS 14.4*.

*Animation, slide S5-2 · Four squares and sixty-four* *(invented, SVG)*
- A grid of 64 small squares, one per byte, fills in slate: `pthread_mutex_t`. Beside it, four squares fill in cream: `os_unfair_lock`.
- Below the small one, two empty hooks are labelled *condition variable* and *reader-writer lock*. Nothing hangs on them.
- On "newer versions", a chalk line is added under both: *wait on an address, wake by address*.

## S6. Windows (~1.8 min)

**S6.1: Heavyweight objects** *[p. 145]*
> Windows has heavyweight objects, managed entirely by the kernel: a mutex, an event, a waitable timer. Like files, they can be named, found by name, shared between processes, and given permissions, so one process may wait on an object but not signal it. You get each as a handle, and one family of wait functions works on all of them.

- *On screen:* *Windows: not run here*. `Mutex`, `Event`, `WaitableTimer` → `HANDLE`; *the wait functions: also threads, processes, input and output*.

*Animation, slide S6-1 · Plates with names* *(invented, SVG, with `bevelAlpha`)*
- Three name plates, `Mutex`, `Event` and `WaitableTimer`, rise out of the page under `bevelAlpha`, solid, with engraved names: kernel objects, as heavy as files.
- A second monastery appears across the valley (another process). A copy of the `Event` plate's handle is sent to it with one permission punched, *wait*, and one blanked, *signal*.
- On "one family of wait functions", a single wait call draws threads to the three plates, and to a thread and a process icon beside them.

**S6.2: Entered twice** *[pp. 145–146]*
> The lighter one is called a critical section. It's really a recursive mutex: you enter and leave instead of lock and unlock, and the same thread may enter again. So in Rust, entering must not hand out a mutable reference. Enter twice, and you'd hold two exclusive references to the same data: undefined behaviour. And it mustn't be moved.

- *On screen:* `CRITICAL_SECTION`: `InitializeCriticalSection`, `EnterCriticalSection`, `TryEnterCriticalSection`, `LeaveCriticalSection`, `DeleteCriticalSection`; *recursive; may not be moved*. *Windows: not run here*.

*Animation, slide S6-2 · Two keys to one book* *(invented, SVG)*
- A chapel door with a tally beside it. The cream candle enters: tally *1*, and it is handed a key marked `&mut` to the one book on the lectern.
- It enters again: tally *2*, and a second `&mut` key is handed over. Both keys turn in the same book's clasp at once, and the book flashes red: *two exclusive references*.
- The keys fade, and the tally steps down 2 → 1 → 0 as it leaves twice.

**S6.3: The slim reader-writer lock** *[p. 146]*
> Windows Vista added something better: the slim reader-writer lock. It's one pointer in size, initialized statically, never destroyed, and may be moved while nobody uses it. That makes it easy to wrap in Rust. One rule: never take a second read lock on a thread that already holds one. If a writer queues in between, you'll wait behind the writer, and the writer waits for you. A condition variable came with it, with the same properties.

- *On screen:* `SRWLOCK`, `SRWLOCK_INIT`: `AcquireSRWLockExclusive`, `AcquireSRWLockShared`, the `TryAcquire…` and `Release…` pairs; `CONDITION_VARIABLE`, `SleepConditionVariableSRW`, `SleepConditionVariableCS`, `WakeConditionVariable`, `WakeAllConditionVariable`. *Windows: not run here*.

*Animation, slide S6-3 · The queue that closes on itself* *(invented, Rough.js)*
- A hand-drawn queue in pencil: thread one holds a read lock. A writer arrives and is sketched in line, waiting for thread one.
- Thread one asks again to read, and is sketched into the line *behind* the writer.
- The two "waits for" arrows are drawn one after the other, and the second closes the loop: a pencilled circle that nobody can leave. Its hachure darkens, and the word *deadlock* is pencilled inside it.

**S6.4: Wait on an address** *[pp. 146–147]*
> And since Windows eight: Wait On Address. It takes the atomic's address, the address of the value you expect, the size, from eight to sixty-four bits, and a time limit in milliseconds. If they match, it sleeps, and no wake can be lost in between. Wake By Address Single wakes one waiter, and Wake By Address All wakes every one. It's the futex, by another name.

- *On screen:* `WaitOnAddress(address, &expected, size, milliseconds)`; `WakeByAddressSingle(address)`, `WakeByAddressAll(address)`; *8, 16, 32 or 64 bits; `u32::MAX` ms: no time limit*. *Windows: not run here*.

*Animation, slide S6-4 · One shape, three shadows* *(T13 TwoShadows, three.js, with a third light)*
- A solid object turns slowly in the middle of a stone room: a slate with a sleeping candle bound to it, *sleep here, if it still reads what you expect*.
- Light from the left casts its shadow on one wall: the Linux tab, `FUTEX_WAIT` / `FUTEX_WAKE`, *32 bits*.
- On "Wait On Address", a light from the right casts the Windows shadow on the other wall: `WaitOnAddress` / `WakeByAddressSingle` / `WakeByAddressAll`, *8–64 bits*.
- On "another name", a third light from above casts a shadow on the floor: the macOS tab, *wait on an address (14.4 and later)*, with the *this laptop* badge. Three walls, one object.

## S7. Close (~0.5 min)

**S7.1: Keep the state yourself** *[p. 147]*
> So. A system call is slow, and usually goes through the system's libraries. P-thread types were built for C, and don't like being moved. Linux, Windows, and newer mac O S can all sleep on an address, only while it still holds the value you expect. With that, you keep the state yourself, and only ask the kernel to put you to sleep.

- *On screen:* four lines: *system calls: slow; go through the system's libraries*; *pthread types: made for C, not for moving*; *futex · WaitOnAddress · wait on an address: sleep only if it still reads what you expect*; *keep the state yourself*.

*Animation, slide S7-1 · Two candles, again* *(callback to S0-1)*
- The two cells from the opening. The four summary lines are chalked onto four slates along the cloister as each is said.
- On "only ask the kernel to put you to sleep", the left candle, the one that spun, is pinched out too. Both cells go dark together, both slates read `0`, and the roll gains two cards.

**Storyboard notes (2026-12-18)** The storyboard (`video/`, `storyboard/index.html`; 28 scenes, 182 stills, about 14:32 at the estimate) follows this outline slide for slide. Code cards come from `video/tools/make-code.mjs` and pass `verify-code` (0 missing). The narration is the outline's words; the only addition is a `{gap}` cue before each `<gap 4>`. Effects: `contrast` in S0101, `lightLeak` in S0401, `colorCorrection` in S0405, `bevelAlpha` in S0601. Deviations: S0102 cuts to the office once the door fills the frame (a camera can't pass into a portal); S0203 and S0204 draw their Rapier bakes in SVG; S0405 is SVG, not three.js, so the three.js scriptorium of S0101 isn't repeated; S0403 closes the doorway to all but one candle with a collision filter so the count is set; S0404's marble run is time-warped onto its cues; S0604's wall text is an overlay, labelled an illustration; S0701's summary lines sit on four chalk boards. No `series.tsx` bug needed working around. See `STORYBOARD_NOTES.md`.

---

## Appendix A: Checks and corrections

**What was compiled and run** (`../check/check.py`; all 13 `c8_*` cases match, 2026-12-18):
- `c8_futex_linux`: the source's `wait`, `wake_one` and usage `main`, exactly as printed, compiled to assembly for `x86_64-unknown-linux-gnu` (`// check: asm`). A stand-in `mod libc` declares `syscall` (variadic) and `SYS_futex = 202`, `FUTEX_WAIT = 0`, `FUTEX_WAKE = 1` and `timespec`, from the Linux x86-64 headers. The calls appear as `mov edi, 202` … `call qword ptr [rip + syscall@GOTPCREL]`. Not run: no Linux machine here.
- `c8_futex_wait`: the same `main`, run on this Mac with `wait`/`wake_one` from three small functions over `os_sync_wait_on_address`, `os_sync_wake_by_address_any` and `_all` (macOS 14.4+). Output `Waiting...` / `Done!`.
- `c8_spin_vs_sleep`, `c8_futex_cost`, `c8_lost_wakeup`: measurements (not the source's code); stdout holds only facts that hold on every run.
- `c8_pthread.in` with `c8_pthread_structs`, `c8_pthread_box`, `c8_pthread_forget`, `c8_pthread_kinds`: the source's three wrapper structs (plain, `UnsafeCell`, `Box<UnsafeCell<…>>`), the last with real macOS pthread calls (types and constants from the SDK headers).
- `c8_rwlock_twice`, `c8_unfair`, `c8_static_mutex`, `c8_futex_bits`.

**Corrections and updates to the source** (the video follows what was measured or compiled):
1. **macOS's default pthread mutex was not fair here.** The source says macOS locks "behave as fair locks by default". On this laptop (macOS 27.0.1), the default mutex behaved like the first-fit policy: it changed hands on 0.1–1.1% of acquisitions and took 4–7 ms (ten rounds). Only a mutex explicitly set to the fair-share policy (`pthread_mutexattr_setpolicy_np`, `PTHREAD_MUTEX_POLICY_FAIRSHARE_NP`) was fair: 92–99.9% handoffs, 2.1–4.2 s. The narration says "often said to be fair by default" and then what this laptop did. The source's general point about fair locks under contention is borne out, dramatically.
2. **macOS now has address-based waiting:** `os_sync_wait_on_address` and its wake functions, since macOS 14.4 (2024; `__API_AVAILABLE(macos(14.4))` in the SDK header). The source's macOS section predates it. S5.2 and S6.4 say so, and the Mac runs use it.
3. **A recursive read lock on macOS waits behind a queued writer.** The source says recursive read locks "are guaranteed to succeed, even if there are writers waiting". On this laptop, a thread holding a read lock that asks again, after a writer has queued, was still waiting 0.5 s later: a deadlock (`c8_rwlock_twice`). S2.2 states the rule and then this laptop's behaviour.
4. **Write-locking a macOS reader-writer lock twice returned an error,** `11` (`EDEADLK`), rather than deadlocking (`c8_rwlock_twice`). The source says it "will always result in a deadlock". S2.2 shows the result.
5. **macOS has no `pthread_mutex_timedlock`** (it isn't in the SDK headers; timeouts are optional in POSIX). Shown as *(not on macOS)*.
6. **The default kind on macOS is the normal kind** (`PTHREAD_MUTEX_DEFAULT` is defined as `PTHREAD_MUTEX_NORMAL`), and a second lock from the holding thread didn't return (`c8_pthread_kinds`). POSIX leaves the default undefined; S2.1 says both.
7. **Destroying a locked pthread mutex returned `16` (`EBUSY`) on this laptop** (`c8_pthread_forget`). The source's point stands: it isn't guaranteed anywhere, and may be undefined behaviour. The video labels the result *this laptop*.
8. **`Mutex::new(..)`** in the forget example isn't Rust; it's compiled as `Mutex::new()` and labelled so.
9. **The wake-op equivalent** (p. 143) compiles exactly as printed, given a two-argument `wake` and a `some_condition` that takes the `Result` `fetch_update` returns (`c8_futex_bits`). It's shown as *behaves as one atomic step*.
10. **"Six priority inheriting futex operations"** (p. 144): the source names five. The video lists the five and gives no count. The sixth wasn't checked.
11. **The lost wake-up demonstration is not the source's code.** It checks the flag, then sleeps on a separate address (so the sleep can't see the flag), with a 20 ms timeout to rescue a lost wake. 170–311 of 20,000 rounds slept through, in ten runs. The futex-style version has no timeout, so finishing proves no wake was lost.
12. **Standard-library history** (the boxed pthread mutex before Rust 1.62, Linux parking since 1.48, Windows SRW locks since 1.49, Windows XP until 1.51) is the source's and wasn't checked; the video mentions only the box ("until twenty twenty-two") and that parking on Linux "works this way". Today's standard `Mutex` on this Mac: `const` `new` works in a `static`; `Mutex<()>` is 16 bytes; dropping it with a forgotten guard raised no error (`c8_static_mutex`). The video makes no claim about its internals.
13. **Typos in the source,** not shown: "somtimes" (p. 137); a zero-width space in `<​=` (p. 143).

**Not checked** (labelled on screen): everything about Windows; Linux behaviour beyond compiling the two functions (the futex operations, flags, return values, priority inheritance and `futex_waitv` are from the source; the three priority-inheritance masks are the Linux header values); the BSD systems; that some systems make a syscall for every lock operation.

## Appendix B: Coverage

| PDF pages | Content | Beats |
|---|---|---|
| 135 | Blocking needs the kernel; the scheduler | S0.1, S1.1 |
| 135 | Syscalls through libraries; `File::open`, `fopen`, the `syscall` instruction | S1.2 |
| 135 | POSIX and libc; Linux's stable syscalls; macOS and Windows libraries only | S1.3, S1.4 |
| 136 | Library versus kernel share of the work; pthreads overview | S1.4 |
| 136 | `pthread_mutex_t`: init, attributes, recursive behaviour, trylock, timedlock, static initializer | S2.1 |
| 136–137 | `pthread_rwlock_t`; `pthread_cond_t` and its clocks; barriers, spin locks, once (named only) | S2.2, S1.4 |
| 137 | Wrapping in Rust: `UnsafeCell`; moving | S2.3 |
| 138 | `Box`; overhead; `const fn new`; recursive locking; `mem::forget` and destroying a locked mutex | S2.4, S2.5 |
| 138–139 | The futex: history, 32-bit atomic, wait and wake, expected value, lost wake-ups | S3.1, S3.2 |
| 139 | `wait` and `wake_one` | S3.3 |
| 140 | The usage example; spurious wake-ups; avoiding syscalls; parking's three states | S3.4, S3.5 |
| 141 | Futex arguments, flags; `FUTEX_WAIT`, `FUTEX_WAKE` | S4.1 |
| 141–142 | `FUTEX_WAIT_BITSET`, `FUTEX_WAKE_BITSET` | S4.2 |
| 142 | `FUTEX_REQUEUE`, `FUTEX_CMP_REQUEUE` | S4.3 |
| 142–143 | `FUTEX_WAKE_OP`; `FUTEX_PRIVATE_FLAG`; the BSDs; `futex_waitv` | S4.4 |
| 144 | Priority inheritance; the PI word; robust mutexes | S4.5 |
| 144 | macOS: libraries only; fair locks | S5.1 |
| 144–145 | `os_unfair_lock` | S5.2 |
| 145 | Windows API; heavyweight kernel objects | S6.1 |
| 145–146 | `CRITICAL_SECTION` | S6.2 |
| 146 | SRW locks; `CONDITION_VARIABLE` | S6.3 |
| 146–147 | `WaitOnAddress`, `WakeByAddress…` | S6.4 |
| 147 | Summary | S7.1 |

**Dropped:**
- the names of the third-party crates (the C-library bindings are kept only as `libc::` in code; the Windows bindings and the futex helper crate aren't named) and the manual page references;
- C++'s 2020 `atomic_wait`/`atomic_notify`;
- the detailed bit encoding of `FUTEX_WAKE_OP` (the operations and comparisons are listed on screen);
- the standard library's Windows history (XP, Vista boxes, the 2020 movability documentation);
- forward references to building locks.

## Appendix C: Pronunciation

| Written | Say |
|---|---|
| futex | "FEW-tex" |
| pthread, pthreads | "P-thread", "P-threads" |
| POSIX | "POZ-icks" |
| macOS | "mac O S" |
| `libc` | "the C library" (never "lib-see") |
| syscall | "syscall" once, after "system call"; "system call" elsewhere |
| `File::open` | "File open" |
| `UnsafeCell` | "an unsafe cell" |
| `EBUSY`, `EDEADLK` | "busy"; "an error" (the code is on screen only) |
| `os_unfair_lock` | "the O S unfair lock" |
| `i32::MAX` | "the largest thirty-two-bit integer" |
| `0b0101`, `0b1100`, `0b0010` | "zero one zero one", "one one zero zero", "zero zero one zero" |
| `CRITICAL_SECTION` | "a critical section" |
| `SRWLOCK` | "the slim reader-writer lock" |
| `WaitOnAddress`, `WakeByAddressSingle`, `WakeByAddressAll` | "Wait On Address", "Wake By Address Single", "Wake By Address All" |
| Windows 8, Windows Vista | "Windows eight", "Windows Vista" |
| 2022 | "twenty twenty-two" |
- No lone letters are spoken: the atomic in the example is "the atomic", never "a". Check "mac O S" and "P-thread" in the first voice pass; if v4 runs the letters together, write "Mac-O-S" and "P thread".

## Appendix D: Device ledger

S0-1 two candles, one burned by measured processor time (three.js) · S0-2 the title chalked on a door slate · S1-1 fourteen desks, sleepers left dark under `contrast` (three.js) · S1-2 T15 through the gatehouse door into the kernel's room · S1-3 three roads up the hill, a Rapier cart on a height field · S1-4 slips answered at the gatehouse window · S2-1 a second peg dropped into three latches (Matter.js) · S2-2 a D3 area of readers that never reaches zero · S2-3 a pendulum clock carried to another cell (Rapier) · S2-4 the clock left on one hook, its winding key tossed (Rapier) · S2-5 the guard's pin lost under the floorboards · S3-1 the waking roll, slate untouched · S3-2 a wake lost between a glance and sleep (lanes) · S3-3 a slip with four boxes · S3-4 four numbered moments, one dropped into the gap (lanes) · S3-5 a glance against a walk, and a three-state slate · S4-1 `lightLeak` under a door with nobody there · S4-2 D02 a crowd of candles parting by a shared bit · S4-3 eight candles at one doorway, then cards moved between pages (Matter.js) · S4-4 a marble machine for one caller (Matter.js) · S4-5 a holder's flame recoloured by `colorCorrection` (three.js) · S5-1 two strips of real lock owners (D3) · S5-2 four squares against sixty-four · S6-1 name plates under `bevelAlpha` · S6-2 two `&mut` keys to one book · S6-3 a pencilled queue that closes on itself (Rough.js) · S6-4 T13 one shape, three shadows · S7-1 callback to the two candles.

**Gallery scenes and untried ideas used** (each once):
- **T15 Portal:** a system call, the one door from a program into the kernel's own room (S1-2). Earlier use: into a proven core.
- **D02 Separate:** sleeping waiters parting by whether their bitset shares a bit with the wake (S4-2). Earlier use: two kinds of event separating.
- **T13 TwoShadows** (with a third light): one mechanism, sleep on an address while it holds the expected value, cast as Linux's futex, Windows' `WaitOnAddress` and macOS's wait on an address (S6-4). Earlier use: one object as record or as map.
- **Rapier vehicle on a height field** (never used before; reserved for this part): Linux's stable system calls as a track that never changes, against macOS and Windows hillsides that change with every version (S1-3).
- **Not used from the pool:** D05 Stream and K02 SketchOn.

**Rejected because earlier outlines use them:**
- a moved value whose arrow stays behind and tears (*While You Wait* part 3) → a pendulum clock that goes wrong when carried, still listed under its old cell;
- a stage screw for "don't move it" (*While You Wait*) and claim tickets for a box (many) → a clock left on one hook, and its winding key;
- a lantern moving through a town at night as the processor (*What Runs Next*) → candles that stay in their cells, lit or out;
- bells for waking (*Asleep Until the Bell*, bell towers in several) and a doorbell for `notify` (part 1) → a card struck from the roll and a candle relit;
- a sofa and a doorway for readers and a writer (part 1) → a D3 area that never reaches zero;
- pigeonholes (part 3) → hooks in the gatehouse wall;
- an hourglass for a timeout (*Asleep Until the Bell*) → no timeout device;
- a Rube Goldberg machine (*Purpose-Built*) → a small marble machine with one caller's tag, kept to four steps of the real operation.

**A cousin elsewhere:**
- *Ten Percent Right* has a candle whose flame burns without the candle getting shorter, for an iteration that changes nothing. Here the candles are threads, and their height lost is measured processor time.
