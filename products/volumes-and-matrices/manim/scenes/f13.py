import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
from math import factorial
assert Fraction(1, 2) == Fraction(1, factorial(2)) and Fraction(1, 6) == Fraction(1, factorial(3))

EX, EY, EZ = np.array([-0.5, -0.42, 0]), np.array([1.0, 0, 0]), np.array([0, 1.0, 0])


def obl(x, y, z, o=ORIGIN, s=1.0):
    return np.array(o) + s * (x * EX + y * EY + z * EZ)


class F13(Base):
    """S5.2 Signed volume obeys the three rules: the base line as a mirror, the signed height running through it."""

    def construct(self):
        card_ = RulesCard()
        card_.move_to([-3.75, 1.75, 0])
        self.at("0.32s")
        self.play(FadeIn(card_, shift=0.4 * RIGHT), run_time=0.5)
        boxes = VGroup(*[Square(0.5).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to([card_.box.get_right()[0] + 0.55, ln.get_y(), 0])
                         for ln in card_.lines])
        bh = X(r"n!\,S\,?", size=34, color=GOLD).next_to(boxes, UP, buff=0.2)
        self.at("2.40s")
        self.play(FadeIn(boxes), FadeIn(bh), run_time=0.5)

        def tick(i):
            return check(color=GOLD, s=0.34).move_to(boxes[i])

        # s1: the signed height runs straight through the base line
        u = 0.95
        O = np.array([2.6, 0.55, 0])
        V1 = O + np.array([2.4 * u, 0, 0])
        tipx = O[0] + 1.0 * u
        tip = Dot([tipx, O[1] + 1.5 * u, 0], radius=0.001).set_opacity(0)
        v1 = vec(O, V1)
        l1 = X("V_1", size=32, color=BLUE).next_to(V1, DOWN, buff=0.12)
        tri = always_redraw(lambda: Polygon(O, V1, tip.get_center()).set_stroke(width=0)
                            .set_fill(GOLD if tip.get_y() >= O[1] - 1e-6 else RED, 0.3))
        v2 = always_redraw(lambda: vec(O, tip.get_center()))
        l2 = always_redraw(lambda: X("V_2", size=32, color=BLUE).next_to(tip.get_center(), LEFT, buff=0.12))
        ill = note("n = 2, illustration", size=20).move_to([4.4, -1.55, 0])
        self.add(tip)
        self.at("s1")
        self.play(FadeIn(tri), GrowArrow(v1), FadeIn(v2), FadeIn(l1), FadeIn(l2), FadeIn(ill), run_time=0.24)
        hgt = always_redraw(lambda: Line(tip.get_center(), [tip.get_x(), O[1], 0]).set_stroke(TEAL, 4))
        self.at("3.68s")
        self.play(FadeIn(hgt), run_time=0.4)
        val = DecimalNumber(1.5, num_decimal_places=2, include_sign=False, font_size=36, color=TEAL)
        lab = X(r"\text{signed height} =", size=34, color=TEAL)
        val.add_updater(lambda m: m.set_value((tip.get_y() - O[1]) / u).next_to(lab, RIGHT, buff=0.15))
        rdg = VGroup(lab, val)
        lab.move_to([3.9, 2.6, 0])
        val.next_to(lab, RIGHT, buff=0.15)
        self.at("4.32s")
        self.play(FadeIn(rdg), run_time=0.4)
        hp = Line([0.9, O[1], 0], [6.6, O[1], 0]).set_stroke(SLATE, 2)
        hpl = T("hyperplane", size=24, color=SLATE).next_to(hp.get_right(), UP, buff=0.1).shift(0.75 * LEFT)
        self.at("5.44s")
        self.play(Create(hp), FadeIn(hpl), run_time=0.5)
        self.at("6.56s")
        self.play(tip.animate.shift(3.0 * u * DOWN), run_time=2.4, rate_func=linear)
        self.at("9.68s")
        t1 = tick(0)
        self.play(Create(t1), run_time=0.35)

        # s2: two equal edges flatten it
        self.at("11.36s")
        self.play(tip.animate.move_to(O + 0.7 * (V1 - O)), run_time=0.45)
        flat = Line(O, V1).set_stroke(RED, 6)
        s0 = X("S = 0", size=38, color=RED).next_to(flat, DOWN, buff=0.45).shift(0.4 * RIGHT)
        self.at("11.84s")
        self.play(FadeIn(flat), FadeIn(s0), run_time=0.4)
        self.at("14.08s")
        t2 = tick(1)
        self.play(Create(t2), run_time=0.35)

        # s3: the unit simplices
        for m in (tri, v2, l2, hgt, val):
            m.clear_updaters()
        self.at("s3")
        self.play(FadeOut(VGroup(tri, v1, v2, l1, l2, hgt, rdg, hp, hpl, flat, s0, ill)), run_time=0.4)
        q = np.array([1.5, -0.2, 0])
        tri2 = Polygon(q, q + 1.4 * RIGHT, q + 1.4 * UP).set_stroke(BLUE, 2.5).set_fill(GOLD, 0.25)
        a2 = X(r"\tfrac12 = \tfrac{1}{2!}", size=38, color=GOLD).next_to(tri2, DOWN, buff=0.2)
        c = np.array([4.6, -0.2, 0])
        A, B, C = obl(1, 0, 0, c, 1.4), obl(0, 1, 0, c, 1.4), obl(0, 0, 1, c, 1.4)
        tet = VGroup(Polygon(c, A, B), Polygon(c, B, C), Polygon(c, A, C), Polygon(A, B, C)).set_stroke(width=0).set_fill(GOLD, 0.15)
        tete = VGroup(*[Line(c, P).set_stroke(BLUE, 2.5) for P in (A, B, C)], Line(A, B), Line(B, C), Line(C, A))
        for e in tete[3:]:
            e.set_stroke(SLATE, 2)
        a3 = X(r"\tfrac16 = \tfrac{1}{3!}", size=38, color=GOLD).next_to(VGroup(tet, tete), DOWN, buff=0.2)
        a2.match_y(a3)
        self.at("16.08s")
        self.play(FadeIn(tri2), FadeIn(tet), FadeIn(tete), FadeIn(a2), FadeIn(a3), run_time=0.6)
        nf = X(r"\tfrac{1}{n!}", size=44, color=GOLD).move_to([3.3, 2.5, 0])
        nfl = T("in general:", size=24, color=DIM).next_to(nf, LEFT, buff=0.2)
        self.at("18.40s")
        self.play(FadeIn(nf), FadeIn(nfl), run_time=0.45)
        ns = X(r"n!\,S(E_1, \dots, E_n) = 1", size=40, color=INK).move_to([-3.4, -1.1, 0])
        self.at("21.04s")
        self.play(Write(ns), run_time=0.7)
        self.at("23.52s")
        t3 = tick(2)
        self.play(Create(t3), run_time=0.35)

        # s4: only one function does
        self.at("24.56s")
        self.play(*[ln[1].animate.set_color(GOLD) for ln in card_.lines], run_time=0.4)
        eq1 = X(r"n!\,S = \det", size=44, color=GOLD).move_to([-3.4, -2.1, 0])
        self.at("27.52s")
        self.play(FadeIn(eq1), run_time=0.45)
        eq2 = X(r"S(V_1, \dots, V_n) = \tfrac{1}{n!}\det(V_1, \dots, V_n)", size=44, color=GOLD).move_to([-1.6, -2.2, 0])
        sk = note("argument sketched", size=22).next_to(eq2, DOWN, buff=0.12)
        self.at("29.44s")
        self.play(ReplacementTransform(eq1, eq2), FadeIn(sk), run_time=0.7)
        self.finish()
