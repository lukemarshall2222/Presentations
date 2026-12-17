// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Hidden Causes, Faithful Maps";
export const SLUG = "hidden-causes-faithful-maps";
export const CHAPTERS = ["Cold open","Feature embedding","Factor analysis","SVD and matrix factorisation","Multidimensional scaling","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A map from a table",
  "vo": "Here's a table of distances between European cities, in kilometres. Lisbon to Madrid, five hundred. London to Paris, three hundred and forty. No latitudes, no longitudes, just how far apart each pair is. {s1} From that table alone, one eigenvector calculation draws this: a map, with every city where it belongs. The method is old and simple, and it's built from the same eigenvector machinery as principal components. So is a way to find hidden causes behind your inputs, and a way to split any table into a few factors."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title card",
  "vo": "Hidden Causes, Faithful Maps. {s1} Four ideas, all leaning on eigenvectors. Feature embedding gets coordinates from similarities between examples. Factor analysis reads the inputs as effects of a few hidden causes. The singular value decomposition, and matrix factorisation, split a data table into two thin ones. And multidimensional scaling turns distances into a map."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Two matrices, one set of eigenvalues",
  "vo": "Take the data as a table X, N rows by d columns, with each column's mean subtracted. Principal components come from X transpose X, a d by d matrix: the covariance, up to a constant. But there's another square matrix in sight: X X transpose, which is N by N. {s1} Suppose w is an eigenvector of X transpose X, with eigenvalue lambda. Multiply both sides on the left by X, and regroup. X X transpose, times X w, equals lambda times X w. {s2} So X w is an eigenvector of the big matrix, with the same eigenvalue. And X w is just the list of every point's projection onto w: its new coordinate. The eigenvectors of X X transpose are the coordinates themselves. That's called feature embedding."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Iris, both ways",
  "vo": "Check it on the Iris flowers: a hundred and fifty rows, four columns, centred. The four by four matrix has eigenvalues 630, 36.2, 11.7, and 3.6. The hundred-and-fifty by hundred-and-fifty matrix has exactly the same four, and then a hundred and forty-six zeros. {s1} One detail. An eigenvector routine returns vectors of length one, but X w is longer: its squared length is w transpose X transpose X w, which is lambda. So the unit eigenvector is X w divided by the square root of lambda. To get the coordinates back, multiply by the square root of lambda. Not by lambda itself: that's an easy slip, and it puts every axis on the wrong scale."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Forty faces",
  "vo": "When does the big matrix win? When there are more inputs than examples. Picture forty photos of faces, each two hundred and fifty-six pixels square: sixty-five thousand inputs per photo. The covariance matrix would be sixty-five thousand by sixty-five thousand, over four billion entries. X X transpose is forty by forty. {s1} And look at what's in it: entry r, s is the dot product of photo r with photo s, a measure of how similar they are. So feature embedding places the examples so that their similarities are kept. The same shape turns up with gene sequences, with documents and their words, and with films and their viewers. {s2} There's a catch. Principal components give you projection vectors, so any new example can be projected. Feature embedding gives coordinates only for the examples you had. A new face means adding a row and redoing the calculation."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Your turn: how many nonzero eigenvalues?",
  "vo": "Your turn. Forty face photos, sixty-five thousand pixels each, and the average photo is subtracted first. At most how many eigenvalues can be bigger than zero? <gap 4> {s1} Thirty-nine. The rank can't exceed forty, the smaller dimension, but centring costs one more: after subtracting the mean, the forty rows add up to zero, so any one of them is minus the sum of the others. On random data of this shape, the rank is forty before centring and thirty-nine after."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Arrows the other way",
  "vo": "Principal components are made from the inputs: each z is a weighted sum of the x's. Factor analysis turns the arrows around. It supposes there are a few hidden factors, which you never observe, and that each input is generated from them: x, minus its mean, is V times z, plus a bit of noise of its own. {s1} The factors are taken to be independent unit normals. Each input's own noise, epsilon i, has mean zero and its own variance, psi i, and is unrelated to everything else. The matrix V, d by k, holds the factor loadings: how strongly each input depends on each factor."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "What the model implies",
  "vo": "What does this model say about the data? Its covariance matrix splits into two parts: V V transpose, from the shared factors, plus a diagonal matrix, Psi, of the specific variances. {s1} Each input's variance is the sum of its squared loadings, the common part, plus psi i, the part that belongs to that input alone. {s2} Two inputs covary only through factors they share. With two factors, the covariance of x one and x two is v one one times v two one, plus v one two times v two two: large only if both load heavily on the same factor. And the covariance between the inputs and the factors is V itself. So the loadings are covariances, and they're correlations when the inputs are standardised. {s3} It's also a saving. A full covariance matrix has d times d plus one, over two, free numbers. The model needs d times k loadings plus d specific variances. With a hundred inputs and five factors, that's six hundred instead of five thousand and fifty."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "One general factor",
  "vo": "A concrete case. Four test scores, standardised, all driven by one general factor, with loadings 0.9, 0.8, 0.7, and 0.6. {s1} The model predicts every correlation: just multiply the two loadings. Tests one and two, 0.72. Tests three and four, 0.42. The strong tests correlate most. {s2} Now simulate two thousand people and try to recover the loadings. The quick estimate takes the top eigenvector of the correlation matrix, scaled by the square root of its eigenvalue. It gives 0.90, 0.86, 0.80, and 0.74: too large for the weaker tests, because it ignores the specific variance and tries to explain all of each test's variance. Take the specific variances off the diagonal, refit, and repeat until it settles, and you get 0.90, 0.81, 0.71, and 0.63. Close to the truth."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Your turn: the specific variance",
  "vo": "Your turn. A standardised test score, so its variance is one, loads 0.9 on a single factor. What is its specific variance, psi? <gap 4> {s1} 0.19. The common part is the loading squared, 0.81, and the rest, one minus 0.81, is the test's own. So eighty-one percent of its variance is shared with the other tests, and nineteen percent belongs to it alone."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Any rotation fits",
  "vo": "One more property, and it's an awkward one. If V fits, so does V times any rotation matrix T, because V T times its transpose is V T T transpose V transpose, and T T transpose is the identity. The loadings aren't unique. {s1} That freedom gets used. Here are four inputs plotted by their loadings on two factors. Turn the axes by thirty-five degrees, and each input lines up with just one factor, which is much easier to name. The factors can be kept at right angles, or allowed to correlate. But which axes are interpretable is a judgement, and it shouldn't be used to force your expectations onto the data. {s2} To place each example in factor space, regress the factors on the inputs: Z is X, times the inverse of the covariance S, times V. And if all you want is fewer dimensions, factor analysis gains nothing over principal components. Its value is the explanation: a few shared causes."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Any table: the SVD",
  "vo": "Both square matrices come together in the singular value decomposition, which works for any rectangular table. X equals V, times A, times W transpose. The columns of V are the eigenvectors of X X transpose. The columns of W are the eigenvectors of X transpose X. And A is diagonal, holding the singular values: the square roots of the eigenvalues the two matrices share. {s1} Read it as a sum of layers: each singular value times a column of V times a row of W transpose, a rank-one table. Order them by size, drop the thin layers, and you can still rebuild X with little error. {s2} For Iris, the singular values are the square roots of 630, 36.2, 11.7, and 3.6: about 25, 6, 3.4, and 1.9."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Customers times products",
  "vo": "Matrix factorisation writes a big table as the product of two thin ones. Say the rows are customers and the columns are products, and each entry is how much that customer bought. People don't shop at random: their purchases follow a few hidden factors, like household size, income or taste. Here there are two, baking and sport. F says how much each customer leans on each factor; G says how much of each product each factor buys. {s1} Any entry is a sum over the factors. Dev bakes a lot, two, and plays a little sport, one. Baking buys one water and so does sport, so Dev buys two plus one, three. {s2} And the singular values of the table confirm it: 8.66, 4.58, and then zeros. Two factors account for everything."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Topics, parts, and gaps",
  "vo": "The same split turns up everywhere. If the rows are documents and the columns are words, each factor is a topic, a group of words that go together, and each document is a mix of topics. That's latent semantic indexing. {s1} If you insist that both thin tables are nonnegative, the factors behave like parts that add up to the whole, with nothing cancelling out. {s2} And it can fill gaps. In a real purchase table most entries are unknown, because nobody has tried everything. Fit F and G to the entries you do know, and their product predicts the rest. Cara has never bought shoes, but the factors say she'd buy about one pair."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Only distances",
  "vo": "Now the map. Multidimensional scaling starts from nothing but distances, d r s, between every pair of N points. You don't know their coordinates, how many dimensions they live in, or how the distances were measured. The goal: place the points in, say, two dimensions, so that the straight-line distances between them match the given ones as closely as possible. {s1} Some freedom can't be removed. Slide the whole picture, rotate it, or flip it over, and not one distance changes. So the solution is centred on the origin, and any rotation or mirror image of it is just as good."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "From distances to dot products",
  "vo": "Here's the trick. Write the squared distance between points r and s using dot products: b r r, plus b s s, minus two b r s, where b r s is the dot product of the two points. {s1} Now put the centre of the points at the origin, and average this equation over r, over s, and over both. Those three averages let you solve for every dot product: b r s is half of: the average squared distance in row r, plus the average in column s, minus the overall average, minus d r s squared. This is called double centring. {s2} The table of dot products, B, is X X transpose: exactly the similarity matrix from feature embedding. So take its eigenvectors, multiply each by the square root of its eigenvalue, and those are the coordinates."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "The map",
  "vo": "Here's that calculation on the twelve cities. The first two eigenvalues are fourteen and seven, in millions of square kilometres; the third is almost nothing. So two dimensions hold it all. This is the raw result. It's a map, but tilted by about fourteen degrees: the eigenvectors don't know which way is north. {s1} Rotate it, and there's Europe. Every one of the sixty-six distances comes back to within eighteen kilometres, and the small error is the curve of the Earth. {s2} If you fed it road distances instead, the map would distort. Where mountains or lakes force long detours, places get pushed apart to make room for the extra kilometres."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Your turn: a mirror image",
  "vo": "Your turn. Here's the same map, flipped left to right: Lisbon in the east, Moscow in the west. As an answer to the problem we set, is it any worse? <gap 4> {s1} No. Flipping changes no distance at all, so it fits the table exactly as well. The distances can't tell east from west. Only something outside the table, like knowing where Lisbon is, picks one of the two."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "MDS is PCA, and beyond",
  "vo": "If your distances are ordinary Euclidean distances between data points, M-D-S gives exactly the principal components. On the Iris data, the two sets of coordinates agree to thirteen decimal places, up to sign. When there are fewer inputs than examples, P-C-A is the cheaper way to get there. And standardising each input before measuring distances is the same as P-C-A on the correlation matrix. {s1} M-D-S can also go beyond straight projections. Sammon mapping fits a nonlinear function, g of x, from the inputs to the map, chosen to make the mismatch between old and new distances small. Each squared mismatch is divided by the original distance, so short distances count for more."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "One trick, four readings",
  "vo": "So, four readings of one idea. Feature embedding gets coordinates from a table of similarities. Factor analysis explains the covariance with a few hidden causes plus each input's own noise. The singular value decomposition, and matrix factorisation, write a table as the product of two thin ones. And multidimensional scaling turns distances into dot products, and dot products into a map. {s1} None of them looks at labels. When the examples come with classes, there's a better question to ask: which directions pull the classes apart? {s2} Hidden causes, faithful maps."
 }
];
