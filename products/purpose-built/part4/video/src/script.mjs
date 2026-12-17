// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "The Datasheet Is the API";
export const SLUG = "the-datasheet-is-the-api";
export const CHAPTERS = ["Cold open","The project flow","From datasheets to a board","Board bring-up","A datasheet is an API manual","When things go wrong","Sections for software","Evaluating parts","Your processor","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "An embedded system",
  "vo": "Here's an embedded system. In the middle, a microcontroller, with copper pins down each side. Hanging off those pins are its peripherals: an L-E-D, a button, a sensor and a motor. Above the hardware sits a layer of drivers: code whose job is to talk to those parts. And above that, your code, the application. Everything in this video is about the bottom of this picture, and how a software person gets to know it."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The board arrives",
  "vo": "Your code is ready: motor run, full speed. The new board lands on your desk. You flash it, and nothing moves. Within the hour, there are two opinions. The software engineer says the hardware's broken. The hardware engineer says the software's broken. Neither of them knows. Both are guessing. The better move is quieter: read the datasheet, and start with one L-E-D. One blink, and you know the board, the tools and your code all work, at least that far. Most of making a new board work is reading, and the rest is taking tiny steps. This video is about both."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The ideal project flow",
  "vo": "A product starts as an idea, or a need. Someone turns features, cost and time to market into a design, and then a schedule. Here's one, as a Gantt chart: one bar per activity, coloured by who does it. First, requirements, system design, choosing parts, and early prototypes on development kits. Then the hardware path: capture the schematic, review it, gather the parts, lay out the boards, fabricate and assemble them. The boards come back, get powered up, and bring-up begins: making each peripheral work. Software development runs on through an alpha, a beta and a release. Last, manufacturing software and production. Three moments to remember: the schematic review, the day the boards come back, and bring-up."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Each step waits",
  "vo": "This is the ideal flow. Follow the gold chain: requirements, design, parts, schematic, boards, bring-up, software, production. Each step waits for the one before it. A plan shaped like this is called waterfall. With hardware, much of it is forced on you: you can't bring up a board that hasn't been made. And this is only part of the project. A real product also has mechanical engineering, server-side software, a marketing launch. This is the slice with hardware and embedded software in it. Your slice."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Pause: 12 weeks and 14 weeks",
  "vo": "Here's why you plan. Say the boards take twelve weeks to make, and the embedded software takes fourteen. Both start on day one. When is the project done? Not fourteen weeks: some of the software can't be finished without the real board. Hopefully not twenty-six, twelve plus fourteen, because most of it can be written in parallel, on dev kits. Say four of the fourteen weeks need the board. Then it lands at twelve plus four: sixteen. Where it really lands depends on the dependencies. Finding them is the point of planning."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "What a schedule tells you",
  "vo": "A schedule tells you more than a ship date. It shows what can run in parallel: dev-kit testing, the schematic, kitting and layout all overlap. It shows who you need, and when: around bring-up, hardware and software are both on the hook. And it shows when the money goes out: on parts, and on making boards. Then reality. Bars slip, a board needs a fix, and the embedded software, last in line, gets squeezed by every delay before it. So start early, on dev kits, and have your bring-up tests ready before the boards arrive. Agile is fine too. The hardware still has its own schedule."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Two teams, one timeline",
  "vo": "Meanwhile, two teams work side by side. The hardware team reads datasheets and reference designs to choose the parts, ideally with you in the room. Dev kits get bought for the riskiest parts: usually the processor, and the least understood peripherals. Then they draw the schematic. It looks like weeks on one drawing, but most of that time is hunting for parts with the right function, price, size and temperature range. You're not idle either. On the dev kits, the software team sets up a compiler and debugger, builds a way to get debug output, tries out the peripherals, and maybe a sandbox for algorithms."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "What you take from the schematic",
  "vo": "The schematic lives in an expensive CAD package, so you'll usually get a PDF at checkpoints. Review it all. But what matters most to you is the processor's view of the world: what's on every pin. Many hardware engineers hand that over as an I-O map, one line per pin. These two rows are just an example. Turn the I-O map into a header file. Then the pin assignments live in one place, and when the next board moves a pin, you change one line."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "From drawing to desk",
  "vo": "Then the drawing becomes a board, one station at a time. The schematic says how things connect, not exactly which parts. The bill of materials, the B-O-M, says exactly which parts, usually with a datasheet link for each. Layout, often a different specialist, turns the schematic into copper traces. Fab makes the printed circuit board, the P-C-B. Kitting gathers every part on the B-O-M. One part with a long lead time, and everything waits. Assembly puts the parts on the board, and you get a P-C-B-A, a printed circuit board assembly: the board you'll actually hold."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Your job while the belt runs",
  "vo": "Your job while the belt runs: write the tests that will bring the boards up. One per part: L-E-D, button, flash, sensor, motor. Ask your electrical engineer which parts are riskiest. Write those tests first, on a dev kit if you can. When boards come back, the hardware engineer powers one up first, to check for power problems. Then you get a board, and bring-up starts."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Two ways bring-up goes",
  "vo": "Bring-up can go two ways. A good week of learning from someone who thinks differently. Or a shouting match. Same board, same bugs. That part is up to you. And the board will have bugs. You recompile a hundred times a day; a board gets made a few times per project, weeks per try. The sillier the mistake, the longer it takes to find. Think of the longest you ever spent on a typo. So ask for help finding your problem. Put it exactly that way. A bug found now is a gift: no customer ever sees it. And if your hardware engineer sits far away, lunches help."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "The smallest step",
  "vo": "The first rule of bring-up is size. Don't start with the fancy motor controller. If the motor doesn't move, you've learned almost nothing. Start with the smallest thing the board can do: turn one pin on, wait, turn it off. If the L-E-D blinks, the power, the clock, the toolchain, the debugger and that pin all work. A lot of proof from three lines. Then do the least you can to make the motor move. Not run. Just twitch."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Three rules for bring-up",
  "vo": "Bring-up has three rules. One: make each part testable on its own, even if that means a separate test project sharing the same modules. Two: start with the lowest level, and the smallest steps. Three: make the tests run without you. If someone else can reproduce a failure, it can be fixed, sometimes before anyone's sure of the cause. And these tests stick around: for the next board revision, and often on the factory line, as manufacturing tests. Which tests to write depends on knowing the parts in depth. Which means reading datasheets."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "A chip is a library",
  "vo": "Datasheets are hard to read. It's easy to turn every page and have nothing stick. Here's a way in, if you write software. Think of each chip as a library. Learning your processor and peripherals takes about as long as learning a big package, like cute or TensorFlow, and the datasheet is its A-P-I manual. You only need part of it, if you know which part. The catch: datasheets are written for an electrical engineer who already knows this part, or its cousin. So when you open one, it's like walking into the middle of someone else's conversation."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Start with the description",
  "vo": "Here's a part you won't meet at work: the Analog Triceratops, a prehistoric gait controller for leg actuators. The top of its datasheet looks like any other: the maker, the part numbers, the title. Then two columns: features, and a description. Skip the feature list on your first pass. It's a summary for people who've used three or four parts like this. The block diagram is the same. Come back to both at the end. Start with the description. It's short, about half a page, and dense."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Read it aloud",
  "vo": "Read the description thoroughly, not a few words per paragraph. Underline what matters, which may be most of it. Read it aloud. Better still, explain it to someone. A real part's description says what it measures, drives or stores, and under what conditions. Everything else hangs off that. If nobody's around, a teddy bear works. So does your electrical engineer."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Skip now, come back later",
  "vo": "After page one, the order varies, and not every datasheet has every section. Some of it, the hardware team has already read: absolute maximum ratings, operating conditions, electrical characteristics, packaging, layout, mechanical. Trust them, and skip those for now. Four more you can skip today, but remember where they are: the pinout, the pin descriptions, performance characteristics and sample schematics. You'll be back for them when things go wrong, usually with an oscilloscope in your hand, or when the part works, just not as advertised."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "The pinout",
  "vo": "The pinout first: you need it when you probe the chip. The Triceratops has seven pins. Feet and hands are pins one to four. The front is pin five, V-in, the supply. The horn is six, and the tail, seven, is ground. Four names have a bar over them. A bar means active low: the signal is on when the voltage is low. Other datasheets write it differently: a slash, a little n, a hash, an underscore, a star, or underscore N on the end. They all say the same thing: check whether this pin is active low."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Pause: a pin reads 0 V",
  "vo": "Your probe is on pin one, foot one. The scope shows a flat zero volts. Is the foot-one signal on, or off? On. The bar, or the slash in the pin table, says this pin is active low: low voltage means asserted. Read zero volts as off, and you'll chase a bug that isn't there. The pin descriptions table confirms it: symbol, pin, type, and what it does. All four limbs are outputs, and each has a slash. Carry it into your code: when your software reads this pin, on reads as zero."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Performance and sample schematics",
  "vo": "Two more sections for bad days. Performance characteristics: graphs of exactly what the part does. When it talks to you but still misbehaves, look here. Maybe accuracy falls off when the input drifts outside the specified range. Or it's rated to seventy degrees and sits next to a very warm processor. Sample schematics are the electrical engineer's version of vendor driver code. If yours differs and the part misbehaves, ask your electrical engineer why. It might be nothing. It might be important."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Theory of operation",
  "vo": "Somewhere in the middle, the datasheet switches from tables to sentences: Theory of Operation, or Application Information. That's your section. Skim it, then read it start to end, as the person writing the driver. How does it talk? How is it initialised? What must my code do? How strict is the timing? Mark whatever touches your code. The Triceratops has two modes. In normal mode, opposite limbs are synchronized: foot one with hand two, foot two with hand one. Each signal is high for about a quarter of the cycle. Pull the horn pin low for charge mode: all four move together, low for only about a quarter of each cycle, and faster and faster. One pin picks the mode."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Reading a timing diagram",
  "vo": "Timing diagrams turn the text into something you can check on a scope. Here's normal mode. Start on the left, with the names. Remember the bars: all four are active low. Time runs left to right. Hand one and foot two go high together, for a quarter of the cycle. A quarter later, hand two and foot one. So one hand goes down, and a little later the other comes up. Low is the ground state, a hoof planted: each limb is down three quarters of the time."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Pause: which is charge mode?",
  "vo": "Now charge mode. The horn line is pulled low at the dashed line. Here are three guesses at what the limbs do next. Which one is charge mode? B. All four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the rhythm but the wrong level: it forgot the bars. Here's the full picture. After the horn falls, an interval, T-e. Then all four dip low together, closer and closer, until a crash. The horn is drawn both high and low, and after T-u, the limbs ramp down into the boot sequence."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "The rest of the notation",
  "vo": "The boot sequence uses the rest of the notation. The supply steps up. An arrow with a name, T-wake, marks an interval: its value belongs in a table, so look it up. Until then, the horn is drawn both high and low: an input nobody's watching yet. The limbs ramp down: a ramp means a signal in transition. A dashed line shows order: this before that. After T-walk, normal mode begins. And read the footnotes. Every mark on a timing diagram is a requirement your code may have to meet."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "Errata",
  "vo": "One more thing to read: the errata. Errata are corrections to the datasheet, or to the part itself. The Triceratops sheet says it may mature into a Torosaurus, as light and temperature cycles put holes in its frill. So the frill isn't recommended for use. So much for the frill. A table says which devices each datasheet covers. And the front page's promise, no fe-ness-tree frills, is no longer true. Errata win. Most parts have some: search for the part number and the word errata. And match versions. Datasheets have revisions, and so do chips."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "The tortoise wins",
  "vo": "If you're very lucky, after all that reading you can just use the chip. Usually, you write the driver and reread as you go. Read, write the interface, reread. Get it talking, reread. Then use the chip. The tortoise wins this race. The hare skims, writes it all in one go, and debugs it all week. Once the driver works, go back and read the feature list. Now it makes sense. And look around before diving in: the user manual, application notes with vendor example code, and other people's code for the same part."
 },
 {
  "id": "F27",
  "ch": 7,
  "ti": "Throw parts out fast",
  "vo": "Sometimes you choose the part. That's a more advanced skill, usually learned after implementing other people's choices. The goal is to throw parts out fast. Write down your must-haves and wants first. If your system runs on 5 volts D-C, a part that needs 120 volts A-C is out. Don't study its features. Two things no datasheet has: price, which depends on how many you buy, and lead time. The perfect part may be six months away. For those, talk to the vendor or a distributor, and ask for example code and app notes while you're at it."
 },
 {
  "id": "F28",
  "ch": 7,
  "ti": "First filter: the ratings",
  "vo": "The first filter is the sections you skipped as a driver writer: absolute maximum ratings and electrical characteristics. The Triceratops takes up to six volts on V-in, so a five-volt supply is fine, and its two point seven to five volt range sits inside that limit. When a part fails, write down why, or you'll reject it again next week. Next, typical characteristics: fast enough? Enough output? Acceptable noise? Keep two to four candidates. More than four, ask purchasing. One or none, your criteria may be too strict: keep the best two anyway."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "The deep round",
  "vo": "With a few finalists, dig in. Are the applications like yours? If a part is only sold for underwater sensor networks, find out why before you put it in a toaster. The performance graphs will show requirements you didn't know you had: temperature, supply, noise. Add them, in priority order. Find the tricky part of each driver, and prototype a little. You probably are about to write it. Check the family: is there a pin-for-pin compatible part with more room? Headroom is worth a lot. And now the feature list at the top is written for you. You've become the reader it expected."
 },
 {
  "id": "F30",
  "ch": 8,
  "ti": "Your processor is a language",
  "vo": "The most important part is the one your software runs on. Several vendors build chips around the same core, for example an Arm Cortex M-four-F. But each surrounds it with different peripherals, and those are where your code talks. Moving between chips with the same core is easier than going from eight-bit to sixty-four-bit. But expect differences. Learning a processor is nearly as much work as learning a language. More exactly, it's a big library with an odd interface: registers. You learn them the way you learned keywords: a few to start, more as you need them, the strange ones last."
 },
 {
  "id": "F31",
  "ch": 8,
  "ti": "What to read about your processor",
  "vo": "Pick what gets your time. Start with the vendor's user manual, or reference manual. Its introduction says what the chip can do: how many timers, how memory is laid out. Get the vendor's manual, not the core's. For an S-T-M thirty-two F one-oh-three, built on an Arm Cortex M-three, about eighty-eight percent of the Arm manual isn't for you. About ten percent is in the vendor's family manual, and the last few percent you'll likely never need. Read the notes that tell the family apart, then the chapters for your board. The dev kit's getting started guide sets up your compiler and debugger before your board exists. And the slides: good for choosing a processor, not for writing code."
 },
 {
  "id": "F32",
  "ch": 9,
  "ti": "Recap",
  "vo": "So: the datasheet is the A-P-I. Plan for dependencies, and write bring-up tests while the boards are made. Bring up in small steps: one L-E-D before the motor, and tests that run without you. Read a datasheet like an A-P-I manual: the description first, the theory of operation and timing as the driver's author, and the errata. Know where to look when things go wrong: pinout, pin table, performance, sample schematics. Evaluate by elimination: ratings first, then two to four finalists. Your processor is the biggest datasheet of all. Treat it like a new language: a few registers at a time."
 }
];
