// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Winner Takes All";
export const SLUG = "winner-takes-all";
export const CHAPTERS = ["Cold open","Online k-means","Dead units","Growing units","Maps","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One point at a time",
  "vo": "Points arrive one at a time. A sensor reading, a click, a frame of video. You never get to see the whole data set at once, and you can't afford to store it. {s1} More keep coming, and they seem to bunch into groups. {s2} Suppose we want three representatives, three centers, one for each group. They start out near the middle. How should they move, using each point once, as it arrives, and then forgetting it?"
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Winner Takes All",
  "vo": "Winner Takes All. {s1} We'll start with the simplest rule, online k-means, where only the nearest center learns. Then a problem with it: units that never win. Then a fix that grows new units when nothing is close enough. And finally a rule that lets the neighbours of the winner learn too, and turns a set of centers into a map."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "What a center costs",
  "vo": "First, what makes a set of centers good? Replace every point by its nearest center, and add up the squared distances. That's the reconstruction error, E. The indicator b i is one for the center that's nearest to a point and zero for all the others, so each point only pays for the distance to its own center. It's as if the centers compete for every point, and the nearest one wins it. {s1} If you have all the data, k-means minimises this by alternating two steps: assign every point to its nearest center, then move every center to the average of its points. Repeat until nothing changes."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Only the winner moves",
  "vo": "Online, we take the error of a single point. With a factor of one half in front, so the derivative comes out clean. {s1} Take a small step downhill on it, and you get a very short rule. Delta m i equals eta, times b i, times x minus m i. For every center that didn't win, b is zero, and nothing happens. The winner moves toward the point, a fraction eta of the way. Eta is the learning rate. Each point nudges its nearest center, and is then forgotten."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Pause: one step",
  "vo": "Try one. A center at two, two. A point arrives at four, zero. The learning rate is a quarter. Where does the center end up? <gap 4> {s1} At two and a half, one and a half. The difference x minus m is two, minus two. A quarter of that is a half, minus a half. Add it on."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Three passes",
  "vo": "Here is the rule at work. Three passes over the hundred and fifty points, with eta at one tenth. Each gold trail is one center's path. They start together near the middle, get pulled back and forth by whichever points they win, and walk out to the three groups. {s1} Batch k-means from the same start ends up almost in the same places. The online centers are slightly worse, an error of eighty-three against seventy-seven, because with a constant eta they keep jittering: every new point still tugs at them."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "How big a step?",
  "vo": "So how big should eta be? Here one center chases one group of points, three times, from the same start. With eta at point six, it lurches toward every new point, and never settles. With eta at point oh oh five, it's steady, but after a hundred and twenty points it has covered only about half the distance. The usual answer is to start large and let eta shrink over time, and then it gets there and stays. {s1} But that has a price. Once eta has shrunk to almost nothing, the center can no longer follow anything new. If the source drifts, it's stuck. That's the stability plasticity dilemma: stable means unable to adapt, adaptable means never quite settled."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "As a network",
  "vo": "The same thing can be built as a network. The inputs connect to k output units, and the weights into unit i are its center, m i. Each unit computes a dot product with the input. Then the outputs fight it out: each one excites itself and inhibits all the others, and after a few rounds only the strongest is still on. That's lateral inhibition, and it's where the name winner take all comes from. {s1} Two caveats. The largest dot product is the nearest center only if all the centers have the same length. And Euclidean distance quietly assumes the inputs have similar variances and aren't correlated. If they aren't, normalise them first, or use a distance that accounts for it."
 },
 {
  "id": "F09",
  "ch": 1,
  "ti": "Fire together, wire together",
  "vo": "Write the update one weight at a time. Delta m i j equals eta b i x j, minus eta b i m i j. {s1} The first term is a product: the activity of the input, times the activity of the unit it feeds. That's Hebbian learning, the old idea that a connection strengthens when the cells on both sides fire together. {s2} On its own, with inputs that are never negative, Hebbian learning only ever makes weights bigger. The second term is the brake. It shrinks the winner's weights in proportion to their size, so they settle instead of growing without bound."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "A unit that never wins",
  "vo": "Now a problem. Add a fourth center, but start it out in a corner where there's no data. Run the same three passes. The other three walk to their groups, as before. The fourth never moves. It never once is the nearest center, so it never gets an update. Zero wins out of four hundred and fifty. A dead unit. {s1} There are four standard fixes. Start every center at a real data point, so it begins where the data is. Add units one at a time, only where they're needed. Update more than just the winner, so a unit can be dragged into the data by its neighbours. Or give units a conscience: a unit that has been winning a lot holds back, and lets others win."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Grow when nothing is close",
  "vo": "Here is one way to add units as you go. It's the idea behind adaptive resonance theory. Pick a radius, rho, called the vigilance. When a point arrives, find the nearest center. If it's within rho, update it, exactly as before. If it's farther than rho, nothing covers this point, so create a new unit, right there, at the point. {s1} One pass over the same data with rho equal to two. The first point founds a unit, and only two more are ever needed: three units, one per group. {s2} With rho equal to one, the circles are smaller, so more points fall outside every circle, and thirteen units get created. Rho, not k, now sets how fine the clustering is."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Pause: update or grow?",
  "vo": "Vigilance is one. A point arrives. The nearest center is one and a half away, the next is two point three. Does a center get updated, or is a new unit born? <gap 4> {s1} A new unit, at the point itself. What matters is only the nearest center, and even that one is farther than rho."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "What the radius caps",
  "vo": "A radius on distance is the same thing as a cap on error. Every point that's covered by a unit is within rho of its center, so its reconstruction error is at most rho squared over two. Over two, because the per point error carries that factor of one half. {s1} It's sometimes stated as rho squared. That's the cap on the squared distance, not on the error as we defined it. The point stands either way: choosing the vigilance is choosing how badly any single point is allowed to be represented."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Bring the neighbours",
  "vo": "The third fix, moving more than the winner, gives the self organizing map. Give the units an order, an index, like beads on a string. When unit i wins, every unit l moves toward the point too, by an amount set by how far its index is from the winner's. Delta m l equals eta, times e of l and i, times x minus m l. The neighbourhood function e is a bell over the index: one for the winner, about point six for its next door neighbours when sigma is one, point one four two steps away, almost nothing beyond. {s1} It has to be the bell without the normalising constant in front. With the constant, the bell would peak at point four, not one, and even the winner would only take forty percent of its step. {s2} Over time, sigma shrinks, so fewer neighbours move, and at the end only the winner learns, just like k-means."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Pause: how far does the neighbour go?",
  "vo": "Sigma is one, and eta is a half, so the winner moves half of the way to the point. How far does the unit right next to it move, as a fraction of its own distance to the point? <gap 4> {s1} About three tenths. One step away in index, the bell is e to the minus a half, about point six one. Times eta, a half, gives about point three."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "A chain on a ring",
  "vo": "Watch sixteen units, joined in index order, learning points that lie on a ring. They start as a random tangle in the middle. After a hundred and fifty updates, the neighbourhood is still wide, so the whole chain moves together, and it's already stretched out. After a thousand, it has opened into a loop. After six thousand, the units sit evenly around the ring, and they're in order: neighbours in index are neighbours on the ring. {s1} Train the same units winner only, and they still cover the ring, but the order means nothing. Join them by index and the chain jumps back and forth across the circle. Sharing the update is what puts the units in order."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "A map of the square",
  "vo": "In most uses, the units sit on a two dimensional grid, and the neighbourhood is measured on the grid. Here, sixty four units on an eight by eight grid learn points spread evenly over a square. They start crumpled in a ball at the center. The neighbourhood pulls the grid open, and by the end it's an even net over the square. {s1} Now nearby inputs land on nearby units. That makes the map a picture of the data: a nonlinear way to lay out high dimensional inputs on a two dimensional sheet, with many units where the data is dense and none where there's nothing. A one dimensional map does the same along a curve, and settles along the ridge where the data is densest."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "One rule, three changes",
  "vo": "So that's competitive learning. One rule: the nearest center moves a little toward each point. Change how big the step is, and you trade stability against adaptability. Change who gets to exist, with a vigilance radius, and the number of clusters takes care of itself. Change who gets to move, with a neighbourhood, and the centers line up into a map. {s1} Each unit here owns a patch of the input space, but all it says is: this point is mine. Give each unit a smooth bell instead of a yes or no, put an output on top, and those same patches can be used to fit a function."
 }
];
