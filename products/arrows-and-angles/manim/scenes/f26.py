import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Q1, Q2 = [1, 1, 1, 1], [1, 1, -1, -1]
PROD = [a * b for a, b in zip(Q1, Q2)]
assert PROD == [1, 1, -1, -1] and sum(PROD) == 0


class F26(Base):
    """S7.4 The dot product defines the angle: the implication arrow turns round;
    Cauchy-Schwarz as walls at -1 and 1 under a half circle of angles."""

    def construct(self):
        head = T("in the plane", size=24, color=DIM).move_to([-4.6, 2.6, 0]).align_to([-6.3, 0, 0], LEFT)
        imp = X(r"\theta", r"\Rightarrow", r"U\cdot V", size=52, color=INK).next_to(head, DOWN, buff=0.3).align_to(head, LEFT)
        self.at("0.32s")
        self.play(FadeIn(head), FadeIn(imp), run_time=0.6)
        self.at("1.20s")
        self.play(imp[0].animate.set_color(TEAL), run_time=0.4)
        self.at("2.44s")
        self.play(imp[2].animate.set_color(TEAL), run_time=0.4)
        # s1: no protractor in R^n; the arrow turns round
        head2 = mixed("in ", r"$\mathbb{R}^n$", size=24, color=DIM).align_to(head, LEFT).match_y(head)
        pr = protractor(r=1.3).move_to([-1.6, 2.0, 0]).set_opacity(0.0)
        self.at("5.52s")
        self.play(ReplacementTransform(head, head2), run_time=0.5)
        self.add(pr)
        self.play(Succession(pr.animate.set_opacity(0.35), pr.animate.set_opacity(0.0)), run_time=self.fit(1.3, "7.44s"))
        self.remove(pr)
        self.at("7.44s")
        self.play(Rotate(imp[1], PI), run_time=0.7)
        dfn = X(r"\cos\theta", "=", r"\dfrac{U\cdot V}{\|U\|\,\|V\|}", size=48, color=INK)
        dfn[0].set_color(TEAL)
        dfn.next_to(imp, DOWN, buff=0.45).align_to(head, LEFT)
        tag = card(T("definition", size=20, color=INK), pad=0.1, color=AMBER, r=0.1).next_to(dfn, RIGHT, buff=0.35)
        self.at("9.20s")
        self.play(Write(dfn), run_time=1.0)
        self.play(FadeIn(tag), run_time=0.4)

        # s2: walls at -1 and 1, a half circle of angles
        R = 2.0
        c0 = np.array([3.6, 0.15, 0])
        nl = NumberLine(x_range=[-1, 1, 0.5], length=2 * R, include_numbers=False, stroke_width=2.5, color=AXIS)
        nl.move_to(c0)
        nl.add(*[N(t, size=22, color=PAPER).next_to(nl.n2p(v), DOWN, buff=0.45 if abs(v) == 1 else 0.2)
                 for v, t in [(-1, "-1"), (0, "0"), (0.5, "0.5"), (1, "1")]])
        ext = Line(c0 + (R + 0.9) * LEFT, c0 + (R + 0.9) * RIGHT).set_stroke(AXIS, 2)
        walls = VGroup(Line(nl.n2p(-1) + 0.35 * DOWN, nl.n2p(-1) + 0.7 * UP), Line(nl.n2p(1) + 0.35 * DOWN, nl.n2p(1) + 0.7 * UP)).set_stroke(TEAL, 6)
        wl = T("Cauchy–Schwarz", size=22, color=TEAL).next_to(nl, DOWN, buff=0.35)
        self.at("15.44s")
        self.play(Create(ext), Create(nl), Create(walls), FadeIn(wl), run_time=1.0)
        band = Rectangle(width=2 * R, height=0.16).set_stroke(width=0).set_fill(TEAL, 0.45).move_to(c0)
        self.at("18.16s")
        self.play(GrowFromCenter(band), run_time=0.7)
        arc = Arc(radius=R, start_angle=0, angle=PI, arc_center=c0).set_stroke(SLATE, 3)
        th0 = 60 * DEGREES
        pt = c0 + R * np.array([math.cos(th0), math.sin(th0), 0])
        p_dot = Dot(pt, radius=0.08, color=TEAL)
        ray = Line(c0, pt).set_stroke(TEAL, 3)
        drop = DashedLine(pt, nl.n2p(math.cos(th0)), dash_length=0.08).set_stroke(TEAL, 2.5)
        mk = Dot(nl.n2p(math.cos(th0)), radius=0.09, color=AMBER)
        thl = X(r"\theta = 60^\circ", size=32, color=TEAL).next_to(pt, RIGHT, buff=0.15)
        fe = mixed("for example: ", r"$\cos\theta = 0.5$", size=20, color=DIM, slant=ITALIC).move_to(c0 + np.array([0, R + 0.55, 0]))
        self.at("21.40s")
        self.play(Create(arc), FadeIn(fe), run_time=self.fit(0.6, "s3"))
        self.play(Create(ray), FadeIn(p_dot), Create(drop), FadeIn(mk), FadeIn(thl), run_time=self.fit(0.7, "s3"))

        # s3: the two lists from the start
        pair = Pair4(size=24).move_to([-3.4, -1.45, 0])
        q = pair.make_q()
        self.at("s3")
        self.play(FadeIn(pair, shift=0.3 * UP), FadeIn(q), run_time=0.8)
        prods = VGroup(*[N(v, size=24, color=TEAL).next_to(pair.V[i], DOWN, buff=0.22) for i, v in enumerate(PROD)])
        for key, pm in zip(["26.56s", "27.20s", "28.08s", "28.88s"], prods):
            self.at(key)
            self.play(FadeIn(pm, shift=0.15 * DOWN), run_time=0.35)
        sm = VGroup(X("=", size=36, color=DIM), N("0", size=26, color=TEAL)).arrange(RIGHT, buff=0.2).next_to(prods, RIGHT, buff=0.3)
        self.at("29.60s")
        self.play(FadeIn(sm), run_time=0.4)
        # s4: ninety degrees
        th1 = PI / 2
        pt1 = c0 + R * UP
        thl1 = X(r"\theta = 90^\circ", size=32, color=TEAL).next_to(pt1, RIGHT, buff=0.15).shift(0.85 * DOWN)
        deg, mark = pair.make_deg(), pair.make_mark()
        self.at("32.08s")
        self.play(Rotate(ray, th1 - th0, about_point=c0), p_dot.animate.move_to(pt1), mk.animate.move_to(nl.n2p(0)),
                  Transform(drop, DashedLine(pt1, nl.n2p(0), dash_length=0.08).set_stroke(TEAL, 2.5)),
                  ReplacementTransform(thl, thl1), ReplacementTransform(q, deg), FadeOut(fe), run_time=0.9)
        self.at("33.24s")
        self.play(Create(mark), run_time=0.5)
        # s5: the Law of Cosines still holds
        law = X(r"\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\|U\|\,\|V\|\cos\theta", size=33, color=INK)
        law.move_to([3.15, -2.6, 0])
        lh = mixed("in ", r"$\mathbb{R}^n$", ":", size=22, color=DIM).next_to(law, UP, buff=0.18).align_to(law, LEFT)
        self.at("34.48s")
        self.play(FadeIn(lh), Write(law), run_time=self.fit(1.2, 36.64))
        self.finish()
