# A Tree That Is a Map
### One verified search tree, specified as the map it stands for, then rebuilt with its rule locked in the type, with keys of any type, and holding mutable references
*An explainer for the binary-search-tree case study of the Verus guide ("Verus Tutorial and Reference", `material/Verus-Tutorial.pdf`), PDF pp. 267–338, including its three full listings (pp. 307–338). The text, with every included example inlined, is in the per-part source bundle `products/verified-rust/source/sec7.md`. All code on screen was checked with Verus 0.2026.12.05.6b7d896 (its bundled Z3 4.16.0); the cold open's plain-Rust program with rustc 1.98.1. The checks and their real output are in Appendix A.*

A rendered video (Remotion, 1920×1080) of the case study, reusing the recorded voiceover in `part7/deck/audio` (Clyde, `eleven_v4`, 33 frames, final). The pictures are redrawn from scratch; the sound is not touched.
- **It is standalone.** It assumes no other video. On screen it never says "Verified Rust", "video 7 of 9" or anything about a series; the title band and the end card carry only the title. It needs ordinary Rust (structs, `Option`, `Box`, traits, `&mut`) and nothing from a verifier beyond the four ideas its own refresher slide gives (S1.1).
- **It never points at its source.** The screen and the voiceover never say "the guide", "the tutorial", "this chapter", "the full source" or a page number. Page tags like *[pp. 271–276]* are production notes only. The issue link in the source's `Node::clone` comment is not shown.
- **No people.** No authors, contributors or issue numbers on screen.
- **Forward references are dropped on screen.** Nothing on screen promises a later video. The recorded closing line about trusted specifications (S12.1) states a fact and says the question is "of its own"; it promises no sequel and stays (Appendix D).
- **Code is real.** Every snippet and every error message on screen comes from a file that was run through Verus (Appendix A), cut to the error line, caret line(s), the `failed …` / `at …` / `… declared here` label line and the results line. Results-line counts include `main`. No `note: verifying root module`.
- **The voiceover is fixed.** The 33 recorded frames are used as they are: same order, same text, same durations, same cue times. Each frame is one scene (scene id = `FNN`). Every animation step below is timed by a cue (`{s2}`) or by a word the narrator says, quoted as it appears in the recording's word list with its time from the start of the frame; nothing is scheduled after a frame's end, and nothing but the countdown ring moves during a `<gap 4>`.
- **Short gaps between scenes:** about 0.6 s (player tail +0.3 s, advance 200 ms), no scene holds. There are **three pause beats** (S5.2, S8.3 and S11.2), each with the 4-second countdown ring over the recorded 4.0 s of silence.
- **One animation per slide.** Each frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: what the contract says about the map, what the solver is missing, where a fact comes from, where a written value goes. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the tree | map split screen with its `@` wire, the contract card, the `final` envelope, the type seal, the countdown ring) and the callbacks named as callbacks.
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11): no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp or rows of status chips, and none of *Sketches Are Cheap*'s pencil pad, box morph, owner flag, frosted glass or card spread. The old deck's red/green stamp survives only as the verdict, never as a slide's idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The heavy effects, each imported from `@remotion/effects/<name>`, appear once each, for one meaning:
    - `long-shadows` (S5-1): the client sees only the tree's shadow, and the shadow is the map;
    - `sphere` (S5-3): `test_callee` is checked against the whole world of callers at once;
    - `skew` (S7-1): a tree caught half-changed by a panic is out of true;
    - `hue` (S7-2): whatever value is written, only the values change colour, never the keys;
    - `paper` (S9-2): a clone contract is a carbon copy of the value type's own;
    - `evolve` (S11-1): the tree below the root is revealed only as far as the induction reaches;
    - `vignette` (S11-3): every assert's eye is drawn to `c`.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, text morphs, a camera push-in or two). No `@remotion/transitions` between scenes.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.14 lists these.
- **Mono rules:** 1/2, never ½; ⇒ (not ⟹) in prose and map rows on screen; Verus's own `==>` and Rust's `=>` stay as typed in code. No text in the top-right corner while the countdown ring is up.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:35 (1235.2 s) of recorded voiceover in 33 frames; with ~0.65 s between scenes, about 20:57 on screen. 13 sections, 33 slides, 3 pause beats. |
| **Assumed audience** | A Rust programmer, comfortable with ownership, `&mut`, `Option<Box<…>>`, traits and `Clone`, who has seen what a verifier is for but has not built a verified data structure. The four ideas the video leans on (contracts, the three modes, `Map` and views, `old`/`final`) are restated in S1. |
| **Thesis** | A verified container is specified as the mathematical object it stands for. The search tree's every public contract is one line of `Map` algebra, and the proofs only have to show that the tree on the left keeps matching the map on the right. The same tree is then rebuilt three times, and each rebuild moves a cost: a type invariant takes well-formedness off every interface but forbids anyone to see the tree mid-change; generic keys trade the solver's free knowledge of `<` for a trait that carries its own lemmas, and `Clone`'s contract passes through the value type's; mutable references stored in the tree flow back only once a lemma carries "the tree is done" down to "this value is done". |
| **One-line answer** | Say what the container means as a map, prove the tree keeps up, and put each rule where it costs least: in the type, in a trait, or in one lemma. |

**Terminology (say each once, when it first appears):**
- **Binary search tree:** a tree of nodes, each with a key, a value and two optional children, smaller keys on the left and larger on the right. **Map:** a mathematical table from keys to values (`Map<K, V>`), with a domain, lookup, insert and remove.
- **View (`@`):** the abstract value a data structure stands for; `tree_map@` is the tree's `Map`. **`as_map`:** the spec function that computes it. **`pub closed`:** a spec function whose name is public and whose body is not.
- **Well-formedness:** the predicate that makes a tree a search tree. **Proof hint:** an `assert` that tells the solver where to look.
- **`returns e`:** short for `ensures result == e` when the result has no name.
- **`old` / `final`:** a `&mut`'s value going in and at the end. **Returned mutable borrow:** a function that hands out a `&mut` promises where the final value lands.
- **Client:** code outside the tree's module. **Encapsulation:** clients see the interface, never the fields.
- **Type invariant** (`#[verifier::type_invariant]`): a predicate every value of the type must satisfy; checked whenever one is built or changed, assumed with **`use_type_invariant`**.
- **Unwinding:** a panic running back up the stack. **`no_unwind`:** a promise that a function never panics.
- **Total order:** a less-or-equal that is reflexive, transitive, antisymmetric and total. **`TotalOrdered`:** the trait that carries it, with `le`, four lemmas and `compare`.
- **Proof by contradiction:** `assert(false)` in a branch shown impossible.
- **`cloned(a, b)`:** `b` could be what `a.clone()` returns, or is `a` itself.
- **Resolution assumption / `has_resolved`:** the fact, added at a borrow's last use, that nothing will write through it again, which lets the final value flow back. **Resolution lemma:** a proof that a resolved container has resolved elements.

### Notation on screen
- **Code is short and always the checked file's text.** At most about eight lines at once, with the mode gutter (exec blue, spec lilac, proof teal); long `match` specs are trimmed with `…`, never paraphrased. Each code card names nothing about where it came from; the source file is a production note (Appendix E).
- **Error output is cut the same way on every slide:** the error line, the caret line(s), one label line, the results line, in a terminal card. Where the real message is long (S7.1), it is cut after "`no_unwind`" and the parenthesis follows as a grey caption.
- **Keys are numbers, spoken in words:** 50, 30, 70, 40, 35 for the working tree; 17 and 18 for the client; 0, 1, 2 for the tree of references. The broken tree is 5 with 7 on its left.
- **Map rows are written `40 ⇒ v`** on screen; `map![18u64 => true]` stays as typed in code.
- **Never more than ~4 lines of prose** beside a picture. Lists build one item at a time.

### Visual language
- **Canvas:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Mode colours, everywhere:** exec blue #6aa9ff, spec lilac #b39dff, proof and ghost teal #5ec4b6; keywords (`requires`, `ensures`, `returns`, `decreases`, `proof`, `assert`, `forall`) teal.
- **Verdicts:** verified green #5fd99a with a check; error red #ff6b6b with a cross. Only as verdicts.
- **Gold #ffbf5e:** what the solver sees or is told: triggers, hints, a lemma's fact.
- **Orange #e08a5b with a padlock:** trusted, unproved specifications (S12 only).
- **Grey #9aa3b5:** the well-formedness clauses of the first draft (the "grey pair"), and the solver's machine labelled Z3 where a slide shows a question going in.
- **The tree is blue (it runs), the map is lilac (it is what the specs talk about).** Nodes are drawn `key | value`, with `Box` arrows to their children.

### Recurring elements
1. **The split screen.** Tree on the left, map on the right, joined by a thin wire labelled `@`. It is born in S0.2, carries every operation in S2–S4, and closes the video (S11.3, S12.1). Each stage changes what is written between the two panels.
2. **The contract card.** `requires` above, `ensures` (or `returns`) below, pinned to a function like a label. First draft: a grey `well_formed` pair plus one lilac line of map algebra (S3.1); after the type invariant, the grey lines are gone (S6.3).
3. **The `final` envelope.** A sealed envelope on a `&mut` arrow holding the value at the end of the borrow. Introduced in the refresher (S1.1), plugged into the map in S4.1, written through in S7.2, held in a `Vec` and a tree in S10–S11, opened when the borrow is resolved.
4. **The type seal.** A wax seal on the `TreeMap` type name once well-formedness is a type invariant (S6.1). It stays on the type in S6–S7 and S9.3.
5. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only, with a tick per second and a chime at zero.

### Running examples (all from the source, except the cold-open tree)
- **The working tree:** 50 at the root, 30 and 70 under it, 40 right of 30, 35 left of 40. Built for the cold open's bug (a key whose predecessor has a left child) and reused as the picture of "a tree" through S2–S3.
- **The client:** insert 17, 18, 17; delete 17; get 17 and 18; write `true` through `get_mut(18)` (S5.1, from the source's `test`).
- **The broken tree:** 5 at the root, 7 on its left (S2.3, S6.1).
- **Three value types for `clone`:** `u32`, `IntWrapper`, `WeirdInt` (S9.2).
- **Three references:** locals `a`, `b`, `c`, all 0, held in a `Vec` (S10) and then in a `TreeMap<u64, &mut u64>` (S11).

### Pause beats (4 s countdown ring each)
1. **S5.2, A tree passed along.** `test2` builds a fresh tree and passes it to `test_callee`, which has no `requires` and inserts two keys. Every `TreeMap` anyone can build is well-formed. Does `test_callee` verify? *(No: `precondition not satisfied` at the first `insert`, and the precondition that failed is `old(self).well_formed()`. `test_callee` is verified once for every caller, and nothing on its card says the tree is well-formed.)*
2. **S8.3, The one-line hint, generic.** The `Less` branch of the generic `get` carries the `u64` version's one-line hint, `assert(!…right….dom().contains(key))`. With a generic `K`, does it verify? *(No: `assertion failed` on that line. For integers the solver knows that ≤ both ways means equal; for `K`, `le` is just a name, and the hint needs a call to `antisymmetric`.)*
3. **S11.2, Two lemmas out of three.** The client calls the resolution lemma for keys 0 and 1 but not 2. Which of the three asserts verify? *(None. Every assert names `a`, `b` and `c`; without the lemma for key 2, nothing says `c`'s borrow is finished, so `c` could be anything, even when `i` is 0.)*

---

## S0. Cold open (~1.2 min) *[pp. 267–268, the map and its tree; the bug is new]*

**S0.1: Two tests pass**
- A plain Rust search tree: a map from `u64` keys to values with `insert`, `delete` and `get` (bodies elided). It has two tests, and both pass, including a delete of a node with two children. The terminal prints `tests pass`.
- A third tree: insert 50, 30, 70, 40, 35. `delete(50)`: 40, the largest key on the left, climbs into the root, and 35, which hung on 40's left, is lost. `get(35) after delete(50): None`.
- The bug is one line in the helper that pops the largest key: `*node = None;` where it should be `*node = boxed_node.left;`. Neither test built a key whose predecessor has a left child.

*Voiceover (recorded, F01, 33.8 s; cues s1 7.9 · s2 13.4 · s3 19.1 · s4 29.0):*
> Here's a search tree in plain Rust: a map from u64 keys to values, with insert, delete and get. {s1} It has two tests, and both pass, including a delete of a node with two children. {s2} Now build a different tree: fifty, thirty, seventy, forty, thirty-five. {s3} Delete fifty. Forty, the largest key on its left, climbs up, and thirty-five quietly falls off. Ask for thirty-five: None. {s4} The bug needs a key whose predecessor has a left child, and neither test built one.

*Animation, slide S0-1 · Two tests pass*
- The space of inputs is a dark field to the right of the code, scattered with faint tree silhouettes (*illustration*). On {s1} (7.9 s) two narrow test beams switch on from the test panel and light two small trees in the field; each gets a green tick, and the terminal prints `tests pass` on "pass" (9.6 s).
- On {s2} (13.4 s), outside both beams, a third tree assembles in the dark, one node per spoken key: "fifty" (15.2 s), "thirty" (15.9 s), "seventy" (16.6 s), "forty" (17.4 s), "thirty-five" (18.0 s), each node a soft pop.
- On {s3} (19.1 s) node 50 lifts away. On "climbs" (22.7 s) 40 rises along a curved path into the root, and on "falls" (25.1 s) 35, still hanging from where 40 was, drops off the bottom of the frame under gravity (a `spring` fall). On "None" (28.1 s) the terminal prints `get(35) after delete(50): None`.
- On {s4} (29.0 s) the two beams swing towards the third tree and stop short of it: they were never pointed there. Caption: *needs a key whose predecessor has a left child*.

**S0.2: Verus checks every key**
- The same code in Verus, with contracts. `delete_rightmost` pops the largest key out of a subtree and promises the map afterwards is the map before, minus that key. With the one-line bug, Verus rejects it:
  ```
  error: postcondition not satisfied
      |
      |             Node::<V>::optional_as_map(*final(node)) =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0),
      |             ------------------------------------------------------------------------------------------- failed this postcondition
  ...
      |             return (boxed_node.key, boxed_node.value);
      |             ----------------------------------------- at this exit

  verification results:: 19 verified, 1 errors
  ```
- The split screen appears for the first time: the tree after the delete (40, 30, 70) on the left, the promised map `{30, 35, 40, 70}` on the right. The map still holds 35; the tree doesn't.
- Verus never tried that input. It checked a promise about every key, and 35 is a key. Title: **A Tree That Is a Map**.

*Voiceover (recorded, F02, 40.9 s; cues s1 11.5 · s2 16.5 · s3 22.0 · s4 28.6):*
> Now the same code in Verus, with contracts. This helper pops the largest key out of a subtree, and promises the map afterwards is the map before, minus that key. {s1} Verus rejects it. Postcondition not satisfied, at the return. {s2} The promised map on the right still holds thirty-five. The tree on the left doesn't. {s3} Verus never tried that input. It checked a promise about every key, and thirty-five is a key. {s4} This video builds one verified search tree that behaves as a map, then rebuilds it three times: with its rules locked inside the type, with keys of any type, and holding mutable references.

*Animation, slide S0-2 · Verus checks every key*
- `delete_rightmost` types in with its mode gutter; on "minus" (9.9 s) the `=~= … .remove(popped.0)` line underlines in lilac. On {s1} (11.5 s) the cut-down error prints, its `failed this postcondition` label pointing at that line and `at this exit` at the `return` (on "return" (15.4 s)).
- On {s2} (16.5 s) the screen splits for the first time (recurring element 1): the tree slides to the left, the lilac map table unrolls on the right, and the `@` wire draws between them. On "thirty-five" (18.7 s) row `35 ⇒ …` pulses; on "doesn't" (21.0 s) the tree's matching slot shows only an empty dashed outline where 35 hung.
- On {s3} (22.0 s) a key axis runs along the bottom of the frame with two tiny tick marks on it, the two tested trees from S0-1. On "every" (25.3 s) a single lilac bar fills the whole axis at once, every key in one sweep; on "thirty-five" (26.5 s) the bar snags red at 35.
- On {s4} (28.6 s) the title band rises over the split screen: **A Tree That Is a Map**. Three small marks appear under it as the three rebuilds are named: a seal on "locked" (35.8 s), a blank key tile on "any" (37.9 s), an arrow with an envelope on "mutable" (39.4 s).

---

## S1. What to carry in (~0.8 min) *[refresher; no source pages]*

**S1.1: What to carry in**
- **Contracts.** `requires` is what callers must promise; `ensures` is what the function promises back. A caller sees the card, never the body. (The card is `TreeMap::insert`'s, from the first draft.)
- **Three modes.** Spec says what's true (lilac), proof says why (teal), exec does the work (blue). Spec and proof are ghost code: checked, then erased.
- **Maps and views.** A `Map` is a mathematical table, here `{17 ⇒ true, 18 ⇒ false}`, with `.dom()`, `m[k]`, `.insert(k, v)` and `.remove(k)`; specs describe data through its view, written with `@` (a `Vec` `v` and its view `v@`).
- **`&mut` has two moments:** `old(x)` going in, `final(x)` at the end. A function that hands one out can't know what will be written through it, so it promises where that final value lands.

*Voiceover (recorded, F03, 50.8 s; cues s1 3.1 · s2 13.6 · s3 25.0 · s4 36.8):*
> Four ideas carry the rest of this video. {s1} Contracts. Requires is what callers must promise; ensures is what the function promises back. A caller sees the card, never the body. {s2} Three modes of code. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost code: checked, then erased. {s3} Maps and views. A Map is a mathematical table, with a domain, lookup, insert and remove, and specs describe data through its view, written with an at sign. {s4} And a mutable reference has two moments: old, the value going in, and final, the value at the end. A function that hands one out can't know what will be written through it, so it promises where that final value lands.

*Animation, slide S1-1 · What to carry in*
- Four tiles in a 2 × 2 grid, each a small working model that runs once while it is being described, then goes still. On {s1} (3.1 s) the contract card (recurring element 2) settles over a function body; on "never" (12.2 s) the body behind it dims to a silhouette, the card stays lit.
- On {s2} (13.6 s) three code lines, lilac, teal and blue, light as "Spec" (15.4 s), "proof" (17.4 s) and "exec" (19.1 s) are named. On "erased" (23.8 s) the lilac and teal lines fade out of the gutter and only the blue line is left.
- On {s3} (25.0 s) a lilac table of two rows; its four operation chips light in turn on "domain" (29.4 s), "lookup" (30.0 s), "insert" (30.9 s) and "remove" (31.3 s). On "at" (35.6 s) an `@` draws from a small `Vec` to its view `v@`.
- On {s4} (36.8 s) a timeline: `old(x)` drops in at the left end on "old" (39.5 s), and on "final" (41.7 s) an envelope seals at the right end (recurring element 3). On "lands" (50.0 s) a dotted line runs from the envelope to an empty slot: *the promise is where it goes*.

---

## S2. A tree, and the map it stands for (~1.8 min) *[pp. 267–271]*

**S2.1: The shape**
- Every node holds one key, one value and two optional children; there are no separate leaves. A tree is an optional root, so an empty tree has no root at all.
  ```rust
  struct Node<V> {
      key: u64,
      value: V,
      left: Option<Box<Node<V>>>,
      right: Option<Box<Node<V>>>,
  }

  pub struct TreeMap<V> {
      root: Option<Box<Node<V>>>,
  }
  ```
- Only `TreeMap` is `pub`. The `root` field and the whole `Node` type are implementation details.
- To verify it, Verus needs two things the code doesn't say: what the tree means, and what makes it a search tree.

*Voiceover (recorded, F04, 28.6 s; cues s1 8.3 · s2 13.5 · s3 19.5):*
> Here's the data. Every node holds one key, one value, and two optional children. There are no separate leaves. {s1} A tree is just an optional root, so an empty tree has no root at all. {s2} Only TreeMap is public. The root field and the whole Node type are implementation details. {s3} No special cases. To verify it, Verus needs two things the code doesn't say: what the tree means, and what makes it a search tree.

*Animation, slide S2-1 · The shape*
- The node glyph is built from its fields as they are named: a key slot on "key" (2.8 s), a value slot on "value" (3.7 s), and on "children" (5.4 s) two hooks hanging below it, each with a small `Option` tag.
- On {s1} (8.3 s) a `TreeMap` box drops in with one hook of its own, `root`. Five nodes hook onto each other through their `Box` hooks to make the working tree. On "empty" (11.1 s) the tree lifts off for a moment and the root hook hangs empty, tagged `None`, then the tree hooks back on.
- On {s2} (13.5 s) a dashed module boundary draws around everything; on "public" (14.6 s) only the `TreeMap` name sticks out through it, gold, and the `Node` struct in the code dims to grey on "Node" (16.9 s).
- On {s3} (19.5 s) two empty frames open above the tree, labelled with the two questions: *what it means?* on "means" (26.2 s) and *a search tree?* on "search" (27.8 s). The next two slides fill them.

**S2.2: The view: a tree is a map**
- The tree's view is a `Map<u64, V>`, defined recursively: a node's map is its left child's map, with its right child's map laid over it (`union_prefer_right`), plus its own row.
  ```rust
  spec fn as_map(self) -> Map<u64, V>
      decreases self,
  {
      Node::<V>::optional_as_map(self.left)
        .union_prefer_right(Node::<V>::optional_as_map(self.right))
        .insert(self.key, self.value)
  }
  ```
- At the root the whole tree is one map: `{30, 35, 40, 50, 70}`, each with its value. A `View` implementation lets anyone write it `tree_map@`.
- `pub closed spec fn as_map`: clients may name it, never unfold it. Every later promise is a sentence about the table on the right.

*Voiceover (recorded, F05, 41.3 s; cues s1 8.4 · s2 12.6 · s3 19.1 · s4 30.6):*
> First, what the tree means. Its view is a Map from u64 keys to values, defined recursively. {s1} A leaf's map has one row: its own key and value. {s2} A parent takes its left child's map, lays its right child's map over it, and adds its own row. {s3} At the root, the whole tree becomes one map: thirty, thirty-five, forty, fifty and seventy. A View implementation lets anyone write it with an at sign. {s4} The function is public but closed: clients may name it, never unfold it. From here on, every promise this tree makes is a sentence about the table on the right.

*Animation, slide S2-2 · The view: a tree is a map*
- The map is grown from the leaves up, like streams joining a river. On {s1} (8.4 s) each leaf (35, 70) wells up a one-row lilac table beside it.
- On {s2} (12.6 s) the tables flow upward along the `Box` arrows. At 40 the left stream arrives on "left" (13.8 s), the right stream runs in over it on "over" (16.5 s) (drawn on top, so it would win any clash), and 40's own row joins on "adds" (17.4 s). At 30 the same happens, faster.
- On {s3} (19.1 s) the streams meet at the root and run out across the `@` wire into the map panel on the right, one row per spoken key: "thirty" (22.4 s), "thirty-five" (23.0 s), "forty" (24.0 s), "fifty" (24.6 s), "seventy" (25.4 s). On "at" (29.5 s) the wire's `@` label lights.
- On {s4} (30.6 s) the `as_map` card shows its name in gold and its body under a solid redaction bar: on "unfold" (35.0 s) a small client cursor tries to open the body and it stays shut. On "table" (40.2 s) the map panel gets a thin lilac frame that stays for the rest of the video.

**S2.3: The rule: a search tree**
- Well-formedness: every key in a node's left subtree is less than its key, every key in its right subtree is greater, and both subtrees are well-formed too.
  ```rust
  spec fn well_formed(self) -> bool
      decreases self,
  {
      &&& (forall |elem| Node::<V>::optional_as_map(self.left).dom().contains(elem) ==> elem < self.key)
      &&& (forall |elem| Node::<V>::optional_as_map(self.right).dom().contains(elem) ==> elem > self.key)
      &&& (match self.left { Some(left_node) => left_node.well_formed(), None => true })
      &&& (match self.right { Some(right_node) => right_node.well_formed(), None => true })
  }
  ```
- At the root, everything on the left is under 50 and everything on the right is over 50, and the same holds at every node below. A tree with 5 at the root and 7 on its left breaks the first row.
- The view says what the tree means; well-formedness says it's a search tree. An empty tree is always well-formed.

*Voiceover (recorded, F06, 37.1 s; cues s1 14.2 · s2 22.6 · s3 29.2):*
> Second, what makes it a search tree. Well-formedness says every key in a node's left subtree is less than the node's key, every key in its right subtree is greater, and both subtrees are well-formed too. {s1} At the root, everything on the left is under fifty, everything on the right is over fifty, and the same holds at every node below. {s2} Here's a tree that breaks it: five at the root, with seven on its left. The first row fails. {s3} So the view says what the tree means, and well-formedness says it's a search tree. An empty tree is always well-formed.

*Animation, slide S2-3 · The rule: a search tree*
- A key axis is drawn under the tree, and every node drops a plumb line straight down to its key on the axis. The rows of `well_formed` light as they are read: the first `forall` on "less" (7.0 s), the second on "greater" (10.6 s), the two `match` rows on "both" (11.6 s).
- On {s1} (14.2 s) the root's plumb line becomes a wall across the axis: the left subtree's plumb lines land left of it (tinted *< 50*) on "under" (16.4 s), the right subtree's right of it (*> 50*) on "over" (18.8 s). On "every" (21.0 s) each lower node's line does the same in turn, and no two lines cross.
- On {s2} (22.6 s) the broken tree replaces it: "five" (24.5 s) at the root, "seven" (25.8 s) on its left. 7's plumb line falls to the right of 5's, and on "fails" (28.0 s) the two lines cross with a red point where they meet, and the first `forall` row lights red.
- On {s3} (29.2 s) the two empty frames from S2-1 fill: *what it means: the view* on "means" (30.7 s), *a search tree: well-formedness* on "search" (33.4 s). On "empty" (34.6 s) an empty tree drops no lines at all: nothing to cross.

---

## S3. Every operation, stated over the map (~2.7 min) *[pp. 271–276]*

**S3.1: Contracts on the map side**
- `new` returns a well-formed tree whose view is the empty map. `insert` and `delete` require a well-formed tree and keep it well-formed (the grey pair), then one line of map algebra each:
  ```rust
  pub fn insert(&mut self, key: u64, value: V)
      requires
          old(self).well_formed(),
      ensures
          final(self).well_formed(),
          final(self)@ == old(self)@.insert(key, value),
  ```
  and `delete`: `final(self)@ == old(self)@.remove(key)`.
- `insert(40, …)`: a node appears under 30 and the table gains a row, exactly what `.insert` says. `delete(70)`: the node goes, the row goes, and `.remove` says so.
- Each contract is one operation on a map. Nothing on the card mentions a node.

*Voiceover (recorded, F07, 37.0 s; cues s1 17.3 · s2 26.4 · s3 31.8):*
> Every operation's contract is written on the map side. New returns a well-formed tree whose view is the empty map. Insert and delete require a well-formed tree and keep it well-formed: that's the grey pair. Then one line of map algebra each. {s1} Insert forty, and on the left a node appears under thirty. On the right, the table gains a row: exactly what dot insert says. {s2} Delete seventy, and the node goes, the row goes, and dot remove says so. {s3} Each contract is one operation on a map. Nothing on the card mentions a node.

*Animation, slide S3-1 · Contracts on the map side*
- Three contract cards (recurring element 2) for `new`, `insert` and `delete`. On "grey" (13.2 s) the `well_formed` lines on all three dim to grey and step back; on "algebra" (15.8 s) the lilac map lines brighten.
- On {s1} (17.3 s) the split screen (tree 50, 30, 70 with the map under it): node 40 appears under 30 on "appears" (19.8 s) and the row `40 ⇒ v` slides into the table on "gains" (22.8 s). On "insert" (25.0 s) the lilac line `old(self)@.insert(key, value)` lifts off the `insert` card and lays itself as a caption bar directly under the new row: the line describes exactly that change.
- On {s2} (26.4 s) node 70 fades to a dashed ghost on "goes" (28.2 s) and its row strikes out on "row" (28.9 s); on "remove" (30.2 s) `.remove(key)` lays itself under the struck row the same way.
- On {s3} (31.8 s) a find bar opens over the cards and types `node` on "Nothing" (34.8 s): *0 matches* on "node" (36.3 s).

**S3.2: The proof is a hint**
- `Node::insert` proves its map contract with three one-line hints, one per branch, each saying which subtree the key can *not* be in, for example after inserting on the left:
  ```rust
  } else if key < self.key {
      Self::insert_into_optional(&mut self.left, key, value);

      assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));
  } else {
  ```
- Delete them, and Verus can't prove the postcondition:
  ```
  error: postcondition not satisfied
      |             final(self).as_map() =~= old(self).as_map().insert(key, value),
      |             --------------------------------------------------------------- failed this postcondition
  verification results:: 19 verified, 1 errors
  ```
- Why: a node's map is left and right combined, the right winning a clash, then its own row. If the key were also on the right, the right side's old value would win, and the insert would seem not to happen. Well-formedness says every key on the right is bigger than this node's key, and this key is smaller, so it isn't there. With the hints back, it verifies: the solver could work it out; it just didn't know to look.

*Voiceover (recorded, F08, 41.5 s; cues s1 8.6 · s2 12.3 · s3 35.8):*
> How does insert prove that? With three one-line hints, one per branch, each saying which subtree the key can not be in. {s1} Delete them, and Verus can't prove insert's postcondition. {s2} Here's why. A node's map is its left and right maps combined, the right winning on a clash, then its own row. Insert on the left, and if the key were also on the right, the right side's old value would win, and the insert would seem not to happen. But well-formedness says every key on the right is bigger than this node's key, and this key is smaller. So it isn't there. {s3} With the hints back, it verifies. The solver could work it out; it just didn't know to look.

*Animation, slide S3-2 · The proof is a hint*
- The three teal asserts light one per branch on "one" (4.2 s). On {s1} (8.6 s) they lift out of the code and the cut-down error prints on "postcondition" (11.2 s).
- On {s2} (12.3 s) the node's map is drawn as two transparent sheets: the left subtree's table, and the right subtree's laid on top of it on "clash" (17.8 s), then the node's own row. On "Insert" (20.2 s) the new row `key ⇒ new` is written on the bottom sheet.
- On "also" (22.3 s) a hypothetical row `key ⇒ old` (dashed, *suppose*) appears on the top sheet, exactly over it, and on "win" (25.5 s) it covers the new value: from above, the insert is invisible.
- On "bigger" (31.0 s) the top sheet's key column takes a range label, *> this node's key*; the dashed row's key is smaller, so it slides off the sheet on "isn't" (34.7 s) and the new row shows through. On {s3} (35.8 s) the three asserts drop back into their branches and the results line turns green; on "look" (41.0 s) a small gold arrow appears beside the left-branch assert, pointing at the right subtree.

**S3.3: Delete, three ways**
- Delete is harder: removing a node from the middle can reshape the tree. No left child: the right child takes its place. No right child: the left child moves up. Two children: a helper pops the largest key out of the left subtree, and that key and value move into the deleted node's place. In the working tree, 40 climbs.
- The helper's contract, all about maps:
  ```rust
  ensures
      final(node).is_some() ==> final(node).unwrap().well_formed(),
      Node::<V>::optional_as_map(*final(node)) =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0),
      Node::<V>::optional_as_map(*old(node)).dom().contains(popped.0),
      Node::<V>::optional_as_map(*old(node))[popped.0] == popped.1,
      forall |elem| Node::<V>::optional_as_map(*old(node)).dom().contains(elem) ==> popped.0 >= elem,
  ```
  shown as three captions: *one row removed · it was there, with this value · it was the largest*.
- Put back the one-line bug from the opening, and the first promise fails (`postcondition not satisfied`, `19 verified, 1 errors`). Lose a subtree, and some key vanishes from the map; the contract says no key may.

*Voiceover (recorded, F09, 44.2 s; cues s1 5.4 · s2 9.0 · s3 12.2 · s4 22.9 · s5 33.4):*
> Delete is harder, because removing a node from the middle can reshape the tree. {s1} With no left child, the right child takes its place. {s2} With no right child, the left child moves up. {s3} With two children, a helper pops the largest key out of the left subtree, and that key and value move into the deleted node's place. Here, forty climbs. {s4} The helper's contract says three things, all about maps. One row is removed. The removed key was there, with this value. And it was the largest. {s5} Put back the one-line bug from the opening, and the first promise fails. Lose a subtree, and some key vanishes from the map. The contract says no key may.

*Animation, slide S3-3 · Delete, three ways*
- Three small panels, one per case, each with the node to delete outlined. On {s1} (5.4 s) in the first panel the right child slides up into the hole; on {s2} (9.0 s) in the second the left child does.
- On {s3} (12.2 s) in the third panel the helper's walk is traced as a dotted path: one step down to the left on "left" (15.7 s), then right and right again until there is no right child. On "climbs" (21.6 s) 40 rises along the path into the deleted node's place, and 35 re-hooks where 40 was.
- On {s4} (22.9 s) three tick-boxes appear on the map panel as each promise is read: "One" (26.9 s) *one row removed*, "removed" (28.8 s) *it was there, with this value*, "largest" (32.4 s) *it was the largest*.
- On {s5} (33.4 s) the one-line bug swaps in (`*node = None;`); on "fails" (36.7 s) the first box turns red with the error line. On "vanishes" (39.8 s) row 35 in the map turns to a dashed outline, the row the contract says may not go.

**S3.4: get, and returns**
- `get` uses a new kind of clause, `returns`: `returns e` is short for `ensures result == e` when the result has no name.
  ```rust
  pub fn get(&self, key: u64) -> Option<&V>
      requires
          self.well_formed(),
      returns
          (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),
  ```
- `get(40)`: there's a row, so `Some(&…)`. `get(45)`: no row, so `None`.
- Inside, `Node::get` carries the same kind of one-line hint as `insert`. Delete the hint on the left branch, and the `returns` clause fails (`postcondition not satisfied`, `19 verified, 1 errors`): the key can only be on one side.

*Voiceover (recorded, F10, 36.5 s; cues s1 3.7 · s2 15.8 · s3 19.4 · s4 23.0 · s5 28.3):*
> Get uses a new kind of clause: returns. {s1} Returns e is short for ensures the result equals e, when the result has no name. Here: a reference to the key's value if it's in the map, otherwise None. {s2} Get forty: there's a row, so you get Some. {s3} Get forty-five: no row, so None. {s4} Inside, the node-level get carries the same kind of one-line hint as insert. {s5} Delete the hint on the left branch, and the returns clause fails. Same hint, same reason: the key can only be on one side.

*Animation, slide S3-4 · get, and returns*
- On {s1} (3.7 s) the text `ensures result == e` is written out beside the card; on "name" (9.4 s) its letters slide together and contract into the single word `returns e`, and that word settles onto the card.
- On {s2} (15.8 s) a lookup pointer runs down the map's key column and stops at row 40 on "row" (17.4 s); a chip `Some(&…)` pops out of the row on "Some" (18.5 s).
- On {s3} (19.4 s) the pointer runs again for 45, slips into the gap between 40 and 50 on "no" (20.9 s), finds nothing, and returns `None` on "None" (22.0 s).
- On {s4} (23.0 s) `Node::get`'s left branch appears with its teal hint; on {s5} (28.3 s) the hint line slides out on "Delete" (28.3 s) and the `returns` line on the card goes red on "fails" (31.2 s).

---

## S4. Handing out a &mut: get_mut (~1.0 min) *[pp. 276–279]*

**S4.1: Where the final value lands**
- `get_mut` hands out a mutable reference into the tree. Its contract follows the pattern for any returned mutable borrow:
  ```rust
  pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)
      requires
          self.well_formed(),
      ensures
          (match ret {
              Some(r) =>
                  old(self)@.dom().contains(key)
                    && *r == old(self)@[key]
                    && final(self).well_formed()
                    && final(self).as_map() == old(self)@.insert(key, *final(r)),
              None =>
                  !old(self)@.dom().contains(key)
                    && *final(self) == *old(self)
          })
  ```
- Going in, `*r` is the old map's value at `key`. What the caller writes is sealed inside `final(r)`, known only when the borrow ends. So the promise runs the other way: the tree's final map is the old map with `key` set to whatever `*final(r)` turns out to be, and nothing else changes.
- If the key isn't there: `None`, and the tree is unchanged.

*Voiceover (recorded, F11, 35.4 s; cues s1 7.6 · s2 13.5 · s3 21.6 · s4 31.2):*
> Get mut hands out a mutable reference into the tree, and its contract follows the pattern for any returned mutable borrow. {s1} The reference starts at the old map's value: star r equals the old view at key. {s2} But the tree can't know what the caller will write through r. That's sealed inside final of r, known only when the borrow ends. {s3} So the promise runs the other way: the tree's final map is the old map with key set to whatever final of r turns out to be, and nothing else changes. {s4} And if the key isn't there, you get None, and the tree is unchanged.

*Animation, slide S4-1 · Where the final value lands*
- The split screen with a small tree (18, 12, 25) and its `old(self)@` table. On {s1} (7.6 s) an arrow `r` draws from row 18 of the old table into node 18's value slot on "star" (10.3 s): the value flows *from* the map *to* `r`.
- On {s2} (13.5 s) the envelope (recurring element 3) folds shut around the tip of `r` on "sealed" (17.4 s), labelled `final(r)`, with a faint *?* inside.
- On {s3} (21.6 s) a second table, `final(self)@`, slides in under the first: a copy with row 18 replaced by an empty socket. On "other" (22.8 s) the arrow's direction is redrawn the other way: a wire runs from the envelope back into the socket and plugs in, `old(self)@.insert(key, *final(r))`. On "nothing" (29.7 s) small pins press into every other row of the new table.
- On {s4} (31.2 s) a key that isn't in the table: no arrow is drawn, and on "unchanged" (34.6 s) an `==` joins the before and after trees.

**S4.2: Cut the wire**
- The end of the client: write `true` through `get_mut(18)` and assert the new map. Verified.
  ```rust
  *tree_map.get_mut(18).unwrap() = true;
  assert(tree_map@ == map![18u64 => true]);
  ```
- Delete the conjunct that links `final(r)` to the tree's final map. `get_mut` itself still verifies; it just promises less. The client's assert fails: `assertion failed` under `tree_map@ == map![18u64 => true]`, `19 verified, 1 errors`.
- Without that line, the client knows what it was handed, and nothing about what the tree turns into.

*Voiceover (recorded, F12, 26.0 s; cues s1 8.3 · s2 9.5 · s3 18.1 · s4 20.4):*
> Here's that promise at work. A client gets a mutable reference to eighteen's value, writes true through it, and asserts the new map. {s1} Verified. {s2} Now delete the line that links final of r to the tree's final map. Get mut itself still verifies; it just promises less. {s3} But the client's assert fails. {s4} Without that line, the client knows what it was handed, and nothing about what the tree turns into.

*Animation, slide S4-2 · Cut the wire*
- The envelope's wire from S4-1 is drawn as a lead running from `get_mut`'s card to a small lamp beside the client's assert. On "writes" (5.4 s) `true` goes into the envelope; on {s1} (8.3 s) current runs along the lead and the lamp lights green.
- On {s2} (9.5 s) the conjunct `final(self).as_map() == old(self)@.insert(key, *final(r))` is struck on the card, and on "links" (10.7 s) the lead's plug pulls out of its socket.
- On "itself" (14.5 s) a second lamp on `get_mut`'s own card stays lit: it still verifies.
- On {s3} (18.1 s) the client's lamp goes dark, then red with the error. On "handed" (22.9 s) the client's side keeps only the first table, `old(self)@`; the second fades to an outline.

---

## S5. The predicate the client carries (~1.7 min) *[pp. 279–282]*

**S5.1: A Map, as far as the client knows**
- From the outside, a `TreeMap` is a `Map`. The client never looks at the tree:
  ```rust
  fn test() {
      let mut tree_map = TreeMap::<bool>::new();
      tree_map.insert(17, false);
      tree_map.insert(18, false);
      tree_map.insert(17, true);
      assert(tree_map@ == map![17u64 => true, 18u64 => false]);
      tree_map.delete(17);
      assert(tree_map@ == map![18u64 => false]);
      let elem17 = tree_map.get(17);
      let elem18 = tree_map.get(18);
      assert(elem17.is_none());
      assert(elem18 == Some(&false));
      *tree_map.get_mut(18).unwrap() = true;
      assert(tree_map@ == map![18u64 => true]);
  }
  ```
- After three inserts the map is `{17 ⇒ true, 18 ⇒ false}`; after `delete(17)`, `{18 ⇒ false}`; `get(17)` is `None`, `get(18)` is `Some(&false)`; after the write, `{18 ⇒ true}`.
- Not one line mentions a node. The client proved six facts about a search tree by reasoning about a table.

*Voiceover (recorded, F13, 33.4 s; cues s1 6.4 · s2 13.9 · s3 17.1 · s4 22.1 · s5 26.2):*
> From the outside, a TreeMap is a Map. Here's a client. It never looks at the tree. {s1} Three inserts: the map holds seventeen as true and eighteen as false, and the assert checks exactly that. {s2} Delete seventeen, and only eighteen is left. {s3} Get seventeen finds nothing. Get eighteen returns a reference to false. {s4} And writing true through get mut flips eighteen to true. {s5} Not one line of this mentions a node. The client proved six facts about a search tree by reasoning about a table.

*Animation, slide S5-1 · A Map, as far as the client knows*
- The client's code sits on the left, facing a wall on the right. The tree is off to the far left, behind the client, lit from behind.
- On "never" (4.7 s) `long-shadows`, the video's only one, throws the tree's silhouette in long streaks across the floor and onto the wall, where the streaks settle into a lilac table (about 3 s). The client only ever sees the wall: *the shadow is the map*.
- From {s1} (6.4 s) the shadow-table changes with each line, row by row: two rows on "seventeen" (8.6 s) and "eighteen" (10.1 s), 17 flips to `true` on "exactly" (12.7 s) as the assert line ticks; on {s2} (13.9 s) row 17 slides off the wall; on {s3} (17.1 s) a query for 17 lands on bare wall (*None*) and one for 18 lands on its row (*Some(&false)*); on {s4} (22.1 s) 18's cell flips to `true` on "flips" (24.2 s).
- On {s5} (26.2 s) a counter beside the code counts the asserts, one to six, on "six" (29.8 s).

**S5.2: Your turn: a tree passed along** *(pause 1)*
- `test2` builds a fresh tree and passes it to `test_callee`, which inserts two keys. `insert` requires a well-formed tree.
  ```rust
  fn test2() {
      let mut tree_map = TreeMap::<bool>::new();
      test_callee(tree_map);
  }

  fn test_callee(tree_map: TreeMap<bool>) {
      let mut tree_map = tree_map;
      tree_map.insert(25, true);
      tree_map.insert(100, true);
  }
  ```
- On screen: *Every TreeMap anyone can build is well-formed. Does test_callee verify?* *[countdown ring, 4 s]*
- Reveal, exactly:
  ```
  error: precondition not satisfied
      |
  138 |             old(self).well_formed(),
      |             ----------------------- failed precondition
  ...
  382 |     tree_map.insert(25, true);
      |     ^^^^^^^^^^^^^^^^^^^^^^^^^

  verification results:: 19 verified, 1 errors
  ```
  The precondition that failed is well-formedness.

*Voiceover (recorded, F14, 32.0 s; cues s1 11.1 · s2 23.9; pause 19.9–23.9 s):*
> Now a puzzle. Test two builds a fresh tree and passes it to test callee, which inserts two keys. Insert requires a well-formed tree. {s1} Every TreeMap anyone can build is well-formed: the constructor and every operation guarantee it. So, does test callee verify? <gap 4> {s2} No. Precondition not satisfied, at the first insert. The precondition that failed is well-formedness.

*Animation, slide S5-2 · Your turn: a tree passed along*
- The tree travels as a small parcel tagged *well-formed* (it was just built by `new`). On "passes" (4.2 s) it slides from `test2` towards `test_callee` and stops at the call, still on `test2`'s side. On "requires" (8.6 s) the `insert` card's grey `requires old(self).well_formed()` lights.
- On {s1} (11.1 s) the question appears under the card and the countdown ring (recurring element 5) starts at the top right. During the 4 s of silence only the ring moves.
- On {s2} (23.9 s) the parcel crosses into `test_callee`, and its *well-formed* tag stays behind at the function boundary and falls away. On "first" (27.3 s) `tree_map.insert(25, true)` lights red with its caret line; on "well-formedness" (30.6 s) the `failed precondition` label lights on the card's line.

**S5.3: Why, and the cost of the fix**
- `test_callee` is verified once, on its own, for every caller it could ever have. Its argument arrives as some `TreeMap<bool>`, and its contract says nothing about it. So the solver can't assume the tree is well-formed, even though no caller could ever pass one that isn't.
- Add `requires tree_map.well_formed(),` and it verifies.
- In a larger client, every function that touches a tree must say the same thing, about a predicate the client can't even read, because it's closed. It's always true. Can Verus be told that once, in one place?

*Voiceover (recorded, F15, 35.8 s; cues s1 12.0 · s2 18.2 · s3 22.2 · s4 31.1):*
> Why? Test callee is verified once, on its own, for every caller it could ever have. Its argument arrives as some TreeMap of bool, and its contract says nothing about it. {s1} So the solver can't assume the tree is well-formed, even though no caller could ever pass one that isn't. {s2} Add requires tree map dot well-formed, and it verifies. {s3} But in a larger client, every function that touches a tree must say the same thing, about a predicate the client can't even read, because it's closed. {s4} It's always true. Can Verus be told that once, in one place?

*Animation, slide S5-3 · Why, and the cost of the fix*
- `test_callee` sits in the centre with a blank contract card. Around it, on "every" (4.1 s), a flat grid of caller cards (*every possible caller, illustration*) wraps into a globe: `sphere`, the video's only one, curves the grid around the function and turns it slowly for about 3 s. Some callers on the globe hold trees with *?* tags: *some `TreeMap<bool>`* on "some" (7.8 s).
- On {s1} (12.0 s) the globe settles flat behind; the blank card gets a dashed line *nothing about the tree* on "assume" (13.0 s).
- On {s2} (18.2 s) `requires tree_map.well_formed(),` types onto the card and the results line turns green on "verifies" (21.0 s).
- On {s3} (22.2 s) the camera pulls back to a call graph of a larger client (*for example*). On "every" (23.8 s) the grey line copies itself from card to card along the call edges until every card carries it; on "closed" (30.3 s) each copy shows a small closed bracket: *can't read it*.
- On {s4} (31.1 s) a gold band across the bottom: *always true. Once, in one place?* on "once" (34.2 s).

---

## S6. Well-formedness moves into the type (~1.7 min) *[pp. 281–285]*

**S6.1: A rule stamped on the type**
- Mark the tree's well-formedness as a type invariant, and drop the `pub`, so clients can't even name it:
  ```rust
  impl<V> TreeMap<V> {
      #[verifier::type_invariant]
      spec fn well_formed(self) -> bool {
          match self.root {
              Some(node) => node.well_formed(),
              None => true,
          }
      }
  }
  ```
- It works both ways: Verus checks it whenever a `TreeMap` is built or changed, and in exchange you may assume it anywhere, with no `requires` at all.
- A function that builds a tree with 5 at the root and 7 on its left is rejected: `constructed value may fail to meet its declared type invariant`, with `type invariant declared here` under `spec fn well_formed(self) -> bool` (`19 verified, 1 errors`). You can't hand out a tree that breaks the rule, so nobody who receives one has to check.

*Voiceover (recorded, F16, 37.4 s; cues s1 8.0 · s2 11.0 · s3 21.0 · s4 27.0):*
> Here's the fix. Mark the tree's well-formedness as a type invariant, and drop the pub, so clients can't even name it. {s1} Now it's a rule stamped on the type itself. {s2} It works both ways. Verus checks it whenever a TreeMap is built or changed, and in exchange, you may assume it anywhere, with no requires at all. {s3} Try to break it. This function builds a tree with five at the root and seven on its left. {s4} Rejected: the constructed value may fail to meet its declared type invariant. You can't hand out a tree that breaks the rule, so nobody who receives one has to check.

*Animation, slide S6-1 · A rule stamped on the type*
- On "type" (3.6 s) `#[verifier::type_invariant]` types in gold above `well_formed`; on "pub" (5.4 s) the `pub` is struck and falls out of the line.
- On {s1} (8.0 s) the type seal (recurring element 4) presses down onto the `TreeMap` type name on "stamped" (8.9 s), a short squash and settle.
- On {s2} (11.0 s) two paths leave the seal. One leads to a checkpoint barrier at every door where a `TreeMap` is made or changed (on "checks" (13.2 s)); the other fans out as faint rays to every place a tree is used, each with a small *assume* tag, on "anywhere" (18.4 s).
- On {s3} (21.0 s) `bad()` builds 5 with 7 on its left; the little tree rolls up to the checkpoint on "builds" (23.2 s). On "Rejected" (27.0 s) the barrier drops in front of it and the error prints, its `type invariant declared here` label drawing a line back to the seal.

**S6.2: Asking for it: use_type_invariant**
- With the invariant on the type, the constructor's only promise is the empty map: `ensures s@ == Map::<u64, V>::empty()`. Verus still checks the invariant on the way out.
- `get` loses its `requires`. When it needs the fact, it asks for it:
  ```rust
  pub fn get(&self, key: u64) -> Option<&V>
      returns
          (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),
  {
      proof { use_type_invariant(&*self); }
      Node::<V>::get_from_optional(&self.root, key)
  }
  ```
  *`use_type_invariant(&x)`: assume `x`'s type invariant, here.*
- Delete that line, and the call below fails its precondition: `precondition not satisfied`, `failed precondition` under `node.is_some() ==> node.unwrap().well_formed()`, `18 verified, 1 errors`. The invariant is always true, but the solver isn't told it at every step. You ask for it where you need it.

*Voiceover (recorded, F17, 34.1 s; cues s1 8.2 · s2 11.4 · s3 23.0):*
> With the invariant on the type, the constructor no longer promises well-formedness. Its only promise is the empty map. {s1} Verus still checks the invariant on the way out. {s2} Get loses its requires. When it needs the fact, it asks for it: use type invariant, a built-in that says, assume this value's type invariant, here. {s3} Delete that line, and the call below fails its precondition. The invariant is always true, but the solver isn't told it at every step. You ask for it where you need it.

*Animation, slide S6-2 · Asking for it: use_type_invariant*
- `new`'s card loses its `well_formed` line on "longer" (2.8 s), leaving the single map line. On {s1} (8.2 s) the checkpoint barrier from S6-1 (callback) rises once at `new`'s exit and lets the empty tree through.
- On {s2} (11.4 s) `get`'s `requires` line slides off its card on "loses" (12.0 s). On "asks" (15.5 s) the teal line `proof { use_type_invariant(&*self); }` lights, and a small fact card `self.well_formed()` is lowered from the seal on the type name, down a thin cord, into `get`'s body, landing just above the call on "here" (22.2 s).
- On {s3} (23.0 s) the teal line is deleted. The cord stays up: no card comes down. On "fails" (25.1 s) the call `get_from_optional(&self.root, key)` reaches up for the fact, finds nothing, and the error prints.
- On "ask" (32.3 s) the cord drops again, once, with the card: *you ask for it where you need it*.

**S6.3: The interface, cleaned**
- The whole interface, first draft: every grey line is about well-formedness, and every one of them can go.
- What's left is five functions with no `requires` clauses at all, each with one line about the map (and `get_mut`'s envelope line). Any function can be called at any time.
- The larger client loses its grey lines too; `test2` passes a tree to a callee with no `requires`, and verifies.
- From another module, `assert(tree_map.well_formed())` is rejected: `` error[E0624]: method `well_formed` is private `` (no results line). The tree carries its own rule.

*Voiceover (recorded, F18, 33.2 s; cues s1 7.0 · s2 8.3 · s3 17.3 · s4 25.1):*
> Now look at the whole interface. Every grey line is about well-formedness, and every one of them can go. {s1} Strike them all. {s2} What's left is five functions with no requires clauses at all, each with one line about the map. Any function can be called at any time. {s3} The larger client loses its grey lines too, and test two now passes a tree to a callee with no requires, and verifies. {s4} And from another module, the client can't even mention well-formed: Verus says the method is private. The tree carries its own rule.

*Animation, slide S6-3 · The interface, cleaned*
- The five public functions stand as five stems in one planter (*illustration*), each stem bearing its lilac map line as a leaf. The `well_formed` lines grow out of the stems as grey suckers, side shoots that bear nothing; on "grey" (2.6 s) every sucker shows up against the green.
- On {s1} (7.0 s) a finger and thumb pinch off the suckers at their base, one stem at a time, top to bottom. On {s2} (8.3 s) the pinched shoots are gone, and on "five" (9.2 s) the five stems stand clear: one lilac leaf each, no `requires`. On "Any" (14.6 s) a small caption: *callable at any time*.
- On {s3} (17.3 s) the call graph from S5-3 returns (callback): the grey lines leave the client cards in the reverse order of how they spread. On "verifies" (23.9 s) `test2 → test_callee` turns green.
- On {s4} (25.1 s) a dashed module boundary; a client line on the outside, `assert(tree_map.well_formed())`, reaches across it on "mention" (27.6 s) and stops at the boundary; on "private" (30.6 s) the error card prints beside it.

---

## S7. Changing an always-well-formed tree (~1.4 min) *[pp. 284–289]*

**S7.1: Lift it out, work, put it back**
- The price: the tree must be well-formed whenever anyone could see it, even halfway through an insert.
- The obvious `insert` passes `&mut self.root` straight into the helper. Verus refuses:
  ```
  error: this function call takes a mutable reference to a field of a datatype with a user-defined type invariant; thus, this function should be marked `no_unwind`
      |
   68 |     spec fn well_formed(self) -> bool {
      |          ---------------------------- type invariant declared here
  ...
  143 |         Node::<V>::insert_into_optional(&mut self.root, key, value);
      |                                              ^^^^ mutable reference to this place
  ```
  *(note: currently implemented overly-conservatively)*. If the call panicked partway, the tree would be left half-changed, its invariant broken.
- Marking the helper `no_unwind` fails too: `` cannot show this call will not unwind, in function marked `no_unwind` ``, under `Box::new(…)` (*call … might unwind*): it allocates.
- So `insert` swaps the root out for `None`, an empty tree, which is trivially well-formed, works on a local, and puts the result back:
  ```rust
  pub fn insert(&mut self, key: u64, value: V)
      ensures
          final(self)@ == old(self)@.insert(key, value),
  {
      proof { use_type_invariant(&*self); }
      let mut root = None;
      std::mem::swap(&mut root, &mut self.root);
      Node::<V>::insert_into_optional(&mut root, key, value);
      self.root = root;
  }
  ```
  Verified: you take the tree out of sight while you work on it. `delete` does the same.

*Voiceover (recorded, F19, 43.5 s; cues s1 7.0 · s2 23.9 · s3 29.4):*
> The price: the tree must be well-formed whenever anyone could see it, even halfway through an insert. {s1} The obvious insert passes a mutable reference to the root straight into the helper. Verus refuses. If that call panicked partway, the tree would be left half-changed, its invariant broken. So the call must be marked no unwind: it never panics. {s2} But the helper can't promise that, because it allocates, and Box new might unwind. {s3} So insert swaps the root out for None, an empty tree, which is trivially well-formed. It works on a local, and puts the result back. Verified: you take the tree out of sight while you work on it. Delete does the same.

*Animation, slide S7-1 · Lift it out, work, put it back*
- The tree sits in its `TreeMap` frame with the seal on it. On "halfway" (5.0 s) a faint clock face appears over it: *any moment*.
- On {s1} (7.0 s) the first try draws as a reach straight into the live tree's root on "straight" (10.2 s); the error prints on "refuses" (12.5 s). On "panicked" (14.3 s) a red *panic* mark flashes at the reach, and the tree, caught with one node half-attached, is knocked out of true: `skew`, the video's only one, leans the whole frame for about 2 s on "half-changed" (16.7 s), and the seal shows a hairline crack. Then it rights itself, undone, for the next try.
- On {s2} (23.9 s) `no_unwind` is tried on the helper's signature; inside the helper `Box::new` lights amber on "Box" (27.3 s) with *might unwind*, and the second error prints.
- On {s3} (29.4 s) the swap: on "swaps" (30.2 s) the tree lifts out of the frame onto a side bench labelled `root` (a local), and an empty tree drops into the frame with the seal whole: *empty is well-formed* on "trivially" (33.4 s). On "works" (35.2 s) the new node hooks on at the bench; on "back" (37.1 s) the tree drops back into the frame. On "sight" (40.4 s) a curtain line marks the bench as off-stage. Caption on "Delete" (42.2 s): *`delete`: the same trick*.

**S7.2: Writing through get_mut can't break the rule**
- `get_mut` is the interesting case: the map's final value isn't known when it returns, only when the client is done with the reference.
- But the client can only change a value. Whatever it writes, the tree stays a search tree, because well-formedness reads only the keys. So the invariant holds for every final value, and `get_mut` can drop it from its `ensures`.
- The `Node` helpers can be marked `no_unwind`: they don't allocate, so Verus can prove they never panic. Remove that mark, and the same message the first insert got comes back: the call should be marked `no_unwind`.

*Voiceover (recorded, F20, 39.4 s; cues s1 8.8 · s2 16.8 · s3 26.2 · s4 32.9):*
> Get mut is the interesting case. The map's final value isn't known when it returns, only when the client is done with the reference. {s1} But the client can only change a value. True, false, anything: whatever it writes, the tree stays a search tree, {s2} because well-formedness reads only the keys. So the invariant holds for every final value, and get mut can drop it from its ensures. {s3} Here the helpers can be marked no unwind: they don't allocate, so Verus can prove they never panic. {s4} Remove that mark, and you get the same message the first insert got: the call should be marked no unwind.

*Animation, slide S7-2 · Writing through get_mut can't break the rule*
- The sealed tree with nodes drawn `key | value`; the envelope (recurring element 3) sits on node 18's value slot. On "done" (7.2 s) the envelope's *?* pulses: not known yet.
- On {s1} (8.8 s) values pour through the envelope into the slot: `true` on "True" (11.6 s), `false` on "false" (12.2 s), and on "anything" (12.6 s) a blur of others. `hue`, the video's only one, sweeps the colour of the value column through the whole wheel for about 2 s, while the key column and the seal stay exactly as they were.
- On {s2} (16.8 s) `well_formed`'s reading frame drops over the tree and covers the key column only, on "keys" (19.0 s); the value column sits outside it, greyed. On "drop" (24.2 s) `final(self).well_formed()` slides off `get_mut`'s `ensures`.
- On {s3} (26.2 s) the helper's signature with its teal `no_unwind`; a scan runs down its body looking for `Box::new` on "allocate" (29.6 s) and finds none: *no allocation*.
- On {s4} (32.9 s) the mark is removed, and on "same" (34.6 s) the error card from S7-1 slides back in (callback), now pointing at `&mut self.root` in `get_mut`.

---

## S8. Keys of any type (~2.3 min) *[pp. 290–295]*

**S8.1: An order you have to prove**
- To make keys generic, the tree must compare them, in code and in specs. So a trait defines a total order, and its proofs:
  ```rust
  pub trait TotalOrdered : Sized {
      spec fn le(self, other: Self) -> bool;

      proof fn reflexive(x: Self)
          ensures Self::le(x, x);
      proof fn transitive(x: Self, y: Self, z: Self)
          requires Self::le(x, y), Self::le(y, z),
          ensures Self::le(x, z);
      proof fn antisymmetric(x: Self, y: Self)
          requires Self::le(x, y), Self::le(y, x),
          ensures x == y;
      proof fn total(x: Self, y: Self)
          ensures Self::le(x, y) || Self::le(y, x);

      fn compare(&self, other: &Self) -> (c: Cmp)
          ensures (match c {
              Cmp::Less => self.le(*other) && self != other,
              Cmp::Equal => self == other,
              Cmp::Greater => other.le(*self) && self != other,
          }),
          no_unwind;
  }
  ```
  with `pub enum Cmp { Less, Equal, Greater }`.
- Any key type must say what less-or-equal means (`le`), prove it behaves like less-or-equal (reflexive, transitive, antisymmetric, total), and give a way to compute it (`compare`, tied to `le` by its `ensures`). A trait can demand proofs, not just code.

*Voiceover (recorded, F21, 35.6 s; cues s1 9.1 · s2 14.8 · s3 24.2):*
> To make keys generic, the tree must compare them, in code and in specs. So a trait defines a total order, and its proofs. {s1} Any key type must say what less-or-equal means, as a spec function called le. {s2} Then prove it behaves like less-or-equal: reflexive, transitive, antisymmetric and total. Each implementation must supply these proofs. {s3} And it must give a way to compute it: compare returns less, equal or greater, with an ensures that ties each answer to le. A trait can demand proofs, not just code.

*Animation, slide S8-1 · An order you have to prove*
- On {s1} (9.1 s) `le` lights lilac and a small number line appears beside it with one ≤ arrow between two dots, on "less-or-equal" (10.7 s).
- On {s2} (14.8 s) each lemma's diagram draws itself as its name is said: on "reflexive" (17.4 s) an arrow loops back onto its own dot; on "transitive" (18.3 s) two arrows chain a ≤ b ≤ c and a third arc jumps from a to c; on "antisymmetric" (19.1 s) two arrows meet head-on between two dots and the dots fuse into one; on "total" (20.3 s) two loose dots, and one arrow, either way, appears between them.
- On "supply" (22.6 s) the four lemma rows get empty slots on the right: *each implementation fills these*.
- On {s3} (24.2 s) `compare` lights blue and a three-position switch beside it clicks through "less" (27.4 s), "equal" (28.1 s) and "greater" (28.6 s), each position wiring to its `ensures` arm in `le` terms on "ties" (30.6 s).

**S8.2: For integers, the solver proves it**
- For `u64`, `le` is just `<=`, and all four proofs have empty bodies: the solver knows integers and proves them on its own. `compare` is two `if`s:
  ```rust
  impl TotalOrdered for u64 {
      open spec fn le(self, other: Self) -> bool { self <= other }

      proof fn reflexive(x: Self) { }
      proof fn transitive(x: Self, y: Self, z: Self) { }
      proof fn antisymmetric(x: Self, y: Self) { }
      proof fn total(x: Self, y: Self) { }

      fn compare(&self, other: &Self) -> (c: Cmp) {
          if *self == *other { Cmp::Equal }
          else if *self < *other { Cmp::Less }
          else { Cmp::Greater }
      }
  }
  ```
- Now the tree takes keys of any type `K: TotalOrdered`. To the tree, a key is a blank tile: it can only compare keys through the trait.
- In well-formedness, `<` becomes `le` and `!=`, with explicit triggers:
  ```rust
  &&& (forall |elem| #[trigger] Node::<K, V>::optional_as_map(self.left).dom().contains(elem) ==> elem.le(self.key) && elem != self.key)
  ```
  The view doesn't use the order at all, so `as_map` doesn't change.

*Voiceover (recorded, F22, 33.4 s; cues s1 4.6 · s2 13.5 · s3 23.7):*
> For u64 keys, le is just less-or-equal, {s1} and all four proofs have empty bodies. The solver knows integers, so it proves them on its own. Compare is two ifs. {s2} Now the tree takes keys of any type K that implements the trait. To the tree, a key is a blank tile: it can only compare keys through the trait. {s3} In well-formedness, less-than becomes le and not equal, with explicit triggers. The view doesn't use the order at all, so it doesn't change.

*Animation, slide S8-2 · For integers, the solver proves it*
- On {s1} (4.6 s) the four empty bodies `{ }` in the `u64` impl glow as empty on "empty" (6.1 s). On "proves" (9.5 s) they fill, one after another, with a green tick each: nothing written, everything proved.
- On {s2} (13.5 s) the working tree returns on the right. On "blank" (19.7 s) the digits drain out of every key slot, leaving grey tiles marked `K`. On "compare" (21.4 s) two tiles can only be compared through a small `compare` gate placed between them.
- On {s3} (23.7 s) the first `well_formed` row from S2-3 appears in its `u64` form; on "becomes" (25.8 s) the token `<` unfolds into `.le(self.key) && elem != self.key`, pushing the rest of the line along, and on "triggers" (29.0 s) `#[trigger]` slots in, gold. On "change" (32.6 s) the `as_map` card beside it gets a quiet *unchanged*.

**S8.3: Your turn: the one-line hint, generic** *(pause 2)*
- The `Less` branch of the generic `Node::get`, with the proof hint from the `u64` version:
  ```rust
  Cmp::Less => {
      proof {
          assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));
      }
      Self::get_from_optional(&self.left, key)
  }
  ```
- On screen: *With u64 keys, this one line was the whole proof. With a generic K, does it verify?* *[countdown ring, 4 s]*
- Reveal: `error: assertion failed` under that very line; `34 verified, 1 errors`.

*Voiceover (recorded, F23, 23.6 s; cues s1 8.7 · s2 19.8; pause 15.8–19.8 s):*
> Here's the left branch of the generic get, with the proof hint from the u64 version: the key is not in the right subtree. {s1} With u64 keys, this one line was the whole proof. With a generic K, does it verify? <gap 4> {s2} No. Assertion failed, on that very line.

*Animation, slide S8-3 · Your turn: the one-line hint, generic*
- On "u-sixty-four" (3.9 s) a ghost of the `u64` tree's `get` (S3-4) shows on the left with its hint line; the line lifts out of it and is set into the generic `Less` branch on "subtree" (7.5 s), a transplant.
- On {s1} (8.7 s) the line grows to fill the proof block on "whole" (11.8 s), and the question appears below; the countdown ring starts at the top right. During the 4 s only the ring moves.
- On {s2} (19.8 s) the transplanted line goes red on "Assertion" (20.9 s) and the error card prints under it.

**S8.4: Why, and the fix: a lemma call**
- The solver has two facts. From `compare`: `key.le(self.key) && key != self.key`. From well-formedness: every key `k` on the right has `self.key.le(k) && k != self.key`.
- For integers these clash at once: less-or-equal both ways means equal. For `K`, nothing fires: `le` is just a name.
- So you say it. Suppose the key were on the right; call `antisymmetric` on the two keys; it hands back that they're equal; the comparison said they're not; the contradiction proves `assert(false)`, so the key isn't on the right:
  ```rust
  Cmp::Less => {
      proof {
          if Node::<K, V>::optional_as_map(self.right).dom().contains(key) {
              TotalOrdered::antisymmetric(self.key, key);
              assert(false);
          }
      }
      Self::get_from_optional(&self.left, key)
  }
  ```
  (`35 verified, 0 errors`). Each one-line hint becomes a short argument like this; the generic tree calls `antisymmetric` 10 times.

*Voiceover (recorded, F24, 44.2 s; cues s1 16.2 · s2 21.6 · s3 26.0 · s4 31.8):*
> Why not? The solver has two facts. From compare: the key is less-or-equal to this node's key, and not equal to it. From well-formedness: every key on the right is greater-or-equal to this node's key, and not equal to it. {s1} For integers, these clash at once: less-or-equal both ways means equal. {s2} For K, nothing fires. Le is just a name. {s3} So you say it. Suppose the key were on the right. Call antisymmetric on the two keys. {s4} It hands back: they're equal. The comparison said they're not. That contradiction proves assert false, so the key isn't on the right. Each one-line hint becomes a short argument like this.

*Animation, slide S8-4 · Why, and the fix: a lemma call*
- Two fact cards are placed side by side: the one from `compare` on "compare" (3.4 s), the one from well-formedness on "well-formedness" (9.4 s).
- On {s1} (16.2 s), labelled *for integers*, the cards slide together and strike a gold spark on "clash" (17.3 s): *≤ both ways ⇒ equal*. On {s2} (21.6 s), labelled *for K*, they slide together again and touch without a spark on "nothing" (22.6 s): `le` is just a name.
- On {s3} (26.0 s) a dashed bubble labelled *suppose* opens around the right subtree on "Suppose" (27.2 s), with `key` placed inside it. On "antisymmetric" (29.5 s) the teal call takes the two ≤ facts in.
- On {s4} (31.8 s) the call drops a new card, `self.key == key`, on "equal" (33.2 s); it meets `key != self.key` on "not" (35.4 s), and on "contradiction" (36.3 s) the *suppose* bubble pops: the world where the key is on the right can't exist. `assert(false)` turns green on "false" (38.0 s). Caption on "argument" (42.9 s): *the generic tree calls `antisymmetric` 10 times*.

---

## S9. Cloning (~1.9 min) *[pp. 296–301]*

**S9.1: What can a clone promise?**
- Cloning the generic tree:
  ```rust
  impl<K: Copy + TotalOrdered, V: Clone> Clone for TreeMap<K, V> {
      fn clone(&self) -> (res: Self)
          ensures self@.dom() =~= res@.dom(),
              forall |key| #[trigger] res@.dom().contains(key) ==>
                  cloned::<V>(self@[key], res@[key]),
  ```
- Keys: `K` must be `Copy`, so the copy has exactly the same keys.
- Values: a clone might return something unequal, or something different each time. The tree can't promise more about its values than the value type promises about itself, so its contract plugs into that one: for every key, the new value is a clone of the old.
- *`cloned(a, b)`: b could be what `a.clone()` returns, or is `a` itself*, because a clone may be turned into a plain copy (Appendix A.10).

*Voiceover (recorded, F25, 40.2 s; cues s1 5.1 · s2 12.8 · s3 30.7):*
> Next, cloning the generic tree. What can a clone promise? {s1} For keys, the example keeps it simple: K must be Copy, so the copy has exactly the same keys. {s2} Values are harder. A clone might return something unequal, or something different each time. So the tree can't promise more about its values than the value type promises about itself. Its contract plugs into that one: for every key, the new value is a clone of the old. {s3} Cloned of a and b means b could be what a dot clone returns, or is a itself, because a clone may be turned into a plain copy.

*Animation, slide S9-1 · What can a clone promise?*
- Two tables side by side, `self@` and `res@`. On {s1} (5.1 s) the key column is pressed across from left to right in one stroke on "Copy" (9.0 s): identical keys.
- On {s2} (12.8 s) each value cell on the right becomes a small rolling die of possibilities: on "unequal" (16.0 s) one face shows a different value, on "different" (17.4 s) the die rolls again and shows another (*illustration*).
- On "plugs" (25.3 s) each pair of value cells is joined by a socket labelled *whatever `V::clone` promises*, and the dice stop rolling.
- On {s3} (30.7 s) the corrected definition of `cloned` writes in under the tables; on "itself" (36.6 s) one face of the die shows the original value itself, outlined: *a plain copy counts too*.

**S9.2: Three value types**
- `u32`: its clone is specified as a copy, so the cloned tree's view equals the original's.
- `IntWrapper` (`ensures s == *self`): the same. The client never calls `IntWrapper::clone` itself, but its contract still arrives, through the tree's.
- `WeirdInt` copies `int_value` and resets `other` to 0, and promises only `s.int_value == self.int_value`:
  ```rust
  impl Clone for WeirdInt {
      fn clone(&self) -> (s: Self)
          ensures
              s.int_value == self.int_value,
      {
          WeirdInt { int_value: self.int_value, other: 0 }
      }
  }
  ```
  So `assert(tree_map2@ =~= tree_map@)` fails (`assertion failed`, `34 verified, 1 errors`), but for every key the `int_value`s are equal:
  ```rust
  assert(forall |k| tree_map@.dom().contains(k) ==>
      tree_map2@[k].int_value == tree_map@[k].int_value);
  ```
- Exactly what each clone promises, through every key, and not one fact more.

*Voiceover (recorded, F26, 38.2 s; cues s1 3.0 · s2 9.3 · s3 20.2 · s4 29.8):*
> Three clients show what passes through. {s1} U32's clone is specified as a copy, so the cloned tree's view equals the original's. {s2} Int Wrapper's clone ensures the result equals self: the same result. This client never calls that clone itself, but its contract still arrives, through the tree's. {s3} Weird Int copies one field and resets the other to zero, and promises only that the first field matches. So the views aren't provably equal. {s4} But for every key, the int values are. Exactly what each clone promises, through every key, and not one fact more.

*Animation, slide S9-2 · Three value types*
- Each value type's clone contract is written on a sheet, and the tree's contract lies under it as a carbon copy. `paper`, the video's only one, gives the sheets and the carbon their grain while they are pressed (about 4 s in all, across the three presses).
- On {s1} (3.0 s) the `u32` sheet reads *a copy*; it is pressed on "copy" (5.2 s) and the carbon underneath shows `==`; on "equals" (7.4 s) the client's `=~=` assert turns green.
- On {s2} (9.3 s) the `IntWrapper` sheet, `ensures s == *self`, is pressed on "ensures" (10.4 s); the carbon shows `==`. On "arrives" (18.0 s) the carbon slides across to the client, who never touched the original sheet.
- On {s3} (20.2 s) the `WeirdInt` sheet has two field lines, but only `int_value` is written on it; `other` is blank. Pressed on "promises" (24.4 s), the carbon shows only the `int_value` line. On "provably" (28.4 s) the `=~=` assert turns red.
- On {s4} (29.8 s) the per-key `int_value` assert turns green on "int" (31.2 s), the one line the carbon carried.

**S9.3: Implementing it**
- The implementation is recursive. A node's clone copies the key, clones the value, and clones each child; a short proof block tells the solver the children's key sets match, which keeps the copy well-formed:
  ```rust
  proof {
      assert(Node::optional_as_map(res.left).dom() =~=
          Node::optional_as_map(self.left).dom());
      assert(Node::optional_as_map(res.right).dom() =~=
          Node::optional_as_map(self.right).dom());
  }
  ```
  Remove it, and `self.well_formed() ==> res.well_formed()` fails (`postcondition not satisfied`, `at this exit` under `return res;`, `34 verified, 1 errors`).
- `TreeMap::clone` builds a new `TreeMap`, so the type invariant is checked there too. It calls `use_type_invariant(self)` on the original first; without it, `constructed value may fail to meet its declared type invariant` (`34 verified, 1 errors`).
- The children are cloned by a hand-written `match`. Going through `Option`'s `clone` (`left: self.left.clone()`) is rejected: `found a cyclic self-reference in a definition, which may result in nontermination` (no results line).

*Voiceover (recorded, F27, 38.0 s; cues s1 7.8 · s2 13.9 · s3 17.3 · s4 29.1):*
> The implementation is recursive. A node's clone copies the key, clones the value, and clones each child. {s1} A short proof block tells the solver the children's key sets match, which keeps the copy well-formed. {s2} Remove it, and the well-formedness promise fails. {s3} The tree's clone builds a new TreeMap, so the type invariant is checked there too. It calls use type invariant on the original first; without that, the new tree may fail its invariant. {s4} And the children are cloned by a hand-written match. Going through Option's clone is rejected as a possible cycle, a definition that might not terminate.

*Animation, slide S9-3 · Implementing it*
- The working tree (with `K` tiles) on the left; its copy is built beside it node by node, as the recursion reaches each one. On "copies" (3.6 s) the key tile is duplicated exactly; on "clones" (4.8 s) the value passes through a small `V::clone` socket (from S9-1); on "child" (6.9 s) the same thing starts again, smaller, at each child.
- On {s1} (7.8 s) the teal proof block lights; on "match" (11.0 s) the two children's key sets are laid side by side and line up. On {s2} (13.9 s) the block is removed, and on "fails" (16.2 s) the copy's root goes red with the error.
- On {s3} (17.3 s) the copy is framed as a new `TreeMap`; the checkpoint barrier from S6-1 (callback) rises at its door on "checked" (20.9 s). On "use" (23.0 s) the cord from S6-2 (callback) lowers the original's fact card first, and the copy passes.
- On {s4} (29.1 s) the hand-written `match` lights on "hand-written" (30.7 s). A dotted alternative is traced: `Node::clone` → `Option::clone` → back to `Node::clone`, closing into a red ring on "cycle" (35.1 s) with the error.

---

## S10. References in a Vec (~1.3 min) *[pp. 302–304]*

**S10.1: Three arrows in a box**
- A container can hold mutable references, too. Three locals, all zero, and a `Vec` holding a `&mut` to each; write 1 through the `Vec` at index `i`; assert the three values:
  ```rust
  fn vec_with_mut_refs(i: usize)
      requires 0 <= i < 3
  {
      let mut a = 0;
      let mut b = 0;
      let mut c = 0;
      let mut v = vec![&mut a, &mut b, &mut c];
      *v[i] = 1;
      assert(i == 0 ==> (a, b, c) == (1, 0, 0));
      assert(i == 1 ==> (a, b, c) == (0, 1, 0));
      assert(i == 2 ==> (a, b, c) == (0, 0, 1));
  }
  ```
- All three asserts fail (`assertion failed` under each; `35 verified, 1 errors`), though they're obviously true.
- Why: for a plain `&mut`, Verus finds its last use and adds the resolution assumption `has_resolved`, which lets the written value flow back. Here the references live inside `v`, so what Verus learns is `has_resolved(v)`: nothing will write through this `Vec` again. The stamp is on the tray, not on the arrows.

*Voiceover (recorded, F28, 44.6 s; cues s1 12.1 · s2 15.2 · s3 21.3):*
> A container can hold mutable references, too. Here's the idea with a Vec. Three locals, a, b and c, all zero, and a Vec holding a mutable reference to each. {s1} Write one through the Vec, at index i. {s2} Then assert the three values. All three asserts fail, though they're obviously true. {s3} Here's why. For a plain mutable reference, Verus finds its last use and adds a resolution assumption, has resolved, which lets the written value flow back to the variable. Here the references live inside v, so what Verus learns is has resolved of v: nothing will write through this Vec again. The stamp is on the tray, not on the arrows.

*Animation, slide S10-1 · Three arrows in a box*
- Three slots `a`, `b`, `c` holding 0 appear on "zero" (8.2 s); on "Vec" (9.3 s) a tray slides under them holding three arrows up into the slots, each tipped with a sealed envelope (recurring element 3).
- On {s1} (12.1 s) an `i` cursor hops between the three arrows and stops on one; `1` goes into its envelope on "index" (13.8 s). On {s2} (15.2 s) the three asserts light red one by one from "fail" (18.7 s).
- On {s3} (21.3 s) a side panel: one plain `&mut` on a lifeline (a horizontal bar of its uses). On "last" (25.4 s) a marker drops at its last use; on "resolved" (28.7 s) its envelope opens at the marker and the value runs back along the arrow into its variable on "flow" (30.8 s).
- Back to the tray: on "inside" (34.2 s) the same lifeline runs under `v`, and on "resolved" (37.6 s) the marker drops and a `has_resolved(v)` stamp lands on the tray. On "arrows" (43.9 s) the three envelopes on the arrows stay sealed.

**S10.2: One rule, three mentions**
- Getting from the `Vec` to its elements takes a standard-library axiom, on by default (a broadcast group):
  ```rust
  pub broadcast axiom fn axiom_vec_has_resolved<T>(vec: Vec<T>, i: int)
      ensures
          0 <= i < vec.len() ==> has_resolved::<Vec<T>>(vec) ==> has_resolved(vec@[i]);
  ```
  Its triggers are the resolved `Vec` and an element, `vec@[i]` (gold).
- So three lines that each mention one element are enough:
  ```rust
  assert(has_resolved(v[0]));
  assert(has_resolved(v[1]));
  assert(has_resolved(v[2]));
  ```
  Each mention fires the rule, the element is resolved, and the value flows back into `a`, `b` or `c`. All three asserts verify.
- Resolved container, resolved contents: but only for the elements you mention.

*Voiceover (recorded, F29, 34.7 s; cues s1 8.9 · s2 17.3 · s3 27.2 · s4 29.7):*
> Getting from the Vec to its elements takes a standard-library axiom, on by default: if a Vec is resolved, so is each element. {s1} Its triggers are the resolved Vec and an element, v at i. So three lines that each mention one element are enough. {s2} Each mention fires the rule, and the stamp moves from the tray onto that arrow. Its envelope opens, and the value flows back into a, b or c. {s3} All three asserts verify. {s4} Resolved container, resolved contents: but only for the elements you mention.

*Animation, slide S10-2 · One rule, three mentions*
- The axiom card types in; on "element" (8.0 s) its conclusion `has_resolved(vec@[i])` underlines. On {s1} (8.9 s) the two trigger terms light gold, "triggers" (9.2 s), and stay gold.
- On {s2} (17.3 s) the three teal lines type in under the code. As each line is completed, it sends out a ping, a ring travelling from the line to the element it names; the ring reaches the gold `vec@[i]` term on the card and the rule fires on "fires" (18.1 s).
- On "moves" (19.8 s) the stamp on the tray from S10-1 hops onto the pinged arrow; on "opens" (23.1 s) that arrow's envelope opens, and on "flows" (24.3 s) the value runs down into `a`, `b` or `c`. The three pings follow each other, one per element.
- On {s3} (27.2 s) the asserts turn green. On {s4} (29.7 s) a fourth, unnamed tray slot (*for example*, dashed) stays sealed on "only" (32.9 s): no ping, no stamp.

---

## S11. A resolution lemma for the tree (~1.7 min) *[pp. 304–306]*

**S11.1: From the tree down to one value**
- A tree of mutable references needs the same kind of law: if the map is resolved, so is the value at each key. This one you prove.
- Part of it is free: for every struct and enum, Verus emits `has_resolved` axioms for its fields. From the `TreeMap` to its `root` field, through `Some`, through the `Box`, to the root node: one step per type.
- From there, the key could be anywhere below, so the lemma recurses: key on the left, call yourself on the left child; on the right, the right child. `decreases node` makes it an induction:
  ```rust
  proof fn lemma_node_has_resolved<K: TotalOrdered, V>(node: Node<K, V>, k: K)
      requires
          has_resolved(node),
          node.as_map().dom().contains(k),
      ensures
          has_resolved(node.as_map()[k])
      decreases node,
  {
      if node.left.is_some() && node.left.unwrap().as_map().dom().contains(k) {
          lemma_node_has_resolved(*node.left.unwrap(), k);
      }
      if node.right.is_some() && node.right.unwrap().as_map().dom().contains(k) {
          lemma_node_has_resolved(*node.right.unwrap(), k);
      }
  }
  ```
- Empty the body, and the postcondition fails (`postcondition not satisfied` under `has_resolved(node.as_map()[k])`, `34 verified, 1 errors`). Going down a tree of any depth is an induction, and you write it once.

*Voiceover (recorded, F30, 43.2 s; cues s1 9.0 · s2 23.5 · s3 35.9):*
> A tree of mutable references needs the same kind of law: if the map is resolved, so is the value at each key. This one you prove. {s1} Part of it is free. For every struct and enum, Verus emits has-resolved axioms for its fields. So from the TreeMap you reach its root field, through Some, through the Box, to the root node. One step per type. {s2} From there, the key could be anywhere below. So the lemma recurses: key on the left, call yourself on the left child; on the right, the right child. Decreases node makes it an induction. {s3} Empty the body, and the postcondition fails. Going down a tree of any depth is an induction, and you write it once.

*Animation, slide S11-1 · From the tree down to one value*
- A vertical shaft: the `TreeMap` box at the top, three small gates under it (*struct field*, *`Some`*, *`Box`*), then the root node; below the root, nothing yet. On "prove" (8.2 s) a `has_resolved` stamp lands on the `TreeMap` box.
- On {s1} (9.0 s) the stamp drops through the gates one at a time, each gate swinging open as it is named: "field" (18.1 s), "Some" (19.0 s), "Box" (19.9 s), and it lands on the root node on "node" (21.0 s).
- On {s2} (23.5 s) the tree below the root (keys 0, 1, 2 with values `&mut a`, `&mut b`, `&mut c`) is still unseen. On "recurses" (27.2 s) `evolve`, the video's only one, reveals it only as far as the recursion reaches: a teal call arrow carries the stamp one level down on "left" (28.6 s), the reveal front following it, then on "right" (31.5 s) another level, until the stamp sits on the value at key `k`. On "Decreases" (33.4 s) a small depth count beside the arrows ticks down.
- On {s3} (35.9 s) the lemma's body is emptied: the reveal draws back up to the root on "body" (36.5 s), the stamp stays at the root, and the error prints on "fails" (37.9 s).

**S11.2: Your turn: two lemmas out of three** *(pause 3)*
- The client: three locals, a tree mapping 0, 1 and 2 to mutable references to them, a write through `get_mut` at key `i`, the lemma for each key, and the three asserts. It verifies.
  ```rust
  let mut tree_map = TreeMap::<u64, &mut u64>::new();
  tree_map.insert(0, &mut a);
  tree_map.insert(1, &mut b);
  tree_map.insert(2, &mut c);

  **tree_map.get_mut(i).unwrap() = 1;

  proof {
      lemma_tree_map_has_resolved(tree_map, 0);
      lemma_tree_map_has_resolved(tree_map, 1);
      lemma_tree_map_has_resolved(tree_map, 2);
  }

  assert(i == 0 ==> (a, b, c) == (1, 0, 0));
  assert(i == 1 ==> (a, b, c) == (0, 1, 0));
  assert(i == 2 ==> (a, b, c) == (0, 0, 1));
  ```
- Delete the third lemma call. On screen: *The lemma is called for keys 0 and 1, but not 2. Which of the three asserts verify?* *[countdown ring, 4 s]*
- Reveal: none of them. All three fail (`assertion failed` under each, `34 verified, 1 errors`).

*Voiceover (recorded, F31, 29.3 s; cues s1 14.4 · s2 16.6 · s3 26.7; pause 22.8–26.8 s):*
> Here's the client. Three locals, a tree mapping zero, one and two to mutable references to them, a write through get mut at key i, then the lemma for each key, and the three asserts. It verifies. {s1} Now delete the third lemma call. {s2} The lemma is called for keys zero and one, but not two. Which of the three asserts verify? <gap 4> {s3} None of them. All three fail.

*Animation, slide S11-2 · Your turn: two lemmas out of three*
- The slots `a`, `b`, `c` are drawn as three rows of a seedbed on the right (*illustration*), each sown with its value. As the lemma calls are read on "lemma" (10.2 s), a plant label marked *resolved* is pushed into the soil at the head of each row, one per key from "each" (10.7 s). On "verifies" (13.2 s) the asserts' gutter marks turn green.
- On {s1} (14.4 s) the third lemma line slides out of the proof block on "third" (15.2 s), and row `c`'s label comes up with it: the row is left unlabelled, and nobody has said what is growing there.
- On {s2} (16.6 s) the question appears; the countdown ring starts at the top right. During the 4 s only the ring moves.
- On {s3} (26.7 s) all three asserts' marks turn red together, and on "fail" (28.6 s) the error card prints under them.

**S11.3: Why none of them**
- Every assert names all three variables, including `c`. Without the lemma for key 2, nothing says `c`'s borrow is finished, so its envelope stays sealed, and `c` could be anything, even when `i` is 0.
- Put the line back, and all three verify.
- The map view, the type invariant, the order, the clone, and now the stored borrows: each one was a contract on the right-hand side, and a proof that the left-hand side keeps up.

*Voiceover (recorded, F32, 31.2 s; cues s1 2.6 · s2 6.8 · s3 17.0 · s4 20.0):*
> Look at what each assert talks about. {s1} Every one of them names all three variables, including c. {s2} Without the lemma for key two, nothing says c's borrow is finished, so its envelope stays sealed. So c could be anything, even when i is zero. {s3} Put the line back, and all three verify. {s4} The map view, the type invariant, the order, the clone, and now the stored borrows: each one was a contract on the right-hand side, and a proof that the left-hand side keeps up.

*Animation, slide S11-3 · Why none of them*
- The three asserts, large. On {s1} (2.6 s) each tuple `(a, b, c)` underlines on "names" (3.4 s). On "including" (5.5 s) `vignette`, the video's only one, closes the frame in around the `c` column of the three tuples (about 3 s), and `c` turns gold in each.
- On {s2} (6.8 s) beside the asserts, `a`'s and `b`'s envelopes are open and `c`'s is sealed, on "sealed" (12.4 s). On "anything" (14.5 s) `c`'s slot shows a gold *?* in place of 0; on "zero" (16.0 s) the first assert, `i == 0 ==> (a, b, c) == (1, 0, 0)`, lights, its last 0 pointing at the *?*.
- On {s3} (17.0 s) the third lemma line slides back in; on "back" (17.6 s) `c`'s envelope opens, the vignette lifts, and on "verify" (19.0 s) all three asserts turn green.
- On {s4} (20.0 s) the camera pulls back to the full split screen. Five small labels attach to the map side as they are named: "map" (20.2 s), "type" (21.0 s), "order" (22.3 s), "clone" (23.0 s), "stored" (24.5 s). On "right-hand" (27.5 s) the map panel brightens; on "left-hand" (29.6 s) the tree panel brightens to match.

---

## S12. Outro (~1.0 min)

**S12.1: Four ideas, one tree**
- *Specify the view:* a container's contracts are sentences about the map it stands for; the tree's shape never appears on the interface.
- *Put the rule in the type:* a type invariant is checked whenever a value is built or changed, assumed with `use_type_invariant`, and invisible to clients.
- *Generic means proving what the solver used to know:* an order trait carries its lemmas, and `clone` passes through the value type's own contract.
- *References flow back only when resolved:* a container needs a lemma from "the container is done" to "each element is done".
- Every proof here also rests on a few standard-library specifications, like `Box::new`'s, that Verus trusts without proof. End card: **A Tree That Is a Map**.

*Voiceover (recorded, F33, 57.0 s; cues s1 2.7 · s2 12.2 · s3 23.0 · s4 31.9 · s5 41.0 · s6 55.4):*
> Four ideas, one tree. {s1} Specify the view: a container's contracts are sentences about the map it stands for, and the tree's shape never appears on the interface. {s2} Put the rule in the type: a type invariant is checked whenever a value is built or changed, assumed with use type invariant, and invisible to clients. {s3} Generic means proving what the solver used to know: an order trait carries its lemmas, and clone passes through the value type's own contract. {s4} And references flow back only when resolved, so a container needs a lemma from the container is done, to each element is done. {s5} Every proof here also rests on a few standard-library specifications, like Box new, that Verus trusts without proof. Where that trust starts, and how a real project keeps it small, is a question of its own. {s6} A tree that is a map.

*Animation, slide S12-1 · Four ideas, one tree*
- The split screen, faint, with nothing between the panels. Each recap line, as it builds, adds its piece to the picture, so the final picture is the whole video: on {s1} (2.7 s) the `@` wire and the contract card on the map side, on "interface" (11.0 s); on {s2} (12.2 s) the seal on the type name, on "invisible" (21.1 s); on {s3} (23.0 s) the keys turn to `K` tiles and a `V::clone` socket joins the value column, on "lemmas" (27.5 s) and "contract" (31.2 s); on {s4} (31.9 s) the values become arrows with envelopes, which open on "done" (40.0 s).
- On {s5} (41.0 s) the picture is shown standing on a floor; on "rests" (42.4 s) the floor turns out to be a few orange blocks, each with a padlock: `Box::new`, `Vec`, on "Box" (45.8 s). On "trusts" (47.4 s) the padlocks glint once. On "small" (52.6 s) the blocks shrink a little under the picture, which stays standing.
- On {s6} (55.4 s) the end card: **A Tree That Is a Map**, on "map" (56.8 s). No series line.

---

## Appendix A: Facts and corrections

All checks are in the Part 7 check directory (34 files, each with its `.out`), run with Verus 0.2026.12.05.6b7d896; one file is plain Rust (rustc 1.98.1). The source's three full listings were extracted verbatim with `fn main() {}` appended.

1. **The three listings verify.** First draft (`01_first_draft.rs`): `20 verified, 0 errors`. Type invariant (`10_type_inv.rs`): `19 verified, 0 errors`. Generic (`20_generic.rs`): `35 verified, 0 errors`, with one "automatically chose triggers" note on `test_clone_weird_int`'s `forall`; with `#[trigger]` on `tree_map@.dom().contains(k)` (`20b_generic_trigger.rs`) it verifies silently, and the screen shows that version.
2. **The cold-open bug is new** (not in the source): one line in `delete_rightmost`, `*node = boxed_node.left;` → `*node = None;`. `00_plain_bst_bug.rs` (every spec removed, `rustc -O`): the source's client sequence and a second test (insert 50, 30, 70; delete 50) pass, printing `tests pass`; insert 50, 30, 40, 35, 70 and delete 50, and `get(35)` prints `None`. In Verus (`06_draft_rightmost_bug.rs`): `postcondition not satisfied`, `failed this postcondition` under the `=~= … .remove(popped.0)` line, `at this exit` under `return (boxed_node.key, boxed_node.value);`, `19 verified, 1 errors` (S0.2, S3.3).
3. **The hints carry weight.** `02_draft_insert_noasserts.rs` (all three removed) and `02b` (only the left-branch one): `postcondition not satisfied` under `final(self).as_map() =~= old(self).as_map().insert(key, value)`, `19 verified, 1 errors`. `03_draft_get_noassert.rs`: `postcondition not satisfied` under the `returns` expression, `19 verified, 1 errors`. `07_draft_insert_eq.rs` (`=~=` → `==` in `Node::insert`) verifies; the screen does not explain `=~=`.
4. **`get_mut`'s final-value conjunct.** `05_draft_getmut_nolink.rs`: `get_mut` itself verifies; the client fails with `assertion failed` under `tree_map@ == map![18u64 => true]`, `19 verified, 1 errors` (S4.2).
5. **Pause 1** (`04_draft_callee_norequires.rs`): the exact output is in S5.2 (line numbers 138 and 382 are the check file's); only the first `insert` is reported. With the `requires` restored it verifies. `31_draft_module_client.rs` (library in `mod tree`, client outside) also verifies, so `closed` really hides the predicate from a client in another module.
6. **Type invariant.** `13_ti_bad_tree.rs` (`bad` builds 5 with 7 on its left): `constructed value may fail to meet its declared type invariant` / `type invariant declared here`, `19 verified, 1 errors`. `11_ti_get_nouse.rs`: `precondition not satisfied`, `failed precondition` under `node.is_some() ==> node.unwrap().well_formed()`, `18 verified, 1 errors`. `30_ti_module_client.rs` verifies; `30b` (client asserts `tree_map.well_formed()`): `` error[E0624]: method `well_formed` is private ``, no results line.
7. **Unwinding.** `12_ti_insert_noswap.rs`: the exact message in S7.1 (cut after "`no_unwind`"; the rest of the parenthesis is "(note: this check is currently implemented overly-conservatively and requires the function to be marked `no_unwind` in its signature)"); no results line. `12b_ti_insert_nounwind.rs`: `` cannot show this call will not unwind, in function marked `no_unwind` `` under `Box::new(Node::<V> { … })` with `call to alloc::boxed::impl&%0::new might unwind`, and a second under `tmp.unwrap()`; `18 verified, 1 errors`. `14_ti_getmut_nounwind.rs`: the same "should be marked `no_unwind`" error at `&mut self.root` in `TreeMap::get_mut` (S7.2). Production note: the listing swaps against a local `None` inside the `Node` helpers too, but `take()` there still verifies (`15_ti_take.rs`); only the swap on `self.root` matters.
8. **Pause 2 and the fix.** `21b_gen_get_u64style.rs`: `assertion failed` under the one-line hint, `34 verified, 1 errors`. `21_gen_get_noanti.rs` (only the `antisymmetric` call removed): `assertion failed` under `assert(false)`, `34 verified, 1 errors`. `21c_gen_get_noeqassert.rs` (the `Less` block cut to the `if … { antisymmetric; assert(false); }` alone, dropping the source's `assert(key != self.key)` and its long `match … == …` assert): `35 verified, 0 errors`, so the screen shows the short block. In the generic listing `antisymmetric` is called 10 times, `transitive` twice, `reflexive` once, `total` never.
9. **Clone.** `22_gen_clone_weird_eq.rs` (the source's commented-out `assert(tree_map2@ =~= tree_map@)` switched on): `assertion failed`, `34 verified, 1 errors`. `28_gen_node_clone_noproof.rs`: `postcondition not satisfied` under `self.well_formed() ==> res.well_formed()`, `at this exit` under `return res;`, `34 verified, 1 errors`. `24_gen_treemap_clone_nouse.rs`: `constructed value may fail to meet its declared type invariant` under `TreeMap { root: self.root.clone() }`, `34 verified, 1 errors`. `23_gen_node_clone_option.rs`: `found a cyclic self-reference in a definition, which may result in nontermination`, no results line; the workaround is still needed in this version.
10. **`cloned` (correction).** The source presents `cloned::<V>(a, b)` as an abbreviation of `call_ensures(V::clone, (&a,), b)`. In this `vstd` it is `strictly_cloned(a, b) || a == b`, where `strictly_cloned` is that `call_ensures`: any value also counts as a clone of itself, because the standard library may turn clones into copies. The screen and the recorded voiceover give the corrected reading (S9.1).
11. **References in a `Vec`.** `25_gen_vec_noresolve.rs`: a `not all errors may have been reported` note, then `assertion failed` under each of the three asserts, `35 verified, 1 errors`. In `vstd/std_specs/vec.rs` the axiom carries explicit triggers (`#[trigger] has_resolved::<Vec<T>>(vec)`, `#[trigger] vec@[i]`) and is in a broadcast group that is on by default; the screen shows the axiom as the source prints it, with those two terms gold.
12. **The resolution lemma.** `40_resolved_axioms.rs` (a struct `W<T> { root: Option<Box<T>> }`): the field / `Some` / `Box` chain follows from `has_resolved(w)` with an empty proof body; without that `requires` it fails (`2 verified, 1 errors`). `41_gen_lemma_noinduction.rs` (empty body): `postcondition not satisfied` under `has_resolved(node.as_map()[k])`, `34 verified, 1 errors`. `26_gen_tree_noresolve.rs` (no proof block): three `assertion failed`s. **Pause 3** (`27_gen_tree_two_lemmas.rs`, keys 0 and 1 only): the `not all errors may have been reported` note, then `assertion failed` under all three asserts, `34 verified, 1 errors`.
13. **Reformatted snippets.** The storyboard checked two layout-only variants: `well_formed`'s two `match` rows on one line each (S2.3, `20 verified`), and `bad()` reformatted (S6.1, `19 verified, 1 errors`). `get_mut`'s contract is shown with indentation tightened; `compare`'s body in the `u64` impl is laid out on three lines.
14. **Illustrations, not from the source** (labelled on screen): the dark field of inputs and the test beams (S0-1); the key axis and its sweep (S0-2); the plumb lines (S2-3); the find bar (S3-1); the transparent sheets and the *suppose* row (S3-2); the walk path (S3-3); the lamp and lead (S4-2); the wall and the shadow (S5-1); the parcel and its tag (S5-2); the globe of callers and the larger client's call graph (S5-3); the checkpoint barrier and the rays (S6-1); the cord (S6-2); the planter and its suckers (S6-3); the clock, the bench and the curtain (S7-1); the reading frame (S7-2); the number-line diagrams and the switch (S8-1); the `compare` gate (S8-2); the *suppose* bubble (S8-4); the dice (S9-1); the sheets and carbon (S9-2); the lifeline (S10-1); the pings and the fourth slot (S10-2); the shaft and its gates (S11-1); the seedbed rows and plant labels (S11-2); the orange floor blocks (S12-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final, so this is a record of the spoken forms already in `part7/narration/main/FNN.txt`, produced from `frames.js` by the `SPOKEN` table in `part7/tools/gen-narr.mjs`, plus the forms written directly into the voiceover.

| Written on screen | Spoken as | Where it comes from |
|---|---|---|
| `u64` | "u-sixty-four" | `SPOKEN` |
| `u32` (as `U32` at a sentence start) | "U-thirty-two" | `SPOKEN` |
| `le` | "L-E" | `SPOKEN` |
| `get_mut` | "get mut" | written in the vo |
| `test2`, `test_callee` | "test two", "test callee" | written in the vo |
| `use_type_invariant` | "use type invariant" | written in the vo |
| `no_unwind` | "no unwind" | written in the vo |
| `Box::new` | "Box new" | written in the vo |
| `has_resolved` | "has resolved" / "has-resolved" | written in the vo |
| `IntWrapper`, `WeirdInt` | "Int Wrapper", "Weird Int" | written in the vo |
| `@` | "an at sign" | written in the vo |
| `*r`, `final(r)` | "star r", "final of r" | written in the vo |
| `.insert`, `.remove`, `a.clone()` | "dot insert", "dot remove", "a dot clone" | written in the vo |
| `tree_map.well_formed()` | "tree map dot well-formed" | written in the vo |
| `v[i]` | "v at i" | written in the vo |
| `Option::clone` | "Option's clone" | written in the vo |
| `pub` | "pub" | written in the vo |
| keys 50, 35, … | "fifty", "thirty-five", … | written in the vo |

## Appendix C: Build plan (Remotion)

- **Project.** `part7/video/`, copied from `products/sketches-are-cheap/video/`: `src/kit.tsx`, `src/chrome.tsx` (countdown ring, terminal card, captions), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`, and `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`. A new `src/motifs.tsx` holds this video's pieces: the tree (`key | value` nodes, `Box` hooks, layout for the working tree, the 18/12/25 tree, the 0/1/2 tree, the broken tree), the map table, the split screen with its `@` wire, the contract card with the grey pair and lilac line, the envelope, the type seal, the code card with the mode gutter, and the error terminal.
- **Audio, not TTS.** `public/audio/F01.mp3` … `F33.mp3` are copies of `part7/deck/audio/FNN.mp3`; the tick and chime come from `part7/deck/sfx`. No narration is generated, and `tools/tts.mjs` and `tools/stt.mjs` are not used.
- **Timing from the deck.** A small script builds `src/timing.json` from `deck/audio/FNN.js` (`global.window = {}; require('./FNN.js')`): per scene `FNN`, `duration`, `cues` (s1, s2, …), `gaps` (`[{at, d}]` for F14, F23, F31) and `words` (`{w, s, e}`), with `real: true`. This replaces `tools/timing.mjs`, which would treat any script text that differs from the recording as stale. Scene ids are `F01`–`F33` in frame order; scene length = audio duration + 0.3 s tail, advance 200 ms, no holds.
- **Word anchors.** Each animation step above names its cue or word and time. Scenes look a word up by text and order in `timing.json` rather than hard-coding seconds, so a step stays on its word.
- **Heavy effects** (each wrapped in `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` for a few seconds only): `long-shadows` (S5-1), `sphere` (S5-3), `skew` (S7-1), `hue` (S7-2), `paper` (S9-2), `evolve` (S11-1), `vignette` (S11-3). **Their parameters are unchecked**: read each `.d.ts` in `node_modules/@remotion/effects/` before building, and if one cannot carry its meaning, fall back to plain SVG/CSS for that slide and record it here.
- **Build deviations (storyboard, 2026-12-09).** All seven effects carry their meaning as planned. `sphere` (S5-3) runs from 4.1 s to the s1 cue (about 8 s), following the cue rather than ~3 s. `vignette` (S11-3) closes in 5.5–8.5 s and lifts at about 10 s, not at "back" (17.6 s), to keep it to a few seconds; `c` stays gold. `hue` (S7-2) is applied only to the value cells. In S5-1 the counter counts to six facts but only the 12.7 s line ticks (five assert lines on screen). Error cards put a long caret label on its own row so it fits the card; S0-2 and S3-2 show the real `^` carets, not `---`. The F28/F31 error cards list each `assertion failed` with its source line but draw the carets only under the first. S9-3's `Option::clone` cycle and S11-1's shaft use the 0 → 1 → 2 right-leaning chain that inserting 0, 1, 2 really builds. The S12-1 contract card shows `insert`'s map line split over two rows. Small trees in S4 and S7-2 use made-up keys (12, 25, 15) and are labelled illustration. Nothing in the shared kit was changed; every new piece is in `src/motifs.tsx` or in the scene files (`TypePlate` in s6, `TrayScene` in s10, `CallGraph` in s5).
- **Order of work.** Motifs → scenes (grouped by section) → stills at each cue and each scene's end (`tools/stills.mjs`) → review against this outline (one moving idea at a time, nothing moving in the gaps, nothing in the top-right during the rings, no series wording) → render 1920×1080 → `meta.mjs` (chapters from the 13 sections, srt/vtt from the word times, thumbnail) → viewer entry beside the reveal.js deck, and a `VIDEO_INDEX.md` row.

## Appendix D: Decisions

- **On screen versus the old deck.**
  - The title band (S0.2) and the end card (S12.1) drop "Verified Rust · video 7 of 9" and show only the title.
  - The frosted pane that hid the tree from the client (S5.1) becomes the wall and the tree's long shadow; frosted glass is another video's device.
  - The red lightning bolt for a panic (S7.1) becomes a red *panic* mark and the `skew` lean; `lightning` is not in this video's allotment.
  - The seal "cracking" when `bad()` builds 5 with 7 (S6.1) becomes the checkpoint barrier closing; the seal cracks only once, in S7.1, where the tree is really caught half-changed.
  - S3.2's "gold arrow from the `forall` rows" becomes the two transparent sheets, which show *why* the hint matters (the right side would win the clash); the gold arrow stays as the closing touch.
  - S9.2's three bands with sockets become the carbon copies; the socket stays in S9.1 and S9.3.
  - The old deck's green/red stamps remain only as verdict colours.
- **Recorded lines checked against the standalone rule.** None breaks it. Noted:
  - F02 "This video builds one verified search tree …" and F03 "the rest of this video" refer to this video only.
  - F09 "the one-line bug from the opening" is a callback within the video.
  - F25 "the example keeps it simple" reads as "this example"; it doesn't point at a document.
  - F33 "Where that trust starts, and how a real project keeps it small, is a question of its own" names a question without promising a sequel. The screen adds nothing to it.
- **Changed for cross-video uniqueness:** S6-3 (the accordion fold became suckers pinched off a planter's stems) and S11-2 (the threads became plant labels in a seedbed); both keep their meaning and timing.
- **No scene transitions** from `@remotion/transitions`; scenes cut with the short gap, as in the deck.
- **Keys spoken as words, shown as digits**, as recorded.

## Appendix E: Coverage

| Frame | Slide | Old outline (Part 7) | Source pages | Main check file(s) |
|---|---|---|---|---|
| F01 | S0.1 | §7.1 | pp. 267–268 (map, tree); bug new | `00_plain_bst_bug.rs` |
| F02 | S0.2 | §7.1 | pp. 274–275 (`delete_rightmost`) | `06_draft_rightmost_bug.rs` |
| F03 | S1.1 | §7.2 | none (refresher) | `01_first_draft.rs` |
| F04 | S2.1 | §7.3 | pp. 267–268 | `01_first_draft.rs` |
| F05 | S2.2 | §7.3 | pp. 268–270 | `01_first_draft.rs` |
| F06 | S2.3 | §7.3 | pp. 270–271 | `01_first_draft.rs`, `a_wf_oneline.rs` |
| F07 | S3.1 | §7.4 | pp. 271–273 | `01_first_draft.rs` |
| F08 | S3.2 | §7.4 | pp. 272–273 | `02`, `02b` |
| F09 | S3.3 | §7.4 | pp. 273–275 | `06_draft_rightmost_bug.rs` |
| F10 | S3.4 | §7.4 | pp. 275–276 | `03_draft_get_noassert.rs` |
| F11 | S4.1 | §7.5 | pp. 276–279 | `01_first_draft.rs` |
| F12 | S4.2 | §7.5 | pp. 278–279 | `05_draft_getmut_nolink.rs` |
| F13 | S5.1 | §7.6 | pp. 279–280 | `01_first_draft.rs`, `31_draft_module_client.rs` |
| F14 | S5.2 | §7.6 | pp. 281–282 | `04_draft_callee_norequires.rs` |
| F15 | S5.3 | §7.6 | pp. 281–282 | `01_first_draft.rs` |
| F16 | S6.1 | §7.7 | pp. 281–283 | `10_type_inv.rs`, `13_ti_bad_tree.rs` |
| F17 | S6.2 | §7.7 | pp. 283–284 | `11_ti_get_nouse.rs` |
| F18 | S6.3 | §7.7 | pp. 284–285 | `10_type_inv.rs`, `30_ti_module_client.rs`, `30b` |
| F19 | S7.1 | §7.8 | pp. 284–287 | `12`, `12b`, `10_type_inv.rs` |
| F20 | S7.2 | §7.8 | pp. 287–289 | `14_ti_getmut_nounwind.rs` |
| F21 | S8.1 | §7.9 | pp. 290–292 | `20b_generic_trigger.rs` |
| F22 | S8.2 | §7.9 | pp. 292–293 | `20b_generic_trigger.rs` |
| F23 | S8.3 | §7.9 | pp. 293–295 | `21b_gen_get_u64style.rs` |
| F24 | S8.4 | §7.9 | pp. 293–295 | `21`, `21c` |
| F25 | S9.1 | §7.10 | pp. 296–298 | `20b_generic_trigger.rs` |
| F26 | S9.2 | §7.10 | pp. 298–300 | `22_gen_clone_weird_eq.rs` |
| F27 | S9.3 | §7.10 | pp. 300–301 | `23`, `24`, `28` |
| F28 | S10.1 | §7.11 | pp. 302–303 | `25_gen_vec_noresolve.rs` |
| F29 | S10.2 | §7.11 | pp. 303–304 | `20b_generic_trigger.rs` |
| F30 | S11.1 | §7.12 | pp. 304–305 | `40_resolved_axioms.rs`, `41` |
| F31 | S11.2 | §7.12 | pp. 305–306 | `27_gen_tree_two_lemmas.rs` |
| F32 | S11.3 | §7.12 | pp. 305–306 | `20b_generic_trigger.rs` |
| F33 | S12.1 | §7.13 | none (recap) | — |

Page numbers within each old-outline range are approximate to the page; the old outline gives only the ranges (§7.3 pp. 267–271 … §7.12 pp. 304–306). Not covered, as in the old outline: balancing strategies, the line-by-line bodies of `delete_from_optional` and `delete_rightmost`, the `Node`-level `get_mut` specs, the generic `insert`/`delete`/`get_mut` proofs, `HashMapWithView`, orders up to an equivalence, ordering-compatible `Clone` for keys, `strictly_cloned` by name, the issue link, the "safe API" remark, and the full listings themselves.

## Appendix F: Device ledger

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | Test beams over a dark field of inputs; the third tree assembles outside them | — |
| S0-2 | Split screen born; one bar sweeps the whole key axis | — |
| S1-1 | Four tiles, each a small working model run once | — |
| S2-1 | Node glyph built from its fields; nodes joined by `Box` hooks | — |
| S2-2 | Tables well up from the leaves and flow up like streams into the map | — |
| S2-3 | Plumb lines from each node to a key axis; crossing lines = broken rule | — |
| S3-1 | Contract line lifts off the card and lays under the change it names; find bar "0 matches" | — |
| S3-2 | Two transparent sheets, right on top: the hidden insert | — |
| S3-3 | Three case panels; the dotted walk "left once, then right" | — |
| S3-4 | `ensures result == e` contracts into `returns e`; lookup pointer on the key column | — |
| S4-1 | Arrow from old map into `r`, then a wire from the envelope back into a socket | — |
| S4-2 | Lamp and lead: unplugging the conjunct darkens the client's lamp | — |
| S5-1 | The map as the tree's shadow on a wall | `long-shadows` |
| S5-2 | Parcel whose *well-formed* tag falls off at the function boundary | — |
| S5-3 | Globe of all possible callers; grey line spreading through a call graph | `sphere` |
| S6-1 | Seal pressed on the type; checkpoint barrier at every door | — |
| S6-2 | Fact card lowered from the seal on a cord, on request | — |
| S6-3 | Grey suckers pinched off five stems in a planter; each stem keeps one lilac leaf | — |
| S7-1 | Tree knocked out of true by a panic; lifted onto a bench and put back | `skew` |
| S7-2 | Values cycle through every colour; keys and seal stay still | `hue` |
| S8-1 | Word-synced micro-diagrams for the four laws; three-position switch | — |
| S8-2 | Empty proof bodies fill with ticks; digits drain out of keys into blank tiles | — |
| S8-3 | Hint line transplanted from the `u64` tree into the generic branch | — |
| S8-4 | Fact cards that spark for integers and don't for `K`; the *suppose* bubble pops | — |
| S9-1 | Rolling dice of possible clone outputs, stopped by a socket | — |
| S9-2 | Carbon copy of each value type's clone contract | `paper` |
| S9-3 | The copy grows beside the tree node by node; the cycle closes into a ring | — |
| S10-1 | Lifeline with a last-use marker; stamp on the tray, not on the arrows | — |
| S10-2 | Pings from each mention to its element; the stamp hops, envelopes open | — |
| S11-1 | Stamp dropping through three gates, then down the tree as far as the induction reveals | `evolve` |
| S11-2 | Plant labels pushed in at the head of each seedbed row; row `c`'s label pulled up | — |
| S11-3 | Eye drawn in to `c` in every tuple | `vignette` |
| S12-1 | The final picture assembled piece by piece, standing on padlocked blocks | — |
