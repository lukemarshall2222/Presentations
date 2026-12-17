// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Ask, Split, Repeat";
export const SLUG = "ask-split-repeat";
export const CHAPTERS = ["Cold open","Questions and boxes","Impurity","Growing a tree","Regression trees","Pruning","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two questions",
  "vo": "Seventeen points, in two classes: blue circles and gold squares. Suppose you may only ask yes or no questions, each about a single input. {s1} First question: is x one at most 4.2? Every point that answers yes is a circle. Done with those. {s2} For the rest, a second question: is x two at most 4.55? Yes gives circles, no gives squares. Two questions, and every point sits in a box holding one class only. That is a decision tree. {s3} And it's quick to use. With b leaves and two-way questions, a well balanced tree reaches any leaf in about log two of b questions."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Ask, Split, Repeat",
  "vo": "Ask, Split, Repeat. {s1} How to grow a tree like that from data: how to choose each question, so the pieces get pure fast; how the same idea predicts numbers instead of classes; and how to stop the tree from growing too far, by cutting it back."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Nodes, branches, leaves",
  "vo": "The parts have names. {s1} Each decision node applies a test to the input, written f of x, and each possible outcome is a branch. You start at the root, take the branch your input selects, and keep going until you hit a leaf. The leaf holds the answer: a class, for classification, or a number, for regression. {s2} Each leaf is a region of input space: the set of inputs whose answers lead there. {s3} And no shape is assumed in advance. The tree grows as many nodes as the problem needs, so, like nearest neighbours, it's a nonparametric method."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "One input per question",
  "vo": "The simplest trees test one input at each node. If that input is a number, the test compares it with a threshold: is x j greater than w m zero? That's a two-way, or binary, split, a cut straight across one axis. If the input is discrete, say a colour that's red, blue or green, the node simply branches three ways, one per value. {s1} Each cut is perpendicular to one axis, and later cuts subdivide earlier ones. So every leaf is a box, with sides parallel to the axes."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Greedy, on purpose",
  "vo": "Given training data, many different trees classify every training point correctly. The smaller the tree, the better: fewer questions, simpler answers. {s1} But finding the smallest one is NP-complete: no known method does it efficiently. {s2} So trees are grown greedily. At the root, with all the data, find the single best question. Split the data by its answer, and do the same in each branch, recursively, until no more splitting is needed. Each choice is final: the algorithm never goes back to try another."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Pure and impure",
  "vo": "To pick the best question, you need to measure how mixed a node is. Look at the instances that reach a node m: N m of them. Some of each class. {s1} The share of them that belong to class i, a count divided by N m, estimates the probability of class i at that node. Call it p. A node is pure when every share is zero or one: all the instances reaching it belong to the same class. Then there's nothing left to ask. Label it a leaf."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Entropy",
  "vo": "The classic measure is entropy. For two classes with shares p and one minus p, it's minus p log two p, minus one minus p, log two of one minus p. {s1} Think of it as bits: the average number of bits you'd need to send to say which class an instance is. If every instance is the same class, you send nothing: zero bits. At fifty fifty, one bit each. In between, say ninety to ten, a clever code gets by with less than half a bit. {s2} With K classes, sum minus p log p over all of them. The most it can be is log two of K, when every class is equally likely."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Three measures",
  "vo": "Entropy isn't the only choice. The Gini index, two p times one minus p, and the misclassification error, one minus the larger share, both behave the same way. {s1} Any good impurity measure is largest at fifty fifty, zero when the node is pure, and rises then falls in between. These three all qualify. {s2} In practice they usually pick much the same splits, though, as you'll see next, not always."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Where counting mistakes goes blind",
  "vo": "Here's where they differ. A node holds four hundred of each class. Split A sends three hundred and one hundred one way, one hundred and three hundred the other. Split B sends two hundred and four hundred one way, and two hundred circles, pure, the other. {s1} Count mistakes, and the two tie: a quarter each. But Gini scores B lower, 0.333 against 0.375, and so does entropy, 0.689 against 0.811. {s2} B has created a pure branch, which will never need another question. Misclassification error can't see that; the curved measures can. That's why trees are usually grown with entropy or Gini."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Impurity after a split",
  "vo": "To score a split, compute the impurity of each branch, using the class shares among the instances that take that branch. {s1} Then average them, weighting each branch by the fraction of instances that go down it: N m j over N m. A big branch counts for more than a tiny one. {s2} Among all the questions you could ask, pick the one with the smallest impurity after the split. Equivalently, the largest drop in impurity from the node to its branches."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Pause: which split?",
  "vo": "Your turn. A node has four circles and four squares. Split A sends four circles and two squares left, and just two squares right. Split B sends three and one left, one and three right. Which leaves less entropy? You'll need the entropy of a two thirds share, 0.918, and of a quarter, 0.811. <gap 4> {s1} Split A. Its left branch has entropy 0.918 and holds six of the eight, so it contributes six eighths of that: 0.689. The right branch is pure: zero. Split B leaves 0.811 on both sides, so 0.811 in all. The lopsided split with a pure branch wins."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Where to cut a number",
  "vo": "For a numeric input there are infinitely many thresholds, but only a few matter. Sort the N m values: any threshold between the same two neighbours splits the data the same way, so try one halfway between each pair. That's N m minus one candidates, and the best one always falls between neighbours of different classes. Here is the split entropy for every candidate, on both inputs. Before splitting, the node's entropy is 0.937. {s1} The best cut on x one, at 4.2, brings it down to 0.486. The best cut on x two, at 4.55, only to 0.571. {s2} So the root asks about x one."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Growing the tree",
  "vo": "So split at x one equals 4.2. The left branch holds eight circles: pure, a leaf. The right branch holds six squares and three circles, entropy 0.918, so the same search runs again, now on just those nine points. {s1} The best question there is x two at most 4.55: three circles below, six squares above. Both pure. {s2} Every leaf is pure, so growth stops. Two questions, the tree from the start, found by nothing more than trying every cut and keeping the purest."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "The algorithm",
  "vo": "Written out, it's two short procedures. Generate tree: if the data at this node is pure enough, make a leaf labelled with the majority class. Otherwise, find the best split, and call generate tree on each branch's share of the data. Split attribute: for every input, score every possible split, by value for a discrete input, by every candidate threshold for a numeric one, and return the best. {s1} This is the core of the classic tree learners: CART, ID3, and its successor C4.5."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "The many-values trap",
  "vo": "One trap. Impurity after a split rewards many branches: the more pieces, the purer they tend to be. {s1} Take it to the extreme: split on a row number. Every branch gets one instance, every branch is pure, impurity zero: the best possible score. And it's useless, because a new instance has a new row number. Many-way nodes also break the idea of simple questions. {s2} So practical learners penalise the number of branches. C4.5's gain ratio, for example, divides the impurity drop by how evenly the split scatters the data."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Noise, and when to stop",
  "vo": "Grow to perfect purity and you'll fit the noise too. One mislabelled square among the circles gets a little box of its own, and new points landing there get the wrong answer. {s1} So stop splitting a node once its impurity drops below a threshold, theta. That threshold is the complexity knob. Small, and the tree grows large, following every quirk of the training set: low bias, high variance. Large, and you get a small tree that's steadier but rougher. {s2} And when a leaf isn't pure, store the class proportions, not just the winning label. Later steps, like weighing the cost of mistakes, can use them."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Predicting numbers",
  "vo": "Now the outputs are numbers. A regression tree grows the same way: only the impurity changes. {s1} At a node, predict the average of the outputs that reach it, g m. Its error, E m, is the mean squared difference from that average: the variance of the outputs there. For all twenty points together, 2.03. {s2} To split, try every threshold, give each branch its own average, and add up the squared errors on both sides, divided by N m. Keep the cut with the smallest total. Here it's at 2.99, and the error drops to 0.59."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "How far to split",
  "vo": "Stop splitting a node when its error E m falls below a threshold, theta r. Then each leaf stores its average, and the tree draws a staircase: piecewise constant, with jumps at the leaf boundaries. {s1} With theta r at 0.5, four leaves, a rough outline. {s2} At 0.2, five: a dip around six appears. {s3} At 0.05, eight leaves, chasing small wiggles in individual points. Smaller thresholds give bigger trees and a closer fit to the training data, until they start fitting the noise."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Pause: a leaf's value and error",
  "vo": "Your turn. Four outputs reach a node: one, two, three and six. What does the node predict, and what's its error, E m? <gap 4> {s1} It predicts their mean: twelve over four, three. The squared differences from three are four, one, zero and nine. Their average, fourteen over four, is 3.5."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Other leaves",
  "vo": "Variations are easy. If the outputs are noisy, use the median instead of the mean in each leaf: one wild value can't drag it. {s1} Instead of the mean squared error, you can measure the worst error at a node, the largest gap between any output and its leaf's value. Stop when that's small, and you guarantee no training point is off by more than the threshold. {s2} Or, instead of a constant in each leaf, fit a straight line to the points that land there. Each leaf then follows the trend, so the tree needs fewer leaves, at the cost of more computing in each one."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Prepruning",
  "vo": "Thresholds on impurity are one way to stop. Another: don't split a node that holds too few training instances, say fewer than five percent of the training set, however impure it is. Any decision based on so few points mostly reflects chance: it adds variance, and hurts on new data. {s1} Stopping the tree before it's full like this is called prepruning."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Postpruning",
  "vo": "The other way works better in practice: postpruning. Grow the tree all the way, then cut back. First set aside part of the labelled data as a pruning set, never used for growing. Here, the full tree has thirteen leaves and hugs every training point. The hollow circles are the pruning set. {s1} Now go bottom up. For each subtree, ask: would a single leaf, the average of the training points it covers, do any worse on the pruning set? This subtree, below the cut at 6.36, has squared error 4.54 on its four pruning points. A single leaf scores 4.20. Not worse, so the subtree goes. {s2} After every check, six leaves remain, and the error on the pruning set falls from 7.42 to 6.16."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Pause: prune or keep?",
  "vo": "Your turn. On the pruning set, a subtree makes three mistakes. Replaced by a single leaf, the node would also make three. Prune it, or keep it? <gap 4> {s1} Prune it. The leaf does no worse on data the tree never saw, so the extra questions buy nothing. When the evidence is even, the simpler tree wins."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Before or after",
  "vo": "Prepruning is faster: you never grow what you'll throw away. But it can stop just before a split that would have paid off further down. Postpruning costs more, growing the whole tree first, but it generally gives more accurate trees, because it judges each subtree after seeing what it leads to. {s1} One caution: the pruning set is its own slice of data, separate from any validation set you later use to compare models."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "Ask, split, repeat, cut back",
  "vo": "So that's the recipe. At each node, try every simple question, keep the one that leaves the purest pieces, by entropy or Gini for classes, squared error for numbers, and repeat on each piece. Then stop early, or better, grow fully and prune back against data the tree hasn't seen. {s1} And notice that every path from the root to a leaf reads as a sentence: if x one is at most 4.2, then circle. A tree is a set of rules waiting to be written down. {s2} Ask, split, repeat."
 }
];
