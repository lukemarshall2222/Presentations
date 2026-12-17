import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Cm = np.array([[3, 1], [2, 4]])
Xv = np.array([1, 2])
CX = Cm @ Xv
assert tuple(CX) == (5, 10) and int((CX ** 2).sum()) == 125 and f"{math.sqrt(125):.2f}" == "11.18"
assert int((Cm ** 2).sum()) == 30 and int((Xv ** 2).sum()) == 5 and f"{math.sqrt(150):.2f}" == "12.25"


def mat(rows, color=INK, size=42, **kw):
    m = Matrix(rows, element_to_mobject=lambda v: MathTex(str(v), font_size=size),
               left_bracket="[", right_bracket="]", **kw)
    m.set_color(color)
    return m


class F08(Base):
    """S2.4 Your turn: check the bound. A highlighter sweeping row by row down X; a ruler where the two land close."""

    def construct(self):
        q = mixed("Check ", r"$\|CX\| \le \|C\|\,\|X\|$", size=28, color=INK, tex_size=40)
        qc = card(q, pad=0.25)
        qc.move_to([-6.66 + qc.width / 2, -2.55, 0])
        self.at("0.40s")
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=0.5)
        M = mat([[3, 1], [2, 4]], v_buff=0.75, h_buff=0.85)
        M.move_to([-4.1, 0.9, 0])
        Cl = X("C =", color=INK, size=42).next_to(M, LEFT, buff=0.2)
        self.at("1.92s")
        self.play(FadeIn(M), FadeIn(Cl), run_time=0.6)
        V = mat([[1], [2]], color=BLUE, v_buff=0.75)
        V.next_to(M, RIGHT, buff=1.7)
        Xl = X("X =", color=BLUE, size=42).next_to(V, LEFT, buff=0.15)
        self.at("3.92s")
        self.play(FadeIn(V), FadeIn(Xl), run_time=0.5)

        # s1: the pause
        ring = self.ring()
        self.at("5.68s")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.3)

        # s2: the highlighter
        rows = M.get_rows()
        hl_r = SurroundingRectangle(rows[0], buff=0.12, corner_radius=0.08).set_stroke(width=0).set_fill(AMBER, 0.2)
        hl_x = SurroundingRectangle(V.get_columns()[0], buff=0.12, corner_radius=0.08).set_stroke(width=0).set_fill(AMBER, 0.2)
        rx = 1.6
        p1 = X(r"3\cdot 1", r"+\,1\cdot 2", "=", "5", color=INK, size=40).move_to([rx, 2.2, 0])
        p2 = X(r"2\cdot 1", r"+\,4\cdot 2", "=", "10", color=INK, size=40).move_to([rx, 1.45, 0])
        for p in (p1, p2):
            p.align_to(p1, LEFT)
            p[3].set_color(AMBER)
        self.at("11.31s")
        self.play(FadeIn(hl_r), FadeIn(hl_x), FadeIn(p1[0]), run_time=0.45)
        self.at("12.11s")
        self.play(FadeIn(p1[1]), run_time=0.4)
        self.at("12.83s")
        self.play(hl_r.animate.move_to(rows[1]), FadeIn(p2[0]), run_time=0.4)
        self.at("13.39s")
        self.play(FadeIn(p2[1]), run_time=0.4)
        self.at("14.35s")
        self.play(FadeIn(p1[2:]), run_time=0.4)
        cx = X("CX = (5, 10)", color=AMBER, size=40).move_to([rx, 0.7, 0]).align_to(p1, LEFT)
        self.at("15.03s")
        self.play(FadeIn(p2[2:]), FadeIn(cx), FadeOut(hl_r), FadeOut(hl_x), run_time=0.5)
        n1 = X(r"\|CX\| = \sqrt{125}", color=INK, size=40).move_to([rx, -0.05, 0]).align_to(p1, LEFT)
        self.at("17.23s")
        self.play(FadeIn(n1), run_time=0.5)
        a1 = X(r"\approx 11.18", color=TEAL, size=40).next_to(n1, RIGHT, buff=0.15)
        self.at("19.91s")
        self.play(FadeIn(a1), run_time=0.4)

        # s3: the other side
        nC = X(r"\|C\| = \sqrt{30}", color=INK, size=36).next_to(M, DOWN, buff=0.35)
        nX = X(r"\|X\| = \sqrt5", color=BLUE, size=36).next_to(V, DOWN, buff=0.35)
        nX.align_to(nC, DOWN)
        self.at("23.07s")
        self.play(FadeIn(nC), run_time=0.4)
        self.at("25.43s")
        self.play(FadeIn(nX), run_time=0.4)
        n2 = X(r"\|C\|\,\|X\| = \sqrt{150}", color=INK, size=40).move_to([rx, -0.8, 0]).align_to(p1, LEFT)
        self.at("26.75s")
        self.play(FadeIn(n2), run_time=0.5)
        a2 = X(r"\approx 12.25", color=TEAL, size=40).next_to(n2, RIGHT, buff=0.15)
        self.at("29.67s")
        self.play(FadeIn(a2), run_time=0.4)

        # the ruler
        nl = NumberLine(x_range=[11, 12.5, 0.5], length=4.2, include_tip=False, include_numbers=False,
                        stroke_width=2.5, color=AXIS, tick_size=0.08)
        nl.move_to([rx + 2.3, -2.35, 0])
        nums = VGroup(*[N(f"{v:g}", size=22, color=DIM).next_to(nl.n2p(v), DOWN, buff=0.15) for v in (11, 11.5, 12, 12.5)])
        t1 = Line(nl.n2p(11.18) + 0.22 * DOWN, nl.n2p(11.18) + 0.22 * UP).set_stroke(TEAL, 4)
        t2 = Line(nl.n2p(12.25) + 0.22 * DOWN, nl.n2p(12.25) + 0.22 * UP).set_stroke(TEAL, 4)
        l1 = N("11.18", size=22, color=TEAL).next_to(t1, UP, buff=0.08)
        l2 = N("12.25", size=22, color=TEAL).next_to(t2, UP, buff=0.08)
        self.at("31.55s")
        self.play(Create(nl), FadeIn(nums), FadeIn(VGroup(t1, t2, l1, l2)), run_time=0.6)
        br = BraceBetweenPoints(nl.n2p(11.18), nl.n2p(12.25), direction=UP, color=GREEN)
        br.next_to(VGroup(l1, l2), UP, buff=0.08)
        bl = T("holds, only just", size=24, color=GREEN).next_to(br, UP, buff=0.08)
        k = check(s=0.26).next_to(bl, RIGHT, buff=0.12)
        self.at("32.59s")
        self.play(GrowFromCenter(br), FadeIn(bl), Create(k), run_time=0.6)
        self.finish()
