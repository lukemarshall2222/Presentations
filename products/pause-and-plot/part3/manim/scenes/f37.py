import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def tray(items, w=2.9, h=0.62):
    g = VGroup()
    for parts in items:
        t = mixed(*parts, size=26, color=INK)
        b = RoundedRectangle(corner_radius=0.12, width=max(w, t.width + 0.35), height=h).set_stroke(SLATE, 1.8).set_fill(BG, 1)
        g.add(VGroup(b, t.move_to(b)))
    for r in g:
        r[0].stretch_to_fit_width(max(x[0].width for x in g))
        r[1].move_to(r[0].get_left() + (0.18 + r[1].width / 2) * RIGHT)
    return g.arrange(DOWN, buff=0.16)


P15 = [("(a) ", "$(0, 0)$"), ("(b) ", "$(-1, 2)$"), ("(c) ", "$cX$", ", if X is"), ("(d) ", "$X + Y$", ", if X and Y are")]


class F37(Base):
    """S19.1 Q: points on a line through 0. Four candidate tokens in a tray beside the line."""

    def construct(self):
        card = qcard("Points on a line through 0")
        self.play(slide_in(card), run_time=0.6)
        tr = tray(P15)
        tr.move_to([-5.9 + tr.width / 2, -0.85, 0])
        self.at("2.32s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * RIGHT) for t in tr], lag_ratio=0.15), run_time=0.6)
        g = plane((-3, 3), (-3, 3), unit=0.62, center=[3.3, -0.7, 0])
        self.at("3.04s")
        self.play(FadeIn(g), run_time=0.5)
        eq = X(r"10x_1 + 5x_2 = 0", size=40, color=BLUE).move_to([-5.9, 1.2, 0], aligned_edge=LEFT)
        ln = Line(g.c2p(-1.5, 3), g.c2p(1.5, -3)).set_stroke(BLUE, 4)
        self.at("6.64s")
        self.play(Write(eq), Create(ln), run_time=0.8)
        self.pause_beat("s1")
        self.finish()
