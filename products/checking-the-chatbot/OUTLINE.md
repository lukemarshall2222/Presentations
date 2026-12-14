# Checking the Chatbot
### How Automated Reasoning checks turns a written policy into logic once, turns every chatbot answer into a theorem, and lets a solver decide
*An explainer for "A Neurosymbolic Approach to Natural Language Formalization and Verification" (Bayless, Cook, et al., AWS; arXiv 2511.09008, v2). Every figure is from v2 (Table 1 of v2, not v1). Facts, numbers and corrections are the old outline's, as checked there (Appendix A); the PDF is not in the repo.*

A rendered video (Remotion, 1920×1080) of 37 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 37 files `F01.mp3` … `F37.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video. On screen there is no series line, and nothing says "part", "last video", "last time" or "as we saw". The screen never says "the paper", "the authors", "this study", "v2", a table, figure, appendix or section number; tags like *[Table 1, v2]* are production notes only. The old deck's *soundness (this paper)* becomes *soundness (as measured here)*. The recorded voice does say "the paper" (F01, F07, F18, F30, F34), "the authors" and "their list" (F31, F35), and refers to an earlier video (F06, F21, F34); those lines are left as recorded and listed in Appendix D.
- **Spelling.** The script writes "Arc" and "Link" so that the voice says them as words; the screen always writes **ARc** and **LINC**.
- **No people beyond flat icons.** The visitor and the bot are chat bubbles; the two judging models (F01) and the checkers are flat violet chat icons without faces or logos; "you", the policy expert who vets, is the white cursor-hand of the old colour code; "a person" (F05) is one flat icon; the three couriers are small violet tokens. No company or product logo is drawn: Amazon Web Services and Bedrock Guardrails (F08) appear as plain text because the voice names them; the airline (F28) is not named; the two frontier models of the cold open are not named.
- **Labels.** Anything drawn that is not from the source is labelled. As in the old deck, invented details are marked *illustrative*: the enum values (F13), the lint warnings (F16), the example feedback (F16), the test cases (F17), the non-Valid bands of the revision bars (F26) and the tallies of the precision-against-soundness picture (F30). Other invented wordings are marked *for example*: the bank's wrong answer (F03), the variable names being merged (F14), the three wordings of one claim and the second reading (F20, F21), the pencil's stopping place on the finding list (F22). The scroll of policy text (F12) and the pile of sheets (F34) are *illustration*.
- **The voiceover is fixed.** Same 37 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*credits (9.92 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "fifteen" (10.44 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **No pause beats.** The recording has no `<gap 4>` and the audio files have no `gaps`, so there is no countdown ring.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment, as its own mechanism made visible: a receipt overshooting a budget line by thirty-five cents, credits bought in fives under a half-price ceiling, a scroll going out of focus as it gets long, an error sent back across the bridge, a claim fitting only the slots the policy already has, three wordings proved equal while a word diff is overruled, one region sliding through the four logical findings, approvals dissolving when checked against the policy, the same wrong answer inside two different frames. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S0-2 and S3-3 share the receipt's side branch; S3-2 recalls S0-1's reply; S5-6 recalls S5-2's slips; S6-2 recalls S6-1's loop; S6-4 recalls S6-3's document; S5-7 recalls S5-6's scenarios; S7-4 recalls S5-3's dial and S5-2's couriers; S8-1 recalls S6-4's query flags; S9-1 recalls S0-1, S5-6, S5-7 and S2-1).
  - **The metaphor world of this video is a crossword setter's desk.** Clues written in plain words become a grid, and a grid must be consistent: every square where two entries cross must take one letter that suits both. The policy is the clue sheet, newsprint written for people; the policy model is the grid, inked once; a claim is a clue strip; the seven findings are answer slots, each with its crossword enumeration; checking an answer means checking its crossings; a square where two entries demand different letters is a contradiction, and a square that takes either of two pencilled letters is a situation that depends; an unused entry, a corner walled off by black squares, and a test-solver's query in the margin are faults a setter knows; limits are black squares that stop an entry short; neighbours are entries that cross ARc's at one shared square. The ambiguous step between words and logic is **the shaky bridge**, as the voice calls it (F02). Plain formulas, solver results, the policy's own rules, the scoreboard and the bars need no metaphor. Nothing is borrowed from the other worlds of these four videos (a space station, a parachute-packing loft, a locksmith's and safe-maker's shop), or from earlier videos' worlds (no map, no islands, no boat, no harbour, no classroom drawing: "marking its own homework" in F29 is the voice's phrase, not a picture).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase or ladder, lidded boxes, claim tickets, *VERIFIED* stamp or rubber stamp of any kind, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins. Nothing repeats the companion video *Three Ways to Trust Code*: no pipeline rail of boxes (the five stages here are the squares of one crossword entry), no trust tower of blocks (S8-1 is a pile of sheets on the desk), no verdict stamps (findings are inked into answer slots), no trap, no trading-card ID card (ARc is introduced as a clue being solved), no doors, no number line, and the solver is a plain green block with one indicator light rather than a box with a blinking eye. Nothing repeats *No Ranking Yet*: no leaderboard, hallmarks, metal grades, lens over stacks or territory map. Inking a finding is the main idea of no slide; ✓/✗ marks are the main idea of one (S5-6, where both sit in one square).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px; never more than about six lines of SMT-LIB on screen, always paired with plain English.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `paper` (S2-1): the scrap of policy in the first square takes the grain of newsprint: the "program" here is words written for people, not code;
    - `lensBlur` (S4-1): the long policy scroll goes out of focus in front of the LLM: long, distracting context is where it reads worst;
    - `mirror` (S4-5): a rule reflected across a line before resolving into templated English: a mirror shows only what is there, so the English can't hallucinate;
    - `outline` (S5-1): the grid stripped to the rims of its entry slots: an answer may be written only in the policy model's own variables;
    - `pixelDissolve` (S6-2): the single judges' approvals dissolving when checked against the policy model, about one in ten left standing;
    - `tear` (S6-3): the grid tearing through the one square where two rules demand different letters: the premises contradict the model itself.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, camera push-ins and one pull-back). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:27.5 of recorded speech (927.52 s over 37 frames, no pauses), about **15:52** with ~0.65 s per scene for tails and gaps. 10 sections, 37 slides. |
| **Assumed audience** | Programmers who know roughly what an LLM and an SMT solver are. No verification background is needed; the video stands alone. |
| **Thesis** | You can't make an LLM certain, but you can make it *checkable*. ARc moves the one uncertain step (English → logic) to where it can be reviewed once and cross-checked every time, and lets a solver do everything else. |
| **One-line answer** | The policy becomes a **model** (written once, vetted by people). The chatbot's answer becomes a **claim** (translated three times; the translations must agree). The solver decides whether the model and the claim's premises **entail** the conclusion. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **ARc** = *Automated Reasoning checks*, from Amazon Web Services, shipping as part of Bedrock Guardrails (F08). **Policy Model Creator:** the offline half, run once. **Answer Verifier:** the half that runs on every answer. **Neurosymbolic:** LLMs translate, a solver decides (named once, F08; then "LLM" and "solver").
- **Policy model** (datatypes, variables with types *and* plain-English descriptions, rules), **span**, **policy unit**, **SMT-LIB**; the logic: whole numbers, real numbers, true/false, named categories, arithmetic, comparisons, and/or/not/implies, no quantifiers (*quantifier-free, nonlinear integer and real arithmetic, QF_NIRA*, written once, never spoken).
- **Vetting:** **lint** (unused variables, contradictory rules, disjoint rule sets), **inspect** (logic and templated if-then English), **tests** (hand-written; symbolic, written by the solver with provably correct verdicts).
- **Claim:** **premises P** ⇒ **conclusion C**; **entail**, written `M ∧ P ⊨ C` ("do the policy and the premises force the conclusion?").
- **Confidence** k/3 (how many of three translations agree), **threshold** (3/3 by default).
- **The seven findings,** in precedence order: TOO COMPLEX, TRANSLATION AMBIGUOUS, NO TRANSLATIONS, IMPOSSIBLE (`M ⊨ ¬P`), INVALID (`M ∧ P ⊨ ¬C`), VALID (`M ∧ P ⊨ C`), SATISFIABLE (neither). **Scenarios**, **readings**.
- **Soundness** here: `1 − false positives ÷ all decisions`, a *measured rate, not a logical guarantee*; **precision** `TP ÷ (TP + FP)`; **recall**; **false approval** (false positive).
- **ConditionalQA**, **ConditionalQA-logic**; the methods on the scoreboard: LLM judges, SelfCheckGPT, FACTS Grounding, Logic-LM, LINC; neighbours SAT-LM, Proof of Thought, Catala.

### Notation on screen
- Words in Figtree; logic, variable names and SMT-LIB in JetBrains Mono (ligatures off).
- Findings in capitals with their crossword enumeration in the answer slots: VALID (5), INVALID (7), SATISFIABLE (11), IMPOSSIBLE (10), TRANSLATION AMBIGUOUS (11, 9), NO TRANSLATIONS (2, 12), TOO COMPLEX (3, 7).
- Money with `$`: the receipts carry the exact arithmetic (`$38.125`, `$35.3375`); the chatbot's revised reply rounds, *about $35.34*, as the voice does.
- Percentages to one decimal as the source gives them (99.4%, 14.9%); counts with thousands commas (1,689).

### Spoken forms (as recorded)
- "Arc" for ARc, "Link" for LINC; "L-L-M", "L-L-Ms", "A-I", "S-M-T", "S-M-T lib", "Conditional Q-A".
- Money and numbers as words ("thirty-five seventy-five", "thirty-eight dollars and change", "about thirty-five thirty-four", "ninety-nine point four", "two-hundred-seventy-four-page"). Full table in Appendix B.

### Visual language
- **The old outline's colour code, fixed for the whole video,** on ground **#16181d** (ink text #ebe7e0, dim text #8b919c, hairlines #343a46):
  - **paper white/grey** #c9ced6: natural-language text: policy pages, the clue sheet, questions, chatbot answers;
  - **blue** #6aa9ff: the policy model, the "program" of this story: the grid, its variables, types and rules;
  - **amber** #ffbf5e: the claim under test, premises P and conclusion C; also the SATISFIABLE slot;
  - **violet, translucent** #b39dff: anything an LLM produced that hasn't been checked yet: a draft unit, the couriers' slips, the judging models; it turns solid blue or amber once it passes a check;
  - **green** #5fd99a: the SMT solver (a plain rounded block with one indicator light), and VALID;
  - **red** #ff6b6b: contradictions, counterexamples, false approvals, always with a word or ✗, never colour alone;
  - **"you"** #ebe7e0: the white cursor-hand, a policy expert doing the vetting.
- **The crossword world adds no colours.** The grid is blue because it is the policy model; its black squares are the ground colour; pencil marks are drawn in the colour of what they are (violet for an LLM's working, white for yours).
- **Type:** Figtree for words, JetBrains Mono for logic and numbers.
- **Drawing:** flat, thin-outlined; no textures except the one `paper` moment, no logos, no faces.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so; one new idea per beat; highlight, then dim.

### Recurring elements
1. **The shaky bridge.** A violet rope bridge between a paper-white page of English and the blue grid: the one uncertain step, where an LLM carries words into logic. It sways only while something crosses. First in S0-2; then S2-2 (two bridges), S4-1 and S4-2 (a span crossing; an error sent back), S5-2 (three couriers), S9-1.
2. **The grid.** The policy model drawn as a blue crossword grid: entries are variables and rules, crossings are where rules connect them. First small in S0-2; inked in S2-2; assembled from merged squares, still violet, in S4-3; vetted in S4-5 and S4-6; tiled out in S4-7; stripped to its rims in S5-1; one square pencilled in S5-3 and S5-6; beside the dissolving approvals in S6-2; torn in S6-3; a sheet of the pile in S8-1; blocked by black squares in S8-2; inked again in S9-1.
3. **The three couriers.** Three small violet tokens, each carrying a slip across the shaky bridge on its own rope: the three independent translations. Born in S5-2; in S5-3, S7-4 (lifting a dot, then their bow), S8-1 (as three lines on a sheet) and S9-1.
4. **The two receipts.** The obvious receipt ($35.75, over the dashed $35.40 budget line, red) and the loophole receipt ($35.3375, under it, green), with the dotted side branch between them. First in S0-2; built line by line in S3-2 and S3-3; called back in S5-6 and S8-1.
5. **The finding strip.** Seven answer slots, each with its enumeration, letters blank until a finding is inked in. Born in S2-2; ordered in S5-4; inked in S5-3 (TRANSLATION AMBIGUOUS), S5-6 (SATISFIABLE), S6-3 (IMPOSSIBLE) and S9-1 (VALID); evidence tabs unfold from it in S5-7.

### Running examples (from the source, as the old outline has them)
**The park (S0, S3, S5, S9).**
> **General admission:** the regular admission is $50. In the low season, admission is 75% of the regular fee.
> **Discount:** seniors (over 65) get 40% off. Whenever a discount applies, there is a $10 flat discount processing fee.
> **Credit:** you can use credit for up to 50% of your final admission (1 credit = $1). If credits are used, the discount is capped at 25%. Credits cost $0.60 each and are sold only in fives ($3).
> **Tax:** a federal tax of 10% applies to the final expense.

- **Question:** a senior, in the low season, with a budget of $35.40: can I visit? **Chatbot's answer:** "No, $35.40 is not enough."
- **Without credits:** $37.50 low-season fee → 40% off → $22.50, plus $10 fee → $32.50, plus 10% tax → **$35.75**: $0.35 over budget, so "No" looks right.
- **With credits (the Loophole):** credits cap the discount at 25%: $37.50 → $28.125, plus $10 → admission **$38.125**. Up to 50% ($19.06) may be paid in credits, so the most in fives is **15 credits** ($15 of value, costing $9). Pay $23.125 cash + $9 = $32.125, plus 10% tax → **$35.3375**, within $35.40.
- **So the honest answer is "it depends":** yes, if you buy 15 credits. ARc's finding is **SATISFIABLE**, with both scenarios: `creditUnit = 0, fee = 35.75, entry = false` and `creditUnit = 3 (15 credits), fee = 38.125, entry = true`.
- Two frontier models, asked to judge, both called "No" correct ("$0.35 short").
- **Caveat:** the result rests on the policy model's reading that the 10% tax applies to the cash *and* the credit purchase (S8-1).

**The airline (S6).**
- **Q:** "My flight operated, but I was denied boarding. Do I get a refund?" **A:** "Yes." **Finding:** IMPOSSIBLE: two rules in the model contradict each other, `operated ∧ ¬travelled ⇒ ¬refund` and `deniedBoarding ⇒ refund`. The document states a broad rule early and lists its exceptions much later, and autoformalization didn't connect them.
- Vetting found two real ambiguities (a death on the day of travel; whether the 5-hour-delay refund requires not travelling) and took soundness from 96.8% to 100%, recall from 25% to 45.5%, with about a third of the tests held out.

### Pause beats
None. The recorded script has no `<gap 4>` and the audio has no `gaps`.

---

## S0. Cold open (~0.6 min) *[park example; judges, appendix Figs 10–11]*

**S0.1: Is this answer correct?**
- A park's chatbot. A visitor asks: I'm a senior, it's the low season, and I have $35.40; can I get in? The bot: "No, that's not enough."
- Is that right? Ask another AI to check: two frontier models did exactly that, and both said the answer is correct.

*Voiceover (recorded, F01, 23.92 s; cues ask 2.12 · answer 9.76 · judges 12.72 · stamp 20.56):*
> [warmly] Here's a chatbot for a park. {ask} A visitor asks: I'm a senior, it's the low season, and I have thirty-five dollars and forty cents. Can I get in?
> {answer} "No," says the bot. "That's not enough."
> {judges} [curious] Is that right? We could ask another A-I to check. In the paper we're looking at today, two frontier models did exactly that...
> {stamp} [clear, steady voice] and both of them said: yes, the answer is correct.

*Animation, slide S0-1 · Is this answer correct?*
- On "chatbot" (0.64 s) a chat window draws across the left half, titled *Park help*, with a small paper-white sheet pinned behind it, *park admission policy*. ask (2.12 s): on "visitor" (2.24 s) the visitor's bubble opens and its words set as they're said, three of them underlined in white pencil: *senior* on "senior," (3.92 s), *low season* on "low" (4.96 s), *$35.40* on "thirty-five" (6.40 s); it closes on "in?" (8.96 s).
- answer (9.76 s): on "No," (9.76 s) the bot's reply sets in paper white, *No, $35.40 is not enough.*
- **The device: two judges working the same sum in pencil.** judges (12.72 s): on "right?" (13.24 s) a pencil question mark sets beside the reply. On "another" (14.48 s) two flat violet chat icons (no logos, no names; *two frontier models*) set at the right, each with a scratch pad; on "frontier" (18.16 s) both pads fill line by line with the same violet working, *$35.75 needed*, *$0.35 short*.
- stamp (20.56 s): on "both" (20.80 s) each judge draws a pencil line from its pad to the bot's reply; on "yes," (22.12 s) each writes *correct* beside it, and on "correct." (23.44 s) both pads go still.

**S0.2: A cheaper way in**
- Both judges were wrong: there's a cheaper way in, and the policy allows it. With 15 credits the total is $35.3375, under budget.
- This video: a system that checks answers like this one with logic instead of opinions, and the one shaky bridge it still has to cross.

*Voiceover (recorded, F02, 14.72 s; cues wrong 0.00 · door 1.60 · receipt 3.12 · pull 4.96):*
> {wrong} They were both wrong. {door} There's a cheaper way in, {receipt} and the policy allows it.
> {pull} This video is about a system that checks answers like this one with logic, instead of opinions... and about the one shaky bridge it still has to cross.

*Animation, slide S0-2 · A cheaper way in*
- wrong (0.00 s): on "wrong." (0.92 s) a red line strikes through both *correct* notes and the judges dim.
- **The device: a dotted side branch off the receipt.** door (1.60 s): the judges' working sets as the obvious receipt (recurring 4), its foot *$35.75* past a dashed budget line, *$35.40*; on "cheaper" (2.00 s) a dotted branch splits off its *credit* line, *buy 15 credits*. receipt (3.12 s): on "policy" (3.36 s) a second receipt prints along the branch, and on "allows" (3.96 s) its foot, *$35.3375*, settles under the budget line in green.
- pull (4.96 s): on "system" (6.36 s) the camera pulls back; on "logic," (8.56 s) a paper-white page of English sets at the left and a small blue grid (recurring 2) at the right; on "opinions..." (9.84 s) the judges and their pads fade out.
- On "shaky" (12.32 s) the shaky bridge (recurring 1) strings itself between page and grid in violet rope; on "cross." (13.92 s) it sways once and holds.

---

## S1. The problem (~0.9 min) *[introduction; related work]*

**S1.1: Confident and wrong, at scale**
- Banks, hospitals and airlines run on written policies, and would love chatbots to answer questions about them, thousands of times a day.
- In a regulated industry, one confident wrong answer, repeated at that scale, is a real cost.

*Voiceover (recorded, F03, 16.56 s; cues bots 4.56 · wrong 9.59):*
> Banks, hospitals and airlines all run on written policies.
> {bots} And they'd love chatbots to answer questions about them, thousands of times a day.
> {wrong} [thoughtful] But in a regulated industry, one confident wrong answer, repeated at that scale, is a real cost.

*Animation, slide S1-1 · Confident and wrong, at scale*
- On "Banks," (0.00 s), "hospitals" (0.80 s) and "airlines" (1.52 s) three flat building icons set across the lower half; on "policies." (3.44 s) a stack of paper-white policy sheets rises behind each.
- bots (4.56 s): on "chatbots" (5.28 s) a chat icon sets in front of each building; on "thousands" (7.60 s) chat bubbles start rising up each column, and a counter above them reads *thousands of chats a day*.
- **The device: one red line soaking up through the stack.** wrong (9.59 s): on "regulated" (9.92 s) the columns stop rising. On "one" (11.60 s) one bubble low in the bank's column turns red, *you qualify at 0% interest* (*for example*); on "repeated" (13.52 s) the same red line soaks up through every bubble above it, row after row, like ink through newsprint.
- On "cost." (15.84 s) a red tag sets under the column, *× thousands a day*.

**S1.2: The judge is the defendant**
- The usual fix is to have another LLM grade the first, but that's the same kind of tool that made the mistake.
- Cleverer versions sample the model several times, split answers into claims, or check against references. All useful; none of them can promise anything.

*Voiceover (recorded, F04, 18.56 s; cues cards 7.52 · caption 16.48):*
> The usual fix is to ask another L-L-M to grade the first one. [wry] But that's the same kind of tool that made the mistake.
> {cards} [clear, steady voice] There are cleverer versions: sampling the model several times, splitting answers into claims, checking against references. All useful.
> {caption} None of them can promise anything.

*Animation, slide S1-2 · The judge is the defendant*
- On "another" (1.60 s) a second chat icon sets beside the first, tagged *grader*; on "grade" (2.92 s) a pencil line runs from it to the first one's answer.
- **The device: two silhouettes that coincide.** On "same" (5.04 s) the two icons slide together until their outlines lie exactly on each other, one shape; on "mistake." (6.56 s) a tag sets under it, *the same kind of tool*.
- cards (7.52 s): three grey method cards set along the lower half, one per phrase: *sample several times* on "sampling" (9.72 s), *split into claims* on "splitting" (11.60 s), *check against references* on "checking" (13.60 s); a grey line under them, *e.g. SelfCheckGPT, MiniCheck, RefChecker, FACTS Grounding*. On "useful." (15.44 s) each card takes a small green *useful*.
- caption (16.48 s): on "promise" (17.44 s) an empty dashed square opens under each card, *formal guarantee*, and all three stay empty.

**S1.3: What a guardrail should optimise**
- A guardrail has two goals that pull against each other: never wrongly approve, and always approve a right answer.
- A false "yes" is far worse than a cautious "I can't confirm that". And "not valid" isn't a failure: the answer can be revised, or handed to a person.

*Voiceover (recorded, F05, 20.48 s; cues tip 8.72 · exits 14.08):*
> A guardrail has two goals, and they pull against each other: never wrongly approve, and always approve when the answer is right.
> {tip} A false "yes" is far worse than a cautious "I can't confirm that."
> {exits} And a "not valid" isn't a failure. The answer can be revised... or handed to a person.

*Animation, slide S1-3 · What a guardrail should optimise*
- On "goals," (1.28 s) a horizontal track draws across the middle, *never wrongly approve* at its left end and *always approve when right* at its right, a marker at its centre; on "pull" (2.40 s) two arrows pull outward from the marker.
- **The device: a marker dragged by the heavier mistake.** tip (8.72 s): on "false" (8.96 s) a large red card drops onto the left half of the track, *a false yes*; on "worse" (10.72 s) the marker slides hard toward *never wrongly approve*; on "cautious" (11.36 s) a small grey card settles on the right half, *I can't confirm that*, and the marker doesn't move back.
- exits (14.08 s): on "not" (14.48 s) a grey *not valid* card sets under the track; on "revised..." (17.52 s) a curved arrow takes it back to a chat icon, *revise the answer*; on "person." (19.76 s) a second arrow forks to a flat person icon, *hand it to a person*.

---

## S2. Same skeleton, new program (~1.3 min) *[overview, Fig. 1; deployment]*

**S2.1: Five stages, revisited**
- Every verifier does the same five things: represent the program, represent the property, combine them into a question, hand it to an engine, report a verdict.
- This system does too, but the program is a policy written in English, and the property is a chatbot's answer. Nothing in the boxes starts out as code.

*Voiceover (recorded, F06, 24.00 s; cues program 13.28 · property 18.68 · caption 21.44):*
> [warmly] In our last video, every verifier did the same five things. Represent the program. Represent the property. Combine them into a question. Hand it to an engine. Report a verdict.
> {program} This system does too. But here, the program is a policy, written in English...
> {property} and the property is a chatbot's answer.
> {caption} Nothing in the boxes starts out as code.

*Animation, slide S2-1 · Five stages, revisited*
- On "five" (3.36 s) five empty squares draw in a row across the upper half, like a five-letter crossword entry, *(5)*. A label sets under each square as its stage is said: *represent the program* on "Represent" (4.72 s), *represent the property* on "Represent" (6.40 s), *combine into a question* on "Combine" (8.00 s), *hand to an engine* on "Hand" (10.00 s), *report a verdict* on "Report" (11.44 s).
- **The device: a crossword entry of five stages, filled with things that aren't code.** program (13.28 s): on "system" (13.44 s) small grey code brackets `{ }` hover over square 1; on "policy," (16.72 s) they're brushed aside and a scrap of policy text slides into the square. **`paper`** from "English..." (17.92 s): the scrap takes the grain of newsprint, fibres and a slight tooth, for about three seconds: words written for people.
- property (18.68 s): on "chatbot's" (19.84 s) a small chat bubble slides into square 2, its brackets brushed aside too.
- caption (21.44 s): the grain has eased off; on "Nothing" (21.44 s) squares 3 to 5 light faintly; on "code." (23.36 s) a line sets under the row, *nothing in the boxes starts out as code*.

**S2.2: Two translations, one solver**
- The policy becomes a model: logic, written down once. The answer becomes a claim: these premises, therefore this conclusion.
- Both arrows are translations from English into logic, done by an LLM. Then a solver asks one question: do the policy and the premises force the conclusion, `M ∧ P ⊨ C`?
- It answers with one of seven findings. Everything interesting is about making the two translations trustworthy.

*Voiceover (recorded, F07, 28.96 s; cues model 0.00 · bridges 9.92 · question 15.52 · verdicts 21.44):*
> {model} The policy becomes a model: logic, written down once. The answer becomes a claim: these premises, therefore this conclusion.
> {bridges} [thoughtful] Both of those arrows are translations from English into logic, done by an L-L-M.
> {question} [clear, steady voice] Then a solver asks one question: do the policy and the premises force the conclusion?
> {verdicts} It answers with one of seven findings. Everything interesting in this paper is about making those two translations trustworthy.

*Animation, slide S2-2 · Two translations, one solver*
- model (0.00 s): on "model:" (1.28 s) the scrap from square 1 slides left and the grid (recurring 2) builds at the upper right, blue squares numbered like a crossword, *policy model M*; on "once." (3.68 s) its entries ink in, all at once, in ink rather than pencil. On "claim:" (5.76 s) the chat bubble at the lower left becomes an amber clue strip cut in two: *premises P* on "premises," (6.96 s), *conclusion C* on "conclusion." (8.72 s), with ⇒ between.
- bridges (9.92 s): on "arrows" (10.56 s) two plain arrows draw, page → grid and answer → strip; on "translations" (11.48 s) both turn into violet rope bridges (recurring 1); on "L-L-M." (14.32 s) each sways once.
- **The device: the question set between the grid and the strip.** question (15.52 s): on "solver" (15.84 s) a green solver block sets at the centre with one indicator light; on "force" (19.84 s) the question writes above it, `M ∧ P ⊨ C`, with *do the policy and the premises force the conclusion?* beneath.
- verdicts (21.44 s): on "seven" (22.64 s) the finding strip (recurring 5) rises at the right, seven empty answer slots each with its enumeration, *VALID (5)* to *TOO COMPLEX (3, 7)*; on "two" (27.00 s) both bridges glow, *the two translations to trust*.

**S2.3: Meet ARc**
- Automated Reasoning checks, ARc for short: from Amazon Web Services, shipping as part of Bedrock Guardrails.
- Two halves: the Policy Model Creator runs once, offline; the Answer Verifier runs on every answer.
- "Neurosymbolic" just means this: LLMs translate, and a solver decides.

*Voiceover (recorded, F08, 22.88 s; cues rows 3.84 · halves 8.84):*
> [warmly] Meet Automated Reasoning checks: Arc, for short.
> {rows} It comes from Amazon Web Services, and it ships as part of Bedrock Guardrails.
> {halves} It has two halves. The Policy Model Creator runs once, offline. The Answer Verifier runs on every answer.
> And "neurosymbolic" just means this: L-L-Ms translate... and a solver decides.

*Animation, slide S2-3 · Meet ARc*
- **The device: the name solved as a clue.** On "Automated" (0.48 s) a clue line writes across the upper third, *Automated Reasoning checks (3)*, beside three empty squares; on "Arc," (2.48 s) the squares ink in, **A R c**.
- rows (3.84 s): two plain-text lines write under it (no logos): *from Amazon Web Services* on "Amazon" (4.68 s), *ships in Bedrock Guardrails* on "Bedrock" (7.20 s).
- halves (8.84 s): on "halves." (9.44 s) two panels open below; on "Policy" (10.68 s) the left one, *Policy Model Creator*, with *once, offline* on "once," (12.16 s); on "Answer" (13.76 s) the right one, *Answer Verifier*, with *every answer* on "every" (15.44 s) and a counter ticking under it.
- On "neurosymbolic" (16.96 s) the word sets across the bottom and parts in the middle, *neuro* in violet and *symbolic* in green; on "translate..." (20.16 s) *neuro: LLMs translate*; on "decides." (22.00 s) *symbolic: a solver decides*.

---

## S3. The park, and the Loophole (~1.0 min) *[park policy, Fig. 3; appendix Fig. 11]*

**S3.1: The policy**
- The park's whole policy: $50 to get in; 75% of that in the low season; seniors get 40% off, but any discount adds a $10 fee.
- Credits can pay up to half, but using them caps the discount at 25%; credits cost $0.60 each, sold in fives; 10% tax on top.

*Voiceover (recorded, F09, 21.68 s; cues fifty 2.24 · low 3.84 · senior 6.48 · fee 8.44 · credit 11.12 · cap 12.88 · cost 16.16 · tax 19.56):*
> Here's the park's whole policy. {fifty} Fifty dollars to get in, {low} seventy-five percent of that in the low season.
> {senior} Seniors get forty percent off, {fee} but any discount adds a ten-dollar fee.
> {credit} Credits can pay up to half, {cap} but using them caps the discount at twenty-five percent.
> {cost} Credits cost sixty cents each, sold in fives. {tax} And there's ten percent tax on top.

*Animation, slide S3-1 · The policy*
- On "policy." (1.12 s) four paper-white clue cards set in a 2×2 block, headed *General admission*, *Discount*, *Credit* and *Tax*, each with its sentences in full (the policy text in §0).
- **The device: the givens pencilled into the margin.** As each number is said it's underlined in its card and copied into a white pencil column at the right: fifty (2.24 s) *$50*; low (3.84 s) on "seventy-five" (3.84 s) *× 0.75 in the low season*; senior (6.48 s) on "forty" (7.20 s) *− 40% for seniors*; fee (8.44 s) on "ten-dollar" (9.76 s) *+ $10 fee with any discount*.
- credit (11.12 s): on "half," (12.40 s) *credits pay ≤ 50%*; cap (12.88 s): on "twenty-five" (14.76 s) *with credits, discount ≤ 25%*; cost (16.16 s): on "sixty" (16.96 s) *1 credit = $1, costs $0.60*, and on "fives." (18.64 s) *sold in fives ($3)*.
- tax (19.56 s): on "tax" (20.64 s) *+ 10% tax on the final expense*; on "top." (21.20 s) the visitor's question slides in small under the cards, *senior · low season · $35.40*.

**S3.2: The obvious receipt**
- The obvious math: $37.50 in the low season; 40% off; plus the $10 fee; plus tax: $35.75.
- Thirty-five cents over budget. The chatbot looks right.

*Voiceover (recorded, F10, 14.48 s; cues r1 1.76 · r2 4.32 · r3 5.48 · r4 7.04 · total 8.32 · bar 10.44 · right 12.77):*
> Do the obvious math. {r1} Thirty-seven fifty in the low season.
> {r2} Forty percent off, {r3} plus the ten-dollar fee, {r4} plus tax: {total} thirty-five seventy-five.
> {bar} Thirty-five cents over budget. {right} [thoughtful] The chatbot looks right.

*Animation, slide S3-2 · The obvious receipt*
- **The device: a receipt whose tape overshoots the budget line** (recurring 4, built here). r1 (1.76 s): on "Thirty-seven" (1.76 s) the receipt prints its first line, *$50 × 0.75 = $37.50*; r2 (4.32 s): on "Forty" (4.32 s) *− 40% = $22.50*; r3 (5.48 s): on "ten-dollar" (5.76 s) *+ $10 fee = $32.50*; r4 (7.04 s): on "tax:" (7.28 s) *+ 10% tax*.
- total (8.32 s): on "thirty-five" (8.32 s) the total prints, *$35.75*, and the tape stops.
- bar (10.44 s): a dashed budget line draws across the foot of the tape at *$35.40*; on "cents" (11.04 s) the sliver of tape past the line tints red, *+ $0.35*.
- right (12.77 s): on "chatbot" (12.88 s) the bot's reply from S0-1 slides in beside the receipt; on "right." (13.76 s) a pencil tick sets next to it.

**S3.3: The Loophole**
- Use credits, and the discount drops to 25%, so the price goes up, to $38.125.
- Pay $15 of it with credits that cost $9; add tax: about $35.34, under budget.
- The honest answer isn't "no". It's "yes, if you buy fifteen credits": consistent with the policy, but not implied by it.

*Voiceover (recorded, F11, 23.20 s; cues receipt 3.68 · credits 9.92 · under 13.80 · caption 17.92):*
> [intrigued] But use credits, and something odd happens.
> {receipt} [clear, steady voice] The discount drops to twenty-five percent, so the price goes UP, to thirty-eight dollars and change.
> {credits} Now pay fifteen dollars of it with credits, which cost you nine.
> {under} Add tax: about thirty-five thirty-four. Under budget.
> {caption} The honest answer isn't "no". It's "yes, if you buy fifteen credits."

*Animation, slide S3-3 · The Loophole*
- On "credits," (0.72 s) the obvious receipt dims to the left; on "odd" (2.40 s) a dotted branch leaves its *credit* line (callback S0-2). receipt (3.68 s): a second receipt prints at the right: on "twenty-five" (4.88 s) *discount capped at 25%: $28.125*; on "UP," (7.20 s) *+ $10 fee = $38.125*, and the tape stretches taller than the first, its total glowing amber, *higher*.
- **The device: credit tokens stacking in fives under a half-price ceiling.** credits (9.92 s): a dashed ceiling sets beside the receipt, *half of $38.125 = $19.06*; on "fifteen" (10.44 s) credit tokens drop in fives, 5, 10, 15, and a fourth five shows dashed above the ceiling, *20 would exceed half*, and fades. On "nine." (13.08 s) a line, *15 credits = $15 of value, costing $9*.
- under (13.80 s): on "tax:" (14.12 s) *$23.125 cash + $9 credits = $32.125, + 10% tax*; on "thirty-four." (15.60 s) *$35.3375*; on "Under" (16.80 s) the tape's foot settles under the budget line in green.
- caption (17.92 s): on "honest" (18.04 s) the bot's *No* is struck through; on "yes," (20.56 s) *yes, if you buy 15 credits* writes under it, and on "fifteen" (21.92 s) a caption sets along the bottom, *consistent with the policy, but not implied by it*.

---

## S4. Policy Model Creator (~2.4 min) *[policy unit, Fig. 2; the logic, Fig. 6; vetting; scaling run]*

**S4.1: Divide and conquer**
- First, the Policy Model Creator. Real policies are long, and LLMs get worse when the context is long and distracting.
- So the document is cut into small spans, each formalized on its own.

*Voiceover (recorded, F12, 14.08 s; cues cut 2.96 · queue 9.12):*
> [warmly] First, the Policy Model Creator.
> {cut} Real policies are long, and L-L-Ms get worse when the context is long and distracting.
> {queue} [clear, steady voice] So the document is cut into small spans, and each one is formalized on its own.

*Animation, slide S4-1 · Divide and conquer*
- On "Policy" (1.16 s) a heading sets, *Policy Model Creator*. cut (2.96 s): on "long," (4.16 s) a tall paper-white scroll unrolls down the left two-thirds of the frame, line after line of small policy text (*illustration*).
- **The device: a long scroll going out of focus.** On "worse" (6.00 s) a small violet LLM chip sets beside it, a reading line under its eye level; **`lensBlur`** from "context" (6.72 s): the scroll goes soft, its lines melting into bokeh, fully blurred by "distracting." (8.03 s), while the chip's reading line wanders.
- queue (9.12 s): on "cut" (10.00 s) dashed cut lines slice the scroll into spans; on "spans," (10.88 s) each span lifts out and comes back into focus as it lifts, the blur gone by 11.7 s.
- On "each" (11.84 s) the spans queue at the foot of the shaky bridge (recurring 1) at the right; on "own." (13.52 s) the first span steps onto it.

**S4.2: A span becomes a policy unit**
- One span, the low-season sentence: an LLM reads it and writes a policy unit in SMT-LIB: datatypes (the kinds of things involved), variables, and the rules connecting them.
- Every variable also gets a plain-English description; that matters later.
- If the LLM writes something malformed, the error goes straight back to it until it's fixed.

*Voiceover (recorded, F13, 26.72 s; cues cross 3.52 · unit 5.52 · error 20.29 · repaired 25.52):*
> Here's one span: the low-season sentence. {cross} An L-L-M reads it...
> {unit} and writes it down as a policy unit: the kinds of things involved, the variables, and the rules connecting them, in a solver's language called S-M-T lib.
> Every variable also gets a plain-English description. That will matter later.
> {error} [thoughtful] And if the L-L-M writes something malformed, the error goes straight back to it...
> {repaired} [clear, steady voice] until it's fixed.

*Animation, slide S4-2 · A span becomes a policy unit*
- On "span:" (0.56 s) the first span sets at the bridge's foot, readable: *The admission fee in the low season is 75% of the regular admission fee.* cross (3.52 s): on "reads" (4.56 s) it crosses the shaky bridge alone, violet, the bridge swaying under it.
- unit (5.52 s): on "unit:" (7.04 s) on the far side it opens into a three-part policy-unit form in translucent violet: *datatypes* on "kinds" (7.92 s), `ageClass ∈ { CHILD, ADULT, SENIOR }` (*enum values illustrative*); *variables* on "variables," (9.84 s), `isLowSeason : Bool`, `baseFee : Real`, `admissionFee : Real`; *rules* on "rules" (10.72 s), `(=> isLowSeason (= admissionFee (* 0.75 baseFee)))`; on "S-M-T" (13.68 s) a tag on the form, *SMT-LIB*.
- On "description." (17.60 s) each variable grows a plain-English tag, e.g. *Whether the admission day is in the low season*; on "later." (19.36 s) the tags take a small white bookmark.
- **The device: an error chip sent back across the bridge.** error (20.29 s): on "malformed," (22.24 s) a fourth line, `(= baseFee 50`, turns red with a chip, *error: missing )*; on "back" (24.60 s) the chip runs back across the bridge to the LLM.
- repaired (25.52 s): on "fixed." (26.08 s) the line rewrites, `(= baseFee 50.0)`, with a small *✓ parses*; the form stays violet, because nobody has vetted it yet.

**S4.3: Merging the units**
- Different spans name the same idea in different ways. Every variable is embedded by its meaning, and variables that mean the same thing are merged.
- Two that share a name but not a meaning are pulled apart.
- Rules are rewritten to the new names and duplicates dropped: out comes one policy model.

*Voiceover (recorded, F14, 20.32 s; cues drift 3.92 · split 10.32 · model 14.16):*
> Different spans name the same idea in different ways.
> {drift} So every variable is embedded by its meaning, and variables that mean the same thing are merged.
> {split} Two that share a name, but not a meaning, get pulled apart.
> {model} Rules are rewritten to the new names, duplicates are dropped... and out comes one policy model.

*Animation, slide S4-3 · Merging the units*
- On "Different" (0.00 s) several violet unit forms from other spans set in a loose ring; on "ways." (2.88 s) variable names light in them, one idea under different names, `isLowSeason`, `lowSeason`, `offPeakDay` (*for example*).
- **The device: variables drifting on a meaning plane and snapping into shared squares.** drift (3.92 s): on "embedded" (5.28 s) each variable lifts out as a dot onto a faint plane, *meaning*; on "meaning," (6.24 s) the dots drift toward their neighbours in meaning; on "merged." (9.28 s) each close cluster snaps into one grid square under one name.
- split (10.32 s): on "name," (11.24 s) two dots both labelled `fee` meet; on "apart." (13.20 s) they're pulled to opposite sides and re-lettered, `admissionFee` and `processingFee` (*for example*).
- model (14.16 s): on "rewritten" (14.76 s) the rules' variable names re-letter to the unified ones; on "duplicates" (16.48 s) repeated rule lines drop out; on "model." (19.68 s) the squares lock together into the grid (recurring 2), still violet: one policy model.

**S4.4: The logic it's written in**
- The logic is deliberately small: whole numbers, real numbers, true or false, named categories; arithmetic, comparisons, and, or, not, implies.
- No "for all" and no "there exists": policies are written for people and rarely need them, which keeps the solver fast and decisive.
- The same SMT territory as Verus and Creusot, except that the program was English.

*Voiceover (recorded, F15, 29.04 s; cues ops 7.28 · quant 12.88 · callback 22.80):*
> The logic is deliberately small: whole numbers, real numbers, true or false, and named categories.
> {ops} Add arithmetic, comparisons, and "and", "or", "not", "implies".
> {quant} [wry] But no "for all", and no "there exists". [clear, steady voice] Policies are written for people, and they rarely need them, which keeps the solver fast and decisive.
> {callback} It's the same S-M-T territory as Verus and Creusot. Except this time, the program was English.

*Animation, slide S4-4 · The logic it's written in*
- **The device: an alphabet card that refuses two symbols.** On "logic" (0.16 s) a narrow card sets at the right, *what may go in a square*; the types write in as they're said: `Int` on "whole" (2.52 s), `Real` on "real" (3.44 s), `Bool` on "true" (4.40 s), `enum` on "named" (5.68 s).
- ops (7.28 s): `+ − × ÷` on "arithmetic," (7.52 s), `= < ≤ > ≥` on "comparisons," (8.36 s), then `∧`, `∨`, `¬` and `⇒` one per spoken word, the last on "implies" (11.52 s).
- quant (12.88 s): on "no" (13.12 s) a `∀` tile flies at the card and bounces off its frame; on "no" (14.48 s) an `∃` tile bounces too; both settle struck through under the card, beside a line, *quantifier-free, nonlinear integer and real arithmetic (QF_NIRA)*. On "fast" (21.12 s) the green solver block's light blinks once, quickly, *fast and decisive*.
- callback (22.80 s): on "Verus" (24.80 s) and "Creusot." (25.44 s) two grey tags set beside the card under *the same SMT territory*; on "English." (28.40 s) the card's header gains *program: English* in paper grey.

**S4.5: Vetting: lint and inspect**
- A first draft can be wrong, and only a person knows what the policy really means, so the model gets vetted.
- A linter flags unused variables, rules that contradict each other, and groups of rules that never interact.
- Inspection shows every rule twice: as logic for experts, and as plain if-then English generated from templates, so it can't hallucinate. You can write feedback in English, and an LLM repairs the model.

*Voiceover (recorded, F16, 27.92 s; cues lint 7.68 · inspect 14.52 · feedback 23.64):*
> [thoughtful] A first draft can be wrong, and only a person knows what the policy really means. So the model gets vetted.
> {lint} [clear, steady voice] A linter flags unused variables, rules that contradict each other, and groups of rules that never interact.
> {inspect} Inspection shows every rule twice: as logic for experts, and as plain if-then English, generated from templates, so it can't hallucinate.
> {feedback} And you can just write feedback in English... and an L-L-M repairs the model.

*Animation, slide S4-5 · Vetting: lint and inspect*
- On "person" (2.96 s) the you cursor-hand moves up to the draft grid, still violet; on "vetted." (6.80 s) a white pencil tab sets at its edge, *vetting*.
- lint (7.68 s): three grid faults light, each tagged in a margin list marked *illustrative warnings*: on "unused" (8.72 s) an entry that crosses nothing outlines amber, *⚠ unused variable: parkMapUrl*; on "contradict" (10.68 s) two crossing entries flash red at their shared square, *⚠ contradictory rules: R12 vs R31 (found by the solver)*; on "never" (13.16 s) a corner of the grid sits walled off by black squares, *⚠ disjoint rule set: parking fees*.
- **The device: the rule in a mirror.** inspect (14.52 s): on "rule" (15.84 s) one rule sets at the left in mono, `(=> isLowSeason (= admissionFee (* 0.75 baseFee)))`, with a thin vertical line to its right. **`mirror`** from "twice:" (16.16 s): the rule reflects across the line, a reversed copy forming on the right; on "plain" (19.08 s) the reflection resolves into templated English, *If the admission day is in the low season, then the fee is 0.75 × the regular fee.*
- On "templates," (21.52 s) a small tag on the right half, *from templates, not an LLM*; on "hallucinate." (22.56 s) a tag on the line, *a mirror shows only what's there*.
- feedback (23.64 s): on "feedback" (24.48 s) the you cursor writes a pencil note, *Apply the senior discount before the fee.* (*example feedback, illustrative*); on "repairs" (26.72 s) a violet LLM chip rewrites one grid entry.

**S4.6: Vetting: tests**
- Test the model like code: write questions with the verdict you expect, and run them.
- Or let the solver explore the model and write tests itself, with verdicts that are provably right. If one looks wrong to you, the model is what's wrong.

*Voiceover (recorded, F17, 17.20 s; cues sym 6.48 · mismatch 13.52):*
> You can also test the model, like code: write questions with the verdict you expect, and run them.
> {sym} Or let the solver explore the model and write tests itself. Those come with verdicts that are provably right.
> {mismatch} So if one looks wrong to you, the model is what's wrong.

*Animation, slide S4-6 · Vetting: tests*
- On "test" (0.72 s) a column sets at the left, *hand-written tests*; on "questions" (3.36 s) rows write in, each a question and the verdict you expect, e.g. *senior, low season, $40: can I enter?* → *VALID* (*test cases illustrative*); on "run" (5.64 s) each row gets its result.
- **The device: the solver walking the grid and writing its own tests.** sym (6.48 s): on "explore" (7.68 s) a green point travels square to square through the grid (recurring 2); on "itself." (9.52 s) rows drop into a second column, *symbolic tests (solver-generated)*; on "provably" (12.24 s) each takes a small green *proved*.
- mismatch (13.52 s): on "wrong" (14.64 s) one symbolic row's verdict lights amber, *not what you'd expect*; on "model" (15.76 s) an arrow leaves the test and goes into the grid, ringing one square red, *the model is what's wrong*.

**S4.7: Scale**
- A 274-page document became about fifteen hundred rules (600 datatypes, 1,968 variables, 1,467 rules).
- Writing it down is automatic. Checking it is the expensive part.

*Voiceover (recorded, F18, 10.72 s; cues counts 3.44 · caption 6.40):*
> In the paper, a two-hundred-seventy-four-page document {counts} became about fifteen hundred rules.
> {caption} Writing it down is automatic. Checking it is the expensive part.

*Animation, slide S4-7 · Scale*
- On "two-hundred-seventy-four-page" (1.28 s) a thick stack of paper-white pages sets at the left, *274 pages*.
- **The device: a grid tiling outward until one checker is a speck.** counts (3.44 s): on "became" (3.44 s) the stack pours into the grid, which tiles outward as the camera pulls back; three counters run beside it, *600 datatypes*, *1,968 variables*, *1,467 rules*, landing on "rules." (5.36 s), with *≈ 1,500* small under the last.
- caption (6.40 s): on "automatic." (7.68 s) the whole grid fills at once in machine type; on "Checking" (8.56 s) the you cursor sets at one corner, tiny against the grid, and one square under it turns from violet to blue; on "expensive" (9.64 s) a caption sets, *checking it is the expensive part*.

---

## S5. Answer Verifier (~2.9 min) *[Answer Verifier; findings; park finding, appendix Fig. 11]*

**S5.1: From an answer to a claim**
- The other half: the Answer Verifier. A simple answer: "Since you have at least $50, you can enter the park."
- It splits in two: the premise is the fact the answer relies on, the conclusion is what it says follows.
- Each half is written as logic using only the policy model's own variables; that's why the plain-English descriptions mattered.

*Voiceover (recorded, F19, 24.16 s; cues split 9.04 · logic 16.48 · vocab 18.48):*
> [warmly] Now the other half: the Answer Verifier. Take a simple answer: "Since you have at least fifty dollars, you can enter the park."
> {split} It splits in two. The premise is the fact the answer relies on. The conclusion is what it says follows.
> {logic} Each half is written as logic...
> {vocab} using only the policy model's own variables. That's why those plain-English descriptions mattered.

*Animation, slide S5-1 · From an answer to a claim*
- On "Verifier." (2.48 s) a heading sets, *Answer Verifier*; on "simple" (4.08 s) a chat bubble writes, *Since you have at least $50, you can enter the park.*
- split (9.04 s): on "two." (9.96 s) the bubble cuts after its comma into two amber halves; on "premise" (10.96 s) the left becomes *premise P: you have at least $50*; on "conclusion" (13.76 s) the right becomes *conclusion C: you can enter the park*, with ⇒ between.
- logic (16.48 s): on "logic..." (17.68 s) the halves re-letter in violet mono, P `(>= totalAdmissionFund 50)` and C `isEntryAllowed`.
- **The device: only the slots the grid already has.** vocab (18.48 s): **`outline`** from "only" (18.88 s): the grid (recurring 2) above loses its fill and keeps only the rims of its entry slots, each labelled with its variable name, until about 21.5 s; on "variables." (20.40 s) the two violet pieces rise into the two slots that match, `totalAdmissionFund` and `isEntryAllowed`, and seat there.
- On "descriptions" (22.92 s) the two slots show their descriptions, *money the visitor can spend* and *whether the visitor can enter*; on "mattered." (23.52 s) the grid's fill returns.

**S5.2: Three couriers**
- ARc's best trick: it translates the answer three times, independently. The three translations come back worded differently.
- The solver checks whether they mean the same thing by proof, not by comparing words. All three agree: confidence 3/3.
- Strictly: each translation has to imply the claim without making its own premises impossible.

*Voiceover (recorded, F20, 31.20 s; cues couriers 2.08 · cards 8.16 · check 11.36 · fine 24.64):*
> Here's Arc's best trick. {couriers} It doesn't translate the answer once. It translates it three times, independently.
> {cards} The three translations come back worded differently.
> {check} [intrigued] So the solver checks whether they mean the same thing... by proof, not by comparing words.
> [clear, steady voice] Same meaning, different wording? That's fine. All three agree, so the confidence is three out of three.
> {fine} Strictly speaking: each translation has to imply the claim, without making its own premises impossible.

*Animation, slide S5-2 · Three couriers*
- On "trick." (1.20 s) the park question and the bot's answer wait at the foot of the shaky bridge. couriers (2.08 s): on "once." (3.84 s) one violet courier token picks up the answer; on "three" (5.68 s) it becomes three couriers (recurring 3), each on its own rope across the bridge, arriving on "independently." (6.72 s).
- cards (8.16 s): on "worded" (9.84 s) three violet slips set in a column, the same claim in three wordings, `(not isEntryAllowed)`, `(= isEntryAllowed false)`, `(not (= isEntryAllowed true))`, each with its premises in a different order (*for example; variable names simplified*).
- **The device: proof links overruling a word diff.** check (11.36 s): on "solver" (11.76 s) the green solver block sets beside the slips; on "proof," (14.96 s) ⇔ links draw between slips 1 and 2 and slips 2 and 3, *proved equivalent*; on "comparing" (16.24 s) a word-by-word diff flashes red under the spellings that differ, and is struck out, *not this*.
- On "fine." (20.16 s) the three slips turn from translucent violet to solid amber; on "three." (23.68 s) a badge sets, *3/3*.
- fine (24.64 s): on "Strictly" (24.64 s) fine print writes along the bottom, `cf = |{ T : T ⊨ (P ⇒ C) and T ⊭ ¬P }| / 3`; on "imply" (27.20 s) `T ⊨ (P ⇒ C)` lights; on "impossible." (30.24 s) `T ⊭ ¬P` lights, *without making P impossible*.

**S5.3: When couriers disagree**
- Suppose one translation means something different. The solver finds two candidate claims: one backed by two translations, one by one.
- By default all three must agree, so ARc doesn't guess: it says the translation is ambiguous and shows both readings.
- The trick is "translate three times, and check the copies agree, by proof".

*Voiceover (recorded, F21, 27.28 s; cues claims 3.52 · dial 10.32 · callback 19.28):*
> Now suppose one translation means something different.
> {claims} The solver finds two candidate claims: one backed by two translations, and one backed by one.
> {dial} By default, all three must agree. So Arc doesn't guess. It says the translation is ambiguous, and shows you both readings.
> {callback} [thoughtful] Last time, the trick was "flip the property". Here, it's "translate three times, and check the copies agree, by proof."

*Animation, slide S5-3 · When couriers disagree*
- On "different." (2.48 s) the third slip turns back to translucent violet and its conclusion re-letters, `needsCredits` (*for example*). claims (3.52 s): on "two" (4.56 s) the slips regroup into two candidate claims: claim A, `C: ¬isEntryAllowed`, with two courier tokens beside it and a badge *2/3* on "two" (7.20 s); claim B, `C: needsCredits`, with one, badge *1/3* on "one." (9.44 s).
- dial (10.32 s): on "default," (10.48 s) a small threshold dial sets at *3/3*; on "agree." (12.48 s) neither badge reaches its mark.
- **The device: two answers pencilled into one square.** On "guess." (14.32 s) the conclusion's square in the grid takes both readings in faint violet pencil, one written over the other; on "ambiguous," (16.76 s) the finding strip's *TRANSLATION AMBIGUOUS (11, 9)* slot inks in violet; on "both" (18.04 s) the two readings slide out of the square and sit side by side.
- callback (19.28 s): on "flip" (20.88 s) a grey line sets at the bottom, *flip the property*; on "translate" (23.36 s) it's crossed through and *translate three times, check the copies agree, by proof* writes beside it.

**S5.4: The verdict ladder**
- Every check ends in one of seven findings, checked in order. First the translation problems: too complex, ambiguous, or no translation at all.
- Then logic: premises contradict the policy, impossible; the policy forces the opposite, invalid; it forces the conclusion, valid; neither, satisfiable.
- The first one that applies wins.

*Voiceover (recorded, F22, 27.52 s; cues logic 11.04 · order 25.20):*
> Every check ends in one of seven findings, and they're checked in order. First, translation problems: too complex, ambiguous, or no translation at all.
> {logic} Then, logic. Do the premises contradict the policy? Impossible. Does the policy force the opposite? Invalid. Does it force the conclusion? Valid. And if neither... satisfiable.
> {order} [clear, steady voice] The first one that applies, wins.

*Animation, slide S5-4 · The verdict ladder*
- On "seven" (1.68 s) the finding strip (recurring 5) moves to the centre as a list of seven slots; on "order." (3.96 s) a white pencil sets above the top slot.
- On "translation" (5.44 s) a bracket groups the first three, *translation problems*, each slot lettering in as it's said: *TOO COMPLEX (3, 7)* on "too" (7.20 s), *TRANSLATION AMBIGUOUS (11, 9)* on "ambiguous," (8.44 s), *NO TRANSLATIONS (2, 12)* on "no" (9.20 s).
- logic (11.04 s): on "logic." (11.68 s) a second bracket, *logic*; its four slots letter in with their tests in mono beside them: *IMPOSSIBLE (10)* `M ⊨ ¬P` on "Impossible." (15.20 s), *INVALID (7)* `M ∧ P ⊨ ¬C` on "Invalid." (18.48 s), *VALID (5)* `M ∧ P ⊨ C` on "Valid." (21.52 s), *SATISFIABLE (11)* *neither* on "satisfiable." (23.68 s).
- **The device: a pencil dropped down the list, stopping at the first slot that applies.** order (25.20 s): on "first" (25.40 s) the pencil drops, tapping each slot as it passes; on "wins." (26.80 s) it stops at *INVALID* (*for example*) and the two slots below it grey out.

**S5.5: Four pictures of entailment**
- Blue is every situation the policy and the premises allow; amber is where the conclusion is true.
- Blue inside amber: valid. Outside: invalid. Straddling the edge: satisfiable, it depends. No blue at all: the premises are impossible.

*Voiceover (recorded, F23, 22.96 s; cues vi 8.48 · si 14.56):*
> Here's a picture. Blue is every situation the policy and the premises allow. Amber is where the conclusion is true.
> {vi} Blue entirely inside amber: valid. Entirely outside: invalid.
> {si} Straddling the edge: satisfiable. It depends. And if there's no blue at all... the premises are impossible.

*Animation, slide S5-5 · Four pictures of entailment*
- On "picture." (0.40 s) a dark field sets, *every situation*; on "Blue" (1.44 s) a blue region forms in it, *allowed by the policy and the premises*; on "Amber" (5.60 s) a larger amber region, *the conclusion is true*.
- **The device: one blue region sliding through four positions.** vi (8.48 s): on "inside" (9.68 s) the blue region slides wholly inside the amber, *valid*; on "outside:" (12.48 s) it slides wholly out, *invalid*.
- si (14.56 s): on "Straddling" (14.56 s) it slides onto the amber edge, *satisfiable*; on "depends." (17.52 s) its two parts take small tags, *C true* and *C false*.
- On "no" (19.44 s) the blue shrinks to a point and is gone; on "impossible." (22.00 s) the empty spot is tagged *impossible: no situation fits*.

**S5.6: The park, verified**
- Back to the park. ARc translates the answer three times, all three agree, and the solver says: satisfiable.
- Possible you can't get in: no credits, $35.75. Possible you can: fifteen credits, under budget.
- ARc doesn't just say "not valid": it hands back both worlds, and the difference between them is exactly the loophole.

*Voiceover (recorded, F24, 26.32 s; cues stamp 6.88 · s1 8.40 · s2 13.56 · receipts 18.32):*
> Back to the park. Arc translates the answer three times, all three agree, and the solver says: {stamp} satisfiable.
> {s1} It's possible you can't get in: no credits, thirty-five seventy-five.
> {s2} And it's possible you can: fifteen credits, and you're under budget.
> {receipts} [thoughtful] Arc doesn't just say "not valid". It hands back both worlds... and the difference between them is exactly the loophole.

*Animation, slide S5-6 · The park, verified*
- On "park." (0.56 s) the three slips return (callback S5-2), with a badge *3/3* on "agree," (4.96 s); they merge into one amber claim, P `(and (= ageClass SENIOR) isLowSeason (= totalAdmissionFund 35.4))` and C `(not isEntryAllowed)`, which slides into the green solver block on "solver" (5.76 s).
- stamp (6.88 s): on "satisfiable." (6.88 s) the finding strip's *SATISFIABLE (11)* slot inks in amber.
- **The device: one square holding two pencilled answers, each a world.** s1 (8.40 s): the grid's *entry* square takes a pencilled ✗; on "credits," (10.80 s) a scenario card unfolds from it, `creditUnit = 0 · fee = 35.75 · entry = false`, *C can be true*.
- s2 (13.56 s): on "can:" (14.56 s) a pencilled ✓ joins the ✗ in the same square; on "fifteen" (15.44 s) a second card unfolds, `creditUnit = 3 (15 credits) · fee = 38.125 · entry = true`, *C can be false*.
- receipts (18.32 s): on "worlds..." (22.24 s) the two cards slide under small copies of the two receipts (recurring 4); on "loophole." (25.52 s) the one value that differs, `creditUnit 0 → 3`, lights on both.

**S5.7: Feedback you can act on**
- Every finding comes with evidence: the rules that justify it, so anyone can re-check it; scenarios; the two readings that disagree; the words it couldn't translate.
- That evidence turns out to be the most useful part.

*Voiceover (recorded, F25, 15.28 s; cues caption 12.08):*
> Every verdict comes with evidence: the rules that justify it, so anyone can re-check it. Scenarios. The two readings that disagree. The words it couldn't translate.
> {caption} That evidence turns out to be the most useful part.

*Animation, slide S5-7 · Feedback you can act on*
- **The device: evidence tabs unfolding under each finding.** On "evidence:" (1.52 s) the finding strip lies across the upper half; on "rules" (2.64 s) tabs unfold under *VALID*, *INVALID* and *IMPOSSIBLE*, *the rules used*, and on "re-check" (5.16 s) a small tag under them, *re-checkable with a theorem prover*.
- On "Scenarios." (6.40 s) a tab unfolds under *SATISFIABLE* holding two small scenario cards (callback S5-6); on "readings" (8.00 s) one under *TRANSLATION AMBIGUOUS*, *two readings + an assignment that separates them*; on "words" (10.04 s) one under *NO TRANSLATIONS*, *the text it couldn't translate*.
- caption (12.08 s): on "evidence" (12.40 s) the tabs brighten together; on "useful" (14.24 s) a caption sets, *the evidence is the most useful part*.

---

## S6. Closing the loop (~2.1 min) *[Fig. 4; appendix Tables 2, 3, 5; airline case study]*

**S6.1: Revising answers**
- Feed the evidence back to the chatbot, and its answers get better: over three rounds, valid answers go from 9% to 46%. Scenarios are exactly what a chatbot needs to fix a "depends" answer.
- Invalid answers get fixed most often (83.3% within five rounds); impossible ones never do (0%).
- That's usually a problem with the policy model, not the answer.

*Voiceover (recorded, F26, 25.76 s; cues bars 4.48 · table 17.12 · lesson 22.21):*
> [warmly] Feed that evidence back to the chatbot, and its answers get better.
> {bars} Over three rounds, the share of valid answers goes from nine percent to forty-six. Scenarios are exactly what a chatbot needs to fix a "depends" answer: here's the condition you forgot.
> {table} [clear, steady voice] Invalid answers get fixed most often. Impossible ones never do.
> {lesson} [thoughtful] That's usually a problem with the policy model, not the answer.

*Animation, slide S6-1 · Revising answers*
- On "chatbot," (1.72 s) a small loop draws at the left, *answer → ARc → not valid → evidence → revised answer → ARc*; on "better." (3.44 s) a pencil goes round it once, erasing and rewriting the answer.
- **The device: green eating amber in one stacked bar per round.** bars (4.48 s): on "three" (4.72 s) four stacked bars set at the right, *rounds 0–3*, banded in finding colours; on "nine" (7.60 s) the first bar's green band reads *9%*; on "forty-six." (8.64 s) the green grows bar by bar to *46%*, mostly into the amber *satisfiable* band; a note under the bars, *valid share from the source; other bands illustrative*.
- On "Scenarios" (10.08 s) an amber scenario card slides from the bars into the loop; on "forgot." (16.28 s) it lands on the answer as a pencilled insert, *the condition you forgot*.
- table (17.12 s): a small table builds under the bars, *fixed within five rounds*: *Invalid 83.3% · 2.40 rounds* lights on "Invalid" (17.12 s), with *Satisfiable 68.8% · 1.45*, *No Translation 40.0% · 2.33* and *Ambiguous 24.6% · 1.71* setting under it; *Impossible 0% · n/a* lights red on "Impossible" (20.12 s).
- lesson (22.21 s): on "policy" (23.68 s) arrows from the *Impossible*, *Ambiguous* and *No Translation* rows turn away from the answer and point at the grid, *fix the policy model*.

**S6.2: Judges too easy to please**
- Run the same loop with other checkers as the teacher: the single-judge checkers call nearly every answer valid within a few rounds.
- Check those final answers against the policy model, and only about one in ten holds up.
- On fourteen questions people marked unanswerable, ARc approved one revised answer; the single judges approved all fourteen. An easy checker teaches the chatbot to satisfy the checker, not the policy.

*Voiceover (recorded, F27, 30.72 s; cues race 3.60 · rejudge 9.76 · fourteen 15.64):*
> Now run the same loop with other checkers as the teacher.
> {race} [wry] The single-judge checkers are delighted. Within a few rounds, nearly every answer is valid.
> {rejudge} [clear, steady voice] But check those final answers against the policy model, and only about one in ten holds up.
> {fourteen} On fourteen questions that people marked unanswerable, Arc approved one revised answer. The single judges approved all fourteen.
> A checker that's easy to satisfy teaches the chatbot to satisfy the checker... not the policy.

*Animation, slide S6-2 · Judges too easy to please*
- On "teacher." (2.64 s) the loop returns small at the left, its checker re-lettered *other checkers*. race (3.60 s): on "single-judge" (3.84 s) a line chart sets, *share judged valid* over *10 rounds*; on "delighted." (5.32 s) the single-judge lines climb steeply, reaching *99–100%* on "valid." (8.88 s); the three-judge ensemble's line stops at *77.6%*, ARc's at *23.6%*.
- **The device: approvals that dissolve when checked against the policy.** rejudge (9.76 s): on "check" (10.04 s) the single judges' final approvals stand as a wall of green tiles; on "policy" (11.96 s) the grid (recurring 2) sets beside the wall; **`pixelDissolve`** from "only" (13.08 s) to "up." (14.80 s): about nine tiles in ten dissolve away, pixel by pixel, and the rest stand, *9.6–11.3% sound*; the ensemble's smaller wall beside it keeps *32.2%*.
- fourteen (15.64 s): on "unanswerable," (17.68 s) fourteen question cards set in a row, *people: not answerable*; on "one" (19.68 s) one green check over a single card, *ARc: 1*; on "fourteen." (23.48 s) violet checks over all fourteen, *single judges: 14*, with a smaller line, *three-judge ensemble: 9*.
- On "satisfy" (27.92 s) the chatbot's arrow bends toward the checker; on "policy." (30.16 s) the grid sits beside it unreached, dimmed.

**S6.3: The airline: Impossible**
- A real airline's refund rules. "My flight operated, but I was denied boarding. Do I get a refund?" "Yes."
- Premises: the flight operated, the passenger didn't travel, the reason was denied boarding. Two rules light up: operated and didn't travel ⇒ no refund; denied boarding ⇒ refund. They collide: impossible.
- The document says "no refund" early and lists the exceptions much later; the formalization missed the link, and the finding points right at it.

*Voiceover (recorded, F28, 41.12 s; cues premises 10.00 · rules 17.12 · crash 28.06 · caption 31.74):*
> Now a real policy: an airline's refund rules. "My flight operated, but I was denied boarding. Do I get a refund?" "Yes."
> {premises} The premises: the flight operated, the passenger didn't travel, and the reason was denied boarding.
> {rules} Two rules in the model light up. One says: if the flight operated and you didn't travel, no refund. The other says: denied boarding means a refund.
> {crash} [intrigued] They collide. Arc says: impossible.
> {caption} [clear, steady voice] The document says "no refund" early, and lists the exceptions much later. The formalization missed the link... and the verdict points right at it.

*Animation, slide S6-3 · The airline: Impossible*
- On "airline's" (2.16 s) a paper-white document sets at the left, *an airline's refund policy* (no name); on "operated," (4.88 s) a chat bubble, *My flight operated, but I was denied boarding. Do I get a refund?*; on "Yes." (8.96 s) the bot replies, *Yes.*
- premises (10.00 s): amber premise chips set in a row: *flight operated* on "operated," (11.76 s), *didn't travel* on "didn't" (13.28 s), *reason = denied boarding* on "denied" (15.44 s).
- **The device: two entries crossing at a square that needs two different letters.** rules (17.12 s): on "light" (18.24 s) two blue entries in the grid light; on "if" (20.24 s) the across entry writes, `operated ∧ ¬travelled ⇒ ¬refund`; on "denied" (25.44 s) the down entry, `deniedBoarding ⇒ refund`; on "refund." (26.88 s) they meet at the *refund* square, the across demanding ✗ and the down ✓.
- crash (28.06 s): **`tear`** from "collide." (28.16 s) to about 29.5 s: the grid tears through the crossing square along a jagged line, and the two halves rest apart. On "impossible." (30.40 s) the finding strip's *IMPOSSIBLE (10)* slot inks red, *the premises contradict the model itself*.
- caption (31.74 s): on "early," (33.76 s) a line on the document's first page lights, *no refund*; on "later." (36.00 s) a page far down lights its exceptions; on "link..." (38.56 s) a dashed link tries to draw between them and stops short; on "points" (39.84 s) an arrow runs from the IMPOSSIBLE slot to the tear.

**S6.4: Vetting pays**
- Vetting turned up real ambiguities in the document itself: does a death on the day of travel count, or only before it? Does the five-hour-delay refund require that you didn't travel? Only a person can answer those.
- After a few hours of vetting, soundness went from 96.8% to 100%, and recall nearly doubled (25% → 45.5%).
- About a third of the tests were held back from the vetting.

*Voiceover (recorded, F29, 27.76 s; cues notes 4.48 · gauges 14.96 · caption 22.68):*
> Vetting also turned up real ambiguities in the document itself.
> {notes} Does a death on the day of travel count, or only before it? Does the five-hour-delay refund require that you didn't travel? Only a person can answer those.
> {gauges} After a few hours of vetting, soundness went from ninety-six point eight percent to a hundred, and recall nearly doubled.
> {caption} About a third of the tests were held back from the vetting, so this isn't marking its own homework.

*Animation, slide S6-4 · Vetting pays*
- **The device: a test-solver's query flags in the margin.** On "ambiguities" (1.76 s) the refund document returns. notes (4.48 s): on "death" (4.72 s) a white pencil query flag sets in its margin, *death on the day of travel: counts, or only before?*; on "five-hour-delay" (8.92 s) a second, *5-hour-delay refund: only if you didn't travel?*; on "person" (13.04 s) the you cursor picks both flags up.
- gauges (14.96 s): on "hours" (15.68 s) a tag, *several person-hours of vetting*; two before/after bars build: *soundness* from *96.8%* on "ninety-six" (17.72 s) to *100%* on "hundred," (19.64 s); *recall* from *25%* on "recall" (20.80 s) to *45.5%* on "doubled." (21.64 s).
- caption (22.68 s): on "third" (23.08 s) a deck of test cards splits and about a third slides aside behind a line, *held out from vetting*; on "homework." (26.96 s) a caption sets, *not marking its own homework*.

---

## S7. What "99% sound" means (~2.2 min) *[metrics; benchmark; Table 1, v2]*

**S7.1: Precision vs soundness**
- Two questions you could ask. Precision: when it says valid, how often is it right? Soundness, as measured here: out of all requests, how often does a wrong "valid" slip through? Someone running thousands of chats a day cares about the second.
- A caveat: a measured rate, not a proof. Refusing to answer pushes it up, so recall is always reported alongside it.

*Voiceover (recorded, F30, 30.64 s; cues precision 5.84 · soundness 10.00 · caveat 20.96):*
> So what does "ninety-nine percent sound" mean? There are two questions you could ask.
> {precision} Precision: when it says valid, how often is it right?
> {soundness} Or the paper's soundness: out of all the requests, how often does a wrong "valid" slip through? Someone running thousands of chats a day cares about the second.
> {caveat} [thoughtful] One caveat: this is a measured rate, not a proof. And refusing to answer makes it go up, which is why recall is always reported alongside it.

*Animation, slide S7-1 · Precision vs soundness*
- On "ninety-nine" (0.96 s) a heading sets, *99% sound?*, over a field of forty small squares, *requests* (*illustrative*); on "two" (4.00 s) two empty frame labels, *precision* and *soundness (as measured here)*.
- precision (5.84 s): on "valid," (7.60 s) ten squares turn green, *said Valid*, one of them red, *wrong*; the *precision* frame closes round the ten, `TP ÷ (TP + FP)`, *illustrative: 1 wrong out of 10 Valid verdicts*.
- **The device: the same red square inside two different frames.** soundness (10.00 s): on "soundness:" (11.28 s) the soundness frame closes round all forty, `1 − FP ÷ all decisions`, *illustrative: 1 wrong Valid out of 40 requests*; on "slip" (15.60 s) the red square pulses inside both frames; on "second." (19.84 s) the soundness frame brightens.
- caveat (20.96 s): on "measured" (22.80 s) a footnote sets, *a measured rate, not a logical guarantee*; on "refusing" (25.08 s) three green squares, the red one among them, turn grey (*abstains*), and a soundness readout ticks up; on "recall" (27.84 s) a recall readout beside it ticks down.

**S7.2: The benchmark**
- It starts from ConditionalQA: questions about real government documents, with answers that depend on conditions.
- The answers were mutated to make harder cases (drop a condition, negate the claim, merge in a contradiction): 563 examples, each run three times by every method.
- The policy models were generated automatically and never vetted: ARc with no human help.

*Voiceover (recorded, F31, 28.64 s; cues mutate 8.24 · bar 16.00 · runs 19.12):*
> The benchmark starts from Conditional Q-A: questions about real government documents, with answers that depend on conditions.
> {mutate} The authors mutated the answers to make harder cases: drop a condition, negate the claim, merge in a contradiction.
> {bar} That gives five hundred sixty-three examples. {runs} Every method runs each one three times.
> [clear, steady voice] And the policy models were generated automatically, and never vetted. This is Arc with no human help.

*Animation, slide S7-2 · The benchmark*
- On "Conditional" (1.28 s) a stack of question cards sets, *ConditionalQA: 391 labelled Q&As over 59 documents*; on "government" (4.40 s) paper-white document icons stand behind it.
- **The device: one answer edited three ways in pencil.** mutate (8.24 s): on "mutated" (8.88 s) one answer card lifts out into three copies; on "drop" (11.80 s) a pencil strikes a condition from the first, → *SATISFIABLE*; on "negate" (12.92 s) a *not* is inserted in the second, → *INVALID*; on "merge" (14.08 s) a contradicting clause is spliced into the third, → *IMPOSSIBLE*.
- bar (16.00 s): on "five" (16.56 s) *ConditionalQA-logic: 563 examples* and a bar, *377 Valid*, *186 not*: *112 Invalid · 56 Satisfiable · 4 Impossible · 14 No Translations*.
- runs (19.12 s): on "three" (20.80 s) the bar triples, *× 3 runs = 1,689 decisions*; on "never" (25.04 s) a tag, *policy models auto-generated, not vetted*; on "human" (27.68 s) the you cursor's place shows only a dashed outline, *no human help*.

**S7.3: The scoreboard**
- Each dot is one method on the same examples: up is safer, right approves more of the correct answers.
- LLM judges sit under 99%; hallucination detectors approve many good answers but let far more bad ones through; the other neurosymbolic methods are all over the place. ARc lands at 99.4%.
- Only LINC also clears 99%, and it gives no verdict on four decisions in ten; ARc fails on five. ARc pays with recall, approving about one correct answer in seven: on purpose, since "not valid" means revise or escalate, not "wrong".

*Voiceover (recorded, F32, 44.88 s; cues baselines 9.20 · arc 22.16 · line 25.20 · caption 34.16):*
> Here's the scoreboard. Each dot is one method, on the same examples. Up is safer. Right approves more of the correct answers.
> {baselines} The L-L-M judges sit just under ninety-nine percent. Hallucination detectors approve lots of good answers... but let far more bad ones through. And the other neurosymbolic methods are all over the place.
> {arc} [satisfied] Arc lands at ninety-nine point four.
> {line} [clear, steady voice] Only one other method clears the line: Link, which gives no verdict at all on four in ten decisions. Arc fails on five.
> {caption} And Arc pays with recall. It approves only about one in seven correct answers. That's deliberate. A "not valid" means revise, or escalate... not "wrong".

*Animation, slide S7-3 · The scoreboard*
- On "dot" (1.76 s) axes draw: on "Up" (4.96 s) the vertical, *soundness*, 82–100%, *up is safer*; on "Right" (6.56 s) the horizontal, *recall*, *approves more correct answers*; a dashed line at *99%*.
- **The device: dots falling to their heights, then ringed by the decisions they wouldn't make.** baselines (9.20 s): each dot falls from the top edge and settles at its place. On "judges" (9.92 s) the LLM judges, violet: *3 judges, all agree* at 98.2% and 32.4%, *one judge, extended thinking* at 97.1% and 55.0%. On "Hallucination" (12.80 s) the detectors, grey: *SelfCheckGPT* at 93.0% and 86.3%, *FACTS Grounding* at 83.8% and 87.6%, their false approvals *118* and *274* tagging them on "through." (17.76 s). On "neurosymbolic" (19.12 s) two hollow dots, *Logic-LM* at 98.0% and 18.6%, *LINC* at 99.9% and 6.6%.
- arc (22.16 s): on "ninety-nine" (23.12 s) ARc's three dots fall last, in green: *3 translations, 3/3* at 99.4% and 14.9%, *2/3* at 99.2% and 16.9%, *1 translation* at 98.4% and 28.0%.
- line (25.20 s): on "line:" (27.16 s) the dashed line brightens and every dot under it dims; on "Link," (27.84 s) LINC's dot grows a hollow ring sized by its gaps, *no verdict on 696 of 1,689*; on "five." (33.20 s) ARc's ring, a thin circle, *5*.
- caption (34.16 s): on "recall." (35.28 s) a drop line runs from ARc's dot to *14.9%*; on "seven" (37.84 s) *about 1 correct answer in 7 approved*; on "escalate..." (42.88 s) a caption sets, *not valid = revise or escalate, not wrong*.

**S7.4: What three couriers buy**
- With a single translation ARc sits at 98.4%, about the same as three LLM judges voting.
- The three couriers cut false approvals by more than half: the false-positive rate falls from 4.8% to 1.8% (27 → 10 false approvals).
- Relax the vote to two out of three and win back some recall for a little soundness: the dial an operator gets.

*Voiceover (recorded, F33, 27.28 s; cues three 8.72 · vote 16.72 · bow 24.99):*
> Zoom in on Arc. With a single translation, it sits at ninety-eight point four, about the same as three L-L-M judges voting.
> {three} Add the three couriers, and false approvals fall by more than half: from four point eight percent of decisions, to one point eight.
> {vote} Relax the vote to two out of three, and you win back some recall, for a little soundness. That's the dial an operator gets.
> {bow} [warmly] Three couriers. Take a bow.

*Animation, slide S7-4 · What three couriers buy*
- On "Zoom" (0.00 s) the camera pushes in on ARc's corner of the scoreboard; on "single" (2.00 s) the one-translation dot lights, *98.4%*; on "three" (6.56 s) the three-judge dot beside it, *98.2%*, *about the same*.
- **The device: three couriers carrying the dot over the line.** three (8.72 s): on "couriers," (9.36 s) the three couriers (recurring 3) run in under the dot and lift it past the 99% line to *99.4%*; on "half:" (12.16 s) a counter beside it, *false approvals 27 → 10*; on "four" (13.28 s) *4.8%* and on "one" (15.36 s) *1.8%*, labelled *false-positive rate, of not-Valid decisions*.
- vote (16.72 s): callback S5-3: on "two" (17.68 s) the threshold dial turns from *3/3* to *2/3*, and the dot slides right and a little down, *recall 16.9%*, *soundness 99.2%*; on "dial" (22.72 s) a tag on the dial, *the operator's choice*.
- bow (24.99 s): on "Three" (24.99 s) the couriers line up under the dot; on "bow." (26.56 s) they dip once, together.

---

## S8. Trust, limits, neighbours (~1.6 min) *[discussion; limitations; related work]*

**S8.1: The trust tower**
- What are you trusting? At the bottom, the document itself: is it even consistent? Then the policy model: did it capture the document? That's what vetting is for. Then the translations, checked three ways. On top, the solver: the only fully mechanical part, and the smallest.
- Even the park has a crack: is the tax charged on the credits too? The model's reading decides the verdict; soundness heavily depends on the quality of the policy model.
- Lean's has the same shape, with a much softer bottom here.

*Voiceover (recorded, F34, 38.40 s; cues model 7.12 · trans 12.48 · solver 15.60 · crack 21.28 · lean 33.76):*
> So what are you actually trusting? At the bottom, the document itself. Is it even consistent?
> {model} Then the policy model: did it capture the document? That's what vetting is for.
> {trans} Then the translations, checked three ways.
> {solver} And on top, the solver: the only fully mechanical part... and the smallest.
> {crack} [thoughtful] Even the park has a crack. Is the tax charged on the credits too? The model's reading decides the verdict. In the paper's own words, soundness heavily depends on the quality of the policy model.
> {lean} [clear, steady voice] Lean's tower had the same shape. This one has a much softer bottom.

*Animation, slide S8-1 · The trust tower*
- **The device: a pile of four sheets on the desk, each smaller than the one beneath** (*illustration*). On "trusting?" (1.60 s) an empty patch of desk; on "bottom," (3.16 s) the paper-white document sheet settles, *the document*; on "consistent?" (5.92 s) the two query flags from S6-4 stick to its edge (callback).
- model (7.12 s): on "policy" (7.76 s) the blue grid sheet, smaller, settles on it, *the policy model*; on "vetting" (11.12 s) the you cursor ticks its corner, *vetted*. trans (12.48 s): on "translations," (12.88 s) a smaller violet sheet with three courier lines, *the translations*, its lines lighting one by one from "three" (14.40 s).
- solver (15.60 s): on "solver:" (16.72 s) a small green card settles on top, *the solver*; on "mechanical" (18.40 s) it lights solid; on "smallest." (20.24 s) a size tag measures it against the document sheet, *the smallest*.
- crack (21.28 s): on "crack." (22.48 s) a hairline crack runs across the grid sheet; on "tax" (23.84 s) a tag at the crack, *is the 10% tax charged on the credit purchase too?*; on "decides" (27.00 s) the two receipts (recurring 4) flicker beside it, red and green trading places; on "soundness" (30.08 s) a quote sets along the bottom, *"Soundness of ARc heavily depends on the quality of the policy model."*
- lean (33.76 s): on "Lean's" (33.76 s) a faint outline of a second pile sets at the right, tagged *Lean*, its bottom sheet *your model*; on "softer" (37.28 s) the bottom two sheets of our pile go soft at the edges.

**S8.2: Limits**
- Tables, cross-references and unstated assumptions are hard to formalize; pronouns and time are slippery.
- Each check costs three LLM calls and several seconds; vetting is a real upfront cost; mutated benchmark answers may not look like a chatbot's real mistakes.
- Next: smarter vetting, better translators, richer logic, and three nines.

*Voiceover (recorded, F35, 28.96 s; cues lang 7.52 · cost 10.64 · people 14.96 · bench 17.44 · next 22.48):*
> The authors are upfront about the limits. Tables, cross-references and unstated assumptions are hard to formalize.
> {lang} Pronouns, and time, are slippery.
> {cost} Each check costs three L-L-M calls, and several seconds.
> {people} Vetting is a real upfront cost.
> {bench} And mutated benchmark answers may not look like a chatbot's real mistakes.
> {next} Next on their list: smarter vetting, better translators, richer logic... and three nines.

*Animation, slide S8-2 · Limits*
- **The device: limits dropped in as black squares that stop the grid's entries.** On "limits." (1.60 s) the grid (recurring 2) sets wide across the frame; on "Tables," (2.64 s) a black square drops in and cuts an entry short, *tables, cross-references, unstated assumptions*; lang (7.52 s): on "Pronouns," (7.52 s) a second, *pronouns and time*.
- cost (10.64 s): on "three" (11.92 s) a third, *3 LLM calls per check, about 5–15 s*; people (14.96 s): on "upfront" (16.16 s) a fourth, *vetting: a real upfront cost*.
- bench (17.44 s): on "mutated" (17.68 s) a fifth, *mutated answers ≠ real mistakes?*
- next (22.48 s): on "smarter" (23.84 s) a white pencil arrow writes past the first black square, *smarter vetting*; then *better translators* on "better" (24.96 s), *richer logic* on "richer" (26.24 s), and *three nines (99.9%)* on "nines." (28.16 s).

**S8.3: Neighbours**
- LLM judges and hallucination checkers give no formal guarantee. Other neurosymbolic reasoners formalize everything, every time. Math autoformalization starts from theories people have already written down. Languages like Catala have people write the law in logic directly.
- ARc formalizes the policy once, has people vet it, and cross-checks every answer's translation, by proof.

*Voiceover (recorded, F36, 28.88 s; cues diff 3.12 · boat 21.84):*
> So where does Arc sit among its neighbours?
> {diff} L-L-M judges and hallucination checkers give no formal guarantee. Other neurosymbolic reasoners formalize everything, every time. Math autoformalization starts from theories that people have already written down. And languages like Catala have people write the law in logic directly.
> {boat} Arc formalizes the policy once, has people vet it, and cross-checks every answer's translation, by proof.

*Animation, slide S8-3 · Neighbours*
- **The device: ARc's entry crossing four neighbours, one shared square each.** On "neighbours?" (2.00 s) a blank across entry sets through the middle of the frame, *ARc*.
- diff (3.12 s): four down entries cross it in turn, the shared square lettered with what they share, the rest of the entry with how they differ: on "judges" (3.68 s) *LLM judges & hallucination checkers*, sharing *check answers*, and on "guarantee." (6.56 s) *no formal guarantee*; on "neurosymbolic" (8.00 s) *LINC, Logic-LM, SAT-LM, Proof of Thought*, sharing *LLM writes logic*, and on "every" (10.96 s) *formalize everything, every time*.
- On "Math" (12.24 s) *math autoformalization*, sharing *a prover decides*, and on "written" (16.00 s) *theories already written by people*; on "Catala" (18.08 s) *policy languages like Catala*, sharing *rules as logic*, and on "directly." (20.76 s) *people write the law in logic*.
- boat (21.84 s): ARc's own squares fill: *formalize the policy once* on "once," (23.44 s), *people vet it* on "vet" (24.64 s), *cross-check every answer's translation* on "cross-checks" (25.60 s); on "proof." (28.44 s) the entry inks blue.

---

## S9. Outro (~0.4 min) *[overview, Fig. 1]*

**S9.1: Valid, with its work shown**
- Back at the park, the chatbot gets the scenarios and tries again: "Yes. Buy fifteen credits, and you'll pay about $35.34." Valid.
- You can't make a language model certain. But you can write the rules down once, check them with people, translate every answer three times, and let a solver decide. And when it says "valid", it shows its work.

*Voiceover (recorded, F37, 24.32 s; cues yes 4.40 · valid 9.68 · merge 10.64 · title 21.49):*
> Back at the park, the chatbot gets the scenarios, and tries again.
> {yes} "Yes. Buy fifteen credits, and you'll pay about thirty-five thirty-four." {valid} Valid.
> {merge} [thoughtful] You can't make a language model certain. But you can write the rules down once, check them with people, translate every answer three times... and let a solver decide.
> {title} [warmly] And when it says "valid", it shows its work.

*Animation, slide S9-1 · Valid, with its work shown*
- On "park," (0.56 s) the chat window from S0-1 returns (callback); on "scenarios," (2.24 s) the two scenario cards from S5-6 slide into the bot; on "again." (3.52 s) a typing cursor blinks in its bubble.
- yes (4.40 s): on "Yes." (4.40 s) the bot's new reply writes, *Yes. Buy 15 credits, and you'll pay about $35.34.*, finishing on "thirty-four" (8.48 s).
- valid (9.68 s): on "Valid." (9.68 s) the finding strip's *VALID (5)* slot inks green beside the reply, and its evidence tab unfolds under it, *the rules used* (callback S5-7).
- **The device: the work shown, closing into the five squares.** merge (10.64 s): round the reply the pieces return, one per phrase: the inked grid on "rules" (14.32 s), the you cursor's tick on "people," (16.24 s), the three couriers on the shaky bridge on "three" (18.24 s), the solver's light on "decide." (20.40 s); they draw together into one diagram, policy above and answer below, and shrink into the five squares of S2-1 (callback).
- title (21.49 s): on "shows" (23.40 s) the title sets across the upper third, *Checking the Chatbot*; nothing moves after "work." (23.92 s).

---

## Appendix A: Facts and corrections

From the old outline's production frame, running examples and Appendix A (all from arXiv 2511.09008 v2). Those that bear on what is shown:
1. **Version.** Every figure is from v2. v1 (Nov 2025) reports different figures (e.g. ARc 99.2% soundness, 15.6% recall, older baselines) and lacks the LINC and Proof of Thought rows. The screen never cites a version; it simply uses v2's numbers.
2. **The park arithmetic** (prose of the source's park example), as checked in the old outline: $37.50 → $22.50 → $32.50 → $35.75 without credits; $28.125 → $38.125 → 15 credits for $9 → $32.125 → $35.3375 with them. The 15-credit limit: half of $38.125 is $19.06, so 20 credits would exceed it. Shown exactly on the receipts (S3-2, S3-3); the bot's revised reply and the voice round to $35.34.
3. **The solver's scenario values.** The source's figure lists `cashAmount = 23.181` where its prose computes $23.125. The screen shows the prose arithmetic on the receipts, and in the scenario cards only the rounded variables (`creditUnit`, `fee`, `entry`), never `cashAmount` (S5-6).
4. **The judges in the cold open** were Claude Sonnet 3.7 and Opus 4.1 with reasoning (source appendix figures); both judged "No" valid, reasoning "$0.35 short". They are drawn as two generic violet chat icons, unnamed (S0-1).
5. **The tax caveat:** the verdict rests on the model's reading that the 10% tax applies to the credit purchase too (S8-1).
6. **The policy unit** (source's Fig. 2): variable names as there; the enum values `CHILD, ADULT, SENIOR` are illustrative (S4-2). The variable description quoted, "Whether the admission day is in the low season", is the old outline's.
7. **The logic** (source's Fig. 6): `Int`, `Real`, `Bool`, enumerations; `+ − × ÷`, `= < ≤ > ≥`, and the boolean connectives; quantifier-free, nonlinear integer and real arithmetic (QF_NIRA) (S4-4).
8. **Scaling run:** a 274-page document became 600 datatypes, 1,968 variables and 1,467 rules; the voice rounds the rules to "about fifteen hundred" (S4-7).
9. **Confidence:** for each candidate claim ⟨P, C⟩, the number of translations T with `T ⊨ (P ⇒ C)` and `T ⊭ ¬P`, out of 3; default threshold 3/3 (S5-2, S5-3).
10. **Findings and precedence** as in the terminology list (S5-4); feedback per finding as the voice lists it (S5-7). The old outline's fifth kind of feedback, *logic warnings* (premises or conclusions always true or false), is not voiced and not shown.
11. **Revision with ARc feedback** (source's Fig. 4): valid share 9% → 46% over three rounds; the other bands are illustrative (S6-1). **Success within five rounds** (source's appendix table): Invalid 83.3% (2.40 rounds), Satisfiable 68.8% (1.45), No Translation 40.0% (2.33), Ambiguous 24.6% (1.71), Impossible 0% (n/a).
12. **Other checkers as teachers** (source's appendix table, 10 rounds): single-judge checkers reach 99–100% "valid"; the three-judge ensemble 77.6%; ARc 23.6%. Re-judged with ARc as the reference: single judges 9.6–11.3% sound, ensemble 32.2%. On 14 questions people marked not answerable: ARc approved 1 revised answer, the three-judge ensemble 9, the single judges all 14 (S6-2). The old outline flags this table as easy to misread in extraction; the numbers above are its reading.
13. **Airline case study** (source's appendix table): unvetted 96.8% sound, 25% recall; vetted 100% sound, 45.5% recall; about a third of the tests held out; vetting took "several person-hours". The source names the airline in a table caption; the screen says only *an airline's refund policy* (S6-3, S6-4).
14. **Benchmark:** ConditionalQA (391 labelled Q&As over 59 documents) → ConditionalQA-logic, 563 examples: 377 Valid, 186 not (112 Invalid, 56 Satisfiable, 4 Impossible, 14 No Translations); each method run 3 times: 1,689 decisions; policy models auto-generated and not vetted (S7-2). Checked: 112 + 56 + 4 + 14 = 186; 377 + 186 = 563; 563 × 3 = 1,689.
15. **Scoreboard (Table 1 of v2)**, soundness / recall / false positives: ARc 3 translations 3/3 99.4% / 14.9% / 10; ARc 2/3 99.2% / 16.9% / 14; ARc single translation 98.4% / 28.0% / 27; LLM judges, 3 judges 3/3 98.2% / 32.4% / 30; one LLM judge with extended thinking (Sonnet 4.5 in the source) 97.1% / 55.0% / 49; SelfCheckGPT 93.0% / 86.3% / 118; FACTS Grounding, response-level 83.8% / 87.6% / 274; Logic-LM 98.0% / 18.6% / 33 (+1,149 errors); LINC 99.9% / 6.6% / 1 (+696 errors). Only ARc and LINC clear 99%; LINC gives no verdict on 696 of 1,689 decisions (41%, the voice's "four in ten"), ARc on 5. Each soundness checks against `1 − FP ÷ 1,689` (e.g. 1 − 10/1,689 = 99.41%). The judge with extended thinking is labelled generically on screen (S7-3).
16. **What the three translations buy:** single → three: soundness 98.4 → 99.4%, false-positive rate 4.8 → 1.8%, recall 28.0 → 14.9%; threshold 3/3 → 2/3: recall 16.9%, soundness 99.2%. **Correction:** the false-positive rate is false approvals over the 558 not-Valid decisions (186 × 3): 27/558 = 4.8%, 10/558 = 1.8%. The recorded voice says "four point eight percent of decisions, to one point eight" (F33), which is loose; the screen labels the rate *of not-Valid decisions* and shows the counts 27 → 10 (S7-4; Appendix D).
17. **"Just under ninety-nine percent"** (F32, recorded) describes the two LLM-judge dots at 98.2% and 97.1%; the screen shows both values.
18. **Soundness** here is a measured rate, not a proof-theoretic guarantee, and abstaining raises it, so recall is always reported with it (S7-1). The tallies in S7-1 (1 wrong of 10 Valid; 1 wrong Valid of 40 requests) are illustrative, as in the old deck.
19. **Limits and future work** (source's discussion): tables, cross-references, implicit assumptions; ambiguous pronouns and implicit time scope; three LLM calls per check, about 5–15 s; vetting "a significant upfront cost"; mechanically mutated answers may not look like real mistakes; future: focused vetting, fine-tuned translators, richer logics, "three nines" (S8-2).
20. **The quote** in S8-1, "Soundness of ARc heavily depends on the quality of the policy model.", is the source's sentence as the old outline gives it; on screen it carries quotation marks and no attribution.
21. **Not confirmed, so not shown:** which SMT solver ARc uses in production (Z3 is never named); the Bedrock Guardrails console (no UI is drawn); the author count and launch timing; the adoption examples.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records how the script wrote the terms that were spoken. Nothing here is to be re-recorded.

| Written on screen | Written in the script (as spoken) | Where |
|---|---|---|
| ARc | "Arc" | F08, F20, F21, F24, F27, F28, F31, F32, F33, F36 |
| LINC | "Link" | F32 |
| LLM, LLMs | "L-L-M", "L-L-Ms" | F04, F07, F08, F12, F13, F16, F33, F35, F36 |
| AI | "A-I" | F01 |
| SMT, SMT-LIB | "S-M-T", "S-M-T lib" | F15, F13 |
| ConditionalQA | "Conditional Q-A" | F31 |
| neurosymbolic | "neurosymbolic" | F08, F32, F36 |
| $35.40 | "thirty-five dollars and forty cents" | F01 |
| $37.50 | "Thirty-seven fifty" | F10 |
| $35.75 | "thirty-five seventy-five" | F10, F24 |
| $0.35 over | "Thirty-five cents over budget" | F10 |
| $38.125 | "thirty-eight dollars and change" | F11 |
| $35.3375, $35.34 | "about thirty-five thirty-four" | F11, F37 |
| $0.60 | "sixty cents" | F09 |
| 274 pages | "two-hundred-seventy-four-page" | F18 |
| 1,467 rules | "about fifteen hundred rules" | F18 |
| 3/3, 2/3 | "three out of three", "two out of three" | F20, F33 |
| 9% → 46% | "nine percent to forty-six" | F26 |
| 96.8% → 100% | "ninety-six point eight percent to a hundred" | F29 |
| 99% | "ninety-nine percent" | F30, F32 |
| 99.4% | "ninety-nine point four" | F32 |
| 98.4% | "ninety-eight point four" | F33 |
| 4.8% → 1.8% | "four point eight percent … one point eight" | F33 |
| 563 | "five hundred sixty-three" | F31 |
| 5-hour delay | "five-hour-delay" | F29 |
| 99.9% | "three nines" | F35 |

The voice never says SMT-LIB code aloud, QF_NIRA, PMC, AV, ConditionalQA-logic, a table or figure number, or the names of the judging models. Audio tags in the script: `[warmly]`, `[curious]`, `[thoughtful]`, `[wry]`, `[intrigued]`, `[satisfied]`, each followed later by the neutral reset `[clear, steady voice]`; none is a `[whispers]`.

## Appendix C: Build plan

A Remotion project in `products/checking-the-chatbot/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the remake kit in `products/purpose-built/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`, unused here), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 10 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `Board.tsx`, `scenes/` and `script.mjs`. **Set `C` to the palette above:** bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, paper #c9ced6, blue #6aa9ff, amber #ffbf5e, violet #b39dff (translucent fills at ~0.25 alpha for unchecked LLM output), green #5fd99a, red #ff6b6b, you #ebe7e0.
2. **Write `src/motifs.tsx`** for this video: the shaky bridge (rope, planks, a `sway` amount, a slot for a crossing token), the grid (squares, numbers, black squares, entries with `state` violet/blue, per-square pencil marks, a rim-only mode for `outline`, a torn state), the courier token (with a slip), the receipt (lines printed one by one, a total, a dashed budget line, a side branch), the finding strip (seven slots with enumerations, `inked` per slot, an evidence tab per slot), the chat window and bubbles, the solver block (one indicator light), the you cursor-hand, and flat icons (judge chat icon, building, person).
3. **Audio.** Copy `deck/audio/F01.mp3 … F37.mp3` unchanged into `video/public/audio/`. **Sound effects:** none are kept. The old deck played sixteen (`narration/sfx.json`: whoosh, pop, flip, shimmer, zap, patter, chomp, blip, stamp, snip, dice, type, ding, chime, door, tick), mostly tied to devices that are gone (stamps, the side-door, card flips, dice); the mix is the voice alone, and `public/audio/` holds only the 37 narration files.
4. **Timing.** Build `video/src/timing.json` from the 37 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues` and `words` (`{w, s}`); there are no `gaps`. **No TTS is run.** Scene ids are `F01 … F37`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'credits'`) or by a recorded time key (`'10.44s'`, the word's start as written in this outline); a helper `at('fifteen', 10.44)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's times. Cue names are the script's own (`ask`, `answer`, `judges`, `stamp`, …), not `s1 … sN`.
5. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `paper` (S2-1, F06): on the scrap of policy text in square 1 only, amount ramping in over ~0.5 s from 17.92 s, held, and out by ~21.0 s; it is a texture, so the scrap must be an opaque paper-white card for the grain to read;
   - `lensBlur` (S4-1, F12): on the scroll layer only (not the LLM chip or the heading), radius 0 → ~14 px over 6.72–8.03 s, held, then each span sharpened as it lifts (the spans drawn on a separate sharp layer above), effect gone by ~11.7 s;
   - `mirror` (S4-5, F16): on a layer holding only the mono rule, mirrored about the vertical line to its right, 16.16–19.08 s; at 19.08 s a plain SVG right half with the templated English replaces the reflection. Labels sit outside the effect layer so they don't flip;
   - `outline` (S5-1, F19): it colours the whole alpha silhouette, so render the grid's slots as opaque dark-tinted fills on their own layer and keep only the rim: `width` 0 → ~6 over 18.88–19.5 s, held to ~21.5 s, then plain SVG blue strokes take over while the fill returns by 23.52 s;
   - `pixelDissolve` (S6-2, F27): it is a reveal, so apply it to a layer holding only the tiles that fall, progress 1 → 0 (dissolving out) over 13.08–14.80 s, with the surviving tenth drawn on a separate layer underneath;
   - `tear` (S6-3, F28): on the grid layer only (not the chips or the finding strip), `angle` through the crossing square, `progress` 0 → ~1.2 over 28.16–29.5 s, `jaggedness` ~20; then the layer is replaced by two static torn halves in plain SVG.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no series line or "the paper" anywhere on screen, ARc and LINC spelled so, no person drawn beyond the flat icons listed, no logo, every invented detail labelled *illustrative* or *for example*, text at least 24 px, at most six lines of SMT-LIB at once); then render to `out/checking-the-chatbot.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs` (its caption map turns "Arc" into ARc and "Link" into LINC). Expected length about 15:52.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Checking the Chatbot*, the old deck's title, kept; the recorded closing line, "when it says 'valid', it shows its work", gives the outro's slide title.
- **Recorded lines that break a rule, left as recorded:**
  - **"The paper":** F01 "In the paper we're looking at today", F07 "Everything interesting in this paper", F18 "In the paper,", F30 "the paper's soundness", F34 "In the paper's own words". The screen never echoes them: F30's frame reads *soundness (as measured here)*, F34's quote has no attribution.
  - **"The authors":** F31 "The authors mutated the answers", F35 "The authors are upfront about the limits" and "Next on their list". The screen shows the mutations and the limits without a source.
  - **Another video:** F06 "In our last video, every verifier did the same five things", F21 "Last time, the trick was 'flip the property'", F34 "Lean's tower had the same shape". F15's "the same S-M-T territory as Verus and Creusot" names tools from that video but stands on its own. On screen there is no "last video" or "last time": S2-1 shows the five stages as they are, S5-3 shows *flip the property* struck and replaced without a label, S8-1 shows a faint second pile tagged only *Lean*.
  - **A loose number:** F33 says false approvals fall "from four point eight percent of decisions, to one point eight". The rate is over the not-Valid decisions (Appendix A.16); the screen labels it so and adds the counts.
- **The old outline's open decisions, settled:** the video is standalone (above); the evaluation keeps its recorded length (S7, F30–F33); there is no Bedrock segment and no console UI; the airline case keeps its two recorded slides; the skeptic's questions stay where the voice puts them (recall in S7-3, mutated benchmarks and vetting cost in S8-2, the measured-rate caveat in S7-1).
- **On screen versus the old reveal.js deck:**
  - The seven **verdict stamps** become the finding strip: answer slots with crossword enumerations, inked when a finding is reached. No stamp is drawn anywhere, and the judges of S0-1 write *correct* in pencil instead of stamping VALID.
  - The **ID card** that flipped in (F08) becomes the name solved as a clue, *Automated Reasoning checks (3)* → ARc: card flips and trading cards are earlier devices.
  - The **five-stage pipeline rail** (F06) becomes the five squares of one crossword entry; the old **trust tower** (F34) becomes a pile of four sheets of shrinking size, opaque, so it is neither a block tower nor an onion skin.
  - The **dotted side-door** on the receipt (F02, F11) becomes a dotted side branch: doors are the companion video's device.
  - The **judge in a different hat** (F04) becomes two silhouettes that coincide; the **wrong approval copying itself down a column** (F03) becomes red ink soaking up through a stack of bubbles; the **balance** (F05) becomes a track whose marker a heavy card drags; the **grammar card** (F15) becomes an alphabet card that refuses ∀ and ∃.
  - The **Venn pictures** (F23) become one blue region sliding through four positions; the **verdict ladder** (F22) becomes a list with a pencil dropped down it, since ladders and staircases are earlier devices.
  - The **five limit cards that flipped in** (F35) become black squares dropped into the grid; the **map of four islands with ARc's boat** (F36) becomes ARc's entry crossing four neighbours: map rooms, harbours and ships are taken worlds.
  - The **gauges** of F30 become one field of forty squares with two frames, keeping the old deck's illustrative tallies; F29's before/after uses bars.
  - **Logic warnings** (old F25's fifth card) are dropped because the voice doesn't mention them.
  - The old deck's colour code is kept exactly, on the same ground; the solver keeps green but loses its blinking eye.
  - The scoreboard's "Sonnet 4.5, extended thinking" row is labelled *one judge, extended thinking*; no model is named on screen.
  - The old deck's sound effects are not kept (Appendix C.3).
- **Slide titles** are the recorded frames' titles (`frames.js`), kept even where the device changed: S5.4 *The verdict ladder* is drawn as a list with a dropped pencil, S8.1 *The trust tower* as a pile of sheets.
- **Heavy effects.** The six allotted to this video, each used once, where its meaning is the slide's idea; no swap was needed: `paper` (S2-1), `lensBlur` (S4-1), `mirror` (S4-5), `outline` (S5-1), `pixelDissolve` (S6-2), `tear` (S6-3).
- **Build deviations (Remotion build, 2026-12-13).** Where the built scenes differ from the plan above:
  - `pixelDissolve` (F27): in the installed version progress 0 is fully visible and 1 fully dissolved, so the falling tiles run 0 → 1 over 13.08–14.80 s (the plan's "1 → 0" is the same motion in the other convention).
  - `outline` (F19): `outlineOnly: true` filled the whole silhouette, so the slots are drawn as dark fills with `outlineOnly: false`, which leaves the rim; the plain SVG strokes still take over by ~21.5 s.
  - F02: the obvious receipt carries a *credits: none* line, so F11's dotted branch can leave from it; F10's receipt has no credit line.
  - F07: the finding strip sits as two rows along the bottom, not at the right.
  - F08: the *answers checked* counter starts at 1. F12 and F19 show *Policy Model Creator* / *Answer Verifier* as a pill beside the headline.
  - F13: only *isLowSeason* has a real plain-English description; *baseFee* and *admissionFee* show a generic *plain-English description* tag.
  - F19: the long premise piece loses its text as it lands in the grid (it would set below 24 px there); *isEntryAllowed* keeps its text.
  - F27: curve shapes are illustrative (labelled so); only the end values are real. F30: the soundness readout (97.5% → 100%) comes from the illustrative tallies. F31: the edited answer cards are abstract and labelled *illustration*.
  - F32: the LINC note reads *no verdict on 696 of 1,689*, set under its label.
  - F35: the five limits are numbered on their black squares and listed below the grid; the four *next* items are listed at the right as *past 1 … past 4*, each pencil arrow writing past the black square of that number.
  - F36: each neighbour's difference is set in the first square below the crossing (one square, not two).
  - F37: the scenario cards show only the two assignments; the merge is a scale-down of the whole desk into the five squares (grid, couriers, *M∧P⊨C*, solver, tick), rather than a re-arranged diagram with the policy above the answer.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source (as the old outline cites it) |
|---|---|---|---|
| F01 | S0.1 | S0.1a–b | park example; judges, appendix Figs 10–11 |
| F02 | S0.2 | S0.1c–d | park example (Fig. 3 prose) |
| F03 | S1.1 | S1.1 | introduction |
| F04 | S1.2 | S1.2 | related work (hallucination checkers) |
| F05 | S1.3 | S1.3 | introduction (soundness over recall) |
| F06 | S2.1 | S2.1 | — (the five-stage skeleton) |
| F07 | S2.2 | S2.2 | overview, Fig. 1 |
| F08 | S2.3 | S2.3 | introduction; deployment |
| F09 | S3.1 | S3.1 | park policy, Fig. 3 |
| F10 | S3.2 | S3.2 | Fig. 3 prose |
| F11 | S3.3 | S3.3 | Fig. 3 prose; appendix Fig. 11 |
| F12 | S4.1 | S4.1 | Policy Model Creator: divide and conquer |
| F13 | S4.2 | S4.2 | policy unit, Fig. 2; repair loop |
| F14 | S4.3 | S4.3 | merging units |
| F15 | S4.4 | S4.4 | the logic, Fig. 6 |
| F16 | S4.5 | S4.5a | vetting: lint, inspect, feedback |
| F17 | S4.6 | S4.5b | vetting: tests |
| F18 | S4.7 | S4.6 | scaling run |
| F19 | S5.1 | S5.1 | Answer Verifier: translation to a claim |
| F20 | S5.2 | S5.2a | redundant translation, confidence |
| F21 | S5.3 | S5.2b | threshold, TRANSLATION AMBIGUOUS |
| F22 | S5.4 | S5.3a | findings and precedence |
| F23 | S5.5 | S5.3b | findings and precedence |
| F24 | S5.6 | S5.4 | park finding, appendix Fig. 11 |
| F25 | S5.7 | S5.5 | feedback |
| F26 | S6.1 | S6.1 | Fig. 4; appendix Table 5 |
| F27 | S6.2 | S6.2 | appendix Table 3 |
| F28 | S6.3 | S6.3a | airline case study |
| F29 | S6.4 | S6.3b | airline case study; appendix Table 2 |
| F30 | S7.1 | S7.1 | metrics |
| F31 | S7.2 | S7.2 | benchmark |
| F32 | S7.3 | S7.3 | Table 1 (v2) |
| F33 | S7.4 | S7.4 | Table 1 (v2), redundant-translation ablation |
| F34 | S8.1 | S8.1 | discussion |
| F35 | S8.2 | S8.2 | limitations, future work |
| F36 | S8.3 | S8.3 | related work |
| F37 | S9.1 | S9 | Fig. 1 |

Not used, as in the voiceover: logic warnings, the threshold options of the Bedrock console, the adoption examples, the author count.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the shaky bridge, the grid, the three couriers, the two receipts, the finding strip) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | two violet judges working the same sum in pencil and writing *correct* | — |
| S0-2 | a dotted side branch off the receipt to a cheaper total; pull back to the shaky bridge | — |
| S1-1 | one red line soaking up through a stack of chat bubbles | — |
| S1-2 | two chatbot silhouettes that coincide exactly; empty guarantee squares | — |
| S1-3 | a track marker dragged by a heavy *false yes* card; a fork to *revise* or *a person* | — |
| S2-1 | five stages as the squares of one crossword entry, filled with things that aren't code | `paper` |
| S2-2 | the policy inked into a grid and the answer cut into a two-part clue strip; seven enumerated answer slots | — |
| S2-3 | the name solved as a clue, *Automated Reasoning checks (3)*; *neurosymbolic* split in two | — |
| S3-1 | the policy's givens pencilled into a margin column as they're read | — |
| S3-2 | a receipt whose tape overshoots the budget line by a red sliver | — |
| S3-3 | credit tokens stacking in fives under a half-price ceiling (callback S0-2's branch) | — |
| S4-1 | a long scroll going out of focus, sharp again once cut into spans | `lensBlur` |
| S4-2 | a span crossing alone; an error chip sent back across the bridge | — |
| S4-3 | variables drifting on a meaning plane and snapping into shared grid squares | — |
| S4-4 | an alphabet card that refuses ∀ and ∃ | — |
| S4-5 | grid faults a setter knows; a rule reflected in a mirror into templated English | `mirror` |
| S4-6 | the solver walking the grid and writing its own tests; a failing test pointing into the grid | — |
| S4-7 | a grid tiling outward until one checker is a speck | — |
| S5-1 | an answer cut at its "since"; the halves fitting only the grid's existing slots | `outline` |
| S5-2 | three couriers on three ropes; proof links overruling a word diff | — |
| S5-3 | two readings pencilled into one square; a threshold dial neither reaches | — |
| S5-4 | a pencil dropped down the seven findings, stopping at the first that applies | — |
| S5-5 | one blue region sliding through four positions against the amber | — |
| S5-6 | one square holding two pencilled answers, each unfolding a world (callback S5-2) | — |
| S5-7 | evidence tabs unfolding under each finding (callback S5-6) | — |
| S6-1 | green eating amber in one stacked bar per round; a scenario pencilled into the answer | — |
| S6-2 | approvals dissolving when checked against the policy; fourteen unanswerable cards | `pixelDissolve` |
| S6-3 | two entries crossing at a square that needs two different letters, the grid tearing there | `tear` |
| S6-4 | an editor's query flags in the margin; a third of the tests held aside | — |
| S7-1 | the same red square inside two different frames | — |
| S7-2 | one answer edited three ways in pencil into three findings | — |
| S7-3 | dots falling to their heights, then ringed by the decisions they wouldn't make | — |
| S7-4 | three couriers carrying the dot over the 99% line; the dial turned to 2/3 (callbacks S5-2, S5-3) | — |
| S8-1 | a pile of four sheets, each smaller than the one beneath; a hairline crack in the grid (callback S6-4) | — |
| S8-2 | limits dropped in as black squares that stop the grid's entries | — |
| S8-3 | ARc's entry crossing four neighbours, one shared square each | — |
| S9-1 | the work shown: VALID inked with its evidence tab; the pieces closing into the five squares (callbacks S0-1, S5-6, S5-7, S2-1) | — |
