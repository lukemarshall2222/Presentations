import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Cm = np.array([[2, -3], [1, 0], [0, 5]])
sq = [int(v) ** 2 for v in Cm.flatten()]
assert sq == [4, 9, 1, 0, 0, 25] and sum(sq) == 39 and f"{math.sqrt(39):.2f}" == "6.24"
rn = [int((r ** 2).sum()) for r in Cm]
assert rn == [13, 1, 25]
Xv = np.array([1, 1])
CX = Cm @ Xv
assert tuple(CX) == (-1, 1, 5) and int((CX ** 2).sum()) == 27 and f"{math.sqrt(27):.2f}" == "5.20"
assert [f"{math.sqrt(2 * r):.2f}" for r in rn] == ["5.10", "1.41", "7.07"]
assert f"{math.sqrt(78):.2f}" == "8.83"


def mat(rows, color=INK, size=40):
    m = Matrix(rows, element_to_mobject=lambda v: MathTex(str(v), font_size=size),
               left_bracket="[", right_bracket="]", v_buff=0.62, h_buff=0.95)
    m.set_color(color)
    return m


class F07(Base):
    """S2.3 How far can a matrix stretch? Entries squared in place; each row gets a Cauchy-Schwarz ceiling."""

    def construct(self):
        M = mat([[2, -3], [1, 0], [0, 5]])
        M.move_to([-4.9, 0.9, 0])
        Cl = X("C =", color=INK, size=40).next_to(M, LEFT, buff=0.2)
        self.at("1.24s")
        self.play(FadeIn(M), FadeIn(Cl), run_time=0.5)
        ents = M.get_entries()
        sqs = VGroup(*[X(str(v), color=AMBER, size=40).move_to(e) for v, e in zip(sq, ents)])
        self.at("2.16s")
        self.play(*[ReplacementTransform(e, s) for e, s in zip(ents, sqs)], run_time=0.6)
        line = X(*" + ".join(str(v) for v in sq).split(" "), color=AMBER, size=40)
        line.move_to([0.2, 2.3, 0])
        nums = [line[2 * i] for i in range(6)]
        plus = [line[2 * i + 1] for i in range(5)]
        self.at("3.68s")
        self.play(*[TransformFromCopy(s, n) for s, n in zip(sqs, nums)], FadeIn(VGroup(*plus)), run_time=0.9)
        root = X(r"\sqrt{\phantom{4 + 9 + 1 + 0 + 0 + 25}}", color=TEAL, size=40)
        root.stretch_to_fit_width(line.width + 0.55).move_to(line).shift(0.2 * LEFT + 0.04 * UP)
        self.at("5.36s")
        self.play(GrowFromEdge(root, LEFT), run_time=0.5)

        # s1: the norm of C
        r39 = X(r"\|C\| = ", r"\sqrt{39}", color=INK, size=44).move_to([-1.9, 2.3, 0])
        r39[1].set_color(TEAL)
        self.at("8.48s")
        self.play(ReplacementTransform(VGroup(line, root), r39[1]), FadeIn(r39[0]), run_time=0.7)
        ap = X(r"\approx 6.24", color=TEAL, size=44).next_to(r39, RIGHT, buff=0.15)
        self.at("10.00s")
        self.play(FadeIn(ap, shift=0.15 * LEFT), run_time=0.4)
        norm = VGroup(r39, ap)

        # s2: the result card
        res = X(r"\|CX\| \le \|C\|\,\|X\|", color=INK, size=46)
        rc = card(res, pad=0.25).move_to([4.2, 2.3, 0])
        self.at("14.12s")
        self.play(FadeIn(rc[0]), Write(rc[1]), run_time=0.9)

        # s3: each row gets a ceiling
        back = VGroup(*[X(str(v), color=INK, size=40).move_to(s) for v, s in zip(Cm.flatten(), sqs)])
        Mrows = VGroup(*[VGroup(back[2 * i], back[2 * i + 1]) for i in range(3)])
        dots = VGroup(*[X(r"\cdot X", color=BLUE, size=36) for _ in range(3)])
        self.at("19.44s")
        ry = [0.55, -0.65, -1.85]
        targets = []
        for i in range(3):
            g = Mrows[i].copy()
            g.arrange(RIGHT, buff=0.5).move_to([-5.0, ry[i], 0])
            targets.append(g)
        brk = VGroup(*[X("(", color=SLATE, size=40) for _ in range(3)]), VGroup(*[X(")", color=SLATE, size=40) for _ in range(3)])
        self.play(*[ReplacementTransform(s, b) for s, b in zip(sqs, back)], FadeOut(M.get_brackets()), FadeOut(Cl),
                  run_time=0.4)
        self.play(*[Mrows[i].animate.arrange(RIGHT, buff=0.5).move_to([-5.0, ry[i], 0]) for i in range(3)],
                  run_time=self.fit(0.6, "20.96s"))
        for i in range(3):
            brk[0][i].next_to(Mrows[i], LEFT, buff=0.08)
            brk[1][i].next_to(Mrows[i], RIGHT, buff=0.08)
            dots[i].next_to(brk[1][i], RIGHT, buff=0.1)
        rl = VGroup(*[X(f"C_{i + 1}", color=DIM, size=30).next_to(brk[0][i], LEFT, buff=0.15) for i in range(3)])
        self.play(FadeIn(brk[0]), FadeIn(brk[1]), FadeIn(dots), FadeIn(rl), run_time=self.fit(0.4, "20.96s"))
        hl = SurroundingRectangle(VGroup(brk[0][0], dots[0]), buff=0.1, corner_radius=0.08).set_stroke(width=0).set_fill(AMBER, 0.18)
        self.at("20.96s")
        self.play(FadeIn(hl), run_time=0.4)
        ceil = VGroup(*[Line([-6.35, ry[i] + 0.42, 0], [-3.45, ry[i] + 0.42, 0]).set_stroke(TEAL, 4) for i in range(3)])
        ineq = VGroup(*[X(rf"|C_{i + 1}\cdot X| \le \|C_{i + 1}\|\,\|X\|", color=INK, size=36).move_to([-0.9, ry[i], 0])
                        for i in range(3)])
        for q in ineq:
            q.set_color_by_tex(r"\le", INK)
        self.at("22.72s")
        self.play(FadeOut(hl), LaggedStart(*[GrowFromEdge(c, LEFT) for c in ceil], lag_ratio=0.25),
                  LaggedStart(*[FadeIn(q) for q in ineq], lag_ratio=0.25), run_time=1.1)
        ineq2 = VGroup(*[X(rf"|C_{i + 1}\cdot X|^2 \le \|C_{i + 1}\|^2\,\|X\|^2", color=INK, size=36).move_to([-0.9, ry[i], 0])
                         for i in range(3)])
        self.at("26.96s")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(ineq, ineq2)], run_time=0.6)
        sumline = Line([-3.2, -2.35, 0], [1.4, -2.35, 0]).set_stroke(SLATE, 2)
        tot = X(r"\|CX\|^2 \le (13 + 1 + 25)\,\|X\|^2", color=INK, size=36).move_to([-0.9, -2.85, 0])
        self.at("27.76s")
        self.play(Create(sumline), FadeIn(tot, shift=0.2 * DOWN), run_time=0.7)
        tot2 = X(r"\|CX\|^2 \le \|C\|^2\,\|X\|^2", color=INK, size=40).move_to(tot)
        self.at("29.24s")
        self.play(ReplacementTransform(tot, tot2), run_time=0.8)

        # s4: X = (1, 1), bars under ceilings
        self.at("33.44s")
        xv = X("X = (1, 1)", color=BLUE, size=40).move_to([3.9, 1.05, 0])
        self.play(FadeIn(xv), FadeOut(VGroup(ineq2, sumline)), tot2.animate.move_to([-0.9, 1.0, 0]).scale(0.85),
                  run_time=0.6)
        u = 0.36
        base = -2.95
        bx = [-2.0, -0.6, 0.8]
        bars, ceils2, blabs, clabs = VGroup(), VGroup(), VGroup(), VGroup()
        for i, (v, c) in enumerate(zip((1, 1, 5), rn)):
            h = v * u
            b = Rectangle(width=0.55, height=h).set_stroke(width=0).set_fill(AMBER, 0.75)
            b.move_to([bx[i], base + h / 2, 0])
            ch = math.sqrt(2 * c) * u
            cl = Line([bx[i] - 0.42, base + ch, 0], [bx[i] + 0.42, base + ch, 0]).set_stroke(TEAL, 4)
            bars.add(b)
            ceils2.add(cl)
            blabs.add(X(str(v), color=AMBER, size=30).next_to(b, DOWN, buff=0.08))
        txt = [r"\sqrt{26} \approx 5.10", r"\sqrt2 \approx 1.41", r"\sqrt{50} \approx 7.07"]
        # ceiling labels in a legend column at the right (the bars are close together)
        for i, t in enumerate(txt):
            clabs.add(X(t, color=TEAL, size=28))
        axis = Line([-2.55, base, 0], [1.35, base, 0]).set_stroke(AXIS, 2)
        self.at("36.80s")
        self.play(Create(axis), *[ReplacementTransform(ceil[i], ceils2[i]) for i in range(3)],
                  *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(blabs), run_time=0.9)
        for i in range(3):
            clabs[i].next_to(ceils2[i], UP, buff=0.06)
        clabs[0].shift(0.35 * LEFT)
        clabs[1].next_to(ceils2[1], UP, buff=0.06)
        self.play(FadeIn(clabs), run_time=self.fit(0.5, "38.88s"))
        n1 = X(r"\|CX\| = \sqrt{27} \approx 5.20", color=INK, size=36).move_to([4.2, -1.0, 0])
        self.at("38.88s")
        self.play(FadeIn(n1), run_time=0.5)
        n2 = X(r"\|C\|\,\|X\| = \sqrt{39}\cdot\sqrt2 \approx 8.83", color=INK, size=36).move_to([4.2, -1.85, 0])
        k = check().next_to(n2, DOWN, buff=0.15)
        self.at("41.44s")
        self.play(FadeIn(n2), Create(k), run_time=0.6)
        self.at("47.00s")
        self.play(Create(boxed(rc, color=TEAL, buff=0.1)), run_time=0.5)
        self.finish()
