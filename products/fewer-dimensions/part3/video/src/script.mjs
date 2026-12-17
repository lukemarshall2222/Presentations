// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Pull Apart, Line Up";
export const SLUG = "pull-apart-line-up";
export const CHAPTERS = ["Cold open","Two classes","Many classes","Two views","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "The direction PCA picks",
  "vo": "Two classes, blue and gold, each a long thin cloud, lying side by side. {s1} Principal components would keep the direction of greatest spread: along the length of the clouds. Project onto it, and the two classes land right on top of each other. A threshold on that number does no better than a coin toss. {s2} But turn the direction across the clouds, and the projections fall into two clean groups. All the variance in the world is useless if it's the wrong variance. When you know the classes, you can ask for a direction that separates them."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Pull Apart, Line Up",
  "vo": "Pull Apart, Line Up. {s1} Two projections that use more than the inputs alone. Linear discriminant analysis uses the class labels, and looks for directions that pull the classes apart. Canonical correlation analysis uses two different views of the same examples, and looks for directions along which the views line up. Both end, once again, in an eigenvector problem."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Far means, tight classes",
  "vo": "So what makes a direction good? Project every example onto w, so each becomes a single number, z equals w transpose x. Two things matter. The two class means, after projection, should be far apart. And each class, after projection, should be tightly bunched: its scatter, the sum of squared distances from its own mean, should be small. {s1} Put them together as a ratio: the squared distance between the projected means, over the sum of the two scatters. That's Fisher's criterion, J of w. Big when the classes are far apart compared with how spread out they are."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Scatter matrices",
  "vo": "Both parts can be written with matrices, using the means before projection. The projected means are w transpose m one and w transpose m two, so their squared difference is w transpose S B w, where S B, the between-class scatter matrix, is the outer product of the difference of the means with itself. {s1} Likewise, one class's projected scatter is w transpose S one w, where S one sums the outer products of each example's offset from its class mean. Add the two classes, and the denominator is w transpose S W w, with S W, the within-class scatter, equal to S one plus S two. {s2} So Fisher's criterion is a ratio of two quadratic forms in w."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "The answer",
  "vo": "Take the derivative of J with respect to w, set it to zero, and a scalar factor drops out. What's left says w points along S W inverse times the difference of the means. Only the direction matters, so that's the answer. {s1} On the two thin clouds from the start, the criterion is almost exactly zero along the direction P-C-A chose, and about a quarter along this one. Classification goes from forty-nine percent to a hundred. {s2} If both classes are normal with the same covariance matrix, this direction is exactly the optimal linear discriminant. But you don't need that assumption to use it. It's simply a good direction to project onto, and afterwards you can use any classifier you like."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "More than two classes",
  "vo": "With more than two classes, we project to k dimensions with a matrix W. The within-class scatter is the same idea as before: add up each class's scatter around its own mean. {s1} The between-class scatter now measures how the class means spread around the overall mean: for each class, the outer product of its mean's offset, weighted by the number of examples in that class. {s2} After projection, both scatters become k by k matrices. To measure the spread of a matrix, use its determinant, the product of its eigenvalues, which are the variances along its eigenvectors. So maximise the determinant of the projected between-class scatter, over that of the projected within-class scatter. The solution: the eigenvectors of S W inverse S B with the largest eigenvalues."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Your turn: how many dimensions?",
  "vo": "Your turn. The between-class scatter is a sum of K outer products, one per class. But the class means' offsets from the overall mean, weighted by class size, add up to zero, so they aren't independent. With ten digit classes and sixty-four pixels, at most how many dimensions can L-D-A give you? <gap 4> {s1} Nine. K minus one. Any nine of the ten offsets determine the tenth, so the between-class scatter has rank at most nine, and only nine eigenvalues can be nonzero. On the digits, that's exactly what happens: nine positive eigenvalues, then zeros."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Digits, pulled apart",
  "vo": "Here are the handwritten digits in two dimensions. On the left, the first two principal components, which ignore the labels. {s1} On the right, the first two L-D-A dimensions. The classes form tighter, more separate groups. A nearest-mean classifier working in just these two dimensions gets sixty-two percent right with P-C-A, and seventy with L-D-A, and there are seven more L-D-A dimensions to use. {s2} One practical snag. L-D-A needs the inverse of the within-class scatter, and here it doesn't exist: three pixels on the edge of the grid are blank in every image, so the matrix is singular. The fix is to run P-C-A first, dropping the directions with no variance, then L-D-A. Just don't let P-C-A cut so far that L-D-A has nothing left to work with."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Two views of one thing",
  "vo": "Now a different situation. Sometimes each example comes with two kinds of measurement. When someone speaks, you can record the sound, and also film their lips. A picture on the web comes with a caption. Call the first view x, with d numbers, and the second y, with e numbers. Neither is a label: both are inputs, so this is still unsupervised. {s1} The covariances come in four blocks: S x x within the first view, S y y within the second, and the cross-covariance S x y between them, with S y x its transpose. The question canonical correlation analysis asks is: which combination of x moves most in step with which combination of y?"
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "The criterion, and the answer",
  "vo": "Project x onto a direction w and y onto a direction v, and make the two projections as correlated as possible. Correlation is the covariance, w transpose S x y v, divided by the two standard deviations. Since stretching w or v doesn't change a correlation, you can fix both projected variances at one and just maximise the covariance. {s1} The same Lagrange step as in principal components gives two eigenvector problems: w is an eigenvector of S x x inverse S x y S y y inverse S y x, and v of the mirror-image product. The two matrices have the same nonzero eigenvalues. {s2} And here's a point that's easy to get wrong. The eigenvalue is not the correlation; it's the correlation squared. The canonical correlation is its square root."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Hidden in the mixtures",
  "vo": "Here's an example with two numbers in each view. Look at the four correlations between an x variable and a y variable: none is stronger than 0.47. You might conclude the two views barely relate. {s1} But C-C-A finds a combination of the x's, and a combination of the y's, whose top eigenvalue is 0.52. The second is essentially zero. {s2} Plot the first combination of x against the first combination of y, and there's a clear diagonal band. The relationship was there all along, just spread across the variables."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Your turn: eigenvalue to correlation",
  "vo": "Your turn. The top eigenvalue is 0.52. What's the correlation between the two canonical variates in that scatter? <gap 4> {s1} About 0.72: the square root of 0.52. Measured directly on the data, the correlation is 0.721. If you'd read the eigenvalue as the correlation, you'd have said 0.52, and underestimated how strongly the two views move together."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Canonical variates",
  "vo": "Keep the top k pairs of directions, and each example becomes a set of pairs of numbers, a sub i and b sub i, called canonical variates. There can be at most as many pairs as the smaller of d and e. They're tidy: different a's are uncorrelated with each other, and each a is correlated only with its own partner b. Here the first pair correlates at 0.72 and the second at just 0.01. {s1} So how many to keep? The same way as with principal components: look at how much of the total each eigenvalue carries, and keep enough to hold on to the correlation. Here, one pair. The pairs then become the new, smaller representation, ready for whatever comes next."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "When to use it",
  "vo": "C-C-A only makes sense when the two views really depend on each other. Pictures and captions do: the word sky comes with a lot of blue. But a person's signature and the pattern of their iris have no reason to be related. For those, reduce each view separately. {s1} And a neat connection. If the second view is the class label, written as a one-of-K code, C-C-A finds exactly the same directions as linear discriminant analysis. On the Iris flowers, the two methods give the same plane."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Spread, separation, correlation",
  "vo": "Three projections, three questions. With no labels, principal components keep the spread. With labels, linear discriminant analysis pulls the classes apart, in at most K minus one dimensions. With two views, canonical correlation analysis lines them up, and its eigenvalues are squared correlations. Each one is an eigenvector problem; what changes is the matrix you ask about. {s1} All of them project along straight lines. If the data lies on a curved surface, rolled up or folded, a straight projection squashes it. That calls for something else. {s2} Pull apart, line up."
 }
];
