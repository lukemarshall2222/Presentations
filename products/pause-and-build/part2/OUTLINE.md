# Pause and Build · Part 2: One Tree, Every Type
### Binary search trees in C built three ways (integers only, a union of integers and strings, void pointers for any type), then weighed against each other, each question with four seconds to try it first

*Part 2 of the worked-problems series* Pause and Build. *Source: a set of four C programming problems on binary search trees and polymorphism that the user uploaded (6 pages). The set gives no answers: the worked answers are in this outline. Every program shown was compiled with clang (C11, `-Wall -Wextra -fsanitize=address,undefined`) and run, and every output on screen is copied from those runs (Appendix A). The parametric-type frame at the end was type-checked as an OCaml translation (no SML system is installed).*

*Format after `products/pause-and-trace/OUTLINE.md`. There is one animation per slide, written directly under each beat as an* Animation, slide … *block. Slide ids: `2·S0` (intro), `2·A` (Toolkit card A), `2·P1-Q2` (Problem 1's second question card), `2·P1-W3` (its third work frame), `2·S1` (outro).*

**Animation rules** (after `REMOTION_GUIDE.md` §11):
- **One moving idea per slide**, on the words the VO says. The cue words quoted in each block come from the drafted VO and get re-timed to the recorded words in the storyboard. Nothing is scheduled after a slide's last narrated word.
- **Pauses are still.** During each `<gap 4>` only the countdown ring (R2) moves. No question card shows or hints at its answer before the countdown ends; answer pictures start on the work frame.
- **No device twice** within this part, except the recurring elements below. Devices were checked against the outlines that cover nearby topics and must not be reused: *Pause and Trace*, *A Frame for Every Call*, *One Way In*, *Days Are Not Integers*, *Ten Percent Right*, *Hide What Will Change* and *Typed and Sewn*. The candidates that collided and were replaced are listed in Appendix B.
- **Invented pictures are labelled** *illustration*. Every value shown in an animation is one already in the slide's checked content.
- **Heavy effects** (`@remotion/effects`) are used once each, for one meaning, for a few seconds. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, CSS transforms).

**Recurring elements** (the only devices that repeat):
- **R1 question card.** Deals in with the tag *Problem k of 4 · part j of m*. Its text prints as it is read, then everything stops.
- **R2 countdown ring.** 4 s, top right; the only motion during a pause.
- **R3 question strip.** On the first work frame the card shrinks to a strip along the top.
- **R4 answer box and ✗.** The green answer box lands with a spring. A tempting wrong answer gets a red ✗ and its one-line reason.
- **R5 takeaway banner.** Slides up under the work on the takeaway sentence.
- **R6 Toolkit card.** A card whose rows print one per phrase. Each Toolkit card has its own device beside the rows.
- **R7 four-step strip** *Question → 4 s → Answer → In plain words*, in the intro only.
- **R8 inks.** Integer data teal, string data amber, untyped (`void *`) data grey; a function passed as an argument violet; anything the compiler rejects red.

**Heavy effects** (allotted to this part only):

| Effect | Slide | Meaning |
|---|---|---|
| `duotone` | 2·P1-W6 | the old tree and the new tree in two tones; shared subtrees carry both |
| `chromaticAberration` | 2·P2-W1 | one union's eight bytes seen as two members at once |
| `cylinder` | 2·P3-W3 | one compiled tree, three element types turning past it |
| `bevelAlpha` | 2·P4-W2 | the integer tree's shaped, checked function slot against the flat, unchecked slots |
| `pageTurn` | 2·P4-W4 | the integer design's copy of the whole code for every element type |
| `speckle` | 2·P4-W5 | an element corrupted behind the tree's back |

All six allotted effects are used.

- **One part, four problems, eight question cards.** The source's four problems have 4, 5, 4 and 1 sub-parts. Cards follow the source's grouping where parts are of one kind:
  - Problem 1: four cards (type, `member`, `insert`, `printtree`).
  - Problem 2: two cards (the union type; the tree type and its three functions, whose sub-parts change in the same mechanical way).
  - Problem 3: one card (type, three functions and tests together, as the source frames them as one rewrite).
  - Problem 4: one card (the critique).
- **Standalone.**
  - The screen and VO never say homework, assignment, exam, course, class, lecture, textbook, problem numbers from the source, page numbers, submission or grading.
  - They name no people or publications: the source's pointer to a set of C course notes and its author is dropped.
  - Problems are numbered within this part (*Problem 2 of 4*).
  - What the problems lean on from outside goes on Toolkit cards instead:
    - binary search trees and their invariant (A);
    - passing functions in C (B, using the source's own `afunction` example, verified);
    - unions (C);
    - `void *` and casts (D).
- **Source wording kept, lightly trimmed.** "Data object versus data representation" becomes "a property of the data, not of the C type"; the dictionary-ordered strings and the people-by-last-name third data type come from the source's own suggestions.
- **Test data** is invented and small:
  - integers 50, 30, 70, 20, 40, 60, 80, with 30 again;
  - strings pear, apple, plum, fig, with apple again;
  - four invented people: Rosa Moreno, Tom Quist, Ines Hale, Ben Abara.
- **Mono rules:**
  - JetBrains Mono for code; C11, no more than 12 lines of code on screen at once.
  - Use ⇒, never ⟹; write 1/2, never ½.
  - Use `≤ ≥ ≠` in prose and `<= >= !=` in code.
  - Say "void pointer" and "char pointer" in VO, but write `void *` and `char *` on screen.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~16.5 min. That is ~15:45 of drafted VO at 13.5 characters per second, plus 8 pauses × 4 s, plus 34 narrated slides × 0.6 s gaps (Appendix C). Earlier videos in this style rendered 10–25 % under their estimates, so the video will likely land between about 13 and 15 min. |
| **Assumed audience** | Students who know C's structs, pointers and `malloc` and have met binary search trees, practising how to make one data structure work for many element types in C. |
| **Promise** | Four problems, each in the same order: the question, four seconds to try it, the worked answer, and one line on why it works. |
| **One-line answer** | C gives you checked types or one copy of the code, not both: the integer tree is checked but single-purpose, the union is shared but closed and unchecked, and `void *` is open to any type but trusts every cast. |

### 0.1 Frames

| # | Slide | Content | Pause |
|---|---|---|---|
| 1 | 2·S0 | Intro | |
| 2 | 2·A | Toolkit: search trees | |
| 3 | 2·B | Toolkit: functions as arguments | |
| 4–5 | 2·P1-Q1, W1 | The tree type | ✓ |
| 6–8 | 2·P1-Q2, W2, W3 | `member`, and the ordering as a parameter | ✓ |
| 9–12 | 2·P1-Q3, W4, W5, W6 | `insert` without touching the old tree | ✓ |
| 13–14 | 2·P1-Q4, W7 | `printtree` | ✓ |
| 15 | 2·C | Toolkit: unions | |
| 16–17 | 2·P2-Q1, W1 | `StrorIntType` | ✓ |
| 18–21 | 2·P2-Q2, W2, W3, W4 | One tree for integers or strings | ✓ |
| 22 | 2·D | Toolkit: `void *` and casts | |
| 23–26 | 2·P3-Q1, W1, W2, W3 | Any element type | ✓ |
| 27–33 | 2·P4-Q1, W1–W6 | The critique | ✓ |
| 34 | 2·S1 | Outro | |

That is 34 narrated slides in total, with 8 pauses. Four takeaway lines are spoken inside their work frames.

### 0.2 Terminology (each said once, on the slide that introduces it)
- **Binary search tree:** empty, or a node with a value, a left subtree of smaller values and a right subtree of larger ones.
- **Data invariant:** a property every value of the structure must keep, such as the ordering, which the code maintains but the type cannot state.
- **Function pointer:** the address of a function, passed as an argument and called through.
- **Non-destructive insert:** returns a new tree and leaves the old one exactly as it was. **Sharing:** the new tree reuses the old one's unchanged subtrees. **Path copying:** only the nodes on the search path are rebuilt.
- **In-order walk:** left subtree, node, right subtree.
- **Union:** members share one block of storage as big as the largest member; nothing records which member was last written.
- **`void *`:** an address with no type. **Cast:** a promise to the compiler of what an address points to.
- **Parametric type:** a type with a type parameter, a tree of α, checked separately at each use.

---

## 2·S0. Intro (~25 s)
- Title card *Pause and Build: One Tree, Every Type*; the four-step strip.
  - VO: "Four problems about one data structure, the binary search tree, built in C three ways: for integers only, then for integers or strings, then for any type at all. Then we'll weigh the three against each other. For each question, you get four seconds of quiet. Pause the video, try it, and then we'll build it together."

*Animation, slide 2·S0 · One Tree, Every Type*
- The title sets in. Below it hangs a small **mobile**: one horizontal rod on a string, two shorter rods hanging from its ends. Four cards dangle from the lower rods, face-down: a four-leaf tree, left to right.
- On "four seconds of quiet" the second card turns face up: *4 s* with a small static ring. On "Pause the video, try it" the first turns: *Question*. On "build it together" the third and fourth turn: *Answer*, *In plain words*.
- The mobile sways once as each card turns, then settles. Read left to right, an in-order reading, the cards give the four-step strip (R7).
- End state: the title, with the balanced mobile beneath it; nothing moves after "together".

## 2·A. Toolkit: search trees (~35 s)
- Card rows:
  1. **A binary search tree** is empty, or a node: a value, a left subtree, a right subtree.
  2. **The rule:** everything in the left subtree is smaller than the node; everything in the right is larger.
  3. **Search:** compare with the node; go left or right; each comparison discards a whole subtree.
  4. **In order** (left, node, right), the values come out sorted.
  5. **The rule is a property of the data, not of the C type:** an invariant the code must keep.
  - VO: "A quick toolkit. A binary search tree is either empty, or a node holding a value and two subtrees, where everything on the left is smaller and everything on the right is larger. To look for a value, compare it with the node and go left or right; each comparison throws away a whole subtree. Read the tree in order, left, node, right, and the values come out sorted. And that ordering rule is a property of the data, not of the C type: it's an invariant the code has to keep."

*Animation, slide 2·A · Toolkit: search trees*
- Beside the Toolkit card (R6), the tree 50 / 30, 70 / 20, 40 is drawn as a **peg board**: each node a round peg, the edges faint guide rails between them, open slots under the bottom row.
- On "compare it with the node and go left or right", a teal token marked `40` drops onto the top peg. It glances off to the left of `50`, off the right of `30`, and comes to rest on `40`, with a small *40 > 30* flash at each bounce.
- On "throws away a whole subtree", everything on the side the token didn't take dims, one region per bounce: the `70` side first, then the `20` slot.
- On "an invariant the code has to keep", a thin dashed rule draws under the board, labelled *left < node < right: kept by the code, not by the type*. End state: the board with its token at rest, and the rule.

## 2·B. Toolkit: functions as arguments (~30 s)
- Card rows, with the code:
```c
typedef int (*RelFn)(int, int);           /* pointer to a function */
int lss(int a, int b) { return a < b; }
int afunction(int a, int b, RelFn cmp) { return (*cmp)(a, b); }

afunction(3, 5, &lss)    /* 1 */
afunction(5, 3, &lss)    /* 0 */
```
  - VO: "Second: functions as arguments. C passes a function by passing a pointer to it. A typedef names the pointer type: RelFn points to a function from two ints to an int. Pass ampersand l-s-s, call through it with star c-m-p, and afunction of three and five gives one, of five and three, zero. Hand it a different function, and the same code does something different."

*Animation, slide 2·B · Toolkit: functions as arguments*
- `afunction` is drawn as a small console block with a labelled **cartridge slot** marked `cmp`. A violet cartridge labelled `lss` (R8) sits beside it.
- On "Pass ampersand l-s-s" the cartridge slides into the slot and clicks home. On "three and five gives one" the inputs `3, 5` enter the console's left side and `1` appears at its right, then `5, 3` and `0`, each pair printed beside the code lines.
- On "a different function" the cartridge ejects a little way and a second, unlabelled violet cartridge rises behind it, shown only as an outline (*illustration*).
- End state: the console, the `lss` cartridge half out, the two results printed.

## Problem 1. An integer tree, four parts (~5 min) *[source Problem 1]*

**2·P1.Q1**
- Card: *An integer binary search tree is empty, or a root holding an integer, a left subtree whose elements are all smaller, and a right subtree whose elements are all larger. Using structures and pointers, declare a C type for these trees.*
  - VO: "Problem one has four parts. First: an integer binary search tree is empty, or a root holding an integer, with a left subtree of smaller elements and a right subtree of larger ones. Using structures and pointers, declare a C type for these trees. Pause the video and try it." `<gap 4>`

*Animation, slide 2·P1-Q1 · Q: the tree type*
- R1: the card deals in, tagged *Problem 1 of 4 · part 1 of 4*; its text prints as read; "structures and pointers" settles in teal. Then everything stops, and only R2 runs for 4 s.

**2·P1.W1: the type**
```c
typedef struct Node {
  int val;
  struct Node *left, *right;
} Node;
typedef Node *Tree;                 /* NULL is the empty tree */

typedef int  (*RelFn)(int, int);    /* equality, ordering */
typedef void (*PrintFn)(int);       /* prints one element */
```
- Green box: **A node is an integer and two pointers; a tree is a pointer to its root; `NULL` is the empty tree.** Below it, in grey: *The ordering is not in the type. It is a data invariant that `insert` must keep.*
  - VO: "A node is a structure: the integer, and two pointers to nodes, one for each subtree. The tree is just a pointer to its root, and the null pointer is the empty tree. While we're here, name the two function types we'll need: a relation on two ints, and a printer for one. Now notice what the type can't say: that everything on the left is smaller. No C declaration can express that. It's an invariant of the data, and insert is the code that has to keep it."

*Animation, slide 2·P1-W1 · W: the type*
- R3: the card shrinks to the strip. A plain teal circle labelled *a node* sits left of the code.
- On "A node is a structure" an **x-ray** pass sweeps down over the circle, a bright horizontal band moving top to bottom. Where it passes, the circle shows its insides: three compartments, `val` | `left` | `right`. The two pointer compartments sprout short arrows to two smaller circles below.
- As the sweep passes, the struct lines print in step with the compartments it reveals.
- On "the null pointer is the empty tree" the right-hand arrow ends in a small grounded bar labelled `NULL`.
- On "what the type can't say", the x-ray sweeps once more. This time it finds nothing labelled *ordering* inside the node: a grey *?* hangs where the band passes. Then the grey note under the box prints.

**2·P1.Q2**
- Card: *Write `member(tree, value, eq, lt)`, which reports whether `value` appears in the tree. The equality test and the ordering are passed in as functions, so the same code works for a tree ordered by "less than" or by "greater than". Pass the equality in even though, for integers, it seems unnecessary.*
  - VO: "Part two. Write member: given a tree, a value, an equality function and an ordering function, report whether the value is in the tree. The relations are parameters because the same code should work for a tree ordered by less-than or by greater-than. Your turn." `<gap 4>`

*Animation, slide 2·P1-Q2 · Q: member*
- R1, tagged *part 2 of 4*. As "an equality function and an ordering function" is read, the two names `eq` and `lt` in the card's signature take the violet function ink (R8). Then stillness and R2.

**2·P1.W2: member**
```c
int member(Tree t, int v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}
```
- Run, on the tree built from 50, 30, 70, 20, 40, 60, 80 (and 30 again, ignored):
```
member 40: 1, member 45: 0
member in empty tree: 0
```
- Green box: **Compare, then step left or right; reaching `NULL` means not found.**
  - VO: "Start at the root. If the value equals the node's value, by the equality we were given, the answer is yes. Otherwise ask the ordering: if the value comes before the node's, go left; if not, go right. Fall off the bottom into a null pointer, and the answer is no. In the tree built from fifty, thirty, seventy, twenty, forty, sixty and eighty, member finds forty in three steps and doesn't find forty-five; and the empty tree contains nothing."

*Animation, slide 2·P1-W2 · W: member*
- The seven-node tree is drawn beside the code, values in teal.
- On "Start at the root", a **trail of footprints** begins at `50`. On "go left" it steps down the edge to `30`; on "if not, go right" it steps to `40`. On "finds forty" the footprints stop on the node, a teal ring closes round `40`, and `member 40: 1` prints.
- The footprints fade, and on "doesn't find forty-five" a second trail sets out: `50`, `30`, `40`, then on past `40`'s right edge, where the trail stops at a short broken ledge labelled `NULL`. `member 45: 0` prints.
- Each footprint lands as the matching code line pulses: the `if` on each node, the `?:` on each step. The empty-tree line prints last, with no trail at all.

**2·P1.W3: the ordering is a parameter**
- The same insert and printtree, given `gtr` (`a > b`) in place of `lss`:
```
ascending:  20 30 40 50 60 70 80
descending: 80 70 60 50 40 30 20
```
- Grey note: *Search a tree with the ordering it was built with; nothing checks this.*
  - VO: "Now hand the very same code greater-than instead of less-than. The tree comes out as a mirror image, larger values on the left, and an in-order walk prints eighty down to twenty. One rule to keep: search a tree with the same ordering it was built with. Nothing in the code checks that; it's the caller's promise."

*Animation, slide 2·P1-W3 · W: ordering as a parameter*
- The seven-node tree stands with a thin vertical **hinge** line drawn through `50`, like a door's spine.
- On "greater-than instead of less-than" the label `lss` beside the tree swaps for `gtr` in violet. The whole tree swings on the hinge (a 3D `rotateY` through 180°, perspective on) and settles as its mirror image: `70` on the left, `30` on the right, every node's value still reading upright.
- On "eighty down to twenty" the descending line prints under the ascending one.
- On "the caller's promise" the hinge line becomes a dashed grey seam with the note beside it.

**2·P1.Q3**
- Card: *Write `insert(tree, value, eq, lt)`, which returns the tree with `value` added. It must not change any part of the tree it is given, though it may reuse parts of it. If `value` is already in the tree, return the original tree.*
  - VO: "Part three: insert. Return the tree with the value added, without changing any part of the tree you were given, though you may reuse its parts. And if the value is already there, return the original tree. Try it." `<gap 4>`

*Animation, slide 2·P1-Q3 · Q: insert*
- R1, tagged *part 3 of 4*. "must not change any part" underlines itself in a thin red line as it's read, the one constraint that shapes the answer. Then stillness and R2.

**2·P1.W4: the tempting version** (R4 ✗)
```c
Tree insert_destructive(Tree t, int v, RelFn eq, RelFn lt) {
  if (t == NULL) return mknode(v, NULL, NULL);
  if ((*eq)(v, t->val)) return t;
  if ((*lt)(v, t->val)) t->left  = insert_destructive(t->left,  v, eq, lt);
  else                  t->right = insert_destructive(t->right, v, eq, lt);
  return t;
}
```
- Run: a variable `keep` holds the tree before the insert:
```
destructive insert 45: the tree we kept had 7 nodes, now has 8
```
- Red ✗: **Rewires the tree it was given: anyone else holding it sees the change.**
  - VO: "The tempting version reaches into the tree and rewires a child pointer. It returns the right tree, but look at the cost. Suppose someone kept a pointer to the tree before the insert, in a variable called keep. It had seven nodes. After inserting forty-five, keep has eight. Their tree changed underneath them, which is exactly what we were told not to allow."

*Animation, slide 2·P1-W4 · W: the tempting version*
- Beside the code, a small **split-flap counter** labelled `count(keep)` reads `7`. Two pointer arrows, `t` and `keep`, point at the same root.
- On "rewires a child pointer" the `t->right = …` line flashes, and in the tree drawing `40`'s right edge, previously empty, gains a new node `45`.
- On "keep has eight" the counter's flaps clatter over from `7` to `8`.
- On "changed underneath them" the `keep` arrow turns red. The R4 ✗ lands on the code with its reason.

**2·P1.W5: copy only the path**
```c
Tree insert(Tree t, int v, RelFn eq, RelFn lt) {
  if (t == NULL) return mknode(v, NULL, NULL);
  if ((*eq)(v, t->val)) return t;                 /* already there */
  if ((*lt)(v, t->val)) {
    Tree l = insert(t->left, v, eq, lt);
    return l == t->left ? t : mknode(t->val, l, t->right);
  } else {
    Tree r = insert(t->right, v, eq, lt);
    return r == t->right ? t : mknode(t->val, t->left, r);
  }
}
```
- Small grey line under the code: *`mknode(v, l, r)` mallocs a node holding `v`, `l`, `r`.*
  - VO: "The fix is to copy only what has to change. To insert on the left, insert into the left subtree recursively, then build a new node with the same value, the new left subtree, and the old right subtree, shared and untouched. One more test matters: if the recursive call hands back the very same subtree, nothing changed below, so return the original node rather than a copy. That's how inserting a value that's already there gives back the original tree."

*Animation, slide 2·P1-W5 · W: copy only the path*
- The seven-node tree, its edges in soft grey. On "insert into the left subtree recursively", the edges of the search path for `45`, `50 → 30 → 40`, **light up** one after another in amber, like a lit path through a dark garden; the rest of the tree stays dim.
- On "the old right subtree, shared and untouched", the `70` subtree takes a calm teal outline, and the `mknode(t->val, l, t->right)` text pulses on `t->right`.
- On "the very same subtree", the `l == t->left ? t :` fragment lights. The lit path dims back to grey from the bottom up, showing the case where nothing changed and nothing is rebuilt.
- End state: the code, the tree, the shared `70` subtree outlined.

**2·P1.W6: what insert builds**
- Run:
```
insert 45 into 7-node tree: 4 allocations (path 50,30,40 copied + new 45); old tree 7 nodes, new 8
after insert 45, old: 20 30 40 50 60 70 80
after insert 45, new: 20 30 40 45 50 60 70 80
shared right subtree: yes; root copied: yes
insert 40 again returns original tree: yes      (0 allocations)
```
- Green box: **`insert` copies the search path (3 nodes), adds 1, and shares the rest; the old tree is unchanged.**
- **T:** *Pass the relations in, copy only the search path, and keep the ordering as an invariant the code maintains, since the type can't know it.*
  - VO: "Here's inserting forty-five. The search path runs fifty, thirty, forty, so those three nodes are copied, and one new node is made for forty-five: four allocations in all. Everything else, the whole seventy subtree and the twenty, is shared between the old tree and the new. The old tree still prints seven values; the new one prints eight. Insert forty again, and you get back the very same pointer, with no allocation at all."
  - Takeaway VO: "Pass the relations in, copy only the search path, and the ordering stays an invariant the code keeps."

*Animation, slide 2·P1-W6 · W: what insert builds* · **heavy effect `duotone`**
- Two roots side by side, `old` and `new`, with every node drawn once. The new root `50′` and its copies `30′`, `40′` sit beside the old ones; the new `45` hangs under `40′`. The arrows from `50′` and `30′` reach across into the old tree's `70` subtree and `20`.
- On "those three nodes are copied", `duotone` maps the whole drawing to two tones for about 3 s: everything reachable only from `old` in deep blue, only from `new` in amber. The shared nodes, reachable from both, render in a split two-tone fill, half blue and half amber. Three and a half nodes of amber against a mostly shared tree is the cost of persistence.
- On "four allocations" a small `+4` lands beside the amber nodes; on "the old tree still prints seven" the two print lines set under their roots. The effect releases.
- On "the very same pointer" a third arrow `insert(t, 40)` curves back onto the `old` root itself, with `+0` beside it.
- R4 box lands; R5 banner on the takeaway.

**2·P1.Q4**
- Card: *Write `printtree(tree, print)`, which prints the elements by an in-order walk: left subtree, then the node, then the right subtree. Pass in the function that prints one element.*
  - VO: "Last part: printtree. Print the elements with an in-order walk, left subtree, then the node, then the right subtree, and pass in the function that prints one element. Your turn." `<gap 4>`

*Animation, slide 2·P1-Q4 · Q: printtree*
- R1, tagged *part 4 of 4*; the three words "left", "node", "right" print slightly spaced, as three beats. Then stillness and R2.

**2·P1.W7: printtree**
```c
void printtree(Tree t, PrintFn pr) {
  if (t == NULL) return;
  printtree(t->left, pr);
  (*pr)(t->val);
  printtree(t->right, pr);
}
static void pri(int a) { printf("%d ", a); }
```
- Run: `ascending:  20 30 40 50 60 70 80`
- Green box: **Left, node, right; the walk never needs to know what an element is.**
  - VO: "Three lines of recursion: the left subtree, then the node through the print function, then the right subtree. For a tree ordered by less-than, that's ascending: twenty up to eighty. And because printing one element is a parameter, the walk never needs to know what an element is. That will pay off very soon."

*Animation, slide 2·P1-W7 · W: printtree*
- The seven-node tree drawn above a horizontal baseline. On "the left subtree, then the node", each node drops a thin **plumb line** straight down to the baseline, the leftmost first.
- Each node's value slides down its line to the baseline as the walk reaches it, `20`, `30`, `40`, `50`, …, `80`. The line under each node lights as `(*pr)(t->val)` pulses. The in-order sequence is the tree's shadow on the floor: left-to-right position is sorted order.
- On "never needs to know what an element is", the values on the baseline lose their teal for a moment and become blank grey chips, then return. The walk would place any element the same way.

## 2·C. Toolkit: unions (~25 s)
- Card rows:
  1. **A union's members share one block of storage**, as big as its largest member.
  2. **Write one member, read another,** and the same bytes are reinterpreted.
  3. **Nothing records which member was written last.** The program has to know.
  - VO: "Before problem two, the union. A union declares several members that share one piece of storage, as big as its biggest member. Write one member and read another, and the same bytes are simply reinterpreted. And nothing records which member was written last: the program has to know."

*Animation, slide 2·C · Toolkit: unions*
- Beside the Toolkit card, a **reversible sign board** on a pivot: one face shows a teal number, the other an amber word (both *illustration*). There is no arrow, light or tag on the frame to say which face is meant.
- On "share one piece of storage" the board flips once, number to word, on its pivot: one board, two faces. On "the same bytes are simply reinterpreted" it flips back.
- On "nothing records which member", an empty bracket on the frame, where a label would go, outlines itself in dashed grey and stays empty.

## Problem 2. One tree for integers or strings (~3 min) *[source Problem 2]*

**2·P2.Q1**
- Card: *Trees can hold strings too, ordered as in a dictionary. Using a union, define a single type, `StrorIntType`, that can hold either an integer or a string.*
  - VO: "Problem two. Search trees can hold strings too, ordered as in a dictionary. First part: using a union, define a single type, called StrorIntType, that can hold either an integer or a string. Try it." `<gap 4>`

*Animation, slide 2·P2-Q1 · Q: the union type*
- R1, tagged *Problem 2 of 4 · part 1 of 2*; "an integer" settles teal and "a string" amber. Then stillness and R2.

**2·P2.W1: StrorIntType**
```c
typedef union {
  int   i;      /* an integer */
  char *s;      /* a string: the address of its first character */
} StrorIntType;
```
- Run: `sizeof(int)=4 sizeof(char*)=8 sizeof(StrorIntType)=8`
- Green box: **Two members sharing eight bytes; the characters live elsewhere, and the union does not say which member it holds.**
  - VO: "Two members: an int, and a char pointer, which is how C holds a string, as the address of its first character. The union is as big as its larger member. On this machine the int is four bytes and the pointer eight, so the union is eight. The characters themselves aren't inside the union; only their address is. And the union doesn't say which of the two it's holding."

*Animation, slide 2·P2-W1 · W: StrorIntType* · **heavy effect `chromaticAberration`**
- A row of eight byte cells, labelled `StrorIntType`. A teal bracket marked `i` covers the first four; an amber bracket marked `s` covers all eight, with a short arrow from `s` off to a separate strip of characters (*illustration*).
- On "the union is eight", the size line prints under the cells.
- On "doesn't say which of the two", `chromaticAberration` splits the eight cells for about 2 s into two offset colour fringes, a teal ghost labelled `.i` and an amber ghost labelled `.s`: one set of bytes, two readings, neither marked as the true one. The fringes then rejoin into the single row.

**2·P2.Q2**
- Card: *Using `StrorIntType`, declare a type for integer or string binary search trees. Rewrite `member`, `insert` and `printtree` for it, with the same arguments as before. Any one tree holds only one kind of data, and whoever supplies the tree also supplies equality, ordering and printing functions that work on `StrorIntType` and suit its data.*
  - VO: "Part two: using StrorIntType, declare a tree type that can hold integer trees or string trees, and rewrite member, insert and printtree for it, with the same arguments as before. Any one tree holds one kind of data, and whoever supplies the tree also supplies the right functions for it. Your turn." `<gap 4>`

*Animation, slide 2·P2-Q2 · Q: one tree for both*
- R1, tagged *part 2 of 2*; "the same arguments as before" prints with a small `4` badge beside it. Then stillness and R2.

**2·P2.W2: only the types change**
```c
typedef struct Node { StrorIntType val; struct Node *left, *right; } Node;
typedef Node *Tree;
typedef int  (*RelFn)(StrorIntType, StrorIntType);
typedef void (*PrintFn)(StrorIntType);

int member(Tree t, StrorIntType v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}
```
- Grey line: *`insert` and `printtree`: the same bodies as before; only the types change.*
  - VO: "Set the new code beside the old, and almost nothing moves. The node's value becomes a StrorIntType. The relation type and the printer take StrorIntType arguments. Member's value parameter changes type. The bodies are identical, and insert and printtree change in exactly the same way: the whole difference is in the types."

*Animation, slide 2·P2-W2 · W: only the types change*
- A **spot-the-difference** layout: Problem 1's `member` (dim, small, on the left) and the new code (full size, on the right), aligned line for line.
- On "becomes a StrorIntType", a red-pencil circle draws round `StrorIntType` in the node line, then the matching `int` on the left gets its own circle. On "take StrorIntType arguments" two more pairs are circled; on "changes type" the fourth.
- On "The bodies are identical", a light sweep runs down the bodies of both versions together and finds nothing to circle. A small tally *4 differences, all types* sets at the bottom.

**2·P2.W3: the type knowledge moves to the caller**
```c
static int eqi(StrorIntType a, StrorIntType b) { return a.i == b.i; }
static int lti(StrorIntType a, StrorIntType b) { return a.i <  b.i; }
static int eqs(StrorIntType a, StrorIntType b) { return strcmp(a.s, b.s) == 0; }
static int lts(StrorIntType a, StrorIntType b) { return strcmp(a.s, b.s) <  0; }
static void pri(StrorIntType a) { printf("%d ", a.i); }
static void prs(StrorIntType a) { printf("%s ", a.s); }
```
- Run (strings inserted: pear, apple, plum, fig, apple):
```
ints:    20 30 40 50 70  member 40: 1
strings: apple fig pear plum  member fig: 1, kiwi: 0
```
- Green box: **One tree type, one copy of the code; the caller's functions pick the member, `.i` or `.s`.**
  - VO: "The knowledge of the type moves into the functions the caller supplies. An integer tree comes with relations that read the i member. A string tree comes with relations that read s and compare with strcmp. Run it. The integers print twenty, thirty, forty, fifty, seventy. The strings, inserted as pear, apple, plum, fig and apple again, print apple, fig, pear, plum, with the second apple ignored. Fig is found; kiwi isn't."

*Animation, slide 2·P2-W3 · W: knowledge moves to the caller*
- Two small trees, one teal (ints) and one amber (strings), each with a **key ring** hanging from its root: three keys on the teal ring stamped `eqi`, `lti`, `pri`, and three on the amber ring stamped `eqs`, `lts`, `prs`.
- On "relations that read the i member" the teal keys glint and the `.i` in their code lines highlights; on "read s and compare with strcmp" the amber keys glint and `.s` / `strcmp` highlight.
- On "Run it" the output lines print under their trees. On "the second apple ignored", a ghost `apple` chip bounces off the amber root's existing `apple` and fades.
- End state: two trees, each with its own ring, the outputs under them.

**2·P2.W4: what the compiler lets through**
```c
member(ti, S("fig"), &eqs, &lts);        /* an int tree, string relations  */
ti = insert(ti, S("kiwi"), &eqi, &lti);  /* a string put into an int tree  */
```
```
$ clang -std=c11 -Wall -Wextra -c probe.c
                                          (0 errors, 0 warnings)
```
- Grey note: *Run, the first line hands an integer to `strcmp` as if it were an address: undefined behaviour (not run).*
- Green box: **The compiler cannot tell an integer tree from a string tree: choosing the right functions is the caller's unchecked promise.**
- **T:** *A union buys one copy of the code for a fixed list of types, and pays for it in checking.*
  - VO: "But look at what the compiler accepts. Search the integer tree with the string relations. Put a string into the integer tree. Both lines compile with every warning turned on: zero errors, zero warnings. Run the first, and strcmp is handed an integer as if it were an address. The union makes every element look alike to the compiler, so it can no longer tell a string tree from an integer one."
  - Takeaway VO: "A union buys one copy of the code for a fixed list of types, and pays for it in checking."

*Animation, slide 2·P2-W4 · W: what goes unchecked*
- In front of the code stands a **turnstile** labelled *compiler*. On "Search the integer tree with the string relations", the amber `eqs` and `lts` key-shapes walk up to it and it spins them straight through with a soft click. On "Put a string into the integer tree", an amber `kiwi` chip passes through the same way.
- A small display above the turnstile counts *rejected: 0* and never changes; on "zero errors, zero warnings" it pulses once.
- On "as if it were an address", the teal integer inside the tree flashes red where `strcmp` would read it (*illustration*, not run).
- R4 box lands; R5 banner on the takeaway.

## 2·D. Toolkit: `void *` and casts (~25 s)
- Card rows:
  1. **`void *` is an address with no type.** Any object's address converts to it and back.
  2. **To use what it points to,** cast it back first: `*(const int *)p`.
  3. **The compiler takes the cast on trust.**
  - VO: "One more tool. A void pointer is an address with no type attached. Any object's address converts to void star and back again. Before you use what it points to, you cast it back to its real type, and the compiler simply takes your word for it."

*Animation, slide 2·D · Toolkit: void * and casts*
- Beside the card, a plain grey **envelope** with only an address on its face, `0x…` (*illustration*). Its contents are hidden.
- On "converts to void star", a teal integer card and an amber word card each slide into an identical grey envelope: from outside, the two envelopes can't be told apart.
- On "cast it back", a violet hand-lettered word `int` is written across one envelope's flap and the envelope opens, showing the teal card.
- On "takes your word for it", the second envelope is lettered `int` too and opens, showing the amber word card under the `int` label: the mismatch goes unchallenged (*illustration*).

## Problem 3. Any element type (~2.5 min) *[source Problem 3]*

**2·P3.Q1**
- Card: *Now suppose the element types are not known in advance: you are writing a library, and its users will choose their own. Declare a tree type for elements of any type, rewrite `member`, `insert` and `printtree` for it, and test them with integers, strings and one more kind of data. Hint: make every element the same size, and forget its type.*
  - VO: "Problem three. Now suppose we don't know the element types in advance: we're writing a library, and its users will pick their own. Declare a tree type for elements of any type, rewrite member, insert and printtree for it, and test them with integers, strings and one more kind of data. Hint: make every element the same size, and forget its type. Try it." `<gap 4>`

*Animation, slide 2·P3-Q1 · Q: any element type*
- R1, tagged *Problem 3 of 4*. The hint prints last, in a slightly smaller grey line: *same size, and forget its type*. Then stillness and R2.

**2·P3.W1: every element becomes an address**
```c
typedef struct Node { void *val; struct Node *left, *right; } Node;
typedef Node *Tree;
typedef int  (*RelFn)(const void *, const void *);
typedef void (*PrintFn)(const void *);

int member(Tree t, const void *v, RelFn eq, RelFn lt) {
  while (t != NULL) {
    if ((*eq)(v, t->val)) return 1;
    t = (*lt)(v, t->val) ? t->left : t->right;
  }
  return 0;
}
```
- Grey line: *`insert` and `printtree`: the same bodies again, with `void *` values.*
- Green box: **The node stores a `void *`: every element is one address wide and of no known type. The objects stay wherever the caller put them.**
  - VO: "Make every element a pointer. A void pointer is the same size whatever it points to, and it has forgotten what that was. So the node holds a void pointer, the relations take two const void pointers, and the printer takes one. Member's body is unchanged once more, and so are insert's and printtree's. The tree now stores addresses; the objects themselves stay wherever the caller put them."

*Animation, slide 2·P3-W1 · W: every element becomes an address*
- To the left of the code, three different-sized objects wait in a queue at a **coat check** counter: a small teal integer, a long amber word ribbon, and a grey person card reading *first · last*.
- On "the same size whatever it points to", each object is handed across the counter in turn and a grey numbered ticket of one fixed width comes back. Each ticket is a `void *`, and all three are identical in size and colour. The objects stay on the rack behind the counter.
- On "the node holds a void pointer", the three tickets slide into the `val` slots of three small nodes, and the `void *val` line highlights.
- On "stay wherever the caller put them", a faint line runs from each ticket back to its object on the rack.

**2·P3.W2: the caller's functions cast**
```c
static int lti(const void *a, const void *b)
  { return *(const int *)a < *(const int *)b; }
static int lts(const void *a, const void *b)
  { return strcmp((const char *)a, (const char *)b) < 0; }

typedef struct { char *first, *last; } Person;
static int ltp(const void *a, const void *b)
  { return strcmp(((const Person *)a)->last, ((const Person *)b)->last) < 0; }
```
- Grey line: *Equality is written the same way: `==`, and `strcmp(…) == 0`.*
  - VO: "The casting happens in the caller's functions, which know the real type. An integer relation casts both pointers to pointers to int and compares what they point at. A string relation casts to char pointers and calls strcmp. And for the third kind of data, a person with a first and a last name, the relation casts to a person pointer and compares the last names. The equalities are written the same way."

*Animation, slide 2·P3-W2 · W: the caller's functions cast*
- Each relation gets a small **periscope** drawn beside it, whose upper lens is labelled with its cast: `(const int *)`, `(const char *)`, `(const Person *)`.
- On "casts both pointers to pointers to int", the first periscope rises over a grey ticket and its eyepiece shows the teal `40` beneath (a value from the int test). On "casts to char pointers", the second shows the amber `fig`. On "compares the last names", the third shows a person card with only *last: Hale* lit.
- Each periscope lowers as its line finishes; end state: three periscopes parked beside their three relations.

**2·P3.W3: one tree, three runs**
- Run:
```
ints:    20 30 40 50 70  member 40: 1, 45: 0
strings: apple fig pear plum  member fig: 1
people:  Ben Abara; Ines Hale; Rosa Moreno; Tom Quist;  member Hale: 1
```
- Grey note: *The integers are inserted as `&nums[k]`, addresses of the caller's array; the search for Hale uses a person with first name `?`.*
- Green box: **One compiled tree, any element type: the type lives only in the functions the caller passes.**
- **T:** *A `void *` makes every element the same size and forgets its type; the caller's functions remember it, and every cast is taken on trust.*
  - VO: "One compiled tree, three runs. Integers, given as the addresses of an array's elements: twenty, thirty, forty, fifty, seventy; forty found, forty-five not. Strings: apple, fig, pear, plum. And people, ordered by last name: Ben Abara, Ines Hale, Rosa Moreno, Tom Quist; a search for Hale, with any first name at all, finds her."
  - Takeaway VO: "A void pointer makes every element the same size and forgets its type. The caller's functions remember it, and every cast is taken on trust."

*Animation, slide 2·P3-W3 · W: one tree, three runs* · **heavy effect `cylinder`**
- On the left, a fixed panel shows the compiled tree code, a single block labelled *one copy*. On the right, a three-faced **prism** shows one run's output per face.
- On "Integers", the prism shows the teal face: the integer output and a small teal tree. On "Strings", `cylinder` wraps the panel round a vertical axis for about 1.5 s and turns it to the amber face. On "And people", it turns again to the grey people face.
- The code panel on the left never moves during the turns.
- On "finds her", `Ines Hale` lights in the people line. R4 box lands; R5 banner on the takeaway.

## Problem 4. Weigh the three (~4 min) *[source Problem 4]*

**2·P4.Q1**
- Card: *You now have three designs for binary search trees in C: one type per element type, a union, and `void *`. Critique them. Consider flexibility, generality, efficiency in space and time, type safety, and anything else that matters.*
  - VO: "Problem four. You now have three designs: one type per element type, a union, and void pointers. Critique them: flexibility, generality, efficiency in space and time, type safety, and anything else that matters. Try it." `<gap 4>`

*Animation, slide 2·P4-Q1 · Q: the critique*
- R1, tagged *Problem 4 of 4*. The three design names print as three short chips in teal, teal-and-amber, and grey. Then stillness and R2.

**2·P4.W1: the scorecard**

| | Integer tree | Union tree | `void *` tree |
|---|---|---|---|
| Type safety | relations checked | unchecked | unchecked |
| Element types | one | a fixed list | any |
| New element type | copy all the code | edit the union, recompile | nothing to change |
| Element stored | the value, in the node | the union, in the node | an address; the object elsewhere |
| Owns its elements | yes | integers yes, strings no | no |
| Reaching an element | direct | direct | one more pointer |

- Green box: **The more element types a design covers, the less the compiler checks.**
  - VO: "Here's the scorecard, and then the evidence row by row. The integer tree is the most checked and the least general. The union covers a fixed list of types. And the void pointer tree covers any type at all, with the least checking. Every row trades one of those against another."

*Animation, slide 2·P4-W1 · W: the scorecard*
- A three-column **scorecard** builds, one column per design, its header chip carried down from the question card.
- On "the most checked and the least general", the integer column's cells fill top to bottom; on "a fixed list of types" the union column fills; on "any type at all" the `void *` column fills.
- On "Every row trades", a thin diagonal line draws from the top-left cell (checked) to the bottom-right (any type), the trade the green box states.

**2·P4.W2: type safety**
```
int tree,    string relations:  2 errors   incompatible function pointer types
union tree,  string relations:  0 errors, 0 warnings
void * tree, string relations:  0 errors, 0 warnings
```
- Green box: **Only the integer tree's types catch a wrong function. In the other two, correctness rests on the caller's choice, and both can end up holding two kinds of data in one tree.**
  - VO: "Type safety first. Hand the integer tree a string comparison, and the compiler stops you: two errors, incompatible function pointer types. Do the same to the union tree or the void pointer tree, and it compiles cleanly, with zero warnings. In the first design, every function's type is checked. In the other two, correctness rests on the caller picking the right functions, and nothing checks the pick. Both can even end up holding two kinds of data in one tree."

*Animation, slide 2·P4-W2 · W: type safety* · **heavy effect `bevelAlpha`**
- Three slots, one under each column, each with a violet function-shaped piece hovering above. On "the compiler stops you", `bevelAlpha` raises the integer tree's slot into a deep, bevelled shape for about 2.5 s: a keyed outline that only an `(int, int)` relation fits. The string-shaped piece bumps against its edge and bounces off, with a red `2 errors`.
- On "compiles cleanly", the other two slots stay flat, unbevelled openings, and the same string piece drops straight into each: `0 warnings` under both.
- On "two kinds of data in one tree", a teal chip and an amber chip settle side by side in the union column's small tree.

**2·P4.W3: space and time**
```
sizeof(Node) = 24   sizeof(UNode) = 24   sizeof(GNode) = 24 (+ the element, stored separately)
```
- Points, one per line:
  - All three nodes are 24 bytes on this 64-bit machine. The integer node's padding (4 bytes of int, 4 of padding, 16 of pointers) hides the union's extra 4.
  - A union is always as big as its largest member: add a large member and every node pays, even the integer ones.
  - `void *`: the element lives elsewhere, often in its own allocation, and every comparison follows one more pointer to reach it.
  - All three call their relations through function pointers, which the compiler usually cannot inline.
  - `insert` copies the search path in all three: 4 allocations for 45 into the 7-node tree.
  - VO: "Space and time. On this sixty-four-bit machine, every node is twenty-four bytes in all three designs: the integer node is padded so its pointers line up, and that padding happens to hide the union's extra four bytes. But a union is always as big as its biggest member: add a large member, and every node pays for it, integer ones included. The void pointer node stores only an address; the element lives somewhere else, often in its own allocation, and every comparison follows one more pointer to reach it. And all three call their relations through function pointers, which the compiler usually can't inline."

*Animation, slide 2·P4-W3 · W: space and time*
- Three **beam balances** in a row, one per design, each with a node on its left pan and a `24 bytes` weight on the right. On "every node is twenty-four bytes", all three beams settle level.
- On "every node pays for it", a large grey block labelled *a big member* (*illustration*) is added to the union's pan and the union balance tips down hard; the block's outline is copied faintly onto every node of a small union tree beside it.
- On "the element lives somewhere else", a second, separate pan hangs from the `void *` balance by a thin line, holding the element.
- On "one more pointer to reach it", a short arrow hop animates from the node pan to the element pan.

**2·P4.W4: flexibility and generality**
- Points:
  - **Integer tree:** a string tree needs a second copy of all four functions, and people a third. Same logic, different types; every bug is fixed in every copy.
  - **Union tree:** one copy of the code, but the list of types is closed: a new kind of element means editing the union and recompiling everything that uses it.
  - **`void *` tree:** compiled once and shipped as a library, it already works for types nobody had thought of, like `Person`.
  - VO: "Flexibility and generality. The first design is safe, but a tree of strings needs a second copy of all four functions, and people a third: the same logic with different types, and every bug fixed in every copy. The union gives one copy of the code, but its list of types is closed. A new kind of element means editing the union and recompiling everything that uses it. The void pointer tree can be compiled once and shipped as a library, and it already works for types nobody had thought of, like our people."

*Animation, slide 2·P4-W4 · W: flexibility and generality* · **heavy effect `pageTurn`**
- A page of the integer tree's code lies open. On "a second copy of all four functions", `pageTurn` curls the page over for about 1.5 s to reveal an identical page with `int` replaced by `char *` in amber. On "and people a third", it turns once more to a page with `Person *`.
- On "every bug fixed in every copy", a red margin mark appears on the same line of all three pages at once.
- On "its list of types is closed", the union's member list is shown with a small padlock under its last line and the word *edit* beside it.
- On "compiled once and shipped", a single grey block labelled *library* slides out to the right with three arrows, to ints, strings and `Person`, the last one marked *added later*.

**2·P4.W5: who owns the elements**
- Runs:
```
after the caller overwrites its buffer: member fig=0, member zzz=0
after nums[1]=99 behind the tree's back: 20 99 40 50 70  member 99: 0
```
- Points:
  - The string trees and the `void *` tree store pointers to the caller's data, so the tree does not own its elements, and their ordering can be broken from outside.
  - Who frees an element, and when? If it was a local variable, the tree outlives it.
  - The integer tree stores copies: no aliasing, nothing to free but the nodes.
  - VO: "There's a subtler cost: ownership. The string trees and the void pointer tree store pointers to the caller's data, so the tree doesn't own its elements. Store fig from a buffer, then let the caller reuse that buffer, and the tree can find neither fig nor the new text: its order is now a lie. Change an integer behind the tree's back, thirty to ninety-nine, and it prints twenty, ninety-nine, forty, and can't find ninety-nine. And who frees the elements, and when? The integer tree never has these problems, because it stores copies."

*Animation, slide 2·P4-W5 · W: who owns the elements* · **heavy effect `speckle`**
- The small string tree, with the node `fig` linked by a thin line to an outside buffer box labelled *caller's buffer*.
- On "let the caller reuse that buffer", `speckle` breaks up the node's text for about 1.5 s, grains scattering through `fig` until it re-forms as `zzz` in the same place, and the buffer box shows the same. The node now sits out of order beside `pear` and `plum`, and a red *order broken* tag lands.
- On "thirty to ninety-nine", the integer tree's `30` node changes to `99` with a quick fade (no second effect), and the printed line shows `20 99 40 50 70`.
- On "stores copies", a teal integer node beside it shows its value inside the node itself, no outside line.

**2·P4.W6: getting both**
```sml
datatype 'a tree = Empty | Node of 'a * 'a tree * 'a tree

fun insert (eq, lt) v Empty = Node (v, Empty, Empty)
  | insert (eq, lt) v (t as Node (x, l, r)) =
      if eq (v, x) then t
      else if lt (v, x) then Node (x, insert (eq, lt) v l, r)
      else Node (x, l, insert (eq, lt) v r)

(* insert : ('a * 'a -> bool) * ('a * 'a -> bool) -> 'a -> 'a tree -> 'a tree *)
```
- Grey line: *Search a `string tree` with `int` relations, and type checking rejects it: "string tree … expected int tree".*
- Green box: **C makes you choose between checked types and one copy of the code. A type with a parameter gives both: one copy, checked at every use. A tagged union, whose tag the compiler checks, does the same for a fixed list of types.**
- **T:** *In C, the integer tree is checked but single-purpose, the union is shared but closed and unchecked, and `void *` is open to anything on trust; a type parameter gives checking and one copy of the code.*
  - VO: "So C makes you choose: checked types, or one copy of the code. A language whose types can take parameters gets both. In ML, declare a tree of alpha, for any type alpha. Insert takes an equality and an ordering on alpha. There's still one copy of the code, and underneath, the elements can still be pointers. But the checker sees every use: a tree of strings accepts only string relations, and handing it integer ones is rejected before the program runs. A tagged union, whose tag the compiler checks, does the same for a fixed list of types."
  - Takeaway VO: "In C, the integer tree is checked but single-purpose, the union is shared but unchecked, and void pointers are open to anything on trust. A type parameter gives you checking and one copy of the code."

*Animation, slide 2·P4-W6 · W: getting both*
- Two overlapping circles, a **Venn diagram**: the left circle *checked*, holding a teal integer-tree chip; the right circle *one copy, any type*, holding a grey `void *` chip. The union chip sits at the right circle's edge, half in.
- On "gets both", the SML code fades in beside the diagram. On "a tree of alpha", a violet chip labelled `'a tree` slides into the lens-shaped overlap of the two circles.
- On "handing it integer ones is rejected", a small red rejection line, `string tree … expected int tree`, prints under the chip.
- On "A tagged union", a teal-and-amber chip with a visible tag label moves from the union's position into the overlap beside `'a tree`. R4 box lands; R5 banner on the takeaway.

## 2·S1. Outro (~20 s)
- Card: the four problems, one line each:
  1. An integer tree: pass the relations in; copy only the search path.
  2. A union: one copy of the code for a fixed list of types, unchecked.
  3. `void *`: any type, every cast on trust.
  4. The critique: in C, generality costs checking.
  - VO: "Four problems, one tree. Pass the relations in, and copy only the search path. A union shares one copy of the code across a fixed list of types. Void pointers open it to any type, on trust. And the critique: in C, generality costs checking."

*Animation, slide 2·S1 · Outro*
- Four small trees stand in a row like an **orchard**, each a different colour (teal, teal-and-amber, grey, violet), each with its summary line printed beneath as the VO reaches it.
- On "generality costs checking", the row of trees settles; nothing moves after the last word.

## Storyboard notes (2026-12-12)
- Built in `video/` (Remotion, cloned kit). VO is in `video/src/script/p2.mjs` and is copied word for word from this outline, with `{cue}` marks added. Scenes are in `video/src/scenes/a.tsx` through `e.tsx`, with shared drawing helpers in `video/src/p2.tsx`. Every on-screen output is in `video/src/data.ts`, and `node tools/verify.mjs` checks each one against a fresh compile of the programs (24/24 pass). The storyboard is at `storyboard/index.html`, with 199 stills in `storyboard/stills/`.
- 34 scenes. Estimated runtime is about **18:03**, against 16:35 in Appendix C, because the timing tool counts pauses at punctuation. No narration has been recorded yet.
- All six effects are used once, where they were allotted: duotone (Q1.3 run), chromaticAberration (Q2.1 "which"), cylinder (Q3 run), bevelAlpha (Q4 probes), pageTurn (Q4 copies) and speckle (Q4 ownership). The cylinder wraps the whole canvas width, so its canvas is twice the panel width.
- Deviations:
  - The speckle string tree shows pear, apple and fig, with no plum, to match the run.
  - In Q2.2, the outputs sit under the two trees, which sit below the code.
  - The Q3 periscopes stand in a row under the code.
  - The Q3 people line wraps onto two lines.
  - The Q3 declarations are shown as a short "one copy" panel.
  - The type comment in the type-parameter code is split across two lines.
  - In the spot-the-difference, the old code is cropped at the right.
  - In Q1.2, "member 45: 0" is added on "miss".
  - In Q1.3, "(0 allocations)" sits on the "insert 40 again" line.
  - Two cues were added: `inl` (S0404) and `free` (S0406).
  - In the kit, small labels were raised to 24 px and the takeaway banner can now wrap onto two lines.

---

## Video (2026-12-12)

Voiced with Clyde on eleven_v4 (about 12.8k characters billed, plus two scenes re-voiced) and rendered at 1080p30: **15:42**, 34 scenes, 6 chapters, 8 four-second pauses. The ring is on screen through every countdown. The transcript check found one problem: "strcmp" was garbled, so S0206 and S0207 now say "stir-comp" and were re-voiced. The storyboard was rebuilt at voiced timing, and two visual fixes were made in `src/scenes/e.tsx`: S0402's dashed trade line now starts clear of its row label, and S0407's "union tree" chip sits below the right circle instead of on its edge. Frames taken from the finished video confirm S0305's cylinder finishes on the People panel. `tools/verify.mjs` still passes. `video/tools/meta.mjs` maps spoken forms to written ones in the captions (void star → void *, char star → char *, stir-comp → strcmp, M L → ML, sixty-four-bit → 64-bit). Speech sits at about −25 dB, with peaks at −4.5 dB. Files: `out/pause-and-build-2.mp4` (plus `chapters.txt`, `.srt`), with `deck/video.mp4` hard-linked next to `thumb.jpg`, `chapters.js`, `video.json` and `captions.vtt`.

## Appendix A. Checks and source notes

### A.1 What was run (in `products/pause-and-build/check/`)
| File | What it checks | Result |
|---|---|---|
| `bst1.c` | int tree: type, `member` (4 args), non-destructive `insert` with sharing, `printtree`, ascending with `lss` and descending with `gtr` | outputs quoted in 2·P1-W2, W3, W6, W7 |
| `bst2.c` | union `StrorIntType`, union tree, the three functions, int and string tests; sizes | outputs quoted in 2·P2-W1, W3 |
| `bst3.c` | `void *` tree, casts in the caller's relations, ints, strings and `Person` by last name; mutation behind the tree's back | outputs quoted in 2·P3-W3, 2·P4-W5 |
| `part2-check.c` | node sizes (24/24/24); insert 45 = 4 allocations, shares the `70` subtree and `20`; insert 40 = same pointer, 0 allocations; destructive insert changes `keep` from 7 to 8 nodes; union string tree broken by a reused buffer (`member fig=0, member zzz=0`) | 6 checks pass |
| `part2-probe-int.c` | int `member` given a string comparator | 2 errors (`incompatible function pointer types`) |
| `part2-probe-union.c` | union tree: string relations on an int tree, a string inserted into an int tree | 0 errors, 0 warnings |
| `part2-probe-void.c` | `void *` tree: string relations on an int tree | 0 errors, 0 warnings |
| `part2-afunction.c` | the Toolkit B example | `afunction(3,5,&lss)=1 afunction(5,3,&lss)=0` |
| `part2_parametric.ml` | OCaml translation of the parametric tree; `insert` as shown on screen | `insert : ('a * 'a -> bool) * ('a * 'a -> bool) -> 'a -> 'a tree -> 'a tree`; a `string tree` searched with `int` relations is a type error |

How the checks were run:
- **C files:** `clang -std=c11 -Wall -Wextra -fsanitize=address,undefined`, run with `ASAN_OPTIONS=detect_leaks=0`. The programs never free their nodes, as the source does not ask for freeing; that is the only reason leak detection is off.
- **The probes:** compiled only (`-c`), never run.
- **The OCaml file:** run with `~/.opam/default/bin/ocaml` and typed with `ocamlc -i`.

### A.2 Source notes and choices
- **"Return the original tree" when the value is present.** A plain path-copying insert still copies the path when the value turns up deep in the tree, returning a new, equal tree. The `l == t->left ? t : …` test makes `insert` return the original pointer in that case too, as the source asks. Verified: same pointer, 0 allocations.
- **SML `member` type.** Written without annotations, an SML or OCaml `member (eq, lt) v t` infers the more general `('a * 'b -> bool) * ('a * 'b -> bool) -> 'a -> 'b tree -> bool`, since the searched value need not have the element type. The frame therefore shows `insert`, whose inferred type is exactly the one-parameter type the point needs.
- **"Undefined behaviour (not run)".** The mismatched calls in 2·P2-W4 and 2·P4-W2 were compiled but not executed. The VO says what *would* be read, not what was observed.
- **Node sizes are this machine's** (arm64 macOS, 64-bit pointers). The VO says "on this sixty-four-bit machine".
- **Dropped from the source:**
  - the pointer to a set of C course notes and their author, and two links to an online C guide;
  - the remark that the guide's site now gives a security error.
- **Wording kept from the source:**
  - "data object versus data representation", put in plain words;
  - its hint for Problem 3 ("reduce all elements to the same size and also forget their types");
  - its suggestion of people ordered by last name as the third kind of data.
- **People's names are invented:** Rosa Moreno, Tom Quist, Ines Hale, Ben Abara.
- **The source asks for critique points "creatively".** W1–W6 make these points:
  - checking;
  - element-type coverage;
  - extensibility: a closed list against an open one;
  - code duplication;
  - space: padding, the size of the largest member, separate element storage;
  - time: an extra indirection, calls that can't be inlined;
  - ownership and aliasing: broken ordering, unclear freeing, dangling elements;
  - the parametric and tagged-union remedy.

  Two more, if the storyboard has room: a `void *` tree can't store a bare integer without a separate cell to point at; and `void *` loses `const`-correctness across the casts.

## Appendix B. Devices: collisions replaced

These candidates were grepped against the earlier outlines on nearby topics and replaced:

| Candidate | Collided with | Replaced by |
|---|---|---|
| a coat hanger / costume rack for the union | *Typed and Sewn* (hanger) | reversible sign board (2·C) |
| tracing-paper overlay for old and new trees | *Ten Percent Right* | two-tone `duotone` (2·P1-W6) |
| a drum of faces for three runs | *One Way In* (drum) | three-faced prism with `cylinder` (2·P3-W3) |
| a socket or plug for function pointers | *Pause and Trace*, *A Frame for Every Call*, *Days Are Not Integers* | cartridge slot (2·B) |
| a stencil or blueprint for the struct | *Days Are Not Integers*, *Hide What Will Change* | x-ray sweep (2·P1-W1) |
| a shipping crate or luggage tag for `void *` | *Hide What Will Change*, *Pause and Trace* | envelope (2·D) and coat-check tickets (2·P3-W1) |
| a magnifier for casts | *Days Are Not Integers* | periscope (2·P3-W2) |
| a ladder / timeline for the critique | several | scorecard (2·P4-W1) |
| a locker or parking bay for the union | *Hide What Will Change*, *Days Are Not Integers* | reversible sign board (2·C) |

Devices used once each in this part:
- the mobile;
- the peg board and dropped token;
- the cartridge;
- the x-ray sweep;
- the trail of footprints;
- the hinge;
- the split-flap counter;
- the lit path;
- `duotone` two tones;
- plumb lines to a baseline;
- the reversible board;
- `chromaticAberration` fringes;
- spot-the-difference circles;
- key rings;
- the turnstile;
- the envelope;
- the coat check;
- periscopes;
- the `cylinder` prism;
- the scorecard;
- `bevelAlpha` keyed slot;
- beam balances;
- `pageTurn` pages;
- `speckle` corruption;
- the Venn diagram;
- the orchard.

## Appendix C. Runtime estimate
- **Drafted VO:** 12,744 characters over 38 VO lines (34 slides plus 4 takeaway lines), about 15:44 at 13.5 characters per second.
- **Pauses:** 8 × 4 s = 32 s.
- **Gaps:** 34 narrated slides × 0.6 s ≈ 20 s.
- **Estimate:** **~16:35**. At the 12.4–14.5 characters per second Clyde actually read similar scripts at, that is 15:30–18:00; earlier videos in this style came in 10–25 % under their estimates, so expect about 13–15 min.
- **Longest stretch:** Problem 1, about 5.5 min over 4 cards. If the part needs trimming, about a minute can go without losing a question: 2·P1-W3 (the mirror tree), 2·P4-W3's last point (inlining), and the people line in 2·P3-W3.
