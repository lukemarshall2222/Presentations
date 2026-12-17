// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "What the Middle Learns";
export const SLUG = "what-the-middle-learns";
export const CHAPTERS = ["Cold open","How big, how long","The hidden space","Autoencoders","Word vectors","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two fits, eight points",
  "vo": "Here are eight noisy points from a smooth curve, and two networks that have learned them. {s1} One has two hidden units. Its fit is smooth, and it misses most of the points by a little. {s2} The other has eight hidden units, trained for twenty thousand passes. It goes through nearly every point, and swings wildly in between. {s3} Which is better? Not the one with the lower training error. On three hundred fresh points, the smooth one's error is zero point two three. The wiggly one's is nearly three."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: What the Middle Learns",
  "vo": "What the Middle Learns. {s1} First, how big a network should be, and how long to train it. Then what the hidden layer actually computes, seen in handwritten digits. Then autoencoders, which learn a hidden layer with no labels at all. And finally, word vectors, which learn what words mean from the company they keep."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Counting weights",
  "vo": "Start with size. With d inputs, H hidden units and K outputs, the first layer has H times d plus one weights, counting the biases, and the second has K times H plus one. {s1} Every pass touches each weight once per example, so the time per epoch grows with the number of examples, times H, times d plus K. {s2} The task fixes d and K. The number of hidden units, H, is the knob we get to turn."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Pause: how many weights?",
  "vo": "Your turn. Small images of handwritten digits: sixty four pixels in, ten classes out, and just two hidden units. How many weights, counting biases? <gap 4> {s1} A hundred and sixty. The hidden layer has two times sixty five, which is a hundred and thirty. The output layer has ten times three, which is thirty. Remember this network: we'll see what its two hidden units learn."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Too many units",
  "vo": "More hidden units means more parameters, and the usual trade-off between bias and variance applies. {s1} With two units, the model is simple: training error zero point zero six one, validation error zero point two three. It's a little biased, but stable. {s2} With eight units, the training error drops to zero point zero zero eight, and the validation error jumps to nearly three. That's variance: the fit follows the noise. {s3} So the number of hidden units is chosen like any model complexity: by the error on validation data."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Training too long",
  "vo": "Complexity also grows with training time. Here's the eight-unit network's training error every hundred passes. It just keeps falling, from zero point one six to zero point zero zero eight. {s1} Now the validation error. It falls too, at first, {s2} reaching its lowest, zero point two one, at pass six hundred. {s3} After that it climbs, and by twenty thousand passes it's nearly three. The network kept learning, but after six hundred passes, what it learned was the noise."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Stop early",
  "vo": "Here's the same network at pass six hundred, and at the end. {s1} Why does training longer add complexity? With small weights, a sigmoid works near its linear middle, so the network behaves like a simpler model. As training goes on, the weights grow, and more of them start to matter. The number of effective parameters grows with time. {s2} So stop early: keep the weights from the pass where the validation error was lowest. And choose the number of hidden units the same way. {s3} Finally, since each random start lands in its own minimum, train several, and average them, or keep the best on validation."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Learned basis functions",
  "vo": "Now, what does the hidden layer compute? Write the output as a sum: v h, times phi of x, plus a bias, where phi is a hidden unit with weights w h. {s1} That's a linear model on top of basis functions. Many methods use fixed bases, like powers of x, chosen before seeing any data. {s2} A network learns its bases. Each hidden unit's position and steepness are tuned to the data, by the same backpropagation that sets the output weights."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Making similar inputs similar",
  "vo": "Every learner assumes that similar inputs have similar outputs. In the raw inputs, that can fail. In exclusive or, zero, zero and one, one are as far apart as they can be, yet they have the same answer, while zero, zero and zero, one are neighbours with different answers. {s1} The hidden layer moves them. In hidden space, zero, zero and one, one land on the same spot, and the assumption holds again. {s2} That's the general job of a hidden layer: an embedding, a new space where nearby means similar for the task at hand, so that a simple output layer has an easy time."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Digits in two hidden units",
  "vo": "Let's see it on real data: eight-by-eight images of handwritten digits, sixty four inputs, through just two hidden units, to ten outputs. Here's where held-out images land in the two-dimensional hidden space, each drawn as its digit. {s1} Digits of the same class gather in their own regions, because that's what makes the output layer's job possible. {s2} With only two hidden units, it gets seventy four percent of held-out images right. And random starts matter: over eight of them, the score ranged from fifty seven to seventy four percent. Same data, same network, a different minimum each time."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "A hidden unit is a template",
  "vo": "What does one hidden unit look for? Draw its sixty four incoming weights as an eight-by-eight image: gold for positive, blue for negative. {s1} The unit computes the dot product of this image with the input. It's largest when the input's bright pixels fall on the gold and avoid the blue. So a hidden unit is a template, and its value says how well the input matches it. {s2} Nobody drew these templates. Backpropagation shaped them, because they help separate the classes."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Reusing the hidden layer",
  "vo": "Since the hidden layer is a learned representation, it can be reused. {s1} In transfer learning, train a network on a big task with plenty of labels, keep its hidden layer, and train only a new output layer for a related task that has few labels. {s2} In semisupervised learning, learn the hidden layer from lots of unlabelled data, then use the few labels you have to train the outputs. {s3} Which raises the question: how do you train a hidden layer without labels?"
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "The autoencoder",
  "vo": "One answer: make the input its own target. An autoencoder has as many outputs as inputs, and it's trained to reproduce its input. {s1} The catch is the middle: fewer hidden units than inputs. The first half, the encoder, has to squeeze each input into a short code, and the second half, the decoder, has to rebuild the input from that code. {s2} Training minimises the reconstruction error, and no labels are needed. The code in the middle is the learned representation."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "A linear autoencoder is PCA",
  "vo": "What does it learn? Take the simplest case: linear units, sixty four pixels in, two hidden units, sixty four out, trained by gradient descent on the digit images. {s1} Its reconstruction error comes out at three point three five nine per image. Principal component analysis, keeping two components, gives three point three five nine as well. {s2} And the plane its codes span is the principal plane: the angles between the two planes are a few hundredths of a degree, and under two degrees. A linear autoencoder rediscovers principal component analysis."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Pause: the same axes?",
  "vo": "Your turn. So are its two hidden units the first two principal components? <gap 4> {s1} Not necessarily. The autoencoder only cares about the plane, since any two directions that span it reconstruct equally well. Ours came out at right angles to each other, but turned twenty three point six degrees from the principal components, and in no particular order. The plane is the same. The axes are not."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Beyond linear",
  "vo": "With nonlinear units, and more layers, an autoencoder can follow curved structure that a plane can't. {s1} A denoising autoencoder gets a noisy input and must output the clean one, so it has to learn what's signal. {s2} A sparse autoencoder can have many hidden units, but only a few may be active for any one input. {s3} And a network can learn a map directly: train it so that the distances between its outputs match the distances between the inputs, as in Sammon mapping, and the output is the map."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Words as one-hot vectors",
  "vo": "Now words. The simplest way to feed a word to a network is a one-hot vector: as long as the vocabulary, maybe tens of thousands of entries, all zero except a one in the word's own position. {s1} The trouble is that every two words differ in exactly two places. Cat is exactly as far from dog as from seventeen. The encoding says nothing about meaning. We'd like short vectors where similar words are close."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Predicting from context",
  "vo": "The idea: a word is known by the company it keeps. Take a sentence: protesters in Paris clash with the French police. Focus on one word, Paris, and treat the others as its context. {s1} The continuous bag of words model averages the context words, and predicts the centre word: from protesters, in, clash and the rest, predict Paris. {s2} The skip-gram model goes the other way: from Paris, predict each context word in turn. Each pair of centre word and context word is one training example."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Pause: how many pairs?",
  "vo": "Your turn. Now put police at the centre, and let the window cover the whole sentence. How many skip-gram training pairs does that give? <gap 4> {s1} Seven. Police, paired with each of the other seven words: police and protesters, police and in, police and Paris, and so on, down to police and the."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "The word network",
  "vo": "Here's the network. The input is a one-hot word, d entries. The hidden layer has a few hundred units, and they're linear: no sigmoid. The output is a softmax over all d words. {s1} Since the input is one-hot, the hidden values are just one row of the first-layer weights. That row is the word's vector. {s2} A few tricks make it practical. Very frequent words, like the, are skipped some of the time. Nearer context words are sampled more often than distant ones. And instead of a softmax over the entire vocabulary, negative sampling trains a handful of two-class problems: the true context word against a few random words."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Why vectors come out similar",
  "vo": "Why do similar words get similar vectors? Two words that appear in the same contexts have to predict the same neighbours, so training pushes their vectors to the same place. {s1} Here's a small experiment: four hundred made-up sentences about five cities and their languages, a skip-gram network with eight hidden units, and the word vectors drawn in two dimensions. The cities form one cluster, and the language words another. {s2} A toy this small shows little more than that. Finer structure needs far more text."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "Directions mean relations",
  "vo": "In networks trained on billions of words, this goes further: directions carry relations. Take the vector for French, subtract Paris, and add London, and the nearest word vector is typically English. {s1} The step from a capital to its language is roughly the same arrow every time. Nobody told the network what a capital or a language is. The relation came out of the contexts alone."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "A made-up task",
  "vo": "Notice the trick, shared with the autoencoder. There are no labels, so the method makes some up: reproduce the input, or predict a word's neighbours. {s1} Nobody cares about those predictions. What we keep is the hidden layer: the representation the network had to build in order to make them."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "What the middle learns",
  "vo": "So: more hidden units and longer training both add complexity, and both are chosen on validation data. The hidden layer is a learned set of basis functions: a new space where the task gets easy. And that space can be learned without labels, by reproducing the input, or by predicting a word's neighbours. {s1} What the middle learns is a representation."
 }
];
