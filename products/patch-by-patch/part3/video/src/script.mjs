// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Ask the Expert";
export const SLUG = "ask-the-expert";
export const CHAPTERS = ["Cold open","Competition","Prototypes","Experts","Soft trees","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Who should answer?",
  "vo": "Here's a function that's a straight line on the left, a different straight line on the right, and a kink where they meet. Suppose a few local units share the job of predicting it, each one responsible for its own patch. {s1} Then there's a question to settle: for a given input, who answers? You could average everyone, weighted by how close they are. You could let one unit speak, the one most likely to be right. Or you could let each unit answer with a line of its own, instead of a single number. Each choice gives a different model."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Ask the Expert",
  "vo": "Ask the Expert. {s1} First, two ways for local units to share responsibility, cooperating or competing, and the training rules that follow from each. Then a version for classes, with labelled prototypes. Then units that fit lines instead of constants: a mixture of experts. And finally, gates stacked on gates, which turns out to be a decision tree with soft splits."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Blend or pick",
  "vo": "There are two stories you can tell about where the data came from. In the cooperative story, all units contribute. Their outputs are blended, weighted by the gate values g h, and then noise is added. Training means making the blend match the target: minimise the squared error of the weighted sum. {s1} In the competitive story, for each input, one unit is picked, with probability g h, and that unit alone produces the target. The model of the target is a mixture: a sum over units of g h, times how likely the target is under unit h. Training maximises the likelihood of that mixture."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Two responsibilities",
  "vo": "In the competitive story, each unit has two kinds of responsibility for an input. The first, g h, uses only the input. Here are two units, centered at zero and two, predicting one and three. An input arrives at point six, closer to the first unit, so g says about seventy percent unit one, thirty percent unit two. {s1} The second, f h, also looks at the target. The target here is two point nine, which is what unit two predicts, not unit one. After seeing it, the responsibility flips: about twenty-seven percent unit one, seventy-three percent unit two. f is the posterior, g is the prior, and the target is the evidence."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Updates from f and g",
  "vo": "Maximise the competitive likelihood, and you get two short rules. Each unit's output moves toward the target, weighted by f h, its responsibility after seeing the target. {s1} And each center moves by f h minus g h, times the distance to the input. If a unit turned out more responsible than the input alone suggested, f bigger than g, it moves toward the input. If it turned out less responsible, it moves away. {s2} So competition sharpens the units: each one claims the inputs it predicts well, and they spread apart. In the cooperative version, units can overlap and share, and their spreads can flatten out."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Pause: which way?",
  "vo": "Try one. In that example, the first unit is centered at zero, the second at two, and the input is at point six. g was point six nine and point three one. f was point two seven and point seven three. Which center moves toward the input? <gap 4> {s1} The second one. Its f is bigger than its g, so it moves toward x: from two, leftward, toward point six. The first unit's f is smaller than its g, so it's pushed away from x. The input is to its right, so it moves left too, away. Both move left, for opposite reasons."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Expectation, maximisation",
  "vo": "Because the competitive model is a mixture, it can also be trained with expectation maximisation. In the E-step, compute f for every instance, using the current parameters. In the M-step, each unit's output becomes the average of the targets, weighted by its responsibilities. {s1} Centers and spreads get similar weighted averages, but with a condition: those closed forms hold when the inputs are modelled as a mixture too. And if each unit has a single spread, its update is a single number, the average squared distance per dimension, not a full covariance matrix. {s2} For classification there's no closed-form M-step at all, so the updates are gradient steps."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Prototypes with labels",
  "vo": "Now the same idea for classes. Each unit is a prototype with a class label, and an input gets the label of its nearest prototype. Learning vector quantization adjusts the prototypes one input at a time. The nearest prototype moves toward the input if their labels agree, and away from it if they don't. Here are two classes, each in two clumps, with two prototypes per class, started badly: both of each class's prototypes sit in the same clump. {s1} After twenty passes, the pushing and pulling has sent one prototype to each clump. Accuracy goes from forty-nine percent, a coin flip, to ninety-nine."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Pause: away",
  "vo": "Try one. A prototype of class A sits at one, one. An input of class B arrives at two, one, and this prototype is the nearest. The learning rate is point two. Where does the prototype go? <gap 4> {s1} To point eight, one. The labels disagree, so it moves away. x minus m is one, zero. Point two of that, subtracted, takes it from one to point eight."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Constants are not enough",
  "vo": "So far each unit has answered with a single number. Near its center, a smooth function looks like its value plus a slope times the distance. A constant keeps only the first term, so it's only good where the function is flat. {s1} Here are two normalised units on the kinked line. With constants, the fit, in rose, can only blend two levels, and misses badly: an error of point seven three. With a line in each unit, in green, it's point one seven. More constant units help, but lines stay ahead at every size: with six units, point one one against point oh seven."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "A mixture of experts",
  "vo": "Give every unit a linear model, and you have a mixture of experts. Each expert, w h, is a line in the input. A gating network decides how much to trust each one, and the output is the gated sum. {s1} The gate can be the normalised bells we've seen, which look at distances to centers. Or it can be a softmax over linear scores: each gate unit has a weight vector, and the input's dot product with it decides the share. Those weight vectors aren't centers. They define hyperplanes that split the input space between the experts. {s2} More generally, any classifier can serve as the gate, and the experts don't have to be linear."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Cooperate or compete",
  "vo": "Train the same two experts both ways. Cooperatively, each expert moves with the error of the blended output, weighted by its gate, and the gate moves to favour experts that beat the blend. Competitively, each expert moves with its own error, weighted by f, and the gate moves by f minus g. Both find the two lines, with errors of about point oh seven. {s1} The difference is in the gate. The competitive gate's weights end up more than three times larger, so it hands over from one expert to the other almost like a switch. The cooperative gate blends over a wider region. Cooperation gives smoother outputs, which suits regression. Competition tends to learn faster, and splits the input more decisively."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Experts for classes",
  "vo": "The same machinery works for classes. Now each expert is a classifier: it gives a probability for each class, through a softmax. The network's answer is the gated sum of those probabilities. {s1} In the competitive version, f again comes from how well each expert explains the target: here, the probability it gave the true class. Two experts, trusted equally by the gate. One gives the true class point nine, the other point two. After seeing the label, their responsibilities become about point eight two and point one eight. {s2} And the updates keep their shape. Each expert moves toward the one-hot target, weighted by f, and the gate moves by f minus g."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "A model per question",
  "vo": "Taken to the extreme, local learning doesn't train anything in advance. When a query arrives, find its k nearest training points, fit a small model to just those, use it to predict, and throw it away. Here, a line through the fifteen points nearest the query. {s1} It can be very accurate, because every model is fitted exactly where it's needed. The cost is that you keep all the data, and fit a new model for every single question."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Gates on gates",
  "vo": "Now stack them. An expert doesn't have to be a line. It can be a mixture of experts itself, with its own gate. {s1} Do that at every level, and you get a hierarchical mixture of experts: a gate at the top splits the input between two sub-mixtures, each of which splits again, down to simple experts at the bottom. {s2} Read each gate as a decision node, and each expert as a leaf, and it's a decision tree. The difference from an ordinary tree is that the splits are soft: an input goes down every branch, partly."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "The soft tree",
  "vo": "Here's one node of a soft tree. It computes a gate, g, a sigmoid of a weighted sum of the inputs. That's a split on a hyperplane, like a multivariate decision tree, except that the answer isn't left or right. The node's output is g times what the left subtree says, plus one minus g times what the right subtree says. {s1} In a deeper tree, every input travels down every path, and each leaf's contribution is weighted by the product of the gates along its path. The leaves here are lines, so the whole tree is a smooth blend of lines."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Pause: one soft node",
  "vo": "Try one. A soft node has a gate value of point eight. Its left subtree says two, its right subtree says minus one. What does the node output? <gap 4> {s1} One point four. Point eight times two is one point six. Point two times minus one is minus point two. Add them."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Training the tree",
  "vo": "Because every gate is a smooth function, the whole tree can be trained by gradient descent. The error at the root is passed down each path, multiplied by the gate values along the way: backpropagation again. Here's a depth-two soft tree trained on a curve with two bends. Its three splits settle at about minus a half, zero, and plus a half, and it follows the curve closely. {s1} Now take the same tree and make every gate hard, zero or one. The bends become corners, there's a big jump at the middle split, and the error doubles, from point oh nine to point one nine. The softness is part of the fit."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Where local stops paying",
  "vo": "Local units have a price, though. Each one covers one patch, so you need a unit for every patch the data visits. Cover a line with patches a tenth wide, and you need ten. The unit square needs a hundred. Three dimensions, a thousand. Ten dimensions, ten billion. {s1} A distributed code, where many units are partly on, reuses every unit everywhere, and grows far more slowly. That's why the methods here lean on hybrids: a line that carries the rule, experts that fit a slope instead of a constant, trees that split only where the data needs it. And real data rarely fill the whole space. They sit near a few patches, and that's where the units go."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Who answers, and how",
  "vo": "So, three ways to answer from a patch. A constant, as with bells. A line, as with a mixture of experts. Or a structure, gates on gates, as in a soft tree. All of them split the input into regions, and let a local unit answer for each. {s1} And all of them face the same choice, between cooperating and competing. How much the units share decides how smooth the answer is, and how sharply the input space is divided."
 }
];
