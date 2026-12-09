# The Easy Part
### How a language's form is written down: notations, trees, tokens and grammars
*An explainer for Chapter 2, "Language Description: Syntactic Structure", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 25–53 (PDF pp. 45–73). The source is a scan in `material/PL-con-con.pdf`. The figures, grammars and exercises were read from the page images, because the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video, including *Convenience First*. It needs no particular programming language: every example is explained on screen.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 2.4", "Figure 2.6", "Example 2.1" or "Exercise 2.8". Section tags like *[§2.4]* are production notes only.
- **Forward references are dropped.** The source points ahead several times: semantics "deferred until Chapter 13", proof rules "in Chapter 3", Lisp "in Chapter 10", Smalltalk "in Chapter 7", statements "in Chapter 3". The video says none of it and never promises a sequel.
  - Where a point needs the hard part (semantics), the video says that meaning is described separately, often in plain English, and leaves it there.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S2.5, S7.1 and S7.3), each with the 4-second countdown ring.
- **One animation per slide.** Each section ends with a list of its slides, and each slide has one animation idea. The rules for that list:
  - Each animation shows the idea the narration is on: which operand goes where, how a tree is read, where a grammar leans. None is decoration.
  - No device is used twice. The exceptions are the recurring elements below and two deliberate callbacks:
    - S8-2 collapses a parse tree into the abstract syntax tree drawn in S4-2;
    - S10-3 brings back the date card from S0-1.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it.
  - The heavier tools appear once each:
    - `pageTurn` (S1-2);
    - `<Trail>` (S4-2);
    - `magnify` (S5-1);
    - CSS 3D split-flap (S5-2);
    - `<CameraMotionBlur>` (S6-4);
    - `chromaticAberration` (S7-1);
    - `glow` (S9-3);
    - `shine` (S10-3).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`).
  - Anything drawn that is not in the source is labelled on screen as an illustration ("for example", "stylized"). Appendix A.13 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~23 min (11 sections, 35 beats). The cuts in Appendix D save about a minute. |
| **Assumed audience** | Someone who has written a little code and seen an expression like `a + b * c`, but has never read a grammar or wondered how a language's rules get written down. No background in compilers or formal languages is needed. |
| **Thesis** | A language is described in two parts. **Syntax** says how programs are built; **semantics** says what they mean. Syntax is the easy part, and one tool, the grammar, has won. The meaning of a construct lives in its **abstract syntax**: an operator and its operands, drawn as a tree, whatever the written notation (prefix, infix, postfix). Infix needs extra rules, **precedence** and **associativity**, to say which operands belong to which operator. Writing is cut first into **tokens**, the words of the language. A **grammar** then builds token strings into **parse trees**. A good grammar is unambiguous, and it makes its parse trees look like the abstract syntax trees, with one nonterminal per precedence level and the trees growing in the direction of the associativity. EBNF and syntax charts write the same grammars more conveniently, but they cannot say anything more. |
| **One-line answer** | Syntax is written as a grammar: tokens are the words, productions build them into trees, and a good grammar makes those trees match what the program means. |

**Terminology (say each once, when it first appears):**
- **Syntax / semantics:** how programs are built up / what programs mean.
- **Infix / prefix / postfix:** the operator is written between / before / after its operands. **Mixfix:** keywords are interspersed with the components, as in `if a>b then a else b`.
- **Arity:** the number of operands an operator takes.
- **Precedence:** an operator at a higher level takes its operands first. **Left / right associative:** repeated uses of the operator are grouped from the left / from the right.
- **Abstract syntax:** the meaningful components of a construct. **Abstract syntax tree:** an operator node whose children are its operands' trees. **Leaf / root:** a node with no children / a node with no parent.
- **Token (terminal):** a unit of the language, like a word. **Spelling:** the characters that write down one occurrence of a token. **Keyword:** an alphabetic token like `while`. **Reserved word:** a keyword that cannot be used as a name. **Lexical syntax:** the mapping between written characters and tokens.
- **Concrete syntax:** the written form, including keywords and punctuation.
- **Grammar** (context-free grammar) has four parts: terminals, nonterminals, productions and a starting nonterminal. **Nonterminal:** a variable standing for a construct. **Production:** a rule giving a nonterminal's parts. **BNF:** Backus-Naur Form, a way of writing grammars.
- **Parse tree:** a tree showing how a grammar builds a string. **Parsing:** building it. **Derivation:** the sequence of strings read off the leaves as the tree grows. **Top-down / bottom-up parser:** works from the root toward the leaves / from the leaves toward the root.
- **Ambiguous grammar:** some string has more than one parse tree.
- **EBNF:** BNF extended with braces (repeat), brackets (optional), bar (choice) and parentheses (grouping). **Metasymbol:** a symbol of the description, not of the language. **Syntax chart:** a grammar drawn as paths through boxes.

### Notation on screen
- **Tokens and spellings** follow the source's convention: tokens in bold (**name**, **number**, **while**), spellings in mono (`while`, `<=`). Subscripts tell occurrences apart: **name**<sub>b</sub>, **number**<sub>4</sub>.
- **BNF** keeps the angle brackets: `⟨real-number⟩ ::= ⟨integer-part⟩ . ⟨fraction⟩`. `::=` is read "can be" and `|` is read "or", as the source says.
- **Grammars are shown exactly as the source gives them**, with the scan's typos fixed (`−` for the minus sign, `≠` for the not-equal symbol).
- **Never more than ~4 lines of text** on screen besides a grammar or code panel. Lists build one item at a time.

### Visual language
- **Canvas:** the same as *Convenience First*. A dark background and rounded cards. Figtree for prose; JetBrains Mono for characters, spellings and grammar rules.
- **Colours for the whole video:**
  - **Grey-white:** raw characters, before anything is decided about them.
  - **Amber:** tokens and terminals (the chips in S5, the leaves of every parse tree).
  - **Violet:** nonterminals and grammar rules (inner nodes of parse trees, BNF).
  - **Teal:** abstract syntax (operator nodes and the edges of abstract syntax trees).
  - **Green:** meaning and values (numbers floating up a tree, the date's calendar pages, answers).
  - **Two readings** (S0's date, S7's ambiguities) are always **cyan** versus **magenta**. Nothing else uses those two hues.
  - **Red:** a wrong grouping or a collision (`4 − (2 − 1)`, the `[ ]` in `A[i]`).
- **Trees** grow downward from the root. Edges draw on with `evolvePath`, and nodes arrive on a `spring`. Abstract syntax trees use round teal nodes. Parse trees use violet rectangles for nonterminals and amber pills for terminals. The two kinds are never confused.
- **Never more than ~4 lines of text** on screen besides a grammar or code panel. Lists build one item at a time.

### Recurring elements
1. **The date card.** `01/02/2001` above its rule `D D / D D / D D D D`, with two calendar pages behind it (cyan: January 2; magenta: February 1). It opens the video (S0-1) and closes it (S10-3), unresolved both times: the syntax checks, the meaning stays open.
2. **The spine.** The expression `b*b − 4*a*c` always sits in the same small blue card, top-left, when it returns: S2-1 (Fortran), S3-2 (grouping), S4-2 (the tree), S5-2 (tokens), S2-5 and S8-2 (with 7, 2, 3). Its abstract syntax tree is drawn once in S4-2 and reused unchanged in S8-2 and S10-2.
3. **Form and meaning.** A thin vertical divider. Form (syntax) is on the left, meaning (semantics) on the right. It is drawn in S0-1, returns in S1-2 (the hard part goes behind it), and frames the title card.

### Running examples (all from the source)
- **The date `01/02/2001`:** one syntax, `D D / D D / D D D D`, with two meanings (January 2 in the United States, February 1 elsewhere).
- **b·b − 4·a·c:** the video's spine.
  - It appears as Fortran's `(-b + sqrt(b*b - 4.0*a*c)) / (2.0*a)`.
  - It is grouped by precedence as `(b*b) - ((4*a)*c)` and drawn as an abstract syntax tree.
  - It is written three ways from that tree, and cut into tokens.
  - It is parsed with the expression grammar, with b = 7, a = 2, c = 3: the tokens **number**<sub>7</sub> `*` **number**<sub>7</sub> `−` **number**<sub>4</sub> `*` **number**<sub>2</sub> `*` **number**<sub>3</sub>.
  - The same values in postfix, `7 7 * 4 2 * 3 * −`, are the first pause beat. The answer is 25.
- **The real numbers `3.14`, `123.789` and `21.89`:** the first grammar, a parse tree, and a derivation.
- **`4 − 2 − 1`:** associativity. The value is 1, not 3. It returns for the two grammars L and R.
- **`1 − 0 − 1`:** the ambiguous grammar's two trees.
- **`if E₁ then if E₂ then S₁ else S₂`:** the dangling else.
- **The expression grammar E / T / F**, then the same grammar in EBNF and as a syntax chart.

### Pause beats (4 s countdown ring each)
1. **S2.5, Run the stack.** Evaluate the postfix `7 7 * 4 2 * 3 * −` with a stack. What is left on top? *(25. Afterwards: it is b·b − 4·a·c with b = 7, a = 2, c = 3.)*
2. **S7.1, Two trees, two answers.** The grammar `E ::= E − E | 0 | 1` gives `1 − 0 − 1` two parse trees. What value does each tree compute? *(0 for (1 − 0) − 1; 2 for 1 − (0 − 1).)*
3. **S7.3, Who owns the else?** In `if E₁ then if E₂ then S₁ else S₂`, suppose E₁ is false and E₂ is true. Under the usual rule, what runs? *(Nothing: the else belongs to the inner if, which is never reached. The other tree would have run S₂.)*

---

## S0. Cold open (~1.0 min) *[Ch. 2 opening; Backus epigraph]*

**S0.1: One date, two meanings**
- A rule for dates: two digits, a slash, two digits, a slash, four digits. By that rule, `01/02/2001` is a date.
- Which day is it? In the United States, January 2, 2001. Elsewhere 01 is the day and 02 the month, so February 1, 2001.
- The same **syntax** has different **semantics**. Syntax says how something is built; semantics says what it means.

**S0.2: The easy part**
- In 1960, introducing grammars, one language designer wrote that he had hoped to describe both the legal programs of a new language and their meanings. Only the description of legal programs was finished. *(On screen: "John Backus, 1960".)*
- That is still the state of the art: **formal syntax, informal semantics.** Grammars caught on everywhere; no method for meaning comes close in popularity.
- Syntax is the easy part. This video is about how it is written down.

**Slides and animation**
- **S0-1 · One date, two meanings.**
  - The rule `D D / D D / D D D D` lays out as ten empty mono slots.
  - The characters of `01/02/2001` drop into them one by one. Each slot ticks green as it fills, and the caption *a date ✓* lands under the row: the syntax check passes.
  - Two calendar pages then rise behind the card, cyan *January 2, 2001 (United States)* and magenta *February 1, 2001 (elsewhere)*. Thin lines run from `01` and `02` to the month and day fields: in cyan they go straight, in magenta they cross.
  - The form/meaning divider draws down between the slots and the calendars, labelled *syntax* and *semantics*.
- **S0-2 · The easy part.**
  - The 1960 hope appears as a two-line checklist:
    - *a description of legal programs*, which ticks;
    - *their meanings*, whose box stays empty and gets a grey *later* tag.
  - Then *formal syntax, informal semantics* is set in two styles: *formal syntax* in crisp mono, *informal semantics* in loose italic prose.
  - *The easy part* underlines the first half.

## S1. Describing a language (~1.6 min) *[Ch. 2 opening: Naur epigraph, "Organization of Language Descriptions", "Chapter Overview"]*

**S1.1: Who reads a description**
- Programmers, implementers and language designers all need a clear, complete description.
- Algol 58 showed why. A grammar for it revealed how little agreement there was on what the language even was. One reader came away convinced that a clear and complete description mattered more than any particular feature of the language. He became the editor of the Algol 60 report. *(On screen: "Peter Naur, recalling 1959".)*

**S1.2: Three styles**
- **Tutorials:** a guided tour, driven by complete, working examples, which you learn from by imitating and adapting.
- **Reference manuals:** organized around the syntax, with English explanations and examples attached to each rule. The tradition began with the Algol 60 report, which was remarkably free of ambiguities.
- **Formal definitions:** precise, aimed at specialists. They pay off most when they can be checked and processed by machine.
- For meaning, formal methods exist: operational, denotational and axiomatic semantics, and attribute grammars. Here they are only named; meaning is the hard part, and this video stays with form.

**S1.3: Layers of syntax**
- The same intent, written three ways: `a + b`, `(+ a b)`, `ADD a TO b`. The intent is the same: apply + to a and b. That shared intent is **abstract syntax**.
- Written syntax has two layers:
  - a **lexical** layer: how words are spelled, so that `<>`, `<=` and `<` are three different units although all start with `<`;
  - a **grammar** layer: how words build sentences.
- Expressions come first, because they are the hardest part to describe. Constructs fenced by keywords like `begin` and `end` are easy by comparison.

**Slides and animation**
- **S1-1 · Who reads a description.**
  - Three reader icons (programmer, implementer, designer) sit around one document card, each joined to it by a line.
  - An *Algol 58* card slides in. Its grammar lines draw on, and small grey *?* marks pop up in its margin (labelled *stylized*). They stand for the disagreements the grammar revealed, without claiming a count.
  - The *Algol 60 report* card then slides over it, with no marks. An *editor* tag stamps on its corner as the Naur quote is read.
- **S1-2 · Three styles.**
  - One booklet, turned with `pageTurn`, the video's only page curl.
  - Page 1, *Tutorial*: a short example and the words *imitate and adapt*. The page curls away to page 2.
  - Page 2, *Reference manual*: one grammar rule with an English sentence and an example hanging under it. The page curls to page 3.
  - Page 3, *Formal definition*: dense symbols and a green *machine-checked ✓* stamp.
  - Then the four semantics methods (operational, denotational, axiomatic, attribute grammars) appear as four grey drawer fronts on the *meaning* side of the divider. They slide shut, labelled *the hard part*.
- **S1-3 · Layers of syntax.**
  - `a + b`, `(+ a b)` and `ADD a TO b` stand in three rows.
  - Their pieces lift off and fly together into one small teal tree, `+` over `a` and `b`, as the narration says *the same intent*. Pieces that carry no meaning (parentheses, `ADD`, `TO`) fade instead of flying.
  - Below, a two-band strip:
    - the lower *lexical* band shows the characters `< = >` grouping into three amber chips `<`, `<=`, `<>`;
    - the upper *grammar* band shows chips grouping into a phrase.

## S2. Expression notations (~3.4 min) *[§2.1 opening, "Prefix Notation", "Postfix Notation"; Examples 2.1–2.2; Exercise 2.8]*

**S2.1: A mix of notations**
- The quadratic formula, (−b + √(b² − 4ac)) / 2a, as Fortran let a scientist write it: `(-b + sqrt(b*b - 4.0*a*c)) / (2.0*a)`.
- Most operators sit **between** their operands (`+ − * /`). But `−` sits **before** `b`, and `sqrt` sits **before** its argument. Languages mix notations.
- Three ways to write a binary operator: **infix** `a + b`, **prefix** `+ a b`, **postfix** `a b +`.
- Wrapping an expression in parentheses does not change its value, as a rule. Prefix and postfix are called *parenthesis-free*: they never need them.

**S2.2: Prefix, decoded left to right**
- The rule: a constant or variable is itself; an operator applied to E₁ and E₂ is written `op E₁ E₂`.
- Reading left to right, the next expression after `+` is its first operand, and the one after that is its second.
- `* + 20 30 60`: the first operand of `*` is `+ 20 30`, which is 50, so the whole is 50 × 60 = 3000. `* 20 + 30 60` is 20 × 90 = 1800.
- **Arity** is the number of operands an operator takes. Any fixed arity decodes the same way: the *i*-th expression after the operator is its *i*-th operand.

**S2.3: Prefix in disguise**
- `read(x)` and `max(x, y)` are prefix with parentheses and commas. That form allows a varying number of operands: `write(root)` has one and `write(root, a, b, c)` has four.
- Lisp puts the parentheses around the operator too: `(read x)`, `(max x y)`. In Lisp, `(E)` is not the same as `E`: it is a list holding E.

**S2.4: Postfix and a stack**
- The rule: operator last, `E₁ E₂ op`. `20 30 + 60 *` is 3000; `20 30 60 + *` is 1800.
- Postfix can be evaluated mechanically with a stack:
  - read left to right;
  - push each number;
  - on an operator, pop two values, apply the operator, push the result;
  - at the end, the value is on top.
- Worked once: `20 30 + 60 *` gives stacks 20 → 20 30 → 50 → 50 60 → 3000.

**S2.5: Run the stack** — *pause beat 1*
- **Pause:** evaluate `7 7 * 4 2 * 3 * −`. What is left on top?
- **Answer:** 25. The stacks are 7 → 7 7 → 49 → 49 4 → 49 4 2 → 49 8 → 49 8 3 → 49 24 → 25. Never more than three values deep.
- It is b·b − 4·a·c, with b = 7, a = 2, c = 3. The same numbers come back when the expression is parsed.

**Slides and animation**
- **S2-1 · A mix of notations.**
  - The quadratic formula appears in maths typesetting and morphs piece by piece into the Fortran line: the radical becomes `sqrt(`, b² becomes `b*b`, and the fraction bar becomes `/ (2.0*a)`.
  - Each operator in the Fortran line then gets a small badge by position. It is blue *between* for `+ − * /`, and gold *before* for the leading `−` and `sqrt`.
  - Last, a row `a + b`. The `+` chip slides left to give `+ a b` and right to give `a b +`, with the labels *infix*, *prefix* and *postfix* following it. A pair of parentheses closes around `a + b` and opens again while a value tag beside it stays fixed: *same value*.
- **S2-2 · Prefix, decoded left to right.**
  - `* + 20 30 60` sits on a line with a scan cursor.
  - Each operator the cursor passes opens two empty operand brackets under itself. Each expression the cursor then reads drops into the leftmost open bracket.
  - When an operator's brackets are full, the group collapses into its value: `+ 20 30` becomes 50, then `* 50 60` becomes 3000.
  - The second example, `* 20 + 30 60`, runs at double speed to 1800.
  - Arity: three operator chips show one, two and three empty brackets under them.
- **S2-3 · Prefix in disguise.**
  - In `max(x, y)`, the parentheses and comma fade to 20 %, leaving `max x y` legible as prefix.
  - `write(root)` grows to `write(root, a, b, c)`, its operand brackets multiplying from one to four.
  - The Lisp form: the opening parenthesis slides left past `max` to give `(max x y)`.
  - Last, a box labelled *a list holding E* forms around `(E)` beside a bare `E`, with a *≠* between them.
- **S2-4 · Postfix and a stack.**
  - A vertical stack tube on the right, and the tokens of `20 30 + 60 *` on a conveyor running left to right.
  - Numbers drop into the tube on a `spring`.
  - An operator token stops at the mouth of the tube. The top two values lift out, merge into the result, and the result drops back in.
  - Under the tube, a step strip records each state: 20 → 20 30 → 50 → 50 60 → 3000.
- **S2-5 · Run the stack** *(pause beat 1)*.
  - During the countdown: the conveyor with `7 7 * 4 2 * 3 * −` and an empty tube.
  - For the answer, the machine runs at one token per beat. The step strip fills (7 → 7 7 → 49 → 49 4 → 49 4 2 → 49 8 → 49 8 3 → 49 24 → 25). A dashed high-water line marks a depth of 3.
  - Then the spine card arrives top-left. The chips `7`, `7`, `4`, `2`, `3` fly from the conveyor into the places of b, b, 4, a, c, so the card reads `7*7 − 4*2*3` above *b = 7, a = 2, c = 3*.

## S3. Infix: precedence and associativity (~2.4 min) *[§2.1 "Infix Notation", footnote 2, "Mixfix Notation"]*

**S3.1: Which operands?**
- Infix is familiar and easy to read. But is `a + b * c` the sum of a and b·c, or the product of a + b and c?
- **Precedence:** an operator at a higher level takes its operands first. `*` and `/` share a level above `+` and `−`. So `a + b*c` is `a + (b*c)`, and `d*e + f` is `(d*e) + f`.
- Without precedence rules, every infix expression would need parentheses to say which operands go with which operator.
- Not every language agrees. In Smalltalk all arithmetic operators have the same precedence and are read left to right, so `a + b * c` is `(a + b) * c`.

**S3.2: Which way to group?**
- `4 − 2 − 1` is grouped `(4 − 2) − 1`, which is 1. Grouped the other way, `4 − (2 − 1)`, it is 3, which is wrong.
- **Left associative:** repeated uses group from the left. `+ − * /` are all left associative, so `b*b − 4*a*c` is `(b*b) − ((4*a)*c)`.
- **Right associative:** repeated uses group from the right. Exponentiation: 2^3^4 is 2^(3^4) = 2^81, not (2^3)^4 = 2^12.

**S3.3: Mixfix**
- Some operations use several symbols: `if a>b then a else b`. Its components are the condition `a>b` and the two expressions `a` and `b`; the value is a if the condition is true, otherwise b.
- Keywords interspersed with components: **mixfix** notation.

**Slides and animation**
- **S3-1 · Which operands?**
  - `a + b * c` sits on a two-step shelf: `*` on the upper step, `+` on the lower.
  - Both operators reach a thin arm toward `b`. The arm from `*` arrives first and takes it, and a bracket forms around `b * c`. The `+` arm settles on that whole group.
  - The parenthesized forms `a + (b*c)` and `(d*e) + f` fade in below.
  - The Smalltalk card: the shelf flattens to one step. A left-to-right sweep groups `(a + b)` first, and the bracket jumps to the new grouping. It is labelled *Smalltalk: one level, left to right*.
- **S3-2 · Which way to group?**
  - `4 − 2 − 1` with two bracket sets.
  - The left grouping evaluates in two green steps, 2 and then 1, and gets a check.
  - The right grouping evaluates in two red steps, 1 and then 3, and gets a cross.
  - The spine card regroups to `(b*b) − ((4*a)*c)` as brackets nest in from the left.
  - Exponentiation: 2^3^4. The bracket lands on the right pair, and the exponent bubble swells as 3^4 = 81 forms. The two results print at their true widths: 2^81 = `2417851639229258349412352` (25 digits) runs across the frame, beside a small `4096` for (2^3)^4.
- **S3-3 · Mixfix.**
  - In `if a>b then a else b`, the three keywords rise a few pixels and grey out into a scaffold.
  - The three components drop into teal slots beneath, labelled *condition*, *value if true* and *value if false*.
  - The word *mixfix* sets under the scaffold.

## S4. Abstract syntax trees (~1.6 min) *[§2.2, Example 2.3, Fig. 2.1; Bibliographic notes (McCarthy)]*

**S4.1: An operator and its operands**
- `+ a b`, `a + b` and `a b +` have the same meaningful components: the operator `+` and the operands a and b. That is their **abstract syntax**, drawn as a node `+` with two children.
- Tree words: a node has zero or more children; a node with none is a **leaf**; the node with no parent is the **root**. An operator applied to k operands is a node with k children; a constant or variable is a leaf.

**S4.2: One tree, three spellings**
- The tree for `b*b − 4*a*c`: `−` at the root, with `b*b` on the left and `4*a*c` on the right. `4*a*c` is `(4*a) * c`, so its `*` has the subtree for `4*a` and the leaf `c`.
- The tree does not care how it was written:
  - prefix `− * b b * * 4 a c`;
  - infix `b * b − 4 * a * c`;
  - postfix `b b * 4 a * c * −`.
- New constructs get made-up operators. `if a>b then a else b` becomes a node **if-then-else** with three children: the tree for `a>b`, then `a`, then `b`.
- One early language designer argued that abstract syntax is all a translator needs: "we do not care whether sums are represented by a+b, or +ab, or (PLUS A B)…" *(On screen: "John McCarthy, 1963".)*
- Knowing the abstract syntax first leads to a better grammar.

**Slides and animation**
- **S4-1 · An operator and its operands.**
  - A single teal node `+` buds two children, `a` and `b`, which push out from it on a `spring` as if by cell division.
  - Labels attach on thin leader lines as each word is said: *root*, *children*, *leaf*.
  - A second node shows the rule for k operands: an operator buds k children, and a constant buds none.
- **S4-2 · One tree, three spellings.**
  - The spine card's grouping `(b*b) − ((4*a)*c)` lifts into a tree. Each parenthesis pair becomes a teal node, and the text hangs down into the shape of the tree. Its `4*a` subtree then flashes as the narration calls out `(4*a) * c`.
  - **The walker.** A small bright dot traces the outline of the tree counter-clockwise, down the left of each node, under it and up its right. It is drawn with `<Trail>`, the video's only trail. It goes round three times, and each time it emits each operator at a different point:
    - when passing a node's left side, building `− * b b * * 4 a c` (*prefix*);
    - when passing underneath, building `b * b − 4 * a * c` (*infix*);
    - when passing the right side, building `b b * 4 a * c * −` (*postfix*).
  - The three strings stack under the tree, each in its own colour.
  - The `if-then-else` node buds three children, `>` (over `a` and `b`), `a` and `b`.
  - McCarthy's quote card: `a+b`, `+ab` and `(PLUS A B)` each send a line to one shared `+` node.

## S5. Lexical syntax: the words (~1.5 min) *[§2.3, Fig. 2.2]*

**S5.1: Tokens**
- Keywords and symbols are units, as words are in English. *dote* has nothing to do with *dot*, despite the spelling. `<=` is one unit, distinct from `<` and `=`.
- Syntax is written in terms of **tokens** (also called **terminals**). **Lexical syntax** maps written characters to tokens.
- **Keywords** are alphabetic tokens like `if` and `while`; **reserved words** are keywords that cannot be used as names.
- Each occurrence of a token has a **spelling**. The token **while** is spelled `while`.

**S5.2: Same operation, different spellings**
- The same operations spelled in two languages, from a table of twelve. Shown:
  - not equal: `<>` in Pascal, `!=` in C;
  - equal: `=` and `==`;
  - integer divide: `div` and `/`;
  - remainder: `mod` and `%`.
- `b*b − 4*a*c` as tokens: **name**<sub>b</sub> `*` **name**<sub>b</sub> `−` **number**<sub>4</sub> `*` **name**<sub>a</sub> `*` **name**<sub>c</sub>. The subscript carries the spelling or value.
- White space (blanks, tabs, newlines) and comments can go between tokens without changing the meaning. Pascal comments sit between `(*` and `*)`, C's between `/*` and `*/`.

**S5.3: The hardest word: a real number**
- One number, many spellings: `314.E-2`, `3.14`, `0.314E+1`, `0.314E1`, and sometimes `.314E1`.
- Optional parts make real numbers the most complex rule in most lexical syntaxes. They are also a good first grammar.

**Slides and animation**
- **S5-1 · Tokens.**
  - A ribbon of grey-white characters runs across the frame: `while x <= y do`, labelled *for example*.
  - A `magnify` lens (circle, 200 %), the video's only magnifier, slides along it. Under the lens, characters snap into amber token chips: `while`, `x`, `<=`, `y`, `do`. Behind it the ribbon stays chipped.
  - The lens pauses on `<=`: one chip, not `<` and `=`.
  - Beside the ribbon, *dote* and *dot*: a shared-letters highlight lights `dot` in both, then a *no relation* tag cuts it.
  - Last, the keyword chip `while` turns to show its spelling `while` on the back. A small lock icon marks it *reserved*.
- **S5-2 · Same operation, different spellings.**
  - A split-flap board in CSS 3D, the video's only 3D. Each row has the operation on the left and its spelling on a flap. The flaps start on Pascal's spellings (`<>`, `=`, `div`, `mod`). On *in C*, each flap rotates on its X axis, clacking through, to `!=`, `==`, `/`, `%`. The operation column does not move.
  - Below, the spine card's characters `b*b-4*a*c` gather into amber chips with subscripts: **name**<sub>b</sub> `*` **name**<sub>b</sub> `−` **number**<sub>4</sub> `*` **name**<sub>a</sub> `*` **name**<sub>c</sub>.
  - Blanks, a newline and a `/* comment */` slide in between the chips. The chips shift apart and then back, and the sequence never changes.
- **S5-3 · The hardest word.**
  - Five spellings stand in a column: `314.E-2`, `3.14`, `0.314E+1`, `0.314E1`, `.314E1`.
  - Each slides right onto a number line and lands on the same mark, 3.14.
  - Their optional parts (the leading `0`, the exponent's sign, the whole exponent) get dashed outlines and blink out and back in, one at a time.

## S6. Grammars and BNF (~3.2 min) *[§2.4: "Introduction to Grammars", "Definition", "BNF", Fig. 2.3, "Parse Trees Depict Concrete Syntax", Example 2.4, Fig. 2.4, footnote 3, "Derivations"]*

**S6.1: A tree over a string**
- **Concrete syntax** is the written form, keywords and punctuation included. A grammar imposes a hierarchical structure, the **parse tree**, on it.
- The parse tree of `3.14`: a *real-number* is an *integer-part*, a point, and a *fraction*. The leaves are **terminals** (tokens represent themselves). The inner nodes are **nonterminals** (constructs).
- A grammar has four parts: the terminals; the nonterminals; the **productions**, each with a nonterminal on the left, `::=`, and a string of symbols on the right; and a **starting nonterminal**.
- A string is a finite sequence of symbols. `teddy` has length 5. The empty string has length 0.

**S6.2: BNF**
- Backus-Naur Form, made popular by the Algol 60 report. The grammar for real numbers:
  ```
  ⟨real-number⟩  ::= ⟨integer-part⟩ . ⟨fraction⟩
  ⟨integer-part⟩ ::= ⟨digit⟩ | ⟨integer-part⟩ ⟨digit⟩
  ⟨fraction⟩     ::= ⟨digit⟩ | ⟨digit⟩ ⟨fraction⟩
  ⟨digit⟩        ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  ```
- Read `::=` as "can be" and `|` as "or". "A fraction can be a digit, or a digit followed by a fraction." So `142` is the digit 1 followed by the fraction `42`.
- `⟨empty⟩` makes parts optional: with `⟨integer-part⟩ ::= ⟨empty⟩ | ⟨digit-sequence⟩`, `.5` is a real number.

**S6.3: Parse trees, and why they lean**
- A parse tree:
  - each leaf is a terminal or ⟨empty⟩;
  - each inner node is a nonterminal, and its children, left to right, are the right side of one of its productions;
  - the root is the starting nonterminal.
- Reading the leaves left to right gives the string the tree generates. A string is in the language exactly when some parse tree generates it. Building that tree is **parsing**.
- `123.789`: the integer part grows down to the **left**, the fraction down to the **right**. That shape follows the values:
  - 123 is built as 12 × 10 + 3;
  - 0.789 is built as 0.7 + 0.89 / 10.
- Real parse trees are large; parsing is a job for a computer.

**S6.4: Derivations**
- A **top-down** parser works from the root toward the leaves; a **bottom-up** parser works from the leaves toward the root.
- Watch only the leaves of a growing tree and you get a **derivation**: each step replaces one nonterminal by the right side of one of its productions. The derivation ends when only terminals remain.
- Replacing the leftmost nonterminal each time, `21.89` in nine steps (ten strings):
  ```
  real-number ⇒ integer-part . fraction ⇒ integer-part digit . fraction
  ⇒ digit digit . fraction ⇒ 2 digit . fraction ⇒ 2 1 . fraction
  ⇒ 2 1 . digit fraction ⇒ 2 1 . 8 fraction ⇒ 2 1 . 8 digit ⇒ 2 1 . 8 9
  ```

**Slides and animation**
- **S6-1 · A tree over a string.**
  - `3.14` sits on a baseline as three amber pills.
  - The parse tree drops down from above: the violet *real-number* node, its three children, and the *digit* chains. Its leaves land exactly on the pills, like a frame settling on a canvas.
  - A four-compartment box fills in order (*terminals*, *nonterminals*, *productions*, *start*), each part flying in from its place in the tree.
  - Then `teddy` with a length counter ticking to 5. The empty string is a bracket that closes to zero width with a counter at 0.
- **S6-2 · BNF.**
  - The four rules type in.
  - On *read it aloud*, `::=` morphs in place into the words *can be* and `|` into *or*, then both morph back.
  - `142` unrolls as nested boxes, like Russian dolls: *fraction* opens into *digit 1* and a smaller *fraction*, which opens into *digit 4* and a smaller one, which opens into *digit 2*.
  - Last, `.5`: the ⟨empty⟩ integer part is a dotted box that collapses to zero width, and the point slides left to meet it.
- **S6-3 · Parse trees, and why they lean.**
  - The tree for `123.789` grows, with the left half leaning left and the right half leaning right. Two tilt arrows mark the directions.
  - Values climb green up each spine as the narration explains them:
    - left spine: 1 → 12 (1 × 10 + 2) → 123 (12 × 10 + 3);
    - right spine: 0.9 → 0.89 (0.8 + 0.9 / 10) → 0.789 (0.7 + 0.89 / 10).
  - Then the camera pulls back from the small tree into a much larger, stylized one (labelled *stylized*) that fills the frame: *a job for a computer*.
- **S6-4 · Derivations.**
  - The tree for `21.89` grows top-down, one production per beat. Under it, the row of current leaves is a highlighted frieze, with the leftmost nonterminal ringed.
  - At each step, a snapshot of the frieze peels off and drops into a growing list on the right. The drop is fast and runs under `<CameraMotionBlur>`, the video's only motion blur. The list builds into the exact ten-line derivation.
  - Over the finished tree, two sweeps: a *top-down* arrow from root to leaves, then a *bottom-up* arrow from leaves to root.

## S7. Ambiguity (~2.2 min) *[§2.4 "Syntactic Ambiguity", "Dangling-Else Ambiguity", Fig. 2.5; Exercise 2.19]*

**S7.1: Two trees, one string** — *pause beat 2*
- A grammar is **ambiguous** if some string in its language has more than one parse tree.
- `E ::= E − E | 0 | 1`. The string `1 − 0 − 1` has two trees: one groups `(1 − 0) − 1`, the other `1 − (0 − 1)`.
- **Pause:** what value does each tree compute?
- **Answer:** 0 and 2. Two trees, two meanings, one string.

**S7.2: The dangling else**
- Two harmless productions: `S ::= if E then S` and `S ::= if E then S else S`. Neither alone is ambiguous.
- Together they allow `if E₁ then if E₂ then S₁ else S₂`. Which `if` does the `else` belong to?
- Two trees: (a) the else goes with the inner if; (b) it goes with the outer one.
- The usual rule: match an else with the **nearest unmatched if**, so tree (a). Languages can usually be given unambiguous grammars. Where an ambiguity remains, a convention like this one rules out all trees but one. The grammar itself can also be rewritten to build the rule in.

**S7.3: Who owns the else?** — *pause beat 3*
- **Pause:** E₁ is false and E₂ is true. Under the nearest-if rule, what runs?
- **Answer:** nothing. The else belongs to the inner if, and the inner if is never reached. Under tree (b), S₂ would have run. Same text, different behaviour.

**Slides and animation**
- **S7-1 · Two trees, one string** *(pause beat 2)*.
  - `1 − 0 − 1` sits centre frame. On *more than one parse tree*, `chromaticAberration` splits it: the cyan and magenta channels separate vertically. The video uses this effect only here.
  - Each channel grows its own tree: cyan groups `(1 − 0) − 1`, magenta groups `1 − (0 − 1)`.
  - The countdown runs over the two bare trees.
  - For the answer, values float up each tree: cyan 1, 1 → **0**; magenta −1 → **2**. The two values sit side by side.
- **S7-2 · The dangling else.**
  - The two productions sit in a card. Below them, `if E₁ then if E₂ then S₁ else S₂` is laid out with the chip `else S₂` hanging from a thread, swinging like a pendulum (damped `spring`).
  - Each time it swings near an `if`, that tree ghosts in: magenta (b) at the outer if, cyan (a) at the inner.
  - On *nearest unmatched if*, the pendulum settles at the inner `if`. Tree (a) stays and (b) fades.
- **S7-3 · Who owns the else?** *(pause beat 3)*.
  - Two small track layouts, (a) in cyan and (b) in magenta, built from the trees. Each test is a switch, and each statement is a bin.
  - During the countdown, the switches are set *E₁ false* and *E₂ true*.
  - For the answer, a marble drops into each layout.
    - In (a), the first switch sends it straight past everything: no bin lights, *nothing runs*.
    - In (b), the same switch sends it into the bin S₂.
  - Caption: *same text, different behaviour*.

## S8. Grammars for expressions (~3.0 min) *[§2.5: opening, "Lists in Infix Expressions", Figs. 2.6–2.7, "From Abstract to Concrete Syntax", "Handling Associativity", Fig. 2.8, "Handling Associativity and Precedence", Fig. 2.9]*

**S8.1: Lists of terms, lists of factors**
- A well-designed grammar makes its parse trees close to abstract syntax trees. A program can then read the meaning straight off the parse, as an expression evaluator does.
- Once expressions are done, the rest of a language often falls into place, especially constructs fenced by keywords.
- `a*b + c*d + e` is a list of **terms** separated by `+`. Each term, like `4*a*c`, is a list of **factors** separated by `*`.
- That gives the grammar:
  ```
  E ::= E + T | E − T | T
  T ::= T * F | T / F | F
  F ::= number | name | ( E )
  ```
  Each use of `E ::= E + T` adds one more term to the list; `E ::= T` stops it.

**S8.2: The spine, parsed**
- The tokens of `7 * 7 − 4 * 2 * 3` parsed with E, T and F. At the root, `E − T`: the left E is the term `7 * 7`, the right T is `4 * 2 * 3`, which is `(4 * 2) * 3`.
- Precedence and associativity come out of the grammar's shape: `*` sits lower in the tree than `−`, and the `*` lists lean left.
- Value: 49 − 24 = 25, the stack's answer from the start.

**S8.3: Lean the way you associate**
- Two unambiguous grammars for `+` and `−` over numbers:
  - `L ::= L + number | L − number | number`;
  - `R ::= number + R | number − R | number`.
- Both generate `4 − 2 − 1`. L's tree grows down to the left, so its subexpressions are `4 − 2` and `1`, just as the abstract syntax says. R's tree grows down to the right, which suits right-associative operators.

**S8.4: One nonterminal per level**
- A language's expressions are summed up by a table of operators, their precedence and their associativity. C's binary operators fill eleven levels: from assignment `=` at the bottom, through `||`, `&&`, the bitwise operators, equality and relational tests and shifts, up to `+ −` and then `* / %`. Assignment is right associative; the rest are left associative.
- Recipe: one nonterminal per precedence level, plus one for factors, the smallest pieces. Three levels:
  - `:=` (right);
  - `+ −` (left);
  - `* /` (left).
- The grammar:
  ```
  A ::= E := A | E
  E ::= E + T | E − T | T
  T ::= T * F | T / F | F
  F ::= ( E ) | name | number
  ```
  A leans right because `:=` is right associative; E and T lean left.

**Slides and animation**
- **S8-1 · Lists of terms, lists of factors.**
  - `a*b + c*d + e` is strung as large beads (terms) on a thread with `+` knots. Each large bead opens into a smaller bead string of factors with `*` knots.
  - The E/T/F grammar types in.
  - The source's partial trees then grow from the same root, E → E + T → (E + T) + T → … Each new `E ::= E + T` pushes the tree one level down-left and adds one term bead at the front of the list, until `E ::= T` closes the bottom.
- **S8-2 · The spine, parsed.** *(Callback to S4-2.)*
  - The parse tree for `7 * 7 − 4 * 2 * 3` grows from the spine card's tokens, with violet nonterminal boxes and amber leaves.
  - Then the single-child chains (E → T → F → number) shrink into their bottom node, one chain at a time, with `interpolatePath`. The tree morphs into the teal abstract syntax tree from S4-2, now with 7, 2 and 3 in place of b, a and c.
  - Values float up: 49 and 8, then 24, then 25. *25* chimes against the stack's answer in a small inset.
- **S8-3 · Lean the way you associate.**
  - The L and R trees for `4 − 2 − 1` stand side by side, each with a small spirit level.
  - L's bubble sits left; R's sits right.
  - Hovering each inner node shades the stretch of the string it generates:
    - in L: `4 − 2` and then `1`, green, matching *(4 − 2) − 1*;
    - in R: `2 − 1`, amber, a grouping that fits right-associative operators instead.
- **S8-4 · One nonterminal per level.**
  - C's table as an 11-step staircase, `=` on the bottom step and `* / %` on the top. Each step has a small arrow showing associativity: right-to-left on the bottom step, left-to-right on the rest.
  - The staircase then folds down to three steps (`:=`, `+ −`, `* /`) plus a ground floor. Each level is labelled with its nonterminal, A, E and T, and F for the factors.
  - Each step's grammar line slides out beside it.
  - A small tree icon on each step leans right (A) or left (E, T), matching its arrow.

## S9. Variants: EBNF and syntax charts (~2.0 min) *[§2.6, Figs. 2.10–2.11; Bibliographic notes (Gannon & Horning)]*

**S9.1: Questions about lists**
- Lists are everywhere: statements, declarations, parameters. Two questions classify any list:
  - can it be empty?
  - does its delimiter **separate** elements (between them) or **terminate** them (after each one)?
- A study of programmers found semicolons are misplaced less often when they terminate statements than when they separate them. *(On screen: "Gannon & Horning, 1975".)*

**S9.2: EBNF**
- Four metasymbols: `{ }` zero or more repetitions; `[ ]` optional; `|` choice; `( )` grouping.
- `⟨statement-list⟩ ::= { ⟨statement⟩ ; }` says the same as two BNF rules: an empty rule, and a statement, a semicolon and a statement-list.
- `⟨real-number⟩ ::= [ ⟨integer-part⟩ ] . ⟨fraction⟩` says the same as two BNF rules.
- Metasymbols can collide with tokens: in `A[i]` the index is not optional. Quote tokens when needed: `'('`.
- The expression grammar in EBNF, three lines with no left recursion:
  ```
  ⟨expression⟩ ::= ⟨term⟩ { (+|−) ⟨term⟩ }
  ⟨term⟩       ::= ⟨factor⟩ { (*|/) ⟨factor⟩ }
  ⟨factor⟩     ::= '(' ⟨expression⟩ ')' | name | number
  ```

**S9.3: Syntax charts**
- The same grammar as a picture: one subchart per nonterminal. Every path through a subchart is a production. Terminals are in rounded boxes, nonterminals in rectangles.
- *expression* and *term* have loops; *factor* does not.
- Every box in a chart is a meaningful construct; BNF sometimes needs made-up helper nonterminals for the same loops and branches.
- EBNF and charts are for convenience. Anything they say, plain BNF can say too.

**Slides and animation**
- **S9-1 · Questions about lists.**
  - Two trains of statement cars.
    - The *separated* train has `;` couplings between its cars.
    - The *terminated* train has a `;` buffer at the back of every car.
  - A third, empty track answers *can it be empty?*
  - The Gannon & Horning line appears as text only, with no chart. The source gives no numbers.
- **S9-2 · EBNF.**
  - The four metasymbols enter as large bracket shapes, each with its one-word meaning.
  - `⟨statement-list⟩ ::= { ⟨statement⟩ ; }` unfolds like an accordion into its two BNF rules. `[ ⟨integer-part⟩ ]` unfolds the same way.
  - Then `A[i]`: its brackets flash red with *not optional*, and a quoted `'('` slides in as the fix.
  - Last, the three BNF rules for E, T and F fold into the three EBNF lines. The self-reference `E ::= E + T` curls into the braces `{ (+|−) ⟨term⟩ }`.
- **S9-3 · Syntax charts.**
  - The three subcharts draw on as railway track, with rounded stations (terminals) and rectangular stations (nonterminals).
  - A small token train runs `7 * 7 − 4 * 2 * 3` through the *expression* chart. At each rectangular station it dips into that station's subchart and returns. The loops carry it back for each further term and factor.
  - The track it has travelled stays lit under `glow`, the video's only glow. It ends on the line *every path is a production*.
  - *factor*'s chart is shown with no loop.

## S10. Close (~1.0 min) *[Bibliographic notes (Chomsky, Backus, Naur, Panini); Ch. 2 opening]*

**S10.1: Where grammars came from**
- Grammars were introduced independently by a linguist in 1956 and by a language designer in 1960. The designer's notation was adopted at once for Algol 60 and is now called Backus-Naur Form. *(On screen: "Noam Chomsky, 1956"; "John Backus, 1960"; "Peter Naur, editor, Algol 60 report".)*
- Later it was learned that a notation much like BNF had been used between 400 and 200 B.C. to describe the rules of Sanskrit grammar. *(On screen: "Pāṇini".)*

**S10.2: Recap**
- Three cards:
  - **Trees:** an expression's meaning is its tree, whatever the notation.
  - **Words:** tokens and spellings, cut out of the characters.
  - **Grammars:** productions build trees. Good ones are unambiguous and lean the way the operators associate.

**S10.3: Title card**
- `01/02/2001` returns. The grammar can say it is a date. Which day it is, is the hard part. *The easy part.*

**Slides and animation**
- **S10-1 · Where grammars came from.** A horizontal timeline with a broken axis: a short segment around 400–200 B.C., a zig-zag break marked *≈ 2,200 years*, then 1956, 1960 and the Algol 60 report close together. Each mark drops its on-screen name card as it is mentioned. The old segment is drawn last, as the narration reveals it, and the axis to its right shrinks to make room.
- **S10-2 · Recap.** Three recap cards, each with a small live replay:
  - *Trees*: the walker going round the tree once (S4-2);
  - *Words*: one split-flap row clacking from `<>` to `!=` (S5-2);
  - *Grammars*: the parse tree collapsing into the abstract syntax tree (S8-2).
- **S10-3 · Title card.** *(Callback to S0-1.)* The date card returns at full size behind the form/meaning divider.
  - On the form side, the slots tick green again.
  - On the meaning side, the thin lines swing slowly between the cyan and magenta calendars and never settle.
  - The title *The Easy Part* sets on the form side, and one `shine` sweep crosses it, the video's only shine.

---

## Storyboard notes (2026-12-08)

The storyboard is in `storyboard/index.html`: 35 scenes and 217 stills, one per narration cue plus each scene's end state. Timing is estimated from the script: 21:08 of narration, 21:47 with chapter bumpers. The Remotion project is in `video/`.

**Corrections to the outline:**
- The leftmost derivation of `21.89` takes **nine** steps (ten strings), not eight. S6.4, S6-4 and the narration are fixed.
- BNF on screen uses ASCII `<…>` in violet, not `⟨…⟩`. In JetBrains Mono, `⟨ ⟩` look like parentheses.
- Font ligatures are off everywhere, so `<=`, `<>` and `!=` show as the characters typed.

**Changes from the slide plan:**
- **Spine card:** it sits top-right, because the headline takes the top-left.
- **S0-1:** under the date, two labelled rows (cyan *month · day · year*, magenta *day · month · year*) replace the crossing lines.
- **S1-3:** `ADD` flies to the `+` node, since it is the operator. Only the parentheses and `TO` fade.
- **S2-1:** the Fortran line types in under the dimmed formula instead of morphing piece by piece.
- **S2-2:** operands are marked with underbraces that carry their values (50, 3000; 90, 1800).
- **S4-2:** the tree grows from its root while the spine card shows the grouping. The walker and its three strings are as planned.
- **S5-1:** the `while` token is paired with its spelling (*is spelled*) instead of flipping over.
- **S5-3:** the spellings stay in a column, and lines from each converge on 3.14 on a number line.
- **S6-1:** the tree grows top-down instead of dropping as a frame.
- **S6-3:** the pull-back reveals a generated large tree (labelled *stylized*).
- **S7-1:** `chromaticAberration` splits the string into colour fringes and resolves once the cyan and magenta trees are drawn.
- **S7-2:** trees (a) and (b) are stacked on the right; the pendulum swings under the string on the left.
- **S8-3:** each tree's parts are underlined under its string, with *leans left* and *leans right* captions, instead of spirit levels.
- **S8-4:** the eleven C levels are a staircase of chips.
- **S9-3:** a dot rides the expression chart round the `−` loop. On *dips*, the term chart lights its `*` loop and the factor chart its `number` branch.
- **S10-3:** the two calendars alternate in brightness instead of lines swinging between them.

**Tools:** `video/tools/frame.mjs` renders chosen frames (`ID@cue±N`, `ID@fN`, `ID@end`) as a contact sheet, for checking.

## Appendix A: Facts to confirm or decide before building

1. **Pause answers, checked by script:**
   - prefix `* + 20 30 60` = 3000 and `* 20 + 30 60` = 1800;
   - postfix `20 30 + 60 *` = 3000, `20 30 60 + *` = 1800, and `7 7 * 4 2 * 3 * −` = 25, with the stack trace in S2.5 and a maximum depth of 3;
   - `1 − 0 − 1` gives 0 or 2;
   - `4 − 2 − 1` gives 1 or 3;
   - dangling else: the truth table for both trees, so (E₁ false, E₂ true) runs nothing under tree (a) and S₂ under tree (b).
2. **Exercise 2.8's postfix is Fig. 2.7's expression.** The source never says so. `7 7 * 4 2 * 3 * −` and **number**<sub>7</sub> `*` **number**<sub>7</sub> `−` **number**<sub>4</sub> `*` **number**<sub>2</sub> `*` **number**<sub>3</sub> are the same expression, b·b − 4·a·c with b = 7, a = 2, c = 3. The video makes the link; it is arithmetic, not a claim about the source.
3. **Fig. 2.4's caption slip.** It says "with respect to the expression grammar in Fig. 2.3"; Fig. 2.3 is the grammar for real numbers. On screen: "real-number grammar".
4. **Footnote 3's fraction value.** "0.789 is 0.7 + 0.89/10" is correct (0.7 + 0.089). Show it as written.
5. **The assignment grammar is permissive.** `A ::= E := A | E` puts a whole E on the left of `:=`, so it also generates `a + b := c`. That is fine for showing precedence and associativity; the video must not claim this grammar rejects bad assignments.
6. **C's operator table** (Fig. 2.9) is partial and has eleven lines, as the source says. Don't call it complete. C's `?:` and `,` operators are not on it, and the video adds nothing.
7. **Dated and present-tense claims.**
   - "Formal syntax, informal semantics" as the state of the art, and "none come close to grammars in popularity", are claims from 1996. The VO can say grammars "won" and that meaning is "still usually given in English". It does not claim anything about current formal-semantics practice beyond that.
   - Pascal appears only as one of two spelling columns, so its age needs no remark.
8. **People named on screen only** (with a year): Backus, Naur, McCarthy, Chomsky, Gannon & Horning, Pāṇini. The VO uses roles ("one language designer", "a linguist"), except in the term *Backus-Naur Form*.
9. **Naur's epigraph** says he was disappointed by two things: the lack of agreement on Algol 58 that Backus's grammar revealed, and the semantic questions the grammar left open. S1.1 keeps both points and quotes only the conviction ("a clear and complete description … more important than any particular characteristic of the language").
10. **The date example's syntax** is `D D / D D / D D D D` (read from the page image; the text layer garbles it).
11. **Smalltalk aside (S3.1).** From the source's footnote: all arithmetic operators share one precedence and are read left to right. Keep it as one line, with no promise to cover Smalltalk.
12. **Lisp aside (S2.3).** From the source's footnote: in Lisp, `(E)` is a list holding E, not E. Keep it, with no promise to cover Lisp.

13. **Illustrations in the animations, not from the source.** Each is labelled on screen as an illustration:
    - the *?* marks on the Algol 58 card (S1-1), with no count claimed;
    - the booklet's page contents (S1-2);
    - the `while x <= y do` ribbon (S5-1);
    - the large stylized parse tree (S6-3);
    - the trains (S9-1) and the marble tracks (S7-3), which are pictures of the trees' control flow.

    Everything computed on screen is exact and was checked by script:
    - the stack runs (S2-4, S2-5);
    - the prefix decoding (S2-2);
    - 2^81 = 2417851639229258349412352;
    - the spine's values;
    - the digit values climbing the 123.789 tree (S6-3).
14. **The tree walker (S4-2) is not in the source.** It is a standard way to read a tree: emit each operator before, between or after its children. Run on the source's tree for `b*b − 4*a*c`, it gives exactly the source's three strings (checked by script). The narration presents it as a way to read the tree, not as the source's method.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `::=` | can be | "can be" |
| `\|` (in a grammar) | or | "or" |
| `:=` | gets | "gets" |
| `⇒` | derives / becomes | "becomes" |
| BNF | B-N-F | B N F |
| EBNF | E-B-N-F | E B N F |
| Backus-Naur | BACK-us NOWR | Backus-Nowr |
| Algol | AL-gol | Algol |
| Pāṇini | PAH-nee-nee | not voiced (on screen only) |
| `!=` | not equals | "not equals" |
| `<>` | angle brackets, not equal | "less-than greater-than" |
| `div` / `mod` | div / mod | "div", "mod" |
| E₁ | E one | "E one" |
| 2^81 | two to the eighty-first | "two to the eighty-first" |
| teddy | teddy | "teddy" |

## Appendix C: Build plan

Same Remotion pipeline as *Convenience First*:
- the project in `products/the-easy-part/video/`, copied from `products/convenience-first/video/`, with the kit's `useS` fix (fixed `fps = 30`) carried over;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry under "Programming Languages: Concepts and Constructs" → Chapter 2, and a `VIDEO_INDEX.md` row.

**Built (2026-12-08):**
- **Narration:** Clyde's voice. A v2 test pass, then the v4 final, about 16.6k characters each. The speech-to-text check flagged only digits and repeats the script itself contains. Narration runs 20:13.
- **Video:** `out/the-easy-part.mp4` (20:51, 1080p, 218 MB), with `chapters.txt`, `the-easy-part.srt` (393 cues) and `thumbnail.png`.
- **Local only:** the deck page is in `deck/`, the video is in the viewer under Programming Languages → Chapter 2, and it has a row in `VIDEO_INDEX.md`. Nothing is uploaded.

## Appendix D: Decisions

- **Title.** *The Easy Part* is a working title, taken from the source's description of syntax. Alternatives: *Formal Syntax, Informal Semantics*; *One Date, Two Meanings*; *Who Owns the Else?*
- **Pause beat 3.** The dangling-else question, or instead Exercise 2.9 (classify five lists: how many elements, separated or terminated?). The dangling else is recommended: it shows ambiguity changing behaviour.
- **Exercises not used:**
  - 2.1–2.3, 2.6, 2.7: rewriting expressions and drawing trees, already covered by the worked examples;
  - 2.4, 2.5, 2.9–2.18, 2.20, 2.21: grammar writing and proofs.
  - Two of them could become short asides if time allows: 2.15, C declarators such as `int *x[3]`, an ambiguity found in a real language; and 2.21, a grammar whose binary numbers are exactly the multiples of 3, checked by script up to 8 steps.
  - A later worked-problems video could cover the rest.
- **Length.** If time is short, cut S2.3 (prefix in disguise) first, then S1.2's list of formal-semantics methods, then S5.3's spellings of a real number.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Ch. 2 epigraphs (Backus 1960, Naur 1981), opening, date example | S0.1–S0.2, S1.1 |
| Organization of Language Descriptions (tutorials, manuals, formal definitions, semantic methods) | S1.2 |
| Chapter Overview (abstract syntax, lexical and grammar layers, Algol 58/60) | S1.1, S1.3 |
| §2.1 opening (Fortran formula, mixed notations, parenthesis-free) | S2.1 |
| §2.1 Prefix, Example 2.1, arity, variants, footnote 1 (Lisp) | S2.2–S2.3 |
| §2.1 Postfix, Example 2.2; Exercise 2.8 (stack) | S2.4–S2.5 (pause 1) |
| §2.1 Infix: precedence, associativity, footnote 2 (Smalltalk) | S3.1–S3.2 |
| §2.1 Mixfix | S3.3 |
| §2.2, Example 2.3, Fig. 2.1, if-then-else tree | S4.1–S4.2 |
| §2.3, Fig. 2.2, tokens, spellings, white space, comments, real numbers | S5.1–S5.3 |
| §2.4 introduction, definition, BNF, Fig. 2.3, ⟨empty⟩ | S6.1–S6.2 |
| §2.4 parse trees, Example 2.4, Fig. 2.4, footnote 3 | S6.3 |
| §2.4 Syntactic Ambiguity (1−0−1) | S7.1 (pause 2) |
| §2.4 Dangling-Else, Fig. 2.5; Exercise 2.19 (mentioned only) | S7.2–S7.3 (pause 3) |
| §2.4 Derivations (top-down, bottom-up, 21.89) | S6.4 |
| §2.5 opening, lists, Fig. 2.6, Fig. 2.7 | S8.1–S8.2 |
| §2.5 From Abstract to Concrete Syntax, Handling Associativity, Fig. 2.8 | S8.3 |
| §2.5 Handling Associativity and Precedence, Fig. 2.9, A/E/T/F grammar | S8.4 |
| §2.6 EBNF, metasymbols, Fig. 2.10 | S9.2 |
| §2.6 Syntax Charts, Fig. 2.11 | S9.3 |
| Bibliographic notes: Chomsky, Backus, Naur, Panini | S10.1 |
| Bibliographic notes: McCarthy | S4.2 |
| Bibliographic notes: Gannon & Horning | S9.1 |
| Bibliographic notes: Aho–Sethi–Ullman, Sethi 1981, Taylor et al. (syntax charts) | not used |
| Exercises 2.1–2.7, 2.9–2.21 | not used (Appendix D) |
