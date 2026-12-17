import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc


class F08(Base):
    """S3.3 W: (c) and (d), pick g. xy - ab as the L-shaped area between two rectangles, cut into two strips."""

    def construct(self):
        st = qc.s2()
        self.add(st)
        x0 = -6.4
        c1 = X(r"(c)\ \ f_1 + f_2 = g \circ F", size=36, color=INK).move_to([x0, 1.55, 0], aligned_edge=LEFT)
        self.at("0.96s")
        self.play(Write(c1), run_time=0.9)
        c2 = X(r"g(x, y) = x", r"+", r"y", size=36, color=INK).next_to(c1, RIGHT, buff=0.5)
        c2[1].set_color(LILAC)
        self.at("4.00s")
        self.play(Write(c2), run_time=0.5)
        ok1 = check(s=0.28).next_to(c2, RIGHT, buff=0.25)
        why1 = note("by (a) and (b)", size=18).next_to(ok1, RIGHT, buff=0.12)
        self.at("4.56s")
        self.play(Create(ok1), FadeIn(why1), run_time=0.4)

        # s2: the + turns 45 degrees and is a times
        op = c2[1].copy()
        opc = RoundedRectangle(corner_radius=0.1, width=0.62, height=0.62).set_stroke(LILAC, 2).set_fill(LILAC, 0.1)
        opc.move_to([x0 + 0.31, 0.75, 0])
        self.at("5.76s")
        self.play(op.animate.move_to(opc), FadeIn(opc), run_time=0.4)
        self.play(Rotate(op, PI / 4), run_time=0.45)
        d1 = X(r"(d)\ \ f_1 f_2 = g \circ F", r",\quad g(x, y) = xy", size=36, color=INK).next_to(opc, RIGHT, buff=0.3)
        self.at("8.88s")
        self.play(Write(d1), run_time=self.fit(0.8, "s3"))

        # s3: the rectangles (for example: x > a > 0, y > b > 0)
        O = np.array([0.9, -1.55, 0])
        a, b, x, y = 2.6, 1.5, 3.4, 2.25
        P = lambda u, v: O + np.array([u, v, 0])
        rab = Polygon(P(0, 0), P(a, 0), P(a, b), P(0, b)).set_stroke(SLATE, 2).set_fill(SLATE, 0.18)
        rxy = Polygon(P(0, 0), P(x, 0), P(x, y), P(0, y)).set_stroke(BLUE, 2.5)
        la = X("a", color=SLATE, size=28).next_to(P(a / 2, 0), DOWN, buff=0.1)
        lb = X("b", color=SLATE, size=28).next_to(P(0, b / 2), LEFT, buff=0.1)
        fe = VGroup(note("for example:", size=18), X(r"x > a > 0,\ y > b > 0", color=DIM, size=24)).arrange(DOWN, buff=0.06)
        fe.move_to([5.55, -0.1, 0])
        self.at("9.84s")
        self.play(FadeIn(rab), Create(rxy), FadeIn(la), FadeIn(lb), FadeIn(fe), run_time=0.8)
        Lr = Polygon(P(0, b), P(a, b), P(a, 0), P(x, 0), P(x, y), P(0, y)).set_stroke(width=0).set_fill(AMBER, 0.3)
        Ll = X("xy - ab", color=AMBER, size=28).move_to(P(x + 0.75, y - 0.3))
        self.at("11.68s")
        self.play(FadeIn(Lr), FadeIn(Ll), run_time=0.5)
        top = Polygon(P(0, b), P(x, b), P(x, y), P(0, y)).set_stroke(AMBER, 3).set_fill(AMBER, 0.45)
        rgt = Polygon(P(a, 0), P(x, 0), P(x, b), P(a, b)).set_stroke(AMBER, 3).set_fill(AMBER, 0.45)
        cut = DashedLine(P(a, b), P(x, b), dash_length=0.08).set_stroke(INK, 2)
        e1 = X(r"|xy - ab|", r"\le", r"|x|\,|y - b|", r"+", r"|b|\,|x - a|", size=36, color=INK)
        e1.move_to([x0, -0.25, 0], aligned_edge=LEFT)
        self.at("13.84s")
        self.play(Create(cut), FadeIn(top), Write(VGroup(e1[0], e1[1], e1[2])), run_time=0.7)
        tx = X("x", color=INK, size=26).next_to(top, UP, buff=0.06)
        tyb = X("y - b", color=INK, size=26).next_to(top, LEFT, buff=0.08)
        self.at("15.68s")
        self.play(FadeIn(tx), FadeIn(tyb), run_time=0.4)
        self.at("16.88s")
        self.play(top.animate.set_fill(AMBER, 0.2).set_stroke(opacity=0.4), FadeIn(rgt), Write(VGroup(e1[3], e1[4])), run_time=0.7)
        txa = X("x - a", color=INK, size=26).next_to(rgt, DOWN, buff=0.08)
        tb = X("b", color=INK, size=26).next_to(rgt, RIGHT, buff=0.08)
        self.at("18.80s")
        self.play(FadeIn(txa), FadeIn(tb), run_time=0.4)

        # shrink: x -> a, y -> b, the L thins to nothing
        thin = Polygon(P(0, b), P(a, b), P(a, 0), P(a + 0.01, 0), P(a + 0.01, b + 0.01), P(0, b + 0.01)).set_stroke(width=0).set_fill(AMBER, 0.3)
        self.at("20.00s")
        self.play(Transform(rxy, Polygon(P(0, 0), P(a, 0), P(a, b), P(0, b)).set_stroke(BLUE, 2.5)),
                  Transform(Lr, thin), FadeOut(VGroup(top, rgt, cut, tx, tyb, txa, tb, Ll)), run_time=0.9)
        e2 = X(r"\le (|a| + \delta)\,\delta + |b|\,\delta \to 0", size=36, color=INK).next_to(e1[1], DOWN, buff=0.35, aligned_edge=LEFT)
        ok2 = check(s=0.28).next_to(e2, RIGHT, buff=0.25)
        self.at("21.04s")
        self.play(Write(e2), Create(ok2), run_time=0.8)

        # s4: banner; + and x side by side under g's arrow
        bn = self.banner("Once composites are continuous, any continuous two-input operation carries over.")
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.5)
        ga = Arrow([4.0, 1.55, 0], [5.9, 1.55, 0], buff=0, color=LILAC, stroke_width=4, max_tip_length_to_length_ratio=0.2)
        gal = X("g", color=LILAC, size=30).next_to(ga, UP, buff=0.06)
        pc = VGroup(RoundedRectangle(corner_radius=0.1, width=0.62, height=0.62).set_stroke(LILAC, 2).set_fill(LILAC, 0.1),
                    X("+", color=LILAC, size=36))
        tc = VGroup(opc, op)
        self.at("26.24s")
        pc.move_to([4.6, 0.85, 0])
        self.play(FadeIn(ga), FadeIn(gal), FadeIn(pc), tc.animate.move_to([5.35, 0.85, 0]), run_time=self.fit(0.7, 27.36))
        self.finish()
