// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "As Likely as Possible";
export const SLUG = "as-likely-as-possible";
export const CHAPTERS = ["Cold open","The parametric idea","Three distributions","Judging an estimator","Adding a prior","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Seven heads in ten",
  "vo": "Here are ten tosses of a coin. Seven came up heads. The coin might not be fair, so call its chance of heads p. What's your best guess for p? {s1} One way to decide: for every possible p, ask how probable this exact sequence would be. With seven heads and three tails, that's p to the seventh, times one minus p cubed. Plot it as p slides from zero to one. A fair coin, p of a half, makes this sequence fairly unlikely. {s2} The curve peaks at exactly zero point seven. Pick the value that makes what you saw most likely. That idea carries this whole video."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: As Likely as Possible",
  "vo": "This is about estimating a distribution from a sample. {s1} Four stops. The likelihood, and why we take its log. Three distributions you'll meet constantly, and what their best guesses turn out to be. How to judge a guess. And finally, what changes when you already have a belief before the data arrive."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Assume the shape",
  "vo": "Here's a sample of numbers, drawn as a histogram. The parametric approach makes one bold assumption: the data come from a known family of shapes. {s1} Say, the Gaussian bell. Every bell in the family is pinned down by a couple of numbers, here the centre mu and the spread sigma squared. Call them theta. {s2} So instead of learning a whole curve, you only estimate theta, plug it in, and the entire distribution comes with it. {s3} Anything you compute from a sample is called a statistic. For the Gaussian, the mean and the variance tell you everything, so they're called sufficient statistics."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The likelihood",
  "vo": "How well does one setting of theta fit the sample? Take each data point, and read off how high the density is there. Assuming the points were drawn independently, from the same distribution, their joint probability is the product of those heights. That product is the likelihood of theta: l of theta given X. {s1} Shift the bell, and the heights change. Here most points end up in the tail, so the product shrinks. {s2} So read the likelihood as a function of theta, with the data held fixed. Maximum likelihood estimation means: find the theta where it's largest."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Take the log",
  "vo": "In practice we maximise the log of the likelihood instead. Capital L of theta is the log of the product, which is the sum of the logs of the individual densities. {s1} Log is an increasing function, so whatever theta makes the likelihood largest also makes its log largest. The peak doesn't move. {s2} And the log makes the algebra kinder. The product becomes a sum, which is easy to differentiate term by term. And many densities, the Gaussian among them, have an exponent, which the log brings straight down."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Bernoulli: one yes or no",
  "vo": "First, the simplest case. A Bernoulli variable is a single yes or no: one with probability p, zero with probability one minus p. One compact way to write both cases is p to the x, times one minus p to the one minus x. Plug in x equals one, and you get p; plug in zero, and you get one minus p. {s1} Its expected value is just p, and its variance is p times one minus p. Two classes, positive or negative, is exactly this situation."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "The fraction of heads",
  "vo": "Now take N tosses, each a zero or a one. The log likelihood is the sum of x t, times log p, plus N minus that sum, times log of one minus p. In words: the number of heads times log p, plus the number of tails times log of one minus p. {s1} To find the peak, differentiate with respect to p and set it to zero. {s2} Solve, and p hat is the sum of the x t, over N. The fraction of heads. For our coin, seven over ten. Maximum likelihood gave back exactly the estimate your common sense would have."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "The estimate is random too",
  "vo": "But p hat is computed from a sample, so it's a random quantity too. Toss another ten coins and you might get five heads, or nine. Here's how p hat spreads over many repeats when the true p is zero point seven: anywhere from about a half to nine tenths is quite common. {s1} With a hundred tosses per sample, it piles up tightly around zero point seven. The spread shrinks like one over the square root of N: about zero point one four for ten tosses, and under zero point zero five for a hundred."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Multinomial: one of K",
  "vo": "With more than two outcomes, say K classes, or the six faces of a die, the Bernoulli grows into the multinomial. Each state has its own probability, and they add up to one. {s1} Record each experiment as K indicators: a one for the state that happened, zeros everywhere else. {s2} The maximum likelihood estimate for each state's probability is the number of times it came up, divided by N. Again, the obvious answer. You can get it by treating each state as its own Bernoulli, or by maximising the log likelihood directly, with the constraint that the p's sum to one."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Gaussian: a bell",
  "vo": "The third, and the one you'll see most, is the Gaussian, or normal, density. Mean mu, variance sigma squared. Here's its formula: the familiar bell, centred at mu, with a width set by sigma. {s1} Take the log of the product over a sample of N points, and the exponent comes down. The log likelihood is minus N over two log two pi, minus N log sigma, minus the sum of squared distances from mu, divided by two sigma squared."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Sample mean and sample spread",
  "vo": "Set the partial derivatives with respect to mu and sigma to zero, and out come two estimates you've known for years. m, the sample average. And s squared, the average squared distance from m. {s1} On a sample, m sits in the middle of the points, and s measures how far they typically stray. {s2} A note on notation: Greek letters, mu and sigma, are the true values of the population. Roman letters, m and s, are what we compute from the sample."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Pause: a mean and a spread",
  "vo": "Try one. The sample is two, four, four, four, six. What are m and s squared? <gap 4> {s1} The sum is twenty, so the sample mean is four. The squared distances from four are four, zero, zero, zero, and four. They add to eight, and dividing by five gives one point six."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Bias and variance",
  "vo": "So how good is an estimator? Call it d of X: some rule that turns a sample into a guess for theta. Since every new sample gives a new guess, picture many guesses, d one, d two, and so on. Two things can go wrong. Their centre, the expected value of d, can sit off the true theta. That offset is the bias. And they can scatter widely around their own centre. That's the variance. {s1} You can have either problem, both, or neither. We'd like both to be small."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Mean square error",
  "vo": "To put a single number on it, use the mean square error: the expected squared distance between the estimate and the truth, averaged over all the samples you might have drawn. {s1} Add and subtract the expected value of d inside the square, and it splits cleanly into two pieces. The first is the variance of d. The second is the bias, squared. {s2} The cross term disappears, because d minus its own expected value averages to zero. So error equals variance plus bias squared."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "The sample mean is unbiased",
  "vo": "Let's test the sample mean. Its expected value is the expected value of the average, which is the average of the expected values, which is mu. So m is unbiased: some samples land high, some low, but on average it's right. {s1} Its variance is sigma squared over N, which goes to zero as N grows. An unbiased estimate whose spread shrinks to nothing has to close in on the true value. That's called consistent."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "The sample variance runs low",
  "vo": "Now the sample variance. Expand the square, and its expected value is the sum of the expected squares, minus N times the expected square of m, all over N. {s1} Two facts from variance equals mean square minus squared mean: each x t squared averages to sigma squared plus mu squared, and m squared averages to sigma squared over N plus mu squared. {s2} Plug them in, and the mu squared terms cancel, leaving N minus one, over N, times sigma squared. Not sigma squared. On average s squared is a little too small. {s3} Multiply by N over N minus one and the bias is gone. For large N the difference hardly matters: an estimator like this is called asymptotically unbiased."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Pause: two points",
  "vo": "Quick one. If every sample has just two points, what does s squared average to? <gap 4> {s1} One half of sigma squared, since N minus one over N is a half. The reason: m always sits exactly between the two points, so they always look closer to it than to the true mean mu. Measuring spread from the sample's own centre underestimates it."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "A belief before the data",
  "vo": "Sometimes you know something before you look at a sample. Maybe an expert tells you theta is roughly seven, and they're ninety percent sure it's between five and nine. That doesn't pin theta down, but it's useful, especially when the sample is small. So treat theta itself as a random variable, and write that belief as a prior density. {s1} A normal centred at seven fits. Ninety percent of a normal lies within one point six four standard deviations, so one point six four sigma zero equals two, and sigma zero is about one point two two."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Prior times likelihood",
  "vo": "Bayes' rule now applies to theta itself. The posterior, the density of theta after seeing the sample, is the likelihood times the prior, divided by the probability of the data. {s1} Here's the prior again, centred at seven, and here's what the data say on their own: a likelihood peaking at ten. {s2} Multiply them, renormalise, and the posterior lands in between, and it's narrower than either, because two sources of information agree on a smaller range than each alone."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Predict with every θ",
  "vo": "With a posterior in hand, the fully Bayesian prediction for a new x doesn't pick a single theta at all. It averages the prediction of every theta, weighted by how probable that theta is now. That's this integral. {s1} The trouble is that the integral is usually hard to evaluate, unless the posterior has a convenient form. So in practice we often squeeze the whole posterior down to one representative value."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Three single answers",
  "vo": "Here's a lopsided posterior, to make the choices visible. {s1} The first option is its peak: the maximum a posteriori, or MAP, estimate. {s2} If you had no reason to prefer any theta, the prior is flat, the posterior has the same shape as the likelihood, and MAP becomes plain maximum likelihood. {s3} The third option is the posterior's mean, called the Bayes' estimator. Why the mean? Because if you must guess a random quantity with one constant c, the expected squared error is its variance plus the distance from its mean, squared. That's smallest when c is the mean. For a normal posterior, peak and mean coincide, and MAP and Bayes agree."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "Prior mean meets sample mean",
  "vo": "For one case the posterior has a tidy form. If the data are normal with known variance sigma squared, and the prior on their mean is normal too, the posterior is normal, and its mean is a weighted average of the sample mean m and the prior mean mu zero. Each weight is one over a variance: N over sigma squared for the data, one over sigma zero squared for the prior. {s1} With few points, or a confident prior, the estimate stays near mu zero. {s2} As N grows, the data's weight takes over and the estimate moves to m. {s3} The posterior's variance is one over the sum of the two weights, so it only ever shrinks as data arrive."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Pause: where does it land?",
  "vo": "Your turn. The prior says mu zero is seven, with variance one. The data have noise variance four, and four points average to ten. Where does the Bayes estimate land? <gap 4> {s1} The data's weight is N over sigma squared: four over four, which is one. The prior's weight is one over one, also one. Equal weights, so the estimate is halfway: eight point five."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "What one number loses",
  "vo": "Both point estimates throw information away. That's harmless when the posterior is a single narrow peak, but look at this one, with two humps. The MAP estimate picks one hump and ignores the other. The mean lands in the valley between them, at a value the posterior thinks is unlikely. {s1} As computing gets cheaper, another option is to draw many samples from the posterior itself, and average over them. These Monte Carlo methods keep the posterior's shape instead of collapsing it."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "From a sample to a distribution",
  "vo": "So, the whole route. Assume a family of distributions, and learning means estimating a few parameters. Maximise the log likelihood, and the estimates are things you know: a fraction, an average, an average squared distance. Judge any estimate by its bias and its variance, which together make its mean square error. And when you have prior knowledge, combine it with the likelihood, and take the posterior's peak or its mean. {s1} Back to the coin. Seven heads in ten says zero point seven. But if you believe most coins are fair, a prior pulls that estimate back toward a half, and the fewer tosses you have, the harder it pulls."
 }
];
