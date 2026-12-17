// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Save, Look Up, Call, Restore";
export const SLUG = "save-look-up-call-restore";
export const CHAPTERS = ["Cold open","What you need first","Five steps","An IRQ happens","Save the context","The vector table","Call the ISR","Acknowledge it","Interrupts off","Restore","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Something changed a variable",
  "vo": "Here's a board running your program: a loop, going round and round, checking for work. A chicken stands at a button wired to one of the pins. Your code has no idea it exists. The chicken presses. A signal runs down the wire into the processor. The processor stops your loop where it is, marks its place, and jumps to a tiny piece of code that sets one variable: the feed-chicken flag. Then it jumps back. On its next turn, your loop finds the flag set. Your code never called anything. That's an interrupt."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Not a monster",
  "vo": "Interrupts have a reputation. They swoop in from nowhere and change the flow of your code. They can safely call only some functions, usually not the ones you'd debug with. They must be fast. And their bugs are hard to find, because they happen asynchronously, out of step with the rest of your program. But they aren't monsters. Know what happens when one fires, and an interrupt becomes a useful design tool. So let's follow one, all the way round. Save, look up, call, restore."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Three ideas",
  "vo": "Three ideas first. One: a register is an address. Peripherals are controlled through registers in memory, so REG or-equals hex zero-one sets bit zero, and the hardware responds. Two: a function pointer is a variable holding a function's address. Here, handler holds the address of feed the chicken. Call through it, and you call whatever it points at. Three: the main loop. Most embedded programs are one loop that never ends, checking for work and doing it. An interrupt is built from all three."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Five steps",
  "vo": "When an interrupt fires, five things happen. One: an interrupt request, an I-R-Q, happens inside the processor. Two: the processor saves its context: where it was, and the registers it was using. Three: it looks up which function to call, in the vector table. Four: it calls that function, the interrupt service routine, or I-S-R. Five: it restores the context and goes back, as if nothing had happened. Save, look up, call, restore. The rest of this video takes them one at a time."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Each step, in a line",
  "vo": "Each step has a little more to it. The request can come from outside the chip, like our button; from the software; or from a fault. The context is a bookmark: where the processor was, and what it was holding. The vector table has one entry per interrupt, saying where its handler lives. The handler is a function you write: an interrupt service routine, I-S-R, or interrupt handler. Restoring is the save, run backwards. Details vary by processor. A-T-tiny parts are simpler, M-S-P four-thirties more involved. Our example, an S-T-M thirty-two F one-oh-three, sits in the middle."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "Two kinds of interrupt",
  "vo": "Step one: an interrupt request. There are two kinds. Most behave like small, urgent tasks: a timer ticks, an input changes, a byte arrives. The handler runs, and the main code carries on as though nothing happened. Others behave like exceptions: a memory error, a divide by zero, an invalid instruction, or a brownout, when the supply voltage is too low. These never return. The system loops forever, or resets. Who switched interrupts on? Usually you. If not, the vendor's startup code did. It runs before main, sets up the clocks, and installs default handlers, usually for the faults."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Can't be switched off; who goes first",
  "vo": "Some interrupts can't be switched off. A nonmaskable interrupt, an N-M-I, gets through even in your most critical code. Processor faults are one kind, and often one pin can be tied to it, usually for an on button. Interrupts also have priorities. The chicken now has a button for when it spots a fox. And a timer interrupt feeds the chicken. Suppose both fire at once. The fox wins. Predators beat lunch. Some processors fix the order by peripheral: timer one, then two, then three. Others let you set each priority yourself."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Nested interrupts",
  "vo": "What if the fox fires while the feed handler is running? The feed handler has started. On some processors, a higher-priority interrupt can interrupt a running handler. The fox handler drops on top and runs to the end, and only then does feeding finish. Those are nested interrupts. Powerful, but usually more complexity than you need. So unless nesting solves a clear problem, the custom is to keep other interrupts off while a handler runs."
 },
 {
  "id": "F09",
  "ch": 4,
  "ti": "The stack",
  "vo": "Step two: save the context, onto the stack. Every program has a call stack, a set area of ram, drawn with high addresses at the top. The stack pointer marks the next free slot. Call main, and a stack frame drops in: locals, parameters, and the return address. The pointer moves down. Main calls FeedLoop: a second frame. FeedLoop returns: its frame comes off, and the pointer moves back up. Last in, first out. Calls push, returns pop, and the stack grows down."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Stack overflow",
  "vo": "Below the stack sits other memory, like this global array. Keep calling, and frames keep stacking down. Too far, and the stack overwrites the array. That's a stack overflow, and it shows up as bad data somewhere else. It can go the other way, too. Write past the end of the array, and you can corrupt a return address. The function returns to a bogus address, and the program crashes."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "The bookmark",
  "vo": "Back to the running loop. The processor's program counter holds the address of the next instruction. An interrupt request arrives. Before anything else, the processor pushes its own frame onto the stack: the program counter, and a handful of its registers, its small working storage. That's its bookmark. Now the handler can use those registers without wrecking what the main code was doing. Where it was, and what it was holding: that's the context."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Two latencies",
  "vo": "Saving takes time. From the request to your handler's first instruction is the interrupt latency: a fixed cost, given in the user manual as a number of cycles. That's the best case. If another handler is running with interrupts off, the new one waits. System latency is the worst case: interrupt latency, plus the longest time interrupts are ever off. So keep interrupts short. To keep latency low, the processor saves as little as it can. The compiler saves the rest your handler needs, and that adds to it."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "What it costs",
  "vo": "Put numbers on it. A 30 megahertz processor runs thirty million cycles a second. It's handling audio: 44,100 interrupts a second, at 10 cycles just to get in. That's 1.47 percent, before your handler does anything. Now the handler: five short function calls at 10 cycles each, and 275 cycles of work. 335 cycles per interrupt. 44,100 of those a second. What share of the processor goes to the interrupt? Five, twenty-five, fifty, or seventy-five percent? About half. 44,100 times 335 is nearly 14.8 million cycles, out of thirty million: 49 percent. And for 335 cycles at a time, about eleven microseconds, no other interrupt can start. Short handlers, few function calls."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "An array of function pointers",
  "vo": "Step three: look up the handler. Remember the function pointer. Make a list of them, one per interrupt, each pointing at its own handler. That's the interrupt vector table. It sits at a fixed place in memory, and the processor looks in it to find what to call. It's often written in assembly, but secretly it's an array of function pointers. You already know this data structure."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Placeholders",
  "vo": "Who fills the table in? The startup code, with placeholder handlers. Every entry you haven't claimed points at the same default. While debugging, make that default an infinite loop. An unhandled interrupt stops the system dead, and you'll notice. In a shipped product, a frozen device is worse. You might let unhandled interrupts simply return instead. It's still a bug, but the customer sees a slight slowdown, not a reboot."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Two ways in",
  "vo": "How does your handler get into the table? On the S-T-M thirty-two, with the vendor's hal, you name your function to match the table's entry: tim two I-R-Q Handler. The linker puts its address in that slot. Same name, and the tools wire it up. On other processors, you write the address in yourself. Here, one line puts the timer handler's address into the interrupt controller's Source Vector Register array, in the slot for timer channel one. Do it when you initialize the interrupt, before you enable it."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "The table in startup code",
  "vo": "Here's the table in the S-T-M thirty-two's startup code. The attribute puts this array in a special section, I-S-R vector, which the linker script places where the manual says the table must be: address zero. The array holds constant function pointers. The first entry is the odd one out: the initial stack pointer. An address, not a function, so real code casts it. Next, the reset vector: the code that runs at power-on and after every reset. Then the other faults, and further down, the peripherals. So even reset is an interrupt. The processor powers up, reads entry one, and jumps there."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "The lookup",
  "vo": "How does the processor find the right entry? Here's the table in code space, from address zero. Each entry is one 32-bit address, four bytes. Exceptions first, then the peripherals. An interrupt arrives as just a number. Timer three's is twenty. Twenty entries of four bytes is eighty bytes in: hex five-zero. The processor reads that entry, and jumps to the timer three handler. Multiply, and read. Your turn. Interrupt twenty-one arrives. Which address does the processor read? Twenty-one times four is eighty-four: hex five-four. The you-art zero handler."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Three rules for a handler",
  "vo": "Step four: call the handler. Three rules. Keep it short. Every line can be time when no other interrupt runs. Avoid function calls. Each costs cycles, and each can hide more calls beneath it. And never call a function that isn't reentrant, like print-f or mal-lock. Reentrant means safe to call again while it's already running. That third rule needs a picture."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Not safe to interrupt",
  "vo": "Here's an everyday swap, using a global temporary, t. A handler calls swap on its own two variables. And main calls swap on a and b: five and seven. Suppose an interrupt lands right here, in the middle of main's swap. So far, t is five, and a is seven. Then it freezes. The handler swaps its own one and two. When main's swap finishes, what are a and b? The handler's swap sets t to one, and its own result is right. Back in main, the last line writes t into b. But t is now one. So a is seven, and b is one, not five. Nothing crashed. One number is wrong, and only when the interrupt lands in exactly that spot. That's why interrupt bugs are hard to find."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "What isn't reentrant",
  "vo": "So which functions aren't safe? Anything using a static or global variable without protection. Many C plus plus objects, with their private data. And library calls like mal-lock, new, print-f, and any I-O. The saved context is a bare minimum, not a clean slate. Yet a global or two is exactly how a handler tells the main code something happened. Just protect what touches it. And count on interrupts to occur at the worst time."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The feed-the-chicken handler",
  "vo": "Here's the feed-the-chicken handler, for timer two. It sets one flag. The flag is volatile, because it changes outside the normal flow, so the compiler reads it fresh every time. The handler turns interrupts off and back on, so nothing nests. And it still needs one line: many processors want the handler to acknowledge the timer's interrupt, or it fires again as soon as it returns. No debug message, no feeding in here. The main loop sees the flag, clears it, and runs the feeder. The interrupt says it's time. The main loop does the feeding."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Read, modify, write, interrupted",
  "vo": "Acknowledging often means reading or writing a status register, and registers don't always act like variables. A line like memoryReg or-equals hex zero-one hides three steps. Read: the value, hex eight-zero, is copied into the processor. Modify: bit two is set in the copy: hex eight-four. Now an interrupt slips in, and its handler sets bit zero in the real register: hex eight-one. Write: the copy goes back, hex eight-four, and bit zero is lost. Three steps, two gaps. That's a race condition, so for registers that control interrupts, the change has to be atomic: one instruction."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Set, clear, and read-to-clear",
  "vo": "Hardware avoids the race with indirect registers: a set register, a clear register, and between them the functional register, holding hex eight-zero. Write hex zero-four to set: bit two sets below, hex eight-four. Zero bits do nothing. Write hex eight-zero to clear: bit seven clears, hex zero-four. One write, nothing to interrupt. If a register is write-only, keep a shadow copy in ram and write it whole. And some registers clear when you read them. Reading this status register gives hex zero-two, and clears it. Reading it is the acknowledgement. Your manual says which registers do this."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "One interrupt, many causes",
  "vo": "One interrupt can have many causes. Some processors have only one interrupt, because the machinery costs silicon and power. The handler reads a cause register, bit by bit. Timer one, was it you? No. Timer two? Don't stop at the first hit. Two can be set at once, and you decide which to handle first. Bigger processors give each peripheral its own interrupt, but timer three may serve several purposes, so its handler checks timer three's status register. Bit zero flags a counter update. S-P-I is the same: sent, received, or error. G-P-I-O may share one interrupt per bank of pins."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "The master switch",
  "vo": "On the S-T-M thirty-two, disable I-R-Q and enable I-R-Q come from the vendor's support code, one instruction each. Flip the switch off, and incoming interrupts bounce. Preventing nesting costs almost nothing. Except the N-M-I. It goes straight through. The same switch protects critical sections: code touching shared data, where an interrupt would cause a race. Turn off all interrupts there. Disabling just one has its own trap: priority inversion."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Critical code inside critical code",
  "vo": "Critical sections have a trap. A handy helper turns interrupts off, does something critical, and turns them on. A critical function does the same, and calls the helper in the middle. The caller turns interrupts off. It calls the helper, which turns them off again, and does its critical things. Then the helper turns interrupts back on, and returns. Now the caller's critical things run unprotected, and an interrupt can walk right in. Keep critical sections short, don't nest them, and name functions so it's clear they turn interrupts off."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "Put back what you found",
  "vo": "If your processor allows it, there's a fix: disable returns the state it found, and enable puts that state back. The caller disables, and gets back: they were on. The helper disables, and gets back: they were off. The helper finishes and restores off. Nothing changes. The caller does its critical things, still protected, then restores on. Put back what you found. Can't do that on your processor? Then don't nest, and name the functions that turn interrupts off."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "Restore the context",
  "vo": "Step five: restore the context. The handler finishes. The saved frame comes off the stack, and the program counter and registers go back where they were. Some compilers mark handlers with a keyword, like interrupt, so their start and return get special treatment. A handler has to undo what the processor did on the way in. The whole chain, once more: the chicken presses. Request. Save. Look up: twenty times four, hex five-zero. Call: the flag is set. Restore. The loop resumes where it stopped, sees the flag, and feeds the chicken."
 },
 {
  "id": "F30",
  "ch": 10,
  "ti": "Recap",
  "vo": "So, what happens when an interrupt fires. The request: most interrupts come back, faults may not, N-M-Is can't be switched off, and priority picks who goes first. Save: the program counter and some registers go on the stack, and latency adds up. Keep handlers short. Look up: an array of function pointers; the number times four finds the entry. Call: set a flag and get out, nothing non-reentrant, acknowledge it, check every cause. Restore, and put back what you found. Interrupts aren't magic. They're five steps you can name. What's left is telling the processor which events should start them."
 }
];
