// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "A Bell for Every Patch";
export const SLUG = "a-bell-for-every-patch";
export const CHAPTERS = ["Cold open","The bell","Two-stage training","Train everything","Rules","Normalised units","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two ways to switch on",
  "vo": "Here are two ways a hidden layer can describe an input. On the left, three sigmoid units. Each one is a soft step: off on one side, on on the other. On the right, three bells. Each one is on near its own center, and off everywhere else. {s1} Now drop in an input, here. On the left, two of the three units are well on, and the third is a little on. The input is described by the pattern across all of them. That's a distributed code. On the right, one bell is clearly on, its neighbour a little, and the third is essentially off. {s2} That's a local code. Each bell answers only inside a small region of the input, its receptive field. Build a network out of bells, and every patch of the input gets its own unit."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: A Bell for Every Patch",
  "vo": "A Bell for Every Patch. {s1} First the bell itself, and what its numbers mean. Then a network built from bells, and two ways to train it: a fast one in two stages, and a slower one that tunes everything. Then how to write rules straight into such a network. And last, what happens when the bells are made to share the input between them."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The bell",
  "vo": "A bell unit has a center, m sub h, and a spread, s sub h. Its output is e to the minus the squared distance from the center, over two s sub h squared. {s1} At the center it's exactly one. One spread away, it's point six one. Two spreads away, point one four. Three spreads away, it's down to about one in a hundred. {s2} Two things to keep straight. The peak is one, so this is not a probability density. It doesn't integrate to one, and it doesn't need to. And it is never exactly zero. When people say a bell is active only within three spreads of its center, they mean that outside that, it's small enough to ignore. In more dimensions it's the same picture: a round bump, with the spread setting its width."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Pause: how much is left?",
  "vo": "Try one. A unit with a spread of one half. An input lands at a distance of one from its center. What does the unit output? <gap 4> {s1} About point one four. A distance of one is two spreads. Squared, and over two s squared, that's one over a half, which is two. And e to the minus two is point one three five."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "A network of bells",
  "vo": "Now a network. The input goes to H bell units, each with its own center and spread. The output is a weighted sum of what they say, plus a bias. y equals the sum over h of w h times p h, plus w zero. {s1} The number of bells, H, is the knob that sets how complex the model can be. More bells, more patches, finer detail. {s2} There are two kinds of thing to learn. The centers and spreads, which say where the bells sit and how wide they are. And the weights on top, which say how much each bell contributes. The simplest way to train is to do these one at a time."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Stage one: place the bells",
  "vo": "Stage one ignores the outputs completely. Take just the inputs, and cluster them with k-means, here into eight groups. Each center becomes the center of a bell. {s1} Then give each bell a spread from how far its group reaches. Here, the distance from the center to the farthest point it covers. You'll often see half of that distance suggested instead. We'll come back to that choice, because it matters. Nothing in this stage has looked at a single output value."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Stage two: one solve",
  "vo": "Stage two. With the centers and spreads frozen, each bell's output is just a fixed number for each input. So the network's output is a linear function of the weights, and the best weights come from ordinary least squares, in one solve, with no iterations. Here are the eight bells, each scaled by its weight. Some are positive, some negative. {s1} Add them up, plus the bias, and you get the fit in gold. Its error is about point two on the training points, and about the same on fresh points it hasn't seen, not far above the noise in the data."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Spreads matter",
  "vo": "How much does the spread rule matter? Here's the fit we just made. Now take the same eight centers, and halve every spread, which is the half distance rule. {s1} Between centers, the narrow bells no longer overlap enough. The output dips toward the bias in the gaps, and spikes where a bell has to make up for it. The error goes up from point two to about point three three, and it's the same story on fresh points. {s2} So treat any spread rule as a starting point, and check it on held-out data. It's the overlap between neighbouring bells that makes the curve smooth."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Hard or soft",
  "vo": "What if each unit were simply on or off: one for the nearest center, and zero for all the others, like a winner takes all code? Then the fit is a staircase. One constant per region, with a jump at every boundary. {s1} The bells give the same eight regions, but blend between them, so the output slides smoothly from one patch to the next. That's what soft membership buys you."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "How many bells?",
  "vo": "How many bells? Here's the error as H goes from one to thirty-two, each point an average over ten runs. On the training points, more bells always help. The error just keeps falling. {s1} On fresh points, it falls until about six bells, then creeps back up, as the extra bells start fitting the noise. So H is chosen the usual way: by checking on data the model wasn't trained on."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Train everything",
  "vo": "The other way to train is to treat the bells like any other hidden layer, and backpropagate into everything: the weights, the centers and the spreads. {s1} The weight gets the error times the bell's output. The center gets the error, times the weight, times the bell, times how far the input is from the center, over s squared. The spread gets the same, but with the squared distance, over s cubed. {s2} Here's why that helps. The target is a curve that changes fast in one small place. K-means on evenly spread inputs puts the centers evenly too, and the fit, in rose, is rough around the jump. After supervised training, four of the six centers have moved in onto the jump, the outer two have widened to cover the flat parts, and the error drops from point one three to under point oh two. The price: it's slower, and you have to watch that spreads don't collapse or blow up, and that centers don't wander off."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Why bells learn fast",
  "vo": "Bells also train fast. For any one input, only the few bells near it give a real output. The rest are close to zero. {s1} And every update is multiplied by the bell's output, so only those few units change. The others are left alone. A sigmoid layer is the opposite: every unit is partly on for every input, so every weight moves a little every time, and learning one region can disturb another."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "A rule and its exceptions",
  "vo": "Bells are good at local detail, but bad at the big picture. Far from every center, the output just falls back to the bias. One fix is to replace the bias with a line, a linear model of the whole input. {s1} Then the line carries the general rule, and the bells only add local exceptions on top. Here the data is a straight line with one bump. One bell and a line fit it, with a weight of one point one nine for the bell, and a slope and intercept of point five and point four: almost exactly the values the data came from."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Rules in, rules out",
  "vo": "Because each bell covers one region, a bell network can be read as a set of rules, and rules can be written straight into one. Take this rule: if x one is about a, and x two is about b, or x three is about c, then y is point one. {s1} About means a bell: centered at a, with a spread for how loose the match is. And means a product of bells, which is just one bell over both inputs, centered at a, b. Or means two separate units, whose outputs are added, each with a weight of point one. {s2} Start the network from these rules, then train it on data with a small learning rate, so the rules get tuned, not wiped out. Afterwards, the centers and spreads can be read back out as rules. Bells used this way are what fuzzy logic calls membership functions."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Pause: both at once",
  "vo": "Try one. Now suppose both conditions hold at once: x one and x two are right at a and b, and x three is right at c. What does this network output? <gap 4> {s1} Point two, plus the bias. Both units are fully on, and their outputs add. That's not what the rule says: or should give point one, whether one condition holds or both. Built from a plain sum, an or double counts. Keep that in mind: there's a fix in a moment."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Normalised units",
  "vo": "Here's the fix. Divide each bell's output by the sum of all of them. The new outputs, g h, always add up to one. {s1} Below, the same three bells after normalising. Where two bells overlap, they split the input between them. And where only one is near, it takes everything. {s2} Even far from every center, someone is responsible. At x equals five, the nearest bell's raw output is less than one in a thousand. Normalised, it's one. The bells become a soft partition of the input space."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Pause: halfway",
  "vo": "Try one. With the three normalised bells, put the input exactly halfway between the first two, which have the same spread, and far from the third. What are the three g values? <gap 4> {s1} A half, a half, and about zero. The first two bells give the same raw output, point four six each, so they split the total evenly. And this mends the or rule. With normalised units, both conditions holding gives a half times point one, plus a half times point one, which is point one. To output zero when neither holds, add a broad default unit with a weight of zero."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "What normalising means",
  "vo": "What does normalising mean? If each bell is read as the density of a class, then g h has the form of a posterior: the probability of unit h, given x. But that's only exact under two conditions. The classes must be equally likely, and the bells must have equal spreads, because a real density divides by its spread, and the bell doesn't. {s1} The output is now just y equals the sum of w h times g h. No bias is needed, since the g's always add to one. Training changes a little too. Every g depends on every center, so the units are coupled. The update for a center has w h minus y, where the plain version had just w h. A unit pushes the output toward its own value, in proportion to how responsible it is."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "One bell per patch",
  "vo": "So, bells. Each one answers only in its own patch of the input, which makes them fast to train, since only a few change at a time, and easy to read, since a bell is a rule. Normalised, they share out the input space softly: every input belongs a little to each nearby unit, and fully to someone. {s1} So far each patch gets a single number, w h. Next: what if each patch gets its own line, and the network learns which patch, and which expert, should answer?"
 }
];
