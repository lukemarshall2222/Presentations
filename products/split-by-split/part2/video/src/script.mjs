// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Branches Into Rules";
export const SLUG = "branches-into-rules";
export const CHAPTERS = ["Cold open","Rules from trees","Rules learned directly","Beyond one input","Where trees fit","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Read a path aloud",
  "vo": "Here is a tree that predicts whether customers renew a subscription. The data is made up: two hundred customers, with how many months they've been a customer, how many support calls they've made, and which plan they're on. Each leaf holds the share of customers reaching it who renewed. {s1} Now read one path aloud. More than 18.5 months as a customer, and on plan A: seventy-seven percent renew. {s2} Another. 18.5 months or less, and three or more support calls: only twenty-nine percent. {s3} Every path from the root to a leaf is one sentence. Which means the whole tree can be written down as a list of rules."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Branches Into Rules",
  "vo": "Branches Into Rules. {s1} First, turning a tree into rules, and why that's useful. Then a way to learn rules directly from data, one rule at a time, without growing a tree at all. And finally, trees whose questions look at several inputs at once, so the splits can slant and curve."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Trees pick their own inputs",
  "vo": "Notice which inputs the tree uses. Suppose the records also held each customer's age and region. The tree never asks about them: growing it, no question on age or region ever beat the others. So a univariate tree does its own feature selection. {s1} And position carries meaning. The question at the root applies to every customer; one deep down applies to a few. Inputs tested near the root matter more, across the data as a whole. {s2} You can use that directly: grow a tree, keep just the inputs it asked about, and hand those to a different learning method."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Paths into rules",
  "vo": "Each path is a conjunction: all of its tests must hold to reach the leaf. So write each one as an if-then rule. If months is above 18.5 and the plan is A, then y is 0.77. Five leaves, five rules: together they're called a rule base. Anyone who knows the business can read it, check it, and argue with it. The rules show what matters: tenure first; among long-standing customers, the plan; among newer ones, support calls. {s1} For each rule you can also count the share of training data it covers, its support. Rule two covers fifty-four of the two hundred customers, 0.27. {s2} For rules from a tree, the supports add up to one, because every customer follows exactly one path."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "One class, several leaves",
  "vo": "For classification, several leaves can carry the same class. Here's a two-question tree on seventeen points: is x one at most 4.2, and if not, is x two at most 4.55? Three leaves, so three rules, and two of them say circle. {s1} Combine those with an or. If x one is at most 4.2, or x one is above 4.2 and x two is at most 4.55, then circle. {s2} The circle class is the union of two boxes that touch only at a corner. A class doesn't need one tidy description: it can be several patches, even separate ones."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Pruning one rule",
  "vo": "Rules can also be pruned, one at a time. Pruning a subtree removes the same condition from several rules at once. But you can drop a condition from just one rule. Take rule one. Plan A customers renew at seventy-seven percent if they've been around more than 18.5 months, and at sixty-eight percent if they haven't. {s1} If that difference isn't worth a test, drop the months condition: if the plan is A, then y is 0.73, the rate over all sixty-four plan A customers. {s2} The price: the rules may now overlap. A plan A customer of ten months with four support calls matches this rule and rule four. A pruned rule base can no longer be drawn as a tree."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "One rule at a time",
  "vo": "You can also skip the tree and learn rules directly. With two classes, call one positive and one negative. Grow a single rule by adding conditions one at a time: that's the inner loop. Prune it, add it to the rule base, then remove every training example it covers, and start the next rule on what's left. That's the outer loop, and the whole scheme is called sequential covering. Both loops are greedy, so nothing is guaranteed optimal. {s1} The difference from a tree is the search order. A tree grows breadth first, all its paths together. Rule learning goes depth first: one path, all the way down, then the next. {s2} Any example that no rule covers is called negative. The best-known learner of this kind is Ripper."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Covering, computed",
  "vo": "Here it is on real numbers. Seventy points: twenty positives, in green, and fifty negatives. {s1} The first rule grows three conditions: x one at most 4.43, x two above 5.73, and x one above 0.77. It covers fourteen positives and no negatives. {s2} Those fourteen are removed. Six positives remain, with all fifty negatives. {s3} The second rule needs four conditions to box in the other patch, and covers the last six. {s4} No positives left, so the rule base is done: two rules, and anything they don't cover is negative. Each condition was the best one available at its step. The next question is: best by what measure?"
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Foil's gain",
  "vo": "Ripper scores a candidate condition with the gain from an older learner called Foil. Say the rule covers N examples, N plus of them positive. Minus log two of N plus over N is the number of bits it takes to say that a covered example is positive. Adding a condition changes that to the new counts, with primes. The gain is the bits saved per positive, times s, the number of positives the rule still covers. So it rewards purity, but only if the rule keeps its positives. Rule one started from all seventy points, twenty positive. {s1} The best first condition, x one at most 4.43, kept fourteen positives among thirty-two: a gain of 8.61. {s2} The next, x two above 5.73, cut the count to seventeen: gain 12.78. {s3} The last left fourteen out of fourteen. No negatives covered, so the rule stops growing."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Pause: which condition?",
  "vo": "Your turn. A rule covers sixteen examples, eight of them positive. Condition A would leave four covered, all four positive. Condition B would leave eight covered, six positive. Which has the higher gain? Log two of three quarters is minus 0.415. <gap 4> {s1} Condition A. Before, half are positive, and log two of a half is minus one. After A, all are positive: log two of one is zero. That's one bit gained, times four positives: 4.0. B gains 0.585 bits, times six positives: 3.51. Here purity wins, narrowly, even though B keeps more positives."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Grow, then prune",
  "vo": "Growing until no negatives are covered fits the training data too closely, just as a full tree does. So each rule is pruned straight away, on data it wasn't grown on. Ripper uses two thirds of the data to grow and keeps one third for pruning. {s1} Pruning deletes conditions from the end: the last one added, then the last two, and so on. Each shorter version is scored on the pruning set by the rule value metric: p minus n, over p plus n, where p counts the pruning examples it gets right, true positives, and n the ones it gets wrong, false positives. {s2} The version with the highest value is kept."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Pause: keep the condition?",
  "vo": "Your turn. On the pruning set, a rule gets six examples right and two wrong. Without its last condition it gets ten right and still two wrong. Keep the condition, or drop it? <gap 4> {s1} Drop it. With the condition, six minus two over eight is 0.5. Without, ten minus two over twelve is 0.67. The shorter rule catches four more positives at no extra cost."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "When to stop adding rules",
  "vo": "When should the outer loop stop? With noisy data, a late rule may just memorise a few odd examples. Ripper uses description length: the bits needed to write down the rules, plus the bits to list the training examples they get wrong. Early rules shorten that a lot. Later ones add more than they save. Ripper stops once the description is more than sixty-four bits longer than the best so far. {s1} Then it walks back through the rules, last first, and deletes any rule whose removal doesn't make the description longer. {s2} Finally, each rule gets two challengers: a replacement, grown from scratch and pruned, and a revision, grown further from the rule itself and pruned. Whichever of the three gives the shortest description stays. That pass is usually done twice."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "More than two classes",
  "vo": "With more than two classes, Ripper sorts them by how common they are, rarest first. {s1} It learns rules for the rarest class, treating every other class as negative, and removes those examples. {s2} Then it learns the next rarest against everything still left. {s3} When only the most common class remains, it gets no rules of its own: it becomes the default, the answer whenever no rule fires. {s4} The whole procedure costs on the order of N log squared N for N training examples, so it scales to very large training sets."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "Rules with variables",
  "vo": "Every rule so far is propositional: it tests values of one example. A richer kind uses variables and predicates, functions that return true or false, so a rule can state relations between things. If Father of x and y, and Female of y, then Daughter of y and x. Read Father of x, y as: x is the father of y. {s1} Giving the variables values is called binding. With the facts Tom is the father of Ann, Tom is the father of Bob, and Ann is female, the binding x is Tom, y is Ann satisfies the conditions, so Ann is a daughter of Tom. With y as Bob, Female fails, and the rule says nothing. {s2} Such rules are programs in a logic language like Prolog, and learning them is called inductive logic programming. Foil learns them with the same two loops, adding one predicate at a time and counting positive and negative bindings."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "A slanted question",
  "vo": "So far every question has tested one input. A multivariate node tests a weighted sum of all of them: is w transpose x plus w zero greater than zero? That's a hyperplane at any angle. Here are a hundred points whose classes are divided by a diagonal. {s1} A univariate tree can only cut parallel to the axes, so it builds a staircase along the diagonal: grown to purity, it needs eight questions and nine leaves, and the steps still only approximate the boundary. {s2} A single linear node, is x two minus x one minus 0.3 greater than zero, separates them with one question and no errors. {s3} The univariate node is just the special case where every weight but one is zero."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "The price of slant",
  "vo": "The flexibility has a price: the search. A univariate node has d possible directions, one per input, and N m minus one useful thresholds on each, so you can simply try them all. A linear node can split N m points in up to two to the d times N m choose d distinct ways. {s1} With a hundred points and two inputs, that's 198 univariate candidates against 19,800 hyperplanes. With ten inputs, 990 against about ten to the sixteen. Exhaustive search is out. {s2} So linear nodes are found by heuristics. A multivariate version of CART tunes one weight at a time to reduce impurity, after first choosing a subset of inputs. OC1 extends that search. Others split the classes into two groups and fit the line with linear discriminant analysis, or train it directly to minimise classification error."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Pause: counting candidates",
  "vo": "Your turn. A node holds a hundred points with five numeric inputs, all values distinct. How many univariate splits does it need to try? <gap 4> {s1} Four hundred ninety-five. Each input gives ninety-nine thresholds, one between each pair of neighbouring values, and there are five inputs."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Curved questions",
  "vo": "And the test needn't be straight. A quadratic node adds products of inputs: x transpose W x, plus w transpose x, plus w zero, greater than zero. Its boundary can be an ellipse, a parabola, a pair of lines. {s1} A sphere node asks whether the input lies within distance alpha of a centre c. {s2} Or the node can be a small neural network, a weighted sum of nonlinear functions, whose boundary can bend almost any way. Each step up makes a single node more flexible."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "How complex should a node be?",
  "vo": "So there's a trade-off between how complex each node is, how many branches it has, and how big the tree gets. Simple univariate nodes make large trees, but you can read them. Complex nodes make small trees that are hard to interpret, and they need more data: deep in the tree, where few examples remain, they overfit. Push it to the limit and one very complex root node separates everything, but that's no longer a tree. Many comparisons have found univariate trees accurate enough that the extra complexity rarely pays. {s1} An omnivariate tree chooses per node. At each node it trains candidates of each type and compares them on validation data with a statistical test, taking the simpler one unless a more complex one is significantly better. {s2} In practice, complex nodes win near the root, where the problem is hardest and the data is plentiful, and simple nodes win near the leaves. Since nodes multiply with depth, most stay univariate."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Trees among other methods",
  "vo": "Where do trees sit among other methods? Like nearest neighbours and kernel estimates, a tree is nonparametric: each leaf is a local bin. But the bins can be any size, and they're placed using the labels, by entropy or squared error, not just by distance between inputs. Finding the right bin takes a handful of comparisons, and the model stores only the tree, not the training data. {s1} A class can have several separate descriptions. Numeric and discrete inputs mix freely, with no conversion. And a tree models the boundary between classes directly, without first estimating how each class is distributed. {s2} Trees are fast, often accurate, and readable, which is why they're worth growing first, as the benchmark any more complicated method has to beat."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "Soft trees and forests",
  "vo": "Two extensions build on all this. In a soft tree, a node doesn't send an input down one branch. It sends it down every branch, each with a probability, and the output averages all the leaves, weighted by the probability of reaching them. Here, seventy percent left to a leaf of 0.2, thirty percent right to 0.9: the output is 0.41. {s1} And instead of one tree, you can train many, each on a random subset of the examples or of the inputs, and combine their answers. That's a decision forest, and it's usually noticeably more accurate than any single tree in it."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Paths, rules, slants",
  "vo": "So: every path through a tree is an if-then rule, and a tree is a rule base you can read, measure and prune. Rules can also be grown directly, one at a time, each covering some positives and clearing them away, chosen by information gain and pruned on held-out data. And a node can ask a slanted or curved question, trading readability and data for a smaller tree, a trade an omnivariate tree makes one node at a time. {s1} Branches into rules."
 }
];
