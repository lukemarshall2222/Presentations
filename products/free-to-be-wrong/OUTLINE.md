# Free to Be Wrong *(working title)*
### A pile of JSON and no description. How a tool writes the schema: guesses scored in bits, a reason for every line, and a small proven core that checks the result

*An outline for one video about `jsinfer`, the tool in `../Kiro-experimentation/JSON-Schema-Infer`, read at commit `9be0ce44` together with the uncommitted `docs/` folder (tutorial, static structure, runtime behaviour) and the plan's state that day. Bracketed tags name the source and are for the builder only. Every example on screen was run with the tool on scratch data; `check/run.sh` runs them again and prints every figure quoted here (Appendix A).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It assumes no other video and never mentions one. JSON Schema, description length and Dafny get a line or two each.
- **It never points at its source.** Not "the tutorial", "the docs", "the spec", "the plan", a task number or a requirement number. The tool's own words (`jsinfer`, *technique*, *Kernel*, *certificate*, *fallback*, *model bundle*) are used, because a user meets them.
- **It says what isn't built.** About half of the plan is done. Whatever doesn't run yet carries the tag *planned* (R6), and the voice says so where it matters. The tool's own guide describes some planned parts as if they ran; the video follows the code (Appendix A.3).
- **No people are drawn or named.** No other tool is named either: the outside inclusion checker of S7.5 is "a widely used open-source checker".
- **Short gaps between scenes,** about 0.6 s. **Three pause beats** (S2.3, S3.4, S4.2), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below and one callback (S11-1 to S0-1).
- **The world is a forms office.** A JSON document is a filled-in form. Nobody kept the blank form, and the tool's job is to print one. The schema is that blank form, printed on clear film, so it can be laid over any filled-in form to see whether every entry sits in a box. Bits are paid for with paper tape. Code, JSON and figures stay plain and readable above the world. Everything from the office is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The filled-in forms** | The documents: cream cards with handwriting, one per JSON document |
| R2 | **The clear film** | The schema: a blank form printed in cyan on clear film. Laying it over a card is validation |
| R3 | **The bill tape** | Description length: a paper tape whose length is the bits. Amber for the schema's part, slate for the data's part |
| R4 | **The brass checker under glass** | The Kernel: a small brass machine in a glass case. Only it may say "accepted" |
| R5 | **The reason tag** | Provenance: a manila tag on a string, tied to one line of the schema |
| R6 | **The dashed pencil outline** | Not running yet: anything drawn this way carries the word *planned* |
| R7 | **The countdown ring** | Pause beats only |

**Animation sources.** Most slides adapt a scene from the gallery in `JS_ANIMATION_CAPABILITIES.md` (three.js, D3, Matter.js, Rapier, Rough.js), rebuilt from this video's own material. The scene ID is given in each animation block, and each ID is used once. The rest are invented here.

**Heavy effects** (`@remotion/effects`), each used once for one meaning

| Effect | Slide | Meaning |
|---|---|---|
| `shadowsHighlights` | S3-1 | Lifting the shadows shows the type hidden in a string |
| `contrast` | S5-3 | Two bills that look equal until the contrast is pushed |
| `bevelAlpha` | S9-2 | Two runs press the same digest into paper |
| `waves` | S10-1 | Data that changes over time, a planned part |

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20.5 min: 12 parts, 41 beats, three 4 s pauses (narration about 3,100 words at 150 a minute) |
| **Audience** | Someone who works with JSON and has seen a JSON Schema, perhaps without writing one. No statistics and no proofs needed |
| **Thesis** | Writing a schema from examples is a series of judgment calls. Make each call by comparing description lengths, or with a model trained on real schemas, and write down the reason. None of that can be proved right, so don't trust it: let a small proven core check the one promise that matters, that the schema accepts every document it was given |
| **One-line answer** | A search that may be wrong, a check that may not, and a reason for every line |

**Terms, each explained once where it first appears**
- **JSON Schema**, **keyword**, **constraint**, **required**, **enum**, **bounds**, **format**.
- **Description length**, **bits**, **closed** and **open** (a set, an object).
- **Record**, **map**, **tuple**, **list**, **variant**.
- **Technique**, **decision**, **fallback**, **model bundle**.
- **Kernel**, **Dafny**, **proof**, **trusted**, **certificate**, **digest**.

**Palette.** Desk walnut `#3a2e27`; card cream `#f4efe3`; ink navy `#1f2a44`; film cyan `#5ec8d8`; tape amber (schema bits) `#e0a33a`, tape slate (data bits) `#6c8ebf`; brass `#c9a24a`; tag manila `#d9c49a`; planned pencil `#9aa3ad`; accepted `#4fbf85`; refused `#e2574c`.

**On screen.** At most one piece of JSON at a time. The orders schema always shows its properties in the same order (alphabetical, as the tool writes them), so that a changed line stands out.

---

## S0. Cold open (~1.0 min)

**S0.1: Three hundred forms, no blank one**
- *On screen:* one order, as JSON:
  ```json
  {"id": 1002, "placed": "2026-02-11", "status": "new", "email": "user6@example.com",
   "items": [{"sku": 333, "quantity": 9}], "coupon": 924041, "discount": 29}
  ```
  then *300 of these · no description*.

> Here are three hundred orders from a small web shop, one JSON document each. Nobody wrote down what an order looks like. Which fields does every order have? Is status free text, or one of a few words? Is that string a date? You could read all three hundred and guess. Or you could ask a tool to write the description for you. That description is called a schema.

*Animation, slide S0-1 · The drawer tips out* *(Matter.js bodies carrying HTML cards)*
- A card-index drawer slides into frame and tips. Three hundred cream cards pour out and pile up on the desk, each with an order in handwriting. They fall as real bodies, so they slide, catch and come to rest at odd angles.
- One card lands face up at the front and its JSON rises off it, sharp. The drawer's own label slot is empty.

**S0.2: What it promises**
- *On screen:* `jsinfer infer orders.jsonl --out out` · *the schema accepts every document · every line has a reason · same data, same bytes* · *about half built*.

> This tool is called J-S-infer. You give it documents, and it writes a JSON Schema for them. It makes three promises. The schema accepts every document you gave it. Every line of the schema has a reason you can ask for. And the same data gives the same file, byte for byte. It's a research project, and about half of it is built. I'll say which half as we go.

*Animation, slide S0-2 · The film comes down*
- A sheet of clear film, printed in cyan with an empty grid, is lowered over the pile and settles. Three lines are written on the film in turn, one per promise.
- In the corner of the film, a region drawn in dashed pencil carries the word *planned*. It stays there, small, until S10.

---

## S1. What a schema says (~1.5 min) *[tutorial §1; tutorial §2 "Read the schema"]*

**S1.1: A blank form for JSON**
- *On screen:* part of the tool's output for the orders:
  ```json
  "status": {"type": "string", "enum": ["new", "paid", "shipped"]},
  "placed": {"type": "string", "format": "date"},
  "discount": {"type": "integer", "minimum": 5, "maximum": 50},
  "required": ["email", "id", "items", "placed", "status"]
  ```

> A JSON Schema is a blank form for JSON. Each keyword is one rule. Status is a string, and one of three words. Placed is a date. Discount is a whole number from five to fifty. These five fields are required. A validator lays the schema over a document and says yes or no. Each such rule is called a constraint, and choosing the constraints is the hard part.

*Animation, slide S1-1 · Keyword to box*
- The JSON sits on the left. On the right, a blank paper form is printed one box at a time as each keyword is read: three tick boxes for `enum`; a date box with day, month and year cells for `format`; a number box with *5* and *50* printed at its ends for the bounds; an asterisk beside each required field.
- A thin cyan thread joins each keyword to the box it made.

**S1.2: The easy answer**
- *On screen:* the schema with every technique off:
  ```json
  "status": {"type": "string"}, "placed": {"type": "string"}, "discount": {"type": "integer"},
  "required": ["email", "id", "items", "placed", "status"]
  ```

> The easy way is to note every field you've seen and its type. Fields that every document has are required. That schema is never wrong, and it says very little. Status could be any string, placed any text, discount any number at all. J-S-infer gives you exactly this if you switch every technique off. Everything it does beyond this is a judgment call.

*Animation, slide S1-2 · Ruled lines only*
- The form from S1-1 is redrawn with a ruler and nothing else: plain boxes labelled *text* or *number*, with no tick boxes, no date cells and no printed ends.
- A filled-in card is held behind it. Every entry fits, and the empty space around each entry shows how little the form says.

**S1.3: Three kinds of judgment**
- *On screen:* **Structure:** *record or map? one kind of object or several? list or tuple?* · **Rules between fields:** *required? always together?* · **Values:** *a date? a closed set? which range?*

> The judgment calls come in three kinds. Structure: is this object a record with fixed fields, or a map whose keys are data? Are there several kinds of object in the same place? Is this array a list, or a tuple where each position means something? Rules between fields: which are required, and which always come together? And values: is this string really a date, is this a closed set of choices, and what range is plausible?

*Animation, slide S1-3 · Three lenses*
- Three round glass lenses on brass arms swing over the same filled-in card in turn. Through the first, only the card's outline and boxes show. Through the second, threads appear between fields. Through the third, the values stand out and everything else fades.
- Each lens leaves its heading on the screen as it swings away.

---

## S2. Short descriptions win (~1.9 min) *[tutorial §1 "Four ideas"; mdl/scorer.py; run: orders, status]*

**S2.1: Too loose, too tight**
- *On screen:* *too loose: the data costs a lot to write down* · *too tight: the schema costs a lot to write down*.

> How do you choose between a loose schema and a tight one? Too loose, and it tells you nothing about the data. Too tight, and it's just the data again, every value listed. The tool's answer is an old idea from information theory: the best description is the shortest one. Not the shortest schema. The shortest schema plus data, written down together.

*Animation, slide S2-1 · A sheet over the furniture* *(Rapier cloth, P03)*
- A big loose sheet drops over a row of objects on the desk and settles: one shapeless lump, labelled *"anything"*. You can't tell a stapler from a mug.
- The sheet lifts. A second sheet, cut so tight that every crease and every scratch of the objects shows, is labelled *"these exact values"*. It's as large and detailed as the objects themselves.

**S2.2: Bits as the price**
- *On screen:* *description length = schema bits + data bits*; a curve over *loose ↔ tight*, with its lowest point marked.

> Here's how it's measured. Count the bits it takes to write down the schema. Then count the bits it takes to write down every document, if the reader already has the schema. A loose schema is cheap, but then every value has to be spelled out in full. A tight one costs more to write, but the data becomes cheap. Add the two, and somewhere there's a lowest total. This needs no hand-tuned limits. The tool counts bits from how often each value occurs, so the order of the documents doesn't change the answer.

*Animation, slide S2-2 · The ball finds the valley* *(three.js landscape, T08)*
- A shallow valley is moulded in amber and slate: along it, amber rises to one side (schema bits) and slate rises to the other (data bits). A steel ball is set on the loose slope and rolls, slows, and settles at the lowest point.
- Two lengths of bill tape unroll from that point, amber and slate, and lie side by side. Their combined length is written beside them.

**S2.3: Pause: closed or open?**
- *On screen:* *300 orders* · `status`: *new · paid · shipped, each seen about 100 times* · *list the three words, or leave it open?*; the ring.

> Your turn. Three hundred orders, and status was only ever new, paid or shipped, each about a hundred times. Should the schema list those three words, or leave status open to any string? Which is the shorter description? <gap 4>

*Animation, slide S2-3 · Three ticks*
- Three tick boxes, *new*, *paid*, *shipped*, with a tally of strokes beside each, and a fourth box drawn open-ended. Nothing moves once the ring starts.

**S2.4: Answer: closed, by a long way**
- *On screen:* `closed: 645 bits` · `open: 12,137 bits`.

> List them. Writing the three words into the schema costs about a hundred and sixty bits. After that, each order's status is just a choice of one in three, under two bits each. Leaving status open means spelling out every word in every order. Closed comes to six hundred and forty-five bits. Open comes to more than twelve thousand. The shorter one wins, and the schema says enum.

*Animation, slide S2-4 · The long tape*
- Two bill tapes are pulled from a dispenser at the same speed. The *closed* tape stops at a short length. The *open* tape keeps coming. It runs off the desk, across the floor and out of frame, and the camera pans after it until a figure at its end reads *12,137*.

---

## S3. What you haven't seen (~2.4 min) *[tutorial §4 Value_Inferrer; values/enums.py, values/bounds.py, decide/support.py; run: orders]*

**S3.1: Dates hiding in strings**
- *On screen:* `"placed": "2026-02-11"` → `{"type": "string", "format": "date", "x-latent-type": "date"}`; `"email"` → `"format": "email"`.

> Some strings aren't really strings. Every placed value in these orders is a date, written as text. The tool notices, adds format date, and leaves a note for the reader, x-latent-type, which validators ignore. Emails, web addresses, UUIDs and IP addresses are found the same way. Here too, the choice to add a format is made on bits.

*Animation, slide S3-1 · Lift the shadows* *(`shadowsHighlights`)*
- A column of handwritten *placed* values, all ink on cream. The shadows lift and the paper's own texture comes up: behind every value, faint printed cells of a calendar form appear, day, month, year. They were there all along.
- The `format` line types itself beside the column.

**S3.2: Counting the values seen once**
- *On screen:* `coupon` · *74 values* · *each seen once* · *estimate: about 2,800 exist* · *open*.

> Is a set of values closed? The trick is to count the values you saw only once. If most values repeat, you've probably seen nearly all of them. If most were seen once, there are many more you haven't met. Seventy-four orders had a coupon, and all seventy-four coupons were different. A standard estimate from those counts says there are about two thousand eight hundred coupons out there. So the set stays open, and the schema gives a range instead.

*Animation, slide S3-2 · The tray overflows* *(Matter.js, M01)*
- A shallow tray is labelled *values seen*. Coupon numbers drop into it one by one as small tiles, and none lands on an earlier one. Every tile is new.
- A dashed outline of the estimate rises around the tray, many times its size. Then the tiles spill over the edge in a slide of red, and the word *open* is written on the tray.

**S3.3: Leave one document out**
- *On screen:* `id`: *1000 … 1299* · *1299 is in one order only* · *leave it out: largest is 1298*.

> Any rule that closes something, a set, a record, a range, has to pass one more test. Leave out one document, and ask whether the rule would still let that document in. The order ids run from a thousand to twelve ninety-nine. Only one order has twelve ninety-nine. Leave it out, and the largest id is twelve ninety-eight, so a maximum of twelve ninety-nine would rest on a single document. That candidate is withheld.

*Animation, slide S3-3 · One out, one back* *(Matter.js, Newton's cradle, M02)*
- A row of hanging steel balls, each engraved with an order id, the last one *1299*. That ball is lifted away on its string and held out of the row.
- The rest of the row is measured: *1298*. When the held ball swings back, it strikes a bar set at *1299*, a bar that was measured without it, and the bar is drawn in pencil and struck through.

**S3.4: Pause: which maximum?**
- *On screen:* *candidates for the maximum id:* `omit` · `1300` · `2000` · `32767` · *… the largest of each integer size*; *1299 withheld*; the ring.

> The tool offers a ladder of candidates: no maximum at all, the largest value seen, zero, that value rounded outward, and the largest number of each common integer size. Twelve ninety-nine is out. Which maximum gives the shortest description? <gap 4>

*Animation, slide S3-4 · The ladder*
- A wooden ladder leaning on the wall, one rung per candidate, labelled. The rung *1299* is drawn in pencil and struck through. Still.

**S3.5: Answer: 1300**
- *On screen:* `1300: 2,511 bits` · `2000: 3,027` · `omit: 3,920` · `32767: 4,517`.

> Thirteen hundred. It's twelve ninety-nine rounded up, and leaving out the one order still rounds to it, so it passes the test. It's close enough to make each id cheap to write down, and it costs a few bits to state. Two thousand is looser. No maximum at all is worse still, and the integer limits are far worse. So the schema says thirteen hundred, a bound slightly beyond anything seen.

*Animation, slide S3-5 · The race to the bottom* *(D3 bars, D06, reversed)*
- One bar per candidate, its length the candidate's total in bits. They are sorted and re-sorted as each score is added, bars overtaking one another, until *1300* settles at the shortest. The integer limits slide off to the right.

---

## S4. Finding the structure (~2.9 min) *[tutorial §4 Structure_Analyzer; runtime §6, §8, §9; run: scores, events, places]*

**S4.1: Every value gets a row**
- *On screen:* `$` · `$.items[*]` · `$.items[*].sku` · *one table per place, one row per value*.

> Before any judgment, the documents are taken apart. Every value becomes one row in a table, filed under its place in the document, such as items, any element, sku. Every key of an object is filed under one place too. So an object with a hundred thousand different keys fills one table, not a hundred thousand fields. Then the tool walks the places from the top down, and asks its questions at each.

*Animation, slide S4-1 · From cards to columns* *(three.js points, T05)*
- The pile of cards breaks into a cloud of handwritten values, thousands of small points drifting. They fly into tall glass columns, one per place, each labelled with its path, and stack by value.

**S4.2: Pause: record or map?**
- *On screen:*
  ```json
  {"day": 0, "scores": {"u17094": 23, "u77678": 34, "u79157": 30}}
  ```
  *200 documents like this* · *is `scores` a record or a map?*; the ring.

> Here's another collection: two hundred days of game scores. In a record, the keys are field names, fixed in advance. In a map, the keys are data. Is scores a record or a map? <gap 4>

*Animation, slide S4-2 · The key column*
- The object is drawn as a two-column table: keys on the left, values on the right, the keys in a handwriting that differs on every card. Still.

**S4.3: Answer: a map**
- *On screen:*
  ```json
  "scores": {"type": "object",
    "additionalProperties": {"type": "integer", "minimum": 0, "maximum": 50},
    "minProperties": 2, "maxProperties": 8}
  ```

> A map. The keys are user ids, and almost every day brings new ones. As a record, the schema would have to list nearly a thousand field names, one per user ever seen. As a map, it says once: any key, and each value a whole number from nought to fifty, between two and eight entries. That's far shorter. A pattern for the keys themselves, a u and five digits, is planned, and not written yet.

*Animation, slide S4-3 · One object, two shadows* *(three.js, T13)*
- The `scores` object hangs as a solid in a beam of light, and casts two shadows on two walls. On one wall, a long form with hundreds of named boxes, *u17094*, *u77678*, … running off the wall. On the other, one box with a ruler in it: *any key → 0 to 50*.
- The light on the first wall dims. A dashed pencil box for the key pattern sits beside the second, with *planned*.

**S4.4: Clicks and purchases**
- *On screen:* the inferred schema, shortened:
  ```json
  {"anyOf": [
    {"properties": {"kind": {"const": "purchase"}, "amount": …, "currency": …}, "required": ["amount", "currency", "kind"]},
    {"properties": {"kind": {"const": "click"}, "x": …, "y": …}, "required": ["kind", "x", "y"]}]}
  ```

> Sometimes there are several kinds of object in one place. Three hundred events: clicks with a position, and purchases with an amount and a currency. Merge them, and every field becomes optional, and the schema loses the point. So the tool groups objects by which fields they have, and decides on bits whether to keep the groups apart. Here it keeps two, each with its own required fields. They're joined with any-of. One-of would say no event fits both, and that needs a proof the core can't make yet. It's planned.

*Animation, slide S4-4 · The crowd parts* *(D3 force layout, D02)*
- Three hundred small event tokens mill about together. Each carries the names of its fields. Pulled by what they have in common, they drift into two groups, one with *x y*, one with *amount currency*.
- A cyan film outline wraps each group. The word joining them reads *anyOf*. A dashed *oneOf* waits beside it, *planned*.

**S4.5: List or tuple?**
- *On screen:* `"at": [43.6, 10.1, "wgs84"]` → `"prefixItems": [{"type": "number", …}, {"type": "number", …}, {"const": "wgs84"}], "items": false`.

> Arrays have the same question. In a list, every element is alike. In a tuple, each position means something: here a latitude, a longitude, and the name of the map system. The tool sees three elements in every place, always numbers first and a word last, and writes a tuple: a schema for each position, and nothing after the third.

*Animation, slide S4-5 · Seats with names*
- A park bench where any element can sit anywhere is shown first, labelled *list*. It slides away. In its place, three separate seats with name plates, *latitude*, *longitude*, *system*. Each element walks to its own seat, and a fourth seat is missing, *items: false*.

**S4.6: Rules between fields**
- *On screen:* `required` *built* · `dependentRequired: {"coupon": ["discount"], "discount": ["coupon"]}` *needs a learned limit*.

> Then the rules between fields. Required is easy: fields every document has. A subtler rule: coupon and discount always come together, in this data. To write that as a rule, the tool must know how much evidence is enough, because with little data such a rule can hold by chance. That limit is learned from real schemas. Without a trained limit, it writes no rule, which is the careful answer.

*Animation, slide S4-6 · Teacher's marks* *(Rough.js marks over a clean card)*
- A clean filled-in order card. A hand-drawn rough ring is scrawled round *coupon* and *discount* together, and a rough arrow joins them.
- Beside the ring, a small gauge with an empty dial is pencilled in, labelled *how much is enough?* Until its needle arrives, the ring stays rough and isn't printed onto the film.

---

## S5. One place decides (~1.6 min) *[tutorial §4 DecisionEngine; runtime §12, §13; static §13; run: orders, all-off]*

**S5.1: The order of asking**
- *On screen:* *a question with several answers →* *trained model? → shortest description? → a technique's answer? → the careful fallback* → *write down the question, the answers and the reason*.

> Every judgment you've seen goes through one place, always in the same order. If there's a trained model for this kind of question, ask it. If not, take the shortest description. If that's switched off, take the answer of the highest-ranked technique. And if nothing can decide, take the careful fallback. Whatever happens, write down the question, every candidate, and why one won. On the orders, twenty-nine decisions were made, and description length made all but two of them.

*Animation, slide S5-1 · The sorting machine* *(Matter.js, a sorting machine, untried in the gallery)*
- A ball marked *record or map?* enters a pinball-like machine. It meets four flaps in turn: *model*, *bits*, *priority*, *fallback*. A flap opens only when its condition holds; here the first stays shut, and the ball drops through *bits*.
- At the bottom it rolls over a printer that issues a reason tag, and the tag is threaded onto its string.

**S5.2: Switch everything off**
- *On screen:* `jsinfer list-techniques` · *35 registered · 15 built* · `--technique values.bounds=off` · *all off = the easy answer*.

> Each method of finding something is a technique, with its own switch. There are thirty-five registered, and fifteen are built. Switch one off, and its question falls to the next in line, or to the fallback. The fallbacks are always the careful answer: an open object, a plain list, no rule, no bound. Switch them all off, and you get exactly the easy schema from the start.

*Animation, slide S5-2 · The keywords fall off* *(Matter.js + HTML, M04)*
- The orders schema as real JSON, line by line. As switches are flicked off in a panel beside it, `enum`, `format`, `minimum`, `maximum` and `additionalProperties` come loose, tumble off their lines, and drop into a box below.
- What's left on the page is the easy schema from S1.2, word for word.

**S5.3: A close call**
- *On screen:* *the order object, closed or open?* · `open: 117,721.9 bits` · `closed: 117,718.0 bits`.

> Not every call is a landslide. Should the order object be closed, so that no other field may appear? Here are the two totals: about a hundred and eighteen thousand bits each, and they differ by four. Closed wins, so the schema forbids extra fields. That's a fair answer for these orders. But it's a thin margin, and this is one of the calls a trained model is meant to make. The trained models aren't in the default bundle, so here, description length decided alone.

*Animation, slide S5-3 · Push the contrast* *(`contrast`)*
- Two bill tapes, *open* and *closed*, laid side by side, so long they fill the frame edge to edge. They look identical.
- The contrast is pushed hard. The paper goes white, the print goes black, and at the very end one tape now visibly overhangs the other by a sliver. A magnified inset reads *3.9 bits*.

---

## S6. Learning from real schemas (~2.0 min) *[tutorial §4 Decision_Models, Trainer, Synthetic_Generator, Evaluation_Harness; runtime §20, §22; plan, checkpoint M3 result; run: tiny bundle]*

**S6.1: Answers you already know**
- *On screen:* *real schema → generated documents → run the tool → compare with what the schema says*.

> Some questions are easier if you've seen many schemas. Record or map is one. So the tool can learn. It takes thousands of real, published schemas, and writes random documents that fit each one. Now the right answer is known, because the schema is known. Run the inference on those documents, and at every judgment call, record what it saw and what the schema really says.

*Animation, slide S6-1 · The press runs backwards*
- A blank form is fed into a small press from the wrong end. Out of the other end come filled-in cards, each one different, each with an answer slip clipped to its back. The slips read *map*, *closed*, *tuple*.

**S6.2: Five small models**
- *On screen:* *record or map · closed or open record · tuple or list · closed or open set · merge or split* · *classical models, hand-built features* · *no language model* · *calibrated: of answers given at 80%, about 80% right*.

> Five small classifiers come out of that, one for each hard call: record or map, closed or open record, tuple or list, closed or open set, and merge or split. They're classical models over features someone designed. No language model is used anywhere. Each one also gives a probability that has been calibrated: of the answers it gives with eighty percent confidence, about eighty percent should be right.

*Animation, slide S6-2 · The swarm* *(D3 beeswarm, untried in the gallery)*
- An illustration. Ten answers given at *80%* drop onto an axis and push each other aside until none overlap. Eight turn green, two turn red.
- The same happens at *50%* and *95%*: five of ten, then nineteen of twenty. Each swarm's share sits on its own mark.

**S6.3: Small numbers, said plainly**
- *On screen:* *test corpus, 25 schemas:* *record or map: 96.5% right* · *tuple or list: 90%* · *closed or open set: 82%* · *closed or open record, merge or split: learned nothing* → *left out; bits decide*.

> The only figures so far come from a small test collection of twenty-five schemas. On that, record or map was right ninety-six percent of the time, tuple or list ninety, and closed or open set eighty-two. Two models learned nothing: they gave the same answer every time. Now a model like that is left out of the bundle automatically, with the reason, and description length decides instead. Training on the full collection is set up, and is meant to fit in six hours on a laptop.

*Animation, slide S6-3 · A chart drawn by hand* *(Rough.js chart, K05)*
- A hand-drawn bar chart in pencil and wash, five bars. Three rise to their heights with a scribbled fill. Two stay as flat pencil lines.
- Those two are crossed out with one stroke each, and *left out, bits decide* is written beneath in the same hand. A small note in the corner: *25 schemas*.

**S6.4: No peeking**
- *On screen:* *test schemas, and near copies of them, never used in training* · *similar schemas grouped; a group is never split* · *checked before any benchmark: LeakageError*.

> One rule keeps this honest. Schemas used to test the tool, and near copies of them, must never be used to train it. So similar schemas are found and grouped, and a whole group goes to training or to testing, never both. Before any benchmark starts, the tool checks this and refuses to go on if it fails. The benchmarks themselves, which will compare it with other tools, are planned.

*Animation, slide S6-4 · Rings round the look-alikes* *(D3 hulls, untried in the gallery)*
- Schemas as small dots scattered on a map. Near copies are pulled together, and a soft band is drawn round each group.
- A line divides *train* from *test*. It bends round every band, never through one. A benchmark stopwatch sits at the edge in dashed pencil, *planned*.

---

## S7. The proven core (~2.7 min) *[tutorial §1, §4 Kernel; static §5, §6; README; verification/trusted.toml; kernel/Api.dfy; plan, checkpoints M0 to M3 and task 65; design, Open Decisions]*

**S7.1: Free to be wrong**
- *On screen:* *search: clustering, mining, learned models · may be wrong* → *a schema and a certificate* → *the Kernel: checks · proven*.

> Here's the idea the whole design rests on. The search, all the clustering and counting and learned models, can't be proven right. Nobody can prove that a model picks the schema an author meant. So the tool doesn't trust the search. The search is free to be wrong. Whatever it proposes is checked by a small core, called the Kernel, and the Kernel is proven correct. The check is not free to be wrong.

*Animation, slide S7-1 · Two hands* *(Rough.js, sketch to clean, K03)*
- The proposed orders schema is drawn on the left in a wobbly, boiling pencil line: a sketch, a claim. It is passed through a slot into the brass checker under glass.
- What comes out on the right is the same schema, snapped into clean, ruled lines. Anything the checker didn't confirm stays sketchy and never crosses.

**S7.2: Written to be proven**
- *On screen:* *Dafny: a language with a built-in prover* · *compiled to Python: the proven code is the code that runs* · *started again from an empty folder, the core first*.

> The Kernel is written in Dafny, a programming language whose verifier checks that the code does what its specification says, for every input. Then it's compiled to Python, so the code that was proven is the code that runs. There's no second, hand-written copy that could drift. The first version of this tool had no proven core. It was started again from an empty folder, with the core built first.

*Animation, slide S7-2 · A door into the core* *(three.js, a door into another world, T15)*
- A plain office door stands on the desk among the cards. Through its frame you see another room: clean, bright, with code laid out on walls in perfect rows, each line ticked.
- The camera walks through. On the far side, the same code is printed out as Python and fed straight into the brass machine.

**S7.3: Four questions, one kind of mistake ruled out**
- *On screen:*

  | The Kernel is asked | What is proven |
  |---|---|
  | *Does this schema accept this document?* | *Yes and no are both right* |
  | *Does the changed schema accept everything the old one did?* | *"Yes" is always right* |
  | *Does schema A accept only what schema B accepts?* | *"Yes" is always right* |
  | *Can a value fit two of these branches?* | *planned* |

> The Kernel answers a few precise questions. Does this schema accept this document? Both answers, yes and no, are proven right. Does a loosened schema still accept everything the old one did? And does one schema accept only what another accepts? For those two, the Kernel may say "not shown" when the answer is really yes. But it never says yes when the answer is no. A fourth question, whether two branches can overlap, is the planned proof behind one-of.

*Animation, slide S7-3 · Dials with no false notch*
- Four brass dials on the face of the checker. The first has two notches, *yes* and *no*, both bright. The second and third have *yes* and *not shown*. Where a false *yes* would sit, the brass is solid: there is no notch to stop in.
- The fourth dial is drawn in dashed pencil, *planned*.

**S7.4: What it stands on**
- *On screen:* *about 17,000 lines of Dafny · 2,132 proofs · 0 unproven escapes* · *trusted: Dafny and its solver · the compiler to Python · Python itself · the JSON parsers · the adapter*.

> How much is proven? About seventeen thousand lines of Dafny, and more than two thousand proofs that pass, with no step simply assumed. What's left is trusted, and the project lists it: the Dafny verifier and its solver, the compiler to Python, Python itself, the parsers that read the JSON, and a small adapter that passes values to the Kernel. Even the proofs are tested. Deliberately broken versions of the code are checked, to make sure the proofs or tests notice.

*Animation, slide S7-4 · The block opens* *(three.js, labelled layers, T01)*
- The brass checker, seen as one closed block, lifts apart into floating layers. At the top, *the Kernel: proven*, solid brass. Below it, thinner layers in plain grey, each labelled: *adapter*, *JSON parsers*, *Python*, *compiler*, *Dafny and its solver*.
- The figures are written beside the top layer. The grey ones each get a small *trusted* tag.

**S7.5: Why not borrow a checker?**
- *On screen:* *a widely used open-source inclusion checker:* *11 kinds of wrong answer found* · *48 test questions: 32 left open* → *the Kernel plus a search for counterexamples: 0 left open*.

> Why build this, when checkers exist? The project tried one. A widely used open-source checker for "does A accept only what B accepts" turned out to give wrong answers in eleven different kinds of case, mostly a yes where the answer was no. Refusing all those cases kept it safe, and left thirty-two of forty-eight test questions open. The Kernel's proven check, plus a search for a counterexample that the Kernel then confirms, leaves none open.

*Animation, slide S7-5 · The tower falls* *(Matter.js + Rough.js, M06)*
- A sketched tower of blocks, each block a *yes* from the borrowed checker. A single small value, written on a pebble, is flicked at its base, and the tower comes down in a heap.
- Beside the rubble, a squat brass column made of the Kernel's answers stands untouched.

---

## S8. Making sure (~1.8 min) *[tutorial §4 Soundness check, Certificates; runtime §14 to §17; pipeline/soundness.py; run: people, certify]*

**S8.1: The soundness loop**
- *On screen:* *validate every document → a failure? → loosen by the smallest step, Kernel confirms it only widens → again* · *after 5 passes: remove the failing rule* · *each round, fewer rules → it ends*.

> Before anything is written, every document is checked against the finished schema. If one fails, the rule it breaks is loosened by the smallest step that helps, say by adding a value to an enum. The Kernel confirms that the loosened schema still accepts everything it did before. Then all the documents are checked again. After five passes, a rule that still fails is removed. Each removal leaves fewer rules, so the loop must end. In these examples, the first pass found nothing to fix.

*Animation, slide S8-1 · A row of dominoes* *(Rapier dominoes, P01)*
- An illustration. The schema's rules stand as a short curved row of dominoes, each one labelled with a keyword. A failure taps the first. Each domino that falls is one rule removed, and the row can only get shorter.
- The last one falls, and the film is laid over every card: all fit. Tag: *illustration*.

**S8.2: One bad value, today**
- *On screen:* *1,000 people* · *one age is* `"unknown"` · *today:* `"age": {"type": ["integer", "string"], "minimum": 18, "maximum": 90}` · *planned: flag it as an outlier*.

> What if the data has a mistake in it? A thousand people, and one age is the word unknown. Today, the tool does the faithful thing: age becomes a number or a string, because every document must fit. That's honest, and not very useful. Flagging that one document as an outlier, inferring from the rest, and telling you about it is planned. A certificate would then name the flagged documents, so it never claims more than it checked.

*Animation, slide S8-2 · One bead*
- An abacus with a thousand beads in rows, all brass, each an age. One bead in the middle is made of paper with *unknown* written on it.
- The label above the frame, *integer*, has to stretch to *integer or string* to cover it. A dashed pencil hand reaches in to lift the paper bead out, *planned*, and stops short.

**S8.3: The certificate**
- *On screen:* `jsinfer certify out/certificate.json --input orders.jsonl --out out` → `documents checked: 300` · *change one byte* → `jsinfer: schema-digest: schema.json has another content`, exit 4.

> Every run also writes a certificate. It names the input files, the schema and the Kernel by their digests, and says how many documents there were. A separate command, certify, checks it again, and uses none of the code that inferred the schema. It runs the Kernel's check on every document. Three hundred orders take under half a second. Now change one character of the schema and run it again. It refuses. A certificate says the schema accepts the documents. It doesn't say the schema is a good one.

*Animation, slide S8-3 · The copy shatters* *(three.js fracture, T11)*
- The certificate, a heavy card printed with three digests, passes under the brass checker. Three hundred small ticks run along its edge.
- A copy is made, and one digit of the schema is altered with a pen. The copy goes under the checker. At the altered digit it cracks, and the card shatters outward from that point.

---

## S9. Every line has a reason (~1.1 min) *[tutorial §2 "Ask for a reason"; runtime §18; core/provenance.py; run: orders, workers]*

**S9.1: Ask why**
- *On screen:* `jsinfer explain out/schema.json out/explanation.json /properties/status/enum` →
  ```text
  producer: values.enum_estimation
  support.consistent: 300   support.total: 300
  resolution.method: mdl    resolution.selected: closed
  candidates: closed 645.1 · open 12136.8
  ```

> Every constraint in the schema has an address, and you can ask why it's there. For status's enum: it came from the method that estimates closed sets. All three hundred values agree with it. Two answers were compared by description length, and here are their scores. If a trained model had decided, it would say so, with its probability, and if a fallback had decided, it would name the fallback.

*Animation, slide S9-1 · Zoom to the address* *(D3 zoom through nested circles, D08)*
- The schema drawn as nested circles: the order, its properties, status, its keywords. One smooth zoom passes through the rings along `/properties/status/enum`.
- At the innermost circle, the reason tag on its string turns over and its text unfolds into the `explain` output.

**S9.2: Same data, same bytes**
- *On screen:* *1 worker · 4 workers* → `schema.json identical · explanation.json identical · certificate.json identical`.

> And the same data, settings and models give the same files, byte for byte, whatever the number of processor cores. The documents are split across workers, and the results are put back together in a fixed order. Scores are computed from counts, never from the order of the documents. The schema is always written in one fixed layout, so two runs can be compared with an ordinary diff. A run never asks you anything. It finishes on its own, or tells you why not.

*Animation, slide S9-2 · Pressed into paper* *(`bevelAlpha`)*
- Two presses, one fed by a single hand, the other by four, each print a sheet. Each sheet's digest is pressed into the paper so the digits stand in relief.
- The two sheets are slid one over the other. The raised digits lock together exactly, and the light catches no edge.

---

## S10. Honest edges (~1.4 min) *[static §13 "Registered but not built"; runtime §2, §20; plan state; run: events, people]*

**S10.1: What's built, what's planned**
- *On screen:* *built: reading, the store of values, record or map, closed or open, variants, lists and tuples, required fields, formats, closed sets, bounds, description length, the decision engine, five model kinds, training, the Kernel's checks, certificates, explanations* · *planned: outliers · versions over time · groups of optional fields · tagged unions · shared definitions and recursion · key patterns · keys and references · one-of · benchmarks and speed measurements*.

> So where does it stand? Fifteen of the thirty-five techniques are built, and so is everything around them: reading, deciding, training, the Kernel, certificates, explanations. Planned are outliers; finding where the data changed over time; groups of fields; tagged unions; shared definitions, including shapes that contain themselves; patterns for map keys; keys and references; one-of; and the benchmarks against other tools. The speed targets, a hundred thousand documents in ten minutes on a laptop, aren't measured yet.

*Animation, slide S10-1 · The rings unfold* *(D3 sunburst, D11; the planned ring with `waves`)*
- A sunburst unfolds from its centre: areas in the inner ring (*values, structure, rules, decide, robust, corpus, groups*), techniques in the outer ring. Fifteen segments fill in solid cyan. Twenty stay as dashed pencil outlines, with *planned*.
- The dashed corner region from S0-2 floats over and settles on the robust area. Its *versions over time* segment ripples gently, the only part that moves: data that changes as time goes on.

**S10.2: Bounds come from your data**
- *On screen:* *events: largest x seen 1897 → schema* `"maximum": 1900` · *a click at 1910 tomorrow: refused* · *enum, bounds, report and explanation hold values from your documents*.

> Two things to watch. Bounds come from the data you gave. In the click events, the largest x seen was eighteen ninety-seven, and the schema says nineteen hundred. If the screen is wider, tomorrow's click at nineteen-ten will be refused. Add data, or switch bounds off. And enums, bounds, the report and the explanations all contain values from your documents. If the data is confidential, read them before you share the schema.

*Animation, slide S10-2 · The wrecking ball* *(Rapier, P06)*
- A neat fence of slats stands at *1900*, and the camera sees it from the side. Far up the frame, a wrecking ball labelled *tomorrow: x = 1910* hangs on its chain, already released, swinging slowly in.
- It reaches the fence at the end of the beat and stops, held against it, refused.

**S10.3: What no tool can promise**
- *On screen:* *the schema accepts what you gave it* · *not: that it's the schema the author had in mind*.

> And one limit no tool can remove. J-S-infer sees examples, not intentions. It can promise that the schema accepts the documents it was given, and it can tell you why each line is there. It can't promise that the schema is the one the author of the data had in mind.

*Animation, slide S10-3 · Frosted glass that stays frosted* *(three.js transmission, T04)*
- The inferred film is held up against a pane of frosted glass. Behind the glass is the author's own blank form, the one nobody kept. Shapes of boxes can just be made out, some matching the film, some not.
- The frost starts to clear, as it would elsewhere, and then stops. It stays frosted.

---

## S11. Close (~0.3 min)

**S11.1: Infer, ask why, certify**
- *On screen:* `infer` · `explain` · `certify` · *search that may be wrong · a check that may not · a reason for every line*.

> That's the whole cycle. Infer a schema, read it, ask why about any line, certify it, and use it with any validator. The search makes guesses, and is free to be wrong. The check is small, proven, and is not. And every line comes with its reason.

*Animation, slide S11-1 · The drawer, labelled (callback to S0-1)*
- Back to the opening desk. The cards are stacked neatly back in the drawer. The clear film is laid over the top card, and every entry sits inside a box.
- The film is folded once and slid into the drawer's label slot, which was empty at the start.

---

**Video (2026-12-17).** `out/free-to-be-wrong.mp4`, 19:14, 1920×1080 at 30 fps, 12 chapters, 41 scenes, rendered with `--gl=angle`. It was voiced by Clyde on eleven_v4 (about 16,200 characters). S4.3 says "the letter u and five digits", so the key pattern isn't heard as "you". The cold open's first scene and S4.4 end on a reveal and hold 0.5 s longer. S3.5, S4.4, S6.2 and S7.5 bring their first picture in on the opening word, and S7.3 shows its four dials faintly from the start, so no scene sits on a bare title for more than a moment. The three countdowns are silent, and only the ring moves during them. The transcript check found only spelling differences, and heard Dafny as "Daphne", the right sound. It plays from `deck/`.

## Appendix A: Checks and corrections

1. **Every example was run** with the project's own environment (`.venv`, CPython 3.14) on scratch data, on 2026-12-17; nothing in the project was changed. `check/run.sh` repeats all of it and prints every figure used: the orders schema; the explanations of `status`, `additionalProperties` and `id`; the rejected-enum statistics; the decision counts; certify, with and without one changed character; the 1-worker and 4-worker comparison; the all-off schema; and the scores, events, places and people schemas.
2. **The orders figures:** status, closed 645.06 bits and open 12,136.77 bits. Order object, closed 117,718.01 and open 117,721.95, a margin of 3.94 bits, decided by `mdl` because the default bundle has no models. The id maximum: 1300 at 2,510.6, 2000 at 3,027.0, omit at 3,919.6, 32767 at 4,517.1; extreme 1299. The id minimum 1000 survives the leave-one-out test, because the next smallest id, 1001, rounded outward to one significant digit, still gives 1000. Coupon: n 74, f1 74, f2 0, Chao1 2,775. Twenty-nine decisions: 27 by `mdl`, 2 by fallback (outliers and versions, both planned).
3. **The tool's own guide describes some planned parts as built,** and the video follows the code:
   - The map's `propertyNames` pattern isn't written (`values.pattern` is off and planned).
   - Variants are joined with `anyOf`. `oneOf` needs the planned disjointness proof.
   - The outlier switches it lists for "no flagged outliers" are planned techniques.
   - The `dependentRequired` rule for coupon and discount needs the co-occurrence thresholds. The small fixture bundle trained here (`tests/fixtures/tiny-train.toml`, about 6 s) omits them, because its validation split has no example. No bundle in the repository is from the current code: `bundles/real-2000*` date from the earlier implementation. So S4.6 states the rule as "needs a learned limit" and doesn't claim it appears.
4. **Not stated as built:** the benchmarks, ReCG and JSONoid comparisons, speed measurements, the semantic-type classifier, the corpus advisor, the nearest known schema, weak supervision, `--cross-check`, and Kernel theorems K5, K6, K7, K9 and K10. The 100,000-documents-in-10-minutes and 6-hour training targets are design targets.
5. **October results.** `results/` and `logs/` hold benchmark runs from the first implementation, before the rewrite of 2026-11-12. They are not results of the current code and aren't used.
6. **Counts:** 2,132 proofs with K11 (task 65); 658 `lemma` declarations; 17,249 lines in `kernel/*.dfy`; 0 escapes (`trusted.toml`, `escapes = []`). The suite had 3,099 tests at checkpoint M3 (2026-12-16). Mutants: 46 of 48 killed for the K11 work; the other two change no answer. Plan state: 271 of 496 sub-tasks checked, tasks 1–35 and 65 done.
7. **The decision models' numbers** (S6.3) are from checkpoint M3 (25 fixture schemas, seed 0). After the change made that day, record or map rose to 0.982. The two that learned nothing are now omitted automatically. These are small-sample figures, and the slide says so.
8. **The outside checker** (S7.5) is jsonsubschema 0.0.8. It is not named in the video. The 11 kinds of case, (a) to (k), and "48 questions, 32 left open" come from the design's Open Decisions.
9. **Certify speed** varied between runs (634 and 762 documents per second, 0.39 to 0.47 s), so the narration says "under half a second". Re-timed while idle on 2026-12-17: 0.37 to 0.40 s; one run under heavy load took 0.90 s, so `check/values.py` now takes the fastest of three runs.
10. **The soundness loop** found nothing to fix in every run here (`relaxations 0, removals 0`). S8.1's dominoes are tagged *illustration*, and the narration says the first pass found nothing to fix.
11. **The click bound** (S10.2): `make_shapes.py` draws x from 0 to 1920. The largest seen was 1897, so the 1900 bound would refuse a real click at 1910.
12. **"Thousands of real schemas"** (S6.1): the corpus manifest is SchemaStore plus JSONSchemaBench, and `train.max_schemas` is 2,000. Only the 25-schema fixture run has been reported.
13. **Invented on screen:** the drawer, the presses, the abacus, the bench and seats, the wrecking ball's "tomorrow" click, and the S8.1 dominoes. They're tagged *illustration*.
14. **State of the project** is as of 2026-12-17. Check it again before voicing S0.2, S4.3, S4.4, S4.6, S5.2, S5.3, S6.3, S6.4, S7.3, S8.2 and S10.1.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| `jsinfer` | "J-S-infer" |
| JSON | "jay-son" |
| `enum` | "enum" ("ee-num") |
| `anyOf`, `oneOf` | "any-of", "one-of" |
| `x-latent-type` | "x-latent-type" |
| `additionalProperties` | "additional properties" |
| `$.items[*].sku` | "items, any element, sku" |
| Dafny | "DAF-nee" |
| 645 | "six hundred and forty-five" |
| 1299, 1300 | "twelve ninety-nine", "thirteen hundred" |
| 1897, 1900, 1910 | "eighteen ninety-seven", "nineteen hundred", "nineteen-ten" |
| u17094 | not spoken |
| UUID | "U-U-I-D" |

## Appendix C: Build plan

- **Use the current Remotion layout.** Keep the script as data, with `{cue}` marks and a `<gap 4>` at each of the three pauses.
- **New libraries.** This video is the first to use the gallery's libraries in a real build: `three`, `@react-three/fiber`, `@react-three/drei`, `@remotion/three`, `@react-three/postprocessing`, `d3`, `matter-js`, `@dimforge/rapier3d-compat` and `roughjs`.
  - About 50 video folders share one `node_modules` by symlink. Ask before installing into it, or give this video its own copy.
  - Copy the helpers from `js-animation-gallery/src/lib.tsx`: `Stage3D`, `Settle`, `useBaked`, `withSeed` and `textTexture`.
- **Rendering.** Render with `--gl=angle`. The still tools don't set it yet (`tools/stills.mjs`, `frame.mjs`, `sheet.mjs`), so pass `chromiumOptions: {gl: 'angle'}` from this video's own scripts.
- **Frames come from the kit.** Use `useS()`, never `useCurrentFrame()`, so that storyboard boards pin frames correctly.
  - Bake the physics: M01, M02, M04, M06, the sorting machine, P01, P03 and P06.
  - Seed anything random with `withSeed`, including the card pile in S0-1.
- **Heavy scenes.** Time S2-1's cloth and S8-3's fracture before relying on them. Cloth costs about 5 s per 120 frames at 44×44, so start near 30×30.
- **Take every figure from `check/run.sh`,** saved to `check/values.json`, not typed by hand. That covers bits, counts, bounds and the explain lines.
- **Check before the full render.** Look at every `@end` frame with real timing.

## Appendix D: Decisions

- **Title.** *Free to Be Wrong* is a working title, from the tool's own line "search is free to be wrong; the check is not". Alternatives: *Shortest Wins*; *The Blank Form*; *Every Line Has a Reason*.
- **How much of the unbuilt half to show.** The outline explains the built half in full, and names the planned parts in S10.1, with short *planned* tags where they meet a built part (recommended). The alternative, a tour of the finished design as the tool's guide gives it, would add outliers, versions, tagged unions and shared definitions as their own beats, and about 4 minutes, all of it *planned*.
- **The rewrite** (S7.2, last sentence). It is kept because it shows how much weight the core carries. Cut it if it reads as project history.
- **The coupon/discount rule** (S4.6). It is shown as a rough mark that never prints. If a full training run produces the thresholds before voicing, rerun the example with that bundle and let the rule print.
- **Cuts if time is short,** in order: S6.4 (~30 s); S4.5 (~25 s); S1.3 (~30 s); S9.2 (~30 s); S7.5 (~35 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| Guide §1: what it does, four ideas, what you can rely on | S0.2, S1.3, S2.1, S6.1, S7.1, S9.1, S10.3 |
| Guide §2: a first run (orders, read, ask why, certify, use) | S0.1, S1.1, S2.3, S2.4, S3.1, S3.5, S8.3, S9.1, S11.1 |
| Guide §3: settings, techniques, outliers, versions, training, troubleshooting, sharing | S5.2, S6.1, S8.2, S10.1, S10.2 |
| Guide §4: Ingestor, Observation store | S4.1 |
| Guide §4: Structure_Analyzer, Dependency_Miner | S4.2–S4.6 |
| Guide §4: Value_Inferrer | S3.1–S3.5 |
| Guide §4: DecisionEngine, MDL_Scorer, Decision_Models | S2.2, S5.1–S5.3, S6.2, S6.3 |
| Guide §4: Soundness, Kernel, Certificates | S7.1–S7.4, S8.1, S8.3 |
| Guide §4: Subschema_Checker | S7.3, S7.5 |
| Guide §4: Trainer, Synthetic_Generator, Evaluation_Harness | S6.1, S6.3, S6.4 |
| Static structure: trust boundary, Kernel modules, techniques built and planned | S7.1, S7.4, S10.1 |
| Runtime behaviour: stages, walk, variants, decisions, soundness loop, certify, explain, subschema, training, verify, split | S4.1, S4.4, S5.1, S6.4, S7.2, S8.1, S8.3, S9.1, S9.2 |
| Requirements and design: thesis, non-goals (no language models, no human in the loop) | S6.2, S7.1, S9.2 |
| Left out | Configuration files and precedence; exit codes other than 4; the Python API; the class diagrams; package layers; ingestion limits (depth 120, surrogates); the training pipeline's twelve stages; weak supervision and the corpus advisor (planned); the traceability matrix; mutation and solver-seed details |
