// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Tests on Command";
export const SLUG = "tests-on-command";
export const CHAPTERS = ["Cold open","What you need first","Three kinds of tests","What to test","A flash test","Command and response","The command pattern","Degrade or stop","Error codes, one flow","Errors that hide","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Change, rebuild, reload",
  "vo": "This is bring-up: the first time your software meets a new board. A special build runs every hardware test at power-up. The flash test fails. To run just that test again, you change the code, rebuild, reload. Now the L-E-D test: change, rebuild, reload. Then the sensor. Every lap costs minutes, with you and the hardware engineer waiting."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Just ask the board",
  "vo": "Wouldn't it be easier to just ask? Build the tests into the firmware once, and open a serial terminal to the board. Type flash-test. The board runs the test and sends back the number of errors. Zero. Type help, and it lists every command it knows. So: test the hardware, run the tests on command, and recover well when something fails. Tests on Command."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Four things you need",
  "vo": "Four things you'll need. Bring-up is the first time software meets a new board. A digital multimeter, or D-M-M, measures the voltage on one pin. A logic analyzer records several digital lines over time. S-P-I is a four-wire serial bus: the processor selects the chip, drives a clock, sends bits out on one line and reads them back on another. And test code reports through a log call: which part of the system, how serious, and a message."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "The power-on self-test",
  "vo": "The most useful thing you can build here is code that tests the hardware, and makes debugging easy. There are three kinds. The first is the power-on self-test, or post. It runs at every boot, even in released code, and checks that the hardware is in working order. The more it checks, the longer the boot. And the customer waits through all of it, so a post stays quick, and changes nothing. A tip: keep what it printed, like the software version and which sensor is attached, so you can read it later without cycling the power."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Unit tests and bring-up tests",
  "vo": "Unit tests run before every release, but maybe not at every boot. They can be slow, they may reset the unit to factory defaults, or they put test patterns on the screen. If you can, leave them in the product, behind a door only you know about: hold two buttons and cross your eyes as it boots. When a unit comes back from the field acting strangely, they're your first check. Bring-up tests exist because a subsystem doesn't work yet. Often they're thrown away later, and once they're in version control, that's fine. The goal is a working system, not perfect source. One warning: unit test means different things to different people. Here it means automated tests of the basic functions and the likely corner cases, not every path. Ask what your team means."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "Find the four wires",
  "vo": "Test code often gets written from the schematic, before any board arrives. Here's an eight-megabit flash chip on an S-P-I bus. Chip select runs from a processor pin to the chip's C-S pin, and beside it, the clock. Data out of the processor, mo-see, goes into the chip's serial input, and the chip's serial output comes back to my-so. The other pins are quiet: power, ground, and two pull-up resistors that hold chip select and reset high unless something drives them. Four wires matter to software. Find them on the schematic before the board exists."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Three questions, three tools",
  "vo": "What needs testing, and how will you know? First, the I-O lines are under software control. Check that from outside, with a meter on the pin. Second, S-P-I sends and receives bytes. Also outside: clip a logic analyzer onto the bus. Third, the flash can be read and written. The test checks that from inside, and reports through the debug output. You might run the flash test first. If it passes, the other two work, because it uses both. If it fails, you need the other two to find out why."
 },
 {
  "id": "F08",
  "ch": 4,
  "ti": "Flash keeps its bytes",
  "vo": "The flash test is the heart of this, so first, what flash is. Cut the power, and ram forgets everything. Flash keeps its bytes, like rom and E-E-prom. That's what nonvolatile means. Like E-E-prom, flash can be erased and rewritten. Most E-E-proms erase and write a byte at a time, and flash lets you write a single byte too. But to erase flash, you must wipe a whole sector at once. Here a sector is 4 kilobytes, 4,096 bytes. Eight megabits is one megabyte, so that's 256 sectors. You can write a byte. You can only erase a sector."
 },
 {
  "id": "F09",
  "ch": 4,
  "ti": "Who may touch the flash",
  "vo": "Who may change the flash? A bring-up test can trash it. Nothing on it matters yet. A power-on self-test shouldn't change it at all: the system may keep version and graphics data there. A unit test should leave it exactly as it found it. And flash wears out, often after around a hundred thousand erase and write cycles; the datasheet gives the number. So the full test stays out of the post: it wears the part, and can destroy data. At boot, it's enough to know the processor can talk to the flash: read a header with a known key, a version, or a checksum."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "The test, and the calls it uses",
  "vo": "Here's the interface for the test, and the two flash calls it uses. Flash-Test returns the number of errors. Flash-Read and Flash-Write return how many bytes they actually moved, which can be fewer than you asked for. The test takes a start address, so it can run in a sector nobody is using. And a ram buffer, with its length, to save what's in the flash and put it back afterwards. Make it a whole sector, 4,096 bytes, and nothing is lost. You can talk to flash a byte at a time, or a block at once. Blocks are faster; bytes are simpler, a good start for bring-up. This test uses both."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Test 1: read what’s there",
  "vo": "Test one reads what's already in the sector, as one block, into the ram buffer. The bytes come in over S-P-I. If that works, it proves three things: the pins are set up as an S-P-I port, S-P-I is configured, and you understand the chip's command protocol. If the read comes back short, the test logs it, counts an error, and keeps only what it really saved. It doesn't check the data, because the chip might be empty. All test one shows is that a block read returns every byte you asked for."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Test 2: one byte at a time",
  "vo": "Test two works one byte at a time. First, erase the sector. Then write a pattern, one byte per call: the offset into the sector, plus hex five-five. Offset zero gets hex five-five, offset one gets hex five-six, and so on. Each write must report one byte, or it's logged as an error. Why add hex five-five? So that when you read the pattern back, you aren't just reading each byte's own address."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Pause: offset 0xAB",
  "vo": "Let the loop run on. At offset hex A-A, it writes hex F-F. But value is one byte. What does the loop write at offset hex A-B? Zero. hex A-B plus hex five-five is hex one-zero-zero, and the ninth bit doesn't fit in a byte, so it falls off. Then one, two, and so on: the pattern wraps every 256 bytes. Then the test reads the sector back, byte by byte. The value to expect at offset i is i plus hex five-five, low byte only. Every cell matches."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Test 3: put it back as a block",
  "vo": "Test three puts the original data back. Erase the sector again, and write the saved buffer back as one block. A short write is logged, with its length, and counted. Then check it with byte reads, already known good from test two. Every byte matches. The function returns the error count. So far: byte writes and byte reads in test two, block writes in test three. And block reads? Test one only showed that a block read returns the full length; it never compared the data with anything known. To check that too, block-read the pattern after test two."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "A pattern for any memory",
  "vo": "Keep the shape of that test: it works for most memories. Read the original. Write data that changes, but follows a formula. Verify it. Write the original back, and verify that too. One limit: this tests the driver, not the chip. A sticky bit, one that never changes when it should, is a job for the manufacturer's tests. Other parts need other tests. A display gets a pattern of colours and lines, checked by eye. A sensor may need a made-up input. Working out which test gives you confidence in each part is hard, and it's a big part of what makes software good."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Five jobs for a command handler",
  "vo": "Many embedded systems have no screen, just a command line. A P-C runs a serial terminal, and a cable carries what you type to the board. The command handler has five jobs. Collect the characters into a buffer. Parse them into a command. Find the command, and invoke it. Perform the action: here, the flash test runs. And send the result back. Errors: zero."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "A choice made at run time",
  "vo": "Sometimes you don't know which function to run until the program is running. Say a command picks one of two signal filters. A switch works. But the data keeps coming, and the switch runs on every sample, even though the choice rarely changes. An object-oriented language would use an interface. C has the function pointer. Start from the prototype of a function you'd put in it: F-I-R takes a data pointer and a length, and returns nothing. Take out the name, and put a star and a new name in parentheses. Now filter can point at any function with that shape."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "A socket for a function",
  "vo": "Think of a function pointer as a socket for a function. Plug F-I-R into it, once. Ampersand F-I-R means the same thing. Now the data flows straight through: call filter, and F-I-R runs, with no decision on each sample. Calling through star filter is the same call. When a button changes the algorithm, plug in I-I-R instead. Once. You'll see this in command tables, in completion callbacks, and in mapping buttons to actions that depend on context. Heavy use can slow a processor that predicts branches, but so does a switch. It's rarely worth worrying about."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "The command table",
  "vo": "In C, a command is three things: a name, a function to call, and a help string. C may be the scariest language for this, but its version is often smaller and faster. A typedef names the function-pointer type, and a struct holds the three fields. A constant array of them is the command list. ver shows the firmware version. flash-test runs the flash test and prints the error count. blink-L-E-D blinks the L-E-D at a rate you give it, and help prints the help messages. The empty row marks the end of the table, so it must be last. Every command function takes nothing and returns nothing. A command that needs a parameter, like blink-L-E-D's frequency, asks the parser for it, on its own terms."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Look it up, call it",
  "vo": "Now invoke one. You type blink-L-E-D 2, and the parser hands over the word blink-L-E-D. Walk down the table, comparing names. ver? No. flash-test? No. blink-L-E-D: a match. Call through its function pointer. The blink command asks the parser for its parameter, 2, and the L-E-D blinks twice a second. help is the same walk, printing each name and help string until the empty row. It seems almost too easy, and that's the point. The complexity can't go away, but it can be fenced into the table and the parser."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Four roles",
  "vo": "Behind that handler is the command pattern: separate deciding to run a command from the work it does. It has four roles. The client builds the table that maps commands to code: here, an array set up at initialisation. The invoker is the parser code. It decides when a command runs, and runs it, without knowing what it does. The command is one item of the table, a uniform wrapper that gets parameters and runs the receiver. In C, a struct with a function pointer. And the receiver does the actual work. Use it whenever one part of a system makes requests of another, and the parts in between shouldn't need to know what the requests say."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The knowledge barrier",
  "vo": "Draw it another way. Input reaches the invoker, which can run three commands. Each has the same handle on its left edge: Exec. Behind a dashed line, each does something different. Ver prints a version string. Flash-Test runs the flash test. Blink-L-E-D reads a frequency, then blinks. That line is a knowledge barrier. The invoker sees only three identical Exec handles. It can't tell them apart, and that's the design. Making every command look alike keeps the system's details private, and makes it easy to grow. And you will need to grow it."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Pause: a new command",
  "vo": "Your turn. You need a new command: reset. Here's the table, and the invoker. Which code has to change? One new row, placed before the empty end row, and one new function, Command-Reset, to do the work. The invoker doesn't change at all. Run help, and reset shows up by itself, because help just walks the table. One row and one function. Nothing in front of the barrier moves."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Code outlives you, then fails",
  "vo": "Code lives a long time: something written at a small start-up can turn up a decade later inside a very large company. If it works well enough, it stays, and sooner or later it fails, from your own bug or from the world around it. There are two ways to respond. Graceful degradation: do the best you can. A long-running sensor system loses one sensor, and keeps reporting the rest. Or fail loudly, right away: a medical device that finds an error stops, and raises the alarm. Either way, fail safely. Choose per product, often per subsystem, and decide during design."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Handle, return, check",
  "vo": "Pick one way of handling errors, and use it everywhere. A function handles what it can: if a variable is out of range, it fixes it, and logs the error. It can also return an error to its caller. The caller checks it, and either handles it or passes it up. A simple rule: if an error isn't important enough to check, it isn't important enough to return. A code that's only for testing is fine, if a comment says so: say, one that only feeds assert."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Ways to assert",
  "vo": "assert may not exist on your system, but it's easy to write. When the check fails, it can do any of four things. Print to the debugger console. Write a log line. Stop at a breakpoint. Or toggle an I-O line, and light an L-E-D. Printing takes time and changes your timing; an L-E-D costs almost nothing. Keep error output you can separate out. The breakpoint can be compiled into the code: a macro around one assembly instruction, spelled differently on different processors. With a debugger attached, the processor stops right there, and it doesn't use up one of the few hardware breakpoints."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "One set of error codes",
  "vo": "Use one set of error codes across the whole codebase: one header, one enumeration. No error, which is always zero. Unknown error. A bad parameter. A bad index: a pointer out of range, or null. Something not yet initialised, a variable or a subsystem. And catastrophic failure, which might reset the processor, or in development, hit a breakpoint. Keep it small and generic: not a code saying the you-art failed to start because its second parameter was too high. A bad parameter from the you-art module already tells you where to start. The code says a bug exists; debugging finds the rest."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "Let the error flow through",
  "vo": "Errors help no one unless they're handled, and handling each one separately gets tedious. So instead of nesting if and else, let the error flow through the function. Call the first function, and keep its error. Run the next call only if the error is still no error. And the next. At the end, check once, and return the error. The good path reads straight down, with the error carried along, almost invisible."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "Pause: FunctionHello fails",
  "vo": "Now say Function-Hello fails, with parameter bad. Does Function-World run? And what does the function return? Function-World never runs: the error isn't no error any more, so its if is false. The last check is true, so the error is handled, and the function returns parameter bad. The first failure skips everything after it, and its code is the one that comes out. One check at the end, not one per call."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "An error library",
  "vo": "An error library makes this easier: set, get, print, and clear. Wrap each call in Error-Set, with the address of one global error code. The first call succeeds. The second fails, and its error lands. The third succeeds, but a success never overwrites an earlier failure. So run several calls, and check once. Keep the mechanism in the product, and just shrink what it prints: a serial log in development, maybe one toggling pin once it ships. Standard C works the same way: F-open returns null and puts a code in err-no, and P-error or stir-error turns it into text. If you don't clear err-no, you may read an old error."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "The bug that hides",
  "vo": "Some bugs hide from you. Here, two events overlap, and that's the bug. Add a print-f to find it. The print-f takes time, the second event moves, and the overlap is gone. Take it out, and the bug is back. Your tool changed the timing, and the bug moved. So record, don't print. Keep four to sixteen bytes of ram, and at interesting points, like an assert or an Error-Set, write a one-byte code. That barely moves the timing. Make it circular to keep the last few events. After eleven, these eight slots hold four through eleven, and the next lands on four. Read it out after the time-critical code."
 },
 {
  "id": "F32",
  "ch": 9,
  "ti": "Test points",
  "vo": "If you have any say in the board design, ask for test points. A few spare processor pins, brought out to a header you can reach. Clip a scope probe on. Set the pin high when the code enters a routine, and low when it leaves. The pulse width is the time spent inside, measured without the delay a print would add. Test points help debug timing, show status during testing, and profile where the cycles go. The best hardware engineers ask how many you need."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "Recap, and a question",
  "vo": "So, tests on command. Three kinds of tests: a quick power-on self-test that changes nothing, unit tests before release, left in behind a hidden door, and bring-up tests you can throw away. For memory: read the original, write a formula, verify, write the original back, verify again. Run them on command, from a table of names, function pointers and help strings; the invoker never knows what a command does. And for errors: degrade or stop per subsystem, a few generic codes, one check at the end of a flow, and timing clues recorded in ram or on a test point, not printed. A question worth being ready for. Tell me about a project that went well, then one that didn't. What happened, and how did you work through it? It's really about whether you can say why it failed: requirements, risk, communication, not just who to blame. Every project has something that went wrong, and noticing it is part of the job. Build the tests in once, then ask for them."
 }
];
