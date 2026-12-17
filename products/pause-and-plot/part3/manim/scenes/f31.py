import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F31(Base):
    """S16.1 Q: det(AB) when det A = 0. Three claims chained by => links."""

    def construct(self):
        card = qcard(mixed(r"$\det(AB)$", " when ", r"$\det A = 0$", size=32, color=INK))
        self.play(slide_in(card), run_time=0.6)
        a = X(r"A, B:\ n\times n", size=40, color=PAPER).move_to([-6.0, 1.4, 0], aligned_edge=LEFT)
        self.at("2.88s")
        self.play(FadeIn(a), run_time=0.5)
        d = X(r"\det A = 0", size=40, color=GOLD).next_to(a, RIGHT, buff=0.8)
        self.at("5.20s")
        self.play(FadeIn(d), run_time=0.5)

        def claim(lab, *parts):
            t = mixed(*parts, size=28, color=INK)
            l = T(lab, size=26, color=SLATE)
            g = VGroup(l, t).arrange(RIGHT, buff=0.15)
            b = RoundedRectangle(corner_radius=0.14, width=g.width + 0.4, height=0.9).set_stroke(SLATE, 2).set_fill(BG, 0.5)
            return VGroup(b, g.move_to(b))

        c1 = claim("(a)", "some ", "$W$", " is never ", "$AV$")
        c2 = claim("(b)", "that ", "$W$", " is never ", "$ABU$")
        c3 = claim("(c)", r"$\det(AB) = 0$")
        for c, y in zip((c1, c2, c3), (0.35, -0.75, -1.85)):
            c.move_to([-4.6 + c.width / 2, y, 0])
        k1 = X(r"\Rightarrow", size=44, color=AMBER).next_to(c2, LEFT, buff=0.25)
        k2 = X(r"\Rightarrow", size=44, color=AMBER).next_to(c3, LEFT, buff=0.25)
        self.at("7.12s")
        self.play(FadeIn(c1, shift=0.2 * UP), run_time=0.5)
        self.at("10.08s")
        self.play(FadeIn(c2, shift=0.2 * UP), FadeIn(k1, shift=0.2 * RIGHT), run_time=0.5)
        nt = mixed("so ", r"$\det(AB) = \det A\,\det B$", " here too", size=26, color=DIM).next_to(c3, RIGHT, buff=0.5)
        self.at("13.36s")
        self.play(FadeIn(c3, shift=0.2 * UP), FadeIn(k2, shift=0.2 * RIGHT), FadeIn(nt), run_time=0.6)
        self.pause_beat("s1")
        self.finish()
