"""What the viewer shows: every video, grouped by the book (or topic) it explains.

A category is a book or a set of topics. It holds chapters (or topics), and each chapter holds
explainer videos and, if there are any, worked-problem videos ("problem sets").

Menus follow from the counts:
- a chapter with exactly one video links straight to that video;
- a chapter with several videos, or with problem sets, gets its own page, with the explainers and
  the problem sets in separate lists when it has both.

A video is shown only once its deck is built (products/<path>/deck/index.html exists), so
work in progress stays out of the menus until it is finished. Add new videos here.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from functools import cached_property
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS = ROOT / "products"


@dataclass
class Video:
    slug: str      # unique, used in the URL
    title: str
    covers: str    # one line on what it covers
    path: str      # folder under products/ that holds deck/

    @property
    def deck(self) -> Path:
        return PRODUCTS / self.path / "deck"

    @property
    def built(self) -> bool:
        return (self.deck / "index.html").is_file()

    @property
    def rendered(self) -> bool:
        """True for a rendered video file (deck/video.json) rather than a reveal.js deck."""
        return (self.deck / "video.json").is_file()

    @property
    def youtube(self) -> str | None:
        """The YouTube link of a rendered video whose file is no longer kept here
        (deck/video.json has "youtube" and deck/video.mp4 is gone)."""
        meta = self.deck / "video.json"
        if not meta.is_file() or (self.deck / "video.mp4").is_file():
            return None
        url = json.loads(meta.read_text(encoding="utf-8")).get("youtube")
        return url if isinstance(url, str) and url.startswith("https://") else None

    @cached_property
    def frames(self) -> list[str]:
        html = (self.deck / "index.html").read_text(encoding="utf-8")
        return re.findall(r'data-scene="([^"]+)"', html)

    @cached_property
    def seconds(self) -> float:
        """Runtime estimate: each frame's narration, plus the player's tail and advance gap.
        A rendered video (no deck player) states its length in deck/video.json instead."""
        meta = self.deck / "video.json"
        if meta.is_file():
            return float(json.loads(meta.read_text(encoding="utf-8"))["seconds"])
        player = (self.deck / "lib" / "player.js").read_text(encoding="utf-8")
        tail = re.search(r"tl\.duration\(\)\)\s*\+\s*([\d.]+)", player)
        adv = re.search(r"Reveal\.next\(\);\s*\},\s*(\d+)\)", player)
        per_frame = (float(tail.group(1)) if tail else 0.3) + (int(adv.group(1)) / 1000 if adv else 0.2)
        total = 0.0
        for fid in self.frames:
            f = self.deck / "audio" / f"{fid}.js"
            m = re.search(r'"duration":\s*([\d.]+)', f.read_text(encoding="utf-8")) if f.is_file() else None
            total += (float(m.group(1)) if m else 6.0) + per_frame
        return total

    @property
    def runtime(self) -> str:
        s = round(self.seconds)
        return f"{s // 60}:{s % 60:02d}"


@dataclass
class Chapter:
    slug: str
    label: str     # "Chapter 1", "Chapters 1–2", "Quick Start", "Paper", "Project"
    title: str
    videos: list[Video] = field(default_factory=list)
    problem_sets: list[Video] = field(default_factory=list)

    @property
    def numbers(self) -> list[int]:
        """Book chapter numbers in the label ("Chapters 5–6" -> [5, 6])."""
        m = re.search(r"Chapters? (\d+)(?:–(\d+))?", self.label)
        if not m:
            return []
        a = int(m.group(1))
        return list(range(a, int(m.group(2) or a) + 1))

    @property
    def shown_videos(self) -> list[Video]:
        return [v for v in self.videos if v.built]

    @property
    def shown_problem_sets(self) -> list[Video]:
        return [v for v in self.problem_sets if v.built]

    @property
    def everything(self) -> list[Video]:
        return self.shown_videos + self.shown_problem_sets

    @property
    def single(self) -> Video | None:
        """The one video, when the chapter needs no page of its own."""
        items = self.everything
        return items[0] if len(items) == 1 else None


@dataclass
class Category:
    slug: str
    title: str     # the book's title, or what the source is ("Creusot documentation")
    scope_note: str  # what is covered, when the chapter labels can't say it; "" to work it out
    blurb: str
    chapters: list[Chapter]

    @property
    def scope(self) -> str:
        """The kicker above the title: the chapters covered, then any papers and projects,
        e.g. "Chapters 1–4, 6, 9" or "Getting Started, Overview · 1 paper"."""
        shown = self.shown_chapters
        parts: list[str] = []
        if self.scope_note:
            parts.append(self.scope_note)
        else:
            nums = sorted({n for c in shown for n in c.numbers})
            if nums:
                runs: list[list[int]] = []
                for n in nums:
                    if runs and n == runs[-1][-1] + 1:
                        runs[-1].append(n)
                    else:
                        runs.append([n])
                text = ", ".join(f"{r[0]}–{r[-1]}" if len(r) > 1 else str(r[0]) for r in runs)
                chap = f"{'Chapters' if len(nums) > 1 else 'Chapter'} {text}"
                if any(c.label.startswith("Introduction") for c in shown):
                    chap = "Introduction and " + chap
                parts.append(chap)
            sections = [c.label for c in shown if not c.numbers and c.label not in ("Topic", "Paper", "Project")]
            if sections:
                parts.append(", ".join(sections))
        for kind in ("Topic", "Paper", "Project"):
            n = sum(c.label == kind for c in shown)
            if n:
                parts.append(f"{n} {kind.lower()}{'s' if n > 1 else ''}")
        return " · ".join(parts)

    @property
    def shown_chapters(self) -> list[Chapter]:
        return [c for c in self.chapters if c.everything]

    @property
    def video_count(self) -> int:
        return sum(len(c.everything) for c in self.shown_chapters)

    @property
    def seconds(self) -> float:
        return sum(v.seconds for c in self.shown_chapters for v in c.everything)


V = Video
CATEGORIES: list[Category] = [
    Category(
        "type-theory", "Type Theory and Formal Proof", "",
        "Lambda calculus from untyped terms to propositions as types.",
        [
            Chapter("ch1", "Chapter 1", "Untyped lambda calculus",
                    [V("nothing-but-functions-video", "Nothing But Functions", "Untyped lambda calculus (rendered video)", "nothing-but-functions/remake")],
                    [V("pause-and-try-video", "Pause and Try", "Odd exercises 1.1–1.19, worked (rendered video)", "pause-and-try/remake")]),
            Chapter("ch2", "Chapter 2", "Simply typed lambda calculus",
                    [V("only-what-fits-video", "Only What Fits", "Simply typed lambda calculus (rendered video)", "only-what-fits/remake")],
                    [V("pause-and-type-video", "Pause and Type", "Odd exercises 2.1–2.17, worked (rendered video)", "pause-and-type/remake")]),
            Chapter("ch3", "Chapter 3", "Second order typed lambda calculus",
                    [V("for-every-type-video", "For Every Type", "λ2 / System F (rendered video)", "for-every-type/remake")]),
            Chapter("ch4", "Chapter 4", "Types dependent on types",
                    [V("types-from-types-video", "Types From Types", "λω, types that depend on types (rendered video)", "types-from-types/remake")]),
            Chapter("ch5", "Chapter 5", "Types dependent on terms",
                    [V("types-from-terms-video", "Types From Terms", "λP, propositions as types (rendered video)", "types-from-terms/remake")]),
        ],
    ),
    Category(
        "multivariable-calculus", "Multivariable Calculus with Applications", "",
        "Vectors, matrices and functions of several variables, with every odd problem worked.",
        [
            Chapter("ch1", "Chapter 1", "Vectors and matrices",
                    [V("arrows-and-angles-video", "Arrows and Angles", "§1.1–1.5: vectors, length, angle (rendered video, Manim)", "arrows-and-angles/remake"),
                     V("volumes-and-matrices-video", "Volumes and Matrices", "§1.6–1.9: determinants, volume, matrices (rendered video, Manim)", "volumes-and-matrices/remake")],
                    [V("pause-and-plot-1-video", "Pause and Plot: In the Plane", "Odd problems, part 1 of 3 (rendered video, Manim)", "pause-and-plot/part1/remake"),
                     V("pause-and-plot-2-video", "Pause and Plot: Any Number of Dimensions", "Odd problems, part 2 of 3 (rendered video, Manim)", "pause-and-plot/part2/remake"),
                     V("pause-and-plot-3-video", "Pause and Plot: Volumes and Matrices", "Odd problems, part 3 of 3 (rendered video, Manim)", "pause-and-plot/part3/remake")]),
            Chapter("ch2", "Chapter 2", "Functions",
                    [V("close-enough-video", "Close Enough", "§2.1–2.3: functions of several variables, continuity, coordinates (rendered video, Manim)", "close-enough/remake")],
                    [V("pause-and-map-1-video", "Pause and Map: Level Sets and Linear Maps", "Odd problems, part 1 of 3 (rendered video, Manim)", "pause-and-map/part1/remake"),
                     V("pause-and-map-2-video", "Pause and Map: Tolerance and Precision", "Odd problems, part 2 of 3 (rendered video, Manim)", "pause-and-map/part2/remake"),
                     V("pause-and-map-3-video", "Pause and Map: Round Coordinates", "Odd problems, part 3 of 3 (rendered video, Manim)", "pause-and-map/part3/remake")]),
        ],
    ),
    Category(
        "autonomous-systems", "Verification of Autonomous Systems", "",
        "Why autonomy is hard to verify, the open challenges, and how to assure, specify and compare it.",
        [
            Chapter("ch1", "Chapter 1", "Introduction",
                    [V("built-for-the-unknown-video", "Built for the Unknown", "What verification is, why autonomy breaks it, why it is needed anyway (rendered video)", "built-for-the-unknown/remake")]),
            Chapter("ch2", "Chapter 2", "Verification challenges",
                    [V("every-arrow-crossed-video", "Every Arrow Crossed", "The double-V test diagram and 27 open research challenges (rendered video)", "every-arrow-crossed/remake")]),
            Chapter("ch3", "Chapter 3", "Assuring autonomy",
                    [V("model-a-little-video", "Model a Little", "Formal requirements models, runtime monitors, shielded learning, agile MBSE (rendered video)", "model-a-little/remake")]),
            Chapter("ch4", "Chapter 4", "Specification of autonomous behavior",
                    [V("where-the-spec-ends-video", "Where the Spec Ends", "Task–behavior duality, Capability Representations, Capability Analysis Tables (rendered video)", "where-the-spec-ends/remake")]),
            Chapter("ch5", "Chapter 5", "A framework for hierarchical verification",
                    [V("no-better-than-its-parts", "No Better Than Its Parts", "Capabilities as functions with contracts, composing them, a distance between systems, and a ceiling on performance (rendered video)", "no-better-than-its-parts")]),
        ],
    ),
    Category(
        "embedded-robotics", "Introduction to Embedded Systems and Robotics", "",
        "From Chip to Grip: how a robot senses, thinks and moves.",
        [
            Chapter("ch1-2", "Chapters 1–2", "Embedded systems and robots",
                    [V("sense-decide-act-video", "Sense, Decide, Act", "What an embedded system is, what makes a robot, a robot's body (rendered video)", "chip-to-grip/part1/remake")]),
            Chapter("ch3", "Chapter 3", "Sensors and actuators",
                    [V("senses-and-muscles-video", "Senses and Muscles", "Sensors, actuators, power rails, the H-bridge and PWM (rendered video)", "chip-to-grip/part2/remake")]),
            Chapter("ch4", "Chapter 4", "Microcontrollers",
                    [V("a-computer-on-a-chip-video", "A Computer on a Chip", "Buses, from C to flash, blinking an LED, two bits driving a motor (rendered video)", "chip-to-grip/part3/remake")]),
            Chapter("ch5-6", "Chapters 5–6", "Frames and kinematics",
                    [V("where-is-the-hand-video", "Where Is the Hand?", "Frames, rotations, DH, forward and inverse kinematics, the Jacobian (rendered video)", "chip-to-grip/part4/remake")]),
            Chapter("ch6-7", "Chapters 6–7", "Dynamics and control",
                    [V("closing-the-loop-video", "Closing the Loop", "Dynamics, feedback, PID, LQR, architectures, fuzzy logic, one neuron (rendered video)", "chip-to-grip/part5/remake")]),
            Chapter("ch8", "Chapter 8", "Robots built for real",
                    [V("built-for-real-video", "Built for Real", "A gas-sensing rover, a muscle-controlled hand, smarter fingers, the workbench (rendered video)", "chip-to-grip/part6/remake")]),
        ],
    ),
    Category(
        "functional-lean", "Functional Programming in Lean", "",
        "Programming in Lean from the ground up.",
        [
            Chapter("ch1", "Introduction and Chapter 1", "Getting to know Lean",
                    [V("everything-evaluates-video", "Everything Evaluates", "What Lean is, evaluation, types, functions and currying, types as values (rendered video)", "everything-evaluates/part1/remake"),
                     V("build-it-take-it-apart-video", "Build It, Take It Apart", "Structures, inductive types, pattern matching, recursion and termination (rendered video)", "everything-evaluates/part2/remake"),
                     V("any-type-will-do-video", "Any Type Will Do", "Polymorphism, lists, implicit arguments, Option, Prod, Sum, Unit, Empty (rendered video)", "everything-evaluates/part3/remake"),
                     V("saying-it-shorter-video", "Saying It Shorter", "Strings and slices, Lean's shorthand, and a look back (rendered video)", "everything-evaluates/part4/remake")]),
            Chapter("ch2", "Chapter 2", "Hello, World!",
                    [V("describe-then-do-video", "Describe, Then Do", "Evaluation versus execution, IO actions and main, Unit, the café and world-passing models, the world token behind IO, do blocks with let and left arrow, stepping through a program that reads a name (rendered video, part 1 of 3)", "describe-then-do/part1"),
                     V("run-it-later-video", "Run It Later", "IO actions as values, twice and nTimes, pure, #eval on actions, lists of actions and runActions, evaluate-then-execute, Lake projects and lakefile.toml, targets, modules versus namespaces, open with a name list (rendered video, part 2 of 3)", "describe-then-do/part2"),
                     V("a-bucket-at-a-time-video", "A Bucket at a Time", "Writing a cat clone in Lean, reading a stream a block at a time, partial functions and termination, IO.FS.Stream, tail recursion, opening files, exit codes and the three types of main, nested actions, do with braces and semicolons (rendered video, part 3 of 3)", "describe-then-do/part3")]),
            Chapter("ch3", "Interlude and Chapter 3", "Proofs, overloading and type classes",
                    [V("evidence-please-video", "Evidence, Please", "Propositions as types, evidence and rfl, tactics like simp and decide, And, Or, Not and implication as data, proofs passed as arguments, Inhabited and crashing with !, lookups that need an in-bounds proof (rendered video, part 1 of 4)", "evidence-please/part1"),
                     V("count-from-one-video", "Count from One", "A positive-number type Pos, type classes and instances, Plus and HAdd, ToString and Mul instances, OfNat for numeric literals, instance implicits and how Lean searches its instance table (rendered video, part 2 of 4)", "evidence-please/part2"),
                     V("found-by-search-video", "Found by Search", "Heterogeneous HAdd with three types, stuck instance problems, outParam, default instances, the arithmetic and bitwise operator classes, GetElem for custom indexing, BEq versus propositional equality, Decidable, LT and LE for Pos, Ord and compare (rendered video, part 3 of 4)", "evidence-please/part3"),
                     V("written-for-you-video", "Written for You", "Hashable and the hash rule, mixHash, deriving clauses and deriving instance, Append and HAppend for non-empty lists, functors and the two functor laws, default methods and mapConst, coercions with Coe, chains, CoeDep, CoeSort and CoeFun, their limits, instances as structures and examples (rendered video, part 4 of 4)", "evidence-please/part4")]),
            Chapter("ch4", "Chapter 4", "Monads",
                    [V("say-it-once-video", "Say It Once", "Nested Option matches and the andThen helper, defining the ~~> infix operator with associativity and precedence, Except for errors that say why, ok and fail, logging with WithLog and save, numbering a tree with State, get and set, the shared shape called a monad (rendered video, part 1 of 4)", "say-it-once/part1"),
                     V("pure-and-bind-video", "Pure and Bind", "The Monad class with pure and bind, the >>= operator, one function for every monad, mapM, State and WithLog instances, the identity monad Id, the three monad laws, an arithmetic evaluator for Option and Except (rendered video, part 2 of 4)", "say-it-once/part2"),
                     V("bring-your-own-effects-video", "Bring Your Own Effects", "Why encode effects as monads, opening up the evaluator's operators, Empty and the identity monad, the Many monad for search, subset sums, the reader monad built by following the types, environments of named operators (rendered video, part 3 of 4)", "say-it-once/part3"),
                     V("behind-the-do-video", "Behind the Do", "The four rules that turn do into bind, unit lines, do in any monad, nested actions, tree numbering with State, what IO really is as EIO and EST over the real world, shared colons, leading dots, or-patterns (rendered video, part 4 of 4)", "say-it-once/part4")]),
        ],
    ),
    Category(
        "aeneas", "Aeneas documentation", "",
        "Verifying Rust by translating it to pure code with Charon and Aeneas: how to use it, and why it works.",
        [
            Chapter("getting-started", "Getting Started", "From Rust to a first proof",
                    [V("rust-in-proof-out-video", "Rust In, Proof Out", "Charon, Aeneas, a Lean project, a first spec, step, and the build (rendered video)", "rust-in-proof-out/remake")]),
            Chapter("overview", "Overview", "Reading the generated Lean and proving things about it",
                    [V("read-spec-step-video", "Read, Spec, Step", "Values for references, backward functions, Result, loops, specs with back, and the step proof pattern (rendered video)", "read-spec-step/remake")]),
            Chapter("proof-strategies", "Proof Strategies", "Strategies for proofs about Aeneas code",
                    [V("step-until-stuck", "Step Until Stuck", "The standard proof shape, step*? and refolding, monadic code, the recursion trap, loop invariants and measures, fold theorems for big functions, searching for specs, layered specs, Nat subtraction, and reading the goal when stuck (rendered video)", "step-until-stuck")]),
            Chapter("tactics", "Tactics", "Aeneas's Lean tactics",
                    [V("peel-split-lift", "Peel, Split, Lift", "step and its forms, scalar_tac and simp_scalar, simp_lists, moving goals between Nat, BitVec and ZMod with bvify, natify and zmodify, split_conjs and the small tools, agrind vs grind and omega, switching lemma sets (rendered video)", "peel-split-lift")]),
            Chapter("tips", "Tips", "Habits for proofs that last",
                    [V("before-you-unfold", "Before You Unfold", "Sketch before proving, refine over big exact terms, -loops-to-rec, find lemmas instead of unfolding, shifts and have-chains, step* n, names that survive regeneration, dependent postconditions, slices vs lists, constants, the proof-time budget (rendered video, part 1 of 2)", "proofs-that-last/part1")]),
            Chapter("crypto", "Crypto", "Verifying cryptographic code",
                    [V("modulo-3329", "Modulo 3329", "Verified ML-KEM (FIPS 203) in SymCrypt: q = 3329, four levels of spec, Montgomery reduction cut out with a fold theorem and proved in three worlds (bit-vectors, ZMod, integer bounds), Barrett, registering constants, compression, arrays and proof time (rendered video, part 2 of 2)", "proofs-that-last/part2")]),
            Chapter("std-models", "Standard library models", "Modelling the Rust standard library, the glossary, and the translation manifest",
                    [V("model-test-prove", "Model, Test, Prove", "Lean models of Rust std functions (Result::map), named and tagged after their Rust paths; the documentation's examples as tests run in Rust and in the Lean build; spec theorems for callers and unfold-and-step* proofs of the examples; the -emit-json translation manifest; the glossary as term cards (rendered video)", "model-test-prove")]),
            Chapter("paper", "Paper", "Rust verification by functional translation (ICFP 2022)",
                    [V("forward-and-back-video", "Forward and Back", "A semantics with no memory, region abstractions, forward and backward functions, the verified hash table (rendered video)", "forward-and-back/remake")]),
        ],
    ),
    Category(
        "creusot", "Creusot documentation", "",
        "Verifying Rust with contracts: write what a function promises, then let cargo creusot and automatic provers check it.",
        [
            Chapter("quick-start", "Quick Start", "A first proof",
                    [V("plus-one-proved-video", "Plus One, Proved", "A new project, requires and ensures with the @ view, cargo creusot and its goals, a failing proof and the IDE, init and the editor (rendered video)", "plus-one-proved/remake")]),
            Chapter("tutorial", "Tutorial", "Three worked proofs: a sum, a sort, a linked list",
                    [V("every-time-round-video", "Every Time Round", "Part 1: sum_up_to, four ways to handle overflow, loop invariants, the Why3 IDE, and the for loop's produced (rendered video)", "every-time-round/remake"),
                     V("in-order-nothing-lost-video", "In Order, Nothing Lost", "Part 2: gnome sort, sorted and a permutation, the two invariants, and the generic version with deep models (rendered video)", "in-order-nothing-lost/remake"),
                     V("pointers-with-permits-video", "Pointers With Permits", "Part 3: a raw-pointer linked list with ghost permissions, a type invariant, a Seq view, push_back, pop_front and push_front (rendered video)", "pointers-with-permits/remake")]),
            Chapter("basic-concepts", "Basic Concepts", "Contracts, invariants, variants and proof_assert",
                    [V("before-after-throughout-video", "Before, After, Throughout", "Erasure and cfg(creusot), requires and ensures, loop invariants, variants and termination, proof_assert! (rendered video)", "before-after-throughout/remake")]),
            Chapter("trusted", "Trusted", "What #[trusted] assumes, and what it can break",
                    [V("taken-on-trust-video", "Taken on Trust", "Trusted functions and logic, how a false contract spreads, trusted traits, narrower trust, and the trusted_code lint (rendered video)", "taken-on-trust/remake")]),
            Chapter("representation-of-types", "Representation of Types", "What each Rust type becomes in logic, and mutable borrows as prophecies",
                    [V("the-last-value-written", "The Last Value Written", "Scalars, slices, shared references and boxes, structs and enums; &mut as current, final and id; resolving; final reborrows; why ids are needed (rendered video)", "the-last-value-written")]),
            Chapter("pearlite", "Pearlite", "The language of specs: Rust without effects, plus logic",
                    [V("written-never-run", "Written, Never Run", "Where Pearlite lives, the Rust it keeps, logic-only calls, Int and machine arithmetic, logical equality, implication, quantifiers, final and view (rendered video)", "written-never-run")]),
            Chapter("logic-functions", "Logic Functions", "Functions for proofs only: recursion, visibility, prophecy, lemmas and laws",
                    [V("pure-and-total", "Pure and Total", "What #[logic] means, termination and variants, open and opaque, prophetic functions, lemmas and proof by induction, trait laws (rendered video)", "pure-and-total")]),
            Chapter("views", "Views", "Models of types: View, @ and DeepModel",
                    [V("seen-from-outside", "Seen From Outside", "The View trait and @, a view for your own type, the standard views, views through references, deep models and their derive, the &'static sizedness workaround (rendered video)", "seen-from-outside")]),
            Chapter("termination", "Termination", "Partial and total correctness, variants, and the recursion Creusot forbids",
                    [V("every-call-comes-back", "Every Call Comes Back", "Why termination matters, #[check(terminates)], variants and well-founded types, the recursion graph, strict positivity, recursive traits, recursion through traits (rendered video)", "every-call-comes-back")]),
            Chapter("snapshots", "Snapshots", "Remembering a value for the proof",
                    [V("frozen-for-the-proof", "Frozen for the Proof", "Snapshot and snapshot!, remembering the start of a loop, reading a snapshot, why code can't, no ^ inside, snapshots of borrows, lemmas in snapshots (rendered video)", "frozen-for-the-proof")]),
            Chapter("ghost-code", "Ghost Code", "Real Rust that is checked but never runs",
                    [V("the-ghost-heap", "The Ghost Heap", "ghost! and Ghost<T>, the rules that keep ghost code erasable, ghost functions, permission tokens, Seq/FMap/FSet as ghost data, Int in ghost code (rendered video)", "the-ghost-heap")]),
            Chapter("type-invariants", "Type Invariants", "Facts about a type kept true between calls",
                    [V("true-between-calls", "True Between Calls", "The Invariant trait, assumed in and proved out, breaking and restoring, mutable borrows and field borrows, structural invariants, none in logic functions (rendered video)", "true-between-calls")]),
            Chapter("erasure-check", "Erasure Check", "The function you prove is the function you ship",
                    [V("what-actually-runs", "What Actually Runs", "#[erasure(f)], erase/replace/normalize, A-normal form, how it fails, method calls, cross-crate checks and -Zbuild-std, naming targets, ghost functions (rendered video)", "what-actually-runs")]),
            Chapter("limitations-cli", "Known Limitations and the CLI", "What a proof doesn't cover, and every command",
                    [V("know-the-edges", "Know the Edges", "Allowed panics, one target, the vec! stand-in, cargo creusot's two stages, patterns and options, packages, clean/doc/why3, new/init, version check (rendered video)", "know-the-edges")]),
        ],
    ),
    Category(
        "why3", "Why3 documentation", "",
        "Why3, a platform that turns programs and logic into goals and hands them to provers: first proofs, the WhyML language, steering a proof, sessions, extraction, and the tools around it.",
        [
            Chapter("first", "First steps", "First proofs and first programs",
                    [V("first-proof", "First Proof", "What Why3 is and how to install it, three tiny goals proved in the graphical tool and on the command line, what a session remembers, and what each prover answer means (rendered video, part 1 of 17)", "why3-guide/part1"),
                     V("puzzles-and-programs", "Puzzles and Programs", "Theories and modules: the five-houses puzzle with cloned pairings and fifteen hints, the sum and maximum of an array with its loop invariant, auto-dereference, and inverting an injective array (rendered video, part 2 of 17)", "why3-guide/part2"),
                     V("stops-leaves-early-keeps-its-shape", "Stops, Leaves Early, Keeps Its Shape", "Three verified programs: a list search that provably stops, an N-queens solver that leaves its loops early, and a two-list queue that keeps its shape (variants, exceptions and type invariants) (rendered video, part 3 of 17)", "why3-guide/part3")]),
            Chapter("asked", "The question", "What the prover is asked",
                    [V("what-the-prover-is-asked", "What the Prover Is Asked", "How Why3 turns a function into the one formula a prover sees: weakest preconditions and the strongest-postcondition shortcut, termination, what a call leaves behind, lemma functions, the shape of a for loop's proof, goals split where you say, and invariants Why3 can guess (rendered video, part 4 of 17)", "why3-guide/part4")]),
            Chapter("language", "The language", "The logic, programs, types and modules",
                    [V("reading-the-logic", "Reading the Logic", "How one dense line of specification is built: words, operators and their strengths, types, terms and formulas, collections, values from the past, the connectives that steer a proof, and matching (rendered video, part 5 of 17)", "why3-guide/part5"),
                     V("state-ghosts-and-loops", "State, Ghosts and Loops", "A program function and every clause of its contract, footprints and checkpoints, ghost code, variables without a bang, evaluation order, for and for-each loops and how to leave them, and values chosen by a contract (rendered video, part 6 of 17)", "why3-guide/part6"),
                     V("types-you-declare", "Types You Declare", "What a module can declare: records with mutable fields, invariants and private status, algebraic types, ranges and floats with built-in bounds, and the kinds of function and where each may be used (rendered video, part 7 of 17)", "why3-guide/part7"),
                     V("prove-once-clone-many", "Prove Once, Clone Many", "Writing an algorithm over an abstract operation, proving it once and making instances by cloning; hiding an implementation behind an interface; and finding your way round the standard library (rendered video, part 8 of 17)", "why3-guide/part8")]),
            Chapter("steering", "Steering", "Transforming a goal until a prover can finish it",
                    [V("reshape-the-task", "Reshape the Task", "Steering a prover by hand: where transformations are applied, and the moves that split a goal, shift things between goal and context, reason backwards and forwards, split into cases, and hide a term (rendered video, part 9 of 17)", "why3-guide/part9"),
                     V("rewrite-compute-induct", "Rewrite, Compute, Induct", "Steering a stuck proof, part two: using an equation, opening a definition, letting Why3 calculate, proving by induction, clearing the clutter, and the conversions drivers run for you (rendered video, part 10 of 17)", "why3-guide/part10")]),
            Chapter("record", "On record", "Sessions, replay and failed proofs",
                    [V("proofs-on-record", "Proofs on Record", "What a session file holds, obsolete and detached attempts, replay as a nightly regression test, the smoke detector, the session command, and proof strategies from the Auto buttons to your own (rendered video, part 11 of 17)", "why3-guide/part11"),
                     V("when-it-says-no", "When It Says No", "Asking a prover for values and reading them in the graphical tool, checking a counterexample by running the code and its five verdicts, running WhyML with execute and runtime assertion checking, and counterexamples as JSON (rendered video, part 12 of 17)", "why3-guide/part12")]),
            Chapter("compiled", "Compiled", "From a proved program to running code",
                    [V("proved-then-compiled", "Proved, Then Compiled", "From a proved WhyML program to running OCaml: the extract command, mathematical and 63-bit integers, flat and modular output, functors from scopes, drivers of your own, and the configuration behind the provers (rendered video, part 13 of 17)", "why3-guide/part13"),
                     V("down-to-c-and-java", "Down to C and Java", "Extracting proved WhyML to C and to Java: pointers as a block plus an offset, a maximum-finder beside its generated C, what each back end accepts, the no-aliasing assumption, and a precondition that vanishes until it becomes an exception (rendered video, part 14 of 17)", "why3-guide/part14")]),
            Chapter("beyond", "Beyond WhyML", "Other input languages, interactive provers and the OCaml library",
                    [V("not-only-whyml", "Not Only WhyML", "Other ways into Why3: micro-C and micro-Python for teaching, MLCFG for code full of gotos, S-expressions and Coma for tools, the doc, pp, show and wc commands, and reading code in older syntax (rendered video, part 15 of 17)", "why3-guide/part15"),
                     V("when-automation-runs-out", "When Automation Runs Out", "Handing a goal to an interactive prover and replaying the script, realizations that replace trusted axioms with proofs, the rules a generated Coq, Isabelle or PVS file follows, and the rest of the toolbox (rendered video, part 16 of 17)", "why3-guide/part16"),
                     V("why3-as-a-library", "Why3 as a Library", "Driving Why3 from OCaml: formulas and tasks, calling a prover and reading its answer, quantifiers, building and splitting a theory, writing a transformation, building WhyML programs three ways, and counterexamples through the library (rendered video, part 17 of 17)", "why3-guide/part17")]),
        ],
    ),
    # why3: end
    Category(
        "verified-rust", "Verus documentation", "Tutorial and reference",
        "Writing Rust that is proved correct with Verus: specifications, proofs, the SMT solver, and the Rust it covers.",
        [
            Chapter("getting-started", "Part 1", "Getting started and the three kinds of code",
                    [V("three-kinds-of-code-video", "Three Kinds of Code", "Contracts, a solver, and code that exists only to be checked (rendered video)", "verified-rust/part1/remake")]),
            Chapter("recursion-loops-data", "Part 2", "Recursion, loops and data",
                    [V("down-to-zero-video", "Down to Zero", "Recursion, induction and loop invariants, from numbers to vectors (rendered video)", "verified-rust/part2/remake")]),
            Chapter("quantifiers", "Part 3", "Quantifiers and triggers",
                    [V("what-the-solver-sees-video", "What the Solver Sees", "Quantifiers, and the triggers that decide when they get used (rendered video)", "verified-rust/part3/remake")]),
            Chapter("developing-proofs", "Part 4", "Developing proofs and working with the SMT solver",
                    [V("true-but-unproved-video", "True but Unproved", "Finding the gap in a proof, and the tools that close it (rendered video)", "verified-rust/part4/remake")]),
            Chapter("everyday-rust", "Part 5", "Verifying everyday Rust",
                    [V("the-rust-you-already-write-video", "The Rust You Already Write", "Mutable borrows, traits, iterators and closures, each with a contract (rendered video)", "verified-rust/part5/remake")]),
            Chapter("unsafe-concurrency", "Part 6", "Unsafe code, ownership and concurrency",
                    [V("ownership-you-cant-see-video", "Ownership You Can't See", "Cells, pointers and threads, kept safe by ghost permissions (rendered video)", "verified-rust/part6/remake")]),
            Chapter("bst-case-study", "Part 7", "Case study: a verified binary search tree",
                    [V("a-tree-that-is-a-map-video", "A Tree That Is a Map", "A verified binary search tree, built in four stages (rendered video)", "verified-rust/part7/remake")]),
            Chapter("trust-projects", "Part 8", "Trust boundaries and real projects",
                    [V("where-the-proof-stops-video", "Where the Proof Stops", "What is verified, what is trusted, and how a real project is set up (rendered video)", "verified-rust/part8/remake")]),
            Chapter("reference", "Part 9", "Reference",
                    [V("the-fine-print-video", "The Fine Print", "The details of the spec language, signatures, modes and attributes (rendered video)", "verified-rust/part9/remake")]),
        ],
    ),
    Category(
        "model-checked-rust", "Kani documentation", "Getting started, tutorial and reference",
        "Checking Rust for every possible input with the Kani model checker: harnesses, verdicts, bounds, and the stand-ins that reach past them.",
        [
            Chapter("using-kani", "Part 1", "Using Kani and reading its results",
                    [V("read-the-verdict-video", "Read the Verdict", "A proof harness, every possible input, and what each result means (rendered video)", "model-checked-rust/part1/remake")]),
            Chapter("tutorial", "Part 2", "First steps, failures and loops",
                    [V("one-in-four-billion-video", "One in Four Billion", "Panics, overflow, out-of-bounds access and loops, found for every input (rendered video)", "model-checked-rust/part2/remake")]),
            Chapter("reference-basics", "Part 3", "Arbitrary values and attributes",
                    [V("up-to-sixteen-video", "Up to Sixteen", "Arbitrary values, harness attributes, bounded collections and the list of what you have (rendered video)", "model-checked-rust/part3/remake")]),
            Chapter("experimental-tools", "Part 4", "Autoharness, coverage and concrete playback",
                    [V("write-measure-replay-video", "Write, Measure, Replay", "Harnesses Kani writes, coverage it measures, and counterexamples replayed as tests (rendered video)", "model-checked-rust/part4/remake")]),
            Chapter("stand-ins", "Part 5", "Stubs, contracts, loop contracts and quantifiers",
                    [V("stand-ins-video", "Stand-Ins", "Stubs, function contracts and loop invariants, for what unrolling can't reach (rendered video)", "model-checked-rust/part5/remake")]),
            Chapter("application", "Part 6", "Choosing a tool, starting on real code, slow proofs",
                    [V("follow-the-tests", "Follow the Tests", "Where to point Kani in a real codebase, and what to do when it won't finish", "model-checked-rust/part6")]),
            Chapter("dev-docs", "Part 7", "How Kani is built, tested, measured and kept sound",
                    [V("who-checks-the-checker", "Who Checks the Checker", "Kani's own workbench: no false negatives, seeing what Kani sees, tests, benchmarks", "model-checked-rust/part7")]),
            Chapter("limitations", "Part 8", "What a Kani verdict rests on: what it checks, models, refuses and replaces",
                    [V("on-one-condition", "On One Condition", "Undefined behaviour, approximated maths, unsupported features, overrides, and the FAQ", "model-checked-rust/part8")]),
        ],
    ),
    Category(
        "purpose-built", "Making Embedded Systems", "",
        "Writing software for embedded systems: diagrams and interfaces, datasheets and the bench, registers and buttons, timers and interrupts.",
        [
            Chapter("ch1", "Chapter 1", "Introduction",
                    [V("made-for-one-job-video", "Made for One Job", "What makes a system embedded, and why its software is hard to build (rendered video)", "purpose-built/part1/remake"),
                     V("not-a-computer", "Not a Computer", "Purpose-built hardware, cross-compiling and remote debugging, five scarce resources, design for change, and what runs before main() (rendered video)", "not-a-computer")]),
            Chapter("ch2", "Chapter 2", "Creating a system architecture",
                    [V("draw-it-four-ways-video", "Draw It Four Ways", "Four diagrams of one device, and a design that expects to change (rendered video)", "purpose-built/part2/remake"),
                     V("one-interface-any-pipe-video", "One Interface, Any Pipe", "A logging module, an interface that hides its pipe, and a sandbox to grow the code in (rendered video)", "purpose-built/part3/remake"),
                     V("sketches-are-cheap", "Sketches Are Cheap", "Four drawings of one device, encapsulation and drivers, a logging module, and a sandbox for the algorithm (rendered video)", "sketches-are-cheap")]),
            Chapter("ch3", "Chapter 3", "Getting your hands on the hardware",
                    [V("the-datasheet-is-the-api-video", "The Datasheet Is the API", "From schedule to bring-up: reading the datasheet the hardware comes with (rendered video)", "purpose-built/part4/remake"),
                     V("boxes-beeps-and-probes-video", "Boxes, Beeps and Probes", "Reading a schematic, keeping the board safe, and the meter and scope on your desk (rendered video)", "purpose-built/part5/remake"),
                     V("tests-on-command-video", "Tests on Command", "Tests the hardware can run, a command line to run them, and errors handled one way (rendered video)", "purpose-built/part6/remake")]),
            Chapter("ch4", "Chapter 4", "Inputs, outputs and timers",
                    [V("flip-one-bit-video", "Flip One Bit", "Registers and bitwise operations, a blinking LED, and code that hides which pin it is (rendered video)", "purpose-built/part7/remake"),
                     V("every-button-bounces-video", "Every Button Bounces", "Reading a button, debouncing it, and deciding which LED to drive at runtime (rendered video)", "purpose-built/part8/remake"),
                     V("divide-by-200000-video", "Divide by 200,000", "Timers, the arithmetic of prescalers and compares, and pulse-width modulation (rendered video)", "purpose-built/part9/remake")]),
            Chapter("ch5", "Chapter 5", "Interrupts",
                    [V("save-look-up-call-restore-video", "Save, Look Up, Call, Restore", "What happens, step by step, when an interrupt fires (rendered video)", "purpose-built/part10/remake"),
                     V("wait-for-the-tick-video", "Wait for the Tick", "Configuring interrupts, and when polling, a system tick or a small scheduler is better (rendered video)", "purpose-built/part11/remake")]),
            Chapter("ch6", "Chapter 6", "Managing the flow of activity",
                    [V("what-runs-next", "What Runs Next", "Tasks that share memory, race conditions and priority inversion, state machines written five ways, a watchdog worth having, and six kinds of main loop, ending on a four-way stoplight (rendered video)", "what-runs-next")]),
            Chapter("ch7", "Chapter 7", "Communicating with peripherals",
                    [V("keep-the-bytes-moving", "Keep the Bytes Moving", "Serial buses compared by the questions to ask of each: UART and RS-232, SPI, I²C and 1-Wire, parallel buses, USB and the layers above, then interrupts, FIFOs, DMA and ping-pong buffers, and the circular buffer (rendered video)", "keep-the-bytes-moving")]),
            Chapter("ch8", "Chapter 8", "Putting the pieces together",
                    [V("will-it-keep-up", "Will It Keep Up?", "Key matrices and Charlieplexing, segment displays, fonts and pixel displays, flash and its quirks (erase sectors, wear, power loss), what a sensor really says, data-driven systems and pipelines, and the sums that show whether a design keeps up (rendered video)", "will-it-keep-up")]),
            Chapter("ch9", "Chapter 9", "Getting into trouble",
                    [V("make-it-happen-again", "Make It Happen Again", "Debugging when it gets hard: optimization and volatile, reproducing impossible bugs, hard faults caused on purpose, reading the processor's saved registers, a core dump that survives a reset, and red zones and high-water marks (rendered video)", "make-it-happen-again")]),
            Chapter("ch10", "Chapter 10", "Building connected devices",
                    [V("sealed-and-numbered", "Sealed and Numbered", "Devices that talk to the world: three ways to connect, messages both sides agree on, checksums, CRCs and hashes, signing and encryption, firmware updates with a lifeboat, staged rollouts, watching a fleet, and manufacturing (rendered video)", "sealed-and-numbered")]),
            Chapter("ch11", "Chapter 11", "Doing more with less",
                    [V("weigh-it-first", "Weigh It First", "Doing more with less: every saving has a price, the map file as a packing list, code size tricks, macros or functions, why malloc fails, measuring the stack, overlaid RAM, profiling with pins and timers, a faster display loop, and one puzzle solved three ways (rendered video)", "weigh-it-first")]),
            Chapter("ch12", "Chapter 12", "Math",
                    [V("good-enough-to-steer-by", "Good Enough to Steer By", "Math on a small processor: what each operation costs, averages and how integer rounding breaks them, variance without overflow, Horner's scheme and a sine series, lookup tables and interpolation, and fixed point as a number and a shift (rendered video)", "good-enough-to-steer-by")]),
            Chapter("ch13", "Chapter 13", "Reducing power consumption",
                    [V("asleep-until-the-bell", "Asleep Until the Bell", "Reducing power consumption: power and energy, measuring small currents honestly, a battery budget by device state, switching off and slowing down, sprint then sleep, a main loop built around sleep and the race before it, and waking rarely (rendered video)", "asleep-until-the-bell")]),
            Chapter("ch14", "Chapter 14", "Motors and movement",
                    [V("stop-on-the-mark", "Stop on the Mark", "Motors and movement on a model railway: choosing a motor, encoders and home sensors, PWM, FETs and H-bridges, power supplies, PID control step by step, and smooth motion profiles (rendered video)", "stop-on-the-mark")]),
        ],
    ),
    Category(
        "intro-ml", "Introduction to Machine Learning", "",
        "From estimating a distribution to reducing dimensions: the methods, why they work, and where they break.",
        [
            Chapter("ch1", "Chapter 1", "Introduction",
                    [V("an-algorithm-from-data", "An Algorithm From Data", "What machine learning is: association, classification, regression, unsupervised and reinforcement learning, its history, and what building it well asks (rendered video)", "an-algorithm-from-data")]),
            Chapter("ch2", "Chapter 2", "Supervised learning",
                    [V("between-s-and-g", "Between S and G", "Hypothesis classes, S, G and the margin, VC dimension, PAC learning, noise and Occam's razor, regression, inductive bias, model selection (rendered video)", "between-s-and-g")]),
            Chapter("ch3", "Chapter 3", "Bayesian decision theory",
                    [V("two-thirds-sure", "Two Thirds Sure", "Probability as unknown causes, Bayes' rule, losses and risks, the reject option, discriminant functions, association rules and Apriori (rendered video)", "two-thirds-sure")]),
            Chapter("ch4", "Chapter 4", "Parametric methods",
                    [V("as-likely-as-possible-video", "As Likely as Possible", "Likelihood, maximum likelihood for Bernoulli, multinomial and Gaussian, bias, variance and MSE, priors, MAP and Bayes' estimates (rendered video)", "parametric-methods/part1/remake"),
                     V("just-wiggly-enough-video", "Just Wiggly Enough", "Gaussian classifiers, regression as least squares, the bias/variance dilemma, cross-validation, ridge, AIC/BIC/MDL, Bayesian model choice (rendered video)", "parametric-methods/part2/remake")]),
            Chapter("ch5", "Chapter 5", "Multivariate methods",
                    [V("measured-in-ellipses", "Measured in Ellipses", "Mean vector and covariance, correlation, missing values, the multivariate normal and Mahalanobis distance, Gaussian classes from quadratic to nearest mean, RDA, discrete features, multiple regression (rendered video)", "measured-in-ellipses")]),
            Chapter("ch6", "Chapter 6", "Dimensionality reduction",
                    [V("keep-the-spread-video", "Keep the Spread", "Why fewer inputs, subset selection, and principal component analysis (rendered video)", "fewer-dimensions/part1/remake"),
                     V("hidden-causes-faithful-maps-video", "Hidden Causes, Faithful Maps", "Feature embedding, factor analysis, SVD and matrix factorization, multidimensional scaling (rendered video)", "fewer-dimensions/part2/remake"),
                     V("pull-apart-line-up-video", "Pull Apart, Line Up", "Linear discriminant analysis and canonical correlation analysis (rendered video)", "fewer-dimensions/part3/remake"),
                     V("follow-the-fold-video", "Follow the Fold", "Isomap, locally linear embedding, Laplacian eigenmaps and t-SNE (rendered video)", "fewer-dimensions/part4/remake")]),
            Chapter("ch7", "Chapter 7", "Clustering",
                    [V("two-ways-to-write-a-seven", "Two Ways to Write a Seven", "Mixture densities, k-means and vector quantization, expectation-maximization, mixtures of factor analyzers, clusters as features, spectral and hierarchical clustering, choosing k (rendered video)", "two-ways-to-write-a-seven")]),
            Chapter("ch8", "Chapter 8", "Nonparametric methods",
                    [V("ask-the-neighbours", "Ask the Neighbours", "Histograms, naive, kernel and k-nn density estimates, the curse of dimensionality, kernel and k-nn classifiers, condensed nearest neighbour, distance learning, outliers and the local outlier factor, smoothers, choosing the smoothing (rendered video)", "ask-the-neighbours")]),
            Chapter("ch9", "Chapter 9", "Decision trees",
                    [V("ask-split-repeat-video", "Ask, Split, Repeat", "Univariate trees, impurity and the best split, regression trees, and pruning (rendered video)", "split-by-split/part1/remake"),
                     V("branches-into-rules-video", "Branches Into Rules", "Rules from trees, learning rules by covering, and multivariate trees (rendered video)", "split-by-split/part2/remake")]),
            Chapter("ch10", "Chapter 10", "Linear discrimination",
                    [V("draw-the-line", "Draw the Line", "Likelihood- versus discriminant-based classification, the geometry of linear discriminants, one-against-the-rest and pairwise separation, basis functions, logit and sigmoid, gradient descent, logistic discrimination, softmax, multiple labels, learning to rank (rendered video)", "draw-the-line")]),
            Chapter("ch11", "Chapter 11", "Multilayer perceptrons",
                    [V("one-neuron-one-line-video", "One Neuron, One Line", "The perceptron, training it online, Boolean functions and why XOR needs a hidden layer (rendered video)", "multilayer-perceptrons/part1/remake"),
                     V("errors-flow-backward-video", "Errors Flow Backward", "Multilayer perceptrons, universal approximation, and backpropagation for regression and classification (rendered video)", "multilayer-perceptrons/part2/remake"),
                     V("what-the-middle-learns-video", "What the Middle Learns", "Overtraining, hidden representations, autoencoders and word2vec (rendered video)", "multilayer-perceptrons/part3/remake")]),
            Chapter("ch12", "Chapter 12", "Deep learning",
                    [V("long-and-thin", "Long and Thin", "Why deep, ReLU and initialization, backpropagation through many layers, momentum, adaptive rates and Adam, batch normalization, hints, weight decay and dropout (rendered video, part 1 of 2)", "long-and-thin/part1"),
                     V("built-for-the-data", "Built for the Data", "Convolution, padding and pooling, LeNet-5 and AlexNet, transfer and deconvolution, structure search, skip connections and gates, recurrent networks, LSTM and GRU, GANs, adversarial examples (rendered video, part 2 of 2)", "long-and-thin/part2")]),
            Chapter("ch13", "Chapter 13", "Local models",
                    [V("winner-takes-all-video", "Winner Takes All", "Online k-means, adaptive resonance theory and self-organizing maps (rendered video)", "patch-by-patch/part1/remake"),
                     V("a-bell-for-every-patch-video", "A Bell for Every Patch", "Radial basis function networks, rule-based knowledge, normalized and competitive basis functions (rendered video)", "patch-by-patch/part2/remake"),
                     V("ask-the-expert-video", "Ask the Expert", "Learning vector quantization, mixtures of experts, and hierarchical experts as soft decision trees (rendered video)", "patch-by-patch/part3/remake")]),
            Chapter("ch14", "Chapter 14", "Kernel machines",
                    [V("the-widest-margin", "The Widest Margin", "Linear support vector machines: the margin 2/‖w‖, the dual and the multipliers α, support vectors, the soft margin and hinge loss, C and ν (rendered video, part 1 of 3)", "the-widest-margin/part1"),
                     V("similar-enough", "Similar Enough", "The kernel trick: kernels as similarity, polynomial and Gaussian kernels, the XOR example, which kernels are valid, combining kernels, multiple kernel learning (rendered video, part 2 of 3)", "the-widest-margin/part2"),
                     V("one-recipe-five-jobs", "One Recipe, Five Jobs", "Multiclass machines, regression with the ε-tube, learning to rank, one-class outlier detection, metric learning with large margins, kernel PCA (rendered video, part 3 of 3)", "the-widest-margin/part3")]),
        ],
    ),
    Category(
        "ml-readings", "Machine Learning: Readings", "",
        "Papers on machine learning methods, explained from the ground up.",
        [
            Chapter("svm-hype", "Paper", "Support Vector Machines: Hype or Hallelujah?",
                    [V("few-points-decide", "Few Points Decide", "Support vector machines from the ground up: the widest gap, support vectors, the same answer from the pens' closest points, soft margins, kernels, training at scale, sparse, novelty and regression versions, results in faces, digits and genes, and the case for and against (rendered video)", "few-points-decide")]),
            Chapter("svm-tree-problems", "Problems", "Support vectors and decision trees, worked",
                    [V("pause-and-sort", "Pause and Sort", "Four worked problems, each shown first with a 4-second pause: the closest points of two hulls and the widest-gap line, an XOR kernel machine's vote at a new point, picking a tree's next split, and weighted entropy after a split (rendered video)", "pause-and-sort")]),
        ],
    ),
    Category(
        "programming-languages", "Programming Languages: Concepts and Constructs", "",
        "What programming languages are for, how a program reaches the machine, how a language's syntax is described, and how statements structure control flow.",
        [
            Chapter("ch1", "Chapter 1", "The role of programming languages",
                    [V("convenience-first", "Convenience First", "Machine code to Fortran, problems of scale, four paradigms, compilers and interpreters (rendered video)", "convenience-first")]),
            Chapter("ch2", "Chapter 2", "Language description: syntactic structure",
                    [V("the-easy-part", "The Easy Part", "Prefix, infix and postfix, abstract syntax trees, tokens, BNF, ambiguity, expression grammars, EBNF and syntax charts (rendered video)", "the-easy-part")]),
            Chapter("ch3", "Chapter 3", "Statements: structured programming",
                    [V("one-way-in", "One Way In, One Way Out", "Single-entry/single-exit statements, for and case, semicolons and closing keywords, break/continue/goto, invariants, proof rules, control flow in C (rendered video)", "one-way-in")]),
            Chapter("ch4", "Chapter 4", "Types: data representation",
                    [V("days-not-integers", "Days Are Not Integers", "Basic types, array layout and address arithmetic, records and variants, sets as bits, pointers and garbage, string tables in Pascal and C, type checking (rendered video)", "days-not-integers")]),
            Chapter("ch5", "Chapter 5", "Procedure activations",
                    [V("a-frame-for-every-call", "A Frame for Every Call", "Procedures, parameter passing (value, reference, value-result, name), lexical and dynamic scope, macros, nested scopes, activation records, the stack, C frames, tail calls, Pascal access links and displays (rendered video)", "a-frame-for-every-call")]),
            Chapter("ch6", "Chapter 6", "Groupings of data and operations",
                    [V("hide-what-will-change", "Hide What Will Change", "Procedures, modules and classes; interfaces and information hiding; data invariants; Pascal units and Modula-2 opaque types; C++ classes, constructors and destructors, access control, objects on the heap, templates, and how objects are implemented (rendered video)", "hide-what-will-change")]),
            Chapter("ch7", "Chapter 7", "Object-oriented programming",
                    [V("the-receiver-decides", "The Receiver Decides", "Objects and messages, classes and hierarchies, inheritance and overriding, extending by subclassing; C++ derived and public base classes, virtual functions, constructor order (rendered video, part 1 of 2)", "the-receiver-decides/part1"),
                     V("everything-is-an-object", "Everything Is an Object", "A prime sieve of C++ objects, subtypes; private base classes and the privacy principle; Smalltalk: everything an object, message syntax, blocks, self and super (rendered video, part 2 of 2)", "the-receiver-decides/part2")]),
            Chapter("ch8", "Chapter 8", "Elements of functional programming",
                    [V("turn-and-sew", "Turn and Sew", "Little Quilt (values, turn and sew, expressions, functions, let and val); types as values and operations, products, lists and functions; ML types and datatypes; recursion; innermost vs outermost evaluation and short circuits; lexical scope; type inference, structural equivalence, overloading, coercion, polymorphism (rendered video)", "turn-and-sew")]),
            Chapter("ch9", "Chapter 9", "Functional programming in a typed language",
                    [V("typed-and-sewn", "Typed and Sewn", "ML lists, append and reverse, winding and unwinding; declaring functions by cases and patterns; map, remove_if, reduce, anonymous functions; type inference and parametric polymorphism; datatypes, trees, symbolic differentiation; exceptions and handlers; Little Quilt implemented in ML (rendered video)", "typed-and-sewn")]),
            Chapter("ch10", "Chapter 10", "Functional programming with lists",
                    [V("car-cdr-cons", "Car, Cdr, Cons", "Scheme: prefix expressions, define and lambda, if and cond, let and let*, quoting; lists as trees, car, cdr, cons, dotted pairs; length, append, flatten, map, association lists; a symbolic differentiator and simplifier; cons cells, eq? vs equal?, free lists, reference counts, mark-sweep and copying collectors (rendered video)", "car-cdr-cons")]),
            Chapter("ch11", "Chapter 11", "Logic programming",
                    [V("logic-plus-control", "Logic Plus Control", "Algorithm = logic + control; relations and rules, Horn clauses, append both ways; Prolog facts, queries, unification, lists, arithmetic and negation as failure; binary trees, open lists and difference lists; substitutions, most general unifiers, the occurs check; depth-first search trees, goal and rule order, infinite loops; cuts, green and red, and not built from a cut (rendered video)", "logic-plus-control")]),
        ],
    ),
    # pl-readings: begin
    Category(
        "pl-readings", "Programming Languages: Readings", "",
        "Classic readings on programming languages: writing correct programs, type classes, Standard ML in the core and in the large, and worked problems on scope, types and search.",
        [
            Chapter("bentley", "Paper", "Writing correct programs (Bentley)",
                    [V("ten-percent-right", "Ten Percent Right", "Binary search, which most professional programmers get wrong; writing it from an invariant, the L/U range, termination; proof by assertions, testing, principles and the role of verification; the coffee can and the overflow found decades later (rendered video)", "ten-percent-right")]),
            Chapter("type-classes", "Paper", "Making ad hoc polymorphism less ad hoc (Wadler and Blott)",
                    [V("pass-the-dictionary", "Pass the Dictionary", "Ad hoc versus parametric polymorphism; type classes and instances; translating them by passing dictionaries; equality defined once; subclasses; open ends; the inference rules made precise (rendered video)", "pass-the-dictionary")]),
            Chapter("tofte", "Paper", "Four lectures on Standard ML (Tofte)",
                    [V("heaps-of-anything", "Heaps of Anything", "The Standard ML core language by way of a heap: values, datatypes, pattern matching, exceptions; structures and signatures; functors that build a heap of any ordered item (rendered video, part 1 of 4)", "ml-in-the-large/part1"),
                     V("signatures-first", "Signatures First", "Sketching a system with signatures; one structure, different views; functors closing the gaps; substructures; sharing; building the system; style (rendered video, part 2 of 4)", "ml-in-the-large/part2"),
                     V("same-name-same-type", "Same Name, Same Type", "Type names and why sharing matters; decorating structures and signatures with names; instances and signature matching; signature constraints; decorating functors and functors with arguments (rendered video, part 3 of 4)", "ml-in-the-large/part3"),
                     V("a-small-ml-in-ml", "A Small ML in ML", "An interpreter for a tiny ML built from functors; four versions of its type checker: the bare checker, lists, type variables and unification, new types behind the same signatures, variables and let-polymorphism (rendered video, part 4 of 4)", "ml-in-the-large/part4")]),
            Chapter("harper", "Paper", "Introduction to Standard ML (Harper)",
                    [V("every-phrase-has-a-type", "Every Phrase Has a Type", "Talking to ML: every phrase has a value and a type; basic types; tuples, lists and records; bindings and environments; patterns (rendered video, part 1 of 5)", "standard-issue/part1"),
                     V("functions-are-values", "Functions Are Values", "Applying and defining functions; clauses, lists and the most general type; higher-order functions; three worked problems; polymorphism and overloading (rendered video, part 2 of 5)", "standard-issue/part2"),
                     V("types-of-your-own", "Types of Your Own", "Naming types and declaring new ones; recursive and parametric datatypes; abstract types; exceptions and backtracking with them; references; streams (rendered video, part 3 of 5)", "standard-issue/part3"),
                     V("a-structure-is-an-environment", "A Structure Is an Environment", "Structures; signatures and matching; types in signatures; dependence and substructures (rendered video, part 4 of 5)", "standard-issue/part4"),
                     V("functors-do-the-linking", "Functors Do the Linking", "Abstractions and opaque signatures; functors; the modules system in practice: sharing and separate building; talking to the world with streams (rendered video, part 5 of 5)", "standard-issue/part5")]),
            Chapter("problems", "Topic", "Worked problems: scope, types, continuations and search", [],
                    [V("names-cells-and-frames", "Names, Cells and Frames", "Worked problems: parameter passing, static and dynamic scope, frames that outlive their calls, what pointers break, aliases (rendered video, part 1 of 3)", "pause-and-trace/part1"),
                     V("what-types-promise", "What Types Promise", "Worked problems: type safety, when two types are the same, principal types, the type of accumulate, a list that holds anything (rendered video, part 2 of 3)", "pause-and-trace/part2"),
                     V("loops-continuations-and-search", "Loops, Continuations and Search", "Worked problems: a loop from an invariant, tail calls by continuations, summing a tree with a continuation, Prolog patterns, lists and search (rendered video, part 3 of 3)", "pause-and-trace/part3")]),
            Chapter("problems-build", "Topic", "Worked problems: invariants, trees in C, parameters and links", [],
                    [V("smaller-to-the-left", "Smaller to the Left", "Worked problems: building a partition loop from its invariant, the four proof steps, a trace, termination by a variant, and the off-by-one that still passes the postcondition (rendered video, part 1 of 3)", "pause-and-build/part1"),
                     V("one-tree-every-type", "One Tree, Every Type", "Worked problems: binary search trees in C three ways: an integer tree with the relations passed in and a path-copying insert, a union tree for integers or strings, a void * tree for anything, and a critique of all three (rendered video, part 2 of 3)", "pause-and-build/part2"),
                     V("follow-the-links", "Follow the Links", "Worked problems: one fragment, four results under value, reference, value-result and name; activation records with control and access links, hop counts and address pairs; the same program with a display (rendered video, part 3 of 3)", "pause-and-build/part3")]),
            Chapter("ml-prolog-problems", "Topic", "Worked problems: ML and Prolog", [],
                    [V("pause-and-encode", "Pause and Encode", "Six worked ML problems, each shown first with a 4-second pause: a search tree for any item, what its types promise against C's void pointer, logic as a datatype with a tautology checker, while and repeat loops as functions, Fibonacci in continuation-passing style, and a search-tree functor behind a signature (rendered video)", "pause-and-encode"),
                     V("pause-and-backtrack", "Pause and Backtrack", "Four worked Prolog problems, each shown first with a 4-second pause: list queries using only append, permute and evenLength, search trees for the same goals in two orders, and cliques by generate and test (rendered video)", "pause-and-backtrack")]),
        ],
    ),
    # pl-readings: end
    Category(
        "rust-book", "The Rust Programming Language", "",
        "Rust from the first install to a tested command line program: Cargo, a first program, the core language, ownership and borrowing, structs and methods, enums and pattern matching, packages, crates and modules, common collections, error handling, generics, traits and lifetimes, automated tests, a small grep, closures and iterators, Cargo and crates.io, smart pointers, fearless concurrency, async and await, object-oriented features, patterns, advanced features, a multithreaded web server, and the appendices: derivable traits, tools and editions.",
        [
            Chapter("ch1", "Chapter 1", "Getting started",
                    [V("one-command-away-video", "One Command Away", "rustup, Hello world with rustc, the anatomy of a program, and Cargo: new, build, run, check, release (rendered video)", "one-command-away/part1/remake")]),
            Chapter("ch2", "Chapter 2", "A guessing game",
                    [V("a-line-and-a-crate-video", "A Line and a Crate", "Reading a line, mutable variables, Result and expect, and adding the rand crate (rendered video)", "a-number-to-guess/part1/remake"),
                     V("too-big-too-small-video", "Too Big, Too Small", "A secret number, match and Ordering, parsing and shadowing, loop, and handling bad input (rendered video)", "a-number-to-guess/part2/remake")]),
            Chapter("ch3", "Chapter 3", "Common programming concepts",
                    [V("bound-to-a-name-video", "Bound to a Name", "Variables and mutability, constants, shadowing, scalar and compound types, overflow (rendered video)", "common-ground/part1/remake"),
                     V("the-last-line-returns-video", "The Last Line Returns", "Functions, statements and expressions, return values, comments, if, loop, while and for (rendered video)", "common-ground/part2/remake")]),
            Chapter("ch4", "Chapter 4", "Understanding ownership",
                    [V("one-owner-at-a-time-video", "One Owner at a Time", "Stack and heap, the ownership rules, String, move, clone and Copy, ownership and functions (rendered video)", "who-owns-this/part1/remake"),
                     V("borrow-dont-take-video", "Borrow, Don't Take", "References and borrowing, mutable references and their rules, dangling references (rendered video)", "who-owns-this/part2/remake"),
                     V("a-window-not-a-copy-video", "A Window, Not a Copy", "Slices and string slices, and how they keep data and index in step (rendered video)", "who-owns-this/part3/remake")]),
            Chapter("ch5", "Chapter 5", "Using structs",
                    [V("name-the-parts-video", "Name the Parts", "Defining and building structs, shorthand and update syntax, tuple and unit-like structs, owned fields (rendered video)", "name-the-parts/part1/remake"),
                     V("print-it-then-teach-it-video", "Print It, Then Teach It", "The rectangles program, derive(Debug) and dbg!, methods, &self, associated functions (rendered video)", "name-the-parts/part2/remake")]),
            Chapter("ch6", "Chapter 6", "Enums and pattern matching",
                    [V("one-of-these", "One of These", "Enums and their variants, data inside variants, IpAddr, the Message enum and methods on enums, Option<T> instead of null (rendered video, part 1 of 2)", "one-of-these/part1"),
                     V("every-case-covered", "Every Case Covered", "match and its arms, patterns that bind, matching Option, exhaustive matches, catch-alls and _, if let, let...else (rendered video, part 2 of 2)", "one-of-these/part2")]),
            Chapter("ch7", "Chapter 7", "Packages, crates and modules",
                    [V("private-by-default", "Private by Default", "Packages and crates, the module tree, absolute and relative paths, privacy and pub, super, public structs and enums (rendered video, part 1 of 2)", "a-place-for-everything/part1"),
                     V("short-names-same-tree", "Short Names, Same Tree", "use and its scope, idiomatic paths, as, pub use, external crates and std, nested and glob imports, modules in their own files (rendered video, part 2 of 2)", "a-place-for-everything/part2")]),
            Chapter("ch8", "Chapter 8", "Common collections",
                    [V("room-to-grow", "Room to Grow", "Vectors: creating, updating, reading with indexing and get, iterating, enums for many kinds; String, its UTF-8 bytes, push_str, + and format! (rendered video, part 1 of 2)", "room-to-grow/part1"),
                     V("not-by-index", "Not by Index", "Why strings refuse indexing: bytes, scalar values and grapheme clusters, slicing and iterating; hash maps, ownership of keys and values, and updating (rendered video, part 2 of 2)", "room-to-grow/part2")]),
            Chapter("ch9", "Chapter 9", "Error handling",
                    [V("crash-and-burn", "Crash and Burn", "Recoverable and unrecoverable errors, panic! and backtraces, reading past the end, Result, matching on different errors, unwrap and expect (rendered video, part 1 of 2)", "crash-and-burn/part1"),
                     V("pass-it-up", "Pass It Up", "Propagating errors, the ? operator and where it works, main returning Result, when to panic, guidelines, and a type that checks itself (rendered video, part 2 of 2)", "crash-and-burn/part2")]),
            Chapter("ch10", "Chapter 10", "Generics, traits and lifetimes",
                    [V("fill-in-the-type", "Fill In the Type", "Removing duplication with a function, then with a type parameter; generic functions, structs, enums and methods, and monomorphization (rendered video, part 1 of 3)", "fill-in-the-type/part1"),
                     V("can-it-do-that", "Can It Do That?", "Defining and implementing traits, the orphan rule, default methods, trait bounds and where, impl Trait, conditional and blanket implementations (rendered video, part 2 of 3)", "fill-in-the-type/part2"),
                     V("long-enough-to-borrow", "Long Enough to Borrow", "Dangling references and the borrow checker, lifetime annotations in functions, structs and methods, the elision rules, 'static (rendered video, part 3 of 3)", "fill-in-the-type/part3")]),
            Chapter("ch11", "Chapter 11", "Automated tests",
                    [V("say-what-you-expect", "Say What You Expect", "The anatomy of a test, assert!, assert_eq! and assert_ne!, custom messages, should_panic, and tests that return Result (rendered video, part 1 of 2)", "say-what-you-expect/part1"),
                     V("which-tests-and-where", "Which Tests, and Where", "Running tests in parallel or in turn, showing output, filtering and ignoring; unit tests, cfg(test), integration tests and shared helpers (rendered video, part 2 of 2)", "say-what-you-expect/part2")]),
            Chapter("ch12", "Chapter 12", "A command line program",
                    [V("too-much-in-main", "Too Much in Main", "minigrep: reading arguments and a file, then refactoring into Config, build, run and a library, with real error handling (rendered video, part 1 of 2)", "too-much-in-main/part1"),
                     V("red-first", "Red First", "minigrep: writing search test-first, case-insensitive search from an environment variable, and errors on standard error (rendered video, part 2 of 2)", "too-much-in-main/part2")]),
            Chapter("ch13", "Chapter 13", "Closures and iterators",
                    [V("carry-it-with-you", "Carry It With You", "Closures: unwrap_or_else and the closure you pass it, type inference, capturing by borrow, mutable borrow or move, move and threads, FnOnce, FnMut and Fn, sort_by_key (rendered video, part 1 of 2)", "carry-it-with-you/part1"),
                     V("nothing-until-you-ask", "Nothing Until You Ask", "Iterators: lazy until consumed, the Iterator trait and next, iter, iter_mut and into_iter, consuming and adapting methods, collect, closures that capture, minigrep rewritten, and zero-cost abstraction (rendered video, part 2 of 2)", "carry-it-with-you/part2")]),
            Chapter("ch14", "Chapter 14", "Cargo and crates.io",
                    [V("pressed-for-good", "Pressed for Good", "Release profiles and opt-level, documentation comments that run as tests, the //! front page, pub use, an account and a key, metadata, publishing, versions that stay for good, and yanking (rendered video, part 1 of 2)", "pressed-for-good/part1"),
                     V("under-one-roof", "Under One Roof", "Workspaces: one target and one Cargo.lock, members, path dependencies, running and testing one package with -p, a shared external crate, cargo install and ~/.cargo/bin, and your own cargo subcommands (rendered video, part 2 of 2)", "pressed-for-good/part2")]),
            Chapter("ch15", "Chapter 15", "Smart pointers",
                    [V("more-than-an-address", "More Than an Address", "Pointers and references, Box and the heap, the three reasons to box, a recursive cons list and why it has infinite size, the star operator on boxes, building MyBox, implementing Deref, deref coercion and DerefMut (rendered video, part 1 of 3)", "more-than-an-address/part1"),
                     V("the-last-one-out", "The Last One Out", "Cleanup at the end of scope, the Drop trait and drop order, why you can't call the drop method and what the drop function does instead, Rc for more than one owner, sharing one list between two others, Rc::clone and strong_count (rendered video, part 2 of 3)", "more-than-an-address/part2"),
                     V("changed-from-the-inside", "Changed from the Inside", "Borrowing rules checked while the program runs, RefCell and interior mutability, a mock object that records messages, borrow and borrow_mut, Rc<RefCell<T>> for shared data that can change, reference cycles and leaks, and Weak pointers for a tree with parents (rendered video, part 3 of 3)", "more-than-an-address/part3")]),
            Chapter("ch16", "Chapter 16", "Fearless concurrency",
                    [V("sent-and-gone", "Sent and Gone", "Processes and threads, race conditions and deadlocks, thread::spawn and the order nobody promises, join handles and where to join, move closures, channels with a transmitter and a receiver, send taking ownership, many messages and many senders (rendered video, part 1 of 2)", "the-key-comes-back/part1"),
                     V("the-key-comes-back", "The Key Comes Back", "Mutex<T> and its lock, the guard that gives the lock back, poisoning, ten threads and one counter, why Rc fails and Arc works, deadlocks and agreeing on an order, and the Send and Sync traits (rendered video, part 2 of 2)", "the-key-comes-back/part2")]),
            Chapter("ch17", "Chapter 17", "Async and await",
                    [V("while-you-wait", "While You Wait", "CPU-bound and I/O-bound work, concurrency against parallelism, futures, async and await, a first async program that fetches a page title, why futures are lazy, who runs a future, and join and select for two at once (rendered video, part 1 of 3)", "while-you-wait/part1"),
                     V("whose-turn-is-it", "Whose Turn Is It?", "Spawning a task against joining two futures, fairness and run order, an async channel with while let, why the channel never closed and async move, several senders, futures that never give way, yield_now, and a timeout built from select (rendered video, part 2 of 3)", "while-you-wait/part2"),
                     V("ask-again-later", "Ask Again Later", "The Future trait and poll, Ready and Pending, a list of futures and dyn Future, why join_all asks for Unpin, what pinning means and why moving a future could break it, Box::pin and the pin! macro, streams and StreamExt, and how futures, tasks and threads fit together (rendered video, part 3 of 3)", "while-you-wait/part3")]),
            Chapter("ch18", "Chapter 18", "Object-oriented features",
                    [V("each-in-its-own-way", "Each in Its Own Way", "What makes a language object-oriented, objects holding data and behaviour, hiding the insides with pub, why Rust has no inheritance, polymorphism with generics and bounds, trait objects and Box<dyn Draw>, a GUI screen of mixed components, dynamic dispatch, and what a trait object hides (rendered video, part 1 of 2)", "each-in-its-own-way/part1"),
                     V("not-until-its-ready", "Not Until It's Ready", "A blog post workflow built with the state pattern: draft, review and published states as trait objects, self: Box<Self>, what it costs when states know about each other, and the same workflow with states as types that the compiler checks (rendered video, part 2 of 2)", "each-in-its-own-way/part2")]),
            Chapter("ch19", "Chapter 19", "Patterns and matching",
                    [V("every-let-is-a-pattern", "Every Let Is a Pattern", "Patterns in Rust, where they go (match arms, let, if let, while let, for loops, parameters), refutable and irrefutable patterns, let...else, literals, names and shadowing, or-patterns, ranges, and exhaustiveness (rendered video, part 1 of 2)", "every-let-is-a-pattern/part1"),
                     V("take-it-apart", "Take It Apart", "Destructuring structs, enums, nested values and tuples with patterns, ignoring parts with _, _name and .., match guards and their effect on exhaustiveness, and binding with @ (rendered video, part 2 of 2)", "every-let-is-a-pattern/part2")]),
            Chapter("ch20", "Chapter 20", "Advanced features",
                    [V("your-word-for-it", "Your Word for It", "Unsafe Rust's five powers, raw pointers, unsafe functions and a safe split_at_mut, soundness, extern and FFI, no_mangle, mutable statics and SAFETY comments, unsafe traits Send and Sync, unions, and Miri (rendered video, part 1 of 4)", "your-word-for-it/part1"),
                     V("say-which-one", "Say Which One", "Associated types, operator overloading and default type parameters, methods with the same name and fully qualified syntax, supertraits, and the newtype pattern and the orphan rule (rendered video, part 2 of 4)", "your-word-for-it/part2"),
                     V("behind-a-pointer", "Behind a Pointer", "Newtypes for units and for hiding the insides, type aliases, the never type, dynamically sized types and Sized, function pointers, and returning closures with impl Fn and Box<dyn Fn> (rendered video, part 3 of 4)", "your-word-for-it/part3"),
                     V("code-that-writes-code", "Code That Writes Code", "Macros against functions, declarative macros with macro_rules! and a small vec!, procedural macros and token streams, a custom derive with syn and quote, stringify!, and attribute-like and function-like macros (rendered video, part 4 of 4)", "your-word-for-it/part4")]),
            Chapter("ch21", "Chapter 21", "A multithreaded web server",
                    [V("one-request-at-a-time", "One Request at a Time", "A single-threaded Rust web server from raw bytes, TCP and HTTP, binding 127.0.0.1:7878, reading the request line with BufReader, status lines and CRLF, Content-Length, serving hello.html and a 404 page, and why one slow request makes everyone wait (rendered video, part 1 of 3)", "one-request-at-a-time/part1"),
                     V("next-please", "Next, Please", "Turning the single-threaded web server into a thread pool, a thread per request and why it fails, writing the ThreadPool API first and letting compiler errors drive it, FnOnce, Send and 'static bounds, workers with JoinHandles, jobs sent down an mpsc channel behind Arc and Mutex, and four requests served at once (rendered video, part 2 of 3)", "one-request-at-a-time/part2"),
                     V("when-to-let-go", "When to Let Go", "Shutting down the thread pool cleanly, why while let holds the lock too long, implementing Drop for ThreadPool, Option and take to join worker threads, why joining alone hangs, dropping the sender to close the channel, workers breaking out on a receive error, and graceful shutdown compared with Ctrl-C (rendered video, part 3 of 3)", "one-request-at-a-time/part3")]),
            Chapter("appendices", "Appendices", "Derivable traits, tools and editions",
                    [V("field-by-field", "Field by Field", "The derivable standard traits, Debug and {:?}, PartialEq and Eq with NaN, PartialOrd and Ord comparing field by field, Clone versus Copy, Hash for map keys, Default and #[default], and which uses ask for which trait (rendered video, part 1 of 2)", "field-by-field/part1"),
                     V("old-code-new-compiler", "Old Code, New Compiler", "rustfmt and cargo fmt --check, cargo fix and --allow-dirty, a Clippy lint, rust-analyzer and the Language Server Protocol, editions and the edition key, keywords and raw identifiers, cargo fix --edition, crates of different editions linking together, and rand's r#gen (rendered video, part 2 of 2)", "field-by-field/part2")]),
        ],
    ),
    Category(
        "rust-atomics", "Rust Atomics and Locks", "",
        "Concurrency in Rust from the ground up: threads, scopes, Arc and Send and Sync, mutexes and condition variables, then atomic operations, the memory model that says what happens before what, a spin lock, channels and an Arc built from them, what the processor does underneath, the operating system's own sleep and wake, locks built on them, and ideas for more.",
        [
            Chapter("ch1", "Chapter 1", "Basics of Rust concurrency",
                    [V("share-without-racing", "Share Without Racing", "Spawning and joining threads, scoped threads and the leak that shaped them, statics, leaking and Arc, borrowing rules and undefined behaviour, interior mutability, Send and Sync, mutexes and poisoning, reader-writer locks, thread parking and condition variables (rendered video)", "rust-atomics/part1")]),
            Chapter("ch2", "Chapter 2", "Atomics",
                    [V("all-or-nothing", "All or Nothing", "Atomic load and store, a stop flag, progress reporting and lazy initialization, fetch-and-modify and the overflow trap in an ID allocator, compare and exchange, the ABA problem, weak versus strong, and a key made once (rendered video)", "rust-atomics/part2")]),
            Chapter("ch3", "Chapter 3", "Memory ordering",
                    [V("happens-before", "Happens Before", "Reordering by compiler and processor, the memory model and happens-before, relaxed and the single history of each variable, release and acquire, a lock and lazy initialization built from them, consume, SeqCst, fences, and six myths (rendered video)", "rust-atomics/part3")]),
            Chapter("ch4", "Chapter 4", "Building our own spin lock",
                    [V("spinning-in-place", "Spinning in Place", "Spinning against sleeping and what a waiting thread costs, a lock from one atomic boolean and swap, why look-then-set loses counts, spin_loop, acquire and release, holding the data in an UnsafeCell, the unsafe Sync promise and why Send is enough, the lifetime you can't write, and a guard with Deref, DerefMut and Drop (rendered video)", "rust-atomics/part4")]),
            Chapter("ch5", "Chapter 5", "Building our own channels",
                    [V("send-it-once", "Send It Once", "A channel as a queue behind a mutex and condition variable, a one-shot channel from an unsafe cell and a ready flag, release and acquire on the flag, what misuse costs, panicking instead of undefined behaviour, a sender and receiver as types, borrowing instead of an Arc, and blocking with park and unpark (rendered video)", "rust-atomics/part5")]),
            Chapter("ch6", "Chapter 6", "Building our own \"Arc\"",
                    [V("counted-out", "Counted Out", "An Arc built from a pointer and an atomic counter, Send and Sync for it, cloning with relaxed and the overflow guard, dropping with release and an acquire fence, a test that counts drops, get_mut for one owner, weak pointers and upgrade, cycles in trees, and an optimized Arc with two counters and a locked get_mut (rendered video)", "rust-atomics/part6")]),
            Chapter("ch7", "Chapter 7", "Understanding the processor",
                    [V("two-letters-short", "Two Letters Short", "The machine's own words on x86-64 and ARM64, load and store, read-modify-write with the lock prefix, load-linked and store-conditional, compare-and-exchange loops, caches and cache lines, coherence and MESI, false sharing and alignment, reordering, how each memory ordering compiles, fences, and an experiment with a lock that uses the wrong orderings (rendered video)", "rust-atomics/part7")]),
            Chapter("ch8", "Chapter 8", "Operating system primitives",
                    [V("sleep-on-it", "Sleep on It", "Asking the kernel to put a thread to sleep, system calls and the system's libraries, the pthread mutex and its kinds, why a pthread lock can't move, the futex and its wait and wake, the lost wake-up it prevents, the other futex operations (bitsets, requeue, wake-op, priority inheritance), macOS's pthread locks and os_unfair_lock, and Windows's heavyweight objects, critical sections, slim reader-writer locks and WaitOnAddress (rendered video)", "rust-atomics/part8")]),
            Chapter("ch9", "Chapter 9", "Building our own locks",
                    [V("someone-is-waiting", "Someone Is Waiting", "Wait and wake on an atomic, a mutex that sleeps, a third state so unlocking only wakes when someone is waiting, spinning a little first, a condition variable from a counter, avoiding needless wake calls, the thundering herd and requeue, and a reader-writer lock that keeps writers from starving, with every version measured (rendered video)", "rust-atomics/part9")]),
            Chapter("ch10", "Chapter 10", "Ideas and inspiration",
                    [V("yours-to-build", "Yours to Build", "A semaphore, read-copy-update and what to do with the old copy, a lock-free linked list and why removing is hard, queue-based locks, parking-lot locks with one global table, and the sequence lock that readers never block (rendered video)", "rust-atomics/part10")]),
            # rust-atomics: end
        ],
    ),
    Category(
        "verifying-software", "Verifying Software", "",
        "How programs are checked, a paper on checking chatbots, the IronOxide kernel, proof coverage for Verus, schema inference with a proven core, and how SPARK compares with other verifiers.",
        [
            Chapter("ways-to-verify", "Topic", "Ways to verify programs",
                    [V("three-ways-to-trust-code-video", "Three Ways to Trust Code", "Model checkers vs deductive verifiers vs proof assistants (rendered video)", "proving-programs/remake")]),
            Chapter("arc-paper", "Paper", "Automated Reasoning checks (the ARc paper)",
                    [V("checking-the-chatbot-video", "Checking the Chatbot", "The ARc paper, arXiv 2511.09008 v2 (rendered video)", "checking-the-chatbot/remake")]),
            Chapter("ironoxide", "Project", "The IronOxide kernel",
                    [V("never-late-video", "Never Late", "A Ravenscar-style Rust kernel for Cortex-M4 that can show it meets every deadline (rendered video)", "never-late/remake"),
                     V("checked-twice-video", "Checked Twice", "What IronOxide proves, and what its hardware rig tests (rendered video)", "checked-twice/remake"),
                     V("inside-ironoxide", "Inside IronOxide", "Every component, the build pipeline, and the full tutorial, with animated diagrams (rendered video, 1 h 41 min)", "inside-ironoxide"),
                     V("never-twice", "Never Twice", "116 defects found while building IronOxide: how each was found, how it was fixed, and what stops it coming back (rendered video)", "never-twice")]),
            Chapter("verus-cov", "Project", "Proof coverage for Verus",
                    [V("switch-it-off", "Switch It Off", "verus-cov as built: switches in the query, three checks per goal, statuses, vacuity and trust, replaceable elements, workspaces, cost and determinism, how it was built (rendered video)", "switch-it-off")]),
            Chapter("evc", "Project", "Requirement coverage for Verus",
                    [V("nobody-promised-that", "Nobody Promised That", "evc: do a crate's verified contracts guarantee its written requirements? Formulas, bindings, a sealed harness, nine verdicts, tests of the tester, an honest score and approvals tied to text (rendered video)", "nobody-promised-that")]),
            Chapter("jsinfer", "Project", "JSON Schema inference with a proven core",
                    [V("free-to-be-wrong", "Free to Be Wrong", "jsinfer: choosing a schema by description length, leave-one-out bounds, records and maps, lists and tuples, one decision order, learned models, a Dafny-proven Kernel that checks the search, the soundness loop, certificates, explanations, and what is still planned (rendered video)", "free-to-be-wrong")]),
            Chapter("spark-compared", "Topic", "SPARK against other verifiers",
                    [V("no-ranking-yet", "No Ranking Yet", "What the evidence says about SPARK against Frama-C, the SMT solvers, C and Rust on speed, proof effort, AI-written proofs, design and ownership, and the same-program benchmark nobody has run (rendered video)", "no-ranking-yet")]),
        ],
    ),
    Category(
        "ravenscar", "SPARK Ravenscar", "",
        "Concurrent SPARK: the Ravenscar profile and RavenSPARK, from what can go wrong through tasks, protected objects, interrupts and whole-program flow analysis to a worked stopwatch.",
        [
            Chapter("why", "Overview", "Why Ravenscar and RavenSPARK",
                    [V("fixed-tasks-fixed-rules", "Fixed Tasks, Fixed Rules", "What the Ravenscar profile allows, the errors it still leaves, and how RavenSPARK rules each one out before the program runs (rendered video)", "fixed-tasks-fixed-rules")]),
            Chapter("environment", "Setup", "The profile switch, packages, pragmas and annotations",
                    [V("said-up-front", "Said Up Front", "The ravenscar profile switch, Ada.Real_Time and suspension objects, priorities, interrupts, Atomic, and the six properties every check reads from specifications (rendered video)", "said-up-front")]),
            Chapter("tasks", "Tasks", "Tasks, delays and start-up",
                    [V("until-the-next-tick", "Until the Next Tick", "delay until, declaring blocking, task types and objects, the plain loop, a task's own state, periodic and sporadic tasks, and an epoch for start-up (rendered video)", "until-the-next-tick")]),
            Chapter("protected", "Protected", "Protected objects",
                    [V("one-at-a-time", "One at a Time", "Declaring protected types and objects, one entry with a Boolean barrier, the second annotation inside the body, no waiting inside, ceilings, calling from outside, and a stack built for sharing (rendered video)", "one-at-a-time")]),
            Chapter("interrupts", "Interrupts", "Interrupts and other shared state",
                    [V("owned-by-one", "Owned by One", "Interrupt handlers and their sources, state owned by one protected object, suspension objects, Atomic variables, and polled and interrupt-driven ports (rendered video)", "owned-by-one")]),
            Chapter("flow", "Flow", "Flow analysis of the whole program",
                    [V("read-twice-different-answer", "Read Twice, Different Answer", "The main program's map of the whole program, shared variables as fresh inputs, writing once, checking every task together, and what can still be proved (rendered video)", "read-twice-different-answer")]),
            Chapter("stopwatch", "Example", "A worked example: the stopwatch",
                    [V("start-stop-reset", "Start, Stop, Reset", "A stopwatch in RavenSPARK: four packages, three interrupt handlers, a suspension object, a display that owns its port, why thirty-one, and the race flow analysis can't see (rendered video)", "start-stop-reset")]),
            Chapter("jorvik", "Jorvik", "The looser profile: Jorvik",
                    [V("same-clock-fewer-rules", "Same Clock, Fewer Rules", "The Jorvik tasking profile: the Ravenscar rules it lifts (entries, queues, barriers, relative delays, heap, calendar), the one it adds, what stays, and which to pick (rendered video)", "same-clock-fewer-rules")]),
        ],
    ),
    Category(
        "rtic", "RTIC", "",
        "RTIC, the Rust framework that lets the interrupt controller do the scheduling: ceilings, the app module, tasks, resources, channels and time, and other chips.",
        [
            Chapter("part1", "Model", "How the hardware schedules",
                    [V("the-interrupt-controller-schedules", "The Interrupt Controller Schedules", "Kernel or no kernel, resource and system ceilings, the Stack Resource Policy matched to the NVIC's own rules, BASEPRI, nested locks, one stack, and where async fits (rendered video)", "rtic-guide/part1")]),
            Chapter("part2", "App", "The app module, init, idle and hardware tasks",
                    [V("one-module-whole-system", "One Module, Whole System", "Starting a project, the app attribute and module, init with interrupts disabled, idle and sleeping, hardware tasks bound to interrupts with one app's output worked out, and the smallest complete app (rendered video)", "rtic-guide/part2")]),
            Chapter("part3", "Tasks", "Software tasks and dispatchers",
                    [V("spawn-and-await", "Spawn and Await", "Async software tasks, the spare interrupts that dispatch them, spawn and when it says no, arguments, tasks that never end, priority zero, and tasks spawned from their own executor (rendered video)", "rtic-guide/part3")]),
            Chapter("part4", "Resources", "Local and shared resources",
                    [V("lock-to-the-ceiling", "Lock to the Ceiling", "Local resources, shared resources behind a lock that raises the priority to a ceiling, a lock traced step by step, several locks at once, read-only and lock-free sharing, destructuring, and a queue split between two tasks (rendered video)", "rtic-guide/part4")]),
            Chapter("part5", "Time", "Channels, delays and timeouts",
                    [V("send-wait-time-out", "Send, Wait, Time Out", "Channels between tasks and what happens when they fill or close, try-send and try-receive, monotonic clocks, delays and timeouts, the timer queue and counter wrap, and memory pools for big messages (rendered video)", "rtic-guide/part5")]),
            Chapter("part6", "Targets", "Other chips and versions",
                    [V("other-chips-other-versions", "Other Chips, Other Versions", "Locks with and without BASEPRI, source masking step by step, RISC-V backends, reading the generated code, RTIC beside an RTOS and Embassy, and moving from version 1 to 2 with a worked blinky (rendered video)", "rtic-guide/part6")]),
            # rtic: end
        ],
    ),
    Category(
        "algorithms", "Introduction to Algorithms", "",
        "What an algorithm is and why the method matters as much as the machine, insertion sort and merge sort proved correct and counted, and the notation for growth: Θ, O, Ω and the standard functions ranked from slowest to fastest.",
        [
            Chapter("ch1", "Chapter 1", "The role of algorithms in computing",
                    [V("the-slower-computer-wins", "The Slower Computer Wins", "Algorithms, instances and correctness, where algorithms work, many candidates and few answers, hard problems, n against log n, and algorithms as a technology (rendered video, Manim)", "the-slower-computer-wins/remake")]),
            Chapter("ch2", "Chapter 2", "Getting started",
                    [V("sorted-so-far", "Sorted So Far", "Insertion sort, its loop invariant, pseudocode conventions, the RAM model, counting the steps, best, worst and average case, and order of growth (rendered video, Manim)", "sorted-so-far/part1/remake"),
                     V("cut-the-deck", "Cut the Deck", "Divide and conquer, merging with sentinels, merge sort and its recurrence, the recursion tree, other sorts and searches, small leaves, and counting inversions (rendered video, Manim)", "sorted-so-far/part2/remake")]),
            Chapter("ch3", "Chapter 3", "Growth of functions",
                    [V("between-two-curves", "Between Two Curves", "Θ as a sandwich between two multiples of g, O as a ceiling and Ω as a floor, asymptotic notation inside formulas, little-o and little-ω, and which properties hold (rendered video, Manim)", "between-two-curves/part1/remake"),
                     V("a-rung-for-every-function", "A Rung for Every Function", "Floors and ceilings, modular arithmetic, polynomials and exponentials, logarithms, factorials and Stirling, the iterated logarithm, Fibonacci and the golden ratio, and ranking functions by growth (rendered video, Manim)", "between-two-curves/part2/remake")]),
        ],
    ),
]


def shown_categories() -> list[Category]:
    return [c for c in CATEGORIES if c.shown_chapters]


def find_video(slug: str) -> tuple[Category, Chapter, Video] | None:
    for cat in CATEGORIES:
        for ch in cat.chapters:
            for v in ch.videos + ch.problem_sets:
                if v.slug == slug:
                    return cat, ch, v
    return None


def fmt_hours(seconds: float) -> str:
    m = round(seconds / 60)
    return f"{m // 60} h {m % 60:02d} min" if m >= 60 else f"{m} min"
