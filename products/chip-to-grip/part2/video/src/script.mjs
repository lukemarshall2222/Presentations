// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Senses and Muscles";
export const SLUG = "senses-and-muscles";
export const CHAPTERS = ["Cold open","What a sensor does","A tour of sensors","Reading a spec sheet","Actuators: the muscles","The circuits between","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "The hot plate",
  "vo": "Touch a hot plate, and your hand is back before you've even thought about it. {s1} Nerves in your skin turn the heat into a signal that races to your spinal cord. {s2} The spinal cord doesn't wait for the brain. It fires straight back to your arm muscles, and they pull your hand away. {s3} That's a robot's loop, made of you. A sensor, the skin. A controller, the nervous system. An actuator, the muscles."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "A robot needs the same three things, and this video opens two of the boxes. {s1} Sensors: how a machine turns the world into electrical signals, and how to read a sensor's spec sheet. {s2} Actuators: the motors and pistons that turn power back into motion. {s3} And the small circuits in between."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "From the world to a signal",
  "vo": "A sensor turns something physical into an electrical signal. The thing it measures is called the measurand: a temperature, a light level, a pressure, a sound, a touch. {s1} The sensor turns it into a voltage or a current. {s2} That signal is either analog, able to take any value in its range, or digital, with only fixed levels, like on and off. {s3} Either way, it ends up in the controller."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Resistance, capacitance, inductance",
  "vo": "Most sensors work the same way. Something inside changes when the world does: a resistance, a capacitance or an inductance. {s1} A light-dependent resistor conducts better in light, so its resistance drops. {s2} Two tiny plates, one on a spring: shake them and they move closer, and the capacitance rises. Etched into silicon, this is MEMS, micro-electro-mechanical systems, the inside of almost every motion sensor. {s3} Bring metal near a coil and its inductance changes. {s4} A small circuit turns each change into a voltage the controller can read."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Inside and outside",
  "vo": "Take a small wheeled robot and start fitting sensors. {s1} Some read the robot itself: encoders count how far the wheels have turned, a monitor watches the battery, an accelerometer feels tilt and jolts. These are proprioceptive, from the Latin for 'one's own'. {s2} Others read the world. Ultrasound on the front finds obstacles. Infrared underneath spots a table edge. A gas sensor sniffs the air. GPS says where it is, and a compass which way it faces. These are exteroceptive. {s3} You have both kinds: you know where your arm is with your eyes shut, and you can see the room."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Infrared, two ways",
  "vo": "Infrared sensors come in two quite different kinds. {s1} An active one shines an invisible infrared beam and watches for the reflection. More light coming back means something is close. {s2} A passive one, the kind on a porch light, has no beam. It holds a pyroelectric crystal, which makes a tiny charge when its temperature changes. There are two, wired so their signals subtract. {s3} A person walking past warms one, then the other, so the output jumps one way, then the other. A room that's simply warm warms both equally, and they cancel. {s4} So it notices people moving, and ignores a heater that's been on all day."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Ultrasonic: timing an echo",
  "vo": "An ultrasonic sensor works like a bat: a tiny speaker and a microphone. {s1} It sends a ping, too high for you to hear. {s2} The ping bounces off whatever is in front, and the echo comes back. {s3} Say the echo arrives after 5.8 milliseconds. {s4} Sound travels about 343 metres a second, and the time covers the trip there and back, so halve it. 343 times zero point zero zero five eight, halved, is zero point nine nine. The wall is about a metre away, and the sensor works just as well in the dark."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Encoders and accelerometers",
  "vo": "Two sensors a robot uses on itself. {s1} A rotary encoder is a slotted disc on a motor shaft, with a beam of light shining through. {s2} As it turns, the slots chop the light into pulses. With 20 slots, 5 pulses is a quarter turn, 90 degrees, and pulses per second give the speed. {s3} An accelerometer is a tiny mass on springs inside a chip. Speed up, and the mass lags behind. {s4} It also feels gravity. Sitting still, it reads one g, straight down. Tilt it, and that pull moves to another axis, which is how a robot, or a phone, knows which way is up."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "A sensor for almost everything",
  "vo": "There's a sensor for almost anything. {s1} Touch sensors feel a finger's capacitance. Pressure sensors change resistance when squeezed. A temperature chip's voltage rises ten millivolts per degree. Colour sensors measure red, green and blue separately. {s2} GPS times signals from satellites. A magnetic sensor measures the Earth's field, so it works as a compass. A microphone and amplifier pick up sound. A flow sensor counts one pulse per turn of a little rotor. {s3} A rain sensor notices water bridging its tracks. A gas sensor's heated element changes resistance in certain gases. A camera module can read faces. And a biosensor uses a biological layer that reacts to one particular substance."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Accurate versus precise",
  "vo": "The first two words on a spec sheet are easy to mix up. Picture a dartboard with the true value in the middle. {s1} Accuracy is how close readings land to the truth. Precision is how close they land to each other. A tight cluster in the wrong place is precise, but not accurate. {s2} Scattered readings centred on the truth are accurate on average, but not precise. {s3} In numbers: the true pressure is 101.0 kilopascals, and a sensor reads 100.2, 100.3, 100.2. They agree within a tenth, so it's precise. But they're about 0.8 off, and that gap is called the error."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "One curve, five numbers",
  "vo": "Most of the rest fits on one curve: input along the bottom, output up the side. An ideal sensor draws a straight line. {s1} Its slope is the sensitivity: how much the output moves per step of input. {s2} Real sensors wobble around the line; the biggest gap is the linearity. {s3} Zoom in and the curve is a staircase. The smallest step it can tell apart is the resolution. {s4} Push too far and the output stops changing, pinned at the top: saturation. {s5} And the stretch of inputs it's built to measure is its range."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "How fast, and how repeatable",
  "vo": "Two more. Suppose the input changes all at once. {s1} The temperature jumps. {s2} The output doesn't jump with it; it creeps up and settles. {s3} The time to get 95 percent of the way is the response time. A slow sensor reports the world as it was a moment ago. {s4} Repeatability asks: same sensor, same conditions, again and again, same answer? Reproducibility asks the same with a different instrument, person or lab."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Actuators: the muscles",
  "vo": "Now the muscles. An actuator turns energy, electrical, compressed air or oil under pressure, into a force, or a turning force, a torque. {s1} Rotary actuators turn, and are rated by torque and speed. Linear ones push and pull, and are rated by stroke, how far they travel, plus force and speed. {s2} They drive a joint directly, or through gears, chains, belts, cables or screws, which trade speed for force."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "The electric motor",
  "vo": "The workhorse is the electric motor. {s1} A wire carrying current through a magnetic field feels a push, sideways to both: the Lorentz force. Wind the wire into a loop on a shaft, and one side is pushed up while the other is pushed down, so it turns. {s2} Reverse the current and the push reverses: the motor turns the other way. That's a DC motor, which drives most small robots' wheels. {s3} An AC motor's fixed coils make a field that rotates. It induces currents in the rotor, which gets dragged round after it. These induction motors are the tough workhorses of factories."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "The stepper motor",
  "vo": "A stepper motor moves in fixed clicks. Switch one coil on and the magnet rotor lines up with it. {s1} Switch on the next, and the rotor follows: one step. {s2} And again. {s3} And again. {s4} Real steppers have many more steps, often 200 a turn, 1.8 degrees each. Count the steps you've sent and you know the angle without measuring it, as long as it never slips. That's why they run 3-D printers."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "The servo: a loop in a box",
  "vo": "A servo is a small box with three wires: power, ground and signal. {s1} Inside: a DC motor, gears, a driver circuit, and a potentiometer on the output that measures its angle. {s2} You command it with a pulse every 20 milliseconds. About one millisecond sends it to one end, one and a half to the middle, about two to the other end. {s3} The driver compares the angle you asked for with the angle it reads, and runs the motor until they match. Push it, and it pushes back. A sensor, a controller and an actuator in one box: a robot loop in miniature."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Straight-line motion",
  "vo": "For straight-line motion, the common trick is a screw. {s1} A screw is a ramp wrapped round a rod. Turn it, and a nut on the thread slides along. {s2} So a linear actuator is a motor, gears and a long screw. The nut and its rod travel in and out, and how far is the stroke. {s3} A sliding sensor, a linear potentiometer, tells the controller where the rod is. {s4} Two smaller options: a solenoid, a coil that yanks a plunger in, and muscle wire, an alloy that shrinks when a current heats it."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Air and oil",
  "vo": "The same cylinder can run on two fluids. {s1} Pneumatic actuators use compressed air: light, clean and fast. But air squashes, so they're springy and hard to stop at an exact spot. Perfect for grippers that are just open or closed. {s2} Hydraulic actuators use oil under high pressure. Oil hardly squashes, so they're stiff and precise, with the biggest forces of any actuator: excavators, presses, the largest robots. {s3} Both push in a straight line; add a crank and they turn."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "One battery, many voltages",
  "vo": "The power supply turns one source, the mains, a battery, a fuel cell or the sun, into the voltages each part needs. Take a 12-volt battery. {s1} The motors might take the full 12. {s2} A regulator makes a steady 5 volts for the controller, {s3} and another makes 3.3 for the sensors. Each rail must hold steady even when a motor suddenly gulps current, or the controller can reset mid-move."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "The H-bridge",
  "vo": "To drive a motor both ways, you need an H-bridge: four switches in an H, with the motor across the middle. {s1} Close top-left and bottom-right, and current flows through the motor from left to right. It turns one way. {s2} Close the other diagonal instead, and the current reverses, and so does the motor. {s3} Never close both switches on one side. That connects the supply straight to ground: a short circuit called shoot-through, which can destroy the switches instantly."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Speed by switching: PWM",
  "vo": "For speed, the same switches flick on and off, very fast. {s1} On a quarter of the time, a 12-volt supply averages 3 volts, and the motor turns slowly. {s2} Half the time, 6 volts. {s3} Three quarters, 9 volts: fast. {s4} The switching is far too quick for the motor to follow, so it feels the average. This is pulse-width modulation, PWM. It wastes very little power, because each switch is always fully on or fully off."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Small into big: the amplifier",
  "vo": "Last, the amplifier. A microphone's signal is a wiggle of a few thousandths of a volt. {s1} An amplifier {s2} makes a copy, the same shape but much bigger, big enough for the controller to read. {s3} Its cousin, the buffer, keeps the voltage the same but supplies more current, so a weak source can drive a hungry load."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Recap",
  "vo": "So: the robot loop, with two boxes opened. {s1} Sensors turn the world into voltages, mostly by letting it change a resistance, a capacitance or an inductance. {s2} Actuators turn power back into motion: motors spin, steppers click, pistons push, servos hold. {s3} In between, the power supply makes the voltages, the H-bridge sets direction, PWM sets speed, and amplifiers make small signals readable. {s4} Sensors turn the world into voltages, and actuators turn them back into motion."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Title card",
  "vo": "Skin and muscle, {s1} or sensor and motor. The same loop, either way."
 }
];
