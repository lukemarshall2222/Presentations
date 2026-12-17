// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Made for One Job";
export const SLUG = "made-for-one-job";
export const CHAPTERS = ["Cold open","Narrow job, tight limits","Built here, runs there","Debugging across a wire","Five resources","Factory, field, change","Principles","Prototype vs product","Before main()","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Is any of these a computer?",
  "vo": "A microwave. A car. A phone. A tag on the back of a whale. A satellite. A heart monitor. Every one of these runs software on a small chip inside. But is any of them a computer? Ask a programmer who writes server code, and even a phone counts as embedded. Ask someone who writes code for tiny eight-bit chips, and a phone has an operating system, so it hardly seems embedded at all. Two programmers, two answers. So skip the technology, and look at the job."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Purpose-built",
  "vo": "Here's a definition that skips the haggling over technology. An embedded system is a computerized system that is purpose-built for its application. The microwave, the whale tag, the heart monitor: each one is built around a single job. That one idea, purpose-built, explains almost everything that makes this kind of software hard to write. Let's see how."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The hardware is cut to fit",
  "vo": "Start with the hardware. A purpose-built system has a narrower job than a general-purpose computer, so there's less support for anything outside that job. The processor might run slower, to save battery. It might have less memory, because memory costs money on every unit. And processors only come in certain speeds, with certain peripherals. You pick the one that fits, and live with what it leaves out."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The software has limits too",
  "vo": "The software has constraints too. It may have to be deterministic: exactly the same, every time. Or real-time: always reacting to an event fast enough. It may have to be fault-tolerant. A satellite or a whale tag can't be serviced, so when one part fails, the rest keeps going, degrading gracefully. Or the opposite: stop at the first sign of trouble, and say so clearly. A heart monitor should never fail quietly. None of this makes the field backward. It solves different problems, and the most interesting work sits between the hardware and the application."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "A cross-compiler",
  "vo": "Here's the first odd thing about building one. You write source dot C on your computer, and a cross-compiler and linker build it into an image for the target processor. Then you load that image across, into the target's code space. Your own computer can't run that image: it's built here, and runs there. Vendors usually sell a cross-compiler or list the ones that work, and many larger processors use G-N-U tools such as G-C-C."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "C, sometimes C++",
  "vo": "Next, which language. Embedded compilers often support only C. Or C and C plus plus. And some embedded C plus plus compilers implement only a subset of the language. Multiple inheritance, exceptions and templates are commonly missing. Other languages are growing in popularity, but C and C plus plus remain the most common. So expect C, sometimes C plus plus, and sometimes not all of C plus plus."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "The device is an object",
  "vo": "The language matters less than the ideas. Encapsulation, modularity and data abstraction work in nearly any language, plain C included, and they give you a design that's robust, maintainable and flexible. From outside, the whole device is itself an object in a larger system. A remote control talks to a smart TV. Controllers run a factory. An airbag sensor sits inside a car. So design inside the device the same way, but don't follow every object-oriented rule to the letter. Embedded systems get pulled in many directions, so balance the software's goals against the system's."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Debugged across a wire",
  "vo": "Debugging is split across machines too. A cross-debugger on your computer can stop the code, step through it, show variables and reset the processor. It talks to the target over a debug interface, often called jay-tag whether or not it is that standard, or S-W-D. On the chip, that takes hardware support, which costs resources, so some processors offer only part of it. The box on the wire is the debug probe, also called a programmer, an in-circuit emulator, or a jay-tag adapter. It's specific to a processor family, so last project's probe may not work on this one. Many systems also print debug messages out of a spare serial port, to a terminal on your computer. On a desktop, all this is one machine. Here, code is built on one machine, runs on another, and is debugged across a wire."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "A breakpoint in RAM",
  "vo": "Now, breakpoints. Say your code sits in ram. You put a breakpoint on a line. The debugger reaches across the debug interface, and writes a stop-here instruction into the code, in place of that line. When the processor gets there, it halts, and you can look around. In ram, the debugger can simply edit the code."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Pause: a breakpoint in flash",
  "vo": "But usually your code doesn't run from ram. It runs from flash, which can't simply be rewritten. Can the debugger still set a breakpoint by writing stop here into it? No. Flash can't be patched the way ram can, so the stop-here trick doesn't work."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The hardware breakpoint",
  "vo": "So the chip does it in hardware. The debugger loads the breakpoint's address into a register in the debug support: a hardware breakpoint. As the processor runs, it compares each address it's about to execute with that register. No match, keep going. Match, halt. That comparison is real hardware, and hardware costs, so there are only a few of these registers, often just two. Set a third breakpoint in flash, and there's no register left for it."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Watching changes the timing",
  "vo": "There's a catch with watching. Attach a debugger, and the timing can change. Add a print-f to send messages out of the serial port, and it changes again. Take the print-f out, the timing snaps back, and a bug appears that wasn't there before. Some bugs only show up while you watch, and some only once you stop. So add to the list: make the software debuggable, even in a slightly hostile place, and design that in."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Five things you'll run short of",
  "vo": "Purpose-built also means leaving out every resource the job doesn't need, so there are five things you'll always be short of. Memory: the ram your variables live in. Code space: the rom or flash that holds your program. Processor cycles: how much work the chip can do. Power, which on a battery means battery life. And peripherals, the hardware blocks built into the chip. Each one was chosen small, to make the device cheaper, smaller or longer-lasting."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pay for one with another",
  "vo": "To some extent, you can trade them. Spend code space to save cycles: larger code that runs faster. Or spend speed to save power: run the processor slower, and the battery lasts longer. To a point, you can pay for one resource with another."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Pause: no serial port",
  "vo": "Here's a chip with timers, a converter and plain input-output pins, but no serial port, and your product needs one. What can you spend to get it anyway? Pins and processor time. The software wiggles two input-output lines itself, bit by bit, to make the serial signal. It works, but it eats cycles meant for something else. So you can trade, but every supply is still limited. Resource constraints are one of the most pressing challenges in embedded work."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Bench, factory, field",
  "vo": "Embedded software also lives a harder life. On the bench, during board bring-up, you often can't tell whether a bug is in the hardware or the software. Your software can even damage the hardware, and what you learn about one board may not carry over to the next. In the factory, the device must be made at a reasonable cost and reproduced faithfully, and supporting that is part of the software's job. In the field, a consumer bug ships into millions of homes. In medical or aviation products, a bug could be catastrophic, hence all the paperwork. And a monitoring unit in a volcano's caldera may never come back at all. Embedded software ships inside an object, and the object goes somewhere."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "The destination keeps moving",
  "vo": "The hardest constraint of all is change. Product goals change over a project's life, so the destination keeps moving. Early on, you hack something together. Later, you build infrastructure for debugging, robustness and flexibility: logging, tests, a way to update. Each piece costs development time, ram, code space and cycles, so you decide what you can afford. And a system built for exactly one job may not bend when the job changes. So get out your crystal ball: predict which constraints will bite later, and design for the likely paths."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "A puzzle that keeps changing",
  "vo": "So how do you build something that holds up? Picture a jigsaw puzzle whose pieces fit only one way. Force a piece, and the picture isn't what's on the box. And this puzzle has a time dimension: conception, prototyping, bring-up, debugging, testing, release, maintenance, and round again. There's no final version shipped at the end. The code has to keep fitting as the project goes round this loop, for its whole life."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Cut where things change",
  "vo": "The first tool is modularity. Split the functionality into subsystems, each with its own hidden data. Then encapsulate: put interfaces between them, so they know as little about each other as possible. Now swap the sensor. Only the module directly above it changes; everything above the interface stays put. That's loose coupling: change one area, and trust the others won't break. Where should you cut? Where things can change independently. The hardware often shows you: a sensor talking over a communication channel is two physical things, so make it two modules."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Tests, and comments for future you",
  "vo": "Separate modules can be tested. A bug caught before release is a gift. The earlier you find it, the cheaper the fix, so think about testing while you write the code. Tests improve it, and document it. Comments matter for the same reason. This one, increment the index, says nothing the code doesn't. Write for yourself a year from now: someone with your brains, who has forgotten the clever trick. Say what the code does and why, not how."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Optimise last",
  "vo": "And resist the urge to optimise early. Here's where the time goes, function by function. Polish a tiny function that rarely runs, and the total barely moves. The big, frequently called function is where the cost is. So make the features work, and test them. Then measure, find the big consumers, and only then make them smaller or faster, as needed."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "It already works",
  "vo": "A familiar story: it already works on an Arduino, or a Raspberry Pi Pico. Press the button, and the L-E-D lights. So you just need to ship it, right? Not quite. How will the firmware be updated? Does it need to sleep to save power? Is there a watchdog for a catastrophic error? How much space and how many cycles are left for future fixes? How do you build a thousand, not one by hand? And how do you test for safety, odd commands, corner cases and broken hardware? The prototype is not the product."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Why a custom board",
  "vo": "Why not ship the maker board? Development boards make great prototypes, but they can be wrong for a product. Too delicate, with fragile wires. Too expensive. Too power-hungry. The wrong size or shape. Or not tough enough for where it's going: temperature swings in a car, getting wet, going to space. So the product gets a custom board, with only what the job needs."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Lost, gained, and the chasm",
  "vo": "A custom board changes how you work. You lose the programming and debugging hardware the dev board carried, and the simplified environments and frameworks. In exchange, you get the vendor's hardware abstraction layer, the hal, and a traditional compiler, for smaller, often faster code. With nothing between you and the processor, handling is deterministic and real-time. You can use an R-toss, licences are easier to understand, and an external debug probe lets you see far beyond print-f. And there's a chasm between one unit on your desk and a million in the field. Everything working once, in perfect conditions, doesn't mean you're done. That's where the resource limits bite."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Hello, world",
  "vo": "Here's a question worth being able to answer. Given a computer, a compiler and an editor, write hello world. That part is easy: include the right header, and call print-f. Next, greet a name from the command line, or the world if there isn't one. Run it both ways. This part tests plain programming: the right header, command-line arguments in C, and fixing errors from the compiler's messages. The interesting part comes next."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "Pause: before main()",
  "vo": "So: before main runs, what has to happen? Name as many steps as you can. Saying the program just runs is not the answer. Right before main is startup code, often called start or c-start. It sets up the stack, gives variables their starting values, sets the exception vectors so interrupts have somewhere to go, initialises critical peripherals, and runs any C plus plus constructors. Some comes with the compiler, some is your own init code. Before that, the processor read its vector table, where the reset vector points to the startup code. And before any of that, the power came up, the clock settled, and the processor came out of reset."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Not running yet",
  "vo": "One step further back. Flip the switch, and a microsecond later, why isn't the device running yet? The supply takes time to ramp up. The clock has to start and stabilise into a clean signal. The processor waits out its reset and initialisation delay. And the supplies have to come up in order: power sequencing. That's why no embedded system is running a microsecond after you flip the switch."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "Recap",
  "vo": "So, what makes a system embedded? It's purpose-built for one job: narrow hardware, and software that may need to be deterministic, real-time, fault-tolerant, or quick to stop. You build on one machine, and run and debug on another, with a cross-compiler, a debug probe, few hardware breakpoints, and print-f that shifts the timing. Five resources are always short, and change is the hardest constraint: trade them, measure them, design for likely change. Modules behind interfaces, tested early, optimised last, and the prototype is not the product. Every embedded program starts long before main. Knowing the hardware well enough to see that is where the craft begins."
 }
];
