// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Just Wiggly Enough";
export const SLUG = "just-wiggly-enough";
export const CHAPTERS = ["Cold open","Parametric classification","Regression","Bias against variance","Choosing complexity","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Which curve would you trust?",
  "vo": "Here are twenty measurements: some smooth trend, plus noise. You want a curve that predicts new measurements. {s1} A straight line is easy, but it clearly misses the wave in the data. {s2} A polynomial of order eight chases nearly every point. It looks wonderful on these twenty, and it swings wildly between and beyond them. Which would you trust with a new point? Neither, it turns out, and the reason is the second half of this video."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Just Wiggly Enough",
  "vo": "This is about putting estimated distributions to work. {s1} Four stops. Classifying, with one bell curve per class. Regression, and why least squares falls out of a probability model. The tug of war between bias and variance. And finally, practical ways to choose how complex a model should be."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "From densities to decisions",
  "vo": "Start with classification. Given an input x, Bayes' rule gives the probability of each class: how likely x is under that class, times how common the class is, divided by the same sum for every class. {s1} Since that denominator is shared, and log never changes which is bigger, we can score each class with a discriminant: the log of its density at x, plus the log of its prior. Choose the class with the largest score."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "One bell per class",
  "vo": "An example. A car company sells three models, and pretend the only thing that predicts which one a customer buys is their yearly income. The prior of each class is the share of customers who buy that car. And within each class, assume income follows a bell curve, with its own mean and variance. {s1} Plug the Gaussian into the discriminant, and the score for class i becomes: a constant, minus log sigma i, minus the squared distance from that class's mean scaled by its variance, plus the log prior."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Estimate each class from labelled data",
  "vo": "In practice we don't know those means, variances, or priors. We have a labelled sample: incomes, each tagged with the car bought. Use an indicator, r, for each class and example: one if example t belongs to class i, and zero otherwise. {s1} Then each class gets the estimates we already know. Its mean is the average income over its own examples. Its variance is the average squared distance from that mean, again over its own examples. And its prior is simply the fraction of the sample in that class. {s2} Plug these in for the true values, and you have a working classifier."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Same spread: nearest mean",
  "vo": "Suppose the priors are equal, and so are the variances. Then the constant, the log sigma, and the log prior are the same for every class, and drop out. What's left is minus the squared distance from each class mean. So you just assign x to the class with the nearest mean. {s1} With two classes the decision threshold is the midpoint between the two means, which is exactly where their posteriors cross."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Pause: where do you switch?",
  "vo": "Two classes, with mean incomes of thirty thousand and fifty thousand, equal variances, and equal priors. Where's the threshold? <gap 4> {s1} Forty thousand, halfway. Now make class one three times as common as class two, with a standard deviation of ten thousand. The threshold slides toward the mean of the rarer class, by sigma squared times the log of the prior ratio, over the gap between the means. Here that's about five and a half thousand, so the switch moves to roughly forty five and a half."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "Different spreads: two thresholds",
  "vo": "If the variances differ, the squared terms no longer cancel. The score is quadratic in x, so there can be two thresholds. {s1} Here one class is narrow and the other is wide. Far out on either side, only the wide class could plausibly have produced x, so it wins on both flanks, and the narrow class owns a band in the middle. With these numbers the two crossings are at about minus one point seven and plus one point five."
 },
 {
  "id": "F09",
  "ch": 1,
  "ti": "Check the shape first",
  "vo": "One caution. All of this assumes each class really is bell-shaped. If it isn't, the thresholds come out wrong. With one-dimensional data, the easiest check is to plot a histogram and look: one hump, roughly symmetric. A class with two humps, fitted with a single bell, puts its mass right in the valley. {s1} This style is called likelihood-based: estimate each density, then apply Bayes' rule. The alternative, discriminant-based methods, skip the densities and estimate the boundary directly."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "A function plus noise",
  "vo": "Now regression. The output r is some unknown function of the input, plus random noise. Assume the noise is Gaussian with mean zero and a constant variance sigma squared. Replace the unknown function by our model g, with parameters theta. {s1} Then at every x, the output is drawn from a bell centred on the model's prediction. Picture a small Gaussian standing on the line at each x."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Maximum likelihood is least squares",
  "vo": "Write the log likelihood of the training pairs. The part from the input density doesn't involve our model, so drop it. What remains is minus N log of root two pi sigma, minus one over two sigma squared, times the sum of squared differences between each target and the prediction. {s1} The first term doesn't depend on theta, and the factor one over sigma squared doesn't change where the maximum is. So maximising the likelihood is the same as minimising half the sum of squared errors. {s2} That's least squares. Whenever a likelihood is built from exponentials, it's common to minimise an error defined as minus its log instead."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "A straight line",
  "vo": "Take the simplest model, a straight line: w one times x, plus w zero. {s1} Differentiate the squared error with respect to each weight and set it to zero. You get two linear equations in two unknowns. {s2} Stack them as a matrix A times the weight vector w equals a vector y. A holds N and the sums of x and x squared; y holds the sums of r and of r times x. Then w is A inverse times y."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Polynomials are still linear",
  "vo": "The same trick handles polynomials of any order k. The model is curved in x, but it's still linear in the weights, so the derivatives still give k plus one linear equations in k plus one unknowns. {s1} Build a matrix D with one row per example: one, x, x squared, up to x to the k. Put the targets in a column r. {s2} Then the matrix of sums is D transpose D, the right-hand side is D transpose r, and the least squares weights are the inverse of D transpose D, times D transpose r."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "How good is the fit?",
  "vo": "How do you tell whether the fit is any good? Compare it with the laziest predictor: always guess the average r, ignoring x. The relative square error divides the model's squared error by the squared error of that average. Near one, the model is no better than the average. Near zero, x helps a lot. {s1} One minus that ratio is the coefficient of determination, R squared. For a regression to be useful, R squared should be close to one."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Noise you can never remove",
  "vo": "Now the big question from the start: how complex should the model be? Fix an input x, and look at the expected squared error of a prediction g of x. It splits into two parts, by the same argument as for any estimator. The first is the variance of r around its true mean: the noise, sigma squared. {s1} No model can remove it; it doesn't depend on g or on the data. The second is how far g of x is from the true regression function. That's the part we can fight."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Averaged over training sets",
  "vo": "That second part depends on which training set you happened to get. So average it over all training sets of size N. It splits exactly like the error of an estimator did: the bias squared, how far the average model is from the truth, plus the variance, how much individual models wobble around that average. {s1} In real life we can't compute these, because we don't know the true function. But in a simulation we can: draw many training sets, say M of them, from a known function, fit a model to each, average the fits, and measure both terms."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "An experiment",
  "vo": "Here's that simulation. The true function is two sine of one point five x, with Gaussian noise of variance one, and each training set has twenty points. Fit a straight line to five different samples, and the five lines barely differ: low variance. But all of them miss the wave: high bias. {s1} Order three. The average fit nearly traces the true curve, and the individual fits stay close to it. {s2} Order five. The average is even closer to the truth, but the individual fits now fan out, especially at the edges where data are scarce. Small changes in the sample cause big changes in the fit."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Pause: which order wins?",
  "vo": "Your turn. Among orders one, three and five, which has the smallest bias, which the smallest variance, and which the smallest total error? <gap 4> {s1} Here are the numbers, averaged over a hundred samples for each order. Order five has the smallest bias, order one the smallest variance, and order three, the compromise, has the smallest total error. As the order rises, bias falls and variance climbs."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Underfitting and overfitting",
  "vo": "That's the bias variance dilemma, and it isn't special to polynomials. A model too rigid to contain the true function has bias: it underfits. A model so flexible that it also learns the noise has variance: it overfits. The best complexity balances the two. {s1} Two things help. Choosing the right kind of model, with the right assumptions built in, keeps bias low. And more data constrains the variance, since each fit has more points pinning it down. Averaging many flexible, high-variance models is another way to cut variance."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Hold some data back",
  "vo": "In practice you can't measure bias and variance, because you don't know the true function. But you can measure total error on data the model hasn't seen. Split the data in two. Train models of each complexity on one half, and test them on the other, the validation set. As complexity grows, training error keeps falling. Validation error falls, then stops improving, and with noisy data may even rise again. {s1} The elbow is the complexity to pick, here order three. Notice validation error never reaches zero: it still contains the noise. This is cross-validation."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Penalise the wiggles",
  "vo": "A second approach is regularization: add a penalty for complexity to the error, weighted by lambda. Why penalise the weights themselves? Watch the coefficients as the polynomial order rises. To bend through the data, the curve needs large weights of opposite signs, and the largest grows from almost nothing to about six. {s1} So charge for them: add lambda times the sum of squared weights. Weights are pulled toward zero, and the fit gets smoother. With no penalty, an order five fit swings. A moderate lambda tames it. A huge lambda flattens it almost completely. Lambda itself is chosen by cross-validation."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "Pause: turn the penalty up",
  "vo": "What happens as lambda grows very large? What does that do to bias and variance? <gap 4> {s1} Every weight is forced toward zero, so the fit flattens out, whatever the data say. Variance drops, since every sample gives nearly the same flat fit, but bias shoots up, since a flat line can't follow the wave. Too small a lambda and you get the wiggles back. The right value sits in between."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Estimate the optimism",
  "vo": "Training error is always too optimistic: the model has seen those points. Another family of methods estimates that optimism and adds it on, to predict test error without a validation set. {s1} The Akaike and Bayesian information criteria do this. The optimism grows with the number of parameters, here k plus one, and with the noise variance, and it shrinks as the training set grows. {s2} Structural risk minimisation orders models by complexity, and picks the simplest one that fits well. {s3} And minimum description length asks for the shortest description of the data: a model that fits well lets you send the model instead of the data, but a complicated model is itself long to describe."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "A prior over models",
  "vo": "The Bayesian view ties these together. Put a prior probability on models, and apply Bayes' rule. In logs, the posterior of a model is the log likelihood of the data, which plays the role of training error, plus the log prior, which plays the role of the penalty. {s1} Take a regression with Gaussian noise and a Gaussian prior on the weights, centred at zero with variance one over lambda. Minus the log posterior is the squared error plus lambda, scaled by the noise variance, times the sum of squared weights. That's exactly the penalty from before. {s2} So when the prior favours simpler models, the Bayesian approach, regularization, structural risk minimisation and minimum description length all agree. Cross-validation is the odd one out: it assumes nothing, and with enough validation data it's the best choice."
 },
 {
  "id": "F25",
  "ch": 4,
  "ti": "Classification keeps its own score",
  "vo": "One caveat. The tidy split into noise, bias and variance is for squared error, in regression. Classification with zero-one loss works differently. Suppose the true posterior of a class is zero point seven, and your estimate says zero point eight. It's wrong, but you still make the same decision, so it costs nothing. {s1} Only an estimate that falls below one half, onto the other side of the boundary, causes an error. So there's no equally clean decomposition for classification, though several have been proposed."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "Just wiggly enough",
  "vo": "Back to the twenty points. The straight line is too rigid: high bias. The order eight curve learns the noise: high variance. A validation set, or a sensible penalty, lands in between, on a curve with just enough flexibility to follow the wave. Along the way, the same estimates did the work throughout: means and variances per class for classification, and least squares, which is maximum likelihood under Gaussian noise, for regression. {s1} Fit just enough to capture the function, and not the noise."
 }
];
