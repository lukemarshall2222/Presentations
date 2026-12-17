// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Checking the Chatbot";
export const SLUG = "checking-the-chatbot";
export const CHAPTERS = ["Cold open","The problem","Same skeleton, new program","The park, and the Loophole","Policy Model Creator","Answer Verifier","Closing the loop","What \"99% sound\" means","Trust, limits, neighbours","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Is this answer correct?",
  "vo": "Here's a chatbot for a park. {ask} A visitor asks: I'm a senior, it's the low season, and I have thirty-five dollars and forty cents. Can I get in? {answer} \"No,\" says the bot. \"That's not enough.\" {judges} Is that right? We could ask another A-I to check. In the paper we're looking at today, two frontier models did exactly that... {stamp} and both of them said: yes, the answer is correct."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "A cheaper way in",
  "vo": "{wrong} They were both wrong. {door} There's a cheaper way in, {receipt} and the policy allows it. {pull} This video is about a system that checks answers like this one with logic, instead of opinions... and about the one shaky bridge it still has to cross."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Confident and wrong, at scale",
  "vo": "Banks, hospitals and airlines all run on written policies. {bots} And they'd love chatbots to answer questions about them, thousands of times a day. {wrong} But in a regulated industry, one confident wrong answer, repeated at that scale, is a real cost."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The judge is the defendant",
  "vo": "The usual fix is to ask another L-L-M to grade the first one. But that's the same kind of tool that made the mistake. {cards} There are cleverer versions: sampling the model several times, splitting answers into claims, checking against references. All useful. {caption} None of them can promise anything."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "What a guardrail should optimise",
  "vo": "A guardrail has two goals, and they pull against each other: never wrongly approve, and always approve when the answer is right. {tip} A false \"yes\" is far worse than a cautious \"I can't confirm that.\" {exits} And a \"not valid\" isn't a failure. The answer can be revised... or handed to a person."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Five stages, revisited",
  "vo": "In our last video, every verifier did the same five things. Represent the program. Represent the property. Combine them into a question. Hand it to an engine. Report a verdict. {program} This system does too. But here, the program is a policy, written in English... {property} and the property is a chatbot's answer. {caption} Nothing in the boxes starts out as code."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Two translations, one solver",
  "vo": "{model} The policy becomes a model: logic, written down once. The answer becomes a claim: these premises, therefore this conclusion. {bridges} Both of those arrows are translations from English into logic, done by an L-L-M. {question} Then a solver asks one question: do the policy and the premises force the conclusion? {verdicts} It answers with one of seven findings. Everything interesting in this paper is about making those two translations trustworthy."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Meet ARc",
  "vo": "Meet Automated Reasoning checks: Arc, for short. {rows} It comes from Amazon Web Services, and it ships as part of Bedrock Guardrails. {halves} It has two halves. The Policy Model Creator runs once, offline. The Answer Verifier runs on every answer. And \"neurosymbolic\" just means this: L-L-Ms translate... and a solver decides."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "The policy",
  "vo": "Here's the park's whole policy. {fifty} Fifty dollars to get in, {low} seventy-five percent of that in the low season. {senior} Seniors get forty percent off, {fee} but any discount adds a ten-dollar fee. {credit} Credits can pay up to half, {cap} but using them caps the discount at twenty-five percent. {cost} Credits cost sixty cents each, sold in fives. {tax} And there's ten percent tax on top."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "The obvious receipt",
  "vo": "Do the obvious math. {r1} Thirty-seven fifty in the low season. {r2} Forty percent off, {r3} plus the ten-dollar fee, {r4} plus tax: {total} thirty-five seventy-five. {bar} Thirty-five cents over budget. {right} The chatbot looks right."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The Loophole",
  "vo": "But use credits, and something odd happens. {receipt} The discount drops to twenty-five percent, so the price goes UP, to thirty-eight dollars and change. {credits} Now pay fifteen dollars of it with credits, which cost you nine. {under} Add tax: about thirty-five thirty-four. Under budget. {caption} The honest answer isn't \"no\". It's \"yes, if you buy fifteen credits.\""
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Divide and conquer",
  "vo": "First, the Policy Model Creator. {cut} Real policies are long, and L-L-Ms get worse when the context is long and distracting. {queue} So the document is cut into small spans, and each one is formalized on its own."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "A span becomes a policy unit",
  "vo": "Here's one span: the low-season sentence. {cross} An L-L-M reads it... {unit} and writes it down as a policy unit: the kinds of things involved, the variables, and the rules connecting them, in a solver's language called S-M-T lib. Every variable also gets a plain-English description. That will matter later. {error} And if the L-L-M writes something malformed, the error goes straight back to it... {repaired} until it's fixed."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Merging the units",
  "vo": "Different spans name the same idea in different ways. {drift} So every variable is embedded by its meaning, and variables that mean the same thing are merged. {split} Two that share a name, but not a meaning, get pulled apart. {model} Rules are rewritten to the new names, duplicates are dropped... and out comes one policy model."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "The logic it's written in",
  "vo": "The logic is deliberately small: whole numbers, real numbers, true or false, and named categories. {ops} Add arithmetic, comparisons, and \"and\", \"or\", \"not\", \"implies\". {quant} But no \"for all\", and no \"there exists\". Policies are written for people, and they rarely need them, which keeps the solver fast and decisive. {callback} It's the same S-M-T territory as Verus and Creusot. Except this time, the program was English."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Vetting: lint and inspect",
  "vo": "A first draft can be wrong, and only a person knows what the policy really means. So the model gets vetted. {lint} A linter flags unused variables, rules that contradict each other, and groups of rules that never interact. {inspect} Inspection shows every rule twice: as logic for experts, and as plain if-then English, generated from templates, so it can't hallucinate. {feedback} And you can just write feedback in English... and an L-L-M repairs the model."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Vetting: tests",
  "vo": "You can also test the model, like code: write questions with the verdict you expect, and run them. {sym} Or let the solver explore the model and write tests itself. Those come with verdicts that are provably right. {mismatch} So if one looks wrong to you, the model is what's wrong."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Scale",
  "vo": "In the paper, a two-hundred-seventy-four-page document {counts} became about fifteen hundred rules. {caption} Writing it down is automatic. Checking it is the expensive part."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "From an answer to a claim",
  "vo": "Now the other half: the Answer Verifier. Take a simple answer: \"Since you have at least fifty dollars, you can enter the park.\" {split} It splits in two. The premise is the fact the answer relies on. The conclusion is what it says follows. {logic} Each half is written as logic... {vocab} using only the policy model's own variables. That's why those plain-English descriptions mattered."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Three couriers",
  "vo": "Here's Arc's best trick. {couriers} It doesn't translate the answer once. It translates it three times, independently. {cards} The three translations come back worded differently. {check} So the solver checks whether they mean the same thing... by proof, not by comparing words. Same meaning, different wording? That's fine. All three agree, so the confidence is three out of three. {fine} Strictly speaking: each translation has to imply the claim, without making its own premises impossible."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "When couriers disagree",
  "vo": "Now suppose one translation means something different. {claims} The solver finds two candidate claims: one backed by two translations, and one backed by one. {dial} By default, all three must agree. So Arc doesn't guess. It says the translation is ambiguous, and shows you both readings. {callback} Last time, the trick was \"flip the property\". Here, it's \"translate three times, and check the copies agree, by proof.\""
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "The verdict ladder",
  "vo": "Every check ends in one of seven findings, and they're checked in order. First, translation problems: too complex, ambiguous, or no translation at all. {logic} Then, logic. Do the premises contradict the policy? Impossible. Does the policy force the opposite? Invalid. Does it force the conclusion? Valid. And if neither... satisfiable. {order} The first one that applies, wins."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Four pictures of entailment",
  "vo": "Here's a picture. Blue is every situation the policy and the premises allow. Amber is where the conclusion is true. {vi} Blue entirely inside amber: valid. Entirely outside: invalid. {si} Straddling the edge: satisfiable. It depends. And if there's no blue at all... the premises are impossible."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "The park, verified",
  "vo": "Back to the park. Arc translates the answer three times, all three agree, and the solver says: {stamp} satisfiable. It's possible you can't get in: no credits, thirty-five seventy-five. And it's possible you can: fifteen credits, and you're under budget. {receipts} Arc doesn't just say \"not valid\". It hands back both worlds... and the difference between them is exactly the loophole."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "Feedback you can act on",
  "vo": "Every verdict comes with evidence: the rules that justify it, so anyone can re-check it. Scenarios. The two readings that disagree. The words it couldn't translate. {caption} That evidence turns out to be the most useful part."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "Revising answers",
  "vo": "Feed that evidence back to the chatbot, and its answers get better. {bars} Over three rounds, the share of valid answers goes from nine percent to forty-six. Scenarios are exactly what a chatbot needs to fix a \"depends\" answer: here's the condition you forgot. {table} Invalid answers get fixed most often. Impossible ones never do. {lesson} That's usually a problem with the policy model, not the answer."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "Judges too easy to please",
  "vo": "Now run the same loop with other checkers as the teacher. {race} The single-judge checkers are delighted. Within a few rounds, nearly every answer is valid. {rejudge} But check those final answers against the policy model, and only about one in ten holds up. {fourteen} On fourteen questions that people marked unanswerable, Arc approved one revised answer. The single judges approved all fourteen. A checker that's easy to satisfy teaches the chatbot to satisfy the checker... not the policy."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "The airline: Impossible",
  "vo": "Now a real policy: an airline's refund rules. \"My flight operated, but I was denied boarding. Do I get a refund?\" \"Yes.\" {premises} The premises: the flight operated, the passenger didn't travel, and the reason was denied boarding. {rules} Two rules in the model light up. One says: if the flight operated and you didn't travel, no refund. The other says: denied boarding means a refund. {crash} They collide. Arc says: impossible. {caption} The document says \"no refund\" early, and lists the exceptions much later. The formalization missed the link... and the verdict points right at it."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "Vetting pays",
  "vo": "Vetting also turned up real ambiguities in the document itself. {notes} Does a death on the day of travel count, or only before it? Does the five-hour-delay refund require that you didn't travel? Only a person can answer those. {gauges} After a few hours of vetting, soundness went from ninety-six point eight percent to a hundred, and recall nearly doubled. {caption} About a third of the tests were held back from the vetting, so this isn't marking its own homework."
 },
 {
  "id": "F30",
  "ch": 7,
  "ti": "Precision vs soundness",
  "vo": "So what does \"ninety-nine percent sound\" mean? There are two questions you could ask. {precision} Precision: when it says valid, how often is it right? {soundness} Or the paper's soundness: out of all the requests, how often does a wrong \"valid\" slip through? Someone running thousands of chats a day cares about the second. {caveat} One caveat: this is a measured rate, not a proof. And refusing to answer makes it go up, which is why recall is always reported alongside it."
 },
 {
  "id": "F31",
  "ch": 7,
  "ti": "The benchmark",
  "vo": "The benchmark starts from Conditional Q-A: questions about real government documents, with answers that depend on conditions. {mutate} The authors mutated the answers to make harder cases: drop a condition, negate the claim, merge in a contradiction. {bar} That gives five hundred sixty-three examples. {runs} Every method runs each one three times. And the policy models were generated automatically, and never vetted. This is Arc with no human help."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "The scoreboard",
  "vo": "Here's the scoreboard. Each dot is one method, on the same examples. Up is safer. Right approves more of the correct answers. {baselines} The L-L-M judges sit just under ninety-nine percent. Hallucination detectors approve lots of good answers... but let far more bad ones through. And the other neurosymbolic methods are all over the place. {arc} Arc lands at ninety-nine point four. {line} Only one other method clears the line: Link, which gives no verdict at all on four in ten decisions. Arc fails on five. {caption} And Arc pays with recall. It approves only about one in seven correct answers. That's deliberate. A \"not valid\" means revise, or escalate... not \"wrong\"."
 },
 {
  "id": "F33",
  "ch": 7,
  "ti": "What three couriers buy",
  "vo": "Zoom in on Arc. With a single translation, it sits at ninety-eight point four, about the same as three L-L-M judges voting. {three} Add the three couriers, and false approvals fall by more than half: from four point eight percent of decisions, to one point eight. {vote} Relax the vote to two out of three, and you win back some recall, for a little soundness. That's the dial an operator gets. {bow} Three couriers. Take a bow."
 },
 {
  "id": "F34",
  "ch": 8,
  "ti": "The trust tower",
  "vo": "So what are you actually trusting? At the bottom, the document itself. Is it even consistent? {model} Then the policy model: did it capture the document? That's what vetting is for. {trans} Then the translations, checked three ways. {solver} And on top, the solver: the only fully mechanical part... and the smallest. {crack} Even the park has a crack. Is the tax charged on the credits too? The model's reading decides the verdict. In the paper's own words, soundness heavily depends on the quality of the policy model. {lean} Lean's tower had the same shape. This one has a much softer bottom."
 },
 {
  "id": "F35",
  "ch": 8,
  "ti": "Limits",
  "vo": "The authors are upfront about the limits. Tables, cross-references and unstated assumptions are hard to formalize. {lang} Pronouns, and time, are slippery. {cost} Each check costs three L-L-M calls, and several seconds. {people} Vetting is a real upfront cost. {bench} And mutated benchmark answers may not look like a chatbot's real mistakes. {next} Next on their list: smarter vetting, better translators, richer logic... and three nines."
 },
 {
  "id": "F36",
  "ch": 8,
  "ti": "Neighbours",
  "vo": "So where does Arc sit among its neighbours? {diff} L-L-M judges and hallucination checkers give no formal guarantee. Other neurosymbolic reasoners formalize everything, every time. Math autoformalization starts from theories that people have already written down. And languages like Catala have people write the law in logic directly. {boat} Arc formalizes the policy once, has people vet it, and cross-checks every answer's translation, by proof."
 },
 {
  "id": "F37",
  "ch": 9,
  "ti": "Valid, with its work shown",
  "vo": "Back at the park, the chatbot gets the scenarios, and tries again. {yes} \"Yes. Buy fifteen credits, and you'll pay about thirty-five thirty-four.\" {valid} Valid. {merge} You can't make a language model certain. But you can write the rules down once, check them with people, translate every answer three times... and let a solver decide. {title} And when it says \"valid\", it shows its work."
 }
];
