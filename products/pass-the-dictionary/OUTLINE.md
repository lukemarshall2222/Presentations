# Pass the Dictionary
### Type classes: why overloading arithmetic and equality was a mess, how classes and instances give overloaded functions one type, how a compiler translates them away by passing dictionaries, equality on pairs, lists and abstract sets, subclasses, and the typing rules that make it precise
*An explainer for P. Wadler and S. Blott, "How to make ad-hoc polymorphism less ad hoc", Proceedings of the 16th ACM Symposium on Principles of Programming Languages (POPL), Austin, Texas, January 1989, pp. 60–76. The source is a scan in `material/PL-handouts/Wadler-Ad-Hoc.pdf` (17 pages, two columns). Code, types, figures and rules were read from the page images, because the text layer drops digits and symbols.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video. It assumes the viewer has met types and lists in some language. Type inference, Hindley/Milner and dictionaries are introduced where they're first needed.
- **It never points at its source.** The screen and the voiceover never say "the paper", "this paper", "Section 4", "Figure 2" or "the appendix". Wadler and Blott are credited as the people who proposed type classes. Strachey, Hindley, Milner, Damas and Kaes are credited as history. Section tags like *[§4, Fig. 2]* are production notes only.
- **Forward and backward references are dropped.** The source opens with a plan of its sections and keeps pointing ahead ("as we shall see", "outlined in the appendix", "described in Section 7"). The video says none of it.
- **It is honest about dates.** The language is the 1988 design that became Haskell's: `Num` holds only `(+)`, `(*)` and `negate`, constants are not overloaded, and `Num` may be made a subclass of `Eq`. Where today's Haskell differs, the video says so once, in the close (Appendix A.7).
- **Corrections are made silently on screen and listed in Appendix A.** There are four typos in the code and rules: a lowercase `bool`, two dictionaries typed at `Int` that belong to `Char`, and a translation that drops `.2` from `3.2`.
- **Every type, translation and value on screen is computed.** No Haskell system is used. `check/classes.py` is a small Hindley/Milner inferencer with class predicates. It infers the types, resolves predicates against the instance declarations and prints the dictionary-passing translation. `check/check.py` also runs the translated programs on hand-written dictionaries: **62 checks, all passing** (Appendix A.9).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S1.2, S3.3 and S4.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the mechanism the narration is on: which instance a type selects, which dictionary a call receives, where a predicate goes. None is decoration.
  - **Every type, translation and value on screen is computed** by the checker (Appendix A.9). Invented pictures are tagged *illustration*: the instruction chips (S0-1), the function and set comparisons under polymorphic equality (S1-4), the run-time tag bits (S1-5), the seesaw (S4-5), the unticked laws (S6-1) and the specialised copies (S6-3).
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows: no dictionary card, no copies, no arrows; nothing moves until the ring ends.
  - **Recurring elements:**
    - **the two-tone star**, one `*` glyph with an Int-blue half and a Float-green half (S0-1, S0-2, S1-1, S3-2);
    - **the dictionary card**, a record of named slots (`add`, `mul`, `neg`; `==`) edged in its type's colour, and the dashed **extra-argument slot** it docks in, in front of a function's arguments (S1-6 onward; the last motion of S8-1);
    - **the eight-copies grid** of `squares` (S1-2, called back in S2-3);
    - **type colours**: Int blue, Float green, Char amber.
  - **Heavy effects, each used once and for one meaning** (from this video's allotment, checked against the ledger in `REMOTION_GUIDE.md` §11):
    - `duotone`, one name with two meanings (S0-1);
    - `liquidContours`, an abstract type's representation leaking under polymorphic equality (S1-4);
    - `hue`, one type re-tinted for each instance of `a` (S2-2);
    - `uvTranslate`, the program sliding under a fixed window into its translation (S3-1);
    - `sphere`, `over` and `inst` given global scope (S7-3);
    - `lut`, the 1989 design re-graded into today's Haskell (S8-1).
  - The first choices for several devices collided with earlier outlines and were replaced: a stencil for the instance check, a cube of type combinations, a tally of dictionary passes, tethers from objects to their dictionary, a baton handed down the recursion, a derivation tree for instance resolution, an eraser for the translation track, and a globe for global scope.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21.5 min (9 sections, 28 beats). The cuts in Appendix D bring it to about 18. |
| **Assumed audience** | Someone who has written typed code and has seen lists, pairs and functions as values. Some exposure to ML or Haskell syntax helps; none is required. Type inference is introduced as "the compiler works out the types". |
| **Thesis** | Strachey split polymorphism in two (1967). **Parametric** polymorphism, one definition acting the same way at every type, had a widely accepted answer: the **Hindley/Milner** type system. **Ad-hoc** polymorphism, one name acting differently at different types, like `*` on integers and on floats, did not: every language patched arithmetic and equality in its own way, and the patches leaked. **Type classes** group overloaded operations into a class. Instance declarations say which types belong to it. An overloaded function then gets **one type with a predicate**, `square :: Num a => a -> a`, instead of many versions. The compiler can **translate** classes away completely: each class becomes a **dictionary** type, each instance a dictionary value, and each predicate in a type an extra **dictionary parameter** passed at run time. What is left is an ordinary Hindley/Milner program. The same mechanism handles equality on pairs, lists and abstract types, and lets classes have superclasses. |
| **One-line answer** | Put the operations in a dictionary, put the class in the type, and let the compiler pass the dictionary. |

**Terminology (say each once, when it first appears):**
- **Polymorphism; ad-hoc polymorphism, overloading; parametric polymorphism.**
- **Hindley/Milner type system; type inference; type variable.**
- **Monotype; a type that admits equality; abstract type; eqtype variable `''a`.**
- **Method, dictionary of methods** (from object-oriented programming).
- **Type class; class declaration; instance declaration; method.**
- **Predicate, context: `Num a =>`.**
- **Dictionary type, dictionary value, selector; translation; dictionary parameter; beta reduction.**
- **Instance with a context: `instance Eq a => Eq [a]`.**
- **Abstract data type, hidden constructor `MkSet`.**
- **Subclass, superclass.**
- **Overloaded constant; ambiguity; coercion; bounded quantification.**
- **Typing with translation `A ⊢ e :: σ \ ē`; predicated type; `over` and `inst`; principal type scheme.**

### Notation on screen
- **Code** in mono, in the source's Haskell-like syntax: `square x = x * x`, `square :: Num a => a -> a`. `[a]` is "list of a", `(a,b)` a pair type, `"abc"` the list `['a','b','c']`.
- **Translations** written as `source --> target`, with the target in a second colour: `3 * 3  -->  mul numDInt 3 3`.
- **Readings** in italic serif beside a type where it helps: *for every type a in class Num, a to a*.
- **Dictionaries** shown as records of named slots, e.g. `numDInt = NumDict addInt mulInt negInt`, slots labelled `add`, `mul`, `neg`.
- **Rules** (S7) in standard inference-rule layout, premises over a bar, at most two rules legible at once.
- **Today's syntax** is not used: the source's `&` and `\/` for "and" and "or" stay, and contexts are written without parentheses (`Num a, Num b, Num c =>`). The close mentions the differences once.
- **Never more than ~4 lines of text** on screen besides a code panel.

### Running examples (all from the source; all types, translations and values computed)
- **Arithmetic.** `3*3`, `3.14*3.14`; `square x = x*x`; `squares (x, y, z) = (square x, square y, square z)`.
  - `class Num a where (+), (*) :: a -> a -> a; negate :: a -> a`.
  - `instance Num Int where (+) = addInt; (*) = mulInt; negate = negInt`, and the same for `Float` with `addFloat`, `mulFloat`, `negFloat`.
  - Types: `square :: Num a => a -> a`; `squares :: Num a, Num b, Num c => (a,b,c) -> (a,b,c)`.
  - Translation: `data NumD a = NumDict (a->a->a) (a->a->a) (a->a)`; selectors `add`, `mul`, `neg`; `numDInt = NumDict addInt mulInt negInt`; `numDFloat`; `square' numDa x = mul numDa x x`; `squares' (numDa, numDb, numDc) (x, y, z) = (square' numDa x, square' numDb y, square' numDc z)`.
  - Terms: `3*3 --> mul numDInt 3 3` (= 9); `3.14*3.14 --> mul numDFloat 3.14 3.14` (= 9.8596); `square 3 --> square' numDInt 3`; `square 3.14 --> square' numDFloat 3.14`; `squares (1, 2, 3.14) --> squares' (numDInt, numDInt, numDFloat) (1, 2, 3.14)` (= `(1, 4, 9.8596)`); `square 'x'` is a compile-time type error.
- **Equality.** `class Eq a where (==) :: a -> a -> Bool`; instances `Eq Int` (`eqInt`), `Eq Char` (`eqChar`).
  - `member [] y = False`, `member (x:xs) y = (x == y) \/ member xs y`; `member :: Eq a => [a] -> a -> Bool`.
  - `instance Eq a, Eq b => Eq (a,b) where (u,v) == (x,y) = (u == x) & (v == y)`.
  - `instance Eq a => Eq [a] where [] == [] = True; [] == y:ys = False; x:xs == [] = False; x:xs == y:ys = (x == y) & (xs == ys)`.
  - `data Set a = MkSet [a]`; `instance Eq a => Eq (Set a) where MkSet xs == MkSet ys = and (map (member xs) ys) & and (map (member ys) xs)`.
  - Terms: `member [1,2,3] 2` and `member "Haskell" 'k'` are `True`; `"hello" == "goodbye"`, `[[1,2,3],[4,5,6]] == []` and `member ["Haskell", "Alonzo"] "Moses"` are `False`.
  - Translation: `data EqD a = EqDict (a -> a -> Bool)`; `eq (EqDict e) = e`; `eqDInt`, `eqDChar`; `member'`; `eqDPair :: (EqD a, EqD b) -> EqD (a,b)`; `eqDList :: EqD a -> EqD [a]`; `eqList`.
  - Terms: `3*4 == 12 --> eq eqDInt (mul numDInt 3 4) 12`; `member [1,2,3] 2 --> member' eqDInt [1,2,3] 2`; `"hello" == "goodbye" --> eq (eqDList eqDChar) "hello" "goodbye"`; `[[1,2,3],[4,5,6]] == [] --> eq (eqDList (eqDList eqDInt)) [[1,2,3],[4,5,6]] []`; `member ["Haskell","Alonzo"] "Moses" --> member' (eqDList eqDChar) ["Haskell","Alonzo"] "Moses"`.
- **Subclasses.** `memsq xs x = member xs (square x)`, typed `Eq a, Num a => [a] -> a -> Bool`, then `Num a => [a] -> a -> Bool` once `class Eq a => Num a`. The `Top`/`Left`/`Right`/`Bottom` diamond.
- **The formal pair.** `eq (1,'a') (2,'b')`, built from `over eq`, three `inst eq` declarations and a λ-defined pair equality. It translates to the pair dictionary built from `eqInt` and `eqChar` and evaluates to `False`.

### Pause beats (4 s countdown ring each)
1. **S1.2, How many versions?** Without classes, `square` is two overloaded versions, one at `Int` and one at `Float`. How many versions does `squares (x, y, z) = (square x, square y, square z)` need? *(Eight. Each of `x`, `y`, `z` may be `Int` or `Float` independently: 2 × 2 × 2.)*
2. **S3.3, Translate it.** What does `squares (1, 2, 3.14)` become, and what is its value? *(`squares' (numDInt, numDInt, numDFloat) (1, 2, 3.14)`, which is `(1, 4, 9.8596)`. One dictionary per component, picked by its type.)*
3. **S4.3, Sets or lists?** As lists, is `[1,2] == [2,1,1]`? As sets, is `MkSet [1,2] == MkSet [2,1,1]`? *(Lists: `False`. Order and length matter. Sets: `True`. Every member of each is a member of the other.)*

---

## S0. Cold open (~1.3 min) *[§1, opening]*

**S0.1: Two adjectives**
- In 1967 Christopher Strachey chose two adjectives for two kinds of polymorphism.
- **Ad-hoc polymorphism:** one name, defined over several types, acting differently on each. The `*` in `3*3` multiplies integers; the `*` in `3.14*3.14` multiplies floating-point numbers, by a different machine operation. This is **overloading**.
- **Parametric polymorphism:** one function defined over a range of types, acting the same way on each. `length` counts a list of integers exactly as it counts a list of floats.
*(On screen: the two terms with their examples, `3*3` and `3.14*3.14` beside `length [1,2,3]` and `length [1.5,2.5]`.)*

*Animation, slide S0-1 · Two adjectives*
- `3*3` and `3.14*3.14` sit side by side with **one** `*` between them, drawn large: the **two-tone star** (a recurring element), its left half Int blue, its right half Float green. The star comes up under `duotone` (its only use): one glyph, two tones, two meanings.
- On "a different machine operation", each half drops a thread to a small instruction chip beneath it, *integer multiply* and *floating multiply* (tagged *illustration*). The two chips are different shapes.
- On "parametric", `length [1,2,3]` and `length [1.5,2.5]` appear on the right. One counter steps along both lists in lockstep, the same motion on each: one definition, one behaviour. Both read their computed lengths, 3 and 2.

**S0.2: One answered, one not**
- Parametric polymorphism had a widely accepted answer: the **Hindley/Milner** type system (Hindley 1969, Milner 1978, Damas and Milner 1982), used by Standard ML and Miranda. You write no types, and the compiler infers the most general one.
- Ad-hoc polymorphism had no accepted approach at all. Its name was doubly appropriate.
- Philip Wadler and Stephen Blott, at Glasgow, proposed **type classes** (published 1989). They extend Hindley/Milner to cover certain kinds of overloading, so the two kinds of polymorphism Strachey separated come back together. Every program using them can be translated into one that uses no overloading.
- The idea grew out of the committee designing Haskell, which wanted off-the-shelf solutions and was surprised that arithmetic and equality had none.

*Animation, slide S0-2 · One answered, one not*
- A two-row ledger: **parametric** and **ad hoc**. On "Hindley/Milner", the parametric row fills with the dates 1969, 1978 and 1982 and the inferred `length :: [a] -> Int`. The ad-hoc row keeps its question mark.
- On "no accepted approach", the ad-hoc row's question mark stays, and the two-tone star sits beside it, split along its seam into two separate halves.
- On "type classes", 1989 and *Wadler and Blott, Glasgow* are written into the ad-hoc row. On "come back together", the two halves of the star slide back into one glyph, the seam closing: a callback to S0-1.

## S1. What goes wrong without classes (~3.6 min) *[§2]*

**S1.1: Overload only the operators**
- The simplest approach: overload the basic operations, but not functions defined from them. `3*3` and `3.14*3.14` both work.
- But define `square x = x*x` and you cannot use it on both: `square 3` and `square 3.14` can't both be typed.
- This is Standard ML's approach. There `square` is fixed at `int`, and `square 3.14` is rejected.
*(On screen: `square x = x * x`, with `square 3` accepted and `square 3.14` rejected.)*

*Animation, slide S1-1 · Overload only the operators*
- `square x = x * x` is typed in. Inside the body, the `*` is the two-tone star. On "you cannot use it on both", the star's green Float half fades out, leaving only the blue Int half: once the definition is typed, its `*` has to be one of the two.
- `square 3` arrives and is accepted, with a blue check. On "rejected", `square 3.14` arrives: its green `3.14` meets the blue-only star, and a red underline runs under the call with *type error*.

**S1.2: Overload the functions too** — *pause beat 1*
- A more general approach: let the equation for `square` stand for two overloaded versions, `Int -> Int` and `Float -> Float`.
- Then take `squares (x, y, z) = (square x, square y, square z)`.
- **Pause:** how many versions does `squares` need?
- Eight. Each of `x`, `y` and `z` may independently be `Int` or `Float` (computed: the eight combinations, from `(Int,Int,Int)` to `(Float,Float,Float)`). In general the number of translations can grow exponentially, which is one reason such schemes were not widely used.
- Miranda sidesteps the problem by not overloading arithmetic at all. It has one number type, `num`, so there is no way to say in a type that an operation is restricted to integers.

*Animation, slide S1-2 · Overload the functions too*
- `squares (x, y, z) = (square x, square y, square z)` is shown with three empty type tags hanging under `x`, `y` and `z`.
- **During the countdown:** the question alone, with the ring. Nothing moves and no copies are drawn.
- After the ring, on "eight": the definition is stamped out into the **eight-copies grid** (a recurring element), a 2 × 4 grid of small copies, each with its three tags filled, from `(Int,Int,Int)` to `(Float,Float,Float)`. A counter reads 1 to 8 as the copies land; the combinations are computed.
- On "grow exponentially", a ghost fourth tag on each copy would double the grid to 16, drawn as a faint second grid behind (tagged *illustration*). On "Miranda", the whole grid collapses to a single copy tagged `num`.

**S1.3: Equality, take one: overloaded**
- Equality's history is chequered: it has been overloaded, fully polymorphic and partly polymorphic.
- **Overloaded**, like `*`, on every monotype that **admits equality**: one with no abstract type and no function type inside it. `3*4 == 12` works over integers, `'a' == 'b'` over characters.
- But again you can't define `member` once and use it at both types:
  - `member [] y = False`
  - `member (x:xs) y = (x == y) \/ member xs y`
  - `member [1,2,3] 2` and `member "Haskell" 'k'` (`"abc"` is short for the list `['a','b','c']`).
- This was the approach of the first version of Standard ML (1984).

*Animation, slide S1-3 · Equality, take one: overloaded*
- A column of type chips: `Int`, `Char`, `[Int]`, `(Int,Char)`, `Int -> Int`, `Set Int`. On "admits equality", each chip briefly **unfolds into its type tree** (list and pair nodes, arrow nodes, abstract-type nodes). Where a tree contains a `->` node or an abstract `Set` node, that node turns red and the chip is struck from the column. `Int`, `Char`, `[Int]` and `(Int,Char)` remain.
- On "can't define member once", the `member` definition appears twice, one copy beside `member [1,2,3] 2` and one beside `member "Haskell" 'k'`, each with its own type, because there is no single type to give it.

**S1.4: Equality, take two: fully polymorphic**
- Give `(==)` the type `a -> a -> Bool` for **every** type `a`. Then `member :: [a] -> a -> Bool`, and `member` works on any list.
- The price: equality on functions and on abstract types is no longer a type error. Miranda takes this approach:
  - on a function type, the result is a run-time error;
  - on an abstract type, it tests the **representation**, which can be considered a bug because it breaks the abstraction.

*Animation, slide S1-4 · Equality, take two: fully polymorphic*
- `(==) :: a -> a -> Bool` is written with the `a` covering the whole type column from S1-3, struck chips included, which come back un-struck.
- On "a run-time error", two function chips are compared, `(\x -> x+1) == (\x -> x+1)` (tagged *illustration*). It type-checks, and then a red *run-time error* banner appears only when it runs.
- On "tests the representation", an opaque tile labelled `Set` holds the set {1,2}, built two ways. Under the comparison, `liquidContours` (its only use) ripples across the tile's surface, and the representations seep through, `[1,2]` and `[2,1]`. They differ, so the answer is `False` for one set: the abstraction has leaked. Tagged *illustration*.

**S1.5: Equality, take three: partly polymorphic**
- Give `(==)` a type variable that ranges **only over types admitting equality**: `''a -> ''a -> bool`, where `''a` is an **eqtype variable**. Then `member : ''a list -> ''a -> bool`, and using `member` on functions or abstract types is a type error. This is Standard ML's current approach.
- The price falls on the run-time system: polymorphic equality has to work on any value. In Standard ML, for instance, references are compared differently from other values, so references must be distinguishable at run time.

*Animation, slide S1-5 · Equality, take three: partly polymorphic*
- `''a` is drawn as a bracket that reaches down the type column from S1-3 and spans **only** the four chips that admit equality. On "a type error", `member` applied to a list of functions falls outside the bracket and is rejected at compile time.
- On "the run-time system", the view drops to a strip of memory cells (tagged *illustration*). On "references", a tiny tag bit sprouts on every cell, `ref` or `val`, so that equality can tell them apart: the cost, paid by every value.

**S1.6: Objects carry dictionaries**
- Object-oriented programming does it differently. Each object carries a pointer to a **dictionary of methods**, including, say, its own equality test. A user-defined type could then have its own equality.
- For equality, though, **both** arguments carry a pointer to the **same** dictionary, since they have the same type. So pass the dictionary **separately from the objects**: polymorphic equality is given one dictionary and two objects without dictionaries.
- That is the intuition behind type classes and their translation.

*Animation, slide S1-6 · Objects carry dictionaries*
- Two objects, `x` and `y`, each a small box with a pointer arrow to a **dictionary card** (a recurring element: a record of named slots, here one slot labelled `==`).
- On "the same dictionary", the two pointer arrows bend until both point at **one** card.
- On "separately from the objects", the arrows detach. The card slides out in front of the objects into a dashed **extra-argument slot** before them: `eq  [card]  x  y`. The objects travel on without pointers. The slot and the card stay on screen for the line "That is the intuition".

## S2. A class of types (~2.6 min) *[§3, Fig. 1]*

**S2.1: Class and instance**
- To overload `(+)`, `(*)` and `negate` on `Int` and `Float`, declare a **type class**, `Num`:
  - `class Num a where`
  - `  (+), (*) :: a -> a -> a`
  - `  negate   :: a -> a`
- It reads: *a type a belongs to class Num if there are functions named (+), (*) and negate, of these types, defined on it.*
- Then **instance** declarations:
  - `instance Num Int where (+) = addInt; (*) = mulInt; negate = negInt`, and the same for `Float` with `addFloat`, `mulFloat` and `negFloat`.
- `Num Int` reads *there are functions named (+), (*) and negate, of the right types, on Int*. The instance justifies the claim with bindings, and the type checker verifies them: `addInt` must have type `Int -> Int -> Int` (computed: the class's method types at `Int` and `Float`).
- Naming: classes and type constructors start with a capital (`Num`, `Int`, `Float`), type variables with a small letter (`a`).

*Animation, slide S2-1 · Class and instance*
- The class declaration is written as three lines of method types in `a`. On "instance", `instance Num Int` appears beneath it with its three bindings.
- On "the type checker verifies them", the class's method types and the instance's binding types line up token for token in two rows. A thin connector runs from each `a` to the `Int` beneath it; tokens that already agree (`->`) merge with a soft pulse. `addInt :: Int -> Int -> Int` gets a check, and so do the other two. Then the same alignment repeats for `Float`.
- On "Naming", `Num`, `Int` and `Float` are underlined at their capitals, and `a` at its small letter.

**S2.2: One type for square**
- Now define `square x = x * x`. The compiler infers **`square :: Num a => a -> a`** (computed).
- It reads: *square has type a to a, for every a in class Num*, that is, every `a` on which `(+)`, `(*)` and `negate` are defined.
- `square 3` gets type `Int` and `square 3.14` type `Float` (computed). `square 'x'` is a type error **at compile time**, because no instance says `Char` is numeric (computed).

*Animation, slide S2-2 · One type for square*
- `square :: Num a => a -> a` is printed, with its reading below in italic serif.
- On "square 3", `a` takes `Int`, and `hue` (its only use) rotates the whole `a -> a` line to Int blue. On "square 3.14", the hue swings on to Float green. One line, one shape, re-tinted for each instance.
- On "square 'x'", the `Num a =>` context reads down a short list of declared instances, `Num Int` and `Num Float`. A highlight runs past both rows and finds no `Num Char`. The line stays grey, and a red *no instance Num Char — compile time* appears before any run indicator could start.

**S2.3: One type, not eight**
- `squares` gets **`squares :: Num a, Num b, Num c => (a,b,c) -> (a,b,c)`** (computed): *for every a, b and c in class Num*.
- So `squares` has **one** type, not eight. `squares (1, 2, 3.14)` is legal, with type `(Int, Int, Float)` (computed).

*Animation, slide S2-3 · One type, not eight*
- Callback to the eight-copies grid (S1-2): it returns, small, on the left.
- On "one type", the eight copies slide together and fold into **one** line, `squares :: Num a, Num b, Num c => (a,b,c) -> (a,b,c)`, with the three predicates lighting left to right on "a, b and c".
- On "is legal", `squares (1, 2, 3.14)` appears. One copy from the folded grid, `(Int,Int,Float)`, briefly lifts out as the instance used, and the computed type is written beneath.

## S3. Translation: pass the dictionary (~3.0 min) *[§4, Fig. 2]*

**S3.1: A class becomes a dictionary**
- Any program with class and instance declarations can be translated, at compile time, into an equivalent one without them, and the result has an ordinary Hindley/Milner type.
- **Each class becomes a dictionary type**, with a constructor and one selector per method:
  - `data NumD a = NumDict (a -> a -> a) (a -> a -> a) (a -> a)`
  - `add (NumDict a m n) = a`, `mul (NumDict a m n) = m`, `neg (NumDict a m n) = n`
- **Each instance becomes a dictionary value**:
  - `numDInt :: NumD Int`, `numDInt = NumDict addInt mulInt negInt`
  - `numDFloat :: NumD Float`, `numDFloat = NumDict addFloat mulFloat negFloat`

*Animation, slide S3-1 · A class becomes a dictionary*
- A fixed window holds the class declaration. On "translated, at compile time", the program text slides sideways under the window, `uvTranslate` (its only use), and the same window now shows the translation: `data NumD a = NumDict …` and the three selectors. The program moves; the window does not.
- On "each instance becomes a dictionary value", the `instance Num Int` bindings fly into a **dictionary card** with three slots labelled `add`, `mul` and `neg`, edged Int blue: `numDInt`. A second card, `numDFloat`, edged green, fills the same way.

**S3.2: Operators become look-ups**
- Every `x+y` becomes `add numD x y`, every `x*y` becomes `mul numD x y`, and every `negate x` becomes `neg numD x`, where `numD` is the right dictionary.
- The right dictionary is chosen **by type** (computed):
  - `3 * 3  -->  mul numDInt 3 3`, which is 9;
  - `3.14 * 3.14  -->  mul numDFloat 3.14 3.14`, which is 9.8596.
- As an optimisation, the compiler can beta-reduce these to `mulInt 3 3` and `mulFloat 3.14 3.14`.

*Animation, slide S3-2 · Operators become look-ups*
- `3 * 3` with the two-tone star between the 3s (callback). On "add numD x y", the star turns into a pointer labelled `mul`.
- On "chosen by type", the blue Int tags of the two 3s pick the blue card: the pointer reaches into `numDInt`'s `mul` slot. The result counts up to 9. Then `3.14 * 3.14` does the same with the green card, giving 9.8596.
- On "beta-reduce", the pointer and the card collapse into the slot's contents: `mul numDInt 3 3` becomes `mulInt 3 3`.

**S3.3: A class in a type becomes a parameter** — *pause beat 2*
- If a function's type contains a class, the dictionary is passed **at run time**:
  - `square' :: NumD a -> a -> a`
  - `square' numD x = mul numD x x`
- Each use of `square` passes the right dictionary (computed): `square 3 --> square' numDInt 3`, and `square 3.14 --> square' numDFloat 3.14`.
- `squares` takes one dictionary per class in its type:
  - `squares' :: (NumD a, NumD b, NumD c) -> (a,b,c) -> (a,b,c)`
  - `squares' (numDa, numDb, numDc) (x, y, z) = (square' numDa x, square' numDb y, square' numDc z)`
- **Pause:** what does `squares (1, 2, 3.14)` become, and what is its value?
- `squares' (numDInt, numDInt, numDFloat) (1, 2, 3.14)`, which is `(1, 4, 9.8596)` (computed: the type gives the dictionaries, and running the translation gives the value). One type, so one translation; the exponential growth is avoided.

*Animation, slide S3-3 · A class in a type becomes a parameter*
- `square' numD x = mul numD x x` is shown with the dashed extra-argument slot before `x`. On "square 3", the blue card docks in the slot. On "square 3.14", the green card replaces it.
- `squares'` is written with **three** dashed slots, one per predicate.
- **During the countdown:** only `squares (1, 2, 3.14)` and the question, with the ring. The slots are empty and no card is in view.
- After the ring: each component's type tag rises, `Int`, `Int` and `Float`, and the matching card drops into its slot in turn: blue, blue, green. The translation is written beneath, and the value is computed component by component, `(1, 4, 9.8596)`.

## S4. Equality, defined once (~4.2 min) *[§5, Figs. 3–4, §5.1]*

**S4.1: Class Eq and member**
- `class Eq a where (==) :: a -> a -> Bool`, with `instance Eq Int where (==) = eqInt` and `instance Eq Char where (==) = eqChar`.
- `member` is defined as before, with no type written. The compiler infers **`member :: Eq a => [a] -> a -> Bool`** (computed): *for every a on which equality is defined*. That is exactly Standard ML's `''a list -> ''a -> bool`: classes generalise eqtype variables.
- `member [1,2,3] 2` and `member "Haskell" 'k'` are both `True` (computed).

*Animation, slide S4-1 · Class Eq and member*
- The new class is introduced with a one-slot card, `==`, edged amber for `Char` and blue for `Int`.
- On "the compiler infers", `member :: Eq a => [a] -> a -> Bool` is printed. Standard ML's `''a list -> ''a -> bool` is set beneath it.
- On "classes generalise eqtype variables", the two prime marks `''` lift off the ML `a`, travel up and unfold into the words `Eq a =>`: the ML convention becomes a named predicate.
- The two computed `True`s appear beside the two calls.

**S4.2: Instances that need instances**
- Equality on pairs, defined from equality on the components:
  - `instance Eq a, Eq b => Eq (a,b) where (u,v) == (x,y) = (u == x) & (v == y)`
  - *if equality is defined on a and on b, then it is defined on (a,b).*
- Equality on lists:
  - `instance Eq a => Eq [a] where`
  - `  [] == [] = True; [] == y:ys = False; x:xs == [] = False; x:xs == y:ys = (x == y) & (xs == ys)`
  - *if equality is defined on a, it is defined on lists of a.*
- `"hello" == "goodbye"`, `[[1,2,3],[4,5,6]] == []` and `member ["Haskell", "Alonzo"] "Moses"` all type-check and are all `False` (computed).

*Animation, slide S4-2 · Instances that need instances*
- The two instance declarations are shown, each with its context underlined.
- On "hello == goodbye", the type `[Char]` is drawn with its brackets. A request, *Eq [Char]?*, descends through the outer bracket, matches the list instance and asks *Eq Char?*, which the `Char` instance answers. The answer rises back out through the bracket.
- On the nested list, the same request descends two bracket layers for `[[Int]]`. For a pair type it splits in two, one request per component. All three expressions then show their computed `False`.

**S4.3: Equality on an abstract type** — *pause beat 3*
- `data Set a = MkSet [a]` defines a new type constructor `Set` and a value constructor `MkSet`. If a module exports `Set` but hides `MkSet`, nobody outside can see the representation. This is how Haskell defines abstract data types.
- `instance Eq a => Eq (Set a) where MkSet xs == MkSet ys = and (map (member xs) ys) & and (map (member ys) xs)`. Two sets are equal if every member of each is a member of the other (`map` applies a function to every element; `and` is the conjunction of a list of booleans).
- **Pause:** as lists, is `[1,2] == [2,1,1]`? As sets, is `MkSet [1,2] == MkSet [2,1,1]`?
- Lists: `False`. Sets: `True` (computed). The set's owner, not the representation, decides what equal means.
- Because set equality uses `member`, which uses overloaded equality, it works on sets of integers, sets of lists of integers and even sets of sets of integers (computed). Neither Standard ML nor Miranda can do this.

*Animation, slide S4-3 · Equality on an abstract type*
- `data Set a = MkSet [a]` is shown, and `MkSet` greys out behind a module border, exported `Set` only.
- **During the countdown:** only the two questions, `[1,2] == [2,1,1]` and `MkSet [1,2] == MkSet [2,1,1]`, with the ring. Nothing moves.
- After the ring, for lists: elements pair off position by position, and the first pair, 1 against 2, turns red: `False`. For sets: an arrow runs from every element of each set to an equal element in the other, all five finding a match, and `True` is printed. Both results are computed.
- On "sets of sets", one nested example is printed with its computed result.

**S4.4: Translating equality**
- The translation introduces nothing new: a dictionary type with one entry, `data EqD a = EqDict (a -> a -> Bool)`, a selector `eq (EqDict e) = e`, and dictionaries `eqDInt :: EqD Int`, `eqDChar :: EqD Char`. `member` becomes:
  - `member' :: EqD a -> [a] -> a -> Bool`
  - `member' eqDa [] y = False`
  - `member' eqDa (x:xs) y = eq eqDa x y \/ member' eqDa xs y`
- Computed translations:
  - `3*4 == 12  -->  eq eqDInt (mul numDInt 3 4) 12`, with two dictionaries from two classes;
  - `member [1,2,3] 2  -->  member' eqDInt [1,2,3] 2`;
  - `member "Haskell" 'k'  -->  member' eqDChar "Haskell" 'k'`.
- An instance **with a context** becomes a **function from dictionaries to a dictionary**:
  - `eqDList :: EqD a -> EqD [a]`, `eqDList eqDa = EqDict (eqList eqDa)`;
  - `eqList eqDa (x:xs) (y:ys) = eq eqDa x y & eq (eqDList eqDa) xs ys` (and the three other equations);
  - `eqDPair :: (EqD a, EqD b) -> EqD (a,b)`, `eqDPair (eqDa, eqDb) = EqDict (eqPair (eqDa, eqDb))`.
- Dictionaries are built as the types require (computed):
  - `"hello" == "goodbye"  -->  eq (eqDList eqDChar) "hello" "goodbye"`;
  - `[[1,2,3],[4,5,6]] == []  -->  eq (eqDList (eqDList eqDInt)) [[1,2,3],[4,5,6]] []`;
  - `member ["Haskell","Alonzo"] "Moses"  -->  member' (eqDList eqDChar) ["Haskell","Alonzo"] "Moses"`.
- The compiler can beta-reduce `eq (eqDList eqD)` to `eqList eqD`.

*Animation, slide S4-4 · Translating equality*
- The one-slot `EqD` card and `member'` with its extra-argument slot. On "member [1,2,3] 2", the `eqDInt` card docks.
- On "two dictionaries from two classes", `3*4 == 12` shows the `numDInt` and `eqDInt` cards docking in turn, at the `*` and at the `==`.
- On "a function from dictionaries to a dictionary", the type `[[Int]]` is written in large brackets. Each bracket pair turns, from the outside in, into an `eqDList ( … )` wrapper, and the innermost `Int` becomes `eqDInt`, giving `eqDList (eqDList eqDInt)`, one wrapper per layer. The two other computed translations follow as text.

**S4.5: What it costs**
- Everything happens at compile time, so there are no special demands on the run-time system.
- Compared with built-in polymorphic equality, single operations like `eqInt` are slightly faster, because the type is known in advance. But `member` and `eqList` must pass a dictionary around, an overhead that built-in polymorphic equality avoids. Which wins needed more experience to tell.

*Animation, slide S4-5 · What it costs*
- A seesaw (tagged *illustration*). The left seat is *type known in advance: `eqInt` is direct*; the right seat is *dictionary passed on every call of `member'`*.
- On "slightly faster", the seesaw dips left; on "an overhead", it dips right. On "needed more experience to tell", it rocks once more and settles level, and stops.

## S5. Subclasses (~1.6 min) *[§6]*

**S5.1: Num a subclass of Eq**
- Use both kinds of operation and both classes appear: `memsq xs x = member xs (square x)` has type **`Eq a, Num a => [a] -> a -> Bool`** (computed).
- That seems odd: every type with `(+)`, `(*)` and `negate` should have `(==)` too, though not the converse. So make `Num` a **subclass** of `Eq`:
  - `class Eq a => Num a where (+), (*) :: a -> a -> a; negate :: a -> a`
- A type may belong to `Num` only if it belongs to `Eq`. The instances stay the same, but `Num Int` is valid only if `Eq Int` is declared in the same scope. Since `Num a` now implies `Eq a`, the type can omit it: **`memsq :: Num a => [a] -> a -> Bool`** (computed).

*Animation, slide S5-1 · Num a subclass of Eq*
- `memsq`'s computed type `Eq a, Num a => [a] -> a -> Bool` is printed.
- On "every type with (+), (*) and negate should have (==)", the class line becomes `class Eq a => Num a`, with `Eq a =>` drawn as a short arrow up from `Num` to `Eq`.
- On "can omit it", the predicate `Eq a,` slides under `Num a` and is absorbed, and the type shortens to the computed `Num a => [a] -> a -> Bool`.

**S5.2: Many superclasses**
- A class may have any number of subclasses and superclasses. A contrived example: `Top`, with `Left` and `Right` both below it and `Bottom` below both, a diamond:
  - `class Top a where fun1 :: a -> a`
  - `class Top a => Left a where fun2 :: a -> a`
  - `class Top a => Right a where fun3 :: a -> a`
  - `class Left a, Right a => Bottom a where fun4 :: a -> a`
- Multiple superclasses complicate the usual implementations of object-oriented languages. They cost the translation nothing: the right dictionaries are simply passed at run time, with no special hashing schemes.

*Animation, slide S5-2 · Many superclasses*
- The four class declarations build the diamond one edge at a time, `Top` at the apex and `Bottom` at the foot.
- On "complicate the usual implementations", two paths from `Bottom` up to `Top`, via `Left` and via `Right`, light in amber at once and meet at `Top`: the clash an object layout must resolve.
- On "cost the translation nothing", the paths dim, and a function constrained by `Bottom` gets its dictionary card in the dashed extra-argument slot. Nothing else is needed.

## S6. Open ends (~2.0 min) *[§7]*

**S6.1: Laws as comments**
- A class could also state properties every instance must satisfy:
  - `class Eq a where (==) :: a -> a -> Bool`, with the comment `% (==) is an equivalence relation`;
  - `class Num a where zero, one :: a; (+), (*) :: a -> a -> a; negate :: a -> a`, with `% (zero, one, (+), (*), negate) form a ring`.
- Any proof may rely on these laws, provided each instance is proved to satisfy them. Here they are only comments; a more sophisticated system could check or use them, which makes classes resemble object declarations in OBJ.

*Animation, slide S6-1 · Laws as comments*
- The two class declarations are shown with their `%` comment lines in comment grey.
- On "provided each instance is proved", three ghost tick boxes appear under the `Eq` comment, *reflexive*, *symmetric* and *transitive*, empty and dashed (tagged *illustration*). On "only comments", they fade, unticked. On "OBJ", the name is written in the margin.

**S6.2: Constants, coercions, abstract types**
- **Overloaded constants** such as `zero` and `one` are possible, but unrestricted, they can leave the overloading unresolvable: `one * one` means nothing until the context says `Int` or `Float` (computed: the checker reports the dictionary as ambiguous). So constants here are not overloaded: `3` is an `Int` and `3.14` a `Float`.
- A class may constrain more than one type variable: `class Coerce a b where coerce :: a -> b`, `instance Coerce Int Float where coerce = convertIntToFloat`. `Coerce a b` reads like *a is a subtype of b*.
- So classes look like **bounded quantification**, limiting the types a variable ranges over, but with **no implicit coercions**, from `Int` to `Float` or from a record with fields `x`, `y`, `z` to one with `x`, `y`.
- And a class looks like an **abstract data type**: it gives operations and their types, not their implementation, with many implementations, one per instance.

*Animation, slide S6-2 · Constants, coercions, abstract types*
- `one * one` is printed. On "unresolvable", the `numDInt` and `numDFloat` cards both rise and hover over the expression's dashed slot. Neither docks, and *ambiguous* is printed: the checker's computed verdict.
- On "3 is an Int", the slot fills at once for `3 * 3` with the blue card.
- On "Coerce", `class Coerce a b` is printed with an `Int` value and a `Float` slot. On "no implicit coercions", the `Int` value stops at the slot's edge and stays there. Only an explicit `coerce` carries it across.

**S6.3: Kaes, and the run-time cost**
- Stefan Kaes found a very similar type system independently (1988). Type classes improve on it in three ways: classes **group** related operators; the system is more general, since Kaes can't overload on more than one type variable, as in `Coerce`; and the translation is better, where Kaes's static version can greatly increase a program's size.
- The drawback: dictionaries are extra parameters at run time. Partial evaluation could generate versions of functions specialised to particular dictionaries, trading code size for speed. The trade-offs were left to experience with Haskell.

*Animation, slide S6-3 · Kaes, and the run-time cost*
- Three short lines, *groups related operators*, *more general* and *better translation*, are written under *Kaes, 1988*.
- On "partial evaluation", `square'` with the blue card in its slot is pressed into `squareInt x = mulInt x x`. The card is baked in and the dashed slot closes over. A second copy, `squareFloat`, stacks beside it, and a code-size bar beside the stack grows by one notch per copy. The generic version remains, dimmed. Tagged *illustration*.

## S7. Making it precise (~2.6 min) *[Appendix A, Figs. 5–12]*

**S7.1: A small language**
- To state the rules, use a small language: identifiers, application, `λx.e`, `let`, plus two constructs standing for class and instance declarations:
  - `over x :: σ in e` declares `x` overloaded;
  - `inst x :: σ' = e0 in e1` gives an instance, where `σ'` must be an instance of `σ`. Unlike λ and `let`, both need explicit types, and their names can't be redeclared in an inner scope.
- Types get a third layer, besides Hindley/Milner's types `τ` and type schemes `σ`: **predicated types** `ρ ::= (x :: τ).ρ | τ`. So `member :: Eq a => [a] -> a -> Bool` is written `member :: ∀α.(eq :: Eq α).[α] → α → Bool`, *eq must have an instance at type Eq α*, where `Eq τ` abbreviates `τ → τ → Bool`.
- Judgements carry the translation along with the type: **`A ⊢ e :: σ \ ē`**, *under assumptions A, e has type σ and translates to ē*. Delete the `\ ē` parts and you get a pure type system; the translation can't stand alone, because the typing controls it.
*(On screen: the grammar of expressions and types, and `eq`'s definition in the small language: `over eq :: ∀α. Eq α in inst eq :: Eq Int = eqInt in inst eq :: Eq Char = eqChar in inst eq :: ∀α.∀β.(eq :: Eq α).(eq :: Eq β).Eq (α,β) = λp.λq. eq (fst p) (fst q) ∧ eq (snd p) (snd q) in eq (1,'a') (2,'b')`.)*

*Animation, slide S7-1 · A small language*
- The grammar of expressions appears, with `over` and `inst` in a second colour. On "predicated types", the third line of the type grammar slides in beneath `τ` and `σ`.
- On "carry the translation", the judgement `A ⊢ e :: σ \ ē` is drawn as two tracks: the type above, the translation below the backslash. On "a pure type system", the lower track dims to an outline, leaving only types. On "the typing controls it", it relights.
- The `eq` program in the small language is shown as the on-screen panel.

**S7.2: The rules**
- Six rules are Damas and Milner's with translations added: TAUT (two forms, for ordinary bindings and for declared instances), SPEC, GEN, COMB, ABS, LET.
- Four are new:
  - **PRED** adds a predicate to a type, and its translation is a **λ over a dictionary**: the dictionary parameter appears;
  - **REL** removes a predicate, and its translation is an **application to a dictionary**: the dictionary is passed;
  - **OVER** and **INST** type `over` and `inst` expressions, and INST's translation is a `let` binding the instance's dictionary.
- The pairs PRED and REL mirror GEN and SPEC: as those introduce and eliminate bound type variables, these introduce and eliminate predicates.
- No translation contains `over` or `inst`, so translations contain no overloading, and they are well typed in plain Hindley/Milner.
- The pair example translates to: bind `eqInt`, bind `eqChar`, bind the pair equality as `λeq_a.λeq_b.λp.λq. eq_a (fst p) (fst q) ∧ eq_b (snd p) (snd q)`, and apply it to `eqInt` and `eqChar`, then to `(1,'a')` and `(2,'b')`. That is the same shape as the informal translation, and its value is `False` (computed).
- Assumption sets must be **valid**: no two instances of the same name may overlap. Adding a second pair instance at `(Char, γ)` beside the general `(α, β)` one would make the set invalid.

*Animation, slide S7-2 · The rules*
- The six Damas–Milner rules appear as a compact row and dim. The four new rules come up large, two at a time.
- On "mirror GEN and SPEC", the rules sort into two columns, *introduce* (GEN, PRED) and *eliminate* (SPEC, REL), with a bracket joining each pair. On PRED, a `λ` over a dictionary is drawn in its conclusion's translation; on REL, a dictionary card is applied.
- On "the pair example translates", the translation assembles term by term: the `eqInt` binding, the `eqChar` binding, the λ-defined pair equality, then its application, which evaluates to the computed `False`.
- On "valid", a second instance at `(Char, γ)` is drawn over the general `(α, β)`. The overlap is shaded red, and the set is marked *invalid*.

**S7.3: Principal types**
- In Hindley/Milner, every typable expression has a **principal type scheme**, one from which all its other types are instances. Wadler and Blott **conjecture** the same for expressions without `over` or `inst`: `eq` has principal type `∀α. Eq α`, and `Eq Int` and `Eq Char` are instances of it.
- With `over` and `inst` it can fail. The expression `inst eq :: Eq Int = eqInt in inst eq :: Eq Char = eqChar in eq` has type `Eq Int` and also `Eq Char`, and neither is more general (computed: `Int → Int → Bool` and `Char → Char → Bool` don't unify). It has **no principal type**.
- One fix is to require `over` and `inst` declarations to have global scope, which is what class and instance declarations are. Whether something less drastic would do was left open.

*Animation, slide S7-3 · Principal types*
- `eq :: ∀α. Eq α` is shown with `Eq Int` and `Eq Char` hanging beneath it as instances.
- On "no principal type", the two computed types `Int → Int → Bool` and `Char → Char → Bool` try to unify. They align, and the first positions, `Int` against `Char`, clash in red. Neither is above the other.
- On "global scope", the `over` and `inst` lines are wrapped by `sphere` (its only use): the scope bubble inflates into a sphere enclosing the whole program, so no declaration can sit in an inner scope. On "left open", it stops.

## S8. Close (~0.7 min) *[§1, §7; history]*

**S8.1: Less ad hoc**
- The solution was judged good enough to go into Haskell, whose first report came out in 1990, though nothing ties it to Haskell; it could just as well be added to Standard ML, by a preprocessor if need be.
- Today's Haskell has grown it: `Num` has more methods, numeric literals are overloaded (with defaulting to settle cases like `one * one`), and `Num` is no longer a subclass of `Eq`. Contexts with several classes are written in parentheses. Multi-parameter classes like `Coerce` are a language extension. The core is unchanged: a class in the type, a dictionary at run time.
- **One line:** put the operations in a dictionary, put the class in the type, and let the compiler pass the dictionary.
*(On screen: the footnote on today's Haskell as one line, and the one-line answer.)*

*Animation, slide S8-1 · Less ad hoc*
- A panel of the 1989 code, `class Num a`, `squares`'s type and `instance Eq a, Eq b => Eq (a,b)`, is re-graded by `lut` (its only use) as its syntax morphs to today's: contexts gain parentheses, `&` becomes `&&`, and `Num` gains its extra methods. The same program is shown in today's grade.
- On "the core is unchanged", the dictionary card docks once more in its extra-argument slot: the series' last motion.
- On "One line", the one-line answer is printed alone.

---

## Storyboard notes (2026-12-10)

The storyboard is `storyboard/index.html`.
- **Size.** 28 scenes in 9 chapters, with 167 stills (`storyboard/stills/`). The stills are frames of the video itself: one per narration cue, plus each scene's end state.
- **Thumbnail.** `storyboard/thumbnail.png`, rendered from `video/src/scenes/thumb.tsx`.
- **Project.** The Remotion project is `video/`, built from the *Logic Plus Control* kit: chrome, timeline, tools, and `kit.tsx` and `lib.tsx` unchanged. The video's own pieces are in `motifs.tsx` and `scenes/a.tsx` to `e.tsx`.
- **Length.** The storyboard header gives 20:25, the script-based estimate at 14.3 characters a second, which runs fast. At eleven_v4's real pace of about 12.3 characters a second, the 15,654 spoken characters come to about **21:56**: 21:13 of narration, plus the three 4 s countdowns, the 0.65 s scene gaps, the chapter bumpers and the end hold. The outline's target is about 21.5 min.

### Narration
- **Where it lives.** The narration is data, in `video/src/script/p1.mjs` (chapters 0–3) and `p2.mjs` (chapters 4–8).
- **Pause beats.** `<gap 4>` marks the three pause beats: S0102 (how many versions?), S0303 (translate `squares (1, 2, 3.14)`) and S0403 (lists or sets?).
- **Spoken forms.** They follow Appendix B and are listed at the top of `script.mjs`. Three in particular:
  - `Hindley/Milner` is read as "Hindley Milner";
  - `numDInt` as "num D Int";
  - `''a` as "tick tick a", once.
- **Wording.** No point in the outline was dropped. A few items are shown on screen rather than read out:
  - the six Damas–Milner rule names;
  - the method types at `Int` and `Float`;
  - the today's-Haskell list, abridged in the narration;
  - the two longer equality translations.
- **Added cue.** One cue was added to the outline's text: `{oi}` in S0702, so that OVER and INST can replace PRED and REL "two at a time".

### How values are computed
- **The export.** `check/export.py` runs every check in `check/check.py` (62/62 must pass). It then writes `video/src/data.json`, which holds every type, translation and value on screen. Scenes read it through `DATA` in `motifs.tsx`; no type or translation is typed into a scene.
  - **Types** come from `classes.define`: `square`, `squares`, `member`, `memsq` (with and without the superclass), set equality, and `length :: [a] -> Int`. The `length` type was added for S0002, defined with Int constants as in the 1988 design.
  - **Translations** come from `classes.top`. The checker's desugared notation is rewritten into the surface notation, and each rewrite is asserted: `triple a b c` becomes `(a, b, c)`, `head xs`/`tail xs` become the pattern `(x:xs)`, and `or a b` becomes `a \/ b`.
  - **Errors** are the checker's own messages, shown verbatim:
    - `no instance Num Char`;
    - `ambiguous: Num a unresolved`;
    - `cannot unify Int with Float`, for Standard ML's monomorphic `square`;
    - `cannot unify Int with Char`, for S0703.
  - **Instance resolution** trees (S0402) come from a function over `classes.INSTANCES`, asserted against `classes.resolve`.
  - **Values** come from running the translated programs on check.py's hand-written dictionaries. They include 9, 9.8596, (1, 4, 9.8596), the five equality results, lists `False` and sets `True`, the set-of-sets example and the formal pair `False`. The position-by-position list pairs and the five set-membership matches in S0403 are computed too.
  - **Also computed:** the eight versions with 2⁴ = 16 for the ghost grid, the "admits equality" test on the S1-3 type column, and `member`'s scheme instantiated at `Int` and at `Char` for S0103.
- **Rules (S0702)** are typeset from Figs. 9–10, which were read from the page images. The grammar (S0701) is typeset from Fig. 5.

### Changes from the per-slide animations
- **S0001.** `duotone` maps a greyscale star, with a dark left half and a light right half, to blue and green. The threshold sweeps from 0.98 to 0.5, so the glyph comes up in one tone and then splits into two.
- **S0002.** The inferred type shown is `length :: [a] -> Int`, computed.
- **S0101.** The rejection of `square 3.14` shows the checker's message, `cannot unify Int with Float`, with `square` fixed at `Int -> Int`.
- **S0102.** The three empty type tags hang under the `x`, `y` and `z` of the body `(square x, square y, square z)`; under the tuple pattern they overlap. The ghost 16-copy grid is drawn as two faint offset copies of the grid.
- **S0103.** Each chip's tree is a one-line unfolding beside the chip, showing the node and its children. The `->` and `Set` nodes turn red and their chips are struck. The two `member` cards are titled with the computed types `[Int] -> Int -> Bool` and `[Char] -> Char -> Bool`.
- **S0104.**
  - **The effect.** `liquidContours` generates its own pattern and replaces what it wraps. So it is drawn as the tile's rippling surface layer, at opacity 0.85, and the representations `[1,2]` and `[2,1]` then seep through on top.
  - **The tiles.** They are labelled "insert 1, then 2" and "insert 2, then 1", tagged *illustration*.
- **S0105.** The rejected call is `member [f, g] f` with `f, g : Int -> Int`, a made-up example. The memory strip has 8 cells (*illustration*).
- **S0106.** The cards are labelled `dict`, with one slot `== eqInt`. The expression row sits mid-screen.
- **S0201.** Each method gets a two-row token alignment, with connectors from each `a` down to `Int`, and `->` merging with a pulse. The `Float` pass crossfades over the `Int` pass.
- **S0202.** `hue` rotates a violet `a -> a` from violet to Int blue, then to Float green; the angles are computed from the palette colours. For `square 'x'` the line goes grey, the highlight scans the two declared `Num` instances, and the checker's error appears.
- **S0203.** The eight copies fold into a small deck. On "is legal", the `(Int,Int,Float)` copy lifts out of the deck as "the instance used". The copy is picked by matching the computed type.
- **S0301.** `uvTranslate` runs on a canvas twice the window's width (u from 0 to −0.5). The `data NumD …` line is set at 23 px so it fits the window on one line.
- **S0302.**
  - **The rewrite rules.** `x + y --> add numD x y` and its two companions are schematic, with `numD` standing for "the right dictionary".
  - **The star.** It fades into a gold `mul` pointer. The second row, `3.14 * 3.14`, has a plain `*`, because the star callback is for `3 * 3` only.
- **S0303.** The definition is shown as computed: `square' numDa x = mul numDa x x`. The outline's S3.3 writes `numD`, its running examples `numDa`.
- **S0401.**
  - **The cards.** The one-slot cards are titled by instance, `Eq Int` and `Eq Char`, because dictionary names arrive only in S0404.
  - **The context.** `member`'s `Eq a =>` is shown dim from the cue, and lights when the `''` marks arrive.
- **S0402.** The descent is drawn as nested boxes, one per layer of the type, built from the resolution trees. The request label reads `Eq [Char]?` and the answer label `✓ eqDList`. `[Char]`, `[[Int]]` and `(Int,Char)` are shown in turn.
- **S0403.** The set arrows are 5 computed matches: 2 from `[1,2]` and 3 from `[2,1,1]`. The nested example is `MkSet [MkSet [1,2]] == MkSet [MkSet [2,1], MkSet [1,2,2]]`, which gives `True`.
- **S0404.**
  - **The bracket morph.** It is four text stages, `[[Int]]` → `eqDList ([Int])` → `eqDList (eqDList (Int))` → the computed dictionary taken from the translation of `[[1,2,3],[4,5,6]] == []`.
  - **Added line.** `eqDPair :: (EqD a, EqD b) -> EqD (a,b)`.
  - **Docking order.** In `3*4 == 12`, `numDInt` docks before `eqDInt`.
- **S0405.** The seesaw rocks, decays and settles level.
- **S0501.** A small `Num → Eq` superclass diagram is drawn beside the class line. "Eq a," travels onto "Num a" and fades, and the computed short type replaces the long one.
- **S0502.** The function "constrained by Bottom" is a made-up `fun :: Bottom a => a -> a`, with `fun'` and a `bottomDa` card in the slot, tagged *for example*.
- **S0602.**
  - **Hovering cards.** The two cards bob over the `one * one` slot.
  - **`3 * 3`.** Its slot fills at once.
  - **Coerce.** An Int value (`3 :: Int`) stops at the edge of a green "Float expected" slot. On "no implicit coercions" a red note appears, and later `coerce 3` carries the value across.
  - **Closing lines.** The bounded-quantification and abstract-type comparisons appear as two dim lines.
- **S0603.** The code-size bar grows by one notch per specialised copy (*illustration*).
- **S0701.** The grammar writes `e0 e1` and `τ1 … τn` without subscripts.
- **S0702.**
  - **Damas–Milner row.** It shows seven chips, with TAUT twice for its two forms.
  - **Mirror.** It is shown as two columns: GEN over PRED (introduce) and SPEC over REL (eliminate), each pair joined by a bracket.
  - **Pair translation.** It uses `eq_{Int}`, `eq_{Char}`, `eq_{pair}`, `eq_{a}` and `eq_{b}` as subscripted names, standing for the source's type-indexed names `eq_(Eq Int)` and so on.
  - **Overlap.** It is two overlapping boxes, shaded red.
- **S0703.**
  - **The sphere.** `sphere` maps a texture of `over`/`inst` lines onto a sphere whose radius inflates from 110 to 400 px. It sits behind a panel holding the program, and turns until "left open".
  - **The clash.** It is shown token by token on the two computed types.
- **S0801.**
  - **The LUT.** `lut` takes a generated 9³ `.cube`, an aged-print grade blended with the identity. The `content` parameter is not keyframable, so the blend runs in 8 steps.
  - **The panel.** It crossfades line by line to today's code (Appendix A.7): Num's seven methods are split over three lines.
  - **Dock and close.** The final dock is `square 3 --> square' [numDInt] 3`. Then everything clears for the one-line answer.

### Source and outline issues found
- **`square'` dictionary name.** S3.3 writes `square' numD x = mul numD x x`, while the running examples and the checker use `numDa`. The video uses `numDa`.
- **Equality-on-functions error.** The checker prints `no instance Eq a -> a`, without parentheses around the function type. It is not shown on screen.
- **Fig. 12's `eqChar :: Eq Int`.** This typo is already listed in Appendix A.4 and is not shown.
- **Rule figures.** Figs. 9–10 were checked against the page images. The rule forms on screen match them.

### Pitfalls found
- **`HtmlInCanvas` failures.** It occasionally fails with "no cached paint record" on a still that renders fine on a rerun. The likely trigger is an `Fx` under a rounded `overflow: hidden` clip, now removed in S0104. `tools/stills.mjs` now retries a still up to 4 times. The final full run needed no retries.
- **`liquidContours`.** It replaces its content with a generated pattern; it does not distort the content.
- **`lut`.** Its `content` is not keyframable. To animate a grade, regenerate the cube in steps.
- **`uvTranslate`.** Negative `u` moves content left, and `u = 1` is one canvas width.
- **Line height in `Hs`.** The code card's lines are 1.3 × the font size apart, not the 1.42 its CSS suggests: the inner line sets the height. Overlays positioned by line must use 1.3.
- **Type-checking.** The project has no `tsconfig.json`, so `tsc` cannot run. Errors surface only at bundle or render time.

---

## Video notes (2026-12-10)

**The video.**
- `out/pass-the-dictionary.mp4`: 19:46 (1185.7 s), 1080p30.
- Voice: Clyde, on eleven_v4.
- In the same folder: `chapters.txt` and `pass-the-dictionary.srt`.
- The local player is `deck/`: index.html, chapters.js, video.json, captions.vtt, thumb.jpg, and `video.mp4` as a hard link.
- The storyboard was regenerated "as voiced" (19:46).

**Narration.**
- All 28 scenes have real timing: 1154.3 s, which includes the three 4 s countdowns (S0102, S0303, S0403).
- The script is 15,684 characters, so the real rate is about **13.7 characters a second**, faster than the 12.3 assumed. The video is therefore shorter than the storyboard's real-pace estimate of 21:56.

**Chapters.**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 1:33 | What goes wrong without classes |
| 5:17 | A class of types |
| 6:54 | Translation: pass the dictionary |
| 8:56 | Equality, defined once |
| 13:00 | Subclasses |
| 14:10 | Open ends |
| 16:10 | Making it precise |
| 19:01 | Close |

**STT check.**
- The check flagged 6 of 28 scenes: S0101, S0203, S0302, S0303, S0401 and S0404. The lowest similarity was 0.715, in S0302.
- One real fix:
  - In S0401, "Standard ML's eqtype type" came out as "EQ type type".
  - The line now reads "Standard ML's type for member, with its eqtype variable", and the scene was regenerated.
- The other flags are only the transcriber's spelling: digits for spelled-out numbers ("3.14", "9.8596"), and joined words ("mulNumDInt" for "mul num D Int").

**Fixes after voicing.**
- S0601: the OBJ label was moved.
- S0702: "overlap: invalid" wrapped onto two lines, and its second line ran into the progress bar.
  - It is now one line (`white-space: nowrap`), set left of the two overlapping instance boxes.
  - The scene was restilled and the MP4 re-rendered.

**MP4 check.**
- 37 frames were taken from the rendered file and reviewed in three montages:
  - the 3 countdowns, which show only the question, empty slots and the ring;
  - the 28 scene ends;
  - 6 mid-effect frames: duotone S0001, liquidContours S0104, hue S0202, uvTranslate S0301, sphere S0703 and lut S0801.
- Apart from S0702, all were correct.
- Small things left as they are:
  - S0102's three `type?` tags remain as empty pills at the end.
  - S0105's ghosted `''a` sits partly behind the memory row.
  Both are by design: they fade back, they don't vanish.

**Pitfalls.**
- Under heavy load (14 parallel renders), single-frame extraction with `npx remotion ffmpeg` took about 30 s a frame.
- The stills tool retries "no cached paint record" up to 4 times.

---

## Appendix A: Facts to confirm or decide before building

1. **`bool` for `Bool`** (Fig. 3). The class declaration reads `(==) :: a -> a -> bool`; everywhere else the type is `Bool`. The video writes `Bool`.
2. **`eqDChar :: EqD Int`** (Fig. 4). The dictionary for characters is declared with type `EqD Int`; it is `EqD Char`. The video writes `EqD Char`.
3. **`square 3.2 --> square' numDFloat 3`** (§4). The translation drops `.2`; it is `square' numDFloat 3.2`. The video uses `3.14` throughout, like the rest of the source, so it shows `square 3.14 --> square' numDFloat 3.14`.
4. **`(eqChar :: Eq Int \ eqChar)`** (Fig. 12). The assumption for `eqChar` says `Eq Int`; it is `Eq Char`. The video doesn't show Fig. 12's assumption list. S7.3 states the problematic expression with its two typings, which the source has right.
5. **Small typesetting slips.** `eq_(Eq alpha)` written with the word "alpha" (§A.7); "dicitionary", "preceeding", "asses" (assess); "¿From" (a TeX ligature slip, §6). Fig. 7 uses `fst`, `snd` and `thd` on a triple, which are generic projections, not Haskell's pair functions. None of these reach the screen.
6. **Standard ML's arithmetic overloading** (§2). The source notes that the 1988 Definition was deliberately ambiguous about how overloading is resolved, so implementations differed. The 1997 Definition settled it by defaulting to `int`. S1.1 says only that `square` is fixed at `int` and `square 3.14` is rejected, which is true of both.
7. **Today's Haskell**, for the one line in S8.1:
   - `Num` has `(+)`, `(-)`, `(*)`, `negate`, `abs`, `signum` and `fromInteger`;
   - literals are overloaded through `fromInteger` and `fromRational`, with defaulting rules;
   - Haskell 98 made `Eq` and `Show` superclasses of `Num`, and GHC dropped both in 2012 (GHC 7.4);
   - contexts are parenthesised: `(Num a, Num b, Num c) =>`, `instance (Eq a, Eq b) => Eq (a,b)`;
   - "and" and "or" are `&&` and `||`, not `&` and `\/`;
   - multi-parameter classes need the `MultiParamTypeClasses` extension.

   **Decision:** keep the source's syntax and design throughout, and use one line in the close (recommended). Or footnote each difference where it first appears.
8. **Dates and attributions** taken from the source, consistent with the standard histories:
   - Strachey's lecture notes, Copenhagen, 1967;
   - Hindley 1969, Milner 1978, Damas and Milner 1982;
   - first Standard ML proposal, 1984;
   - Kaes, ESOP, 1988;
   - the work itself: POPL, January 1989, written at Glasgow;
   - the Haskell report (version 1.0) followed in 1990, from outside the source.

   Joe Fasel is credited in the source with first suggesting that overloading be reflected in a function's type. The video leaves the acknowledgement out (Appendix D).
9. **Checked by script** (`check/check.py`, on `check/classes.py`): **62 checks, all passing.**
   - **Inferred types:**
     - `square :: Num a => a -> a`;
     - `squares :: Num a, Num b, Num c => (a,b,c) -> (a,b,c)`;
     - `member :: Eq a => [a] -> a -> Bool`;
     - `memsq`, both with and without the superclass;
     - set equality `Eq a => Set a -> Set a -> Bool`;
     - the types of `3*3`, `square 3`, `square 3.14` and `squares (1, 2, 3.14)`;
     - the class's method types at `Int`, `Float` and `Char`.
   - **Translations**, generated by the inferencer and compared character for character:
     - `3*3`, `3.14*3.14`, `x+y`, `negate x`;
     - `square 3`, `square 3.14`, `squares (1, 2, 3.14)`, and `square'` and `squares'` themselves;
     - `member'` with its recursive call passing the same dictionary;
     - `3*4 == 12`, `member [1,2,3] 2`, `member "Haskell" 'k'`, `"hello" == "goodbye"`, `[[1,2,3],[4,5,6]] == []`, `member ["Haskell","Alonzo"] "Moses"`;
     - the pair example;
     - the dictionary for sets of sets of `Int`.
   - **Errors:**
     - `square 'x'` (no `Num Char`);
     - equality on functions (no `Eq` instance);
     - `one * one` (ambiguous dictionary);
     - `Eq Int` vs `Eq Char` with no common instance, and `∀α. Eq α` covering `Eq Int`.
   - **Values**, from running the translated programs on hand-written dictionaries that assert their argument types:
     - 9, 9.8596 and `(1, 4, 9.8596)` with result types `(int, int, float)`;
     - a wrong dictionary failing;
     - all five equality terms, and the pair example both `False` and `True`;
     - the beta reduction `eq (eqDList d) = eqList d`;
     - lists `[1,2] == [2,1,1]` is `False`, sets `True`, with sets of lists and sets of sets;
     - `memsq [1,4,9]` on 3, 2 and 5;
     - the formal `square 3` with a dictionary triple.
   - **The count of eight versions**, enumerated.

   Member and set equality are checked in desugared form: `if null xs then … else …` and `map` and `and` over lists. This has the same types and translation shape as the pattern-matching equations on screen.
10. **Section plan and references** ("Section 2 motivates…", "see the appendix", the reference list) are dropped.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Wadler | WAHD-ler | "Wadler" |
| Blott | BLOT | "Blott" |
| Strachey | STRAY-chee | "Strachey" |
| Hindley / Milner | HIND-lee, MIL-ner | "Hindley Milner" (never read the slash) |
| Damas | DAH-mas | "Damas"; test |
| Kaes | KAYSS | "Kaes"; test, fall back to "Kayss" |
| Miranda | mi-RAN-da | "Miranda" |
| Haskell | HAS-kell | "Haskell" |
| ad hoc | ad HOCK | "ad hoc" |
| `::` | has type | "has type" |
| `Num a =>` | for any a in Num | "for any type a in class Num" (never "num a arrow") |
| `a -> a` | a to a | "a to a" |
| `[a]` | list of a | "list of a" |
| `==` | equals | "equals", "the equality test" |
| `''a` | eqtype variable | "an eqtype variable", "tick tick a" once |
| `\/`, `&` | or, and | "or", "and" |
| `numDInt` | num-D-Int | "num D Int", "the Int dictionary" |
| `eqDList` | eq-D-list | "eq D list" |
| `square'` | square prime | "square prime" |
| `MkSet` | make set | "make set" |
| σ, ρ, τ | sigma, rho, tau | "sigma", "rho", "tau" |
| `A ⊢ e :: σ \ ē` | A proves e has type sigma, translating to e bar | "under A, e has type sigma and translates to e bar" |
| PRED, REL | pred, rel | "PRED", "REL" (say "predicate" and "release" once) |
| OBJ | O-B-J | "O B J" |

## Appendix C: Build plan

The same Remotion pipeline as *Logic Plus Control*:
- a project in `products/pass-the-dictionary/video/`, copied from that video's kit;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, storyboard stills, narration (v2 experiments, v4 final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry, and a `VIDEO_INDEX.md` row.

New pieces:
- a **code panel with translations**, `source --> target`, the target in a second colour;
- a **dictionary record** drawer: a constructor with labelled slots (`add`, `mul`, `neg`; `eq`), nestable for `eqDList (eqDList eqDInt)`;
- a **type with context** typesetter that keeps `Num a =>` visually separate from the type;
- an **inference-rule** typesetter for S7, with premises over a bar;
- `classes.py` ported to TypeScript (or its outputs exported as JSON), so every type, translation and value on screen is computed.

## Appendix D: Decisions

- **Title.** *Pass the Dictionary* is a working title. Alternatives: *Less Ad Hoc*, *One Type, Not Eight*, *A Class in the Type*.
- **One video or two.** It fits one video of about 21.5 minutes. If two were wanted, the split is after S3:
  1. the problem, classes and their translation, about 11 min;
  2. equality, subclasses, open ends and the rules, about 11 min, with a one-minute refresher.
- **The formal section (S7).** It is kept, shortened to the grammar, the shape of the rules and the principal-type problem; no rule is derived step by step. **Alternative:** cut S7 to one beat (S7.2's "PRED adds a dictionary parameter, REL passes one") and save about 1.8 min.
- **Today's Haskell** (Appendix A.7): one line in the close (recommended), or footnotes as each point arises.
- **Corrections** (Appendix A.1–A.4): silent (recommended), or pointed out.
- **Acknowledgements** (Joe Fasel's suggestion, the Haskell committee's names, IFIP 2.8): left out. One possible line in S0.2: "the idea that overloading belongs in a function's type was first suggested by Joe Fasel".
- **Pause beats.** Other candidates:
  - what is `memsq`'s type with and without the subclass? (`Eq a, Num a => …`, then `Num a => …`);
  - translate `[[1,2,3],[4,5,6]] == []` (`eq (eqDList (eqDList eqDInt)) …`);
  - is `square 'x'` accepted? (no: no `Num Char`);
  - which typing of the problematic expression is principal? (neither).
- **Length.** If time is short, cut in this order:
  1. S7 down to one beat (see above);
  2. S6.1's laws;
  3. S5.2's diamond, keeping one sentence;
  4. S1.5's run-time demands of eqtypes.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Abstract | S0.2 (summary), S6.2 (object-oriented, bounded quantification, abstract types) |
| §1 Strachey's two adjectives; ad-hoc vs parametric | S0.1 |
| §1 Hindley/Milner; no accepted ad-hoc approach; type classes extend it; translation | S0.2 |
| §1 the Haskell committee; independence from Haskell | S0.2, S8.1 |
| §1 relation to object-oriented programming, bounded quantification, abstract types | S6.2 |
| §1 Kaes | S6.3 |
| §1 plan of the paper | dropped (A.10) |
| §2 Arithmetic: overloaded operators only; Standard ML | S1.1 |
| §2 Arithmetic: overloaded `square`, eight versions of `squares`; Miranda's `num` | S1.2 |
| §2 Equality: overloaded on monotypes; first Standard ML | S1.3 |
| §2 Equality: fully polymorphic; Miranda's behaviour | S1.4 |
| §2 Equality: eqtype variables; run-time demands | S1.5 |
| §2 Object-oriented programming; dictionaries passed separately | S1.6 |
| §3 Fig. 1, `class Num`, instances, notation conventions | S2.1 |
| §3 `square :: Num a => a -> a`, `square 'x'` | S2.2 |
| §3 `squares`, one type | S2.3 |
| §4 translation, `NumD`, selectors, dictionaries (Fig. 2) | S3.1 |
| §4 `x+y --> add numD x y`, `3*3`, `3.14*3.14`, beta reduction | S3.2 |
| §4 `square'`, `squares'`, exponential growth avoided | S3.3 |
| §5 Fig. 3, `Eq`, `member`, eqtype equivalence | S4.1 |
| §5 pairs and lists instances; three `False` terms | S4.2 |
| §5 `Set`, `MkSet`, abstract types, set equality | S4.3 |
| §5.1 Fig. 4, `EqD`, `member'`, `eqDList`, `eqDPair`, translations, beta reduction | S4.4 |
| §5.1 efficiency comparison | S4.5 |
| §6 `memsq`, `Num` a subclass of `Eq` | S5.1 |
| §6 `Top`/`Left`/`Right`/`Bottom`; no hashing schemes | S5.2 |
| §7 assertions in class declarations, OBJ | S6.1 |
| §7 overloaded constants, `Coerce`, bounded quantification, abstract data types | S6.2 |
| §7 Kaes; run-time cost; partial evaluation | S6.3 |
| Acknowledgements | dropped (Appendix D) |
| A.1 language, `over` and `inst`, Figs. 5–7 | S7.1 |
| A.2 types, predicated types, typings with translations | S7.1 |
| A.3 assumptions, Fig. 8 | S7.2 (in brief) |
| A.4 instance relation `≥_A`; eliminating predicates | S7.2 (in brief), S7.3 |
| A.5 valid assumptions, overlap | S7.2 |
| A.6 inference rules, Figs. 9–10; Fig. 11 translation | S7.2 |
| A.7 principal typings, conjecture, Fig. 12 | S7.3 |
| References | dropped |
