// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "One Neuron, One Line";
export const SLUG = "one-neuron-one-line";
export const CHAPTERS = ["Cold open","Why neurons","The perceptron","Learning online","Boolean functions","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A weighted vote",
  "vo": "Three inputs come in: one, zero and one. Each has a weight, and there's one more input that is always plus one, with a weight of its own. {s1} Multiply each input by its weight, and add: zero point six, minus nothing, plus zero point three, minus zero point five. That's zero point four. It's above zero, so the answer is one. {s2} That's the whole machine: multiply, add, compare with zero. The interesting part is where the weights come from."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: One Neuron, One Line",
  "vo": "One Neuron, One Line. {s1} We'll build the unit, called a perceptron. We'll see how it learns, one example at a time. We'll use it on logic functions like AND and OR. And we'll find the simple problem it can't solve, which is where networks with layers begin."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Why look at brains",
  "vo": "Why would a learning machine look like a neuron? A brain has around ten to the eleven neurons, each connected to about ten thousand others, all working at once. And unlike a computer, it keeps memory and processing in the same place, in the connections. {s1} One useful way to think about this splits any information processor into three levels. The computational theory: what is being computed, and why. The representation and algorithm: how. And the hardware that runs it. {s2} A sparrow flaps its wings, and an airplane doesn't, but both obey the same aerodynamics. Neural networks work at the middle level: we borrow the representation, not the feathers."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Built for parallel hardware",
  "vo": "There's also an engineering reason. Parallel machines come in two kinds. Either every processor runs the same instruction on different data, which is easy to program but rarely fits the problem. Or every processor runs its own program, which is general but hard to write. {s1} A neural network is a third kind: many simple processors, all doing the same small sum, each with a little memory holding its own weights. Nobody has to program the weights. The machine learns them from examples. {s2} Today, that's what graphics processors do: the sums of a network are matrix products, and they run in parallel."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "The perceptron",
  "vo": "Here's the general unit. Inputs x one to x d, each with a weight w. The extra input, x zero, is always plus one, and its weight, w zero, is the intercept. The output is the weighted sum, which we write compactly as w transpose x, with both vectors including that extra one. {s1} With a single input, y equals w x plus w zero: that's a line, with slope w and intercept w zero. So one perceptron can do a straight-line fit. {s2} With more inputs, the line becomes a plane, or a hyperplane in higher dimensions. A perceptron is linear regression, drawn as a network."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A line that classifies",
  "vo": "To classify, put a threshold on the output: s of a is one if a is above zero, and zero otherwise. {s1} The equation w transpose x equals zero is a line, or a hyperplane, and it splits the input space in two. On the positive side, choose class one; on the other side, class two. {s2} Of course, this only works if a line can separate the classes. That assumption is called linear separability, and we'll come back to it."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Probabilities and many classes",
  "vo": "If we want a probability rather than a yes or no, replace the threshold with a sigmoid. Its output runs smoothly from zero to one, and estimates the probability of class one. {s1} For K classes, put K perceptrons side by side, all reading the same inputs. Each has its own weight vector, and together they form a weight matrix W, so the outputs are W times x. {s2} To turn those into probabilities, pass them through the softmax: the exponential of each output, divided by the sum over all of them. That needs every output at once. {s3} And if K is smaller than d, the same layer is simply a linear map into fewer dimensions."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Learning one example at a time",
  "vo": "Where do the weights come from? We could solve for them all at once. But networks usually learn online, one example at a time, and there are good reasons. You don't have to store the data. The problem may drift, like a speech recogniser adapting to its user. And a robot's sensors may wear. {s1} So examples arrive one after another, and after each one, every weight moves a little, without forgetting what came before. {s2} Which way? Downhill on the error for that one example: gradient descent, with a step size eta, the learning factor, which we shrink over time so the weights settle. {s3} Visiting the examples in random order is called stochastic gradient descent. And it helps to scale the inputs to a similar range, since one eta serves every weight."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "The update for regression",
  "vo": "Take regression first. On one example, with desired output r and actual output y, the error is one half of r minus y, squared. {s1} The slope of that error with respect to weight j is minus r minus y, times x j. {s2} Step against the slope, and the update is: delta w j equals eta, times r minus y, times x j. Learning factor, times the error, times the input."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "The same rule for classes",
  "vo": "For classification, the output and the error change, but watch the update. {s1} With two classes, the output is a sigmoid, and the error is the cross-entropy: minus r log y, minus one minus r, log of one minus y. Work out the slope, and the update is exactly the same form: eta, times r minus y, times x j. {s2} With K classes, a softmax and its cross-entropy: and again, delta w i j is eta, times r i minus y i, times x j. Three different models, one rule."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Reading the rule",
  "vo": "Let's read the rule. {s1} If the output is already right, r minus y is zero, and nothing changes. {s2} If the output is too small, r minus y is positive. Then a weight on a positive input goes up, and a weight on a negative input goes down, and both changes push the output up. Too large, and everything reverses. {s3} The bigger the input, the bigger the change to its weight: an input near zero barely affects the output, so its weight barely moves. {s4} And eta sets the pace. Too big, and the weights chase the latest example, like a very short memory. Too small, and learning takes forever."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Pause: which way does w₂ move?",
  "vo": "Your turn. The output is zero point eight, the target is one, the learning factor is zero point five, and input two is minus two. Does w two go up or down, and by how much? <gap 4> {s1} Down, by zero point two: zero point five, times zero point two, times minus two. That sounds backwards, since the output was too small. But x two is negative, so making its weight smaller makes the product larger, and the output goes up."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Watching it learn",
  "vo": "Here's the rule at work, on fifty points. The line starts in a poor position. {s1} After five updates it has already turned, and after twenty it's roughly in place. {s2} After a hundred, it's close. {s3} After fifteen hundred, which is thirty passes through the data, every point is on its own side. Nobody solved an equation. Each example just nudged the line a little."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "AND, as a classifier",
  "vo": "Logic functions are a neat test. Their inputs are zeros and ones, and so is the output, so each is a two-class problem. Here's the AND function: one only when both inputs are one. {s1} A perceptron with weights one and one, and a bias of minus one point five, does it: y equals s of x one plus x two minus one point five. Only one plus one clears the threshold. {s2} Geometrically, the line x one plus x two equals one point five cuts off the corner one, one from the other three."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Pause: weights for OR",
  "vo": "Now you. OR is one when either input is one. Which weights would make a perceptron compute it? <gap 4> {s1} Keep both weights at one, and move the threshold down: y equals s of x one plus x two minus zero point five. Now any single one clears it, and only zero, zero stays below. The line has slid down to cut off just that corner."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "XOR",
  "vo": "Now exclusive or: one when the inputs differ, zero when they agree. The ones sit on one diagonal of the square, and the zeros on the other. {s1} Try a line. This one gets three right and one wrong. So does this one, and this one. {s2} However you place it, a straight line can't put the two filled corners on one side and the two empty corners on the other."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Pause: weights for XOR?",
  "vo": "Before we prove it: can you find any three weights that make a perceptron compute ex-or? <gap 4> {s1} You can't, and here's why. Each row of the table demands something. Zero, zero must give zero, so w zero is at most zero. Zero, one must give one, so w two plus w zero is positive. One, zero: w one plus w zero is positive. And one, one: w one plus w two plus w zero is at most zero. {s2} Add the two middle conditions: w one plus w two plus two w zero is positive. So w one plus w two plus w zero is bigger than minus w zero, which is at least zero. That contradicts the last condition. No weights exist."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Three points, not four",
  "vo": "There's a general reason. Take any three points that aren't on one line. Whatever way you label them, some line separates the labels: all eight ways. {s1} But no set of four points in the plane can be labelled every possible way by a line. In the jargon, a line's V-C dimension is three. With two binary inputs there are four cases, so some labelling must be out of reach, and ex-or is one of them."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "The way out",
  "vo": "So how do we get past one line? One way is to invent a new input. Add x one times x two, and ex-or becomes separable: s of x one plus x two minus two x one x two minus a half gets all four rows right. {s1} But choosing those extra inputs by hand doesn't scale. Better to put a layer of units in the middle, and learn them. {s2} That took a while. The perceptron's learning rule dates from the late nineteen fifties. In nineteen sixty nine, Minsky and Papert showed its limits, ex-or among them, and with no way to train a hidden layer, the field went quiet. It woke up in the nineteen eighties, with backpropagation."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "One neuron, one line",
  "vo": "So: a perceptron is a weighted sum, which is one hyperplane. It learns one example at a time, by nudging each weight by eta, times the error, times its input. And it can learn AND and OR, but no single line will ever do ex-or. {s1} For that, you need a hidden layer, and a way to train it."
 }
];
