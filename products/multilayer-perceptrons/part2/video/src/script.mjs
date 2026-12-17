// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Errors Flow Backward";
export const SLUG = "errors-flow-backward";
export const CHAPTERS = ["Cold open","The structure","What it can represent","Backpropagation","A curve, learned","Classes and labels","In practice"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Exclusive or, in two layers",
  "vo": "Here's the problem a single perceptron can't solve, exclusive or, solved with three of them. The two units in the middle each draw a line. The top one fires when x one is on and x two is off. The bottom one fires the other way round. {s1} Run the four inputs through. For zero, zero, and for one, one, neither middle unit fires. For the other two, exactly one does. {s2} The output unit is just an OR of the middle two, and it gets all four rows right. {s3} Two lines, then an OR. The wiring is easy. The hard part is learning weights like these from examples."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Errors Flow Backward",
  "vo": "Errors Flow Backward. {s1} We'll look at the shape of a network with a hidden layer, and why that layer has to be nonlinear. Then what such a network can represent. Then backpropagation, the way to train it, worked through with numbers and on a real curve. And finally, the same network for classes and labels."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The multilayer perceptron",
  "vo": "Here's the general shape. On the left, the inputs, x one to x d, plus the constant plus one. In the middle, the hidden units. On the right, the outputs. {s1} Each hidden unit, z h, is a perceptron with a sigmoid: it takes a weighted sum of the inputs, with its own weight vector w h, and squashes it. {s2} The outputs are perceptrons too, but their inputs are the hidden values. Output y i is the sum over h of v i h times z h, plus a bias, and the hidden layer has its own constant unit for that. {s3} The inputs only pass values on, so this counts as two layers: the first-layer weights W, and the second-layer weights V. Nobody tells the middle units what to output, which is why they're called hidden."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Why the middle must bend",
  "vo": "Why do the hidden units need the sigmoid? Suppose they didn't have it. Then the hidden values are W times x, and the outputs are V times that. {s1} But V times W x is just the matrix V W, times x. One matrix: a linear model, exactly what we had with no hidden layer at all. {s2} The sigmoid is a smooth version of the threshold: near zero for large negative sums, near one for large positive ones, and differentiable everywhere, which training will need. The hyperbolic tangent, running from minus one to one, works just as well. {s3} With a nonlinear hidden layer, the network can bend its decision boundary, which is exactly what exclusive or needed."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Pause: without the sigmoids",
  "vo": "Your turn. Take the sigmoids out of the hidden layer, so every hidden unit just passes its weighted sum on. However many hidden units there are, how many layers does this network really have? <gap 4> {s1} One. The whole thing is V W, a single matrix from inputs to outputs. And if the middle is narrower than the inputs or the outputs, it can only limit what that matrix can be. A hidden layer earns its keep only through its nonlinearity."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "A space where a line is enough",
  "vo": "Now watch the exclusive-or network move the points. On the left, the four inputs. The hidden layer maps each one to a pair of hidden values. {s1} Zero, one goes to zero, one. One, zero goes to one, zero. And both zero, zero and one, one land on the same spot: zero, zero. {s2} In this new space, the classes are separable. One line, z one plus z two equals a half, does it. That's what the hidden layer is for: it maps the inputs into a space where a line is enough."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Every Boolean function",
  "vo": "How far does this go? Any Boolean function can be written as AND terms joined by an OR. Exclusive or is: x one and not x two, or not x one and x two. {s1} So build it that way. One hidden unit for each row of the table where the answer is one, each an AND that fires only on its own row, and an output unit that joins them with an OR. {s2} That works for any Boolean function. But with d inputs, the table has two to the d rows, so you might need two to the d hidden units. And a network like that is just a lookup table: it memorises rows, rather than finding any structure behind them."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Every continuous function",
  "vo": "What about continuous functions? Here's one way to see it. {s1} Two thresholds make a box: x above a, and x below b, joined by an AND. In two dimensions, four lines make a box, with a second hidden layer doing the ANDs. {s2} Give each box the function's value at its centre, add them all up, and you get a staircase. More, narrower boxes, and the staircase hugs the curve. {s3} Better still, it was proved in nineteen eighty nine that one hidden layer of sigmoids is enough to approximate any continuous function, as closely as you like. But notice what that says. Approximate, not exact. Enough hidden units, but not how many. And nothing about whether training will find the right weights."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Training the output layer",
  "vo": "So how do we train it? Start at the end. The output is a weighted sum of the hidden values, and for regression the error is half the squared difference from the target, summed over the examples. {s1} From the output's point of view, the hidden values are just inputs. So it's a perceptron, and the update is the one we already know: delta v h is eta, times r minus y, times z h, summed over the examples. {s2} The hidden weights are the problem. There's no target for a hidden unit, so where does its error come from?"
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "The chain rule",
  "vo": "From the chain rule. A hidden weight, w h j, changes the hidden value z h, which changes the output y, which changes the error. {s1} The error's slope with respect to y is minus, r minus y. {s2} The output's slope with respect to z h is just v h, the weight on that hidden unit. {s3} And the hidden value's slope with respect to its weight is the sigmoid's slope, z h times one minus z h, times the input, x j. {s4} Multiply them, step against the slope, and the update is: eta, times r minus y, times v h, times z h, one minus z h, times x j, summed over the examples."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The error, flowing backward",
  "vo": "Read that update as an error flowing backward. The output's error, r minus y, travels back along each connection, {s1} and hidden unit h receives r minus y, times v h: its share of the blame, weighted by how much say it has in the output. A unit with a big weight gets a lot of the blame. A unit with a weight near zero gets almost none. {s2} Then it's multiplied by the slope of that unit's sigmoid, and finally by the input on the weight. That backward pass is why the method is called backpropagation. {s3} One detail: compute all the changes using the current weights, and only then update. Change v first, and the hidden updates would use the wrong values."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "One step, with numbers",
  "vo": "Let's do one step with numbers. One input, x equals one, one hidden unit, and a linear output. The hidden weights are zero and zero point five, the output weights zero point one and zero point eight, the target is one, and eta is one. {s1} Forward: the hidden unit computes the sigmoid of zero point five, which is zero point six two two. The output is zero point one, plus zero point eight times that: zero point five nine eight. So the error is zero point four zero two. {s2} Backward: the output weight changes by the error times the hidden value: zero point two five. The hidden weight changes by the error, times v, zero point eight, times the sigmoid's slope, zero point six two two times zero point three seven eight, times the input: about zero point zero seven six. {s3} Both changes used the old value of v. Only now do we apply them."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Pause: a unit with no say",
  "vo": "Your turn. Suppose a hidden unit's outgoing weight, v h, is exactly zero. What's the change to its incoming weights? <gap 4> {s1} Zero. The error it receives is r minus y, times v h, so a unit with no say in the output gets no blame, and no update, at least until v h itself moves. {s2} That's one reason not to start every weight at zero. Worse, if all the hidden units start identical, they get identical updates, and stay identical forever. So the weights start small and random, say between minus zero point zero one and zero point zero one. Random, so the units differ. Small, so the sigmoids start in their sensitive middle, not flat at zero or one."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Batch, online, minibatch",
  "vo": "When do the weights change? There are three ways. {s1} In batch learning, add up the changes over the whole training set, and update once. {s2} Online, update after every single example, as we've been doing. {s3} In between, minibatches: update after a small group, say thirty two examples. That's the usual choice today. It averages out some of the noise, and suits hardware that works on many examples at once. {s4} Either way, one pass through the whole training set is called an epoch."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Learning a curve",
  "vo": "Now a real problem: learning a curve, sine of six x, from twenty noisy points, with just two hidden units. {s1} After a hundred passes through the data, the fit has the rising middle, and not much else. {s2} After two hundred, it's still wrong, just differently. {s3} After three hundred, it follows the wave across the data. Near the left edge, where the points run out, it's still off."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Error, pass by pass",
  "vo": "Here's the training error after every pass: the mean squared difference on the twenty points. {s1} And here's the error on twenty fresh points the network never trained on: the validation error. It runs above the training error, as it should. {s2} Both curves are bumpy, because each update follows a single example, with a fairly large learning factor. But the trend is down: after three hundred passes, zero point zero two on the training data, and zero point zero five six on the new points."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "How the fit is built",
  "vo": "How do two hidden units make a wave? Take them apart. {s1} Each hidden unit first computes a line in x. One is steep, one gentle. {s2} The sigmoid turns each line into a soft step: a sharp step up just right of zero, and a slow rise further along. {s3} The output weights scale them: the first by three point one, the second by minus three point four four, which turns it into a step down. {s4} Add them, plus the output's bias, and there's the curve: down, up, and back down. Each hidden unit contributes one bend."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Pause: two steps make…",
  "vo": "Your turn. Take two soft steps up, one slightly after the other. Multiply the second by minus one, and add. What shape do you get? <gap 4> {s1} A bump: up at the first step, and back down at the second. And with enough bumps, of any heights, you can build any curve. That's another way to see why one hidden layer is enough to approximate any continuous function, given enough units."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Several outputs",
  "vo": "Most problems have more than one output. The outputs share the hidden layer, and each has its own weights, v i h. Each output updates exactly as before, with its own error, r i minus y i. {s1} A hidden unit now feeds every output, so it collects blame from all of them: the sum over i of r i minus y i, times v i h. That sum replaces the single error term, and the rest of the update is unchanged."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Classes",
  "vo": "What about classification? Here's regression, as we had it. {s1} With two classes, put a sigmoid on the output, so it estimates the probability of class one, and use cross-entropy as the error. {s2} With K classes, use K outputs with a softmax, and cross-entropy again. {s3} Work through the derivatives, and the update equations come out exactly the same as for regression. The values differ, since y is now a sigmoid or a softmax, but the form doesn't. And a network trained this way estimates the posterior probability of each class."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Several labels at once",
  "vo": "Sometimes an example carries several labels at once. A photo can show a beach, and people, and not be taken at night. {s1} Use one sigmoid output per label, all sharing the hidden layer, and add up a two-class cross-entropy for each. {s2} It's K two-class problems trained together, and once again, the update equations are the same. The shared hidden layer is the point: features learned for one label help the others."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The whole algorithm",
  "vo": "Here's the whole algorithm, for online training. {s1} Start with small random weights. {s2} Then, over and over, take the examples in random order. For each, run it forward: the hidden values, then the outputs. {s3} Compute the output changes and the hidden changes, both from the current weights. {s4} Update, and move on to the next example. Stop when the error stops falling."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "It does not always work",
  "vo": "Does it always work? Here's exclusive or again, trained by backpropagation forty times, from forty different random starts, for four thousand passes each. {s1} Twenty six of the runs learn it. {s2} And look at what one of them learned. It didn't find our two lines. Its first hidden unit fires only on zero, zero, its second only on one, one, and the output says yes when neither fires. A different solution, and just as good. {s3} The other fourteen get stuck. A typical one gets two rows right, and sits at one half on the other two, for good. Small steps no longer reduce its error, and small steps are all gradient descent takes. The practical answer is simple: train from several random starts, and keep the best."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Errors flow backward",
  "vo": "So: a hidden layer of nonlinear units maps the inputs into a space where a line is enough. With enough hidden units, one layer can approximate any continuous function. And backpropagation trains it: each output's error flows back along the weights, and every weight moves by the learning factor, times the error it receives, times its input. {s1} Next: what those hidden units actually learn, and how to stop a network from learning too much."
 }
];
