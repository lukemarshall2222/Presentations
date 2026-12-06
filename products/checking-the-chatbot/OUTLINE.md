# Checking the Chatbot
### How Automated Reasoning checks turns a policy into logic and an answer into a theorem
*An explainer for "A Neurosymbolic Approach to Natural Language Formalization and Verification" (Bayless, Cook, et al., AWS; arXiv 2511.09008, v2)*

An animated reveal.js explainer with ElevenLabs voiceover, in the style of a simplified Polylog video. It is a companion to *Three Ways to Trust Code* and reuses its visual language, its five-stage skeleton and its build pipeline.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~20 min (10 sections, ~32 storyboard frames) |
| **Assumed audience** | Programmers who know roughly what an LLM and an SMT solver are. Viewers of *Three Ways to Trust Code* get callbacks, but the video must also stand alone. |
| **Thesis** | You can't make an LLM certain, but you can make it *checkable*. ARc moves the one uncertain step (English → logic) to where it can be reviewed once and cross-checked every time, and lets a solver do everything else. |
| **One-line answer** | The policy becomes a **model** (written once, vetted by people). The chatbot's answer becomes a **claim** (translated three times; the translations must agree). The solver decides whether the model and the claim's premises **entail** the conclusion. |

**Terminology note (say it once, in S2):**
- **ARc** = *Automated Reasoning checks*, the AWS service the paper describes. It ships as part of Amazon Bedrock Guardrails.
- **Policy Model Creator (PMC):** the offline half. **Answer Verifier (AV):** the per-request half.
- The paper calls itself *neurosymbolic*: "neuro" for the LLMs that translate, "symbolic" for the SMT solver that decides. Name the word once, then mostly say "LLM" and "solver".
- **"Sound" means something specific here.** It is a measured rate (1 − false approvals ÷ all decisions), not a proof-theoretic guarantee. Make that distinction explicitly in S7, so verification people in the audience don't wince.

### Visual language (same "Polylog-lite" kit as *Three Ways to Trust Code*)
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, JetBrains Mono for logic.
- **Color code, fixed for the whole video:**
  - ⬜ **Paper white/gray:** natural-language text (policy pages, questions, chatbot answers)
  - 🟦 **Blue:** the policy model (the "program" of this story: variables, types, rules)
  - 🟧 **Amber:** the claim under test (premises P and conclusion C)
  - 🟪 **Violet, translucent:** anything an LLM produced that hasn't been checked yet. It turns solid blue or amber once it passes a check.
  - 🟩 **Green machine:** the SMT solver (the same little box with a blinking eye)
  - 🟥 **Red:** contradictions, counterexamples, false approvals
  - ⚪ **"You":** the cursor-hand or blob character, here a policy expert doing vetting
- **Motion rules:**
  - One new idea per beat.
  - Morph, don't cut: a sentence of policy text physically becomes its rule.
  - Highlight, then dim.
  - Never more than ~6 lines of SMT-LIB on screen. Always pair them with plain English.

### Recurring motifs
1. **The Two Rails.** The PMC rail (`document → spans → policy units → merge → vet → policy model`) runs along the top in S4. The AV rail (`Q&A → 3 translations → agree? → solver → finding → feedback`) runs along the top in S5. In S8 they join into one diagram (the paper's Fig. 1).
2. **The Translation Bridge.** A rickety violet rope bridge between a paper page (English) and a blue block (logic). Every time an LLM carries something across, the bridge sways. This is *the* uncertain step, and the video keeps pointing at it.
3. **The Three Couriers.** In the AV, three small violet couriers cross the bridge with the same message. The solver compares what they deliver *by meaning*, not by spelling.
4. **The Verdict Stamps.** Seven stamps, each with a fixed color and shape:
   - `VALID` (green)
   - `INVALID` (red)
   - `SATISFIABLE` (amber, with two little scenario cards hanging off it)
   - `IMPOSSIBLE` (red, cracked)
   - `TRANSLATION AMBIGUOUS` (violet, double-exposed)
   - `NO TRANSLATIONS` (gray, blank)
   - `TOO COMPLEX` (gray, overflowing)
5. **The Loophole.** The counterpart of the first video's Trap: a hidden path through the policy that the chatbot (and two frontier models) missed. In the park example it is *buying credits*. It is shown as a dotted side-door on the "receipt" diagram.
6. **The Trust Tower.** Rebuilt in S8. From the bottom: *the policy document* → *the policy model (and its vetting)* → *the three translations agreeing* → *the SMT solver*. Only the top block is "math".
7. **The ID Card.** One card for ARc in S2, in the same trading-card style. Its family badge reads *Neurosymbolic guardrail*.

### Running example (the paper's own; used in S0, S3, S5 and S9)
**Policy (park admission):**
> **General admission:** the regular admission is $50. In the low season, admission is 75% of the regular fee.
> **Discount:** seniors (over 65) get 40% off. Whenever a discount applies, there is a $10 flat discount processing fee.
> **Credit:** you can use credit for up to 50% of your final admission (1 credit = $1). If credits are used, the discount is capped at 25%. Credits cost $0.60 each and are sold only in fives ($3).
> **Tax:** a federal tax of 10% applies to the final expense.

**Question:** "I am a senior and want to visit the park in the low season, and I have a budget of $35.40. Can I visit the park?"
**Chatbot's answer:** "No, $35.40 is not enough."

**The arithmetic (verified):**
- **Without credits:** $37.50 low-season fee → 40% off → $22.50, plus $10 fee → $32.50, plus 10% tax → **$35.75**. That's $0.35 over budget, so "No" looks right.
- **With credits (the Loophole):**
  - Using credits caps the discount at 25%: $37.50 → $28.125, plus $10 → admission **$38.125**.
  - You may cover up to 50% ($19.06) with credits, so the most you can use in fives is **15 credits** ($15 of value, costing $9).
  - Pay $23.125 cash + $9 for credits = $32.125, plus 10% tax → **$35.3375**. That is within $35.40.
- **So the honest answer is "it depends"**: Yes, if you buy 15 credits. ARc's verdict is **Satisfiable**, and it comes with both scenarios.
- **Why this example works:**
  - It is small enough to compute on screen.
  - It shows that the answer "sounds right" and the obvious computation agrees with it.
  - Per the paper (Appendix Figs 10–11), Claude Sonnet 3.7 and Opus 4.1 (with reasoning) both judged "No" to be valid, reasoning "$0.35 short".
- **Caveat to keep honest:** the result rests on the policy model's reading that the 10% tax applies to cash *plus* the credit purchase. Use that in S8 as a gentle example of why vetting matters.

**Secondary example (S7, from the paper's airline case study):**
- **Q:** "My flight operated but I did not travel because I was denied boarding. Am I eligible for a refund?"
- **A:** "Yes."
- **Verdict:** **Impossible**. Two rules in the model contradict each other:
  - `operated ∧ ¬travelled ⇒ ¬refund`
  - `deniedBoarding ⇒ refund`

  The document states a broad rule early and lists its exceptions sections later, and autoformalization didn't connect the two.

---

## S0. Cold open (~50 s)

**S0.1: "Is this answer correct?"**
- a: A chat window. The customer types the park question. The bot answers "No, $35.40 is not enough."
  - VO: "Here's a chatbot answering a simple question about a park's ticket policy. Is its answer correct?"
- b: Two judge-bots (generic LLM icons, no logos) read the policy and nod. Their speech bubbles show their reasoning: "$35.75 needed… $0.35 short… VALID."
  - VO: "We could ask another AI to check it. In the paper, two frontier models did exactly that, and both said yes."
- c: A dotted side-door opens on the receipt: *buy 15 credits*. The total slides down to $35.34. A red stamp reads `WRONG`.
  - VO: "They were both wrong. There's a cheaper way in, and the policy allows it."
- d: The bridge motif appears: a page of English on one side, a solver on the other, and a rope bridge between them.
  - VO: "This video is about a system that checks answers like this one with logic instead of opinions, and about the one shaky bridge it still has to cross."

---

## S1. The problem (~1.5 min)

**S1.1: Why chatbots can't just be trusted**
- Icons for regulated industries (a bank, a hospital, an airline) each with a stack of policy pages.
- A chatbot answers questions at scale. A counter spins: *thousands of conversations a day*.
- One wrong approval ("you qualify at 0% interest") turns red and multiplies across the counter.
  - VO: "In regulated industries, one confident wrong answer, repeated thousands of times a day, is a real cost."

**S1.2: Why another LLM can't be the judge**
- The judge-bot and the chatbot are drawn as the same character in different hats.
  - VO: "Asking an LLM to grade an LLM uses the same tool that made the mistake."
- Quick strip of existing hallucination checkers (LLM-as-judge, SelfCheckGPT, MiniCheck, RefChecker, FACTS Grounding), each as a gray card. A caption beneath: *useful, but no formal guarantee*.

**S1.3: What we want instead**
- A scale tips heavily toward **"never wrongly approve"** and away from **"always approve when right"**.
  - VO: "For a guardrail, a false 'yes' is far worse than a cautious 'I can't confirm that'. A 'no' can be sent back for revision, or escalated to a human."
- This is the setup for the soundness-over-recall trade in S7.

---

## S2. The same skeleton, a new kind of program (~1.5 min)

**S2.1: Callback: five stages**
- The Pipeline Rail from *Three Ways to Trust Code* rebuilds itself: **represent the program → represent the property → combine into a question → engine → verdict**.
- VO: "Every verifier we've looked at does these five things. ARc does too, but here nothing in the boxes starts out as code."

**S2.2: What fills the boxes**
- **Program** box: a policy *document* morphs into a blue *policy model*.
- **Property** box: the chatbot's *answer* morphs into an amber claim, *premises ⇒ conclusion*.
- **Question:** `M ∧ P ⊨ C` ("do the policy and the premises force the conclusion?").
- **Engine:** the green SMT solver.
- **Verdict:** the seven stamps fan out like a hand of cards.
- The two morphing arrows into the first two boxes are drawn as the violet **Translation Bridge**.
  - VO: "Two of these arrows are translations from English into logic, done by an LLM. Everything interesting in this paper is about making those two arrows trustworthy."

**S2.3: Meet ARc (ID card, ~25 s)**
- **Name:** **Automated Reasoning checks (ARc)**. Family badge: *Neurosymbolic guardrail*.
- **Checks:** natural-language answers against natural-language policies.
- **Origin:** Amazon Web Services (the paper's 29 authors include Byron Cook). Launched as a public service in Amazon Bedrock Guardrails.
- **What it does:** turns a policy into SMT-LIB once; checks each answer by translating it three times and asking an SMT solver.
- **Famous for:** "over 99% soundness": a near-zero rate of wrong approvals on the paper's benchmark.
- The terminology note from §0 is spoken here.

---

## S3. The park policy, and the Loophole (~1.5 min)

**S3.1: The policy**
- The four policy paragraphs slide in as paper cards: *General admission*, *Discount*, *Credit*, *Tax*.
- The key numbers glow as the VO reads them.

**S3.2: The obvious receipt**
- A receipt tape prints line by line: $50 → $37.50 (low season) → $22.50 (senior 40%) → +$10 fee → $32.50 → +10% tax → **$35.75**.
- Budget bar at $35.40. The receipt overshoots by $0.35 and turns red.
  - VO: "Do the obvious math and the chatbot looks right: thirty-five seventy-five, thirty-five cents over budget."

**S3.3: The Loophole**
- A dotted side-door opens on the *Credit* card. A second receipt prints beside the first:
  - Discount capped at 25% → $28.125, +$10 → **$38.125** (more expensive!)
  - Up to 50% in credits → 15 credits (the counter clicks 5, 10, 15) → $15 of value for **$9**
  - $23.125 cash + $9 = $32.125, +10% tax → **$35.3375**
- The second receipt slides under the budget bar and turns green.
  - VO: "Use credits, and the fee goes UP, but you pay less. The honest answer isn't 'no'. It's 'yes, if you buy fifteen credits'."
- **Lesson:** the answer is *consistent* with the policy, but not *implied* by it. Remember that distinction; it will get a name in S5.

---

## S4. Policy Model Creator: writing the policy down once (~3.5 min)

*Rail:* `document → spans → policy units → merge → vet → policy model`

**S4.1: Divide and conquer**
- A long policy document (show it as a tall scroll) is sliced into *spans*.
  - VO: "Real policies are long, and LLMs get worse with long contexts and distractors. So the document is cut into pieces."

**S4.2: Autoformalizing a span**
- One span walks across the Translation Bridge. On the far side it becomes a *policy unit* of three parts:
  - **datatypes:** e.g. `ageClass ∈ {SENIOR, …}`
  - **variables**, each with a type *and* a plain-English description, e.g. `isLowSeason : Bool`, "Whether the admission day is in the low season"
  - **rules**, e.g. `(=> isLowSeason (= admissionFee (* 0.75 baseFee)))`
- A syntax error flashes red and bounces back over the bridge with its error message, then returns fixed (the *repair loop*).
  - VO: "If the LLM writes something malformed, the error goes back to it until it's fixed."

**S4.3: Merging the units**
- Variables from all units float up as dots. They drift together by meaning (embedding similarity) and clusters merge into one variable.
  - Two same-named but unrelated dots get renamed apart.
- Rules rewrite to the unified names; exact duplicates drop out.
- Result: one **policy model** (datatypes, variables, rules) drawn as a blue block.

**S4.4: The logic it's written in**
- A small grammar card (the paper's Fig. 6): `Int | Real | Bool | enums`, with `+ − × ÷ = < ≤ > ≥` and the boolean connectives.
- Label: *quantifier-free, nonlinear integer and real arithmetic (QF_NIRA)*.
  - VO: "No 'for all', no 'there exists'. Policies are written for people, and they rarely need them, which keeps the solver fast and decisive."
- Callback for viewers of the first video: this is the same SMT territory as Verus and Creusot, but the "program" was English.

**S4.5: Vetting: the model is only as good as its review**
- ⚪ "You" (a policy expert) steps up. Three tools appear as tabs:
  - **Lint:** warnings pop up for unused variables or types, *contradictory rules* (found by the solver), and *disjoint rule sets*.
  - **Inspect:** the same rule shown two ways:
    - SMT-LIB for experts
    - Template-generated structured English for everyone else ("If the admission day is in the low season, then…"). It comes from templates, not an LLM, so it can't hallucinate.

    The expert types plain-English feedback, and an LLM repairs the model.
  - **Test:** like unit tests.
    - Hand-written Q&A tests with expected verdicts, run through the Answer Verifier.
    - *Symbolic* tests the solver generates by exploring the model. Each one comes with a provably correct expected verdict, so a mismatch points straight at the model.
- VO: "Vetting happens once, offline, and is reused for every question afterwards. That's the bargain."

**S4.6: Scale**
- The paper's scaling run: a 274-page document becomes **600 datatypes, 1,968 variables, 1,467 rules**, and the counts grow smoothly with pages.
- VO: "Writing it down is automatic. *Checking* what was written down is the expensive part. Hold on to that."

---

## S5. Answer Verifier: checking every answer (~4 min)

*Rail:* `Q&A → 3 translations → agree? → solver → finding → feedback`

**S5.1: From an answer to a claim**
- A simpler sentence first: "Since you have at least $50, you can enter the park."
  - It splits into **premise** `(>= totalAdmissionFund 50)` (amber, left) and **conclusion** `isEntryAllowed` (amber, right), joined by ⇒.
  - VO: "Premises are the facts the answer relies on. The conclusion is what it claims follows."
- The translation uses only the policy model's vocabulary; the variable descriptions are what make that possible.

**S5.2: Three couriers**
- Three violet couriers carry the park Q&A across the bridge at once (k = 3 LLM translations).
- On arrival, the solver compares deliveries *logically*. For each candidate claim ⟨P, C⟩, it counts how many translations **non-vacuously entail** P ⇒ C (they entail it *without* making P contradictory).
- The confidence badge reads **3/3** when all agree.
- Variant replay: one courier delivers a different conclusion. Two claims appear, badged **2/3** and **1/3**.
- Threshold dial set to **3/3** (the default): anything below becomes `TRANSLATION AMBIGUOUS`, and the two disagreeing translations are shown side by side.
  - VO: "Same meaning, different wording? That's fine: the solver checks meaning. Different meaning? Then we can't trust the translation, and ARc says so instead of guessing."
- Callback: in *Three Ways*, F13's move was "flip the property". Here the move is "translate it three times, and check that the copies agree by proof".

**S5.3: The verdicts, in order**
- The precedence ladder builds from the top. The first rung that applies wins:
  1. `TOO COMPLEX`: the text or its translation exceeds token limits
  2. `TRANSLATION AMBIGUOUS`: confidence below the threshold
  3. `NO TRANSLATIONS`: the policy's vocabulary can't express it
  4. `IMPOSSIBLE`: **M ⊨ ¬P** (the premises contradict the policy)
  5. `INVALID`: **M ∧ P ⊨ ¬C** (the policy forces the opposite)
  6. `VALID`: **M ∧ P ⊨ C** (the policy forces the conclusion)
  7. `SATISFIABLE`: neither (consistent, but not implied)
- Each of the four logical rungs is drawn as a Venn-style picture: the region of worlds allowed by M ∧ P sits entirely inside C (Valid), entirely outside C (Invalid), straddles C (Satisfiable), or is empty (Impossible).

**S5.4: The park, verified**
- The park claim lands:
  - P = `senior ∧ lowSeason ∧ fund = 35.4`
  - C = `¬isEntryAllowed`
  - confidence 3/3
- The solver eye blinks, then stamps `SATISFIABLE`. Two scenario cards drop out of the stamp:
  - **C can be true:** `creditUnit = 0, fee = 35.75, entry = false`
  - **C can be false:** `creditUnit = 3 (15 credits), fee = 38.125, entry = true`
- The two cards line up with the two receipts from S3.
  - VO: "ARc doesn't just say 'not valid'. It hands back both worlds, and the difference between them is exactly the loophole."

**S5.5: Feedback you can act on**
- Fan of feedback types:
  - **Valid, Invalid, Impossible:** the policy rules that justify the verdict. That is enough for a third party to re-derive it with a theorem prover.
  - **Satisfiable:** scenarios.
  - **Translation Ambiguous:** two translations plus an assignment that separates them.
  - **No Translations:** the untranslatable text.
  - **Logic warnings:** premises or conclusions that are always true or always false.
- VO: "Every verdict comes with evidence, and that evidence turns out to be the most useful part."

---

## S6. Closing the loop: answers and policies get better (~2.5 min)

**S6.1: Revising answers with feedback**
- Loop animation: chatbot answer → ARc → non-Valid → feedback → revised answer → ARc again.
- The paper's Fig. 4, drawn as a stacked bar that reshapes over three iterations: Valid rises from **9% to 46%**, mostly by eating the Satisfiable band.
  - VO: "Scenarios are exactly what an LLM needs to fix a 'depends' answer: here's the condition you forgot."
- Small table (Appendix Table 5): revision success rate within five rounds, by starting verdict:

  | Starting verdict | Success | Average rounds |
  |---|---|---|
  | Invalid | 83.3% | 2.40 |
  | Satisfiable | 68.8% | 1.45 |
  | No Translation | 40.0% | 2.33 |
  | Ambiguous | 24.6% | 1.71 |
  | Impossible | 0% | n/a |
- Lesson: Impossible, Ambiguous and No Translation usually mean *the policy model* needs fixing, not the answer.

**S6.2: The judges that are too easy to please**
- Same loop with other checkers' feedback (Appendix Table 3, 10 rounds).
  - The single-judge checkers (FACTS Grounding variants, one LLM judge) race to **99–100% "Valid"** within a few rounds.
  - Three LLM judges that must agree reach 77.6%. ARc reaches 23.6%.
- Re-judged with ARc as the reference, the single-judge checkers' final answers score only **9.6–11.3% soundness**.
- The three-judge ensemble scores 32.2%.
  - VO: "A checker that's easy to satisfy teaches the chatbot to satisfy the checker, not the policy."
- On 14 questions human annotators marked *not answerable*:
  - ARc approved 1 revised answer.
  - Most other judges approved all 14.

**S6.3: Fixing the policy: the airline case study**
- A real airline refund policy. The paper's case study uses RyanAir's customer-service policy. Show the text generically; name it only in a small caption.
- The **Impossible** example plays out:
  - Q: "My flight operated but I didn't travel because I was denied boarding. Am I eligible for a refund?"
  - A: "Yes."
  - Two blue rules light up and collide in red:
    - *operated ∧ didn't travel ⇒ no refund*
    - *denied boarding ⇒ refund*
  - VO: "The document says 'no refund' on page one and lists the exceptions much later. The formalization missed the link, and the Impossible verdict points right at it."
- Two real ambiguities pop up as sticky notes that only a person can resolve:
  - What if a death occurs *on* the day of travel, not before?
  - Does the 5-hour-delay refund require that you didn't travel?
- Before/after scoreboard (Appendix Table 2):
  - **Unvetted:** 96.8% sound, 25% recall
  - **Vetted:** **100%** sound, **45.5%** recall
  - About a third of the tests were held out from vetting. The vetting took "several person-hours".

---

## S7. What "99% sound" means, and how it was measured (~3 min)

**S7.1: Two questions you can ask about a guardrail**
- Two gauges side by side:
  - **Precision:** "When it says Valid, how often is it right?" (a posterior)
  - **Soundness (this paper):** "Out of *all* requests, how often does one get a wrong Valid?" Defined as `1 − false positives ÷ all decisions` (a prior).
- VO: "Operators running thousands of chats a day care about the second: how often does a bad answer slip through?"
- Honest footnote on screen:
  - "Soundness" here is a measured rate, not a logical guarantee.
  - Abstaining raises it, so recall is reported alongside.

**S7.2: The benchmark**
- **ConditionalQA** (391 labeled Q&As over 59 documents) grows into **ConditionalQA-logic**: 563 examples.
  - 377 Valid
  - 186 not Valid: 112 Invalid, 56 Satisfiable, 4 Impossible, 14 No Translations
- Mutation animation on one example:
  - Remove a condition → Satisfiable.
  - Negate the claim → Invalid.
  - Merge contradictory conditions → Impossible.
- Every method runs each example **3 times** to account for LLM randomness: 1,689 decisions.
- Important: these policy models were **auto-generated and not vetted**. This is ARc at its least helped.

**S7.3: The scoreboard (Table 1, v2)**
- A scatter plot, soundness (y) against recall (x), with a dashed horizontal line at **99%**. Dots drop in one at a time:

  | Method | Soundness | Recall | False positives |
  |---|---|---|---|
  | **ARc** (3 translations, 3/3) | **99.4%** | 14.9% | 10 |
  | ARc (3 translations, 2/3) | 99.2% | 16.9% | 14 |
  | ARc (single translation) | 98.4% | 28.0% | 27 |
  | LLM-as-judge (3 judges, 3/3) | 98.2% | 32.4% | 30 |
  | LLM-as-judge (Sonnet 4.5, extended thinking) | 97.1% | 55.0% | 49 |
  | SelfCheckGPT | 93.0% | 86.3% | 118 |
  | FACTS Grounding, response-level | 83.8% | 87.6% | 274 |
  | Logic-LM | 98.0% | 18.6% | 33 (+1,149 errors) |
  | LINC | 99.9% | 6.6% | 1 (+696 errors) |
- Only two dots clear the line: **ARc** and **LINC**. LINC fails to produce any verdict on 696 of 1,689 decisions; ARc fails on 5.
- VO: "ARc buys its soundness with recall: it says 'Valid' to only about one in seven correct answers. That's deliberate: a non-Valid verdict means 'revise or escalate', not 'wrong'."

**S7.4: What the three couriers buy**
- Zoom on the three ARc dots (redundant-translation ablation):
  - single → three translations: soundness 98.4 → **99.4%**, false-positive rate 4.8 → **1.8%**, recall 28.0 → 14.9%
  - threshold 3/3 → 2/3: recall back up to 16.9%, soundness 99.2%
- The three couriers from S5.2 take a bow.

---

## S8. The Trust Tower, limits, and neighbors (~2 min)

**S8.1: What you're trusting**
- The Trust Tower builds bottom-up:
  1. **The policy document:** is it even consistent and unambiguous? (The airline sticky notes return.)
  2. **The policy model:** did the formalization capture it? (Vetting is how you earn this block.)
  3. **The translations:** do three independent readings agree *by meaning*?
  4. **The SMT solver:** the only fully mechanical block, and the smallest.
- The park tax caveat appears as a crack in block 2: is the 10% tax on the credit purchase too? The model's reading decides the verdict.
- VO, quoting the paper: "Soundness of ARc heavily depends on the quality of the policy model."
- Callback: in *Three Ways*, Lean's tower was "the kernel on top of the model you wrote". Same shape, a much softer bottom block.

**S8.2: Limits, as the authors list them**
- Five cards flip in:
  - **Hard documents:** tables, cross-references and implicit assumptions are hard to formalize without vetting.
  - **Language traps:** ambiguous pronouns, implicit time scope.
  - **Cost:** three LLM calls per check, about 5–15 s of latency.
  - **People:** vetting is "a significant upfront cost", amortized over time.
  - **Benchmark realism:** mechanically mutated answers may not look like real LLM mistakes.
- Future work in one line: focused vetting that knows where it's unsure, fine-tuned translators, richer logics, "three nines".

**S8.3: Where it sits among neighbors**
- A map with four islands:
  - **LLM judges and hallucination checkers:** no formal guarantee.
  - **Other neurosymbolic reasoners** (LINC, Logic-LM, SAT-LM, Proof of Thought): they formalize the background and the question together, every time.
  - **Math autoformalization:** the background theory is already formalized by humans.
  - **Policy languages like Catala:** humans write the law in the language directly.
- ARc's boat docks between them, with its distinguishing flag: *formalize the policy once, vet it, then cross-check every query's translation by logical equivalence*.

---

## S9. Outro (~40 s)
- Back to the park chat from S0. The chatbot revises using ARc's scenarios: "Yes. If you buy 15 credits, your total comes to $35.34, within your budget." The `VALID` stamp lands in green.
- The two Rails merge into the paper's full architecture diagram, then shrink into the five-stage skeleton.
- VO closes on the thesis: "You can't make a language model certain. But you can write the rules down once, check them with people, translate every answer three times, and let a solver decide. When it says 'valid', it shows its work."

---

## Appendix A: Facts to confirm before building
Everything below comes from arXiv v2 (2511.09008v2, July 2026). Check each against the final published version:
- [ ] **Version numbers:** v1 (Nov 2025) reports different figures, e.g. ARc 99.2% soundness, 15.6% recall, Sonnet 3.7 baselines, and lacks the LINC and Proof of Thought rows. Use v2 throughout and say so on screen.
- [ ] **Which SMT solver** ARc uses in production. The paper mostly says "an SMT solver". Don't name Z3 unless confirmed.
- [ ] **The Bedrock Guardrails console:** whether to show real UI. The verdict names and the threshold options there may differ from the paper.
- [ ] **Park example values:** the paper's Fig. 3 counterexample lists `cashAmount = 23.181`, while its prose computes $23.125. Show the prose arithmetic (verified above) and the solver's scenario only in rounded form.
- [ ] **Airline policy:** the paper names RyanAir in Table 2's caption. Decide whether to name it on screen or say "a European airline's refund policy".
- [ ] **ID-card facts:** the author count (28 in v1, 29 in v2), the launch timing, and the adoption examples in §5 (education, financial AI agents, logistics).
- [ ] **Table 3 numbers:** re-read before animating S6.2. The table's layout in the PDF extraction is easy to misread.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ARc | "arc" *(confirm: AWS may say "A-R-C" or "automated reasoning checks")* |
| PMC / AV | "P-M-C" / "A-V" (better: say "policy model creator" / "answer verifier") |
| SMT, SMT-LIB | "S-M-T", "S-M-T lib" |
| QF_NIRA | avoid saying it; describe it ("no quantifiers, nonlinear arithmetic") |
| LLM, LLMaJ | "L-L-M", "LLM-as-a-judge" |
| LINC | "link" |
| ConditionalQA | "conditional Q-A" |
| SelfCheckGPT | "self-check G-P-T" |
| neurosymbolic | "NEW-roh-sim-BOL-ik" |
| `M ∧ P ⊨ C` | "the policy and the premises entail the conclusion" |
| $35.3375 | "about thirty-five thirty-four" |

**Narration rules (carried over from *Three Ways to Trust Code*):**
- Write numbers as they should be spoken. Never read SMT-LIB aloud; describe it.
- Audio tags must stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag, because v4 carries tags past their sentence.

## Appendix C: Build plan (reuse the *Three Ways to Trust Code* pipeline)
```
checking-the-chatbot/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (copied kit, plus new motifs)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  narration/sfx.json     # shared kit, plus: receipt printer, stamp variants, rope-bridge creak
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs (copied)
```
- **New draw-kit pieces:**
  - receipt tape
  - rope bridge
  - courier
  - Venn verdict diagram
  - seven verdict stamps
  - scatter plot with a threshold line
  - trust tower blocks
- Same voice (Clyde, `eleven_v4`), same SFX conventions. `?f=FNN` single-frame review and the speech-to-text tag check carry over unchanged.

## Appendix D: Open decisions
- **Standalone or sequel?** As a sequel to *Three Ways to Trust Code*, S2 can be shortened and the callbacks kept. Standalone, S2.1 needs ~30 s more setup.
- **How deep into the evaluation?** S7 can drop to ~1.5 min by cutting S7.4 and showing only the top four scatter dots.
- **Product framing:** keep it a paper explainer, or add a short "using it in Bedrock" segment? The latter needs real screenshots and the confirmations in Appendix A.
- **Second running example:** the airline case is real and messier. Should it get more time (as the "vetting" story) at the expense of S4.4/S4.6?
- **Critical perspective:** add a short "questions a skeptic would ask" beat, covering:
  - recall of ~15%
  - mutated benchmarks
  - "soundness" as a measured rate
  - the cost of vetting

  The paper raises most of these itself, so this can be fair without being adversarial.
