# Logic Plus Control
### Logic programming: relations instead of functions, Prolog's facts, rules and queries, unification, terms as data, guess-and-verify, open and difference lists, how Prolog searches, cuts, and negation as failure
*An explainer for Chapter 11, "Logic Programming", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 425–473 (PDF pp. 445–493), with the `overlap` rule from the part opener on p. 423 (PDF p. 443). The source is a scan in `material/PL-con-con.pdf`. Code, figures, search trees and interpreter replies were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the ones on Scheme and ML. Lists, recursion and trees are introduced where they're first needed. Lisp's `cons` and an ML-style datatype each appear once, as a phrase of comparison.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 11.5", "Figure 11.16" or "Example 11.10". Section tags like *[§11.5]* are production notes only.
- **Forward and backward references are dropped.** The source points back to ML's binary trees (§9.5) and repeatedly ahead within the chapter ("see Section 11.5", "explained in Section 11.5", "Section 11.6 considers…"). The video says none of it. Where the source shows a puzzle early and explains it later, the video moves the puzzle to where it is explained: the runaway `contents` query goes from §11.4 to the occurs-check beat (S5.6).
- **It is honest about dates.** The Prolog is classic Edinburgh Prolog, answering `yes` and `no` and writing negation `not`. Where today's Prolog (the ISO standard, 1995, and its successors) differs, the video says so in a phrase or leaves the point out (Appendix A.4–A.7).
- **Corrections are made silently on screen and listed in Appendix A.** One printed answer names the wrong variable, and one name in the history is misspelt.
- **Every answer on screen is computed.** No Prolog system was available. A small Prolog in Python (`check/miniprolog.py`: leftmost goal, first rule, depth-first backtracking, cut, no occurs check) ran every query in the source as printed, plus a few computed extras: 90 checks, all matching (Appendix A.10).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S2.4, S4.1 and S6.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: which subgoal is chosen, which rule applies, which variable a unification fills, where a search turns back. None is decoration.
  - **Every answer, binding, order of solutions and search tree on screen is computed** by the Prolog model (Appendix A.10). The three made-up examples are tagged *illustration* or *for example*: the French sentence (S0.1), `f(X) = f(Y)` (S5.1) and the history database (S7.1), whose answers were computed too.
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows; nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements:**
    - **the music box**, its pinned drum the logic and its crank the control (S0.2; called back in S7.2);
    - **the language metro map**, drawn from the eight `link` facts (S2.2–S2.4);
    - **the search tree**, computed from the rules: goals at the nodes, substitutions on the edges, `yes` and *backtrack* at the leaves (S5.3 onward, and through S6);
    - **box-and-arrow cells** for open lists, queues and difference lists (S4.2–S4.4, S5.6).
  - **Heavy effects, each used once and for one meaning** (chosen from the least-used, checked against the ledger in `REMOTION_GUIDE.md` §11):
    - `lightLeak`, 1993 looking back at 1972 (S0.1);
    - `scale`, the relation's table squeezing to hold rows without end (S1.1), never used before;
    - `snowFall`, the closed world shaken by a search that finds nothing (S2.4);
    - `radialProgressivePixelate`, the unknown rest of an open list (S4.2);
    - `xyTranslate`, the cyclic term as a seamless tape loop (S5.6), never used before;
    - `tear`, the cut tearing off untried branches (S6.1);
    - `hue`, a green cut turning red (S6.3).
  - The first choices for many devices collided with earlier outlines and were replaced. Among them: a jigsaw, a split-flap board, an odometer, a plumb line, a ratchet, a wax seal, beads on a string, a train coupling, a film strip, a photographic negative, IOU notes, bookends, a signpost, a tripwire, an envelope, dealt cards, a curtain, a weather vane, a compass, a highlighter and punched tape.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~22 min (8 sections, 31 beats). The cuts in Appendix D bring it to about 19. |
| **Assumed audience** | Someone who has written recursive functions in some language and has seen a linked list. No logic, no Prolog and no theorem proving is assumed. Relations, unification, search trees and cuts are each introduced as they come. |
| **Thesis** | Kowalski's equation **algorithm = logic + control** splits the work: **we write the logic** (facts and rules about relations), and **the language supplies the control** (the order in which it tries them). Relations have no direction, so one definition of `append` concatenates, splits and checks. Prolog answers a query by **unification**, matching terms by filling in variables, and by **depth-first search with backtracking**: leftmost goal first, first rule first. Terms double as data, so lists and trees need nothing new, and a variable left inside a term is a **placeholder** to be filled in later: open lists, queues and difference lists. Because the control is fixed, **goal order and rule order matter**: the same logic can answer, loop forever, or answer in a different order. The **cut** trades logical reading for efficiency, and it is what Prolog's **negation as failure** is built from. |
| **One-line answer** | Write down what is true; Prolog searches for what follows, in an order you have to know. |

**Terminology (say each once, when it first appears):**
- **Logic programming; Prolog; Edinburgh Prolog, dialect; logic and control.**
- **Relation, tuple, predicate.**
- **Rule, fact, Horn clause; head, conditions; query, goal, subgoal.**
- **Term: number, atom, variable; compound term, functor, arguments; the anonymous variable `_`.**
- **Database of rules; `consult`.**
- **Solution, satisfiable; `yes`, `no`; the semicolon for more.**
- **Existential and universal reading of variables.**
- **Negation as failure; `not`.**
- **Instance; unify; substitution; unifier; most general unifier.**
- **`=` (unification) vs `is` (evaluation).**
- **List notation `[H|T]`, head, tail; the dot functor.**
- **Binary search tree; `empty`, `node(K,S,T)`.**
- **Guess-and-verify (generate-and-test).**
- **Partially specified term; open list, closed list, end marker; machine-generated variables `_1`.**
- **Queue `q(L,E)`; deficit queue.**
- **Difference list `dl(L,E)`.**
- **Goal order, rule order; backtracking; renaming variables; Prolog search tree, depth-first.**
- **Occurs check; cyclic term.**
- **Cut `!`; pruning; procedural reading; green cut, red cut; `fail`.**

### Notation on screen
- **Prolog** in mono. Queries start with the prompt `?-`. The system's replies are indented beneath in a second colour, as `X = [a,b]` under `?- append(X, [c,d], [a,b,c,d]).`. A `;` after a reply means "another, please"; `no` at the end means "no more".
- **Pseudo-English** for the logic, in italic serif beside the Prolog where it helps: *append X and Y to get Z*.
- **Relations as tables** when the idea is "a set of tuples" (S1.1); **search trees** when the idea is control (S5, S6), each node a goal, each edge labelled with the substitution it makes; **box-and-arrow lists** for open lists, queues and difference lists (S4).
- **Math** for substitutions, `{V → [b,c], Y → [a,b,c]}`, and for `Tσ`.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram.

### Running examples (all from the source; all answers computed)
- **append** (the thread through the whole video).
  - `append([], Y, Y).` and `append([H|X], Y, [H|Z]) :- append(X, Y, Z).`
  - Some tuples: `([], [], [])`, `([a], [], [a])`, `([a,b], [c,d], [a,b,c,d])`. `([a], [b], [a,b])` is in the relation; `([a], [b], [])` is not.
  - `?- append([a,b], [c,d], [a,b,c,d]).` → `yes`. `?- append([a,b], [c,d], Z).` → `Z = [a,b,c,d]`. `?- append([a,b], Y, [a,b,c,d]).` → `Y = [c,d]`. `?- append(X, [c,d], [a,b,c,d]).` → `X = [a,b]`. `?- append(X, [d,c], [a,b,c,d]).` → `no`.
  - `prefix(X,Z) :- append(X,Y,Z).`, `suffix(Y,Z) :- append(X,Y,Z).`, and *sublist S of Z if, for some X, prefix X of Z and suffix S of X*.
- **Links between languages.**
  - Eight facts: `link(fortran, algol60)`, `link(algol60, cpl)`, `link(cpl, bcpl)`, `link(bcpl, c)`, `link(c, cplusplus)`, `link(algol60, simula67)`, `link(simula67, cplusplus)`, `link(simula67, smalltalk80)`.
  - `path(L, L).` and `path(L, M) :- link(L, X), path(X, M).`
  - `?- link(cpl,bcpl), link(bcpl,c).` → `yes`. `?- link(algol60,L), link(L,M).` → `L = cpl, M = bcpl ;` `L = simula67, M = cplusplus ;` `L = simula67, M = smalltalk80 ;` `no`.
  - `?- link(lisp, scheme).` → `no`.
  - `?- link(L,N), link(M,N).` → first `L = fortran, N = algol60, M = fortran`. `?- link(L,N), link(M,N), not(L=M).` → `L = c, N = cplusplus, M = simula67 ;` `L = simula67, N = cplusplus, M = c ;` `no`. `?- not(L=M), link(L,N), link(M,N).` → `no`.
  - *Computed:* `?- path(fortran, M).` has nine answers: `fortran`, `algol60`, `cpl`, `bcpl`, `c`, `cplusplus`, `simula67`, `cplusplus` again, `smalltalk80`. C++ appears twice because there are two paths to it.
- **Unification and arithmetic.**
  - `?- f(X,b) = f(a,Y).` → `X = a, Y = b`. `g(a,a)` and `g(h(b),h(b))` are instances of `g(X,X)`; `g(a,b)` is not.
  - `identity(Z,Z).` `?- identity(f(X,b), f(a,Y)).` → `X = a, Y = b`.
  - `?- X = 2+3.` → `X = 2+3`. `?- X is 2+3.` → `X = 5`. `?- X is 2+3, X = 5.` → `X = 5`. `?- X is 2+3, X = 2+3.` → `no`.
- **Lists and trees as terms.**
  - `[a,b,c]` = `[a,b,c|[]]` = `[a,b|[c]]` = `[a|[b,c]]` = `.(a, .(b, .(c, [])))`.
  - `?- [H|T] = [a,b,c].` → `H = a, T = [b,c]`. `?- [a|T] = [H,b,c].` → `T = [b,c], H = a`.
  - `leaf`, `nonleaf(leaf,leaf)`, …, `nonleaf(nonleaf(leaf,leaf), nonleaf(leaf,leaf))`.
  - Two binary search trees holding the same nine keys, `0 2 3 9 10 12 15 16 19`, one rooted at 15 and one at 10 (in-order traversal of each computed: sorted). `member(K, node(K,_,_)).`, `member(K, node(N,S,_)) :- K < N, member(K, S).`, `member(K, node(N,_,T)) :- K > N, member(K, T).` *Computed:* `member(9, …)` → `yes`, `member(11, …)` → `no`.
- **Guess and verify.**
  - `overlap(X, Y) :- member(M, X), member(M, Y).` with `member(M, [M|_]).` and `member(M, [_|T]) :- member(M, T).`
  - `?- overlap([a,b,c,d], [1,2,c,d]).` → `yes`. `?- member(M, [a,b,c,d]).` → `a ; b ; c ; d ; no`. `member(a, [1,2,c,d])` and `member(b, …)` → `no`; `member(c, …)` → `yes`.
  - `?- X = [1,2,3], member(a,X).` → `no`. `?- member(a,X), X = [1,2,3].` → runs forever. `?- member(a,X).` → `X = [a|_] ;` `X = [_,a|_] ;` `X = [_,_,a|_] ;` …
- **Open lists, queues, difference lists.**
  - `?- L = [a,b|X].` → `L = [a,b|_1], X = _1`. `?- L = [a,b|X], X = [c|Y].` → `L = [a,b,c|_2], X = [c|_2], Y = _2`.
  - `setup(q(X,X)).`, `enter(A, q(X,Y), q(X,Z)) :- Y = [A|Z].`, `leave(A, q(X,Z), q(Y,Z)) :- X = [A|Y].`, `wrapup(q([],[])).`
  - `?- setup(Q).` → `Q = q(_1,_1)`. `?- setup(Q), enter(a,Q,R).` → `R = q([a|_2],_2)`. *Computed:* `?- setup(Q), enter(a,Q,R), enter(b,R,S), leave(X,S,T), leave(Y,T,U), wrapup(U).` → `X = a, Y = b`.
  - Deficit queue: `?- setup(Q), leave(X,Q,R), enter(a,R,S), wrapup(S).` → `Q = q([a],[a]), X = a, R = q([],[a]), S = q([],[])`.
  - `dl([a,b],[])`, `dl([a,b,c],[c])`, `dl([a,b|E],E)` and `dl([a,b,c|F],[c|F])` all hold `[a,b]`. `append_dl(X, Y, Z) :- X = dl(L,M), Y = dl(M,N), Z = dl(L,N).` *Computed:* appending `dl([a,b|M],M)` and `dl([c|N],N)` gives `dl([a,b,c|N],N)`.
  - `contents(X, dl(L,E)) :- append(X, E, L).` `?- contents([a,b], dl([a,b,c],[c])).` → `yes`. `?- contents([a,b], dl([a,b,c|F],[c|F])).` → `F = _1`, `yes`. `?- contents(X, dl([a,b|E],E)).` → `X = []`, `E = [a,b,a,b,a,b,…]`.
- **Control.**
  - `?- prefix(X,[a,b,c]), suffix([e],X).` → `no`. `?- suffix([e],X), prefix(X,[a,b,c]).` → runs forever.
  - `?- suffix([a],L), prefix(L,[a,b,c]).` → `L = [a] ;` then runs forever. `?- prefix(L,[a,b,c]), suffix([a],L).` → `L = [a] ;` `no`.
  - `?- suffix([b],L), prefix(L,[a,b,c]).` → `L = [a,b]`, after one backtrack.
  - `appen2` has `append`'s rules in the opposite order. `?- append(X,[c],Z).` → `X = [], Z = [c] ;` `X = [_1], Z = [_1,c] ;` `X = [_1,_2], Z = [_1,_2,c] ;` …. `?- appen2(X,[c],Z).` → runs forever with no answer.
  - Most general unifier of `append([],Y,Y)` and `append([],[a|V],[a,b,c])`: `{V → [b,c], Y → [a,b,c]}`.
  - `?- append([], E, [a,b|E]).` → `E = [a,b,a,b,a,b,…]`.
- **Cuts.**
  - `a(1) :- b.`, `a(2) :- e.`, `b :- c.`, `b :- d.`, `d.`, `e.` → `?- a(X).` gives `X = 1 ; X = 2 ; no`. With `b :- !, c.` → `X = 2 ; no`.
  - `a(X) :- b(X).`, `a(X) :- f(X).`, `b(X) :- g(X), v(X).`, `b(X) :- X = 4, v(X).`, `g(1).`, `g(2).`, `g(3).`, `v(X).`, `f(5).` → `?- a(Z).` gives `1, 2, 3, 4, 5`. With `b(X) :- g(X), !, v(X).` → `1, 5`; yet `a(2)`, `a(3)` and `a(4)` are each `yes`.
  - Green cut: `member(K, node(N,S,_)) :- K < N, !, member(K, S).` Same answers (computed).
  - `lookup(K,V,[(K,W)|_]) :- !, V = W.`, `lookup(K,V,[_|Z]) :- lookup(K,V,Z).`; `install` is the same without the cut.
  - `?- lookup(p,72,D).` → `D = [(p,72)|_1] ;` `no`. `?- lookup(p,72,D), lookup(p,73,D).` → `no`. `?- lookup(1,58,D), lookup(p,72,D), lookup(p,Y,D).` → `D = [(1,58),(p,72)|_1], Y = 72 ;` `no`.
  - `?- install(p,72,D).` → `[(p,72)|_1] ;` `[_2,(p,72)|_3] ;` `[_2,_4,(p,72)|_5]` …. `?- install(p,72,D), install(p,73,D).` → `[(p,72),(p,73)|_1]`.
  - `not(X) :- X, !, fail.` and `not(_).` `?- X = 2, not(X = 1).` → `X = 2`. `?- not(X = 1), X = 2.` → `no`.

### Pause beats (4 s countdown ring each)
1. **S2.4, Not first.** The same three subgoals in a new order: `?- not(L=M), link(L,N), link(M,N).` What does Prolog answer? *(`no`. When `not(L=M)` runs, `L` and `M` are unknown, and two unknowns can be made equal, so `L=M` succeeds and `not` fails. `not` should test values that are already known.)*
2. **S4.1, Guess, then verify.** `?- member(M, [a,b,c,d]), member(M, [1,2,c,d]).` Give every answer, in order. *(`M = c ;` `M = d ;` `no`. The first goal guesses `a`, `b`, `c`, `d` in turn; the second keeps the ones in the other list.)*
3. **S6.2, Which survive?** With the cut in `b(X) :- g(X), !, v(X).`, which of the five answers `1, 2, 3, 4, 5` to `?- a(Z).` are left? *(`1` and `5`. The cut keeps `g`'s first guess and throws away `b`'s other rule, but not `a`'s.)*

---

## S0. Cold open (~1.2 min) *[Ch. 11 epigraph (Colmerauer and Roussel 1993); opening]*

**S0.1: Born of French**
- Colmerauer and Roussel, looking back in 1993: "The programming language, Prolog, was born of a project aimed not at producing a programming language but at processing natural languages; in this case French. … It can be said that Prolog was the offspring of a successful marriage between natural language processing and automated theorem proving." *(On screen: the quote, trimmed, with names and year.)*
- Prolog dates from 1972. It was first used for natural language; since then for specifying algorithms, searching databases, writing compilers and building expert systems: the kinds of jobs a language like Lisp is used for.
- It is especially suited to **pattern matching**, **backtracking search** and **incomplete information**.

*Animation, slide S0-1 · Born of French*
- The quote card comes up under `lightLeak` (its only use): a warm leak drifts across it, as on old film stock, because this is 1993 looking back at 1972.
- On "processing natural languages", a French sentence is set beneath it, tagged *illustration*: *Tout chat est un animal.* ("Every cat is an animal.") On "automated theorem proving", the deduction sign ⊢ slides in from the other side. On "marriage", the sentence's words regroup into a rule: *Tout … X* becomes the variable, *chat* the condition, *animal* the head, giving `animal(X) :- chat(X).`
- On the three strengths, *pattern matching*, *backtracking search* and *incomplete information* are written in the margin, one per phrase.

**S0.2: Algorithm = logic + control**
- Kowalski (1979): **algorithm = logic + control**. Logic is the facts and rules saying *what* the algorithm does; control is *how*: the order in which the rules are applied.
- The division of labour: **we supply the logic, the language supplies the control.** Dialects differ in their control, `algorithm_D = logic + control_D`. The one here is **Edinburgh Prolog**, the classic dialect, whose control runs **left to right**: a rule *P if Q₁ and Q₂ and … and Qₖ* reads *to deduce P, deduce Q₁, then Q₂, …, then Qₖ*.
- That simple strategy is surprisingly versatile. It can also loop forever, and it gives odd results with negation. So keep two things apart: **logic programming, the idea**, and **Prolog, the practical tool** that approximates it.

*Animation, slide S0-2 · Algorithm = logic + control*
- **The music box** (a recurring element, called back in S7.2). Its pinned drum is labelled *logic* and its crank *control*.
- On "we supply the logic", pins are pressed into the drum one at a time, and each pin is a rule, `P :- Q₁, Q₂.`, written along the drum. On "the language supplies the control", the crank turns by itself. The drum plays strictly left to right: the comb sounds `Q₁`, then `Q₂`.
- On "dialects", two other cranks with different gearing, `control_D`, slide in faintly beside it: same drum, different playing. Then they withdraw.
- On "loop forever", the drum catches on one pin and keeps replaying it, with a small turn counter climbing. Then the drum alone is captioned *logic programming*, and the drum with its crank *Prolog*.

## S1. Computing with relations (~2.6 min) *[§11.1, Figs. 11.1–11.2]*

**S1.1: Relations, not functions**
- Logic programming works with **relations** rather than functions. Relations treat arguments and results alike: they have no sense of direction, no prejudice about who is computed from whom.
- A relation is a **table** with a fixed number of columns and possibly infinitely many rows. A tuple is **in** the relation if it is one of the rows. `append` holds the triples `(X, Y, Z)` where `Z` is `X`'s elements followed by `Y`'s: `([], [], [])`, `([a], [], [a])`, `([a,b], [c,d], [a,b,c,d])`, …
- Relations are also called **predicates**: a relation's name is a test, *is this tuple in it?* `([a], [b], [a,b])` is; `([a], [b], [])` is not.

*Animation, slide S1-1 · Relations, not functions*
- At first, `append` is drawn as a function: `X, Y → Z`. On "no sense of direction", the arrow fades and leaves three plain column headers.
- Computed rows of the table arrive from below, each a true triple. As more pour in, the table is squeezed vertically by `scale` (vertical only, its only use) to make room, and it keeps squeezing, with a `…` that never goes away: *possibly infinitely many rows*.
- Testing a predicate: the tuple `([a], [b], [a,b])` slides down the table's left edge and stops at its row, which lights. `([a], [b], [])` slides past every row and off the bottom: *not in the relation*.

**S1.2: Facts and rules**
- Lists are written in brackets: `[]` is empty, `[b,c]` has two elements, and `[H|T]` has head `H` and tail `T`, so `[a,b,c]` is `[a|[b,c]]`.
- Relations are specified by **rules**, *P if Q₁ and … and Qₖ*, called **Horn clauses** after Alfred Horn (1951). Languages favour them because they can be implemented efficiently. A **fact** is a rule with no conditions: *P*.
- `append` takes two rules. The fact *append [ ] and Y to get Y*. And the rule *append [H|X] and Y to get [H|Z] if append X and Y to get Z*. So *append [a,b] and [c,d] to get [a,b,c,d] if append [b] and [c,d] to get [b,c,d]*, with `H = a`, `X = [b]`, `Y = [c,d]`, `Z = [b,c,d]`.

*Animation, slide S1-2 · Facts and rules*
- `[a,b,c]` and `[a|[b,c]]` are written one above the other, and the `|` slides into the gap between the head and the tail.
- **An elevator shaft, with goals as floors.** The top floor reads *append [a,b] and [c,d] to get [a,b,c,d]?* As the car goes down one floor, the rule lifts the head `a` off the first list and carries it in the car, and the floor reads *append [b] and [c,d] to get [b,c,d]*. One floor further, `b` joins it. The ground floor is *append [ ] and [c,d] to get [c,d]*, stamped *fact*.
- The car comes back up, setting `b` and then `a` back on the front of the result: `[b,c,d]`, then `[a,b,c,d]`. Beside the first floor, the bindings `H = a`, `X = [b]`, `Y = [c,d]`, `Z = [b,c,d]` fade in.

**S1.3: Ask in any direction**
- The simplest **query** asks whether a tuple is in a relation: *append [a,b] and [c,d] to get [a,b,c,d]?* Answer: yes.
- Horn clauses can't state negative information, so the answers are really **yes or fail**: "fail" means "couldn't deduce yes", not "proved false".
- Queries with variables are the interesting ones, and any one of `X`, `Y`, `Z` can be computed from the other two:
  - *is there a Z such that append [a,b] and [c,d] to get Z?* → `Z = [a,b,c,d]`;
  - *an X such that append X and [c,d] to get [a,b,c,d]?* → `X = [a,b]`;
  - *a Y such that append [a,b] and Y to get [a,b,c,d]?* → `Y = [c,d]`.
- An inconsistent request, `append(X, [d,c], [a,b,c,d])`, gets `no`.

*Animation, slide S1-3 · Ask in any direction*
- **A three-sided rotating billboard** (trivision). Its slats show `append([a,b], [c,d], [a,b,c,d])`, and the reply `yes` lights.
- Each turn of the slats blanks a different argument and fills it from the other two:
  - `Z` blank fills with `[a,b,c,d]`;
  - `X` blank fills with `[a,b]`;
  - `Y` blank fills with `[c,d]`.
- On "yes or fail", the reply lamp is relabelled from *yes / no* to *yes / fail*.
- `append(X, [d,c], [a,b,c,d])`: the slats start to turn and jam halfway, and the lamp reads `no`.

**S1.4: New relations from old**
- *prefix X of Z if, for some Y, append X and Y to get Z.*
- *suffix Y of Z if, for some X, append X and Y to get Z.*
- *sublist S of Z if, for some X, prefix X of Z and suffix S of X.* A sublist is a suffix of a prefix. (Computed: `[b,c]` is a sublist of `[a,b,c,d]`.)

*Animation, slide S1-4 · New relations from old*
- `[a,b,c,d]` is a chocolate bar of four squares, scored between them.
- *Prefix*: the bar snaps at a score, and the left piece is `X`, the prefix; the right piece is labelled `Y`. *Suffix*: a snap, and the right piece is the suffix.
- *Sublist*: first snap off the prefix `[a,b,c]`, then snap the suffix `[b,c]` off that piece. What is left in hand is the sublist, and its reply is `yes` (computed).

## S2. Introduction to Prolog (~4.2 min) *[§11.2, Figs. 11.3–11.5, Example 11.1]*

**S2.1: Terms**
- Facts, rules and queries are all built from **terms**. A **simple term** is a number (`0`, `1972`), a **variable**, which starts with a capital letter (`X`, `Source`), or an **atom**, which starts with a lower-case letter and stands for itself (`lisp`, `algol60`).
- A **compound term** is an atom, the **functor**, applied to **arguments**: in `link(bcpl, c)`, the functor is `link` and the arguments are `bcpl` and `c`. Some operators can be written infix: `=(X,Y)` is `X = Y`.
- `_` is the **anonymous variable**, a placeholder for a term nobody needs to name; every `_` is independent of every other.
- The grammar fits in five lines: a fact is a term and a full stop; a rule is a term, `:-`, terms and a full stop; a query is terms and a full stop.

*Animation, slide S2-1 · Terms*
- **A printer's type case** with two drawers. Upper case sits above lower case, as the name says. Atoms (`lisp`, `algol60`) are set from the lower-case drawer, variables (`X`, `Source`) from the upper case, and numbers (`0`, `1972`) from the figures compartment.
- `link(bcpl, c)` is set in a composing stick: first the functor `link`, then its two arguments dropped between the parentheses. Small labels: *functor*, *arguments*.
- `_` is a blank spacing slug. Two of them are set, each tinted its own colour: they are independent.
- The five-line grammar is pinned to the side of the case like an index card.

**S2.2: A database of links**
- Prolog keeps a **database** of facts and rules. At the `?-` prompt, `consult(links)` reads a file and adds its contents to the end of the database.
- The file records links between languages: Fortran → Algol 60 → CPL → BCPL → C → C++, and Algol 60 → Simula 67 → C++ and Smalltalk-80. Eight facts, `link(fortran, algol60)` and so on. `link` is now a relation on atoms.
- A query is a list of terms, read *term₁ and term₂ and … ?* Queries are also called **goals**, and their parts **subgoals**. `?- link(cpl,bcpl), link(bcpl,c).` has no variables: `yes`.
- A variable in a query asks whether some object exists: `?- link(algol60,L), link(L,M).` asks *are there L and M such that algol60 links to L and L links to M?* A **solution** is a binding of the variables that makes the query true. Prolog answers `L = cpl, M = bcpl`. Press return to stop (`yes`), or type `;` for another: `L = simula67, M = cplusplus ;` `L = simula67, M = smalltalk80 ;` `no`.
- Variables can go anywhere: `?- link(L, bcpl).` asks what links to BCPL; `?- link(bcpl, M).` asks what BCPL links to.

*Animation, slide S2-2 · A database of links*
- **The language metro map** (a recurring element through S2.4). On `consult(links)` the eight facts scroll into a database panel. As each one lands, its one-way line is drawn between stations: Fortran, Algol 60, CPL, BCPL, C, C++, Simula 67 and Smalltalk-80.
- `?- link(cpl,bcpl), link(bcpl,c).` The two segments flash in turn: `yes`.
- `?- link(algol60,L), link(L,M).` A two-stop journey from Algol 60. The first route, CPL then BCPL, lights, and the reply `L = cpl, M = bcpl` prints. On each `;` the next two-stop route lights, until none is left and the reply is `no`.
- `link(L, bcpl)` and `link(bcpl, M)`: the unknown end of a segment blinks, first at the start of the line and then at its end.

**S2.3: Rules that hold for all**
- A rule `head :- condition₁, …, conditionₖ` reads *head if condition₁ and … and conditionₖ*. A fact is a head with no conditions.
- `path(L, L).` A path of zero links goes from anything to itself. `path(L, M) :- link(L, X), path(X, M).` A path from `L` to `M` is a link to some `X` and then a path from `X` to `M`.
- Variables in a rule are read **for all**: *for all L, path(L, L)*. A variable that appears only in the conditions, like `X`, is read **there exists**: *for all L and M, path(L, M) if there exists an X with link(L, X) and path(X, M)*.
- (Computed: `?- path(fortran, M).` gives nine answers. C++ comes up twice, once for each route.)

*Animation, slide S2-3 · Rules that hold for all*
- Callback to the metro map. `path(L, L)` gives every station a tiny loop of length zero. `path(L, M) :- link(L, X), path(X, M)` sends a train out of `L` along one link to `X`, and from there onward.
- `?- path(fortran, M).` The train visits stations in answer order, and each station lights with its answer number, 1 to 9 (computed). C++ gets two numbers, 6 and 8, and the two routes into it are traced in two colours.
- Over the rule's text, *for all* hangs above the head's `L` and `M`, and *there exists* above the `X` that appears only in the conditions.

**S2.4: If I can't prove it…** *(pause beat 1)*
- `?- link(lisp, scheme).` gets `no`. The database says nothing about Lisp. Prolog's `no` is **negation as failure**: "If I can't prove it, it must be false."
- `not(P)` works the same way: it succeeds when Prolog **fails** to deduce `P`. That is not logical negation.
- Are there two languages `L` and `M` with links to the same `N`? `?- link(L,N), link(M,N).` First answer: `L = fortran, N = algol60, M = fortran`, the same language twice. Add `not(L=M)`: `L = c, N = cplusplus, M = simula67 ;` `L = simula67, N = cplusplus, M = c ;` `no`.
- Pause: the same three subgoals, `not(L=M)` first. What happens? *(`no`. At the start `L` and `M` are unknown; unknowns can be made equal, so `L=M` succeeds and `not(L=M)` fails. Rule of thumb: use `not` on values that are already known.)*

*Animation, slide S2-4 · If I can't prove it…*
- **The database is a snow globe**: the metro map sealed under glass, the closed world. Lisp and Scheme are drawn outside it. `?- link(lisp, scheme).` The search shakes the globe, `snowFall` (its only use) swirls inside, and when it settles nothing has been found: *no: can't prove it*.
- `not(P)`: a small caption under the globe, *succeeds when P can't be proved*.
- `?- link(L,N), link(M,N).` Tokens `L` and `M` both land on Fortran: *the same language*. With `not(L=M)`, the pair C and Simula 67 lights, both lines into C++, then the same pair the other way round, then `no`.
- During the countdown only the reordered query and the question show.
- The answer: `L` and `M` are two blank tokens. `L=M` snaps them together at once, because unknowns can be made equal, so `not(L=M)` fails and the reply is `no`. The rule of thumb is written under it.

**S2.5: Unification**
- How does Prolog solve `?- f(X,b) = f(a,Y).`? `X = a`, `Y = b`.
- An **instance** of a term substitutes terms for its variables, the same term for every occurrence of a variable. `f(a,b)` is an instance of `f(X,b)` and of `f(a,Y)`. `g(a,a)` and `g(h(b),h(b))` are instances of `g(X,X)`; `g(a,b)` is not.
- Two terms **unify** if they have a common instance. `f(X,b)` and `f(a,Y)` unify, through `f(a,b)`. Deduction in Prolog rests on unification.
- It happens implicitly whenever a rule is applied: given the fact `identity(Z,Z).`, the query `?- identity(f(X,b), f(a,Y)).` unifies `Z` with both terms, so in effect `f(X,b)` with `f(a,Y)`: `X = a, Y = b`.

*Animation, slide S2-5 · Unification*
- **Fill-in-the-blank forms.** Two forms, `f( ___ , b )` and `f( a , ___ )`, with the blanks labelled `X` and `Y`. They slide on top of each other, and each blank is filled from the word on the other form: `X` gets `a`, `Y` gets `b`. Both forms now read `f(a,b)`, the common instance.
- `g(X,X)` is one form whose two blanks are tied with a dashed thread: the same variable. Laid over `g(a,a)` and over `g(h(b),h(b))`, it fills. Over `g(a,b)`, the first blank fills with `a`; the tied blank already reads `a` and can't take `b`, and the form outlines red.
- `identity(Z,Z)`: a form with two tied blanks. `f(X,b)` drops into one and `f(a,Y)` into the other. The tie makes them one, and each fills the other's blank.

**S2.6: = is not arithmetic**
- `=` is unification, so `?- X = 2+3.` binds `X` to the term `2+3`: `X = 2+3`.
- `is` evaluates: `?- X is 2+3.` gives `X = 5`, and `?- X is 2+3, X = 5.` succeeds.
- `?- X is 2+3, X = 2+3.` gets `no`: `2+3` is the operator `+` applied to `2` and `3`, a different term from the integer `5`, so they don't unify.

*Animation, slide S2-6 · = is not arithmetic*
- `X = 2+3`: the expression goes into `X`'s box untouched, drawn as a tiny tree, `+` over `2` and `3`.
- `X is 2+3`: the expression is keyed into a pocket calculator. Its display reads `5`, and `5` drops into `X`.
- `X is 2+3, X = 2+3`: `X` holds the single leaf `5`. The tree `2+3` is lowered over it, the shapes don't match, and the reply is `no` with a red outline.

## S3. Data structures in Prolog (~2.0 min) *[§11.3, Figs. 11.6–11.8, Examples 11.2–11.3]*

**S3.1: Lists are terms**
- `[a,b,c]` can also be written `[a,b,c|[]]`, `[a,b|[c]]` or `[a|[b,c]]`: elements up front, then `|` and the rest of the list.
- No head and tail operators are needed; unification takes lists apart. `?- [H|T] = [a,b,c].` → `H = a, T = [b,c]`. And partly known lists meet halfway: `?- [a|T] = [H,b,c].` → `T = [b,c], H = a`.
- In Prolog, `append([], Y, Y).` and `append([H|X], Y, [H|Z]) :- append(X, Y, Z).` compute any argument from the other two (the three queries of S1.3, now as Prolog), and reject `append(X, [d,c], [a,b,c,d])`.
- The brackets are only sugar. `[H|T]` is the term `.(H,T)`, the dot playing the part of `cons` in Lisp, so `[a,b,c]` is `.(a, .(b, .(c, [])))`, and `?- .(H,T) = [a,b,c].` → `H = a, T = [b,c]`.

*Animation, slide S3-1 · Lists are terms*
- **Syntactic sugar, made literal.** The four spellings `[a,b,c]`, `[a,b,c|[]]`, `[a,b|[c]]` and `[a|[b,c]]` are crusted with sugar crystals. The crystals dissolve, and all four turn out to be the same term, `.(a, .(b, .(c, [])))`, drawn as a chain of dots.
- `[H|T] = [a,b,c]`: the `|` lines up with the first dot, and `H` and `T` drop out as `a` and `[b,c]`. `[a|T] = [H,b,c]`: two partial chains slide together, and each fills the other's hole.
- The two `append` rules sit in a code panel beside it; S1.3's three answers replay there as Prolog replies.

**S3.2: Trees are terms**
- Every tree can be written as a term and every term drawn as a tree. Binary trees: the atom `leaf`, and `nonleaf(S,T)` for a node with two subtrees.
- A **binary search tree** is `empty` or `node(K,S,T)`: an integer `K`, smaller keys in the left subtree `S`, larger in the right subtree `T`. The same nine keys can make different trees.
- `member` in three rules: `member(K, node(K,_,_)).` `K` is in the tree if it's at the root. `member(K, node(N,S,_)) :- K < N, member(K, S).` Otherwise, if `K < N`, look left. `member(K, node(N,_,T)) :- K > N, member(K, T).` If `K > N`, look right. (Computed: `9` is found, `11` is not.)
- `empty` and `node` play the part of a datatype's constructors in a typed language. And because one variable can appear twice, `node(K,S,S)` is a node whose two subtrees are the same shared tree.

*Animation, slide S3-2 · Trees are terms*
- The terms of the leaf-and-nonleaf trees are typed in order, and each grows its tree as it is written: a hollow dot for `leaf`, a filled dot for `nonleaf`.
- **A pinball table.** The search tree rooted at 15 is laid out as the playfield, and the key `9` is a ball launched in at the root. At each node a flipper kicks it left or right, with the comparison written beside the flipper (`9 < 15`, `9 > 2`, `9 < 10`), and it comes to rest on node 9: `yes`. Then `11`: left at 15, right at 2, right at 10, left at 12, into `empty`. The ball drains: `no` (computed).
- The second tree, rooted at 10, appears beside it. Read in order, both give `0 2 3 9 10 12 15 16 19`.
- `node(K,S,S)`: two arrows leave one node and meet on a single shared subtree. One grey line, labelled *in a typed language*: `datatype searchtree = empty | node of int * searchtree * searchtree`.

## S4. Programming techniques (~3.6 min) *[§11.4, Figs. 11.9–11.11, Examples 11.4–11.5]*

**S4.1: Guess and verify** *(pause beat 2)*
- These techniques use Prolog's two strengths. **Backtracking** finds a solution if there is one. **Unification** lets a variable hold a place for data to be filled in later.
- A **guess-and-verify** query asks *is there an S such that guess(S) and verify(S)?* Prolog generates solutions to the guess until one passes the verify. It is also called **generate-and-test**.
- `overlap(X, Y) :- member(M, X), member(M, Y).` Two lists overlap if some `M` is a member of both. With `member(M, [M|_]).` and `member(M, [_|T]) :- member(M, T).`, `?- overlap([a,b,c,d], [1,2,c,d]).` gets `yes`: the guess offers `a`, then `b`, which fail the verify, then `c`, which passes.
- Pause: `?- member(M, [a,b,c,d]), member(M, [1,2,c,d]).` Every answer, in order? *(`M = c ;` `M = d ;` `no`.)*
- Order matters for efficiency: **make the guess the subgoal with fewer solutions.** `?- X = [1,2,3], member(a,X).` → `no` at once. `?- member(a,X), X = [1,2,3].` never finishes. `member(a,X)` has infinitely many solutions, `X = [a|_]`, `[_,a|_]`, `[_,_,a|_]`, …, and none of them is `[1,2,3]`.

*Animation, slide S4-1 · Guess and verify*
- **A police lineup.** The elements of `X`, `a b c d`, step up one at a time against the height-chart wall: the guess. The witness is the list `[1,2,c,d]`. It shakes its head at `a` and `b` and recognises `c`: `yes`.
- During the countdown only the query and the question show.
- The answer: the lineup runs through all four. `c`, then `d`, are recognised in turn, and the replies print `M = c ;`, `M = d ;`, `no`.
- Goal order. `X = [1,2,3], member(a,X)`: one candidate walks in and is rejected at once: `no`. `member(a,X), X = [1,2,3]`: the candidates never stop coming, `[a|_]`, `[_,a|_]`, `[_,_,a|_]`, …, each with `a` one place further along. None of them is `[1,2,3]`, and a count of candidates climbs.

**S4.2: Open lists**
- `leaf` and `nonleaf(leaf,leaf)` are completely specified. `[a,b|X]` is only **partially specified**: it starts `a`, `b`, and `X` stands for the rest. Unify `X` with `[]` and it's `[a,b]`; with `[c]`, it's `[a,b,c]`.
- An **open list** ends in a variable, its **end marker**; an empty open list is just an end marker; a **closed** list is one that isn't open. Prolog names its own variables `_1`, `_2`, …: `?- L = [a,b|X].` → `L = [a,b|_1], X = _1`.
- An open list grows by unifying its end marker: `?- L = [a,b|X], X = [c|Y].` → `L = [a,b,c|_2]`, with `Y = _2` the new end marker. Unifying an end marker is like assigning to it, and the end of the list is reached in constant time.

*Animation, slide S4-2 · Open lists*
- `[a,b|X]` is drawn as box-and-arrow cells. Everything past `b` is a cloud of `radialProgressivePixelate` (its only use): the rest of the list, not yet known.
- Unify `X` with `[]`, and the cloud resolves into `[]`. Reset. Unify `X` with `[c]`, and it resolves into a cell `c` followed by `[]`.
- `L = [a,b|X], X = [c|Y]`: the pixels pull back to reveal cell `c` and a new, smaller cloud. The end-marker label changes from `_1` to `_2`.
- A single arrow runs from the end-marker variable straight to the cloud: the end is reached without walking the list.

**S4.3: Queues**
- A queue is `q(L,E)`: an open list `L` and its end marker `E`. The queue holds the elements of `L` that come before `E`.
- Four rules: `setup(q(X,X)).` `enter(A, q(X,Y), q(X,Z)) :- Y = [A|Z].` To enter `A`, bind the end marker `Y` to `[A|Z]` with a fresh end marker `Z`. `leave(A, q(X,Z), q(Y,Z)) :- X = [A|Y].` To leave, take the head off `L`. `wrapup(q([],[])).`
- `?- setup(Q), enter(a,Q,R), enter(b,R,S), leave(X,S,T), leave(Y,T,U), wrapup(U).` `setup` makes `q(_1,_1)`. Entering `a` binds `_1` to `[a|_2]`; entering `b` binds `_2` to `[b|_3]`. Each `leave` moves the front along the same list: `X = a`, `Y = b`. `wrapup` checks the queue is empty by unifying `_3` with `[]`.
- Surprise: a **deficit queue**. An element can leave before it enters. `?- setup(Q), leave(X,Q,R), enter(a,R,S), wrapup(S).` → `X = a`. `X` leaves as an unknown and is filled in later, when `a` enters.

*Animation, slide S4-3 · Queues*
- **A washing line with two clothes pegs**: the front peg `L` and the back peg `E`. After `setup`, both pegs sit on the same spot, `_1`.
- `enter(a,…)` hangs a card `a` at the back peg, and the back peg slides right to `_2`; `enter(b,…)` does the same. `leave(X,…)` slides the front peg past `a`, and `X = a`; `leave(Y,…)` past `b`, and `Y = b`. `wrapup` finds the pegs together again, and the end of the line is tied off as `[]`.
- The deficit queue: the front peg slides past a blank card marked `X`. Later `enter(a,…)` writes `a` on that very card, and `X` now reads `a`.

**S4.4: Difference lists**
- Open lists are faster than closed ones but change under you when an end marker is bound. **Difference lists** keep track of that. `dl(L,E)` is a list `L` and a suffix `E` of it; its contents are the elements of `L` that are not in `E`.
- `dl([a,b],[])`, `dl([a,b,c],[c])`, `dl([a,b|E],E)` and `dl([a,b,c|F],[c|F])` all hold `[a,b]`. The two variables point straight at both ends of the contents.
- So append is one nonrecursive rule, constant time: `append_dl(X, Y, Z) :- X = dl(L,M), Y = dl(M,N), Z = dl(L,N).` If `X` runs from `L` to `M` and `Y` from `M` to `N`, their append runs from `L` to `N`. (Computed: `dl([a,b|M],M)` and `dl([c|N],N)` give `dl([a,b,c|N],N)`.)
- `contents(X, dl(L,E)) :- append(X, E, L).` says what the contents are: `?- contents([a,b], dl([a,b,c],[c])).` → `yes`, and with the open `dl([a,b,c|F],[c|F])` too.

*Animation, slide S4-4 · Difference lists*
- The four difference lists holding `[a,b]` are stacked up. Each is a list with an `L` marker at its start and an `E` marker where the contents stop, with the contents tinted between them.
- `append_dl`: two lengths, `dl(L,M)` and `dl(M,N)`. One ends in a press-stud half labelled `M`, and the other begins with the matching half, also `M`. They press together with one click, without walking along the first list, and the result spans `L` to `N`. Computed: `dl([a,b,c|N],N)`.
- `contents([a,b], dl([a,b,c],[c]))` is checked by `append`, and the reply is `yes`.

## S5. Control in Prolog (~4.4 min) *[§11.5, Figs. 11.12–11.19, Examples 11.6–11.8]*

**S5.1: Unification, precisely**
- A **substitution** maps variables to terms, written `{V → [b,c], Y → [a,b,c]}`; a variable is never mapped to a term containing itself.
- `Tσ` is `T` with `σ` applied. A variable in `σ` is replaced, any other variable is left alone, and `f(T₁, …, Tₖ)σ` is `f(T₁σ, …, Tₖσ)`. So `Yσ` = `[a,b,c]`, `Zσ` = `Z`, and `append([],Y,Y)σ` = `append([],[a,b,c],[a,b,c])`.
- `U` is an **instance** of `T` if `U = Tσ` for some `σ`. `σ` is a **unifier** of `T₁` and `T₂` if `T₁σ` and `T₂σ` are identical. It is the **most general unifier** if every other unifier's result is an instance of its result.
- `append([],Y,Y)` and `append([],[a|V],[a,b,c])` unify through `append([],[a,b,c],[a,b,c])`. Their most general unifier is `{V → [b,c], Y → [a,b,c]}`.

*Animation, slide S5-1 · Unification, precisely*
- **A printer's proof.** `append([],Y,Y)` is set in type. The substitution `{V → [b,c], Y → [a,b,c]}` is written in the margin as proof-reader's corrections.
- Applying `σ`, each marked variable is struck through and its replacement set in its place, while an unmarked `Z` stays as it is.
- Both terms, proofed with the same `σ`, come out as the same line: `append([],[a,b,c],[a,b,c])`.
- Tagged *for example*: `f(X) = f(Y)`. The most general unifier `{X → Y}` gives `f(Y)`. Another unifier, `{X → a, Y → a}`, gives `f(a)`, which drops onto `f(Y)` and fits as an instance of it.

**S5.2: One step of control**
- Start with the query as the current goal. While the goal isn't empty: take the **leftmost subgoal**; if some rule applies, take the **first applicable rule** and form a new goal; otherwise **backtrack**. Those are the two decisions that make Prolog's control: **goal order** and **rule order**.
- A rule `A :- B₁, …, Bⱼ` **applies** to subgoal `G₁` if its head `A` unifies with `G₁`. Its variables are first renamed, so they can't clash with the goal's. With `σ` the most general unifier, the goal `G₁, G₂, …, Gₖ` becomes `B₁σ, …, Bⱼσ, G₂σ, …, Gₖσ`.
- Example, with no backtracking: `?- suffix([a],L), prefix(L,[a,b,c]).`
  - `suffix([a],L)` becomes `append(_1,[a],L)`;
  - the fact `append([],Y,Y)` applies, with `{_1 → [], L → [a]}`, and leaves `prefix([a],[a,b,c])`;
  - that becomes `append([a],_2,[a,b,c])`, then `append([],_2,[b,c])`;
  - then the fact applies with `{_2 → [b,c]}`, and the goal is empty: `yes`, `L = [a]`.

*Animation, slide S5-2 · One step of control*
- **The current goal is a rack of letter tiles**, one subgoal per tile.
- The leftmost tile, `suffix([a],L)`, lifts off. The rule comes out of the rule book with its variables primed, `X′ Y′ Z′`, which is the renaming. Its head is matched against the tile, and the tile is replaced by the body tile `append(_1,[a],L)`. The substitution then runs along the rack, updating every `L`.
- Step by step to an empty rack: `yes`, `L = [a]`. Under the rack, two labels stay throughout: *leftmost tile*, *first rule*.

**S5.3: Search trees and backtracking**
- A **Prolog search tree** has a goal at each node and a child for each rule that applies to the node's leftmost subgoal, in rule order. Prolog explores it **depth-first**, left to right, and answers `yes` at every node whose goal is empty.
- `?- suffix([b],L), prefix(L,[a,b,c]).` The node `append(_1,[b],L), prefix(L,[a,b,c])` has two children, one per `append` rule.
  - The first, `{_1 → [], L → [b]}`, leads to `prefix([b],[a,b,c])`, then `append([b],_2,[a,b,c])`. No rule applies, because `b` isn't `a`. **Backtrack** to the nearest goal with an untried rule.
  - The second rule, `{_1 → [_3|_4], L → [_3|_5]}`, leads on to `yes` with `L = [a,b]`.
- The same control as a recursive procedure, `visit(G)`: if `G` is empty, succeed. Otherwise, for each rule that applies to its leftmost subgoal, in order, visit the new goal. When the rules run out, return. **Backtracking is returning to the caller.**

*Animation, slide S5-3 · Search trees and backtracking*
- **Ariadne's thread.** The search tree for `suffix([b],L), prefix(L,[a,b,c])` is drawn as branching passages, with substitutions written on the edges. A thread unwinds behind the search as it takes the first child.
- At `append([b],_2,[a,b,c])`, a dead end: *backtrack*. The thread winds back to the last junction with an untried passage, then runs down the second child to `yes`, `L = [a,b]`.
- Beside it, the procedure `visit(G)`: each step down stacks a frame, and as the thread rewinds the frames come off. *Backtracking is returning.*

**S5.4: Goal order changes the tree**
- Rules always apply to the leftmost subgoal, so the order of the subgoals shapes the search tree.
- `?- suffix([a],L), prefix(L,[a,b,c]).` finds `L = [a]` at once. Ask for another and it never answers. `suffix([a],L)` alone has infinitely many solutions, `[a]`, `[_1,a]`, `[_1,_2,a]`, …, and only the first is a prefix of `[a,b,c]`. The tree has one `yes` and then an infinite futile search.
- `?- prefix(L,[a,b,c]), suffix([a],L).` gives `L = [a] ;` `no`. Its tree is finite: `prefix` offers only `[]`, `[a]`, `[a,b]`, `[a,b,c]`. It backtracks once, at `[]`, before the `yes`.
- The same with a sublist that isn't there: `?- prefix(X,[a,b,c]), suffix([e],X).` → `no`. `?- suffix([e],X), prefix(X,[a,b,c]).` → never finishes.

*Animation, slide S5-4 · Goal order changes the tree*
- Two trees side by side.
- Left, suffix first: after its `yes`, the tree keeps growing down past the bottom of the frame. A depth gauge at the side reads deeper and deeper as `[_1,a]`, `[_1,_2,a]`, … each fail `prefix`.
- Right, prefix first: a finite tree with four children for the four prefixes, one backtrack, one `yes`, and a closed bottom line, *finished*.
- Then the `[e]` pair: prefix first ends in `no` on a closed tree; suffix first sends the gauge running again.

**S5.5: Rule order changes the search**
- Rule order fixes the order of a node's children, and so the order in which solutions are reached.
- `appen2` has `append`'s two rules swapped: the recursive rule first, the fact second. The two search trees are mirror images.
- `?- append(X,[c],Z).` goes from one solution to the next: `X = [], Z = [c] ;` `X = [_1], Z = [_1,c] ;` …
- `?- appen2(X,[c],Z).` never answers at all. Depth-first, it keeps taking the recursive rule, deeper and deeper down an infinite leftmost path, and never gets back to the fact.

*Animation, slide S5-5 · Rule order changes the search*
- **Two mine shafts.**
- `append`'s tree is a shaft with an answer seam at every level, just to the left: `X = []`, then `X = [_1]`, then `X = [_1,_2]`. A lamp collects one answer per level as it goes down.
- `appen2`'s tree is its mirror image. The recursive rule comes first, so the shaft sinks straight down, the answer seams all lie to its right, and the lamp never reaches one.

**S5.6: The occurs check**
- To save time, Prolog doesn't check whether a variable `X` **occurs** in a term `T` before unifying them. That check is the **occurs check**.
- `?- append([], E, [a,b|E]).` To match `append([],Y,Y)`, `Y` must unify with both `E` and `[a,b|E]`, a term containing `E`. Substituting, `E = [a,b|E] = [a,b,a,b|E] = [a,b,a,b,a,b|E] = …`, without end.
- Some Prologs build a **cyclic term** instead: a list whose tail points back to its own start.
- The same thing catches `contents`: `?- contents(X, dl([a,b|E],E)).` → `X = []` and `E = [a,b,a,b,a,b,…]`, because the first `append` rule unifies `E` with `[a,b|E]`.

*Animation, slide S5-6 · The occurs check*
- The expansion is written out: `E = [a,b|E] = [a,b,a,b|E] = [a,b,a,b,a,b|E] = …`.
- **A tape loop.** It becomes a strip of cells, `a b a b …`, run with `xyTranslate` (its only use), so the strip scrolls forever with no seam.
- On "cyclic term", it shrinks to two cells whose tail arrow bends back to the first.
- `contents(X, dl([a,b|E],E))`: the same strip turns up as `E`, with `X = []` beside it.

## S6. Cuts (~3.6 min) *[§11.6, Figs. 11.20–11.24, Examples 11.9–11.12]*

**S6.1: What a cut does**
- A **cut**, written `!`, prunes an unexplored part of the search tree. It saves futile searching and backtracking, and it lets Prolog express a kind of negation that Horn clauses can't.
- Cuts are controversial because they are **impure**. Pure logic doesn't depend on order; Prolog already only approximates it. With cuts, a program must be read **procedurally**, in terms of its computation.
- When a rule `B :- C₁, …, Cⱼ₋₁, !, Cⱼ₊₁, …, Cₖ` is applied, the cut tells control: when backtracking reaches here, go straight back past `Cⱼ₋₁, …, C₁` and `B`, **trying no remaining rules for any of them**.
- A cut as the first condition. Take `b :- c.`, `b :- d.`, `b :- e.`; a node `b, G` has three children. Change the second rule to `b :- !, d.`: the cut succeeds at once, and when backtracking returns through it, the rule `b :- e` is never tried.
- With `a(1) :- b.`, `a(2) :- e.`, `b :- c.`, `b :- d.`, `d.`, `e.`, the query `?- a(X).` gives `X = 1 ; X = 2 ; no`. (`c` has no rules, so it fails.) Change `b :- c` to `b :- !, c`: `c` fails, the cut stops `b :- d` being tried, and only `X = 2` is left.

*Animation, slide S6-1 · What a cut does*
- **The search tree is drawn on paper**, and the `!` is a perforated line across the branches not yet tried. When backtracking reaches the `!`, the paper tears along the perforation with `tear` (its only use), and the torn-off branches drift away.
- `b, G` and its three children: changing the second rule to `b :- !, d` tears off the branch for `b :- e`.
- The `a(X)` example, without and then with the cut:
  - without: `c` is a dead end, `d` gives `X = 1`, `e` gives `X = 2`;
  - with: `!, c` fails, the tear takes `d` with it, and only `X = 2` is left.

**S6.2: A cut between guess and verify** *(pause beat 3)*
- `conclusion(S) :- guess(S), !, verify(S)` keeps **only the first guess**.
- The rules: `a(X) :- b(X).`, `a(X) :- f(X).`, `b(X) :- g(X), v(X).`, `b(X) :- X = 4, v(X).`, `g(1).`, `g(2).`, `g(3).`, `v(X).`, `f(5).` `?- a(Z).` gives `Z = 1, 2, 3`, from `g`; then `4`, from `b`'s second rule; then `5`, from `a`'s second rule.
- Pause: put a cut in `b`'s first rule, `b(X) :- g(X), !, v(X).` Which of the five answers survive? *(`1` and `5`. The cut keeps `g`'s first value and discards `b`'s second rule; `a`'s second rule is outside its reach.)*
- Cuts are easily misunderstood. With the cut, `a(2)`, `a(3)` and `a(4)` are each `yes`. With `Z` already known, `g(2)` and `g(3)` succeed on the first try, so nothing needs backtracking. And `g(4)` fails before the cut is reached, so `b`'s second rule is still tried.

*Animation, slide S6-2 · A cut between guess and verify*
- The full search tree for `a(Z)`, with its five `yes` leaves, `1` to `5`.
- On "keeps only the first guess", a drawbridge appears just past the `!` in `b`'s first rule. Once `g(1)` has crossed it, the bridge lifts, leaving `g(2)`, `g(3)` and `b`'s second rule on the far side.
- During the countdown only the rules (with the cut) and the question show.
- The answer: leaves `2`, `3` and `4` go grey; `1` and `5` stay lit.
- Then three small trees, for `a(2)`, `a(3)` and `a(4)`. In the first two, nothing ever needs to go back over the bridge. In the third, `g(4)` fails before the bridge, which never lifts, and `b`'s second rule answers `yes`.

**S6.3: Green cuts and red cuts**
- A **green cut** prunes only branches that can't succeed: the program gets faster, and its answers don't change. A cut that isn't green is **red**.
- Cuts also save memory: without them, every rule application and unification must be kept until the computation succeeds or backtracks.
- The tree `member` rules are mutually exclusive: only one of `K = N`, `K < N`, `K > N` holds. So `member(K, node(N,S,_)) :- K < N, !, member(K, S).` is green. It is reached only when `K < N`, and then the third rule can't apply anyway. It pays off when `K < N` but `K` isn't in the tree: without the cut, Prolog would backtrack and test `K > N`, uselessly, at every level. (Computed: the same answers with and without the cut.)

*Animation, slide S6-3 · Green cuts and red cuts*
- The tree-search `member` rules, with the `!` drawn in green.
- A failing search for a small key, shown both ways. Without the cut, a wasted `K > N` test fails at every level. With the cut, that branch is never tried, and the answers are the same: *green*.
- Then S6.2's pruned tree returns, and `hue` (its only use) swings it from green to red: that cut changed the answers, so it is *red*.
- On "memory", a column of recorded rule applications beside the tree shortens as the cut commits.

**S6.4: lookup, with and without a cut**
- Compilers written in Prolog have used relations like `lookup` on their symbol tables. Here, for simplicity, it is a linear search through key–value pairs `(K,V)` in an open list.
- `lookup(K,V,[(K,W)|_]) :- !, V = W.` and `lookup(K,V,[_|Z]) :- lookup(K,V,Z).` `install` is the same without the cut.
- One relation both enters and finds. `?- lookup(p,72,D).` → `D = [(p,72)|_1] ;` `no`: it adds the pair at the open end. `?- lookup(p,72,D), lookup(p,73,D).` → `no`: one key, one value. `?- lookup(1,58,D), lookup(p,72,D), lookup(p,Y,D).` → `D = [(1,58),(p,72)|_1], Y = 72`.
- How the cut does it: the first rule unifies the table's next pair with `(K,W)`, and the cut commits to that pair. If `V = W` then fails, as with `73 = 72`, the whole lookup fails rather than looking further.
- Without the cut, `install(p,72,D)` has infinitely many answers: `[(p,72)|_1]`, `[_2,(p,72)|_3]`, `[_2,_4,(p,72)|_5]`, …. It also lets one key have two values: `install(p,72,D), install(p,73,D)` gives `[(p,72),(p,73)|_1]`.

*Animation, slide S6-4 · lookup, with and without a cut*
- **A hotel register.** The open list is a guest book whose blank lines go on forever.
- `lookup(p,72,D)`: the pen writes `(p,72)` on the first blank line, and the ink sets. That is the cut: committed. `lookup(p,73,D)`: the pen finds `p`'s line, `73` isn't `72`, and it may not move on: `no`.
- `lookup(1,58,D), lookup(p,72,D), lookup(p,Y,D)`: two lines are written, and the third call reads `Y = 72`.
- `install`, without the cut: the pen hovers over each blank line in turn, `[(p,72)|_]`, `[_,(p,72)|_]`, …, one answer per line. Then two lines for `p`, `72` and `73`.

**S6.5: Negation as failure, from the inside**
- `not` is two rules: `not(X) :- X, !, fail.` and `not(_).` Try `X` as a goal. If it succeeds, the cut commits and `fail` forces failure. If it fails, the second rule succeeds, since `_` matches anything.
- `?- X = 2, not(X = 1).` binds `X` to `2`, then tries `2 = 1`. That fails before the cut, so `not(_)` succeeds: `X = 2`.
- `?- not(X = 1), X = 2.` tries `X = 1`, which succeeds with `X` unbound; the cut and `fail` make the whole query fail: `no`. `X = 2` is never reached.
- So `not` is safe on a term with no variables, where unification has nothing to change.

*Animation, slide S6-5 · Negation as failure, from the inside*
- **A mousetrap** set on `not(X) :- X, !, fail.`: the cut and `fail` are the spring and the bar.
- `X = 2, not(X = 1)`: the goal `2 = 1` fails before it reaches the trap, and the second rule's open door, `not(_)`, lets the query through: `X = 2`.
- `not(X = 1), X = 2`: `X = 1` succeeds, because `X` is still unbound. It reaches the cut, and the trap snaps: `fail`, `no`. `X = 2` greys out, never reached.
- The two small search trees build beside the trap as it runs.

## S7. Close (~0.8 min) *[Bibliographic notes]*

**S7.1: Where Prolog came from**
- **Prolog** is *programmation en logique*, created by Alain Colmerauer and Philippe Roussel in 1972. It drew on van Wijngaarden's W-grammars, used to describe Algol 68, and on Robinson's 1965 resolution principle for mechanical theorem proving.
- Kowalski, looking back: "I value most the discovery that computation could be subsumed by deduction." For Colmerauer, the Horn-clause definition of appending lists was the example most characteristic of logic programming.
- It spread slowly: there were few convincing examples, implementations were inadequate, and Lisp was already there. Warren's interpreters and compilers did much to change that. Difference lists were Colmerauer's contribution to the first interpreter, and cuts were introduced to save memory.

*Animation, slide S7-1 · Where Prolog came from*
- The history is entered as a small database, tagged *illustration*: `influenced(w_grammars, prolog).` and `influenced(resolution, prolog).` The query `?- influenced(X, prolog).` replies `X = w_grammars ;` `X = resolution ;` `no` (computed). Kowalski's line is typed as a comment above it, `% computation could be subsumed by deduction`.
- *1972 · Colmerauer and Roussel* and *programmation en logique* are set as the database's title line.
- The slow years and Warren's implementations are three short lines in plain type beneath it.

**S7.2: Logic plus control**
- Recap: relations instead of functions; facts and rules; queries answered by unification and depth-first search; terms as data, with variables as holes to fill later.
- And the price of fixed control: goal order and rule order decide whether an answer comes, and the cut and `not` must be read as procedures. *Algorithm = logic + control*: Prolog gives you the control, and you need to know what it is.

*Animation, slide S7-2 · Logic plus control*
- Callback to the music box. The drum now carries a pin for each program in the video: `append`, `path`, `member`, the queue, `lookup`. It plays, and the crank turns left to right.
- On "goal order and rule order", two pins are swapped and the tune loops on one bar. They swap back, and it plays through.
- The last card: *algorithm = logic + control*.

## Storyboard notes (2026-12-10)

The storyboard is `storyboard/index.html`: 31 scenes in 8 chapters, about 20 minutes of narration (21:18 by the script-based estimate, which runs slow), with 160 stills that are frames of the video itself, one per narration cue plus each scene's end state. The Remotion project is `video/`, built from the *Car, Cdr, Cons* kit.

- **Narration.** Written as data in `video/src/script/p1.mjs` and `p2.mjs`, with `{cue}` marks and `<gap 4>` at the three pauses. The first draft ran about 27 minutes at the voice's real pace, so every beat was tightened to about 16,100 characters. No point in the outline was dropped; some examples are now shown rather than read out (the eight link facts, the four difference lists, S0501's apply rule, S0503's `visit`).
- **Every answer is computed.** `video/src/prolog.ts` is a TypeScript port of `check/miniprolog.py` (`ask`, `session`, `trace`). `trace` builds a query's search tree with the substitutions on its edges, numbering fresh variables in order of first appearance; it reproduces the source's search-tree labels exactly (`{_1 → [], L → [b]}`, `{_1 → [_3|_4], L → [_3|_5]}`, `{_3 → a}`, `{_6 → [c]}`), and marks the rules a cut removes as pruned. `check/engine-test.ts` runs it in Node.
- **Changes from the per-slide animations:**
  - S0001: the quote text sits over the `lightLeak` rather than inside it; inside, the leak washed the text out.
  - S0002: the drum's three rules (`p :- q1, q2.`, `q1.`, `q2.`) are made up and tagged *for example*.
  - S0101: the `scale` squeeze stops at about 0.64, so the rows stay legible.
  - S0103: at the jam the lamp lights *fail* (it was just relabelled *yes / fail*), with a note *Prolog prints no*.
  - S0201: the independent blanks are shown in `member(K, node(K,_,_))`.
  - S0203: the train makes only the first hop, then the nine answers appear as numbered badges on the stations.
  - S0205: the two forms merge into one once their blanks are filled.
  - S0401: candidate placards print `_` where the engine prints `_1`, `_2`, as the outline writes `[a|_]`.
  - S0402: the second transcript names the new end marker `_2`, as the source and the narration do.
  - S0503: the edge labels are drawn by the scene at 20 px; the thread runs beside the goal boxes.
  - S0504: the infinite tree is shown one candidate per row (`L = [a]`, `[_1,a]`, …), each checked by `prefix`, beside a depth gauge; the finite tree is the root and its four prefixes.
  - S0505: `appen2`'s shaft flips in as the mirror image of `append`'s; its unreached answer seams are grey.
  - S0506: `xyTranslate` doesn't wrap, so the canvas is one `a,b` period wider than a clipped window and the offset runs modulo the period; the loop still has no seam.
  - S0601: `tear` runs twice in the one scene, on `b :- e` and on `d` in the `a(X)` tree: one meaning, a cut tearing off untried branches.
  - S0602: the drawbridge appears at the cue but lifts only after the countdown, so it doesn't give the answer away.
  - S0603: the tree-search subtrees are abbreviated `node15`, `node2`, … with a legend. The red cut is S0602's tree drawn in green, which `hue` turns red.
  - S0702: the pin labels are drawn by the scene, so two of them can swap.
- **Pitfalls found:** `HtmlInCanvas` fails ("no cached paint record") when its canvas reaches past the 1920 px frame or sits under a CSS mask. JetBrains Mono has no `⟨⟩`. Matching narration words by regex misfires on letter-by-letter names like "C P L"; match by word index instead.

---

## Appendix A: Facts to confirm or decide before building

1. **Wrong variable in a printed answer** (§11.5, p. 458). The reordered query `?- prefix(X,[a,b,c]), suffix([a],X).` is shown answering `L = [a] ;` `no`. Its variable is `X`; Fig. 11.18 draws the same query with `L`. The video writes the query with `L` throughout, so the answer `L = [a]` is right (S5.4).
2. **"Phillipe Roussel"** (bibliographic notes). The name is Philippe Roussel; the epigraph's citation, Colmerauer and Roussel [1993], has it right. The video spells it Philippe.
3. **An undefined predicate** (Example 11.9). The database has no clause for `c`, and the search tree treats `b :- c` as failing. That was the behaviour of the Edinburgh systems; in ISO Prolog, calling an undefined procedure is an error unless the `unknown` flag is set to `fail`. The video says *`c` has no rules, so it fails* and shows the tree as the source draws it. The checker treats undefined predicates as failing.
4. **"Still the only widely available language of its kind"** (opening, 1996). No longer true: there are other logic languages (Mercury, Datalog engines, answer-set solvers, miniKanren) and many Prologs. The video leaves the claim out.
5. **Edinburgh Prolog and the ISO standard.** Prolog was standardized as ISO/IEC 13211-1 in 1995. Modern systems usually answer `true`/`false` rather than `yes`/`no`, and write negation as failure `\+`; most still accept `not/1`. **Decision:** the video uses the source's `yes`, `no` and `not` throughout, and S0.2 calls it "classic Edinburgh Prolog" (recommended). Or add one on-screen footnote in S2.4: *today: `\+`, and `true`/`false`*.
6. **The list functor.** `[H|T]` as `.(H,T)` is classic and ISO Prolog. SWI-Prolog 7 (2014) changed its list constructor to `'[|]'`, so there `.(H,T) = [a,b,c]` fails. The video says "in classic Prolog" once, in S3.1.
7. **Cyclic terms** (§11.5, occurs check). Some modern systems (SWI-Prolog among them) build the cyclic term and print `E = [a,b|E]`; others loop. The video shows the expansion as the explanation of why it never ends, then says "some Prologs build a cyclic term instead", as the source does.
8. **Machine variable names.** `_1`, `_2`, … follow the source. Real systems print `_G123`, `_123` or `_A`. The video keeps the short names and never claims they are what a particular system prints.
9. **Dates and attributions** taken from the source and consistent with the standard histories: Prolog 1972 (Colmerauer and Roussel, Marseille); Kowalski's "Algorithm = Logic + Control", Communications of the ACM, 1979; Horn, 1951; Robinson's resolution principle, 1965; W-grammars and Algol 68 (van Wijngaarden et al.); Warren's compiler work. "Cuts were introduced by Colmerauer to conserve memory" is the source's claim; S7.1 says only "cuts were introduced to save memory".
10. **Checked by script** (`products/logic-plus-control/check/check.py`, on the small Prolog in `miniprolog.py`): every query in the source as printed, **90 checks, all passing**. They include:
    - Fig. 11.1 and Example 11.2 (`append` in all directions, and the inconsistent query);
    - every `link` query, including both of Example 11.1's;
    - unification, `identity`, and the four `=`/`is` queries;
    - the list notations, the dot term, and `[a|T] = [H,b,c]`;
    - both binary search trees of Fig. 11.7, read from the page image (in-order traversal sorted, both holding the same nine keys);
    - `overlap` and its generated and tested values, and both goal orders of `member(a,X)` with `X = [1,2,3]`;
    - the open-list queries; the queue run of Fig. 11.11 and the deficit queue; all four difference lists, `append_dl` and the runaway `contents` query;
    - every query of §11.5: sublist in both orders, `append`/`appen2`, Examples 11.7–11.8, the most general unifier, and the occurs-check query;
    - Examples 11.9–11.12, with and without their cuts (both versions of `lookup`);
    - both `not` queries.

    Computed extras, not in the source: `sublist([b,c],[a,b,c,d])`, `path(fortran, M)`'s nine answers, the queue run's `X = a, Y = b`, `append_dl` on two lists, the green cut's unchanged answers, and, for the animations, `f(X) = f(Y)` (S5.1) and the history query (S7.1).
11. **Back and forward references** to ML's binary trees (§9.5) and within the chapter ("Section 11.3", "Section 11.5", "Section 11.6", "page 436") are dropped. The runaway `contents` query moves from §11.4 to S5.6, where it is explained.
12. **Exercises 11.1–11.10 aren't used** (Appendix D).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Prolog | PRO-log | "Prolog" |
| *programmation en logique* | pro-gram-ah-SYON on lo-ZHEEK | test; else say "programming in logic" |
| Colmerauer | kol-meh-roh-AIR | "Colmerauer"; test, fall back to "Col-meh-roh-air" |
| Roussel | roo-SELL | "Roussel" |
| Kowalski | ko-VAL-skee | "Kowalski" |
| van Wijngaarden | fan VINE-gar-den | "van Wijngaarden"; test |
| `:-` | if | "if" (never read the symbols) |
| `?-` | — | not read |
| `[H|T]` | H bar T | "head H, tail T", or "H bar T" |
| `_1`, `_2` | underscore one | "underscore one" |
| `_` | underscore | "underscore", "the anonymous variable" |
| `!` | cut | "cut" |
| `appen2` | append-two | "append two" |
| `dl(L,E)`, `append_dl` | D-L | "D L", "append D L" |
| `q(L,E)` | Q of L, E | "Q of L and E" |
| `algol60`, `simula67`, `smalltalk80` | Algol 60, Simula 67, Smalltalk 80 | "Algol sixty", "Simula sixty-seven", "Smalltalk eighty" |
| `cpl`, `bcpl` | C-P-L, B-C-P-L | "C P L", "B C P L" |
| `cplusplus` | C plus plus | "C plus plus" |
| σ, `Tσ` | sigma, T sigma | "sigma", "T sigma" |
| `{V → [b,c]}` | V maps to b c | "V goes to the list b, c" |
| Horn clause | horn clause | "Horn clause" |
| Edinburgh | ED-in-bruh | "Edinburgh" |

## Appendix C: Build plan

The same Remotion pipeline as *Car, Cdr, Cons*:
- the project in `products/logic-plus-control/video/`, copied from that video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 11, and a `VIDEO_INDEX.md` row.

New pieces:
- a **Prolog listing** with `?-` queries, replies beneath, and `;`/`no` continuation;
- a **search-tree drawer**: goals at nodes, substitutions on edges, `yes` and `backtrack` leaves, and dotted pruned branches for cuts;
- a **box-and-arrow open-list drawer** with end-marker variables, for S4.2–S4.4;
- `miniprolog.py` ported to TypeScript (or its outputs exported as JSON), so every answer, binding and search tree on screen is computed, including the order of solutions and where a search runs away.

## Appendix D: Decisions

- **Title.** *Logic Plus Control* is a working title. Alternatives: *If I Can't Prove It*, *Yes, Fail, No*, *Ask in Any Direction*.
- **One video or two.** It fits one video of about 22 minutes. The natural split is after S3:
  1. relations, Prolog, unification and terms as data, about 10 min;
  2. techniques, control, cuts and negation, about 12 min.
- **Dialect** (Appendix A.5): classic `yes`/`no`/`not` throughout (recommended), or a one-line modern footnote.
- **Corrections** (Appendix A.1–A.2): silent (recommended), or pointed out.
- **Pause beats.** Other candidates:
  - `?- [a|T] = [H,b,c].` (`T = [b,c], H = a`);
  - `?- X is 2+3, X = 2+3.` (`no`);
  - `?- member(a,X), X = [1,2,3].` (runs forever);
  - `?- appen2(X,[c],Z).` (runs forever, no answer);
  - the deficit queue: what is `X`? (`a`);
  - `?- not(X = 1), X = 2.` (`no`).
- **Exercises not used:**
  - 11.1, family relations (sibling, sister, grandson, first cousin, descendant);
  - 11.2, queries with only `append` (third element, last element, all but the last, three copies, insertion);
  - 11.3, permutation, even length, merge, palindrome;
  - 11.4, adjacent duplicates;
  - 11.5, `insert` and `delete` on binary search trees;
  - 11.6, factorial with `is`, plain and tail-recursive;
  - 11.7, search trees for two `reverse`s;
  - 11.8–11.9, search trees for `member`;
  - 11.10, `append` with a cut in its fact.

  11.2, 11.6 and 11.10 would make a good worked-problems video.
- **Length.** If time is short, cut in this order:
  1. S5.1's formal definitions, keeping the most general unifier example;
  2. S4.4's difference lists, keeping one line on `dl(L,E)` in S5.6;
  3. S3.2's trees, keeping one line on `node(K,S,T)` for S6.3;
  4. S2.3's quantifier reading.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Part opener "Other Paradigms" (`overlap`, facts, rules and deduction) | S0.2, S4.1 |
| Ch. 11 epigraph (Colmerauer and Roussel 1993), opening (history, uses) | S0.1 |
| Opening: algorithm = logic + control, dialects, left-to-right control, Prolog vs logic programming | S0.2 |
| §11.1 opening, relations | S1.1 |
| §11.1 rules and facts, Fig. 11.1 | S1.2 |
| §11.1 queries (11.1)–(11.4) | S1.3 |
| §11.1 prefix, suffix, sublist, Fig. 11.2 | S1.4 |
| §11.2 terms, Fig. 11.4 | S2.1 |
| §11.2 interacting with Prolog, Figs. 11.3 and 11.5, existential queries | S2.2 |
| §11.2 universal facts and rules, `path` | S2.3 |
| §11.2 negation as failure, Example 11.1 | S2.4 |
| §11.2 unification | S2.5 |
| §11.2 arithmetic | S2.6 |
| §11.3 lists in Prolog, Example 11.2, terms as data | S3.1 |
| §11.3 trees as terms, Figs. 11.6–11.8, Example 11.3, sharing | S3.2 |
| §11.4 opening, guess and verify, Example 11.4, the hint | S4.1 |
| §11.4 variables as placeholders, open lists, Fig. 11.9 | S4.2 |
| §11.4 Example 11.5, queues, Figs. 11.10–11.11, deficit queues | S4.3 |
| §11.4 difference lists, `append_dl`, `contents` | S4.4 (runaway query: S5.6) |
| §11.5 unification and substitutions | S5.1 |
| §11.5 opening, Fig. 11.12, Example 11.6 (in part), applying a rule, Fig. 11.14, Example 11.7, Fig. 11.15 | S5.2 |
| §11.5 Prolog search trees, Example 11.8, Fig. 11.16, Fig. 11.17 | S5.3 |
| §11.5 goal order changes solutions, Fig. 11.18; Example 11.6's sublist queries | S5.4 |
| §11.5 rule order, Fig. 11.13, Fig. 11.19 | S5.5 |
| §11.5 the occurs-check problem | S5.6 |
| §11.6 opening, a cut as the first condition, Example 11.9, Fig. 11.20 | S6.1 |
| §11.6 the effect of a cut, Example 11.10, Figs. 11.21–11.23 | S6.2 |
| §11.6 programming applications of cuts, green and red, Example 11.11 | S6.3 |
| §11.6 Example 11.12, `lookup` and `install` | S6.4 |
| §11.6 negation as failure, Fig. 11.24 | S6.5 |
| Exercises 11.1–11.10 | not used (Appendix D) |
| Bibliographic notes | S7.1 |
