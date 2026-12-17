// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Closing the Loop";
export const SLUG = "closing-the-loop";
export const CHAPTERS = ["Cold open","What it takes to move","The feedback loop","PID, one term at a time","Beyond PID","How to organise a robot's mind","Senses and smarter control","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two ways to make toast",
  "vo": "Two ways to make toast. {s1} The first uses a timer: two minutes, no matter what. Put in thin bread and it's fine. Put in a thick slice and it comes out pale. {s2} The second has someone standing by, watching the colour, and popping it up when it's golden, whatever the bread. {s3} The difference is that the second one measures the result, and uses that to decide what to do. That idea, called feedback, is how robots move precisely. And before it, there's the question of how hard a robot has to push at all."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Here's the plan. {s1} First, what it takes to move an arm: the forces and torques. {s2} Then feedback, and the controller that runs most of the world's machines, called PID. {s3} Then, how to organise a robot's whole mind, from one loop to many. {s4} And finally, the senses a robot hand needs, and two ideas for smarter control."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "One link: the pendulum",
  "vo": "Start with one link: a weight on a stick, driven by a motor at the pivot. The torque the motor needs has two parts. One part speeds the link up: mass times length squared times the angular acceleration. The other part fights gravity: m g l times the sine of the angle from hanging straight down. {s1} Say you just want to hold it still, sticking straight out. No acceleration, and the sine of 90 degrees is one. {s2} So the torque is m g l. For one kilogram at 30 centimetres, that's one times 9.81 times 0.3: about 2.94 newton-metres. {s3} That's more than a small hobby servo can hold. Just keeping an arm still takes real torque."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "From energy, in one line",
  "vo": "Where does that equation come from? One neat route goes through energy. {s1} The link's energy of motion is a half m l squared times its angular speed squared. Its energy of height, measured from the pivot, is minus m g l cos theta. {s2} Take the first minus the second: that's called the Lagrangian. {s3} There's one rule to apply to it: the rate of change of its slope with respect to speed, minus its slope with respect to angle, equals the torque. {s4} Do the two derivatives, and out comes exactly the torque equation: m l squared theta double-dot, plus m g l sin theta. The same bookkeeping works for a whole arm."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "The whole arm",
  "vo": "For a whole arm, the equation looks like this, and it has the same ingredients. {s1} M is the inertia. It's not fixed: a stretched-out arm is much harder to swing at the shoulder than a folded one. {s2} C collects the forces that appear because things are already moving. Swing the elbow fast and it yanks the upper arm sideways. These are called the Coriolis and centripetal terms, and even a simple two-joint arm has them. {s3} G is gravity, pulling on every link. {s4} And tau is the column of motor torques that have to pay for all three at once."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Two directions",
  "vo": "Like kinematics, dynamics runs two ways. {s1} Forward dynamics: given the motor torques, how will the arm move? Solve the equation for the acceleration and step it forward in time. That's simulation: trying a robot out before it exists. {s2} Inverse dynamics: given the motion you want, what torques does it take? Plug the wanted angles, speeds and accelerations straight in. Controllers do this many times a second. {s3} And designers do it once, at the start, to choose motors, gears and bearings strong enough for the job."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Two kinds of bookkeeping",
  "vo": "There are two classic ways to get those equations for a real arm. {s1} The Lagrange way keeps the energy books for the whole arm at once. Forces inside the joints never appear, and you get tidy formulas, which suits analysis and designing controllers. {s2} The Newton–Euler way treats each link separately, balancing the forces and torques on it, working out from the base and back again. It keeps the internal forces, and it's very fast for a computer to run. {s3} Both give the same answer. They're two routes up the same hill."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "The loop, letter by letter",
  "vo": "Feedback, drawn properly, is a loop. {s1} It starts with where you want to be: the reference, r. Subtract where the sensors say you are, and you get the error, e. {s2} The controller turns that error into a command, u. {s3} The robot moves. Its true state, x, is its real position, speed and force. Things the controller didn't plan for, like friction, a heavier load or a bump, push it around. {s4} The sensors measure x, never quite exactly, and report an estimate, y. That goes back to the start, and the loop runs again. {s5} The whole job of control is to choose u so that the error shrinks to zero, and x follows r, despite everything."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Open loop meets a rug",
  "vo": "Here's the difference on a robot. Tell a small rover to drive one metre, with a rug in the way. {s1} An open-loop rover runs its motors for four seconds, because four seconds was a metre on the bare floor. The rug slows it down, and it stops short. It has no idea. {s2} A closed-loop rover counts the ticks from its wheel encoders, and keeps driving until they add up to one metre, however long that takes. It arrives. {s3} Feedback corrects for anything it can measure. Open loop is only ever as good as its last calibration."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "P: push in proportion to the error",
  "vo": "Now the controller itself. Here's one joint, hanging down, told to swing out to 90 degrees. The simplest controller is proportional: push in proportion to the error. Far from the target, push hard. Close, push gently. {s1} It swings up, overshoots a little, and settles: at about 76 degrees. Not 90. It droops. {s2} The reason is gravity. Holding the arm out takes a steady torque, and a proportional controller only pushes when there's an error. So it settles exactly where the leftover error makes just enough torque to hold the weight. {s3} Turn the gain up, and the droop shrinks, but now the arm overshoots wildly and rings before settling. More feedback isn't automatically better. Too much makes a system shake."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "I: add up the past",
  "vo": "So add a second term: the integral. Keep a running total of the error over time, and push in proportion to that too. {s1} As long as the arm is even slightly short, the total keeps growing, so the push keeps growing. {s2} And it only stops growing when the error is exactly zero. The arm climbs the last few degrees and settles right on 90. {s3} The droop is gone. The price is a little more overshoot: the total built up on the way, and takes a moment to unwind."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "D: watch the speed",
  "vo": "The third term is the derivative: how fast the error is changing. {s1} If the arm is rushing towards the target, the error is shrinking fast, and this term eases off the push before it arrives, like braking before a junction rather than at it. {s2} The overshoot shrinks, the swinging dies away, and the arm settles smoothly on 90 degrees. {s3} That's PID: proportional, integral, derivative. The present error, the past error added up, and a guess at the future from how fast it's changing. Three numbers to tune, and it runs most of the world's machines."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "A PID loop in a box",
  "vo": "You may already own one of these loops. {s1} Open a hobby servo, the small motor box used in model planes and robot kits. The command pulse you send it is the reference. The potentiometer on the output shaft is the sensor. And the little driver circuit compares the two, and runs the motor. {s2} Reference in, error, command, motion, measurement, and back again. {s3} A hobby servo is a complete feedback loop, sealed in a plastic box. Push on its arm and you can feel the loop push back."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Optimal gains: LQR",
  "vo": "Tuning three numbers by hand is fine for one joint. For a whole robot, with many motors and sensors all affecting each other, there's a more systematic way. {s1} You decide two things: how much error you can live with, and how much effort, meaning motor power, you're willing to spend. {s2} Then the maths works out the best feedback gains for that trade-off. {s3} It does it by minimising one total cost: error, weighted by Q, plus effort, weighted by R, added up over time. That's the linear quadratic regulator, or LQR. {s4} Its strength is that it handles many inputs and outputs at once, in one recipe."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Look ahead; learn as you go",
  "vo": "Two more ideas from modern control. {s1} Model predictive control looks ahead. It uses a model to predict where the robot will be over the next few moments, plans the best moves, takes just the first one, then measures and plans again. It's like driving: you look down the road, but you only ever turn the wheel for now. {s2} Adaptive control learns as it goes. Pick up a heavy cup, and the arm moves differently. An adaptive controller notices, updates its model of the arm, and adjusts. {s3} It's good for changes that happen slowly, like wear or a new load, but not for sudden knocks."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Sorting control systems",
  "vo": "Control engineers sort systems into pairs, and it's worth knowing the words. {s1} Open loop or closed loop: a toaster's timer, or a thermostat. Linear or non-linear: a spring, where double the push gives double the stretch, or an on-off thermostat, which is anything but. {s2} Time-invariant or time-varying: a kitchen scale behaves the same every day, but a rocket gets lighter as it burns fuel. Continuous or discrete: an analogue circuit reacts all the time, a microcontroller samples, say, a thousand times a second. {s3} Single-input single-output, like cruise control, throttle in and speed out, or many in and many out, like an aircraft. And deterministic or stochastic: a room heater, or a drone being knocked about by random gusts."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Sense, plan, act",
  "vo": "Beyond single loops, there's a bigger question: how should a robot's whole mind be organised? The first answer came from Shakey, a robot built at SRI, the Stanford Research Institute, in the late 1960s. Sense, plan, act. Take in the world through a camera, build a detailed model of it, plan a path, and then carry it out. {s1} The trouble is that planning took a long time. {s2} And while it was thinking, the world didn't wait. The box it planned around had moved. {s3} So it worked in bursts: look, think for a long time, take a few steps, and stop to look again."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Stacked reflexes",
  "vo": "In 1986, Rodney Brooks proposed something radical: skip the world model entirely. Build the robot from layers of simple reflexes, each wired straight from sensors to motors. {s1} The bottom layer just avoids obstacles. {s2} The next one wanders about. {s3} The layer above explores, heading for open space. Each higher layer can override the ones below it when it has something to say, and otherwise leaves them alone. It's called the subsumption architecture. {s4} No map, no long thinking. Robots built this way reacted instantly and scurried about like insects."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Three layers",
  "vo": "Most modern robots use a compromise: three layers that run at different speeds. {s1} At the bottom, the controller: fast reflexes and feedback loops, running every millisecond, like the PID loops on each joint, or stopping the instant something is hit. {s2} In the middle, a sequencer, working in seconds: pick up the cup, move to the table, put it down. {s3} At the top, a planner, thinking over minutes: the route through the house, or the order of jobs for the day. {s4} Think slowly at the top, react fast at the bottom. It's called a hybrid architecture, and it's how most robots built today are organised."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Senses for a hand",
  "vo": "A robot that picks things up needs senses of its own. {s1} Tactile sensors cover the fingers with a grid of tiny pressure points, a little like skin, so the hand knows where it's touching and how hard. {s2} A slip sensor is a small roller pressed against the object. If the object starts to slide, the roller turns, and the hand grips tighter. {s3} A force sensor in the wrist is a membrane that bends slightly under load, changing its resistance or capacitance. {s4} And to judge distance without touching, there's triangulation. Shine a beam straight out, watch the spot from a camera a known distance b away, and measure the angle. The distance is b times the tangent of that angle."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Fairly near: fuzzy logic",
  "vo": "Real decisions aren't always yes or no. Fuzzy logic lets a controller reason with degrees of truth. {s1} Is a wall 1.1 metres away near? Not completely, not at all: it's near to a degree of 0.6. Fairly near. {s2} Then you write rules in plain words: if near, then slow. The more near it is, the more the rule applies. {s3} The result: instead of driving at full speed and then slamming on the brakes at some sharp cut-off, the robot eases off smoothly as the wall gets closer."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "One artificial neuron",
  "vo": "The other big idea is borrowed from the brain. An artificial neuron takes several inputs. {s1} Each input is multiplied by a weight: how much this neuron cares about it. {s2} The neuron adds up the weighted inputs and compares the total with a threshold, passing it through a smooth on-off curve called the activation function. {s3} Out comes a single signal. {s4} Wire thousands of these together and adjust the weights by showing the network examples, and it learns. Networks like this can learn to recognise patterns that are very hard to write rules for, like the electrical signals in an arm's muscles that say which way its owner wants to move a hand."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Recap",
  "vo": "So. {s1} Dynamics tells you what moving costs: even holding one small arm out takes real torque. {s2} Feedback measures where the robot is, compares it with where it should be, and corrects. {s3} PID does that with three terms: the present error, its past total, and how fast it's changing. {s4} And a robot's whole mind is layers of loops, from fast reflexes up to slow plans. {s5} Control is the loop that turns where I am and where I want to be into what to do next, again and again."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Title card",
  "vo": "Measure, compare, {s1} correct. And again."
 }
];
