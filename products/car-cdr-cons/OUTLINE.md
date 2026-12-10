# Car, Cdr, Cons
### Functional programming with lists: Scheme, quoting, the structure of lists, list manipulation, a symbolic differentiator and simplifier, and how lists live in memory
*An explainer for Chapter 10, "Functional Programming with Lists", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 385–421 (PDF pp. 405–441). The source is a scan in `material/PL-con-con.pdf`. Code, figures and interpreter replies were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including the one on ML. Prefix notation, lists, recursion and lambda are each introduced where they're first needed.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 10.4", "Figure 10.8" or "Example 10.3". Section tags like *[§10.4]* are production notes only.
- **Forward and backward references are dropped.** The source points back to ML (§9.3's list functions, Fig. 9.4) and ahead to language definition (Chapter 13), to an interpreter for a subset of Scheme (Chapter 13) and to the lambda calculus (Chapter 14). The video says none of it. Standard ML appears once, in S0.2, as "a typed functional language" for contrast; lambda is credited to Church's lambda calculus in a phrase.
- **It is honest about dates.** The Scheme is the language of the early 1990s (the Revised⁴ Report). Where today's Scheme (R7RS, 2013) differs, the video uses today's behaviour or leaves the point out, and says nothing about the change (Appendix A.2–A.4).
- **Corrections are made silently on screen and listed in Appendix A.** One code listing in the source is inconsistent with the rest: `remove-if` is printed once with `nil` for the empty list, which the source itself says is not the empty list in Scheme.
- **Every value on screen is computed.** No Scheme system was available. A small Scheme interpreter in Python, with cons cells as objects so that `eq?` is pointer identity, ran every example in the source as printed: 103 interactions, all matching (Appendix A.10).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S1.5, S3.2 and S5.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: which parenthesis folds first, which branch `cdr` takes, which cell an arrow lands on. None is decoration.
  - **Every list, tree and value on screen is computed** by the Scheme model (Appendix A.10). The one made-up example, the scope demonstration in S0.2, is tagged *for example* and its answers were computed too.
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows; nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements:**
    - **masking-tape labels** for names bound by `define` and `let` (S1.1, S1.3, S1.5, S1.6);
    - **the list tree**, computed from the list (S2.1 onward; called back in S3.2, S5.2 and S7.2);
    - **the ladybug** that walks the tree, `car` down-left and `cdr` down-right (S2.3, S2.4; called back in S6.2 and S7.2);
    - **the cons cell**, first as a dot of the tree (S2.4), then as a two-compartment box (S6).
  - **Heavy effects, each used once and for one meaning.** By 2026-12-09 every effect had been used somewhere, so these are among the least used (checked against the ledger in `REMOTION_GUIDE.md` §11):
    - `paper`, McCarthy's 1960 typescript (S0.1);
    - `tvSignalOff`, the IBM 704 "long gone" (S6.1), used twice before;
    - `uvTranslate`, the copying collector's halves swapping (S6.4), never used before.
  - The first choices for many devices collided with earlier outlines and were replaced. Among them: nesting dolls, a typewriter, a nameplate, a trapdoor, a snapshot, marbles, falling leaves, a spindle, railway points, a switchboard, a toll gate, a shape sorter, a sieve, a tether, a chisel, a broom, calipers, tracing paper, a flip-book, transparencies, a relay baton, a stapler and a river delta.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~22 min (8 sections, 29 beats). The cuts in Appendix D bring it to about 19. |
| **Assumed audience** | Someone who has written recursive functions in some language and knows what a derivative is. No Lisp is assumed. Prefix notation, quoting and cons cells are introduced as they come. |
| **Thesis** | Lisp, the oldest functional language still in use, writes **programs and data the same way: as lists**. Scheme, a small Lisp with lexical scope and true first-class functions, shows the core: **prefix expressions**, `define` and `lambda`, `if` and `cond`, `let` and `let*`, and **quoting**, which turns an expression into data. A list is a chain of **cons cells**: `car` takes the head, `cdr` the tail, `cons` builds a new cell. A handful of short recursive functions (`length`, `append`, `map`, `remove-if`, `reduce`, association lists) do the everyday work. Because expressions are lists, **a symbolic differentiator** fits in a page: one function per kind of expression, with `map` doing the sums, and a **simplifier** cleans up what it produces. Underneath, every `cons` allocates a cell; `eq?` compares cells and `equal?` compares contents; **garbage collection** takes back the cells nothing points to. |
| **One-line answer** | Write everything as lists, take them apart with `car` and `cdr`, build them with `cons`, and a program can read, transform and write other programs. |

**Terminology (say each once, when it first appears):**
- **Lisp, Scheme, dialect; interpreter, transcript.**
- **Prefix notation; operator and operands; call-by-value (innermost) evaluation.**
- **`define`; `lambda`, anonymous function; procedure.**
- **`#t`, `#f`; predicate (names end in `?`); `if`, `cond`; `let`, `let*`.**
- **Quoting; symbol.**
- **List, element, empty list `()`; `null?`, `car`, `cdr`, `cons`; `cadr`-style shorthands; pair, dotted pair; `list`.**
- **Flattened form; `map`; association list (a-list), binding; `bind`, `bind-all`, `assoc`.**
- **Syntax-directed translation; constant, variable, sum, product; short-circuit `and`; free variable, lexical scope.**
- **Simplification; identity element (`0` for sums, `1` for products).**
- **Cell; free list; garbage collection; `eq?` vs `equal?`; lazy and eager collection; reference count; mark-sweep; copying collector.**

### Notation on screen
- **Scheme** in mono. The interpreter's replies are indented beneath in a second colour, as `25` under `(square 5)`. A `define` shows no reply (Appendix A.5).
- **Lists** drawn as **trees** where structure matters (each dot a cons cell, the car down-left and the cdr down-right, ending in `()`), as **box-and-pointer cells** in S6, and written `(a b c)` otherwise.
- **Expressions as data** shown with the operator first in a distinct colour, so `(+ u v w)` reads as a sum and as a four-element list at once.
- **Math** for the differentiation rules in normal notation (`d(x, E₁ * E′)`), next to the Scheme that implements it.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram.

### Running examples (all from the source; all values computed)
- **Talking to Scheme.**
  - `3.14159` evaluates to itself. `(define pi 3.14159)`, then `pi` is `3.14159`.
  - `(* 5 7)` = `35`. `(+ 4 (* 5 7))` = `39`.
  - `(define (square x) (* x x))`, `(square 5)` = `25`. `((lambda (x) (* x x)) 5)` = `25`.
  - `(define (fact n) (if (= n 0) 1 (* n (fact (- n 1)))))`; `(fact 5)` = `120` (computed, not in the source).
  - `(+ (square 3) (square 4))` = `25`, and the same with `let` naming `three-sq` and `four-sq`. `(let ((three-sq (square 3))) (+ three-sq three-sq))` = `18`.
  - With `(define x 0)`: `(let ((x 2) (y x)) y)` = `0`, and `(let* ((x 2) (y x)) y)` = `2`.
  - `(quote pi)` and `'pi` are the symbol `pi`. `(define f *)`, `(f 2 3)` = `6`. `(define f '*)`, `(f 2 3)` is an error: the symbol `*` is not a procedure.
- **Lists.**
  - `(it seems that)` has three elements. `((it seems that) you (like) me)` has four, the first and third being lists. `like` is a symbol; `(like)` is a list. `(a ())` has two elements; `(a)` has one.
  - `(+ 2 3)` = `5`; `'(+ 2 3)` is the list `(+ 2 3)`. `'(no quotes at (nested levels))` stands for itself.
  - `(null? '())` = `#t`.
  - With `x` = `((it seems that) you (like) me)`: `(car x)` = `(it seems that)`, `(caar x)` = `it`, `(cdar x)` = `(seems that)`, `(cdr x)` = `(you (like) me)`, `(cadr x)` = `you`, `(cddr x)` = `((like) me)`.
  - `'(it . (seems . (that . ())))`, `(list 'it 'seems 'that)` and `(cons 'it (cons 'seems (cons 'that '())))` all give `(it seems that)`.
- **List functions** (`length`, `rev`, `append`, `map`, `remove-if`, `reduce`, each three lines).
  - `(length '((it seems that) you (like) me))` = `4`. `(rev '(a b c) '())` = `(c b a)`.
  - `(append '() '(a b c d))` = `(a b c d)`; `(append '(a b c) '(d))` = `(a b c d)` = `(cons 'a (append '(b c) '(d)))`.
  - `(flatten '((a) ((b b)) (((c c)))))` = `(a b b c c)`.
  - `(map square '(1 2 3 4 5))` = `(1 4 9 16 25)`. `(map car '((a 1) (b 2) (c 3) (d 4)))` = `(a b c d)`. `(map list '(a b c) '(1 2 3))` = `((a 1) (b 2) (c 3))`.
  - `(bind 'a 1 env)` puts `(a 1)` at the front. `(bind-all '(a b c) '(1 2 3) env)` puts `(a 1) (b 2) (c 3)` at the front.
  - `(assoc 'a '((a 1) (b 2) (a 3)))` = `(a 1)`; `(assoc 'b …)` = `(b 2)`; no binding gives `#f`.
  - `(+ 2 3 5)` = `10`; `(+ 2)` = `2`; `(* 2)` = `2`; `(+)` = `0`; `(*)` = `1`.
  - `(proper-sum '(a b c))` = `(+ a b c)`, `(proper-sum '())` = `0`, `(proper-sum '(a))` = `a`. Then `(proper make-sum 0 '(a b c))` = `(+ a b c)`, `(proper make-product 1 '(a b c))` = `(* a b c)`, `(proper make-sum 0 '())` = `0`, `(proper make-product 1 '(a))` = `a`.
- **Differentiation** (with respect to `v`).
  - `(d 'v 'v)` = `1`; `(d 'v 'w)` = `0`.
  - `(define s (make-sum '(u v w)))`, `(d 'v s)` = `(+ 0 1 0)`.
  - `(d 'v '(* v (+ u v w)))` = `(+ (* 1 (* (+ u v w))) (* v (+ 0 1 0)))`.
- **Simplification.**
  - `(simplify '(+ (* 1 (* (+ u v w))) (* v (+ 0 1 0))))` = `(+ u v w v)`.
  - `(simplify '(* 1 (* a (+ 0 b 0))))` = `(* a b)`, through `u` = `(1 (* a (+ 0 b 0)))`, `v` = `(1 (* a b))`, `w` = `(1 a b)`, `x` = `(a b)`, `y` = `(* a b)`.
  - `(+ a (+ b c) d)` simplifies to `(+ a b c d)`. `(flat sum? '(2 (+ 3 4) 5 (* 6 7)))` = `(2 3 4 5 (* 6 7))`.
- **Cells and equality.**
  - `(cons 'it (cons 'seems (cons 'that '())))` allocates three cells.
  - `(equal? 'hello 'hello)` and `(eq? 'hello 'hello)` are both `#t`. `(equal? '(hello world) '(hello world))` is `#t`; `(eq? '(hello world) '(hello world))` can be `#f`: four cells, two separate lists.
  - `(define y (cons (car x) (cdr x)))` with `x` = `(it seems that)`: `(equal? x y)` = `#t`, `(eq? x y)` = `#f`, and `(car x)`, `(car y)` are the same pointer.
  - `(cons 'short-lived '())` and `(let ((x '(short-lived))) x)` leave an unreachable cell; `(define x (cons 'saved '()))` keeps one.

### Pause beats (4 s countdown ring each)
1. **S1.5, Which x?** After `(define x 0)`: `(let ((x 2) (y x)) y)`. What is it? *(`0`. `let` evaluates every expression before it binds any name, so `y` gets the outer `x`. With `let*` it would be `2`.)*
2. **S3.2, Flatten it.** `(flatten '((a) ((b b)) (((c c)))))`. What comes back? *(`(a b b c c)`: drop every parenthesis but the outermost pair, or read off the leaves of the tree.)*
3. **S5.2, Simplify it.** Remove `0`s from sums and `1`s from products, and flatten nested ones: `(* 1 (* a (+ 0 b 0)))`. What is it? *(`(* a b)`.)*

---

## S0. Cold open (~1.3 min) *[Ch. 10 epigraph (McCarthy 1960); opening]*

**S0.1: Five elementary functions**
- McCarthy, 1960, introducing Lisp: "We shall first define a class of symbolic expressions in terms of ordered pairs and lists. Then we shall define five elementary functions and predicates, and build from them … an extensive class of functions…" The five are `atom`, `eq`, `car`, `cdr` and `cons`. *(On screen: the quote, trimmed, with name and year.)*
- Lisp was designed in 1958 by John McCarthy: one of the oldest major languages, after Fortran. It pioneered recursion in practice, garbage collection, a definition of the language in itself, and integrated environments of editor, interpreter and debugger.
- Early Lisps were "ultraslow" for numbers; good implementations came later. The first Lisp interpreter arose almost by accident, when Lisp was used to define itself.

*Animation, slide S0-1 · Five elementary functions*
- The quote sits on an old printed page: `paper` (its only use) gives the card the grain and fibres of a 1960 journal page, so the words read as a page from the original paper.
- As the narrator names them, the five words `atom`, `eq`, `car`, `cdr` and `cons` lift out of the page in ink colour and settle in a row beneath it, the only building blocks the page needs.
- *1958 · McCarthy* is pencilled in the margin. The "firsts" are short margin notes beside it: *recursion*, *garbage collection*, *defined in itself*.

**S0.2: Why Scheme**
- Scheme is a small dialect of Lisp with two things the early Lisps lacked: **true first-class functions** and **lexical scope**. Early Lisps used dynamic scope, which leaves a program sensitive to the names chosen for local variables.
- Compared with a typed functional language such as Standard ML, Scheme is **untyped**. Otherwise they share a lot: lexical scope, functions as values, automatic storage management.
- This is a functional subset: no assignment.

*Animation, slide S0-2 · Why Scheme*
- Two panels run the same three lines, tagged *for example*: `(define x 1)`, `(define (f) x)`, `(define (g x) (f))`, then `(g 2)`. The left panel is headed *dynamic scope*, the right *lexical scope*.
- Under dynamic scope, `f`'s `x` is found in the caller, `g`, and the answer is `2`; under lexical scope it is the `x` where `f` was written, and the answer is `1`.
- Then `g`'s parameter is renamed from `x` to `n`, letter by letter. The dynamic answer flips to `1`; the lexical one doesn't move: *renaming a local changed the answer*.
- A small *untyped* tag sits under the Scheme name at the end; nothing else moves.

## S1. Talking to Scheme (~4.3 min) *[§10.1, Fig. 10.1]*

**S1.1: Expressions and definitions**
- An interpreter is driven by two kinds of interaction: **evaluate an expression**, or **bind a name to a value**. A value can be a function.
- A number evaluates to itself: `3.14159`. `(define pi 3.14159)` binds `pi`, and from then on `pi` evaluates to `3.14159`.
- Comments start with a semicolon. Names may contain special characters, as in `long-name` and `back-at-5:00pm`, but not parentheses; a name can begin with any character that can't begin a number.

*Animation, slide S1-1 · Expressions and definitions*
- **Names are masking-tape labels** (a recurring element through S1). `(define pi 3.14159)`: a strip of masking tape is torn off, `pi` is written on it in marker, and it is pressed onto a small box holding `3.14159`.
- Typing `pi` reads the tape, and the value slides out as the reply. Typing `3.14159` needs no tape: the number comes straight back.
- Two more strips: `back-at-5:00pm` sticks; a strip with a `(` in it curls off and drops: *no parentheses in names*.

**S1.2: Parentheses around everything**
- An expression is a list: parentheses around an **operator** and its **operands**, in **prefix** form. `5 * 7` is `(* 5 7)`, and `4 + 5 * 7` is `(+ 4 (* 5 7))`, following its structure: 39.
- In general, `(E₁ E₂ … Eₖ)` applies the value of `E₁` to the values of the rest. The order of evaluating the subexpressions is unspecified, but all of them are evaluated before the operator is applied: **call-by-value**.
- The joke runs "LISP stands for Lots of Silly Parentheses." But the uniform syntax has a silver lining: programs are easy to treat as data.

*Animation, slide S1-2 · Parentheses around everything*
- `(+ 4 (* 5 7))` is drawn with each parenthesis pair as a pleated paper fan. The inner fan, `(* 5 7)`, folds shut first, its pleats closing into `35`; then the outer fan folds around it into `39`: *operands first, then the operator*.
- The general form `(E₁ E₂ … Eₖ)` appears with each `Eᵢ` as a closed fan. All the operand fans fold before `E₁` is applied, in no fixed order: they fold in a shuffled order on each replay of the line, tagged *order unspecified*.
- On "Lots of Silly Parentheses", every matching pair takes its own colour, and the parentheses of the expression and of the list it is become the same marks.

**S1.3: Functions with and without names**
- `(define (square x) (* x x))` defines a function; `(square 5)` is `25`.
- `(lambda (x) (* x x))` is the same function without a name, a notation that goes back to Church's lambda calculus. An unnamed function can stand in the operator position: `((lambda (x) (* x x)) 5)` is `25`. So `square` can also be defined as `(define square (lambda (x) (* x x)))`.
- The benefit: a function value can appear inside an expression, as operator or argument. The cost: with no name, a function can't call itself directly.

*Animation, slide S1-3 · Functions with and without names*
- Callback to the masking tape: `(define (square x) (* x x))` puts a `square` strip on a small function box. `(square 5)` sends `5` in and `25` comes out.
- The same box without its tape, `(lambda (x) (* x x))`, sits in the operator position: `((lambda (x) (* x x)) 5)` gives `25` just the same. Then `(define square (lambda …))` sticks the tape on afterwards.
- Last: an untaped box whose body tries to call itself. Its call arrow looks for a strip of tape and finds bare cardboard: *no name to call*.

**S1.4: Conditionals**
- `#t` and `#f` are true and false. In a conditional only `#f` counts as false; everything else counts as true.
- **Predicates** return true or false, and their names end in a question mark: `number?`, `symbol?`, `equal?`.
- Two forms: `(if P E₁ E₂)`, and `(cond (P₁ E₁) … (else E))`, a sequence of tests. Recursion needs them: `(define (fact n) (if (= n 0) 1 (* n (fact (- n 1)))))`.

*Animation, slide S1-4 · Conditionals*
- A door marked **false** with a bouncer holding a guest list one name long: `#f`. Values queue up: `0`, `'no`, `#t`, `#f`. Each one steps up, the bouncer checks the list, and only `#f` goes in. The rest are waved to the open door marked **true**.
- Predicate names drop in beside it with their question marks lit: `number?`, `symbol?`, `equal?`.
- `(fact 5)` evaluates under the `if`: the guarded branch is taken five times and the base case once, and `120` comes back.

**S1.5: let and let\*** *(pause beat 1)*
- `(let ((x₁ E₁) … (xₖ Eₖ)) F)` evaluates all the `Eᵢ`, then evaluates `F` with each `xᵢ` naming its value. It names subexpressions: `(let ((three-sq (square 3)) (four-sq (square 4))) (+ three-sq four-sq))` is `25`. And it avoids recomputing a common one: `(+ three-sq three-sq)` computes `(square 3)` once.
- `let*` is the sequential variant: each name is bound before the next expression is evaluated.
- Pause: after `(define x 0)`, what is `(let ((x 2) (y x)) y)`? *(`0`: `y` is bound to the outer `x`. With `let*`, `y` sees the new `x`, so `(let* ((x 2) (y x)) y)` is `2`.)*

*Animation, slide S1-5 · let and let\**
- During the countdown, only `(define x 0)`, `(let ((x 2) (y x)) y)` and the question show.
- The answer: an environment panel shows the tape label `x` on a box holding `0`. A starting gun fires once, and both expressions, `2` and `x`, are evaluated at the same instant, reading the panel as it stands: `2` and `0`. Only then are the new strips `x` and `y` stuck on: `y` is `0`.
- Then `let*`: two guns, fired one after the other. The first binds `x` to `2`, and its strip goes on before the second gun; `y` reads the new `x`: `2`.
- Above both, the common-subexpression example is shown once in plain type: `three-sq` computed once, used twice: `18`.

**S1.6: Quoting**
- A **symbol** is an object with a spelling. Quoting decides whether a spelling is a symbol or a name: `(quote pi)`, or `'pi`, is the symbol `pi`, while `pi` unquoted is the name with value `3.14159`.
- `(define f *)` makes `f` the multiplication function, so `(f 2 3)` is `6`. `(define f '*)` makes `f` the symbol `*`, so `(f 2 3)` is an error: a symbol is not a procedure.
- A quoted item evaluates to itself. (Scheme calls functions *procedures*.)

*Animation, slide S1-6 · Quoting*
- `pi` unquoted: its tape is read and the word turns into `3.14159`. `'pi`: a glass bell jar comes down over the word, and it stays `pi`, on display as itself.
- `(define f *)`: the multiplication function, a working box, gets the tape `f`, and `(f 2 3)` gives `6`. `(define f '*)`: the tape goes onto a bell jar holding the symbol `*`. `(f 2 3)` tries to run the jar; a red outline and the words *not a procedure*.

## S2. The structure of lists (~2.6 min) *[§10.2, Figs. 10.2–10.4]*

**S2.1: Lists and trees**
- A list is a sequence of zero or more values, written in parentheses: `(it seems that you like me)` has six elements. Any value can be an element, including another list: `((it seems that) you (like) me)` has four, the first and third of them lists. The empty list is `()`.
- Parentheses matter: `like` is a symbol, `(like)` a list of one element. `(a ())` has two elements; `(a)` has one.
- A tree shows the structure: each element hangs to the left, the rest of the list continues to the right, ending in `()`.

*Animation, slide S2-1 · Lists and trees*
- **The list tree** (a recurring element, always computed from the list itself): each element hangs down-left, the rest of the list continues down-right, and the chain ends in `()`.
- `(it seems that you like me)` is typed, and each opening parenthesis sprouts its spine as the text is written; the leaves are the words. `((it seems that) you (like) me)` grows beside it, with two extra spines where the nested lists are.
- `like` and `(like)` side by side: a bare leaf against a spine with one leaf and its `()`. Then `(a ())` and `(a)`: two elements against one.

**S2.2: Expression or list?**
- Is `(+ 2 3)` an expression or a list? Both. The interpreter evaluates it, `5`, unless it's quoted: `'(+ 2 3)` is the three-element list `(+ 2 3)`.
- One leading quote covers everything up to its matching close parenthesis: `'(no quotes at (nested levels))` stands for itself.

*Animation, slide S2-2 · Expression or list?*
- `(+ 2 3)` sits in the open, and the interpreter's evaluation falls on it like a beam of light: it turns into `5`.
- `'(+ 2 3)`: the quote mark opens an umbrella that reaches exactly to the matching close parenthesis. The beam falls on the umbrella, and the list underneath stays `(+ 2 3)`.
- `'(no quotes at (nested levels))`: one umbrella covers the nested list too.

**S2.3: car, cdr, cons**
- Four operations: `(null? x)` tests for the empty list; `(car x)` is the first element; `(cdr x)`, said "could-er", is the rest; `(cons a x)` builds a value with car `a` and cdr `x`. So `(car (cons a x))` is `a` and `(cdr (cons a x))` is `x`. In Scheme, `nil` is not the empty list; `()` is.
- Take `x` = `((it seems that) you (like) me)` apart: `(car x)` = `(it seems that)`, `(car (car x))` = `it`, `(cdr (car x))` = `(seems that)`, `(cdr x)` = `(you (like) me)`, `(car (cdr x))` = `you`, `(cdr (cdr x))` = `((like) me)`.
- Shorthand: a `c`, then the `a`s and `d`s in order, then an `r`. `(car (cdr x))` is `(cadr x)`; `(car (car x))` is `(caar x)`.

*Animation, slide S2-3 · car, cdr, cons*
- **A ladybug walks the list tree** (a recurring element): `car` sends it down-left, `cdr` down-right.
- The table of S2.3 fills row by row as the ladybug walks the computed tree of `x`. For `(car (cdr x))` the operator `cadr` is read from right to left: the `d` lights and the ladybug steps right, the `a` lights and it steps left, landing on `you`.
- `(null? '())` is the ladybug reaching the `()` at the end of the spine. A `nil` leaf is crossed out: *not the empty list*.

**S2.4: Dotted pairs**
- `cons` builds a **pair**, also written with a dot: `(cons a x)` is `(a . x)`. The dots in the tree of `(it seems that)` are the cons operations: `'(it . (seems . (that . ())))` prints as `(it seems that)`.
- A **list** is a chain of pairs ending in `()`: repeated `cdr`s eventually reach the empty list.
- `(list 'it 'seems 'that)` is the same as `(cons 'it (cons 'seems (cons 'that '())))`.

*Animation, slide S2-4 · Dotted pairs*
- **The cons cell** (a recurring element): every dot of the tree of `(it seems that)` is a cons. The three dots lift off the tree and fly into the text, landing as the three dots of `'(it . (seems . (that . ())))`, which then prints as `(it seems that)`.
- The ladybug walks `cdr`, `cdr`, `cdr` and arrives at `()`: *a list is a chain of pairs ending in `()`*.
- `(list 'it 'seems 'that)` and the three nested `cons` calls build the same tree, side by side.

## S3. List manipulation (~4.1 min) *[§10.3, Figs. 10.5–10.7, Examples 10.1–10.2]*

**S3.1: Functions from equations: length and append**
- A few short functions are part of the lore: `length`, `rev`, `append`, `map`, `remove-if` and `reduce`, each three lines.
- `length`: the length of `()` is 0, and the length of `(cons a y)` is one more than the length of `y`. Rewritten with `cdr`, the equations become the code: `(cond ((null? x) 0) (else (+ 1 (length (cdr x)))))`.
- `append`: `(append '() z)` is `z`, and `(append (cons a y) z)` is `(cons a (append y z))`. `(append '(a b c) '(d))` = `(cons 'a (append '(b c) '(d)))` = `(a b c d)`.

*Animation, slide S3-1 · Functions from equations: length and append*
- The two equations for `length` are written in math style. Each slides into the `cond`: the left side's case becomes the test (`(null? x)`, `else`) and the right side becomes the result. `(cons a y)` and `y` rewrite to `x` and `(cdr x)` on the way.
- `append` follows the same path, and then runs: `(append '(a b c) '(d))` unfolds to `(cons 'a (append '(b c) '(d)))` and on down. On the way back each `cons` puts its element in front: `(d)`, `(c d)`, `(b c d)`, `(a b c d)`.

**S3.2: Flatten** *(pause beat 2)*
- The **flattened form** of a list ignores every parenthesis but the outermost pair; equivalently, it reads off the leaves of the tree.
- `flatten`: the empty list stays as it is; a non-pair `x` becomes `(list x)`; otherwise flatten the car and the cdr, and append the results. `pair?` tests for a cons pair.
- Pause: `(flatten '((a) ((b b)) (((c c)))))`? *(`(a b b c c)`.)*

*Animation, slide S3-2 · Flatten*
- During the countdown, only `(flatten '((a) ((b b)) (((c c)))))` and the question show.
- The answer: a flat iron is pressed along the written list from left to right. Every inner parenthesis it passes over is ironed out like a crease; only the outermost pair is left: `(a b b c c)`.
- Beside it, the list tree of the same list, computed: its leaves are lit left to right, and they read the same five symbols.
- The three cases of `flatten` light as the iron meets them: `()`, a non-pair, a pair.

**S3.3: map**
- `map` extends a function on elements to a function on lists: `(map square '(1 2 3 4 5))` = `(1 4 9 16 25)`. `(map car '((a 1) (b 2) (c 3) (d 4)))` = `(a b c d)`: `car` extended from pairs to lists of pairs.
- The equations: `(map f '())` is `()`, and `(map f (cons a y))` is `(cons (f a) (map f y))`. The code follows them line for line.
- Scheme's `map` also takes several lists, applying a function to corresponding elements: `(map list '(a b c) '(1 2 3))` = `((a 1) (b 2) (c 3))`.

*Animation, slide S3-3 · map*
- `map` is an ink roller. `(map square '(1 2 3 4 5))`: the roller is inked with `square` and rolled along the list, and each element changes as the roller passes over it: `1 4 9 16 25`.
- Re-inked with `car`, it rolls over `((a 1) (b 2) (c 3) (d 4))`, and each pair is printed as its first element: `(a b c d)`.
- `(map list '(a b c) '(1 2 3))`: two lists under one wide roller, printing `(a 1)`, `(b 2)`, `(c 3)`.

**S3.4: Association lists**
- An **association list**, or a-list, is a list of pairs: a key and its value, `((a 1) (b 2) (c 3) …)`. It's the traditional way to implement dictionaries and environments.
- `bind` conses one binding onto the front: `(cons (list key value) env)`. `bind-all` puts a whole list of them in front: `(append (map list keys values) env)`.
- `assoc` returns the first binding for a key, so the most recent one wins: `(assoc 'a '((a 1) (b 2) (a 3)))` = `(a 1)`. With no binding, it returns `#f`.

*Animation, slide S3-4 · Association lists*
- An association list is a card file on a rotary index (a Rolodex), front card first. `bind` slips a new card `(a 1)` in at the front. `bind-all` slips in three, `(a 1) (b 2) (c 3)`, in front of the old `env` cards.
- `(assoc 'a '((a 1) (b 2) (a 3)))`: the cards flip from the front, and the file stops at the first `a`: `(a 1)`. The older `(a 3)` stays behind it, never reached. `(assoc 'z …)` flips through every card and comes back with `#f`.

**S3.5: Lists of subexpressions**
- `+` and `*` take any number of arguments: `(+ 2 3 5)` = `10`. One argument gives itself: `(+ 2)` = `2`. None gives the identity: `(+)` = `0` and `(*)` = `1`.
- McCarthy recalled that `map` "was obviously wanted for differentiating sums of arbitrarily many subterms": lists of subexpressions are where it came from.
- `proper-sum` builds a sum sensibly: `0` for no terms, the term itself for one, `(+ a b c)` otherwise. "A similar function for products" hints at a parameter: `(proper make-kind id x)`, with `make-sum` and `0`, or `make-product` and `1`.

*Animation, slide S3-5 · Lists of subexpressions*
- An adding machine prints its paper tape. `(+ 2 3 5)` prints `2`, `3`, `5` and the total `10`. `(+ 2)` prints `2` and the total `2`. `(+)` prints only the total line: `0`. A second machine for `*` starts its tape at `1`, and `(*)` prints `1`.
- `proper-sum` is then a short card with three cases, and the word "similar" lights: the `+` and the `0` on the card turn into blanks, labelled `make-kind` and `id`, and the card becomes `proper`. `(proper make-sum 0 '(a b c))` gives `(+ a b c)`, and `(proper make-product 1 '(a))` gives `a`.

## S4. Differentiation (~3.4 min) *[§10.4, Example 10.3]*

**S4.1: Syntax-directed differentiation**
- Several of Lisp's features were motivated by differentiating expressions like x * (x + y + z). A differentiator shows three things at once: **syntax-directed translation**, **expressions as data** and **higher-order functions**.
- The plan, in pseudocode: `d(x, E)` asks whether `E` is a constant, a variable, a sum or a product, and does the right thing for each.
- In Scheme: `(cond ((constant? E) (diff-constant x E)) ((variable? E) (diff-variable x E)) ((sum? E) (diff-sum x E)) ((product? E) (diff-product x E)) (else (error …)))`. Pairs of functions, one to check the syntax and one to do the work, so `d` never depends on how expressions are represented.

*Animation, slide S4-1 · Syntax-directed differentiation*
- `d` holds a jeweller's loupe. Each expression is brought under it, and the loupe reads only what decides its kind: a number, a symbol, a list headed by `+`, a list headed by `*`.
- Four cards lie face down, one per kind. When the loupe settles, the matching card flips: `diff-constant`, `diff-variable`, `diff-sum` or `diff-product`. The flipped card shows its two halves, *check* (`sum?`) and *work* (`diff-sum`).
- `(- v 1)`, tagged *for example*, fits none: the loupe finds no card, and the `else` clause answers *cannot parse*.

**S4.2: Constants, variables and sums**
- Constants are numbers: `constant?` is `number?`, and the derivative is `0`. Variables are symbols: `variable?` is `symbol?`, and the derivative is `1` if `E` is `x`, else `0`.
- A sum is a list with `+` first: `(and (pair? E) (equal? '+ (car E)))`, which relies on short-circuit `and`, so `car` is applied only to a pair. `args` takes the subexpressions, and `make-sum` puts a `+` back.
- The derivative of a sum is the sum of the derivatives: `(make-sum (map (lambda (expr) (d x expr)) (args E)))`. The `x` inside the lambda is free; by lexical scope it's `diff-sum`'s `x`, wherever the lambda is applied. With `s` = `(+ u v w)`, `(d 'v s)` = `(+ 0 1 0)`.

*Animation, slide S4-2 · Constants, variables and sums*
- `(d 'v 'v)` gives `1` and `(d 'v 'w)` gives `0` under the loupe's two simplest cards.
- `diff-sum`'s box holds `x = v`. `map` sends three copies of the lambda out to `u`, `v` and `w`. Each copy carries a periscope that rises up and looks back into `diff-sum`'s box to read `x`, wherever the copy has gone. The answers come back `0`, `1`, `0`, and `make-sum` puts the `+` in front: `(+ 0 1 0)`.
- The short-circuit `and` of `sum?` is a two-step gate: on the symbol `u`, `pair?` fails and the `car` step never lights.

**S4.3: Products**
- `product?` is like `sum?`, with `*`. `diff-product` returns `0` for `(*)`, the derivative of `E₁` for `(* E₁)`, and otherwise calls `diff-product-args`. It needs `let*`, because `nargs` is computed from `arg-list`.
- The rule: d(x, E₁ * E′) = d(x, E₁) * E′ + E₁ * d(x, E′), where E′ is the product of the rest. In code, six names: `E1`, `EP`, `DE1`, `DEP`, `term1`, `term2`, and the result `(make-sum (list term1 term2))`.
- `(d 'v '(* v (+ u v w)))` = `(+ (* 1 (* (+ u v w))) (* v (+ 0 1 0)))`. Correct, and hard to read.

*Animation, slide S4-3 · Products*
- Mise en place: six small bowls in a row, labelled `E1`, `EP`, `DE1`, `DEP`, `term1` and `term2`. For `(* v (+ u v w))` they fill in order, each from the bowls before it, as `let*` allows: `v`, `(* (+ u v w))`, `1`, `(+ 0 1 0)`, `(* 1 (* (+ u v w)))`, `(* v (+ 0 1 0))`.
- The math rule d(x, E₁ * E′) = d(x, E₁) * E′ + E₁ * d(x, E′) sits above, and each bowl's term lights in it as it fills.
- `make-sum` pours `term1` and `term2` into the final result. It overflows its box: *correct, and hard to read*.

## S5. Simplification (~2.7 min) *[§10.5, Fig. 10.8]*

**S5.1: Cleaning up**
- Simplify by removing `0`s from sums and `1`s from products, and by flattening: `(+ a (+ b c) d)` becomes `(+ a b c d)`. The list representation adds two more: `(+)` is `0` and `(*)` is `1`. Simplification in general is a hard problem; this is a small simplifier.
- `simplify` hands sums to `simplify-sum`, products to `simplify-product`, and leaves everything else alone.
- The two rules are symmetric (0 is to sums what 1 is to products), so both call one routine: `(simpl sum? make-sum 0 E)` and `(simpl product? make-product 1 E)`.

*Animation, slide S5-1 · Cleaning up*
- `(+ a (+ b c) d)` becomes `(+ a b c d)`: the inner `+` and its parentheses fade and the letters close up. `(+)` becomes `0` and `(*)` becomes `1`.
- `simplify` routes sums to one side and products to the other. Then a printed form with three blanks, `(simpl ___ ___ ___ E)`, is filled in by pen twice: `sum?`, `make-sum`, `0` on one copy; `product?`, `make-product`, `1` on the other. The `0` and the `1` are underlined in the same colour: *0 is to sums what 1 is to products*.

**S5.2: Six steps** *(pause beat 3)*
- Pause: remove `0`s from sums and `1`s from products, flatten nested ones. What is `(* 1 (* a (+ 0 b 0)))`? *(`(* a b)`.)*
- `simpl`, a `let*` of five names: `u` = the arguments, `(1 (* a (+ 0 b 0)))`; `v` = `map simplify` over them, `(1 (* a b))`; `w` = `flat`, `(1 a b)`; `x` = `remove-if` the identity, `(a b)`; `y` = `proper`, `(* a b)`.
- The recursion is in step two: each subexpression is simplified first, by the same function.

*Animation, slide S5-2 · Six steps*
- During the countdown, only the rule, `(* 1 (* a (+ 0 b 0)))` and the question show.
- The answer: a row of five glass flasks joined by tubes, a small distillation train labelled `u`, `v`, `w`, `x`, `y`. The expression is poured in, and each flask holds the computed list tree for its stage: `(1 (* a (+ 0 b 0)))`, `(1 (* a b))`, `(1 a b)`, `(a b)` and `(* a b)`.
- At the `v` flask, a small copy of the whole train runs inside it on `(* a (+ 0 b 0))`: the recursion, in miniature.

**S5.3: The helpers, and the payoff**
- `flat` splices nested sums into a sum (or products into a product) and copies everything else: `(flat sum? '(2 (+ 3 4) 5 (* 6 7)))` = `(2 3 4 5 (* 6 7))`. `remove-if` copies elements unless a predicate holds. `proper` is the function from S3.5.
- The differentiator's output `(+ (* 1 (* (+ u v w))) (* v (+ 0 1 0)))` simplifies to `(+ u v w v)`.
- A differentiator and a simplifier in a couple of pages of short definitions, because the expressions are lists.

*Animation, slide S5-3 · The helpers, and the payoff*
- A garden bed with fences: each parenthesis pair is a fence. `(flat sum? '(2 (+ 3 4) 5 (* 6 7)))`: the fence around the sum `(+ 3 4)` is lifted and its plants join the row; the product `(* 6 7)` keeps its fence: `(2 3 4 5 (* 6 7))`.
- The payoff: the differentiator's output is planted as the bed `(+ (* 1 (* (+ u v w))) (* v (+ 0 1 0)))`. The `1`s and `0`s are weeds, pulled one by one as `remove-if` reaches them; fences with one plant left are lifted by `proper`; the bed ends as `(+ u v w v)`.

## S6. Lists in memory (~2.6 min) *[§10.6, Figs. 10.9–10.11, Example 10.4]*

**S6.1: Cons allocates a cell**
- Programs in a functional language can be understood without thinking about storage. But it helps to know the cost. Passing a list to a function is cheap: only a pointer is passed.
- A list is built from **cells**, each holding two pointers: to the head and to the tail. The names come from the IBM 704, where a word had an address part and a decrement part: `car` is "Contents of the Address part of Register", `cdr` "Contents of the Decrement part of Register".
- Each `cons` returns a pointer to a new cell. `(cons 'it (cons 'seems (cons 'that '())))` allocates three. The empty list is a special pointer, used for nothing else. `null?` compares with it; `car` and `cdr` return the two fields.

*Animation, slide S6-1 · Cons allocates a cell*
- An IBM 704 word, drawn as a row of 36 lamps with two 15-bit fields picked out: *address* and *decrement*. `car` and `cdr` are spelled out under them. On "a machine long gone", the panel switches off: `tvSignalOff` (its only use) collapses the picture to a line and a dot.
- Callback to the cons cell, now drawn as a two-compartment box: `(cons 'that '())`, `(cons 'seems …)` and `(cons 'it …)` each pop a new box out, and its pointers draw on: three cells, ending in `()`.
- Passing the list to a function: only the arrow into the first box is copied.

**S6.2: Same contents, different cells**
- `eq?` checks whether two pointers are identical. `equal?` checks, recursively, whether two lists have equal elements. On symbols they agree: `(eq? 'hello 'hello)` is `#t`.
- With `x` = `(it seems that)` and `y` = `(cons (car x) (cdr x))`: `y` is a new cell sharing `x`'s head and tail. `(equal? x y)` is `#t`; `(eq? x y)` is `#f`.
- Two occurrences of `'(hello world)` can be four separate cells, so `(eq? '(hello world) '(hello world))` can be `#f`, while `equal?` says `#t`.

*Animation, slide S6-2 · Same contents, different cells*
- `x` is three cells for `(it seems that)`. `(define y (cons (car x) (cdr x)))` pops one new cell for `y`, whose two arrows land on `x`'s head and on `x`'s second cell.
- `equal?`: callback to the ladybugs, one on `x` and one on `y`, walking both structures in step and comparing what they find: `it`, `seems`, `that`, `()`. All match: `#t`.
- `eq?`: only the two arrows `x` and `y` are compared, at their tips. They land on different cells: `#f`. Then `(car x)` and `(car y)`: their tips meet at the same symbol, and a ring closes around it: identical.
- Two `'(hello world)`s: four cells, two chains, and the same pair of verdicts.

**S6.3: Garbage**
- A cell nothing points to is no longer in use, and must be recovered, or memory runs out. Free cells are kept on a **free list**, used as a stack: pop to allocate, push to give back. **Garbage collection** returns cells to it automatically.
- `(cons 'short-lived '())`: the cell is unreachable as soon as the reply is printed. `(define x (cons 'saved '()))`: the cell stays reachable through `x`.
- When: **lazy**, wait until memory runs out, then collect, which halts everything while it runs; or **eager**, free each cell as soon as it's no longer needed, typically with a **reference count** per cell, freed when the count drops to zero.

*Animation, slide S6-3 · Garbage*
- The free list is drawn as what it is: a chain of empty cells. `cons` pops the top cell off the chain and fills it.
- `(cons 'short-lived '())`: the new cell is used for the reply, and the only arrow into it fades once the reply is printed. The cell turns grey: unreachable. `(define x (cons 'saved '()))`: the cell stays lit, its arrow from `x` intact.
- Eager collection: each cell carries a small count of the arrows into it. When the last arrow is cut, the count ticks from `1` to `0` and the cell is linked back onto the free chain at once. Lazy collection: grey cells pile up until a memory gauge reads full, and only then is anything returned.

**S6.4: Mark, sweep, copy**
- **Mark-sweep**: the mark phase follows pointers from cell to cell, like ink poured into the pointers, colouring every reachable cell. The sweep phase walks all of memory from one end and returns unmarked cells to the free list.
- A **copying collector** skips the sweep. Memory is split into a working half and a free half; when the working half fills, the reachable cells are copied into consecutive places in the free half, and the halves swap roles.
- It touches only reachable cells, the ones mark-sweep would mark, and works especially well with virtual memory.

*Animation, slide S6-4 · Mark, sweep, copy*
- Mark: ink is poured into the root pointers, and it runs along every arrow, cell to cell, colouring each reachable cell. Unreachable cells stay grey.
- Sweep: a squeegee is drawn across memory from one end to the other, looking at every cell. Each grey cell it passes is pushed onto the free chain; the inked ones keep their place, and the ink fades.
- Copying: memory is split into a working half and a free half. When the working half fills, only the reachable cells are copied, packed side by side, into the free half. Then `uvTranslate` (its only use) slides the whole memory strip by half its width, so that the halves swap roles: the packed half becomes the working half.

## S7. Close (~0.8 min) *[Bibliographic notes]*

**S7.1: Where Scheme came from**
- Scheme was created by Steele and Sussman in 1975: a lexically scoped Lisp with first-class functions. Dialects spread until a standard was defined (Rees and Clinger, 1986, the Revised³ Report), with a Revised⁴ Report in 1991.
- Abelson and Sussman (1985) and Friedman, Wand and Haynes (1992) teach programming concepts with Scheme.

*Animation, slide S7-1 · Where Scheme came from*
- A handful of unnamed dialect chips, *dialect*, drift apart and then converge into one bound booklet, *Revised Report on Scheme* (1986). Its superscript counter ticks to *Revised⁴* (1991). If Appendix A.4's recommendation is taken, the counter keeps going faintly, with the tag *and revised since*.
- *Steele and Sussman, 1975* is printed on the booklet's spine.

**S7.2: Programs as data**
- Recap: everything is a list; quote it and it's data; `car`, `cdr` and `cons` take lists apart and build them; `map` and friends do the rest; a differentiator is a list-to-list function.
- Underneath, each `cons` is a cell, and the collector cleans up after the cells nothing points to.

*Animation, slide S7-2 · Programs as data*
- Callback to the list tree: the code of `d` from S4.1 sits in a code panel. Its parentheses lift away and the code becomes its own computed list tree, with `define` as the first leaf: the program is data.
- The ladybug sets off down the tree. At the end the whole tree shrinks into a single cons cell, whose two arrows point out of frame.

---

## Storyboard notes (2026-12-09)

- **Built** in `video/` (Remotion), from this outline, with the kit of *Typed and Sewn*. It has 29 scenes in 8 chapters; stills and narration are in `storyboard/index.html`. The scenes were written by four parallel agents, one file each (`scenes/a.tsx`–`d.tsx`).
- **Estimated length:** 21:06, including chapter cards and gaps, at 14.3 characters a second.
- **Every value on screen is computed** by a TypeScript port of the Python Scheme model (`src/motifs.tsx`: reader, printer and evaluator, with every definition in this outline preloaded). It was checked against 20 of the Python cases, including both differentiation and simplification results. The chapter's one-list `map` is shown in code, but the built-in `map` (which takes several lists) is the one evaluated, so `(map list '(a b c) '(1 2 3))` works. The reader keeps the case of names, as today's Scheme does.
- **The list tree** (`treeLayout`/`ListTree`) is laid out by in-order position (car, pair, cdr), so a list whose car is a big list has a long spine segment jumping over it, as in the source's own figure.
- **Changes from the outline:**
  - **S0001:** the quote as worded doesn't name the five functions, so the page carries a small *the five:* line for the words to lift out of.
  - **S0002:** `x` is swapped for `n` behind a highlight rather than letter by letter.
  - **S0101:** the strip that fails reads `long(name`.
  - **S0102:** the operands fold in a fixed scrambled order (E₄, E₂, E₃), tagged *order unspecified*.
  - **S0106:** the error reads *not a procedure* (Appendix A.6).
  - **S0201:** the narration now says *(it seems that you like me) has six elements*, to match the tree drawn from Fig. 10.2. The outline beat is changed to match.
  - **S0203:** the laws `(car (cons a x)) = a` and `(cdr (cons a x)) = x` are written, not computed. The crossed-out `nil` is plain text, because `nil` is unbound.
  - **S0301:** each equation moves into its code line as a whole, with a note of the renaming beneath; the `append` run is drawn as four winding calls with the waiting elements as chips.
  - **S0304:** `env` is `((d 4))`, tagged *for example*.
  - **S0305:** the blanks are named in a legend under the card, because labels over the code hid it.
  - **S0402:** adds *constant? = number? ⇒ 0 · variable? = symbol?*.
  - **S0502:** titled *Five named steps*, matching the narration.
  - **S0503:** the garden is drawn over the expression's own characters (fences are parentheses, weeds are the 0s and 1s), so it stays readable as code.
  - **S0601:** `tvSignalOff` at full strength shows test-card colour bars rather than a collapse to a line; it is kept, with the caption *a machine long gone*.
  - **S0603:** the eager phase replays the short-lived cell with its reply pointer and a count of 1, so that the last arrow can be seen being cut.
  - **S0604:** `uvTranslate` doesn't wrap, so the strip's background is drawn outside the effect; after the slide, the packed half sits under *working half* and the right side is the empty free half.
  - **S0701:** the 1986 report is labelled *Revised³*: the Rees and Clinger report of that year was the third revision. The booklet then reads *Revised⁴* (1991), with ⁵ ⁶ ⁷ faint beside *and revised since*.
  - **S0702:** the tree of `d` is about 90 nodes wide; leaf labels are rotated so they don't overlap.
  - **Timing:** many steps inside scenes follow word times from `timing.json`, so they follow the real audio once it exists.

## Video built (2026-12-10)

- **Rendered:** `out/car-cdr-cons.mp4`, 20:14 (1214.9 s), 1920×1080, H.264 with AAC. It has 29 scenes in 8 chapters, with 19:44 of narration (eleven_v4, Clyde, about 16,100 characters).
- **Also in `out/`:** `chapters.txt`, `car-cdr-cons.srt` (392 cues) and `thumbnail.png`. `deck/` plays the video with chapters and captions, and is listed in the viewer under Chapter 10.
- **Checks:**
  - Speech-to-text flagged 1 of 29 scenes, for formatting only (`3.14159` in digits). The coined spellings came out as meant: "could-er" was transcribed as `cdr`, "eek" as `eq` and "cad-er" as a c…r name.
  - The stills were re-rendered against the final audio.
  - The three pause countdowns (S0105, S0302, S0502) show only the question. S0502 had no countdown ring in the first render; it was added and the video re-rendered.
- **Engine change after the storyboard:** the reader keeps the case of names, so the tree of `d` in S0702 shows `E`, as the code does.
- Not committed or uploaded.

## Appendix A: Facts to confirm or decide before building

1. **`remove-if` with `nil`** (§10.5, p. 412). The listing returns `nil` for the empty list, but the source says (p. 395) that `nil` is not the empty list in its Scheme, and Fig. 10.5's version returns `'()`. Run as printed, `nil` is unbound. The video shows `'()` everywhere.
2. **Case-insensitive names** (§10.1, "pi, Pi, pI and PI are all the same name"). True of the Revised⁴ and Revised⁵ Reports. Since R6RS (2007) and R7RS (2013), Scheme is case-sensitive. **Decision:** leave the point out (recommended), or say "older Schemes ignored case".
3. **`nil`** (§10.2). The source's interpreter answers `(null? nil)` with `#f`, so `nil` was bound to something. In R7RS, `nil` is simply unbound. The video says only that the empty list is written `()`, and that `nil` isn't it.
4. **Standards.** The bibliographic notes stop at the Revised⁴ Report (1991). Since then: R5RS (1998), R6RS (2007) and R7RS-small (2013). **Decision:** S7.1 adds one clause, "and revised several times since" (recommended), or stops at 1991 like the source.
5. **Interpreter replies to `define`.** The source's interpreter echoes the name (`pi` after `(define pi 3.14159)`). The standard leaves the value unspecified. The video shows no reply to a `define`.
6. **Error messages** (`ERROR: Bad procedure *`) differ between implementations. The video names the condition in words: *not a procedure*.
7. **"Surely the first to provide recursion, first-class functions, garbage collection and a formal definition"** (opening). The source also says (§10.1) that early Lisps did not fully support first-class functions, and ALGOL 60 had recursion at about the same time. The video says Lisp *pioneered* recursion in practice, garbage collection and self-definition, and gives true first-class functions to Scheme.
8. **`remove-if` and `reduce` are not standard Scheme procedures** (SRFI 1 has `remove` and a `reduce` with a different argument order). The video always shows their three-line definitions, so they read as the program's own.
9. **`(eq? '(hello world) '(hello world))`** is `#f` "in some implementations": R7RS lets an implementation share equal constants, so it's unspecified. The video says *can be* `#f`.
10. **Checked by script** (`scratchpad/ch10chk/check.py`, with a small Scheme in `mini.py` whose cons cells are objects, so `eq?` is pointer identity): every interaction above, 103 in all, as printed in the source, including Fig. 10.4's table, `flatten`, `map` on two lists, `bind-all`, `assoc`, the `proper` family, all four differentiation results and both simplifications (`(+ u v w v)` and Fig. 10.8's intermediate lists `u`, `v`, `w`, `x`, `y`). Also: `(fact 5)` = `120`, and Exercise 10.13's `(d 'v '(* u v))` = `(+ (* 0 (* v)) (* u 1))`.
11. **Back and forward references** to ML (§9.3, Fig. 9.4, p. 355), to Chapter 13's interpreter and language definition, and to Chapter 14's lambda calculus are dropped.
12. **Exercises 10.1–10.13 aren't used** (Appendix D).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Lisp, LISP | lisp | "Lisp" |
| `car` | car | "car" |
| `cdr` | could-er | "could-er" |
| `caar`, `cadr`, `cdar`, `cddr` | car-car, cad-er, could-ar, could-could-er | spell out or avoid in speech; say "car of the cdr" |
| `cons` | cons | "cons" |
| `null?`, `pair?`, `eq?`, `equal?` | null, pair, eek, equal | "null-p", "pair-p", "eek", "equal"; or "the null test" |
| `let*` | let star | "let star" |
| `#t`, `#f` | true, false | "true", "false" |
| `'pi`, `'*` | quote pi, quote star | "quote pi", "quote star" |
| `lambda` | lambda | "lambda" |
| a-list | A-list | "A-list" |
| `bind-all` | bind-all | "bind-all" |
| `diff-sum`, `diff-product-args` | diff-sum, diff-product-args | "diff-sum", "diff-product args" |
| `E1`, `EP`, `DE1`, `DEP` | E-one, E-P, D-E-one, D-E-P | "E one", "E P", "D E one", "D E P" |
| `simpl` | simpl | "simple" |
| IBM 704 | I-B-M seven-oh-four | "I B M seven oh four" |
| McCarthy, Church, Steele, Sussman, Rees, Clinger, Abelson, Friedman, Wand, Haynes | — | — |

## Appendix C: Build plan

The same Remotion pipeline as *Typed and Sewn*:
- the project in `products/car-cdr-cons/video/`, copied from that video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 10, and a `VIDEO_INDEX.md` row.

New pieces:
- a **Scheme listing** with parenthesis matching and the reply indented beneath;
- a **list-tree drawer** (car down-left, cdr down-right, ending in `()`), computed from the list itself;
- a **box-and-pointer drawer** for cells, sharing and the free list;
- the Python Scheme model ported to TypeScript (or its outputs exported as JSON), so every list and tree on screen is computed.

## Appendix D: Decisions

- **Title.** *Car, Cdr, Cons* is a working title. Alternatives: *Lots of Silly Parentheses*, *Quote It and It's Data*, *Programs as Lists*.
- **One video or two.** It fits one video of about 22 minutes. The natural split is after S3:
  1. Scheme and lists, about 12 min;
  2. the differentiator, the simplifier and lists in memory, about 10 min.
- **Corrections** (Appendix A.1, A.7): silent (recommended), or pointed out.
- **Dated points** (Appendix A.2, A.4): as recommended there.
- **Pause beats.** Other candidates:
  - `(cadr x)` with `x` = `((it seems that) you (like) me)` (`you`);
  - `(map list '(a b c) '(1 2 3))`;
  - `(assoc 'a '((a 1) (b 2) (a 3)))` (`(a 1)`, the first one);
  - `(d 'v '(+ u v w))` (`(+ 0 1 0)`);
  - `(eq? x y)` after `(define y (cons (car x) (cdr x)))` (`#f`).
- **Exercises not used:**
  - 10.1–10.3, tracing `member?`, `least` and `less`;
  - 10.4, adjacent duplicates;
  - 10.5, tail recursion with accumulators;
  - 10.6, Quicksort;
  - 10.7–10.8, sets as lists;
  - 10.9, `append`, `list-tail`, `list-ref` and `map` on three lists;
  - 10.10, `same-leaves`;
  - 10.11, `length`, `append`, `remove-if` and `map` as `reduce`;
  - 10.12, the all-terms product rule;
  - 10.13, why `(* 0 (* v))` and not `(* 0 v)`.

  10.5, 10.11 and 10.13 would make a good worked-problems video.
- **Length.** If time is short, cut in this order:
  1. S2.4's dotted pairs, keeping "a list is a chain of pairs ending in `()`";
  2. S3.4's association lists;
  3. S6.4's copying collector;
  4. S1.1's naming rules.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 10 epigraph (McCarthy 1960), opening (Lisp's history, metalanguages) | S0.1 |
| §10.1 opening, Why Scheme? (ML vs Scheme, lexical scope) | S0.2 |
| §10.1 interacting with an interpreter, names | S1.1 |
| §10.1 writing an expression | S1.2 |
| §10.1 defining a function, anonymous function values | S1.3 |
| §10.1 conditionals, predicates, factorial | S1.4 |
| §10.1 let and let*, Fig. 10.1 | S1.5 |
| §10.1 quoting | S1.6 |
| §10.2 list elements, Fig. 10.2 | S2.1 |
| §10.2 expression or list, leading quote | S2.2 |
| §10.2 operations on lists, Figs. 10.3–10.4 | S2.3 |
| §10.2 dotted pairs, `list` | S2.4 |
| §10.3 Fig. 10.5, length, append | S3.1 |
| §10.3 Example 10.1 (flatten) | S3.2 |
| §10.3 mapping a function across list elements, map on several lists | S3.3 |
| §10.3 association lists, Figs. 10.6–10.7 | S3.4 |
| §10.3 lists of subexpressions, Example 10.2, a parameterized function | S3.5 |
| §10.4 opening, syntax-directed differentiation | S4.1 |
| §10.4 constants, variables, rules, differentiation of sums, Example 10.3 | S4.2 |
| §10.4 differentiation of products, summary | S4.3 |
| §10.5 opening, simplify, simpl | S5.1 |
| §10.5 the six parts, Fig. 10.8 | S5.2 |
| §10.5 flat, remove-if, proper | S5.3 |
| §10.6 cons allocates cells, Figs. 10.9–10.10 | S6.1 |
| §10.6 notions of equality, Example 10.4, Fig. 10.11 | S6.2 |
| §10.6 allocation and deallocation, lazy and eager | S6.3 |
| §10.6 mark-sweep, copying collectors | S6.4 |
| Exercises 10.1–10.13 | not used (Appendix D) |
| Bibliographic notes | S7.1 |
