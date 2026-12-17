import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr
from f35 import STRIP
from f34 import right_mark

C16, D16, P16 = (Fr(3, 5), Fr(4, 5)), (Fr(-4, 5), Fr(3, 5)), (8, 9)
dotf = lambda u, v: u[0] * v[0] + u[1] * v[1]
assert dotf(C16, C16) == 1 == dotf(D16, D16) and dotf(C16, D16) == 0
assert dotf(C16, P16) == Fr(24, 5) + Fr(36, 5) == 12 and dotf(D16, P16) == -1
assert (12 * C16[0] - D16[0], 12 * C16[1] - D16[1]) == P16
Cf, Df = np.array([0.6, 0.8, 0]), np.array([-0.8, 0.6, 0])
O, S = np.array([2.4, -2.05, 0]), 0.4


class F36(Base):
    """S17.3 W: (c), one dot product. (8, 9) dropped perpendicularly onto C's line lands 12 C-lengths out."""

    def construct(self):
        self.add(strip_box(), strip_text(STRIP))
        dk = dock("B"); self.add(dk)
        g = plane((-2, 9), (-1, 10), unit=S, center=O)
        g.background_lines.set_stroke(HAIR, 1.2, opacity=0.8)
        Pt = lambda v: O + S * np.array([float(v[0]), float(v[1]), 0])
        self.play(FadeIn(g), glow(dk, "dot product"), run_time=0.4)
        LX = QX0 + 0.3
        cC = X(r"C = \left(\tfrac35, \tfrac45\right)", size=38, color=BLUE).move_to([LX, 1.5, 0], aligned_edge=LEFT)
        cD = X(r"D = \left(-\tfrac45, \tfrac35\right)", size=38, color=BLUE).next_to(cC, RIGHT, buff=0.6)
        aC = vec(O, Pt(Cf), width=4, tip=0.12); aD = vec(O, Pt(Df), width=4, tip=0.12)
        # C and D labels just beyond the tips, outside the unit circle, on a backing (z above lines and ladder)
        lC = X("C", size=32, color=BLUE).move_to(O + 0.7 * Cf)
        lD = X("D", size=32, color=BLUE).move_to(O + 0.7 * Df)
        lC = VGroup(bg_rect(lC, buff=0.04), lC).set_z_index(6)
        lD = VGroup(bg_rect(lD, buff=0.04), lD).set_z_index(6)
        self.at("0.40s")
        self.play(Write(cC), GrowArrow(aC), FadeIn(lC), run_time=0.6)
        self.at("3.28s")
        self.play(Write(cD), GrowArrow(aD), FadeIn(lD), run_time=0.6)
        # s1
        circ = Circle(radius=S, arc_center=O).set_stroke(TEAL, 2.5)
        self.at("6.96s")
        self.play(Create(circ), run_time=0.6)
        mk = right_mark(O, Cf, Df, s=0.13)
        self.at("8.32s")
        self.play(Create(mk), run_time=0.3)
        f0 = X("a", "=", r"{C\cdot U", r"\over", r"\|C\|^2}", size=40, color=INK).move_to([LX, 0.65, 0], aligned_edge=LEFT)
        one = X("1", size=40, color=TEAL).move_to(f0[4])
        f1 = X("a", "=", r"C\cdot U", size=40, color=INK).move_to([LX, 0.65, 0], aligned_edge=LEFT)
        self.at("9.76s")
        self.play(FadeIn(f0), run_time=0.3)
        self.play(ReplacementTransform(f0[4], one), run_time=0.35)
        self.play(FadeOut(one, shift=0.4 * DOWN), FadeOut(f0[3], shift=0.4 * DOWN),
                  ReplacementTransform(f0[0], f1[0]), ReplacementTransform(f0[1], f1[1]), ReplacementTransform(f0[2], f1[2]),
                  run_time=self.fit(0.5, "s2"))
        # s2: the shadow of (8, 9) on C's line
        lineC = Line(Pt(-1.6 * Cf), Pt(12.5 * Cf)).set_stroke(BLUE, 1.6, opacity=0.6)
        dP = Dot(Pt(P16), radius=0.07, color=AMBER)
        lP = X("(8, 9)", size=26, color=AMBER).next_to(dP, RIGHT, buff=0.1)
        foot = Pt(12 * Cf)
        perp = DashedLine(Pt(P16), foot, dash_length=0.07).set_stroke(AMBER, 2.5)
        fmk = right_mark(foot, -Cf, Df * 0 + (np.array([8, 9, 0]) - 12 * Cf), s=0.12, color=AMBER)
        self.at("12.56s")
        self.play(FadeIn(dP, scale=2), FadeIn(lP), Create(lineC), run_time=0.5)
        self.play(Create(perp), Create(fmk), run_time=self.fit(0.5, "13.80s"))
        r = X(r"a = C\cdot(8, 9)", "=", r"\tfrac{24}{5}", r"+ \tfrac{36}{5}", "= 12", size=38, color=INK)
        r.move_to([LX, -0.2, 0], aligned_edge=LEFT)
        self.play(FadeIn(r[0]), run_time=self.fit(0.3, "13.80s"))
        self.at("13.80s")
        self.play(FadeIn(r[1]), Write(r[2]), run_time=0.5)
        self.at("15.04s")
        self.play(Write(r[3]), run_time=0.5)
        br = BraceBetweenPoints(Pt((0, 0)), foot, direction=Df, buff=0.05).set_color(TEAL)
        bl = X("12", size=28, color=TEAL).move_to(br.get_center() + 0.42 * Df)
        ba = answer(X("a = 12", size=40, color=INK)).move_to([LX, -1.1, 0], aligned_edge=LEFT)
        self.at("16.56s")
        self.play(FadeIn(r[4]), GrowFromCenter(br), FadeIn(bl), FadeIn(ba, scale=0.95), run_time=0.6)
        # s3: the shadow on D's line lands one D-length behind 0
        lineD = Line(Pt(-2.2 * Df), Pt(2.2 * Df)).set_stroke(BLUE, 1.6, opacity=0.6)
        perp2 = DashedLine(Pt(P16), Pt(-Df), dash_length=0.07).set_stroke(LILAC, 2.5)
        dB = Dot(Pt(-Df), radius=0.06, color=LILAC)
        bm = X("b = -1", size=40, color=LILAC).next_to(ba, RIGHT, buff=0.6)
        self.at("18.56s")
        self.play(Create(lineD), Create(perp2), FadeIn(dB), FadeIn(bm), run_time=0.7)
        ck = X("12C - D = (8, 9)", size=40, color=INK).move_to([LX, -2.0, 0], aligned_edge=LEFT)
        self.at("19.92s")
        self.play(Write(ck), run_time=0.7)
        ok = check(s=0.3).next_to(ck, RIGHT, buff=0.25)
        self.at("22.08s")
        self.play(Create(ok), run_time=0.3)
        # s4: the C, D address grid; 12 steps along C, one back along D
        gl = VGroup(*[Line(Pt(k * Cf - 1.5 * Df), Pt(k * Cf + 0.5 * Df)) for k in range(0, 13)],
                    *[Line(Pt(-0.5 * Cf + m * Df), Pt(12.3 * Cf + m * Df)) for m in (-1, 0)]).set_stroke(SLATE, 1.2, opacity=0.5)
        self.at("23.20s")
        self.play(FadeIn(gl), FadeOut(perp), FadeOut(fmk), FadeOut(perp2), FadeOut(br), FadeOut(bl), run_time=0.6)
        walk = vec(O, foot, color=TEAL, width=5, tip=0.16)
        self.at("24.08s")
        self.play(GrowArrow(walk), run_time=1.0)
        back = vec(foot, Pt(P16), color=LILAC, width=5, tip=0.14)
        self.at("26.16s")
        self.play(GrowArrow(back), Indicate(dP, color=GREEN, scale_factor=1.6), run_time=0.6)
        bn = banner("With perpendicular directions, each coefficient is one dot product. There's no system to solve.")
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
