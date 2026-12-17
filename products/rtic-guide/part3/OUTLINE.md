# Spawn and Await *(working title)*
### Software tasks in R-T-I-C: async functions with no interrupt of their own, the borrowed interrupts that run them, spawn and when it says no, arguments, tasks that never return, priority zero, and local tasks

*An outline for a presentation of part of the RTIC v2.x user documentation, read from `material/RTIC-docs.pdf` (a 102-page browser print of rtic.rs/2/book), pages 20–29: "Software tasks & spawn", "Dispatchers", "Passing arguments", "Divergent tasks", "Priority zero tasks" and "Local tasks". Text extracted with pymupdf; every listing was compared line by line with the extracted text. Bracketed headings name the source's pages, for the builder only. Every output, count and order on screen either is printed in the source or comes from `check/check.py` (a model of RTIC's executor; 52 checks, all passing).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final. Video 3 of a planned six on this source; it stands alone.
- **It is standalone.** It never says "the book", "the guide", "the documentation", "this chapter", "section", "page" or "figure", and never refers to another video. S0-2 re-teaches the four facts it relies on (the app module, priorities, init, idle). Within the video, a later beat may be announced ("for a reason that comes later"), never an earlier video.
- **R-T-I-C is spelled out** whenever it's spoken ("R-T-I-C", user rule). On screen it is written RTIC. The narration below is already in spoken form (Appendix B).
- **Every value is checked.** The six programs' outputs are the source's own; `check/check.py` reproduces each from a model of the scheduling rules, and predicts the one the source doesn't print (spawn_local, labelled *predicted* on screen). The dispatcher counts and the two refused builds come from the same model.
- **One correction the video makes quietly.** The source says an omitted priority is 0 (true for software tasks) and, in example comments elsewhere, "1". RTIC's macro source settles it: **0 for software tasks, 1 for hardware tasks.** The video says only what it needs: "a software task without a priority gets priority zero" (S3-1). Appendix A.2 lists the source's slips.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.2, S3.2, S4.1), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. During each countdown only the question, its listing and the ring show; nothing moves or hints.
  - **The world is a messenger depot's yard, seen from above,** used lightly and only where it shows the mechanism: priority levels are numbered loading bays, borrowed interrupts are entry lanes from the road, signed and painted through to a bay, a spawn is a paper chit, and a running task is a van at its bay with its **rear doors open**. Only one van's doors are open at any instant: there is one core. Code and console output stay plain. The yard is *illustration* throughout and is tagged so at its first appearance (S0-2).
  - **Recurring elements** (not counted as devices):
    - **R1, the yard plan:** a top-down plan of the depot yard: four loading bays side by side along the back wall, labelled `priority 0` (left) to `priority 3` (right), and the small yard office by the entrance, where init works. Task cards (R4) sit in the bays as van roofs; a running task's van has its rear doors swung open. Bays are neutral slate until S2-1 tints them; from then on they keep those colours as flat fills.
    - **R2, the entry lanes:** along the bottom edge, where the yard meets the road, a row of entry lanes, each with one of the device's interrupt names painted at its mouth (`UART0`, `UART1`, `SSI0`, `GPIOA`, `GPIOB`, `GPIOC`, from the source's listings). While init runs, a **traffic cone** stands in every lane: interrupts are off. The cones are lifted when init returns (first in S0-2, then S3-1, S4-1, S5-1, S7-2, S8-2).
    - **R3, the console strip:** a dark mono strip along the bottom where program output prints line by line, each line in the colour of the task that printed it.
    - **R4, task cards:** small rounded cards with the task's name and priority: **mint** for software tasks, **signal orange** for hardware tasks, **steel blue** for init, **grey** for idle.
    - **R5, the countdown ring** (pause beats only).
  - **Heavy effects, each used once and for one meaning** (Appendix E):
    - `linearGradientTint`: the bays taking their level colours, cool on the left to warm on the right, as the painted dispatcher arrows reach them (S2-1);
    - `pixelate`: a build that never forms (S2-3);
    - `thermalVision`: init as a cold yard where nothing can run, warming at bay 0 once it returns (S4-2);
    - `turbulentDisplace`: a starved task trembling while its neighbour never yields (S6-2);
    - `brightness`: the higher bays going dark so bay 0's background work can run (S7-1);
    - `halftoneLinearGradient`: a completed future fading to coarse print, never to be polled again (S7-3).

    All six come from the least-used end of the ledger (11 uses each). None is used by the two other outlines of this source written alongside this one (they were assigned other effects).
  - **First choices that collided with earlier outlines and were replaced** (grepped across every `OUTLINE.md` under `products/`):
    - a **roller shutter** for init's critical section (*One at a Time* uses a roller shutter as a protected entry's barrier), now traffic cones across the entry lanes;
    - a **dispatch desk** (*Why3* Part 1's device), now the entry lanes and loading bays;
    - **couriers carrying slips** (*Checking the Chatbot*), now chits and open rear doors, no figures;
    - a **revolving door** for taking turns (an earlier outline's CSS 3D door), now a talking stick;
    - a **route card** (*Every Time Round*, *Read, Spec, Step*), now a run sheet;
    - **rubber stamps** (*Sketches Are Cheap*, *Checking the Chatbot*), now franking marks;
    - a **bell panel** whose pushes were muffled during init, a **building in cross-section** with floors as priority levels, **lit windows** for a running task, and **a chair** taken by idle: all four are video 2's own (its servants' bell board with drop-flag windows, the house elevation whose rooms light, the cloth over the bells during init, the night porter's chair), now entry lanes, loading bays, open rear doors, traffic cones and a yard tractor;
    - an **enamel disc on a nail** (enamel reads as video 2's bell board), a **start button** (*Never Twice* and two others) and a **key** (video 2's key that won't turn), now a laminated bay pass in a slot and a chit tucked behind a windscreen;
    - **paper tape** for output (*Verified Rust* Part 4 and others), now the plain console strip (R3);
    - **radio presets** and **pegboards**, considered for dispatchers, both taken.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12.7 min: 10 sections, 22 beats, about 9,900 characters of narration at about 13.5 characters a second, plus three 4 s pauses and 0.6 s gaps (the checker's estimate is 12:40). |
| **Assumed audience** | Someone who writes Rust (functions, closures, `async`/`.await` in outline, `Result`, traits like `Send`) and knows what an interrupt is, but hasn't used RTIC. No knowledge of async executors or real-time scheduling theory assumed. |
| **Thesis** | A software task is an async function that no interrupt starts: code starts it with `spawn`, and it runs on an interrupt the app borrows, one per priority level. That design explains every rule that follows: spawn waits while init has interrupts off; a task can't be spawned again until its future completes; a task may run forever if it awaits; priority zero runs in the main thread, so it can't share it with idle; and data that can't cross between contexts stays on one level. |
| **One-line answer** | Reactions on wired interrupts, sequences on borrowed ones, and the higher number goes first. |

**Terminology.** Each term is said once, where it first appears, with a short definition on screen:
- **Hardware task**, **software task**, **spawn**.
- **async / await** ("waits without blocking: other work runs meanwhile").
- **Dispatcher** (the interrupt a priority level borrows, working as an async executor).
- **Run to completion**, **future** ("the task's work in progress"), **completed**.
- **Divergent task** (returns never), **`'static`** ("lives for the whole program").
- **`Send`** ("safe to move to another thread of execution"), **`Sync`** (said once, in S8-2).
- **Local task**, **local spawner**.

### Notation on screen
- Code in a mono face on a dark slate card, Rust syntax colours, at most about 14 lines visible; longer listings scroll with the narration. The crate prelude lines (`#![no_main]` … `use panic_semihosting as _;`) fold into a one-line chip `⋯ prelude` that never opens (the lines are in Appendix C).
- Output in the console strip (R3), exactly as printed.
- Priorities as small numerals on the task cards, `p0`–`p3`.
- Source tags: none needed; the listings carry their own file names (`//! examples/spawn.rs`).
- Never more than about four lines of text besides a diagram or a listing.

### Palette
- Background: dark slate `#14181f`; yard tarmac `#232a35`; lane paint `#dfe3e8`; ink `#e8edf2`.
- Task cards: software **mint** `#5fd1b5`, hardware **signal orange** `#ff8a3d`, init **steel blue** `#7aa2d6`, idle **grey** `#9aa3ae`.
- Bays after S2-1: `priority 0` slate `#3b4352`, `1` teal `#2f7f8a`, `2` ochre `#b9892f`, `3` brick `#b5523b`.
- Errors: red `#ff5a5a`; traffic cones hazard yellow `#e8c547` (kept clear of the hardware orange).

### Pause beats (4 s countdown ring each)
1. **S2.2:** *Software tasks at priorities 1, 1, 2 and 3. How many dispatchers?* Three: one per level with software tasks, not one per task.
2. **S3.2:** *Idle spawns foo (priority 1) three times, printing `idle` after each spawn. What's the output?* `init`, then `foo`, `idle` three times: foo preempts idle at every spawn.
3. **S4.1:** *Init spawns foo, then spawns it again. Does the second spawn succeed, and in what order do the lines print?* It fails; `init`, the error message, then `foo`.

---

## S0. Cold open (~1.0 min) *[pp. 17, 20]*

**S0.1: Two kinds of work**
- *On screen:* the title *Spawn and Await*; two cards: *hardware task: a reaction, bound to an interrupt*; *software task: a sequence that can wait*.

*Voiceover:*
> A microcontroller does two kinds of work. Some of it is a reaction. A byte arrives, or a button is pressed, and the code has to answer now, and then get out of the way. The rest is a sequence. Send a request, wait for the reply, check it, send the next one. In R-T-I-C, a reaction is a hardware task, tied to an interrupt. A sequence is a software task. This is how software tasks get started, where they actually run, and the handful of rules that keep them honest.

*Animation, slide S0-1*
- **A van through its own lane, and a run sheet.** Left half: one entry lane from the road to an empty bay, top view. On "a byte arrives", an orange van, *hardware task*, swings in off the road unannounced, its rear doors open, a parcel comes out, a tick appears, and the van is back out on the road before its tyre marks have faded: answered, out of the way.
- Right half: a clipped **run sheet** with four numbered lines, *send request*, *wait for reply*, *check it*, *send next*. On "Send a request", a mint pointer steps down the lines; at *wait for reply* it stops and the line turns into a dotted pause bar that fills slowly while, on the left, a second orange van swings in, unloads and is gone. When the bar is full, the pointer moves on.
- On "R-T-I-C", the two halves label themselves *hardware task* and *software task*, and the title sets between them.
- End state: title, the lane, run sheet.

**S0.2: Four facts to start**
- *On screen:* *one module declares every task* · *higher priority number interrupts lower* · *init runs first, interrupts off* · *idle runs last, at priority 0, and never returns*.

*Voiceover:*
> Four facts first. An R-T-I-C app is one Rust module that declares every task in it. Each task has a priority, and the higher number wins. A task at priority two interrupts one at priority one. Init runs first, with interrupts switched off, and sets everything up. Idle, if there is one, runs after it at priority zero, the lowest, and never returns. Every other task waits for its turn.

*Animation, slide S0-2*
- **The yard is drawn.** On "one Rust module", the outline of R1 draws in, boundary wall first, then the bays along the back, tagged *illustration*. On "the higher number wins", bay labels set from left to right, `priority 0` … `priority 3`, and two mint vans pull into bays 1 and 2: the bay-2 van's rear doors swing open as bay 1's swing shut, then they swap back as it finishes.
- On "Init runs first", the entry lanes (R2) draw along the road edge, and a traffic cone drops into each lane, one quick row; a steel-blue *init* card sits in the yard office. On "sets everything up", it ticks.
- On "Idle", the cones are lifted out of frame, the *init* card leaves, and a grey *idle* van settles into bay 0, doors open, with a small `↻` on its roof that keeps turning slowly (never returns).
- End state: the yard, lanes clear, idle in bay 0, the four facts listed to its right.

## S1. A task nobody wired (~1.4 min) *[p. 20]*

**S1.1: Leave out binds**
- *On screen:*

```rust
    #[task(binds = UART0, local = [times: u32 = 0])]
    fn uart0(cx: uart0::Context) {
```

```rust
    #[task]
    async fn foo(_: foo::Context) {
```

  and `foo::spawn()` beside the second.

*Voiceover:*
> A task is a function marked with the task attribute. Give that attribute binds, equals, and an interrupt's name, and the function becomes that interrupt's handler: a hardware task, started by the hardware event itself. Leave binds out, and you have a software task. Nothing in the hardware ever starts it. Instead, some other code calls spawn on it, and if nothing more important is running at that moment, it starts straight away.

*Animation, slide S1-1*
- **Two vans: one comes in by its lane, one is sent out by chit.** Left: an orange van waiting on the road at the mouth of the entry lane `UART0`; the first listing sits above it. Right: a mint van parked in a bay with no lane leading to it at all; the second listing sits above it.
- On "started by the hardware event", the `UART0` lane's painted arrow flashes and the orange van drives in and opens its rear doors.
- On "Leave binds out", the `binds = UART0` text in the first listing ghosts across to the second and fades: no lane is painted for the mint van, and none is needed.
- On "calls spawn on it", a paper chit marked `spawn()` is tucked behind the mint van's windscreen and its engine ticks over (two small exhaust puffs). On "if nothing more important", the orange van's doors are still open, so the mint van waits, doors shut, until the orange van pulls out; then its own doors swing open.
- End state: the orange van gone, the mint van's doors open, both listings.

**S1.2: Async, so it can wait**
- *On screen:* *async: may wait at an await; other work runs meanwhile* · *hardware task: must run to completion and return* · *software task: may run forever, if every loop passes an await*.

*Voiceover:*
> A software task is written as an async function, and that one word lets it wait. At an await, the task steps aside until whatever it's waiting for is ready, and other work runs in the meantime. So hardware tasks give you reactions, software tasks give you sequences, and one app can mix the two freely. There's one difference in the contract. A hardware task must run to completion and return. A software task may be spawned once and then run forever, on one condition: every loop in it passes through at least one await. A loop with no await never steps aside.

*Animation, slide S1-2*
- **An oval track with a lay-by.** A small oval track, top view, labelled *a task that runs forever*. A mint marker laps it. A short **lay-by** branches off one straight, marked `.await`.
- On "steps aside", the marker turns into the lay-by and parks; an orange marker (a hardware task) whips once round the track in its place and leaves. The mint marker rejoins and laps on.
- On "every loop in it passes through at least one await", a second oval draws beside the first, identical but with no lay-by. Its marker laps, and laps, faster; on "never steps aside", a red barrier swings across the entrance where other markers wait, and the barrier is labelled *nothing else at this level gets in*.
- End state: two ovals, one with a lay-by and traffic, one closed off.

## S2. Borrowed interrupts (~2.0 min) *[p. 20]*

**S2.1: One dispatcher per level**
- *On screen:*

```rust
dispatchers = [FreeInterrupt1, FreeInterrupt2, ...]
```

  *dispatcher: an interrupt a priority level borrows; it runs that level's software tasks* · *one per level*.

*Voiceover:*
> So where does a software task actually run? On a borrowed interrupt. All the software tasks at one priority share a single interrupt handler, called a dispatcher, which works as an async executor for that level: whenever one of its tasks is ready, it runs it. You choose which interrupts to borrow. The app attribute takes a list, dispatchers, equals, naming free interrupts that nothing else in the app is using. Each one is given to exactly one priority level, so the list has to cover every level your software tasks use.

*Animation, slide S2-1*
- **Signs on spare lanes.** The entry lanes (R2) run along the bottom of the frame: six lanes, each with an interrupt name painted at its mouth; the yard above, bays still slate.
- On "You choose which interrupts to borrow", the list sets in mono above the yard, and for each name in an example list `dispatchers = [GPIOA, GPIOB, GPIOC]` a small **lane sign** is bolted to that lane's post, one turn of a drawn spanner each: *bay 1*, *bay 2*, *bay 3*.
- On "Each one is given to exactly one priority level", a dashed arrow paints itself across the tarmac from each signed lane to its bay, and as each arrow arrives, that bay takes its colour under `linearGradientTint` (start colour teal at the left of bays 1–3, end colour brick at the right, amount easing 0 → 0.85): bay 1 teal, bay 2 ochre, bay 3 brick. Bay 0 stays slate and no arrow reaches it. *(After this slide the bays keep these colours as plain fills.)*
- End state: three signed lanes, three painted arrows, three coloured bays.

**S2.2: How many? (pause beat)**
- *On screen:* *Software tasks at priorities 1, 1, 2 and 3. How many dispatchers must the list name?*

*Voiceover:*
> Try this one. An app has four software tasks, at priorities one, one, two and three. How many dispatchers must its list name?
> [4 s countdown]
> Three. It's one per priority level that has software tasks, not one per task. The two tasks at priority one share a dispatcher, and take turns on it. Priority zero is the exception, and needs none at all, for a reason that comes later.

*Animation, slide S2-2*
- During the countdown: the question, four mint vans in a row on the road (`p1`, `p1`, `p2`, `p3`), the yard and the ring. Nothing moves.
- On "Three", the vans **reverse into their bays**, a small chevron of reversing arcs behind each: two side by side in bay 1, one in 2, one in 3. Each bay that took a van gets one painted arrow from one lane, and a counter by the lanes reads `3`.
- On "share a dispatcher", the two bay-1 vans' rear doors open alternately, twice, at the end of the one arrow.
- On "Priority zero is the exception", a grey-mint `p0` van pulls into bay 0; no arrow is painted, and the counter stays `3`.
- End state: four vans in three bays, three arrows, the counter.

**S2.3: What the compiler refuses**
- *On screen:* *too few dispatchers: compile error* · *a dispatcher also bound to a hardware task: compile error*.

*Voiceover:*
> Get that list wrong, and the app doesn't build. Name too few interrupts, say two for three levels, and one level has nowhere to run. That's a compile error. Name an interrupt that's already bound to a hardware task, and the two claims clash, because one interrupt can't be both a handler and an executor. That's a compile error too. Both mistakes are caught before the program ever runs on a device, which is the pattern throughout: the whole set of tasks is declared up front, so the framework can check it all at once.

*Animation, slide S2-3*
- **A build that never forms.** Two small yard plans side by side, each drawn in mid-assembly from blocks.
- On "two for three levels", the left one has only two signed lanes; bay 3's painted arrow runs back toward the road and stops dead at the kerb, with no lane to come in by.
- On "already bound to a hardware task", the right one's `UART0` lane carries two signs bolted over each other, an orange *hardware task* sign and a mint *dispatcher* sign, and a short red spark jumps between them.
- On "doesn't build" (placed here on "compile error too"), both yards fall into coarse blocks under `pixelate` (block size rising from 1 to about 48 px over 0.8 s) and stay as unresolved blocks; a red label sets under each: *compile error*.
- End state: two pixelated yards, two labels.

## S3. Spawn (~2.1 min) *[pp. 20–23]*

**S3.1: The smallest spawn**
- *On screen:*

```rust
//! examples/spawn.rs
⋯ prelude
#[rtic::app(device = lm3s6965, dispatchers = [SSI0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {}
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        hprintln!("init");
        foo::spawn().unwrap();
        (Shared {}, Local {})
    }
    #[task]
    async fn foo(_: foo::Context) {
        hprintln!("foo");
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
```

```console
init
foo
```

*Voiceover:*
> Here's the smallest spawn. Init prints init, then spawns foo. Foo prints foo, and ends the run. The spawn inside init can't start foo straight away, because interrupts are still off. The request simply waits until init returns. Then foo runs, and the output is init, then foo. One detail the listing doesn't show: foo gives no priority, and a software task without one gets priority zero. So here foo runs in the program's main thread, once init is done, and the dispatcher on its list is never used.

*Animation, slide S3-1*
- **A chit left on the office counter.** The listing on the left; the yard on the right with a cone in every lane (R2) and a steel-blue *init* card in the yard office.
- On "Init prints init", `init` prints in the console strip in steel blue. On "then spawns foo", the init card writes a small paper **chit** reading `foo` and leaves it on the office counter (the `foo::spawn()` line underlines). Nothing else moves: the lanes are coned.
- On "until init returns", the cones are lifted; the init card leaves. The chit is picked up by a mint `foo p0` van that pulls into bay 0; its rear doors open, and `foo` prints in mint.
- On "gets priority zero", `#[task]` in the listing gets a small mint margin note, `p0`. On "never used", the `SSI0` lane, which had a sign since the listing appeared, has its sign dim to grey.
- End state: listing, console `init` / `foo`, the yard with foo in bay 0.

**S3.2: Three spawns from idle (pause beat)**
- *On screen:*

```rust
//! examples/spawn_loop.rs
⋯ prelude
#[rtic::app(device = lm3s6965, dispatchers = [SSI0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {}
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        hprintln!("init");
        (Shared {}, Local {})
    }
    #[idle]
    fn idle(_: idle::Context) -> ! {
        for _ in 0..3 {
            foo::spawn().unwrap();
            hprintln!("idle");
        }
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
        loop {}
    }
    #[task(priority = 1)]
    async fn foo(_: foo::Context) {
        hprintln!("foo");
    }
}
```

  Question: *What does it print?* Then:

```console
init
foo
idle
foo
idle
foo
idle
```

*Voiceover:*
> Now idle spawns foo, at priority one, three times in a loop, and prints idle after each spawn. Init prints init first. What's the output?
> [4 s countdown]
> Init, then foo, idle, three times over. Idle runs at priority zero. Foo, at priority one, is more important, so every spawn starts foo at once, before idle gets to its own print. Foo finishes, and idle carries on from where it was.

*Animation, slide S3-2*
- During the countdown: the listing, the question, the yard with a grey *idle* van in bay 0 and an empty bay 1, and the ring. Nothing moves.
- On "Init, then", `init` prints. Then **the rear doors answer the loop**: on each "foo", a mint `foo p1` van pulls into bay 1 and its doors swing open, teal light spilling out, while idle's doors swing to at the same instant (idle paused mid-line, a small marker frozen on the `foo::spawn()` line of the listing), `foo` prints; foo's doors shut and it pulls out, idle's doors swing open again, the marker steps to `hprintln!("idle")`, and `idle` prints. Three cycles, each a little quicker than the last.
- On "carries on from where it was", the frozen marker's position is ringed once in the third cycle.
- End state: the full seven-line output, bay 1 empty, idle's doors open.

**S3.3: Again, once it's done**
- *On screen:* *spawn again only after the task has run to completion* · *the executor polls the task's future until it's complete*.

*Voiceover:*
> Spawning the same task three times was fine, because each time, foo had finished before the next spawn. That's the rule. You may spawn a software task again once it has run to completion. Underneath, a spawned task is a future, its work in progress, and the executor polls that future: it runs it until it either finishes or reaches an await it can't pass yet. Foo has no await, so a single poll leaves its future complete. And a completed future is exactly what makes the next spawn legal.

*Animation, slide S3-3*
- **One pass in a slot.** On bay 1's post, a single laminated **bay pass**, `foo`, sits in a slot.
- On "each time, foo had finished", the three spawns replay as quick ticks: each spawn draws the pass out of the slot (the slot shows empty), foo's van opens its doors in bay 1, and when they shut the pass slides back into its slot. A tally under it counts `1`, `2`, `3`.
- On "until it's complete", the pass, back in its slot, flips over to show its reverse: *complete*.
- End state: the pass in its slot, *complete* side out, tally `3`.

## S4. When spawn says no (~1.6 min) *[pp. 23–24]*

**S4.1: Spawn it twice (pause beat)**
- *On screen:*

```rust
//! examples/spawn_err.rs
⋯ prelude
#[rtic::app(device = lm3s6965, dispatchers = [SSI0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {}
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        hprintln!("init");
        foo::spawn().unwrap();
        match foo::spawn() {
            Ok(_) => {}
            Err(()) => hprintln!("Cannot spawn a spawned (running) task!"),
        }
        (Shared {}, Local {})
    }
    #[task]
    async fn foo(_: foo::Context) {
        hprintln!("foo");
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
```

  Question: *Does the second spawn succeed? In what order do the lines print?* Then:

```console
init
Cannot spawn a spawned (running) task!
foo
```

*Voiceover:*
> So what if it hasn't finished? Here, init spawns foo, and then immediately spawns it again, printing a message if the second spawn fails. Foo prints foo. Does the second spawn succeed, and in what order do the lines appear?
> [4 s countdown]
> It fails. The output is init, then the error message, then foo.

*Animation, slide S4-1*
- During the countdown: the listing, the question, the coned entry lanes, and the ring. Nothing moves.
- On "It fails", the pass from S3-3 (callback) is shown in its slot on bay 0's post. The first `foo::spawn()` line lights and the pass is drawn out; the `match foo::spawn()` line lights and a drawn hand reaches for the slot and finds it **empty**: the `Err(())` arm lights red.
- On "the output is", the three lines print in order: `init` in steel blue, the message in red, and, only after the cones are lifted, `foo` in mint.
- End state: listing, three console lines, the empty slot.

**S4.2: Why the error comes first**
- *On screen:* *a spawn fails while the task's future isn't complete, and "spawned but not started" counts* · *init runs with every interrupt disabled: nothing else runs until it returns* · *spawn reports the error at once, as a result you can check*.

*Voiceover:*
> Foo hadn't even started. Spawning a task whose future isn't complete is an error, and spawned-but-not-started counts as not complete. The message comes out before foo's line because nothing at all can run while init does. Init is one long critical section, with every interrupt disabled, and foo's chance only comes after init returns. And the error isn't saved for later: spawn reports it on the spot, as a result you can check and handle. Here, the program handles it with a match, and prints its message instead of crashing.

*Animation, slide S4-2*
- **A cold yard.** The yard, whole, under `thermalVision` (amount 1, a custom ramp from deep navy through teal and amber to white): during init every bay reads near-black blue, cold, with only the yard office where init works glowing warm. Above it, the three console lines from S4-1 are re-ordered by where they came from: two tagged *during init (cold)*, one *after*.
- On "foo's chance only comes after init returns", init's warmth leaves the office, the cones are lifted, and heat blooms in bay 0 where foo's van stands with its doors open, amber spreading across the bay; the `foo` line's tag lights.
- On "spawn reports it on the spot", the thermal view fades out (amount 1 → 0) and the `Err(())` arm of the listing gets a small mint margin note: *returned by spawn, now*.
- End state: the yard in normal colour, the tagged lines.

## S5. Arguments ride along (~0.8 min) *[p. 25]*

**S5.1: One and one, then one and four**
- *On screen:*

```rust
//! examples/spawn_arguments.rs
⋯ prelude
#[rtic::app(device = lm3s6965, dispatchers = [SSI0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {}
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        foo::spawn(1, 1).unwrap();
        assert!(foo::spawn(1, 4).is_err()); // The capacity of `foo` is reached
        (Shared {}, Local {})
    }
    #[task]
    async fn foo(_c: foo::Context, x: i32, y: u32) {
        hprintln!("foo {}, {}", x, y);
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
```

```console
foo 1, 1
```

*Voiceover:*
> A spawn can carry arguments. Here, foo takes an i thirty-two and a u thirty-two, and init spawns it with one and one. Then it tries again, with one and four, and that second spawn fails, for the same reason as before. Foo's single slot is already taken by the first spawn. So the run prints just foo, one, one. The arguments travel with the spawn, which is why each task can hold at most one waiting set of them. And because they're ordinary typed parameters, a spawn with the wrong number or the wrong types doesn't compile.

*Animation, slide S5-1*
- **Franked chits.** On "spawns it with one and one", a chit slides under a small franking head that thumps once and leaves a red franking mark across it reading `x 1 · y 1`; the chit lands on the office counter for foo, and the bay pass leaves its slot.
- On "one and four", a second chit is franked `x 1 · y 4` and slides toward the counter, meets the empty slot, and slides back out, crossing itself with the `.is_err()` underline in the listing.
- On "foo, one, one", the cones are lifted, foo picks up the first chit, and `foo 1, 1` prints with the two franked numbers lifting off the chit into the console line.
- End state: listing, console line, one used chit, one returned.

## S6. Tasks that never end (~1.5 min) *[p. 26]*

**S6.1: Returns never**
- *On screen:*

```rust
async fn({name}::Context, ..) -> !
```

  *divergent: never returns* · *context and local resources are `'static`* · *says "this one is permanent"*.

*Voiceover:*
> A software task can take one of two shapes. It can be an ordinary async function, which eventually returns. Or it can be declared to return never, written with an arrow and an exclamation mark. That's a divergent task, one that runs for as long as the device does. The shape buys you something. A divergent task gets a context with a static lifetime, so its local resources live for the whole program. And anyone reading the code can see at a glance which tasks are short jobs, and which are permanent.

*Animation, slide S6-1*
- **Two signatures, two clocks of life.** The two signature shapes side by side: `async fn(...)` and `async fn(...) -> !`. Under each, a horizontal **lifespan bar** along a time axis labelled *program runs*. The first bar is short: it begins at a spawn tick and ends at a return tick, then a second short bar, then a third (spawned, returns, spawned again).
- On "declared to return never", the `-> !` glyph lights and its bar starts at a spawn tick and runs to the right edge of the frame, and keeps going off it, the axis scrolling to follow for a beat.
- On "a static lifetime", the task's local resource, drawn as a small mint box hanging under the bar, stretches with the bar to the edge, and gets the label `'static`.
- On "short jobs, and which are permanent", the two bars get labels: *short job*, *permanent*.
- End state: the two signatures with their bars.

**S6.2: Don't starve the neighbours**
- *On screen:* *same priority: no interrupting, only taking turns* · *a turn ends only at an await* · *no await in the loop: everyone else at that level starves*.

*Voiceover:*
> The price is good manners. Tasks at the same priority don't interrupt each other. They take turns on their level's one executor, and a task only gives up its turn at an await. So a divergent task that loops without ever awaiting keeps the floor forever, and every other task at its level starves. Higher levels can still interrupt it, but its neighbours never run again. Put an await inside the loop, and the others get their turns in between its rounds.

*Animation, slide S6-2*
- **A talking stick in bay 2.** Bay 2 enlarges to fill the frame: three mint vans parked side by side, `p2` each. A short carved **talking stick** lies on the first van's roof, which takes it: only the holder's rear doors are open.
- On "loops without ever awaiting", the holder's card cycles a small loop arrow round and round and never puts the stick down; the other two cards start to tremble under `turbulentDisplace` (displacement `turbulent`, amount rising from 0 to 6 px, size 40, evolution animated, pinning `all`), as if impatient, their doors shut.
- On "Put an await inside the loop", a small `.await` badge clips onto the holder's loop arrow; at each pass through it the stick is set down and handed on to the next roof. The trembling stops (amount back to 0) and the three vans' doors open in turn.
- End state: the stick passing, three vans' doors opening in rotation.

## S7. Priority zero (~2.1 min) *[pp. 26–28]*

**S7.1: Background work**
- *On screen:* *priority 0: background work, no deadline* · *runs like the program's main thread* · *`Send`: safe to move to another thread of execution: not needed at priority 0*.

*Voiceover:*
> Priority zero is the lowest level, and software tasks are allowed to live there too. It's the place for background work with no real-time deadline: it runs only when nothing else wants the processor. You can picture these tasks as running in the program's main thread. And that brings a quiet bonus. Data that never crosses into another context doesn't need the Send trait, the marker for values that are safe to move between threads. So a priority-zero task can own resources that aren't Send at all.

*Animation, slide S7-1*
- **Floodlights off over the high bays.** The yard at dusk, a floodlight on its pole over each bay, all four on. On "only when nothing else wants the processor", bays 1–3 darken together under `brightness` (amount easing 0 → −0.6 on a layer holding bays 1–3 only), and bay 0, untouched, shows two mint `p0` vans backed up to a workbench on the back wall, doors open.
- Once, mid-sentence, bay 2's floodlight flicks bright as a van there opens its doors (an interruption): bay 0's vans freeze for the instant it's lit, then carry on when it's dark again.
- On "doesn't need the Send trait", bay 0's workbench tools are shown **screwed to the bench**: two small tool icons with visible screw heads, labelled `x` and `y`. A dotted arrow tries to carry one across to bay 1 and stops at the painted bay line: *never needs to leave*.
- End state: dim bays 1–3, the lit bay 0 with its fixed tools.

**S7.2: Two tasks at zero**
- *On screen:*

```rust
//! examples/zero-prio-task.rs
⋯ prelude
use core::marker::PhantomData;
use panic_semihosting as _;
/// Does not impl send
pub struct NotSend {
    _0: PhantomData<*const ()>,
}
#[rtic::app(device = lm3s6965, peripherals = true)]
mod app {
    use super::NotSend;
    use core::marker::PhantomData;
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {
        x: NotSend,
    }
    #[local]
    struct Local {
        y: NotSend,
    }
    #[init]
    fn init(_cx: init::Context) -> (Shared, Local) {
        hprintln!("init");
        async_task::spawn().unwrap();
        async_task2::spawn().unwrap();
        (
            Shared {
                x: NotSend { _0: PhantomData },
            },
            Local {
                y: NotSend { _0: PhantomData },
            },
        )
    }
    #[task(priority = 0, shared = [x], local = [y])]
    async fn async_task(_: async_task::Context) {
        hprintln!("hello from async");
    }
    #[task(priority = 0, shared = [x])]
    async fn async_task2(_: async_task2::Context) {
        hprintln!("hello from async2");
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
```

```console
init
hello from async
hello from async2
```

*Voiceover:*
> Here, a type called Not Send deliberately isn't Send. One shared resource, x, and one local resource, y, are both of that type. Init spawns two tasks at priority zero. The first uses x and y, and prints hello from async. The second uses x, prints hello from async two, and ends the run. The output is init, then the two greetings. And notice what's missing from the app attribute: there's no dispatchers list. Priority zero runs in the main thread, so it doesn't borrow an interrupt.

*Animation, slide S7-2*
- **Hatched boxes on bay 0's apron.** The listing scrolls on the left. On the right bay 0, enlarged: on "x, and one local resource, y", two **boxes** are painted on its apron in hatched yellow lines, one labelled `x (shared)`, one `y (local)`, each holding a small crate stencilled `NotSend`; the hatching meets bay 0's side lines and stops there.
- On "Init spawns two tasks", two mint vans, `async_task` and `async_task2`, pull into bay 0 (the cones are lifted as init leaves the office); `async_task` backs up to both boxes, `async_task2` only to `x`'s. The three console lines print in turn.
- On "there's no dispatchers list", the app attribute line `#[rtic::app(device = lm3s6965, peripherals = true)]` lights; along the road edge, none of the lanes carries a sign and no arrow is painted to bay 0.
- End state: listing, output, the two boxes.

**S7.3: Not alongside idle**
- *On screen:* *priority 0 software tasks and idle: one or the other* · *the executor never polls a completed future*.

*Voiceover:*
> One rule follows from all this. A priority-zero task can't share an app with idle. Idle also runs at priority zero, as a function that never returns, so it would never hand the main thread to anything else, and the tasks waiting at zero would never run. You choose one or the other. And one safety promise holds at every level: the executor never polls a task whose future has already completed. That's exactly what async Rust requires of it.

*Animation, slide S7-3*
- **A yard tractor parked across bay 0.** Bay 0 has one loading slot at the back wall. The grey *idle* card, drawn as a small yard tractor, is parked across it, engine idling, its `↻` turning. On "never hand the main thread", two mint `p0` vans pull up behind it and wait, engines off; the tractor never moves. A small sign on the back wall: *one or the other*.
- On "never polls a task whose future has already completed", the scene swaps to a single mint card marked *future: complete*; the executor's hand reaches toward it, and the card fades into coarse, widening dots under `halftoneLinearGradient` (solid dots, first stop dot size 4, second 40, the gradient running across the card) until it's only a spent print, and the hand withdraws.
- End state: the spent print, the rule beside it.

## S8. Local tasks (~1.5 min) *[pp. 28–29]*

**S8.1: Spawned from next door**
- *On screen:*

```rust
//! examples/spawn_local.rs
⋯ prelude
#[rtic::app(device = lm3s6965, dispatchers = [SSI0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    use super::*;
    #[shared]
    struct Shared {}
    #[local]
    struct Local {}
    #[init]
    fn init(_cx: init::Context) -> (Shared, Local) {
        task1::spawn().unwrap();
        //task2::spawn(Default::default()).ok(); <--- This is rejected since it is a local task
        (Shared {}, Local {})
    }
    #[task(priority = 1)]
    async fn task1(cx: task1::Context) {
        hprintln!("Hello from task1!");
        cx.local_spawner.task2(Default::default()).unwrap();
    }
    #[task(local_task = true, priority = 1)]
    async fn task2(_cx: task2::Context, _nsns: NotSendNotSync) {
        hprintln!("Hello from task2!");
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
/// A type that cannot cross thread boundaries.
#[derive(Default, Debug)]
struct NotSendNotSync(core::marker::PhantomData<*mut u8>);
```

  *local task: spawned only by a software task at the same priority, through its local spawner; arguments needn't be `Send`*.

*Voiceover:*
> Priority zero isn't the only way to pass data that isn't Send. The other is a local task, declared with local task equals true. A local task can only be spawned by a software task at its own priority, and not with the usual spawn function. The spawning task reaches it through its context's local spawner instead. Since both tasks live on the same level, the argument never crosses between contexts, so it doesn't need to be Send. Try the usual spawn from init, and it's rejected.

*Animation, slide S8-1*
- **A tailgate hand-off in bay 1.** Bay 1 enlarges: two vans, `task1` and `task2`, parked **tail to tail**. The listing scrolls on the left.
- On "local task equals true", the `local_task = true` text lights, and task2's roof gets a small sticker: *local*.
- On "through its context's local spawner", task1's rear doors open and a parcel labelled `NotSendNotSync` is passed straight across onto task2's tailgate; the parcel never leaves bay 1.
- On "Try the usual spawn from init", a steel-blue arrow from the yard office heads for task2's van and is stopped at bay 1's painted line, and the commented-out line `//task2::spawn(...)` lights red: *rejected*.
- End state: the two vans tail to tail, the parcel on task2's tailgate.

**S8.2: Hand to hand**
- *On screen:* the predicted output, labelled *predicted by the scheduling rules (no output is printed for this program)*:

```text
Hello from task1!
Hello from task2!
```

  *`Sync`: safe to share between threads; this type is neither*.

*Voiceover:*
> Follow it through. Init spawns task one, at priority one. Task one prints hello from task one, then hands task two a value of a type that's neither Send nor Sync, meaning it may neither move to nor be shared with another thread. It goes through the local spawner. Task two is at the same priority, so it doesn't interrupt. It waits until task one returns, and then it prints hello from task two and ends the run. No output is printed for this program, so take this as the order the rules predict, not a recorded run.

*Animation, slide S8-2*
- **A now-loading board.** On a pole above bay 1, a small amber-dot **now loading** board. On "Init spawns task one", it reads `task1`; task1's rear doors open; `Hello from task1!` prints in the console strip, tagged *predicted*.
- On "hands task two a value", the tail-to-tail hand-off repeats (S8-1, callback), and a chit marked `task2` is tucked behind task2's windscreen; task2's doors stay shut, *waiting*.
- On "It waits until task one returns", task1's doors shut and the board clicks over to `task2`; task2's doors open and `Hello from task2!` prints.
- End state: the board on `task2`, both lines in the console, the *predicted* tag.

## S9. Outro (~0.8 min)

**S9.1: The rules in one place**
- *On screen:* the five rules as a list.

*Voiceover:*
> So, all in one place. A software task is an async function with no binds, started by spawn. Each priority level borrows one free interrupt as its dispatcher, except priority zero, which runs in the main thread, and never alongside idle. Spawn fails while the task is still pending. A task may run forever, as long as every loop awaits. And when an argument can't be Send, keep it on one level: priority zero, or a local task.

*Animation, slide S9-1*
- **Rules on the yard office noticeboard.** The yard pulls back to full view; on each rule, a card is pinned to a cork **noticeboard** on the yard office wall, and the matching part of the yard lights briefly: the chit behind the parked van's windscreen (rule 1), the signed lanes and painted arrows (rule 2), the empty slot (rule 3), the oval with its lay-by (rule 4), the tail-to-tail vans and bay 0's hatched boxes (rule 5).
- End state: five pinned rules beside the yard.

**S9.2: Close**
- *On screen:* *Reactions on wired interrupts. Sequences on borrowed ones. The higher number goes first.*

*Voiceover:*
> Reactions on wired interrupts. Sequences on borrowed ones. And through all of it, the higher number goes first.

*Animation, slide S9-2*
- **Doors shut, bay 3 first.** On "Reactions", an orange van swings in through its lane and out again; on "Sequences", a chit is tucked behind a parked mint van's windscreen; on "the higher number goes first", rear doors swing shut and floodlights go out bay by bay from bay 3 down, bay 0 last, and the title card *Spawn and Await* sets over the dark yard.
- End state: the title over the yard.

---

## Appendix A: Corrections and checks

### A.1 Values checked by `check/check.py` (52 checks)
- **Outputs:** the model reproduces the printed output of `spawn.rs`, `spawn_loop.rs`, `spawn_err.rs`, `spawn_arguments.rs` and `zero-prio-task.rs`, each compared with the source's own lines; it also confirms foo runs 3 times in `spawn_loop`, that the second spawn returns `Err` in `spawn_err` and `spawn_arguments`, and predicts `Hello from task1!`, `Hello from task2!` for `spawn_local.rs`, for which the source prints nothing.
- **Rules:** a static spawn of a local task is rejected; a priority-0 software task with idle is refused.
- **Dispatchers:** levels {1, 1, 2, 3} need 3; levels {1, 2, 3} need 3 (the source's example); priority 0 needs none; too few is refused; a dispatcher that is also a hardware binding is refused; every example lists enough; three examples list one more than they need.
- **Listings:** every `rust` and `console` block above appears in the source text line by line, in order (page furniture stripped, whitespace collapsed; the `⋯ prelude` chip is skipped).
- **Narration:** none of the forbidden words, and "RTIC" never appears in the voiceover (spelled R-T-I-C); the runtime estimate.

### A.2 Slips and gaps in the source
1. **Default priority.** The app-attribute page says an omitted priority "is set to the default value of 0", and the lock examples' comments elsewhere say "when omitted priority is assumed to be `1`". RTIC's macro source (`rtic-macros/src/syntax/parse.rs`, fetched 2026-12-15) sets **0 for software tasks and 1 for hardware tasks**, and refuses `priority = 0` on a hardware task. The video states only the software rule (S3-1).
2. **Unused dispatchers.** `spawn.rs`, `spawn_err.rs` and `spawn_arguments.rs` each list `dispatchers = [SSI0]`, but their only software task has no priority and so runs at 0, which needs no dispatcher. The explanation under `spawn_err` ("the actual execution of the software task is handled by the dispatcher interrupt (SSIO)") therefore doesn't fit that program: foo runs in the main thread after init. Its point (nothing runs until init returns) still holds, and is what the video says (S4-2). The video notes the unused dispatcher once (S3-1).
3. **"SSIO"** in that explanation is a typo for `SSI0` (zero).
4. **"Dispatchers need to cover all priority levels used by software tasks"** is true of levels above zero only: `zero-prio-task.rs` has priority-0 tasks and no dispatcher list. The video says "except priority zero" (S2-2, S9-1).
5. **"Given that there are no higher priority tasks running the task will start executing directly"**: a task spawned by another at the *same* priority also waits (no preemption between equals; `spawn_local.rs`). The video says "if nothing more important is running" (S1-1) and shows the same-priority wait (S6-2, S8-2).
6. **"The capacity of `foo` is reached"** (`spawn_arguments.rs`) uses the older vocabulary of per-task capacity. In this version the second spawn fails because foo's one slot is still taken (its future isn't complete); the video says "single slot" (S5-1).
7. **Layout.** The paragraph explaining `spawn_err` is printed between the `spawn_loop` listing and its output, and reads "Notice, the that the error …".
8. **No output for `spawn_local.rs`.** The video shows the model's prediction, labelled *predicted*.

### A.3 Added for the video (not in the source)
- The pause question with four tasks at 1, 1, 2, 3 (the source gives "three different priorities need at least 3 entries").
- The two refused builds drawn as examples (the source states both rules without code).
- The same-priority starvation picture (S6-2) and the lifespan bars (S6-1): the source states the rule ("ensuring you yield control with `.await`") with no example.
- Definitions of `Send` and `Sync` in a phrase each.
- Three sentences that follow from the rules but aren't stated in the source: a dispatcher clash is refused "because one interrupt can't be both a handler and an executor" (S2-3); a task that never awaits can still be interrupted by higher levels (S6-2); a spawn with the wrong number or types of arguments doesn't compile, since `spawn` takes the task's typed parameters (S5-1).

## Appendix B: Spoken forms (ElevenLabs)

| Written | Spoken |
|---|---|
| RTIC | R-T-I-C |
| `#[task]` | "the task attribute" |
| `binds = UART0` | "binds, equals, and an interrupt's name" (the name itself isn't read) |
| `foo::spawn()` | "spawn foo", "calls spawn on it" |
| `async fn` | "async function" |
| `.await` | "an await" |
| `dispatchers = [...]` | "a list, dispatchers, equals" |
| `-> !` | "declared to return never, written with an arrow and an exclamation mark" |
| `'static` | "a static lifetime" |
| `i32`, `u32` | "an i thirty-two", "a u thirty-two" |
| `foo 1, 1` | "foo, one, one" |
| `Send`, `Sync` | "Send", "Sync" (capitalised in the text so the voice treats them as names) |
| `NotSend` | "Not Send" |
| `local_task = true` | "local task equals true" |
| `cx.local_spawner` | "its context's local spawner" |
| `task1`, `task2` | "task one", "task two" |
| `async_task2` / `hello from async2` | "hello from async two" |
| `SSI0`, `UART0` | not spoken |

## Appendix C: Build plan

- **Platform:** Remotion (the user's rule: Manim for maths, Remotion otherwise).
- **Kit:** start from `products/pause-and-encode/video` (the newest kit with question cards, the countdown ring, listings and a console pane), recoloured to this palette.
- **Values:** extend `check/check.py` to write `check/values.json` (each program's output lines, the dispatcher counts, the bay pass's tally) and import it in `values.ts`; listings are imported from one `listings.ts` whose text the checker compares with the source.
- **Prelude chip:** each listing's crate prelude (`#![no_main]`, `#![no_std]`, `#![deny(warnings)]`, `#![deny(unsafe_code)]`, `#![deny(missing_docs)]`, `use panic_semihosting as _;`; `spawn_local.rs` has only `#![no_main]`, `#![no_std]`, `#![deny(missing_docs)]`) folds into the `⋯ prelude` chip. `zero-prio-task.rs` keeps its two `use` lines and the `NotSend` type visible, because the scene is about that type.
- **Components:** `Yard` (bays, entry lanes with signs and cones, painted arrows, vans with opening rear doors, the yard office), `TaskCard`, `Console`, `Listing` (scrolling, line highlight, margin notes), and one-offs per slide.
- **Heavy effects:** six, listed in the header; each through `HtmlInCanvas` on its own layer (the brightness layer holds bays 1–3 only). Test `turbulentDisplace` (small amounts only) and `halftoneLinearGradient` on a still first.
- **Pauses:** three, with the shared countdown ring; during each, only the question, its listing and the ring.

## Appendix D: Decisions and cuts

- **Scope:** pp. 20–29 only. Hardware tasks, init and idle are re-taught in one beat (S0-2) and one contrast (S1-1); resources, locks and channels are left out except as the `shared`/`local` lists in `zero-prio-task.rs`.
- **The "Application side safety" note** (the executor never polls a completed future) is kept as one sentence (S7-3), without the soundness argument.
- **Divergent tasks** have no example program in the source; the video shows the signature only.
- **Cut:** how the dispatcher interrupt is pended (left to the model's "starts at once"); the `peripherals = true` argument (shown, not explained).

## Appendix E: Effects

| Slide | Effect | Meaning | Settings |
|---|---|---|---|
| S2-1 | `linearGradientTint` | bays taking their level colours as the painted arrows arrive | start `[0, 0.5]` teal → end `[1, 0.5]` brick across bays 1–3, amount 0 → 0.85 |
| S2-3 | `pixelate` | a build that never forms | blockSize 1 → 48 over 0.8 s, held |
| S4-2 | `thermalVision` | init: nothing can run (cold yard), then foo warming bay 0 | amount 1 → 0 at the end; palette navy, teal, amber, white |
| S6-2 | `turbulentDisplace` | starved tasks trembling while one never yields | turbulent, amount 0 → 6 → 0 px, size 40, evolution animated, pinning `all` |
| S7-1 | `brightness` | higher bays going quiet for background work | amount 0 → −0.6 on bays 1–3 only |
| S7-3 | `halftoneLinearGradient` | a completed future fading to a spent print | solid dots, dot size 4 → 40 across the card |

## Appendix F: Coverage of the source

| Source | Where |
|---|---|
| p. 17 Hardware tasks (contrast only) | S0-1, S1-1 |
| p. 20 Software tasks & spawn: no binds, `spawn`, async, reactive + sequential, run forever if every loop awaits | S1-1, S1-2 |
| p. 20 Dispatchers: one per level, the list, compile errors | S2-1, S2-2, S2-3 |
| pp. 21–23 `spawn.rs`, `spawn_loop.rs`, re-spawn after completion, polling to completion | S3-1, S3-2, S3-3 |
| pp. 23–24 spawning a running task is an error; init's critical section; `spawn_err.rs` | S4-1, S4-2 |
| p. 25 Passing arguments, `spawn_arguments.rs` | S5-1 |
| p. 26 Divergent tasks | S6-1, S6-2 |
| pp. 26–28 Priority zero tasks, `zero-prio-task.rs`, not with idle, application-side safety | S7-1, S7-2, S7-3 |
| pp. 28–29 Local tasks, `spawn_local.rs` | S8-1, S8-2 |

## Appendix G: Device ledger

| Slide | Device | Heavy effect |
|---|---|---|
| S0-1 | a van in through its own lane, unloaded and gone; a run sheet that pauses at *wait for reply* | — |
| S0-2 | the yard plan drawn bay by bay; traffic cones in the entry lanes during init | — |
| S1-1 | two vans: one in by its lane, one with no lane, sent out by a chit behind its windscreen | — |
| S1-2 | an oval track with a lay-by; a second oval closed by a barrier | — |
| S2-1 | lane signs bolted onto spare entry lanes; arrows painted across the tarmac to the bays | `linearGradientTint` |
| S2-2 | vans reversing into their bays; one arrow per occupied bay (pause) | — |
| S2-3 | two half-built yards: an arrow with no lane, two signs on one lane | `pixelate` |
| S3-1 | a chit left on the office counter while the lanes are coned | — |
| S3-2 | rear doors answering the loop: bay 1 opens, idle's swing to (pause) | — |
| S3-3 | one bay pass in a slot, drawn out and returned; the tally | — |
| S4-1 | a hand finding the slot empty (pause; callback S3-3) | — |
| S4-2 | a cold yard warming at bay 0 after init | `thermalVision` |
| S5-1 | franked chits; the second sent back | — |
| S6-1 | lifespan bars: short jobs and one that runs off the edge | — |
| S6-2 | a talking stick passed from roof to roof in one bay | `turbulentDisplace` |
| S7-1 | floodlights off over the high bays; tools screwed to bay 0's bench | `brightness` |
| S7-2 | hatched boxes on bay 0's apron for `x` and `y`; no sign, no arrow | — |
| S7-3 | a yard tractor (idle) parked across bay 0's one slot; a completed future fading to print | `halftoneLinearGradient` |
| S8-1 | a tail-to-tail hand-off between two vans in one bay | — |
| S8-2 | a now-loading board (callback: the hand-off) | — |
| S9-1 | rules pinned to the yard office noticeboard, each lighting its part | — |
| S9-2 | rear doors shutting and floodlights going out from bay 3 down | — |

## Appendix H: Listings shown

| Slide | Listing | Source page |
|---|---|---|
| S1-1 | `hardware.rs` attribute and signature (2 lines); `spawn.rs` attribute and signature (2 lines) | 18, 21 |
| S2-1 | `dispatchers = [FreeInterrupt1, FreeInterrupt2, ...]` | 20 |
| S3-1 | `spawn.rs` and its output | 21 |
| S3-2 | `spawn_loop.rs` and its output | 22–23 |
| S4-1 | `spawn_err.rs` and its output | 24 |
| S5-1 | `spawn_arguments.rs` and its output | 25 |
| S6-1 | `async fn({name}::Context, ..) -> !` | 26 |
| S7-2 | `zero-prio-task.rs` and its output | 27–28 |
| S8-1 | `spawn_local.rs` (no output in the source) | 29 |
