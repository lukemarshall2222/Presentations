import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F12(Base):
    """S3.1 Norm: the length. Squares on the sides, the legs' areas poured into the hypotenuse's square."""

    def construct(self):
        assert 1 ** 2 + 2 ** 2 == 5
        assert abs((math.sqrt(2) / 2) ** 2 * 2 - 1) < 1e-12
        p = plane((-3, 4), (-2, 4), unit=0.9, center=[3.05, -0.6, 0])
        cx = -3.4

        cap = note("Pythagoras", size=26).move_to([cx, 2.35, 0])
        self.at("1.84s")
        self.play(FadeIn(cap), run_time=0.6)
        self.at("3.12s")
        self.play(FadeIn(p), run_time=0.7)
        U = pvec(p, (1, 2))
        Ul = X("U = (1, 2)", color=BLUE, size=36).next_to(p.c2p(1, 2), RIGHT, buff=0.15).shift(0.15 * UP)
        self.at("4.24s")
        self.play(GrowArrow(U), FadeIn(Ul), run_time=0.6)

        # s1: the right triangle and its legs
        tri = Polygon(p.c2p(0, 0), p.c2p(1, 0), p.c2p(1, 2)).set_stroke(SLATE, 2).set_fill(SLATE, 0.22)
        self.at("6.16s")
        self.play(FadeIn(tri), run_time=0.6)
        l1 = N("1", size=24).next_to(p.c2p(0.5, 0), UP, buff=0.08)
        l2 = N("2", size=24).next_to(p.c2p(1, 1), LEFT, buff=0.1)
        self.at("7.20s")
        self.play(FadeIn(l1), FadeIn(l2), run_time=0.5)

        # s2: squares on the legs pour into the square on the hypotenuse
        sq1 = Polygon(p.c2p(0, 0), p.c2p(1, 0), p.c2p(1, -1), p.c2p(0, -1)).set_stroke(AMBER, 2).set_fill(AMBER, 0.3)
        sq2 = Polygon(p.c2p(1, 0), p.c2p(3, 0), p.c2p(3, 2), p.c2p(1, 2)).set_stroke(AMBER, 2).set_fill(AMBER, 0.3)
        a1 = N("1", size=24, color=AMBER).move_to(sq1)
        a4 = N("4", size=24, color=AMBER).move_to(sq2)
        hv = [p.c2p(0, 0), p.c2p(1, 2), p.c2p(-1, 3), p.c2p(-2, 1)]
        hyp = Polygon(*hv).set_stroke(TEAL, 2).set_fill(TEAL, 0)
        hfill = Polygon(*hv).set_stroke(TEAL, 2).set_fill(AMBER, 0.3)
        self.at("9.36s")
        self.play(GrowFromEdge(sq1, UP), GrowFromEdge(sq2, LEFT), FadeIn(a1), FadeIn(a4), Create(hyp), run_time=1.0)
        sumlab = N("1 + 4 = 5", size=20, color=INK).move_to(hfill)
        self.at("10.64s")
        self.play(ReplacementTransform(VGroup(sq1, sq2), hfill), ReplacementTransform(VGroup(a1, a4), sumlab),
                  run_time=1.2)
        hl = Line(p.c2p(0, 0), p.c2p(1, 2)).set_stroke(TEAL, 7)
        nU = X(r"\|U\|", "=", r"\sqrt{5}", size=52, color=INK)
        nU[0].set_color(TEAL); nU[2].set_color(TEAL)
        nU.move_to([cx, 1.25, 0])
        self.at("12.48s")
        self.play(Create(hl), Write(nU), run_time=0.8)
        gen = X(r"\|(x, y)\|", "=", r"\sqrt{", "x^2", "+", "y^2", "}", size=48, color=INK)
        gen[0].set_color(TEAL)
        gen.move_to([cx, -0.15, 0])
        self.at("13.76s")
        self.play(Write(gen), run_time=1.0)
        self.at("17.24s")
        self.play(gen[3].animate.set_color(AMBER), run_time=0.4)
        self.at("18.32s")
        self.play(gen[5].animate.set_color(AMBER), run_time=0.4)

        # s3: unit vectors on the unit circle
        self.at("s3")
        self.play(FadeOut(VGroup(tri, l1, l2, hfill, hyp, sumlab, hl)), U.animate.set_opacity(0.35),
                  Ul.animate.set_opacity(0.35), run_time=0.6)
        circ = Circle(radius=p.x_axis.get_unit_size()).move_to(p.c2p(0, 0)).set_stroke(TEAL, 3)
        self.at("21.44s")
        self.play(Create(circ), run_time=0.9)
        r = math.sqrt(2) / 2
        W = pvec(p, (r, r), color=BLUE)
        self.at("22.88s")
        self.play(GrowArrow(W), run_time=0.7)
        wl = X(r"\left(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)", size=38, color=BLUE)
        wl.next_to(p.c2p(1.1, 0.15), RIGHT, buff=0.12)
        n1 = T("norm 1", size=22, color=TEAL).next_to(wl, DOWN, buff=0.1)
        self.at("26.72s")
        self.play(FadeIn(wl), FadeIn(n1), run_time=0.6)
        self.finish()
