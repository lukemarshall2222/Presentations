import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f20 import xy_plane
from fractions import Fraction as Fr


def slope(c):
    return math.sqrt((1 + c) / (1 - c))


FAN = [Fr(-3, 4), Fr(-1, 2), Fr(-1, 4), Fr(1, 4), Fr(1, 2), Fr(3, 4), Fr(9, 10)]
EXP = [0.378, 0.577, 0.775, 1.291, 1.732, 2.646, 4.359]
assert all(abs(slope(float(c)) - e) < 5e-4 for c, e in zip(FAN, EXP))
assert slope(0) == 1 and slope(-1) == 0 and abs(slope(0.5) - 3 ** 0.5) < 1e-12
for c in FAN + [Fr(0)]:                     # f evaluated on each line returns its c
    m = slope(float(c))
    x, y = m * 0.7, 0.7
    assert abs((x * x - y * y) / (x * x + y * y) - float(c)) < 1e-12


def pair(p, m, color, width=3, R=2.0):
    """The lines x = +-m y inside the square |x|, |y| <= R, through the origin."""
    g = VGroup()
    for s in (1, -1):
        d = np.array([s * m, 1.0])
        t = R / max(abs(d[0]), abs(d[1]))
        g.add(Line(p.c2p(*(-t * d)), p.c2p(*(t * d))).set_stroke(color, width))
    return g


class F21(Base):
    """S10.2 W: divide by y^2, get lines. The c line as a dial, each value sending out its own pair of lines."""

    def construct(self):
        c = card_p8()
        self.add(c)
        self.play(c.to_strip(keep=[0, 1, 2, 3]), run_time=0.45)
        top = c.strip_bottom
        x0 = -6.3
        m = X("m", "=", r"\frac{x}{y}", size=40, color=AMBER).move_to([x0, top - 0.6, 0], aligned_edge=LEFT)
        self.at("0.48s")
        self.play(Write(m), run_time=0.6)
        f0 = c.lines[0][1].copy()
        l1 = X(r"\frac{m^2 - 1}{m^2 + 1}", "=", "c", size=40, color=INK).next_to(m, RIGHT, buff=0.9)
        l1[0].set_color(INK)
        self.at("2.88s")
        self.play(f0.animate.move_to(l1[0]), run_time=0.6)
        self.play(ReplacementTransform(f0, l1[0]), FadeIn(l1[1:]), run_time=0.7)
        l2 = X("m^2", "=", r"\frac{1 + c}{1 - c}", size=40, color=INK).move_to([x0, top - 1.75, 0], aligned_edge=LEFT)
        self.at("8.80s")
        self.play(Write(l2), run_time=0.8)
        # the c line
        nl = NumberLine(x_range=[-2, 2, 1], length=4.6, include_numbers=False, stroke_width=2.5, color=AXIS, tick_size=0.07)
        nl.move_to([x0 + 2.6, top - 3.2, 0])
        nums = VGroup(*[N(t, size=22, color=PAPER).next_to(nl.n2p(v), DOWN, buff=0.15) for v, t in ((-1, "-1"), (0, "0"), (1, "1"))])
        cl = X("c", size=32, color=AMBER).next_to(nl, LEFT, buff=0.2)
        self.at("13.04s")
        self.play(Create(nl), FadeIn(nums), FadeIn(cl), run_time=0.6)
        d1 = Dot(nl.n2p(-1), radius=0.08, color=AMBER).set_z_index(3)
        self.at("14.96s")
        self.play(FadeIn(d1, scale=2), run_time=0.3)
        d2 = Circle(radius=0.075).set_stroke(AMBER, 3).set_fill(BG, 1).move_to(nl.n2p(1)).set_z_index(3)
        win = Line(nl.n2p(-1), nl.n2p(1)).set_stroke(AMBER, 6)
        wl = X(r"-1 \le c < 1", size=32, color=AMBER).next_to(nl, UP, buff=0.2)
        self.at("16.32s")
        self.play(FadeIn(d2, scale=2), Create(win), FadeIn(wl), run_time=0.5)

        # s3: pairs of lines through the hole
        ans = X(r"x = \pm\sqrt{\frac{1+c}{1-c}}\,y", size=38, color=INK).next_to(l2, RIGHT, buff=0.7)
        bx = answer_box(ans)
        self.at("19.12s")
        self.play(Write(ans), run_time=0.7)
        self.play(Create(bx), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)
        p, hole, labs, xax = xy_plane(centre=(3.75, top - 2.0), unit=0.8)
        self.at("20.24s")
        self.play(FadeIn(p), FadeIn(labs), FadeIn(hole), FadeIn(xax), run_time=0.6)
        self.at("22.00s")
        self.play(Indicate(hole, color=RED, scale_factor=1.8), run_time=0.6)
        pr0 = pair(p, 1.0, BLUE, 3.5)
        t0 = Line(nl.n2p(0) + 0.15 * DOWN, nl.n2p(0) + 0.15 * UP).set_stroke(BLUE, 4)
        l0 = X("c = 0", size=28, color=BLUE).next_to(p.c2p(2, 2), UR, buff=0.05)
        self.at("23.52s")
        self.play(Create(pr0), Create(t0), FadeIn(l0), run_time=0.7)
        ya = Line(p.c2p(0, -2), p.c2p(0, 2)).set_stroke(BLUE, 4)
        tm = Line(nl.n2p(-1) + 0.15 * DOWN, nl.n2p(-1) + 0.15 * UP).set_stroke(BLUE, 4)
        lm = X("c = -1", size=28, color=BLUE).next_to(p.c2p(0, 2), UL, buff=0.08)
        self.at("27.68s")
        self.play(Create(ya), Create(tm), FadeIn(lm), run_time=0.6)
        # s4: c = 1 left out; beyond is empty
        x1 = note("c = 1: left out", size=24).set_color(RED).next_to(p.c2p(-2, 0), LEFT, buff=0.15)
        self.at("31.84s")
        self.play(FadeIn(x1), Indicate(xax, color=RED), run_time=0.5)
        reds = VGroup(Line(nl.n2p(1), nl.n2p(2)), Line(nl.n2p(-2), nl.n2p(-1))).set_stroke(RED, 6)
        em = X(r"\varnothing", size=34, color=RED).next_to(nl.n2p(1.6), UP, buff=0.15)
        em2 = X(r"\varnothing", size=34, color=RED).next_to(nl.n2p(-1.6), UP, buff=0.15)
        self.at("34.44s")
        self.play(Create(reds), FadeIn(em), FadeIn(em2), run_time=0.5)
        # s5: the dial; seven more values (for example), each sends its pair
        ticks = VGroup(*[Line(nl.n2p(float(cc)) + 0.12 * DOWN, nl.n2p(float(cc)) + 0.12 * UP).set_stroke(AMBER, 3) for cc in FAN])
        pairs = VGroup(*[pair(p, slope(float(cc)), interpolate_color(ManimColor(BLUE), ManimColor(TEAL), k / 6), 2) for k, cc in enumerate(FAN)])
        fe = note("for example").next_to(nl, RIGHT, buff=0.25)
        self.at("36.40s")
        self.play(FadeIn(fe), LaggedStart(*[AnimationGroup(FadeIn(t, scale=1.5), Create(pp)) for t, pp in zip(ticks, pairs)], lag_ratio=0.3),
                  run_time=1.8)
        bn = banner("Every value from −1 up to 1 is taken, on lines that run right up to the origin.")
        self.at("39.04s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.add(hole)
        self.at("41.44s")
        self.play(Flash(p.c2p(0, 0), color=AMBER, line_length=0.18, flash_radius=0.25), run_time=0.6)
        self.finish()
