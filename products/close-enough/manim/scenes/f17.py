import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

assert f"{0.01 / math.sqrt(39):.4f}" == "0.0016"


class F17(Base):
    """S5.2 Linear functions always win: the ||C|| in delta cancels the ||C|| of the stretch; the one-size delta."""

    def construct(self):
        lx = -6.3
        l1 = X("L(X) = CX", color=INK, size=40).move_to([lx, 2.45, 0], aligned_edge=LEFT)
        self.play(FadeIn(l1), run_time=0.5)
        l2 = X("L(Y) - L(X) = C(Y - X)", color=INK, size=40).move_to([lx, 1.7, 0], aligned_edge=LEFT)
        self.at("3.20s")
        self.play(Write(l2), run_time=0.9)
        l3 = X(r"\|C(Y - X)\| \le", r"\|C\|", r"\,\|Y - X\|", color=INK, size=40).move_to([lx, 0.95, 0], aligned_edge=LEFT)
        l3[1].set_color(TEAL)
        self.at("7.52s")
        self.play(Write(l3), run_time=0.9)

        # s1: answer delta = eps/||C||; the two ||C|| cancel
        l4 = X(r"\delta = \varepsilon / \|C\|", color=BLUE, size=44).move_to([lx, 0.1, 0], aligned_edge=LEFT)
        self.at("10.88s")
        self.play(Write(l4), run_time=0.8)
        ch = X(r"\|C\|", r"\,\|Y - X\| <", r"\|C\|", r"\cdot\varepsilon\,/", r"\|C\|", r"= \varepsilon", color=INK, size=40)
        ch.move_to([lx, -0.75, 0], aligned_edge=LEFT)
        ch[0].set_color(TEAL)
        ch[2].set_color(TEAL)
        ch[4].set_color(TEAL)
        self.at("14.08s")
        self.play(FadeIn(ch), run_time=0.6)
        a, b = ch[2].copy(), ch[4].copy()
        mid = (ch[2].get_center() + ch[4].get_center()) / 2 + 0.55 * DOWN
        self.at("14.88s")
        self.play(a.animate.move_to(mid + 0.18 * LEFT), b.animate.move_to(mid + 0.18 * RIGHT),
                  ch[2].animate.set_opacity(0.3), ch[4].animate.set_opacity(0.3), run_time=0.5)
        sl = Line(mid + 0.55 * LEFT + 0.25 * DOWN, mid + 0.55 * RIGHT + 0.25 * UP).set_stroke(TEAL, 4)
        st = VGroup(*[Line(ch[k].get_corner(DL), ch[k].get_corner(UR)).set_stroke(TEAL, 3) for k in (2, 4)])
        self.play(Create(sl), Create(st), run_time=0.3)
        self.play(FadeOut(VGroup(a, b, sl)), run_time=self.fit(0.4, "s2"))

        # s2: the numbers
        n1 = X(r"\|C\| = \sqrt{39}", color=TEAL, size=40).move_to([lx, -1.75, 0], aligned_edge=LEFT)
        self.at("18.00s")
        self.play(FadeIn(n1), run_time=0.5)
        n2 = X(r"\varepsilon = 0.01", color=AMBER, size=40).next_to(n1, RIGHT, buff=0.6)
        self.at("20.32s")
        self.play(FadeIn(n2), run_time=0.5)
        n3 = X(r"\delta = 0.01/\sqrt{39} \approx 0.0016", color=BLUE, size=40).move_to([lx, -2.55, 0], aligned_edge=LEFT)
        self.at("22.32s")
        self.play(Write(n3), run_time=0.9)

        # s3: the one-size delta (skating in S9.1, recalled in S11.1)
        p = plane((-2.5, 2.5), (-2.4, 2.4), unit=0.82, center=[3.85, -0.15, 0])
        nts = note("not to scale").next_to(p, DOWN, buff=0.1)
        d0 = delta_disc(p.c2p(0, 0), 0.5)
        self.at("25.52s")
        self.play(FadeIn(p), FadeIn(nts), GrowFromCenter(d0), run_time=0.5)
        spots = [(-1.6, 1.3), (1.5, 1.6), (-1.2, -1.5), (1.7, -1.2)]
        copies = [delta_disc(p.c2p(*s), 0.5) for s in spots]
        cks = [check(s=0.22).next_to(c, UR, buff=0.0) for c in copies]
        self.at("26.80s")
        self.play(LaggedStart(*[TransformFromCopy(d0, c) for c in copies], lag_ratio=0.12), run_time=0.75)
        cap = T("one δ for every point", size=28, color=BLUE).next_to(p, UP, buff=0.12)
        self.at("27.60s")
        self.play(LaggedStart(*[Create(k) for k in cks], lag_ratio=0.1), FadeIn(cap), run_time=0.6)
        self.finish()
