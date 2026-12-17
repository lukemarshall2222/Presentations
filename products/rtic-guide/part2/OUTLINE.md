# One Module, Whole System *(working title)*
### An R-T-I-C application from the ground up: setting up and running examples, the app attribute and what it declares, priorities, a first full program, the init and idle tasks, hardware tasks bound to interrupts, and the smallest possible application

*An outline for the second of six videos presenting `material/RTIC-docs.pdf`, the user documentation for RTIC v2.x (Real-Time Interrupt-driven Concurrency, a Rust framework for embedded systems). This video covers its pp. 8–19, 44–50 and 65–66: the project start (the RISC-V backends on p. 8 are left for a later video), running the examples, the app attribute, hardware tasks, init, idle and the minimal app. Bracketed headings name the source pages, for the builder only. Every listing on screen is copied verbatim from the source, and every output and number is either printed in the source or computed by `check/check.py` (48 checks, all passing).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.**
  - It never says "the book", "the guide", "the documentation", "this chapter", "the section", "the page" or "figure", and it never refers to another video.
  - Ideas taught elsewhere in the series get a one-line plain definition where they are needed. The scheduling theory behind the guarantees (the Stack Resource Policy) gets exactly one line, in S2.3.
- **R-T-I-C is always spelled out in speech**, never said as a word. The voiceover below is already in spoken form; Appendix B lists every spoken form.
- **Short gaps between scenes:** about 0.6 s, with no end holds.
- **One pause beat (S6.4).** The four-line output of the hardware-task example is hidden behind the 4-second countdown ring. During the countdown, only the question, the listing and the ring show, and nothing moves.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it.
  - Code listings are the source's own text, in the code panel. When a line is being talked about, it is lit, not retyped.
- **The world is a country house below stairs, used lightly.**
  - The program is the house.
  - Interrupts ring on the servants' **bell board**: one enamel window per interrupt vector, each with a drop flag (pending) and a small spring bell.
  - A task is the servant who answers a window.
  - The idle task is the night porter in the hall chair.
  - The world steps back whenever a listing or an output is on screen.
- **Recurring elements:**
  - **R1, the bell board.** A mahogany board of enamel windows, each lettered with an interrupt name (`UART0`, `UART1`, `SSI0`, `GPIOA`…), a brass priority pin under each, a red drop flag behind the glass and a small bell on a coiled spring above. Born in S0.1; used in S2.2, S2.4, S4.1, S5.2, S6.1–S6.5 and S7.1.
  - **R2, the house elevation.** A cross-section drawing of a three-storey house in fine ink. Floors are priority levels (cellar = 0); rooms are tasks; copper bell wires run from rooms to the board. Born in S0.1; filled in S2.2; called back in S8.1.
  - **R3, the code panel.** A dark page with a thin gilt rule and a bookplate in its top corner reading `#[app]`. Every listing sits on it; a lit line gets a brass underline. Console output sits on a separate black strip under the panel, in a green-grey mono font.
  - **R4, the countdown ring** (S6.4 only).
- **Heavy effects, each used once and for one meaning:**
  - `lightLeak`: dawn coming in over the house as the system wakes, at reduced opacity behind a soft mask (S0.1);
  - `grayscale`: interrupts masked while init runs, the bell board drained of colour (S4.1);
  - `exposure`: the processor sleeping between interrupts, the hall dimming and brightening (S5.2);
  - `noiseDisplacement`: a debugger's view breaking up while the chip sleeps (S5.3);
  - `roughenEdges`: an interrupt name that doesn't exist, its enamel plate crumbling at build time (S6.2);
  - `shrinkwrap`: the whole minimal application sealed into one small package (S7.1).

  All six come from the least-used part of the ledger (11 uses or fewer). None is used by the first or third video of this series, which were outlined at the same time.
- **Devices first considered and dropped.** I grepped all earlier outlines before settling the world:
  - **A building site:** blueprint, foundation pour, site office. Dropped because *Crash and Burn* Part 2 already uses "a building site's chain of command" (site office, gin wheel, pin flags).
  - **A doorbell for each interrupt:** used by *Never Twice*, and explicitly avoided in *Why3* Part 14.
  - **A bell-pull rung from the street:** *Fixed Tasks, Fixed Rules* (Ravenscar) uses it for interrupts, so no cords are drawn here; a room simply "rings".
  - **A cockpit annunciator panel:** *Purpose-Built* Part 6. The bell board here is a wooden servants' board with drop flags, not a lamp panel.
  - **TV colour bars** for the lost debugger: in 10 earlier outlines. Replaced by `noiseDisplacement`.
  - **A key ring:** in 8 outlines. Replaced by a housekeeper's chatelaine.
  - **A staircase:** *A Frame for Every Call*'s signature.
  - **A scale model:** *Model a Little*.
  - **Pigeonholes:** 10 outlines.
  - **A dollhouse:** many.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12¾ min: 9 sections, 25 beats, about 10,100 characters of narration at about 13.5 characters a second (12:26), plus one 4 s pause and 0.6 s gaps. |
| **Assumed audience** | A programmer who knows some Rust (functions, structs, closures, `async fn`, attributes like `#[derive]`) and has met embedded ideas: a microcontroller, an interrupt, a peripheral register. They don't need to have used R-T-I-C or any real-time operating system. |
| **Thesis** | An R-T-I-C program is one Rust module that declares the whole system: which tasks exist, at what priorities, bound to which interrupts, owning which data. The framework turns that module into the program's entry point. `init` sets things up with interrupts off, hardware tasks answer interrupts by priority, and `idle` takes whatever time is left, sleeping if you let it. Because everything is declared up front, mistakes like touching another task's data or binding a missing interrupt are build errors, and the result is tiny: about six hundred bytes of code. |
| **One-line answer** | Declare everything in one module; the hardware does the rest. |

**Terminology.** Each term is said once, where it first appears, with a plain definition on screen:
- **Task**, **hardware task** (started by an interrupt), **software task** (started by the program, run by a *dispatcher*: a spare interrupt that runs software tasks of one priority);
- **Priority** (a number; higher runs first and can interrupt lower);
- **Pend** (mark an interrupt as waiting), **preempt**;
- **Resource** (data a task uses; **local** = one task's own);
- **Peripheral access crate (PAC)**;
- **Critical section** (code during which no interrupt can run);
- **Vector** (an interrupt's slot in the processor's table).

### Notation on screen
- **Code** in the code panel (R3), monospace, Rust syntax colours muted to the palette.
  - Attributes in brass `#c9a24a`, keywords in `#9db4d6`, strings in `#b7c98a`, comments in `#7d7466` italic.
  - At most 16 lines at once. Longer listings are shown in the two parts given in Appendix A.
- **Console output** on the black strip in `#a8c4a0`, each line as printed.
- **Palette:**
  - background walnut `#16110d`;
  - panel `#211a14`;
  - brass `#c9a24a`;
  - enamel `#efe9dc`;
  - flag red `#c8453a`;
  - copper wire `#b87333`;
  - hardware tasks slate blue `#6f9fd0`;
  - software tasks sage `#8fb98a`;
  - idle grey `#9a9184`.
- **Labels:** every drawing that is not from the source (the house, the board, the porter, all of R1 and R2) is tagged *illustration* the first time it appears, small and bottom-left.
- Never more than about four lines of prose beside a picture.

### Values on screen (all checked by `check/check.py`)
- `hardware.rs` prints `init`, `UART0 called 1 time`, `idle`, `UART0 called 2 times`. The model reproduces this order from the rules alone: a pend inside init is held until interrupts come on; the hardware task's default priority, 1, beats idle's 0.
- `locals.rs` and `common.rs` (the same program) print `bar: local_to_bar = 1`, `foo: local_to_foo = 1`, `idle: local_to_idle = 1`. The model confirms the same three lines, each counter at 1, and idle's line last. The order of `bar` and `foo` is not something R-T-I-C promises; the video says so.
- `idle.rs` and `idle-wfi.rs` print `init`, `idle`; `init.rs` prints `init`.
- The minimal app: `text 604, data 0, bss 4, dec 608, hex 260`. 608 = 604 + 0 + 4 = 0x260, and 604 bytes is under 1 kB.
- **Default priorities.** A software task with no `priority` gets 0; a hardware task gets 1, and asking a hardware task for 0 is a build error. This comes from the framework's macro source (`rtic-macros/src/syntax/parse.rs`); the source documentation states only the 0 (Appendix C).

### Pause beat (4 s countdown ring)
1. **S6.4:** *init pends `UART0`, then prints. idle prints, then pends `UART0` again. In what order do the four lines appear?* Answer: `init`, `UART0 called 1 time`, `idle`, `UART0 called 2 times`.

---

## S0. Cold open (~0.9 min) *[p. 13: structure; p. 17: hardware tasks]*

**S0.1: The whole house on one page**
- Picture a microcontroller program with several jobs. One reacts to bytes arriving on a serial port, one keeps time, one blinks a light, and one does background work when nothing else is waiting. In R-T-I-C, you don't write a scheduler and start threads. You write one Rust module that declares the whole system: every job, how urgent it is, what wakes it up, and what data it owns. The framework turns that one declaration into the running program.
- *On screen:* the house elevation (R2, *illustration*) with four lit rooms labelled *serial port*, *timer*, *blink*, *background*; then the code panel's bookplate `#[app]`.

*Animation, slide S0-1*
- **The house drawn on one sheet.** On "a microcontroller program with several jobs", fine ink lines draw a three-storey cross-section from the ground up: walls, then floors, then four rooms. Each room's label writes itself as its job is named.
- On "what wakes it up", copper wires run from three of the rooms down through the walls to a small bell board (R1, *illustration*) in the service corridor. The fourth room, *background*, sits in the cellar with no wire.
- On "turns that one declaration into the running program", dawn rises over the drawing: `lightLeak` at about 35% opacity on a copy layer, behind a soft elliptical mask, washes the sheet amber from the upper left, and the rooms' windows glow one by one.
- End state: the lit house, the board, and the bookplate `#[app]` settling into the sheet's top corner.

**S0.2: What we'll build**
- We'll go through it in the order a program lives. Set up a project and run examples. Look at the app attribute that holds everything, and at priorities. Read one complete program. Then follow a run: init sets up with interrupts off, hardware tasks answer interrupts, and idle takes what's left. We'll end with the smallest application there is, and how big it really is.
- *On screen:* six door plates: *set up*, *the app attribute*, *a first program*, *init*, *idle and hardware tasks*, *the smallest app*.

*Animation, slide S0-2*
- **Door plates lighting down a corridor.** The camera slides into the house's long upper corridor: six closed doors in a row, each with a small brass plate.
- On each part named, its plate polishes from dull to bright with a single sweep of light. Its lettering appears: *set up*, *the app attribute*, *a first program*, *init*, *idle and hardware tasks*, *the smallest app*.
- End state: six bright plates; the first door ajar.

## S1. Setting up (~1.4 min) *[p. 8: starting a new project; pp. 9–12: running an example]*

**S1.1: Start from a template**
- To start a project from scratch, the recommended route is R-T-I-C's de-format app template. It gives you logging over R-T-T with the de-format crate, so a running board can print to your computer cheaply, and stack overflow protection with a tool called flip-link. There are many community examples to borrow from too. One caution: on the smallest Cortex-M cores, Arm-v6-M and Arm-v8-M baseline, check their hardware limits before you design.
- *On screen:* `defmt-app-template`; *RTT logging with defmt*; *stack overflow protection: flip-link*; a caution tag *ARMv6-M, ARMv8-M-base: check hardware limits*.

*Animation, slide S1-1*
- **A pattern-book plate traced onto fresh paper.** An open builder's pattern book lies on the desk, its plate titled `defmt-app-template`. A sheet of tracing paper slides over it, and a pencil traces the plate's outline in one continuous pass: a small house with two annotated features.
- On "logging over R-T-T", the first feature is a thin wire from the house to a laptop sketched beside it, with three tiny log lines scrolling up its screen.
- On "flip-link", the second feature is the cellar wall drawn double-thick, labelled *stack overflow protection*.
- On "one caution", a red paper tab sticks onto the plate's margin: *ARMv6-M, ARMv8-M-base: check hardware limits*.
- End state: the traced plate with its two features and the tab.

**S1.2: No board needed**
- The examples run without any hardware. Q-E-M-U, an emulator, pretends to be a Cortex-M3 microcontroller on a board called the L-M-3-S-6-9-6-5. One command builds an example and runs it there: cargo x-task Q-E-M-U, with the name of the example. Run it plain and you only learn that everything passed. To see what the program printed, add the verbose flag.
- *On screen:*
  ```console
  $ cargo xtask qemu --example locals
  ```
  then *add `--verbose` to see the program's output*; *Cortex-M3, lm3s6965 (emulated)*.

*Animation, slide S1-2*
- **A board assembled from light inside the terminal.** A terminal window opens on the desk. The command types itself in.
- On "pretends to be a Cortex-M3", a wireframe circuit board builds itself inside the terminal from thin phosphor-green lines: the outline, then the chip, then a row of pins, labelled *lm3s6965 (emulated)*. Beside it, a real board's photo-silhouette is crossed through with one stroke: *not needed*.
- On "everything passed", the wireframe flashes green once and a single line prints: `All tasks succeeded`.
- On "add the verbose flag", the cursor returns and ` --verbose` inserts itself into the command.
- End state: the command with `--verbose`, the wireframe board.

**S1.3: Finding what it printed**
- With verbose on, the log is long: build steps, commands, timings. The program's own output is near the end, after the word Stdout. For this example it's three lines: bar, local to bar equals one; foo, local to foo equals one; idle, local to idle equals one. That's the program we'll read in a moment.
- *On screen:*
  ```console
  Stdout:
  bar: local_to_bar = 1
  foo: local_to_foo = 1
  idle: local_to_idle = 1
  ```

*Animation, slide S1-3*
- **The log folds up like an accordion.** On "the log is long", the terminal fills with the verbose log, about 30 lines scrolling past.
- On "after the word Stdout", the log folds in pleats from top and bottom toward the middle, each fold hiding a band of build lines, until only the `Stdout:` line and the three lines under it remain unfolded, held between two thick folded stacks.
- On "the program we'll read in a moment", the three lines lift off onto the black output strip (R3) and the folded log slides away.
- End state: the three output lines on the strip.

## S2. The app attribute (~2.4 min) *[pp. 13–14: the app attribute, structure, priority]*

**S2.1: One attribute on one module**
- Every R-T-I-C application is a Rust module marked with the app attribute. It takes one required argument, device, which names a peripheral access crate: a crate generated from the chip maker's description file by a tool called S-V-D-to-rust, with a type for every register on that chip. The attribute expands into the program's entry point, so you no longer mark a main function with the entry attribute from cortex M R-T. The module is the program.
- *On screen:*
  ```rust
  #[rtic::app(device = lm3s6965)]
  ```
  *device = a peripheral access crate (PAC), generated by svd2rust*; *replaces `cortex_m_rt::entry`*.

*Animation, slide S2-1*
- **The gatepost and the bricked-up side door.** The front of the house: a stone gatepost with a cast-iron plate that letters itself `device = lm3s6965`. Below it is a smaller note, *a peripheral access crate: one type per register*. On "description file", a thin sheaf of register drawings fans out of the plate and back.
- On "you no longer mark a main function", a side door in the house wall, painted `#[entry]`, is bricked up course by course in four quick rows. The front gate swings open.
- On "The module is the program", the camera pulls back so the whole house sits inside the code panel's frame, with the bookplate `#[app]` above the door.
- End state: the gatepost plate, the bricked-up side door, the open gate.

**S2.2: What the module declares**
- Inside the module you declare resources, local and shared, and the tasks that use them. Init runs first, before any other task, and returns the starting values of the resources. Hardware tasks are bound to hardware interrupts. Software tasks are run by small async executors, one for each priority level. Idle has the lowest priority; it can do background work, or put the chip to sleep until something happens. All tasks run preemptively by priority: a more urgent one interrupts a less urgent one.
- *On screen:* a list: *`init`: runs first, returns the resources*; *hardware tasks: bound to interrupts*; *software tasks: run by an async executor per priority*; *`idle`: lowest priority, background or sleep*; *resources: `#[local]`, `#[shared]`*.

*Animation, slide S2-2*
- **The house elevation is furnished.** The elevation (R2) fills the frame with three floors and a cellar, the floors numbered at the left edge *priority 2*, *1*, *0*.
- On "Init runs first", a morning room on the ground floor lights with a label `init`, and two small chests labelled *local* and *shared* are carried out of it into other rooms.
- On "Hardware tasks", two rooms on the upper floors light slate blue, and copper wires draw from each down to its own window on the bell board (R1).
- On "Software tasks", two sage rooms on one floor share a single wire to one window, labelled *dispatcher*: one executor per priority.
- On "Idle has the lowest priority", the cellar hall lights grey: an empty chair, labelled `idle`.
- End state: the furnished elevation with its wires.

**S2.3: What the build guarantees**
- Because the whole system is declared up front, R-T-I-C analyses it when you compile. It uses a scheduling discipline called the Stack Resource Policy, which works only when every task and every shared resource is known in advance. The result is resource access with no data races, and no deadlocks, with all tasks on one shared stack. Hardware tasks are scheduled by the interrupt hardware itself; software tasks by executors generated for your application. And the generated code is no bigger or slower than what you'd write by hand: a zero-cost abstraction.
- *On screen:* three guarantees: *no data races*, *no deadlocks*, *one shared stack*; then *scheduling: hardware tasks by the interrupt controller, software tasks by generated executors*; *zero cost*.

*Animation, slide S2-3*
- **Guarantees engraved into the board's header rail.** The bell board's brass header rail fills the frame. On each of "no data races", "no deadlocks", "one shared stack", a line of lettering is engraved into the rail from left to right, with a fine spray of brass filings falling away beneath each word.
- On "a zero-cost abstraction", two narrow columns rise beside the rail: *written by hand* and *generated*. They grow to exactly the same height and a level line joins their tops.
- End state: the engraved rail, the two equal columns.

**S2.4: Priority**
- Priorities are numbers, set with priority equals N on a task, and a higher number means more urgent. A task at priority two preempts one at priority one: it runs right away, and the lower one picks up where it left off when it's done. Leave the priority out and a software task gets zero, the lowest; a hardware task gets one, and asking for zero on a hardware task is an error at build time. The idle task always sits at zero.
- *On screen:* `priority = N`; *higher number = more urgent*; *omitted: software task → 0, hardware task → 1 (0 not allowed)*; *`idle`: always 0*.

*Animation, slide S2-4*
- **The tray set down on the hall table.** A servant (a simple silhouette, slate blue) walks along the corridor carrying a tray, heading to answer window `1` on the board.
- On "preempts one at priority one", the bell above window `2` jumps on its spring and its flag drops. The servant sets the tray down on a hall table mid-stride, hurries to window `2`, and comes back.
- On "picks up where it left off", the servant lifts the same tray and carries on to window `1`, the tray's contents unchanged.
- On "Leave the priority out", two brass pins drop into place under two blank windows, stamped `0 · software` and `1 · hardware`. A third pin stamped `0` tries to fit under a hardware window and bounces out, with the tag *build error*.
- End state: the board with its pins; the tray delivered.

## S3. A first full program (~2.1 min) *[pp. 14–16: an RTIC application example; pp. 30–32: the same program run as `locals`]*

**S3.1: Three locals, three tasks**
- Here is a complete program. It names its device and two spare interrupts, UART zero and UART one, as dispatchers for software tasks. It declares no shared data, and three local resources: three counters, each meant for a single task. Init spawns two software tasks, foo and bar. Then it returns the resources' starting values: an empty shared struct, and all three counters at zero.
- *On screen:*
  ```rust
  #[rtic::app(device = lm3s6965, dispatchers = [UART0, UART1])]
  mod app {
      use cortex_m_semihosting::{debug, hprintln};
      #[shared]
      struct Shared {}
      #[local]
      struct Local {
          local_to_foo: i64,
          local_to_bar: i64,
          local_to_idle: i64,
      }
  ```
  then
  ```rust
      #[init]
      fn init(_: init::Context) -> (Shared, Local) {
          foo::spawn().unwrap();
          bar::spawn().unwrap();
          (
              Shared {},
              // initial values for the `#[local]` resources
              Local {
                  local_to_foo: 0,
                  local_to_bar: 0,
                  local_to_idle: 0,
              },
          )
      }
  ```

*Animation, slide S3-1*
- **Three locked drawers, each filled with a zero.** Beside the code panel stands a servants'-hall dresser with three drawers, each with its own keyhole and a name card: `local_to_foo`, `local_to_bar`, `local_to_idle` (*illustration*).
- On "two spare interrupts", the lines `dispatchers = [UART0, UART1]` light, and two windows on a mini bell board in the panel's corner turn sage: *lent to software tasks*.
- On "Init spawns", the two `spawn` lines light in turn, and two sage task cards, `foo` and `bar`, slide out of the panel and wait at its edge.
- On "all three counters at zero", each drawer opens a crack in turn, a small card printed `0` drops in, and it slides shut and locks.
- End state: the panel's second part, three locked drawers, two waiting task cards.

**S3.2: Only your own drawer**
- Each local is listed by exactly one task. Foo asks for local to foo, with priority one, and adds one to it. Idle asks for local to idle. Inside foo, the counter for bar simply isn't there: the commented-out line would fail to compile, with no field local to bar in foo's local resources. The same holds the other way round. Giving one local to two tasks is also a build error. No lock is needed, because nobody else can reach it.
- *On screen:*
  ```rust
      // `local_to_foo` can only be accessed from this context
      #[task(local = [local_to_foo], priority = 1)]
      async fn foo(cx: foo::Context) {
          let local_to_foo = cx.local.local_to_foo;
          *local_to_foo += 1;
          // error: no `local_to_bar` field in `foo::LocalResources`
          // cx.local.local_to_bar += 1;
          hprintln!("foo: local_to_foo = {}", local_to_foo);
      }
  ```
  *one local, one task: no lock needed*.

*Animation, slide S3-2*
- **A key that won't turn.** The three drawers from S3-1 stand beside the listing.
- On "Foo asks for local to foo", a small key labelled `foo` rises from the `#[task(local = [local_to_foo]…)]` line, flies to the `local_to_foo` drawer and turns: the drawer opens, the `0` card flips to `1`, and it closes.
- On "the counter for bar simply isn't there", the same key moves to the `local_to_bar` drawer and pushes in, but it won't turn. It jiggles twice and stops. A paper tag swings from it with the error text, `no local_to_bar field in foo::LocalResources`, and the commented line in the listing glows red.
- On "Giving one local to two tasks", two keys reach for one keyhole at once, and both are refused with *build error*.
- End state: foo's drawer reading `1`, the refused key with its tag.

**S3.3: Who runs when**
- Now run it. Init spawns foo and bar, but interrupts are still off, so nothing runs yet. When init returns, the two priority-one tasks run, each adding one to its own counter. Only when nothing more urgent is waiting does idle run, at priority zero: it counts its own counter up and exits the emulator. Between foo and bar, both at priority one, R-T-I-C promises no order. This run happened to print bar first.
- *On screen:* the output strip:
  ```console
  bar: local_to_bar = 1
  foo: local_to_foo = 1
  idle: local_to_idle = 1
  ```
  *same priority: no promised order*.

*Animation, slide S3-3*
- **The night book written up in ink.** A ledger opens on the hall table, its columns headed *time* and *entry*.
- On "the two priority-one tasks run", a pen writes two entries, `bar: local_to_bar = 1` then `foo: local_to_foo = 1`, each in the hand of its task (sage ink).
- On "R-T-I-C promises no order", the two written lines lift a little, swap places, and swap back. A small bracket joins them: *either order*.
- On "idle run, at priority zero", a third entry is written in grey ink at the bottom, `idle: local_to_idle = 1`, and the pen is laid across the book.
- End state: the ledger with three entries and the bracket.

## S4. init (~1.5 min) *[pp. 44–45: App initialization and the #[init] task]*

**S4.1: Set up with interrupts off**
- Every application needs init. Its signature is fixed: it takes init's context and returns the shared and local resources. After a reset, an optional pre-init hook runs first, then R-T-I-C's own setup, then init. Init runs with interrupts disabled. It has the processor to itself, and it gets a critical-section token, C-S, to prove it. Only when init returns do interrupts come on, and the rest of the system starts.
- *On screen:* `fn(init::Context) -> (Shared, Local)`; the order *reset → pre-init (optional) → R-T-I-C setup → `init` → interrupts on*; *critical section: no interrupt can run*.

*Animation, slide S4-1*
- **Bells muffled while the house is made ready.** The bell board (R1) fills the frame. On "an optional pre-init hook", a strip of four cards lays itself out along the bottom, *reset*, *pre-init (optional)*, *R-T-I-C setup*, `init`, each card turning face up as it's named.
- On "Init runs with interrupts disabled", a cloth is drawn across every bell, and the whole board drains of colour: `grayscale` ramps from 0 to 1 over about half a second. The enamel goes grey, the red flags go grey, the copper goes grey.
- On "a critical-section token", a small brass token marked `cs` is pressed into the `init` card.
- On "Only when init returns do interrupts come on", the cloth slides off and colour flows back into the board from left to right (`grayscale` ramping from 1 back to 0), and a fifth card, *interrupts on*, turns face up.
- End state: the board in colour, five cards.

**S4.2: What init is handed**
- Init's context hands it the hardware. Core holds the peripherals every Cortex-M has. Device holds the ones specific to this chip, from its peripheral access crate. Locals declared on init live for the whole program, a static lifetime, so they can be handed on to other tasks. Device is there because the peripherals argument defaults to true. Set it to false for an ultra-slim application that doesn't need it. This example prints init, and exits.
- *On screen:*
  ```rust
  #[rtic::app(device = lm3s6965, peripherals = true)]
  ```
  ```rust
      #[init(local = [x: u32 = 0])]
      fn init(cx: init::Context) -> (Shared, Local) {
          // Cortex-M peripherals
          let _core: cortex_m::Peripherals = cx.core;
          // Device specific peripherals
          let _device: lm3s6965::Peripherals = cx.device;
          // Locals in `init` have 'static lifetime
          let _x: &'static mut u32 = cx.local.x;
          // Access to the critical section token,
          // to indicate that this is a critical section
          let _cs_token: rtic::export::CriticalSection = cx.cs;
          hprintln!("init");
  ```
  output: `init`.

*Animation, slide S4-2*
- **The housekeeper's chatelaine is handed over.** A chatelaine, a belt clasp with chains (*illustration*), swings into frame beside the listing. Three chains hang from it.
- On "Core", the first chain's tag reads `cx.core`, with a few general tools on it: *every Cortex-M*. On "Device", the second chain's tag reads `cx.device`, with tools specific to this house: *this chip*. The listing's matching line lights as each chain swings.
- On "live for the whole program", the third chain carries one tag, `cx.local.x`, engraved `'static`. It unhooks and is passed off-frame to the right: *can be handed on*.
- On "Set it to false", the `peripherals = true` panel line flips to `false`, and the `cx.device` chain fades from the clasp.
- End state: the chatelaine with core and the `cs` token; the output strip reading `init`.

## S5. idle (~2.1 min) *[pp. 46–50: the background task #[idle]]*

**S5.1: The task that never returns**
- Idle is optional. If you write it, its signature ends in an arrow and an exclamation mark: it returns never. It runs after init, with interrupts on, at priority zero, so it gets the processor whenever no other task is waiting. Like init's, its locals live for the whole program. This example prints init, then idle, and then loops forever, doing nothing.
- *On screen:*
  ```rust
      #[idle(local = [x: u32 = 0])]
      fn idle(cx: idle::Context) -> ! {
          // Locals in idle have lifetime 'static
          let _x: &'static mut u32 = cx.local.x;
          hprintln!("idle");
          debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
          loop {
              cortex_m::asm::nop();
          }
      }
  ```
  `-> !` *: never returns*; output `init`, `idle`.

*Animation, slide S5-1*
- **The night porter's chair through days and nights.** The cellar hall from the elevation: a high-backed chair by the board, and a porter (grey silhouette, *illustration*) sits down in it on "It runs after init".
- On "returns never", the window behind him cycles through three days and nights in four seconds: light, dusk, dark, dawn. The porter never leaves the chair. A small counter by the window ticks *days: 1, 2, 3…*, then fades to `∞`.
- On "loops forever, doing nothing", the `loop { cortex_m::asm::nop(); }` lines light, and the porter drums his fingers on the chair arm in a steady rhythm, one tap per beat.
- End state: the porter in his chair; the output strip `init`, `idle`.

**S5.2: Sleep between interrupts**
- That empty loop keeps the processor busy, burning power for nothing. A common improvement takes two lines. In init, set the Arm sleep-on-exit bit, so the chip goes back to sleep as soon as it finishes handling an interrupt. In idle's loop, replace the no-op with W-F-I, wait for interrupt. Now the processor sleeps until something happens, deals with it, and sleeps again.
- *On screen:*
  ```rust
          cx.core.SCB.set_sleeponexit();
  ```
  ```rust
              rtic::export::wfi()
  ```
  *sleep-on-exit: back to sleep after each interrupt*; *wfi: wait for interrupt*.

*Animation, slide S5-2*
- **The hall dims as the porter dozes.** The same hall. On "burning power for nothing", the porter's drumming fingers make a small meter by the chair climb and hold high.
- On "W-F-I", the porter's head drops, the drumming stops, and the hall darkens: `exposure` ramps from 0 to −2.5 stops over a second. The meter falls to a sliver.
- On "until something happens", a window on the board flags, and its bell jumps. The hall snaps back to full exposure (0 stops) in 4 frames, and the porter's head comes up.
- On "deals with it, and sleeps again", the flag resets, and the hall dims straight back to −2.5 without the porter rising. That is sleep-on-exit: no return trip through idle.
- End state: the dim hall, the porter asleep, the low meter.

**S5.3: A debugger may lose sight**
- One caution. On some chips, unless they're configured otherwise, the debug unit switches off while the processor sleeps. A debugger attached to a sleeping chip can lose its connection. That depends on the hardware, not on R-T-I-C, so check your chip's documentation before you rely on debugging a sleeping board.
- *On screen:* *on some chips, the debug unit is disabled during sleep*; *hardware-specific: check the chip's documentation*.

*Animation, slide S5-3*
- **The view through the spyhole breaks up.** A brass spyhole in the hall door frames the sleeping porter in a round view, labelled *debugger*.
- On "the debug unit switches off", the image inside the spyhole churns and smears: `noiseDisplacement` centred on the spyhole, radius just inside its rim, strength ramping from 0 to about 40 px with a grain of 10 px. The porter and the board inside it break into drifting grains, while everything outside the spyhole stays sharp.
- On "depends on the hardware", the brass rim gets a small engraved tag, *this chip, this configuration*.
- End state: the scrambled spyhole, the tag.

**S5.4: Idle or priority-zero tasks, not both**
- And one restriction. Software tasks can also run at priority zero, for background work with no deadline. But idle can't be used together with them. Idle runs at zero as an ordinary function that never returns, so the executor for priority-zero software tasks would never get its turn. You choose: an idle loop, or async background tasks at zero.
- *On screen:* *`idle` runs at priority 0 and never returns*; *so: `idle` **or** priority-0 software tasks*.

*Animation, slide S5-4*
- **One chair, and a second sitter who never gets it.** The porter in his chair. A sage figure, labelled *priority 0 software task*, walks in and waits beside the chair for a turn.
- On "never returns", a slow clock on the wall above them sweeps a full circle, then another. The porter doesn't stir, and the sage figure is still standing, its colour slowly fading.
- On "You choose", the picture splits down the middle into two panels: on the left, the porter alone in the chair; on the right, the chair empty and the sage figure sitting in it. A brass *or* sits between them.
- End state: the two panels with *or*.

## S6. Hardware tasks (~2.6 min) *[pp. 17–19: hardware tasks]*

**S6.1: Bind a task to an interrupt**
- At its core, R-T-I-C uses the interrupt controller, on Cortex-M the Nested Vectored Interrupt Controller, to start tasks. Every task except init, idle and a hidden pre-init runs as an interrupt handler. To bind a task to an interrupt, give its task attribute binds equals the interrupt's name. That task becomes the handler for that interrupt's vector. Tasks bound this way are hardware tasks: they start in response to a hardware event.
- *On screen:*
  ```rust
      #[task(binds = UART0, local = [times: u32 = 0])]
  ```
  *`binds = InterruptName`: this task becomes the interrupt's handler*; *hardware task: started by a hardware event*.

*Animation, slide S6-1*
- **A bell wire run through the walls.** The elevation (R2) at mid zoom. An upper room, labelled `uart0`, sits unconnected.
- On "binds equals the interrupt's name", the `binds = UART0` part of the listing lights, and a copper wire draws itself from that room down through two floors, around a door frame and along the service corridor, to the board's `UART0` window. It's held by small brass staples every few centimetres, and the window's bell gives a single test ring when the wire arrives.
- On "start in response to a hardware event", a tiny serial-port symbol outside the house's wall sends a pulse along a short outside wire into the same window: the hardware event.
- End state: the room wired to its window.

**S6.2: Names come from the chip**
- Interrupt names come from the peripheral access crate or the hardware abstraction layer for your chip. A name that doesn't exist is a compile error. Any free interrupt should work, with two cautions. Some devices fix the priority of particular interrupts outside your code's control, as Nordic's N-R-F soft-device does. And R-T-I-C doesn't know which vectors the hardware uses internally, so stay clear of those.
- *On screen:* *names come from the PAC or HAL*; *unknown name → compile error*; *some devices fix some interrupts' priorities (e.g. the nRF SoftDevice)*; *avoid vectors the hardware uses internally*.

*Animation, slide S6-2*
- **An enamel plate that crumbles.** The bell board's spare rail. A craftsman's hand slots in new enamel name plates one by one: `GPIOA`, `SSI0`, `UART1`, each clicking into a window that exists in the device crate, its outline matching a template behind the board.
- On "A name that doesn't exist", a plate lettered `UART9` is offered up. There's no window behind it, and its edges break away: `roughenEdges` ramps its amount from 0 to 1 with the border growing to about 40 px. The plate crumbles to a ragged flake and drops away, and a small tag reads *compile error*.
- On "Some devices fix the priority", one window gets a brass priority pin soldered in place, labelled *fixed by the device*.
- On "uses internally", another window is painted over in plain wall colour: *in use by the hardware*.
- End state: the rail with three good plates, one fixed pin, one painted-over window.

**S6.3: A hardware task, start to finish**
- Here's a whole example. Init pends UART zero, marking it as waiting, and then prints init. The comment says what happens next: the handler won't run until after init returns, because interrupts are disabled. Idle prints idle, then pends UART zero again by hand, which some back ends let you do. The task, bound to UART zero, keeps a local counter starting at zero. Each time it runs, it adds one and prints how many times it's been called.
- *On screen:*
  ```rust
      #[init]
      fn init(_: init::Context) -> (Shared, Local) {
          // Pends the UART0 interrupt but its handler won't run until *after*
          // `init` returns because interrupts are disabled
          rtic::pend(Interrupt::UART0); // equivalent to NVIC::pend
          hprintln!("init");
          (Shared {}, Local {})
      }
      #[idle]
      fn idle(_: idle::Context) -> ! {
          // interrupts are enabled again; the `UART0` handler runs at this point
          hprintln!("idle");
          // Some backends provide a manual way of pending an
          // interrupt.
          rtic::pend(Interrupt::UART0);
  ```
  then
  ```rust
      #[task(binds = UART0, local = [times: u32 = 0])]
      fn uart0(cx: uart0::Context) {
          // Safe access to local `static mut` variable
          *cx.local.times += 1;
          hprintln!(
              "UART0 called {} time{}",
              *cx.local.times,
              if *cx.local.times > 1 { "s" } else { "" }
          );
      }
  ```

*Animation, slide S6-3*
- **Each pend drops the flag.** The listing on the left; on the right, the `UART0` window of the bell board, big.
- On the first "pends UART zero", the first `rtic::pend` line lights, and the window's red flag drops behind the glass with a small clack. The bell above it stays still, and a thin chalk line under the window reads *waiting*.
- On "pends UART zero again by hand", the second `rtic::pend` line lights, and a second drop of the flag is sketched as a dotted ghost, marked *later*.
- On "keeps a local counter", a small tally plate beneath the window reads `times: 0`.
- End state: the listing (second part), the dropped flag, the tally plate at 0.

**S6.4: Which line comes when? (pause beat)**
- Before the answer: init pends UART zero, then prints. Idle prints, then pends UART zero again. In what order do the four lines come out?
- *[4 s countdown]*
- Init first: its pend is held while interrupts are off. As soon as init returns, the waiting handler runs: UART zero called one time. Then idle runs and prints idle. Then idle pends again, and the hardware task, at its default priority of one, preempts idle at once: UART zero called two times.
- *On screen:* during the countdown, the question, the first part of the listing and the ring. Then the output strip, line by line:
  ```console
  $ cargo xtask qemu --verbose --example hardware
  init
  UART0 called 1 time
  idle
  UART0 called 2 times
  ```

*Animation, slide S6-4*
- During the countdown: only the question card, the listing's first part and the ring (R4). Nothing moves.
- **The answer is rung out.** On "Init first", the output strip prints `init`.
- On "the waiting handler runs", the dropped flag from S6-3 snaps back up as its bell finally rings, two strikes, and `UART0 called 1 time` prints. The tally plate turns from 0 to 1.
- On "prints idle", `idle` prints.
- On "preempts idle at once", the flag drops and immediately snaps up again with a single strike. `UART0 called 2 times` prints, and the tally plate turns to 2.
- End state: the four lines; the tally plate at 2.

**S6.5: Why, on one line of time**
- Put the run on one line of time. While init runs, interrupts are masked: the pend sets the waiting flag, and nothing else happens. The moment init returns, interrupts come on, and the waiting handler runs before anything else. Idle starts at priority zero. When it pends UART zero, the handler's priority, one, is higher than idle's, so it runs immediately and idle continues afterwards. Masking during init, and preemption by priority: those two rules decide the order.
- *On screen:* a time axis with bands *init (interrupts masked)*, *uart0*, *idle*, *uart0*, *idle*; the `UART0` flag's trace above it: *raised at pend, lowered when the handler runs*; *two rules: masked during init; higher priority preempts*.

*Animation, slide S6-5*
- **The flag's trace on squared paper.** A strip of squared paper unrolls across the frame from left to right, with a time arrow along the bottom.
- On "While init runs", a grey hatched band *init: interrupts masked* draws along the bottom, and above it a red step trace, *UART0 flag*, jumps up at the pend and stays up across the hatching.
- On "The moment init returns", the hatching ends, and the trace drops at once as a slate *uart0* block draws on the bottom row.
- On "Idle starts", a grey *idle* block runs along the bottom. On "When it pends", the trace makes a narrow spike up and straight down, and a slate *uart0* block cuts into the idle row, raised a level to show it's above idle. Idle's block resumes after it.
- On "those two rules", the hatched band and the raised block each get a small label: *masked*, *preempts*.
- End state: the full trace with both rules labelled.

## S7. The smallest application (~0.8 min) *[pp. 65–66: the minimal app]*

**S7.1: Six hundred and four bytes**
- Here's the smallest R-T-I-C application there is: an app with no resources and only init, which exits straight away, plus a panic handler. R-T-I-C itself allocates no memory at run time, so how much RAM you need depends only on your application. And the size tool reports six hundred and four bytes of code, no initialised data, and four bytes of zeroed data: six hundred and eight in all. That's under a kilobyte of flash, interrupt vector table included.
- *On screen:*
  ```rust
  #[app(device = lm3s6965)]
  mod app {
      use super::*;
      #[shared]
      struct Shared {}
      #[local]
      struct Local {}
      #[init]
      fn init(_: init::Context) -> (Shared, Local) {
          debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
          (Shared {}, Local {})
      }
  }
  ```
  ```console
  $ cargo xtask size --example smallest --backend thumbv7
     text   data    bss    dec    hex filename
      604      0      4    608    260 smallest
  ```
  *no dynamic allocation*; *under 1 kB of flash, vector table included*.

*Animation, slide S7-1*
- **The whole board shrink-wrapped like a shop item.** The bell board (R1), small now, with a single window lit, `init`, lifts off the wall and lays itself flat on a shop counter.
- On "allocates no memory at run time", a clear film drops over it and pulls tight: `shrinkwrap` ramps from 0 to 1, with wrinkle density about 0.35 and edge tension 0.6, glossy creases settling over the enamel.
- On "six hundred and four bytes", a price-style label sticks onto the film's corner, reading in turn `text 604`, `data 0`, `bss 4`, and then the total `608 (0x260)`.
- On "under a kilobyte", a ruler marked *1 kB* lies beside the package, which ends well short of the mark.
- End state: the sealed package, its label, the ruler.

## S8. Close (~0.6 min)

**S8.1: The whole system, declared**
- So that's an R-T-I-C application. One module declares it all: a device, the tasks and their priorities, the interrupts they answer, and the data each one owns. Init sets up with interrupts off. Hardware tasks answer interrupts by priority. Idle takes what's left, or sleeps. And mistakes like reaching for another task's data, or binding an interrupt that doesn't exist, are caught before the program ever runs.
- *On screen:* the recap list: *one module*, *`init`: interrupts off*, *hardware tasks: by priority*, *`idle`: what's left, or sleep*, *mistakes caught at build time*.

*Animation, slide S8-1*
- **Callback: the house on one page, closed into its book.** The house elevation (R2) returns, with every room from S2-2 lit, its wires running to the bell board and the porter dozing in the cellar.
- On each item of the recap, its part of the drawing gets a single brass underline: the whole sheet for *one module*, the morning room for *init*, the wired rooms for *hardware tasks*, the cellar chair for *idle*. For *caught at build time*, the crumbled `UART9` flake from S6-2 sits as a small greyed mark in the margin.
- On the final words, the sheet folds once along its middle, closes into a leather-bound book whose cover bookplate reads `#[app]`, and the book settles at the centre of the frame.
- End state: the closed book.

---

## Appendix A: Listings (all verbatim from the source)

Each block is checked against the source text by `check/check.py`, with page furniture and whitespace ignored. Long programs are split where the outline shows them.

| # | Beat | Source | Content |
|---|---|---|---|
| 1 | S1.2 | p. 9 | `$ cargo xtask qemu --example locals` |
| 2 | S1.3 | p. 11 | `Stdout:` and the three output lines |
| 3 | S2.1 | p. 18 | `#[rtic::app(device = lm3s6965)]` |
| 4–5 | S3.1 | p. 15 (`common.rs`) | module head with `Shared` and `Local`; `init` with its two spawns and the starting values |
| 6 | S3.2 | p. 16 (`common.rs`) | task `foo` with the commented-out error |
| 7 | S3.3 | p. 32 (`locals.rs` output) | three output lines |
| 8–9 | S4.2 | p. 45 (`init.rs`) | `peripherals = true` attribute; `init` with `core`, `device`, `'static` local and `cs` |
| 10 | S5.1 | p. 47 (`idle.rs`) | `idle` with its `nop` loop |
| 11–12 | S5.2 | p. 49 (`idle-wfi.rs`) | `cx.core.SCB.set_sleeponexit();`; `rtic::export::wfi()` |
| 13 | S6.1 | p. 18 (`hardware.rs`) | `#[task(binds = UART0, local = [times: u32 = 0])]` |
| 14–15 | S6.3 | pp. 18–19 (`hardware.rs`) | `init` and the start of `idle`; the task `uart0` |
| 16 | S6.4 | p. 19 | the command and the four output lines |
| 17–18 | S7.1 | pp. 65–66 (`smallest.rs`) | the module; the size command and its table |

Left off screen on purpose: each file's `#![no_main]` / `#![no_std]` / `#![deny(…)]` header, the `use panic_semihosting as _;` lines, idle's `loop { … }` tail in `hardware.rs`, and the two Arm documentation URLs in `idle-wfi.rs`'s comments. Each is either boilerplate or a link.

## Appendix B: Spoken forms (ElevenLabs)

The voiceover above is written in these forms; captions map them back to the written form.

| Written | Spoken | Note |
|---|---|---|
| RTIC | R-T-I-C | user rule: always spelled out |
| QEMU | Q-E-M-U | |
| lm3s6965 | L-M-3-S-6-9-6-5 | |
| `cargo xtask qemu` | cargo x-task Q-E-M-U | |
| defmt | de-format | respell "dee-format" if the voice says "def-mt" |
| RTT | R-T-T | |
| flip-link | flip-link | |
| ARMv6-M, ARMv8-M-base | Arm-v6-M, Arm-v8-M baseline | |
| PAC | peripheral access crate | the letters are only shown |
| svd2rust | S-V-D-to-rust | |
| `cortex_m_rt::entry` | the entry attribute from cortex M R-T | |
| UART0, UART1 | UART zero, UART one | UART said "you-art"; respell "you-art" if the voice spells it |
| hprintln | not spoken | the VO says "prints" |
| `local_to_foo` | local to foo | likewise bar and idle |
| `-> !` | an arrow and an exclamation mark; returns never | |
| `'static` | a static lifetime / live for the whole program | |
| cs | C-S | |
| SLEEPONEXIT | sleep-on-exit | |
| wfi | W-F-I, wait for interrupt | |
| nop | no-op | |
| NVIC | Nested Vectored Interrupt Controller | the letters are only shown |
| nRF SoftDevice | Nordic's N-R-F soft-device | |
| 604 / 608 | six hundred and four / six hundred and eight | |

## Appendix C: Fact-check and source issues

### C.1 Checked by `check/check.py` (48 checks, all passing)
1. **The event model reproduces `hardware.rs`'s printed order exactly.**
   - init's pend is held while interrupts are masked.
   - The handler runs as soon as init returns.
   - idle's pend preempts idle at once.
2. **`locals.rs`/`common.rs`:** the model gives the same three lines, each counter at 1, idle last. The bar-before-foo order is the source's printed run, not a promise; the video says so (S3.3). The source itself says, of software tasks, that "Software tasks at the same priority are executed asynchronously to each other, thus NO strict order can be assumed".
3. **Outputs:** `idle.rs`, `idle-wfi.rs`, `init.rs`.
4. **Listings:** all 18 listing blocks in this outline are verbatim in the source.
5. **Size:** 604 + 0 + 4 = 608 = 0x260 < 1024.
6. **Priority statements:**
   - "default value of 0";
   - priority-zero software tasks exist;
   - idle can't coexist with them.

### C.2 Slips and gaps in the source (none of them shown)
1. **Default priority is stated only half right.**
   - The source says: "If the priority of a task is not specified, it is set to the default value of 0."
   - The framework's macro source (`rtic-macros/src/syntax/parse.rs`, read 2026-12-15) gives:
     - software tasks `priority.unwrap_or(0)`;
     - hardware tasks `priority.unwrap_or(1)`, with an explicit error, "hardware tasks are not allowed to be at priority 0".
   - The video states both defaults (S2.4) and relies on the hardware default of 1 in S6.4.
   - Elsewhere, outside this video, two example comments say "when omitted priority is assumed to be `1`" about a *software* task, which is wrong for v2.
2. **"N is a positive number"** in the same paragraph, although 0 is allowed (for software tasks) and is the default. The video says "a number".
3. **"All tasks except pre-init, `#[init]` and `#[idle]` run as interrupt handlers."** Priority-zero software tasks don't: they run "in the main thread", as the source says later (p. 26). S6.1 keeps the sentence, but S5.4 says priority-zero tasks are run by an executor at zero, not by an interrupt.
4. **"Device specific peripherals are available through the core and device fields"**: `core` holds the Cortex-M core peripherals, not device-specific ones, as the example's own comments say. The video follows the comments.
5. **The token's type is named two ways.** The prose says `critical_section::CriticalSection`; the example types it as `rtic::export::CriticalSection`. The video shows the example and says only "a critical-section token".
6. **Typos and run-on wording:**
   - "schedulied by an set of asynchronous executors" (p. 13);
   - "ouf the output" (p. 11);
   - "infers no additional overhead" (meaning *incurs*, pp. 7, 14).
7. **The idle restriction appears twice, word for word** (pp. 28 and 50); it is said once here (S5.4).

### C.3 Added for the video (not in the source)
- **Two plain definitions:**
  - a peripheral access crate has "a type for every register on that chip";
  - S-V-D files are "the chip maker's description file".
- **"Nested Vectored Interrupt Controller"** spelled out (the source uses NVIC; the full name is on p. 100).
- **"Burning power for nothing"** as the reason for wfi: the source says "allow MCU to sleep between interrupts".
- **The one-line definition of the Stack Resource Policy** in S2.3. Its theory is not taught here.

## Appendix D: Coverage and cuts

| Source | Where | Notes |
|---|---|---|
| p. 8, starting a new project | S1.1 | the template, RTT/defmt, flip-link, the ARMv6-M/ARMv8-M-base caution; RISC-V backends left for a later video |
| pp. 9–12, running an example | S1.2–S1.3 | `--platform` and `--help` cut (one line, no picture) |
| pp. 13–14, app attribute, structure, priority | S2.1–S2.4 | |
| pp. 14–16, application example (`common.rs`) | S3.1–S3.3 | the output is shown from `locals.rs`, the identical program, which is the one run in print |
| pp. 17–19, hardware tasks | S6.1–S6.5 | |
| pp. 44–45, init | S4.1–S4.2 | the pre-init footnote kept as "an optional pre-init hook" |
| pp. 46–50, idle | S5.1–S5.4 | |
| pp. 65–66, the minimal app | S7.1 | |

Cut: the long verbose log's contents (folded away in S1.3), and the `--platform` flag. Software tasks, `spawn`, dispatchers in depth, shared resources and locks are left to later videos. They're named here only as far as `common.rs` needs.

## Appendix E: Device ledger

| Beat | Device | Heavy effect |
|---|---|---|
| S0-1 | the house drawn on one sheet; dawn over it | `lightLeak` |
| S0-2 | door plates polished bright down a corridor | — |
| S1-1 | a pattern-book plate traced onto fresh paper | — |
| S1-2 | a wireframe board built from light inside the terminal | — |
| S1-3 | the verbose log folding like an accordion | — |
| S2-1 | the gatepost plate; the side door bricked up | — |
| S2-2 | the house elevation furnished: floors as priorities, wires to the board | — |
| S2-3 | guarantees engraved into the board's header rail; two equal columns | — |
| S2-4 | the tray set down on the hall table; priority pins | — |
| S3-1 | three locked drawers, each filled with a zero | — |
| S3-2 | a key that won't turn | — |
| S3-3 | the night book written up in ink; two entries swapping | — |
| S4-1 | bells muffled while the board drains of colour | `grayscale` |
| S4-2 | the housekeeper's chatelaine handed over | — |
| S5-1 | the porter's chair through days and nights | — |
| S5-2 | the hall dims as the porter dozes | `exposure` |
| S5-3 | the view through the spyhole breaks up | `noiseDisplacement` |
| S5-4 | one chair, a second sitter who never gets it | — |
| S6-1 | a bell wire run through the walls | — |
| S6-2 | an enamel plate that crumbles | `roughenEdges` |
| S6-3 | each pend drops the flag | — |
| S6-4 | (pause) the answer rung out | — |
| S6-5 | the flag's trace on squared paper | — |
| S7-1 | the board shrink-wrapped like a shop item | `shrinkwrap` |
| S8-1 | callback: the house on one page, closed into its book | — |

**Ledger row for REMOTION_GUIDE.md §11** (to add when the outline is accepted; not added yet):
`| One Module, Whole System (RTIC 2: app attribute, init, idle, hardware tasks) *(outline)* | `exposure`, `grayscale`, `lightLeak`, `noiseDisplacement`, `roughenEdges`, `shrinkwrap` |`
