// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Model a Little";
export const SLUG = "model-a-little";
export const CHAPTERS = ["Cold open","Words first","① Writing down what it must do","② When the world changes","③ Trusting what it learned","④ Choosing a process","Model a little","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Out of harm's way",
  "vo": "Autonomous systems are arriving everywhere. Drones that deliver packages. Ground vehicles that steer themselves and hunt for mines. Even spacecraft that repair satellites in geosynchronous orbit, where no person could go. They can work faster and cheaper than people, and they keep people out of harm's way. But a 2020 report on autonomy put the catch in one line: no good can come from autonomy without proper assurance."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Four challenges",
  "vo": "Assuring an autonomous system raises four big challenges. First, writing down precisely what it must do. Second, keeping it safe when its world changes after deployment. Third, trusting the parts it learned from data. And fourth, choosing a development process at all. We'll take them in order, and finish with one process that puts the answers together: small formal models, checked a little at a time, and a proven monitor watching the system once it runs."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Three kinds of system",
  "vo": "First, some words. Three quite different kinds of system get called autonomous. A tele-operated system is driven directly by a person, like a surgical robot or a remote-controlled vehicle. An automated system works largely unsupervised, but it's preprogrammed, like an industrial robot packaging products in controlled surroundings. A truly autonomous system goes further. It adapts on its own when its conditions change. Those are still rare. A 2019 Rand Corporation forecast said systems that handle unexpected events safely may be a decade or more away."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Hands on the wheel",
  "vo": "Most of what's on the road today is automated, not autonomous. A driver-assistance system can keep a car in its lane, and a safe distance from the car ahead. But it can't handle surprises, like sunlight that hides an obstacle from its sensors. So the driver must keep their hands on the wheel. The trouble is, people are poor monitors, and fatal crashes have happened. One carmaker now watches its drivers with a camera, and switches the system off if they stop watching the road. From here on, autonomous just means a system that does its job largely without people. Even an airliner counts, for most of a flight."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Critical, required, assured",
  "vo": "Next, a few definitions. A critical system is one where a malfunction could injure or kill someone, or destroy costly equipment. Many robots qualify. A payroll program doesn't. A system's requirements are the set of all its acceptable implementations. So they shouldn't be overspecified, ruling out good implementations, or underspecified, letting in bad ones. A property is a statement that must hold on every run. And assurance is confidence that the system meets its requirements."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Verify, and validate",
  "vo": "Formal methods are mathematics-based ways to describe systems and reason about them. A formal model has a precise meaning. Formal verification proves that the model has the right properties: that it's consistent, complete and safe. Validation asks a different question. Is it the right model? Does it describe what the customer actually intends? One simple, automatic tool is a consistency checker. It checks for coverage, meaning no missing cases, and disjointness, meaning no case with two answers. Others include model checkers, theorem provers, and S-M-T solvers."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "It lives in the software",
  "vo": "And what needs assuring most is the software. It runs the sensors, the processing and the communications, and it makes the critical decisions. Yet unmanned programs have traditionally focused on hardware, with the autonomy software added late, as an afterthought. So that's where assurance has to concentrate."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "The hardest part",
  "vo": "Challenge one: writing down what the system must do. In 1987, Fred Brooks put it bluntly: the hardest single part of building a software system is deciding precisely what to build. And nothing cripples a system more if it's done wrong. The autonomy community agrees. In 2016, one researcher called requirements the biggest bottleneck in autonomy. A 2020 report pointed to the lack of actionable, unambiguous requirements. And in 2021, Admiral Michael Gilday told Congress the Navy must get its requirements and systems right before investing big in unmanned vessels."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "\"Shall\" statements",
  "vo": "In practice, requirements are mostly written in natural language. Often as shall statements. The system shall not maneuver if its remaining battery power is below an operator-specified threshold. The system shall not begin a maneuver unless a specified time has passed since its last one. They're intuitive. But natural language is inherently imprecise and ambiguous. So researchers proposed alternatives: tables, and finite state diagrams. Give them a precise mathematical meaning, and they become formal requirements models, which can be checked, by hand or by machine, for completeness and consistency. And engineers find them easy to read."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "The A-7 tables",
  "vo": "The first notable requirements model was written for the flight program of the A-seven, a U.S. Navy aircraft. Instead of prose, it used tables, each defining a mathematical function, so reviewers could check that every function was complete and consistent. Working engineers trusted it. The A-seven's maintainers used it, rather than the older prose documents, whenever the flight software had to change. It even helped build the flight software for a similar aircraft, the A-six. And it shows a general lesson: requirements are far easier to work out when the system already exists, and you can study its documents and ask its maintainers."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "What the checker found",
  "vo": "Two independent review teams had inspected the A-seven tables by hand, looking for defects. Then, in 1995, researchers at the U.S. Naval Research Laboratory gave the tables a precise meaning, as a state machine, and built a consistency checker for them. They ran it over the tables. How many defects do you think it found? Your turn. Seventeen missing cases, and fifty-seven places where the tables gave two different answers. Seventy-four defects, in a document that two teams had already reviewed. Even the researchers were surprised."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Properties, and a model",
  "vo": "There are two complementary ways to write requirements formally. One is a set of properties, call it P, each a mathematical formula, perhaps derived from those shall statements. The other is a requirements model, S: say, a state machine. A model can be checked for completeness. A set of properties, for any but the simplest system, is inherently incomplete. Ideally you have both, and verify that the model satisfies every property. And a state machine can be run. Turned into a simulator, it lets a customer step through inputs and check that the behavior is what they meant."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Getting the requirements",
  "vo": "So how do you get the requirements in the first place? As the A-seven showed, it's much easier if the system already exists. For a brand-new system, agile development helps: short implement-and-test cycles, with early customer feedback, sharpen everyone's picture of what's required. Another approach works well, even for autonomous systems: interview experts, and draw finite state diagrams of the required behavior from what they say. Engineers find those easy to read and check, and they translate easily into a formal model that tools can check."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "The world won't sit still",
  "vo": "Challenge two: change. For most traditional systems, the environment is known in advance and stays put. So testing and other analysis quietly assume a fixed environment. For an autonomous system, that assumption often fails. Its environment is dynamic, and it changes after the system is deployed. The system's required behavior has to change with it. Less often, but just as hard: the requirements themselves change after deployment. How do you keep assuring a system whose target keeps moving?"
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Testing, proof, and a monitor",
  "vo": "Today, most defects are found by testing. Testing scales to huge systems, but it's largely ad hoc, so critical behaviors can go untested. Formal verification closes those gaps, but it's rarely used, partly because building the formal model takes so much manual effort. A promising middle way is runtime verification. A monitor watches the running system and its environment. When it spots a potential safety violation, it reports the hazard, or acts to remove it. That handles something neither testing nor proof can: hazards nobody predicted during development."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Building a monitor",
  "vo": "Building a runtime monitor takes three steps. First, write a formal model of what the monitor must do, and validate and verify it. Second, synthesize executable code from that model, automatically. Third, build that code into the autonomous system. In operation, if the monitor detects a potential violation, it can report it, and let the system work out a fix. That's runtime monitoring. Or it can fix the problem itself: runtime enforcement. The system does the everyday job, and a small, high-assurance monitor guarantees safety. It's useful in testing, too."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Three ways to learn",
  "vo": "Challenge three: machine learning, a key technology for autonomy, from obstacle avoidance and navigation to recognizing images. It's used when a task can't be written as an algorithm, so data teaches the module what correct behavior looks like. In supervised learning, every training example comes with its answer: features like weight and colour, and the right object. Unsupervised learning gets no answers, and finds patterns on its own. In reinforcement learning, the module acts in a model of its environment and collects rewards. Training produces a policy: a map from states to actions that maximizes the total reward."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Four phases",
  "vo": "Building a learned module takes four phases. Collect the data and prepare it: standardize it, fill gaps, and for supervised learning, label it. Train a model from it: decision rules, decision trees, or neural networks, nodes joined by weighted edges, in layers. A deep network has many layers. Evaluate the model on data it hasn't seen, usually by testing, only rarely by formal verification. Then deploy it. Today, learning usually stops before deployment. But a module can keep learning as it runs, and then the model keeps changing in operation."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Why it's hard to trust",
  "vo": "Say a trained network passes every test on data it has never seen. Why could it still fail once it's deployed? Try to name a few reasons. Your turn. First, nobody can see why it decides what it decides. Deep networks are too complex for people to follow. Second, it's only as good as its training data, which can be incomplete, inconsistent, or mislabelled. Third, the world it works in will likely differ from the one it trained in. And fourth, if it keeps learning, you can't verify it once and be done. Assurance has to continue for as long as it runs."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Verifying a frozen network",
  "vo": "So how do you assure a learned module? One way is formal verification. It only works if learning stops before deployment. The approaches are all similar. Represent the network in a verification tool, either exactly, or as an over-approximation that covers everything it could do. Then check the properties you care about against that. Many techniques have been tried, from S-M-T solvers and linear programming to abstract interpretation and reachability analysis. And sometimes the results guide further training, to produce a better policy."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Three tools",
  "vo": "Three examples show the range. One tool turns a trained network controller into a formal model called a hybrid automaton, combines it with a hand-built model of the environment, and checks the combination. Another works by simulation. When a property fails, the counterexample becomes new data for retraining. And in reinforcement learning, a safety shield can sit inside training itself. At every step, it checks that the chosen action is safe. If it isn't, the policy isn't updated. The same idea could keep assuring a module that goes on learning after deployment."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "A shield at runtime",
  "vo": "Runtime verification handles learned modules too, and it's especially good for modules that keep learning while they run. Picture the system's state space, with a safe area inside it. At each step, the learned policy proposes an action. If it keeps the system where it can always stay safe, it goes ahead. But if the next step could eventually lead the system into an unsafe area, an online shield steps in. A second policy, a mathematically based one, chooses an action that's guaranteed to keep the system in the safe area."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Simplex",
  "vo": "Another runtime approach is called Simplex. An advanced module, say a learned one, is paired with a baseline module that does a similar job more simply, but with guaranteed behavior. When the advanced module violates the requirements, control switches to the baseline. In the original Simplex, the baseline kept control from then on. But to get the benefits of the advanced module, it's better to hand control back once the problem has been dealt with. That switching logic has to be designed carefully, so the system doesn't thrash back and forth between the two."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "A taxiing aircraft",
  "vo": "Some architectures go further, with several runtime monitors at once. In one demonstration, a deep network estimates how far a taxiing aircraft is from the runway centerline, using images from a camera on board. Around it sit several monitors, a monitor selector that picks which monitor applies at each step, and a contingency manager that decides whether the selected monitor has been violated, and if so, what to do. The selector and the manager were themselves formally specified, verified and synthesized. Together they detect when the network is no longer reliable, or safety is threatened, and intervene."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "A short history of process",
  "vo": "Challenge four: what process should you use, and should formal methods be part of it? Until the late nineteen-eighties, the waterfall model dominated: finish and document each phase before starting the next. It's document-driven. In 1988, the V model added verification and validation to every phase, and model-based systems engineering attached increasingly detailed models to each phase. That's model-driven. The spiral model, the same year, added incremental development and risk management. Critics said waterfall delivered working code too late, resisted change, and drowned in documents. In 2000 came agile: small releases, fast cycles with customer feedback, and little documentation. Agile is test-driven. And most recently, DevOps folds the running system itself into an agile framework."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "Formal methods, inside models",
  "vo": "Agile brought great practices: incremental development, short cycles, early customer feedback. But it almost eliminates requirements documents, specifications and models, the things that matter most for a safety-critical system. Even its champions admit it. In 2021, the head of the U.S. Air Force's DevOps efforts said software supporting nuclear vehicles should be developed separately. In 2018, one researcher proposed a marriage of formal methods and agile, with formal methods inside an agile process. The process we'll look at flips that. It puts formal methods inside model-based systems engineering, which is spreading fast: eighty-nine percent of embedded systems in one 2018 study. Then it borrows agile's best practices. Formal methods give assurance. Agile shortens development time."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "The loop",
  "vo": "Here's the whole process as a loop. It starts with engineers building small models of the required safety-critical behavior, including the environment. Each model is formally verified, and validated by the customer through simulation. That's loop one: model, analyze, repeat, composing small models into larger ones. With high confidence in the model, the code is produced, some of it synthesized straight from the model. Loop two is testing, including runtime verification, and defects found there fix the models or the code. Then the system is deployed, and runtime verification keeps watching it, to handle environmental behavior nobody foresaw. That's loop three. And loop four: data the running system collects about its environment updates the original assumptions, and through them, the system itself."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "Model a little",
  "vo": "Three parts of the process come from agile. The first is the rhythm. A U.S. Navy rear admiral summed up agile like this: build a little, test a little, experiment a little, learn a lot. Here, it becomes: model a little, simulate a little, formally verify a little. Learn a lot. The second is the customer. Because the formal model is executable, a simulation comes almost for free. Give it a front end that looks like the real system, and customers can check whether the behavior is what they intended."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "One operation at a time",
  "vo": "The third is incremental development, producing small models instead of code. Start with one safety-critical operation, like cruise control. Model it, verify it, validate it. Then a second, like automatic parking. Verify that too. Both pass. Is the car safe? Your turn. Not necessarily. Operations interact, and those feature interactions, a kind of emergent behavior, can break critical properties. So compose the models, and check the combination. A 2009 analysis of a semiautonomous car did just that, and found eleven critical defects in its design."
 },
 {
  "id": "F30",
  "ch": 6,
  "ti": "Three more pieces",
  "vo": "Three more pieces complete the process. Runtime verification, in testing and in operation, monitoring or enforcing. A precise requirements document, built from the formal model and kept up to date: variables, data types, operations, properties, and environmental assumptions. It fixes a weakness of agile, too. In a running demo, you can't tell what's required from what just happened to be built. Is that user interface required, or one option among many? And product lines: families of related systems built from shared parts. From the second product on, a verified model pays for itself."
 },
 {
  "id": "F31",
  "ch": 6,
  "ti": "What stands in the way",
  "vo": "Formal methods have already worked on real systems: Esterel, the B-Method, Lustre, and the S-C-R toolset that grew up around those A-seven tables, to name a few. But for this process to become routine, some barriers have to fall. First, the tools: their quality, usability and robustness, and their professional maintenance. Second, the foundations: the models engineers already build need a solid mathematical basis. Third, training: most developers have none in formal methods. Fix those, and the biggest barrier should start to fall too: today's high cost of formal methods."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "Two more challenges",
  "vo": "Four challenges aren't the whole story. There's also people: how autonomous systems and humans interact. Formal methods have already cut defects in the interfaces of safety-critical medical devices. And security. For decades, formal methods have verified that critical systems keep sensitive information from leaking or being changed, and keep intruders out. But verifying the safety and security of autonomous systems, including how they interact with people, is extremely hard. It will take new research."
 },
 {
  "id": "F33",
  "ch": 7,
  "ti": "Recap",
  "vo": "In short. Write requirements as formal models that tools can check and customers can simulate. Keep a small, proven monitor watching the running system, because its world will change. Verify learned modules where you can, and shield them where you can't. And build it all with formal methods inside model-based engineering, borrowing agile's best habits. The pieces exist. Putting them together will take researchers and practitioners working on it together."
 },
 {
  "id": "F34",
  "ch": 7,
  "ti": "Title card",
  "vo": "Model a little. Simulate a little. Formally verify a little. Learn a lot."
 }
];
