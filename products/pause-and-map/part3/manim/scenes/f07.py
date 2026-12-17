import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# a = 2, b = 1: r = 1/(2 + cos theta), the eight spokes
P3_A, P3_B = 2, 1
SPOKES = [1 / (P3_A + P3_B * math.cos(math.radians(d))) for d in range(0, 360, 45)]
assert [f"{s:.3f}" for s in SPOKES] == ["0.333", "0.369", "0.500", "0.773", "1.000", "0.773", "0.500", "0.369"]
P3_O = np.array([4.3, 0.45, 0])
P3_U = 2.1


def p3_pt(x, y):
    return P3_O + P3_U * np.array([x, y, 0])


def p3_axes(opacity=1.0):
    ax = VGroup(Line(p3_pt(-1.4, 0), p3_pt(0.8, 0)), Line(p3_pt(0, -0.9), p3_pt(0, 0.9))).set_stroke(AXIS, 2.2, opacity=opacity)
    xl = X("x", color=PAPER, size=28).next_to(p3_pt(0.8, 0), DOWN, buff=0.1)
    yl = X("y", color=PAPER, size=28).next_to(p3_pt(0, 0.9), RIGHT, buff=0.1)
    return VGroup(ax, xl, yl)


def p3_dots():
    return VGroup(*[dot(p3_pt(r * math.cos(math.radians(d)), r * math.sin(math.radians(d))), color=AMBER, r=0.075)
                    for r, d in zip(SPOKES, range(0, 360, 45))])


def p3_note():
    return note("for example: a = 2, b = 1").move_to(p3_pt(-0.3, -0.9) + 0.22 * DOWN)


class F07(Base):
    """S4.1 Q: an ellipse in disguise. Spokes measured off the formula, leaving only their tips (the eight dots).
    Pause beat 3."""

    def construct(self):
        r1 = X("0 < b < a", size=38, color=INK)
        r2 = X(r"r = \dfrac{1}{a + b\cos\theta}", size=38, color=INK)
        a_lab = T("(a) Show that", size=24, color=INK)
        a_m = X(r"a\sqrt{x^2+y^2}", r"+\,bx", r"= 1", size=38, color=INK)
        b_lab = T("(b) Complete the square: an ellipse", size=24, color=INK)
        b_m = X(r"\dfrac{(x-\alpha)^2}{c^2} + \dfrac{(y-\beta)^2}{d^2} = 1", size=38, color=INK)
        ra = VGroup(a_lab, a_m).arrange(RIGHT, buff=0.25)
        lines = VGroup(r1, r2, ra, b_lab, b_m).arrange(DOWN, buff=0.3, aligned_edge=LEFT)
        card_ = qcard(*[l.copy() for l in lines], buff=0.3)
        card_.move_to([QX + card_.width / 2, 0.15, 0])
        lines.move_to(card_.body)
        b_m.shift(0.4 * RIGHT)
        self.at("0.00s")
        self.play(FadeIn(card_.box, shift=0.6 * RIGHT), run_time=0.6)
        self.at("2.24s")
        self.play(Write(r1), run_time=0.7)
        self.at("5.52s")
        self.play(Write(r2), run_time=self.fit(1.0, "8.00s"))

        # the spokes, measured off the formula (a = 2, b = 1), leave only their tips
        axes = p3_axes()
        O = p3_pt(0, 0)
        spokes = VGroup(*[Line(O, d.get_center()).set_stroke(TEAL, 4) for d in p3_dots()])
        fe = p3_note()
        self.at("8.00s")
        self.play(FadeIn(axes), FadeIn(fe), run_time=0.3)
        self.play(LaggedStart(*[GrowFromPoint(s, O) for s in spokes], lag_ratio=0.15), run_time=self.fit(1.0, "9.44s"))
        dots = p3_dots()
        self.at("9.44s")
        self.play(FadeOut(spokes), FadeIn(dots, scale=1.6), FadeIn(a_lab), run_time=0.6)

        self.at("12.32s")
        self.play(Write(a_m[0]), run_time=0.8)
        self.at("14.68s")
        self.play(Write(a_m[1]), run_time=0.5)
        self.at("15.88s")
        self.play(Write(a_m[2]), run_time=0.5)
        self.at("17.68s")
        self.play(FadeIn(b_lab), Write(b_m), run_time=self.fit(1.2, "19.56s"))
        q = T("?", size=40, color=DIM).move_to(p3_pt(-0.36, 0.2))
        self.at("19.56s")
        self.play(FadeIn(q), run_time=0.4)
        self.ask("s1")
        self.finish()
