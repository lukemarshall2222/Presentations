"""The viewer's shelves: Books, Papers and Documentation, built from catalog.py.

catalog.py stays the one place where videos are added. This module only decides where each
catalog category (or, for mixed categories, each chapter) is shown:

- Books: a book holds chapters, and a chapter holds videos.
- Papers: each paper holds its videos directly.
- Documentation: each piece of documentation holds its videos directly (in catalog order).

A category not listed below is placed by its chapter labels: all "Chapter …" means a book,
anything else means documentation. So a new category shows up somewhere even before it is
given an icon here.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from functools import cached_property

import catalog

SHELVES = {
    "books": ("Books", "Textbooks, chapter by chapter"),
    "papers": ("Papers", "Research papers and classic readings"),
    "docs": ("Documentation", "Tools, guides and projects"),
}

# Books: catalog category -> icon. Extra chapters from other categories follow (worked problems).
BOOKS = {
    "type-theory": "lambda",
    "multivariable-calculus": "surface",
    "autonomous-systems": "drone",
    "embedded-robotics": "robot",
    "functional-lean": "turnstile",
    "purpose-built": "chip",
    "intro-ml": "network",
    "programming-languages": "code",
    "rust-book": "crab",
    "rust-atomics": "atom",
    "algorithms": "bars",
}
BOOK_EXTRAS = {
    "intro-ml": [("ml-readings", "svm-tree-problems")],
    "programming-languages": [("pl-readings", "problems"), ("pl-readings", "problems-build"),
                              ("pl-readings", "ml-prolog-problems")],
}

# Papers: (category, chapter) -> (title, byline, icon)
PAPERS = {
    ("ml-readings", "svm-hype"): ("Support Vector Machines: Hype or Hallelujah?", "Kristin P. Bennett and Colin Campbell", "margin"),
    ("pl-readings", "bentley"): ("Writing Correct Programs", "Jon Bentley", "target"),
    ("pl-readings", "type-classes"): ("How to Make Ad-hoc Polymorphism Less Ad Hoc", "Philip Wadler and Stephen Blott", "dictionary"),
    ("pl-readings", "tofte"): ("Four Lectures on Standard ML", "Mads Tofte", "modules"),
    ("pl-readings", "harper"): ("Introduction to Standard ML", "Robert Harper", "scroll"),
    ("aeneas", "paper"): ("Aeneas: Rust Verification by Functional Translation", "Son Ho and Jonathan Protzenko · ICFP 2022", "arrows"),
    ("verifying-software", "arc-paper"): ("Automated Reasoning Checks", "The ARc paper", "chat"),
    ("verifying-software", "spark-compared"): ("SPARK Against Other Verifiers", "A benchmark comparison", "podium"),
}

# Documentation: a whole category, or one chapter of a mixed one -> (title, icon)
DOCS = {
    ("aeneas", None): ("Aeneas", "translate"),
    ("creusot", None): ("Creusot", "shield"),
    ("why3", None): ("Why3", "question"),
    ("verified-rust", None): ("Verus", "seal"),
    ("model-checked-rust", None): ("Kani", "branches"),
    ("ravenscar", None): ("SPARK Ravenscar", "raven"),
    ("rtic", None): ("RTIC", "bolt"),
    ("verifying-software", "ways-to-verify"): ("Ways to Verify Programs", "paths"),
    ("verifying-software", "ironoxide"): ("IronOxide", "kernel"),
    ("verifying-software", "verus-cov"): ("verus-cov", "gauge"),
    ("verifying-software", "evc"): ("evc", "checklist"),
    ("verifying-software", "jsinfer"): ("jsinfer", "json"),
}

# a hue per item, so the icon tiles differ; picked by position, from a palette that reads on dark
HUES = ["#ffbf5e", "#7cc4ff", "#ff8f7a", "#9be37c", "#c9a2ff", "#5ee0c8", "#ffd36e", "#ff9ccf",
        "#8fb3ff", "#f2a65a", "#6fd6ff", "#b5e86a"]


def clean(text: str) -> str:
    """A video's one-line summary without the catalog's notes, e.g. "(rendered video, part 1 of 4)"."""
    return re.sub(r"\s*\((?:[^()]*\b)?rendered video[^()]*\)", "", text or "").strip()


@dataclass
class Group:
    """A chapter of a book (or a section of documentation): a few videos under one heading."""
    slug: str
    label: str
    title: str
    videos: list[catalog.Video]
    problem_sets: list[catalog.Video] = field(default_factory=list)

    @classmethod
    def of(cls, ch: catalog.Chapter, slug: str | None = None, label: str | None = None) -> "Group":
        return cls(slug or ch.slug, label or ch.label, ch.title, ch.shown_videos, ch.shown_problem_sets)

    @property
    def everything(self) -> list[catalog.Video]:
        return self.videos + self.problem_sets

    @property
    def single(self) -> catalog.Video | None:
        e = self.everything
        return e[0] if len(e) == 1 else None

    @property
    def seconds(self) -> float:
        return sum(v.seconds for v in self.everything)


@dataclass
class Item:
    shelf: str
    slug: str
    title: str
    byline: str       # authors, or what the source is
    blurb: str
    icon: str
    groups: list[Group]
    hue: str = "#ffbf5e"

    @property
    def everything(self) -> list[catalog.Video]:
        return [v for g in self.groups for v in g.everything]

    @property
    def single(self) -> catalog.Video | None:
        e = self.everything
        return e[0] if len(e) == 1 else None

    @property
    def seconds(self) -> float:
        return sum(v.seconds for v in self.everything)

    @property
    def video_count(self) -> int:
        return len(self.everything)

    @property
    def search_text(self) -> str:
        bits = [self.title, self.byline, self.blurb]
        for g in self.groups:
            bits += [g.label, g.title] + [f"{v.title} {v.covers}" for v in g.everything]
        return " ".join(bits).lower()


def _book_label_ok(ch: catalog.Chapter) -> bool:
    return ch.label.startswith(("Chapter", "Introduction", "Interlude", "Appendi"))


@dataclass
class Library:
    shelves: dict[str, list[Item]]

    @cached_property
    def _where(self) -> dict[str, tuple[Item, Group]]:
        return {v.slug: (it, g) for items in self.shelves.values() for it in items for g in it.groups for v in g.everything}

    def item(self, shelf: str, slug: str) -> Item | None:
        return next((i for i in self.shelves.get(shelf, []) if i.slug == slug), None)

    def locate(self, video_slug: str) -> tuple[Item, Group] | None:
        return self._where.get(video_slug)


def build() -> Library:
    cats = {c.slug: c for c in catalog.CATEGORIES}
    used: set[tuple[str, str]] = set()          # (category, chapter) already placed
    shelves: dict[str, list[Item]] = {k: [] for k in SHELVES}

    def chapter(cat: str, ch: str) -> catalog.Chapter | None:
        c = cats.get(cat)
        return next((x for x in c.chapters if x.slug == ch), None) if c else None

    def add(shelf: str, it: Item) -> None:
        if it.everything:
            shelves[shelf].append(it)

    # papers first, so their chapters are taken out of mixed categories
    for (cat, ch), (title, byline, icon) in PAPERS.items():
        c = chapter(cat, ch)
        if c is None:
            continue
        used.add((cat, ch))
        add("papers", Item("papers", ch if cat != "aeneas" else "aeneas-paper", title, byline,
                           "", icon, [Group.of(c)]))
    # extra chapters that belong to a book
    for book, extras in BOOK_EXTRAS.items():
        for cat, ch in extras:
            used.add((cat, ch))
    # documentation that is one chapter of a mixed category (listed after the tools' docs)
    projects: list[Item] = []
    for (cat, ch), (title, icon) in DOCS.items():
        if ch is None:
            continue
        c = chapter(cat, ch)
        if c is None:
            continue
        used.add((cat, ch))
        projects.append(Item("docs", ch, title, c.title, "", icon, [Group.of(c)]))

    for c in catalog.CATEGORIES:
        rest = [ch for ch in c.chapters if (c.slug, ch.slug) not in used]
        if c.slug in BOOKS:
            groups = [Group.of(ch) for ch in rest]
            for cat, chs in BOOK_EXTRAS.get(c.slug, []):
                x = chapter(cat, chs)
                if x is not None:
                    groups.append(Group.of(x, slug=f"{cat}-{chs}", label="Worked problems"))
            add("books", Item("books", c.slug, c.title, "", c.blurb, BOOKS[c.slug], [g for g in groups if g.everything]))
        elif (c.slug, None) in DOCS:
            title, icon = DOCS[(c.slug, None)]
            add("docs", Item("docs", c.slug, title, "", c.blurb, icon, [Group.of(ch) for ch in rest]))
        elif rest:
            # not placed by hand: chapters mean a book, anything else documentation
            if all(_book_label_ok(ch) for ch in rest):
                add("books", Item("books", c.slug, c.title, "", c.blurb, "book", [Group.of(ch) for ch in rest]))
            else:
                add("docs", Item("docs", c.slug, c.title, "", c.blurb, "doc", [Group.of(ch) for ch in rest]))

    for it in projects:
        add("docs", it)
    for items in shelves.values():
        for i, it in enumerate(items):
            it.groups = [g for g in it.groups if g.everything]
            it.hue = HUES[i % len(HUES)]
            if it.byline.lower() == it.title.lower():
                it.byline = ""
            if not it.blurb:  # papers and projects: say what the first video covers
                it.blurb = clean(it.groups[0].everything[0].covers) if it.groups else ""
    return Library(shelves)
