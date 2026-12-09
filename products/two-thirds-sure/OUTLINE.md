# Two Thirds Sure
### Deciding under uncertainty: Bayes' rule, the cost of a wrong choice, when to say "I don't know", and what goes with what
*An explainer for Chapter 3, "Bayesian Decision Theory", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), PDF pp. 86–103 (`material/intro-ML.pdf`). The text layer drops every equation, so equations 3.1–3.18, the exercise solutions and Figures 3.1–3.2 were read from the page images. Every number below was checked by script (Appendix A).*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *An Algorithm From Data* and *Between S and G*. Where it needs an idea from them (a class, a training sample, the bank's loan applicants), it says it again in a sentence.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 3.3", "Figure 3.2", "Equation 3.7", "Exercise 4" or "the appendix". Section tags like *[§3.3]* are production notes only.
- **Forward and backward references are dropped.** The source points back ("credit scoring in section 1.2.2", "section 1.2.1") and ahead ("in later chapters we discuss how to estimate P(C) and p(x|C)", "cascades in chapter 18", "graphical models … in chapter 15", "dimensionality reduction in chapter 6"). It also sends the reader to an appendix on probability. The video says none of it and never promises a sequel. Where a topic is only named here (estimating the probabilities from data, cascades, hidden variables), the video names it in a clause and moves on.
- **It is honest about dates.** The source's "recommendation systems are fast becoming one of the major application areas" was written around 2019; the video says it as history ("by the late 2010s").
- **Symbols are spoken as words.** In the last video, "h i" and "N points" came back from speech-to-text as something else. So the narration says "the class's prior", "the loss of choosing class one when the truth is class two", and so on. Symbols stay on screen, and are read aloud only where Appendix B gives a safe spelling.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S3.4, S5.4 and S8.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S5-4 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the flag stands, which block lands in which tray, which itemset is pruned. None is decoration.
  - No device is used twice, in this video or in *An Algorithm From Data* and *Between S and G*. The exceptions are the five recurring elements below and the six baskets' bracket and ruler, which carry one argument through S8.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it.
  - The heavier tools appear once each, and neither earlier video used any of them:
    - `radialProgressivePixelate` (S1-1, the hidden causes);
    - `fisheye` (S3-4, the one sick person in a million);
    - `scanlines` (S6-1, the postal reader's screen);
    - `pageTurn` (S6-2, the loss table gaining its reject row);
    - `halftone` (S10-1, the old ways of deciding).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`).
  - **Devices already used, and so ruled out:** conveyors, glow, CSS 3D, path morphs, motion blur, magnify, region blur, chromatic aberration, typewriters, rack focus, count-ups, pies, freezes, trails, camera pans and push-ins, card flips, thermal vision, venetian blinds, contour lines, shine, dartboards, carousels, padlocks and stamps.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.16 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min of beats (11 sections, 28 beats). At the pace of the recent videos that narrates to about 17–18 min (*Between S and G* planned ~23 and ran 16:20 of speech). The cuts in Appendix D save about 2 minutes. |
| **Assumed audience** | Someone who knows what a classifier does, that it assigns an input to one of a few classes, and that a probability is a number between 0 and 1. A conditional probability ("the chance of A, given B") is explained when it first appears. Fractions and one logarithm, read aloud; no calculus. |
| **Thesis** | Data comes from processes we cannot fully see, so we treat their outcomes as **random**: the randomness stands for the knowledge we lack. To classify under that uncertainty, compute each class's **posterior** probability with **Bayes' rule**, from the **prior** (how common the class is), the **likelihood** (how well the input fits the class) and the **evidence** (how common the input is). Choosing the most probable class keeps the chance of error as low as it can be. But mistakes rarely cost the same. Weigh each choice by the **loss** of its possible mistakes and take the action with the least **expected risk**, and the decision threshold moves away from one half. When a mistake is expensive, add a third action, **reject**, and hand unsure cases to a person. Every one of these rules is a set of **discriminant functions** that carve the input space into **decision regions**. The same conditional probabilities, counted in shopping baskets, give **association rules**, measured by **support**, **confidence** and **lift** and found efficiently by **Apriori**. An association is not a cause. |
| **One-line answer** | Turn what you know into probabilities with Bayes' rule, weigh each choice by what its mistakes would cost, and when no choice is sure enough, say so. |

**Terminology (say each once, when it first appears):**
- **Random process / unobservable variables:** a process we model as random because the variables that decide its outcome (z) are hidden from us; we see only the outcome x = f(z).
- **Random variable, Bernoulli:** a quantity whose value is drawn from a probability distribution; a Bernoulli variable takes the value 1 with probability p and 0 with probability 1 − p.
- **Sample / estimate:** the observed outcomes; the estimate of p is the fraction of 1s in the sample.
- **Conditional probability** P(A|B): the chance of A, given that B is known. Said "the probability of A, given B".
- **Prior** P(C): how likely the class is before the input is seen. **Class likelihood** p(x|C): how likely this input is for members of the class. **Evidence** p(x): how likely this input is at all. **Posterior** P(C|x): how likely the class is after the input is seen.
- **Bayes' rule:** posterior = prior × likelihood / evidence. **Bayes' classifier:** choose the class with the highest posterior.
- **Action** αᵢ: deciding class i. **Loss** λᵢₖ: the cost of action i when the truth is class k. **Expected risk** R(αᵢ|x): the loss of action i averaged over the classes, weighted by their posteriors.
- **0/1 loss:** every correct decision costs 0 and every error costs 1.
- **Reject (doubt):** an extra action, "don't decide", with its own loss λ between 0 and 1.
- **Discriminant function** gᵢ(x): a score per class; choose the class with the highest score. **Decision region / decision boundary:** the inputs where class i wins / the surfaces where the top scores tie.
- **Dichotomizer / polychotomizer:** a classifier for two classes / for three or more.
- **Likelihood ratio / log odds:** p(x|C₁)/p(x|C₂) / the log of P(C₁|x)/P(C₂|x).
- **Association rule** X → Y: "people who buy X also buy Y". **Antecedent** X, **consequent** Y. **Basket analysis:** finding such rules in shopping data.
- **Support:** the share of all baskets that hold both X and Y. **Confidence:** the share of baskets with X that also hold Y. **Lift (interest):** confidence divided by Y's overall share; above 1, X makes Y more likely, below 1, less.
- **Frequent itemset:** a set of items with enough support. **Apriori:** the algorithm that finds frequent itemsets level by level and turns them into rules.
- **Hidden variable:** a cause that is never observed, like "baby at home" behind baby food, nappies and milk.

### Notation on screen
- **The coin:** `P(X = 1) = p`, `P(X = 0) = 1 − p`; the estimate `p ≈ 6/9`. The source's `pₒ` is written `p`. **No combining marks in mono:** no `p̂` or `x̄`, because the macron slid off its letter in the last render (Appendix A.12).
- **The loan:** `x = [x₁, x₂]` (income, savings), `C = 1` high-risk, `C = 0` low-risk.
- **Bayes' rule:** `P(C|x) = P(C) p(x|C) / p(x)`, and in words, `posterior = prior × likelihood / evidence`. The evidence is `p(x) = p(x|C=1)P(C=1) + p(x|C=0)P(C=0)`. Small p for the likelihood and evidence because x can be a measurement such as income, large P for the chance of a class; said once and not again.
- **K classes:** `P(Cᵢ|x) = p(x|Cᵢ)P(Cᵢ) / Σₖ p(x|Cₖ)P(Cₖ)`; `choose Cᵢ if P(Cᵢ|x) = maxₖ P(Cₖ|x)`.
- **Risk:** `R(αᵢ|x) = Σₖ λᵢₖ P(Cₖ|x)`; `choose αᵢ if R(αᵢ|x) = minₖ R(αₖ|x)`. Under 0/1 loss, `R(αᵢ|x) = 1 − P(Cᵢ|x)`.
- **The worked loss table** (rows are actions, columns the truth, as in the source): `α₁: 0 | 10`, `α₂: 5 | 0`, and with reject `αᵣ: 1 | 1`.
- **Reject rule:** `choose Cᵢ if P(Cᵢ|x) is the largest and P(Cᵢ|x) > 1 − λ; otherwise reject`.
- **Discriminants:** `gᵢ(x) = −R(αᵢ|x)`, `gᵢ(x) = P(Cᵢ|x)`, `gᵢ(x) = p(x|Cᵢ)P(Cᵢ)`; two classes, `g(x) = g₁(x) − g₂(x)`, choose C₁ if `g(x) > 0`.
- **Ratios:** `g(x) = [p(x|C₁)/p(x|C₂)] · [P(C₁)/P(C₂)]` and `log odds = log likelihood ratio + log prior ratio`.
- **Baskets:** `support = P(X, Y)`, `confidence = P(Y|X)`, `lift = P(Y|X) / P(Y)`, always shown with the basket counts beside them (`2/6`, `2/4`).
- **Fractions** as `2/3`, `9/10`, `1/5`, never `½`-style glyphs. Arrows as `→` and `⇒`, never `⟹`.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for formulas and numbers.
- **Colours for the whole video:**
  - **Grey-white:** raw outcomes, people and baskets before anything is known about them.
  - **Amber / teal:** class 1 and class 2 (high-risk / low-risk, sick / healthy). **Green:** a third class, where there is one.
  - **Violet:** probabilities: priors, likelihood hills, posteriors, the probe, the flag's value.
  - **Rose:** losses, risks and errors: the loss table's cells, the falling blocks, the error share.
  - **Slate grey hatch:** doubt and reject.
  - **Blue:** the person who takes a rejected case.
- **Never more than ~4 lines of text** on screen besides a formula or a table. Lists build one item at a time.

### Recurring elements
1. **The coin.** It opens the video in S0-1 and floats with its **?** through S0-2. It stands for the hidden facts in S1-1, the Bernoulli variable in S1-2 and the tosses in S1-3, and it lands, showing a probability, in the close (S10-1).
2. **The loss table.** Rows are actions and columns the true class. It is built in S5-2, repainted for 0/1 loss in S5-3, holds the worked 0 | 10 / 5 | 0 in S5-4, and turns its page to gain the reject row in S6-2. It returns in miniature in S10-1.
3. **The posterior curves.** Two S-curves along one input, in the shape of the source's two-class picture. In S5-4 they show the boundary moving, and in S6-2 the doubt band around it.
4. **The decision strip.** A coloured band under an axis that says which choice each value gets. It appears under the risk plot (S5-4, S6-2) and under the score curves (S7-1).
5. **The countdown ring.** Violet, 4 s, top-right, on the three pause beats only.

### Running examples (from the source unless marked)
- **The coin.** The video's opening and its close. Hidden causes (force, spin, where it's caught) make a determined outcome look random. Nine tosses, H H H T H T T H H, give the estimate 6/9; predicting heads then errs a third of the time (S0, S1, S10).
- **The loan applicant.** Income and savings, high-risk or low-risk; the posterior P(C = 1|x); later, the asymmetric cost of a wrong accept vs a wrong reject (S2, S3, S5.1).
- **The rare disease** (the source's Exercise 1). One person in a million has it; the test catches 99 % of cases and is wrongly positive for 1 healthy person in 1,000. A positive result raises the chance from one in a million to about one in a thousand (pause 1). The per-million count (about 1 true positive among about 1,000 false ones) is computed, not in the source.
- **The loss table** (Exercise 4). Wrongly choosing C₁ costs 10, wrongly choosing C₂ costs 5: choose C₁ only when P(C₁|x) > 2/3 (pause 2). Add a reject that costs 1: choose C₁ above 9/10, C₂ below 1/5, reject in between (S6.2). The source's Figure 3.2 is the picture for both.
- **Postal codes.** A digit reader that misreads a code sends the envelope to the wrong place; unsure envelopes should go to a person (S6.1). Ten digit classes also illustrate K classes (S4).
- **Six baskets** (Exercise 7): milk-bananas-chocolate, milk-chocolate, milk-bananas, chocolate, chocolate, milk-chocolate. Support and confidence are the source's; lift and the Apriori run on the same baskets are computed (S8, S9, pause 3).
- **Baby food, diapers and milk** with the hidden cause "baby at home" (S9.3), in the source's words.

### Pause beats (4 s countdown ring each)
1. **S3.4, One in a million.** A disease affects one person in a million. A test catches it 99 times in 100, but is also positive for one healthy person in a thousand. Your test comes back positive. Roughly how likely are you to have the disease? *(About one in a thousand: 0.00099. Picture a million people. About 1 sick person tests positive, and about 1,000 healthy people do too. The tiny prior outweighs the accurate test.)*
2. **S5.4, How sure is sure enough?** Two classes. Wrongly choosing class 1 costs 10; wrongly choosing class 2 costs 5; being right costs nothing. How probable must class 1 be before you choose it? *(More than 2/3. Choosing class 1 risks 10 × (1 − p); choosing class 2 risks 5 × p. They balance at p = 2/3. With equal costs the line would sit at 1/2.)*
3. **S8.3, Milk and chocolate.** In the six baskets, three of the four milk buyers also bought chocolate: a confidence of 3/4. Does buying milk make chocolate more likely? *(No. Five of the six customers bought chocolate anyway, 5/6 ≈ 0.83, more than 3/4. The lift is (3/4)/(5/6) = 0.9, just below 1: milk buyers are slightly less likely than average to buy chocolate. Bananas → milk, by contrast, has lift 1.5.)*

---

## S0. Cold open (~0.8 min) *[§3.1 paragraphs 2–3]*

**S0.1: Heads or tails**
- A coin goes up. Heads or tails? Nobody can say. That's why we toss coins, buy lottery tickets, and get insurance.
- Yet nothing about the toss is truly random. Know the coin's exact shape, its starting position, the force and direction of the flick, where and how it's caught, and you could work out the result.

*Animation, slide S0-1 · Heads or tails*
- **The coin** (recurring element 1) rises from the bottom edge on a ballistic arc. It spins by squashing its width, `scaleX = cos(angle)`, showing H, its edge, T, its edge. At the top of the arc it stops in mid-air with a grey **?** on its face.
- On *lottery tickets, and get insurance*, three small objects rise beneath it on a stagger: a coin, a lottery ticket, an insurance policy.
- On *nothing about the toss is truly random*, five thin grey arrows attach to the hovering coin, each labelled as it is named: *shape*, *start*, *force*, *direction*, *catch*.
- With the fifth arrow, the coin finishes its flight along a dashed, predicted arc and lands heads up. A small card reads *if you knew all of this: heads, every time (illustration)*.

**S0.2: Deciding without knowing**
- We never have all of that. So we do the next best thing: we treat the outcome as random, and reason with probabilities.
- This video is about deciding well when you can't know for sure: which class to choose, what a mistake would cost, when to refuse to decide, and, from the same probabilities, which things go together.

*Animation, slide S0-2 · Deciding without knowing*
- The five arrows fade to dotted outlines and their labels change to *unknown*. The coin floats back to the top of its arc, showing its **?**.
- **A signpost** grows up from the bottom edge, the video's only signpost. Its four arms swing out from flat against the post, one at a time as they are named, each pivoting at its root on a spring: *which class?*, *what would a mistake cost?*, *when to refuse?*, *what goes together?*
- The title sets across the post: *Two Thirds Sure*.

## S1. Random means unknown (~1.8 min) *[§3.1]*

**S1.1: Hidden causes**
- Call the things we can't see z, the unobservable variables, and the thing we see x, the observable. In reality, x = f(z): a fixed function of the hidden facts.
- Because we can't model f, we model x instead as a **random variable**, drawn from a probability distribution P(X = x). The randomness is a stand-in for missing knowledge. Maybe the process is deterministic; to us it behaves as if it weren't.

*Animation, slide S1-1 · Hidden causes*
- A machine box labelled `f`. Five pipes enter it from the left, labelled *z: the hidden facts*, and one chute leaves on the right, labelled *x: what we see*.
- The left half of the frame, the z side, is under `radialProgressivePixelate`, the video's only pixelation. It is centred on the chute: sharp near the output, with blocks growing to about 48 px toward the inputs. The hidden side can be seen only as coarse blocks.
- Small coins drop from the chute, H, T, T, H, and `x = f(z)` sets under the box.
- On *we model x instead*, the box, the pipes and their pixelated half dissolve into a soft grey cloud labelled *random variable: P(X = x)*. Only the chute and its coins remain: to us, a source of coins with no inside.

**S1.2: A coin as a random variable**
- Let X = 1 mean heads and X = 0 tails. A variable like this is **Bernoulli**: it's 1 with probability p, and 0 with probability 1 − p.
- If we know p, prediction is easy: say heads if p is above one half, tails otherwise. Choosing the more likely outcome makes the probability of error, which is 1 minus the probability of our choice, as small as it can be.
- For a fair coin, p is one half, and there's nothing better to do than guess, or toss a coin of your own.

*Animation, slide S1-2 · A coin as a random variable*
- A tall graduated cylinder, marked 0 to 1 with a tick at 0.5: the video's only liquid. Violet fluid rises to p. The label `P(X = 1) = p` sits beside the fluid, and `P(X = 0) = 1 − p` beside the empty part above it.
- On *say heads if p is above one half*, the level rises past 0.5. A teal arrow from the surface reads *predict heads*, and the empty part above shades rose: *chance of error: 1 − p*.
- The level then sinks below 0.5. The arrow flips to *predict tails*, and now the fluid itself shades rose.
- On *fair coin*, the level settles exactly on the 0.5 tick and the arrow fades. A tiny coin beside it flips itself, labelled *guess*.

**S1.3: Estimating p from tosses**
- Usually we don't know p. That's where statistics comes in: we have a **sample**, the outcomes of past tosses, and we **estimate** p from it.
- The estimate is the fraction of heads. Nine tosses, heads heads heads tails heads tails tails heads heads, are six heads out of nine: p is about 6/9, two thirds.
- With that estimate we'd predict heads every time, and expect to be wrong a third of the time.

*Animation, slide S1-3 · Estimating p from tosses*
- Nine coins fall one at a time as the narrator reads them, and stack on a tabletop in two columns, *heads* and *tails*: 6 and 3.
- The heads stack's coins fly up into a numerator and all nine into a denominator: `6/9`. A strike-through cancels the shared 3, leaving `2/3`.
- The S1-2 cylinder returns, small, at the side and fills to 2/3, labelled *the estimate of p*. Its arrow reads *predict heads*, and the empty third shades rose: *wrong a third of the time*.

## S2. A loan decision (~1.4 min) *[§3.2 paragraphs 1–3, eq. 3.1]*

**S2.1: Two numbers per applicant**
- A bank has past customers who were **low-risk** (they paid back their loans) or **high-risk** (they defaulted). It wants to learn the class "high-risk customer", to accept or reject new applicants.
- It observes two things it believes are informative: yearly **income** x₁ and **savings** x₂. Everything else (the economy, the applicant's plans and character) would settle the question, but can't be observed.
- So whether an applicant defaults is, to the bank, a Bernoulli variable C, with C = 1 for high-risk. Its probability now depends on what we can see: P(C = 1|x₁, x₂), "the probability of high risk, given this income and these savings".

*Animation, slide S2-1 · Two numbers per applicant*
- A loan application form slides in, labelled *illustration*. It has six fields: *income*, *savings*, *the economy*, *plans*, *character*, *intentions*.
- On *can't be observed*, black redaction bars sweep left to right across the last four fields, one after another: the video's only redaction. Income and savings stay legible, with values marked *for example*.
- The two legible fields lift out of the form and turn into the axes of a small income–savings plane, and this applicant's point lands on it.
- Beside the point, a two-faced token `C` wobbles between its faces: *high-risk* (amber) and *low-risk* (teal). A bracket from the point to the token reads `P(C = 1 | x₁, x₂)`: *given this income and these savings*.

**S2.2: Choose the likelier class**
- When an application arrives, choose C = 1 if P(C = 1|x) is greater than P(C = 0|x), and C = 0 otherwise. Since the two add to 1, that's the same as checking whether P(C = 1|x) is above one half.
- The probability of error is 1 minus the larger of the two. It's the coin again, except that the chance now depends on the inputs.
- The question is how to get P(C|x).

*Animation, slide S2-2 · Choose the likelier class*
- A tug-of-war rope crosses the frame: the video's only tug-of-war. *High-risk* (amber) pulls left and *low-risk* (teal) pulls right. A flag on the rope stands at P(C = 1|x), and a centre line marks one half.
- Three applicants arrive in turn. Each time the teams heave and the flag slides: to 0.8 (high-risk wins), 0.3 (low-risk wins), then 0.55 (high-risk, just). The values are marked *for example*.
- On *probability of error*, the losing side's length of rope shades rose: *error = 1 − the larger*.
- On *how to get P(C|x)*, the flag's value turns into a **?**.

## S3. Bayes' rule (~3.2 min) *[§3.2 paragraphs 4–7, eqs. 3.2–3.3; Exercise 1]*

**S3.1: Before looking: the prior**
- **Bayes' rule** builds P(C|x) from three pieces. The first is the **prior**, P(C = 1): the chance that a customer is high-risk before we look at their income or savings. It's simply the share of high-risk customers among all customers.
- The priors of the two classes add to 1.

*Animation, slide S3-1 · Before looking: the prior*
- A grid of 100 grey customer silhouettes, faceless and without data: *before looking at income or savings*.
- On *share of high-risk customers*, 20 of them turn amber in a scattered order, marked *for example*, and a violet chip attaches: `P(C = 1) = 0.2`.
- A second chip, `P(C = 0) = 0.8`, attaches to the grey ones. On *add to 1*, the two chips slide together and snap into `= 1`.

**S3.2: What the data says: likelihood and evidence**
- The second piece is the **class likelihood**, p(x|C): how likely this income and these savings are, among high-risk customers. It's what the data tells us about the class.
- The third is the **evidence**, p(x): how likely this input is at all, high-risk or not. It's the likelihood of each class weighted by that class's prior, added up.
- Small p, because income and savings are measurements; big P, for the chance of a class.

*Animation, slide S3-2 · What the data says: likelihood and evidence*
- Two smooth hills stand on an income axis, each of area 1, marked *for example*: amber for high-risk customers, teal for low-risk. A vertical violet probe stands at this applicant's income and crosses both hills, and a dot marks each crossing: `p(x | high-risk)` and `p(x | low-risk)`, the *likelihoods*.
- On *weighted by that class's prior*, the amber hill squashes to 0.2 of its height and the teal hill to 0.8.
- Then the amber hill lifts and settles on top of the teal one. The probe's total height through the stack is labelled *evidence p(x)*.
- A small grey note in the corner reads *small p: a measurement · big P: a class*.

**S3.3: Prior times likelihood**
- Put together: **posterior = prior × likelihood ÷ evidence**. P(C|x) = P(C) p(x|C) / p(x). The posterior is what we believe about the class after seeing x.
- Dividing by the evidence makes the posteriors of the two classes add to 1.
- Where the prior and likelihood come from (estimating them from a training sample) is a separate problem. Here we assume we know them.

*Animation, slide S3-3 · Prior times likelihood*
- The probe's slice through the stack lifts out as a vertical column, amber on top of teal.
- Words fly into an equation from where they live on screen: *prior* from the S3-1 chip, *likelihood* from the amber dot, *evidence* from the column's full height. They form `posterior = prior × likelihood ÷ evidence`, and the symbol form sets underneath.
- On *dividing by the evidence*, the column stretches to a height of exactly 1. Its two segments become the two posteriors, with values computed from the illustrative hills, and a bracket reads *add to 1*.
- The flag from S2-2 returns with its **?**, slides to the amber share, and the **?** turns into that number.

**S3.4: Pause: one in a million**
- *Pause beat 1.* The disease that strikes one person in a million; a test that catches 99 % of cases and is wrongly positive for 1 healthy person in 1,000. A positive result: how likely is the disease?
- *After the pause:* the prior is 1 in a million, the likelihood of a positive test is 0.99 if sick and 0.001 if healthy. Bayes' rule gives about 0.00099, one in a thousand. In a million people, about one sick person tests positive, and about a thousand healthy people do. The positive test made the disease a thousand times more likely, and it is still very unlikely.

*Animation, slide S3-4 · Pause: one in a million*
- **During the countdown:** three fact cards: *1 in 1,000,000 has it*, *finds 99 in 100 cases*, *1 in 1,000 healthy people test positive*. A result card, *positive*, sits beside them under the question *how likely is the disease?* The ring runs.
- **Answer:** a 1000 × 1000 field of dark grey pixels fills the plot area: one pixel per person, a million people, labelled *illustration*.
- About a thousand scattered pixels flash violet: *healthy, but positive*. One single pixel lights amber: *sick and positive*. At this scale it can't be seen.
- `fisheye`, the video's only fisheye, swells over the amber pixel, centred on it. The few hundred pixels around it bulge into visible dots: the one amber dot, ringed, with no violet ones near it.
- The two counts tally beside the field: `1` against `≈ 1,000`, so `1 / 1,001 ≈ 0.001`. Under them sets the Bayes line: `0.99 × 10⁻⁶ / 0.001001 = 0.00099`.

## S4. More than two classes (~1.0 min) *[§3.2 paragraphs 8–9, eqs. 3.4–3.6]*

**S4.1: K classes**
- In general there are K classes that don't overlap and cover every case. A digit reader, for instance, has ten. Each class has a prior, all at least 0 and adding to 1.
- Each class's posterior is its likelihood times its prior, divided by the same total for all classes together.
- For the fewest errors, the **Bayes' classifier** chooses the class with the highest posterior.

*Animation, slide S4-1 · K classes*
- Ten digit chips, 0 to 9, sit over a single horizontal bar split into ten segments: the priors, marked *for example*. Their widths fill the bar exactly.
- An input arrives: a handwritten 7, labelled *illustration*. Each segment stretches or shrinks by its likelihood: 7 and 1 widen a lot, 9 a little, and the rest shrink to slivers. The bar overshoots the right edge of the frame.
- On *divided by the same total*, the bar springs back to full length and keeps its proportions: now it shows the posteriors. The 7 segment is the widest, and its chip lifts with a ✓: *Bayes' classifier: the highest posterior*.

## S5. Losses and risks (~3.0 min) *[§3.3 paragraphs 1–3, eqs. 3.7–3.9; Exercise 4, first part; Fig. 3.2a–b]*

**S5.1: Not all mistakes cost the same**
- For the bank, accepting a low-risk customer earns money; rejecting a high-risk one avoids a loss. But wrongly accepting a high-risk applicant may cost much more than wrongly turning away a good one.
- In medical diagnosis or earthquake prediction, the two kinds of mistake are even further from equal.

*Animation, slide S5-1 · Not all mistakes cost the same*
- Two mistake cards hang from strings and swing in like price tags, settling with a damped pendulum swing: the video's only pendulum.
  - *Accept an applicant who defaults* carries a large rose tag, *−$$$*.
  - *Turn away a customer who'd repay* carries a small one, *−$*.
- On *medical diagnosis or earthquake prediction*, two more pairs swing in beside them, labelled *illustration*: *missed disease* against *needless test*, and *missed earthquake* against *needless evacuation*. Their tags are far more lopsided.

**S5.2: Actions and losses**
- Call deciding class i the **action** αᵢ. Write λᵢₖ for the **loss** of taking action i when the truth is class k. The losses form a table: one row per action, one column per true class.
- The **expected risk** of an action is its loss for each true class, weighted by how likely that class is, the posterior, and added up. Choose the action with the **least risk**.

*Animation, slide S5-2 · Actions and losses*
- **The loss table** (recurring element 2) builds. Two rows: *α₁: choose class 1* and *α₂: choose class 2*. Two columns: *truth: class 1* and *truth: class 2*. The cells fill in rose, with `λ₁₂` and `λ₂₁` off the diagonal and 0 on it.
- A posterior bar sits over the columns, split into the two classes' shares and marked *for example*.
- On *weighted by how likely that class is, and added up*, each row's cells drop rose blocks into a tray at the end of the row: the video's only falling blocks. Each block's size is its loss times its column's posterior. They fall under gravity and stack, so each tray's pile is that action's expected risk.
- The shorter pile gets a teal outline: *least risk: take this action*.

**S5.3: The special case: 0/1 loss**
- If every correct decision costs 0 and every error costs 1, the **0/1 loss**, the risk of choosing class i is just 1 minus its posterior.
- So minimizing risk means choosing the most probable class: the Bayes' classifier again. It is a special case. Real applications rarely have symmetric losses; going from posteriors to risks is a small extra step after the posteriors are known.

*Animation, slide S5-3 · The special case: 0/1 loss*
- The table's cells fade to their new values, the diagonal first: 0 on the diagonal, then 1 in every other cell.
- Row 1's tray now holds exactly the posteriors of the *other* class. Beside it, a scissors icon cuts the posterior bar at the boundary of class 1's own segment, and that segment drops away: what's left is `1 − P(C₁|x)`. This is the video's only cut.
- On *the Bayes' classifier again*, the ✓ chip from S4-1 returns.
- On *rarely have symmetric losses*, the off-diagonal 1s tick to other values (2, 5, 10), labelled *real losses*.

**S5.4: Pause: how sure is sure enough?**
- *Pause beat 2.* Wrongly choosing class 1 costs 10; wrongly choosing class 2 costs 5. How probable must class 1 be before you choose it?
- *After the pause:* choosing class 1 risks 10 times the chance it's wrong; choosing class 2 risks 5 times the chance class 1 is right. They balance at two thirds. Because the expensive mistake is choosing class 1, you choose it only when you're quite sure, and the boundary moves into its territory.

*Animation, slide S5-4 · Pause: how sure is sure enough?*
- **During the countdown:** the loss table, now reading `0 | 10` and `5 | 0`. Beside it is a slider for *P(class 1)* from 0 to 1, with a **?** on its knob.
- **Answer:** a plot. Across, P(class 1) from 0 to 1; up, the risk. The line `10 × (1 − p)` for α₁ draws in falling, and `5 × p` for α₂ draws in rising.
- The slider's knob travels along the axis, and at each point the lower line thickens. Where they cross, a pin drops: `p = 2/3`.
- **The decision strip** (recurring element 4) paints under the axis: *choose class 2* up to 2/3, *choose class 1* beyond it.
- **The posterior curves** (recurring element 3) follow: two S-curves along an input x, after the shape in the source. A dashed boundary at their crossing, where each is 1/2, slides into class 1's side, to where class 1's curve reaches 2/3. A ghost stays at the old position: *equal costs* against *wrongly choosing class 1 costs double*.

## S6. When to say "I don't know" (~2.2 min) *[§3.3 paragraphs 4–7, eqs. 3.10–3.14; Exercise 4, second part; Fig. 3.2c]*

**S6.1: A third option: reject**
- A digit reader on postal codes that misreads a digit sends the envelope to the wrong city. If it's unsure, a person should read the code. A person is slower and costs more, but is more likely to be right.
- So add an action: **reject**, also called doubt. Give it a loss λ between 0 and 1: right answers cost 0, errors cost 1, and a reject costs λ.
- The risk of rejecting is λ, whatever the class. The risk of choosing class i is 1 minus its posterior. So: choose the most probable class if its posterior is above 1 − λ; otherwise reject.
- If λ were 0, rejecting would be free and we'd always reject. If λ were 1 or more, rejecting would cost as much as an error and we'd never do it. The idea only makes sense in between.

*Animation, slide S6-1 · A third option: reject*
- A sorting machine's reader screen, dark, under `scanlines`: the video's only scanlines. An envelope comes in from the top, and its postal code passes under the reader digit by digit. For each digit the screen shows the top posterior: *7: 0.97 → sort*, then *4: 0.52 → ?*
- The sure envelope slides right into a *sorted* bin. The unsure one slides down a side chute into a tray, where a blue hand takes it: *a person reads it*.
- Three loss chips set: *right: 0*, *wrong: 1*, *reject: λ*.
- A vertical meter on the screen has a threshold line at `1 − λ`, with a λ slider beside it.
  - At λ = 0 the line rises to the top and every envelope drops to the person.
  - At λ = 1 the line sinks to 0 and none does.
  - It settles at λ = 0.1, a threshold of 0.9.

**S6.2: Three regions**
- Back to the loss table, now with a reject that costs 1. Choose class 1 only when its posterior is above 9/10; choose class 2 only when class 1's posterior is below 1/5; between the two, reject.
- Around the boundary, where the classes are closest to a tie, there's now a band of doubt.
- The same idea can be chained: a cascade of deciders, each costlier and more accurate than the last, where each one passes its rejects to the next.

*Animation, slide S6-2 · Three regions*
- The loss table turns its page with `pageTurn`, the video's only page turn. The two-row table curls up from its bottom-right corner and reveals, underneath, the three-row table with *αᵣ: reject | 1 | 1*.
- The S5-4 risk plot returns, and a flat line at risk 1 draws across it. The lowest of the three lines at each p is traced over in teal as one bent path.
- The decision strip below gains a grey middle band: *class 2* below 1/5, *reject* from 1/5 to 9/10, *class 1* above.
- On the posterior curves, the band maps onto the input axis as a grey hatched strip around the boundary: *doubt*.
- On the cascade, three desks stand in a row, each larger than the last: *reader 1*, *reader 2*, *person*. One envelope passes from each to the next, labelled *costlier, more accurate*.

## S7. Discriminant functions (~2.0 min) *[§3.4, eq. 3.15, Fig. 3.1; Exercises 2 and 3]*

**S7.1: A score per class**
- Every rule so far has the same shape: give each class a score gᵢ(x), a **discriminant function**, and choose the class with the highest score.
- The score can be minus the risk, so the highest score is the lowest risk. Under 0/1 loss it can be the posterior. And since the evidence is the same for every class, it can just be likelihood times prior.

*Animation, slide S7-1 · A score per class*
- Three score curves over one input axis, marked *for example*: g₁ in amber, g₂ in teal, g₃ in green.
- Wherever a curve is not the highest, it dims to 30 %. Only the winning pieces stay bright, and the decision strip under the axis paints to match: the decision for every x.
- On the three forms, the curves relabel and reshape in turn: *minus the risk*, *posterior*, *likelihood × prior*. Between the last two they only rescale vertically, as the evidence divides out. The strip below never changes, and a small caption says so: *same decisions*.

**S7.2: Regions and boundaries**
- The scores divide the input space into **decision regions**, one per class: the inputs where that class's score wins. Between them run **decision boundaries**, where the top scores tie.
- With a reject option, a region of doubt can sit between the classes.

*Animation, slide S7-2 · Regions and boundaries*
- A plane with three classes' points, in the source's shapes (squares, triangles, circles), labelled *illustration*.
- The decision regions grow outward from each class's centre like crystals: the video's only growth. Each pixel takes its class's colour when a growth front reaches it, and the fronts stop where they meet. The regions come from the computed argmax; only the order of the reveal follows the distance from each centre.
- The lines where the fronts meet darken into the *decision boundaries*.
- Where every score is low, a grey patch stays unclaimed: *reject*.
- A probe point wanders across the plane and takes on each region's colour as it crosses.

**S7.3: Two classes, one function**
- With two classes, one function is enough: g(x) = g₁(x) − g₂(x). Choose class 1 if it's positive, class 2 otherwise. A two-class classifier is a **dichotomizer**; one for three or more classes is a **polychotomizer**.
- The two scores can also be compared as a ratio. The ratio of posteriors is the **likelihood ratio** times the ratio of priors: when the priors are equal, the likelihood ratio decides alone. Take logs and the product becomes a sum: the **log odds** is the log likelihood ratio plus the log prior ratio.

*Animation, slide S7-3 · Two classes, one function*
- Two curves, g₁ and g₂, over x. Their difference, `g(x) = g₁(x) − g₂(x)`, draws as a single curve that crosses zero. The area above zero shades amber, *choose class 1*, and the area below shades teal, *choose class 2*. Where the curve crosses zero, the two shadings meet edge to edge: the boundary, with no mark of its own.
- Two chips set: *dichotomizer: K = 2* and *polychotomizer: K ≥ 3*.
- The ratio form sets: `[p(x|C₁)/p(x|C₂)] × [P(C₁)/P(C₂)]`.
- On *take logs*, a `log` slides in front of each bracket, and the `×` turns 45° into a `+`: the video's only glyph rotation. The line now reads *log likelihood ratio + log prior ratio*.
- On *equal priors*, the prior ratio becomes 1 and its log 0, and that term fades away.

## S8. What goes with what (~2.6 min) *[§3.5 paragraphs 1–4, eqs. 3.16–3.18; Exercise 7]*

**S8.1: Rules from baskets**
- The same conditional probabilities have another use. An **association rule** X → Y says "people who buy X also buy Y". X is the **antecedent**, Y the **consequent**. Finding such rules in shopping data is **basket analysis**.
- Six baskets, for example: milk, bananas and chocolate; milk and chocolate; milk and bananas; chocolate; chocolate; milk and chocolate.

*Animation, slide S8-1 · Rules from baskets*
- A rule card `X → Y`, with two slots: *antecedent* and *consequent*.
- **The six baskets** (recurring element 5): six wicker baskets drawn in SVG, numbered 1–6, drop in from above into a row, each holding its items as small icons (milk carton, bananas, chocolate bar), exactly as listed.
- A milk icon slides into the X slot and bananas into the Y slot: *milk → bananas*.

**S8.2: Support, confidence, lift**
- **Support** is the share of all baskets holding both: milk and bananas, 2 of 6. It says whether the rule matters at all: a strong rule about three customers is worthless.
- **Confidence** is the share of baskets with X that also hold Y: P(Y|X). Milk → bananas, 2 of 4; bananas → milk, 2 of 2. Only half the milk buyers buy bananas, but everyone who buys bananas buys milk.
- **Lift**, also called interest, divides confidence by how common Y is anyway. Near 1, X and Y look independent; above 1, X makes Y more likely; below 1, less likely. A useful rule has confidence near 1 and well above Y's overall share.
- A company sets a minimum support and a minimum confidence and searches the database for every rule above both.

*Animation, slide S8-2 · Support, confidence, lift*
- **Support:** a bracket spans all six baskets, labelled *all baskets*. Baskets 1 and 3, which hold both milk and bananas, light up and the rest dim: *support = 2/6*.
- **Confidence:** the bracket's ends slide inward until it spans only the milk baskets, 1, 2, 3 and 6, while the others dim to 15 %: *2 of 4*. It then jumps to the two banana baskets for *bananas → milk*: *2 of 2*. This is the video's only narrowing bracket.
- **Lift:** a short ruler whose ticks are in units of Y's overall share, labelled *as common as usual = 1*. The confidence of *milk → bananas* lays against it as a bar and reads 1.5 units: *1.5 times as likely as usual*.
  - If the symmetry clause is kept (Appendix D), the rule card flips its arrow and the ruler still reads 1.5.
- On *minimum support and minimum confidence*, two dashed threshold chips clip onto the bracket.

**S8.3: Pause: milk and chocolate**
- *Pause beat 3.* Three of the four milk buyers also bought chocolate: confidence 3/4. Does buying milk make chocolate more likely?
- *After the pause:* five of the six customers bought chocolate anyway. The lift is 3/4 divided by 5/6: 0.9, slightly below 1. High confidence alone doesn't show a link; bananas → milk, with lift 1.5, does.

*Animation, slide S8-3 · Pause: milk and chocolate*
- **During the countdown:** the bracket sits over the four milk baskets, three of which hold chocolate, under the label *3/4*. The question sets beside it, and the ring runs.
- **Answer:** the bracket widens back to all six baskets, and five of them hold chocolate: *5/6*.
- The ruler re-scales to that baseline, and the 3/4 bar falls just short of the first tick: *lift 0.9*.
- Beside it, the *bananas → milk* bar runs past the first tick to 1.5.

## S9. Finding the rules (~2.2 min) *[§3.5 paragraphs 5–7; §3.6 Notes, paragraph 3; Exercise 9, corrected]*

**S9.1: Frequent itemsets**
- A real sales database is huge, so the rules have to be found in a few passes over it. **Apriori** does it in two steps. First, find the **frequent itemsets**: sets of items with enough support.
- The key fact: adding an item can never increase support. So a three-item set can be frequent only if all its two-item subsets are; if any subset isn't frequent, every superset can be skipped without counting.
- It works level by level: one pass for single items, then candidate pairs built from frequent items, then triples from frequent pairs, and so on. If the largest frequent itemset has n items, that's at most n + 1 passes.
- On the six baskets, with a minimum support of 2 baskets: every single item is frequent; milk with bananas and milk with chocolate are frequent; bananas with chocolate is not (1 basket), so the three-item set is never even counted. Two passes.

*Animation, slide S9-1 · Frequent itemsets*
- A lattice of itemsets, the video's only lattice: three single items on the bottom row, three pairs above them, and the triple at the top, joined by thin subset lines. A dashed bar marks *minimum support: 2 baskets (illustration)*.
- **Pass 1:** a counting cursor steps from basket to basket along the row, and each single item fills with its count: milk 4, bananas 2, chocolate 5. All three clear the bar and turn solid.
- **Pass 2:** the pairs fill: *milk + bananas* 2 ✓, *milk + chocolate* 3 ✓, *bananas + chocolate* 1 ✗ in rose.
- The triple's line to the failed pair turns rose. The triple shrinks to a point and vanishes: *pruned, never counted*.
- A pass counter stops at *2 passes*, and a caption reads *adding an item never raises support*.

**S9.2: From itemsets to rules**
- Second, turn each frequent itemset into rules by splitting it into antecedent and consequent. Start with one item in the consequent, keep the rules with enough confidence, then try moving more items across.
- Rules with more items in the consequent are more specific, and more useful. The same pruning works here. Moving an item from the antecedent to the consequent can never raise confidence. So a rule with two items in the consequent can be confident only if both of its one-item versions are.

*Animation, slide S9-2 · From itemsets to rules*
- The frequent pair *milk + chocolate* splits into two rule cards that slide apart, *milk → chocolate* and *chocolate → milk*, each showing its confidence against a dashed *minimum confidence 0.7 (illustration)* line: 3/4 ✓, 3/5 ✗.
- The same happens for *milk + bananas*: *bananas → milk* 1 ✓, *milk → bananas* 1/2 ✗.
- Then four abstract tiles, `A B → C D`, with the rule's confidence beside it. Tile C slides left across the arrow, making `A B C → D`.
- **A ratchet:** beside the confidence number, a ratchet wheel clicks one tooth forward as C moves left, and its pawl drops: confidence can only rise this way. This is the video's only ratchet.
- Slid back to the right, C turns the wheel the other way and the confidence falls, marked *can't rise*.

**S9.3: Association is not cause**
- A rule X → Y records that X and Y go together, not that X causes Y. Often a **hidden variable** explains it: people who buy baby food, diapers and milk together have, most likely, a baby at home. One hidden cause is a simpler explanation than three links among the items.
- By the late 2010s this had grown into **recommendation systems**. Picture a table of customers by items: huge and mostly empty, because each customer buys few of the items. But people don't shop at random. A few hidden factors, like having a baby, explain much of it, so a much smaller description captures the table.

*Animation, slide S9-3 · Association is not cause*
- Three item icons, *baby food*, *diapers* and *milk*, joined in a triangle by three grey links.
- A dashed node fades in above them: *baby at home (hidden)*. The three links dissolve, and three arrows draw down from the hidden node, one to each item: *one hidden cause instead of three links*.
- **The recommendation table:** a large customers × items grid, mostly empty with a few dots, labelled *illustration*.
- On *a few hidden factors*, the grid splits apart into a tall narrow strip (customers × 2 factors) and a short wide one (2 factors × items), with a × between them. The video's only factor split.
- The product of the two strips recombines as a faint ghost of the grid: *a much smaller description*. The first factor column is labelled *baby?*

## S10. Close (~0.8 min) *[§3.6 Notes, paragraph 1; S0 callback]*

**S10.1: Back to the coin**
- People have long looked for certainty in strange places: stars, crystal balls, coffee cups. Reasoning from evidence with probability is only a few hundred years old.
- The coin is still random to us. But the recipe is now clear: turn what you know into posteriors with Bayes' rule, weigh each choice by what its mistakes would cost, and when nothing is sure enough, say so and pass the case on.
- One line: **turn what you know into probabilities, weigh each choice by what its mistakes would cost, and when no choice is sure enough, say so.**

*Animation, slide S10-1 · Back to the coin*
- Stars, a crystal ball and a coffee cup's grounds, drawn in SVG, age into an old newspaper print under `halftone`, the video's only halftone. Its dots grow as the narration says *strange places*, then the print fades. A line sets: *probability: a few hundred years old*.
- **The coin** returns to the top of its arc with its **?** (recurring element 1).
- Around it, three small reminders gather in order:
  - the posterior column from S3-3, *Bayes' rule*;
  - the three-row loss table, *what mistakes cost*;
  - the grey doubt band, *say so*.
- The coin settles face up. Its face shows a probability instead of a side: *P(heads) ≈ 2/3*.
- The last line sets under it: *turn what you know into probabilities, weigh each choice by what its mistakes would cost, and when no choice is sure enough, say so.*

---

## Storyboard notes (2026-12-09)

**Built:** `storyboard/index.html` has 28 scenes in 11 chapters and 155 stills (one per narration cue, plus each scene's end state). The timeline is 17:53 estimated from the script, including chapter bumpers and the three 4-second pauses; the narration alone is about 17:19. The project is in `video/`, copied from *Between S and G*.
- The scenes are in `src/scenes/a–d.tsx`, and the narration with its `{cue}` marks in `src/script/p1–p3.mjs`.
- Every number shown on screen is computed in `src/motifs.tsx`, with asserts that stop the build if one is wrong. That covers the posteriors, the disease figures, the digit posteriors, the risk crossings at 2/3, 1/5 and 9/10, the boundary positions, the basket counts and lifts, and the Apriori levels.

**The five new effects** were test-rendered first, and all of them work in stills.
- `fisheye` is centred on the sick person's pixel in stills. It still has to be checked in the MP4, because `magnify` drifted vertically there.
- `pageTurn` shows whatever is underneath the turning page, so the three-row table sits on an opaque card beneath the two-row one.
- `halftone` at `dotSize` 1 dims the picture, so it only switches on above 1.5.

**Changes from the plan, made while building:**
- **S0202, the tug-of-war.** The rose error piece is the stretch of rope on the winning side of the flag. Its length is the loser's probability, which is 1 minus the larger one.
- **S0303.** The example hills give a high-risk posterior of 0.37, even though the likelihood favours high risk. A line points this out: the prior holds the posterior below one half.
- **S0304.** The million people are 1,000 violet squares and one amber one on a 730 px square, not literally one pixel per person. The label reads *the square: a million people*.
- **S0502.** The example losses are 4 and 2 with posteriors 0.4 and 0.6, giving risks 2.4 and 0.8. That keeps pause 2's 10 and 5 unseen until the pause.
- **S0503.** The table is three by three, with three classes, so the "real losses" can show six different off-diagonal values.
- **S0802 and S0803.** The baskets regroup: the selected group moves left and the rest dim and drop, so the bracket can narrow to baskets that aren't side by side (the milk baskets are 1, 2, 3 and 6).
- **S0903.** One line of counting was added (computed): 14 × 12 = 168 numbers, against 14 × 2 + 2 × 12 = 52.
- **S1001.** The coin lands showing `P(H) ≈ 2/3`.

**Narration:** pronunciation for TTS follows Appendix B. Symbols are spoken as words throughout ("class one", "lambda", "one minus its posterior"). The script never says "h i" or "N points".

## Appendix A: Facts to confirm or decide before building

All numbers were computed by script (`scratchpad/ml3/check.py`), with exact fractions.

1. **The coin estimate.** H H H T H T T H H: 6 heads of 9, so the estimate is 6/9 = 2/3. Predicting heads, the expected error is 1/3. This matches the source.
2. **The disease (Exercise 1).**
   - P(t = 1) = 0.99 × 10⁻⁶ + 10⁻³ × (1 − 10⁻⁶) = 0.001000989.
   - P(d = 1|t = 1) = 0.000989022, about 1 in 1,011. The source's 0.00098902 and "one in a thousand" are right.
   - Per million people: 0.99 sick positives and 999.999 healthy positives. The video says "about one" and "about a thousand".
   - Not used: a second independent positive test would raise it to about 0.495.
3. **The loss table (Exercise 4).** λ₁₁ = λ₂₂ = 0, λ₁₂ = 10, λ₂₁ = 5, where λᵢₖ is the loss of choosing Cᵢ when the truth is Cₖ.
   - R(α₁|x) = 10(1 − p) and R(α₂|x) = 5p, with p = P(C₁|x). Choose α₁ when p > 2/3. Checked at p = 1/10, 1/5, 1/2, 2/3 (a tie), 3/4, 9/10 and 19/20.
   - With a reject of loss 1: choose α₁ when p > 9/10 and α₂ when p < 1/5; reject between. This matches the source.
4. **Figure 3.2(b)'s caption** says the boundary "shifts toward the class that incurs higher risk when misclassified". That can be read either way. In the worked example, the boundary moves into C₁'s side: C₁'s region shrinks, because wrongly choosing C₁ is the expensive mistake. The video says it that way (S5.4) and does not use the caption's wording.
5. **Reject limits.** "If λ = 0, we always reject": a reject then costs nothing. The only exception is a tie when a posterior is exactly 1, and the video ignores it. "If λ ≥ 1, we never reject": correct, because the top posterior is at least 1/K, so its risk is below 1. The rule `choose Cᵢ if P(Cᵢ|x) > 1 − λ` was checked for λ = 1/10 (needs 9/10) and λ = 1/2.
6. **Eqs. 3.7–3.14** were checked against the page images: the 0/1-loss derivation R = 1 − P(Cᵢ|x), the reject risk Σₖ λ P(Cₖ|x) = λ, and the simplified rule 3.14. All correct.
7. **The six baskets (Exercise 7).**
   - The source's support and confidence are correct:
     - milk → bananas: 2/6, 2/4;
     - bananas → milk: 2/6, 2/2;
     - milk → chocolate: 3/6, 3/4;
     - chocolate → milk: 3/6, 3/5.
   - Lift is computed, not in the source:
     - milk → bananas and bananas → milk: 3/2;
     - milk → chocolate and chocolate → milk: 9/10.
   - Lift is symmetric, so it gives the same value in both directions. The video can say so in a clause (Appendix D).
8. **Apriori on the six baskets** (computed, minimum support 2 of 6).
   - Pass 1 finds milk (4), chocolate (5) and bananas (2) frequent.
   - Pass 2 counts the three pairs: {milk, bananas} = 2 and {milk, chocolate} = 3 are frequent; {bananas, chocolate} = 1 is not.
   - So {milk, bananas, chocolate} has an infrequent subset and is pruned without a pass. The largest frequent itemset has n = 2 items, and the run took 2 passes.
9. **"n + 1 passes" is an upper bound.** The source says "if the largest itemset has n items, we need a total of n + 1 passes". The last pass is needed only when some (n + 1)-item candidate survives pruning, and A.8 shows a run that stops at n. The video says "at most n + 1".
10. **Exercise 9's wording is backwards.** It says "as we move an item from the consequent to the antecedent, confidence can never increase", then asks to show confidence(ABC → D) ≥ confidence(AB → CD). That inequality says the opposite.
    - Moving C from the consequent (AB → CD) to the antecedent (ABC → D) can never *decrease* confidence, since conf(ABC → D) = s(ABCD)/s(ABC) ≥ s(ABCD)/s(AB).
    - Equivalently, moving an item from the antecedent to the consequent can never increase it.
    - The inequality was checked on 2,000 random transaction sets with no counterexample.
    - The source's rule-generation paragraph (two-item consequents need both one-item consequents confident) is right. S9.2 states the direction correctly.
11. **The Apriori citation.** The source cites Agrawal et al. 1996, a later survey chapter. The algorithm was published by Agrawal and Srikant in 1994. If a date appears on screen, it is 1994. The voiceover gives no names or dates.
12. **Mono glyphs.** In *Between S and G*, `x̄` in JetBrains Mono rendered with its macron detached. This video shows no combining marks in mono, so there is no `p̂`. The estimate is written `p ≈ 6/9`, and "the estimate of p" is in words.
13. **Dates.** The only dated claim is "recommendation systems are fast becoming one of the major application areas" (written ~2019). The video says "by the late 2010s".
14. **Low rank.** The source says the customer × item matrix "has small rank". Real ratings matrices are only approximately low-rank. The video says "a much smaller description captures it" and does not say "rank".
15. **People, on screen only, if at all:** Agrawal and Srikant (1994, Apriori). Duda, Hart and Stork, Omiecinski, Russell and Norvig, Newman, and Shafer and Pearl are not used.
16. **Illustrations not from the source.** Each is labelled on screen:
    - the coin's five hidden facts and the machine `f` (S0-1, S1-1);
    - the signpost (S0-2);
    - the loan form, its values and redactions (S2-1);
    - the tug-of-war values 0.8, 0.3 and 0.55 (S2-2);
    - the 100 customers with 20 % high-risk (S3-1);
    - the two income hills and the posteriors computed from them (S3-2, S3-3);
    - the million-pixel field (pause 1);
    - the ten digit priors and likelihoods for the handwritten 7 (S4-1);
    - the price tags and their lopsided pairs (S5-1);
    - the example posterior bar over the loss table (S5-2);
    - the "real losses" 2, 5 and 10 (S5-3);
    - the reader screen's posteriors 0.97 and 0.52, and λ = 0.1 (S6-1);
    - the three desks of the cascade (S6-2);
    - the three score curves (S7-1);
    - the three-class plane (S7-2, after the source's own picture);
    - the abstract A B C D tiles (S9-2);
    - the customer × item table and its two factors (S9-3);
    - the stars, crystal ball and coffee cup (S10-1);
    - the Apriori run's minimum support (2 baskets) and the minimum confidence 0.7 in S9-2. That threshold keeps milk → chocolate (3/4) and bananas → milk (1), and drops milk → bananas (1/2) and chocolate → milk (3/5).
17. **Exact things to compute by script before building:**
    - the posterior curves for the loss and reject pictures (two overlapping class posteriors along one input, as in Figure 3.2), with the boundaries at 1/2, 2/3, and 1/5 and 9/10 found numerically;
    - the disease grid counts;
    - the basket tallies, lifts and the Apriori levels (reusing A.7–A.8);
    - the K-class regions for the discriminant picture (S7.2), from three illustrative class densities, labelled as an illustration;
    - the million-pixel field for pause 1. Draw it into a `<canvas>` or a pre-made PNG, not as a million SVG elements. Seed the violet positions with exactly 1,000 healthy positives, keeping none within the fisheye's radius of the amber pixel;
    - the ten digit priors and the 7's likelihoods (S4-1), and the falling blocks' sizes (S5-2), from the example posterior bar.
18. **Effect checks for the storyboard.**
    - `fisheye` may share `magnify`'s difference in vertical origin between stills and the encoded video. Centre it on the amber pixel and check the MP4 frame, not just a still.
    - `pageTurn`, `scanlines`, `halftone` and `radialProgressivePixelate` are untested in our renderer. Test a still of each before building its scene.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Bayes, Bayes' rule | BAYZ | "Bayes", "Bayes' rule" (pretest the possessive) |
| Bernoulli | ber-NOO-lee | "Bernoulli" (pretest) |
| Apriori | ay-pree-OR-ee | "Apriori" (pretest; respell "ay-pree-oree" if it says "a priori" as Latin) |
| P(C\|x) | P of C given x | in words: "the probability of high risk, given the inputs" |
| p(x\|C) | the likelihood | "the likelihood"; not spelled as letters |
| αᵢ, λᵢₖ | alpha i, lambda i k | avoided in speech: "the loss of choosing class one when the truth is class two" |
| λ | lambda | "lambda" (only for the reject cost) |
| gᵢ(x) | g i of x | avoided in speech: "each class's score" |
| 10⁻⁶ | one in a million | "one in a million" |
| 0.00098902 | about one in a thousand | "about one in a thousand" |
| 2/3, 9/10, 1/5 | two thirds, nine tenths, one fifth | spelled |
| dichotomizer | dye-KOT-uh-mize-er | "dichotomizer" (pretest) |
| polychotomizer | polly-KOT-uh-mize-er | "polychotomizer" (pretest) |
| X → Y | X implies Y | "X, then Y" / "milk, then bananas" |
| 0/1 loss | zero-one loss | "zero-one loss" |
| K | K | "K classes" |

## Appendix C: Build plan

The Remotion pipeline of *Between S and G*:
- the project in `products/two-thirds-sure/video/`, copied from `products/between-s-and-g/video/` with `cp -cR`, and `.env` symlinked to the existing git-ignored key file;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v4 final), the STT check (`tools/stt.mjs`), render, `meta.mjs` and the thumbnail;
- a deck page, a viewer entry under Machine Learning → Chapter 3 (`viewer/catalog.py`, after Chapter 2), and a `VIDEO_INDEX.md` row.
- **Lessons carried over:**
  - Every raw `div` or `span` gets `color: C.text`.
  - No "illustration" badge at a plot's top-left, where the y-label and arrow sit.
  - No combining marks in mono.
  - Centre any magnify box on its subject.
  - Check full-size frames from the MP4, not only the contact sheet.

**Built (2026-12-09):** the per-slide animation pass: 28 slides, each with its animation under its beat. See the rules at the top and *Recurring elements*.

**Built (2026-12-09):** the storyboard: 28 scenes, 155 stills, 17:53 estimated. See *Storyboard notes*.

**Built (2026-12-09):** the video. Narration is Clyde on eleven_v4 (28 clips, 15:55); the timeline is 16:29. The STT check found only spellings (Bayes', "2010s" for "twenty tens") and one "were" read as "was". The MP4 is `out/two-thirds-sure.mp4`, hard-linked as `deck/video.mp4`, with chapters, `.srt`, `deck/captions.vtt`, a thumbnail, a viewer entry (Machine Learning → Chapter 3) and a `VIDEO_INDEX.md` row. Full-size frames from the first render showed:
  - the fisheye is centred on the sick person (no drift);
  - the posterior-curve labels were struck through by their own curves (S0504, S0602), so they now sit below the curves;
  - the S0602 table labels touched the card edge, and the cascade envelope sat on the person desk's border;
  - the S0703 axis "x" sat on the curve; the S0902 "can only rise" line reached the frame edge; "P(H) ≈ 2/3" overflowed the closing coin; the S0001 coin path ran through "direction".
  All were fixed and the video was re-rendered. Not uploaded or committed.

## Appendix D: Decisions

- **Title.** *Two Thirds Sure* is a working title, after the threshold in pause 2. Alternatives: *One in a Thousand* (the disease result); *The Cost of Being Wrong*; *Prior Times Likelihood*.
- **"Diapers" or "nappies".** Keep the source's "diapers", so the screen and voice agree.
- **Pause 1's framing.** Recommended: answer with the per-million count as well as the 0.00099, because the count is the part people remember. Alternative: the formula only (saves ~10 s).
- **Lift is symmetric.** Say so in one clause in S8.2, or not at all. Recommended: one clause, because it explains why milk → chocolate and chocolate → milk share 0.9.
- **Cascades (S6.2, last bullet).** Keep as one sentence, or cut. Recommended: keep the sentence; the source treats them only as an idea (Exercise 5, unsolved).
- **Optional asides** (each ~15 s):
  - the coin game (Exercise 6): heads wins nothing, tails wins $5. The expected win is $2.50, and $250 when the prize is $500. The source gives no answer; it is about risk and utility, which the source leaves to further reading;
  - Exercise 11's four cases, high or low support crossed with high or low confidence, as a 2 × 2 of tiny basket sets;
  - Exercise 10's ratings as a hint toward recommendations.
- **Length.** About 17–18 minutes narrated. If time is short, cut in this order:
  1. S9.3's second bullet, on recommendation systems (~25 s);
  2. S6.2's cascade sentence (~10 s);
  3. S7.3's log-odds sentence (~15 s);
  4. S5.1's second bullet (~8 s);
  5. S9.2's pruning paragraph, keeping the first bullet (~25 s);
  6. S1.1's second bullet (~15 s).
- **Exercises used:**
  - 1 → pause 1;
  - 2 and 3 → S7.3;
  - 4 → pause 2 and S6.2;
  - 7 → S8.1–S8.3 and pause 3;
  - 9 → S9.2, corrected.

  Not used: 5 (named in S6.2 as an idea), 6, 8, 10, 11 (optional asides).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Chapter opening summary | S0.2 (in passing) |
| §3.1 statistics vs computer science; data from an unknown process modelled as random | S0.2, S1.1 |
| §3.1 the coin: hidden knowledge, x = f(z), random variable | S0.1, S1.1 |
| §3.1 Bernoulli, P(X = 1) = pₒ, predict the likelier, error = 1 − p of choice, the fair coin | S1.2 |
| §3.1 estimating pₒ from a sample, the nine tosses, 6/9 | S1.3 |
| §3.2 credit scoring, income and savings, hidden factors, C conditioned on x, eq. 3.1, error 1 − max | S2.1–S2.2 |
| §3.2 Bayes' rule eq. 3.2: prior, class likelihood, evidence eq. 3.3, posterior; posteriors sum to 1 | S3.1–S3.3 |
| §3.2 "in later chapters we estimate P(C) and p(x\|C)" | S3.3 (as "a separate problem", no forward reference) |
| §3.2 K classes, eqs. 3.4–3.6, digit recognition, Bayes' classifier | S4.1 |
| §3.3 unequal costs (loan, medical diagnosis, earthquake prediction) | S5.1 |
| §3.3 actions, loss λᵢₖ, expected risk eq. 3.7, min-risk rule eq. 3.8 | S5.2 |
| §3.3 0/1 loss eq. 3.9, risk = 1 − posterior, rarely symmetric | S5.3 |
| §3.3 reject: postal codes, eq. 3.10, risks 3.11–3.12, rules 3.13–3.14, λ = 0 and λ ≥ 1, human vs machine, cascades | S6.1–S6.2 |
| §3.4 discriminant functions eq. 3.15, three forms, decision regions and boundaries, Fig. 3.1 | S7.1–S7.2 |
| §3.4 two classes, g = g₁ − g₂, dichotomizer, polychotomizer | S7.3 |
| §3.5 association rules, antecedent, consequent, basket analysis | S8.1 |
| §3.5 support, confidence, lift eqs. 3.16–3.18; minimum support and confidence; lift ≈ 1 for independence | S8.2 |
| §3.5 more than two items, Apriori: frequent itemsets, pruning, passes, hash table | S9.1 (the hash table is not mentioned) |
| §3.5 Apriori: rules from itemsets, moving items to the consequent | S9.2 |
| §3.5 association is not causation; hidden variables, "baby at home" | S9.3 |
| §3.6 Notes: stars, crystal balls, coffee cups; probability a few hundred years old | S10.1 |
| §3.6 Notes: Russell and Norvig on utility, Shafer and Pearl | not used |
| §3.6 Notes: association rules on web sites; efficient implementation | S9.3 (in passing) |
| §3.6 Notes: recommendation systems, the sparse low-rank matrix, hidden factors | S9.3 |
| Exercise 1 (disease), with solution | pause 1 |
| Exercises 2 and 3 (likelihood ratio, log odds), with solutions | S7.3 |
| Exercise 4 (loss table, reject), with solution; Fig. 3.2 | pause 2, S6.2 |
| Exercise 7 (six baskets), with solution | S8.1–S8.3, pause 3, S9.1 |
| Exercise 9 (confidence monotonicity) | S9.2 (corrected, A.10) |
| Exercises 5, 6, 8, 10, 11 | not used, or optional asides (Appendix D) |
| References | not used |
