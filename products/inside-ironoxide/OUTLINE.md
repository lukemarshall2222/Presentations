# Inside IronOxide
### Every part, from one declaration to a deadline that holds
*An explainer for the IronOxide separation kernel, built from four documents in its repository: `docs/components.md` (every component: what it is, what it does, what happens to data there), `docs/tutorial.md` (theory, then six worked steps), `docs/diagrams_build_time.md` and `docs/diagrams_runtime.md` (the diagrams, redrawn and animated here).*

A rendered video (MP4, 1920×1080, 30 fps) built with Remotion, with ElevenLabs voiceover (Clyde, eleven_v4). Second video made with the Remotion pipeline.

- **It is standalone.** It assumes no other video.
- **It never points at its sources.** Screen and voice never say "the tutorial", "the document", "this section" or "Step N".
- **It covers everything in both text documents.** Nothing is summarised away; that is why it is long. Chapters make it navigable.
- **Where the tutorial has drifted from the code, the code wins.** See the fidelity notes at the end.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | About 1 h 50 min: 24 chapters, 139 scenes (88,000 characters of narration). |
| **Assumed audience** | An embedded or systems engineer who reads Rust. No real-time theory assumed. |
| **Thesis** | A real-time system is correct only if its answers are on time. IronOxide makes that checkable: restrict the programming model (declared Tasks, fixed priorities, run to completion, ceilings instead of mutexes), wall Partitions off in memory and in time, generate every artefact from one declaration, have independent checkers read the linked binary, measure that exact binary on hardware, let arithmetic decide every deadline, and prove the kernel whatever the Application. |
| **One-line answer** | One declaration in; a deadline that holds, with the evidence to show it, out. |

### Visual language
Same kit as the first Remotion video: navy canvas, rounded cards, Figtree and JetBrains Mono, chapter pill, segmented progress bar, bumper cards. Colours: blue = Task or Job; amber = the kernel; violet = a Partition; teal = a Resource, Endpoint or data; gold = a declaration, Ceiling or Budget; red = a fault or refusal; green = a pass, a proof, an answer.

Diagram components (in `video/src/lib.tsx`), all drawn on cue with the narration:
- **Flow**: boxes, groups and arrows that draw themselves, with a dot running along each new edge. Used for who-runs-where, reset path, Job life cycle, start rule, Health_Monitor, entry chaining, the build pipeline, the Generator, the checkers, the Analyzer, the mutation register.
- **Seq**: sequence diagram with lanes. Used for a kernel entry through its three layers, a preemption, an interrupt release.
- **Gantt**: schedule lanes with bars, release arrows and lock hatching. Used for the theory examples, colliding Tasks, and the mutex-versus-ceiling comparison.
- **IO**: the In / Kept / Out card for "what happens to data there".
- **Code**: code card with cue-timed line highlights. All example code is the source's own, re-wrapped to fit.
- **Tbl**, **Bul**, **Chips**, **Box**: tables and lists revealed row by row.
- Custom: the 382 µs entry train, flash and RAM layout bars, the timing-record hash match.

Three pause beats with a 4 s countdown ring (chapters 4 and 16).

---

## Chapters

| # | Chapter | Scenes | Content |
|---|---|---|---|
| 0 | Hook | 2 | The question: how do you show an answer can never be late? Title. |
| 1 | Software that must not be late | 5 | Real-time correctness; why averages do not help; what the kernel promises. |
| 2 | Restrict the model | 5 | Why ordinary concurrency does not fit; Ravenscar; the Profile's rules. |
| 3 | Tasks, Jobs, Releases | 3 | Periodic and sporadic Tasks; Release, Job, deadline timeline. |
| 4 | Scheduling and response time | 7 | Fixed-priority preemption; the response-time iteration by hand; pause beat; the Analyzer's four additions. |
| 5 | Sharing without waiting | 6 | Priority inversion; the Stack Resource Policy; ceilings; consequences. |
| 6 | Walls in time and space | 9 | Budgets; Partitions; the memory view; faults and responses. |
| 7 | Messages and Protocols | 5 | Endpoints; the Ping Protocol; projection; typestate. |
| 8 | Inside the Kernel | 12 | Who runs where; reset path; kernel logic; Kernel_Arch; the Partition API; can and cannot; Partitions, Resources, Endpoints and EasyDMA as data. |
| 9 | A Job's life | 4 | State machine; release kinds; the start rule; a preemption step by step. |
| 10 | When things go wrong | 4 | What is enforced (space, time, order); the Health_Monitor; each response's effects; kernel powers and why each is acceptable. |
| 11 | Kernel entries, back to back | 5 | Entry lengths; why entries chain; the 382 µs stretch; chain versus hold; what the analysis charges; changes tried. |
| 12 | Declaration to binary | 7 | The pipeline; the declaration; the Generator and its outputs; the Task Model; source to binary and the Profile Lint; flash and RAM layout. |
| 13 | Checking the binary | 6 | Link Checker; Config Checker; Protocol Checker; which tool catches which mistake. |
| 14 | Timing evidence | 4 | The hardware rig; its data; the Analyzer; the life of a timing record. |
| 15 | Proofs and the verification job | 4 | Verus, Aeneas and Lean, Kani, Creusot; the mutation register; the verification job; the evidence store. |
| 16 | A first Application | 13 | Setup; first run; the four crates; the declaration language; the smallest Application, its body, system crate, wiring, generation and run; pause beat. |
| 17 | Task bodies | 4 | The generated modules; the interface; bounded loops; what cannot be written. |
| 18 | Timing in practice | 6 | The timing attributes; colliding Tasks; the arithmetic; reading the event log; the Analyzer's place. |
| 19 | Resources and Signals | 6 | Ceilings in a declaration; lock closures; mutex versus ceiling on a timeline; counting blocked releases; Signals. |
| 20 | Interrupts, Partitions, Endpoints | 9 | Peripheral windows; interrupt releases; the timer-driven Task; a second Partition; plain and Protocol-governed Endpoints; skeletons; gated roles and chains. |
| 21 | The full demonstration | 7 | Seven Tasks; the run and its counters; hardware modes; the two Applications; the verification job in practice; prover idioms. |
| 22 | Reference | 5 | Event kinds; twelve common errors; vocabulary; where to go next. |
| 23 | Recap | 1 | Five moves, one sentence. |

The scene-by-scene script, with cue marks, is `video/src/script/p1.mjs` to `p4.mjs`. The storyboard (`storyboard/index.html`) shows one still per cue with the narration beside it.

---

## Fidelity notes

Checked against the tree at HEAD 43193ca8 (2026-12-06).

- **Debug letters.** The demonstration prints A control, E echo, B sensor, C log, D pulse, F filter, G sampler. The tutorial's text says C is sensor; the video follows the code.
- **Sensor's Critical_Section** is 5 ms (it went 8 → 6 → 5); Budget 8.5 ms.
- **Profile rules** PR-01 to PR-36 are active; PR-37 to PR-39 are reserved.
- **Emulated time base** is 25 MHz: 10 ms = 250,000 ticks, 1 ms = 25,000 cycles. First Task on vector 36.
- **The recorded first run** is used for the letter string and counters (control=20, sensor=9, log=5, blocked releases 9); the log file itself is no longer in the tree.
- **Ceiling experiment.** Uses beta holding from 9 ms and mid released at 11 ms, so the numbers work: under a mutex alpha runs at 17; under the ceiling beta unlocks at 12 and alpha is blocked 2 ms.
- **Hand analysis of the colliding Tasks** is labelled "by hand, with 3 ms of work", because the Analyzer itself uses Budgets, zero offsets and kernel overheads.
- **The 95 ms try-it** is stated with the period back at 10 ms.
- **The 382 µs stretch.** The per-kind totals shown are the source table's (208, 97, 38, 8, 7, 24).
- **Seven Tasks table.** Echo and sensor are shown at level A because they share control's Partition.
- **The rig's third board** has no stated role in the sources; it is drawn unlabelled.
- **Demo analysis numbers** from placeholder timing are not presented as evidence.
