# While You Wait *(working title)*
### Asynchronous Rust, in three parts: what it means to wait without stopping, how to share the turns, and what a future really is

*An outline for three videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Fundamentals of Asynchronous Programming": `material/The-Rust-PL.pdf`, PDF pp. 308–337. Builder tags like *[p. 312]* name the source pages, for the builder only. Every program, run and compiler message on screen was compiled and run with rustc/cargo 1.98.1 and `trpl` 0.3.0. `check/check.py` rebuilds all 60 cases in a scratch copy and compares them with `check/expected/`, including the time each line arrived. Numbers that vary are in `check/MEASURED.md`.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Three videos, each standalone.**
  - ***While You Wait*** (Part 1 here, ~11 min): computing against waiting; blocking; concurrent against parallel; futures, `async` and `await`; a program that fetches a page's title; laziness; what `async fn` turns into; runtimes and `block_on`; the state machine; two pages at once, `select` and `Either`.
  - ***Whose Turn Is It?*** (Part 2 here, ~11 min): `spawn_task` and its handle; `join` and fairness; async channels, why messages arrive in a rush, why a program never ends, `async move`, `join!`; starvation, `sleep` against `yield_now`; building `timeout`.
  - ***Ask Again Later*** (Part 3 here, ~12.5 min): the `Future` trait, `poll` and `Poll`; how a runtime knows when to ask again; a list of futures and its error; `Pin` and `Unpin`; streams and `StreamExt`; futures, tasks and threads, and when to use which.

  "Part 1" to "Part 3" are labels for the builder. No video says them, and none mentions another. Parts 2 and 3 each open with a short recap of what they need.
- **They never point at their source.** Not "the book", "chapter", "listing", "section", or a page. No forward references.
- **Code, commands and output are exact,** as the tools print them today (Appendix A lists each difference from the printed text). Pages are fetched from a small web server on the same machine (`check.py` runs it), so the results repeat. It's labelled *a small local server*, and its delays are shown. Anything drawn that isn't real output, or code that isn't in the source, is tagged *illustration* or *for example*. Counts and speeds that vary carry *measured on one laptop*.
- **The `trpl` crate** is named once in each video, as "a small teaching crate that re-exports parts of two widely used ones, futures and Tokio".
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the three, or from earlier outlines in `products/` (grepped; replacements are in Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `magnify`, the slivers of real work inside a download (S1-1);
    - `pattern`, the memory every waiting thread keeps for itself (S1-2);
    - `checkerboard`, one core's time, cut into alternating squares (S2-4);
    - `linearGradient`, the border between ordinary code and async code (S5-3);
    - `starburst`, the first page home (S6-4);
    - `duotone`, a future that was dropped half-way (S6-5).
  - **Part 2:**
    - `linearProgressiveBlur`, the lines that never got printed (S1-3);
    - `noiseDisplacement`, a message arriving at a waiting receiver (S2-1);
    - `fractalNoise`, not knowing how many messages are still to come (S2-2);
    - `glow`, the sender that is still alive (S2-5);
    - `levels`, the future that gets no turn (S3-2);
    - `curves`, five seconds of daylight gone while nobody could look up (S4-3).
  - **Part 3:**
    - `blur`, a future put back to sleep (S1-6);
    - `colorKey`, everything that makes two futures different, removed (S2-1);
    - `tear`, a reference left behind by a move (S3-2);
    - `invert`, the one character that turns `Unpin` into its opposite (S3-6);
    - `pageTurn`, the next item of a stream (S4-1);
    - `halftoneLinearGradient`, from fine grain to coarse: futures, tasks, threads (S5-1).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `&mut`, `::`, `<'_>`, `!Unpin`, `->`, `?` and rustc's gutter in JetBrains Mono. Ligatures stay off.

---

## 0. Production frame

| | Part 1 · *While You Wait* | Part 2 · *Whose Turn Is It?* | Part 3 · *Ask Again Later* |
|---|---|---|---|
| **Target runtime** | ≈ 11 min: 8 sections, 28 beats, about 8,900 characters (at about 14 a second) | ≈ 11 min: 6 sections, 25 beats, about 8,500 characters | ≈ 12.5 min: 7 sections, 29 beats, about 10,100 characters |
| **Assumed audience** | Writes ordinary Rust: functions, closures, `Option`, `match`, traits. Has heard of threads. Needs no async at all. | Same, and knows what a channel is in outline. Futures, `await` and the runtime get a 25-second recap. | Same, and has written an `async` block or two. Knows `Box`, references and traits. |
| **Thesis** | Much of what programs do is waiting. `async` marks the places where a piece of code may be paused while it waits, so one thread can look after many waits. An async function returns a future, which does nothing until it's awaited, and a runtime has to run it. Two futures handed over together wait together. | Inside one async block, things happen in order. Things happen at the same time only when you hand several futures to something that takes turns between them. A future gives up its turn only at an `await`, so you decide where the turns change. | `await` is built on one question, *are you ready?*, and one promise, *I'll tell you when to ask again*. A future can hold references to itself, so it must not move once it has started: that's what `Pin` says. A stream is the same question asked for a sequence. |
| **One-line answer** | Don't wait at one table: mark where the waiting is, and go round. | Await in order, or join to take turns, and give way often enough. | Ask, go away, come back when called, and don't move the furniture. |

**Terminology** (say each once, where it first appears):
- **Part 1:** CPU-bound, I/O-bound; blocking; concurrent, parallel, serial; future; `async`, `await`; polling; lazy; postfix; runtime, executor; `block_on`; state machine; `select`; `Either`, `Left`, `Right`.
- **Part 2:** task; `spawn_task`; task handle; `join`; fair; sender, receiver; unbounded; closed channel; `while let`; `async move`; `join!`; starving; `yield_now`; cooperative multitasking; timeout.
- **Part 3:** `poll`, `Poll`, `Ready`, `Pending`; context, waker; trait object; self-referential; `Pin`, pinned; marker trait; `Unpin`; `pin!`, `Box::pin`; stream; extension trait, `StreamExt`; `poll_next`; granularity; work stealing.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`): ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6; blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - keywords violet, and `async`, `await` and `move` with them;
  - types, traits and variants (`Future`, `Poll::Ready`, `Either::Left`, `Pin`) teal;
  - values and strings gold; functions, methods and macros blue; attributes and lifetimes orange;
  - compiler errors and panics red, warnings gold, successful runs green;
  - **two futures side by side:** the first is always blue (#6aa9ff), the second orange (#e08a5b), a third slate. A future keeps its colour for the whole video.
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card.** Where time matters, a narrow column on its left shows the second at which each line arrived, from `check/expected`;
  3. **the compiler message card;**
  4. **the time chart:** one horizontal row per future, time running left to right to a labelled scale. A solid block is work, a thin line is waiting. Every timing claim is read off it. Durations are always to scale;
  5. **the countdown ring.**
- **Worlds,** each used lightly, only where it shows the mechanism:
  - Part 1: **a chess simultaneous exhibition.** One strong player goes round many boards. A board is a future, the player is the thread, and the organiser, who keeps the list of tables, is the runtime.
  - Part 2: **several rods on one fishing pier.** One angler, who can only have their hands on one rod at a time.
  - Part 3: **backstage at a theatre.** The actors in their dressing rooms are futures, the stage manager is the runtime, and the call boy is the waker. (*Stand-Ins*, the Kani series' video on stubs and contracts, also uses a theatre, with tape marks, a prompt book, a prop table and a revolve. None of those is used here.)
- **People** are plain silhouettes with a clear pose; nobody is named.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled and run; `check/`)
- **Part 1:**
  - **The pages** (`check.py`'s server): `/openings` answers after 0.3 s with the title *Chess openings*; `/endgames` after 1 s, *Chess endgames*; `/blank` after 0.1 s, with no title; `/hall` at once, *The hall*.
  - **`page_title(url)`**, as three awaits' worth of steps (`p1_title`), as one chain (`p1_title_chained`), and written out as a plain function (`p1_title_desugared`). All three print the same.
  - **`greet()`** (*for example*), called without `await`: prints `before`, `after`, and rustc warns `unused implementer of `Future` that must be used`, `futures do nothing unless you `.await` or poll them`. With `await`: `before`, `hello from the future`, `after`.
  - **`async fn main`:** ``error[E0752]: `main` function is not allowed to be `async` ``. An `await` in an ordinary function (*for example*): ``error[E0728]: `await` is only allowed inside `async` functions and blocks``.
  - **The same slow page twice** (*for example*): awaited in turn, 2.0 seconds; both futures saved first and then awaited, still 2.0 seconds; under `trpl::join`, 1.0 seconds.
  - **The race** with `trpl::select`: `…/openings returned first`, `Its page title was: 'Chess openings'`, whichever way round the two are given. With `/blank`: `It had no title.`
  - **The loser** (*for example*): `quick` sleeps 100 ms, `slow` 500 ms. The run prints `slow: started`, `quick: done`, `a second later`. `slow: done` never appears.
- **Part 2:**
  - **Two counting loops,** 1 to 9 and 1 to 4, half a second between lines:
    - spawned task and main block: stops after 2.1 s at `hi number 5 from the first task!`. 40 runs gave 9 different orders;
    - with `handle.await.unwrap()`: all 13 lines, 4.5 s;
    - under `trpl::join`: all 13 lines, 4.5 s, and the same order in 40 runs out of 40;
    - awaited one after the other: nine lines, then four, 6.5 s.
  - **Four messages,** `hi`, `from`, `the`, `future`:
    - in one block: all four at 2.0 s, and the program never ends;
    - in two joined blocks: at 0.0, 0.5, 1.0 and 1.5 s, and it still never ends;
    - with `async move`: the same, and it ends at 2.0 s;
    - with a second sender, every 1.5 s: `hi`, `more`, `from`, `the`, `messages`, `future`, `for`, `you`, and it ends at 6.0 s.
  - **`slow(name, ms)`,** which blocks the thread: `a` needs 30, 10 and 20 ms, `b` needs 75, 10, 15 and 350.
    - no awaits between: `a` finishes after about 0.5 s;
    - with `sleep(1 ms)` or `yield_now()` between: the two take turns, and `a` finishes after about 0.2 s;
    - with no await at all (*for example*): `b` never starts.
  - **1,000 sleeps of a nanosecond** took 1.16 s; **1,000 `yield_now`** took 79 µs (*measured on one laptop*).
  - **`timeout`:** `Failed after 2 seconds`. With work that takes one second: `Succeeded with 'Finally finished'`. With work that blocks the thread for five seconds (*for example*): also `Succeeded with 'Finally finished'`, after 5.0 s. With a retry loop around it (*for example*): `try 1: too slow`, `try 2: too slow`, `try 3: a reply`, after 1.1 s.
- **Part 3:**
  - **`Countdown(2)`** (*for example*), a future written by hand. Polled three times: `Pending`, `Pending`, `Ready("go")`.
  - **Polled again after `Ready`** (*for example*): `` `async fn` resumed after completion ``.
  - **How often is it asked?** (*for example*) A one-second wait, asked in a bare loop: 33 million times. Under the runtime: twice.
  - **`Forgetful`** (*for example*), which returns `Pending` and arranges no wake-up: prints `polled` once and hangs.
  - **`vec![a, b]`** with two async blocks (*for example*): E0308, ``no two async blocks, even if identical, have the same type``.
  - **`Vec<Box<dyn Future<Output = ()>>>`** into `join_all`: ``error[E0277]: `dyn Future<Output = ()>` cannot be unpinned``. Fixed with `pin!`, or with `Box::pin`: the eight messages, 6.0 s.
  - **Pin facts** (*for example*): moving a `Pin<Box<String>>` leaves the data's address unchanged; a pinned `String` can be swapped for another, `hello -> goodbye`; swapping a pinned future gives E0596, ``cannot borrow data in dereference of `Pin<&mut impl Future<Output = u8>>` as mutable``.
  - **A stream** of ten doubled numbers: E0599 without `use trpl::StreamExt;`, then `2` to `20`. With `.filter(|n| n % 3 == 0)`: 6, 12, 18. A channel's receiver as a stream, keeping words longer than three letters (*for example*): `from` at 0.5 s, `future` at 1.5 s.
  - **`UpTo`** (*for example*), a stream written by hand with only `poll_next`: `next` and `filter` work on it.
  - **A thread and an async block** joined by a channel: 1 to 10, one a second.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S4.4, No `await`.** The program prints *before*, calls the async function `greet`, and prints *after*. What comes out? *(Only `before` and `after`. The future was made and thrown away.)*
  2. **S6.1, Save them first.** One slow page takes a second. Two, awaited in turn, take two. Now make both futures first, and only then await each. How long? *(Still two seconds. Making a future doesn't start it.)*
  3. **S6.5, The loser.** `quick` needs a tenth of a second and wins. `slow` needs half a second. The program stays alive for another full second. Does `slow: done` get printed? *(No. `select` dropped it, and nobody asks a dropped future for anything.)*
- **Part 2:**
  1. **S1.6, One after the other.** Both loops are async blocks. Take out the join, and write `fut1.await;` then `fut2.await;`. What order do the lines come in? *(All nine of the first, then all four of the second: 6.5 seconds.)*
  2. **S2.5, It never ends.** All four messages have arrived, half a second apart. The loop ends when the channel closes, and the channel closes when the sender is dropped. Why does this program hang? *(The sender belongs to the outer block, and the outer block is waiting for the loop.)*
  3. **S4.3, Two seconds, or else.** The work given to `timeout` blocks the thread for five seconds. The limit is two. What does it print? *(`Succeeded with 'Finally finished'`, after five seconds. The timer never got a turn.)*
- **Part 3:**
  1. **S1.7, Nobody to call.** A hand-written future returns `Pending` the first time and would return `Ready` the second. It never touches its waker. What happens? *(It's polled once, and the program waits for ever.)*
  2. **S3.4, The box moves.** `b1` is a pinned box. `let b2 = b1;`. Does the data inside move? *(No. Only the pointer moved.)*
  3. **S4.4, Three answers.** `poll_next` returns `Poll<Option<Item>>`. What are the three things it can say? *(Not yet; here's one; there are no more.)*

---

# PART 1 · *While You Wait* (~11 min)

## S0. Cold open (~0.8 min) *[pp. 308–309]*

**S0.1: Forty minutes instead of eight hours**
- A strong chess player takes on twelve people at once. The player needs five seconds for a move. The others need almost a minute each. Finish the games one at a time, and that's eight hours, most of it spent watching somebody think. So instead they make a move, and walk on to the next board. By the time they're back at the first, the answer is ready. Forty minutes. Same player, same moves. They just didn't stand and wait.
- *On screen:* *12 boards · 40 moves each · 5 s for the player, 55 s for the opponent* (*for example*); `8 hours` against `40 minutes`.

*Animation, slide S0-1*
- A hall seen from above: twelve boards on tables set in a horseshoe, one standing silhouette inside it. On "one at a time", the player stops at the first board. A wall clock over the door spins through forty minutes, and the player shifts one table along; a faint tally of eight hours fills beneath the clock.
- On "walk on to the next board", the clock rewinds. The player makes one slow, even lap, and each opponent's hand goes to a piece just after the player has left.
- On "by the time they're back", the lap closes exactly as the first opponent lets go of a piece. End state: both totals side by side, `8 hours` dim, `40 minutes` bright.

**S0.2: Title**
- Title "While You Wait"; subtitle "asynchronous Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- The hall's large wall board, the kind with slots for hanging pieces so that everyone can see a game. Its pieces are lifted off, and the letters of the title are hung in the slots one row at a time, each swinging a little on its hook and settling.

## S1. Two ways of being slow (~1.5 min) *[pp. 308–309]*

**S1.1: Working, or waiting**
- Programs are slow for two reasons. Say you export a video you've made. The processor works flat out until it's done. That's CPU-bound: a faster processor makes it quicker. Now say you download a video. The processor has almost nothing to do: a moment's work when some data arrives, then nothing, then another moment. That's I/O-bound, limited by how fast data comes in. To a processor, a second is a very long time. It could have done billions of things.
- *On screen:* the time chart with two rows, *export* and *download*; labels *CPU-bound*, *I/O-bound*.

*Animation, slide S1-1*
- The time chart's first use. The export's row fills with one solid block, left to right. The download's row draws as a thin line with a few hairline ticks on it.
- On "a moment's work", `magnify` (its only use) passes a lens along the download's row. Inside the lens the hairlines turn out to be tiny solid blocks, far apart.
- On "billions of things", the gap between two ticks is bracketed: *nothing to do here*. End state: one row nearly all solid, one nearly all empty.

**S1.2: A call that blocks**
- Most functions that read from a network or a file are blocking: the call doesn't return until the data's there, and your thread can do nothing else meanwhile. The operating system will run some other program in the gap. But it doesn't know that your own program also had a second download to start, or a button to redraw. You could give each download its own thread. That works, until there are a lot of them. Every thread takes memory and system resources, even one that's only waiting.
- *On screen:* *blocking: the call returns when the data is there*; *one thread per download*.

*Animation, slide S1-2*
- The player sits down at one board, chin on hand. Around the room, at the other boards, opponents finish their moves, and one after another they look up. Nobody comes.
- On "its own thread", more players walk in, one per board, until each table has two silhouettes, both still. On "takes memory", a square of hatching, `pattern` (its only use), is laid down behind every seated player: space that's reserved and not used for anything else.
- End state: a full hall, hatched nearly edge to edge, and hardly anyone moving.

**S1.3: Say where you might wait**
- What you'd like is a call that doesn't block: it says *not ready yet*, and lets you get on with something else. That's what async is for. You write your code in the ordinary order, and mark the places where it may have to wait. Something else, called a runtime, decides what runs in the gaps.
- *On screen:* *you mark where the code may pause · a runtime decides what runs meanwhile*.

*Animation, slide S1-3*
- A chess clock, close up: two faces, two buttons. While your own button is up, your time runs. On "mark the places", a hand presses the button, one clean click: the left face stops and the right one starts. Pressing it is how a player says *over to you*.
- Beside it, a plain block of code lines (*illustration*, greeked) with a small clock button set at the end of two of them. On "what runs in the gaps", the space after each button opens, and a line of another colour runs through it.
- End state: the code in its original order, with two pauses in it, both filled.

## S2. Concurrent, or parallel (~1.4 min) *[pp. 309–310]*

**S2.1: One person, two tasks**
- Two words first, because they're easily mixed up. One person has two jobs, A and B. They do a bit of A, get stuck, do a bit of B, and go back. At any moment they're only doing one thing, but both jobs are under way. That's concurrency.
- *On screen:* A and B with their steps; one route through them: A1, B1, A2, B2, A3, A4, B3.

*Animation, slide S2-1*
- Two score sheets, the ruled pads where players write down their moves, headed **A** and **B**. One pen. It writes A1, crosses to the other sheet for B1, comes back for A2, and so on in the order on the right, leaving a faint ink thread behind it between the sheets.
- On "only doing one thing", the pen pauses in the air between the sheets: there's only one. On "both jobs are under way", both half-filled sheets light together.
- End state: the two sheets full, joined by a zigzag of thread.

**S2.2: Two people**
- Give B to somebody else, and the two jobs really do move forward at the same moment. That's parallelism. You need two people for it, or two processor cores.
- *On screen:* the same steps, two separate routes.

*Animation, slide S2-2*
- The sheets are blank again. A second pen comes down on B. Both write together, stroke for stroke, and no thread crosses the gap.
- A short bar under each shows the time used: the pair finishes in about four steps, where the single pen took seven. End state: two full sheets, and the two bars, four against seven.

**S2.3: When one needs the other**
- Often the jobs aren't really separate. Step A3 needs the result of B3. Then A has to stop until B3 is done, however many people you've got. That part is serial: one thing after another. It's true for one person's own tasks as well.
- *On screen:* A3 waiting on B3; the word *serial*.

*Animation, slide S2-3*
- On sheet A, the line for A3 has a hole punched in it. Its missing piece is the corner of sheet B that says B3. The pen over A stops above the hole and hangs there.
- The other pen writes B1, B2, B3. On "until B3 is done", the corner tears off along a perforation and drops into the hole, and A's pen comes down and goes on.
- End state: both sheets, with the B3 corner set into A3, and the gap in A's bar marked *waiting*.

**S2.4: On one core**
- A processor with one core can do only one thing at a time, and it can still be concurrent, by switching. With several cores it can be parallel as well. Async Rust is concurrent. Whether it's also parallel depends on the machine and the runtime.
- *On screen:* a strip of time for one core, and for two cores.

*Animation, slide S2-4*
- One long strip of time, labelled *one core*. On "by switching", `checkerboard` (its only use) cuts it into squares that alternate between blue and orange, the two jobs taking turns.
- On "several cores", the strip lifts and opens out into two, and the squares slide together by colour: one solid blue row, one solid orange. On "depends", a small switch between the two pictures rocks and comes to rest in the middle.
- End state: the alternating strip above, the two solid rows below.

## S3. Futures (~0.9 min) *[pp. 310–311]*

**S3.1: A value that isn't ready yet**
- The main idea is the future: a value that may not be ready now, but will be at some point. Other languages call it a promise. In Rust, anything that implements the trait `Future` is one. You can ask it whether it's ready. That's called polling. It says either *not yet*, or *here you are*. And each future remembers for itself how far it has got.
- *On screen:* `Future`; *not yet* / *here's the value*.

*Animation, slide S3-1*
- One board on its table, with a small flag lying flat at its edge. The player glances across from several steps away. Flag down: a caption says *not yet*, and the player doesn't stop.
- On "here you are", the opponent makes a move and stands the flag up. The next glance sees it, the player comes over, and a gold value is lying on the board.
- On "remembers for itself", the score sheet beside the board is lit: the position is recorded here, at the table, not in the player's head. End state: board, raised flag, score sheet, the word `Future`.

**S3.2: `async` and `await`**
- You rarely write one by hand. Put the word `async` in front of a function or a block, and it becomes a future. Inside, write `.await` after anything you may have to wait for. Each `await` is a spot where the code can pause and later carry on. Between them, it just runs.
- *On screen:* a small `async fn` (*for example*) with two awaits.

*Animation, slide S3-2*
- A short function on a code card, whole. On "each `await`", the card separates cleanly just after each `.await`, into three strips with air between them, like a page cut along two lines.
- On "pause and later carry on", a cursor runs down the first strip, stops at the cut, and the gap widens while other work (an orange line) passes through it. Then the cursor steps over to the second strip.
- On "it just runs", the cursor goes through a strip without stopping. End state: three strips, two gaps, `async` and `.await` in violet.

## S4. A first async program (~2.5 min) *[pp. 311–313]*

**S4.1: The plan**
- So let's build something: a command line tool that takes two web addresses, fetches both pages, and prints the title of whichever comes back first. Rust itself gives us the trait and the two keywords. For the rest we'll use `trpl`, a small teaching crate that re-exports parts of two widely used ones, `futures` and Tokio.
- *On screen:* `cargo add trpl`; the plan: *two addresses in, the first title out*.

*Animation, slide S4-1*
- The terminal card types `cargo new hello-async`, then `cargo add trpl`.
- Beside it the plan is drawn as a chess diagram's arrows, the kind that show an intended move: two arrows leave the terminal for two page outlines, and two dashed ones come back. On "whichever comes back first", one dashed arrow turns solid and the other stays dashed. End state: the diagram, ready to be filled in.

**S4.2: Two waits, not one**
- We start with one page. `page_title` is an `async` function. First it sends the request and awaits the response. Then it awaits the text. Why twice? Because the reply doesn't come all at once. The server sends the headers first, and the body may still be on its way, piece by piece.
- *On screen:* the first two lines of `page_title`: `trpl::get(url).await;` and `response.text().await;`.

*Animation, slide S4-2*
- Chess by post. A card with the address on it goes out through the letter slot. On "awaits the response", the function's cursor stops at the first `.await`. The first card back is small, marked *headers*, and the first line turns green.
- On "piece by piece", more cards drop in with uneven gaps and stack up, each with a strip of the page on it. Only when the last has landed does the second line turn green. End state: a small stack, complete, beside two finished lines.

**S4.3: Finding the title**
- Once the text is here, nothing else needs waiting for. Parse it as HTML, pick out the first `title` element, and take what's inside. There may not be one, so the answer is an `Option`: some title, or none.
- *On screen:* the rest of the function: `Html::parse`, `.select_first("title")`, `.map(|title| title.inner_html())`, and the return type `Option<String>`.

*Animation, slide S4-3*
- The stack of cards squares up and becomes a page of HTML, which spreads into its tree: `html`, `head`, `title`, `body` (*illustration*).
- On "the first `title`", the branches that don't match turn down to slate from the root outwards, until a single path is left lit, ending in *Chess openings*. On "may not be one", the same tree without that leaf: the path ends in the open air, and `None` is written there.
- End state: the two endings, `Some("Chess openings")` and `None`, beside the whole function.

**S4.4: No `await`** *(pause beat)*
- Now a smaller program. It prints *before*. It calls `greet`, an async function that prints *hello from the future*. Then it prints *after*. There's no `await` on that call. What comes out?
- 4 s.
- *Before*, and *after*. No hello. Calling an async function only makes the future. Futures in Rust are lazy: they do nothing until you await them. The compiler does warn you: *futures do nothing unless you await or poll them*. It's the same with iterators, which do nothing until you ask for an item. And it's not like a thread, which starts the moment you spawn it.
- *On screen:* the `p1_lazy` listing; then its two lines of output and the warning.

*Animation, slide S4-4*
- The code card on the left, an empty terminal on the right. Everything holds still for the countdown.
- On "only makes the future", the cursor steps onto `greet();`. A board with all its pieces in their starting places is set down beside the line, its flag flat, and the cursor walks on past it. The terminal gets `before` and `after`.
- On "warn you", the gold underline draws itself under `greet()`, and the note is written beneath it. On "until you await them", `.await` types in after the call, the first pawn moves, and the missing line slots in between the other two. End state: the version with `.await`, and three lines of output.

**S4.5: It goes at the end**
- Rust puts `await` after the expression, where most languages put it in front. That looks odd for a day or so. Then you see why: you can keep going. Get, await, text, await, in one line, read from left to right.
- *On screen:* `trpl::get(url).await.text().await`; above it, tagged *not Rust*, `await (await get(url)).text()`.

*Animation, slide S4-5*
- The prefix version first, in slate. A reading finger has to start in the middle, at `get`, jump left to the inner `await`, then right to `.text()`, then far left again. Its path is left behind as a tangle of loops over the text.
- On "left to right", the Rust line below gets the same finger, and its path is one straight stroke. End state: the tangle above, the straight line below.

**S4.6: What the compiler makes of it**
- What does `async` on a function really mean? The compiler turns it into an ordinary function that returns at once. What it returns is a future, whose output is the type you wrote. And the whole body moves into an `async` block, which becomes that future. It's `async move`, so the block takes its parameters, here the address, along with it.
- *On screen:* `async fn page_title(url: &str) -> Option<String>` becoming `fn page_title(url: &str) -> impl Future<Output = Option<String>>` with `async move { … }`.

*Animation, slide S4-6*
- The short form stands alone. On "an ordinary function", the word `async` lifts out of the front of the line and hangs above the card.
- On "what it returns", `Option<String>` slides right, and `impl Future<Output = ` and `>` close round it from both sides. On "moves into", the body's lines shift one step in, braces draw round them, and `async` comes down in front of the opening brace, with `move` joining it.
- On "along with it", `url` in the signature and `url` in the body are joined by a thin line that drops inside the braces. End state: the long form, whole, with each moved piece still faintly underlined.

## S5. Who runs it? (~2.1 min) *[pp. 313–315]*

**S5.1: `main` can't be async**
- So let's call it from `main`. We need to await the result, and `await` is only allowed inside something async. So put `async` on `main`? The compiler says no: *main function is not allowed to be async*. Think about what it would mean. An async `main` would return a future. Who'd be left to poll it? `main` is where the program starts. There's nobody outside.
- *On screen:* `async fn main()`; the E0752 card.

*Animation, slide S5-1*
- A hall with one board in it, set up and ready, flag flat, marked `main`. Where the player should be, there's only an empty pair of footprints outlined on the floor.
- On "the compiler says no", the message card slides over it, its underline drawing under `async fn main()`. On "nobody outside", the view pulls back through the hall's door: around the hall there's only blank ground. End state: the small hall, the error, and the empty footprints.

**S5.2: A runtime**
- What's missing is a runtime: a crate that runs futures. The part of it that does the running is called the executor. Many languages build one in. Rust doesn't, and that's on purpose. A web server with many cores and plenty of memory needs something very different from a microcontroller with one core, very little memory, and no heap. So you choose. Tokio is the most widely used, and it's the one under `trpl`.
- *On screen:* *runtime: the crate that runs futures · executor: the part that runs them*; *a web server* / *a microcontroller*.

*Animation, slide S5-2*
- An organiser comes into the hall with a list of tables on a clipboard, and the footprints fill with a player. On "executor", the player is labelled, and the organiser keeps the list.
- On "a web server", the wall slides away to show a vast hall with four players and long rows of boards. On "a microcontroller", the same floor shrinks to one folding table, one player, three boards and no spare chairs. Both work.
- End state: the two halls, drawn to the same scale.

**S5.3: `block_on`**
- The bridge between the two worlds is a function called `block_on`. You hand it a future. It sets up a runtime, runs that future to the end, and gives you its value. While it runs, `main` blocks: this is the one place where you choose to wait. Inside the block, nothing has to. Usually you pass it an async block, with everything you want to await in there.
- *On screen:* the `p1_title` `main`; its run: `The title for http://127.0.0.1:8017/hall was The hall`.

*Animation, slide S5-3*
- The program lies on two grounds. On "two worlds", `linearGradient` (its only use) tints the card from slate at the top, *ordinary code*, to deep violet inside the braces, *async code*, with the change falling exactly on the `trpl::block_on(async {` line.
- A cursor comes down through the slate, crosses into the violet, and its trail splits into many. `main` is a small figure that sits down on a bench at the border. On "gives you its value", the trails close up to one, the value is handed across the line, and the figure gets up.
- The terminal prints the real line, with *a small local server* beside the address. End state: code on its two grounds, output below.

**S5.4: What it has to remember**
- When a future pauses, it has to remember where it was. You can picture the compiler writing an enum for you, with one variant for each place it can stop. Not started: it holds the address. Waiting for the response: still the address. Waiting for the text: now it holds the response. That's a state machine, and you'd hate to write it by hand. The compiler writes it, and checks the borrowing rules across every pause.
- *On screen:* `enum PageTitleFuture<'a> { Initial { url: &'a str }, GetAwaitPoint { url: &'a str }, TextAwaitPoint { response: trpl::Response } }`, tagged *a simplified picture*.

*Animation, slide S5-4*
- The three strips of S3-2 return for `page_title` (a callback), each with a tray beneath its cut. A cursor runs to the first cut; everything the next strip will need is laid in the tray, here only `url`, and the rest is cleared away. At the second cut, `url` is taken out and `response` goes in.
- Each tray slides left, gets a name plate, and becomes a variant of the enum: `Initial`, `GetAwaitPoint`, `TextAwaitPoint`. On "checks the borrowing rules", a green tick runs along the three trays.
- End state: the enum, with its three trays and what each holds.

**S5.5: And `async fn main`, sometimes**
- You will see programs with an async `main`. They have an extra line above it, a macro from the runtime. It rewrites your function into just what we've got here: an ordinary `main` that builds a runtime and blocks on one future.
- *On screen:* `#[tokio::main]` with `async fn main() { … }`, *for example*; unfolding to `fn main() { … block_on(async { … }) }`.

*Animation, slide S5-5*
- The short form is printed on a card folded like a concertina, showing only its front panel. On "rewrites", the card is pulled open sideways, and the hidden panels show: `fn main()`, *build a runtime*, `block_on(async { … })`, with the original body on the last one, unchanged.
- It's let go and folds shut again. End state: the folded form, with the unfolded one ghosted behind it.

## S6. Two at once (~2.4 min) *[pp. 315–316]*

**S6.1: Save them first** *(pause beat)*
- One slow page takes a second. Fetch two, with an `await` on each, and it takes two seconds. Async alone didn't help. So try this: make both futures first, save them in variables, and only then await them. How long does it take now?
- 4 s.
- Still two seconds. Remember that futures are lazy. Making the second one didn't start it. It only began when the first had finished.
- *On screen:* `let fut_1 = …; let fut_2 = …;` then `fut_1.await`, `fut_2.await`; the time chart; `2.0 seconds`.

*Animation, slide S6-1*
- The chart shows the first version: blue from 0 to 1, orange from 1 to 2. The code changes: the two calls slide up, out of their `await`s, into two `let` lines. The chart goes blank, with only its scale left. The countdown runs.
- On "still two seconds", the rows redraw exactly as before. On "didn't start it", two boards stand on the second row, side by side, and only the first has a raised flag; the second is still in its opening position until the blue row ends.
- End state: the same two bars end to end, and `2.0 seconds`.

**S6.2: Hand them over together**
- To wait for both at once, you have to hand both to something that will ask them in turn. `trpl::join` does that. It takes two futures and gives you one, which is ready when both are. One second.
- *On screen:* `trpl::join(page_title(&args[1]), page_title(&args[2])).await`; `1.0 seconds`.

*Animation, slide S6-2*
- The orange bar is picked up from behind the blue one and slid left until both start at 0. The scale's right-hand half empties.
- Over the start, small marks show the player's glances falling on blue, orange, blue, orange; both rows are thin lines, because nobody is working, and both end at 1. End state: two bars together, `1.0 seconds`.

**S6.3: Or take the first**
- Our tool only needs the faster one. That's `select`. It also takes two futures, and finishes as soon as either does. Which one was it? Neither of them failed, so a `Result` would be the wrong answer. It returns an `Either`, with two variants, `Left` and `Right`. `Left` if the first argument finished, `Right` if it was the second.
- *On screen:* the `match trpl::select(title_fut_1, title_fut_2).await` lines; `enum Either<A, B> { Left(A), Right(B) }`.

*Animation, slide S6-3*
- The player stands between two tables, one at each hand, the first argument on the left, the second on the right. Both flags are flat.
- On "as soon as either does", the right-hand flag goes up, and the player turns right. In the `match`, the arm `Either::Right(right) => right` lights. On "`Left` if", the scene mirrors: the left flag rises, and the other arm lights. End state: the player facing front again, with `Left` and `Right` written under the two hands.

**S6.4: Run it**
- `page_title` now returns the address along with the title, so we can say who won. Here it is. The openings page takes three tenths of a second, the endgames page a full second. *Openings returned first.* Swap the two addresses, and the same page still wins. On the real web, the winner may change from run to run. And a page with no title gets its own message.
- *On screen:* the terminal, three runs, from `p1_race`.

*Animation, slide S6-4*
- The terminal shows the command, and below it two thin waiting lines run across, blue and orange. At 0.3 s the blue one arrives, `starburst` (its only use) flashes once behind its end for a few frames, and the two lines of output print.
- On "swap", the two addresses in the command change places with a small crossing arc, the lines run again, and the same one arrives first. On "its own message", a third run: `It had no title.`
- End state: the three runs, with *a small local server* and the three delays beside them.

**S6.5: The loser** *(pause beat)*
- One last question. `quick` takes a tenth of a second and wins the race. `slow` would take half a second, and then print *slow, done*. After the race, the program stays alive for another whole second. Does *slow, done* get printed?
- 4 s.
- No. `select` gives back the winner's value and drops the other future. And a future that's been dropped doesn't carry on somewhere in the background. Nobody asks it any more, so nothing happens. Stopping some async work is as simple as dropping it.
- *On screen:* the `p1_loser_dropped` listing; then its output: `slow: started`, `quick: done`, `a second later`.

*Animation, slide S6-5*
- Two boards, both in play; `slow: started` is already in the terminal. Still for the countdown.
- On "drops the other", `duotone` (its only use) turns the orange board and its half-played position to two flat slates, as it stands. The player walks on past it.
- On "nothing happens", the time chart under it runs on to a full second: the orange row stops dead at 0.1, with an empty outline where `slow: done` would have been. End state: the three lines of output, and the grey board with its flag flat.

## S7. Close (~0.4 min)

**S7.1: Go round**
- So: much of a program's time is waiting. `async` and `await` mark where. Calling an async function gives you a future, and a future does nothing until something asks. A runtime does the asking, and `block_on` is the door into it. Await one after the other, and you wait twice. Hand them over together, and you wait once.
- *On screen:* four short lines, *mark the waits* · *a future is lazy* · *a runtime runs it* · *together, you wait once*.

*Animation, slide S7-1*
- The hall of S0-1 from above, at evening (callback). The player makes one last lap, and at four of the boards, as each line is spoken, the flag stands up with that line beside it.
- The player reaches the door as the fourth flag rises. End state: the horseshoe, four raised flags, four lines.

---

# PART 2 · *Whose Turn Is It?* (~11 min)

## S0. Cold open (~0.6 min) *[pp. 319–320]*

**S0.1: All at once, and then for ever**
- This program sends itself four words, half a second apart. Send, wait, send, wait. You'd expect them to come in half a second apart too. Nothing. Nothing. Then, after two seconds, all four at once. And then it sits there, and never ends. There's no bug in the library. It's doing exactly what the code says. By the end of this you'll see both reasons, and fix them with two small changes.
- *On screen:* the `p2_chan_linear` listing and its run, with the time of each line.

*Animation, slide S0-1*
- The code on the left, an empty terminal on the right with its time column running: 0.5, 1.0, 1.5. On each "nothing", the column ticks once more and the terminal stays empty.
- At 2.0 the four lines land together. The column goes on: 2.5, 3.0, 3.5, with nothing beside it, and a cursor blinking.
- End state: four lines at the same time stamp, and the seconds still counting.

**S0.2: Title**
- Title "Whose Turn Is It?"; subtitle "taking turns in async Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- A wooden pier seen from the side at first light, the sea flat. The title is painted along the planks' edge, one letter to a plank end, and a low sun brings the letters up one by one from left to right as it clears the horizon.
- Three rods stand in rests along the rail, lines out. Their tips don't move.

## S1. Two things at a time (~3.3 min) *[pp. 316–319]*

**S1.1: What you need to know already**
- A quick recap. An `async` block is a future: a piece of work that may have to wait. It does nothing until something asks it. `await` asks, and if the answer is *not ready*, the code pauses there and something else can run. A runtime does the asking. Here it's started by `block_on`, from `trpl`, a small teaching crate built on Tokio. Every example here runs inside one `block_on`.
- *On screen:* `trpl::block_on(async { … });`, with *async block = a future* and *`.await` = may pause here*.

*Animation, slide S1-1*
- One angler on the pier with one rod in hand, and two more in their rests. A small bell hangs on each tip. On "it may have to wait", the line of the first rod goes out and the angler sets the rod in its rest, with empty hands.
- On "something else can run", the angler walks to the second rod and casts. On "does the asking", each bell is touched lightly in turn as the angler passes, and stays silent.
- End state: three lines in the water, one person, and the code at the side.

**S1.2: A spawned task**
- Two loops that count, with half a second between lines. Put the first in `spawn_task`: that hands the future to the runtime as a task of its own. The second loop stays in the main block. Notice the sleep. It's `trpl::sleep`, and you await it, so while one loop sleeps the other can print. The lines come out in pairs.
- *On screen:* the `p2_spawn` listing; its first lines of output.

*Animation, slide S1-2*
- The two loops sit one above the other in the code. On "a task of its own", the first block slides out of the listing to the right, trailing a blue edge, and leaves `trpl::spawn_task( )` behind it with its place kept.
- The time chart opens below with two rows, dots for the lines. Each half second, one blue dot and one orange dot drop in from the two loops, and the same two lines print in the terminal.
- End state: four pairs of dots, and the terminal up to number 4.

**S1.3: It stopped early**
- Count them, though. The first loop should reach nine. It stopped at five. When the main block ends, the program ends, and the task goes with it. So keep what `spawn_task` gives you: a handle. The handle is itself a future, so you can await it. Now the main block waits, and all nine come through. Awaiting a handle gives a `Result`, because the task may have panicked, so there's an `unwrap`.
- *On screen:* `let handle = trpl::spawn_task(…);` and `handle.await.unwrap();`; both outputs.

*Animation, slide S1-3*
- The blue row would go on to nine. On "stopped at five", a vertical line drops at 2.1 s, marked *the main block ends*, and everything to the right of it goes under `linearProgressiveBlur` (its only use), soft near the line and unreadable at the far end: numbers 6 to 9 are there, and nobody will ever see them.
- On "a handle", `let handle =` types in, and a cord runs from it to the blue row. On "await it", `handle.await.unwrap();` types in at the bottom, the vertical line is pulled along the cord to the end of the blue row at 4.5 s, and the blur clears ahead of it.
- End state: nine blue dots, four orange, and the line at the end.

**S1.4: Without a task**
- You don't need a task for this at all. Leave both loops as plain async blocks, two futures, and give them to `trpl::join`. Join makes one future out of two. Await that, and both run to the end, taking turns. You haven't asked for a thread, or even a second task.
- *On screen:* `let fut1 = async { … }; let fut2 = async { … }; trpl::join(fut1, fut2).await;`.

*Animation, slide S1-4*
- Two fishing lines, blue and orange, come in from the left. On "one future out of two", their ends are tied to the two eyes of a small brass swivel, and a single line leaves the third eye. `trpl::join( , )` is written along it.
- On "await that", a hand takes hold of the single line; both coloured lines draw tight at the same moment, and the two rows of dots run together in the chart below.
- End state: the swivel, the one line held, and `fut1`, `fut2` on the two.

**S1.5: The same order every time**
- There's a difference in the output too. With join, the order is the same on every run. Join is fair: each time, it asks the first, then the second, and never lets one get ahead while the other is ready. With the spawned task, the runtime decides, and the order changes. Run each version forty times, and join gives one order. The task gave nine.
- *On screen:* two rows of 40 marks, *measured on one laptop*; `join: 1 order`, `spawn_task: 9 orders`.

*Animation, slide S1-5*
- Two rails of forty short marks, one per run, filling from the left at a quick, even pace. Every mark's shade stands for the order its lines came in.
- The top rail, `join`, fills in one flat blue. The lower one fills in a mixture of nine shades, in no pattern. On "nine", its marks slide into nine small heaps of uneven height.
- End state: one solid bar over nine heaps. (The nine shades and the heaps' heights come from the recorded runs; the builder repeats them and stores the list.)

**S1.6: One after the other** *(pause beat)*
- Now take the join out. Both loops are still async blocks. Write `fut1.await`, and on the next line `fut2.await`. What order do the lines come in?
- 4 s.
- All nine of the first, then all four of the second. Six and a half seconds instead of four and a half. The second future didn't start until it was awaited, and that line wasn't reached until the first was finished. Two awaits in a row means: one, then the other.
- *On screen:* `fut1.await; fut2.await;`; the time chart.

*Animation, slide S1-6*
- The chart keeps its scale and loses its dots. The question and the ring.
- On "all nine", a cursor waits on `fut1.await;` while nine blue dots fill the row to 4.5 s. Only then does it step down a line, and the orange dots begin there, 4.5 to 6.0 s.
- On "instead of four and a half", a ghost of the joined chart lies behind for comparison. End state: two rows, one starting where the other ends.

## S2. Sending messages (~3.6 min) *[pp. 319–323]*

**S2.1: An async channel**
- Futures can send each other messages through a channel. `trpl::channel` gives you two ends: a sender, `tx`, and a receiver, `rx`. `send` hands over the value and comes straight back. There's no `await` on it, because this channel is unbounded: it always has room. `recv` is different. There may be nothing there yet, so it's a future, and you await it. While it waits, other things can run.
- *On screen:* the `p2_chan_one` listing; `received 'hi'`.

*Animation, slide S2-1*
- A rope line runs out from the pier to a bell-buoy and back round a wheel. On "`send`", a hand at the left clips on a tag, `"hi"`, and lets go at once; the tag travels along the line by itself.
- At the other end a float sits on flat water, marked `rx.recv().await`. On "nothing there yet", it lies still. The tag reaches it, and `noiseDisplacement` (its only use) sets the water round the float trembling for a moment, the bell on the tip rings, and `received 'hi'` prints.
- End state: an empty line, the tag in the hand at the right, the output.

**S2.2: Until there are no more**
- Now four words. The receiver doesn't know how many will come. So it loops: `while let`, some value, equals `rx.recv().await`. As long as a message comes, the pattern matches, and the body runs. When the channel is closed, `recv` gives `None`, and the loop ends. You can't use a `for` loop here. Rust doesn't have one that awaits.
- *On screen:* `while let Some(value) = rx.recv().await { … }`; *a message ⇒ `Some`* · *closed ⇒ `None`*.

*Animation, slide S2-2*
- A bank of sea mist, `fractalNoise` (its only use), drifts across the far end of the line, so nobody on the pier can see what's still on its way. Out of it comes a tag: the loop's pattern `Some(value)` lights and its body runs. Another, and another, with no telling whether it's the last.
- On "closed", the mist clears from the far end: the rope has been unhitched, and its bare end slides in. `None` lights, and the cursor leaves the loop.
- End state: clear water, the loop with its two exits marked, `Some` into the body and `None` out of it.

**S2.3: One block, one order**
- So why did all four arrive at once? Sending, sleeping and receiving were all in one async block. And inside one block, things happen strictly in order, just as they do in any function. All four sends come first, with their four sleeps. Only after that does the code reach the first `recv`. By then, the messages have been lying there for up to two seconds.
- *On screen:* the linear listing beside a single-row time chart.

*Animation, slide S2-3*
- One row, one cursor. The cursor walks down the code: *send*, half a second of thin line, *send*, and so on; each sent tag piles up on a hook beside `rx`, unread, with its waiting time growing under it: 2.0, 1.5, 1.0, 0.5.
- On "only after that", the cursor reaches the `while let` at 2.0 s, and takes all four tags off the hook in one go.
- End state: the row, its four sends, its one burst of receives, and the four waiting times.

**S2.4: Two blocks**
- So give them a block each. One async block sends. The other receives. Then join the two. Now, whenever the sender sleeps, the receiver gets a turn, and the words arrive half a second apart.
- *On screen:* `tx_fut`, `rx_fut`, `trpl::join(tx_fut, rx_fut).await;`; output at 0.0, 0.5, 1.0, 1.5 s.

*Animation, slide S2-4*
- The single row of the chart is pulled apart lengthwise like a split cane: the sends stay in the upper half, blue, the receives drop into a lower one, orange. Braces and the names `tx_fut` and `rx_fut` appear round the two halves of the code at the same moment.
- The chart runs again: each blue send is followed by an orange receive straight below it. End state: four neat pairs, and the terminal's time column 0.0, 0.5, 1.0, 1.5.

**S2.5: It never ends** *(pause beat)*
- The words arrive nicely now. But the program still never ends. The receiving loop stops when the channel closes. The channel closes when the sender, `tx`, is dropped. The sending block has finished. So why is the channel still open?
- 4 s.
- Because the sending block only borrowed `tx`. The variable still belongs to the outer block. The outer block can't end until the join is done. The join isn't done until the loop ends. And the loop is waiting for `tx` to go. Everything waits for the next thing, round in a circle.
- *On screen:* the code with its outer block; then the four links: *the loop* → *`tx` is dropped* → *the outer block ends* → *the join finishes* → *the loop*.

*Animation, slide S2-5*
- The sending block has greyed: it's done. The terminal's seconds run on. Everything stops for the countdown.
- On "belongs to the outer block", the outer braces brighten, and `tx`, in its `let` line near the top, takes a soft `glow` (its only use): it's alive.
- On "can't end until", a rope is drawn from word to word down the code as each link is spoken, and the last one brings it back to where it began. Pulled tight, it doesn't come free: it's a closed loop. End state: the ring of rope through four places in the code.

**S2.6: Add `move`**
- The cure is one word. Make the sending block `async move`, and it takes `tx` for its own, just as a closure with `move` does. When the block finishes, `tx` is dropped with it. The channel closes, `recv` gives `None`, the loop ends, the join finishes, and so does the program. After two seconds.
- *On screen:* `let tx_fut = async move {`; the run, ending at 2.0 s.

*Animation, slide S2-6*
- The rope loop is still there. On "one word", `move` types in, and `tx` leaves its `let` line and settles inside the sending block's braces. The rope's end had been tied to it, and it comes along.
- On "dropped with it", the sending block reaches its closing brace and goes out, taking `tx`. The loop of rope, untied at that end, runs out through the four places in reverse: `None`, loop over, join done, block over.
- End state: straight code, and the terminal's prompt back at 2.0 s. (The brightness round `tx` from the last slide fades at the cut, so `glow` isn't used twice.)

**S2.7: More than one sender**
- A channel can have several senders. Clone `tx`, and give each block its own, both with `move`, so that both are dropped at the end. One sends every half second, the other every second and a half. That makes three futures, so use `trpl::join!`, with an exclamation mark: the macro takes as many as you list. The messages from the two mix as they arrive. The order you create the futures in doesn't matter. What matters is that they're awaited together.
- *On screen:* `let tx1 = tx.clone();`, the three blocks in outline, `trpl::join!(tx1_fut, tx_fut, rx_fut);`; the eight lines with their times.

*Animation, slide S2-7*
- The chart with three rows. Blue sends at 0, 0.5, 1.0, 1.5; orange at 0, 1.5, 3.0, 4.5; the slate row at the bottom receives. Each send falls as a short drop of its own colour onto the bottom row, and its word is written there.
- On "both are dropped", small end-stops appear: blue's at 2.0 s, orange's at 6.0. Only at the second one does the slate row end with `None`.
- End state: eight words in two colours along one line: *hi, more, from, the, messages, future, for, you*.

## S3. Giving way (~2.9 min) *[pp. 323–326]*

**S3.1: Only at an `await`**
- All this taking turns has one condition. Rust hands control back to the runtime only at an `await`. Between two awaits, your code runs straight through, and nothing else gets in. So a future that does a lot of work without an `await` keeps every other one waiting. People say it starves them.
- *On screen:* *between two awaits: nothing else runs*.

*Animation, slide S3-1*
- The angler has hold of the first rod, bent double over a heavy fish, both hands full. Behind their back, the bells on the other two rods start to ring, one and then both.
- On "straight through", the angler stays with the first rod. The lines of the other two run out from their reels. Only when the first fish is landed do the hands come free, and the angler turns round. End state: one fish, two slack lines.

**S3.2: How it looks**
- Here's a function that pretends to be hard work: it blocks the thread for some milliseconds. Future A does thirty, ten and twenty, then awaits a short sleep. Future B does seventy-five, ten, fifteen and three hundred and fifty. We race them with `select`, which finishes when the first one does. A is ready to finish after about a tenth of a second. It finishes after half a second, because B had started, and B doesn't let go.
- *On screen:* the `p2_starve` listing in outline; the time chart in milliseconds, to scale; `'a' finished.` at 0.5 s.

*Animation, slide S3-2*
- The chart draws the work to scale: blue blocks of 30, 10, 20, then orange ones of 75, 10, 15 and a long 350. A hollow blue mark stands at 110 ms: *a is ready here*.
- On "doesn't let go", `levels` (its only use) presses the blue row down towards black from that mark on, while the orange 350 crawls past above it. At 510 ms the row comes back up, and `'a' finished.` prints.
- End state: the mark at 110, the finish at 510, and the dark stretch between them. (Positions are the sums of the sleeps; the run itself is recorded to a tenth of a second.)

**S3.3: Put awaits in**
- To let others in, you need something to await. Try a one-millisecond sleep after each piece of work. Now they take turns: A, B, A, B, A, B, and A is finished after about a sixth of a second. B never gets to its long piece, because the race is over.
- *On screen:* `trpl::sleep(one_ms).await;` between the calls; the output; the chart.

*Animation, slide S3-3*
- In the code, a thin violet `.await` line slots in after every `slow( )` call. In the chart, a narrow gap opens after each block at the same moment.
- The blocks then re-sort themselves through the gaps, in order: 30, **75**, 10, **10**, 20, **15**, the last blue edge landing at about 160 ms. The long orange 350 is left outside the frame of the chart, hollow, never run.
- End state: six alternating blocks, and the finish line at 0.2 s.

**S3.4: `yield_now`**
- We don't really want to sleep, though. We want to say: anyone else? That's `trpl::yield_now`. Await it, and the runtime gets its chance, with no timer involved. It's clearer, and much faster. A timer can't go below a millisecond here, even if you ask for a nanosecond. A thousand of those sleeps took over a second. A thousand yields took less than a tenth of a millisecond.
- *On screen:* `trpl::yield_now().await;`; `1,000 sleeps: 1.16 s`, `1,000 yields: 79 µs`, *measured on one laptop*.

*Animation, slide S3-4*
- In the code, each `sleep(one_ms)` turns over to `yield_now()`, top to bottom. The output beside it doesn't change by a line.
- On "a thousand of those sleeps", a bar grows right across the frame, 1.16 s. On "a thousand yields", a second bar starts under it, and there's nothing to see. The view moves in on its left end, again and again, the first bar's edge racing off to the right, until a sliver appears: `79 µs`.
- End state: the sliver, with a note of the scale: *about 15,000 times shorter*.

**S3.5: It's up to you**
- This is called cooperative multitasking. Nobody will interrupt you. Each future decides when to give way, and so it's each future's job not to hold on for too long. That makes async useful even for heavy computing, as a way to arrange the work. Some small embedded systems have nothing else. But every time you give way costs a little. Do it too often, and the work itself gets slower. So don't put one on every line. Measure first.
- *On screen:* *you decide when to give way* · *too seldom: others starve* · *too often: you slow down* · *measure*.

*Animation, slide S3-5*
- The pier narrows to a single-file walkway over the water, seen from above, with a few small bays along its side. Two people meet. On "give way", one steps into a bay, the other goes by.
- On "too seldom", the bays close up until there's one left, and a queue forms behind one slow walker. On "too often", bays open along the whole length, and everybody is forever stepping aside and hardly getting on.
- On "measure", it settles to a few, well spaced. End state: people passing smoothly, and the four short lines.

## S4. Building your own (~1.9 min) *[pp. 326–327]*

**S4.1: A time limit**
- You can put futures together to make new tools. Say you want a time limit: run this, but give up after two seconds. Think about its signature first. It's an async function, so that we can await it. It takes any future, so it's generic. It takes a duration. And it returns a `Result`: `Ok` with whatever the future gives, or `Err` with the time we waited.
- *On screen:* `async fn timeout<F: Future>(future_to_try: F, max_time: Duration) -> Result<F::Output, Duration>`.

*Animation, slide S4-1*
- The signature is built like a fishing rig, from the rod end out. `async fn timeout` is the bare line. On "any future", a snap link marked `<F: Future>` goes on, and differently shaped futures are held up to it, each clicking in. On "a duration", a lead weight marked `max_time` is crimped on below.
- On "returns a `Result`", the line divides into two short ends: `Ok(F::Output)` and `Err(Duration)`. End state: the full signature in code, with the rig drawn small beneath it.

**S4.2: A race against a timer**
- Everything we need is there. A sleep is a future that's ready after a given time. So race the caller's future against a sleep, with `select`. If the work wins, we get `Left`, and return `Ok`. If the sleep wins, we get `Right`, and return `Err`. One detail: this `select` always asks its first argument first. So put the work first. Then it's accepted if it's ready, even when the time allowed is nothing at all.
- *On screen:* the body of `timeout`; `Failed after 2 seconds`.

*Animation, slide S4-2*
- The float of `future_to_try` lies on the water. Across the planks creeps the shadow of the lamp post, towards a chalk mark: `max_time`. On "race", both are lit. The shadow touches the mark first, the arm `Either::Right(_) => Err(max_time)` lights, and the line is reeled in: `Failed after 2 seconds`.
- It's played again, quicker: the float dips before the shadow arrives, and `Either::Left(output) => Ok(output)` lights.
- On "asks its first argument first", a small `1` and `2` are written over the two arguments. End state: the function, both arms dim, the numbers bright.

**S4.3: Two seconds, or else** *(pause beat)*
- Now give `timeout` some badly behaved work. Instead of awaiting a sleep, it blocks the thread for five seconds. The limit is two seconds. What does the program print?
- 4 s.
- It prints *succeeded*, after five seconds. The work held the thread and never reached an `await`. So `select` never got the chance to look at the timer. By the time it could, the work was done, and the work is asked first. A timeout can only stop something that gives way.
- *On screen:* `std::thread::sleep(Duration::from_secs(5));` in the block; the run: `Succeeded with 'Finally finished'`, at 5.0 s.

*Animation, slide S4-3*
- The pier in full daylight, the shadow near its start, the angler bent over the rod with their back to the planks. All still for the countdown.
- On "held the thread", `curves` (its only use) takes the light down over the whole scene, from noon to dusk. The shadow crosses the chalk mark at two, unseen, and goes on. At five the angler straightens up and turns round.
- The terminal's time column reads 5.0, beside `Succeeded with 'Finally finished'`. End state: the dusk scene, the shadow far beyond the mark.

**S4.4: And then build on that**
- And because the result is one more future, you can use it in the next thing. Put a timeout in a loop, and you have retries. Here, two tries are too slow, and the third gets its answer, all in just over a second. Day to day, it's mostly plain `async` and `await`, with `join` or `select` on the outside.
- *On screen:* the retry loop (*for example*); `try 1: too slow`, `try 2: too slow`, `try 3: a reply`.

*Animation, slide S4-4*
- Three casts from the same spot. The line goes out, the shadow ticks to its short mark, and the line is wound back in empty, at 0.5 s. A second time, at 1.0. The third float dips almost at once, at 1.1.
- With each cast, the loop's lines light in order, and its output prints. End state: three arcs of line left faintly on the sky, the third one green.

## S5. Close (~0.5 min)

**S5.1: Whose turn**
- Inside one async block, things happen in order. To have them overlap, give each its own block, and hand them to `join`, `select`, or a task. Own what you must let go of: that's `move`. And nobody will take a turn away from you, so give way. That's an `await`.
- *On screen:* *one block: in order* · *`join`, `select`, a task: in turn* · *`move`: so it can end* · *`await`: give way*.

*Animation, slide S5-1*
- The program from the start runs once more (callback), in its final form: four words, half a second apart, and the prompt comes back at 2.0 s.
- Behind it, the pier at evening. As each line is spoken, the angler takes one rod out of its rest: first, second, third. On "give way", they step back from the rail, with empty hands. End state: the clean run, and the four lines.

---

# PART 3 · *Ask Again Later* (~12.5 min)

## S0. Cold open (~0.6 min) *[pp. 330–331]*

**S0.1: Cannot be unpinned**
- You have three futures, and you'd like to keep them in a vector and wait for them all. It looks harmless. And Rust answers with this: *dyn future cannot be unpinned*. Unpinned? You never pinned anything. Most people meet this message before they've met the idea behind it. So let's go and find the idea. It starts with a simple question: what does it mean to ask a future whether it's ready?
- *On screen:* the vector of boxed futures; `trpl::join_all(futures).await;`; the first line of the E0277 card.

*Animation, slide S0-1*
- The code types quickly, like something written many times before. On "Rust answers", the compiler card drops over the lower half and the word **unpinned** is left bright while the rest dims.
- On "what does it mean to ask", the bright word shrinks and travels to the corner of the frame, where it stays through the first sections as a small reminder: *unpinned?* End state: the code, and the word in the corner.

**S0.2: Title**
- Title "Ask Again Later"; subtitle "what a Rust future really is".
- *On screen:* the title card.

*Animation, slide S0-2*
- A dressing-room door in a theatre corridor, with a card holder on it. The card in it reads *Ask Again Later*, hand-lettered. A bulb over the door comes on, and the corridor is seen to run on behind it, with more doors and more cards.

## S1. Asking (~3.6 min) *[pp. 328–330]*

**S1.1: What you need to know already**
- A quick recap. An `async` block is a future: a value that will be ready later. It does nothing by itself. When you write `await`, the code may pause there until the value has come. A runtime runs the futures, here through `trpl`, a small teaching crate that re-exports parts of two others, `futures` and Tokio. What happens underneath that `await`?
- *On screen:* `async { … }` = *a future*; `.await` = *pause until it's ready*; *the runtime*.

*Animation, slide S1-1*
- The corridor: three doors, blue, orange and slate, each with its future's name on the card. At the end of it stands the stage manager, labelled *the runtime*, with a running order in hand.
- On "underneath that `await`", a plain `.await` in a line of code is prised up like a floorboard, and a small word can be read beneath it: `poll`. End state: the corridor, and the lifted word.

**S1.2: `poll`**
- A future is anything with the trait `Future`, and the trait has one method: `poll`. It's the question *are you ready?* There are two possible answers. `Ready`, with the value. Or `Pending`: not yet, ask again later. It's a bit like an `Option`, but it means something else. `None` says there's nothing. `Pending` says there's more work to do.
- *On screen:* `trait Future { type Output; fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>; }`; `enum Poll<T> { Ready(T), Pending }`.

*Animation, slide S1-2*
- The trait stands on the card, with `self`'s type and `cx` dimmed: they get their turn later. The stage manager raps on the blue door. It opens a hand's width, and an arm holds out a card: `Pending`. The door shuts.
- A second rap. This time it opens wide, the actor steps out in costume, and the card reads `Ready(value)`. Each answer lights its variant in the enum.
- End state: the trait, the enum, and the two answers beside their two doors.

**S1.3: One written by hand**
- You rarely write one yourself, but once is worth it. This one counts down from two. When it's asked, and the count isn't zero, it takes one off and says `Pending`. When it is zero, it says `Ready`, with the word *go*. Ask it three times by hand, and here are its answers. *Pending. Pending. Ready, go.*
- *On screen:* `Countdown`'s `poll` (*for example*); three lines of output.

*Animation, slide S1-3*
- The code on the left, the struct's single field on the right as a number wheel reading `2`. For each poll, a cursor runs through the body once, top to bottom: the wheel clicks to `1`, and `Pending` prints; it clicks to `0`, and `Pending` prints.
- On the third, the cursor goes into the other branch, the wheel stays still, and `Ready("go")` prints, green. End state: the wheel at 0, three lines.

**S1.4: Not after `Ready`**
- One rule for whoever does the asking. Once a future has said `Ready`, don't ask again. It has handed over its value, and it has nothing left. Many futures panic if you do. This one does: *async fn resumed after completion*. With `await` you can't make that mistake.
- *On screen:* two polls of `async { 42 }` (*for example*); `Ready(42)`, then the panic line.

*Animation, slide S1-4*
- The blue door stands open, the actor gone, and the card `Ready(42)` in the stage manager's hand. On "ask again", the stage manager raps on the open door. The room is seen to be bare: a lit mirror, an empty rail with one swaying hanger.
- The panic line prints under the first in red. On "you can't make that mistake", the door is closed and its name card taken out. End state: a blank door, the two lines of output.

**S1.5: Not a loop**
- So is `await` just a loop that asks, over and over, until the answer is `Ready`? It would give the right answer. But look what it costs. Take a future that's ready after one second. In that second, this loop asked it thirty-three million times. And all that while, the thread could do nothing else. That's blocking again, only busier.
- *On screen:* `loop { match fut.poll() { Ready(value) => break value, Pending => {} } }`, *simplified*; *polls in one second: 33,349,660*, *measured on one laptop*.

*Animation, slide S1-5*
- The stage manager knocks, gets `Pending`, and knocks again at once, without taking a step. The knocks run together until the hand is a still grey shape against the door, and a counter beside it blurs up through thousands into millions.
- Down the corridor two other doors open, and their actors look out. Nobody's free. On "only busier", the counter stops at `33,349,660`. End state: the counter, one worn door, two people waiting.

**S1.6: The call boy**
- Here's what really happens. When a future says `Pending`, the runtime goes off and does something else. And the future makes sure that it will be told when it's worth asking again. That's what the other argument is for, the context. It carries a waker, which is a way to say: *poll me now*. When the timer runs out, or the data arrives, the waker is called, and the runtime comes back. That same one-second wait, under the runtime, was polled twice. Once at the start, and once when it was done.
- *On screen:* `cx: &mut Context<'_>` ⇒ *a waker*; *polls in one second: 2*.

*Animation, slide S1-6*
- The stage manager knocks once. `Pending`. They write the door's colour on the call boy's slate and move on. On "does something else", the blue door goes softly out of focus, `blur` (its only use): that future's asleep, and it costs nothing.
- A clock hand comes round to one second. The call boy, a small quick figure in a cap, runs down the corridor and raps on the stage manager's clipboard, not on the door. The door sharpens. Second knock, `Ready`.
- Two ticks stand against the clock's whole second, where the last slide had a solid black bar. End state: the dimmed `cx` in the trait is now lit.

**S1.7: Nobody to call** *(pause beat)*
- So here's a broken one. The first time it's asked, it returns `Pending`. The second time, it would say `Ready`. But it never does anything with its waker. We run it with `block_on`. What happens?
- 4 s.
- It prints *polled*, once. And then the program waits for ever. Nobody told the runtime that it was worth coming back, so it doesn't. Remember that if you ever write a future yourself: before you say `Pending`, make sure that somebody will call.
- *On screen:* `Forgetful`'s `poll` (*for example*), with `_cx`; output `polled`, and nothing more.

*Animation, slide S1-7*
- The door, the call boy's slate with nothing written on it, and the question. Still for the countdown.
- On "once", one knock and `Pending`, and the line `polled` prints. The stage manager goes to sit down. The call boy sits on a hamper, legs swinging, with the blank slate on their knees. The corridor's bulbs go out one by one, except the one over the door.
- End state: `polled`, a blinking cursor, and the actor's shadow under the door, ready and waiting.

## S2. A list of futures (~1.2 min) *[pp. 330–331]*

**S2.1: Each one is its own type**
- Back to the vector. For two or three futures that you can name in the code, there's the `join!` macro. When you only know at run time how many there are, you want a collection. But you can't put two async blocks in one vector. The compiler makes a separate type for each one, even when they look the same. So you box them, and treat each simply as *something that implements Future*. That's a trait object: `dyn Future`.
- *On screen:* `vec![a, b]` and ``no two async blocks, even if identical, have the same type``; then `Vec<Box<dyn Future<Output = ()>>>`.

*Animation, slide S2-1*
- Two actors stand in front of two trunks that are meant to stack, but each trunk is built to its owner's shape. The E0308 note prints beneath.
- On "treat each simply as", the actors' costumes turn a flat studio green, and `colorKey` (its only use) takes the green away: all that made them different is gone, and two identical outlines are left, each labelled `Future`.
- They go into two identical boxes, and the boxes stack. End state: `Vec<Box<dyn Future<Output = ()>>>` with a stack of three.

**S2.2: And there's the error**
- That gets rid of the type error. Now we hand the vector to `join_all`, and there's our message. *Dyn future cannot be unpinned. The trait Unpin is not implemented.* Below it there's a hint: use the `pin!` macro, or `Box::pin`. You could just do that, and it would work. But what does it want?
- *On screen:* the E0277 card from `p3_join_all_box`, *output trimmed*.

*Animation, slide S2-2*
- The word *unpinned?* leaves its corner, where it has been since the start, and grows back into its place in the message as the rest of the card is written round it (a callback).
- On "a hint", the `note: consider using the `pin!` macro` line lights, then dims again. On "what does it want", `Unpin` stays lit, and a thin line runs from it up to `self: Pin<&mut Self>` in the trait, the other word we left dim. End state: the two words joined.

## S3. Pinned (~4.0 min) *[pp. 331–334]*

**S3.1: A value that points into itself**
- When an async block pauses, it has to keep everything it'll need later. The compiler packs it into one value, the future. Now say the block makes an array, takes a reference to one of its elements, and then awaits something. Both have to be kept: the array, and the reference. So inside the future there's a reference that points at another part of the same future.
- *On screen:* `let data = [0, 1]; let last = &data[1]; something().await; *last` (*for example*); the future as a column of memory cells.

*Animation, slide S3-1*
- The code on the left with a horizontal line at the `.await`. Everything that's needed below the line slides across it to the right, into a column of memory cells with addresses, *for example* `0x10`, `0x11`, `0x12`: first `0`, then `1`, then `last`.
- On "points at another part", the cell `last` fills with `0x11`, and an arrow grows out of its side, curves round, and lands on the cell at `0x11`.
- End state: one box, labelled *the future*, whose arrow never leaves it. (The addresses are an illustration; `p3_self_ref` checks on the real future that the array does lie inside it.)

**S3.2: Move it, and the arrow stays behind**
- In Rust, values get moved all the time: into a vector, into a function, out of one. A move copies the bytes to a new place, and the old place is free to be used for something else. The array moves. The reference moves too, but what it holds is an address, and the address is the old one. Now it points at memory that isn't ours. That must never happen.
- *On screen:* the same column at a new place; the arrow still pointing to `0x11`.

*Animation, slide S3-2*
- The column of cells is picked up whole and set down on the right, at `0x40`. Its arrow stretches, and it's still fixed to `0x11`. The old cells go grey and get a question mark each.
- On "isn't ours", somebody else's data, *for example* `7`, drops into the old cell. `tear` (its only use) rips the arrow across the middle: the half on the new column points at nothing it should.
- End state: the new column, the torn arrow, the strange `7` at the old address.

**S3.3: So don't move it**
- Rust could go round after each move and correct every such address. That would cost time, on every move. There's a simpler answer: just don't move it. That's what `Pin` means. `Pin` is a wrapper round a pointer, and it's a promise about what the pointer points to: from now on, this value stays where it is until it's dropped. And `poll` only accepts a pinned future. Look at its `self`. When you write `await`, that's done for you. That's why you'd never noticed.
- *On screen:* `self: Pin<&mut Self>` lit in the trait; *`Pin`: this value won't move again*.

*Animation, slide S3-3*
- A stage set's wooden flat, with the future's column of cells painted on it, its arrow whole again. A stagehand puts a foot on its brace and turns a big stage screw down through it into the floorboards, three slow turns, each biting deeper. `Pin` is stamped on the screw's handle.
- On "stays where it is", someone leans on the flat, and it doesn't budge. On "only accepts", the stage manager checks the screw, and then knocks.
- End state: the flat screwed down, and `self: Pin<&mut Self>` bright in the trait.

**S3.4: The box moves** *(pause beat)*
- `Box::pin` puts a value on the heap, and gives you a pinned box. Call it `b1`. Now write `let b2 = b1;`. That's a move, and it compiles. So: did the data inside just move?
- 4 s.
- No. Only the box moved, and a box is a pointer. Its data is on the heap, at the same address as before. Compare the two addresses, and they're equal. Pinning is about the thing at the end of the pointer, not about the pointer.
- *On screen:* `let b1 = Box::pin(String::from("data")); let b2 = b1;` (*for example*); `the data moved: false`.

*Animation, slide S3-4*
- On the left two empty hooks, `b1` and `b2`; on `b1` hangs a torch, switched on, and its beam crosses the stage and lands on a screwed-down flat, far right. Still for the countdown.
- On "only the box moved", the torch is lifted from hook `b1` and hung on `b2`. The beam swings as it goes, and comes to rest on the same flat, which hasn't moved at all; its address plate reads the same.
- End state: `b1` empty and crossed through, `b2` with the torch, one flat, `the data moved: false`.

**S3.5: Most things don't mind**
- But hardly any type has a reference into itself. A number, a `String`, a vector: you can move them as often as you like, and nothing breaks. For those, pinning has no point. So Rust marks them with a trait called `Unpin`. It has no methods. It only tells the compiler: this one's fine to move, even if it's behind a `Pin`. The compiler gives it to nearly everything by itself. Here's a pinned `String`, taken out and swapped for another. No complaints.
- *On screen:* *`Unpin`: safe to move, pinned or not*; `std::mem::replace(&mut *pinned, String::from("goodbye"))`; `hello -> goodbye`.

*Animation, slide S3-5*
- A row of props waits in the wings: `5`, `true`, `String`, `Vec`. On "fine to move", each one tips back to show its castors.
- `String` `"hello"` stands on its mark with a `Pin` label round its neck. A stagehand rolls it off with one finger and rolls `"goodbye"` into its place; the label is hung on the new one.
- End state: the row on its wheels, the output `hello -> goodbye`, and the word `Unpin` under the castors.

**S3.6: The ones that do**
- The special case is the opposite: not `Unpin`, written with an exclamation mark. And the future of an async block is one of those, always, whether or not this one happens to have a reference inside. Try the same swap on a pinned future, and the compiler stops you: *cannot borrow as mutable*. You can't get hold of it in any way that would let you move it.
- *On screen:* `Unpin` and `!Unpin`; the E0596 card from `p3_move_after_pin`, *output trimmed*.

*Animation, slide S3-6*
- The word `Unpin` in teal on its dark panel, with the castors beside it. On "the opposite", a single `!` is set in front of it, and `invert` (its only use) flips the whole panel to its negative: the castors are gone, and there are the heads of stage screws.
- On "the same swap", the stagehand puts one finger to the flat and pushes, then a shoulder. Nothing. The compiler's line is written across the floor in front.
- End state: the two panels side by side, positive and negative, one line of error under the second.

**S3.7: The fix**
- Now the message makes sense. `join_all` wants to poll what's in those boxes. To be polled, a future has to be pinned. A plain box makes no such promise, so Rust only lets you poll through it if moving is harmless, and here it isn't. So make the promise. Wrap each async block in the `pin!` macro, and let the vector hold pinned references. It compiles, it runs, and you can add as many as you like. Or use `Box::pin`, if you'd rather have boxes.
- *On screen:* `let tx_fut = pin!(async move { … });`; `Vec<Pin<&mut dyn Future<Output = ()>>>`; the output's eight words.

*Animation, slide S3-7*
- The broken listing and its error. On "make the promise", `pin!(` and `)` close round each of the three blocks, one, two, three, and at each one's left edge a stage screw turns down flush. In the vector's type, `Box<` gives way to `Pin<&mut `.
- As the third is fixed, the error card's underline runs backwards and the card folds away, and the eight words come out in the terminal at their recorded times.
- On "`Box::pin`", the second version shows for a moment beneath: `vec![Box::pin(tx1_fut), …]`. End state: the fixed code, the output.

## S4. Streams (~2.2 min) *[pp. 327–328, 335–336]*

**S4.1: One after another, over time**
- A future gives you one value, later. Often you want many: messages from a channel, parts of a file, data from the network. That's a stream. It's like an iterator, but you may have to wait for each item. You call `next`, and await it, in a `while let` loop. Any iterator can be turned into one. And a channel's receiver is one, more or less, already.
- *On screen:* `let mut stream = trpl::stream_from_iter(iter);` `while let Some(value) = stream.next().await { … }`.

*Animation, slide S4-1*
- A play that's still being written: the author is next door, and sheets come through the hatch one at a time. The loop waits at `.next().await`. A sheet arrives, `pageTurn` (its only use) turns it over onto the pile, and its value is read: `2`. The next is a moment in coming; then `4`; then `6`.
- Beside it, small, an iterator: the whole script already bound, and somebody leafing through it without a pause.
- End state: the pile growing, the loop's line lit, and the caption *an iterator you may have to wait for*.

**S4.2: The missing `next`**
- Run that, and the compiler can't find `next`. The trait isn't in scope. You'd guess it's called `Stream`, but it's `StreamExt`. `Ext` is short for extension. `Stream` is the small basic trait. `StreamExt` is built on top, and has the comfortable methods: `next`, and the ones you know from iterators, like `filter`. Bring it in, and it all works.
- *On screen:* the E0599 card, *output trimmed*, with `use trpl::StreamExt;` in its help; then the fixed run, and `.filter(|n| n % 3 == 0)` giving `6`, `12`, `18`.

*Animation, slide S4-2*
- The card with the caret under `next`. On "it's `StreamExt`", the help's line `use trpl::StreamExt;` lifts out of the message and settles at the top of the code, and the card clears.
- `Stream` is drawn as a bare trestle with one plank, and `StreamExt` as a full workbench set on it, with `next`, `filter`, `map` on its tool rail. On "`filter`", the tool's taken down, ten numbers pass, and three get through.
- End state: the bench on its trestle, the code, `6 12 18`.

**S4.3: Two traits in one**
- What does that small trait look like? Take an iterator. Its `next` returns an `Option`: there's another, or there isn't. Take a future. Its `poll` returns a `Poll`: it's ready, or it isn't. A stream has both questions. So its method is `poll_next`, and it returns a `Poll` of an `Option`. It isn't in the standard library yet, but nearly everybody uses this same definition, from the `futures` crate.
- *On screen:* `Iterator::next -> Option<Item>`; `Future::poll -> Poll<Output>`; `Stream::poll_next -> Poll<Option<Item>>`.

*Animation, slide S4-3*
- Two signatures on two cards, left and right. On "both questions", the word `poll` comes in from one and `next` from the other, and they join with an underscore.
- Below, the two return types come together one inside the other: `Option<Item>` moves across, `Poll<…>` opens like a pair of brackets and closes round it.
- End state: the three signatures in a triangle, the third underneath with its parts in their parents' two shades.

**S4.4: Three answers** *(pause beat)*
- `Poll` of `Option`. That gives a stream exactly three things it can say when it's asked. What are they?
- 4 s.
- `Pending`: not yet, ask again later. `Ready`, `Some`: here's one, and there may be more. `Ready`, `None`: that was all. The outer layer says whether there's an answer yet. The inner one says whether there's another item.
- *On screen:* `Pending` · `Ready(Some(item))` · `Ready(None)`, each with its meaning.

*Animation, slide S4-4*
- The type `Poll<Option<Item>>` large and alone. Still for the countdown.
- Then the hatch from S4-1 (callback) three times, side by side: shut, `Pending`; open with a sheet on the sill, `Ready(Some(item))`; open, with the author's empty chair behind it and the lamp switched off, `Ready(None)`.
- On "the outer layer" the three hatch frames light, on "the inner one" what's inside them. End state: the three, labelled.

**S4.5: Write one, get the rest**
- If you need your own stream, you write only `poll_next`. `StreamExt` is implemented for everything that's a `Stream`, so `next`, `filter` and the rest come for free. This one counts up to six. We wrote a single method, and we're using two that we didn't.
- *On screen:* `UpTo`'s `poll_next` (*for example*); `UpTo(0, 6).filter(|n| n % 2 == 0)`; `2`, `4`, `6`.

*Animation, slide S4-5*
- The trestle from S4-2 (callback) is empty. `UpTo`'s one method is planed and nailed on as its plank, with the word `poll_next` along the edge. On "for free", the whole workbench is lowered on to it, and it fits without a touch.
- In the code, `poll_next` has a pencil mark beside it, *ours*; `filter` and `next` have none. End state: `2`, `4`, `6`.

## S5. Futures, tasks, threads (~2.3 min) *[pp. 336–337]*

**S5.1: Three sizes**
- So when do you use this, and when do you use threads? There are three sizes of things here. The smallest is a future. Futures can contain other futures, so each is really a small tree. A task is a future that the runtime looks after by itself, and inside it, several futures can take turns. And a thread belongs to the operating system. Different threads can run at the same time, and so can different tasks.
- *On screen:* *future* (in a task) · *task* (managed by the runtime) · *thread* (managed by the operating system).

*Animation, slide S5-1*
- A printed band across the frame, `halftoneLinearGradient` (its only use): very fine dots at the left, growing steadily coarser to the right. Three marks stand on it: **future** among the finest, **task** in the middle, **thread** at the coarsest.
- On "a small tree", a handful of the fine dots join up into a tree; on "a task", a ring closes round the whole tree; on "a thread", one big dot holds several rings.
- End state: the band, with the three nested figures above their marks.

**S5.2: What each costs**
- Each has its price. Threads are simple: you write ordinary code, start it, and it runs. But each one takes a fair amount of memory, and a small device without an operating system may not have any. Tasks are light, so you can have very many, and you can stop one, or wait for the first of several. But they need a runtime, and code that gives way.
- *On screen:* a two-column table, four short rows.

| | Threads | Tasks |
|---|---|---|
| Run by | the operating system | the runtime |
| Each one costs | a fair bit of memory | very little |
| Interrupted | whenever the system likes | only at an `await` |
| Need | an operating system | a runtime |

*Animation, slide S5-2*
- The table is a luggage scale with two pans seen from the front, and each row is a pair of weights set down as it's spoken: heavy against light, light against heavy. The beam tips one way, then back, and back again.
- On the last pair it comes to rest level. End state: the full table, and a level beam: neither is simply better.

**S5.3: They work together**
- And you don't have to choose. The runtime we've been using has several threads by default, and it moves tasks between them, so that a thread with nothing to do takes work from a busy one. That's called work stealing. In one run, two hundred tasks kept giving way, and a hundred and ninety-two of them ran on more than one thread.
- *On screen:* *work stealing*; *192 of 200 tasks changed threads*, *measured on one laptop*.

*Animation, slide S5-3*
- The theatre's fly loft in section: four steel bars hang in the dark, each a thread. Small painted cloths hang from them, the tasks, nine on one bar and none on the next.
- On "takes work", the empty bar sinks level with the full one, two cloths are unhooked and hung on it, and both bars rise again, evenly loaded. Then another pair does the same.
- On "two hundred", the view widens and the swaps run as small flickers across a wall of cloths, with those that have moved turning blue. End state: 192 blue, 8 slate.

**S5.4: Which one?**
- Two rules of thumb. If the work is heavy computing that splits into separate parts, use threads. That's CPU-bound. If it's a lot of waiting, for messages from many sources, at different times, use async. That's I/O-bound.
- *On screen:* *much computing, separate parts ⇒ threads* · *much waiting, many sources ⇒ async*.

*Animation, slide S5-4*
- Two rooms of the same theatre, cut away side by side. On the left the paint shop: four painters on four separate canvases, brushes never still. On the right the stage door: one porter at a desk with ten pigeonholes, parcels arriving now and then, and the porter up only when one comes.
- Each rule writes itself under its room. End state: the two rooms, the two rules.

**S5.5: Both**
- And quite often you want both. Here a thread does the slow, blocking work, and sends a number through a channel each second. An async block receives them. Think of encoding a video on a thread of its own, while the interface hears about its progress without ever freezing. Each does what it's good at, and the channel joins them.
- *On screen:* the `p3_threads_and_async` listing; `1`, `2`, `3`, …, one a second.

*Animation, slide S5-5*
- The two rooms again (callback), and the wall between them opens by a letter slot marked `tx` on one side and `rx` on the other. In the paint shop, one painter finishes a small canvas and posts a numbered slip through; next door the porter reads it and it prints.
- In the code, `thread::spawn` lights with the left room and `trpl::block_on` with the right, and the slot lights with `trpl::channel()`. End state: the code, the two rooms, and the numbers up to `10` (*sped up*).

## S6. Close (~0.5 min)

**S6.1: Ask again later**
- `await` comes down to one question, *are you ready?*, and one promise: *I'll call you*. Because a future may point into itself, it has to stay where it is once it's been asked. That's `Pin`. `Unpin` means it doesn't matter, and that's nearly everything. A stream is the same question, asked again for each item. So the next time you read *cannot be unpinned*, you'll know what it wants: your word that this won't move.
- *On screen:* *`poll`: are you ready?* · *waker: I'll call you* · *`Pin`: it won't move* · *`Unpin`: it doesn't matter* · *stream: and the next one?*

*Animation, slide S6-1*
- The corridor from the start, all its doors lit (callback). The call boy runs down it, and at each rap a door opens and its card shows one of the five lines.
- The last card is the one from the title, *Ask Again Later*. It's turned over, and its back reads `Ready`. The bulb over the door goes out. End state: an open corridor, five cards.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1, `trpl` 0.3.0)
1. **Versions:** `trpl` 0.3.0, pinned in `check/Cargo.toml`, with `check/Cargo.lock` beside it: tokio 1.54.2, futures 0.3.34, tokio-stream 0.1.19. Every name the source uses is in 0.3.0 except one (item 2). `run` and `race` are older names of `block_on` and `select`, kept as aliases; don't show them.
2. **`trpl` has no `spawn_blocking`.** The source (p. 336) names it among "the runtime we've been using (including the `spawn_blocking` and `spawn_task` functions)". In 0.3.0 it's E0425, ``cannot find function `spawn_blocking` in crate `trpl` `` (`p3_spawn_blocking`). It exists in Tokio. Not mentioned in the narration.
3. **"Because streams are futures" (p. 327) isn't right.** A stream doesn't implement `Future`: awaiting one is E0277, ``… is not a future`` (`p3_stream_not_future`). What you await is the future that `next()` returns. Part 3 says only that.
4. **Replacing a pinned value (p. 334, Figure 17-9).** The source says that putting another string "at the exact same location in memory" would be illegal if `String` were `!Unpin`. What's refused for a `!Unpin` type is getting a plain `&mut` to it, and so swapping it out: E0596 (`p3_move_after_pin`). `Pin::set`, which drops the old value where it is and writes a new one in its place, is allowed for any type (`p3_pin_set`, a future, compiles and runs). S3.5 and S3.6 therefore talk about *swapping*, not about overwriting.
5. **"We didn't need to spawn another operating system thread" (p. 318)** is true of the program's own code. But `trpl`'s runtime is multithreaded and has started its own worker threads: the spawned task ran on another thread than `main`, while the two joined futures both ran on `main`'s (`p2_spawn_threads`). S1.4 of Part 2 says "you haven't asked for a thread".
6. **The `next` error reads differently today.** It names ``struct `tokio_stream::iter::Iter<I>` ``, adds a note about the full type name, suggests only the two `StreamExt` traits (the print also lists `std::iter::Iterator` and `Searcher`), and ends with a suggestion of `try_next`. On screen it's trimmed after `use trpl::StreamExt;`.
7. **The `join_all` error now comes three times,** once each for the argument, the call and the `.await`. The print shows only the last. The first, which points at `futures`, goes on screen, trimmed after the two `note` lines.
8. **The E0752 and E0728 messages** match the print apart from line numbers.
9. **Order of lines.** The source says `join` gives "the exact same order every time" and a spawned task may not: 1 order in 40 runs against 9 (`check/MEASURED.md`). `join!` with two senders, and the two `slow` programs, also gave one order in 40.
10. **`select` asks in argument order.** Checked in the source of futures 0.3.34: `future::select` polls the first, then the second. `select!`, the macro in the same crate, picks at random.
11. **"Always at least one millisecond":** 1,000 sleeps of a nanosecond took 1.16 s.
12. **The page-title programs** run against a server inside `check.py`, so the results repeat. `https://www.rust-lang.org` was fetched once by hand and gave the printed title, with its line break.
13. **The poll loop on p. 330** matches on `page_title` where it means `value`, and calls `poll()` without its arguments, so it can't compile. The source says it's only "kind of" what the compiler does. Part 3 shows its own simplified loop, tagged so.
14. **`PageTitleFuture`** is the source's picture of the state machine, not real compiler output. It's tagged *a simplified picture*.
15. **Added and compiled for the videos** (*for example*):
    - Part 1: `greet` with and without `await`; `await` in an ordinary function; two pages in turn, saved first, and joined; the dropped loser; a hand-written two-step state machine (`p1_manual_enum`, in reserve, not on screen).
    - Part 2: the two loops awaited one after the other (the source sets this as an exercise; its third variation, `p2_await_after`, is also recorded); `slow` with no await at all; the timings of `sleep` and `yield_now`; `timeout` with quick work, with blocking work, with a limit of zero, and in a retry loop.
    - Part 3: `Countdown`; polling after `Ready`; the busy loop and the poll counter; `Forgetful`; `vec![a, b]`; the self-reference check; every `Pin` example; `Box::pin` as the second fix; a receiver as a stream, with a filter; `UpTo`; the work-stealing count.
    - `#[tokio::main]` (Part 1, S5.5) was compiled and run by hand with tokio's `macros` feature. It has no case, because `trpl` doesn't export it.
16. **`check/check.py`:** 60 cases. It stamps each line with the second it arrived and allows 0.25 s either way, so a very busy machine can give a false DIFF: run it alone. Lines that fall together in the `spawn` cases are sorted. Three programs never end; they're stopped after a fixed time, and the record says so. A run takes about three and a half minutes, plus the first download of the crates. No `target/` is left in the repo.

## Appendix B: Pronunciation (ElevenLabs)
- `async` "AY-sink"; write "async" and listen to it first. `await` "a-wait". `.await` "await", never "dot await".
- `trpl` "T-R-P-L"; Tokio "TOH-kee-oh"; `block_on` "block on"; `spawn_task` "spawn task"; `yield_now` "yield now"; `join_all` "join all"; `join!` "the join macro", or "join, with an exclamation mark" where the sign matters.
- `tx` "T-X", `rx` "R-X"; `recv` "receive"; `rx.recv().await` "await R-X dot receive", or "receive".
- `StreamExt` "stream ext"; `poll_next` "poll next"; `select_first` "select first"; `page_title` "page title".
- `dyn Future` "dyn future" ("din"); `Pin` "pin"; `Unpin` "un-pin"; `!Unpin` "not un-pin"; `pin!` "the pin macro"; `Box::pin` "box pin".
- `impl Future` is shown, not read. If a line has to say it, don't open a sentence with "Impl": it came out as "impulse" in an earlier recording.
- I/O "I-O"; CPU-bound "C-P-U bound"; URL isn't said ("address").
- E0277 and the other codes are shown, not read. 33,349,660 is said "thirty-three million".
- Millisecond and microsecond values are written out in words in the script.

## Appendix C: Build plan
- **Projects:** three Remotion projects, `part1/video` to `part3/video`, from the Rust series kit of `products/too-much-in-main` (code card, terminal card, compiler card, countdown ring, orange lifetimes and attributes).
- **New shared components:**
  - the **time chart**: rows, blocks and waits from a data file in milliseconds, a scale, ghost copies; used in Parts 1 and 2;
  - a terminal card with a **time column**, filled from `check/expected`.
- **Part 1:** the hall from above (tables in a horseshoe, one walking figure, flags), one board close up with its score sheet, the chess clock, the wall board.
- **Part 2:** the pier from the side and from above, the angler, three rods with bells, the rope line with its tags, the lamp post's shadow. Water only as a flat surface with a few slow highlights.
- **Part 3:** the corridor with doors and card holders, the stage manager, the call boy, the flat with its stage screw, the memory cells with an arrow, the workbench and trestle, the fly loft in section.
- **Effect notes** (see also REMOTION_GUIDE.md, section 8):
  - `pattern`, `checkerboard`, `linearGradient` and `halftoneLinearGradient` generate an image of their own: mask them to the shape they fill, and keep text out of them.
  - `colorKey` is told to key green. Check its similarity setting on a still: pure blue keys out at any setting.
  - `curves` and `levels` act on the drawn scene only, never on the terminal, which has to stay readable.
  - `linearProgressiveBlur` must leave the lines before 2.0 s sharp; its start is the vertical line's position.
  - `noiseDisplacement`, `starburst` and `tear` each last well under a second.
  - `fractalNoise` is a layer at low opacity behind a soft mask, not a filter on the code.
  - `blur` acts on one door, not on the corridor.
- **Values:** every output, time and message comes from `check/expected/*.txt` and `check/MEASURED.md`. The nine shades in Part 2, S1-5 follow the list of 40 numbers there.

## Appendix D: Decisions and cuts
1. **Split in three.** The chapter has 30 pages and three questions: what waiting without blocking is, how to arrange turns, and what's underneath. Each fills 11 to 13 minutes and stands alone.
2. **Streams are all in Part 3.** The source uses them before it explains `poll`, and defines the trait afterwards. Together, the use and the trait make one short section, after the viewer knows `Poll`.
3. **The waker is named.** The source says only that the context is "the key to how a runtime actually knows when to check", and leaves it there. Without it, `Pending` looks like a loop, so Part 3 gives it two beats and measures it.
4. **Laziness gets its own program** (`greet`) as a pause beat, and the two-second surprise in Part 1 (S6.1) is added: it's the most common first mistake, and follows directly from laziness.
5. **`timeout` with blocking work** (Part 2, S4.3) is added because it joins the chapter's two main ideas: turns change only at an `await`, and `select` asks in order.
6. **`Pin` on a `Vec<String>`** is left out. The source's point, that most types needn't care, is made with a number, a `String` and a `Vec` as values.
7. **Short or left out:**
   - the `futures` crate being where `Future` was first designed, and other runtimes existing besides Tokio (one clause);
   - C# and JavaScript by name ("most languages put it in front");
   - which is fairer, `select` or `select!` (one sentence);
   - the older signature of `next` with its `Next` struct, and `Self: Unpin` on it;
   - the pointers to further reading;
   - the exercise about removing an `async` block;
   - streams combined with other futures (batching, throttling): one sentence on where streams turn up.
8. **`trpl` is named, not hidden.** It's on screen in every listing, so each video says in a sentence what it is.
9. **Cuts if long, in order:**
   - Part 1: S5.5; S2.3; the second half of S5.2.
   - Part 2: S4.4; the timing half of S3.4; S1.5's measurement.
   - Part 3: S1.4; S5.4 folded into S5.5; S4.5.

   Each saves about a minute per part.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| pp. 308–309 | opening: export and download; CPU-bound, I/O-bound; blocking; a thread per download; what async offers | 1·S0.1, 1·S1 |
| pp. 309–310 | *Parallelism and Concurrency*: one person, a team, serial parts; one core and many; async is concurrent | 1·S2 |
| pp. 310–311 | *Futures and the Async Syntax*: futures, `async`, `await`, polling | 1·S3 |
| p. 311 | *Our First Async Program*: `trpl`, Tokio | 1·S4.1 |
| pp. 311–312 | *Defining the `page_title` Function*: two awaits; laziness; parsing; `Option`; postfix `await`; chaining | 1·S4.2–S4.5 |
| pp. 312–313 | what `async fn` compiles to | 1·S4.6 |
| pp. 313–314 | *Executing an Async Function with a Runtime*: async `main`; why no runtime is built in; `block_on` | 1·S5.1–S5.3 |
| pp. 314–315 | await points, the state machine, executors, `main` macros | 1·S5.4, 1·S5.5, 1·S5.2 |
| pp. 315–316 | *Concurrently Racing Two URLs Against Each Other*: `select`, `Either` | 1·S6.3, 1·S6.4 |
| pp. 316–318 | *Creating a New Task with `spawn_task`*: the two loops, the handle | 2·S1.2, 2·S1.3 |
| pp. 318–319 | `trpl::join`, fairness, the three variations | 2·S1.4–S1.6; 1·S6.1, 1·S6.2 |
| p. 319 | *Sending Data Between Two Tasks*: async channel, `recv`, unbounded `send` | 2·S2.1 |
| p. 320 | several messages, `while let`, `None` at the close; two problems | 2·S0.1, 2·S2.2 |
| pp. 320–321 | *Executing Async Blocks Linearly* | 2·S2.3, 2·S2.4 |
| pp. 321–322 | *Moving Ownership into an Async Block* | 2·S2.5, 2·S2.6 |
| pp. 322–323 | *Joining a Number of Futures with `join!`* | 2·S2.7 |
| pp. 323–326 | *Yielding Control to the Runtime*: starvation, `sleep`, `yield_now`, cooperative multitasking, measuring | 2·S3 |
| pp. 326–327 | *Building Our Own Async Abstractions*: `timeout`; composing | 2·S4 |
| pp. 327–329 | *Streams: Futures in Sequence*; `StreamExt` | 3·S4.1, 3·S4.2 |
| pp. 329–330 | *The `Future` Trait*: `poll`, `Poll`, not after `Ready`, `await` as polling, the runtime's part | 3·S1 |
| pp. 330–331 | *The `Pin` Type and the `Unpin` Trait*: a vector of futures, trait objects, the error | 3·S0.1, 3·S2 |
| pp. 331–333 | `self: Pin<&mut Self>`; self-references; moving; `Pin`; moving the box | 3·S3.1–S3.4 |
| pp. 333–334 | `Unpin`, `!Unpin`, marker traits, `String` | 3·S3.5, 3·S3.6 |
| p. 334 | the fix with `pin!` | 3·S3.7 |
| pp. 335–336 | *The `Stream` Trait*: `poll_next`, `StreamExt`'s `next`, default methods | 3·S4.3–S4.5 |
| pp. 336–337 | *Futures, Tasks, and Threads*: trade-offs, granularity, work stealing, rules of thumb, the mixed example | 3·S5 |
| p. 337 | *Summary* | each part's last section |

## Appendix F: Device ledger

**Part 1** (chess exhibition):
- S0-1: one lap of twelve boards against a wall clock.
- S0-2: the title hung on the hall's wall board.
- S1-1: two bars of time; **`magnify`** on the download's slivers.
- S1-2: a hall full of seated players; **`pattern`** as reserved memory.
- S1-3: the chess clock's button as `await`.
- S2-1: one pen, two score sheets.
- S2-2: two pens.
- S2-3: a corner of one sheet that fits a hole in the other.
- S2-4: **`checkerboard`**, one core's time in squares.
- S3-1: a flag that's down or up.
- S3-2: the code cut into strips at each `await`.
- S4-1: planned moves drawn as a chess diagram's arrows.
- S4-2: chess by post: headers, then body.
- S4-3: the page as a tree, one path left lit.
- S4-4: a board set up and left untouched (pause).
- S4-5: a reading finger's path, tangled and straight.
- S4-6: `async` lifted out of the signature and put on the block.
- S5-1: footprints where nobody stands.
- S5-2: two halls at the same scale.
- S5-3: **`linearGradient`**, two grounds and a bench at the border.
- S5-4: trays under the cuts, becoming enum variants.
- S5-5: a concertina card.
- S6-1: bars end to end (pause).
- S6-2: one bar slid under the other.
- S6-3: a flag at each hand, `Left` and `Right`.
- S6-4: two arrivals; **`starburst`** on the first.
- S6-5: **`duotone`**, the abandoned board (pause).
- S7-1: four flags; callback to the hall.

**Part 2** (fishing pier):
- S0-1: a terminal with a running time column.
- S0-2: the title on the plank ends at sunrise.
- S1-1: one angler, three rods, three bells.
- S1-2: a block sliding out of the listing into a row of its own.
- S1-3: **`linearProgressiveBlur`** after the main block's end; a cord from the handle.
- S1-4: a swivel that makes one line of two.
- S1-5: forty marks, sorted into heaps.
- S1-6: a cursor that waits on its line (pause).
- S2-1: a tag on a rope line; **`noiseDisplacement`** at the float.
- S2-2: **`fractalNoise`**, mist over what's still to come.
- S2-3: tags left waiting on a hook.
- S2-4: a row split lengthwise like cane.
- S2-5: a rope drawn tight through four places in the code; **`glow`** on `tx` (pause).
- S2-6: the same rope running free.
- S2-7: drops of two colours on one line.
- S3-1: an angler with both hands full.
- S3-2: **`levels`**, a future pressed into the dark.
- S3-3: blocks re-sorted through gaps.
- S3-4: a zoom in search of a sliver.
- S3-5: a narrow walkway with bays.
- S4-1: a rig assembled from the rod end.
- S4-2: the shadow of a lamp post as a timer.
- S4-3: **`curves`**, noon to dusk in five seconds (pause).
- S4-4: three casts.
- S5-1: callbacks to the first program and the three rods.

**Part 3** (backstage):
- S0-1: one bright word that stays in the corner.
- S0-2: the title on a dressing-room door.
- S1-1: `.await` lifted like a floorboard.
- S1-2: a door that opens a hand's width, or wide.
- S1-3: a number wheel.
- S1-4: an empty room, one swaying hanger.
- S1-5: knocks that run together.
- S1-6: the call boy; **`blur`** on the sleeping future.
- S1-7: a blank slate, and lights out along the corridor (pause).
- S2-1: **`colorKey`**, costumes keyed away to leave outlines.
- S2-2: the word returning to its place.
- S3-1: memory cells with an arrow that stays inside.
- S3-2: **`tear`**, the arrow left behind.
- S3-3: a stage screw.
- S3-4: a torch moved from hook to hook, its beam on the same flat (pause).
- S3-5: castors.
- S3-6: **`invert`**, one character and the whole panel flips.
- S3-7: three screws, and an error card folding away.
- S4-1: sheets through a hatch; **`pageTurn`**.
- S4-2: a workbench set on a trestle.
- S4-3: one return type closing round another.
- S4-4: the hatch in three states (pause); callback to S4-1.
- S4-5: one plank nailed on; callback to S4-2.
- S5-1: **`halftoneLinearGradient`**, fine grain to coarse.
- S5-2: a scale that ends level.
- S5-3: cloths changing bars in the fly loft.
- S5-4: paint shop and stage door.
- S5-5: a letter slot between the two rooms; callback to S5-4.
- S6-1: five doors, five cards; callback to the title.

**Considered and replaced** because an earlier outline has them: tape marks, a prompt book and a prop table for `Pin` and streams (*Stand-Ins*) → stage screw, castors, sheets through a hatch; an egg timer (*Share Without Racing*) and an hourglass for `timeout` → the lamp post's shadow; a tide line (*verified-rust* part 4) → the same shadow; a pneumatic tube for the channel → a rope line with tags; a swivel chair is used in *Too Much in Main*, the fishing swivel isn't.
