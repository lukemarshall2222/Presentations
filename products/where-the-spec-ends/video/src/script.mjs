// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Where the Spec Ends";
export const SLUG = "where-the-spec-ends";
export const CHAPTERS = ["Cold open","Why it's hard","How it's done today","One description, two sides","The Capability Representation","Capability Analysis Tables","Drawing the line","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Avoid obstacles",
  "vo": "Here's a simple order for a robot: avoid obstacles. Simple, until you ask what counts as an obstacle. If the real goal is to keep the robot from damaging itself, an obstacle is anything that could hurt it. So it dodges raindrops, and drives straight through a drywall panel. If the goal is to keep it from damaging its surroundings, it's the other way round: it steers around the drywall, and ignores the rain. The same two words describe two opposite robots. And which one you wanted has to be written down somewhere."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "No spec, no verification",
  "vo": "On paper, engineering goes in three steps. Specify what's required, design something that meets it, then verify the design against the specification. Without a specification, there's nothing to verify against. So the specification has to be specific enough to check. But not so detailed that it dictates one particular design. For autonomous systems, striking that balance turns out to be the hardest part. So this video is about one question: where does the specification end, and the design begin?"
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Same input, same output",
  "vo": "Compare ordinary software. In a word processor, if you type a k, the document must store a k, and the screen must show a k. Never an m. Same input, same output, every time. That predictability is exactly what makes it checkable. An autonomous system is different. It may need to take different actions in situations that look the same on the surface, and sometimes even in situations that really are the same. It's unpredictable by design. That's the whole point of it, and it's the problem."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The lookup table you can't write",
  "vo": "Suppose you tried to write down, in advance, the right action for every situation. A lookup table. Temperature, visibility, an earthquake, a torrential downpour, a bystander. Battery level, tire tread, a worn or blocked sensor. And every combination of them. You'd never finish. And if you could, you wouldn't need autonomy at all: the table would do. What you can state in advance is the inputs and outputs: what the system can sense, and how it can move. What you can't state is which output goes with which input. That choice is handed to the system, so it's unknown to whoever writes the specification."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Said in the negative",
  "vo": "So requirements for autonomy tend to be written in the negative. The system shall not hit things. Fine. But what should it do instead? Stop? Turn left? Turn right? Back up? It depends on its goals, on the state of the robot, and on the state of the world at that exact moment. Until you know the situation, you can't pick. So a good specification has to carry uncertainty and abstraction on purpose. It defines the room the robot has to decide in, without deciding for it."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Half an inch",
  "vo": "Here's why it's hard in practice. Change one measurement on a robot by half an inch. The effect on its structure is predictable; you can work it out. The effect on its autonomous behavior isn't, even for experts. And the systems engineers who write specifications are rarely trained in autonomy. So, wanting something testable, they slide into design, spending weeks, months, even years scripting the exact sequence of actions the robot should take. Try telling them apart. Four statements. Which say what the system must achieve, and which say how? The first and third are specification: a goal, and a measurable accuracy. The second and fourth are design: they choose how the robot behaves, and how it's built."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Formal specification",
  "vo": "How do people specify autonomy today? One family is formal: set-based models and temporal logics that describe the system mathematically. A formal model of avoidance might say: the system must be able to stop, turn left, turn right, back up, and move forward when nothing's in the way. And then: it must choose which motion to make based on the obstacle, with more rules for when to choose which. But look at what's happened. That isn't just the goal any more; it's a design. Only designs that fit the model are acceptable. Instead of marking where the specification ends, it blurs the line."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Proofs, and their blind spot",
  "vo": "Formal models do pay off. Solvers can comb a model for contradictions, turn up missing requirements, and, if the design matches the model, prove coverage and consistency, with no endless loops. But an autonomous behavior often assumes its safety comes from a layer below it: a path planner that counts on a separate obstacle-avoidance behavior underneath. And some flaws live in the environment itself, not in the system's assumptions about it. A model of the system can't catch those. At best it can flag when the world isn't behaving as assumed, and only if the sensors can tell. You can't even be sure the right tests were run."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Goals and policies",
  "vo": "The other family starts from goals. Goal-based requirements engineering stacks four levels: the goals, how to compose them, the adaptation mechanisms, and which mechanisms exist. Policy-based approaches attach rules to situations, with probabilities saying which rule fits where. And space missions, from the first autonomous spacecraft experiments to the Mars rovers, specify high-level planning and low-level control separately, and test the environment assumptions in the field. Each of these helps. But each one, sooner or later, spells out how the behaviors fit together inside the requirements. Which means it's designing the autonomy again."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Capability",
  "vo": "One approach starts from a single word: capability. The dictionary calls it the power or ability to do something. Split that sentence. The power is what a robot provides: a behavior, sitting ready to run. Call it a provided capability. The something is what the user needs done: a task, a change that has to happen in the world. A desired capability. Here's the key idea. To specify a task and to specify the behavior that does it, you need exactly the same information: the same level of detail, the same uncertainty, the same constraints, the same measures. So treat them as two faces of one thing. Every capability is both a task and a behavior. That's the task-behavior duality."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "grasp cup",
  "vo": "Take a capability called grasp cup. As a task: the robot starts with its gripper not touching a cup, and ends with the gripper holding it so that it can't slide along, or turn around, any axis. As a behavior: a sequence of actions, or rules that generate them, that takes the gripper from the first state to the second. Same information, two readings. Now change the behavior so it only works on cups with handles. That's no longer grasp cup. It's a new capability, grasp cup-with-handle, with its own task. Change either side, and you have a different capability."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Correct, and adequate",
  "vo": "Once tasks and behaviors share one language, you can compare them. Designing a behavior means shrinking the distance between what the robot does and what it's supposed to do: say, between grasp cup-with-handle and grasp cup. Verifying it means asking two questions. Is it correct? Will it make the system take the right actions? And is it adequate? Is it close enough to the desired capability to meet its performance needs? The approach here takes on the first question, correctness. Measuring that distance, adequacy, is still an open problem."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "What a task needs, what a behavior needs",
  "vo": "Two IEEE standards efforts have worked out what each side needs. To define a robot's task: the command that starts it, how the job should be done, the result wanted and how it'll be judged, the constraints, and the resources: the environment, the platform, the objects, anything that gets used up. To define an autonomous behavior: the starting state of the system and the world, how the behavior works, what it can do, how it decides, what it senses, and the end state it's after. Put them side by side and they're asking for the same things. That shared core is what a capability has to capture."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Four facets",
  "vo": "From that shared core comes a Capability Representation: four facets that together describe any capability. Context: the task as the user understands it. The goals, the outcome wanted when things go right and when they fail, the measures that judge it, and when it may be used. Action: how the task gets done. For autonomy, this is where you mark the boundary of what the robot decides for itself. Platform: the hardware. Some behaviors need color images; others need a gripper. And Environment: the world it works in. Flat ground or deep water, a simulation or the real thing, what it must touch, what it mustn't, and what gets used up along the way."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Trees you stop early",
  "vo": "Each facet is a branching tree of options. In Action, a grasp is a gripper-centred action, as opposed to moving the arm or the whole body, and below grasp sit many particular grasps. Stop the description at grasp, and you've specified a range: some grasp, without saying which. Stop at the root, and you've said: anything. Stopping early is how a specification leaves room. And there are two different reasons to stop: abstraction, and uncertainty. They look alike on the page, but they mean opposite things for verification."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Abstraction vs uncertainty",
  "vo": "Here's the difference. Say the Environment facet reads: a flat surface, perpendicular to gravity. Rugged outdoor terrain is out. As an abstraction, it means every flat floor is in: a concrete parking garage, a carpeted office, a tiled kitchen. The robot must work on all of them, and verification has to show it. As uncertainty, it means nobody knows in advance which one it'll be, and any of them is acceptable. In the Action facet, uncertainty is exactly where the autonomy gets to choose. Now delete three words: perpendicular to gravity. As an abstraction, what must the robot handle now? Walls, as well as floors. Any flat surface, at any angle. Three words widened the job enormously."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "move-motor",
  "vo": "Now a concrete case: about the simplest behavior there is, move-motor, on a robot arm mounted on a spacecraft. It does three different jobs. After launch, a system checkout confirms each motor gets power and commands. Then calibration checks that each motor is still accurate enough. And during autonomous work, an avoidance routine calls it over and over, to reach goals without hitting the spacecraft. The core representation is short. Action: the motor moves itself, relative to its own frame. Platform: a motor, and some sensor, any kind, deliberately left open. Context: left open too, until we know the job. Environment: a temperature between two limits, tagged all: it must work at every temperature in that range. The evidence can be the manufacturer's certification, rather than a test at every degree."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Three success tags",
  "vo": "What changes between the three jobs is the Context, and with it, the success tag: how success will be judged. Checkout: any start, any end, as long as the motor moved far enough for the sensor to notice. The tag is any. One working case is enough, so a single demonstration verifies it. Calibration: a specific start, a specific end, reached within a tolerance. The tag is accuracy. Now it has to hit the target, which may take many trials to show. Avoidance: the goal isn't a position at all. It's to follow whatever speed and direction it's commanded. The tag is range: it must respond correctly across every input it could get, which means a lot of testing. Same motor. Three specifications. Three very different amounts of verification."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Which can stand in?",
  "vo": "Because all three are written the same way, you can compare them directly. Calibration's move-motor pins down everything that checkout leaves vague. So a motor that meets calibration's specification can do the checkout job. Not the other way round: a motor that merely moves is no proof it can hit an exact angle. And avoidance has a different kind of goal altogether: an action to follow, not a position to reach. So it can't stand in for either one. Same hardware, but not the same capability."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "A table for people",
  "vo": "The representation is precise, but it's not friendly to read. And it deliberately stops where the design begins: it says what's wanted and how it'll be judged, not how the behavior works. So the design needs its own record, one that people can read and check: the Capability Analysis Table. One table per behavior, at one level of detail. It records the design that's meant to meet the specification, and the specification each smaller behavior inside it must meet."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Braitenberg vehicle",
  "vo": "Here's the smallest example: a Braitenberg vehicle. Two light sensors at the front, two motors at the back, wired crossed: the left sensor drives the right motor, and the right sensor drives the left. Its table has one row per output, the things it can affect: the right motor and the left motor. And one column per input: the left sensor, the right sensor, and two fixed parameters, a and b. Where a row meets a column there are two cells: a condition, and the behavior that runs. Whenever the left sensor has a reading, the right motor runs at a times that reading, plus b. So the brighter side drives the far wheel faster, and it turns toward the light."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Conditions and states",
  "vo": "Conditions come in three kinds. T, a trigger: something that must be true to start, but isn't passed into the behavior. P, a precondition: information handed over at the start, that doesn't need updating. O, ongoing: information that keeps arriving while the behavior runs. Every condition in a row must hold for that row's behavior to fire. Two more columns track states: the old state and the new one. They say who may follow whom. A state that never appears as an old state is a dead end: once you're there, you stay. And every row gets an entry, even when the answer is any or none, so you can see that someone actually thought about it."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Reading the gaps",
  "vo": "Tables like this make gaps visible, even before you know what the behaviors do. Here are three rows. At the start, B1 runs. B1 hands over to B5 when a certain variable updates. And B5 hands back to B1, when B5 succeeds. Something's missing. What? A row for when B5 fails. If success has a row, failure needs one too. Without it the table is incomplete, and you can see that without running anything. The same kind of reading catches more: no exit state, when the behavior must end cleanly; or a value that must stay in a range, with no row saying what happens when it leaves."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "System checkout",
  "vo": "Now a real design: the system checkout for the spacecraft arm. Its table chains five behaviors. Move the arm motor. Then the gripper motor. Then the camera's pan-tilt motor. Then take a picture, and send it home as a test message. Then exit. If any of them fails, a fault response shuts the system down gracefully. One variable runs through the chain: the active motor's ID. The arm behavior sets it to arm, the gripper behavior changes it to gripper, and the camera behavior to camera. If it's ever wrong, that's a failure. And every motor behavior needs the same inputs: which motor, where it is, how far to move it, where it started, and how close counts."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "Tables inside tables",
  "vo": "Each behavior in that chain can have a table of its own. Zoom into move-arm-motor. At this level the cells aren't behaviors any more; they're plain math. The motor command depends on the tolerance, and on how much change in pose remains: the goal change, minus how far it has already moved. This is where the hierarchy bottoms out. The inputs line up one-to-one with the level above: current pose with current pose, goal change with goal change, starting pose and tolerance with theirs. And the inner table's last row is the exit the outer table was counting on."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "Verify it once",
  "vo": "Because every behavior is the dual of a task, you can swap each one in the table for its capability. Look at the arm and gripper behaviors. They're the same model of motor, using the same inputs and the same control equation. Only the motor's ID, its starting pose and its tolerance differ. So turn those into parameters, and you get one capability, move-X-motor, that does both jobs. Its table has the same structure as the arm's. Two things to verify become one, verified once and reused. The camera's motor takes different inputs, so it keeps a capability of its own. Matching specifications is how you find the parts you can reuse."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "Here be specification",
  "vo": "So where does the specification end? With these two tools, there's a clean rule. If it's in the Capability Representation, it's specification: what's wanted, where it must work, and how it'll be judged. The table holds the design. If the representation starts filling in the table's cells, saying which behavior runs when, it has stopped specifying and started designing. And the line itself sits exactly where the specification declares its abstraction and its uncertainty: the point where it says, from here on, the robot decides."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "What verification gets",
  "vo": "So verification gets four things out of it. Specifications it can test: each success tag says how a capability will be judged, and how much evidence that takes. Quick structural checks: does the platform actually provide every input and output the table asks for? A glance along the rows and columns tells you. Gaps a tool can find, like a range with no row for what happens outside it. And the tables are deliberately redundant, so people can check them by hand without having to trust software to interpret them. And a structured bridge between the physical system and formal verification tools, because the specification and the design are both written down in a form those tools can take."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "Recap",
  "vo": "So, to specify an autonomous system without designing it: Treat every task and every behavior as two sides of one capability, described in one language. Describe that capability in four facets. Stop each one on purpose: abstraction where every option must work, uncertainty where the robot decides. And tag how success will be judged. Then record the design in a table of inputs, outputs, conditions and states, where the gaps show. Say what it must achieve, and stop exactly where the robot is meant to decide."
 },
 {
  "id": "F30",
  "ch": 7,
  "ti": "Title card",
  "vo": "Where does the specification end? Right where the robot decides."
 }
];
