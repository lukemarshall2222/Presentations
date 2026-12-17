import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

assert round(np.linalg.det(np.eye(2))) == 1 and round(np.linalg.det(np.array([[0, 1], [1, 0]]))) == -1
assert round(np.linalg.det(np.diag([1, 1, -1]))) == -1


def badge(k, color=AMBER):
    c = Circle(radius=0.2).set_stroke(color, 2.2).set_fill(BG, 1)
    return VGroup(c, N(str(k), size=22, color=color).move_to(c))


class F10(Base):
    """S4.1 The sign of the determinant: an orientation sweep; only the order badges trade."""

    def construct(self):
        ne = X(r"\det \ne 0", size=46, color=INK).move_to([-4.6, 2.5, 0])
        self.at("0.16s")
        self.play(Write(ne), run_time=0.6)
        gp = X(r"\det > 0", size=42, color=GOLD).move_to([-5.1, 1.75, 0])
        gn = X(r"\det < 0", size=42, color=RED).move_to([-5.1, 0.95, 0])
        self.at("4.16s")
        self.play(ReplacementTransform(ne.copy(), gp), ReplacementTransform(ne, gn), run_time=0.6)
        lp = T("positively oriented", size=24, color=GOLD).next_to(gp, RIGHT, buff=0.3)
        ln = T("negatively oriented", size=24, color=RED).next_to(gn, RIGHT, buff=0.3)
        self.at("8.44s")
        self.play(FadeIn(lp), run_time=0.4)
        self.at("9.04s")
        self.play(FadeIn(ln), run_time=0.4)

        # s1: E1 then E2 - a counterclockwise sweep
        p = plane((-1, 3), (-1, 3), unit=1.0, center=[1.4, -1.2, 0])
        o = p.c2p(0, 0)
        e1, e2 = pvec(p, (1.8, 0)), pvec(p, (0, 1.8))
        l1 = X("E_1", size=36, color=BLUE).next_to(e1.get_end(), DOWN, buff=0.15)
        l2 = X("E_2", size=36, color=BLUE).next_to(e2.get_end(), LEFT, buff=0.15)
        b1, b2 = badge(1), badge(2)
        b1.next_to(e1.get_end(), UP, buff=0.12)
        b2.next_to(e2.get_end(), RIGHT, buff=0.12)
        sq = Polygon(o, p.c2p(1.8, 0), p.c2p(1.8, 1.8), p.c2p(0, 1.8)).set_stroke(width=0).set_fill(GOLD, 0)
        self.add(sq)
        self.at("s1")
        self.play(FadeIn(p), run_time=0.25)
        self.at("10.32s")
        self.play(GrowArrow(e1), FadeIn(l1), FadeIn(b1, scale=1.5), run_time=0.5)
        self.at("11.52s")
        self.play(GrowArrow(e2), FadeIn(l2), FadeIn(b2, scale=1.5), run_time=0.5)
        sweep = Arc(radius=1.0, start_angle=0.12, angle=PI / 2 - 0.24, arc_center=o).set_stroke(GOLD, 4)
        sweep.add_tip(tip_length=0.2)
        sweep.get_tip().set_color(GOLD)
        self.at("12.24s")
        self.play(Create(sweep), sq.animate.set_fill(GOLD, 0.3), run_time=0.7)
        d1 = X(r"\det(E_1, E_2) = 1", size=40, color=GOLD).move_to([-3.4, -0.4, 0])
        self.at("13.76s")
        self.play(FadeIn(d1), run_time=0.45)

        # s2: listed the other way round - only the badges trade
        self.at("15.12s")
        self.play(b1.animate.next_to(e2.get_end(), RIGHT, buff=0.12), b2.animate.next_to(e1.get_end(), UP, buff=0.12),
                  run_time=0.3)
        sweep2 = Arc(radius=1.0, start_angle=PI / 2 - 0.12, angle=-(PI / 2 - 0.24), arc_center=o).set_stroke(RED, 4)
        sweep2.add_tip(tip_length=0.2)
        sweep2.get_tip().set_color(RED)
        self.at("15.44s")
        self.play(FadeOut(sweep), Create(sweep2), sq.animate.set_fill(RED, 0.3), run_time=0.7)
        d2 = X(r"\det(E_2, E_1) = -1", size=40, color=RED).next_to(d1, DOWN, buff=0.35).align_to(d1, LEFT)
        self.at("17.12s")
        self.play(FadeIn(d2), run_time=0.45)

        # s3: any dimension - flip the last one
        fig2 = VGroup(p, e1, e2, l1, l2, b1, b2, sq, sweep2)
        self.at("s3")
        self.play(fig2.animate.scale(0.6).move_to([-1.0, -1.8, 0]), d1.animate.shift(0.3 * UP), d2.animate.shift(0.3 * UP),
                  run_time=0.35)
        O = np.array([3.9, -0.9, 0])
        dx, dy, dz = np.array([-0.85, -0.55, 0]), np.array([1.45, 0, 0]), np.array([0, 1.45, 0])
        E = [vec(O, O + d) for d in (dx, dy, dz)]
        EL = [X(f"E_{k + 1}", size=34, color=BLUE).next_to(E[k].get_end(), dd, buff=0.1) for k, dd in enumerate((DL, RIGHT, UP))]
        sw3 = VGroup(ArcBetweenPoints(O + 0.75 * dx / 1.0, O + 0.6 * dy, angle=0.9),
                     ArcBetweenPoints(O + 0.6 * dy, O + 0.6 * dz, angle=0.9)).set_stroke(GOLD, 3.5)
        tip3 = Triangle().scale(0.09).set_fill(GOLD, 1).set_stroke(width=0).move_to(O + 0.6 * dz).rotate(PI)
        lst = X(r"(E_1, \dots, E_n)", size=40, color=GOLD).move_to([4.2, 1.75, 0])
        self.at("19.60s")
        self.play(*[GrowArrow(a) for a in E], *[FadeIn(l) for l in EL], Create(sw3), FadeIn(tip3), FadeIn(lst), run_time=0.8)
        mE3 = vec(O, O - dz, color=RED)
        mL = X("-E_3", size=34, color=RED).next_to(mE3.get_end(), DOWN, buff=0.1)
        sw3b = VGroup(ArcBetweenPoints(O + 0.75 * dx, O + 0.6 * dy, angle=-0.9),
                      ArcBetweenPoints(O + 0.6 * dy, O - 0.6 * dz, angle=-0.9)).set_stroke(RED, 3.5)
        tip3b = Triangle().scale(0.09).set_fill(RED, 1).set_stroke(width=0).move_to(O - 0.6 * dz)
        self.at("23.04s")
        self.play(FadeOut(E[2]), FadeOut(EL[2]), FadeIn(mE3), FadeIn(mL), FadeOut(sw3), FadeOut(tip3), Create(sw3b), FadeIn(tip3b),
                  run_time=0.8)
        lst2 = X(r"(E_1, \dots, E_{n-1}, -E_n)", size=40, color=RED).next_to(lst, DOWN, buff=0.3)
        self.at("24.88s")
        self.play(FadeIn(lst2), run_time=0.45)
        self.finish()
