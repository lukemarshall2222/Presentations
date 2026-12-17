// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "One Interface, Any Pipe";
export const SLUG = "one-interface-any-pipe";
export const CHAPTERS = ["Cold open","Modules and init","A logging module","The interface","Versions","State, and hiding it","One instance, a back door","Model, view, controller","The sandbox","Back to the sketches","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One LED, in Morse code",
  "vo": "Sometimes the only debug output a system has is one pin, with an L-E-D on it. So you blink your messages out in Morse code. Dot dot dot, dash dash dash, dot dot dot. S, O, S. No joke: this really happens. Most of the time you get more than that. You get to write text messages to some interface. But which interface it is changes over the life of a product."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "One line, three pipes",
  "vo": "Here's one line of C. Log, for the display subsystem, a warning: frame late. On the development kit, that line goes out a spare serial port, to a computer. On the custom board, maybe all you have is an L-E-D or two. Or the message lands in a buffer in ram, and you read it over jay-tag, with the processor stopped. The same line of code, three different pipes. The code that logs shouldn't care which one is underneath. That's this video: one interface, any pipe."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Refresher: boxes, doors, one shape",
  "vo": "A quick refresher on how the software is built. At the bottom, hardware: the S-P-I peripheral, a flash chip, a display. The software is boxes. Each module hides how it works. Between the boxes sit interfaces. An interface is the only door into a module. Drivers share one shape: open, close, read, write, and I-O control. And an adapter lets one interface sit on top of another, so the flash looks like any other driver. If the hardware changes, only the box that touches it has to change."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Start with init: who calls whom",
  "vo": "Now fill in each box's interface. Almost every module needs one thing: an initialization function. Drivers usually call it open. Who calls it? The application calls the display's init. The display depends on the flash, so its init calls the flash's init. And the flash depends on the S-P-I bus, so it opens the S-P-I driver. Each module initializes what it depends on. The application calls one init, and never needs to know there's an S-P-I bus under the display."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Called twice, and after a fault",
  "vo": "Several modules can share one dependency. Here a logging module needs the S-P-I driver too, so it calls open as well. A good init can be called more than once: the second call finds the driver already up, and does no harm. One common way is a flag: already open? Then just return. Now suppose the flash fails partway through something. A very good init can be called again, to reset the subsystem and its hardware to a known good state. A good init survives being called twice. A very good one puts things right after a fault."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "The pipe looks smaller",
  "vo": "So, a logging module, built to be reused. Making a system debuggable is part of making it maintainable: the next person to add a feature needs to see inside. The trouble is, you always want to push a lot through a small pipe. And as the system grows, more modules want to talk. The pipe doesn't grow. As the system gets bigger, the pipe looks smaller. You'd like a complete mind meld with the device. What you get is a serial port, if you're lucky."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Logging takes time",
  "vo": "Before any design, a warning. Here's a task that runs on a steady beat, every pulse on time. Turn logging on, and put a log call inside the task. Sending that message takes time, so the pulse stretches. And the next pulse starts late. Logging can slow a processor down a lot. If the system behaves differently with logging on and off, look at how the subsystems' timing fits together. If the bug goes away when you turn logging off, the logging was part of the bug."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Three requirements",
  "vo": "So what must the logging module do? Three requirements. One: it has to work over different implementations underneath. A serial port, a debug packet on the network, a ram buffer read over jay-tag, or something only the development kit has. Two: logging is per subsystem. Working on the display, you don't want everyone else's chatter, but you still need to hear about a catastrophe elsewhere. Three: priority levels, so you see every detail of your own subsystem without losing critical messages from the rest."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Three requirements, one line of C",
  "vo": "Those three requirements fit in one line of C. The function name is the interface itself. Whatever is underneath, you call Log. The first argument says which subsystem is talking. The second says how important the message is. And then the message itself, a plain string. Which subsystems there are depends on your product: here, communications, display, system, sensor and firmware update. This prototype will change, but it's useful shorthand to hand to the rest of the team."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Levels, and no printf",
  "vo": "Now the levels. Their order matters. Debug is the chattiest, then information, warning, error and critical. At the top, no logging: a setting no message ever uses. The rule: a message goes out if logging is on, and its level is at or above its subsystem's output level. And the message is a plain string, not print-f with a variable list of arguments. When space runs short, print-f is one of the first things to go, so the interface carries the bare minimum. You usually need at least one number, so a second version, log with num, takes one integer too."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Pause: which messages get through?",
  "vo": "Your turn. Logging is on. The display is set to debug, so it shows everything. Comms has been turned down to errors. Here are three calls. Which of these messages reach the pipe? Two of the three. The display's debug message is right at its threshold, so it goes out. The warning from comms is below error, so it's dropped. But losing the link is critical, and critical is above error, so it gets through. That's requirement three at work: comms is quiet, but its critical news still arrives."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "An off switch, and the boundary",
  "vo": "Two more functions: a global switch, on and off. With logging off everywhere, you know for sure it isn't what's changing the timing. All logging goes through these five functions; callers get no other way in. The log's own init sets up what it depends on, like the serial driver. So swap the serial port for an L-E-D, and nothing above the bar moves. The other subsystems don't depend on how logging is done; they just call the interface. If you can say that sentence about a module, you've designed its interface."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Version your code: where to find it",
  "vo": "Someone will need to know exactly which version of the code is running. So make the version available over the main path you talk to the device on: U-S-B, WiFi, a you-art, some other bus. Best: print it at boot. If you can't, answer when asked. And if you can't do that either, compile the version into its own object file, placed at a fixed address, so someone with a debugger can find it."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Major, minor, build; and every part",
  "vo": "Use a three-part version: major, minor, build. Major and minor get a byte each; the build number gets two bytes. So one dot three dot forty-five is major one, minor three, build forty-five. If your build system doesn't bump the build number, bump it often. Numbers are cheap: two bytes go up to sixty-five thousand, five hundred and thirty-five. Logging can have a call for it, too. And anything built or programmed separately gets its own version. Say an E-E-prom is programmed in the factory: the code reads its version first, and if it matches, uses it. If not, it leaves it alone. Whatever else you can afford, check that the pieces fit."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Bring them along together",
  "vo": "Once the boxes have interfaces, there's a pull to build the fun, easy module first. Logging is a classic. Resist it. A module polished far beyond the others may not fit them when they catch up: its edges no longer line up. Keep all the modules at the same level of definition, and bring them along together. The next question for each module is its state: what it must remember between calls. Less is better, since a function without state does the same thing every time. But you usually can't remove all of it."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "The state, and where to keep it",
  "vo": "Logging's state is small: one on-off switch, and one output level per subsystem. With five subsystems, that's six values. Where do they live? One option: a structure that every caller holds and passes in. That means passing the logging object to every function that might log, and every function that calls one, even if it only passes it along. An open file handle works exactly this way. It carries the read and write position, a buffer, and where the file is on the drive. For files, carrying state around is normal. For logging, it's a lot of ceremony."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Private data in C: static",
  "vo": "Where to keep it, then? Embedded code is often C, and the object-oriented ideas still apply. The most important one is data hiding. Here's a public global in the logging file. Any other file that declares it extern can read it and write it. Then another does, and another. This is what spaghetti code is built on. Add static at file scope, and the variable is private to its file. It's still a global, but only this file can see it."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "static means two things",
  "vo": "A warning about static: it means two different things. Outside a function, it means hide me. No other file can see this. Inside a function, it means keep my value between calls. Call this function three times, and the count is one, then two, then three. It's a global variable whose scope is just that one function. Same keyword, two jobs. You'll see both everywhere."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "One structure, then an object",
  "vo": "Loose private variables are hard to keep track of. So gather them into one structure, with one private, static instance. The module's whole state, in one place, hidden in one file. To make it more like an object, create the structure in init instead: allocate it, turn logging off, set every subsystem to no logging, and hand the pointer back. Add one more function to free it. Now the caller holds the object, which brings us right back to passing it around."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "The singleton",
  "vo": "Another way to make sure everyone uses the same log is a pattern called the singleton. Here it is in C plus plus. The first time anyone asks for the logger, get instance creates it. Every call after that gets the same one. And nobody can make a second: the constructor isn't public, so new Singleton only works inside the class. It suits logging, and any single resource several parts share, like the one serial port. And since it's built on first use, an unused module costs nothing."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "A back door to private data",
  "vo": "Sometimes you need to get in from outside. To test the module from a harness, or to borrow its ram for something else. In C plus plus you'd make a friend class. In C, don't drop static. Leave the data private, and add a function that returns a pointer to it. Now a test can reach through that one hatch and inspect the state. Or another part of the system can borrow that memory while logging isn't using it. It's a back door, so use it sparingly. And guard it."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Pause: does production build?",
  "vo": "Here's the guarded version. If production is set, the preprocessor stops with an error; otherwise the function returns the pointer. Build the product with production set to one. Nothing in the product calls this function. Does the build succeed? No. The preprocessor runs before anything is compiled. It reaches the pound-error line and stops the build. The error fires just because the code is there. So the back door can't ship by accident: to build the product, you take the function out. With production at zero, the development build goes through."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Model, view, controller",
  "vo": "The low-level boxes have interfaces now. What's left are the algorithm boxes, and you want those kept apart. Model-view-controller does that. The model is the data, the state and the logic: often the algorithm that makes the product special. In a music player, the song database and the codec. The view is what goes in and comes out. Here the user may be hardware: buttons and sensors in, a screen out. The controller is the glue. It turns a button press into an event for the model. The controller changes the display; the view reports what the user did. The controller changes the model's state; the model reports errors back. And the model tells the view when data changes, while the view asks the model for data and state."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Many MVCs",
  "vo": "Everyone agrees model-view-controller has three parts. That may be the only thing they agree on. Here's the version just drawn. In another, the model takes data only from the controller. The view no longer asks the model directly. In another, the controller is a translator, and the view and the model never talk at all. And some drop the controller entirely: a model-view pattern. The name is like the word sanguine, which can mean murderous, or cheerfully optimistic. Either way, it's about someone's mood. So when someone says M-V-C, read the arrows, not the name."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Same model, two worlds",
  "vo": "Here's why this matters in embedded work. On the device, the view is hardware: the buttons, the display, the D-A-C that drives the speaker. If the algorithm only ever talks to a view, the view doesn't have to be the hardware. On a P-C, the same model can read its inputs from files, and write its outputs to files. Put every input and output of the algorithm behind a view, and you can run the real algorithm on your desk."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "A sandbox for a music player",
  "vo": "Here's a sandbox for a music player. In the middle, the model: a player class. Set the audio I-D, then play: read the audio, and write it to the D-A-C. The controller sends actions to the model and keeps a virtual system time. Play the song; the model reports back, song complete. The U-I view reads a file of button presses, passes them on, and writes what it would have shown into a virtual display file. The D-A-C view writes everything sent to the D-A-C into a file: the bitstream. And one dashed line splits the picture in two."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Pause: what gets replaced?",
  "vo": "Now move this from the P-C to the real player. Which boxes get replaced, and which must stay exactly as they are? Everything but the model. The model is kept, unmodified. The views, the controller and the files are sandbox-only code; on the device, real buttons, a real display and a real D-A-C take their place. That's the point: the code you tested on the P-C is the code that ships. And the parts you replace need strict interfaces."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "The script and the log",
  "vo": "To drive the sandbox, write an input file like a movie script: a time, an action, any arguments. At zero, power on. The log shows the system starting: sandbox version one dot three dot forty-five. At one second, play, with no song loaded: a minor error. At two seconds, a search: four songs found, one selected by its I-D. Half a second later, play: the controller loads the player for that I-D. If the wrong song plays, print the song I-D on every line. And the same script gives the same run every time, so rerun it after every small change."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "Any scale, at a cost",
  "vo": "The pattern works at any scale. Say you only want to test the code that sends a song from memory to the D-A-C. Then the file name in and the bitstream out are the view, and the conversion is the model. The file handler is the controller, because that's what changes between P-C and device. Some inputs need their own interface object, or several files. But a sandbox costs time, and a P-C isn't the device: an int may be a different width, and the compiler may behave differently. Hold off unless the algorithm is complex, or the hardware is far away. Building it now is a trade. Being able to build one is a design question."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "Four sketches, four questions",
  "vo": "Now look again at the four standard sketches of a system. Sketches are cheap: change them before you change a system's worth of code. The context diagram is a you-are-here map: what are we building? It helps when you're talking requirements. The block diagram shows the pieces and what each is for. Start with generic boxes; the chips will change. The organigram asks who is bossing this component around. It shows where subsystems fight over a resource, and helps with weird bugs. The layering diagram shows what can be hidden, and when a module has grown too big. Ask these questions now, while changing an answer costs an eraser."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "Subsystems all the way down",
  "vo": "Systems are made of subsystems, all the way down. Don't cram everything into the top-level picture. When one box gets crowded, give it its own page, where it becomes a fresh block diagram of its own. Designs don't stay still, and you don't need to update every diagram with every change. A few become documentation. Most are for your own understanding, and for talking with the team. And there are other ways to draw an architecture, like the C-four model, or the four-plus-one view model."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "Recap",
  "vo": "So: one interface, any pipe. Start every interface with an init. A good one can run twice, and it initializes what it depends on. Requirements become one line of code: log, with a subsystem, a level and a message. The pipe underneath can change. Hide state with static, and share it on purpose: one structure, a singleton, or a guarded back door. And keep the model, replace the rest. Model-view-controller turns your product's algorithm into something you can run in a sandbox, on a P-C."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "A question worth answering",
  "vo": "Here's a question worth being able to answer. Pick an object in the room, say a conference phone, and describe its architecture. Start with what goes in and out. The speaker and display are outputs; the buttons and microphone are inputs; the cable is both. Then ask how each piece works. How does the power button reach the software? A microphone means an analog-to-digital converter. Drivers at the bottom, objects above, and notice what you could reuse in the next phone. Make up the details you don't know. And draw it, even badly. The drawing is the answer."
 }
];
