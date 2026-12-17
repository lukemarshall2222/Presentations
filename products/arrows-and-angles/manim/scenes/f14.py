import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

TMT = TransformMatchingTex
LHS = [r"\|U - V\|^2", "="]


def eq(*parts, size=44):
    m = MathTex(*parts, font_size=size)
    m.set_color(INK)
    for p in m:
        s = p.tex_string
        if s.startswith(r"\|") or s.startswith(r"\tfrac"):
            p.set_color(TEAL)
    return m


class F14(Base):
    """S3.3 An identity, and an inequality made sharp.
    Showpiece: TransformMatchingTex, (U - V).(U - V) gliding into the identity and on into the weak bound."""

    def construct(self):
        # Appendix A 8: the weak-bound pair (for example)
        Uv, Vv = np.array([3.0, 1.0]), np.array([0.5, 1.0])
        uv = float(Uv @ Vv)
        weak = 0.5 * float(Uv @ Uv) + 0.5 * float(Vv @ Vv)
        cs = float(np.linalg.norm(Uv) * np.linalg.norm(Vv))
        assert uv == 2.5 and weak == 5.625 and abs(cs - math.sqrt(12.5)) < 1e-12 and f"{cs:.2f}" == "3.54"
        Y = 2.3

        e0 = eq("(", "U", "-", "V", ")", r"\cdot", "(", "U", "-", "V", ")").move_to([-4.0, Y, 0])
        self.at("0.00s")
        self.play(Write(e0), run_time=1.2)

        # s1: unfold, then re-form term by term
        e1 = eq("U", r"\cdot", "U", "-", "U", r"\cdot", "V", "-", "V", r"\cdot", "U", "+", "V", r"\cdot", "V")
        e1.move_to([-1.6, Y, 0])
        self.at("4.00s")
        self.play(TMT(e0, e1), run_time=1.2)
        e1g = eq(r"U\cdot U", "-", r"U\cdot V", "-", r"V\cdot U", "+", r"V\cdot V").move_to(e1)
        self.remove(e1)
        self.add(e1g)
        e2 = eq(*LHS, r"U\cdot U", "-", r"U\cdot V", "-", r"V\cdot U", "+", r"V\cdot V").move_to([0, Y, 0])
        self.at("6.88s")
        self.play(TMT(e1g, e2), run_time=0.9)
        e3 = eq(*LHS, r"\|U\|^2", "-", r"U\cdot V", "-", r"V\cdot U", "+", r"V\cdot V").move_to([0, Y, 0])
        e3.align_to(e2, LEFT)
        self.at("9.68s")
        self.play(TMT(e2, e3, transform_mismatches=True), run_time=0.8)
        e4 = eq(*LHS, r"\|U\|^2", "-", r"U\cdot V", "-", r"V\cdot U", "+", r"\|V\|^2").move_to([0, Y, 0])
        e4.align_to(e3, LEFT)
        self.at("11.52s")
        self.play(TMT(e3, e4, transform_mismatches=True), run_time=0.8)
        e5 = eq(*LHS, r"\|U\|^2", "+", r"\|V\|^2", "-", r"2\,U\cdot V").move_to([0, Y, 0])
        self.at("13.44s")
        self.play(TMT(e4, e5, transform_mismatches=True), run_time=1.2)
        box = boxed(e5, color=TEAL)
        idl = note("the identity", size=20, color=TEAL).next_to(box, UP, buff=0.08).align_to(box, RIGHT)
        self.play(Create(box), FadeIn(idl), run_time=self.fit(0.6, "s2"))

        # s2: the left side can't be negative -> the weak bound
        lf = SurroundingRectangle(e5[0], color=TEAL, buff=0.06, stroke_width=3)
        ge = X(r"\ge 0", color=TEAL, size=36).next_to(box, DOWN, buff=0.08).match_x(lf)
        self.at("15.44s")
        self.play(Create(lf), FadeIn(ge), run_time=0.7)
        e6 = eq(r"U\cdot V", r"\le", r"\tfrac12", r"\|U\|^2", "+", r"\tfrac12", r"\|V\|^2").move_to([-3.35, 0.85, 0])
        self.at("18.88s")
        self.play(TMT(e5.copy(), e6), run_time=1.2)

        # the test pair (for example) and a short scale
        p = plane((-1, 4), (-1, 2), unit=0.75, center=[-0.05, -2.0, 0])
        cap = mixed("for example: ", r"$U = (3, 1),\ V = (\tfrac12, 1)$", size=20, color=DIM).move_to([1.35, -0.05, 0])
        A = pvec(p, (3, 1), color=BLUE)
        B = pvec(p, (0.5, 1), color=BLUE)
        Al = X("U", color=BLUE, size=34).next_to(p.c2p(3, 1), UR, buff=0.05)
        Bl = X("V", color=BLUE, size=34).next_to(p.c2p(0.5, 1), UL, buff=0.05)
        self.at("22.08s")
        self.play(FadeIn(p), FadeIn(cap), GrowArrow(A), GrowArrow(B), FadeIn(Al), FadeIn(Bl), run_time=0.9)
        nl = NumberLine(x_range=[0, 6, 1], length=3.6, rotation=PI / 2, color=AXIS, stroke_width=2.5,
                        include_tip=False, tick_size=0.06).move_to([4.05, -1.15, 0])
        nums = VGroup(*[N(str(k), size=20, color=DIM).next_to(nl.n2p(k), LEFT, buff=0.12) for k in (0, 6)])

        def mark(v, col):
            return Line(nl.n2p(v) + 0.22 * LEFT, nl.n2p(v) + 0.22 * RIGHT).set_stroke(col, 4)
        lo = mark(uv, BLUE)
        hi = mark(weak, TEAL)
        lol = mixed("$U\\cdot V$", " = 2.5", size=20, color=BLUE).next_to(lo, RIGHT, buff=0.12)
        hil = N("5.625", size=20, color=TEAL).next_to(hi, RIGHT, buff=0.12)
        gap = Line(nl.n2p(uv), nl.n2p(weak)).set_stroke(AMBER, 9, opacity=0.8)
        self.play(Create(nl), FadeIn(nums), run_time=0.5)
        self.play(FadeIn(lo), FadeIn(lol), FadeIn(hi), FadeIn(hil), GrowFromEdge(gap, DOWN), run_time=0.8)

        # s3: Shrink to a Unit (first use)
        L = p.x_axis.get_unit_size()
        uc = DashedVMobject(Circle(radius=L).move_to(p.c2p(0, 0)), num_dashes=40).set_stroke(TEAL, 2)
        ua, ub = Uv / np.linalg.norm(Uv), Vv / np.linalg.norm(Vv)
        A1 = pvec(p, tuple(ua), color=BLUE)
        B1 = pvec(p, tuple(ub), color=BLUE)

        def tick(d):
            n = np.array([-d[1], d[0], 0])
            c = p.c2p(*d)
            return Line(c - 0.13 * n, c + 0.13 * n).set_stroke(TEAL, 4)
        ticks = VGroup(tick(ua), tick(ub))
        A_full, B_full = A.copy(), B.copy()
        self.at("25.04s")
        self.play(Create(uc), Transform(A, A1), Transform(B, B1),
                  Al.animate.next_to(p.c2p(*ua), DR, buff=0.04), Bl.animate.next_to(p.c2p(*ub), UL, buff=0.04),
                  run_time=1.3)
        self.play(FadeIn(ticks), run_time=0.4)
        one = X(r"\tfrac12 + \tfrac12 = 1", color=INK, size=44).move_to([-3.35, -0.25, 0])
        one[0][0:3].set_color(TEAL); one[0][4:7].set_color(TEAL)
        u1 = mixed("for unit vectors", size=20, color=DIM).next_to(one, UP, buff=0.12)
        self.at("29.20s")
        self.play(FadeIn(one), FadeIn(u1), run_time=0.55)

        # s4: scaling back up gives U.V <= |U||V|
        self.at("30.12s")
        self.play(Transform(A, A_full), Transform(B, B_full), FadeOut(ticks),
                  Al.animate.next_to(p.c2p(3, 1), UR, buff=0.05), Bl.animate.next_to(p.c2p(0.5, 1), UL, buff=0.05),
                  run_time=1.1)
        sharp = eq(r"U\cdot V", r"\le", r"\|U\|\,\|V\|", size=48).move_to([-3.35, -1.55, 0])
        sb = boxed(sharp, color=TEAL)
        hi2 = mark(cs, TEAL)
        hil2 = mixed(r"$\sqrt{12.5}$", " ≈ 3.54", size=20, color=TEAL).next_to(hi2, RIGHT, buff=0.12)
        gap2 = Line(nl.n2p(uv), nl.n2p(cs)).set_stroke(AMBER, 9, opacity=0.8)
        self.at("32.40s")
        self.play(Write(sharp), Create(sb), run_time=0.9)
        self.play(ReplacementTransform(hi, hi2), ReplacementTransform(hil, hil2), ReplacementTransform(gap, gap2),
                  run_time=self.fit(1.0, 35.28, margin=0))
        self.finish()
