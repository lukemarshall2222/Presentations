// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Never Late";
export const SLUG = "never-late";
export const CHAPTERS = ["Cold open","Software that must not be late","Why threads don't fit, and Ravenscar","Tasks, Jobs and Releases","Scheduling, and the arithmetic of \"on time\"","Sharing without waiting: SRP","Walls in time and in space","Messages between Partitions","From one declaration to a checked binary","Getting set up","The smallest application","Timing in practice","Sharing for real","Interrupts, walls and conversations","The whole system","Reference and next steps","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Late is wrong",
  "vo": "A brake controller checks the wheel every ten milliseconds. {rel} Each time, it has a moment to answer, and it does. {late} But if one answer is right, and thirty milliseconds late, the wheel has already locked. {cap} In this kind of software, late is the same as wrong."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The promise",
  "vo": "This is seven tasks running on one small chip. {lanes} Each letter is one task finishing its work, in three walled-off partitions. Before it ever runs, arithmetic shows that every deadline holds. While it runs, the hardware holds every wall. {title} This is how to build software that can show it is never late."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The chip",
  "vo": "A microcontroller is a whole small computer on one chip: a core, flash for the program, some RAM, and peripherals like timers, serial ports and pins. {m4} The Cortex-M4 runs at tens of megahertz, with no cache, no operating system, and a few hundred kilobytes of memory. {where} Chips like this sit inside pacemakers, insulin pumps, brakes, aircraft actuators and railway signals."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Two ways to fail, and why testing is not enough",
  "vo": "A program like this can fail in two ways: a wrong value, or the right value too late. {hard} Hard real-time means every piece of work has a deadline, and missing it is a failure. {fan} And you can't test your way to confidence. A timing bug can hide in one interleaving out of billions, and a week of tests lights up only a sliver of them. {std} So the safety standards for aircraft and medical devices don't ask for more testing. They ask for an argument that the worst case meets every deadline."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "One chip, mixed importance",
  "vo": "One chip often carries work of very different importance: the brake logic, and a diagnostic logger. The more important the work, the more it costs to assure. {rp} The logger may have bugs, but it must not be able to hurt the brakes, in memory or in time. That's robust partitioning: spatial, and temporal. {io} IronOxide is a kernel, a set of code generators and a verification toolchain for writing exactly this kind of software, in Rust, on the Cortex-M4."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Four questions with no answer",
  "vo": "Ordinary threads and mutexes are convenient, and almost impossible to analyse. {q1} How long can an urgent thread wait for a lock? Can two threads deadlock? {q2} How big will a queue get? How many threads will there be? {mars} On Mars Pathfinder, in 1997, the first question stalled the lander, until a watchdog reset it. {ans} The real-time community's answer wasn't a cleverer scheduler. It was a smaller language: restrict programs until they have a mathematical model, then prove things about the model."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Ravenscar",
  "vo": "In 1997, a workshop in the Yorkshire village of Ravenscar defined a subset of Ada's concurrency features that fits such a model. Each restriction removes a feature that would break the analysis, and buys a guarantee. {r1} Tasks are declared once, never created at run time, each with one fixed priority. {r2} Each task has exactly one wait point. {r3} Shared data lives only under ceiling locks, and nobody waits inside a lock. {r4} Delays go to absolute instants, queues hold one item, and there's no dynamic memory. {use} It became the standard profile for high-integrity Ada, in satellites, avionics and railways."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "What IronOxide adds",
  "vo": "IronOxide carries Ravenscar to Rust, and adds three things. Spatial partitioning: every task runs unprivileged, behind the memory protection unit. {temp} Temporal partitioning: the kernel enforces time budgets and arrival rates. {gen} And configuration generated from one declaration, then re-checked by independent tools, with the kernel and the analysis proven correct. {rtic} Its closest relative is R-tick, which uses the same interrupt-controller trick, but runs every task with full privilege. {prof} The restrictions are called the Profile, rules one to thirty-nine, and you'll meet their numbers in error messages."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "A Task is not a thread",
  "vo": "A Task is a recurring activity: read the sensor, update the output. It has a name, a priority and a body function. It is not a thread: no stack between runs, and no loop you write. {job} A Job is one run of the body, from its first statement to its return. {wait} It can't pause or sleep in the middle. Its only wait point is the return."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Where Releases come from",
  "vo": "Where do Releases come from? A periodic Task is released by the clock, on a fixed grid of absolute instants. {late} If one Job runs late, the next Release still lands on its grid point, so the schedule never drifts. {spor} A sporadic Task is released by an event: a timer, a pin edge, or a signal from another Task. The declaration promises a minimum inter-arrival time, the M-I-T. {defer} An event that comes too soon is deferred to the end of that window. The kernel enforces the promise."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Three more numbers",
  "vo": "Say a task runs every ten milliseconds, with three milliseconds of work each time. It carries three more numbers. {dl} A deadline: how long after its Release the Job must be finished. It's at most the period, so only one Job of a task is ever in flight. {bud} A budget: the most execution time one Job may use. It has to cover the body's worst-case execution time, measured on the real hardware. {prio} And a priority, from one to seven, seven the most urgent, fixed when you build."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Preemption, done by the hardware",
  "vo": "The scheduling rule is one sentence: always run the most urgent released Job, and if a more urgent one arrives, suspend the current one at once. {rm} A good default is rate-monotonic: the shorter the period, the higher the priority. {nvic} And on a Cortex-M4, the scheduler isn't a loop in software. The interrupt controller already runs the most urgent thing first. IronOxide gives every task its own interrupt, and releasing a task just lights its pending bit. {kern} The kernel sits one level above them all, where nothing a task declares can mask it."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Response-time analysis",
  "vo": "Now, the arithmetic that answers: will every deadline be met? A task's worst-case response time is its own work, plus the work of every higher-priority Job that can land while it's still waiting. {read} R appears on both sides, so start at its own work, and repeat until the answer stops changing. {three} Take three tasks. A has nothing above it, so its response time is one millisecond. {b} B starts at three. In three milliseconds, one A can land, so four. In four, it's still just one A, so B's response time is four, well inside its deadline of twenty."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pause and try: R for C",
  "vo": "Your turn. C has five milliseconds of work, a period of forty, and both A and B above it. What's its worst-case response time? {pause} Pause, and try it. {rev} Start at five. In five milliseconds, one A and one B can land: five plus one plus three is nine. In nine, still one of each. So nine, with thirty-one milliseconds to spare, and all three tasks are schedulable. {var} Give C twelve milliseconds of work, and the answer is seventeen. Three tasks or thirty, it's the same few lines of arithmetic."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "What the real Analyzer adds",
  "vo": "The real Analyzer uses the same equation, with four additions. {b} A blocking term, from shared data. That's next. {jo} Release jitter, measured on the hardware, and the kernel's own overheads. {ov} And room for a less trusted task to overrun a little, before the kernel stops it. {prov} The Analyzer itself is proven to compute the least fixed point of the equation, and its verdict becomes one of the pieces of evidence."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "The mutex, and what goes wrong",
  "vo": "Two tasks that share a counter share it through a Resource, and touch it only inside a Critical Section. The obvious tool is a mutex. Here's what goes wrong. {lock} L takes the lock. H, the most urgent task, is released, tries the lock, and blocks. {mid} Then M, which needs nothing, preempts L, and runs as long as it likes. H is now waiting for M. {unb} The most urgent work in the system is waiting for something that has nothing to do with it, and the response-time equation has no term for that."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Ceilings",
  "vo": "IronOxide uses the Stack Resource Policy instead. Every Resource gets a Ceiling when you build: the highest priority of any task that uses it. H at seven and L at two give a Ceiling of seven. {bar} While a Resource is held, the System Ceiling rises to its Ceiling. When L locks, the bar goes up to seven. {rule} And there's exactly one rule: a Job may start only if its priority is strictly above the System Ceiling."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Pause and try: who runs next?",
  "vo": "Your turn. L is holding the Resource it shares with H, so the bar is at seven. H is released, then M. Who runs next? {pause} Pause, and think. {rev} Neither of them. Seven isn't above seven, and five isn't either. L finishes its Critical Section, the bar drops, H runs, then M. {one} H waited for exactly one Critical Section, and M couldn't make that any worse."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "What that buys, and what it costs",
  "vo": "That one rule buys a lot, and each property is proven for the kernel, not assumed. Blocking is bounded by one Critical Section: that's the B in the equation. There's no deadlock, because nobody ever waits for a lock. {stack} There are no lock queues, since lock never blocks. And running Jobs nest like a stack, which is where the name comes from. {hw} In hardware, the bar is the base-priority register. A lock is a call into the kernel that raises it. Task bodies run unprivileged, and can't touch it. {cost} The cost: a long Critical Section in a low task delays every high task that shares the Resource."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Budgets",
  "vo": "The analysis assumes every Job stays within its budget. A buggy, less trusted task might not. So the kernel charges every Job to its budget, with a hardware timer. {out} When the budget runs out, it applies the partition's declared overrun response. {list} End the Job. Restart the partition, or stop it. Go to the safe state. Or just record it. {rac} Only the most trusted partition may record and carry on, because stopping it would be worse. Every other partition is cut off when its time runs out. That's temporal partitioning, and it lets the analysis of the important code ignore what the unimportant code does."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Budgets come from measurement; taming interrupts",
  "vo": "Budgets come from measurement. A hardware rig runs every Job on the real board, and records the longest run, plus a margin. {ana} The Analyzer refuses any budget below that record. {qemu} One warning: the QEMU emulator has no cycle counter, so budgets aren't enforced there. A long Job only misses its deadline. {chat} The same idea tames interrupts. A chattering sensor line can fire as often as it likes. The kernel's intake handler timestamps each accepted event, and masks the line for one M-I-T, so it costs at most one intake per window. {thr} And too many deferrals in a row count as a fault of the partition."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The MPU's walls",
  "vo": "A partition is the unit of isolation. It has a criticality level, its own crate, its own code and RAM, up to five peripheral windows, and its own fault responses. Resources never cross partitions. {view} When a Job starts, the kernel loads its partition's view into the memory protection unit: shared read-only code, its own code, its own RAM, and its windows. At most eight regions. {unpriv} The Job runs unprivileged, so it can't change that view, mask interrupts, or reach the kernel or another partition. {stray} A stray pointer hits a wall, and the fault is charged to the partition that made it."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Three details that shape declarations",
  "vo": "A few details shape how you declare a partition. Its stack sits at the floor of its RAM, so an overflow hits the wall before it corrupts anything. {pow} Memory rooms are powers of two, placed largest first, and a layout that doesn't fit is rejected when the code is generated, not discovered when it links. {dma} Peripherals with direct memory access could write past the walls, so the kernel checks that every DMA buffer lies in the partition's own RAM. {val} And when data crosses from a less trusted partition to a more trusted one, the receiver must validate it. A rejected message is the sender's fault."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Endpoints",
  "vo": "Resources never cross partitions, so tasks in different partitions talk through Endpoints: bounded channels whose storage belongs to the kernel. {send} A send copies the message in, and never waits. If the box is full, the sender gets an error back. {recv} A receive copies out the oldest message, or gets nothing. {decl} You declare the capacity, the message type, and how many operations a Job may make. Messages are plain data: copyable, no pointers, every bit pattern valid. Neither side waits, and neither side can corrupt the box."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "A contract about order",
  "vo": "A Protocol adds a contract about order. Here's the smallest useful one. Role a repeatedly chooses: either send a request, get a reply, and go round again, or send stop, and the conversation ends. {proj} A checker projects this onto each role. a sees: send a request, then receive a reply, or send stop. b sees the mirror image. {proof} It also proves the protocol can't deadlock, and works out how big each channel's buffer must be: here, one message in flight each way."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Typestate",
  "vo": "The generator turns each role into a type-state API: one Rust type per protocol state. In state zero, role a's value has two methods: send request, and send stop. State one has only try-receive. {cons} Every method consumes the state it's called on, and returns the next one. Send request takes you to state one, and a reply takes you back to zero. {err} So calling try-receive in state zero is a compile error: the method simply isn't there. A task can't send the wrong message at the wrong time. {more} The same machinery handles more roles, end-to-end deadlines along a chain of tasks, and one role waiting on another's receive."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "The Pipeline",
  "vo": "Everything is configured from one place: the app declaration. {gen} A generator turns it into a task model for the Analyzer, a linker script and memory map, typed manifests for every partition, a readable summary, and skeleton code. {crates} The code lives in four crates: the declaration; one crate per partition, holding the task bodies; a system crate with the safe state; and a binary that just links the kernel. {why} Four, because the linker places each partition's crate in that partition's own memory, and one kernel binary holds exactly one application. {flow} The macro checks every rule and exports the manifests, each partition crate expands its own, and the verify command runs every checker, proof and analysis."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "The Gauntlet",
  "vo": "Every property is checked by the cheapest tool that can catch it. Compile errors catch touching what you didn't declare. A lint catches unbounded loops and unsafe code. A link checker catches recursion. A config checker recomputes the memory map independently. {exp} Then come the expensive gates: boot-time checks, proofs of the kernel in Verus and Kani, the Analyzer, Creusot proofs of the task bodies, and finally, measurements on real hardware. {cmd} The verify command runs the middle gates. The hardware command runs the last. {types} Rust's types give the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis, and the project never pretends otherwise."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "The words the tools use",
  "vo": "These are the names you'll see in generated files, reports and error messages. The app declaration. The kernel, and its health monitor, which detects overruns, misses and faults. The generator, and the task model it writes. {mid} The Analyzer, and the app prover. The profile lint, the link checker and the config checker. {last} A flight build, the hardware rig, semihosting, the safe state, and the operating duration. Pause here if you want to keep this card."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "The toolchain and the first run",
  "vo": "To follow along, you need very little. Rust is pinned by the repository, and every dependency is vendored, so builds need no network. Add the Cortex-M4 target, and put QEMU on your path. {proof} The proof tools are only needed for the full verification job. {check} Run the static checks, which take about a minute, then the QEMU command. {emu} It builds the demo in release mode, and runs it on an emulated Arm board, with semihosting for output. That board has no cycle counter. {out} The output is one letter per Job, then the safe state's report, ending in R-S-K OK. We'll decode it at the end."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "An application on disk, and two habits",
  "vo": "Every application is four crates in one folder. The declaration crate holds only the app block. {crates} The system crate holds the safe state. One crate per partition holds the task bodies. And the binary crate has no code at all, just a short build script. {gen} Next to them sits a generated folder that you never edit by hand. {small} The smallest real example has one partition and one task. {h1} Two habits save a lot of time. After any change to the declaration, regenerate, and read the summary file. {h2} And run the cheap checks before the forty-minute verification job."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "The shape of a declaration",
  "vo": "A declaration has a header, then partitions, protocols, endpoints and chains. {units} Every quantity carries its unit: cycles, ticks, milliseconds, kilobytes. {head} The header names the board, the profile, how long the application runs, where the safe state is, and the size of the event log. {part} Each partition names its level, its crate, its memory sizes, its three responses, and the peripherals it owns. Inside it go resources, per-task state, signals and tasks. {err} And every mistake is reported at the exact place, naming the rule it breaks."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "One Partition, one Task",
  "vo": "Here's the smallest real application. The header targets QEMU, runs for a hundred milliseconds, and then calls halt. {part} One partition, main, at level C, with thirty-two kilobytes each of code and RAM, a four-kilobyte stack, and its three responses. {state} One piece of per-task state: a counter. Only tick touches it, so it survives between Jobs, and needs no lock. {task} And one task: every ten milliseconds, a ten-millisecond deadline, a one-millisecond budget, lowest priority. {unit} Leave off a unit, and the error points at that number. A bare ten that meant milliseconds to you, and ticks to the generator, is exactly the kind of bug this whole project exists to stop."
 },
 {
  "id": "F34",
  "ch": 10,
  "ti": "The body, and a safe state that checks itself",
  "vo": "The partition crate pulls in its generated manifest, and defines one function per task. {cx} The body gets a context holding exactly what the declaration gave it: here, just the counter. It adds one, saturating, because the prover will ask that nothing overflows, and prints a T. {halt} The system crate supplies the safe state. It peeks at the counter, prints a marker, and exits with success if there were exactly ten Jobs. {count} It runs privileged, after every partition has stopped. Count the Jobs, and compare with what the schedule predicts: every example checks itself this way."
 },
 {
  "id": "F35",
  "ch": 10,
  "ti": "Wiring it in",
  "vo": "The binary crate has no code of its own: just a use of the kernel's entry crate, and a build script that points the linker at the generated files. Copy it from the smallest existing app. {five} Then five small edits wire it into the workspace. Add the crates, register them, give them a QEMU feature, add one feature to the kernel's entry crate so it binds your application, and turn that feature on. {pattern} The existing apps show the pattern. Expect to adjust a name on the first build."
 },
 {
  "id": "F36",
  "ch": 10,
  "ti": "Read the summary, run it, and pause and try",
  "vo": "Generate, and read the summary. Everything you wrote in milliseconds has become an integer: ten milliseconds is two hundred and fifty thousand ticks of a twenty-five megahertz time base. {run} Run it, and you get ten T's, the safe-state marker, and a clean exit. {pause} Your turn. Change the period to seven milliseconds. How many T's now? {rev} Releases at zero, seven, fourteen, all the way to ninety-eight. Fifteen. {more} Shorten the run to ninety-five milliseconds at the old period, and it's ten again. And delete the budget, and the error tells you that every required attribute is declared up front."
 },
 {
  "id": "F37",
  "ch": 11,
  "ti": "What the manifest gives you",
  "vo": "Open the generated partition file once. It's about seventy lines, and it removes most of the mystery. {mods} It defines a context type per task, read-only state for the safe state, resource handles, type-state modules for endpoints, the board's clocks, and the Job wrappers the kernel calls. Those last ones aren't for you. {api} From a body, you can use per-task state, the time base, a millisecond converter, debug output, and memory-mapped I/O inside your own windows. {none} There's no sleep, no wait, no timer and no wall clock. Periodic behaviour comes from declaring a periodic task, and nothing else."
 },
 {
  "id": "F38",
  "ch": 11,
  "ti": "Busy for 3 ms, and what you can't write",
  "vo": "To be busy for three milliseconds, loop on the time base. But every loop also needs a bound the lint can see, or it has no worst-case time. {bud} Now the one-millisecond budget is too small. On QEMU nothing happens, since budgets aren't enforced. On the board, the kernel cuts the Job after one millisecond, and the counter never moves. Raise it to four. {cant} And here's what you can't write, with the error you get for each: an async function, keeping a lock's reference, locking twice, a static mut, an endless loop, recursion, and a task with no priority. {drift} And if the generated folder has drifted from the declaration, the check command tells you."
 },
 {
  "id": "F39",
  "ch": 11,
  "ti": "The timing contract",
  "vo": "Each timing attribute is a promise with a consequence. A release inside the M-I-T is deferred, and too many in a row is a fault. The offset just spreads releases out. A missed deadline triggers the deadline response; an exhausted budget, the overrun response. Priorities can be shared, and the earlier release goes first. {contract} The same numbers feed the analysis, so they're the contract between your application and the proof. {board} On the board, every slice of a Job counts against its budget, even its calls into the kernel. The demo's budgets went up after the first measurements."
 },
 {
  "id": "F40",
  "ch": 11,
  "ti": "Two Tasks collide",
  "vo": "Add a second task, slow, every twenty-five milliseconds, with three milliseconds of work, below tick. With an offset of five, slow runs from five to eight, and no tick lands inside it. {eight} Move it to eight, and tick's release at ten lands in the middle of slow's Job. Tick has the higher priority, so it preempts, and the terminal shows a T between slow's start and end markers. {swap} Swap the priorities, and the T moves after the S: one millisecond late, still well inside its deadline. {hand} By hand, tick's response time is one. Slow's starts at three, becomes four with one tick, and stays at four. {bud} Give slow a two-millisecond budget, and QEMU still runs clean. On the board, the Job is cut, and the closing S never prints."
 },
 {
  "id": "F41",
  "ch": 11,
  "ti": "The event log, and where the Analyzer fits",
  "vo": "The kernel keeps a log of events, and the safe state can walk it. A clean run has exactly two: the operating time ended, and the safe state was entered. {kinds} These are the kinds you'll meet most often. {miss} Give slow a two-millisecond deadline, and there's a deadline miss for each of its four releases. Make misses stop the partition, and you get one miss, then a stop, and tick's counter freezes too. {verify} The verification job runs the Analyzer on the same numbers, and fails if any response time is longer than its deadline. {block} Blocking comes from Critical Sections: a long one in a low task is a deadline problem for a high one. In the demo, sensor's eight-millisecond section once put control exactly at its ten-millisecond deadline. It's five milliseconds now."
 },
 {
  "id": "F42",
  "ch": 12,
  "ti": "Declaring Resources, and lock as a closure",
  "vo": "Here are two resources, a signal, and three tasks. Alpha uses both resources and raises the signal; beta uses the state; and gamma is released by the signal. {ceil} The generator computes each ceiling from the tasks that use it. Both come out at seven. {lock} In the body, lock takes a closure, and the closure is the Critical Section. The lock is a kernel call: it checks that this task declared the resource, raises the bar, runs the closure, and lowers the bar again. {nest} Lock the same resource inside its own closure, and you get a borrow error at compile time, not a deadlock at run time."
 },
 {
  "id": "F43",
  "ch": 12,
  "ti": "The ceiling at work",
  "vo": "Let's watch the ceiling work, side by side with a mutex. Beta takes the shared state at nine. Alpha is released at ten, and a middle task, mid, at eleven. {mutex} With a mutex, alpha blocks on the lock, mid barges in and runs for five milliseconds, and alpha finishes at eighteen. {srp} With the ceiling, neither alpha nor mid may start while beta holds the state. Beta unlocks at twelve, alpha runs at once and finishes at thirteen, then mid runs. {block} Alpha's blocking is two milliseconds, whatever mid does. The demo counts these moments as blocked releases. {inv} A resource can also carry an invariant, for the prover to check later."
 },
 {
  "id": "F44",
  "ch": 12,
  "ti": "Signals",
  "vo": "A signal is the software way to release a sporadic task. Alpha calls raise, and gamma is released. {when} If gamma is more urgent than alpha, it runs at once. If it's less urgent, it runs after alpha's Job ends. {defer} Raise inside gamma's M-I-T, and the release is deferred: raise returns false, so the raiser knows, and the log records it. Too many in a row, and the partition's fault response fires. {demo} In the demo, control raises every thirty milliseconds, against echo's twenty-millisecond M-I-T, so every raise is accepted. Raising every ten milliseconds against a five-millisecond M-I-T is fine too. Make it fifteen, and some raises are deferred."
 },
 {
  "id": "F45",
  "ch": 13,
  "ti": "An interrupt-released Task",
  "vo": "A partition lists the peripherals it owns. Each becomes a window in the memory protection unit that only that partition can reach, and the kernel owns the rest. {own} Here, part one owns the dual timer, a four-kilobyte window, and pulse is bound to its interrupt, with a fifteen-millisecond M-I-T. {intake} When it fires, the kernel's intake handler takes it, timestamps it, masks the line, checks the M-I-T, and releases pulse. {ack} The Job acknowledges the event in the timer itself, because the kernel knows nothing about the timer's registers. The timer ticks every eighteen milliseconds, longer than the M-I-T, so every event is accepted."
 },
 {
  "id": "F46",
  "ch": 13,
  "ti": "Too often, and why 15 ms",
  "vo": "Make the timer fire every ten milliseconds, faster than the M-I-T, and events start getting deferred. Pulse runs less often, and every other task keeps its deadlines. That's the kernel protecting the system from a peripheral that fires too often. {why} So why does pulse, whose Job takes well under a millisecond, have a fifteen-millisecond deadline? Because sensor, above it, can run for several milliseconds first, with its section held, and control can land twice. {tried} Two milliseconds gave a miss every time they met. Ten made the Analyzer reject the set. {today} Today's analysis gives about twelve point eight milliseconds, on placeholder timing: under fifteen. Response-time analysis is telling you the deadline you can actually promise. On the N-R-F fifty-two eight-forty board, the same task is released by a pin edge instead."
 },
 {
  "id": "F47",
  "ch": 13,
  "ti": "A second Partition, and a stray write",
  "vo": "A second partition is just another partition block, with its own crate, its own manifest and its own memory. Partitions share nothing; the only way across is an endpoint. {write} So when a task in the level-B partition writes to the timer that part one owns, {fault} it hits a wall. The fault is charged to the writer, its own response applies, and part one carries on as if nothing happened."
 },
 {
  "id": "F48",
  "ch": 13,
  "ti": "A plain Endpoint",
  "vo": "Here's a real endpoint, from control to log. {flow} Control sends its count every ten milliseconds, and log drains up to four messages every forty. Four messages pile up between drains, so a capacity of four is exactly enough. {cap2} Make it two, and two sends a period are refused. Control is never delayed: it just learns its message wasn't taken. And if the other side restarts, it's told that too. {val} Because this channel can carry data from level C up to level A, the receiving role names a validation function, and a rejected message counts as a fault of the sender."
 },
 {
  "id": "F49",
  "ch": 13,
  "ti": "A Protocol in code",
  "vo": "Here's the Ping protocol in code. Each Job takes the role's state out of its slot, does one step, and stores the next state back. In state zero, send a request. On success, you hold a state-one value. On failure, the state-zero value comes back inside the error, so nothing is lost. In state one, try to receive. A reply takes you back to zero. An empty box or a bad message hands state one back. And if the other partition restarted, the conversation starts over. {store} Every arm ends in a state that gets stored, and b mirrors it. Use a state twice, or call a method it doesn't have, and it won't compile. Forget to store it, and the kernel logs a protocol violation."
 },
 {
  "id": "F50",
  "ch": 13,
  "ti": "Starting from a skeleton",
  "vo": "You don't have to write that match from nothing. The generator also writes a skeleton for every role: an arm for every state, every message, and every way a step can fail, with a to-do wherever the decision is yours. It compiles as it stands. {fill} Copy it, and fill in the to-dos one at a time. Every error arm stays as generated. {copy} No build reads the skeleton folder, and it's rewritten on every change. So when the protocol changes, the fresh skeleton shows you which states your copy now has to cover. {more} The same machinery handles three-party protocols, gating one role on another, and chain deadlines."
 },
 {
  "id": "F51",
  "ch": 14,
  "ti": "The demo",
  "vo": "The demo puts everything together: three partitions at three levels, seven tasks, shared resources with invariants, a signal, a timer-driven task, a floating-point task, a DMA request, five endpoints, and an end-to-end deadline. {tasks} Here are the seven tasks, by priority. {rm} The priorities are rate-monotonic, with sporadic tasks slotted in by their M-I-T, and one deliberate exception: pulse sits below sensor, on purpose. {resp} The most trusted partition may finish an overrunning Job; the others are cut off. Every message travelling upward is validated. And nearly every number in this declaration was changed at least once, after a measurement or an analysis."
 },
 {
  "id": "F52",
  "ch": 14,
  "ti": "The run, decoded",
  "vo": "Now the letters make sense. Each one is a Job finishing: A is control, E is echo, B sensor, D pulse, F filter, C log, and G sampler. {zero} At zero milliseconds, control, filter, log and sampler all run, in priority order. Then control again, at ten. {count} The safe state checks every counter against what the schedule predicts: twenty control Jobs, nine blocked releases, eight filter Jobs, and more, ending in R-S-K OK. {flood} And with the flood option, every reply is invalid. The lower partition is rejected and restarted, again and again, and control keeps every deadline. That's temporal partitioning, made concrete."
 },
 {
  "id": "F53",
  "ch": 14,
  "ti": "The Analyzer's verdict",
  "vo": "Here's the Analyzer's verdict on the most urgent task, control. Its own work, the blocking from sensor's critical section, and the kernel's overheads come to two hundred and forty-nine thousand seven hundred cycles, against a deadline of two hundred and fifty thousand. {slack} That's three hundred cycles of slack: twelve microseconds. It passes, at eighty-nine percent utilisation. {stamp} But notice the stamp. These are placeholder timings. The real numbers come from measuring the hardware. {where} The report is filed with the rest of the evidence, and you can rerun the Analyzer by hand."
 },
 {
  "id": "F54",
  "ch": 14,
  "ti": "On the hardware",
  "vo": "The same declaration has a board variant for the N-R-F fifty-two eight-forty, generated into its own folder. {rig} A rig of two or three development kits and a logic analyzer drives it. {modes} It can flash and run, measure release latency against a stimulus board, inject faults, check isolation, and measure the kernel's own costs. {rec} Those measurements become the records the Analyzer reads. And the isolation suite is worth knowing about even without the hardware: every partition tries every forbidden access, to every other partition and to the kernel, and each one must fault."
 },
 {
  "id": "F55",
  "ch": 14,
  "ti": "The verification job",
  "vo": "The full verification job takes about forty minutes. It runs the static checks, the builds, the tests, the kernel proofs in Verus and Kani, the Creusot proofs of every task body, the Analyzer, and the QEMU run, writing one piece of evidence per step. {first} Do the cheap checks first, and never run two at once: they share a working tree and a proof session. {panic} For your own bodies, the prover asks for panic freedom: no overflow, no out-of-bounds index, no failing unwrap, and every loop terminates. Four habits get you there: saturating arithmetic, loop invariants and variants, contracts on lock closures, and the generated helpers, which carry contracts of their own. {member} Each partition and configuration is its own proof member, so you can prove one at a time."
 },
 {
  "id": "F56",
  "ch": 15,
  "ti": "The event log",
  "vo": "Here's the event log on one card, if you want to pause and keep it: every kind you're likely to meet, and when the kernel raises it. {acc} The safe state reads it through four accessors: the length, and each event's kind, task and partition."
 },
 {
  "id": "F57",
  "ch": 15,
  "ti": "When something goes wrong",
  "vo": "And here are the twelve things most likely to go wrong, each with what it means and how to fix it. A rule number points you to its rationale; a missing attribute or unit is one edit away. {gen} Stale generated files need a regenerate. A borrow error on a nested lock means: read the value out first. And when the lint rejects a static, declare state or a resource instead. {run} If QEMU exits with no report, run it through the QEMU command. A memory fault on a write means the peripheral isn't yours. {proof} A proof that fails on a plus or a divide wants saturating arithmetic. An Analyzer failure on a short task is usually its blocking term. And when the board counts fewer Jobs than QEMU, compare the budget with the measured worst case. Pause on this one if you're about to start."
 },
 {
  "id": "F58",
  "ch": 15,
  "ti": "Where to go next",
  "vo": "To go further, the repository has the design decisions, the requirements, the profile with each rule's rationale, the verification plan, and a matrix from requirement to code to evidence, plus the demo's fully commented declaration. {bg} For the theory, there's Burns and Wellings, the original response-time papers, Baker on the stack resource policy, the multiparty session-types paper, and the Ada reference manual's Ravenscar section. {next} And three experiments to try next: a chain deadline across the telemetry endpoint; the resource example in a level-B partition, with an injected long Job; and a third partition, joining through a three-party protocol."
 },
 {
  "id": "F59",
  "ch": 16,
  "ti": "Never late",
  "vo": "Restrict the program until it has a model. {model} Let the interrupt controller schedule, let the ceiling replace the mutex, and let the M-P-U and the budget build the walls. Then generate everything from one declaration, and check it all again, independently. {cmds} Before you push anything, run the four cheap checks. {title} That's how you build software that can show it is never late."
 }
];
