import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

U, V = np.array([1, 3]), np.array([2, 1])
assert tuple(U + V) == (3, 4) and U[0] * V[1] - U[1] * V[0] == -5
au, av = np.degrees(np.arctan2(U[1], U[0])), np.degrees(np.arctan2(V[1], V[0]))
assert abs((au - av) - 45) < 1e-9


class F19(Base):
    """S9.2 W: two edges, one determinant. A clockwise sweep from U to V that explains the sign."""

    def construct(self):
        self.add(strip("Area of the parallelogram: corners ", r"$(0,0),\ (1,3),\ (2,1),\ (3,4)$"))
        tk = tk_vol().mini()
        self.add(tk)
        p = plane((0, 4), (0, 5), unit=0.62, center=[2.3, -2.55, 0])
        pts = [(0, 0), (1, 3), (2, 1), (3, 4)]
        dots = VGroup(*[dot(p.c2p(*c), color=INK, r=0.08) for c in pts])
        labs = VGroup(*[N(f"({a}, {b})", size=22, color=PAPER).next_to(p.c2p(a, b), of, buff=0.1)
                        for (a, b), of in zip(pts, (DL, UP, RIGHT, RIGHT))])
        outline = Polygon(*[p.c2p(*c) for c in ((0, 0), (1, 3), (3, 4), (2, 1))]).set_stroke(SLATE, 2.5)
        self.add(p, outline, dots, labs)
        self.at("0.96s")
        self.play(LaggedStart(*[Indicate(d, color=AMBER, scale_factor=1.8) for d in dots], lag_ratio=0.15), run_time=0.8)
        x0 = -6.4
        sm = X(r"(1, 3) + (2, 1) = (3, 4)", size=40, color=INK)
        sm.move_to([x0 + sm.width / 2, 1.75, 0])
        ck = check().next_to(sm, RIGHT, buff=0.3)
        self.at("3.28s")
        self.play(Write(sm), Create(ck), run_time=0.8)
        ua = vec(p.c2p(0, 0), p.c2p(*U), color=BLUE, width=6, tip=0.2)
        ul = X("U", size=34, color=BLUE).next_to(ua.get_center(), LEFT, buff=0.15)
        self.at("6.72s")
        self.play(GrowArrow(ua), FadeIn(ul), run_time=0.6)
        va = vec(p.c2p(0, 0), p.c2p(*V), color=BLUE, width=6, tip=0.2)
        vl = X("V", size=34, color=BLUE).next_to(va.get_center(), DOWN, buff=0.12)
        self.at("8.80s")
        self.play(GrowArrow(va), FadeIn(vl), tk.glow(TK_VOL["area"]), run_time=0.6)
        d1 = X(r"\det[U\ V] = \det\begin{bmatrix}1 & 2\\ 3 & 1\end{bmatrix}", size=40, color=INK)
        d1.move_to([x0 + d1.width / 2, 0.55, 0])
        self.at("10.88s")
        self.play(Write(d1), run_time=0.8)
        t1 = X(r"= 1\cdot1", size=40, color=INK).next_to(d1, DOWN, buff=0.35).align_to(d1, LEFT).shift(1.3 * RIGHT)
        self.at("11.92s")
        self.play(FadeIn(t1), run_time=0.4)
        t2 = X(r"- 3\cdot2", size=40, color=INK).next_to(t1, RIGHT, buff=0.15)
        self.at("13.20s")
        self.play(FadeIn(t2), run_time=0.4)
        t3 = X(r"= -5", size=40, color=RED).next_to(t2, RIGHT, buff=0.2)
        fill = Polygon(*[p.c2p(*c) for c in ((0, 0), (1, 3), (3, 4), (2, 1))]).set_stroke(RED, 2.5).set_fill(RED, 0.3)
        self.at("15.04s")
        self.play(FadeIn(t3), FadeIn(fill), run_time=0.5)
        ab = X(r"\text{area} = |-5|", size=40, color=INK).next_to(t1, DOWN, buff=0.4).align_to(d1, LEFT)
        self.at("17.28s")
        self.play(FadeIn(ab), run_time=0.5)
        a5 = X(r"\text{area} = 5", size=44, color=INK).move_to(ab).align_to(d1, LEFT)
        self.at("18.72s")
        self.play(ReplacementTransform(ab, a5), run_time=0.5)
        self.play(Create(answer(a5)), run_time=0.3)
        # the clockwise sweep
        o = p.c2p(0, 0)
        r = 1.15
        sec = AnnularSector(inner_radius=0.0, outer_radius=r, angle=-45 * DEGREES, start_angle=au * DEGREES, arc_center=o)
        sec.set_stroke(width=0).set_fill(TEAL, 0.35)
        arc = Arc(radius=r, start_angle=au * DEGREES, angle=-45 * DEGREES, arc_center=o).set_stroke(TEAL, 4)
        arc.add_tip(tip_length=0.18)
        cw = T("clockwise: 45°", size=24, color=TEAL).move_to([x0 + 1.4, -1.8, 0])
        self.at("21.20s")
        self.play(FadeIn(sec), Create(arc), run_time=1.4)
        self.at("22.96s")
        self.play(FadeIn(cw), fill.animate(rate_func=there_and_back).set_fill(RED, 0.6), run_time=0.7)
        bn = banner("A parallelogram's area is the absolute value of the determinant of its two edges.")
        self.at("24.08s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
