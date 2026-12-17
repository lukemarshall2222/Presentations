// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Built for the Unknown";
export const SLUG = "built-for-the-unknown";
export const CHAPTERS = ["Cold open","What verification is","What counts as autonomous","Why the usual recipe breaks","Who needs it","Governments as users","Every domain fails differently","People in the loop","The chess robot","What verification buys: trust","The goal, and no single recipe","Who asks what","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "The apprentice",
  "vo": "Give a machine a set of instructions, and let it loose. It does exactly what you asked. Then you realize the instructions were incomplete, and you scramble to stop it before it gets, in some clever and horrible way, precisely what you asked for. The writer Brian Christian calls this the sorcerer's apprentice problem."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Twenty-seven open problems",
  "vo": "In 2014, a working group met with a simple hope: roboticists, computer scientists, engineers, verification specialists, and at least one translator. They would explain their problem to the mathematicians, who would find a mathematical space to tame its complexity, or prove that none could exist. That's not what happened. What came out was a list of twenty-seven open research challenges, in four categories: models, abstraction, testing, and tools. So today: what verification is, why autonomy breaks it, and why we need it anyway."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Three checks",
  "vo": "Building anything that matters involves three checks. First, validate: does the list of requirements match what the system is for? Second, verify: once it's designed, does the design, or a model of it, meet those requirements? Third, validate again: does the finished system meet its users' real needs? Verification is the middle step, and it's the one this story is about."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "What comes out",
  "vo": "Verification is the process of gaining confidence that a design is correct, or that it has certain properties. Usually properties about safety, security, or ethics. The evidence piles up into an assurance case: the argument that the system really has those properties. A handy way to keep the two apart: validation asks whether we're building the right thing. Verification asks whether we're building the thing right."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Two conditions",
  "vo": "What counts as an autonomous system? Two conditions. It makes decisions based on local information about its environment, and its interaction with that environment is intractably complex. That second clause is the point: it picks out exactly the systems where verification gets hard. Some move through their world: robots. Some stay put, but change their surroundings, like a factory cell. Those are called immobots. And they come in teams, sometimes with humans in them, with the decisions made in one place, or spread across them all."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Where does the system end?",
  "vo": "So where does the system end? It's the hardware, software, perception, actuation, communications and decision-making, treated as one unit that acts in the world. A robot picks up a cup. Is the cup part of the system? And its tool changer keeps a spare gripper on a rack. Is that? Your turn. The cup is environment. The spare gripper is part of the system, whether or not it's attached."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Users, operators, behavior",
  "vo": "Two more distinctions. A user controls the system without understanding the technology inside it. An operator understands that complexity, and uses it. And a user who gives the system a task its designers never imagined becomes an operator, for that task. The behavior a system exhibits is the actions it chooses in the world. The designed behavior is the algorithm that says which action to take in which situation. For autonomy, those situations are unstructured, and the right action is genuinely uncertain."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Three assumptions",
  "vo": "Verification rests on three assumptions. There's an adequate specification to check against. What you learn in evaluation carries over to real operation. And the evaluation fits a limited budget of time and cost, while still cutting the risk enough. Autonomous systems are usually poorly specified, or underspecified. And we lack the theory to say which part of their behavior must be evaluated, so results don't obviously generalize. Which means there's no way to bound how much evaluation is enough."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Underspecified by design",
  "vo": "Here's the deeper reason. An autonomous system exists to choose a sensible action in circumstances nobody could list in advance. Its designers, by definition, don't know the details of what it will face. So a complete specification can't exist; if we could write one, we wouldn't need autonomy. And the situations we do test are a scatter of points, in a space we can't even bound. The challenge lies beyond the reach of today's tools."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Industry",
  "vo": "So who needs autonomous systems verified? Start with industry. Verification is how a company knows its product meets customers' expectations, and won't trigger lawsuits. And autonomy already pays. One brand of robot vacuum shipped three point nine million units in the first nine months of 2021, alongside milking robots and industrial arms. Venture capital keeps pouring in, and it wants a return. That return only comes when the risk of using the system is reduced, through verification and validation."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Science",
  "vo": "Science needs it too. A single impressive demo is an anecdote. To show a system meets its requirements, its performance must be reproducible, and it must generalize to a broad range of contexts. That's what any science demands. So verification forces researchers to look at their own work with a critical eye."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "The public interest",
  "vo": "And then there's the public interest. Governments and other public bodies design autonomous systems where industry doesn't, and test, verify and certify them. They deploy them, and regulate them across every use. And they make the policy that says which uses are acceptable at all. So the degree to which these systems can be verified effectively sets the degree to which they can be deployed and regulated."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "The OODA loop",
  "vo": "Military users have a pressing need. They often think in terms of the OODA loop: observe, orient, decide, act. Close your loop faster than an adversary, and you have the advantage. Autonomy helps most with observing and orienting, and sometimes it can make the decision too. But on top of the technical loop sit rules of engagement, which vary by nation; doctrine, which varies by alliance; and regulations like the COLREGs, the collision rules at sea. Each one is another layer of requirements, and each makes verification more complex."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "A thinking adversary",
  "vo": "Military systems also face an adversary, whose intent has to be guessed. When uncertainty climbs past a threshold, the autonomy may be taken offline, deferring to the operator's broader experience and judgment. At that point the operator is part of the autonomy, and the thing to verify is a hybrid of robot and human, where mistakes are very costly. Other agencies send robots to inspect dams, power plants and nuclear reactors. Those environments are hostile and hard to work around, but they aren't deliberately trying to win."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Consumers, the public good, standards",
  "vo": "Governments also regulate what consumers and companies use: self-driving cars and transit, cargo ships and truck convoys, robot arms on factory floors. Standards bodies, like NIST in the US, are working out how to verify autonomy. When a system serves the public good, its ethical and moral implications have to be verified too. And public safety raises subtler questions. Each robot avoids people; is a crowd of them still safe? Is it safe in low-power mode? Could its interaction with the world set off a cascade of events that ends somewhere unsafe?"
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "The Off Switch",
  "vo": "Each domain brings its own risks. Here's a quick test. Cut the power to each of these. Which ones end up safe? Your turn. The ground robot stops, and that's usually safe. The drone falls out of the sky. The underwater vehicle can float to the surface, which is safe enough, though help may be weeks away. And the satellite just keeps going, on a path nobody can predict."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Ground",
  "vo": "On the ground, removing power usually leaves a safe, stopped robot. A self-driving car parked at the roadside. A robot vacuum stalled mid-floor, far easier to spot than a stray Lego brick. A security robot face down in a mall fountain: more tourist attraction than danger. But a car that shuts down in the fast lane isn't safe, and a walking robot can't just stop mid-stride. Ground robots also share our space: nursing robots, delivery robots, surgical robots, vacuums. Stopping is less often the wrong answer here. But hurting a person is more likely."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Space",
  "vo": "Space is the opposite. Once deployed, a spacecraft can't be retrieved or repaired, and even a dead one can do damage just by drifting. It may be far from everyone, yet a failure can knock out navigation or phone service, or come crashing back to Earth. So fault management matters: stay in contact during every available window, and behave predictably while out of contact. Small satellites are cheaper and riskier, but even they bother astronomers, and threaten bigger missions with debris."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Sea",
  "vo": "At sea, three things make underwater autonomy special. Communication: under ice, the operator can barely reach the vehicle, so when something goes wrong, it has to figure it out itself. Sensing: the signal-to-noise ratio is poor, yet a high-stakes decision, like whether a contact is friendly, may rest on it. And persistence: some vehicles sit on the seabed for months or years, crusted with growth, shoved around by storms, their landmarks gone. So it isn't enough to verify it on day one. It has to work after the storm."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Air",
  "vo": "In the air, the safe state isn't off. It's down. And a safe landing needs decisions about when, where, and how, even with no air traffic control, and a major failure on board. A crop sprayer over empty fields faces very different rules from a jet full of passengers. The hardest cases are the rare emergencies we've always left to a pilot's judgment. Deciding whether a machine will make the right call there is extraordinarily difficult."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Keep them apart",
  "vo": "Then there are people. Factories solve the problem by separation: robots work in areas humans may not enter while they're running. Where separation isn't possible, robots are built to be harmless. A robot vacuum is too slow to injure anyone, and it's all rounded edges."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "Harm isn't only injury",
  "vo": "But safety isn't only about not getting hurt. One robot scouted ahead of a convoy on rough roads, while an operator in the convoy watched its video. The bouncing feed, seen from a bouncing vehicle, left the operators extremely nauseous. Interfaces matter: they can undermine trust by showing the wrong information, the right information the wrong way, or the right information at the wrong time. And sometimes control is handed over for good. On the DART mission's final approach, the spacecraft took control, and the only way it ended was impact."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Bystanders and stages",
  "vo": "Bystanders interact with robots too. A robot hitchhiking around the world was carried along by kind strangers, then destroyed by malicious ones. On stage, how do you specify projecting the right emotion? And who keeps the crew, the cast and the audience safe if the robot misjudges the edge of the stage? A delivery robot has to obey traffic laws, steer around drunk patrons, act predictably, protect itself from theft, and harm no one."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "The chess robot",
  "vo": "In 2022, a chess-playing robot arm grabbed its seven-year-old opponent's finger, and broke it. The robot did what it was built to do. So which assumption behind it was wrong? Your turn. It was designed and tested with factory assumptions."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Factory assumptions, living-room task",
  "vo": "In a factory, people get out of the way while the robot works, and the robot must be precise. In the home, people keep interacting with it, and few assumptions hold. The chess robot was designed and tested like a factory machine, relying on separation. But its task required a child to keep reaching into its workspace, turn after turn. It was also imprecise. A precise robot would use only the force needed to lift a chess piece: too little to break a finger, even if it grabbed one by mistake."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "What each domain prizes",
  "vo": "So each domain weighs things differently. In entertainment, safety is paramount. In delivery, especially by air, function and safety are both essential. In the military, function is critical, and how much safety matters depends on the situation. On farms and in factories, precision is essential, and safety is managed mostly by controlling the environment."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "Trust grows from watching",
  "vo": "Underneath all of this is one thing: trust. Trust grows naturally. As users watch a system work, under different circumstances, they learn its strengths and its limits. They come to trust it for the jobs it has shown it can do, and to distrust it for the jobs it can't. The system doesn't need to be perfect. What matters is that the user understands its imperfections. That's justified trust, and justified distrust."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "The shortcut",
  "vo": "But that takes time, and every user would have to do it. It's slow, and it's repeated for every single user. Verification is the shortcut. It gathers one sufficient set of observations, once. The system inherits its trustworthiness from that evidence, so every user knows how, when, and when not to rely on it."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "The Trust Map",
  "vo": "Good verification does more than say yes or no. It maps out the space the system works in. Here, it can and should be trusted. Here, it's fundamentally untrustworthy. And here, it depends on something outside the system, like how willing the user is to trust it. Airlines and space agencies earned their trust exactly this way: every design flaw, every incident, every lesson learned, folded back into the next design."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "How much trust?",
  "vo": "And the level of trust needed varies enormously. A wrench. A word processor. A robot let loose in the world to deliver a pizza in thirty minutes or less. Verification is about proof, not trust itself. But what counts as enough proof is set by how much trust is needed, or allowed."
 },
 {
  "id": "F31",
  "ch": 10,
  "ti": "Three ways to state the goal",
  "vo": "So what's the goal? There are three ways to put it. One: express the boundaries on how predictable the system's behavior is, even when the environment decides its exact actions. Two: verify that the system has implicit understanding, that it can work out the unstated sub-goals a bigger task requires. Three: verify at run time that it won't take an action outside the bounds of safe operation."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "A toolbox, not a pipeline",
  "vo": "And there's no single process for reaching it. Verification can't take years. Developers won't adopt design rules that exist only to make verification easier. They'll verify as much as necessary, and no further. And teams have different tools. One has a digital twin and little hardware time; another has racks of hardware testbeds, and little simulation. Some use formal analysis to bound which scenarios must be tested; others use it to show that specific failures can't happen. So there's no one recipe, only a toolbox, put together as each job needs."
 },
 {
  "id": "F33",
  "ch": 11,
  "ti": "Who asks what",
  "vo": "Different people come to verification with different goals. Consumers and end users care whether it does the job, safely and securely; industrial buyers care about commercial reliability, and public bodies about the public interest. Regulators and certifiers need to understand the technology well enough to regulate it, while serving both commercial and public customers. Developers need to understand it, how it will be used, and what it takes to produce and certify it. And researchers want to understand it, its use, and its impact on the public."
 },
 {
  "id": "F34",
  "ch": 11,
  "ti": "The questions",
  "vo": "Every one of those goals comes back to two questions: why do people verify, and what needs to be verified? A company asks: is it certifiable, reliable, at the right price, with known capabilities and limitations? A user asks: is it useful, safe, secure, effective? Can it be trusted? The public asks: is it legally, ethically, and morally acceptable? For autonomous systems, security often matters, but safety and functionality are critical. Their capabilities must be known for them to be useful, and their limitations known, so that liability is understood."
 },
 {
  "id": "F35",
  "ch": 12,
  "ti": "Recap",
  "vo": "So, in short. Autonomous systems are underspecified by design: they exist for the cases nobody wrote down. Every domain fails in its own way, and people change everything. Verification is the shortcut to trust: a map of where to rely on the system, and where not to. And there are twenty-seven open challenges, in models, abstraction, testing and tools. That's where the work is."
 },
 {
  "id": "F36",
  "ch": 12,
  "ti": "Title card",
  "vo": "Autonomous systems are built for the unknown. Verifying them means learning exactly when to trust them."
 }
];
