// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Follow the Fold";
export const SLUG = "follow-the-fold";
export const CHAPTERS = ["Cold open","Isomap","Locally linear embedding","Laplacian eigenmaps","t-SNE","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A rolled-up curve",
  "vo": "Here's a curve rolled up into a spiral, with points coloured by how far along the curve they lie: blue at the inner end, gold at the outer end. The data is really one-dimensional. One number, the position along the curve, says everything. {s1} But look at these two points on neighbouring turns. In a straight line they're less than three units apart. Along the curve, they're more than fourteen. {s2} Ask principal components for the best single number, and it projects straight through the roll. The colours come out scrambled: points from different turns land on top of each other. The straight-line view of the data lies about who's near whom."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Follow the Fold",
  "vo": "Follow the Fold. {s1} The way out is to stop trusting long straight-line distances, and trust only the short ones, between near neighbours. Four methods do that in different ways. Eye-so-map measures distances along a graph of neighbours. Locally linear embedding rebuilds each point from its neighbours. Laplacian eigenmaps keep neighbours close. And t-snee matches the probabilities of being neighbours."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Distance along the surface",
  "vo": "Real data folds like this too. Take a photo of a face, a hundred pixels square: it's one point in ten thousand dimensions. Now film someone slowly turning their head. The photos trace out a curve through that space, and it isn't a straight line. {s1} Do the same for many people, and the curves together sweep out a curved surface, which mathematicians call a manifold. Nearly all the variation in the data lies along it. {s2} So the right distance between two photos is measured along the surface, the geodesic distance, not straight through the space. Adding up pixel differences gives the straight-line distance, and that's the wrong one."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Isomap",
  "vo": "Eye-so-map turns that idea into an algorithm. First, connect every pair of points closer than some small distance epsilon, or connect each point to its n nearest neighbours, and give each edge its straight-line length. Over short hops, straight lines are fine. {s1} Second, for every pair of points, find the shortest path through this graph. Its length estimates the distance along the curve. {s2} Third, hand that table of distances to multidimensional scaling. On the spiral, the result is one number per point, and the colours come out in perfect order. The roll has been unrolled."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Your turn: a radius too large",
  "vo": "Your turn. The turns of this spiral are about two units apart. Suppose epsilon is 2.2, a bit more than that gap. What goes wrong? <gap 4> {s1} Shortcuts. Points on neighbouring turns now count as neighbours, so the graph gets edges straight across the gaps, almost five hundred of them. The shortest paths take those shortcuts, the distances are straight-line distances again, and the unrolled order is lost: no better than principal components."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Isomap's limits",
  "vo": "Epsilon has to be just right. Too small, and the graph falls apart. At 0.3, the spiral splits into pieces, and points in different pieces have no path between them, so no distance at all. {s1} It's also expensive. Shortest paths between all N squared pairs, then an eigenvector problem on an N by N matrix: fine for a few thousand points, slow for millions. A common shortcut is to use only a subset of landmark points. {s2} And like feature embedding, Eye-so-map gives coordinates only for the points it was given. For a new point, you either redo the calculation, or train a regression model on the results to map new inputs."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Rebuild each point from its neighbours",
  "vo": "Locally linear embedding starts from a different observation. Zoom in far enough on a curved surface, and a small patch of it is nearly flat. So each point can be written as a weighted average of its nearest neighbours. Find the weights that rebuild every point as well as possible, with each point's weights adding up to one, and only neighbours allowed. {s1} Those weights describe the shape of the neighbourhood, and they don't change if the patch is rotated, shrunk or moved. That's exactly what we'll keep."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Same weights, fewer dimensions",
  "vo": "Now keep the weights fixed, and look for new, low-dimensional points that the same weights rebuild just as well. That's a quadratic in the new coordinates, z transpose M z, where M is I minus W, transposed, times I minus W. The answer is the eigenvectors of M with the smallest eigenvalues. The very smallest is zero, and its eigenvector is constant, so skip it and take the next ones. {s1} On the spiral, with eight neighbours each, the result is in perfect order again. {s2} The number of neighbours matters. Too few, and the graph falls apart, as before. Too many, and a neighbourhood is no longer flat, so the weights stop describing it. For a new point, find its neighbours, compute its weights, and apply them to their coordinates."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Keep neighbours close",
  "vo": "Laplacian eigenmaps are the most direct version. Give each pair of neighbours a similarity: a Gaussian of their distance, one when they coincide and falling towards zero as they move apart. Pairs that aren't neighbours get zero. {s1} Then place the points to make this small: the sum, over all pairs, of their similarity times their squared distance in the new space. Similar points placed far apart cost a lot. Dissimilar ones cost nothing, wherever they go. {s2} That sum is z transpose L z, where L, the graph Laplacian, is D minus B, and D is the diagonal matrix of each point's total similarity. So once again: the eigenvectors with the smallest eigenvalues."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Your turn: the zero eigenvalue",
  "vo": "Your turn. The smallest eigenvalue of the spiral's Laplacian is exactly zero. Why do we throw its eigenvector away? <gap 4> {s1} Because it's the constant vector. Put every point in the same place, and every pair is at distance zero, so the cost is zero. It's a perfect score, and it tells you nothing. The useful information starts with the next eigenvector."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Unrolled, and split",
  "vo": "On the spiral, the second eigenvector of the Laplacian puts the points in order once more. {s1} On the Iris flowers, compare two maps. Principal components, which here is the same as classical multidimensional scaling, spread the flowers out as they are. The Laplacian eigenmap pays attention only to neighbourhoods, and pulls setosa far away from the other two species. Its second eigenvalue is almost zero too, which says the neighbour graph very nearly falls into two pieces. {s2} That's the idea behind spectral clustering: compute these eigenvectors first, and then look for clusters in the space they define."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "From distances to probabilities",
  "vo": "t-snee goes further. It turns distances into probabilities. For each point r, put a Gaussian bump around it, and normalise: p of s given r is the chance that r would pick s as its neighbour. Close points get high probability, far ones almost none. {s1} The width of the bump, sigma r, is chosen separately for each point, narrow in dense regions and wide in sparse ones, so that every point has about the same effective number of neighbours. That number is set by a parameter called the perplexity. {s2} Then make it symmetric: average p of s given r with p of r given s, and divide by two N, so all the probabilities add up to one."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "A heavy tail in the map",
  "vo": "In the low-dimensional map, t-snee measures similarity with a different kernel: one over one plus the squared distance. It's the Student-t distribution, and its tail is much heavier than a Gaussian's: it falls off slowly, so distant points still get some similarity. {s1} Why change kernels? Because of crowding. Around a point in many dimensions there's room for lots of neighbours, all at about the same moderate distance. Squeeze them into two dimensions and there isn't enough room for all of them. The heavy tail lets those moderately distant points sit further apart in the map without much penalty, which leaves room for the near neighbours to form clear groups."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Matching the two",
  "vo": "Now move the points in the map until the q's match the p's. The mismatch is measured by the Kullback–Leibler divergence: the sum of p r s times the log of p r s over q r s. It's lopsided on purpose. Neighbours placed far apart, with p large and q small, cost a lot. Strangers placed close together cost little. So t-snee works hardest to keep neighbours together. It's called a divergence, not a distance, because swapping P and Q changes the answer. {s1} The points start at small random positions and are moved by gradient descent. The objective isn't convex, so where you end up depends on where you started."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Your turn: run it twice",
  "vo": "Your turn. Run t-snee twice on the same flowers, with the same settings. Do you get the same picture? <gap 4> {s1} Not necessarily. The start is random and the objective isn't convex. Here are two runs. Both separate setosa, and both reach the same final divergence, 0.152. But the groups sit in different places, and the details inside them differ. Neither is more correct than the other."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Reading the map",
  "vo": "So read a t-snee map for what it keeps: who is near whom. Points that sit together really are neighbours in the original space. Be careful with the rest. The sizes of the groups and the gaps between them aren't faithful, because each point's bump was scaled to its own neighbourhood, and the heavy tail stretches what's far. And like the others, it gives coordinates only for the points it was given. {s1} The perplexity changes how big a neighbourhood is, so it's worth trying a few values before believing a picture."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "The common thread",
  "vo": "Line them up and there's a common thread. Every method keeps some statistic of the data. Principal components and multidimensional scaling keep variance and distances over all pairs, near and far, which is why a roll defeats them. Eye-so-map keeps distances, but measured along the neighbour graph. Locally linear embedding keeps each point's reconstruction from its neighbours. Laplacian eigenmaps keep similar points close. And t-snee keeps the probabilities of being neighbours. The nonlinear ones trust only local information. {s1} And all four of them return coordinates, not a function: for new data, rerun, or fit a regression model to the coordinates they produced."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Follow the fold",
  "vo": "When data lies on a curved surface, straight lines mislead. Trust the neighbours, stitch the small pieces together, and the shape unrolls. {s1} That rounds out the ways to fewer dimensions: select the inputs that matter, project onto the directions that matter, or embed the data so that its neighbourhoods survive. {s2} Follow the fold."
 }
];
