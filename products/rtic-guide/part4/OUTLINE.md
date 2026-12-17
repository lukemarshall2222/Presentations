# Lock to the Ceiling *(working title)*
### Resources in R-T-I-C: locals that belong to one task, shared data behind a lock that raises its holder to the ceiling, multi-locks, read-only access, lock-free fields, destructuring, and what a static lifetime makes possible

*An outline for a presentation of part of the RTIC v2.x user documentation, read from `material/RTIC-docs.pdf` (a 102-page browser print of rtic.rs/2/book), pages 30–43 ("Resource usage": `#[local]` resources, task-local initialized resources, `#[shared]` resources and `lock`, multi-lock, only shared access, lock-free access), 67–70 ("Resource de-structure-ing") and 75–77 ("'static super-powers"). Text extracted with pymupdf; every listing was compared line by line with the extracted text. Bracketed headings name the source's pages, for the builder only. Every output, count, order and ceiling on screen either is printed in the source or comes from `check/check.py` (a model of RTIC's priority and ceiling rules; 82 checks, all passing).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final. Video 4 of a planned six on this source; it stands alone.
- **It is standalone.** It never says "the book", "the guide", "the documentation", "this chapter", "section", "page" or "figure", and never refers to another video. S0-2 re-teaches the facts it relies on (the app module, priorities, init, idle, the default priorities), and S3-2 teaches the ceiling from scratch before the API uses it.
- **R-T-I-C is spelled out** whenever it's spoken ("R-T-I-C", user rule). On screen it is written RTIC. The narration below is already in spoken form (Appendix B).
- **Every value is checked.** The seven printed outputs are the source's own, and `check/check.py` reproduces each one from a scheduler model with static priorities, ceilings and locks that raise the holder to the ceiling. The same file checks the compile-time rules the video states (each example accepted, each refused declaration in S6-1 refused), the ceilings, the cold open's lost update (*illustration*) and every listing against the source text.
- **One correction the video makes quietly.** `lock.rs` and `mutlilock.rs` carry the comment `// when omitted priority is assumed to be `1``. RTIC's macro source (`rtic-macros/src/syntax/parse.rs`) gives **0 for software tasks, 1 for hardware tasks**, so `foo` in `lock.rs` runs at 0. The model shows the printed trace is the same either way (Appendix A.1). The video says "foo has no priority given, so it runs at zero, whatever its comment says" (S3-3), and a day-dot sticker marks the comment on screen.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S3.4, S4.2, S5.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. During each countdown only the question, its listing and the ring show; nothing moves or hints.
  - **The world is a restaurant kitchen's line during service, seen from the front** (an elevation, as if from the dining-room side of the pass shelf), used only where it shows the mechanism. The cooks are tasks, and **the height of a cook's toque is their priority at that instant**: a cook may step in only if their toque stands taller than every toque on the line. Taking a lock raises the holder's toque, at once, to the height of the resource's ceiling. Code and console output stay plain. The kitchen is *illustration* throughout and is tagged so at its first appearance (S0-1).
  - **Recurring elements** (not counted as devices):
    - **R1, the line:** a front elevation of a kitchen line: four stations side by side behind a stainless pass shelf, each with a station number low on its front panel, and a dish pit at the far left where the dishwasher, idle, works. Cooks are flat silhouettes from the shoulders up, coloured as R4.
    - **R2, toques:** each cook's white toque; its height is drawn to a faint scale on the back wall, `0` to `3`. A raised toque grows upward in one smooth move and shows its new height in a small numeral on the band.
    - **R3, the console strip:** a dark mono strip along the bottom where program output prints line by line, each line in the colour of the task that printed it.
    - **R4, task cards:** small rounded cards with the task's name and priority: **mint** for software tasks, **signal orange** for hardware tasks, **steel blue** for init, **grey** for idle. On the line they are the cooks' name badges.
    - **R5, the countdown ring** (pause beats only).
  - **Heavy effects, each used once and for one meaning** (Appendix E):
    - `flannel`: the lining of a knife roll that only its owner opens: a local resource (S2-1);
    - `shadowsHighlights`: the lock's span in the trace, everything below the ceiling sinking into shadow while the one task above it stays lit (S3-5);
    - `radialWipe`: the raised toque wiped back down in one sweep at the closure's closing brace (S3-6);
    - `magnify`: a loupe over the single `&` that turns exclusive access into shared access (S4-1);
    - `tint`: two cooks at one level washed in the same colour, sharing a board with no lock (S4-3);
    - `vibrance`: things with a static lifetime keeping their colour while everything else from prep fades (S5-2).

    All six are on the brief's list; none of the other four (`contrast`, `contourLines`, `dropShadow`, `hue`) is used. The set differs from every earlier outline's set.
  - **Choices checked against every earlier outline** (grepped across every `OUTLINE.md` under `products/`, excluding this file):
    - **The kitchen world itself:** a *home* kitchen is taken (*Everything Evaluates* Part 1: a pan reducing sauce, a measuring jug, scales, mise en place, a utensil drawer, pantry jars, an egg tray, a kitchen timer, a pasta roller, recipe cards, ramekins, garnish), and *Why3* Part 13 has a stock pot, a ladle, a stove and a knife block. A *professional line* is not, and its devices are distinct: toques, the 86 board, hotel pans, station sheets, a knife roll, portion cups, an apron pocket and a wall hook, a bain-marie, a salamander, butcher paper, a side towel, nesting bowls, a sheet pan, a specials card, a heat lamp, a cutting board, a fillet, a walk-in, a squeeze-bottle caddy, deli containers, a piping bag, a speed rack, sent-back plates, a mandoline: each 0 hits. Nothing from the home kitchen or Why3's stove is used. The two outlines written alongside this one (videos 5 and 6) list "a kitchen brigade" among the worlds they avoid.
    - Replaced on first choice: a **clicker** counter (*Nothing but Functions*), now portion cups; a **dumbwaiter** (*Why3* Parts 7 and 16, *A Place for Everything*), now a speed rack; a **grease pencil** (*Who Owns This* Part 3) and **masking tape** (four outlines), now a day-dot sticker; a **rank tag** (*Fewer Dimensions* Part 4), now toque heights; a **ramekin** (*Everything Evaluates* Part 1), now a sheet pan of three bowls' contents; an **order spike** (*Why3* Part 17), now numbers piped on plates; a **magnetic knife strip** (too close to *Why3* Part 13's knife block), now a mandoline's blade dial; **chalk** for the 86 board (24 outlines), now hand-lettered numbers on a white board; a **card stand** (7 outlines), now a specials card propped against the heat lamp's post; a **sleeve** (14 outlines), dropped; **"the pass"** as a name (several outlines use the phrase), now "the pass shelf".
    - Against this source's other videos: no instrument bench or thermometer (video 1), no bell board, drop flags or porter (video 2: the dish pit's worker is "the dishwasher", never a porter), no yard, bays, lanes, cones, vans or chits (video 3), and nothing from an observatory, signal station or travel (videos 5 and 6).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 15 min: 7 sections, 26 beats, about 12,000 characters of narration at about 13.5 characters a second, plus three 4 s pauses and 0.6 s gaps (the checker's estimate is 15:20). |
| **Assumed audience** | Someone who writes Rust (structs, closures, references and `&mut`, traits like `Send`, `async`/`.await` in outline) and knows what an interrupt is, but hasn't used RTIC. No real-time scheduling theory assumed: the ceiling is taught here. |
| **Thesis** | R-T-I-C knows, at compile time, every task's priority and every resource each task touches. So it can hand out data in the cheapest safe way: a local goes straight to its one owner; shared data goes through `lock`, which raises the holder only as high as the resource's highest user, so tasks that don't use it are never held up; read-only and same-priority data skip the lock altogether; and anything with a static lifetime can be split and given away. Every misuse is a compile error. |
| **One-line answer** | One owner: local. Read only: an ampersand. One level: lock free. Everything else: lock to the ceiling. |

**Terminology.** Each term is said once, where it first appears, with a short definition on screen:
- **Resource** ("data a task keeps between runs"), **local resource**, **shared resource**.
- **Critical section** ("code that nothing touching the same data can interrupt").
- **Ceiling** ("the highest priority of any task that uses the resource"), **dynamic priority** (said as "its own priority is raised").
- **Immediate Ceiling Priority Protocol**, **stack resource policy** (named once each, S3-2).
- **`Send`** ("safe to move to another context"), **`Sync`** (named once, S2-3).
- **Shared reference / exclusive (mutable) reference**, the **aliasing rule** (S4-4).
- **Lock free**, **destructure**, **static lifetime** ("lasts as long as the program"), **producer / consumer**.

### Notation on screen
- Code in a mono face on a dark slate card, Rust syntax colours, at most about 14 lines visible; longer listings scroll with the narration. The crate prelude lines (`#![no_main]` … `use panic_semihosting as _;`) fold into a one-line chip `⋯ prelude` that never opens (the lines are in Appendix C). A `⋮` line marks lines left out between two shown runs.
- Output in the console strip (R3), exactly as printed. Leading spaces in `lock-free.rs`'s output are kept.
- Priorities as small numerals on the task cards, `p0`–`p3`; ceilings as a numeral on the resource's tag, `⌈2⌉`.
- Source tags: none needed; the listings carry their own file names (`//! examples/lock.rs`).
- Never more than about four lines of text besides a diagram or a listing.

### Palette
- Background: dark slate `#14181f`; stainless `#9aa4ae` with highlight `#d7dde3`; tile wall `#232a35`; ink `#e8edf2`; toques `#f4f1ea`.
- Task cards: software **mint** `#5fd1b5`, hardware **signal orange** `#ff8a3d`, init **steel blue** `#7aa2d6`, idle **grey** `#9aa3ae`.
- Resource tags: shared **amber** `#e5a83b`, local **lilac** `#b39ddb`.
- Errors: red `#ff5a5a`; the day-dot sticker `#ffd23f`.

### Pause beats (4 s countdown ring each)
1. **S3.4:** *`lock.rs`: what are the five lines, in order, with their values?* `A`, `B - shared = 1`, `C`, `D - shared = 2`, `E`.
2. **S4.2:** *`only-shared-access.rs`: init spawns foo (priority 0), then bar (priority 2). Which line prints first?* Bar's: `bar(key = 0xdeadbeef)`, then `foo(key = 0xdeadbeef)`.
3. **S5.3:** *`static-resources-in-init.rs`: what does idle print?* `received message: 1`, `2`, `3`.

---

## S0. Cold open (~1.4 min) *[p. 30]*

**S0.1: The missing portion**
- *On screen:* the title *Lock to the Ceiling*; a white board on the wall: *special: 5 left*; two cooks; under it, after the narration: *2 plated, board says 4* (*illustration*).

*Voiceover:*
> Two cooks share one board on the wall that says how many portions of the special are left. Five. The first cook reads five, and is pulled away mid-thought by something more urgent. The second cook reads five, plates one, and writes four. The first comes back, plates one, and also writes four. Two plates went out, and the board still says four. A portion has gone missing, and neither cook did anything wrong on their own. In R-T-I-C, that board is a shared resource, the cooks are tasks at different priorities, and this is how the framework makes sure the board ends up saying three.

*Animation, slide S0-1*
- **The 86 board.** A small white board hangs on the tile wall above two stations, tagged *illustration*; the kitchen's word for it, *86 board*, is lettered on its frame. The number on it is hand-lettered in a thick black brush stroke, `5`.
- On "The first cook reads five", a short mint cook glances up; a thought bubble over their toque catches a copy of the `5`. On "pulled away", the cook slides out of frame to the left, the bubble still holding its `5`.
- On "The second cook reads five", a taller cook glances up; their own bubble catches a `5`. On "plates one", a plate slides out across the pass shelf; on "writes four", a hand wipes the board's `5` away with one stroke and letters `4`.
- On "The first comes back", the first cook slides back; on "also writes four", the hand wipes the `4` and letters a `4` again, the same stroke drawn twice. Two plates now sit at the far end of the shelf, a small tally `2` above them, and the line *2 plated, board says 4* sets under the board in red.
- On "ends up saying three", the title sets over the top of the frame.
- End state: title, the board reading `4`, two plates, the red line.

**S0.2: The line, before service**
- *On screen:* *one module declares every task* · *higher priority number interrupts lower* · *init runs first, interrupts off; idle runs last, at 0* · *no priority given: software task 0, hardware task 1*.

*Voiceover:*
> First, the facts this rests on. An R-T-I-C app is one Rust module that declares every task in it. Each task has a priority, and the higher number interrupts the lower one. Init runs first, with interrupts switched off, and sets everything up. Idle, if there is one, runs last, at priority zero, and never returns. And when a task doesn't state its priority, a software task gets zero and a hardware task gets one. Hold on to that last one: an example later depends on it.

*Animation, slide S0-2*
- **The line drawn, burners off.** On "one Rust module", R1 draws in: the pass shelf as one long stainless line, then the four stations behind it, their numbers `0`–`3` lit low on the front panels, then the dish pit at the left.
- On "the higher number interrupts", two mint cooks step in at stations 1 and 2; the faint height scale `0`–`3` draws up the back wall and their toques (R2) grow to heights 1 and 2. The taller cook leans in front of the shorter one, then steps back.
- On "Init runs first", every station's **burner knobs** turn to *off* together, a row of small dials clicking round, and a steel-blue *init* cook works alone at a prep table at the right edge. On "sets everything up", the knobs turn back to *on* and the init cook leaves.
- On "Idle", a grey dishwasher settles in at the dish pit, a toque of height 0 (a flat band), a slow `↻` on the badge.
- On "a software task gets zero", a mint cook with no badge number gets `p0` and a flat band; on "a hardware task gets one", an orange cook gets `p1` and a toque of height 1.
- End state: the line, idle at the dish pit, the four facts to the right.

## S1. Two structs and a list (~1.3 min) *[p. 30]*

**S1.1: Local and shared**
- *On screen:*

```rust
//! examples/locals.rs
⋮
    #[shared]
    struct Shared {}
    #[local]
    struct Local {
        local_to_foo: i64,
        local_to_bar: i64,
        local_to_idle: i64,
    }
⋮
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
```

*Voiceover:*
> Data that a task keeps from one run to the next is called a resource. You declare resources as the fields of two structs inside the app module: one marked local, and one marked shared. Init builds the starting value of every field, and returns both structs when it's done. There are no global variables here and no unsafe code. The framework owns the data, and hands it out.

*Animation, slide S1-1*
- **Two hotel pans slid into the line.** At the init cook's prep table, two deep steel hotel pans: one with a lilac tag *Local*, one with an amber tag *Shared*. The listing sits above.
- On "one marked local", the lilac pan's tag lights and three portion-sized compartments appear inside it, labelled with the three field names; on "one marked shared", the amber pan lights, empty.
- On "Init builds the starting value", the init cook fills each compartment (a `0` drops into each); on "returns both structs", the `(Shared, Local)` in the listing lights and both pans slide along the back of the line on their rails and lock into the steam table behind the stations.
- On "The framework owns the data", a stainless lid closes over both pans with the word *app* engraved on it.
- End state: two lidded pans in the steam table, the listing.

**S1.2: Ask by name**
- *On screen:*

```rust
//! examples/locals.rs
⋮
    // `local_to_foo` can only be accessed from this context
    #[task(local = [local_to_foo], priority = 1)]
    async fn foo(cx: foo::Context) {
        let local_to_foo = cx.local.local_to_foo;
        *local_to_foo += 1;
        // error: no `local_to_bar` field in `foo::LocalResources`
        // cx.local.local_to_bar += 1;
```

*Voiceover:*
> A task asks for resources by name, in its attribute: local, equals, a list, and shared, equals, a list. Whatever it lists arrives in its context, under c-x dot local or c-x dot shared. Whatever it doesn't list just isn't there: reaching for it is a compile error that says there's no such field. Which list a resource is in decides how a task gets at it. Locals are handed over directly. Shared resources usually go through a lock.

*Animation, slide S1-2*
- **Station sheets.** At station 1, a laminated station sheet clipped to the shelf above the board, two columns headed *local* and *shared*; under *local*, one line: `local_to_foo`. The listing sits beside.
- On "Whatever it lists arrives", the `local_to_foo` compartment rises out of the steam-table pan and slides along to station 1, and the line `cx.local.local_to_foo` lights.
- On "just isn't there", the cook's hand reaches toward the `local_to_bar` compartment two stations along and meets a clear **sneeze guard** that wasn't visible until touched: it flashes red at the point of contact, and the commented error line lights red.
- On "Locals are handed over directly", the *local* column ticks; on "usually go through a lock", the *shared* column's empty heading gets a small padlock glyph.
- End state: the station sheet, the compartment at station 1, the listing.

## S2. Local resources (~2.4 min) *[pp. 30–34]*

**S2.1: One owner**
- *On screen:* *a local belongs to one task: no lock* · *in two tasks: compile error* · *its type must be `Send`: it travels from init*.

*Voiceover:*
> A local resource belongs to exactly one task. That task uses it directly, with no lock and no critical section, because nobody else can reach it. It's the natural home for a driver, or a large buffer, that init builds and then gives away. Assign the same local to a second task, and the app doesn't build. And since init runs in one context and the owner runs in another, the value crosses between them on the way. So its type must be Send: safe to move to another context.

*Animation, slide S2-1*
- **A knife roll that opens for one cook.** A canvas knife roll on the shelf, tied with a cord, the owner's name `foo` stitched on its flap.
- On "uses it directly", the cord falls loose and the roll unrolls by itself at foo's touch, and its lining shows under `flannel` (a soft check weave, amount 0 → 0.8): the inside of something that is only ever opened by one person. The cook takes a knife and starts work; no padlock appears anywhere.
- On "a driver, or a large buffer", the slots in the roll are labelled *driver* and *buffer* for a moment.
- On "a second task", a second cook's hand reaches for the roll; the roll stays rolled, the cord pulls tight, and a red *compile error* label sets across the flap. The `flannel` texture goes flat as the roll closes.
- On "crosses between them", the closed roll is shown being carried from init's prep table across the line to station 1, a small `Send` tag on its cord.
- End state: the rolled knife roll at station 1, the three lines on screen.

**S2.2: Three counters, three owners**
- *On screen:* the `locals.rs` listing, scrolling; then

```console
$ cargo xtask qemu --verbose --example locals
bar: local_to_bar = 1
foo: local_to_foo = 1
idle: local_to_idle = 1
```

```rust
//! examples/locals.rs
⋮
    // `#[init]` cannot access locals from the `#[local]` struct as they are initialized here.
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
    // `local_to_idle` can only be accessed from this context
    #[idle(local = [local_to_idle])]
    fn idle(cx: idle::Context) -> ! {
        let local_to_idle = cx.local.local_to_idle;
        *local_to_idle += 1;
        hprintln!("idle: local_to_idle = {}", local_to_idle);
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
        // error: no `local_to_foo` field in `idle::LocalResources`
        // _cx.local.local_to_foo += 1;
        // error: no `local_to_bar` field in `idle::LocalResources`
        // _cx.local.local_to_bar += 1;
        loop {
            cortex_m::asm::nop();
        }
    }
    // `local_to_foo` can only be accessed from this context
    #[task(local = [local_to_foo], priority = 1)]
    async fn foo(cx: foo::Context) {
        let local_to_foo = cx.local.local_to_foo;
        *local_to_foo += 1;
        // error: no `local_to_bar` field in `foo::LocalResources`
        // cx.local.local_to_bar += 1;
        hprintln!("foo: local_to_foo = {}", local_to_foo);
    }
    // `local_to_bar` can only be accessed from this context
    #[task(local = [local_to_bar], priority = 1)]
    async fn bar(cx: bar::Context) {
        let local_to_bar = cx.local.local_to_bar;
        *local_to_bar += 1;
        // error: no `local_to_foo` field in `bar::LocalResources`
        // cx.local.local_to_foo += 1;
        hprintln!("bar: local_to_bar = {}", local_to_bar);
    }
}
```

*Voiceover:*
> Here, three tasks each own one counter: foo, bar and idle. Init starts all three at zero and spawns foo, then bar. Each task adds one to its own counter and prints it, and the commented-out lines show the errors you'd get for reaching into a neighbour's. The output is bar, then foo, then idle, each with a count of one. Foo and bar sit at the same priority, and the order between those two is not something the framework promises; this run happens to start the later spawn first. Idle comes last, as it always does. And init can't use these locals itself, because it's the one creating them.

*Animation, slide S2-2*
- **Portion cups.** Three small lidded portion cups stand in a row on the shelf, each with a lilac lid printed with its owner's name: `foo`, `bar`, `idle`, each showing `0` through the clear plastic.
- On "spawns foo, then bar", two mint cooks with toques at height 1 queue at station 1, foo first.
- On "The output is bar", bar steps forward first, flips the lid of the `bar` cup, the number inside ticks `0 → 1`, the lid snaps shut, and the console's first line prints in mint. Then foo, the same with its own cup; then the dishwasher (grey), with the `idle` cup.
- On "not something the framework promises", the two mint cooks' order flickers once, foo-first and bar-first overlaid at half opacity, then settles on bar-first with a small tag *observed, not promised*.
- On "the one creating them", the init cook's hand passes over all three cups without touching them, a faint arc from the prep table.
- End state: three cups each showing `1`, the console's three lines.

**S2.3: Declared where it's used**
- *On screen:*

```rust
//! examples/declared_locals.rs
⋮
    #[init(local = [a: u32 = 0])]
    fn init(cx: init::Context) -> (Shared, Local) {
        // Locals in `#[init]` have 'static lifetime
        let _a: &'static mut u32 = cx.local.a;
⋮
    #[idle(local = [a: u32 = 0])]
    fn idle(cx: idle::Context) -> ! {
        // Locals in `#[idle]` have 'static lifetime
        let _a: &'static mut u32 = cx.local.a;
        loop {}
    }
    #[task(binds = UART0, local = [a: u32 = 0])]
    fn foo(cx: foo::Context) {
        // Locals in `#[task]`s have a local lifetime
        let _a: &mut u32 = cx.local.a;
        // error: explicit lifetime required in the type of `cx`
        // let _a: &'static mut u32 = cx.local.a;
    }
```

  and a tag: *builds; prints nothing*.

*Voiceover:*
> There's a shorter way to give a task a private variable. Declare it right in the attribute, with a name, a type and a starting value: a, a u thirty-two, equals zero. It's never sent between contexts, so its type needs to be neither Send nor Sync. How long it lives depends on where it's declared. In init and in idle, which each run exactly once, it has a static lifetime: it lasts as long as the program. In an ordinary task, which can run again and again, it's a borrow for one run only, and asking for more is an error. This example only has to build. It prints nothing.

*Animation, slide S2-3*
- **An apron pocket and a wall hook.** Three cooks: init, idle (grey) and an orange hardware cook `foo`. Each declares its own `a` by tucking a small card marked `a: u32 = 0` somewhere.
- On "a static lifetime", init and the dishwasher each hang their card on a **wall hook** on the tile wall: hooks screwed into the wall, which stay there as long as the building does; a thin line from each hook to `&'static mut u32` in the listing.
- On "a borrow for one run only", the orange cook slips their card into an **apron pocket**; on "again and again", the cook steps in and out of frame three times, and each time the card leaves with the apron; a line from the pocket to `&mut u32`.
- On "asking for more is an error", the orange cook tries to hang the card on a hook; the hook isn't there (the wall stays bare at that spot), and the commented error line lights red.
- On "prints nothing", the console strip stays empty with a small grey tag *builds; prints nothing*.
- End state: two cards on hooks, one in a pocket, the listing.

## S3. Shared resources and the lock (~4.6 min) *[pp. 35–39]*

**S3.1: One method**
- *On screen:* *each shared resource comes with the `Mutex` trait: one method, `lock`* · *the closure gets `&mut` to the data* · *the closure is the critical section*.

*Voiceover:*
> Shared resources are different. Several tasks can reach them, at different priorities, and that's exactly where the missing portion came from. So in the context, each shared resource comes with a trait called Mutex. It has one method, lock. You pass lock a closure. The closure receives a mutable reference to the data, and the code inside it runs as a critical section: nothing else that touches that data can interrupt it. Outside the closure, the data can't be reached at all.

*Animation, slide S3-1*
- **A bain-marie with one handle.** In the steam table, the amber *Shared* pan is now a lidded bain-marie: a deep steel insert with one long handle and a lid with no knob, tag `Mutex`. Under it, the trait as a one-line plaque: `lock`.
- On "You pass lock a closure", a pair of braces `|shared| { … }` forms in the air above the station like a frame, and a cook's hand takes the handle.
- On "a mutable reference", the lid lifts inside the braces' frame, and the cook's ladle dips in; a small `&mut` tag hangs from the handle while the lid is up.
- On "nothing else that touches that data can interrupt it", a second cook steps up beside the first and stops at the edge of the braces' frame, as if at glass.
- On "Outside the closure", the braces close, the lid drops, and the handle swings back: no `&mut` tag anywhere.
- End state: the closed bain-marie, the plaque, the three lines.

**S3.2: The ceiling**
- *On screen:* *ceiling = the highest priority of any task that uses the resource* · *lock: raise your own priority to the ceiling, until the closure ends* · *Immediate Ceiling Priority Protocol (ICPP), part of the stack resource policy (SRP)*.

*Voiceover:*
> How lock keeps the others out is the clever part. Every shared resource has a ceiling: the highest priority among the tasks that use it. When a task takes the lock, its own priority is raised, right then, to that ceiling, and it drops back when the closure ends. Every task that might touch the resource is now no higher than the one holding it, so none of them can start. Tasks above the ceiling don't use the resource, so they still interrupt freely. This is called the Immediate Ceiling Priority Protocol, and it fits the stack resource policy that R-T-I-C schedules with.

*Animation, slide S3-2*
- **A salamander mounted at the tallest user's toque.** Over the bain-marie, a salamander (the wall-mounted overhead grill of a professional kitchen) hangs on its bracket. Three cooks stand at the line: one at height 0 and one at height 2 both use the bain-marie (amber thread from each to it); one at height 3 doesn't.
- On "the highest priority among the tasks that use it", the salamander slides down its bracket and stops exactly at the top of the height-2 toque; a numeral on its front plate sets `⌈2⌉`.
- On "its own priority is raised", the height-0 cook takes the handle and their toque grows straight up in one smooth move until it touches the salamander's underside: `2`.
- On "none of them can start", the height-2 cook steps forward and stops: their toque is no taller than the raised one.
- On "still interrupt freely", the height-3 cook, whose toque clears the salamander, steps straight in front, works for a beat, and steps back.
- On "drops back when the closure ends", the raised toque shrinks to its own height, and the height-2 cook steps in.
- On "Immediate Ceiling Priority Protocol", the initials *ICPP* and *SRP* set on the line's lower edge.
- End state: the salamander at `⌈2⌉`, three cooks at their own heights, the three lines.

**S3.3: The lock example**
- *On screen:*

```rust
//! examples/lock.rs
⋮
#[rtic::app(device = lm3s6965, dispatchers = [GPIOA, GPIOB, GPIOC])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {
        shared: u32,
    }
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        foo::spawn().unwrap();
        (Shared { shared: 0 }, Local {})
    }
    // when omitted priority is assumed to be `1`
    #[task(shared = [shared])]
    async fn foo(mut c: foo::Context) {
        hprintln!("A");
        // the lower priority task requires a critical section to access the data
        c.shared.shared.lock(|shared| {
            // data can only be modified within this critical section (closure)
            *shared += 1;
            // bar will *not* run right now due to the critical section
            bar::spawn().unwrap();
            hprintln!("B - shared = {}", *shared);
            // baz does not contend for `shared` so it's allowed to run now
            baz::spawn().unwrap();
        });
        // critical section is over: bar can now start
        hprintln!("E");
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
    #[task(priority = 2, shared = [shared])]
    async fn bar(mut c: bar::Context) {
        // the higher priority task does still need a critical section
        let shared = c.shared.shared.lock(|shared| {
            *shared += 1;
            *shared
        });
        hprintln!("D - shared = {}", shared);
    }
    #[task(priority = 3)]
    async fn baz(_: baz::Context) {
        hprintln!("C");
    }
}
```

  with a day-dot sticker on the `// when omitted priority is assumed to be `1`` line: *software task: 0*.

*Voiceover:*
> Here's the classic example. Three software tasks. Foo has no priority given, so it runs at zero, whatever its comment says. Bar is at two, and baz at three. Foo and bar both list shared, so its ceiling is two. Baz doesn't use it at all. Init spawns foo. Foo prints A, takes the lock, and adds one. Inside the closure it spawns bar, prints B with the value, and spawns baz. After the closure, it prints E, and ends the program. Bar takes the lock too, adds one, and prints D with what it got. Baz just prints C.

*Animation, slide S3-3*
- **A day-dot sticker on the comment.** The listing scrolls with the narration; three task cards stand by it: `foo p0`, `bar p2`, `baz p3`, and the shared tag `shared ⌈2⌉` with amber threads to foo and bar only.
- On "whatever its comment says", a round yellow **day-dot sticker** (the kind a kitchen dates its containers with) is pressed onto the margin beside the comment line, printed *software task: 0*, and the `p0` on foo's card pulses once.
- On "its ceiling is two", the two amber threads tighten and the tag's `⌈2⌉` lights; on "Baz doesn't use it", baz's card shows no thread at all.
- As the narration walks foo's body, each named call lights in turn: `hprintln!("A")`, `.lock(`, `*shared += 1`, `bar::spawn()`, `"B - shared = {}"`, `baz::spawn()`, `"E"`, `debug::exit`; then bar's lock and `"D - shared = {}"`; then baz's `"C"`. Nothing prints yet: the console stays empty.
- End state: the listing with the sticker, three cards, the tag, an empty console.

**S3.4: Five lines (pause beat)**
- *On screen:* *What are the five lines, in order, with their values?* beside the `lock.rs` listing and the three cards (`foo p0`, `bar p2`, `baz p3`, `shared ⌈2⌉`).

*Voiceover:*
> So, what does it print? Five lines, in order, with the two values.
> [4 s countdown]
> A. Then B, shared equals one. Then C. Then D, shared equals two. And then E.

*Animation, slide S3-4*
- During the countdown: the question, the listing, the cards and the ring. Nothing moves.
- On "A", the console prints its first line in mint; each further line prints on its word, `B - shared = 1` (mint), `C` (mint, baz's shade), `D - shared = 2` (bar's shade), `E` (foo's shade).

```console
$ cargo xtask qemu --verbose --example lock
A
B - shared = 1
C
D - shared = 2
E
```

- End state: the five lines.

**S3.5: The trace**
- *On screen:* a priority-over-time strip: rows `0` to `3`, foo's line raised to `2` across the lock; the five printed lines placed where they print.

*Voiceover:*
> Here's why. Foo prints A at priority zero. Taking the lock lifts it to two. Now bar is spawned at two: that's not above the raised priority, so it waits. B prints the count, one. Baz is spawned at three, above the ceiling, so it starts at once and prints C, inside foo's critical section. Then the closure ends, foo drops back to zero, and bar, which was waiting, starts straight away. It takes the lock, adds one, and prints D, two. Only then does foo carry on and print E. Bar never saw a half-done update, and baz was never held up.

*Animation, slide S3-5*
- **Butcher paper unrolled under the line.** A long sheet of brown butcher paper unrolls from left to right along the bottom of the frame with the narration, and a marker draws on it the toque height of whoever is working, a step line on rows `0`–`3` (the checker's trace): foo at `0` for `A`; a step up to `2` on "lifts it to two"; a dashed stub for bar at `2` that waits off the line on "it waits"; `B - shared = 1` written at the step.
- On "Baz is spawned at three", a spike up to `3`, `C` written at its top, back down to `2`.
- **The lock's span under `shadowsHighlights`:** from "Taking the lock" to "the closure ends", the paper below the ceiling line (rows `0`–`2`) is pulled into shadow (shadows −0.6) while the spike above it is lifted (highlights +0.5): the band where nothing below the ceiling can start, and the one task above it that still can. At "the closure ends" the effect releases over 0.4 s.
- On "bar, which was waiting, starts straight away", the dashed stub becomes a solid block at `2` with its own small step, `D - shared = 2` written; then the line drops to `0` and `E` is written last.
- End state: the full strip with the five labels, the shadow gone.

**S3.6: Even the highest user locks**
- *On screen:* *every task that lists a shared resource uses `lock`, even the highest* · *the critical section is exactly the closure* · *shared types must be `Send`*.

*Voiceover:*
> Notice that bar, the higher of the two, still calls lock. It has to: the only way to shared is through that method, for every task that lists it. For the task at the ceiling, the lock costs next to nothing, since nothing that uses the resource can interrupt it anyway. And the critical section is exactly the closure, no longer. The moment its closing brace is reached, the priority drops back. One more rule: like locals, shared resources start out in init and are handed over, so their types must be Send too.

*Animation, slide S3-6*
- **A side towel on a hot handle.** The bain-marie's handle glows faintly orange: hot. Bar (`p2`) reaches for it and first takes a folded white side towel from their apron string, and only then grips the handle through the towel; bar's toque doesn't rise at all, as it's already at the ceiling, and the towel is the only change.
- On "the only way to shared", a bare hand reaching for the handle without a towel stops short; the handle's glow brightens and the hand withdraws.
- On "exactly the closure", foo's handle-grip is shown again, foo's toque raised to `2`, inside braces drawn in the air. On "its closing brace", the raised part of foo's toque is **wiped away under `radialWipe`**, a single clockwise sweep from 12 o'clock centred on the closing brace `}` (progress 0 → 1 over 0.5 s, feather 0.1), leaving foo's own height: the priority drops back at that brace and not a moment later.
- On "must be Send too", a small `Send` tag clips onto the bain-marie's handle.
- End state: the towel over the handle, foo at `0`, the three lines.

**S3.7: Three at once**
- *On screen:*

```rust
//! examples/mutlilock.rs
⋮
    // when omitted priority is assumed to be `1`
    #[task(shared = [shared1, shared2, shared3])]
    async fn locks(c: locks::Context) {
        let s1 = c.shared.shared1;
        let s2 = c.shared.shared2;
        let s3 = c.shared.shared3;
        (s1, s2, s3).lock(|s1, s2, s3| {
            *s1 += 1;
            *s2 += 1;
            *s3 += 1;
            hprintln!("Multiple locks, s1: {}, s2: {}, s3: {}", *s1, *s2, *s3);
        });
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
```

```console
$ cargo xtask qemu --verbose --example multilock
Multiple locks, s1: 1, s2: 1, s3: 1
```

  and a small footnote: *file `mutlilock.rs`, run as `multilock`: spelled as in the source*.

*Voiceover:*
> Locking three resources one inside another pushes the code steadily to the right, a closure inside a closure inside a closure. Instead, put them in a tuple and lock the tuple once. The closure receives all three references side by side. Here one task adds one to each of its three resources and prints them all: multiple locks, s1 one, s2 one, s3 one.

*Animation, slide S3-7*
- **Nesting bowls, then one sheet pan.** Left: three steel nesting bowls, `shared1`, `shared2`, `shared3`, each opened inside the last, each drawn a little further to the right and lower, with three levels of nested braces sketched beside them drifting right: the shape the code would take.
- On "put them in a tuple", the bowls lift out of each other and their contents slide onto one flat **sheet pan**, side by side, one flat set of braces `(s1, s2, s3).lock(|s1, s2, s3| { … })` around it.
- On "adds one to each", the three portions on the sheet pan each tick `0 → 1` together, and the console line prints.
- The footnote fades in on the last word and stays.
- End state: the sheet pan with three `1`s, the listing, the console line.

## S4. Skipping the lock (~3.8 min) *[pp. 39–43]*

**S4.1: Read only**
- *On screen:* `#[task(shared = [&key])]` with the `&` marked · *shared access: no lock, even across priorities* · *one task `&`, another `&mut`: compile error*.

*Voiceover:*
> Sometimes a task only needs to read. Put an ampersand in front of the name in the shared list, and the task gets a plain shared reference instead of a lock. There's no critical section at all, even when the tasks run at different priorities, because nobody can change the value underneath them. That suits data fixed at start-up, like a key, and also types that safely guard themselves inside, with atomic operations or locks of their own. The catch: if one task asks for shared access to a resource, no other task may ask for exclusive access to it. Mixing the two is a compile error.

*Animation, slide S4-1*
- **A specials card under a loupe.** On the pass shelf, a printed specials card is propped against the heat lamp's post; three cooks of different heights read it at once, three thin sight-lines to the card.
- On "Put an ampersand in front", the attribute line `#[task(shared = [&key])]` sets above the card, and a round loupe **`magnify`** drifts over the single `&` and stops (magnification 260 %, circle, size 120 px, feather 0.3): one character that changes what the task gets.
- On "no critical section at all", no padlock and no braces appear: the three sight-lines simply stay, even as the tallest cook's toque passes in front of the others.
- On "types that safely guard themselves", a small inset: the card replaced for a moment by a counter with its own tiny built-in latch, labelled *interior mutability*.
- On "exclusive access", a fourth cook reaches toward the card with a pen; the card shakes once and a red *compile error* label sets over the pen.
- End state: the card, three readers, the attribute line with the loupe gone.

**S4.2: Which first? (pause beat)**
- *On screen:* *Init spawns foo (priority 0), then bar (priority 2). Each prints the key. Which line prints first?* beside

```rust
//! examples/only-shared-access.rs
⋮
#[rtic::app(device = lm3s6965, dispatchers = [UART0, UART1])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    #[shared]
    struct Shared {
        key: u32,
    }
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        foo::spawn().unwrap();
        bar::spawn().unwrap();
        (Shared { key: 0xdeadbeef }, Local {})
    }
    #[task(shared = [&key])]
    async fn foo(cx: foo::Context) {
        let key: &u32 = cx.shared.key;
        hprintln!("foo(key = {:#x})", key);
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
    #[task(priority = 2, shared = [&key])]
    async fn bar(cx: bar::Context) {
        hprintln!("bar(key = {:#x})", cx.shared.key);
    }
}
```

*Voiceover:*
> Here a key is set to hex dead beef. Init spawns foo, which has no priority given, and then bar, at priority two. Each task prints the key, and foo then ends the program. Which line comes first?
> [4 s countdown]
> Bar's. Both are ready the moment init returns, and the higher priority starts first, even though foo was spawned first. Bar prints, then foo prints and ends the program. Both see the same value, and neither took a lock.

*Animation, slide S4-2*
- During the countdown: the question, the listing and the ring. Nothing moves.
- **Under the heat lamp.** On "Bar's", two plates sit under the pass's heat lamp, glowing in its orange light, one for foo (toque height 0) and one for bar (toque height 2), each with the key's value piped on its rim: `0xdeadbeef`. On "the higher priority starts first", the taller cook's plate slides out first; the console prints `bar(key = 0xdeadbeef)` in bar's shade. On "then foo prints", foo's plate follows and the second line prints.
- On "neither took a lock", the lamp clicks off.

```console
$ cargo xtask qemu --verbose --example only-shared-access
bar(key = 0xdeadbeef)
foo(key = 0xdeadbeef)
```

- End state: the two lines, the empty heat lamp.

**S4.3: Lock free, at one level**
- *On screen:* the `lock-free.rs` listing; then

```rust
//! examples/lock-free.rs
⋮
#[rtic::app(device = lm3s6965)]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    use lm3s6965::Interrupt;
    #[shared]
    struct Shared {
        #[lock_free] // <- lock-free shared resource
        counter: u64,
    }
    #[local]
    struct Local {}
    #[init]
    fn init(_: init::Context) -> (Shared, Local) {
        rtic::pend(Interrupt::UART0);
        (Shared { counter: 0 }, Local {})
    }
    #[task(binds = UART0, shared = [counter])] // <- same priority
    fn foo(c: foo::Context) {
        rtic::pend(Interrupt::UART1);
        *c.shared.counter += 1; // <- no lock API required
        let counter = *c.shared.counter;
        hprintln!("  foo = {}", counter);
    }
    #[task(binds = UART1, shared = [counter])] // <- same priority
    fn bar(c: bar::Context) {
        rtic::pend(Interrupt::UART0);
        *c.shared.counter += 1; // <- no lock API required
        let counter = *c.shared.counter;
        hprintln!("  bar = {}", counter);
        debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
    }
}
```

```console
$ cargo xtask qemu --verbose --example lock-free
  foo = 1
  bar = 2
```

*Voiceover:*
> There's one more way to skip the lock. If every task that uses a shared resource runs at the same priority, none of them can interrupt another, so a lock would guard against nothing. Mark the field lock free, and those tasks use it directly. In this example, foo and bar are hardware tasks on two interrupts, both at the default priority of one. Init pends foo's interrupt. Foo pends bar's, but bar is at the same level, so it has to wait. Foo adds one and prints foo equals one. Only when foo returns does bar run, add one, and print bar equals two.

*Animation, slide S4-3*
- **One cutting board, two cooks of one height.** Two orange cooks, `foo` and `bar`, stand at the same station with toques of the same height, `1`, either side of one wooden cutting board; the attribute `#[lock_free]` on a small tag pinned to the board's corner.
- On "the same priority", both cooks and the board take one shared wash under `tint` (amber, amount 0 → 0.35): one level, one colour, one board with nothing between them. The tint stays for the rest of the slide.
- On "Init pends foo's interrupt", foo steps up and begins to slice; on "Foo pends bar's", bar steps forward too, and stops a hand's width away: same height, no stepping in. On "foo equals one", foo finishes, lays one slice aside (a numeral `1` on the board's edge), and steps back; the console prints in orange.
- On "bar run", bar steps up, a second slice, the numeral turns `2`, the console prints, and the board is wiped.
- End state: the tinted pair, the board, two console lines.

**S4.4: Not across levels**
- *On screen:* *lock free across priorities: compile error* · *Rust's aliasing rule: many `&`, or one `&mut`, never both*.

*Voiceover:*
> Put one of those tasks at a different priority, and the app no longer builds. Rust's aliasing rule allows many shared references to a value, or a single mutable one, but never both at once. A higher-priority task could interrupt the lower one halfway through its update, and two mutable references to the same counter would be alive together. Taking the lock is what prevents that, so lock free is allowed only where no task using the resource can interrupt another.

*Animation, slide S4-4*
- **Two knives on one fillet.** A single fish fillet on a board. A cook at height 1 is halfway through a cut, knife resting in the flesh. A cook at height 2 leans in over them, a second knife coming down on the same fillet.
- On "many shared references", the fillet is shown with three people simply looking at it, eye-lines only; on "or a single mutable one", one knife alone. On "never both at once", the frame returns to the two knives, and as the second blade touches the fillet the frame freezes, both blades outlined in red: two `&mut` labels, one on each handle.
- On "the app no longer builds", the freeze stays and a red *compile error* bar slides in under the board.
- End state: the frozen two-knife frame, the two lines.

**S4.5: An await is a gap**
- *On screen:* *two software tasks, one level, one lock-free resource: refused* · *one software task: refused: use `#[local]`*.

*Voiceover:*
> Software tasks add a twist. A software task can pause at an await, and while it's paused, another task at the same priority can run, in the middle of the first one's work. So at each priority, at most one software task may use a lock-free resource. But a resource with just one software task using it isn't really shared at all. That's the rule: the compiler refuses lock free there too, and asks for a local resource instead.

*Animation, slide S4-5*
- **The walk-in door, mid-chop.** One mint cook at a board, halfway through a job. On "pause at an await", the heavy door of the walk-in cold room at the back of the kitchen swings open and the cook steps in to fetch something, the door sighing shut behind them; the half-chopped board sits unattended.
- On "another task at the same priority can run", a second mint cook of the same toque height steps up to the unattended board and starts working on it: the first cook's work is now half theirs. The second cook freezes outlined in red; label *two software tasks: refused*.
- On "isn't really shared at all", the second cook is gone, and the first comes back out of the walk-in to a board no one else has touched; the board's amber *shared* tag is peeled off and replaced by a lilac *local* one.
- End state: one cook, one board with its lilac tag, the two lines.

## S5. Unpacking, and lasting forever (~3.1 min) *[pp. 68–70, 75–77]*

**S5.1: Destructure**
- *On screen:*

```rust
//! examples/destructure.rs
⋮
    // Direct destructure
    #[task(shared = [&a, &b, &c], priority = 1)]
    async fn foo(cx: foo::Context) {
        let a = cx.shared.a;
        let b = cx.shared.b;
        let c = cx.shared.c;
        hprintln!("foo: a = {}, b = {}, c = {}", a, b, c);
    }
    // De-structure-ing syntax
    #[task(shared = [&a, &b, &c], priority = 1)]
    async fn bar(cx: bar::Context) {
        let bar::SharedResources { a, b, c, .. } = cx.shared;
        hprintln!("bar: a = {}, b = {}, c = {}", a, b, c);
    }
}
```

```console
$ cargo xtask qemu --verbose --example destructure
bar: a = 0, b = 1, c = 2
foo: a = 0, b = 1, c = 2
```

*Voiceover:*
> When a task takes several resources, naming each one through c-x dot shared gets long. You can unpack them all at once instead, with one let and a pattern: the task's shared resources struct, then a, b and c, and two dots for anything left over. Here foo reads its three resources the long way, and bar unpacks them; both print zero, one, two. And again the two tasks share a priority, so it's bar that happens to print first.

*Animation, slide S5-1*
- **A squeeze-bottle caddy lifted away.** A wire caddy holds three squeeze bottles labelled `a`, `b`, `c` (`0`, `1`, `2` on their shoulders), tagged `cx.shared`.
- On "the long way", foo takes them out one at a time, three separate reaches, as the three `let` lines light in turn.
- On "unpacks them", bar lifts the caddy itself straight up and away in one move, and the three bottles stay standing in a row on the shelf, already in reach; the single `let bar::SharedResources { a, b, c, .. }` line lights, and a faint `..` hangs where the empty slots of the caddy were.
- On "both print", the console's two lines print, bar's first, with the small tag *observed, not promised* reused from the same pair's order.
- End state: three bottles in a row, the empty caddy set aside, the listing and output.

**S5.2: Static super-powers**
- *On screen:* *in init, idle and divergent software tasks, locals have a static lifetime* · *so they can be handed out, kept by drivers, or split*.

*Voiceover:*
> Locals declared in init, in idle, or in a software task that never returns have a static lifetime: they last as long as the program. That's a super-power. A reference with a static lifetime can be handed to other tasks, kept inside a driver, or split into pieces that each go their own way. Drivers that need memory to keep, like a USB driver, rely on it. And so does a queue that two tasks share without any lock.

*Animation, slide S5-2*
- **The end of prep.** The init cook's prep table at the close of prep: a row of plastic deli containers of trimmings, and, apart from them, three items with small lilac *static* tags: a stack of `Queue` trays, a boxed `USB` driver, a coiled cable.
- On "they last as long as the program", the deli containers are swept into a bin one by one, and everything else on the table **loses its colour under `vibrance`** (amount 0 → −0.6, the §8 limit) while the three tagged items keep theirs: the static things stay vivid, everything from prep fades out of use.
- On "handed to other tasks", the `USB` box slides off to a station; on "split into pieces", the queue trays separate into two stacks.
- End state: the faded prep table, three vivid tagged items, the two lines.

**S5.3: The queue (pause beat)**
- *On screen:* *What does idle print?* beside

```rust
//! examples/static-resources-in-init.rs
⋮
#[rtic::app(device = lm3s6965, dispatchers = [UART0])]
mod app {
    use cortex_m_semihosting::{debug, hprintln};
    use heapless::spsc::{Consumer, Producer, Queue};
    #[shared]
    struct Shared {}
    #[local]
    struct Local {
        p: Producer<'static, u32>,
        c: Consumer<'static, u32>,
    }
    #[init(local = [q: Queue<u32, 5> = Queue::new()])]
    fn init(cx: init::Context) -> (Shared, Local) {
        // q has 'static life-time so after the split and return of `init`
        // it will continue to exist and be allocated
        let (p, c) = cx.local.q.split();
        foo::spawn().unwrap();
        (Shared {}, Local { p, c })
    }
    #[idle(local = [c])]
    fn idle(c: idle::Context) -> ! {
        loop {
            // Lock-free access to the same underlying queue!
            if let Some(data) = c.local.c.dequeue() {
                hprintln!("received message: {}", data);
                // Run foo until data
                if data == 3 {
                    debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
                } else {
                    foo::spawn().unwrap();
                }
            }
        }
    }
    #[task(local = [p, state: u32 = 0], priority = 1)]
    async fn foo(c: foo::Context) {
        *c.local.state += 1;
        // Lock-free access to the same underlying queue!
        c.local.p.enqueue(*c.local.state).unwrap();
    }
}
```

*Voiceover:*
> Here, init declares a queue of u thirty-twos, and splits it into two ends: a producer, which goes to foo, and a consumer, which goes to idle. Foo counts up by one each time it runs, and puts its count in the queue. Idle loops: whenever a number comes out, it prints it, stops at three, and otherwise spawns foo again. What does it print?
> [4 s countdown]
> Received message one, two, three. Foo runs once after init, and puts in a one. Idle takes it out, prints it, and spawns foo, which interrupts idle at once and puts in a two. And so on, until idle reads the three and ends the program.

*Animation, slide S5-3*
- During the countdown: the question, the listing and the ring. Nothing moves.
- **Numbers piped on plates.** On "Received message one", a plate slides along the pass shelf and a piping bag pipes a `1` on it in sauce; the console prints `received message: 1` in grey (idle). On "puts in a two", a mint foo cook steps in front of the dishwasher (a toque of height 1 over idle's flat band), pipes a `2` on the next plate and steps back; the console prints. The same for `3`.
- On "until idle reads the three", the third plate gets a small ring piped round its numeral and the console stops.

```console
$ cargo xtask qemu --verbose --example static-resources-in-init
received message: 1
received message: 2
received message: 3
```

- End state: three piped plates, three console lines.

**S5.4: Two ends, no lock**
- *On screen:* *foo holds the producer, idle the consumer: each a plain local* · *single-producer, single-consumer: one writer, one reader, safe together* · *the queue lives in init's static local*.

*Voiceover:*
> Why no lock? Because nothing is shared in the usual sense. Foo holds only the producer end, and idle only the consumer end, and each of those is an ordinary local. A single-producer, single-consumer queue is built so that one writer and one reader can use it at the same time, safely. And the queue itself is init's local, with a static lifetime, so both ends can point into it long after init has returned.

*Animation, slide S5-4*
- **A speed rack loaded from the back.** A tall wheeled speed rack, open at both ends, stands between the prep table and the line; its frame tag reads `q: Queue<u32, 5>`, and it's bolted to the floor where init's table stood (*static*).
- On "the producer end", a mint cook (`foo`, holding a lilac tag `p`) slides a tray into the rack **from the back**; on "the consumer end", the dishwasher (`idle`, lilac tag `c`) draws a tray out **from the front**. Neither ever comes round to the other's side.
- On "at the same time, safely", both happen at once: a tray going in at the back as another comes out at the front, the rack between them untouched.
- On "long after init has returned", init's prep table fades away entirely; the rack stays, still bolted down.
- End state: the rack, a cook at each end, the three lines.

## S6. Outro (~1.6 min)

**S6.1: What the compiler sends back**
- *On screen:* four refused declarations, each with *compile error*: *a local claimed by two tasks* · *`&key` in one task, `key` in another* · *a `#[lock_free]` resource used at priorities 1 and 2* · *a `#[lock_free]` resource used by one software task (use `#[local]`)*.

*Voiceover:*
> Every one of these rules is checked before the program ever runs. One local claimed by two tasks: refused. A resource asked for as shared by one task and as exclusive by another: refused. A lock-free resource used at two different priorities: refused. And a lock-free resource with only one software task using it: refused, with a note to use a local. None of these needs a test run to find.

*Animation, slide S6-1*
- **Plates sent back to the pass.** Four plates come back across the pass shelf from the dining-room side, one on each sentence, each with a folded note tucked under its rim. As each arrives, its note unfolds into one of the four refused declarations (a two-line attribute pair, from `check.py`'s refused set) with *compile error* in red.
- On "None of these needs a test run", the four plates stack themselves, notes on top, and slide out of frame toward the dish pit.
- End state: the four notes in a column.

**S6.2: Pick the blade**
- *On screen:* *one owner → `#[local]`* · *read only → `&name`* · *one level, can't interleave → `#[lock_free]`* · *otherwise → `lock`, to the ceiling*.

*Voiceover:*
> So which do you pick? If only one task uses the data, make it local, and use it directly. If several tasks read it and none write, use shared access, with an ampersand. If several write, all at one priority, and none can pause halfway, lock free will do. Everywhere else, take the lock, and let the ceiling do the work. One owner, read only, one level, or the lock.

*Animation, slide S6-2*
- **A mandoline's blade dial.** A steel mandoline lies on the board, its thickness dial at the side with four settings engraved round it: `#[local]`, `&name`, `#[lock_free]`, `lock`.
- On each condition in the narration, the dial clicks round to its setting, a single slice falls from the blade, and the matching line on the right lights: *one owner*, *read only*, *one level*, *otherwise*.
- On "One owner, read only, one level, or the lock", the dial turns through all four in one sweep and comes to rest on `lock`.
- End state: the mandoline, the four lines.

**S6.3: Close**
- *On screen:* the 86 board reading `3`; *2 plated, board says 3*; the title.

*Voiceover:*
> Back to the board on the wall. Five portions. The first cook takes the lock, and for the length of one closure, nobody else who uses that board can step in. Read five, write four, let go. The second cook reads four, and writes three. Two plates out, and three left. That's how R-T-I-C handles resources: you say who uses what, and the framework works out who has to wait, and for exactly how long.

*Animation, slide S6-3*
- **The 86 board, right this time.** The board from S0-1 (callback), showing `5`. On "takes the lock", the first cook's toque grows to the salamander's height (callback S3-2, the salamander now mounted just above the board) and the taller cook, stepping forward, stops.
- On "Read five, write four", the hand wipes `5` and letters `4`; on "let go", the toque drops. On "writes three", the second cook's hand wipes and letters `3`. Two plates sit at the end of the shelf; the line *2 plated, board says 3* sets under the board in mint.
- On "for exactly how long", the title *Lock to the Ceiling* sets over the line as the burner knobs turn to *off*, one station at a time, from station 3 down.
- End state: the title over the line, the board reading `3`.

---

## Appendix A: Corrections and checks

### A.1 Values checked by `check/check.py` (82 checks)
- **Outputs:** the model reproduces, line for line, the printed output of `lock.rs`, `mutlilock.rs` (run as `multilock`), `only-shared-access.rs`, `lock-free.rs`, `locals.rs`, `destructure.rs` and `static-resources-in-init.rs`; each expected output is first compared with the source's own printed lines.
- **The lock trace:** foo runs at 0 (software default); `shared`'s ceiling is 2; foo's priority is 2 while it holds the lock; baz starts inside the critical section; bar starts after it and before `E`. With foo at 1 (the comment's claim) the output is identical, so the comment's error doesn't change what's printed.
- **Other orders:** in `lock-free.rs` both handlers are at 1 and foo finishes before bar starts; in `static-resources-in-init.rs` foo runs three times, and the program works with a single queue slot in use at a time (the queue never holds more than one value, so its capacity never matters); in `locals.rs` and `destructure.rs` the model's same-level rule (later spawn first) gives the source's order, which the video labels *observed, not promised*.
- **Rules:** every example is accepted. Refused: a local in two tasks; `&key` with `key` in another task; `#[lock_free]` at priorities 1 and 2; `#[lock_free]` with one software task; `#[lock_free]` with two software tasks at one level; a hardware task at priority 0. Defaults: software 0, hardware 1.
- **Ceilings:** `lock.rs` `shared` 2; `mutlilock.rs` 0 for all three (one user at 0); `lock-free.rs` `counter` 1.
- **Cold open (*illustration*):** a lost update from 5 leaves 4 after two plates; two whole read-modify-writes leave 3.
- **Formatting:** `{:#x}` of `0xdeadbeef` is `0xdeadbeef` (3,735,928,559).
- **Listings:** every `rust` block above appears in the source text in order, each run between `⋮` marks contiguous (page furniture stripped, whitespace collapsed, the `⋯ prelude` chip skipped; one comment in `locals.rs` that the print layout wrapped onto two lines is rejoined). Every `console` block equals the source's output.
- **Narration:** none of the forbidden words; "RTIC" never appears in the voiceover (spelled R-T-I-C); three pauses; 26 beats; the runtime estimate.

### A.2 Slips and gaps in the source
1. **Default priority.** `lock.rs` and `mutlilock.rs` say "when omitted priority is assumed to be `1`". RTIC's macro source (`rtic-macros/src/syntax/parse.rs`, fetched 2026-12-15) sets **0 for software tasks, 1 for hardware tasks**. foo and `locks` are software tasks, so they run at 0. The printed outputs are unaffected (A.1). The video says "it runs at zero, whatever its comment says" (S3-3) and marks the comment with a day-dot sticker.
2. **"Three interrupt handlers with priorities ranging from one to three"** introduces `lock.rs`, but its three tasks are software tasks (async, no `binds`), at 0, 2 and 3. The video calls them "three software tasks".
3. **Unneeded dispatchers.** `lock.rs` lists three (`GPIOA, GPIOB, GPIOC`), but only levels 2 and 3 need one: priority 0 runs in the main thread. Likewise `mutlilock.rs` lists `GPIOA` for a task at 0, which needs none. A leftover from when the default was 1. Not mentioned in the video.
4. **File name.** The listing is `examples/mutlilock.rs` and the command runs `--example multilock`. The video shows both as printed, with a footnote (S3-7).
5. **The lock-free single-task sentence** is hard to read: "for each priority there can be only a single software task accessing a shared resource … the resource is in effect no longer shared but rather local. Thus, using a #[lock_free] shared resource will result in a compile-time error – where applicable, use a #[local] resource instead." Read literally it forbids both two software tasks at one level and one software task alone. The video states both as refused (S4-5, S6-1) and gives the reason the source gives for each; `check.py` encodes that reading. It doesn't say what happens with one software task and hardware tasks at the same level, and nor does the video.
6. **Same-level order.** `locals.rs` and `destructure.rs` print bar before foo, although init spawns foo first. Nothing in the source promises an order between software tasks at one level; the video tags the order *observed, not promised*.
7. **Typos:** "a singe mutable reference" (p. 41); "locals which do no need to be initialized" (p. 33).
8. **`declared_locals.rs` has no output** (the source says so: "it suffices to build"). The video says it prints nothing.
9. **Queue capacity.** `Queue<u32, 5>` is shown but its capacity is never explained (heapless defines it, and it was not checked here). The video never says how many items it holds, and the program never has more than one item in it (A.1), so nothing on screen depends on it.

### A.3 Added for the video (not in the source)
- The cold open's lost update and its locked replay (*illustration*; the numbers from `check.py`).
- The ceiling taught as "highest priority of any task that uses it" and the start rule in plain words (S3-2): from the same document's SRP pages (pp. 2–4 of the print), restated so the video stands alone.
- The priority-over-time strip for `lock.rs` (S3-5), drawn from the model's trace.
- "For the task at the ceiling, the lock costs next to nothing" (S3-6): follows from the ceiling rule (bar's priority already equals the ceiling); the source says only that bar "does still need a critical section".
- The aliasing explanation of why lock free can't cross levels (S4-4) expands the source's one sentence.
- The four refused declarations in S6-1 are written for the video; each is one change from an accepted example.
- The decision summary (S6-2).

## Appendix B: Spoken forms (ElevenLabs)

| Written | Spoken |
|---|---|
| RTIC | R-T-I-C |
| `#[local]`, `#[shared]` | "one marked local", "one marked shared"; "a local resource", "a shared resource" |
| `#[task(local = [...], shared = [...])]` | "local, equals, a list, and shared, equals, a list" |
| `cx.local`, `cx.shared` | "c-x dot local", "c-x dot shared" |
| `a: u32 = 0` | "a, a u thirty-two, equals zero" |
| `u32` | "u thirty-two" |
| `'static` | "a static lifetime" |
| `Send`, `Sync` | "Send", "Sync" (capitalised so the voice treats them as names) |
| `Mutex` | "Mutex" (said "mew-tex") |
| `lock` | "lock" |
| ICPP | "the Immediate Ceiling Priority Protocol" (initials on screen only) |
| SRP | "the stack resource policy" (initials on screen only) |
| `B - shared = 1` | "B, shared equals one" |
| `&key` | "an ampersand in front of the name" |
| `&mut` | "a mutable reference", "exclusive access" |
| `0xdeadbeef` | "hex dead beef" |
| `#[lock_free]` | "lock free" |
| `foo = 1` | "foo equals one" |
| `bar::SharedResources { a, b, c, .. }` | "the task's shared resources struct, then a, b and c, and two dots" |
| `spsc` | "single-producer, single-consumer" |
| `received message: 1` | "received message one" |
| `s1`, `s2`, `s3` | "s1", "s2", "s3" (letters and digits; test in v2, spell "s one" if read as a word) |
| `mutlilock` / `multilock` | not spoken (footnote only) |
| `UART0`, `GPIOA` | not spoken |

## Appendix C: Build plan

- **Platform:** Remotion (the user's rule: Manim for maths, Remotion otherwise).
- **Kit:** start from `products/pause-and-encode/video` (the newest kit with question cards, the countdown ring, listings and a console pane), recoloured to this palette.
- **Values:** `check/check.py` writes `check/values.json` (each program's output lines, the `lock.rs` trace with its priority steps, the ceilings, the refused-rule messages, the cold-open numbers); import it in `values.ts`. Listings come from one `listings.ts` whose text the checker compares with the source.
- **Prelude chip:** each listing's crate prelude (`#![no_main]`, `#![no_std]`, `#![deny(warnings)]`, `#![deny(unsafe_code)]`, `#![deny(missing_docs)]`, `use panic_semihosting as _;`) folds into the `⋯ prelude` chip.
- **Components:** `Line` (stations, pass shelf, dish pit, burner knobs, back-wall height scale), `Cook` (silhouette, badge, `Toque` with an animated height), `TaskCard`, `Console`, `Listing` (scrolling, line highlight, margin stickers), `TraceStrip` (S3-5, drawn from values.json), and one-offs per slide.
- **Heavy effects:** six, listed in the header; each through `HtmlInCanvas` on its own layer (the `shadowsHighlights` layer holds only the butcher-paper strip; the `tint` layer holds only the two cooks and the board; the `vibrance` layer holds the prep table without the three tagged items, which sit on a layer above it). Respect REMOTION_GUIDE.md §8: keep `vibrance` within ±0.6; test `flannel` and `radialWipe` on a still first.
- **Pauses:** three, with the shared countdown ring; during each, only the question, its listing and the ring.

## Appendix D: Decisions and cuts

- **Scope:** pp. 30–43, 67–70 (de-structure-ing) and 75–77 ('static super-powers). The SRP theory pages are not covered; the ceiling and the start rule are restated in one beat (S3-2). Channels, monotonics and the rest of the tips pages are left out.
- **`lock.rs` is shown whole** (it's the centrepiece); `locals.rs`, `only-shared-access.rs`, `lock-free.rs` and `static-resources-in-init.rs` are shown whole after the prelude; `declared_locals.rs`, `mutlilock.rs` and `destructure.rs` in parts.
- **The wrong comment** is corrected on screen (sticker) and in one clause of narration; the "1 vs 0" point is not dwelt on, since the output doesn't change.
- **Cut:** the `{:#x}` formatting detail; the `Shared {}` empty-struct convention; `rtic::pend` beyond "pends foo's interrupt"; heapless's queue capacity; the "in this release" wording of the `&`/`&mut` rule (said as a plain rule).

## Appendix E: Effects

| Slide | Effect | Meaning | Settings |
|---|---|---|---|
| S2-1 | `flannel` | the inside of a local resource, opened only by its owner | amount 0 → 0.8, size 14, softness 0.4, base `#6b5a7a`, stripe `#b39ddb`; back to 0 as the roll closes |
| S3-5 | `shadowsHighlights` | the lock's span: everything below the ceiling held in shadow, the one task above it lit | shadows 0 → −0.6, highlights 0 → +0.5 over 0.3 s; released over 0.4 s at the closure's end |
| S3-6 | `radialWipe` | the raised priority wiped back at the closing brace | progress 0 → 1 over 0.5 s, startAngle 0 (12 o'clock), centre on the `}`, clockwise, feather 0.1 |
| S4-1 | `magnify` | one `&` that changes exclusive access into shared | circle, magnification 260 %, size 120 px, feather 0.3, opacity 1 |
| S4-3 | `tint` | one level, one colour: two cooks sharing a board with no lock | colour amber `#e5a83b`, amount 0 → 0.35, held |
| S5-2 | `vibrance` | static things keep their colour; prep's leftovers fade | amount 0 → −0.6 on the prep-table layer only |

## Appendix F: Coverage of the source

| Source | Where |
|---|---|
| p. 30 Resource usage: two structs, task lists, init returns the values, no unsafe | S1-1, S1-2 |
| pp. 30–32 `#[local]` resources: one task, compile error if shared, `Send`, `locals.rs` | S2-1, S2-2 |
| p. 32 init and idle locals are `'static` (not re-entrant) | S2-3 |
| pp. 33–34 Task local initialized resources, `declared_locals.rs` | S2-3 |
| pp. 35–37 `#[shared]` and `lock`: `Mutex`, ICPP, SRP, `lock.rs` | S3-1 to S3-6 |
| p. 37 shared types must be `Send` | S3-6 |
| pp. 37–39 Multi-lock, `mutlilock.rs` | S3-7 |
| pp. 39–40 Only shared (`&`) access, interior mutability, `&`/`&mut` mixed is an error, `only-shared-access.rs` | S4-1, S4-2 |
| pp. 41–43 Lock-free access: same priority, aliasing rule, across priorities error, single software task, `lock-free.rs` | S4-3, S4-4, S4-5 |
| pp. 68–70 Resource de-structure-ing, `destructure.rs` | S5-1 |
| pp. 75–77 'static super-powers, USB drivers, `heapless::spsc::Queue`, `static-resources-in-init.rs` | S5-2, S5-3, S5-4 |

## Appendix G: Device ledger

| Slide | Device | Heavy effect |
|---|---|---|
| S0-1 | the 86 board: a count wiped and re-lettered twice to the same number | — |
| S0-2 | the line drawn station by station; burner knobs turned off during init | — |
| S1-1 | two hotel pans filled at the prep table and slid into the steam table | — |
| S1-2 | a station sheet with two columns; a sneeze guard that appears where a hand reaches too far | — |
| S2-1 | a knife roll that unrolls only for its owner | `flannel` |
| S2-2 | three lidded portion cups, each ticking to `1` | — |
| S2-3 | cards on wall hooks (static) and in an apron pocket (one run) | — |
| S3-1 | a bain-marie with one long handle; braces framing the lifted lid | — |
| S3-2 | a salamander lowered to the tallest user's toque; a toque growing to touch it | — |
| S3-3 | a day-dot sticker correcting a comment | — |
| S3-4 | console lines printing on their words (pause) | — |
| S3-5 | butcher paper unrolled with the priority trace drawn on it | `shadowsHighlights` |
| S3-6 | a side towel on a hot handle; the raised toque wiped back at the brace | `radialWipe` |
| S3-7 | nesting bowls lifted apart onto one sheet pan | — |
| S4-1 | a specials card read by three at once, under a loupe | `magnify` |
| S4-2 | two plates under a heat lamp, the taller cook's leaving first (pause) | — |
| S4-3 | one cutting board shared by two cooks of one height | `tint` |
| S4-4 | two knives on one fillet, frozen | — |
| S4-5 | the walk-in door opening mid-chop; a shared tag replaced by a local one | — |
| S5-1 | a squeeze-bottle caddy lifted away, leaving the bottles | — |
| S5-2 | deli containers binned at the end of prep; the static items keep their colour | `vibrance` |
| S5-3 | numbers piped on plates with a piping bag (pause) | — |
| S5-4 | a speed rack loaded from the back, unloaded from the front | — |
| S6-1 | plates sent back with notes under their rims | — |
| S6-2 | a mandoline's blade dial clicking through four settings | — |
| S6-3 | the 86 board right this time (callback); burner knobs off from station 3 down | — |

## Appendix H: Listings shown

| Slide | Listing | Source page |
|---|---|---|
| S1-1 | `locals.rs`: the two structs and init's signature | 31 |
| S1-2 | `locals.rs`: foo's attribute and first lines | 32 |
| S2-2 | `locals.rs` from init on, and its output | 31–32 |
| S2-3 | `declared_locals.rs`, without its struct declarations | 34 |
| S3-3, S3-4 | `lock.rs` and its output | 36–37 |
| S3-7 | `mutlilock.rs`: the `locks` task, and its output | 38–39 |
| S4-2 | `only-shared-access.rs` and its output | 40 |
| S4-3 | `lock-free.rs` and its output | 42–43 |
| S5-1 | `destructure.rs`: foo and bar, and the output | 69–70 |
| S5-3 | `static-resources-in-init.rs` and its output | 76–77 |
