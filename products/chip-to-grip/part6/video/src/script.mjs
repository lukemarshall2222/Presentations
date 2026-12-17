// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Built for Real";
export const SLUG = "built-for-real";
export const CHAPTERS = ["Cold open","A rover for dangerous air","Reading a muscle","Smarter fingers","Copying the body","The workbench","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A hand you think closed",
  "vo": "Picture a hand that closes when you think about closing it. {s1} Before a muscle moves, it fires: a tiny electrical signal, strong enough to be read through the skin. {s2} Read that signal, decide what it means, drive a motor, and an artificial hand closes around a cup. {s3} Building something like that takes nearly every idea in robotics at once: sensing, a small computer, motors and feedback. So here are some real robots, taken apart piece by piece."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Student teams have built every robot in this video. {s1} First, a rover that goes where the air might be poisonous. {s2} Then, the hand: how a muscle's signal becomes a grip. {s3} Fingers that control their own squeeze. {s4} Hands and fingers that copy the human body. {s5} And finally, the workbench: the tools and machines that robots are built with."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The job",
  "vo": "The first robot has a job nobody wants. {s1} Someone needs to know whether a building or a tunnel is full of dangerous gas, and which gas it is, without walking in to find out. {s2} So a small rover goes in instead. {s3} It drives around on its own, sniffs the air, and radios back what it found, and exactly where, to a handheld unit carried by the person waiting safely outside."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A body for rough ground",
  "vo": "Start with the body. It's a rocker-bogie, the same kind of chassis planetary rovers use. {s1} Each side has two linked frames: a rocker carrying the back wheel, and a bogie carrying the middle and front wheels. Both pivot freely. {s2} When a wheel meets a rock, the frames tilt and that wheel climbs, while the other wheels stay pressed to the ground. No springs needed. {s3} Six wheels, every one driven by its own motor, and four of them steerable, so it can even turn on the spot."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Its senses",
  "vo": "Next, its senses. {s1} An ultrasonic sensor sends out a click and times the echo, so the rover knows how far away the nearest obstacle is. {s2} A passive infrared sensor notices the warmth of a moving body, so it can report if a person is trapped inside. {s3} A set of gas sensors, each sensitive to different gases, like carbon dioxide, cooking gas and alcohol vapour. {s4} And a GPS receiver, so every reading comes with a position, and the gas can be put on a map."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Brain, muscles and a voice",
  "vo": "Now the brain and muscles. {s1} The sensors feed a microcontroller, a whole computer on one chip. It drives six DC motors, one per wheel, through motor-driver chips: H-bridges that can spin each motor either way. {s2} A low-power radio link, called ZigBee, carries the readings and the position out to the handheld unit. {s3} And two pieces of control on top. Avoiding obstacles is a simple reflex: something close ahead, steer away. And naming the gas is a job for a small neural network, which learned to tell the gases apart from examples. The team reported 98 per cent accuracy, on average."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Six months on a chart",
  "vo": "None of this was built in one go. The team planned it on a chart, six months wide. {s1} First, design and build: the computer model, the body, the motors, the sensors, GPS and the radio. {s2} Then test each part on its own, before trusting it inside the whole. {s3} Then navigation: a flowchart, the code, and trials somewhere the robot had never seen. {s4} And finally, getting the readings and the position out to the handheld. {s5} A robot is a project before it's a machine. The plan, with time for things going wrong, matters as much as the parts."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "A whisper from the muscle",
  "vo": "Now the hand. Every time a muscle tightens, its fibres fire electrically, and a little of that reaches the skin. {s1} So: two small electrodes on the skin over the biceps, the big muscle at the front of the upper arm, and a reference electrode nearby. {s2} Tense the muscle and the signal bursts into life. Relax, and it goes quiet. This recording is called an electromyogram, or EMG. {s3} The trouble is that it's tiny, around a millivolt, and it's buried in the hum picked up from the mains wiring all around us."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Amplify, then filter",
  "vo": "Two jobs come next: make the signal bigger, and make it cleaner. {s1} Here's the trick. Both electrodes pick up almost exactly the same hum, but only one sits right over the busiest part of the muscle. {s2} So an instrumentation amplifier takes the difference between them and multiplies it by 100. Anything common to both, like the hum, cancels. This one rejects it by a factor of about 300,000. {s3} Then a band-pass filter keeps only frequencies between 10 and 500 hertz, where muscle signals live. Below that is slow drift from the electrodes moving. Above it is hiss."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Into numbers",
  "vo": "A microcontroller can't work with a wavy voltage. It needs numbers. {s1} So an analogue-to-digital converter measures the signal 8,200 times every second. {s2} Each measurement becomes a 10-bit number: ten on-off bits, which gives 1,024 possible levels from the lowest voltage to the highest. {s3} Is that fast enough? The rule of thumb says you must sample at more than twice the highest frequency you want to keep. The filter stops at 500 hertz, so you need more than 1,000 samples a second. 8,200 is comfortably above that."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Squeeze a window to one number",
  "vo": "8,200 wiggly numbers a second are still hard to use. The question is simpler: how hard is the muscle working right now? {s1} So the hand takes the samples 50 milliseconds at a time. That's 0.05 times 8,200: 410 samples. {s2} It squares each one, so negatives count too, takes the average, and then the square root. That's the root mean square, or RMS: one number for the whole window. {s3} One bar per window, and the wiggle turns into a smooth envelope: low while relaxed, tall while the muscle is tense."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Deciding: a state machine",
  "vo": "Now the decision. {s1} The hand is always in one of a few states: open, intent detected, closing, or holding. {s2} Simple rules move it between them. When the RMS jumps above a threshold, that's a possible intent. If it stays above for a moment, it's real, and the motors start closing. When the fingers' sensors feel contact, it holds. When the muscle relaxes, it opens again. {s3} Why not a machine-learning model? Because this little state machine is cheap, predictable, and fast enough to run in real time on a small chip inside the hand."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Faster than a hand",
  "vo": "So how fast is it? {s1} From the muscle firing to a stable grip: about a quarter of a second. A human hand takes about 0.3. The prosthetic is slightly quicker than the real thing. {s2} Stable was measured, not guessed: the hand wore a glove with six force sensors, and a grip counted once at least two of them felt three newtons or more. {s3} Five people tried it, over four sessions of 20 grasps each, sitting and standing. About 96 per cent of grasps succeeded, as the team reported."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "A loop in every finger",
  "vo": "Another team asked a different question: not when to close, but how hard. {s1} Grip an egg too gently and it slips. Too hard and it cracks. So each fingertip has a force sensor, and the force is steered up to a target and held there. {s2} That's a PID loop in every finger. It compares the force it feels with the force it wants, and adjusts the finger's joint angle, over and over. {s3} One EMG channel on the arm says when to grip. A phone app chooses which of 16 grasp types to use: a pinch for a pen, a wrap for a ball. The team reported all 16 working, in tests with four able-bodied volunteers."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Six joints, three motors",
  "vo": "Hands have a lot of joints, and motors are heavy. Here's a trick that saves a lot of them. {s1} This three-fingered hand has six joints but only three motors, one per finger. Each motor pulls one joint directly, and the other follows along. {s2} When the first segment touches the object and stops, the pull carries on into the second, which keeps curling until it touches too. {s3} So the fingers wrap around the shape of whatever they meet, an egg, a ball or a cup, without the controller knowing the shape at all. That's called underactuation: fewer motors than joints, on purpose."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Tendons in pairs",
  "vo": "Another team copied the human finger itself. Finger prostheses are often rejected because they don't move like fingers: too few joints, too little range, and no sideways spread. {s1} This finger has tendons in pairs, like yours. Pull the one on the palm side, and it curls. {s2} Pull the one on the back, and it straightens. Two motors working against each other, just like the flexor and extensor muscles in your forearm. {s3} And it can spread sideways too, on command from muscle signals. {s4} The method has three steps: study the anatomy, work out what each part does, then imitate it. Copying nature like this is called biomimetics."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "The workbench",
  "vo": "Every one of these robots was built on an ordinary workbench. {s1} Mechanical tools: a vice, screwdrivers, wrenches, a saw, files, a drill press, a vernier caliper for measuring to a fraction of a millimetre, a hot-glue gun, and safety goggles. {s2} Electrical tools: a soldering iron, an anti-static wrist strap so you don't zap the chips, and a bench power supply. {s3} And software: free simulators and robotics toolboxes that build the joint tables, the kinematics and the dynamics for you, so you can test an arm before you cut any metal."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Machines that build robots",
  "vo": "Two machines deserve a closer look: the 3-D printer and the CNC mill. {s1} You draw the part on a computer, and software turns the drawing into a list of moves called G-code. {s2} Each line is one move. G-zero-one, X ten, Y five, means: go in a straight line to x 10, y 5. G-zero-two means: go there along a clockwise arc instead, and G-zero-three counter-clockwise. {s3} An embedded controller reads the list, line by line, and drives a motor on each axis. On many machines, encoders report where each axis actually is, and the controller corrects. {s4} Code in, motion out, sensors closing the loop. The machines that build robots are robots too."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Every box, one idea",
  "vo": "Look at the rover one more time. {s1} A body, designed for how it needs to move. {s2} Sensors, each answering one question about the world. {s3} A computer on a chip, running the program. {s4} Motors and the drivers that power them. {s5} And loops on top: reflexes, feedback, and a little learning. {s6} A real robot is every idea at once, planned and built one box at a time. And every box is something you can buy, wire and program. The rest is deciding what to build."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Title card",
  "vo": "Plan it, build it, {s1} close the loop."
 }
];
