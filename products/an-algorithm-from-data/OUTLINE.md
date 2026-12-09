# An Algorithm From Data
### What machine learning is, what it is used for, where it came from, and what it asks of the people who build it
*An explainer for Chapter 1, "Introduction", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 29–55 (`material/intro-ML.pdf`). The text layer is clean. Figures 1.1 and 1.2 were read from the page images.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the later machine-learning videos in this folder. It needs no mathematics beyond reading a graph; the two formulas it shows (`P(Y|X)`, `y = wx + w₀`) are read aloud in words.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 1.2", "Figure 1.1" or "Exercise 7". Section tags like *[§1.2.2]* are production notes only.
- **Forward references are dropped.** The source points ahead many times ("in later chapters", "chapter 17", "we will discuss … later on", "the methods we discuss in the coming chapters"). The video says none of it and never promises a sequel. Where a topic is only named here (decision costs, hidden Markov models, kernels), the video names it and moves on.
- **It is honest about dates.** The source was written in 2019–2020. Its "these days", "in the last decade or so" and "current translation systems" are said as history ("by the late 2010s"), never as claims about today. Appendix A.2 lists them.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S4.3, S5.3 and S9.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: what the parameters do, where the boundary falls, why the pixels disagree. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below; each comes back on purpose.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it.
  - The heavier tools appear once each:
    - `posterize` stop-motion (S0-1);
    - parallax (S0-2);
    - rack focus (S1-4);
    - typewriter on word timestamps (S1-3);
    - count-up (S2-1);
    - `<CameraMotionBlur>` whip pan (S2-3);
    - `Pie` (S3-2);
    - `<Freeze>` (S4-3);
    - `magnify` (S5-1);
    - CSS 3D (S5-2);
    - `glow` (S6-2);
    - `interpolatePath` morph (S7-2; the terrain in S2-3 is a fill swap, not a path morph);
    - path-following with `getTangentAtLength` (S7-3);
    - `<Trail>` (S9-2);
    - the camera pan across a wide timeline (S10-3);
    - `region-blur` (S11-2);
    - `chromaticAberration` (S11-3);
    - the iris close (S12-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`) and the kit's `Flow`, `Tbl` and `Gantt`, each used once.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*, *stylized*). Appendix A.15 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~23 min of beats (13 sections, 37 beats), about 22 min once narrated at the pace of the recent videos. The cuts in Appendix D save about 2.5 minutes. |
| **Assumed audience** | Someone curious about machine learning who has used a computer program, heard the word "algorithm", and maybe read a headline about AI. No statistics, programming or calculus is needed. |
| **Thesis** | Some tasks we do effortlessly (recognizing a face, reading a handwritten letter) but cannot explain, so nobody can write their algorithm. What we do have is data. Machine learning starts from a **general model with many parameters** and **adjusts the parameters to fit the data**; the trained model becomes the algorithm for that task. It works because data is not random: it has **patterns**, and a good approximation of them predicts the near future. The same idea takes several shapes: **association rules** (what goes with what), **classification** (which class), **regression** (which number), **unsupervised learning** (what structure is there, with no right answers given) and **reinforcement learning** (which sequence of actions wins). Its roots are in statistics, engineering and artificial intelligence. Building it well also means fast hardware, respect for the people the data comes from, and models whose predictions can be trusted. |
| **One-line answer** | When we cannot write the algorithm but have examples, we let the data set the parameters of a general model, and that trained model becomes the algorithm. |

**Terminology (say each once, when it first appears):**
- **Algorithm:** a sequence of instructions that turns an input into an output.
- **Model / parameters:** a general template that can do many tasks / the numbers that decide which task it does. **Training:** adjusting the parameters so the model fits the **training data**.
- **Machine learning:** programming computers to optimize a performance criterion using example data or past experience. A model can be **predictive** (it makes predictions), **descriptive** (it gives knowledge about the data), or both.
- **Data mining:** machine learning applied to large databases.
- **Pattern recognition:** recognizing a pattern (a face, a character, a word) from examples of it.
- **Association rule:** a rule like "people who buy X also buy Y", learned as a conditional probability `P(Y|X)`, read "the probability of Y given X". **Basket analysis:** finding such rules in shopping data.
- **Classification:** assigning an input to one of a fixed set of **classes**. **Discriminant:** a function that separates the examples of different classes.
- **Regression:** predicting a number. **Supervised learning:** classification and regression, where the training data gives the right output for each input.
- **Unsupervised learning:** only inputs, no right answers; the aim is to find regularities. **Density estimation:** the statistical name for that. **Clustering:** finding groups of similar inputs.
- **Reinforcement learning:** learning a **policy**, a sequence of actions that reaches a goal, when no single action is right or wrong on its own.
- **Outlier (novelty) detection:** finding the instances that do not follow the general rule.
- **Induction:** extracting general rules from particular cases. In statistics, **inference** (going from observations to descriptions) and **estimation** (learning).
- **Generalization:** doing well on inputs not seen during training, measured on a **test set**.
- **Adversarial example:** a slightly changed input that makes a trained model change its answer a lot.

### Notation on screen
- **Two formulas only:** `P(Y|X)` (said "P of Y given X") and `y = wx + w₀` (said "y equals w times x, plus w zero"), with `y = g(x|θ)` once as the general form (said "y is g of x, given theta"). The quadratic `y = w₂x² + w₁x + w₀` appears once, unread.
- **Thresholds** are `θ₁` and `θ₂`, as in the source, always shown on their axes ("theta one" on income, "theta two" on savings).
- **Numbers that the source invents** (`P(chips|beer) = 0.7`, `P(Y = 1|x) = 0.8`) are shown as the source gives them, with *for example* beside them.
- **Never more than ~4 lines of text** on screen besides a diagram. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas, code and numbers.
- **Colours for the whole video:**
  - **Grey-white:** raw data and unlabelled inputs (dots, baskets, pixels, documents).
  - **Amber:** parameters: the dials, θ₁ and θ₂, w and w₀.
  - **Teal:** what was learned: models, rules, boundaries, fitted lines.
  - **Green / rose:** low-risk and correct / high-risk, wrong and failure. Green + and rose − on every scatter.
  - **Violet:** probabilities (`P(…)`, the pie, the risk field).
  - **Blue:** people and things written by hand: the code panel, the designer, the expert.
- **Scatters and plots** keep the source's conventions: income across and savings up; mileage across and price up; + and − marks for the two classes.
- **Never more than ~4 lines of text** on screen besides a diagram. Lists build one item at a time.

### Recurring elements
1. **The face and the letter card.** A portrait in four versions and six handwritten A's, with a blue code panel reading `is_this_an_A(image) { // ??? }` between them. It opens the video unsolved (S0-1) and closes it solved (S12-1).
2. **The dial board.** A teal box of amber dials, labelled *general model*. It is set in S1-2 (twelve dials, two tasks, training), shrinks to the two dials *w* and *w₀* in S7-2, and fills the code panel's gap in S12-1.
3. **The map of kinds.** Five slate tiles along the bottom edge: *what goes with what*, *which class*, *which number*, *no right answers*, *learning from the outcome*. Each lights teal as its kind is introduced (S3-1, S4-1, S7-1, S8-1, S9-1), and pause beat 3 (S9-3) docks a task onto three of them.
4. **The countdown ring.** A violet ring that empties over 4 s, top-right, on the three pause beats only.

### Running examples (all from the source)
- **The face and the letter A.** Two things everyone can recognize and nobody can describe precisely. They open the video (S0) as the problem and close it (S12) as the answer.
- **The supermarket.** It carries "data is not random" (S2: beer and chips, ice cream in summer), association rules (S3: `P(chips|beer) = 0.7`) and, later, customer segmentation (S8).
- **The bank and the loan.** Income and savings for past customers, marked low-risk or high-risk; the rule `IF income > θ₁ AND savings > θ₂ THEN low-risk ELSE high-risk`; then the probability `P(Y = 1|x) = 0.8`. This is the classification example (S4) and returns for knowledge extraction (S6) and for training-data bias (S11).
- **The used car.** Price against mileage, fitted by a straight line `y = wx + w₀`. This is the regression example (S7).

### Pause beats (4 s countdown ring each)
1. **S4.3, Reading the rule.** The bank learned `IF income > θ₁ AND savings > θ₂ THEN low-risk ELSE high-risk`. An applicant earns far more than θ₁ but has savings just below θ₂. What does the rule say? *(High-risk. Both conditions must hold, so the low-risk region is a corner of the plane, and a large income cannot make up for low savings. A different model shape could trade one for the other; this one cannot.)*
2. **S5.3, One pixel to the right.** A face photo of 100 × 100 pixels is 10,000 numbers. Shift the same photo one pixel to the right. Are the two lists of 10,000 numbers close to each other? *(Not necessarily; they can be very different, although the face is the same. Recognizers first normalize the image, finding the eyes and centring and resizing, or use features such as the ratio of the eye distance to the face size, which do not change when the image moves.)*
3. **S9.3, Which kind of learning?** Three tasks: (a) predict tomorrow's sales total for a shop; (b) sort a pile of news stories into groups, with no topics given; (c) learn to win at chess from whole games won and lost. Which kind of learning is each? *(a: regression, supervised, the answer is a number; b: unsupervised, clustering; c: reinforcement learning, because a single move is good only as part of a winning sequence.)*

---

## S0. Cold open (~0.9 min) *[§1.1 paragraphs 2 and 7; §1.2.2 "optical character recognition"]*

**S0.1: Easy for us, impossible to write down**
- You recognize a friend from a photograph, in any light, with a new haircut. You read a handwritten A, in anyone's handwriting.
- Ask how you do it and there is no answer: we do it without being aware of how. Because we cannot explain it, we cannot write it as a program.
- There is no formal description of "A" that covers every A and nothing else. Yet all those A's have something in common.

*Animation, slide S0-1 · Easy for us, impossible to write down*
- **The face and the letter card** (recurring element 1). On the left, a line-drawn portrait, labelled *stylized*, cycles through four versions: lit from the left, lit from the right, a new haircut, glasses. The name tag *Ana ✓* under it never changes.
- On the right, six handwritten A's draw themselves stroke by stroke in six hands: upright, slanted, rounded, tall, cramped, script. They are drawn with `evolvePath` and `posterize: 2`, so the strokes move on twos like a pen. This is the video's only stop-motion. Each one gets a small *A ✓*.
- On *how you do it*, a blue code panel opens between them, reading `is_this_an_A(image) {`. The cursor blinks, types `// ???` and keeps blinking; nothing else comes.
- On *no formal description*, a rule card tries: *two slanted strokes meeting at a point, and a crossbar*. It ticks the upright A, then gets a rose cross on the rounded script A, which has no point. The card is labelled *a first try*.

**S0.2: What we have instead**
- We do have examples: millions of photographs, millions of handwritten letters.
- The idea of machine learning: if we cannot write the algorithm, learn it from the examples.

*Animation, slide S0-2 · What we have instead*
- The code panel slides back. Behind it, a wall of thumbnails tiles in a seeded wave (`random('tile-' + i)`): handwritten letters and small line-drawn faces, hundreds of them, labelled *examples (illustration)*.
- The title card settles in front with three parallax layers: the wall drifts at depth 0.2, a band of handwritten A's at 0.5, and the title *An Algorithm From Data* at 1.0. The camera eases a few pixels sideways, so the layers slide apart. This is the video's only parallax.

## S1. What learning means (~2.2 min) *[§1.1 paragraphs 1–3, 9–10]*

**S1.1: Algorithms, and where they run out**
- An algorithm is a sequence of instructions that turns an input into an output. For many tasks we have one: sorting a list, adding up a bill.
- For some tasks, despite decades of research, we do not: moving through a crowded room, holding a conversation in a foreign language, recognizing a face.

*Animation, slide S1-1 · Algorithms, and where they run out*
- The kit's `Flow`: *input* → a box of three numbered steps → *output*. A dot carries the items of a bill (2.50, 4.00, 6.00) through the steps (*add*, *add*, *print*) to *12.50*. The box relabels *sort*, and a scrambled row 5 2 9 1 comes out 1 2 5 9.
- On *for some tasks we do not*, three task cards push into the box in turn: *cross a crowded room*, *hold a conversation*, *recognize a face*. With each, the steps' text dissolves to blank lines. The dot reaches the box and stops at a grey *?*, and a tag reads *no algorithm known*.

**S1.2: A general model, specialized by data**
- Start from a very general model with many parameters. Depending on how the parameters are set, it can do all sorts of tasks.
- Learning is adjusting the parameters so that the model fits the training data as well as possible.
- The trained model, one particular setting of the general template, becomes the algorithm for the task.

*Animation, slide S1-2 · A general model, specialized by data*
- **The dial board** (recurring element 2): a teal box labelled *general model* with a grid of twelve amber dials, labelled *parameters*.
- On *depending on how the parameters are set*, the dials snap to one setting and a nameplate under the box reads *spam filter*. They snap to another and it reads *price predictor*: the same box, different tasks.
- On *training*, grey data points stream in from the left. Each dial swings, overshoots and settles on a lightly damped `spring`, each a little after the one before. An *error* bar on the box's side shrinks as they settle.
- On *becomes the algorithm*, the nameplate becomes a blue card reading *the algorithm for this task*. It slides over the box's face, so the general model now reads as one specific program.

**S1.3: A definition**
- Machine learning is programming computers to optimize a performance criterion using example data or past experience.
- A learned model can be **predictive** (what will happen), **descriptive** (what is in the data), or both.

*Animation, slide S1-3 · A definition*
- The definition types itself word by word on the narrator's ElevenLabs word timestamps, the video's only typewriter: *Machine learning is programming computers to optimize a performance criterion using example data or past experience.*
- Three phrases react as they are spoken:
  - *programming computers* gets a blue underline;
  - *optimize a performance criterion* gets a small gauge whose needle climbs;
  - *example data or past experience* gets a stack of grey cards.
- Below, two tabs. *Predictive* lights with an arrow from a timeline's past into its dashed future. *Descriptive* lights with the same data points sorted into labelled groups. *Or both* lights both tabs.

**S1.4: Two disciplines**
- **Statistics** builds the models, because the core task is inference from a sample.
- **Computer science** does two jobs: efficient algorithms for training on large amounts of data, and efficient representation and inference once the model is learned. In some applications, speed and memory matter as much as accuracy.

*Animation, slide S1-4 · Two disciplines*
- Two layers at different depths, with a rack focus, the video's only one.
  - **Front layer, *statistics*:** a handful of sampled points and, around them, a faint outline of the whole population they came from, labelled *inference from a sample*.
  - **Back layer, *computer science*:** a stopwatch and a memory chip, labelled *train fast, store, predict fast*.
- As the narration moves from one discipline to the other, `filter: blur()` swaps over 18 frames: the front goes soft and the back sharpens.
- At *as much as accuracy*, both come into focus, and one line sets across them: *accuracy · time · memory*, with *sometimes equal weight* under it.

## S2. Data has patterns (~1.6 min) *[§1.1 paragraphs 4–8]*

**S2.1: We generate data, and we want it used**
- Every purchase, rental, page visit and post, even a walk with a phone, generates data. We also want services specialized for us.
- A supermarket chain records every transaction: date, customer, goods, amounts, total. It wants to predict who will buy what.

*Animation, slide S2-1 · We generate data, and we want it used*
- Five small icons along the top: a basket, a film ticket, a web page, a speech bubble, a walking phone. Each releases grey data packets that fall into a database cylinder.
- A supermarket receipt prints line by line. Its fields light as they are named: *date*, *customer*, *goods*, *amounts*, *total*.
- A counter on the cylinder counts up with `toLocaleString()`, the video's only count-up. It is labelled *transactions today (illustration)*.

**S2.2: Not random, not fully known**
- Nobody knows exactly who will buy this ice cream flavour. Behaviour changes with time and place.
- But it is not random: people who buy beer buy chips; they buy ice cream in summer and hot chocolate in winter. There are patterns.
- We may never identify the whole process, but we can build a good, useful approximation. If the near future resembles the past when the data was collected, its predictions will be right too.

*Animation, slide S2-2 · Not random, not fully known*
- A field of grey basket dots drifts on seeded random offsets, looking like noise.
- On *but it is not random*, the drift stops. Beer dots and chips dots pull together in pairs, joined by short lines.
- A twelve-month strip grows two bar series: ice cream tall in summer, hot chocolate tall in winter, labelled *illustration*.
- Last, a jagged grey line (*the real process, unknown*) with a smooth teal curve drawn through it (*our approximation*). The curve misses the wiggles but keeps the trend. It continues a little way into a dashed region labelled *near future*. Beyond that it fades: past that, nothing is claimed.

**S2.3: Data mining, and beyond**
- Machine learning on large databases is called **data mining**: tonnes of earth in, a little precious metal out; masses of data in, a simple, valuable model out.
- Its uses are everywhere: credit and fraud in finance, control and troubleshooting in manufacturing, diagnosis in medicine, call patterns in telecommunications, physics, astronomy and biology data too large for people, and searching the web.
- It is also part of artificial intelligence: a system that learns can adapt to a changing world, so its designer need not foresee every situation.

*Animation, slide S2-3 · Data mining, and beyond*
- **The mine.** A large mound of grey dots slides down a chute into a sieve. Most of the dots fall through and away, and one small teal gem drops out of the bottom, labelled *a simple, valuable model*.
- **The uses.** A strip of six tiles twice the screen's width: *finance*, *manufacturing*, *medicine*, *telecommunications*, *science*, *the web*. The camera whip-pans along it in 8 frames under `<CameraMotionBlur shutterAngle={180} samples={8}>`, the video's only motion blur. It stops on each tile as it is named.
- **Artificial intelligence.** A small robot on a terrain tile. The ground's fill and texture swap from grass to sand to snow, and the robot's stance changes with each one. Beside it, a designer's checklist of *situations to foresee* keeps scrolling and ends in *…*.

## S3. What goes with what: association rules (~1.4 min) *[§1.2.1]*

**S3.1: Basket analysis**
- If people who buy X usually buy Y, a customer who bought X but not Y is a likely Y customer.
- What is learned is a conditional probability, `P(Y|X)`: the probability of buying Y, given that the customer bought X.

*Animation, slide S3-1 · Basket analysis*
- **The map of kinds** (recurring element 3): five slate tiles along the bottom edge, *what goes with what*, *which class*, *which number*, *no right answers*, *learning from the outcome*. The first lights teal.
- Baskets roll along a conveyor, each showing its items as small icons.
- On *people who buy X*, every basket containing beer lifts up a level. Most of the lifted baskets also hold chips, and their chips icons turn green.
- One lifted basket has beer and no chips. A dashed chips outline appears in it, with the tag *likely chips customer*.

**S3.2: A rule from a number**
- Suppose the data gives `P(chips|beer) = 0.7`. The rule: 70 percent of customers who buy beer also buy chips.
- The condition can include who the customer is, `P(Y|X, D)`, with D standing for attributes like age or marital status, where those are known.
- The same idea serves a bookseller (books or authors) and a film service recommending what a viewer will enjoy from what they watched before.

*Animation, slide S3-2 · A rule from a number*
- The lifted beer baskets collapse into a violet `Pie` from `@remotion/shapes`. Its `progress` fills to 0.7 as the narrator says it, the video's only pie. It is labelled `P(chips|beer) = 0.7` *(for example)*.
- The rule card types under it: *70 % of customers who buy beer also buy chips.*
- On *who the customer is*, two filter chips, *age* and *marital status*, slide into the condition slot, and it becomes `P(Y|X, D)`.
- The same card then reskins twice: the beer and chips icons flip to a book and an author's name, then to two film reels with *you may also enjoy*.
- *(If the base-rate line is kept, Appendix D:)* a second, grey pie for *all customers* fills to the same 0.7, and a tag between the two pies reads *same as everyone: beer tells us nothing*.

## S4. Which class: classification (~2.8 min) *[§1.2.2 paragraphs 1–5, Fig. 1.1]*

**S4.1: Credit scoring**
- A bank lends money to be paid back with interest. It wants to know in advance the **risk**: the probability that a customer will not pay it all back.
- It knows things about each applicant: income, savings, collateral, profession, age, financial history. It has records of past loans with the same information and whether each was repaid.
- From those particular cases, it learns a general rule linking a customer's attributes to risk, then uses it to accept or refuse a new application.

*Animation, slide S4-1 · Credit scoring*
- The map of kinds lights its second tile, *which class*.
- A loan as a timeline: money flows to the customer, then repayments come back as small ticks. In one copy the ticks run to the end and the line turns green. In another they stop halfway and the rest goes rose, labelled *default*. The rose segment is the *risk* the bank wants to know in advance.
- A ledger of past loans builds row by row (kit `Tbl`): *income*, *savings*, *profession*, *age*, *repaid?* with ✓ or ✗. Values are labelled *illustration*.
- An arrow runs from the ledger into a box labelled *general rule*, then on to a new application card. An *accept* or *refuse* stamp hovers over the card, not yet down.

**S4.2: A rule that separates two classes**
- Two classes: low-risk and high-risk. The customer's information is the input; the classifier assigns it a class.
- With two attributes, income and savings, the past customers are points on a plane, each marked + or −. A rule that fits them: `IF income > θ₁ AND savings > θ₂ THEN low-risk ELSE high-risk`, for suitable thresholds θ₁ and θ₂.
- That rule is a **discriminant**: a function that separates the examples of different classes. Its main use is prediction: if the future is like the past, it classifies new applicants correctly.

*Animation, slide S4-2 · A rule that separates two classes*
- Each ledger row lifts out and flies onto an income–savings plane, landing as a green + or a rose −. The table empties as the scatter fills: past customers have become points.
- A vertical amber line sweeps in from the left and settles at θ₁ on the income axis. A horizontal one rises and settles at θ₂ on savings.
- The top-right corner fills soft teal: *low-risk*. A highlight sweeps across each clause of the rule card as its line lands: `IF income > θ₁` · `AND savings > θ₂` · `THEN low-risk ELSE high-risk`.
- The word *discriminant* sets on the corner's edge.
- A new applicant's point drops in, lands inside the corner, and the hovering stamp from S4-1 comes down on *accept*.

**S4.3: Pause beat 1, reading the rule** (see Pause beats)

*Animation, slide S4-3 · Reading the rule* *(pause beat 1)*.
- **During the countdown:** the plane is held with `<Freeze>`, the video's only freeze. One new point blinks far to the right, just under the θ₂ line, with a *?* beside it.
- **Answer:**
  - The point turns rose, and the corner's two edges glow amber where they meet the point's row.
  - The point slides further right, *more income*, and stays rose the whole way: the rule has no way to trade income for savings.
  - A dashed slanted line appears, labelled *a different model shape (illustration)*. It would have taken the point in. It fades again: this model is a corner.

**S4.4: Probabilities instead of a yes or no**
- Instead of a 0/1 answer, the model can give `P(Y|X)`, with Y = 1 for high-risk. If `P(Y = 1|x) = 0.8`, this customer is 80 percent likely to be high-risk, so 20 percent likely to be low-risk.
- Seen this way, classification is learning an association from X to Y, just like the supermarket's.
- The bank then decides by weighing what it stands to gain against what it stands to lose. The probability informs the decision; it does not make it.

*Animation, slide S4-4 · Probabilities instead of a yes or no*
- The corner's hard edge softens into a violet field with `interpolateColors`: deep where high-risk is likely, pale where it is not.
- A probe point sits in the field. A split bar beside it fills *0.8 high-risk* in rose and *0.2 low-risk* in green, labelled *for example*.
- The bar then rotates into the beam of a balance. *Gain if repaid* and *loss if not* weights drop onto its pans. The beam tips and settles, labelled *the bank's decision*, while the probability bar stays fixed above it: *informs, does not decide*.

## S5. Recognizing patterns (~3.0 min) *[§1.2.2 paragraphs 6–11; Exercises 2, 3 and 7 with their solutions]*

**S5.1: Characters**
- Optical character recognition reads character codes from images: as many classes as there are characters. Handwriting is the hard case: zip codes on envelopes, amounts on cheques.
- A character image is not random dots but strokes, and that regularity can be learned from samples: we learn "A-ness" without ever defining it.
- One template per character, matched pixel by pixel, fails as soon as the font changes. That is why barcodes, cheaper and more reliable to read, are still used.
- Language helps: letters are constrained by words, so even with one letter unreadable we can still read "t?e".

*Animation, slide S5-1 · Characters*
- An envelope with a handwritten zip code. A `magnify` lens (circle, 220 %), the video's only magnifier, glides along the digits and shows their strokes as separate pen paths, labelled *strokes, not random dots*.
- **Template matching:** a stored bitmap of a printed A slides over a handwritten A. Mismatched pixels light rose across most of the grid, labelled *one template per character: fails*.
- A barcode then gets a single red scan line and a green ✓: *cheaper, more reliable*.
- **Context:** the word `t?e`. Candidate letters a–z flicker through the gap like a slot reel and stop on *h*, because *the* is a word. Other letters that make words (*tie*, *toe*) flash past greyed, *less likely here*.

**S5.2: Faces, patients, voices**
- **Faces:** the input is an image, the classes are people. It is harder than characters: more classes, larger images, and a face is three-dimensional, so pose and lighting change the image a lot. Glasses hide eyes, a beard hides a chin.
- **Medical diagnosis:** the inputs are age, history and symptoms; the classes are illnesses. Some tests have not been done, so inputs are missing. A wrong decision is costly, so in doubt the classifier should **reject** and defer to a human expert.
- **Speech:** the input is a sound unfolding in time; the classes are words. Age, gender and accent change how a word sounds. As with reading, a learned **language model** is critical.

*Animation, slide S5-2 · Faces, patients, voices*
- **Faces:** a face card turns in CSS 3D, the video's only 3D: `rotateY` −35° → 35°, with a highlight gradient moving across it as the light changes. Glasses and then a beard fade on, hiding eyes and chin. A pixel strip under the card changes wildly as it turns. The name tag above never changes.
- **Patients:** a patient chart with two blank, dashed fields marked *test not done*. A classifier needle wavers between two illnesses. It does not settle: a *refer to a doctor* card slides out instead, labelled *reject*.
- **Voices:** three grey waveforms of the same word, by three speakers, of different lengths, labelled *illustration*. They align on the same word chip, *hello*, and a thin language-model rail runs above them, linking the chip to the words before and after it.

**S5.3: Pause beat 2, one pixel to the right** (see Pause beats)

*Animation, slide S5-3 · One pixel to the right* *(pause beat 2)*.
- **During the countdown:** a 100 × 100 grey pixel face (stylized). Beneath it, its 10,000 pixel values run as a thin strip, row after row. A second copy of the face sits one pixel to the right, with its own strip.
- **Answer:**
  - A third strip, *difference*, lights up along much of its length: the same face, very different lists.
  - Two small crosshairs find the eyes in both copies. The second copy slides back one pixel to line up, and the difference strip goes almost dark: *normalize first*.
  - A ruler between the eyes and another across the face form a ratio card, *eye distance / face width*. It stays fixed while the face shifts and scales: *a feature that ignores the move*.

**S5.4: Language and identity**
- **Language:** spam filters learn from mail the user has marked. They adapt as spammers change tactics, and they should set mail aside rather than delete it, because losing a good message is worse than letting one spam through. Also: summarizing documents, finding trending topics, judging whether a review is happy or not.
- **Translation:** after decades of hand-written translation rules, the approach that worked was to give a program very many pairs of matching texts and let it find the mapping itself.
- **Biometrics:** recognizing people by face, fingerprint, iris and palm, or by signature, voice, gait and typing rhythm. Several independent inputs make forgery harder; learning is used in each recognizer and in combining their votes, weighted by how reliable each is.

*Animation, slide S5-4 · Language and identity*
- **Spam:** a staircase that two figures climb in turn, *spam generators* and *filters*, a step each. Then a spam envelope goes to a side folder marked *set aside*, not into the bin. The bin gets a rose ✗, labelled *a lost good e-mail costs more*.
- **Language tasks:** three chips flick by: *summarize*, *trending*, *happy or not?*
- **Translation:** a thick rulebook's pages peel off and blow away. Two columns of sentence pairs slide in, English on the left and French on the right, each joined across by a thin line. A *program* box draws the mapping between the columns.
- **Biometrics:** six small meters (face, fingerprint, iris, signature, voice, gait). Each sends a line into one large dial, and the thickness of each line is its weight, *how reliable*. The dial settles on *accept*.

## S6. What else a learned rule gives (~1.2 min) *[§1.2.2 paragraphs 12–14]*

**S6.1: Knowledge and compression**
- **Knowledge extraction:** the bank's discriminant also describes what low-risk customers are like, which the bank can use, for example in advertising.
- **Compression:** a rule is simpler than the data it explains. Once you know the rules of addition, you need not memorize the sum of every pair of numbers.

*Animation, slide S6-1 · Knowledge and compression*
- **Knowledge:** the teal corner from S4-2 lifts off the plane. It turns into a profile card, *low-risk customers: income above θ₁, savings above θ₂*, which drops onto an advertising flyer as its audience filter.
- **Compression:** a 10 × 10 addition table fills the frame, every sum written out. A `clip-path` wipe sweeps across it and leaves one small card, *the rules of addition*. A storage meter beside it falls from 100 cells to one card.

**S6.2: Exceptions**
- **Outlier detection:** find the simplest rule that covers as many typical cases as possible; whatever falls outside is an exception.
- An exception may be an anomaly needing attention, such as fraud, or a new but valid case: hence the other name, **novelty detection**.

*Animation, slide S6-2 · Exceptions*
- A tight cloud of grey points, and a simple teal ellipse drawn around most of them: *a simple rule covering the typical*.
- Three points sit outside it. Each gets `glow` in turn, the video's only glow. One gets a rose `Callout`, *fraud?*. One gets a blue `Callout`, *new, but valid*. The heading *novelty detection* sets under the second.

## S7. Which number: regression (~1.8 min) *[§1.2.3, Fig. 1.2]*

**S7.1: The price of a used car**
- Inputs: brand, year, engine size, mileage. Output: the price, a number. Problems whose output is a number are **regression**.
- With mileage as the only input, past sales are points on a plane, and a straight line fits them: `y = wx + w₀`. The slope w is negative (price falls as mileage rises), and w₀ is where the line meets the price axis, the price it predicts at zero mileage.

*Animation, slide S7-1 · The price of a used car*
- The map of kinds lights its third tile, *which number*.
- A car icon's odometer rolls forward while its price tag shrinks, labelled *illustration*.
- Past sales drop onto a price–mileage plot as points. A teal line draws through them with `evolvePath`: the least-squares fit, computed by script (Appendix A.7).
- A slope triangle attaches to the line, with its rise in rose, labelled *w < 0*. A marker on the price axis, where the line meets it, is labelled *w₀: the price at zero mileage*.

**S7.2: Supervised learning in one line**
- Classification and regression are both **supervised**: the training data gives the right output for every input.
- The model is defined up to its parameters, `y = g(x|θ)`, and learning chooses θ so that the model's outputs are as close as possible to the right ones in the training set.
- If a line is too restrictive, use a curve (a quadratic, a higher-order polynomial) and fit its parameters the same way.

*Animation, slide S7-2 · Supervised learning in one line*
- **The dial board returns** with only two amber dials, *w* and *w₀*, beside the plot. The fitted line is replaced by a guess, flat and too high.
- Thin residual lines drop from each point to the guess. As the dials turn, the line swings and the residuals shrink, while an *error* bar beside the dials falls. They stop where the S7-1 line was.
- The template card `y = g(x|θ)` sets above the dials, with *θ* lit on the board.
- A third dial, *w₂*, is added, and the line morphs into a gentle curve with `interpolatePath`, the video's only path morph. The quadratic shows small and unread beside it.

**S7.3: Steering and ranking**
- **Steering:** a self-driving car's output is the angle to turn the wheel, from camera and GPS inputs. Training data comes from recording a human driver.
- **Ranking:** sometimes only the order matters, as in a list of films sorted by how much this viewer will probably enjoy them.

*Animation, slide S7-3 · Steering and ranking*
- **Steering:** a winding road seen from above. A car travels along it with `getPointAtLength` and turns to face its direction with `getTangentAtLength`. A steering-wheel icon in the corner turns with each bend. A faint ghost wheel, *recorded from a human driver*, turns a moment ahead: the training data.
- **Ranking:** five film posters, labelled *illustration*, reorder themselves by sliding into a new order. Only the rank numbers 1–5 appear: no scores, just order.

## S8. No right answers: unsupervised learning (~1.4 min) *[§1.2.4]*

**S8.1: Structure in the inputs**
- In supervised learning a supervisor provides the right outputs. In unsupervised learning there are only inputs, and the aim is to find what occurs often and what does not. Statisticians call it **density estimation**.

*Animation, slide S8-1 · Structure in the inputs*
- The map of kinds lights its fourth tile, *no right answers*.
- A figure holding a stack of answer cards, the *supervisor*, walks off screen, taking the cards. Grey unlabelled points remain.
- From the points, a landscape rises as SVG contour rings, drawn on ring by ring: tight rings where points crowd, none where they are rare. It is labelled *density estimation*.

**S8.2: Clustering customers and documents**
- **Customer segmentation:** group customers with similar profiles, then design services for each group. Customers who fit no group may reveal a niche.
- **Document clustering:** represent each news story as a **bag of words**, a list with a 1 for each word from a fixed vocabulary that appears in it. Suffixes like "-s" and "-ing" are stripped, words like "of" and "and" are dropped, and stories that share words land in the same group: politics, sports, arts.

*Animation, slide S8-2 · Clustering customers and documents*
- **Customers:** the grey points drift together into three groups. Each group takes a colour and a segment tag (*young families*, *students*, *retirees*, labelled *illustration*). One point stays alone between them, tagged *a niche?*
- **Documents:** a short news article. Its words fly up into a fixed row of vocabulary slots; each slot that receives a word flips from 0 to 1. A small pair of scissors snips *-s* and *-ing* off the words as they fly, and *of* and *and* drop away without reaching a slot.
- Three articles' 0–1 rows then stack into piles by how many slots they share: *politics*, *sports*, *arts*.

## S9. Learning from the outcome: reinforcement learning (~1.6 min) *[§1.2.5]*

**S9.1: Policies, not single actions**
- Sometimes the output is a sequence of actions. No single action is right or wrong; an action is good if it is part of a good **policy**, a sequence that reaches the goal.
- **Games:** chess has few rules but an enormous number of possible moves and games. A move is good only as part of a winning game. Games are easy to describe and hard to play well, which makes them a proving ground.

*Animation, slide S9-1 · Policies, not single actions*
- The map of kinds lights its fifth tile, *learning from the outcome*.
- A stylized chessboard. One move is highlighted with a grey *?*: good or bad?
- The rest of the game replays at speed, and the result card reads *won*. A bright tick runs backward along the list of moves to the highlighted one, whose *?* turns green: *good, as part of a winning sequence*.
- A small card: *few rules, enormous numbers of games*.

**S9.2: Robots, uncertainty and teams**
- A robot searching for a goal learns, over trial runs, the sequence of moves that reaches it quickly without hitting anything.
- It is harder when sensing is partial: the robot may know only that a wall is on its left, not where it is. Harder still when several agents must cooperate, as in a team of soccer-playing robots.

*Animation, slide S9-2 · Robots, uncertainty and teams*
- A grid maze with a robot and a goal flag. Three trial runs play one after another, each followed by `<Trail>` ghosts, the video's only trail. The first wanders and bumps, the second is shorter, and the third is clean.
- **Partial view:** the maze darkens except for a soft circle around the robot, made with a radial `mask-image`. Inside it, only a wall on its left shows, labelled *it knows only this*.
- **Teams:** three small robots pass a ball between them toward a goal, labelled *illustration*.

**S9.3: Pause beat 3, which kind of learning?** (see Pause beats)

*Animation, slide S9-3 · Which kind of learning?* *(pause beat 3)*.
- **During the countdown:** three task cards (a) *tomorrow's sales total*, (b) *news stories, no topics given* and (c) *chess, from games won and lost*. Under them sits the map of kinds with all five tiles lit.
- **Answer:** each card flies to its tile and docks: (a) on *which number*, (b) on *no right answers*, (c) on *learning from the outcome*. Each tile gives a short pulse as its card lands, and the map is complete.

## S10. Where the ideas came from (~2.0 min) *[§1.3]*

**S10.1: Learning, and why machines should**
- Evolution builds in our bodies and reflexes, but it also gave us a brain that learns, so we can adapt to what evolution could not predict. When a situation recurs, we re-cognize it and recall what worked.
- Machine learning's aim is not to explain how people or animals learn. Like any engineering, it aims to build useful systems.
- Almost all of science is fitting models to data: **induction**, extracting general rules from particular cases. Today there is too much data, and too few people to analyze it by hand.

*Animation, slide S10-1 · Learning, and why machines should*
- A simple animal silhouette with hard-wired reflex arrows, fixed in place, beside a human head with a brain that files a *strategy* card.
- When the same situation tile comes round again, the card is recalled. The word *re-cognize* splits into *re-* and *cognize*, with the gloss *to know again*.
- An *engineering, not psychology* tag sets in the corner.
- **Induction:** particular cases fall as small tiles into the wide top of an inverted pyramid. A single *general rule* card emerges from its narrow bottom. Beside it, a pile of documents grows taller than a small figure labelled *analyst*: too much to do by hand.

**S10.2: One idea, many names**
- **Statistics:** inference and estimation; classification is "discriminant analysis". Working with small samples, statisticians preferred simple models they could analyze mathematically.
- **Engineering:** classification is "pattern recognition", more empirical. Signal processing produced adaptive vision and speech systems; hidden Markov models were key for speech.
- **Business and databases:** data mining, business intelligence, knowledge discovery in databases.
- The same algorithm was sometimes invented independently in more than one field.

*Animation, slide S10-2 · One idea, many names*
- **A Rosetta stone:** one grey slab with three bands, each band one field's vocabulary.
  - *Statistics:* *estimation*, *discriminant analysis*.
  - *Engineering:* *pattern recognition*, *hidden Markov models*.
  - *Business:* *data mining*, *business intelligence*, *knowledge discovery*.
- Each band's words carve in, letter by letter. Thin lines then link the words across bands that name the same idea, *estimation* to *learning* and *discriminant analysis* to *pattern recognition*, labelled *same idea, different names*.

**S10.3: Waves**
- **Late 1980s:** chips with thousands of processors revived artificial neural networks as a way to spread computation. Over time, most of their learning methods turned out to be statistics, and claims of brain-like computation faded.
- **1990s:** kernel methods such as support vector machines, built on measures of similarity between instances. The lesson: a good representation of the data is critical, and a kernel is a way to build in expert knowledge.
- **Generative models:** hidden factors that explain the data, drawn as graphical models, with Bayesian reasoning about what is believed before seeing the data.
- **2010s:** cheap storage, sharing and computing made very large datasets usable. Neural networks returned as **deep learning**, many layers trained on much data, beating earlier methods in recognizing images, translation and game playing.
- Open questions remain: better algorithms, and new places to use them.

*Animation, slide S10-3 · Waves*
- A timeline 2.5 times the screen's width, and the video's only camera pan, which travels it section by section.
  - **Late 1980s:** a chip whose grid of thousands of processors lights up, and a neural network drawn on top of it. Its tag *brain-like* fades to 30 % on *claims faded*.
  - **1990s:** points with similarity rings around them, *kernels*, and the lesson card *representation matters*.
  - **Generative models:** a small graph of hidden nodes with arrows down to the data.
  - **2010s:** a deep stack of layers fed by a tall data stack and a GPU card, labelled *deep learning*. Three result chips pop in: *images*, *translation*, *games*.
- The camera pulls out to show the whole timeline, and the last stop is an open *?*: open questions.

## S11. More than an algorithm (~2.4 min) *[§1.4.1–1.4.4]*

**S11.1: Computing power**
- Big data needs fast storage and fast processing, spread over many machines: different models on different parts of the data, then merged; or one large model split across processors as a pipeline.
- GPUs, made for images and video, move and process large blocks of data in parallel; specialized chips accelerate the vector-matrix operations of neural networks.
- At the other end, small connected devices (the Internet of Things) must learn with little memory and power, for example at low numerical precision.
- Good software matters too: the Go-playing system AlphaGo impressed as much for how it spread its work over many GPUs as for its learning.
- Learning is one component of a product. A self-driving car's pedestrian detector is useless, however accurate, if it cannot decide in time.

*Animation, slide S11-1 · Computing power*
- **Splitting the work:** the kit's `Gantt`. Four processor rows train on four data shards in parallel, and their bars merge into one model. Below, one deep network's layers run as a pipeline across the rows.
- **GPU:** a grid of cells lights all at once, beside a single CPU core lighting its cells one by one.
- **Small devices:** a tiny device shows `3.14159` rounding to `3.1`, labelled *limited precision*.
- **AlphaGo:** one line names its GPUs and the clever spreading of work, labelled *2016*.
- **Too late:** a road with a pedestrian marker. The detector's answer card, *pedestrian ✓ (99 %)*, arrives after the car's icon has passed the marker. A stopwatch above reads *too late*, and the 99 % greys out: *accurate, and useless*.

**S11.2: Whose data**
- Data is valuable, and it belongs to people. They should know what is collected and why, be able to see it, and correct or delete it. Those who hold it must keep it safe and not share it without permission.
- Anonymizing is harder than it looks: hiding names and ID numbers is not enough, because birth date and zip code together can identify a person. Privacy-preserving learning trains without exposing individuals.
- Training data comes from the past, and the past may lack diversity: a bank may once have had more men than women as customers. Detecting and correcting such **bias** is active research.

*Animation, slide S11-2 · Whose data*
- A personal record card. Four rights tick in beside it: *know*, *see*, *correct*, *delete*.
- `region-blur`, the video's only blur effect, covers the name and the ID number: *anonymized?* The birth date and zip code stay sharp. Two lines run from them to a crowd of silhouettes, which narrows to a single figure, labelled *re-identified (illustration)*.
- **Bias:** a training-data bar chart, *past customers*, with one tall bar and one short (*men*, *women*, labelled *illustration*). A boundary learned from the points is drawn almost entirely from the tall bar's colour.

**S11.3: Can we trust it?**
- **Testing:** training data is a small sample of all possible inputs, so a model is checked on a **test set** it never saw. A small test error suggests it **generalizes**, but the test set is a small sample too.
- **Sensitivity:** **adversarial examples**, inputs changed very slightly, can make some trained models change their answer completely, a sign they fit their training data too closely.
- **Randomness:** two models trained on the same or very similar data can disagree about the same input.
- Hence the push for **interpretable** models whose reasons an expert can read and check, the aim of explainable AI (XAI). It matters more as learned models make more sensitive decisions.

*Animation, slide S11-3 · Can we trust it?*
- **Testing:** a large field, *all possible inputs*, holds two small squares, *training set* and *test set*. A small *test error* label shows on the second, but the field around both stays vast.
- **Adversarial examples:** a photo of a stop sign, labelled *illustration*, classified *stop sign ✓*. A faint noise pattern is added. `chromaticAberration` splits the image's colours for 12 frames, the video's only glitch, and the label snaps to a wrong class with a rose ✗.
- **Randomness:** two identical model boxes, trained on the same data, look at one input. One says *low-risk*, the other *high-risk*.
- **Explainable AI:** a black box opens its lid, and a reason card unfolds out of it, *savings below θ₂*. A blue *expert* icon reads it and ticks it. The tag *explainable AI* sets beneath.

**S11.4: Data science**
- A newer name for the whole: machine learning as the theory, high-performance computing as the engineering, and privacy, security, ethics and law as the social part.

*Animation, slide S11-4 · Data science*
- Three circles slide together into a Venn diagram: *machine learning (theory)*, *high-performance computing (engineering)* and *privacy, ethics and law (society)*.
- Their overlap fills and is labelled *data science*.

## S12. Close (~0.6 min) *[§1.1 paragraphs 2–3; S0 callback]*

**S12.1: The face and the letter, again**
- We could not write the algorithm for a face or a handwritten A. We could write a general model, give it examples, and let the data set its parameters.
- That trained model is the algorithm: learned, not written.
- One line: **when we cannot write the algorithm but have examples, the data writes it for us.**

*Animation, slide S12-1 · The face and the letter, again*
- The face and letter card from S0-1 returns, with the blue panel `is_this_an_A(image) {` and its blinking `// ???`.
- The dial board from S1-2 slides into the panel where the `// ???` was, and its dials turn to their trained positions.
- The six A's and the face's four versions re-tick green one by one, the rounded script A included this time.
- The one-line answer sets under it. The frame closes with an iris (`clip-path: circle()`) on the dial board, the video's only iris.

---

## Storyboard notes (2026-12-08)

The storyboard is in `storyboard/index.html`: 37 scenes, one per slide, and 210 stills, one per narration cue plus each scene's end state. The stills are frames of the video itself. Timing is estimated from the script: 20:36 of narration, 21:19 with chapter bumpers. The Remotion project is in `video/`, copied from *The Easy Part*'s kit. The narration is in `video/src/script/p1–p3.mjs`, about 16.4k characters with three `<gap 4>` pause beats, and passes the banned-word check.

**Decisions taken while building:**
- **The base-rate caveat (Appendix D)** is in S0302, labelled *an added caution*.
- **`@remotion/shapes` is not installed.** The pie (S3-2) and the callouts (S6-2) are drawn in SVG to the same design.
- **Computed values (Appendix A.16):**
  - **Car fit:** seven illustrative sales give `w = −0.1264` (thousand per thousand km) and `w₀ = 22.20` (thousand). The S7-2 curve is the quadratic least-squares fit to the same points. The error bar is √(SSE / SSE of the first guess).
  - **Loan scatter:** 19 points, θ₁ = 50 and θ₂ = 45 on 0–100 scales. The build fails if any point lies on the wrong side of the corner. The pause-1 applicant is income 90, savings 41.
  - **Bag of words:** six one-line stories written for the example. The vocabulary has 11 stems. Stemming strips *-s*, then *-ing*, and the stop words are *the, on, and, of, in, a, its, is*. Every remaining word is in the vocabulary, and the rows on screen are computed from the texts.
  - **S5-3:** a synthetic 20 × 20 face stands in for the 100 × 100 photo and is labelled as an illustration. The two pixel strips and their difference are computed from it exactly, and no number is shown (A.8).

**Changes from the slide plan:**
- **S1-1:** the three task cards appear in a row above the steps box, the current one lit, instead of pushing into it.
- **S1-3:** the typewriter runs on the scene's cue intervals: each phrase's words appear across the time it takes to say them. Real word times replace the estimates once the narration is voiced.
- **S2-3:** the robot's ground swaps grass, sand and snow by fill and texture, as planned. There is no path morph here.
- **S4-1:** the *accept / refuse* stamp hovers over the application until S4-2 brings it down on *accept*.
- **S4-4:** the 0.8 / 0.2 bar tilts as the balance beam, so the bar and the balance are one object.
- **S5-1:** the zip code is 94301, drawn stroke by stroke. The template comparison uses 12 × 14 bitmaps sampled from stroke lines.
- **S5-2:** the classifier's classes are *illness A* and *illness B*, so no diagnosis is named.
- **S10-2:** the Rosetta links are one link, *discriminant analysis* to *pattern recognition*, captioned *both mean: classification*. *Estimation* is not linked, because no band names *learning*.
- **S11-3:** the adversarial example flips *stop sign* to *speed limit 45*. The source gives no example, so the photo is labelled as an illustration.
- **S12-1:** the iris closes over the last second.

**Tools:**
- `video/tools/frame.mjs` and `video/tools/sheet.mjs` render chosen frames (`ID@cue±N`, `ID@fN`, `ID@end`) as a contact sheet.
- `node video/tools/stills.mjs [ID …]` rebuilds the storyboard.

## Appendix A: Facts to confirm or decide before building

1. **Citation year.** The source cites the AlphaGo paper as "Silver et al. 2015, Nature 529:484–489". Nature 529 is the 28 January 2016 issue. The voiceover gives no year; if a year appears on screen, it is 2016.
2. **Dated or present-tense claims**, said as history:
   - "We do not have any system that is as accurate as a human reader" (handwriting). Do not claim this about today. Say only that handwriting has endless variation and no formal description, which is the source's real point.
   - "This is how current translation systems are built." Say "the approach that worked" (S5.4), not "current".
   - "In the last decade or so", "these days", "in 2010s, neural network models have become popular again": the 2010s are history (S10.3), and nothing is said about the state of the field today.
   - "Claims of brain-like computation have started to fade": kept, as a statement about how the field saw neural networks.
3. **Invented numbers.** `P(chips|beer) = 0.7` and `P(Y = 1|x) = 0.8` are the source's own "let us say" examples. They are labelled *for example* on screen.
4. **The class coding.** The source codes Y = 1 as **high-risk**. So `P(Y = 1|x) = 0.8` means 80 percent high-risk, 20 percent low-risk. The voiceover says "high-risk" with the number, so no one has to remember the coding.
5. **Base rates (possible addition, Appendix D).** `P(chips|beer) = 0.7` alone does not show that beer predicts chips: if 70 percent of all customers buy chips, beer adds nothing. A one-line caveat would make S3.2 more honest. It is not in the source and would be labelled as an addition.
6. **Figure 1.1, redrawn.** The source's scatter has no numbers on its axes. Every + lies inside the corner `income > θ₁, savings > θ₂`, and every − outside it. A redrawn scatter must keep that: perfectly separated, about 7 low-risk and 12 high-risk points, illustrative values labelled *for example*.
7. **Figure 1.2, redrawn.** The source plots price against mileage with no units: six or seven points and a falling line. A redrawn plot uses invented, labelled data, and its line is a real least-squares fit, computed by script. The source does not state the sign of w or the meaning of w₀; S7.1 adds them as a reading of the graph.
8. **Pause 2's answer** comes from the source's Exercise 7 and its printed solution (normalize by finding the eyes; shift-invariant features like eye distance over face size). Fact to check by script: shifting a real 100 × 100 face image by one pixel gives a large Euclidean distance compared with the distance between two different people's aligned photos. If no face data is at hand, the voiceover says only "can be very different", as the source does.
9. **Pause 3's tasks.** (a) and (b) are close to the source (regression outputs are numbers; document clustering). (c) is the source's chess example. Tomorrow's sales total is an illustration, not from the source.
10. **Anonymization.** The source names birth date and zip code (after Sweeney 2002). The published finding also uses sex. Say only what the source says, "birth date and zip code together", and give no percentage.
11. **Bag of words.** The source's version is binary (word present or not) with stemming and stop words removed. Say "a 1 for each word that appears", not counts.
12. **Exercise 3's solution** gives the spam asymmetry: filtering a good mail is worse than letting a spam through, so the filter sets mail aside instead of deleting it. Used in S5.4; the source also lists "Viagra" among spam words, which is not shown.
13. **Source typos,** not shown: "istance" (instance), "articial" (artificial), "arXiV".
14. **People named on screen only:** none are needed. Citations (Hand, McLachlan, Duda et al., Russell and Norvig, Bishop, Goodfellow et al., Sweeney, Gilpin et al.) are not shown or voiced.

15. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the portrait's four versions, the six A's and the rule card's "first try" (S0-1); the thumbnail wall (S0-2);
    - the bill and the sort (S1-1); the two nameplates *spam filter* and *price predictor* (S1-2);
    - the transaction counter, the seasonal bars and the jagged "real process" (S2-1, S2-2); the gem (S2-3);
    - the baskets (S3-1); the ledger rows (S4-1), whose values feed the redrawn Fig. 1.1 (A.6); the slanted "different model shape" (S4-3); the risk field and the balance (S4-4);
    - the envelope, the template mismatch and the `t?e` reel (S5-1); the face card, the patient chart and the three waveforms (S5-2); the pixel face (S5-3); the sentence pairs and the biometric weights (S5-4);
    - the advertising flyer (S6-1); the exception cloud (S6-2); the car and its sales (S7-1); the road and the film posters (S7-3);
    - the contour landscape and the segment names (S8); the chess game and the maze (S9); the timeline's glyphs (S10-3);
    - the pipeline bars, the 99 % pedestrian answer (S11-1); the record and the crowd, the bias bars (S11-2); the stop sign (S11-3).
16. **Exact things to compute by script before building:**
    - the least-squares line for the redrawn used-car data (S7-1), and the residuals and the dial path the guess follows to it (S7-2);
    - the redrawn Fig. 1.1 scatter, checked to be perfectly separated by the θ₁/θ₂ corner (A.6), and the pause-1 point's coordinates;
    - the 10 × 10 addition table (S6-1);
    - the bag-of-words rows for the three short articles (S8-2): written for the video, stemmed and stop-worded by the source's rule, so that the shared-slot counts on screen are true;
    - for S5-3: if a real face image is used, the difference strip is computed from it. If not, the strip is drawn from a synthetic shape and labelled *illustration*, and no number is shown.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `P(Y\|X)` | P of Y given X | "P of Y given X" |
| `P(chips\|beer)` | P of chips given beer | "the probability of chips, given beer" |
| `θ₁`, `θ₂` | theta one, theta two | "theta one", "theta two" |
| `y = wx + w₀` | y equals w x plus w zero | "y equals w times x, plus w zero" |
| `g(x\|θ)` | g of x given theta | "g of x, given theta" |
| OCR | O-C-R | "optical character recognition" first, then "O C R" |
| GPU | G-P-U | "G P U" |
| XAI | X-A-I | "explainable AI" (not the acronym) |
| IoT | Internet of Things | "the Internet of Things" |
| AlphaGo | ALL-fuh-go | "AlphaGo" (pretest) |
| Go (the game) | go | "the game of Go" |
| re-cognize | REE-cognize | "re-cognize" (pretest; it must not merge into "recognize") |
| Alpaydın | — | not voiced |

## Appendix C: Build plan

The Remotion pipeline of *The Easy Part*:
- the project in `products/an-algorithm-from-data/video/`, copied from `products/the-easy-part/video/`, with the kit's `useS` fix (fixed `fps = 30`) carried over;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 1 (`viewer/catalog.py`, before Chapter 4), and a `VIDEO_INDEX.md` row.

**Built (2026-12-08):** the storyboard: the script as data, 37 scenes and 210 stills, 21:19 estimated. See *Storyboard notes*.

**Built (2026-12-08), the video:**
- **Narration:** Clyde on eleven_v4, final only (no v2 test pass), about 16.2k characters. Narration runs 18:39; with gaps and chapter bumpers the video runs 19:22.
- **STT check (`video/tools/stt.mjs`):** Scribe flagged only formatting ("flavor", "100", "1980s", "'90s", "re-cognize" heard as one word) apart from one real issue. In S1101, "processors" was heard as "processes" twice, so those lines now say "chips" and were re-voiced; the scene then checks clean.
- **Magnifier fix (S5-1):** in the encoded video, the `magnify` shader measured the lens's vertical centre from the bottom edge, while stills measured from the top. The lens sat above the zip code and blanked the digits. The lens now works on a strip centred on the digits (centre 0.5), with a drawn rim. It was checked in a clip rendered through the video path, and the video was re-rendered.
- **Output:**
  - `out/an-algorithm-from-data.mp4` (1080p, H.264 and AAC, 216.5 MB), with `chapters.txt` (13 chapters), `an-algorithm-from-data.srt` (358 cues) and `thumbnail.png`;
  - the local player in `deck/` (`index.html`, `video.mp4` hard-linked to the render, `captions.vtt`, `chapters.js`, `video.json`, `thumb.jpg`);
  - a viewer entry under Machine Learning → Chapter 1, and a `VIDEO_INDEX.md` row.
- **YouTube (2026-12-08):** uploaded as private, https://youtu.be/DHDLOWYfi20, with thumbnail and captions, by `tools/youtube-upload`. The record is `out/an-algorithm-from-data.youtube.json`. Nothing is published as an artifact.
- **Not otherwise published.** The online Video index doc was not updated: it refused access from this session after the signed-in account changed.
- **API key:** the ElevenLabs key comes from `video/.env`, a symlink to *The Easy Part*'s git-ignored `.env`.

## Appendix D: Decisions

- **Title.** *An Algorithm From Data* is a working title, from the source's "that particular instantiation of the general template becomes the algorithm". Alternatives: *We Have Data*; *Patterns, Not Rules*; *Easy for Us, Impossible to Write Down*.
- **Base-rate caveat (A.5).** Add one line to S3.2, labelled as an addition, or leave the association rule as the source gives it. Recommended: add it; it costs ten seconds and stops a common misreading.
- **Pause beat 1.** The AND-rule corner, or instead "`P(Y = 1|x) = 0.8`: what is the probability of low-risk?" The corner is recommended: the probability question is arithmetic, while the corner shows what the shape of a model decides.
- **Length.** About 22–23 minutes. If time is short, cut in this order:
  1. S5.4's biometrics paragraph (~25 s);
  2. S11.1's Internet of Things and AlphaGo lines (~25 s);
  3. S10.3's generative-models line (~15 s);
  4. S7.3's steering example, keeping ranking (~20 s);
  5. S6 merged into one beat (~30 s);
  6. S10.2 cut to two lines (~30 s).
- **Exercises not used:** 1 (scan versus OCR), 4 (automated taxi), 5 (basket analysis for more items), 6 (newspaper words), 8 (your handwriting), 9 (depreciation versus price), 10 (your shopping), 11 (who has your data), 12 (data engineer versus data scientist). Exercise 9 could become a one-line aside in S7.1 ("a percentage of the new price often works better than a price"); it has no printed solution, so its reason would need to be stated and checked.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| §1.1 algorithms; tasks without one (faces, crowds, chess, driving, conversation) | S0.1, S1.1 |
| §1.1 general model, parameters, training; trained model as the algorithm | S1.2 |
| §1.1 data everywhere; supermarket; patterns not random; approximation; near future | S2.1–S2.2 |
| §1.1 data mining and its application areas | S2.3 |
| §1.1 part of AI; adapting to change | S2.3 |
| §1.1 faces as pattern recognition | S0.1, S5.2 |
| §1.1 definition; predictive and descriptive; statistics and computer science | S1.3–S1.4 |
| §1.2.1 association rules, `P(Y\|X)`, `P(chips\|beer)`, `P(Y\|X, D)`, books, films | S3.1–S3.2 |
| §1.2.2 credit scoring, two classes, the θ₁/θ₂ rule, discriminant, prediction, Fig. 1.1 | S4.1–S4.2, pause 1 |
| §1.2.2 `P(Y\|X)`, 0.8, gain and loss | S4.4 |
| §1.2.2 OCR, handwriting, A-ness, strokes, redundancy ("t?e") | S5.1 |
| §1.2.2 face recognition, medical diagnosis (missing inputs, reject), speech, language models | S5.2 |
| §1.2.2 NLP (spam, summarizing, trending, sentiment), machine translation, biometrics | S5.4 |
| §1.2.2 knowledge extraction, compression, outlier and novelty detection | S6.1–S6.2 |
| §1.2.3 used cars, regression, Fig. 1.2, `y = wx + w₀`, `g(x\|θ)`, quadratic | S7.1–S7.2 |
| §1.2.3 steering from a human driver; ranking | S7.3 |
| §1.2.4 unsupervised, density estimation, clustering, segmentation, CRM, outliers, bag of words | S8.1–S8.2 |
| §1.2.5 policies, games, chess, robot navigation, partial observability, multiple agents | S9.1–S9.2, pause 3 |
| §1.3 evolution and learning; engineering aim; induction; too much data | S10.1 |
| §1.3 statistics, pattern recognition, AI, signal processing and HMMs, data mining | S10.2 |
| §1.3 neural networks (late 1980s), kernels (1990s), generative models, deep learning (2010s), open questions | S10.3 |
| §1.4.1 high-performance computing, GPUs, IoT, AlphaGo, accuracy versus time | S11.1 |
| §1.4.2 data privacy, anonymization, privacy-preserving learning, bias | S11.2 |
| §1.4.3 test sets, adversarial examples, randomness, interpretability, XAI | S11.3 |
| §1.4.4 data science | S11.4 |
| Exercises 2, 3, 7 (with solutions) | S5.1, S5.4, pause 2 |
| Exercises 1, 4–6, 8–12 | not used (Appendix D) |
| References | not used |
