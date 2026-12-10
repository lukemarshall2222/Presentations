# The Receiver Decides · Everything Is an Object
### Object-oriented programming in two videos: messages, inheritance and virtual functions; then subtypes, information hiding and Smalltalk
*An explainer for Chapter 7, "Object-Oriented Programming", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 253–299 (PDF pp. 273–319). The source is a scan in `material/PL-con-con.pdf`. Code and figures were read from the page images, because the scan's text layer garbles them.*

Two rendered videos with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **Two videos, each standalone.**
  - **Video 1, *The Receiver Decides*** (~14.5 min): objects and messages, classes and hierarchies, inheritance, and C++ derived classes, virtual functions and constructors. Its S0–S9.
  - **Video 2, *Everything Is an Object*** (~11 min): the prime sieve, derived classes and information hiding, Smalltalk, and `self` and `super`. Its S0–S5. It opens with a one-minute refresher (S0.1), so it assumes neither Video 1 nor any other video.
  - Classes, members, constructors, `public`/`private`/`protected`, pointers and `new` are re-introduced in a line where each video first needs them (Video 1's S6.1; Video 2's S0.1 and S1.3). Neither video mentions the other.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "Section 7.4", "Figure 7.10" or "Example 7.5". Section tags like *[§7.4]* are production notes only.
- **Forward and backward references are dropped.** The source points back to user-defined types ("Section 6.5"), to information hiding ("Section 6.2") and to its own earlier pages ("page 260"). It says that PostScript "was used to print this book". The video says none of it.
- **It is honest about dates.** The C++ is the C++ of the early 1990s, and the Smalltalk is Smalltalk-80 as Goldberg and Robson describe it. Where today's language differs in a way that would trip a viewer, the video uses the form that still compiles and says nothing about it (Appendix A.3–A.4). Claims about particular Smalltalk implementations are kept general.
- **Corrections are made silently on screen and listed in Appendix A.** A few places in the source are wrong, misleading or no longer valid C++. The main ones: `cell` for `Cell`, `item` for `Item`, an access declaration that C++ has since removed, implicit-`int` `main`, a loose sentence about private members of a public base, and a "0 0 0 0 ···" that hides a loop which never ends.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause-and-try beats** with the 4-second countdown ring: Video 1 at S4.3, S7.1 and S8.1; Video 2 at S1.5, S2.4 and S4.3.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: who receives a message, which class's method runs, what a derived object carries. None is decoration.
  - Every value on screen is from the source or from the checks (Appendix A.11). Values made up for a demonstration are labelled *for example* on screen. These are the *has a font* parent, the PostScript-style command stream, and w = 3, h = 4.
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. During each countdown only the question shows. Nothing that gives the answer away is drawn before the ring ends, and nothing moves.
  - **Recurring elements, shared by both videos** as one visual language:
    - the **message envelope** (a message, with its name and arguments on the front);
    - the **class box** (name, methods, variables, as the source draws classes);
    - the **shape diagram** (source–compiler–target).
    These are the only exceptions to "no device twice", along with callbacks named as such: Video 1's S9.1 returns to its S1.2; Video 2's S1.3 to its S1.1, S1.4 to S1.2, and S5.2 to S0.1.
  - **Not repeated from earlier videos.** Each video uses two heavier effects, once each, each tied to a meaning. Checked against every earlier outline on 2026-12-09:
    - Video 1: `brightness`, active and passive figures evened out (S0.1), never used before; `wave`, a forwarded message rippling into a nested diagram (S5.1), planned once before, in an unrendered storyboard.
    - Video 2: `levels`, every printed number flattened to the placeholder (S1.5); `barrelDistortion`, a classification lens that bends the view but not the object (S4.1). Both were planned once before, in unrendered storyboards.
  - Earlier signature devices are not reused, including those of the earlier explainers on this source. From the video on modules and classes: module boxes with shaded halves, spindles, a pop-up book, droplets, the buffer strip, the list ring, badges and doors, keys and locks, and code folding. From the video on procedures: the staircase, shelf, claim tickets, plate dispenser, switchboard, floor plan, tethers, the chalk and eraser, and the clock-hand sweep. Also left out are other videos' split-flap boards, nesting dolls, cranes, compass roses, dimension lines, printers, card files, bricks, odometers, turntables, weather vanes, plotters, solder and wax seals.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | Video 1 ~14.5 min (10 sections, 23 beats); Video 2 ~11 min (6 sections, 20 beats). |
| **Assumed audience** | Someone who has written procedures and records (structs) in some language and used a pointer, and has met a class: a type with data, functions and a constructor. No C++ or Smalltalk background is needed. Inheritance and virtual functions are not assumed. |
| **Thesis** | An object-oriented program is a simulation built from objects that send each other **messages**. The **receiver decides** what a message means: each kind of shape draws itself, so a diagram can say "draw" to every shape on its list without knowing what they are. **Classes** describe objects, and **subclasses** extend them: they **inherit** methods and variables, add their own, and **override** some. Because a subclass object can stand wherever a superclass object is expected, a program grows by adding subclasses rather than editing old code. C++ gets this from **public base classes** and **virtual functions**, checked at compile time. Its **private base classes** share code without the is-a relation, and its privacy rule keeps a base class's private members from its own subclasses. Smalltalk takes the idea all the way: everything is an object, even classes, numbers and blocks of code; all data is private to its object; and **self** and **super** decide which method runs. |
| **One-line answer** | Send a message, and let the object that receives it decide what to do. Then a new kind of object fits into an old program without changing it. |

**Terminology (say each once, when it first appears):**
- **Object:** a collection of data and operations. **Class:** a description of a set of objects. **Subclass:** a subset of a class, with additional properties. **Instance:** a technical term for an object of a class.
- **Message:** a procedure call; a request to execute a method. **Method:** a procedure body implementing an operation.
- **Superclass / subclass** (Simula and Smalltalk terms); **base class / derived class** (C++ terms).
- **Inherit:** take on the methods and variables of the ancestors in the hierarchy. **Override:** a method of the same name in a subclass replaces the inherited one.
- **Single / multiple inheritance:** one superclass / more than one.
- **Overloading:** one name with several versions, told apart by their parameters.
- **Public base class:** members keep their access, and a derived object can appear wherever a base object is expected. **Private base class:** inherited members become private; the derived class shares the code (**implementation inheritance**) without the is-a relation.
- **Virtual function:** a member function whose body a derived class can supply; the call uses the body of the object's own class.
- **Subtype / supertype:** a derived class / its public base class, seen as types.
- **Is-a relation:** a derived object is a base object (every box is a shape).
- **Privacy principle:** the private members of a class are accessible only to member functions of that class.
- **Class method / instance method; class variable / instance variable** (Smalltalk).
- **Unary, binary and keyword messages; block; `self`; `super`** (Smalltalk).

### Notation on screen
- **Pseudocode** for the language-independent parts (S3–S5), in a plain serif style, as the source writes it.
- **C++** in mono, as given, with the fixes in Appendix A.
- **Smalltalk** in mono. `^` is the return operator; `:=` is assignment. The class definitions are shown as the source shows them: a header line, then "instance variables", "class methods" and "instance methods". On screen they're labelled as one way of collecting what the Smalltalk browser shows a method at a time.
- **Class boxes** for hierarchies: name, then methods, then variables. A subclass box lists only what it adds or redefines, as the source draws them.
- **Never more than ~4 lines of text** on screen besides a code panel or a diagram. Lists build one item at a time.

### Running examples (all from the source)
- **The airport.** Passengers queue to check in; ticket agents check tickets. The questions: how does the queue build up before a flight, how long does a passenger wait, and how much does it shrink with one more agent? This was a key early Simula example. The 1963 Simula had active and passive components (agents serving passengers, or passengers grabbing service), and objects replaced both.
- **The shape diagram.** Ellipse "source", line, box "compiler", line, ellipse "target". The same three shapes appear left to right, up–down, and at an angle. A diagram holds a list of shapes, and each new shape aligns itself at an angle to the previous one: 0° right, 90° above, 180° left, 270° below.
  - Class `Diagram` has methods `initialize`, `add`, `setangle` and `draw`, and variables `shapelist` and `angle`.
  - Class `Shape` has methods `initialize`, `draw`, `offset`, `setwidth`, `setheight` and `setalign`, and variables `width`, `height` and `align`.
  - The subclasses are `Box`, `Ellipse` (with subclass `Circle`), `Line` and `Text` (with variable `string`). Later comes `Brace`, with variable `adiagram`.
- **Offset.** An ellipse aligning itself at 15° to a shaded box sends `offset(align)` to the box. The box returns the point P where line BE leaves its border, and the ellipse computes its centre E from P. The same code works when the shaded shape is a circle.
- **The treelike diagram.** "source" → "compiler" → "target", with "messages" hanging below "compiler". It is built from a list in which one shape is a `Brace` holding an up–down diagram (line, ellipse, "messages").
- **Virtual or not.** `class B { public: virtual char f() { return 'B'; } char g() { return 'B'; } char testF() { return f(); } char testG() { return g(); } };` and `class D : public B { public: char f() { return 'D'; } char g() { return 'D'; } };`. For `D d`, `d.testF()` is `'D'` and `d.testG()` is `'B'` (*checked by compiling*).
- **Shapes in C++.** `Shape` has protected `width` and `height`, public `align`, two constructors, `virtual Point * offset(float)` and `virtual Shape * draw(Shape *) { return this; }`. `Ellipse : public Shape`, `Text : public Shape` (with `char * str`), and `Circle : public Ellipse`, whose constructors are `Circle() { width = height; }` and `Circle(float rad) : Ellipse(rad, rad) {}`.
  - The program drew "C++ program" → "Pic source" → "translator" → "PostScript target", each shape at −4° to the one before.
  - Its `main` begins `Diagram * d = new Diagram; d->angle(-4); d->add(new Box(1.00, 0.25)); d->add(new Text("C++ program"));` and later calls `d->draw();`.
- **Constructor order.** `new Circle` runs `Shape()`, `Ellipse()`, `Circle()`. `new Circle(0.5)` runs `Shape(0.5,0.5)`, `Ellipse(0.5,0.5)`, `Circle(0.5)`. Destructors run in reverse (*checked*).
- **The prime sieve** (after McIlroy, 1968). Base class `Item` has `Item *source` and `virtual int out() { return 0; }`. The derived classes:
  - `Counter` emits `value++` from 2;
  - `Filter(src, f)` passes on only numbers not divisible by `f`;
  - `Sieve::out` takes `n` from its source, puts a new `Filter(source, n)` in front, and returns `n`.
  `main` declares `Counter c(2); Sieve s(&c);` and loops `do { next = s.out(); printf("%d ", next); } while (next < 61);`. It prints `2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61` (*checked*). Without `virtual` it prints `0` again and again and never stops (*checked*; Appendix A.6).
- **List, Queue, Stack.** `class List { Cell * rear; public: List(); int empty(); protected: void add(int); void push(int); int get(); };`.
  - `class Queue : public List` declares `Queue() {}`, `int get() { return List::get(); }` and `void put(int x) { add(x); }`.
  - `class Stack : private List` declares `Stack() {}`, `int pop() { return get(); }`, `void push(int x) { List::push(x); }`, and makes `empty` public again.
  - Checked by compiling, with simple bodies for `List`: a queue gives back `1 2 3` in order and a stack `3 2 1`. Outside code calling `s.add(4)` on a stack, or converting a `Stack*` to a `List*`, is rejected by the compiler.
- **Smalltalk `Stack`.** It has instance variable `contents`; class method `new` is `^ super new initialize`; and instance methods `push: anElement` (`contents addLast: anElement`), `pop` (`^ contents removeLast`) and `initialize` (`contents := OrderedCollection new`). Later come `isEmpty` (`^ contents size = 0`) and a `pop` that sends `self error: 'stack empty'`.
- **Smalltalk `A` and `B`.** `A` has `show` (`^ '1A'`) and `meShow` (`^ self show`). `B` is a subclass of `A` with `show` (`^ '2B'`) and `bypass` (`^ super show`). So `a meShow` gives `'1A'`, `b meShow` gives `'2B'` and `b bypass` gives `'1A'`.

### Pause beats (4 s countdown ring each)
**Video 1**
1. **S4.3, Adding arcs.** The procedural program has a `draw` and an `offset` procedure, each a case on the kind of shape. To add arcs, what has to change, there and in the object-oriented version? *(Procedural: an `ARC` case in every procedure. Object-oriented: one new class, `Arc`; nothing else.)*
2. **S7.1, Virtual or not?** With classes `B` and `D` as above, what are `d.testF()` and `d.testG()`? *(`'D'` and `'B'`. `f` is virtual, so `testF` calls `D::f`. `g` is not, so `testG`, written in `B`, calls `B::g`.)*
3. **S8.1, Which constructors, in what order?** `new Circle(0.5);` *(`Shape(0.5,0.5)`, then `Ellipse(0.5,0.5)`, then `Circle(0.5)`: the base first.)*

**Video 2**
1. **S1.5, Without `virtual`.** Remove `virtual` from `out` in `Item`. What does the sieve print? *(0, again and again, and it never stops. `source` is a pointer to `Item`, so `source->out()` calls `Item::out`, and 0 is less than 61.)*
2. **S2.4, What can a Stack do?** With `class Stack : private List`, which of these does the compiler accept from outside code: `s.empty()`, `s.add(4)`, passing `&s` where a `List*` is expected? *(Only `s.empty()`, made public again in `Stack`. `add` became private, and a private base class gives no is-a relation.)*
3. **S4.3, Self and super.** With classes `A` and `B` above, what do `a meShow`, `b meShow` and `b bypass` return? *(`'1A'`, `'2B'`, `'1A'`. `self` is the receiver even inside an inherited method; `super` starts the search in the superclass.)*

---

# Video 1: The Receiver Decides (~14.5 min)

## S0. Cold open (~1.0 min) *[Ch. 7 epigraph (Nygaard and Dahl 1981); §7.1 opening, Example 7.1, "External and Internal Views"]*

**S0.1: An airport, simulated**
- Nygaard and Dahl, 1981: they needed concepts for describing complex systems, and their reference frame was systems in the world around them: "job shops, airports, epidemics, harbors". *(On screen: the quote, with names and year.)*
- An object-oriented program is a description, or simulation, of an application. In an airport, passengers wait in line to check in and ticket agents check them. How does the queue build up? How long does a passenger wait? How much does it shrink with one more agent? Passengers, agents and the queue all become objects.
- The 1963 Simula had active and passive components: agents serving passengers, or passengers grabbing service. That distinction was dropped, and objects were introduced.

*Animation, video 1, slide S0-1 · An airport, simulated*
- An overhead airport sign, yellow on black, slides down with the three questions on three panels: *queue build-up?*, *time in line?*, *one more agent?*. Below it, passenger dots trickle into a line in front of two ticket desks.
- On "1963", one side lights: the agents glow as *active* and the passengers sit dim as *passive*. Then the roles swap, passengers bright and agents dim.
- On "objects were introduced", `brightness` (its only use) evens every figure out to the same level. Each becomes the same rounded object, with a small slot for messages.

**S0.2: Two views of an object**
- **Outside:** an object is any entity in the problem, and objects interact by sending messages. A computation is described by the messages sent and received: by behaviour, not implementation.
- **Inside:** each object is like a separate computer, with its own code and private memory. A message is like a procedure call. The receiver runs some code, and may change its own memory, send other messages and return a value.

*Animation, video 1, slide S0-2 · Two views of an object*
- **Outside:** three sealed objects pass **message envelopes** between them; the envelope recurs through both videos. A strip along the bottom logs each envelope as it lands, and that log is the computation.
- **Inside:** one object's front half slides away, a cutaway, to show a tiny computer: a few lines of code and three memory cells. An envelope arrives, a line of code lights, a cell changes value, and one envelope goes out onward while a reply goes back.

## S1. Shapes and diagrams (~1.4 min) *[§7.1 "Properties of Shapes", Fig. 7.1, "Each Shape Draws Itself"]*

**S1.1: A diagram built out of shapes**
- A small diagram: an ellipse with the text "source", a line, a box with "compiler", a line, and an ellipse with "target". Each piece is a shape: a box, an ellipse, a line or a text string.
- Some properties belong to one kind of shape: all ellipses have the same geometry, whatever their width and height. Some belong to all shapes: every shape has a width and a height.

*Animation, video 1, slide S1-1 · A diagram built out of shapes*
- The source–compiler–target diagram assembles, then explodes into its parts, like a parts list. Each piece floats apart under its kind: *ellipse*, *text "source"*, *line*, *box*, *text "compiler"*, *line*, *ellipse*, *text "target"*.
- Three ellipses of different sizes are drawn; each is scaled to one unit outline, and the outlines coincide: *same geometry*. Then a drawing app's selection box snaps around every shape at once, with its width and height written on two edges: *every shape has these*.

**S1.2: Each shape draws itself**
- The shapes on a list align themselves one after another: left to right, up–down, or in general at some angle to the previous shape.
- A diagram draws itself by sending a `draw` message to each shape on its list. The code for drawing a box is known only to boxes, and the code for ellipses only to ellipses.

*Animation, video 1, slide S1-2 · Each shape draws itself*
- A cockpit heading indicator sits in the corner. As its card turns, the same three shapes re-lay themselves along the heading: left to right, then up–down, then at a slant.
- The diagram sends `draw` to each shape in turn, and each draws itself in its own hand. The box is ruled with a straight-edge, the ellipse swept with a compass, the text typed letter by letter, the line pulled taut. A small label on each pen reads *known only to boxes*, *only to ellipses*.

## S2. Objects, classes, messages (~1.6 min) *[§7.2 vocabulary, Figs. 7.2–7.3, "Objects Respond to Messages"]*

**S2.1: Six words**
- **Object**, **class**, **subclass**, **instance**, **method**, **message** (definitions as in the Terminology list).
- Object, class, subclass and instance come from Simula. Message and method were introduced with Smalltalk, to set object-oriented programming apart from procedural programming.

*Animation, video 1, slide S2-1 · Six words*
- A book's fore-edge, seen side on, has six thumb-index tabs. As each word is said its tab pulls out, and the definition slides into view.
- Each tab is tinted by where the word came from: four in Simula blue (*object*, *class*, *subclass*, *instance*), two in Smalltalk gold (*message*, *method*), with a small key.

**S2.2: Classes and subclasses**
- Similar objects are grouped into a class: `Box`, `Ellipse`, `Line`, `Text`. A class can be thought of as the type of its objects.
- Nested as sets, every box is a shape, but not every shape is a box. So `Box` is a **subclass** of `Shape`, and `Shape` a **superclass** of `Box`. In the hierarchy, `Shape` has four subclasses, and `Ellipse` has one, `Circle`.
- Single inheritance gives each class one superclass. With multiple inheritance a class can have more. For example, a text string has a position like other shapes and a font that it might share with another class of objects.

*Animation, video 1, slide S2-2 · Classes and subclasses*
- Shapes scatter, then are sorted into nested sets: a large *Shape* region holding *Box*, *Ellipse* (with *Circle* inside it), *Line* and *Text*.
- On "hierarchy", the sets turn into a tree. Each region's outline shrinks to a node and its contents pull out below it on edges. The Venn picture becomes the class tree, with *subclass* and *superclass* labelled on one edge.
- For multiple inheritance, a second dashed parent, *has a font* (*for example*), reaches down to *Text*, and a small *multiple* tag appears.

**S2.3: Messages and state**
- A message can carry parameters. The receiver runs a method and may return a result, which is itself an object.
- A class definition holds the methods its objects run and the variables they keep. Allocating storage for those variables creates an **instance**.

*Animation, video 1, slide S2-3 · Messages and state*
- An envelope reading `draw(prev)` arrives at an ellipse. Behind the object stands its class, drawn as a jukebox of methods. The message's name selects the `draw` record, which plays, and the reply goes out as a small object token, not a bare value.
- On "instance", two empty slots under the class fill with fresh cells, and a new object is outlined around them.

## S3. A diagram object (~1.4 min) *[§7.2 Fig. 7.4, Example 7.2, Fig. 7.5]*

**S3.1: Class Diagram**
- Class `Diagram` has methods `initialize`, `add`, `setangle` and `draw`, and variables `shapelist` and `angle`. Each diagram binds them to its own locations, so each holds its own list.
- `setangle(a)` is one assignment: `angle := a`. `initialize` sets `shapelist` to a new empty list and `angle` to 0. At 0° a new shape appears to the right of the previous one; at 90° above, 180° to the left, 270° below.

*Animation, video 1, slide S3-1 · Class Diagram*
- The **class box** for `Diagram` builds: name, then methods `initialize add setangle draw`, then variables `shapelist angle`. The class box recurs through both videos.
- Two diagram objects stand below it, each holding its own clipboard of shapes, one short and one long: *each diagram holds its own list*.
- For the angles, an ellipse orbits the shaded box and stops at each mark as the value ticks: 0° right, 90° above, 180° left, 270° below.

**S3.2: Add and draw**
- `add(s)` does two things: it sends `setalign(angle)` to `s`, then adds `s` to the end of `shapelist`.
- `draw` sets `previous` to a new dummy shape, then, for each shape `s` on the list, sets `previous` to the result of sending `draw(previous)` to `s`. How each shape draws itself is up to the shape.

*Animation, video 1, slide S3-2 · Add and draw*
- `add(s)`: an envelope `setalign(angle)` flies to the new shape. The shape then hooks onto the end of `shapelist`, drawn as a chain.
- `draw`: a small tag reading *previous* rides along the chain. Each shape lays itself out against whatever the tag points at, then the tag moves onto the result it returns.

## S4. Inheritance (~2.4 min) *[§7.3 opening, Fig. 7.6, "The Receiver Determines the Meaning of a Message", Examples 7.3–7.4, "Information Hiding for Extensibility", Fig. 7.7]*

**S4.1: Inherit, add, override**
- Children in a class hierarchy inherit the methods and variables of their ancestors. Fresh methods and variables are added, and a method redefined in the child **overrides** the inherited one.
- `Shape` has methods `initialize`, `draw`, `offset`, `setwidth`, `setheight` and `setalign`, and variables `width`, `height` and `align`. `Text` redefines `initialize` and `draw` and adds `string`. So a text object has all six methods and four variables: `width`, `height`, `align` and `string`.
- Subclass and superclass are the Simula and Smalltalk words, natural when classifying. **Derived class** and **base class** are the C++ words, natural when thinking of properties: the derived class extends the base.

*Animation, video 1, slide S4-1 · Inherit, add, override*
- `Shape`'s rows slide down into an empty `Text` box as faint copies, then firm up: *inherited*. A `string` row is added at the bottom. Then `Text`'s own `initialize` and `draw` slide in and push the inherited ones sideways out of the box, where they stay, greyed: *overridden*.
- A count settles under `Text`: *6 methods · 4 variables*. Two word pairs hang on the edge between the classes: *subclass / superclass* (Simula, Smalltalk) and *derived / base* (C++).

**S4.2: The receiver decides**
- Every class in the hierarchy has its own `draw`. A text object centres its string on the previous shape and returns the previous shape. An ellipse computes its centre relative to the previous shape, lays itself out, and returns itself, so it becomes the next shape's "previous".
- Design decisions are localized, and some changes become easy. A new subclass, `Arc`, can be added without touching any other shape's code, and the old diagram code draws arcs too, because it just asks each shape to draw itself.

*Animation, video 1, slide S4-2 · The receiver decides*
- The same envelope, `draw(prev)`, reaches a text and an ellipse. The text centres its string on `prev` and replies with `prev` itself; the ellipse lays itself out and replies with itself.
- Then a new class box, `Arc`, joins the hierarchy, marked *modified: just now*. Every other class box keeps its old *last modified* stamp, and the old diagram code draws an arc on the first try.

**S4.3: The procedural alternative** *(pause beat 1)*
- The alternative is to structure the program around operations: one `draw` procedure with a case for each kind of shape, `BOX:`, `ELLIPSE:` and so on.
- Then the code for each shape is spread across procedures, and each procedure must be studied before it can change.
- Pause: there is a `draw` procedure and an `offset` procedure. To add arcs, what has to change, here and in the object-oriented version? *(An `ARC:` case in every procedure; versus one new class.)*

*Animation, video 1, slide S4-3 · The procedural alternative*
- The procedural program is drawn as a quilt. Each procedure, `draw` and `offset`, is one strip of patches, with one patch per kind of shape: `BOX`, `ELLIPSE`, `LINE`, `TEXT`.
- During the countdown, only the question and the bare quilt show.
- The answer: a new `ARC` patch is stitched into every strip, one stitch at a time. Beside it, the object-oriented version gains a single new `Arc` class box and nothing else moves.

**S4.4: Hiding makes room for growth**
- Information hiding allows two kinds of change. **Implementation changes:** what is behind an interface can change. **Inheritance changes:** if all interactions go through a superclass's interface, the program can grow by adding subclasses.
- An ellipse aligning itself at 15° to a shaded box doesn't look inside the box. It sends `offset(align)` and gets back the point P where line BE leaves the box's border, then computes its own centre E from P.
- So the ellipse needn't even know it is talking to a box. When the shaded shape is a circle, the same ellipse code works.

*Animation, video 1, slide S4-4 · Hiding makes room for growth*
- The two kinds of change appear as two short captions with small icons: a box whose insides are swapped (*implementation*) and a hierarchy that gains a leaf (*inheritance*).
- Offset: the ellipse sends an envelope `offset(15°)` to the shaded box. The box draws its part of the line BE in its own colour, clipped to its own border, and returns the point P. The ellipse draws the rest in its colour, clipped to its border, and sets its centre E.
- The shaded box dissolves into a shaded circle, and the same envelope and the same two-colour line are drawn again.

## S5. Adding a subclass (~1.3 min) *[§7.3 "Adding a Subclass", Example 7.5, Figs. 7.8–7.9, "Objects and Classes"]*

**S5.1: A shape that holds a diagram**
- A treelike diagram, with "messages" hanging below "compiler", can't be drawn as one straight list of shapes.
- The fix is a new subclass, `Brace`, with methods `initialize` and `draw` and a variable `adiagram` that holds a whole diagram: here, an up–down line, ellipse and "messages". A brace sits in the main list like any other shape.
- A brace draws itself by forwarding: it sends `draw(previous)` to `adiagram`, then returns `previous`. Object-oriented code often looks like this, small methods that "pass the buck".

*Animation, video 1, slide S5-1 · A shape that holds a diagram*
- The treelike diagram tries to lay out as one straight list. "messages" has no place in the line and overlaps "compiler" in red.
- A `Brace` is a small tab in the list that opens like a picture-in-picture window, holding a whole up–down diagram (line, ellipse, "messages").
- `draw(previous)` is handed to the tab and passed straight into the window. A soft `wave` ripple (its only use) runs from the brace into the inner diagram as it draws: *pass the buck*.

**S5.2: One more change**
- `Diagram`'s `draw` gets a version with a parameter, `draw(init)`, which starts `previous` at `init`. The old parameterless `draw` now just sends `draw(a new shape)` to itself.
- `draw` is now **overloaded**: two versions, told apart by their parameters. With that and one new subclass, the treelike diagram works.
- To sum up the ideas so far: an object responds to a message by running a method, and keeps its own state. A class specifies its objects' methods and variables. A subclass extends a class, and its own method is used where it has one.

*Animation, video 1, slide S5-2 · One more change*
- Two signatures, `draw()` and `draw(init)`, sit one above the other. `draw()`'s body shrinks to one line, `send draw(a new shape) to self`, with a curved arrow to `draw(init)`. An *overloaded* tag joins them.
- The five key ideas file into a small index card, one line at a time: *message → method*, *own state*, *class*, *subclass extends*, *subclass's own method first*.

## S6. Derived classes in C++ (~1.8 min) *[§7.4 opening, "Review of C++", "Base and Derived Classes", "Public Base Classes"]*

**S6.1: Classes, briefly**
- C++ gave C programmers a path to object-oriented programming. It supports several styles, from plain C to objects. It checks types strictly at compile time, while Smalltalk checks at run time whether a receiver has a method.
- `class Cell` has members: variables `info` and `next`, a constructor `Cell(int)` that runs when an object's lifetime begins, a destructor `~Cell()` that runs just before it ends, and member functions `step()` (body inside the class) and `add` (body given separately).
- `public` members are visible to outside code, `private` ones are not, and `protected` ones are visible through inheritance only.

*Animation, video 1, slide S6-1 · Classes, briefly*
- `class Cell` is in a code panel. A cursor hovers over members, and IDE-style tooltips pop up: *constructor: runs when the lifetime begins*, *destructor: just before it ends*, *body inside the class*, *body given separately*.
- The three access words colour three bands in the panel: `public` teal, `private` slate, `protected` violet.
- A thin timeline, *compile time | run time*, takes a check mark at compile time for C++ and at run time for Smalltalk.

**S6.2: Base and derived**
- `class Box : public Shape { … }`: `Box` inherits all members of `Shape` and adds its own.
- `class D : public B` with `B` having `x` and `f()`, and `D` adding `x` and `g()`: a `D` object has four members. If a name appears in both, `B::x` and `D::x` are the full names.

*Animation, video 1, slide S6-2 · Base and derived*
- `class Box : public Shape { … }`, then `B` and `D`. A `D` object is drawn as a two-layer cake: the bottom layer is the `B` part (`x`, `f`) and the top layer the `D` part (`x`, `g`).
- The two `x`s pick up their full names on their layers, `B::x` and `D::x`, and a count reads *4 members*.

**S6.3: Public base classes**
- In any object-oriented language, a derived object can appear where a base object is expected. In C++ behaviour is members, so a derived object must have every member a base object has.
- `class (derived) : public (base)` keeps each inherited member's access as it was. The rule C++ relies on: **an object of a derived class can appear wherever an object of a public base class is expected.**

*Animation, video 1, slide S6-3 · Public base classes*
- `Shape`'s member list is printed on a transparent sheet. It slides over a `Box` object's longer member list, and each line finds its match with a tick. The extra `Box` members sit below, unmatched and unneeded.
- The rule types out under it: *an object of a derived class can appear wherever an object of a public base class is expected.*

## S7. Virtual functions (~2.0 min) *[§7.4 "Virtual Functions", Fig. 7.10, "Details of the Shape Example in C++"]*

**S7.1: Virtual or not** *(pause beat 2)*
- A **virtual** function lets a derived class supply the body. In `B`, `f` and `g` differ only in the keyword `virtual`. Both return `'B'`, and `testF` and `testG` call them. `D` redefines both to return `'D'`.
- Pause: for `D d`, what are `d.testF()` and `d.testG()`? *(`'D'` and `'B'`.)*

*Animation, video 1, slide S7-1 · Virtual or not*
- `B` and `D` in code panels. At compile time, the call to `g` inside `testG` freezes into a block of ice reading `B::g`. The call to `f` stays liquid, to be poured at run time into the shape of whichever class the object really is.
- During the countdown, only the code and the question show.
- The answer: for `d`, the liquid call pours into `D::f` and returns `'D'`; the frozen `B::g` can't change, and returns `'B'`.

**S7.2: Shapes in C++**
- In the C++ shape classes, `draw` is virtual in `Shape`, `Ellipse`, `Text` and `Circle`. `Shape`'s own `draw` just returns `this`.
- `Shape * s = new Ellipse;` then `s->draw(p)` calls `Ellipse::draw`, although `s` is declared as a pointer to `Shape`. After `s = new Circle;`, the same call runs `Circle::draw`. Had `Circle` no `draw`, the closest one up the hierarchy, `Ellipse::draw`, would run.

*Animation, video 1, slide S7-2 · Shapes in C++*
- The C++ class boxes stack vertically: `Shape`, `Ellipse`, `Circle`. A pointer labelled `Shape *` aims at an object that is really an `Ellipse`.
- On `s->draw(p)`, a scanning bar starts at the object's own class and moves up until it reaches a `draw`. It stops at once at `Ellipse::draw`. After `s = new Circle`, it stops at `Circle::draw`. Then `Circle`'s `draw` is struck out, and the bar climbs one more level to `Ellipse::draw`.

**S7.3: The program that drew a diagram**
- These classes come from a real program that drew "C++ program" → "Pic source" → "translator" → "PostScript target", each shape at −4° to the one before.
- `main` builds the list: `Diagram * d = new Diagram; d->angle(-4); d->add(new Box(1.00, 0.25)); d->add(new Text("C++ program"));` and so on, then calls `d->draw();`.
- `Diagram::draw` starts with `Shape * prev = new Shape;` and, for each shape `s` on the list, sets `prev = s->draw(prev);`. A text object draws itself at the centre of `prev` and returns `prev`; the others return `this`.

*Animation, video 1, slide S7-3 · The program that drew a diagram*
- The `main` code runs line by line. Each `d->add(…)` drops its shape onto a rail tilted at −4°: "C++ program", "Pic source", "translator", "PostScript target".
- `d->draw()`: a short stream of PostScript-style commands (`moveto`, `lineto`, `stroke`; *for example*) scrolls beside a blank page, and each shape is stroked onto the page as its commands pass. A text shape is marked *returns prev* and the others *returns this*.

## S8. Constructors along the hierarchy (~1.1 min) *[§7.4 "Initialization and Inheritance"]*

**S8.1: Base first, then derived** *(pause beat 3)*
- A base class's constructor runs before the derived class's. `new Circle;` runs `Shape()`, then `Ellipse()`, then `Circle()`.
- `Circle(float rad) : Ellipse(rad, rad) {}` has an empty body: the work is done by passing `rad, rad` up to `Ellipse`, which passes them up to `Shape(w, h)`.
- Pause: `new Circle(0.5);` — which constructors run, in what order? *(`Shape(0.5,0.5)`, `Ellipse(0.5,0.5)`, `Circle(0.5)`.)*
- Destructors run the other way: the derived class's first, then the base's.

*Animation, video 1, slide S8-1 · Base first, then derived*
- During the countdown, only `new Circle(0.5);` and the question show.
- The answer is a child's ring-stacking toy. The `Shape(0.5, 0.5)` ring drops onto the post first, then `Ellipse(0.5, 0.5)`, then `Circle(0.5)`. The 0.5 is passed up from `Circle`'s initializer to each ring before it drops.
- For destructors, the rings come off from the top: `~Circle`, `~Ellipse`, `~Shape`.

## S9. Close (~0.6 min)

**S9.1: The thread**
- Objects send messages, and the receiver decides what each one means. Classes describe objects; subclasses inherit, add and override. A derived object stands in wherever its base is expected, so a new subclass fits into old code.
- In C++, a public base class gives the stand-in, and `virtual` marks the functions a derived class may replace.

*Animation, video 1, slide S9-1 · The thread*
- A callback to S1.2: the source–compiler–target diagram draws itself again, each shape in its own hand, now at −4°.
- The thread builds in three short lines beside it, and the title settles: *The Receiver Decides*.

---

# Video 2: Everything Is an Object (~11 min)

## S0. In one minute (~0.8 min) *[refresher; no source section]*

**S0.1: Objects, classes, inheritance**
- An object holds data and operations. Objects interact by sending messages, and the receiver runs one of its methods.
- A class describes a set of objects: their methods and their variables. A subclass, or derived class, inherits them, adds its own, and may override some.
- An object of a subclass can stand wherever an object of its superclass is expected. In C++, a pointer to a base class can point at a derived object, and a **virtual** function runs the body of the object's own class.

*Animation, video 2, slide S0-1 · Objects, classes, inheritance*
- A four-panel flip-book riffles, one panel per idea:
  - an object receiving an envelope;
  - a class box with methods and variables;
  - a subclass box extending it;
  - a pointer of the base type aimed at a derived object, whose own method runs.
  Each panel holds while its line is spoken.

## S1. A sieve of objects (~2.7 min) *[§7.5, Figs. 7.11–7.13, program lines 1–46]*

**S1.1: Sieving out primes**
- A prime is divisible only by 1 and itself. The sieve credited to Eratosthenes starts from 2, 3, 4, …. The leftmost survivor is a prime: output it, then strike out its multiples, and repeat with 3, then 5.
- After McIlroy (1968), the program builds this from two kinds of objects. A **counter** emits integers from a starting value. A **filter** `filter(n)` removes multiples of `n`: `filter(2)` turns 3, 4, 5, 6, … into 3, 5, 7, 9, …, and `filter(3)` turns 5, 7, 9, 11, 13, 15, … into 5, 7, 11, 13, 17, 19, ….

*Animation, video 2, slide S1-1 · Sieving out primes*
- A real sieve: numbered grains pour onto a mesh tray labelled *multiples of 2*. The even grains catch in the mesh and the rest fall through to the next tray, *multiples of 3*, and so on. The first grain to land at the bottom each time is lit: *prime*.
- A take-a-number dispenser, the **counter**, tears off 2, 3, 4, …. One mesh tray, `filter(2)`, turns 3, 4, 5, 6, … into 3, 5, 7, 9, …, and `filter(3)` turns 5, 7, 9, 11, … into 5, 7, 11, 13, ….

**S1.2: A network that grows**
- `counter(2)` feeds the **sieve**. When 2 arrives, the sieve outputs it and puts `filter(2)` between itself and the counter. When 3 gets through, it adds `filter(3)`, and so on.
- Anything that reaches the sieve has survived every filter, so it is a prime.

*Animation, video 2, slide S1-2 · A network that grows*
- The network as a pull chain: the sieve at the right, the counter at the left. Requests travel left along the chain, and numbers travel right.
- Each time a prime reaches the sieve, a new filter link snaps into the chain just in front of the sieve: `filter(2)`, then `filter(3)`, then `filter(5)`. A caption ticks: *got through every filter ⇒ prime*.

**S1.3: Item and Counter**
- Base class `Item` has a member `Item *source`, the object it reads from, a constructor that sets it, and `virtual int out() { return 0; }`, a placeholder for derived classes to fill in.
- `class Counter : public Item` adds `int value` and `int out() { return value++; }`. Its constructor `Counter(int v) : Item(0) { value = v; }` passes the null pointer 0 to `Item`'s constructor, because a counter has no source, and then sets `value`.

*Animation, video 2, slide S1-3 · Item and Counter*
- The class box for `Item`: `source`, and `virtual int out()` drawn as an empty socket marked *filled in by derived classes*.
- `Counter` plugs `value++` into the socket, and the take-a-number dispenser from S1.1 reappears as its picture, a callback, tearing off 2, 3, 4 on each call. Its constructor's `: Item(0)` lights, and `source` reads *0 (no source)*.

**S1.4: Sieve and Filter**
- `Sieve(Item *src) : Item(src) {}`. `Sieve::out` gets `n` from `source->out()`, sets `source = new Filter(source, n)`, and returns `n`. So each prime spawns a filter in front of the sieve.
- `Filter(Item *src, int f) : Item(src) { factor = f; }`. `Filter::out` loops: it gets `n` from its source and returns it only if `n % factor` is nonzero.

*Animation, video 2, slide S1-4 · Sieve and Filter*
- `Sieve::out` runs with its lines lit in turn: `n` arrives, and a new `Filter` link is spliced in front of the sieve (a callback to S1.2's chain), and `n` goes out.
- `Filter::out`: numbers arrive one at a time. Each meets `n % factor`. Multiples bounce back and fade, and the first number that passes goes out.

**S1.5: Subtypes, and why `virtual` matters** *(pause beat 1)*
- All counters are items; `c` is a counter; so `c` is an item. `Counter c(2); Sieve s(&c);` passes a pointer to a counter where a pointer to an item is expected. The converse, a base object where a derived one is expected, is not allowed.
- The loop `do { next = s.out(); printf("%d ", next); } while (next < 61);` prints 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61.
- Pause: remove `virtual` from `out` in `Item`. What does it print? *(0, again and again, and it never stops: `source` is declared a pointer to `Item`, so `source->out()` calls `Item::out`, and 0 is less than 61.)*

*Animation, video 2, slide S1-5 · Subtypes, and why `virtual` matters*
- *All counters are items · c is a counter · so c is an item* stacks up as three lines. Then `Sieve s(&c)`: a pointer labelled `Counter *` slides into a slot labelled `Item *`.
- The output prints 2 3 5 7 … 61, and the loop stops at 61.
- During the countdown, only the question shows: *remove `virtual` from `out` in `Item`: what prints?*
- The answer: the output line fills with 0 0 0 0 …, and a `levels` pass (its only use) flattens every printed number to the same grey: *every call gets the placeholder*. A filter counter climbs without end: *never stops*.

## S2. Derived classes and information hiding (~2.0 min) *[§7.6, Figs. 7.14–7.15]*

**S2.1: Hiding can break "is-a"**
- Another way to see inheritance is the **is-a** relation: every box is a shape. If a derived class could hide some inherited members, a derived object could no longer answer every message a base object can.
- A list lets elements be added and removed at either end. A stack is a list used at one end only, so it's tempting to hide the rest, but then a stack is no longer a list. C++ lets a derived class restrict access; Smalltalk does not.

*Animation, video 2, slide S2-1 · Hiding can break "is-a"*
- A `List` object answers four envelopes, the messages of the source's own `List`: `push`, `add`, `get` and `empty`. A stack that hides `add` gets the same four, and `add` comes back stamped *return to sender*.
- The *is-a* link between stack and list snaps. A small note: *C++ lets a derived class restrict access; Smalltalk does not.*

**S2.2: Public and private base classes**
- `class (derived) : public (base)` keeps access as it was, and gives is-a.
- `class (derived) : private (base)` makes every inherited member private by default. The derived class just shares the base class's code, which is called **implementation inheritance**. A nonprivate inherited member can be made visible again by naming it in the derived class.
- `List` has private `rear`, public `List()` and `empty()`, and protected `add`, `push` and `get`. `Queue : public List` adds public `get` and `put`. `Stack : private List` adds public `pop` and `push`, and makes `empty` public again.

*Animation, video 2, slide S2-2 · Public and private base classes*
- The `List` class box has members coloured by access: public teal, protected violet, private slate.
- Members flow down two pipes. Through `public List` into `Queue`, the colours stay. Through `private List` into `Stack`, they pass a dye bath and come out slate, all private, and the connector is drawn dotted: *shares the code, not is-a*.
- `Stack`'s `empty` is then named in its public part and turns back to teal.

**S2.3: The privacy principle**
- Functions of a derived class can't touch the private members of their base class: `rear` is out of reach of `Queue` and `Stack`. That follows from the **privacy principle**: the private members of a class are accessible only to its own member functions.
- `Queue` turns protected `List::get` and `add` into public `get` and `put` by wrapping them. If private members were reachable from a derived class, the same trick would expose them to everyone, and the principle would mean nothing.

*Animation, video 2, slide S2-3 · The privacy principle*
- `rear` is shown inside `List` only. `Queue`'s new `get` and `put` appear as thin sleeves around the protected `List::get` and `add`.
- A ghost sleeve, drawn in red, tries to wrap `rear` from `Queue` with a public face on it. It is struck through: *private means private, from derived classes too*.

**S2.4: What can a stack do?** *(pause beat 2)*
- `Queue`'s members: public `Queue`, `get`, `put` and inherited `empty`; protected `add`, `push` and `List::get`; and `rear`, reachable only by `List`'s own functions. Constructors are not inherited.
- In `Stack`, naming `empty` makes it public. Naming can't raise access, so `List::push` can't simply be made public. `Stack` declares its own `push` instead.
- Pause: from outside code, does the compiler accept `s.empty()`, `s.add(4)`, or passing `&s` where a `List*` is expected? *(Only `s.empty()`.)*

*Animation, video 2, slide S2-4 · What can a stack do?*
- `Queue`'s members build into a four-row table (public, protected, private reachable, private unreachable), with `rear` alone on the last row.
- The countdown shows the three uses and the question only.
- The answer appears as compiler output: `s.empty()` gives ✓. `s.add(4)` gives *'add' is a private member of 'List'*, and `&s` as a `List*` gives *cannot cast 'Stack' to its private base class 'List'*. These are the real messages from the check.

## S3. Objects in Smalltalk (~2.8 min) *[§7.7, Figs. 7.16–7.17]*

**S3.1: Three principles**
- Smalltalk is built on objects and messages, on three principles.
  - **Everything is an object**, even classes.
  - **Data is private to an object**: its variables are hidden from every other object, even others of the same class.
  - **An object has a self**: while it runs a method, the name `self` means the object itself, even in inherited code.
- Smalltalk is also a system. Programs are written and read through browsers that show a method at a time.

*Animation, video 2, slide S3-1 · Three principles*
- Three panels, one per principle.
  - **Everything is an object:** a number, a class and a block of code each get the same rounded object outline, with a message slot.
  - **Data is private:** two `Stack` objects sit side by side. One reaches for the other's `contents` and is stopped: *even the same class*.
  - **Self:** each object wears a small badge reading `self`.

**S3.2: System classes**
- Numbers, data structures and input/output are system classes, not built into the language. Every class, including yours, sits in one hierarchy under `Object`. For example, `Magnitude` leads to `Character` and `Number`, then to `Integer` and `Float`; `Collection` leads to `Set` and `SequenceableCollection`, then to `OrderedCollection`; and `BitBlt` leads to `Pen`.
- An `OrderedCollection` holds a sequence. `addLast:` adds an element at the end, and `removeLast` removes and returns the last one, which is enough for a stack.

*Animation, video 2, slide S3-2 · System classes*
- The system classes open as an outline view, with disclosure triangles. `Object` ▸ expands to `Magnitude`, `Collection` and `BitBlt`, and they expand in turn down to `Integer`, `Float`, `OrderedCollection` and `Pen`.
- `OrderedCollection` is highlighted. `addLast:` appends an element at the right end and `removeLast` takes it back.

**S3.3: A Stack class**
- `class Stack`, superclass `Object`, has instance variable `contents`; class method `new`; and instance methods `push:`, `pop` and `initialize`.
- `Stack new` sends `new` to the class itself. Classes are objects: `aShapeClass := Ellipse` stores a class in a variable, and `aShapeClass new` makes an ellipse.
- A class method can't touch an instance's private variables, so `new` creates the stack and sends it `initialize`, and the stack sets up its own `contents`.
- **Class variables** are shared by all instances. In one Smalltalk, class `Date` keeps a dictionary of month names that way. By convention private variables start lowercase and shared ones uppercase.

*Animation, video 2, slide S3-3 · A Stack class*
- A Smalltalk class browser builds in four panes: categories, classes, method protocols, and the method text. Clicking `Stack`, then `new`, `push:`, `pop` and `initialize`, shows each method alone, as the browser would. A note: *one way of laying out what the browser shows*.
- `aShapeClass := Ellipse`: a variable box receives the `Ellipse` class itself, as an object. `aShapeClass new` then produces an ellipse.
- `Stack new` creates a stack and sends it an `initialize` envelope. Last, a `MonthNames` dictionary sits in the middle, with lines to three date objects: *shared*.

**S3.4: Messages, written out**
- A message is written after its receiver. **Unary**: `contents size`. **Keyword**, with names ending in colons: `aStack push: 54`, and `months at: 6 put: 'June'`, an `at:put:` message. **Binary**: `2 + 3` sends `+` with argument 3 to the object 2.
- Evaluation goes left to right. Unary messages bind tightest, then binary, then keyword. All binary operators share one precedence, so `w*w + h*h` means `((w*w) + h) * h`. The parentheses in `((w*w) + (h*h)) sqrt` are needed.
- Assignment is `:=` (or a left arrow, in some versions). Statements are separated by periods.

*Animation, video 2, slide S3-4 · Messages, written out*
- `months at: 6 put: 'June'`, `contents size`, `2 + 3`: each message kind is underlined in its own colour: keyword, unary, binary.
- `w*w + h*h` with w = 3 and h = 4 (*for example*). The underlines stack in tiers and evaluate left to right: 9, then 13, then **52**. Beside it, the bracketed `((w*w) + (h*h))` gives 25.

**S3.5: Returns, blocks and conditionals**
- `^` returns a value. Without one, a method returns the receiver itself. `isEmpty` is `^ contents size = 0`, which means `^ ((contents size) = 0)`.
- A block, `[ … ]`, is code passed as an argument, and blocks are objects. In `x > y ifTrue: [max := x] ifFalse: [max := y]`, the comparison returns a boolean object. That object is sent `ifTrue:ifFalse:` with both blocks, and it evaluates one of them. True and false are objects of two subclasses of `Boolean`.

*Animation, video 2, slide S3-5 · Returns, blocks and conditionals*
- `isEmpty` returns `^ contents size = 0`, and a hidden pair of brackets appears around `(contents size) = 0`.
- `[max := x]` and `[max := y]` are two fortune cookies, each with its code on the slip inside. `x > y` produces an object, `true`, and both cookies are handed to it with the `ifTrue:ifFalse:` envelope. The true object cracks open only the first one. The *True* and *False* classes are shown as two subclasses of *Boolean*.

## S4. Smalltalk objects have a self (~1.8 min) *[§7.8, Figs. 7.18–7.20, Examples 7.7–7.8]*

**S4.1: Inheritance rules**
- An object keeps its variables and methods in any context. A circle treated as an ellipse or a shape is still a circle.
- So a subclass may add variables but never redefine inherited ones. Inheritance is single, with `Object` at the root. Variables and methods are inherited, and a subclass's method overrides the superclass's. Whatever an ellipse responds to, a circle responds to as well, perhaps in its own way.

*Animation, video 2, slide S4-1 · Inheritance rules*
- Object `x` among scattered dots, then classified: nested regions *Shape* ⊃ *Ellipse* ⊃ *Circle*. A lens marked *seen as a Shape*, then *seen as an Ellipse*, passes over `x`. `barrelDistortion` (its only use) bends the view through the lens, but `x`'s own tag always reads *Circle*.
- The rules tick on beside it. An attempt to redeclare an inherited variable in a subclass is refused: *add, don't redefine*.

**S4.2: Messages to self**
- `self` in an instance method is the instance, and in a class method the class. A stack can check `self isEmpty`. A safer `pop` reads `self isEmpty ifTrue: [self error: 'stack empty'] ifFalse: [^ contents removeLast]`.
- `Stack` has no `error:` method. That message is handled by a method inherited from `Object`, and even there `self` is still the stack.

*Animation, video 2, slide S4-2 · Messages to self*
- `pop` sends `self isEmpty`, then `self error: 'stack empty'`. The `error:` envelope leaves a breadcrumb trail up the class chain, `Stack`, then `Object`, where the method is found.
- Inside `Object`'s method, the `self` badge still reads *a Stack*.

**S4.3: Self and super** *(pause beat 3)*
- `super` reaches the method the superclass would have used. That is how `Stack`'s `new` is written: `^ super new initialize` uses `Object`'s `new` to make the stack, then initializes it.
- Classes `A` and `B` (as in Running examples). Pause: what do `a meShow`, `b meShow` and `b bypass` return? *(`'1A'`, `'2B'`, `'1A'`.)*

*Animation, video 2, slide S4-3 · Self and super*
- `^ super new initialize`, from `Stack`, gets a flag at `Object`: *start the search here*.
- During the countdown, only classes `A` and `B` and the three expressions show.
- The answer: for `self show`, a green flag is planted at the receiver's class, `B`; for `super show`, an orange flag at `A`. The results drop in as three tiles: `'1A'`, `'2B'`, `'1A'`.

## S5. Close (~0.8 min) *[Bibliographic notes]*

**S5.1: On each other's feet**
- Hamming, 1969: "whereas Newton could say, 'If I have seen a little farther than others it is because I have stood on the shoulders of giants,' I am forced to say, 'Today we stand on each other's feet.'" Inheritance and data encapsulation are a response: ways to build on existing code instead of redoing it.
- Simula came first. Smalltalk-80, in Goldberg and Robson's words (1983), drew on Simula and on "the visions of Alan Kay". C++ took its classes from Simula too.

*Animation, video 2, slide S5-1 · On each other's feet*
- Hamming's quote is set as it is read, with name and year.
- A small subway map of the lineage draws on: Simula 67 is the shared station, with one line to Smalltalk-80 (with Alan Kay and Goldberg and Robson) and one to C++.

**S5.2: The thread**
- C++ shares code through base classes, public for is-a and private for implementation, and keeps a class's private members private even from its subclasses.
- Smalltalk makes everything an object, keeps all data private to its object, and decides at run time, with `self` and `super`, which method answers a message.

*Animation, video 2, slide S5-2 · The thread*
- A callback to S0.1: the flip-book riffles once more, now with Smalltalk's three principles added as a fifth panel.
- The title settles: *Everything Is an Object*.

---

## Storyboard notes (2026-12-09)

- **Built** in `part1/video/` and `part2/video/` (Remotion), from this outline, with the kit of *Hide What Will Change*.
  - The two projects share one motif file, `src/motifs.tsx`, kept identical in both: `Envelope`, `ClassBox`, `Diagram` with `ShapeEl`, `SCT` and `layout`, and `Listing` with `cpp`, `st` and `pseudo` styles.
  - Stills and narration are in `part1/storyboard/index.html` and `part2/storyboard/index.html`.
- **Estimated length:** Video 1 runs 15:27 and Video 2 13:24, including chapter cards and gaps, at 14.3 characters a second. On the last video the voiced cut came in about 4% under the estimate. Video 2 comes out longer than the outline's 11 minutes, because the Smalltalk section needed more narration than budgeted.
- **Changes from the outline:**
  - **Video 1:**
    - **S0001:** the three airport questions, and S0301's four angle stops, appear at word times estimated between cues, not on their own cues.
    - **S0002:** the inside view's messages (`join`, `next`, `checkIn`) and its memory (served 41 → 42) are tagged *for example*.
    - **S0102:** the shapes' "own hand" is a highlight plus a caption for each shape (*ruled*, *typed* …), not drawn tools. S0901's callback does draw a ruler, a compass and a text cursor.
    - **S0202:** the nested regions morph into nodes, and the edges draw in afterwards.
    - **S0302:** the *previous* tag stays on the ellipse while the text draws, because a text's `draw` returns `previous`.
    - **S0502:** the old `draw()` body is swapped in one step, not shrunk.
    - **S0601:** `Cell` has no protected members, so `protected` appears in the legend only.
    - **S0602:** `D`'s `x` and `g` are private, as in the source's code.
    - **S0603:** `Box`'s extra members are two *⟨added member⟩* rows, because the source never lists them.
    - **S0702:** the scanning bar is a marker in the left margin that climbs between class boxes.
    - **S0801:** before the pause, `new Circle;` is shown as three plain chips. The ring-stacking toy appears only in the answer.
  - **Video 2:**
    - **S0001:** the flip-book turns pages in CSS 3D, with a page counter. S0502's callback rebuilds the same four panels and adds a fifth.
    - **S0101:** grains 2–25 fall through trays for 2, 3 and 5. Each tray lets its own prime through. The dispenser stops at 8.
    - **S0104:** shows the real moments `n = 3` spawning `filter(3)`, then `filter(3)` passing over 9 and returning 11.
    - **S0105:** the *filters spawned* counter stops at 60 on screen; the caption says the loop never stops.
    - **S0201:** four envelopes, the source's own `List` messages; only `add` is returned (outline text corrected).
    - **S0203:** the "what if" line, `int rearInfo() { return rear->info; }`, is invented, tagged *what if*, and struck through.
    - **S0302:** the elements `a b c d` are tagged *for example*.
    - **S0303:**
      - The browser's category name "Stacks" and the class-definition line `Object subclass: #Stack instanceVariableNames: 'contents'` are standard Smalltalk-80, not quoted from the source.
      - This is the busiest slide: browser, classes as objects, `new` sending `initialize`, and class variables.
    - **S0304–S0305:** the w = 3, h = 4 values and `x > y` making `true` are tagged *for example*.
    - **S0401:** the refused redefinition (`Circle` redeclaring `width`) is tagged *for example*.
    - **S0402:** the envelope reads `error:`, and the full message stays in the listing.
    - **S0501:** the quote is credited to "R. W. Hamming · 1969".

## Videos built (2026-12-09)

- **Narration:** Clyde on eleven_v4. Video 1 is 14:11 of speech (about 11,700 characters); Video 2 is 12:26 (about 10,600 characters).
  - A speech-to-text check flagged 1 scene in Video 1 and 3 in Video 2. All were spelling differences (digits for spoken numbers, `testf`, `atPut:`) except one.
  - In Video 2's S0302, "BitBlt" came out as something like "bit-blot". It is now spelled "Bit-Blit" in the narration and was regenerated; that scene's similarity is now 0.943.
- **Renders:**
  - `part1/out/the-receiver-decides.mp4`: 14:40, 148 MB;
  - `part2/out/everything-is-an-object.mp4`: 12:48, 128 MB.
  Both are 1920×1080, H.264 with AAC audio. Each `out/` folder also holds `chapters.txt`, the `.srt` (272 and 244 cues) and `thumbnail.png`.
- **Checks:**
  - Both storyboards were re-rendered with the voiced timing.
  - Frames pulled from the MP4s confirm all four effects (`brightness`, `wave`, `levels`, `barrelDistortion`).
  - All six countdowns show the question and the ring, with no answer.
- **Deck pages:** `part1/deck/` and `part2/deck/` hold a hard-linked MP4, a thumbnail, chapters and captions. Both are in `viewer/catalog.py` under Chapter 7, with two rows in `VIDEO_INDEX.md`. Local only.

## Appendix A: Facts to confirm or decide before building

1. **`cell * rear;`** (Fig. 7.14) should be `Cell * rear;`. The video writes `Cell`.
2. **`Sieve(item *src): Item(src) {};`** (§7.5, the repeated declaration) has `item` for `Item` and a stray semicolon. The program listing on line 17 has it right, and the video uses that.
3. **`List::empty;` is an access declaration.** It was deprecated in C++98 and removed in C++11: clang warns in C++98 mode and rejects it in C++17. The modern form is `using List::empty;`. **Decision:** show `using List::empty;` with no comment (recommended), or show the old form with a small "old C++" tag.
4. **`main()` with no return type** (§7.4, §7.5). Implicit `int` is no longer accepted. The video writes `int main()`. `print d.testF(), d.testG();` is the source's pseudocode; the video shows the two values, not a `print` statement.
5. **"Members of a public base class retain their visibility … similarly for protected and private members"** (§7.4). This is loose: a base class's private members are not accessible in the derived class at all, which the privacy principle states two sections later. The video says "keeps each inherited member's access as it was" and states the privacy principle where it belongs.
6. **"0 0 0 0 ···"** (§7.5) is the output without `virtual`. Checked: each call returns 0 and spawns a filter, and since 0 < 61 the loop never ends, allocating a filter per turn. The video says the program "never stops".
7. **Fig. 7.6 puts variable `shadow` under `Line`.** That looks odd, because the "shaded box" in Fig. 7.7 is a box. It may be a layout slip in the figure. **Decision:** the video shows the hierarchy with methods, and only `Text`'s `string` among the subclass variables (recommended), so it neither repeats nor "corrects" an uncertain detail.
8. **Pseudocode vs C++ names.** The pseudocode `Diagram` has `setangle`, and the C++ program calls `d->angle(-4)`. These are two programs, not an error. The video keeps each as given and does not claim they are the same code.
9. **`class D : public B { int x; int g(); };`** (§7.4) has no `public:`, so `D`'s `x` and `g` are private. That's harmless for the point being made (four members, full names), and the video shows it as given.
10. **Quotes and history, with names and years on screen:**
    - Nygaard and Dahl (1981): "job shops, airports, epidemics, harbors".
    - McIlroy (1968), the sieve.
    - Hamming (1969), "on each other's feet".
    - Goldberg and Robson (1983) on Simula and Alan Kay.
    The source's remark that PostScript printed the book, and "Smalltalk V" as the source of `MonthNames`, are left out or made general ("in one Smalltalk").
11. **Checked by compiling** (`scratchpad/ch7chk/`, clang, C++98 mode):
    - the sieve, `2 … 61`, and the zeros without `virtual`;
    - `B`/`D`, giving `D B`;
    - the constructor and destructor order for `new Circle` and `new Circle(0.5)`;
    - `Queue` (1 2 3) and `Stack` (3 2 1);
    - the compiler rejecting `s.add(4)` and the conversion of a `Stack*` to a `List*`.
    The Smalltalk results (`'1A'`, `'2B'`, `'1A'`; the precedence of `w*w + h*h`) are worked by hand from the source's rules, which follow Smalltalk-80.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| C++ | C plus plus | "C plus plus" |
| `::` | colon colon | "colon colon" |
| `->` | arrow | "arrow" |
| `~Cell` | tilde Cell, destructor | "the destructor, tilde Cell" |
| Simula 67 | SIM-yoo-la | "Simula" |
| Nygaard, Dahl | NEE-gord, dahl | "Nygaard", "Dahl" |
| Smalltalk | small-talk | "Smalltalk" |
| Eratosthenes | air-uh-TOSS-thuh-neez | "Eratosthenes" (check) |
| McIlroy | MACK-il-roy | "McIlroy" |
| `OrderedCollection` | ordered collection | "ordered collection" |
| `addLast:` | add last | "add-last" |
| `removeLast` | remove last | "remove-last" |
| `at:put:` | at, put | "at, put" |
| `ifTrue:ifFalse:` | if true, if false | "if-true, if-false" |
| `meShow` | me show | "me-show" |
| `^` | return | "return" (or "caret") |
| `:=` | gets | "gets" |
| BitBlt | bit blit | "bit-blit" |
| PostScript, Pic | post script, pick | "PostScript", "Pic" |
| Goldberg, Robson | — | "Goldberg and Robson" |

## Appendix C: Build plan

The same Remotion pipeline as *Hide What Will Change*, once per video:
- **Folders:** `products/the-receiver-decides/part1/` (*The Receiver Decides*) and `part2/` (*Everything Is an Object*). Each holds its own `video/`, `storyboard/`, `deck/` and `out/`. The two videos share a motif file of recurring elements: the message envelope, the class box and the shape diagram.
- **Per video:**
  - the script as data, with `{cue}` marks and `<gap 4>` at its three pause beats;
  - timing and storyboard stills;
  - narration (v2 experiments, v4 final) and an STT check;
  - the render, meta files and a thumbnail;
  - a deck page.
- **Viewer and index:** two entries in the viewer under "Programming Languages: Concepts and Constructs" → Chapter 7, and two `VIDEO_INDEX.md` rows.

Likely new pieces:
- the envelope and the class box;
- a hierarchy drawer that can morph from nested sets;
- a diagram drawer that lays shapes out at an angle (0°, 90°, −4°, a brace window);
- the sieve's pull chain driven by the checked run;
- a Smalltalk class browser and listing style.

Every value on screen comes from the source or the checks.

## Appendix D: Decisions

- **Titles.** *The Receiver Decides* (Video 1) and *Everything Is an Object* (Video 2) are working titles. Alternatives: *Every Shape Draws Itself*, *Send It a Message*; *Private Means Private*, *Self and Super*.
- **The split (decided 2026-12-09: two videos).** The cut falls after constructors, so the sieve, a second C++ workout of virtual functions and subtypes, opens Video 2. That balances the two at about 14.5 and 11 minutes. The cut proposed earlier, after the sieve, would have given about 16 and 8. Video 2 opens with a one-minute refresher. Video 1 gets its own short close, and the Hamming quote stays in Video 2.
- **Corrections.** Show the corrected forms with no comment (recommended), or point them out. See Appendix A.1–A.4.
- **Pause beats.** Another candidate: what `w*w + h*h` gives for w = 3, h = 4 in Smalltalk (52, not 25). It is shown in Video 2's S3.4 instead, with a *for example* tag.
- **Exercises not used:**
  - 7.1, an address book with notes;
  - 7.2, bibliographic entries;
  - 7.3–7.6, binary trees in C++ and Smalltalk (Fig. 7.21);
  - 7.7–7.8, the shape example in C++ and Smalltalk;
  - 7.9, a Smalltalk queue;
  - 7.10, comparing method lookup in C++ and Smalltalk;
  - 7.11–7.12, expression trees with virtual `print` vs variant records (Fig. 7.22, from Koenig 1988);
  - 7.13, simulating variant records with subtypes and an `isa` function.

  A later worked-problems video could take them up. 7.10 and 7.11 would make good ones.
- **Length.** If time is short, cut in this order.
  - Video 1:
    1. S5.2's overloading of `draw`, keeping the brace;
    2. S6.1's `Cell` refresher, folding the three access keywords into S6.2.
  - Video 2:
    1. S3.2's system-class tree, keeping `OrderedCollection`;
    2. S3.4's precedence example.

## Appendix E: Coverage of the source

| Source part | Outline beats (V1 = Video 1, V2 = Video 2) |
|---|---|
| Ch. 7 epigraph (Nygaard and Dahl), §7.1 opening, Example 7.1 | V1 S0.1 |
| §7.1 external and internal views | V1 S0.2 |
| §7.1 properties of shapes, Fig. 7.1, grouping shapes | V1 S1.1 |
| §7.1 each shape draws itself | V1 S1.2 |
| §7.2 vocabulary | V1 S2.1 |
| §7.2 grouping into classes, Figs. 7.2–7.3, single vs multiple inheritance | V1 S2.2 |
| §7.2 objects respond to messages, have state | V1 S2.3 |
| §7.2 Fig. 7.4, Example 7.2, Fig. 7.5 | V1 S3.1–S3.2 |
| §7.3 inheritance, Fig. 7.6, subclass/derived terms | V1 S4.1 |
| §7.3 the receiver determines the meaning, Example 7.3 | V1 S4.2 |
| §7.3 Example 7.4 (procedural contrast) | V1 S4.3 |
| §7.3 information hiding for extensibility, Fig. 7.7 | V1 S4.4 |
| §7.3 adding a subclass, Example 7.5, Figs. 7.8–7.9 | V1 S5.1–S5.2 |
| §7.3 objects and classes (summary) | V1 S5.2 |
| §7.4 opening, review of C++ | V1 S6.1 |
| §7.4 base and derived classes | V1 S6.2 |
| §7.4 public base classes | V1 S6.3 |
| §7.4 virtual functions (B/D) | V1 S7.1 |
| §7.4 Fig. 7.10, s->draw | V1 S7.2 |
| §7.4 details of the shape example in C++ | V1 S7.3 |
| §7.4 initialization and inheritance | V1 S8.1 |
| §7.5 prime sieve, Figs. 7.11–7.13 | V2 S1.1–S1.2 |
| §7.5 base class Item, derived classes, initialization | V2 S1.3–S1.4 |
| §7.5 subtypes and supertypes, virtual functions, spawning filters, footnotes 2–3 | V2 S1.5 |
| §7.6 opening (is-a, List vs stack) | V2 S2.1 |
| §7.6 public and private base classes, Fig. 7.14 | V2 S2.2 |
| §7.6 privacy principle | V2 S2.3 |
| §7.6 accessibility of inherited members, Fig. 7.15 | V2 S2.4 |
| §7.7 principles, the Smalltalk system | V2 S3.1 |
| §7.7 system classes, Fig. 7.16, Example 7.6 | V2 S3.2 |
| §7.7 elements of a class definition, Fig. 7.17, class methods, instance and class variables | V2 S3.3 |
| §7.7 syntax of messages, expression evaluation | V2 S3.4 |
| §7.7 returning values, conditionals and blocks | V2 S3.5 |
| §7.8 inheritance rules, Fig. 7.18 | V2 S4.1 |
| §7.8 messages to self | V2 S4.2 |
| §7.8 Example 7.7–7.8, messages to super, Figs. 7.19–7.20 | V2 S4.3 |
| (no source part: a closing recap) | V1 S9.1 |
| (no source part: a refresher for Video 2) | V2 S0.1 |
| Exercises 7.1–7.13, Figs. 7.21–7.22 | not used (Appendix D) |
| Bibliographic notes | V2 S5.1 |
