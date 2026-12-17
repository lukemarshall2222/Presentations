// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Checked Twice";
export const SLUG = "checked-twice";
export const CHAPTERS = ["Cold open","The proof setup","The rig setup","The map","The Kernel's logic","Time","Faults and the safe state","Walls in memory","Down to the metal","Messages, protocols and the API","From declaration to binary","The deadline theorem","Proofs about applications","Keeping the proofs honest","What no proof covers","The guarantees"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "How do you know?",
  "vo": "IronOxide is a small Rust kernel for a Cortex-M4 microcontroller, and it exists to make one claim: every job finishes within its bound. {pyr} That claim stands on hundreds of smaller ones. That the right task runs. That a lock is always released. That this register means what the code thinks it means. {tools} No single tool can check them all. Some are checked by provers on the source, some on the compiled code, some by programs that read the finished binary, and some can only be measured on real boards. {title} This video is about which is which, how each check works, and what is still assumed. In short: how do you know?"
 },
 {
  "id": "F02",
  "ch": 1,
  "ti": "The Ladder of Levels",
  "vo": "A proof is always a proof about some text. Picture five levels. At the bottom, the chip itself, and the binary it runs. {mid} Above them, the compiled code, and the Rust source you wrote. {top} And on top, the specification: what you meant. {crack} Between the compiled code and the binary sit the compiler's back end, the assembler and the linker. Different tools read different levels, so each catches what the others can't see."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Verus: a contract on the source",
  "vo": "Verus is a verifier for Rust. Next to a function, you write what it guarantees. Here, the function that places a new job's stack frame. {ens} If it returns a frame, the frame is eight-byte aligned, at or above the stack's bottom, and fits below the floor. If it returns nothing, one of three stated reasons holds. {smt} Verus turns that into logic problems for an S-M-T solver, Z3, and proves it for every possible input, not a sample of them. {free} And without being asked, it also proves that no arithmetic overflows, no index goes out of range, and nothing panics."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Ghost code, and one invariant for the whole Kernel",
  "vo": "The contract is ghost code. It exists for the proof, {erase} and it's erased from the program that runs: what runs is the same text, minus the ghost parts. {inv} The kernel also carries one big invariant: a statement every kernel function needs on entry, and must restore on exit. {clause} So adding a line to it proves that line of every state between calls. Like this one: in the safe state, nothing is released."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Models, and what is trusted",
  "vo": "Verus can only read Rust. So whatever isn't Rust gets a model: the interrupt controller and the memory protection unit, the assembly stubs, the history of a run. The code is proved against the model. {trust} At the very bottom, a few functions are a single register access or a single instruction, and no Rust proof can see inside them. Their contracts are trusted: stated, and assumed. {reg} Each one is listed in a register, and the build's check fails on any that isn't. {count} In all, Verus verifies twelve hundred and forty-seven items, across four crates."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Aeneas: from the compiled crate to Lean",
  "vo": "The second route starts from what the compiler made. The crate is compiled, ghost code already gone, to the compiler's mid-level form. {pipe} A tool called Charon extracts it, and Aeneas translates it into pure definitions in Lean. {lean} Lean then checks theorems about those definitions. {assist} Lean is a proof assistant: a person writes the proof step by step, and Lean's small kernel checks every step. So these theorems are about the code as compiled, not about the text Verus read."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "A theorem about the compiled code",
  "vo": "Here's one of them. Read it in plain words. {if} If the compiled release function succeeds, for a periodic task with nothing pending, outside the safe state, {then} then the only change it makes is that the task is now pending. {total} Even \"this function returns for every input\" is a theorem here. That means no overflow, no bad index and no panic, now on the compiled code."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "What Lean adds",
  "vo": "Lean also does things that are awkward in Verus. It proves things about whole runs, by induction: the deadline theorem lives here. {cls} It takes the hardware's contract as a parameter, and builds it from proven parts where it can. {mach} It has a model of the processor's instructions, so the assembly stubs are proved from the bytes in the linked binary. {two} And because Verus and Lean both prove the kernel's functions, from different text, a slip would have to happen twice. {land} So Lean covers the compiled code, and reaches down to the binary for the stubs."
 },
 {
  "id": "F09",
  "ch": 1,
  "ti": "Creusot: proofs about application code",
  "vo": "Application code is proved with Creusot. Here's a contract on a pacemaker's pacing step: if the chamber's report is still unconfirmed, the step leaves the state unchanged. {why} Creusot translates the code to Why3, which splits it into goals for S-M-T solvers. {twice} Every goal is proved twice: once using only Alt-Ergo or Z3, and once using only C-V-C five or C-V-C four. A bug in one solver can't pass a goal on its own. {api} The kernel calls an application makes are trusted contracts on this side. The kernel's side of them is proved with Verus."
 },
 {
  "id": "F10",
  "ch": 1,
  "ti": "Kani: every input, bit for bit, at one size",
  "vo": "Kani is a bounded model checker. In a harness, \"kani any\" stands for every possible value at once. {cbmc} The compiled function becomes one large formula, and a solver called C-B-M-C searches it for a counterexample. It finds none. {bits} Kani is bit-precise, and it checks the compiled code, but only at the sizes of one configuration. So here it's a second check of what Verus proves for every size, and the first check of bit encodings, like the words that program the memory protection unit."
 },
 {
  "id": "F11",
  "ch": 1,
  "ti": "Three more ways a claim is held",
  "vo": "Three more ways a claim is held. Some claims are about one binary, not every input: this image is the configuration, no stack overflows. For those, a checker that is itself proved correct reads the binary at build time, and the build fails on \"no\". {rule} Some claims are kept by the compiler: lock the same resource twice, and the program doesn't compile. {mut} And to show a proof says something at all, the project plants bugs that a named proof must catch. Nine hundred and fifteen of them."
 },
 {
  "id": "F12",
  "ch": 1,
  "ti": "The Ladder, so far",
  "vo": "That's the proof side. Verus and Creusot on the source, Lean and Kani on the compiled code, checkers and the stub proofs on the binary. {chip} And nothing on the chip. None of this reaches the silicon. For that, there's a bench."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "The bench",
  "vo": "The rig is three N-R-F fifty-two eight-forty development boards, each on a J-Link debug probe to the host. {la} And a logic analyzer, with eight channels. {stim} The target board runs the application under test. The stimulus board drives pulses into it: its pin is wired to an input that releases the sporadic task, pulse. {trace} Every pulse job toggles a response pin, which the analyzer records, along with a mirror of the stimulus. {units} One number for later: the chip runs at sixty-four megahertz, so sixty-four cycles are one microsecond."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "One run, one command",
  "vo": "A run is one command. {build} It builds the application for a named variant of the declaration, and checks the binary with the same verified checkers. {flash} It flashes it, reads the flash back and compares the hash with the build manifest, so the board runs exactly what was built. Then it runs. {read} Afterwards it reads the kernel's own records out of RAM over the probe: an event log, a ring of the last five hundred and twelve kernel entries, the release timing, the budget accounts. A judge, written in code, turns those and the analyzer's capture into steps. {rep} And out comes a report, each step judged by code, not by someone squinting at a trace."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "What the rig is for, and the caveat",
  "vo": "So the rig covers the bottom shelf. {jobs} It has two jobs: test, rule by rule, that the chip behaves like the hardware model the proofs assume, and measure every time the deadline theorem takes as given. {cav} One caveat, said once and kept on screen. The kernel's code changed after the last of these runs: a refused receive, the safe state, the D-M-A write service, deadline and budget events in the safe state. Every result you'll see is from the binary before those changes."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "The map",
  "vo": "Here's the system, as a map. The kernel's logic: the scheduler, the time base, the intake of sporadic events, budgets and the health monitor. Memory, and its protection. {arch} Under them, the architecture layer: entry code, drivers and assembly stubs, sitting on a model of the hardware. {msg} Message channels and protocols, and the A-P-I applications call. {gen} The generator that turns one declaration into tables, and the checkers that re-read the binary. {an} The analyzer that bounds response times. {app} And two applications: a demo, and an experimental pacemaker. {card} For each part we'll see what is proved, by what, and what the rig adds, as cards like this one: the claim, how it's held, and what it assumes."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Nothing goes wrong in any function",
  "vo": "Start with the kernel's logic: the scheduling code, with no hardware and no assembly in it. It's the most thoroughly proved part. {verus} Verus checks every function for overflow, bad indexes and panics, and that each keeps the invariant: three hundred and fifty-three items. {lean} Lean proves, on the compiled code, that each function returns. {kani} And Kani runs seventeen harnesses at the demo's sizes. {card} So no kernel function overflows, indexes out of range or panics, and every one keeps the invariant."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "The right Job runs",
  "vo": "Next, the scheduler. The task dispatched is always the one the selection function returns, and it's eligible to run. {lock} Here, L is released, runs, and locks a resource, so the ceiling rises. {h} H is released now, and waits: blocked once, by one lower critical section, and never more. {order} Then H runs, M runs, and L resumes last: preempted jobs come back last in, first out. {fns} Each of these is a postcondition of a scheduler function in Verus, and proved again on the compiled functions in Lean. {cards} Three claims, two provers each."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Over a whole run",
  "vo": "A claim about one call isn't a claim about a run. So take a whole run: lock A, lock B, unlock B, unlock A. {rest} Every unlock restores exactly the ceiling its matching lock found. {how} Verus proves this with lemmas over a ghost history of the run; Lean proves it by induction over the run of the kernel's own functions. {cards} So the ceiling is always restored, and the system never deadlocks. The only thing assumed is what the boot already checks."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Pause: why prove it twice?",
  "vo": "A question to try. Every kernel function is already proved, by Verus, to return. Why prove the same thing again, in Lean? {pause} Pause, and think it through. {ans} The two proofs read different text. Verus reads the source. Lean reads what the compiler made of it. A mistake would have to slip past both, and each is checked by a different kernel."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Boot validation, and the smoke test",
  "vo": "Two smaller results. A configuration the boot's validation accepts is well formed. {maps} And the kernel's slot tables, channel indexes and event log each behave exactly like an abstract map or sequence. {smoke} Then the first touch of the rig: the self-test. It finds the boards, reads the flash back against the manifest, and sees the kernel boot and count pulses."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Releases that do not drift",
  "vo": "Time. If each release were a little late, the error would add up. Instead, a periodic task is released at its offset plus a whole number of periods, exactly. No drift. {sweep} And when the timer fires, the kernel's sweep visits every slot, and serves only the ones that are armed and due. {cards} Verus states it in the timer function's postcondition; Lean proves the sweep reaches every slot, on the compiled code. {not} One thing is carefully not claimed: that nothing is due when the sweep ends. A handler may arm a slot the sweep has passed, and then the hardware simply fires again."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "A 64-bit clock from a 32-bit counter",
  "vo": "The hardware counter is thirty-two bits wide, and it wraps. The kernel's instant doesn't. {card} The kernel keeps a sixty-four-bit instant that is the true count of ticks across every wrap, proved in Verus and in Lean, assuming two readings are never a whole counter period apart. {arm} And that assumption is proved as well: after every entry, the kernel has a housekeeping compare armed within two million ticks."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Sporadic arrivals cannot flood",
  "vo": "Sporadic tasks are released by events, and events can come in storms. Here, an edge every three milliseconds. {mask} The kernel accepts a release only when none is held, and a whole minimum inter-arrival time has passed since the last. Then it masks the line for that long, so edges inside the window bounce off. {card} And the number of intakes is bounded. That's a clause of the kernel invariant in Verus, and a theorem on the compiled code in Lean."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "Budgets and deadlines",
  "vo": "Budgets. Time is charged only to the job that's actually executing, so when L is preempted, its meter freezes. {over} When L's budget hits zero, the overrun is detected, and reported once per job, not over and over. {cards} And an armed deadline slot always belongs to a task with a release pending, or a job in progress. One thing is trusted here: the single read of the cycle counter."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "On the rig: release timing",
  "vo": "On the rig, the release-timing test runs for three minutes, or for an hour, with the stimulus pulsing and D-M-A transfers loading the bus. Both runs pass. {lag} In the hour run: eight hundred and twenty-three thousand periodic releases, every one at its nominal instant. The largest release lag was under a hundred and forty microseconds, against a bound of about a hundred and ninety-five. {pulse} Every one of two hundred thousand pulses was answered. {bars} And the longest a kernel interrupt had to wait was a hundred and nine microseconds, against its bound. {wraps} Thirteen counter wraps, all handled. The proof said the clock is right across every wrap; the hour run is where wraps actually happen."
 },
 {
  "id": "F27",
  "ch": 5,
  "ti": "The pulse that was missed",
  "vo": "That run wasn't always green. The first hour run, in November, failed one step: one pulse in two hundred thousand went unanswered, nine minutes and forty-eight seconds in, while every kernel-side check passed. {open} It was analysed, the kernel changed, and the run has passed since. But that one pulse stays on the record, as an open observation."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "Containment",
  "vo": "Faults. Picture three partitions, each with its jobs, flags, a budget account and timer slots. {fault} Now something goes wrong in one of them. {rec} The health monitor records the event first, {resp} and then applies that partition's response. A response other than the safe state changes only its own partition's tasks. Every other partition's jobs, flags, budget accounts and timer slots are exactly as they were. {card} That's proved in Verus of the functions, and in Lean for every state a run can reach."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "The safe state is really safe",
  "vo": "The safe state is where the system goes when a fault escalates, and it's proved to be safe. Nothing is pending or deferred in it. {events} A deadline or budget event that arrives there has no effect, and an entry that starts in it changes nothing. {mut} Two planted bugs that break this are caught. {card} It's carried by that invariant clause from earlier. {last} And the handlers of last resort, the code that runs when something is badly wrong, are proved to reach the safe state from any kernel state at all."
 },
 {
  "id": "F30",
  "ch": 6,
  "ti": "On the rig: corrupted boots",
  "vo": "The boot checks are tested by breaking the boot on purpose. For each case, the rig writes a mutation number over the probe and resets, and the boot corrupts one thing before its checks run. The judge requires the safe state, exactly the one matching check bit, and no task released. {c1} A wrong chip I-D, wrong priority bits, the wrong clock source, a changed priority grouping. {c2} Lazy floating-point stacking switched on. The main stack overflowing below RAM. {ok} And the untouched build has to boot normally."
 },
 {
  "id": "F31",
  "ch": 6,
  "ti": "On the rig: injected faults",
  "vo": "Fault responses are tested by injecting faults. Tasks overrun under each kind of response, touch memory they shouldn't, overrun inside a critical section, restart, stop, and finally enter the safe state. Forty-five events, recorded in the expected order. {p0} Meanwhile, the partition that injects nothing just keeps running: a hundred and ninety control jobs, exactly as expected. {find} Along the way, this test helped pin down a real bug: a stacking fault left pending behind an entry that ended a job. Two witness builds reproduced it on the rig, and then it was fixed."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "What the MPU views guarantee",
  "vo": "Memory. Each partition runs inside a view that the memory protection unit enforces. {views} Verus proves, from the layout's well-formedness, that views share nothing writable, that no view grants kernel memory or a kernel peripheral, that a read-only window isn't writable, and that nothing below a partition's stack is writable, so a stack overflow faults instead of corrupting something. {kani} Kani then checks, bit for bit, that the two hardware words programming each region encode exactly that view. {card} What's assumed is that the protection unit decides the way the hardware model says."
 },
 {
  "id": "F33",
  "ch": 7,
  "ti": "Buffers, EasyDMA, and Kernel RAM",
  "vo": "Peripherals with their own D-M-A can write memory behind the protection unit's back, so the kernel checks every transfer. A request is granted only for the owner's permitted buffer. {cards} That's proved in Verus, and checked bit for bit by Kani. The D-M-A write service reaches only the caller's own peripheral, and never a pointer or count register; four planted bugs in it are caught. {ram} And a job that writes only what its view grants leaves kernel RAM untouched, so a message stored in a kernel mailbox is the one a later receive copies out."
 },
 {
  "id": "F34",
  "ch": 7,
  "ti": "On the rig: the access matrix",
  "vo": "On the rig, a task in each partition walks an access matrix: reads, writes and jumps to places it must not reach. {fault} Every attempt that has an address faults, and ends the job; the ones this configuration has no such window for are skipped. No walker survived. {dma} Five bad D-M-A requests are refused, and two good ones accepted. {foot} And one hardware fact the proofs assume is measured directly: a D-M-A transfer into a sixty-four-byte buffer with eight-byte guards on both sides, at three bit rates, and on a second peripheral. The guards are never touched."
 },
 {
  "id": "F35",
  "ch": 8,
  "ti": "Entry cores over a hardware model",
  "vo": "Now the layer where Rust meets the hardware. Every way into the kernel, a supervisor call, an interrupt, the time base, a fault, the boot, has an entry core, and each is proved in Verus over a model of the hardware: four hundred and eighty-nine items. {left} After every entry, the priority mask is the value the kernel's state calls for, the one vector pended is the selected task's, and the memory view loaded is the dispatched job's partition's. {card} Lean and Kani check these cores again. {stack} And if a partition runs out of stack at dispatch, that's the partition's fault, not the kernel's."
 },
 {
  "id": "F36",
  "ch": 8,
  "ti": "The edge of the proofs: trusted leaves",
  "vo": "Follow the calls all the way down, and you reach the leaves. {leaves} Ten functions of the hardware trait, plus a plain read and write. Each is a single register access or a single instruction. Below that line there's nothing for a Rust prover to read, so each is stated as one step of the model and trusted, and each has a test on the rig. {above} Just above the line, though, everything is proved: what each driver writes to the registers, that choosing a driver for an action is exactly the model's step, and that after boot, no interrupt's priority changes and no kernel vector is ever disabled."
 },
 {
  "id": "F37",
  "ch": 8,
  "ti": "The hardware model, tested against the chip",
  "vo": "The hardware model is fifteen rules about the chip: how priorities are encoded, how the priority mask works, how the interrupt controller arbitrates, what an exception pushes on the stack, how regions are matched, how the timer compare behaves, and so on. {lem} From the model come lemmas the kernel proofs rely on. {test} That the chip really is this model can't be proved; it can only be tested. So code in the boot and in probe tasks performs each rule on the real chip, records what happened, and the judge compares. {res} Fourteen matched, none mismatched. Three have parts the rig doesn't exercise, and the fifteenth, the D-M-A footprint, is the measurement we already saw."
 },
 {
  "id": "F38",
  "ch": 8,
  "ti": "The assembly stubs, proved from the binary",
  "vo": "The assembly stubs switch from one job to another. A resumed job must get back exactly its registers, its stack pointer and its control state. {bin} This is proved in Verus against a model of the stubs, and then, in Lean, from the machine code itself: the halfwords of the linked binary are decoded by a model of the processor's instructions, and every path through each stub is shown to reach the state the model says. {card} No exception can split a stub, and the kernel is never re-entered from a kernel section. What's assumed is that the instruction model is the processor's, which a test checks against two emulators. {cmp} And any binary can be compared against the proved one."
 },
 {
  "id": "F39",
  "ch": 8,
  "ti": "Reset, and checksums",
  "vo": "Two quick ones. From the reset's very first action until the start clears it, interrupts stay masked, and time zero comes only after a boot that passed its checks. The link checker also confirms, in each binary, that the reset handler masks interrupts first. {crc} And the kernel's checksum and the config checker's checksum compute the same C-R-C of the same stated image, both proved against one Lean definition."
 },
 {
  "id": "F40",
  "ch": 9,
  "ti": "Endpoint services",
  "vo": "Partitions talk through kernel-owned mailboxes. {send} An accepted send appends at the back; {recv} an accepted receive takes the oldest message, and delivers all of it. {ref} A refused send or receive leaves every channel exactly as it was. {stop} And if a partition is stopped or restarted, its channels are emptied, and its peers are told. {card} All proved in Verus, and again in Lean on the compiled entry cores."
 },
 {
  "id": "F41",
  "ch": 9,
  "ti": "One specification for both sides of a call",
  "vo": "When an application calls the kernel, the A-P-I packs a request word, and the kernel unpacks it. {abi} Both sides are proved against one shared specification, so the kernel reads back exactly the endpoint, role and channel the A-P-I meant, and the A-P-I reads the reply exactly as the kernel's codes mean it. {cards} The call number is only ever read from an address checked to be in flash. What's trusted is that a supervisor call really is one run of the kernel's handler, and even that is proved in Lean up to the Rust half."
 },
 {
  "id": "F42",
  "ch": 9,
  "ti": "Protocols that cannot deadlock",
  "vo": "Partitions can follow multiparty protocols: who sends what to whom, in what order. {chk} The protocol checker runs on every build. It explores every configuration the protocol can reach, and accepts it only if none is deadlocked. {card} The checker itself is proved in Verus, and again on its compiled code in Lean."
 },
 {
  "id": "F43",
  "ch": 9,
  "ti": "The type checker as a prover",
  "vo": "Some guarantees are kept by the type checker. Enter a resource twice: a borrow error. Let a reference escape its critical section, reach an undeclared resource, call an operation the protocol state doesn't allow, use a role value twice, or send a message type with padding: none of these compile. {twin} And each one has a rule-abiding twin that does. {card} A fixture workspace of twenty-one crates checks that every rule-breaker fails with its named error, and that every twin compiles."
 },
 {
  "id": "F44",
  "ch": 10,
  "ti": "The Generator's arithmetic",
  "vo": "Everything starts from one declaration, {out} which a generator turns into tables. Priority bytes, ceilings, region sizes, the conversion of times into ticks, the timer-slot plan, the lock stack's capacity. {card} Its arithmetic is proved: rounded in the safe direction, with no truncation anywhere. Three hundred and twenty-seven items in Verus, and again in Lean."
 },
 {
  "id": "F45",
  "ch": 10,
  "ti": "It refuses what it should, and says what it did",
  "vo": "Before anything is generated, the declaration passes three gates. One for the numeric conditions; one for ownership: names, peripherals, interrupt lines, resources, a gating order with no cycle; and one for the memory plan: disjoint, aligned regions inside the target's memory. Each gate is a checker proved to answer true exactly when its condition holds. {stop} A declaration that fails one produces nothing. {derive} After generation, a proved comparison checks that what was derived is what was declared, field by field. {not} What isn't proved: the parser, the error messages and the emitted text. The config checker reads the result back instead."
 },
 {
  "id": "F46",
  "ch": 10,
  "ti": "The tables, and the image",
  "vo": "The generated tables of all fourteen configurations are proved in Lean. {card} Every accessor returns, every dispatch binding names a real task and one of the board's interrupt lines, and the configuration image the checker reads is exactly the image of the configuration the kernel runs from. That last one is proved by evaluation, inside Lean's kernel."
 },
 {
  "id": "F47",
  "ch": 10,
  "ti": "Checkers that read the binary",
  "vo": "Then three checkers read the finished binary. The elf reader: every read is in bounds, and a symbol it finds has the name you asked for. {cfg} The config checker: its decoders accept exactly the encoding of what they return, and the storage, the vector table and the peripheral windows are placed as the model says. {link} And the link checker, which bounds stack use. Its decoder reads each instruction's effect on the stack pointer exactly as the Lean machine semantics executes it. When it says yes, no function's frame and no chain of calls can exceed the stack it runs on. {card} An instruction it can't read fails the build."
 },
 {
  "id": "F48",
  "ch": 10,
  "ti": "On the rig: stack painting, and a checker caught",
  "vo": "On the rig, every stack is painted with a pattern before the run, and read back after. The deepest use seen is a lower bound on the true maximum; the link checker's bound is an upper bound. They must never cross, and they don't. {night} And the checkers are checked too. In November, the nightly campaign, verification plus the hour-long runs, caught the link checker's decoder under-counting a class of stack frames by about seventeen hundred bytes. It was fixed. Each campaign so far has failed on something, and led to fixing it."
 },
 {
  "id": "F49",
  "ch": 11,
  "ti": "The Analyzer",
  "vo": "The deadline claim starts with the analyzer. For each task it solves a recurrence: its own work, plus the longest blocking, plus kernel overhead, plus the interference of more urgent tasks, each counted once per release that can land in the window. {iter} Iterate from below until the number stops changing: that's the least fixed point, and the response-time bound. {card} Verus and Lean both prove that's what the analyzer computes, that each term is as specified, and that the verdict follows. Its input readers and report text are tested, not proved."
 },
 {
  "id": "F50",
  "ch": 11,
  "ti": "The deadline theorem, in layers",
  "vo": "Now the theorem at the top of the pyramid. If the analyzer reports a task schedulable with bound R, every job of that task finishes within R. It's proved in Lean, in layers, each closer to the real machine. {l1} First, over an abstract run. {l2} Then over the kernel's own extracted functions, with the compiled input check's answer standing in for hypotheses about the input. {l3} Then over kernel entries. {l4} And finally, over a machine with the interrupt controller's pending bits, starting from reset."
 },
 {
  "id": "F51",
  "ch": 11,
  "ti": "What it supposes",
  "vo": "Flip the theorem over, and here's what it supposes. Each arrival is served within its jitter. No job needs more than its budget. Each kernel section stays within its measured bound. And the model's run follows the machine's execution. {find} That last one has a story. A proof showed that the assumption, as first written, holds for no configuration whose tasks are all sporadic. The theorem was resting on something that could never be true. So it was replaced with one stated for a single execution, and two witnesses of it were proved. {time} And notice: no time bound is proved anywhere. Every one of them is measured on the rig."
 },
 {
  "id": "F52",
  "ch": 11,
  "ti": "Pause: when a Job needs more than its Budget",
  "vo": "Try this one. The theorem supposes no job needs more than its budget. So what happens on the real board when one does? {pause} Pause, and think it through. {ans} The kernel detects the overrun, and applies that partition's response, both proved earlier. The theorem stops covering that job. And the containment proofs keep the damage inside its partition. Which is exactly what the next test checks."
 },
 {
  "id": "F53",
  "ch": 11,
  "ti": "On the rig: stress",
  "vo": "The stress test makes things go wrong on purpose. Lower-criticality tasks overrun their budgets, and the stimulus storms the sporadic task faster than its minimum inter-arrival time, for three minutes, or for an hour. {res} The protected partition doesn't notice. Control ran three hundred and sixty-six thousand jobs, the longest under eight-tenths of a millisecond, against an analysed worst case of eight point seven. The storm was cut to at most one intake per window, and every kernel figure stayed inside its bound. {fail} And the analyzer's verdict on the configuration as a whole is a fail, by design: the unprotected tasks really aren't schedulable. What the run claims is the protected partition, with a fifteen percent margin."
 },
 {
  "id": "F54",
  "ch": 11,
  "ti": "On the rig: the numbers the theorem takes",
  "vo": "The numbers the theorem takes come from one configuration built for measuring: forty thousand releases, the largest lag ninety-three microseconds, the hold ninety. {cyc} One more test checks the budget accounting itself: two tasks spin the same loop, one of them preempted, and their accounts should agree. {var} With floating point, they do. In the plain variant they don't, by twelve percent against a limit of ten: a job's account also includes kernel entries that interrupt it without a switch. That one is open, and a change to the judgement is queued. The difference per entry becomes a parameter of the analysis."
 },
 {
  "id": "F55",
  "ch": 12,
  "ti": "The demo's Partitions",
  "vo": "Back to application code, and Creusot. A resource can be declared with an invariant: here, that a flag is only ever zero or one, and every critical section that touches it must keep it so. {var} Every loop carries a variant, so it provably ends within its declared bound, and there's no overflow anywhere. {card} Twenty-six proof members cover the demo and the rig configurations, each proved under both solver pairs. The kernel calls they make are trusted on this side, and proved on the kernel's."
 },
 {
  "id": "F56",
  "ch": 12,
  "ti": "PACEMAKER: two safety properties",
  "vo": "The second application is an experimental pacemaker, built from a published pacemaker specification as an exercise in verification, not as a medical device. Its pacing step is proved with Creusot, and two properties matter most. {p1} P one: the ventricle is never paced within the upper-rate interval, so the heart is never driven too fast. {p2} P two: a pace is always pending within the escape interval, so it's never left too slow, across every change of state, and every command from the programmer. {as} Two suppositions behind them are stated, and not yet discharged for every mode."
 },
 {
  "id": "F57",
  "ch": 12,
  "ti": "PACEMAKER: more proved, one tested",
  "vo": "Also proved: the instructions each step returns are those of the pace its state has pending; a frame from the decoder really had its checksum; and only a pace a timer compare could have delivered is counted as delivered. {p8} On the hardware side, a timing property is the declared invariant of a resource, kept by every critical section. {test} And one property is only tested: that an unconfirmed chamber always has a report to come. A randomized test checks it in ten modes, and it found a real bug, now fixed: a late ventricular report could leave the atrium unpaced."
 },
 {
  "id": "F58",
  "ch": 12,
  "ti": "On the rig: a heart simulator",
  "vo": "On the rig, a second board plays the heart, and a judge written from the requirements reads the pace and sense lines off the analyzer. {rec} Single-chamber pacing across the parameter table, the inhibition window, hour-long runs in two modes, dual-chamber pacing with six hundred and thirteen paces judged against the instant each was due, the programmer link, injected faults, rate adaptation, the magnet and battery states. Every run passed, before the pacing step's last change; they haven't been repeated since. {meas} And the timings were measured: a release lag of at most a hundred and eight microseconds, and the longest response, a little over a millisecond."
 },
 {
  "id": "F59",
  "ch": 13,
  "ti": "A ✓ that means something",
  "vo": "A green check is easy to get if the statement says nothing. \"Ensures true\" always proves. {mut} So every proof here has at least one planted bug it must catch: a change to the Rust source, to a Lean file, to the generator, or to a configuration, each registered with the proof that must reject it. {count} Nine hundred and fifteen of them, every one caught. If a proof still passed with its bug in place, its statement would be shown to be empty."
 },
 {
  "id": "F60",
  "ch": 13,
  "ti": "And the rest of the bookkeeping",
  "vo": "Three more habits. Every Creusot goal is proved by two disjoint sets of solvers, and every kernel function by two provers. {reg} Every trusted item is written in a register, and the check fails on one that isn't. {cov} And the rig reruns its cases on an instrumented build, to measure which lines of the kernel the tests actually exercised."
 },
 {
  "id": "F61",
  "ch": 14,
  "ti": "What no proof covers",
  "vo": "Now the edges, all of them. {tc} The compiler, assembler and linker, the provers themselves, and the translation into Lean are assumed. That's reduced where a checker reads the binary, and where two provers prove the same function. {chip} That the chip is the hardware model is tested, one rule at a time. {time} Every timing figure is measured, not derived. And what a run supposes, arrivals and execution times, are hypotheses of the theorem. {tools} The parsers, reports and test tools are tested, not proved. {spec} And at the top: that the specification says what was meant. No tool checks that. People do, by reading it."
 },
 {
  "id": "F62",
  "ch": 14,
  "ti": "What the rig does not show",
  "vo": "And the rig has its own edges. Nothing it says is about the present binaries until the runs are repeated. Some cases no configuration produces, or the probe prevents. {worst} And above all, it never shows a worst case. Every timing figure is the largest seen in a run, not a bound. That's why the theorem takes those figures as hypotheses, and why they carry a margin."
 },
 {
  "id": "F63",
  "ch": 15,
  "ti": "The guarantees: the Kernel",
  "vo": "So here is what is proved. The kernel cannot crash. {g2} The right job runs. {g3} Locks are safe, and never deadlock. {g4} Time is kept, without drift, across every wrap. {g5} Sporadic work cannot flood the system. {g6} Budgets are enforced. {g7} And faults stay in the partition where they start."
 },
 {
  "id": "F64",
  "ch": 15,
  "ti": "The guarantees: memory, the build, deadlines, applications",
  "vo": "Memory is walled. {g9} Context switches are exact, down to the machine code. {g10} Messages and protocols behave. {g11} The binary is the declaration. {g12} Deadlines are met, for every task the analyzer reports schedulable, given the measured times. {g13} And applications meet their contracts, including a pacemaker that paces neither too fast nor too slow."
 },
 {
  "id": "F65",
  "ch": 15,
  "ti": "Checked Twice",
  "vo": "Thirteen guarantees, each with its proof, and each with its edges written down. Verus checked the code as written. Lean checked it as compiled. The checkers re-read the binary. And real boards measured the rest. {title} Checked twice."
 }
];
