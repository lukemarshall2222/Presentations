import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# Appendix A 15
assert np.dot([1, 1, 0], [0, 1, 1]) == 1 and np.dot([1, -1, 0], [0, 1, 1]) == -1
Vx, Vy = 1.5, 1.2
assert abs((Vx ** 2 + Vy ** 2) - Vx ** 2 - 1.44) < 1e-12


class F24(Base):
    """S7.2 Cauchy-Schwarz: a plumb line from V's tip onto U's line; Shrink to a Unit (callback)."""

    def construct(self):
        cs = X(r"|U\cdot V|", r"\le", r"\|U\|\,\|V\|", size=50, color=INK)
        cs[0].set_color(TEAL)
        cs[2].set_color(TEAL)
        cs.move_to([-3.6, 2.35, 0])
        self.at("1.52s")
        self.play(Write(cs), run_time=1.1)
        box = boxed(cs, color=TEAL, buff=0.2)
        csl = T("Cauchy–Schwarz", size=22, color=TEAL).next_to(box, RIGHT, buff=0.3)
        self.at("7.68s")
        self.play(Create(box), FadeIn(csl), run_time=0.8)

        # s1: two checks as cell rows
        def row(a, b, y):
            A = Cells(a, size=22, h=0.5, w=0.58)
            B = Cells(b, size=22, h=0.5, w=0.58)
            d = X(r"\cdot", color=TEAL, size=40)
            eq = X("=", color=DIM, size=40)
            g = VGroup(A, d, B, eq).arrange(RIGHT, buff=0.18)
            g.move_to([-4.2, y, 0])
            return g
        r1 = row([1, 1, 0], [0, 1, 1], 1.15)
        r2 = row([1, -1, 0], [0, 1, 1], 0.3)
        res1 = N("1", size=26, color=TEAL).next_to(r1, RIGHT, buff=0.22)
        res2 = N("-1", size=26, color=TEAL).next_to(r2, RIGHT, buff=0.22).align_to(res1, LEFT)
        self.at("10.88s")
        self.play(FadeIn(r1, shift=0.2 * DOWN), FadeIn(r2, shift=0.2 * DOWN), run_time=0.7)
        self.at("12.16s")
        self.play(FadeIn(res1, scale=0.7), run_time=0.4)
        self.at("12.96s")
        self.play(FadeIn(res2, scale=0.7), run_time=0.4)
        rt = X(r"\sqrt2\cdot\sqrt2 = 2", size=40, color=TEAL).move_to([-4.2, -0.55, 0]).align_to(r1, LEFT)
        k1 = check().next_to(res1, RIGHT, buff=0.3)
        k2 = check().next_to(res2, RIGHT, buff=0.3).align_to(k1, LEFT)
        self.at("15.04s")
        self.play(FadeIn(rt), run_time=0.5)
        self.play(Create(k1), Create(k2), run_time=self.fit(0.4, "s2"))

        # s2: the plumb line
        p = plane((-0.5, 3.2), (-0.6, 2.2), unit=1.6, center=[1.3, -1.55, 0])
        o = p.c2p(0, 0)
        U = vec(o, p.c2p(1, 0), color=BLUE, width=7)
        Ul = X("U", color=BLUE, size=40).move_to(p.c2p(0.4, -0.3))
        V = vec(o, p.c2p(Vx, Vy), color=BLUE, width=7)
        Vl = X("V", color=BLUE, size=40).next_to(p.c2p(Vx, Vy), UL, buff=0.08)
        fe = mixed("for example: ", r"$V = (1.5, 1.2)$", size=20, color=DIM, slant=ITALIC).move_to([4.3, 2.4, 0])
        self.at("17.20s")
        self.play(r1.animate.set_opacity(0.35), r2.animate.set_opacity(0.35), res1.animate.set_opacity(0.35),
                  res2.animate.set_opacity(0.35), rt.animate.set_opacity(0.35), k1.animate.set_opacity(0.35),
                  k2.animate.set_opacity(0.35), FadeIn(p), GrowArrow(U), FadeIn(Ul), GrowArrow(V), FadeIn(Vl), FadeIn(fe),
                  run_time=0.9)
        tick = Line(p.c2p(1, -0.09), p.c2p(1, 0.09)).set_stroke(TEAL, 5)
        one = N("1", size=22, color=TEAL).next_to(tick, DOWN, buff=0.1)
        self.at("19.20s")
        self.play(Create(tick), FadeIn(one), run_time=0.5)
        top, foot = p.c2p(Vx, Vy), p.c2p(Vx, 0)
        plumb = Line(top, foot).set_stroke(PAPER, 2)
        bob = Triangle(color=PAPER).set_fill(PAPER, 1).set_stroke(width=0).scale(0.09).rotate(PI)
        bob.move_to(top)
        par = DashedLine(o, foot, dash_length=0.1).set_stroke(TEAL, 5).shift(0.14 * DOWN)
        par_tip = Triangle().set_fill(TEAL, 1).set_stroke(width=0).scale(0.1).rotate(-PI / 2).move_to(par.get_end() + 0.03 * LEFT)
        parl = X(r"(U\cdot V)\,U", color=TEAL, size=36).next_to(par, DOWN, buff=0.38).set_x(p.c2p(1.15, 0)[0])
        self.at("21.60s")
        self.play(Create(plumb), bob.animate.move_to(foot + 0.08 * UP), run_time=0.9, rate_func=smooth)
        self.play(Create(par), FadeIn(par_tip), FadeIn(parl), run_time=self.fit(0.7, "23.44s"))
        left = vec(foot, top, color=RED, width=7)
        leftl = X(r"V - (U\cdot V)\,U", color=RED, size=36).next_to(left, RIGHT, buff=0.2)
        self.at("23.44s")
        self.play(GrowArrow(left), FadeIn(leftl), FadeOut(plumb), FadeOut(bob), run_time=0.8)
        e1 = X(r"\|V - (U\cdot V)U\|^2", r"\ge", "0", size=46, color=INK)
        e1[0].set_color(RED)
        e1.move_to([-3.4, -1.85, 0])
        self.at("26.72s")
        self.play(Write(e1), run_time=self.fit(0.8, "s3"))
        # s3: expand
        e2 = X(r"\|V\|^2", "-", r"(U\cdot V)^2", r"\ge", "0", size=46, color=INK).move_to(e1)
        e2[0].set_color(TEAL)
        e2[2].set_color(TEAL)
        self.at("s3")
        self.play(ReplacementTransform(e1[0], VGroup(*e2[:3])), ReplacementTransform(e1[1], e2[3]), ReplacementTransform(e1[2], e2[4]), run_time=0.45)
        e3 = X(r"(U\cdot V)^2", r"\le", r"\|V\|^2", size=46, color=INK).move_to(e1)
        e3[0].set_color(TEAL)
        e3[2].set_color(TEAL)
        self.at("30.00s")
        self.play(ReplacementTransform(e2[2], e3[0]), ReplacementTransform(e2[3], e3[1]), ReplacementTransform(e2[0], e3[2]), FadeOut(e2[1]), FadeOut(e2[4]), run_time=0.9)
        self.play(Circumscribe(e3, color=TEAL), run_time=self.fit(0.8, "s4"))

        # s4: Shrink to a Unit (callback), then equality
        U2 = vec(o, p.c2p(2, 0), color=BLUE, width=7).set_opacity(0.6)
        U2l = note("longer U, for example", size=20).move_to([5.45, p.c2p(0, -0.45)[1], 0])
        self.at("s4")
        self.play(FadeIn(U2), FadeIn(U2l), run_time=0.5)
        self.play(Transform(U2, U.copy().set_opacity(0.6)), Indicate(box, color=TEAL, scale_factor=1.05), run_time=1.0)
        self.play(FadeOut(U2), FadeOut(U2l), run_time=0.4)
        eqt = T("equality", size=22, color=GREEN).next_to(csl, DOWN, buff=0.25).align_to(csl, LEFT)
        ang = math.atan2(Vy, Vx)
        r = math.hypot(Vx, Vy)

        def swing(_, a):
            th = ang * (1 - a)
            tip = p.c2p(r * math.cos(th), r * math.sin(th))
            ft = p.c2p(r * math.cos(th), 0)
            V.become(vec(o, tip, color=BLUE, width=7))
            Vl.next_to(tip, UL, buff=0.08)
            if np.linalg.norm(tip - ft) > 0.02:
                left.become(vec(ft, tip, color=RED, width=7))
            else:
                left.set_opacity(0)
            leftl.set_opacity(1 - a)
        self.at("39.24s")
        self.play(UpdateFromAlphaFunc(Mobject(), swing), FadeIn(eqt), FadeOut(par), FadeOut(par_tip), FadeOut(parl),
                  run_time=self.fit(1.0, 40.32))
        self.finish()
