// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Every Arrow Crossed";
export const SLUG = "every-arrow-crossed";
export const CHAPTERS = ["Cold open","The double-V","What nobody can write down","What nobody can predict","What nobody can measure","It changes after you check it","Every arrow crossed","A new map","Models","Abstraction","Testing","Tools","Hard, not hopeless","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Old problems",
  "vo": "Verifying any system is hard. You need requirements that are adequate, simple and testable, and you have to get them from real users. You need the pieces to fit together into one coherent design. You need tests that gather enough evidence to show the system meets its requirements, and those are slow and expensive. And you have to keep the specification and the design in step as the constraints change. None of that is special to autonomy. So what is it about autonomous systems that makes verification so much harder, that we have to rethink the whole approach?"
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "A diagram, crossed out",
  "vo": "Here's the plan. We'll take a diagram that testers use to plan verification. Every time autonomy breaks one of its assumptions, we'll cross out the arrows and tests that depend on it. By the end, hardly an arrow is left standing. Then we'll turn the damage into a map: twenty-seven open research questions, in four areas."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Going down: models",
  "vo": "This is the double-V, a diagram for testers from Carnegie Mellon's Software Engineering Institute. The downward stroke is the design phase. It starts from models of what the users need, then the system requirements, the architecture, the components, and finally the individual units. Each step down adds detail. And every model gets its own tests, so the design can be checked before anything is built."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Coming back up",
  "vo": "The upward stroke is integration. Units are built, then combined into components, components into subsystems, and subsystems into the integrated system, until you have the operational system. Every level has its tests too: unit tests, integration tests, system tests, and at the very top, acceptance tests."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Two more pieces",
  "vo": "Two more pieces make it a double-V. Dotted links tie each tested model to what gets built from it, level by level. And a line splits the diagram in two. Below it is verification: did we build the system right? Above it is validation: did we build the right system?"
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "What it takes for granted",
  "vo": "The diagram quietly assumes a lot. That each test really relates to the model or the part it's attached to. That we know how the models are created, and how the parts relate to each other. And that passing the tests is real evidence, enough to reduce the risk of putting the system to work. Autonomy breaks many of these assumptions. Let's take them one at a time, and mark the damage on the diagram."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Nobody can write the spec",
  "vo": "First: specification. A physical part is specified by its properties: its dimensions, weight, hardness, electrical resistance, heat tolerance. Set a threshold, measure, and check. But for behavior, we have no measurable descriptors at all. The whole point of an autonomous system is that it picks the right action when we don't know in advance what the circumstances will be. We use autonomy precisely because we don't have enough information to write a clear, well-defined specification. So at the top of the V, we can't set goals and metrics, and we can't write tests that prove the system does what's expected, because nobody can define what's expected."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "No tools for the parts",
  "vo": "Second: analysis tools. As you dig into the components of an autonomous system, you lose track of how each one affects the performance of the whole. Each piece relies on assumptions made at the level above. And we don't have solid analysis tools at the architecture, component and unit levels, so tests there can't tell us whether the pieces will do their jobs, or help us write better requirements for them. The design-phase tests at the lower levels get crossed out."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Emergent behavior",
  "vo": "Third: emergent behavior. Some unexpected interaction between the platform, the environment and the designed behavior changes what the system does, in a way the designer never planned. And because we can't predict when that will happen, we can't make the leap from the design-phase tests to the parts we actually built, or know when the tests on those parts will turn out to be wrong."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Concrete and gravel",
  "vo": "Fourth: the unknown unknowns. What an autonomous system does is shaped by where it is. A system that performs perfectly on a clean concrete floor may fail catastrophically in a gravel parking lot. So to specify the behavior, we'd have to specify which factors in the environment drive it. But we have no tools, no methods, not even rules of thumb for finding them. Every simulation and every test rests on the factors we assumed don't matter, and quietly left out of our models, designs, simulations and tests."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Too many cases",
  "vo": "And we can't include them all. Even counting only the factors we know matter, the combinations explode. Three factors with four settings each give sixty-four situations. Ten factors give over a million. Twenty give about a trillion. That's the state space explosion problem: it's simply not tractable to test an adequate fraction. So design tests can't tell us which properties will hold outside them, and acceptance tests can't predict what the system will actually do in the field."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "The bug that won't come back",
  "vo": "Fifth: reproducibility. During a test, a robot shows a bug. You change the code. Then you rerun the same test, with the environment and the robot set up as exactly as you can, and the bug doesn't appear. Is it fixed? Your turn. You can't tell. A bug like this may never show up again, even if nothing was fixed at all."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Why it hides",
  "vo": "Why can't you tell? The bug may depend on a race condition inside the system, where whichever message arrives first decides what happens. It may depend on tiny differences in the timing of events. Or on how the environment and the platform happened to respond to the actions the system chose. Without reproducibility, we can't be sure that what we saw in a test is actually true, or that it predicts the next identical test, let alone the field. That undermines every test of the built system."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Where was it, really?",
  "vo": "Sixth: ground truth. That's the measurement of what actually happened, as opposed to what the system reports happened. For a ground vehicle it's easy: GPS, accurate localization, or, if all else fails, a tape measure. But you can't pause a drone, an underwater vehicle or a spacecraft, and have it sit still while you measure. Tracking systems for aerial robots exist, but even the best have blind spots. At sea and in space, the best we have is limited outside sensing, and the vehicle's own report of where it is. If we can't tell what the system is doing from what it says it's doing, the test results don't show its real performance, and we can't climb from one level of the V to the next."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Messages that arrive late",
  "vo": "Seventh: communication latency, between teams of robots, and between a robot and its operators. Underwater, messages travel as sound, over long and unpredictable paths, so they arrive late or not at all, and they mustn't overlap. In space, the delay from distance, and the blackouts when a planet gets in the way, can be predicted. But processing on the ground, between the receiving station and the operator, adds delays that can't. Delays run from under a second to, for distant spacecraft, indefinitely long. Race conditions, and decisions made on information that arrives at different times, reach every level of testing on the built system."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "It learned in the field",
  "vo": "Eighth, and last: learning. Some systems keep learning as they run: how to turn sensor data into a model of the world, or which actions work better in which situations. Say one passes every acceptance test, and goes to work. Then it keeps learning in the field, for a month. What do those acceptance tests tell you now? Your turn. Much less than you'd like. The system in the field may be fundamentally different from the one that was accepted."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Three assumptions, gone",
  "vo": "The top of the V rests on three assumptions. That the thing that finished verification is the thing being accepted for use. That system test results can justify the choice of acceptance tests. And that acceptance tests predict future performance. A system that learns after it's deployed breaks all three. We can prove it meets its requirements today. We can't say whether it will keep meeting them."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Every arrow crossed",
  "vo": "Put all eight together, and this is what's left of the double-V. Specification, analysis tools, emergent behavior, the unknown unknowns, reproducibility, ground truth, communication, and learning. Almost every part of the verification process has to be rethought for autonomy. So we can't organize the open problems around the V. We need a different map."
 },
 {
  "id": "F19",
  "ch": 7,
  "ti": "Four areas, twenty-seven questions",
  "vo": "So instead, the open problems are grouped by what they have in common, into four research areas. Models: how we build them, and what they need to contain. Abstraction: how much detail to keep, in models and in requirements. Testing: how to test, and what a test can actually tell us. And tools: the new ones we'll need. That's twenty-seven challenges in all, and some belong to more than one area. Here they are, briefly."
 },
 {
  "id": "F20",
  "ch": 8,
  "ti": "What makes a model adequate?",
  "vo": "Models first. Challenge one: how do you create an adequate model of the system, adequate for what the people verifying it need? A good model is itself an analysis tool. It should show the same emergent behavior as the real system, since spotting that is one of the main reasons to have a model. And it exists to shrink the state space. Models get built all the time; when one is adequate is still an open question. Challenge two: common models and frameworks, broad enough to standardize how autonomous systems are evaluated, and how we interface with them."
 },
 {
  "id": "F21",
  "ch": 8,
  "ti": "Black boxes and missing pieces",
  "vo": "Next, black boxes and missing pieces. Challenge three: when the system is a black box, and its design is hidden from the people verifying it, how do you build a model from observations alone, one precise enough for formal analysis? The double-V assumes design and testing happen together. Here, they don't. Challenge four: how do you find and model the components you haven't captured yet? Every model leaves things out, and some of those turn out to matter, like how the colour of daylight changes with the time of day and the time of year, or how contact between spacecraft depends on the materials involved. There's no existing solution."
 },
 {
  "id": "F22",
  "ch": 9,
  "ti": "How much detail?",
  "vo": "Abstraction. Challenge five: what level of fidelity do you need to get the information you're after? Too abstract, and the model can't tell you anything. Too detailed, and it's too complex to use. Challenge six is the mirror image of challenge four. Instead of adding missing pieces, you prune. How many details of the environment must be specified? And which parts of the environment, the robot and its algorithms can't be abstracted away without undermining the verification?"
 },
 {
  "id": "F23",
  "ch": 9,
  "ti": "Where requirements end",
  "vo": "Then requirements. Challenge seven: where does specifying requirements stop, and designing the system start? For autonomy, there's no clean line from abstract to detailed. The path winds: a unit's specification depends on higher-level design choices, while those choices depend on which units you picked. Challenge eight: how do you capture the system's implicit goals, not just the explicit ones? And challenge nine: how do you integrate performance, safety and security? Autonomous behaviors blend them on purpose. An obstacle-avoidance algorithm on its own is judged by safety. In use, it's judged by what it does for the mission."
 },
 {
  "id": "F24",
  "ch": 10,
  "ti": "How much is enough?",
  "vo": "Testing is the biggest area. Challenge ten: when is there enough evidence to say an autonomous system has been verified? Every kind of system faces that question, but state space explosion makes it far harder here. Challenge eleven: a simulation shows a boundary case, say a bad outcome that happened only because one message arrived before another. Can you make that happen in the physical world, to check it? Often you can't, and then you can't tell whether the simulation was right. It's still very much unsolved."
 },
 {
  "id": "F25",
  "ch": 10,
  "ti": "Tests that generalize",
  "vo": "Scenarios. Challenge twelve: how do you design tests so that passing them shows a more general capability? Otherwise, acceptance tests predict nothing outside their own conditions. Challenge thirteen: how do you choose reference missions that are hard in the right way, so doing well shows the capability of the whole system, not of a few components? And challenge fourteen: how do you choose test sets that give you the data to build models, or find where the boundaries and faults are in the state space? That's testing to learn, rather than testing to assure."
 },
 {
  "id": "F26",
  "ch": 10,
  "ti": "What do we measure?",
  "vo": "Metrics. Challenge fifteen: once you have a reasonable model, how do you know it captured every emergent behavior? Challenge sixteen: operators can describe the task, but they lack tools to measure how well a robot does it, in a way that consistently reflects what it can really do. Challenge seventeen: two systems solve the same task, and both pass. Which is better, when the metric is only success or failure? And challenge eighteen: a requirement says the robot must avoid obstacles optimally. What does optimal mean, and how would you test it? That one has no answer yet."
 },
 {
  "id": "F27",
  "ch": 10,
  "ti": "From samples to the whole",
  "vo": "Assurance. Challenge nineteen: from a finite set of samples, how do you predict performance across many variables? The key is finding which few factors have an outsize effect in a given situation, so predictions need as few samples as possible. That's the state space explosion problem at its core, and there's no general approach yet. Challenge twenty: today's autonomy frameworks capture the structure of a design, not what happens when its parts interact, with each other and with the world. So they can't tell you whether every emergent behavior was found. Existing frameworks don't address this yet."
 },
 {
  "id": "F28",
  "ch": 11,
  "ti": "New tools",
  "vo": "Finally, tools. Challenge twenty-one: what new tools and techniques do we need? It depends on the process. Checking the design as you go against a behavior oracle, which defines the right action for each situation, needs different tools from verifying the system once the design is finished. Challenge twenty-two: how do you verify that a physical robot is fit for a task? Some cases are obvious. A robot that can't sense colour, or one working in the dark with an infrared sensor, can't sort things by colour."
 },
 {
  "id": "F29",
  "ch": 11,
  "ti": "Mix the liquid",
  "vo": "But most cases aren't obvious. A robot must mix a liquid that has separated in its container. How could it do that? Try to think of three ways. Your turn. It could stir the liquid with a tool held in its gripper. It could shake the container with its arm. Or it could hold the container and drive over a bumpy surface. All three work. But someone writing the specification might not think of them all, and end up dictating how to do the job, instead of the mixed liquid they actually want."
 },
 {
  "id": "F30",
  "ch": 11,
  "ti": "Too specific, too broad",
  "vo": "Next: frameworks and feedback. Challenge twenty-three: descriptive frameworks are either too specific, tying developers to particular tools, or too broad to apply to a real case. We need tools that work at both levels, from the system in its environment down to individual algorithms. Challenge twenty-four: how do you build a process with feedback between the physical world, where the ground truth lives, and formal verification tools? Formal methods can predict emergent behavior and tame the state space, but only if their conclusions stay connected to the real system."
 },
 {
  "id": "F31",
  "ch": 11,
  "ti": "Wrong spec, or wrong world?",
  "vo": "Then there's diagnosis. Challenge twenty-five: when a robot fails, was the specification wrong, or the model of the environment? And how do you find whole classes of failure, not single cases, like a robot whose front wheel often goes over the cliff edge while its back wheels never do? Compare a screwdriver. Too soft a tip, and it wears away. Too hard, and it strips the screw head. Its designer picks the hardness, and that defines where it works. The designer of an autonomous system makes the same kind of assumptions. But its operating space is so vast that it's effectively impossible to state those limits in a way a user can act on, or to make sure the robot can tell when they've been broken."
 },
 {
  "id": "F32",
  "ch": 11,
  "ti": "Patch it, then prove it",
  "vo": "And finally, change. Challenge twenty-six: you replace an algorithm, or patch one. Can you prove you added no new failure modes, without redoing the entire verification? That's the promise of modular design. But autonomous components lean on a complex web of each other, so a change in one can ripple through the rest. This one is still unsolved. And challenge twenty-seven: how do we verify systems that are designed to learn as they operate?"
 },
 {
  "id": "F33",
  "ch": 12,
  "ti": "Two maps, joined",
  "vo": "Here's how the two maps join up. Each open challenge runs back to one or more of the broken assumptions. Challenge one touches analysis tools, emergent behavior and the state space. Challenge eleven touches ground truth and communication. Challenge nine cuts across all eight. And underneath many of them sits one fundamental question: how do you produce test sets that reveal where the boundaries and faults are in a huge state space? Answering it means building better analysis tools, and knowing which information actually matters."
 },
 {
  "id": "F34",
  "ch": 12,
  "ti": "Hard, not hopeless",
  "vo": "So, the double-V quietly assumes that complete specifications can be written, analysis tools exist, emergent behavior can be modeled, the relevant information can be known, experiments are reproducible, ground truth is available, communication can be modeled, and the system doesn't learn as it runs. Autonomy breaks every one. But answering the fundamental questions tells us when our existing tools still apply, and when we need new ones. Verifying autonomous systems is a challenge. It isn't an unsolvable one."
 },
 {
  "id": "F35",
  "ch": 13,
  "ti": "Recap",
  "vo": "In short. Autonomy breaks the assumptions under the testers' double-V: eight of them, from specification to learning. What's left is twenty-seven open challenges, in models, abstraction, testing and tools. And underneath sits one question: how to choose the tests that show where a system's boundaries and faults really are."
 },
 {
  "id": "F36",
  "ch": 13,
  "ti": "Title card",
  "vo": "A diagram with nearly every arrow crossed. That's where the work begins."
 }
];
