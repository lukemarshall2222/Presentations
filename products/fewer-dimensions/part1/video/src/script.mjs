// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Keep the Spread";
export const SLUG = "keep-the-spread";
export const CHAPTERS = ["Cold open","Why fewer inputs","Choosing a subset","Directions of spread","How many to keep","Cautions and reconstruction","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Sixty-four numbers, or four",
  "vo": "Here's a handwritten three, scanned as an eight by eight grid. To a learning algorithm, it's sixty-four numbers. And here's a flower, measured four ways: the length and width of its sepals and its petals. Four numbers. {s1} Every one of those inputs has a price. More inputs means more memory and more time, more examples before the model can be trusted, more room for the model to fit noise, and sometimes a real cost just to measure them. So it's worth asking: do we need them all?"
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Keep the Spread",
  "vo": "Keep the Spread. {s1} There are two ways to cut down. You can select: keep a few of the inputs you already have and throw the rest away. Or you can extract: build a small number of new inputs, each a combination of all the old ones. We'll do one method of each: choosing a subset greedily, and principal components."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Five reasons to cut",
  "vo": "Why bother, if a good learner could just ignore what it doesn't need? Five reasons. {s1} Most algorithms cost more with every input, in training and again every time you use the model. {s2} An input you've dropped is one you never have to measure. {s3} Simpler models are steadier: on a small sample they vary less with its particular noise and outliers. {s4} If a few features explain the data, they may stand for hidden causes, and that's knowledge. {s5} And if two dimensions are enough, you can simply plot the data and look."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Select or extract",
  "vo": "Picture the data as a table: one row per example, one column per input. {s1} Selection keeps some columns and deletes the others. The survivors are still the original measurements, so you know exactly what they mean. {s2} Extraction builds new columns, each a weighted mix of all the old ones. You keep k new columns instead of d old ones. They can capture more, but each one is a blend, not a measurement."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Forward selection",
  "vo": "The simplest way to choose a subset is forward selection. Start with no inputs at all. Try each unused input in turn: add it, train the model, and measure the error. Keep the one that helps most. Then do it again with the inputs that are left, and stop when adding anything no longer lowers the error, or lowers it too little to be worth it. {s1} The error has to be measured on a validation set, data the model didn't train on. Training error almost always drops as you add inputs. Validation error tells you whether the model actually got better. {s2} Backward selection runs the other way: start with everything and remove one input at a time."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Iris, one input at a time",
  "vo": "Let's run it on the Iris data: a hundred and fifty flowers from three species, four measurements each. Twenty flowers of each species train the model, and the other thirty test it. The model is the simplest one there is: compute each species' average, and assign a flower to the nearest average. {s1} Using one input at a time, the validation accuracies are 0.76, 0.58, 0.92, and 0.94. You can see why: the sepal widths overlap badly, while the petal measurements pull the species apart. {s2} So petal width goes in first."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "A second input, then stop",
  "vo": "Second round. Keep petal width and try adding each of the others. With sepal length, 0.87. With sepal width, 0.92. With petal length, 0.96. Petal length goes in, and in this plot of the two petal measurements, the species sit in three tidy groups. {s1} Third round: adding either sepal measurement gives 0.94, which is worse. So we stop, with two inputs. {s2} And here's the twist: using all four inputs also gives 0.94. Throwing away half the measurements made the classifier better."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Cheap, greedy, and fickle",
  "vo": "Three things to know about this procedure. First, it's cheap-ish. Going from d inputs to k takes d trainings, then d minus one, and so on: about d squared in all, instead of trying all two to the d subsets. {s1} Second, it's greedy. It looks one input at a time, so two inputs that are useless alone but powerful together may never get picked. You can add several at a time, or allow it to remove inputs it added earlier, but each fix costs more training. {s2} And third, the answer depends on the classifier you used, and on a small dataset, even on how you split it. With two other random splits of the same flowers, petal length goes in first instead. Average over several splits before you trust a choice."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Pause: a pair that only works together",
  "vo": "Here's a dataset with two inputs. The class is gold when both inputs have the same sign, and blue when they differ. Look at either input on its own, along the bottom or the side, and the colours are completely mixed. Together, they decide the class perfectly. Will forward selection find this pair? <gap 4> {s1} No. In the first round each input, alone, does no better than guessing, so adding it doesn't lower the error, and the procedure stops before it ever tries the pair."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "When no single input will do",
  "vo": "Selection has a deeper limit. In a picture of a face, no single pixel tells you whose face it is. It's the pattern across many pixels together that carries the identity. Keeping a few pixels and discarding the rest would throw that pattern away. {s1} What we want instead are new features, each a weighted mix of many inputs. That's extraction, and the best-known way to do it is principal component analysis."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Project onto a direction",
  "vo": "Here's the idea in two dimensions. A cloud of points, each with two inputs. {s1} Pick a direction, a unit-length vector w, and drop every point onto the line it defines. Each point becomes a single number, z, its position along the line: w transpose x. That's a reduction from two numbers to one. {s2} Some directions keep the points well spread out. Along this one their variance is 2.16. Along the perpendicular direction, it's only 0.23: the points pile up and differences between them vanish. Principal component analysis picks the direction with the most spread."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Turning the direction",
  "vo": "Turn the direction all the way round and track the variance of the projected points. It rises and falls smoothly. {s1} The peak, here at about thirty-one degrees, is the first principal component. {s2} And the low point is exactly ninety degrees away. That's no accident, as we're about to see: both directions come out of the same matrix."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "The answer is an eigenvector",
  "vo": "Now the algebra. If the inputs have covariance matrix sigma, the variance of z is w transpose sigma w. {s1} We want that as large as possible, but w has to stay unit length, or we could make the variance as big as we like just by stretching w. So add the constraint with a Lagrange multiplier, alpha. {s2} Take the derivative with respect to w and set it to zero, and you get sigma w equals alpha w. That says w must be an eigenvector of the covariance matrix. {s3} Which one? Multiply through by w transpose: the variance equals alpha, the eigenvalue. So to get the most variance, take the eigenvector with the largest eigenvalue. That's the first principal component."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "The second component",
  "vo": "For a second dimension, we want the next most spread-out direction, still unit length, and at right angles to the first, so the two new numbers don't repeat each other. {s1} Do the same Lagrange trick with one more multiplier for the right angle. That extra multiplier turns out to be zero, and you land on the same equation: sigma w equals alpha w. So the second component is the eigenvector with the second largest eigenvalue. {s2} And so on down the list. Because the covariance matrix is symmetric, its eigenvectors are at right angles, and the projected values are uncorrelated. If the matrix is singular, some eigenvalues are zero, and those directions carry no spread at all."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Centre, then rotate",
  "vo": "Put together, P-C-A is two moves. {s1} First, subtract the sample mean, so the cloud is centred on the origin. {s2} Then rotate the axes to line up with the eigenvectors of the covariance matrix. In matrix form, z equals W transpose times x minus m, where the columns of W are the leading eigenvectors. In the new axes, the variances are exactly the eigenvalues, 2.16 and 0.23, and the new coordinates are uncorrelated. {s3} Now if the second variance is small enough to ignore, keep only z one. Two dimensions became one, and you lost only the little spread along z two."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Proportion of variance",
  "vo": "How many components should you keep? Each eigenvalue is the variance along its direction, so the share of the total variance kept by the first k components is the sum of their eigenvalues over the sum of all of them. {s1} For the four Iris measurements, each scaled to unit variance, the eigenvalues are 2.92, 0.91, 0.15, and 0.02. The first component alone explains 73 percent; the first two, 96 percent. {s2} That works because the inputs are strongly correlated, so a few directions carry almost everything. If the inputs were uncorrelated, every eigenvalue would be about the same size, and P-C-A would buy you nothing."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Pause: how many for 90 percent?",
  "vo": "Your turn. With eigenvalues 2.92, 0.91, 0.15, and 0.02, out of a total of four, how many components do you need to keep at least ninety percent of the variance? <gap 4> {s1} Two. The first gives 73 percent, which isn't enough. Adding the second takes it to 96 percent."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Sixty-four pixels",
  "vo": "Here's a bigger example: about eighteen hundred handwritten digits, each sixty-four pixels. The bars show how much of the variance each eigenvector explains, in order. They fall fast, because neighbouring pixels are strongly correlated. {s1} The gold curve adds them up. It passes ninety percent at twenty-one components, so sixty-four numbers can shrink to twenty-one with only a tenth of the variance lost. {s2} A plot like this is called a scree graph. Another way to pick k is to look for the elbow, where adding another component stops buying much."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Pause: the average-eigenvalue rule",
  "vo": "Another rule of thumb: keep only components whose eigenvalue is above the average eigenvalue. The eigenvalues add up to the total variance of the inputs, so this keeps directions with more spread than an average input. For the four standardised Iris measurements, how many components does it keep? <gap 4> {s1} Just one. Each standardised input has variance one, so the total is four and the average eigenvalue is exactly one. Only the first eigenvalue, 2.92, is above it. A stricter answer than the ninety percent rule gave."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Digits in two dimensions",
  "vo": "Two components only keep about twenty-nine percent of the digits' variance, but that's already enough to see structure. Here are a hundred and sixty digits, each placed by its first two principal components and drawn as its own label. {s1} Zeros gather in one region, fours in another, while threes and nines overlap. No pair of the original pixels would give a picture this informative. And remember, P-C-A never looked at the labels. It only looked for spread."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Units and outliers",
  "vo": "Two cautions. P-C-A chases variance, so it cares about units. On the raw Iris measurements, petal length has by far the biggest variance, and the first component, carrying ninety-two percent, is mostly just petal length. {s1} When inputs are on different scales, standardise them first, to mean zero and variance one, or equivalently use the correlation matrix instead of the covariance matrix. Then the correlations decide the directions, not the units. {s2} Second, a few points far from the rest have a big effect on variance, so they can drag the principal directions toward themselves. It's worth finding and removing such outliers first, for instance by their distance from the centre."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Going back: reconstruction",
  "vo": "Because W has orthonormal columns, you can also go back. Multiply the new coordinates by W and add the mean, and you get a reconstruction of the original input. Here's one handwritten three, rebuilt from one, two, five, ten, and twenty-one components, and from all sixty-four. With one or two it's a blur, by ten it's clearly a three, and twenty-one is close to the original. {s1} Among all projections onto k orthonormal directions, P-C-A's gives the smallest total squared reconstruction error. And the size of that error is set by the eigenvalues you dropped: throw away little variance, and you lose little of the data."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Keep the spread",
  "vo": "So, two ways to keep fewer inputs. Select a subset, greedily, judged on validation data: you keep real measurements, but you can miss inputs that only work together. Or extract new ones with P-C-A: centre the data, rotate onto the eigenvectors of the covariance matrix, and keep the directions with the largest eigenvalues, the ones with the most spread. {s1} The same eigenvector machinery reaches further than this: it can build a map when all you have is a table of distances, and it can look for hidden causes behind the inputs. {s2} But the core idea stays the same. Keep the spread."
 }
];
