# Nobody Promised That *(working title)*
### Your crate is verified. Does that mean it does what was asked for? A tool that answers one requirement at a time

*An outline for one video about `evc`, the research tool in `../verus-requires`, read at commit `fc35604` together with the uncommitted `docs/introduction.md` and `docs/architecture/`. Bracketed tags name the source and are for the builder only. The worked example was run again on scratch copies with the pinned Verus (Appendix A). `check/check.py` recomputes the verdicts and the figures with a small Python model.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-17).** Rendered: 48 scenes, 19:22, voiced by Clyde on eleven_v4. The MP4 is `out/nobody-promised-that.mp4`, with `chapters.txt` and captions (`nobody-promised-that.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render). The planned / built-not-connected tags were rechecked before voicing: the repo had moved to `b620313`, which adds docs only.

- **It is standalone.** It assumes no other video and never mentions one. Verus, contracts and EARS get a line or two each.
- **It never points at its source.** Not "the introduction", "the docs", "the design" or a decision number. The tool's own words (`evc`, the nine verdicts, *harness*, *twin*) are used, because a user would see them.
- **It says what isn't built.** Only the checking half runs today. Whatever doesn't run yet carries the tag *planned* or *built, not connected* (R5), and the voice says so where it matters.
- **No people are drawn or named.** The weight on the rope is a sandbag.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S1.4, S5.4, S6.3, S8.1), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below and two callbacks (S6-9 to S1-5, S11-2 to S0-1).
- **The world is a climbing wall.** A harness is what you trust your weight to, and that's the tool's own word for its test. Rock is the code. Bolts fixed in the rock are the clauses of a contract. A dotted line in chalk is a requirement. Only bolts count: a handy ledge in the rock is something the code happens to do, and nobody promised it'll be there tomorrow. Code, formulas and verdicts stay plain and readable. Everything from the wall is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The wall and its bolts** | The crate, and the clauses of its contracts |
| R2 | **The chalk route** | A requirement: the foot is the condition, the top is the response |
| R3 | **The sandbag in its harness** | The check. It may hold on to bolts and nothing else |
| R4 | **The enamel plate** | The verdict on one requirement, in the verdict's colour |
| R5 | **The chalk outline** | Not running yet: *planned*, or *built, not connected* |
| R6 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `linearProgressiveBlur` | S5-2 | The body of a function, hidden from its caller |
| `sphere` | S5-5 | The moon: a finish that can't be reached |
| `mirror` | S5-6 | The opposite claim |
| `snowFall` | S6-7 | The tool can't see far enough to decide |
| `thermalVision` | S7-3 | A fake proof that looks like a real one |
| `pixelDissolve` | S9-1 | An approval that no longer fits its text |

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 21 min: 12 parts, 48 beats, four 4 s pauses (`check.py` prints the estimate) |
| **Audience** | Someone who reads a little Rust and has heard that code can be proved correct. No Verus and no logic needed |
| **Thesis** | A proof shows that code keeps its contract. It says nothing about whether the contract says what people asked for. To find out, turn each requirement into a small function that may use only the contract, and let the verifier judge it. A model may write the translations, but a person has to approve them, and no doubtful result may count as a yes |
| **One-line answer** | "It's verified" becomes "these are guaranteed, these aren't, and here's why" |

**Terms, each explained once where it first appears**
- **Verus**, **contract**, `requires`, `ensures`. **Requirement**, **EARS**.
- **Glossary**, **formula**, **binding**, **draft**, **approval**.
- **Harness**, **twin**, **well-formed**. **Verdict**, and the nine names.
- **Counterexample**. **Trusted**. **Ground truth**, **false Proved**.

**Palette.** Granite `#2a2d33` and pale rock `#8d9096`; chalk `#f2efe6`; steel bolt `#b9c4cf`; rope orange `#ef8a3c`. Verdict plates: Proved `#4fbf85`, trusted `#b7a6e8`, gap/weak/contradicted `#e86a5e`, undecided or not countable `#9aa3ad`.

**On screen.** At most one piece of code at a time. The bank account's contract is always shown with the same line order, so that a missing line can be seen to be missing.

---

## S0. Cold open (~0.9 min)

**S0.1: "It's verified"**
- *On screen:* `verification results:: 4 verified, 0 errors`; then *…does it do what was asked?*

> The crate is verified. Every proof went through. So, does it do what people asked for? That sounds like the same question, and it isn't. The proofs are about contracts, which programmers wrote, in code. What people asked for was written in English, somewhere else. To know whether one covers the other, somebody has to read both, side by side, and judge.

*Animation, slide S0-1 · Bolts and chalk lines*
- Close on one steel bolt, sunk in granite, with *verified ✓* engraved round its head. It takes a heavy tug and doesn't move.
- The camera pulls back. The wall has many bolts, all solid. Then a sheet of dotted chalk routes settles over it. Some dots land on bolts. Others run straight across bare rock, and the title is written along one of those.

**S0.2: One requirement at a time**
- *On screen:* *requirements + verified crate → `evc` → a verdict and its evidence, for each requirement*.

> This is a tool that does the reading for you. Give it the requirements and the verified crate, and it goes through them one at a time: is this guaranteed, yes or no, and how do we know? It's called E-V-C. It's a research tool, and only part of it runs today. I'll tell you which part as we go. The idea is worth having either way.

*Animation, slide S0-2 · Ten ropes*
- The sheet of routes is gripped at the top and shaken out. Ten ropes drop down the wall side by side, one for each requirement, and at the head of each an empty enamel plate swings to rest.

---

## S1. Two kinds of promise (~1.7 min) *[introduction, "The problem"; EX-bank-account]*

**S1.1: What a contract is**
- *On screen:* `requires` *true before the call* · `ensures` *true after it* · *for every input*.

> Verus is a verifier for Rust. You write a contract on a function. Requires says what must hold before the call. Ensures says what will hold after it. Then Verus proves that the code keeps the contract. Not for the inputs somebody thought of testing. For all of them.

*Animation, slide S1-1 · Every grain*
- A ledge is labelled `requires` and a ring above it `ensures`. A test drops three pebbles down the groove between them, and all three land in a cup.
- Then a whole bucket of sand is poured: every grain, and every one of them slides through the same ring. The counter doesn't show a number. It shows *all*.

**S1.2: A bank account**
- *On screen:* the contract of `withdraw`, whole:
  ```rust
  pub fn withdraw(&mut self, amount: u64) -> (answer: Answer)
      requires
          old(self).wf(),
      ensures
          final(self).wf(),
          final(self).is_open() == old(self).is_open(),
          answer is Paid <==> old(self).is_open() && amount <= old(self).balance(),
          answer is Paid ==> final(self).balance() == old(self).balance() - amount,
  ```

> Here's a bank account with no overdraft, and the contract for taking money out. Old means before the call, and final means after. The first two promises are housekeeping. Then: the answer is Paid exactly when the account is open and there's enough in it. And if the answer is Paid, the balance goes down by that amount. Verus has proved all of it.

*Animation, slide S1-2 · The cash tin*
- The account is a small **cash tin** on a ledge, with its lid open and coins stacked inside. A hand-crank marked `withdraw` takes coins out, and a slot answers *Paid* or *Refused*.
- As each clause is read, its bolt is driven in beside the tin and the line of code lights up. Four clauses, four bolts.

**S1.3: And a requirement**
- *On screen:* *IF a customer tries to withdraw more than the balance, THEN the account SHALL leave the balance unchanged.*

> And here's something the bank asked for. If a customer tries to withdraw more than the balance, then the account shall leave the balance unchanged. It's a sensible thing to want. You asked for too much, you got nothing, and your money is still there.

*Animation, slide S1-3 · Snapping a chalk line*
- A taut string coated in chalk is drawn from a foothold marked *IF* to a ring marked *THEN*, plucked once, and leaves a straight dotted line on the rock.
- The words settle at the two ends: the condition at the foot, the response at the top.

**S1.4: Pause: is it guaranteed?**
- *On screen:* the last two `ensures` lines beside the requirement; *guaranteed?*; the ring.

> So here's the job, done by hand. On one side, what's promised. On the other, what's wanted. Is the requirement guaranteed by the contract? <gap 4>

*Animation, slide S1-4 · Edge to edge*
- Two slate tiles, contract and requirement, slide together until their edges touch. A hairline gap is left between them, its width not yet readable. Then it's still.

**S1.5: Answer: no**
- *On screen:* *Paid: balance − amount* · *Refused: —*; *the code does it · the contract doesn't say so*.

> No. If the answer is Paid, the contract says what happens to the balance. If it's Refused, the contract says nothing at all. The code is fine, by the way. It does leave the money alone. But nobody promised that. Someone could change it tomorrow, take a small fee on every refusal, and every proof would still go through.

*Animation, slide S1-5 · Torchlight*
- The wall goes dark, and a torch beam moves up the route. At *Paid* it finds two bolts. At *Refused* it finds a circle of bare rock.
- Beside the circle is a natural ledge, just where a hand would want one. It's drawn in the rock's own colour, with the label *the code*. A chisel takes the ledge away. None of the bolts so much as rattles.

---

## S2. The idea (~1.7 min) *[introduction, "The idea"; project context]*

**S2.1: Everything the contract allows**
- *On screen:* *contract ⇒ requirement?*

> Put it this way. A contract allows many outcomes. The requirement accepts some of them. If everything the contract allows is something the requirement accepts, you're covered, whatever the code does inside. If even one allowed outcome falls outside, you aren't. And notice what isn't in that question. The code. We only ask what's promised.

*Animation, slide S2-1 · The loop of rope*
- The requirement is a painted patch on the ground. The contract is a loop of rope laid on it, and everything inside the loop is allowed.
- The loop bulges past the paint on one side, and the bulge is marked with one small flag: *refused, and the balance changed*. A new promise pulls the rope tighter, and the bulge slips back inside.

**S2.2: Three jobs, three tools**
- *On screen:* *a language model drafts · a person approves · Verus proves*.

> Going from an English sentence to a proof takes three kinds of work. Somebody has to write the translation, and a language model is good at that. Somebody has to say whether it means the right thing, and that's a person. And somebody has to check the logic, for every input, without getting bored. That's Verus. Each does the one thing it can be trusted with.

*Animation, slide S2-2 · On the rack*
- Three tools hang on a rack: a stick of **chalk**, a brass **stamp**, a **torque wrench**. As each is named it's lifted off and does its one job on the same small plate: a quick sketch, a pressed seal, a click at full load. Then it goes back on its hook.

**S2.3: The rule**
- *On screen:* *Nothing a model writes can lead to "Proved", unless a person approved it or Verus checked it.*

> One rule holds it all together. Nothing a model writes can lead to the word Proved, unless a person approved it, or Verus checked it. So the model can be wrong. It can be wrong quite often. That costs you time, and it doesn't cost you the truth of the answer.

*Animation, slide S2-3 · Chalk in the rain*
- The wall fills with chalk marks, quick and untidy. Rain comes down it. Every mark streaks and runs off, apart from two: one under a brass seal, and one that has a bolt through it.

**S2.4: The whole way up**
- *On screen:* *1 read · 2 formula · 3 bindings · 4 harness · 5 verdict · 6 report*; solid: 1, 4, 5 (most of it), 6; R5 outlines: the model's drafting in 2 and 3, the end of 5.

> Here's the route. Read the sentence. Turn it into a formula. Tie its words to the code. Build a small test called a harness. Let Verus give the verdict. Write the report. Today, the checking runs from end to end, on translations prepared in advance. The drafting is being built. The last piece of the verdict, the search for counterexamples, is still to come.

*Animation, slide S2-4 · Along the ridge*
- One long pan over a mountain ridge in profile, with six **camps** on it. Camps that run have a lit tent. The others are chalk outlines of a tent, with the tag.
- The camera ends by tipping back, so that all six show as a small strip. The strip stays as a chapter marker for later parts.

---

## S3. From a sentence to a formula (~2.6 min) *[introduction, steps 1–3; INGEST, IR]*

**S3.1: English with a fixed shape**
- *On screen:* *always · WHILE · WHEN · IF … THEN · WHERE · a mix of these*; *no model used*.

> The requirements are written in EARS, a handful of sentence patterns. While something is so. When something happens. If something goes wrong, then. Each one ends in what the system shall do. It still reads as English, but the skeleton is fixed, so an ordinary program can take it apart, with no model and no guessing. A sentence that doesn't fit is sent back. The tool's own requirements, all four hundred and seventy-nine, are written the same way, and it has to read them as a test of itself.

*Animation, slide S3-1 · Taped rope*
- The sentence is a rope, with coloured tape wrapped round it at *IF*, *THEN* and *SHALL*. A blade cuts exactly at the tapes, and three lengths are hung on three pegs: *condition*, *system*, *response*.
- A rope with two *SHALL* tapes comes along, and the blade won't come down.

**S3.2: Agree on the words**
- *On screen:* `balance` *state, int: The money in the account now, in cents.* · `excess_withdrawal` *event, bool: A customer asks to withdraw more money than the balance.*

> Next, the words. What exactly is "the balance"? Each term goes into a glossary with a type and one line of meaning. Some describe a state, like the balance. Others describe something happening, like asking for too much. The glossary is reviewed once, and every requirement shares it. Ten terms are enough for this whole account.

*Animation, slide S3-2 · The label maker*
- A hand-held **label maker** clicks round its dial and punches out a strip of embossed tape: `balance`. The strip is stuck under the word in one sentence, and the same word lights up in all the others that use it.
- Ten strips in all, in two colours: states and events.

**S3.3: Ask more than once**
- *On screen:* *3 drafts, separately* · *agree → review* · *differ → Ambiguous*; R5: *built, not connected*.

> Then the sentence becomes a formula. The pattern fixes its shape, and the model only fills in the parts. And you don't ask once. You ask three times, separately, and compare. If the drafts agree, one of them goes to the reviewer. If they differ, that's useful too. The sentence was probably ambiguous, and now you know where. This code exists, but so far it's only met scripted answers. No real model has tried it yet.

*Animation, slide S3-3 · Three panes of glass*
- Three sheets of glass stand apart, and on each the same route is chalked without sight of the others. They slide together. Two lines become one.
- The third bends away halfway up. Where it parts from the others, one clause name lights: *response*.

**S3.4: Read it back in English**
- *On screen:* the formula `balance@post == balance@pre`, then: *For every call, if excess_withdrawal ("A customer asks to withdraw more money than the balance."), then balance after the call equals balance before the call.* (*shortened*)

> You don't have to read the formula. You get it back as English. But not from a model, because a model would tell you what it meant to write. This text comes from fixed templates, piece by piece. Two different formulas can never come out as the same words. So if the formula has a mistake in it, the mistake is there in the sentence, for you to see.

*Animation, slide S3-4 · Cut stencils*
- Each piece of the formula is a metal **stencil**. The row of stencils is held to the rock and sprayed, and the English sentence is left behind.
- One stencil is swapped, *post* for *pre*. The next spray says *balance before the call equals balance before the call*, which is plainly silly.

**S3.5: What "while" means**
- *On screen:* *one state: WHILE closed, hold no money* · *before and after: WHILE above the limit, don't increase*.

> One word needs care: while. "While the account is closed, it shall hold no money." That's about any single moment. You could check it on a photograph. Now take a counter. "While the count is above the limit, it shall not increase." One photograph can't show you an increase. You need a before and an after, for everything that can change the count. Both readings are fair English. So the choice is written down, with a reason, and reviewed.

*Animation, slide S3-5 · One photograph, or two*
- An **instant camera** takes one picture of the closed tin: empty. That's enough, and a tick appears in its white border.
- Pointed at the counter, it takes one picture and the tick doesn't come. It then takes pairs, one pair for each of three buttons (*increment, decrement, reset*).

---

## S4. From words to code (~1.4 min) *[introduction, step 4; BIND]*

**S4.1: Tie each word to the crate**
- *On screen:* `balance` → `s.balance() as int` · `excess_withdrawal` → *a call of* `withdraw` *with* `amount > self_.balance()`.

> The formula still floats. "Balance" is a word, not yet something in the program. So each term gets a binding. The balance is whatever the function called balance returns. Asking for too much is a call of withdraw, with an amount above the balance. Now the sentence is about this code. This step carries the most risk. Tie a word to the wrong thing, and you'll get a perfect proof of something nobody asked.

*Animation, slide S4-1 · Clip in*
- The embossed labels hang loose at the end of short cords, each with a **carabiner**. One after the other they swing over, and the gate snaps shut on an item of code.
- One clips to the wrong ring. Everything above it still looks perfectly taut, and the chalk route quietly shifts to a different part of the wall.

**S4.2: Let the verifier compare the drafts**
- *On screen:* *A* `amount > balance` · *B* `!(amount <= balance)` · *C* `amount >= balance`; *for example*; R5: *planned*.

> Here, too, the plan is several drafts, and this time Verus can compare them. These two look different and mean the same, and Verus can prove it. This third one looks nearly the same as the first, and isn't. Ask for exactly the balance, and one says it's too much while the other says it's fine. That's the kind of slip a tired reader misses. Here, it stops and asks.

*Animation, slide S4-2 · Pull the knots tight*
- Three loosely tied **knots**, each drawn differently. Both ends are pulled. A and B tighten into exactly the same knot. C catches, with one loop left over, and the loop is labelled `amount == balance`.

**S4.3: A binding that never changes**
- *On screen:* *always true? always false? → flagged, and a reason is needed*.

> There's one more trap. Suppose a word is tied to something that's always true. Then it can't tell any two situations apart, and a requirement that leans on it might be proved for no reason. So the tool asks Verus: is this always true? Is it always false? Sometimes the answer's yes and that's fine. Anyone may try to pay in, at any time. But then the reviewer has to say why.

*Animation, slide S4-3 · The painted needle*
- A **compass** is held up and turned through a full circle. The needle points the same way relative to the case all the way round, because it's painted on. A tag is tied to it: *why?*

---

## S5. The harness (~2.5 min) *[introduction, step 5; HARN]*

**S5.1: Put the pieces together**
- *On screen:*
  ```rust
  fn harness(account: &mut Account, amount: u64) -> (answer: Answer)
      requires
          old(account).wf(),
          amount > old(account).balance(),
      ensures
          final(account).balance() == old(account).balance(),
  {
      account.withdraw(amount)
  }
  ```
  *(names shortened)*

> Now the test itself. It's a tiny function, and the tool writes it by fixed rules from the approved pieces. It assumes the condition: the amount is more than the balance. It calls withdraw, once. And it claims the response: the balance hasn't changed. That's the requirement, turned into code. From here on its first lines are sealed. Nothing may change what it claims.

*Animation, slide S5-1 · Buckling up*
- The harness arrives as separate straps: a leg loop for each `requires`, a belt for the call, a chest strap for `ensures`. They slide round the **sandbag** and buckle in that order.
- A lead seal is crimped over the knot at the front, and its number is a short hash. (*illustration*)

**S5.2: It can see only the contract**
- *On screen:* the body of `withdraw`, fading; its `ensures` staying sharp.

> Here's why it works. When Verus checks a call, it looks at the contract of the function being called, and never at the code inside. So the harness has nothing to go on but the promises. If its claim can be proved, then it was proved from the contract alone. Which is exactly the question we wanted to ask.

*Animation, slide S5-2 · Mist on the rock*
- `linearProgressiveBlur` rises over the wall like mist, and the rock, its ledges and the code of the body go soft. Only the bolts stay sharp, each with its clause.
- The sandbag starts up. Its straps pass through the blurred ledge as if it weren't there, and close on a bolt.

**S5.3: Start from a state that can happen**
- *On screen:* `wf`: *a closed account is empty*; `new ✓ · deposit ✓ · withdraw ✓ · close ✓`.

> One of the assumptions is that the account is well-formed. For this account, that means: if it's closed, it's empty. You can't just assume it. So there are four small checks beside the harness. A new account is well-formed. And paying in, taking out and closing all leave it that way. If one of those four fails, nothing that relies on it counts as proved.

*Animation, slide S5-3 · The go, no-go gauge*
- A steel **gauge plate** has a notch cut in it, shaped to let through an open tin or a closed empty one. After each of the four operations the tin slides through the notch with a click.
- A closed tin with one coin in it is tried (*for example*), and jams.

**S5.4: Pause: a promise nobody can keep**
- *On screen:* the same harness with `ensures false`; *what if Verus accepts this?*; the ring.

> Next, something odd. The tool makes a twin of the harness. The same assumptions, the same call. But the twin claims false. Not "the balance is zero". Just false, which nothing can ever be. Suppose Verus checks the twin, and says: yes, proved. What has gone wrong? <gap 4>

*Animation, slide S5-4 · The second bag*
- A second sandbag is let down beside the first, in an identical harness. Only its plate is different: `false`. It hangs there. Then it's still.

**S5.5: Answer: the assumptions were impossible**
- *On screen:* *twin verifies → Vacuous* · *twin fails, as it should → carry on*.

> The assumptions contradict each other. From an impossible start you can prove anything, including nonsense. So the real harness would go through as well, and its proof would be worth nothing. That's why the twin runs first. It's meant to fail. If it's accepted, the tool throws the proof away.

*Animation, slide S5-5 · To the moon*
- The twin's route runs off the top of the wall to a small **moon**, made with `sphere`. From a real foothold the bag goes nowhere: the rope just falls slack. Good.
- Then the foothold is redrawn hanging in mid-air, joined to nothing. The bag drifts straight up and lands on the moon, and the real bag rises after it. Both plates go grey.

**S5.6: The other twin claims the opposite**
- *On screen:* `ensures !(final balance == old balance)`; *this one verifies → Contradicted*.

> The second twin claims the opposite of the requirement. If Verus proves that one, then the contract doesn't just fail to guarantee what you asked for. It guarantees that you won't get it. And when neither the claim nor its opposite can be proved, as with our withdrawal, the contract simply hasn't decided.

*Animation, slide S5-6 · The far side*
- `mirror` folds the wall down its middle, so that the route has a reflection leading to the opposite corner. Two bags try both at once.
- Each gets as far as the same bare patch, and both stop level with each other.

---

## S6. Nine answers (~4.1 min) *[introduction, "Nine possible answers"; CLASS; pilot runs]*

**S6.1: The first one that fits**
- *On screen:* *Out of scope? · Unmapped? · Vacuous? · Proved? · Domain gap? · Contradicted? · Too weak? · otherwise Unknown*.

> A plain yes or no would hide what you need to know, so there are nine possible answers. Each tells you to do something different. The questions are asked in a fixed order, and the first one that fits is the answer. The impossible start is ruled out before anything can count as proved. Let's put ten requirements for the bank account through it.

*Animation, slide S6-1 · The coin sorter*
- A bank's **coin sorter**: a sloping rail with a row of slots, each a little different. Ten coins numbered 1 to 10 wait at the top.
- One plain coin (*for example*) rolls along the rail, passes several slots that don't fit it, and drops into the first that does.

**S6.2: Proved, and proved on trust**
- *On screen:* *"…refuse the withdrawal": **Proved*** · *"…give the current balance in cents on the statement": **Proved with trusted dependencies***.

> Ask for more than the balance, and the withdrawal shall be refused. Proved. Four of the ten are. Next: a statement shall give the current balance. The contract says so, and the harness goes through. But Verus can't check the code that formats the printed line, so that function is marked as trusted. Its contract is taken on faith. You get a different answer, with the name of what you're trusting.

*Animation, slide S6-2 · All the way up*
- The bag goes up from bolt to bolt, with a small clink each time, and rings a **bell** at the top. The plate turns green.
- On the second route one bolt is a different metal, with a paper tag on a string: *not tested: `statement`*. The bag rings the bell there too, and the plate comes up lilac, with the same tag.

**S6.3: Pause: paying into a closed account**
- *On screen:* *IF a customer tries to pay money into a closed account, THEN the account SHALL leave the balance unchanged.* · `deposit` `requires old(self).is_open()`; the ring.

> Your turn. If a customer tries to pay into a closed account, the account shall leave the balance unchanged. Now look at deposit. It requires that the account is open. Is this requirement proved, broken, or something else? <gap 4>

*Animation, slide S6-3 · Two cards face down*
- The tin, lid shut, sits in front of a slot marked `deposit`, with a coin held just above it. Two cards, *proved* and *broken*, lie beside it, and a third lies face down. Then it's still.

**S6.4: Answer: a gap**
- *On screen:* ***Domain gap***: `precondition not satisfied`, *at the call*.

> Something else. With a closed account, you're not allowed to call deposit at all. So the contract isn't broken. It just doesn't cover the case. Verus says so at the call: precondition not satisfied. This is called a domain gap. Maybe some other part of the program is supposed to catch it. But it isn't this one, and now you know to go and look.

*Animation, slide S6-4 · The locked gate*
- At the foot of the route there's a small iron **gate**, with `is_open()` on its plate and a padlock. The bag is pushed up against it and can't leave the ground. Every bolt above is untouched.
- The third card turns over: *Domain gap*.

**S6.5: Contradicted, and vacuous**
- *On screen:* *"…start with a balance above zero"* · `ensures account.balance() == 0` → ***Contradicted***; a counter: *"WHILE the count is above the limit…"* · `count <= limit` → ***Vacuous***.

> A new account shall start with a balance above zero. The contract says it starts at zero. That's contradicted, and someone has to give way. Now borrow a requirement from another example, a counter with a limit. "While the count is above the limit, it shall not increase." But the count is never above the limit. So there's nothing to prove, and you aren't told "proved". You're told it's vacuous.

*Animation, slide S6-5 · The clicker and its peg*
- The pointer of a dial labelled *opening balance* is pinned at 0 by a bolt, and the chalk route starts its arrow at *above 0*. They pull against each other, and the bolt wins.
- The dial turns into a hand-held **clicker**, whose pointer stops against a peg at the limit. The route is drawn wholly beyond the peg, on a stretch of the dial that the pointer never reaches.

**S6.6: Can't be said, or isn't asked**
- *On screen:* *"…increase the balance **by that amount**"* → ***Unmapped***; *"…tell the customer **within 2 seconds**"* → ***Out of scope***.

> Two more that never reach Verus. "Increase the balance by that amount." By that amount means the number handed to the call, and so far a term can only describe a state. The contract says what's wanted. It's the tool that can't express it yet. That's unmapped, and it counts against the score. And "within two seconds" is about time. Contracts here say what is true, not when. That's out of scope.

*Animation, slide S6-6 · Nothing to clip to, and a stopwatch*
- A label, `that amount`, swings along the wall on its cord looking for a ring, passes every one, and comes back.
- A **stopwatch** is hung on a bolt. Its hand goes round twice. Nothing on the wall moves with it. It's unhooked and put on a shelf marked *not this wall*.

**S6.7: Unknown**
- *On screen:* *"…leave the balance unchanged"*: *impossible start ✗ · claim ✗ · opposite ✗* → ***Unknown***, *with the reason*.

> Which leaves our withdrawal. The start is possible. The claim can't be proved, and neither can its opposite. Today the tool says unknown, and gives the reason. That's honest, because "couldn't prove it" isn't the same as "it's false". Perhaps the contract is too weak. Or perhaps Verus only needed a hint.

*Animation, slide S6-7 · Whiteout*
- The bag climbs to the bare patch and `snowFall` closes in around it. Rope goes up into white, and rope comes down out of it.
- The plate comes through the snow, grey, with a line for the reason already filled in: *the searches are off*.

**S6.8: Two ways out**
- *On screen:* *1 hints: up to 5 tries, checked by Verus* · *2 counterexample: before 50, withdraw 100, **Refused**, after 20* → ***Too weak***; R5: *planned*.

> Two searches are planned to clear that up. In the first, a model suggests steps for the proof. It can't touch the claim, and Verus checks the result. If that fails, it looks for a counterexample: a case that the contract allows and the requirement forbids. Here's one. The balance is fifty, you ask for a hundred, you're refused, and afterwards the balance is twenty. Run by hand, Verus confirms it: nothing in the contract rules that out. Now you have an answer. The contract is too weak.

*Animation, slide S6-8 · The pendulum*
- The snow clears. With nothing to hold at the bare patch, the bag swings out on its rope in a long **pendulum** arc. The arc is marked in coins from 50 down, and the bag comes to rest at 20.
- Four small ticks appear beside it, one for each clause of the contract, all still true.

**S6.9: One more line**
- *On screen:* `+ answer is Refused ==> final(self).balance() == old(self).balance(),` → *harness: verified*.

> And the repair is one line. If the answer is Refused, the balance is what it was. The code doesn't change at all. It was right all along. With that line added, Verus proves the contract again, and this time the harness goes through. A gap that a careful reader could miss has turned into one more promise.

*Animation, slide S6-9 · A new bolt (callback to S1-5)*
- The torch comes back to the bare circle. A drill turns, the new line of code slides in as a bolt, and a hammer taps it home.
- The bag, still hanging from its swing, is drawn up, finds it, and rings the bell.

---

## S7. Suspicious by default (~1.8 min) *[EXP-001, EXP-002]*

**S7.1: Test the tester**
- *On screen:* *26 predictions · 74 small cases · 114 runs* → *19 right · 6 wrong · 1 undecided*.

> A tool like this has one unforgivable mistake: saying proved when it isn't so. So before trusting Verus's output, its behaviour was put to the test. Twenty-six predictions, written down first. Then seventy-four small cases, and a hundred and fourteen runs. Nineteen predictions were right, six were wrong, and one couldn't be settled. The wrong ones were worth the most.

*Animation, slide S7-1 · The practice slab*
- A small boulder stands apart from the wall, with 74 test bolts in it. A puller goes along the rows and tugs each in turn.
- Beside it, 26 tiles turn over in a wave: 19, 6 and 1, in three colours. The six slide to the front.

**S7.2: Success, and nothing happened**
- *On screen:* *a function that wasn't selected: `success: true`, solver cost **0*** · *so: look for the function by name, and for work done*.

> One surprise came in a second round. Ask Verus to check just one function, and others in the same file can be listed too, with success: true. They hadn't been checked. One of them claimed something false. What gave it away was the cost, which was zero. So the tool doesn't look for the word success. It looks for the function itself, for no errors anywhere, and for a sign that the solver did some work.

*Animation, slide S7-2 · The lamp and the needle*
- A load tester with a green lamp and a dial. The lamp is lit. The needle's at 0. The camera follows the cable down from the machine: its hook is hanging free, not fixed to anything.

**S7.3: The proof that wasn't there**
- *On screen:*
  ```rust
  #[verus::trusted]
  proof fn escape()
      ensures false,
  {
      assume(false);
  }
  ```
  `--no-cheating` → `1 verified, 0 errors`.

> Another one. Verus has a switch called no-cheating, which rejects proofs that simply assume things. But mark a function as trusted, and the switch lets it pass without a word. Here's a function that claims false, and it's verified, with no errors. So the tool searches the text it generates for a list of words like that. If one turns up, Verus isn't even started.

*Animation, slide S7-3 · Through the heat camera*
- A row of five bolts, all alike. Each takes a light tap.
- `thermalVision` drops over the view like a viewfinder. Four glow with the same warmth as the rock they're set in. The fifth is cold right through: it's only painted on.

**S7.4: Only one result counts**
- *On screen:* *verified · failed at the call · failed elsewhere · out of time · error · unreadable*; *only the first can lead to Proved*.

> So every run ends in one of six ways, and only one of them can ever lead to proved. Running out of time doesn't. An error doesn't. Neither does output that the tool can't read. A failure at the call points to a gap. And when there's any doubt, the answer gets worse, never better.

*Animation, slide S7-4 · The one-way cam*
- Six cords run through a toothed **rope clamp** that grips in one direction only. Five of them slip back down whenever they're pulled. One holds.

---

## S8. The number (~1.2 min) *[introduction; REPORT; bank account run]*

**S8.1: Pause: what's the score?**
- *On screen:* *Proved 4 · with trusted dependencies 1 · Domain gap 1 · Contradicted 1 · Unknown 1 · Unmapped 1 · Out of scope 1*; the ring.

> Ten requirements, ten answers. Four proved. One proved on trust. A gap, a contradiction, an unknown, one unmapped, and one out of scope. Somebody's going to want a single number. What would you tell them? <gap 4>

*Animation, slide S8-1 · Ten plates on the table*
- The ten enamel plates are unhooked from the ropes and laid out in a row, in the order they were numbered, each in its colour. Then it's still.

**S8.2: Four of nine**
- *On screen:* **4 of 9 = 44.4%**; *on trust: 1 of 9 = 11.1%*; *never added together*.

> Four out of nine. Forty-four point four percent. The one about time is left out, because it can't be judged here, and there's a signed approval that says so. Everything else stays in, including what's undecided, and what the tool can't express. And the one on trust is counted separately. The two are never added up. It's a lower number than you might like. It's also one that you can repeat without blushing.

*Animation, slide S8-2 · The tape measure*
- One plate is lifted away. A steel **tape** is pulled out along the other nine, and the green ones slide together at the start of it: the tape is locked at 4 of 9.
- A lilac plate leans towards the green ones. The tape's hook gently pushes it back to its place.

**S8.3: And the other way round**
- *On screen:* *take one promise away: which requirements fall?* · *none → who asked for it?*; R5: *planned*.

> You can also turn the question round, and that's planned too. Take one promise out of the contract, and see which proved requirements fall. If none do, then no requirement needed that promise. Perhaps it's superfluous. Or perhaps it matters a great deal, and somebody forgot to write the requirement down.

*Animation, slide S8-3 · Unscrew one*
- One bolt at a time is unscrewed and held a little way out, and the ropes that hung on it sag. It's screwed back in, and they tighten.
- One bolt comes out, and no rope stirs. It's put back with a question mark chalked beside it.

---

## S9. Keeping it true (~0.9 min) *[PROV, CI]*

**S9.1: An approval belongs to one text**
- *On screen:* *approved: this text, these words, this reading* → *one word changed* → *back to review*.

> You've approved a translation. A month later, someone changes the meaning of one word in the glossary. Your approval was for the old meaning. So it lapses, and not only for that word, but for every formula and binding that uses it. Everything else stays approved. The tool notices because each approval carries a fingerprint of exactly what you saw.

*Animation, slide S9-1 · The seal comes away*
- Brass seals hold down a row of slips, and thin cords join those that share a word. One word is rewritten. The seal on it goes by `pixelDissolve`, and then the seals at the other end of its cords.
- The rest of the row doesn't move.

**S9.2: On every change, and all over again**
- *On screen:* *each commit: recheck what changed; a lost "Proved" fails the build* · *replay: the same run, with no model called*; R5: *planned*.

> The plan is to run it on every change to the code. Only what was touched gets checked again, and if something that was proved no longer is, the build fails. And any run should be repeatable. The versions, the inputs, and each question to a model with its answer are all kept. So in a year, someone who doesn't believe you can run it again, without asking a model anything.

*Animation, slide S9-2 · The sun goes round*
- Days pass over the wall as a moving edge of shade. Each morning a few ropes are freshly chalked, and bags go up just those.
- One morning a bag stops short of a bell it rang the day before, and a red flag goes up over the wall.

---

## S10. Is the tool itself right? (~1.5 min) *[research integrity; journal 2026-12-16]*

**S10.1: Answers first**
- *On screen:* *1 write the answers, with reasons* · *2 commit them* · *3 only then run the tool* · *differ? find out which was wrong; never just edit the answer*.

> How do you check a checker? With examples whose answers you already know. But write the answers down before the tool runs, with the reasons, and commit them, so nobody can nudge them afterwards. If the tool and the answer disagree, that's a finding. You work out which of them was wrong, and why. You never quietly fix the answer.

*Animation, slide S10-1 · The time capsule*
- The answers are sealed in a small steel **tube**, which is pushed into a crack in the rock and cemented over, with the date scratched on top. Only then do the ropes come down.
- Later the tube is opened beside the results.

**S10.2: Eighteen requirements**
- *On screen:* *account 9 of 10 · counter 7 of 8* → **16 of 18**; *false Proved: **0***; *both misses: Too weak, reported as Unknown*.

> So far there are two small programs, an account and a counter, with eighteen requirements between them. Sixteen answers match. The other two are the same case twice. The contract is too weak, and the tool says unknown, because the search for counterexamples isn't there yet. That had been predicted. And the number that matters most, proved when it shouldn't be, is zero.

*Animation, slide S10-2 · Two halves of a zip*
- The expected plates and the tool's plates are the two sides of a **zip**. The slider goes up, and sixteen pairs lock together.
- At two places the teeth don't meet, and it passes over them, leaving two small openings of the same shape: *Too weak | Unknown*.

**S10.3: How much that's worth**
- *On screen:* *the same kind of model wrote: the programs · the answers · the approvals · the second opinion · much of the tool*; *next: programs broken on purpose, with the change predicted first*.

> Don't be too impressed. An AI wrote those programs, the answers, and much of the tool. It even signed the approvals, and an instance of the same model gave the second opinion. If they share a blind spot, they'll agree, and all be wrong. The records say so, openly. Better evidence would be answers from a person. Also to come are programs broken on purpose, with the change in the verdict predicted beforehand.

*Animation, slide S10-3 · The same boot*
- Four sets of **footprints** come up to the wall from different sides, labelled *program, answers, second opinion, tool*. They look like four visitors.
- The view moves in on one print from each. Every sole has the same nick in the heel.

---

## S11. What's left (~0.9 min)

**S11.1: The edges**
- *On screen:* *one operation at a time* · *not: timing, "eventually", concurrency, input and output* · *left to trust: the reviewer, Verus and its solver*.

> There are limits. It looks at one operation at a time, so nothing about timing, or what happens eventually, or two things at once. And a risk remains that no tool can take away. If you approve a translation that doesn't mean what the sentence means, the proof will be flawless, and about the wrong thing. It also relies on Verus and its solver being right.

*Animation, slide S11-1 · Off the edge of the sheet*
- The wall shrinks to a drawing on a sheet of paper. The four topics that aren't covered are pencilled in the margins, outside the frame line.
- The sheet's corner lifts. Under it is the table it's lying on, with two words carved in the wood: *reviewer*, *solver*.

**S11.2: A better sentence**
- *On screen:* *These are guaranteed. These aren't. Here's why.*

> "It's verified" is a good start. It means the code keeps its promises. The next question is whether those were the promises people needed. Go through the requirements one at a time. For each one, ask what's guaranteed, and not what the code happens to do today. Then you can say something more useful than "it's verified". These are guaranteed. These aren't. And here's why.

*Animation, slide S11-2 · The wall by daylight (callback to S0-1)*
- The opening view again, in full light: the wall, the ten ropes, and now a plate at the head of each. Every dotted line can be followed from foot to top.
- The camera goes back to the first bolt, *verified ✓*, and one more chalk line starts beside it, with its plate still empty.

---

## Appendix A: Checks and corrections

1. **The worked example was run again** with Verus 0.2026.12.13.c2ee748 and Z3 4.16.0 on scratch copies; nothing in the repository was changed. With the contract as it is: the harness, the `false` twin and the opposite twin all fail, and the witness (50, 100, Refused, 20) verifies. With the new line: the crate verifies, the harness verifies, and both twins still fail.
2. **The simplified harness in the source's introduction doesn't verify, even with the fix.** It leaves out `old(account).wf()`, which `withdraw` requires, so Verus reports *precondition not satisfied*, and by the tool's rules that would be a Domain gap. S5.1 shows the version with `wf`. The tool's own generated harness has it.
3. **The counterexample was prepared by hand.** The source's "afterwards is 20" is the witness prepared in advance. The tool can't find one yet, and reported **Unknown (loops disabled)** for this requirement. S6.7 and S6.8 keep the two apart.
4. **The counter.** The same checks on the second program: "start again at zero" at the limit is contradicted, "above the limit" is vacuous, and a witness (count 2, limit 5 → count 0, limit 9) shows that `reset` doesn't promise to keep the limit.
5. **The trusted escape** (S7.3) was run again: `1 verified, 0 errors`, exit status 0, with `--no-cheating`.
6. **479** criteria is the count in the project's self-test.
7. **S6.6:** the contract of `deposit` does say *plus amount*. If the tool could express it, the verdict would be Domain gap and not Proved, because `deposit` also needs an open account and room for the sum. Not said in the video.
8. **S6.1** leaves out the two waiting states, *Pending review* and *Ambiguous*. Ambiguous appears in S3.3.
9. **One of the four Proved is easy.** "At or above zero" holds for any contract, because `balance` returns a number that can't be negative. Not said in the video; a good line for S10.3 if there's room.
10. **Invented on screen:** drafts A to C (S4.2), the closed tin with a coin (S5.3), the plain coin (S6.1). They're tagged.
11. **"Two searches are planned"** (S6.8): limits of 5 hints and 5 proposals, each with 10 minutes, are the planned defaults.
12. **Approvals in the two examples** were signed by an AI on the owner's instruction, and every record says so. The rule in S2.3 still holds for any real crate. S10.3 says this out loud.
13. **State of the project** is as of 2026-12-17: tasks 1 to 30 of 51 done. Check it again before voicing S2.4, S3.3, S4.2, S6.8, S8.3, S9.2 and S10.2.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| `evc` | "E-V-C" |
| EARS | "EARS"; respell as "ears" if it's read as letters |
| `wf` | "well-formed" |
| `requires`, `ensures`, `old`, `final` | as words |
| `success: true` | "success, true" |
| `--no-cheating` | "no-cheating" |
| 479 | "four hundred and seventy-nine" |
| 44.4% | "forty-four point four percent" |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses.
- Build the wall first, as one wide scene with ten routes and their bolts. S0.1, S1.5, S6.2 to S6.9, S8.3, S9.2 and S11.2 all move within it. Which bolts a route touches comes from `check/values.json`, not from drawing by eye.
- `linearProgressiveBlur`, `mirror`, `snowFall` and `thermalVision` work on a flattened layer. Keep code and plates above it as plain DOM.
- S3.4's sentence is the tool's own rendering, shortened. Keep the template words.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Nobody Promised That* is a working title. Alternatives: *Is That Guaranteed?*; *Verified, and Then What?*
- **How much of the unbuilt half to show.** The outline explains the finished idea and tags what doesn't run yet (recommended). An "only what runs" version would drop S4.2, S8.3 and S9.2, shorten S6.8, and lose about 2 minutes.
- **AI-written answers (S10.3).** Kept, because the project insists on saying it.
- **Cuts if time is short,** in order: S8.3 (~25 s); S4.3 (~30 s); S7.1 (~30 s); S3.5 (~35 s); S9.2 (~30 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| Introduction: the problem, the idea | S0.1–S2.2 |
| Introduction: one requirement, steps 1–6 | S3.1–S6.9 |
| Introduction: nine verdicts | S6.1–S6.8 |
| Introduction: why believe a "Proved" | S2.3, S5.4, S5.5, S7.1–S7.4, S9.1 |
| Introduction: working with it, reverse question | S2.4, S8.3, S9.2 |
| Introduction: what it won't do, research aims, today's state | S2.4, S10.1–S11.1 |
| Runtime dynamics: pilot run, resolving, one check, the verdict | S2.4, S6.1, S7.4 |
| Runtime dynamics: LLM calls, drafts, review items | S3.3, S9.1, S9.2 |
| Requirements: INGEST, IR | S3.1–S3.5 |
| Requirements: BIND | S4.1–S4.3 |
| Requirements: HARN | S5.1–S5.6 |
| Requirements: CLASS | S5.5, S6.1–S6.8 |
| Requirements: REPORT, PROV, CI | S8.2–S9.2 |
| Requirements: CORPUS, EVAL | S10.1–S10.3 |
| Two experiments on Verus's output | S7.1–S7.3 |
| Bank account and counter, with both pilot runs | S1.2–S1.5, S3.5, S6.2–S6.9, S8.1, S8.2, S10.2 |
| Left out | Static structure (crates, modules, types); exit codes; file layout; the log's hash chain and the cache; review-effort data; the origin in a checker for chatbot answers; most of the 82 decisions |
