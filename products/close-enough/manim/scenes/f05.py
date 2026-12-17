import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

A, Xv = np.array([1, 2]), np.array([3, 4])
assert np.linalg.norm(Xv) == 5 and A @ Xv == 11
assert f"{np.linalg.norm(A) * np.linalg.norm(Xv):.2f}" == "11.18"


class F05(Base):
    """S2.1 Four facts about vectors: a four-drawer toolbox, each fact out with a one-glance picture."""

    def construct(self):
        # the toolbox
        names = ["norm", "dot product", "Cauchy–Schwarz", "linear = dot"]
        bx, by = -5.05, -0.25
        shell = RoundedRectangle(corner_radius=0.12, width=3.1, height=3.9).set_stroke(SLATE, 2).set_fill(GRID, 1)
        shell.move_to([bx, by, 0])
        drawers = VGroup()
        ys = [by + 1.35 - 0.9 * i for i in range(4)]
        for nm, y in zip(names, ys):
            d = RoundedRectangle(corner_radius=0.08, width=2.8, height=0.74).set_stroke(SLATE, 1.6).set_fill(BG, 1)
            d.move_to([bx, y, 0])
            knob = RoundedRectangle(corner_radius=0.03, width=0.36, height=0.07).set_stroke(width=0).set_fill(SLATE, 0.8)
            knob.move_to(d.get_bottom() + 0.14 * UP)
            lab = T(nm, size=23, color=INK).move_to(d.get_center() + 0.06 * UP)
            drawers.add(VGroup(d, knob, lab))
        lid = RoundedRectangle(corner_radius=0.1, width=3.2, height=0.22).set_stroke(SLATE, 2).set_fill(SLATE, 0.35)
        lid.next_to(shell, UP, buff=0.02)
        self.at("0.32s")
        self.play(FadeIn(VGroup(shell, drawers, lid), shift=0.2 * UP), run_time=0.6)
        self.at("2.04s")
        self.play(lid.animate.rotate(12 * DEGREES, about_point=lid.get_left()).shift(0.25 * UP), run_time=0.5)

        fx = -2.85
        lines = [X(r"\|X\| = \sqrt{x_1^2 + \dots + x_n^2}", size=38),
                 X(r"A\cdot X = a_1x_1 + \dots + a_nx_n", size=38),
                 X(r"|A\cdot X| \le \|A\|\,\|X\|", size=38),
                 X(r"\ell : \mathbb{R}^n \to \mathbb{R}", size=38)]
        for l, y in zip(lines, (2.35, 1.35, 0.35, -0.65)):
            l.move_to([fx, y, 0], aligned_edge=LEFT)
        out = [0.0]

        def pull(i, key):
            self.at(key)
            t = drawers[i].copy().shift(0.3 * RIGHT)
            t[0].set_stroke(TEAL, 3)
            anims = [Transform(drawers[i], t)]
            if i > 0:
                b = drawers[i - 1].copy().shift(0.3 * LEFT)
                b[0].set_stroke(SLATE, 1.6)
                anims.append(Transform(drawers[i - 1], b))
            return anims

        # s1: the norm
        pic_c = np.array([4.35, -0.55, 0])
        anims = pull(0, "3.36s")
        self.play(*anims, Write(lines[0]), run_time=0.6)
        p = plane((-0.5, 3.5), (-0.5, 4.5), unit=0.52, center=pic_c + np.array([-0.85, -1.2, 0]), lines=True)
        ar = pvec(p, (3, 4), color=TEAL, width=6)
        al = X("X = (3, 4)", color=TEAL, size=32).next_to(p.c2p(3, 4), RIGHT, buff=0.12)
        fe = note("for example").next_to(p, DOWN, buff=0.12)
        self.play(FadeIn(p), GrowArrow(ar), FadeIn(al), FadeIn(fe), run_time=self.fit(0.7, "6.48s"))
        br = BraceBetweenPoints(p.c2p(0, 0), p.c2p(3, 4), direction=np.array([-4, 3, 0]) / 5, color=TEAL)
        five = X("5", color=TEAL, size=40).move_to(br.get_center() + 0.42 * np.array([-4, 3, 0]) / 5)
        self.at("6.48s")
        self.play(GrowFromCenter(br), FadeIn(five), run_time=0.5)
        pic1 = VGroup(p, ar, al, fe, br, five)

        # s2: the dot product
        anims = pull(1, "9.68s")
        self.play(*anims, Write(lines[1]), FadeOut(pic1), run_time=0.7)
        r1 = X("(", "1", ",", "2", ")", color=PAPER, size=44).move_to(pic_c + np.array([0, 1.1, 0]))
        r2 = X("(", "3", ",", "4", ")", color=PAPER, size=44).move_to(pic_c + np.array([0, -0.2, 0]))
        for r in (r1, r2):
            r[1].set_color(BLUE)
            r[3].set_color(AMBER)
        fe2 = note("for example").move_to(pic_c + np.array([0, 1.85, 0]))
        arcs = VGroup(ArcBetweenPoints(r1[1].get_bottom() + 0.05 * DOWN, r2[1].get_top() + 0.05 * UP, angle=0.9),
                      ArcBetweenPoints(r1[3].get_bottom() + 0.05 * DOWN, r2[3].get_top() + 0.05 * UP, angle=-0.9))
        arcs[0].set_stroke(BLUE, 3)
        arcs[1].set_stroke(AMBER, 3)
        self.at("11.12s")
        self.play(FadeIn(r1), FadeIn(r2), FadeIn(fe2), Create(arcs), run_time=0.7)
        res = X("3", "+", "8", "=", "11", color=INK, size=44).move_to(pic_c + np.array([0, -1.5, 0]))
        res[0].set_color(BLUE)
        res[2].set_color(AMBER)
        self.at("12.32s")
        self.play(TransformFromCopy(VGroup(r1[1], r2[1]), res[0]), TransformFromCopy(VGroup(r1[3], r2[3]), res[2]),
                  FadeIn(res[1]), FadeIn(res[3:]), run_time=0.8)
        pic2 = VGroup(r1, r2, fe2, arcs, res)

        # s3: Cauchy-Schwarz
        anims = pull(2, "s3")
        self.play(*anims, Write(lines[2]), FadeOut(pic2), run_time=0.7)
        u = 0.3
        x0 = pic_c[0] - 1.9
        b1 = Rectangle(width=11 * u, height=0.3).set_stroke(width=0).set_fill(TEAL, 0.85)
        b2 = Rectangle(width=math.sqrt(5) * 5 * u, height=0.3).set_stroke(width=0).set_fill(TEAL, 0.4)
        b2.move_to([x0, pic_c[1] + 0.6, 0], aligned_edge=LEFT)
        b1.move_to([x0, pic_c[1] - 0.7, 0], aligned_edge=LEFT)
        t2 = X(r"\|A\|\,\|X\| = \sqrt5\cdot 5 \approx 11.18", color=INK, size=32).next_to(b2, UP, buff=0.12).align_to(b2, LEFT)
        t1 = X(r"|A\cdot X| = 11", color=INK, size=32).next_to(b1, UP, buff=0.12).align_to(b1, LEFT)
        fe3 = note("for example: A = (1, 2), X = (3, 4)").move_to(pic_c + np.array([0, -1.6, 0]))
        self.at("15.76s")
        self.play(GrowFromEdge(b2, LEFT), GrowFromEdge(b1, LEFT), FadeIn(t1), FadeIn(t2), FadeIn(fe3), run_time=0.9)
        ck = check().next_to(b1, RIGHT, buff=0.15)
        self.at("17.60s")
        self.play(Create(ck), run_time=0.3)
        pic3 = VGroup(b1, b2, t1, t2, fe3, ck)

        # s4: linear = dot
        anims = pull(3, "s4")
        self.play(*anims, FadeOut(pic3), run_time=0.5)
        self.at("19.20s")
        self.play(Write(lines[3]), run_time=0.7)
        l5 = X(r"\ell(X) = ", "C", r"\cdot X", size=38).next_to(lines[3], RIGHT, buff=0.5)
        self.at("22.08s")
        self.play(Write(l5), run_time=0.6)
        self.at("23.44s")
        cardbox = SurroundingRectangle(VGroup(*lines, l5), buff=0.25, corner_radius=0.14).set_stroke(SLATE, 1.6)
        self.play(l5[1].animate.set_color(AMBER).scale(1.2), Create(cardbox), run_time=0.6)
        self.finish()
