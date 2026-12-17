import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

TINT = {"i": TEAL, "j": BLUE, "k": LILAC}


def tint(m):
    """Colour every lone i, j, k glyph in a MathTex by its letter."""
    for part in m:
        tex = part.get_tex_string() if hasattr(part, "get_tex_string") else ""
        if tex.strip() in TINT:
            part.set_color(TINT[tex.strip()])
    return m


def IJ(*parts, size=36, color=INK):
    """MathTex from parts; parts that are exactly i, j or k take their tint."""
    m = X(*parts, size=size, color=color)
    for p, sub in zip(parts, m):
        if p.strip() in TINT:
            sub.set_color(TINT[p.strip()])
    return m


class F45(Base):
    """S23.1 Q: the i, j, k table. Three products, each letter keeping its own tint."""

    def construct(self):
        card = qcard("The i, j, k table")
        defs = IJ("i", " = (1,0,0),\\quad ", "j", " = (0,1,0),\\quad ", "k", " = (0,0,1)", size=34, color=PAPER)
        defs.move_to([-6.0 + defs.width / 2, 1.4, 0])
        self.play(slide_in(card), FadeIn(defs), run_time=0.6)
        prods = [IJ("i", r"\times", "j", "=", "k"), IJ("j", r"\times", "k", "=", "i"), IJ("k", r"\times", "i", "=", "j")]
        VGroup(*prods).arrange(RIGHT, buff=0.9).move_to([-6.0, 0.55, 0], aligned_edge=LEFT)
        VGroup(*prods).shift((-6.0 - VGroup(*prods).get_left()[0]) * RIGHT)
        for p, w in zip(prods, ("3.84s", "5.76s", "7.76s")):
            self.at(w)
            self.play(Write(p), run_time=0.6)
        r1 = X(r"U\times(V + W) = U\times V + U\times W", size=32, color=INK)
        r2 = X(r"V\times W = -W\times V", size=32, color=INK)
        rl = T("Rules:", size=26, color=SLATE)
        rules = VGroup(rl, r1, r2).arrange(RIGHT, buff=0.5).move_to([-6.0, -0.3, 0], aligned_edge=LEFT)
        rules.shift((-6.0 - rules.get_left()[0]) * RIGHT)
        self.at("10.16s")
        self.play(FadeIn(rules), run_time=0.6)
        tasks = VGroup(IJ(r"\text{(a)}\ \ (1,0,0)\times(0,1,0)", size=34),
                       IJ(r"\text{(b)}\ \ ", "j", r"\times(", "i", " + ", "k", ")", size=34),
                       IJ(r"\text{(c)}\ \ (2", "i", " + 3", "k", r")\times(a", "i", " + b", "j", " + c", "k", ")", size=34))
        tasks.arrange(RIGHT, buff=0.8).move_to([0, -1.5, 0])
        tasks.shift((-6.0 - tasks.get_left()[0]) * RIGHT)
        if tasks.get_right()[0] > 6.2:
            tasks.arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to([-6.0, -1.75, 0], aligned_edge=LEFT)
        self.at("11.68s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * RIGHT) for t in tasks], lag_ratio=0.2), run_time=0.6)
        self.pause_beat("s1")
        self.finish()
